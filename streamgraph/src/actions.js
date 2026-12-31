// Declared actions write through the graph change log and a pipeline run.
// Sync-out, lineage, bitemporal history, quality gates, and dataset versions then see that run.
// A sink is never written from here. STREAMGRAPH_ACTIONS=wrong does write a sink directly and
// drops the audit row when the attempt is rejected. test/wrong-actions.test.js requires that to fail.
import { createHash, randomUUID } from 'node:crypto';
import { edgeId } from './graph.js';
import { beginRun, finishRun } from './lineage.js';
import { parsePropertyMarkings, policyFor, propertyMarkingsJson } from './markings.js';
import { objectModel, objectRef, linkSpec, typeSpec, typedValues } from './objects.js';
import { ingestStamp } from './provenance.js';
import { evaluateExpectations, previousQualityCounts, QualityBlocked } from './quality.js';
import { checkEdge, shaclEngine, shaclMode, validateWith } from './shacl/validate.js';
import { loadTboxSchema } from './shacl/tbox.js';

export const ACTIONS_WRONG = () => process.env.STREAMGRAPH_ACTIONS === 'wrong';

const ACTOR = /^[\w.@+-]{1,80}$/;
const KINDS = ['create', 'set', 'addLink', 'removeLink', 'setMarking', 'setPropertyMarking', 'acceptLink', 'rejectLink', 'deferLink', 'acceptMatch', 'rejectMatch', 'splitMatch'];
const GOVERNED = new Set(['setMarking', 'setPropertyMarking', 'acceptLink', 'rejectLink', 'deferLink', 'acceptMatch', 'rejectMatch', 'splitMatch']);

function plainObject(value) {
  if (value == null || typeof value !== 'object' || Array.isArray(value)) return null;
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) return null;
  if (Object.keys(value).some(k => k === '__proto__' || k === 'constructor' || k === 'prototype')) return null;
  return value;
}

function stableJson(value) {
  if (value === undefined) return 'null';
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map(k => `${JSON.stringify(k)}:${stableJson(value[k])}`).join(',')}}`;
}

function parameterList(spec) {
  const body = plainObject(spec) || {};
  return Object.keys(body).sort().map(name => {
    const row = body[name] || {};
    return {
      name,
      type: typeof row.type === 'string' ? row.type : 'string',
      required: row.required !== false,
      description: typeof row.description === 'string' ? row.description : '',
    };
  });
}

function genericActions() {
  return [
    {
      name: 'create', kind: 'create', object: null,
      summary: 'Create an object of a TBox type',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Object type' },
        { name: 'key', type: 'string', required: true, description: 'Business key' },
        { name: 'properties', type: 'object', required: true, description: 'Typed properties' },
      ],
      preconditions: [
        { op: 'known-type' },
        { op: 'absent' },
        { op: 'declared-properties' },
      ],
    },
    {
      name: 'set', kind: 'set', object: null,
      summary: 'Set typed properties on an existing object',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Object type' },
        { name: 'id', type: 'string', required: true, description: 'Object id or business key' },
        { name: 'properties', type: 'object', required: true, description: 'Properties to set' },
      ],
      preconditions: [
        { op: 'known-type' },
        { op: 'exists' },
        { op: 'declared-properties' },
      ],
    },
    {
      name: 'addLink', kind: 'addLink', object: null,
      summary: 'Link two existing objects',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Link type' },
        { name: 'from', type: 'object', required: true, description: '{ type, id }' },
        { name: 'to', type: 'object', required: true, description: '{ type, id }' },
        { name: 'properties', type: 'object', required: false, description: 'Link properties' },
      ],
      preconditions: [
        { op: 'endpoints-exist' },
      ],
    },
    {
      name: 'removeLink', kind: 'removeLink', object: null,
      summary: 'Remove a link between two objects',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Link type' },
        { name: 'from', type: 'object', required: true, description: '{ type, id }' },
        { name: 'to', type: 'object', required: true, description: '{ type, id }' },
      ],
      preconditions: [
        { op: 'link-exists' },
      ],
    },
    {
      name: 'setMarking', kind: 'setMarking', object: null,
      summary: 'Set the marking on one object',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Object type' },
        { name: 'id', type: 'string', required: true, description: 'Object id or business key' },
        { name: 'marking', type: 'string', required: true, description: 'Marking id from the catalog' },
      ],
      preconditions: [],
    },
    {
      name: 'setPropertyMarking', kind: 'setPropertyMarking', object: null,
      summary: 'Set the marking on one property of one object',
      parameters: [
        { name: 'type', type: 'string', required: true, description: 'Object type' },
        { name: 'id', type: 'string', required: true, description: 'Object id or business key' },
        { name: 'property', type: 'string', required: true, description: 'Declared property name' },
        { name: 'marking', type: 'string', required: true, description: 'Marking id from the catalog' },
      ],
      preconditions: [],
    },
    {
      name: 'acceptLink', kind: 'acceptLink', object: null,
      summary: 'Accept a pending link proposal',
      parameters: [
        { name: 'proposalId', type: 'string', required: true, description: 'Proposal id' },
        { name: 'type', type: 'string', required: false, description: 'Link type' },
        { name: 'from', type: 'object', required: false, description: '{ type, id }' },
        { name: 'to', type: 'object', required: false, description: '{ type, id }' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
    {
      name: 'rejectLink', kind: 'rejectLink', object: null,
      summary: 'Reject a pending link proposal',
      parameters: [
        { name: 'proposalId', type: 'string', required: true, description: 'Proposal id' },
        { name: 'type', type: 'string', required: false, description: 'Link type' },
        { name: 'from', type: 'object', required: false, description: '{ type, id }' },
        { name: 'to', type: 'object', required: false, description: '{ type, id }' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
    {
      name: 'deferLink', kind: 'deferLink', object: null,
      summary: 'Defer a pending link proposal',
      parameters: [
        { name: 'proposalId', type: 'string', required: true, description: 'Proposal id' },
        { name: 'type', type: 'string', required: false, description: 'Link type' },
        { name: 'from', type: 'object', required: false, description: '{ type, id }' },
        { name: 'to', type: 'object', required: false, description: '{ type, id }' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
    {
      name: 'acceptMatch', kind: 'acceptMatch', object: null,
      summary: 'Accept a pending cross-source match',
      parameters: [
        { name: 'proposalId', type: 'string', required: true, description: 'Proposal id' },
        { name: 'type', type: 'string', required: false, description: 'Link type' },
        { name: 'from', type: 'object', required: false, description: '{ type, id }' },
        { name: 'to', type: 'object', required: false, description: '{ type, id }' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
    {
      name: 'rejectMatch', kind: 'rejectMatch', object: null,
      summary: 'Reject a pending cross-source match',
      parameters: [
        { name: 'proposalId', type: 'string', required: true, description: 'Proposal id' },
        { name: 'type', type: 'string', required: false, description: 'Link type' },
        { name: 'from', type: 'object', required: false, description: '{ type, id }' },
        { name: 'to', type: 'object', required: false, description: '{ type, id }' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
    {
      name: 'splitMatch', kind: 'splitMatch', object: null,
      summary: 'Split one source record out of a match cluster',
      parameters: [
        { name: 'clusterId', type: 'string', required: true, description: 'Cluster id' },
        { name: 'recordId', type: 'string', required: true, description: 'Source record to split out' },
        { name: 'proposalId', type: 'string', required: false, description: 'Optional proposal id' },
        { name: 'reviewer', type: 'string', required: false, description: 'Reviewer. Defaults to the actor' },
      ],
      preconditions: [],
    },
  ];
}

function normalizeDeclared(raw) {
  if (!raw || typeof raw.name !== 'string' || !raw.name) throw new Error('An action needs a name');
  if (KINDS.includes(raw.name)) throw new Error(`Action ${raw.name} is a built-in`);
  if (typeof raw.object !== 'string' || !raw.object) throw new Error(`Action ${raw.name} needs an object type`);
  const effects = Array.isArray(raw.effects) ? raw.effects : [];
  return {
    name: raw.name,
    kind: 'declared',
    object: raw.object,
    summary: typeof raw.summary === 'string' ? raw.summary : raw.name,
    parameters: parameterList(raw.parameters),
    preconditions: Array.isArray(raw.preconditions) ? raw.preconditions : [{ op: 'exists' }],
    effects,
    expectations: Array.isArray(raw.expectations) ? raw.expectations : null,
  };
}

/** Built-in actions plus x-actions on the schema and any declarations passed by the caller. */
export function actionCatalog(model, { schema = null, declarations = null } = {}) {
  const extra = [];
  const fromSchema = Array.isArray(schema?.['x-actions']) ? schema['x-actions'] : [];
  const fromCaller = Array.isArray(declarations) ? declarations : [];
  for (const raw of [...fromSchema, ...fromCaller]) extra.push(normalizeDeclared(raw));
  const names = new Set();
  const actions = [];
  for (const action of [...genericActions(), ...extra]) {
    if (names.has(action.name)) throw new Error(`Duplicate action ${action.name}`);
    names.add(action.name);
    actions.push(action);
  }
  return actions;
}

function subst(value, parameters) {
  if (typeof value === 'string' && value.startsWith('$') && value.length > 1) {
    const name = value.slice(1);
    return Object.prototype.hasOwnProperty.call(parameters, name) ? parameters[name] : value;
  }
  if (Array.isArray(value)) return value.map(v => subst(v, parameters));
  const obj = plainObject(value);
  if (!obj) return value;
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = subst(v, parameters);
  return out;
}

function endpoint(value) {
  if (typeof value === 'string') {
    const i = value.indexOf(':');
    if (i <= 0) return null;
    const type = value.slice(0, i);
    const key = value.slice(i + 1);
    return { type, key, id: value };
  }
  const obj = plainObject(value);
  if (!obj || typeof obj.type !== 'string') return null;
  const raw = typeof obj.id === 'string' ? obj.id : (typeof obj.key === 'string' ? obj.key : null);
  if (raw == null) return null;
  const ref = objectRef(obj.type, raw);
  return ref;
}

function valueOk(expected, value) {
  switch (expected) {
    case 'string': return typeof value === 'string';
    case 'number': return typeof value === 'number' && Number.isFinite(value);
    case 'integer': return typeof value === 'number' && Number.isInteger(value);
    case 'boolean': return typeof value === 'boolean';
    case 'object': return !!plainObject(value);
    default: {
      const unexpected = expected;
      throw new Error(`Unknown parameter type ${unexpected}`);
    }
  }
}

function parameterProblems(action, parameters) {
  const params = plainObject(parameters);
  if (!params) return ['parameters must be an object'];
  const problems = [];
  for (const spec of action.parameters) {
    const present = Object.prototype.hasOwnProperty.call(params, spec.name) && params[spec.name] != null;
    if (spec.required && !present) problems.push(`${spec.name} is required`);
    else if (present && !valueOk(spec.type, params[spec.name])) problems.push(`${spec.name} must be ${spec.type}`);
  }
  return problems;
}

function effectsOf(action, parameters) {
  switch (action.kind) {
    case 'create':
      return [{ op: 'create', type: parameters.type, key: parameters.key, properties: parameters.properties || {} }];
    case 'set':
      return [{ op: 'set', type: parameters.type, id: parameters.id, properties: parameters.properties || {} }];
    case 'addLink':
      return [{ op: 'addLink', type: parameters.type, from: parameters.from, to: parameters.to, properties: parameters.properties || {} }];
    case 'removeLink':
      return [{ op: 'removeLink', type: parameters.type, from: parameters.from, to: parameters.to }];
    case 'setMarking':
    case 'setPropertyMarking':
    case 'acceptLink':
    case 'rejectLink':
    case 'deferLink':
    case 'acceptMatch':
    case 'rejectMatch':
    case 'splitMatch':
      return [];
    case 'declared':
      return (action.effects || []).map(effect => {
        const body = subst(effect, parameters);
        const op = body.op;
        if (op === 'set' || op === 'create') {
          return { ...body, type: body.type || action.object, id: body.id || parameters.id, key: body.key || parameters.key };
        }
        return body;
      });
    default: {
      const unexpected = action.kind;
      throw new Error(`Unknown action kind ${unexpected}`);
    }
  }
}

function objectContext(model, action, parameters) {
  if (action.kind === 'create') return objectRef(parameters.type, parameters.key);
  if (action.kind === 'set') return objectRef(parameters.type, parameters.id);
  if (action.kind === 'declared') return objectRef(action.object, parameters.id);
  return null;
}

function evaluatePrecondition(pre, ctx) {
  switch (pre.op) {
    case 'known-type': {
      const name = ctx.ref?.type || ctx.action.object;
      if (!name || !typeSpec(ctx.model, name)) return `unknown type ${name || ''}`.trim();
      return null;
    }
    case 'exists': {
      if (!ctx.ref) return 'object id is required';
      if (!ctx.graph.hasNode(ctx.ref.id)) return `${ctx.ref.type} ${ctx.ref.key} does not exist`;
      const node = ctx.graph.getNode(ctx.ref.id);
      if (node.label !== ctx.ref.type) return `${ctx.ref.id} is ${node.label}`;
      return null;
    }
    case 'absent': {
      if (!ctx.ref) return 'object key is required';
      if (ctx.graph.hasNode(ctx.ref.id)) return `${ctx.ref.type} ${ctx.ref.key} already exists`;
      return null;
    }
    case 'declared-properties': {
      const spec = ctx.ref ? typeSpec(ctx.model, ctx.ref.type) : null;
      if (!spec) return `unknown type ${ctx.ref?.type || ''}`.trim();
      const props = plainObject(ctx.properties) || {};
      const unknown = Object.keys(props).filter(k => !spec.properties.some(p => p.name === k));
      if (!Object.keys(props).length && ctx.action.kind === 'set') return 'properties must name at least one field';
      if (unknown.length) return `properties not declared on ${spec.name}: ${unknown.join(', ')}`;
      return null;
    }
    case 'property': {
      if (!ctx.ref || !ctx.graph.hasNode(ctx.ref.id)) return `${ctx.ref?.type || 'object'} does not exist`;
      const value = ctx.graph.getNode(ctx.ref.id).props?.[pre.name];
      if (Object.prototype.hasOwnProperty.call(pre, 'equals') && value !== pre.equals) {
        return `${pre.name} is ${JSON.stringify(value ?? null)}, expected ${JSON.stringify(pre.equals)}`;
      }
      if (Array.isArray(pre.in) && !pre.in.includes(value)) return `${pre.name} is not one of ${pre.in.join(', ')}`;
      return null;
    }
    case 'endpoints-exist': {
      for (const effect of ctx.effects) {
        if (effect.op !== 'addLink' && effect.op !== 'removeLink') continue;
        const from = endpoint(effect.from);
        const to = endpoint(effect.to);
        if (!from || !to) return 'from and to must be { type, id }';
        if (!ctx.graph.hasNode(from.id)) return `${from.type} ${from.key} does not exist`;
        if (!ctx.graph.hasNode(to.id)) return `${to.type} ${to.key} does not exist`;
      }
      return null;
    }
    case 'link-exists': {
      for (const effect of ctx.effects) {
        if (effect.op !== 'removeLink') continue;
        const from = endpoint(effect.from);
        const to = endpoint(effect.to);
        if (!from || !to || typeof effect.type !== 'string') return 'from, to, and type are required';
        if (!ctx.graph.getEdge(edgeId(effect.type, from.id, to.id))) return `link ${effect.type} is absent`;
      }
      return null;
    }
    case 'link': {
      const from = endpoint(subst(pre.from, ctx.parameters));
      const to = endpoint(subst(pre.to, ctx.parameters));
      if (!from || !to || typeof pre.type !== 'string') return 'link precondition needs type, from, and to';
      const exists = !!ctx.graph.getEdge(edgeId(pre.type, from.id, to.id));
      const want = pre.exists !== false;
      if (want && !exists) return `link ${pre.type} is absent`;
      if (!want && exists) return `link ${pre.type} already exists`;
      return null;
    }
    default: {
      const unexpected = pre.op;
      throw new Error(`Unknown precondition ${unexpected}`);
    }
  }
}

function preconditionFailures(model, action, parameters, graph) {
  const effects = effectsOf(action, parameters);
  const ref = objectContext(model, action, parameters);
  const properties = parameters.properties;
  const ctx = { model, action, parameters, graph, effects, ref, properties };
  const failures = [];
  for (const pre of action.preconditions || []) {
    const message = evaluatePrecondition(pre, ctx);
    if (message) failures.push(message);
  }
  if (failures.length) return failures;
  if (action.kind !== 'declared') return failures;
  for (const effect of effects) {
    switch (effect.op) {
      case 'create': {
        const message = evaluatePrecondition({ op: 'absent' }, { ...ctx, ref: objectRef(effect.type, effect.key), properties: effect.properties });
        if (message) failures.push(message);
        const declared = evaluatePrecondition({ op: 'declared-properties' }, { ...ctx, ref: objectRef(effect.type, effect.key), properties: effect.properties, action: { ...action, kind: 'create' } });
        if (declared) failures.push(declared);
        break;
      }
      case 'set': {
        const message = evaluatePrecondition({ op: 'exists' }, { ...ctx, ref: objectRef(effect.type, effect.id) });
        if (message) failures.push(message);
        const declared = evaluatePrecondition({ op: 'declared-properties' }, { ...ctx, ref: objectRef(effect.type, effect.id), properties: effect.properties, action: { ...action, kind: 'set' } });
        if (declared) failures.push(declared);
        break;
      }
      case 'addLink': {
        const message = evaluatePrecondition({ op: 'endpoints-exist' }, ctx);
        if (message) failures.push(message);
        break;
      }
      case 'removeLink': {
        const message = evaluatePrecondition({ op: 'link-exists' }, ctx);
        if (message) failures.push(message);
        break;
      }
      default: {
        const unexpected = effect.op;
        throw new Error(`Unknown effect ${unexpected}`);
      }
    }
  }
  return failures;
}

function stampFor(graph, id, ingest, patch) {
  const { props: stamp, onCreate } = ingestStamp(ingest);
  const prior = graph.getNode(id) || graph.getEdge(id);
  const prevRuns = Array.isArray(prior?.props?.source_runs) ? prior.props.source_runs.filter(x => typeof x === 'string') : [];
  const run = stamp.source_run;
  const source_runs = run && !prevRuns.includes(run) ? [...prevRuns, run] : [...prevRuns];
  const props = { ...stamp, ...patch };
  if (run) props.source_runs = source_runs;
  const create = { ...onCreate };
  for (const key of Object.keys(props)) delete create[key];
  return { props, onCreate, runId: run || null };
}

function changedKeys(before, after) {
  const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
  const from = {}, to = {};
  let any = false;
  for (const key of keys) {
    const a = before?.[key] ?? null;
    const b = after?.[key] ?? null;
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      from[key] = a;
      to[key] = b;
      any = true;
    }
  }
  return any ? { before: from, after: to } : null;
}

/**
 * The writes an action would make. Preconditions that fail are returned and no writes are planned.
 * Domain and datatype checks are SHACL, not this function.
 */
function emptyPlan(failures) {
  return { failures, changes: [], nodes: [], edges: [] };
}

function markingKnown(graph, marking) {
  const policy = policyFor(graph);
  return typeof marking === 'string' && !!policy.catalog[marking];
}

function planSetMarking(model, parameters, graph, ingest) {
  const ref = objectRef(parameters.type, parameters.id);
  if (!ref || !typeSpec(model, ref.type)) return emptyPlan([`unknown type ${parameters.type || ''}`.trim()]);
  if (!graph.hasNode(ref.id)) return emptyPlan([`${ref.type} ${ref.key} does not exist`]);
  if (!markingKnown(graph, parameters.marking)) return emptyPlan([`unknown marking ${parameters.marking}`]);
  const current = graph.getNode(ref.id);
  const stamped = stampFor(graph, ref.id, ingest, { marking: parameters.marking });
  const before = current?.props?.marking ?? null;
  const changes = before === parameters.marking ? [] : [{
    kind: 'node', op: 'upsert', id: ref.id, before: { marking: before }, after: { marking: parameters.marking },
  }];
  return {
    failures: [],
    changes,
    nodes: [{ op: 'upsert', id: ref.id, label: ref.type, key: ref.key, props: stamped.props, onCreate: stamped.onCreate, runId: stamped.runId }],
    edges: [],
  };
}

function planSetPropertyMarking(model, parameters, graph, ingest) {
  const ref = objectRef(parameters.type, parameters.id);
  const spec = ref && typeSpec(model, ref.type);
  if (!spec) return emptyPlan([`unknown type ${parameters.type || ''}`.trim()]);
  if (!graph.hasNode(ref.id)) return emptyPlan([`${ref.type} ${ref.key} does not exist`]);
  if (!spec.properties.some(prop => prop.name === parameters.property)) return emptyPlan([`properties not declared on ${spec.name}: ${parameters.property}`]);
  if (!markingKnown(graph, parameters.marking)) return emptyPlan([`unknown marking ${parameters.marking}`]);
  const current = graph.getNode(ref.id);
  const prev = parsePropertyMarkings(current?.props?.property_markings);
  const next = { ...prev, [parameters.property]: parameters.marking };
  const encoded = propertyMarkingsJson(next);
  const stamped = stampFor(graph, ref.id, ingest, { property_markings: encoded });
  const before = prev[parameters.property] ?? null;
  const changes = before === parameters.marking ? [] : [{
    kind: 'node', op: 'upsert', id: ref.id,
    before: { [parameters.property]: before },
    after: { [parameters.property]: parameters.marking },
  }];
  return {
    failures: [],
    changes,
    nodes: [{ op: 'upsert', id: ref.id, label: ref.type, key: ref.key, props: stamped.props, onCreate: stamped.onCreate, runId: stamped.runId }],
    edges: [],
  };
}

function planReview(model, action, parameters, graph, ingest) {
  const proposal = graph.getProposal?.(parameters.proposalId);
  if (!proposal) return emptyPlan(['proposal not found']);
  if (proposal.status !== 'pending' && proposal.status !== 'deferred') return emptyPlan([`proposal is ${proposal.status}`]);
  const reviewer = parameters.reviewer || null;
  if (action.kind === 'rejectLink' || action.kind === 'deferLink') {
    const status = action.kind === 'rejectLink' ? 'rejected' : 'deferred';
    const rejectedHashes = status === 'rejected'
      ? [...new Set([...(proposal.rejectedHashes || []), proposal.inputHash])]
      : proposal.rejectedHashes || [];
    return {
      failures: [],
      changes: [{ kind: 'proposal', op: status, id: proposal.id, before: { status: proposal.status }, after: { status } }],
      nodes: [],
      edges: [],
      proposal: { ...proposal, status, reviewer, reviewedAt: ingest.at, rejectedHashes },
    };
  }
  const fromNode = graph.getNode(proposal.leftId);
  const toNode = graph.getNode(proposal.rightId);
  if (!fromNode || !toNode) return emptyPlan(['both endpoints must exist']);
  const linkParams = {
    type: proposal.linkType,
    from: { type: fromNode.label, id: fromNode.id },
    to: { type: toNode.label, id: toNode.id },
    properties: {
      proposal_id: proposal.id,
      reviewer,
      match_probability: proposal.probability,
      match_run: proposal.runId,
    },
  };
  const plan = planAction(model, { ...action, kind: 'addLink', preconditions: [{ op: 'endpoints-exist' }] }, linkParams, graph, ingest);
  if (plan.failures.length) return plan;
  const edge = plan.edges.find(item => item.op === 'upsert');
  plan.proposal = {
    ...proposal,
    status: 'accepted',
    reviewer,
    reviewedAt: ingest.at,
    edgeId: edge?.id || null,
    leftType: fromNode.label,
    rightType: toNode.label,
  };
  plan.changes.push({
    kind: 'proposal', op: 'accept', id: proposal.id,
    before: { status: proposal.status }, after: { status: 'accepted', edgeId: edge?.id || null },
  });
  return plan;
}

function planAcceptMatch(parameters, graph, ingest) {
  const proposal = graph.getProposal?.(parameters.proposalId);
  if (!proposal) return emptyPlan(['proposal not found']);
  if (proposal.status !== 'pending' && proposal.status !== 'deferred') return emptyPlan([`proposal is ${proposal.status}`]);
  const fromNode = graph.getNode(proposal.leftId);
  const toNode = graph.getNode(proposal.rightId);
  if (!fromNode || !toNode) return emptyPlan(['both endpoints must exist']);
  const reviewer = parameters.reviewer || null;
  const edge = {
    op: 'upsert',
    id: `${fromNode.id}-[${proposal.linkType}]->${toNode.id}`,
    type: proposal.linkType,
    from: fromNode.id,
    to: toNode.id,
    props: {
      proposal_id: proposal.id,
      reviewer,
      match_probability: proposal.probability,
      match_run: proposal.runId,
    },
  };
  return {
    failures: [],
    changes: [{
      kind: 'proposal', op: 'accept', id: proposal.id,
      before: { status: proposal.status }, after: { status: 'accepted', edgeId: edge.id },
    }],
    nodes: [],
    edges: [edge],
    proposal: {
      ...proposal,
      status: 'accepted',
      reviewer,
      reviewedAt: ingest.at,
      edgeId: edge.id,
      leftType: fromNode.label,
      rightType: toNode.label,
    },
  };
}

function planSplitMatch(parameters, graph, ingest) {
  if (!parameters.clusterId || !parameters.recordId) return emptyPlan(['clusterId and recordId are required']);
  const proposal = parameters.proposalId ? graph.getProposal?.(parameters.proposalId) : null;
  return {
    failures: [],
    changes: [{
      kind: 'cluster', op: 'split', id: parameters.clusterId,
      before: { recordId: parameters.recordId },
      after: { split: true, reviewer: parameters.reviewer || null, at: ingest.at },
    }],
    nodes: [],
    edges: [],
    proposal: proposal ? { ...proposal, status: 'split', reviewer: parameters.reviewer || null, reviewedAt: ingest.at } : null,
  };
}

function planGoverned(model, action, parameters, graph, ingest) {
  switch (action.kind) {
    case 'setMarking':
      return planSetMarking(model, parameters, graph, ingest);
    case 'setPropertyMarking':
      return planSetPropertyMarking(model, parameters, graph, ingest);
    case 'acceptLink':
    case 'rejectLink':
    case 'deferLink':
      return planReview(model, action, parameters, graph, ingest);
    case 'acceptMatch':
      return planAcceptMatch(parameters, graph, ingest);
    case 'rejectMatch':
      return planReview(model, { ...action, kind: 'rejectLink' }, parameters, graph, ingest);
    case 'splitMatch':
      return planSplitMatch(parameters, graph, ingest);
    default: {
      const unexpected = action.kind;
      throw new Error(`Unknown action kind ${unexpected}`);
    }
  }
}

export function planAction(model, action, parameters, graph, ingest) {
  if (GOVERNED.has(action.kind)) return planGoverned(model, action, parameters, graph, ingest);
  const failures = preconditionFailures(model, action, parameters, graph);
  if (failures.length) return { failures, changes: [], nodes: [], edges: [] };
  const effects = effectsOf(action, parameters);
  const nodes = [], edges = [], changes = [];
  for (const effect of effects) {
    switch (effect.op) {
      case 'create': {
        const spec = typeSpec(model, effect.type);
        const ref = objectRef(effect.type, effect.key);
        const patch = plainObject(effect.properties) || {};
        const stamped = stampFor(graph, ref.id, ingest, patch);
        nodes.push({ op: 'upsert', id: ref.id, label: ref.type, key: ref.key, props: stamped.props, onCreate: stamped.onCreate, runId: stamped.runId });
        changes.push({ kind: 'node', op: 'upsert', id: ref.id, before: null, after: typedValues(spec.properties, patch) });
        break;
      }
      case 'set': {
        const spec = typeSpec(model, effect.type);
        const ref = objectRef(effect.type, effect.id);
        const current = graph.getNode(ref.id);
        const patch = plainObject(effect.properties) || {};
        const stamped = stampFor(graph, ref.id, ingest, patch);
        const before = typedValues(spec.properties, current?.props);
        const after = { ...before, ...typedValues(spec.properties, patch) };
        nodes.push({ op: 'upsert', id: ref.id, label: ref.type, key: ref.key, props: stamped.props, onCreate: stamped.onCreate, runId: stamped.runId });
        const diff = changedKeys(before, after);
        if (diff) changes.push({ kind: 'node', op: 'upsert', id: ref.id, before: diff.before, after: diff.after });
        break;
      }
      case 'addLink': {
        const from = endpoint(effect.from);
        const to = endpoint(effect.to);
        const spec = linkSpec(model, effect.type);
        const id = edgeId(effect.type, from.id, to.id);
        const patch = plainObject(effect.properties) || {};
        const current = graph.getEdge(id);
        const stamped = stampFor(graph, id, ingest, patch);
        edges.push({ op: 'upsert', id, type: effect.type, from: from.id, to: to.id, fromLabel: from.type, toLabel: to.type, props: stamped.props, onCreate: stamped.onCreate, runId: stamped.runId });
        const before = current ? typedValues(spec?.properties || [], current.props) : null;
        const after = typedValues(spec?.properties || [], patch);
        const diff = changedKeys(before || {}, after);
        if (!current || diff) changes.push({ kind: 'edge', op: 'upsert', id, type: effect.type, from: from.id, to: to.id, before, after });
        break;
      }
      case 'removeLink': {
        const from = endpoint(effect.from);
        const to = endpoint(effect.to);
        const spec = linkSpec(model, effect.type);
        const id = edgeId(effect.type, from.id, to.id);
        const current = graph.getEdge(id);
        edges.push({ op: 'delete', id, type: effect.type, from: from.id, to: to.id, fromLabel: from.type, toLabel: to.type });
        changes.push({ kind: 'edge', op: 'delete', id, type: effect.type, from: from.id, to: to.id, before: typedValues(spec?.properties || [], current?.props), after: null });
        break;
      }
      default: {
        const unexpected = effect.op;
        throw new Error(`Unknown effect ${unexpected}`);
      }
    }
  }
  return { failures: [], changes, nodes, edges };
}

function proposedNodes(graph, plan) {
  return plan.nodes.filter(n => n.op === 'upsert').map(n => {
    const prev = graph.getNode(n.id)?.props || {};
    return { id: n.id, label: n.label, key: n.key, props: { ...prev, ...n.props } };
  });
}

function proposedEdges(plan) {
  return plan.edges.filter(e => e.op === 'upsert').map(e => ({
    id: e.id, type: e.type, from: e.from, to: e.to, fromLabel: e.fromLabel, toLabel: e.toLabel, props: e.props,
  }));
}

async function shapeViolations(graph, tboxId, plan) {
  const mode = shaclMode(graph.validation?.mode);
  if (mode === 'off' || mode === 'broken') return { mode, violations: [] };
  const compiled = await shaclEngine(tboxId);
  const violations = [];
  for (const node of proposedNodes(graph, plan)) {
    const result = validateWith(compiled.engine, compiled.tbox, node);
    if (!result.ok) violations.push(...result.violations);
  }
  for (const edge of proposedEdges(plan)) violations.push(...checkEdge(compiled.tbox, edge));
  return { mode, violations };
}

function qualityPlan(plan) {
  return {
    nodes: plan.nodes.filter(n => n.op === 'upsert').map(n => ({ id: n.id, label: n.label, key: n.key, props: n.props, implicit: false })),
    edges: plan.edges.filter(e => e.op === 'upsert').map(e => ({ id: e.id, type: e.type, from: e.from, to: e.to, implicitFrom: false, implicitTo: false })),
  };
}

function actionFlow(model, action, expectations) {
  const flow = {
    id: `action:${model.id}:${action.name}`,
    name: action.name,
    kind: 'action',
    provenance: true,
    dataset: model.id,
    steps: [{ id: action.name, type: 'action', config: { action: action.name, tbox: model.id } }],
    links: [],
  };
  if (expectations) flow.expectations = expectations;
  return flow;
}

function entitiesOf(action, parameters) {
  const names = [];
  if (typeof parameters?.type === 'string') names.push(parameters.type);
  if (action.object) names.push(action.object);
  const from = endpoint(parameters?.from);
  const to = endpoint(parameters?.to);
  if (from) names.push(from.type);
  if (to) names.push(to.type);
  if (typeof parameters?.type === 'string' && (action.kind === 'addLink' || action.kind === 'removeLink')) names.push(parameters.type);
  return [...new Set(names)];
}

async function authorize(engine, actor, entities) {
  if (!engine) return { allow: true, why: null };
  // The studio registers a type when a row exists. An action is what creates the first row, so register
  // the types it names first. The decision is still default-deny: an analyst has no write rule.
  if (entities.length && engine.store?.register) {
    engine.store.register({ nodeTypes: entities.map(label => ({ label, props: [] })), edgeTypes: [] });
  }
  const subject = engine.subject(actor);
  if (!subject) return { allow: false, why: `unknown actor ${actor}` };
  const targets = entities.length ? entities : ['Project'];
  for (const entity of targets) {
    const decision = await engine.decide({ subject, action: 'write', entity, env: { via: 'action' } });
    if (!decision.allow) return { allow: false, why: decision.trace?.at(-1) || 'denied' };
  }
  return { allow: true, why: null };
}

function recordAudit(graph, row) {
  if (ACTIONS_WRONG() && row.result !== 'applied') return null;
  return graph.appendActionAudit(row);
}

// STREAMGRAPH_ACTIONS=wrong: the row is updated with SQL and the sink adapter is called here.
// The change log is not appended, so a sync-out cycle has nothing to send.
async function writePastTheChangeLog(graph, plan, sync) {
  for (const node of plan.nodes) {
    if (node.op !== 'upsert') continue;
    const prev = graph.getNode(node.id)?.props || {};
    const merged = { ...prev, ...node.props };
    graph.db.prepare('INSERT INTO nodes(id,label,key,props) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET label=excluded.label, key=excluded.key, props=excluded.props')
      .run(node.id, node.label, node.key, JSON.stringify(merged));
  }
  for (const edge of plan.edges) {
    if (edge.op === 'delete') {
      graph.db.prepare('DELETE FROM edges WHERE id=?').run(edge.id);
      continue;
    }
    const prev = graph.getEdge(edge.id)?.props || {};
    const merged = { ...prev, ...edge.props };
    graph.db.prepare('INSERT INTO edges(id,type,src,dst,props) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET props=excluded.props')
      .run(edge.id, edge.type, edge.from, edge.to, JSON.stringify(merged));
  }
  if (typeof sync?.adapter === 'function' && Array.isArray(sync.sinks)) {
    const batch = {
      nodes: plan.nodes.filter(n => n.op === 'upsert').map(n => ({ label: n.label, key: n.key, props: n.props })),
      edges: plan.edges.filter(e => e.op === 'upsert').map(e => ({ type: e.type, from: e.from, to: e.to, props: e.props })),
      delNodes: [],
      delEdges: plan.edges.filter(e => e.op === 'delete').map(e => ({ type: e.type, from: e.from, to: e.to })),
    };
    for (const sink of sync.sinks.filter(s => s.enabled !== false)) await sync.adapter(sink).apply(batch);
  }
}

function commitPlan(graph, plan, txAt) {
  let nodesWritten = 0, edgesWritten = 0, edgesDeleted = 0;
  for (const edge of plan.edges) {
    if (edge.op !== 'delete') continue;
    graph.deleteEdge(edge.id);
    edgesDeleted++;
  }
  for (const node of plan.nodes) {
    graph.upsertNode(node.id, node.label, node.key, node.props, { onCreate: node.onCreate, runId: node.runId, txAt });
    nodesWritten++;
  }
  for (const edge of plan.edges) {
    if (edge.op !== 'upsert') continue;
    graph.upsertEdge(edge.type, edge.from, edge.to, edge.props, { onCreate: edge.onCreate, runId: edge.runId, txAt });
    edgesWritten++;
  }
  if (plan.proposal) graph.saveProposal(plan.proposal);
  return { nodes: nodesWritten, edges: edgesWritten, deletedNodes: 0, deletedEdges: edgesDeleted };
}

function outcome(partial) {
  return {
    action: partial.action,
    actor: partial.actor,
    parameters: partial.parameters,
    dryRun: !!partial.dryRun,
    result: partial.result,
    allow: !!partial.allow,
    runId: partial.runId ?? null,
    changes: partial.changes || [],
    violations: partial.violations || [],
    quality: partial.quality || null,
    detail: partial.detail || null,
    audit: partial.audit || null,
    versionId: partial.versionId ?? null,
  };
}

/**
 * Apply one action, or report the plan when dryRun is set.
 * Rejections (precondition, SHACL strict, ABAC, a block gate) do not write the graph.
 * Each attempt is an audit row unless this is a dry run.
 */
export async function applyAction(graph, request, opts = {}) {
  const parameters = plainObject(request?.parameters) || request?.parameters || {};
  const actionName = typeof request?.action === 'string' ? request.action : '';
  const actor = typeof (request?.actor ?? opts.actor) === 'string' ? (request?.actor ?? opts.actor) : '';
  const dryRun = request?.dryRun === true || opts.dryRun === true;
  const tboxId = opts.tboxId || request?.tbox || graph.validation?.tbox || null;
  const at = new Date().toISOString();
  const base = { action: actionName, actor, parameters, dryRun, at };

  const finish = (partial) => {
    const body = outcome({ ...base, ...partial });
    if (dryRun) return body;
    const audit = recordAudit(graph, {
      at, action: actionName || 'unknown', actor: actor || '',
      parameters: plainObject(parameters) || {},
      before: (partial.changes || []).map(c => ({ kind: c.kind, id: c.id, op: c.op, values: c.before })),
      after: (partial.changes || []).map(c => ({ kind: c.kind, id: c.id, op: c.op, values: c.after })),
      runId: partial.runId ?? null,
      result: partial.result,
      allow: !!partial.allow,
      detail: partial.detail || null,
    });
    return { ...body, audit };
  };

  if (!ACTOR.test(actor)) return finish({ result: 'rejected-precondition', allow: false, detail: { failures: ['actor must be a local name'] } });
  if (!tboxId) return finish({ result: 'rejected-precondition', allow: false, detail: { failures: ['no TBox'] } });

  let model, schema, catalog;
  try {
    schema = opts.schema || loadTboxSchema(tboxId);
    model = objectModel(tboxId, schema);
    catalog = actionCatalog(model, { schema, declarations: opts.declarations || request?.declarations });
  } catch (e) {
    const auth = await authorize(opts.engine, actor, []);
    if (!auth.allow) return finish({ result: 'denied', allow: false, detail: { failures: [auth.why || 'denied'] } });
    return finish({ result: 'rejected-precondition', allow: true, detail: { failures: [e.message] } });
  }
  const action = catalog.find(a => a.name === actionName);
  const auth = await authorize(opts.engine, actor, action ? entitiesOf(action, parameters) : entitiesOf({ object: null }, parameters));
  if (!auth.allow) return finish({ result: 'denied', allow: false, detail: { failures: [auth.why || 'denied'] } });
  if (!action) return finish({ result: 'rejected-precondition', allow: true, detail: { failures: [`unknown action ${actionName}`] } });
  if (GOVERNED.has(action.kind) && !parameters.reviewer && (action.kind === 'acceptLink' || action.kind === 'rejectLink' || action.kind === 'deferLink' || action.kind === 'acceptMatch' || action.kind === 'rejectMatch' || action.kind === 'splitMatch')) {
    parameters.reviewer = actor;
  }

  const problems = parameterProblems(action, parameters);
  if (problems.length) return finish({ result: 'rejected-precondition', allow: true, detail: { failures: problems } });

  const runId = randomUUID();
  const ingest = { step: `action:${action.name}`, type: 'action', ref: action.name, vintage: model.version, at, run: runId };
  const plan = planAction(model, action, parameters, graph, ingest);
  if (plan.failures.length) return finish({ result: 'rejected-precondition', allow: true, changes: [], detail: { failures: plan.failures } });

  const expectations = action.expectations || (Array.isArray(opts.expectations) ? opts.expectations : (Array.isArray(request?.expectations) ? request.expectations : null));
  let quality = null;
  if (expectations) {
    const flow = actionFlow(model, action, expectations);
    quality = evaluateExpectations(expectations, {
      records: [],
      plan: qualityPlan(plan),
      previous: previousQualityCounts(graph, flow.id, runId),
      now: Date.now(),
    });
    if (quality.blocked) {
      if (dryRun) return finish({ result: 'blocked', allow: true, changes: plan.changes, quality, detail: { summary: quality.summary } });
      const pipeline = openPipeline(graph, flow, runId);
      const handle = await beginRun(pipeline);
      pipeline.qualityReport = quality;
      const run = finishRun(pipeline, handle, 'blocked', new QualityBlocked(quality));
      return finish({ result: 'blocked', allow: true, runId: run?.runId || null, changes: plan.changes, quality, detail: { summary: quality.summary } });
    }
  }

  const shaped = await shapeViolations(graph, tboxId, plan);
  if (shaped.mode === 'strict' && shaped.violations.length) {
    if (graph.validation) {
      graph.validation.violations.push(...shaped.violations);
      graph.validation.rejected += 1;
    }
    return finish({
      result: 'rejected-validation', allow: true, changes: plan.changes, violations: shaped.violations,
      detail: { failures: shaped.violations.map(v => v.message) },
    });
  }

  if (dryRun) {
    return finish({
      result: 'would-apply', allow: true, changes: plan.changes, violations: shaped.violations, quality,
      detail: shaped.violations.length ? { violations: shaped.violations.map(v => v.message) } : null,
    });
  }

  const flow = actionFlow(model, action, expectations);
  const pipeline = openPipeline(graph, flow, runId);
  const handle = await beginRun(pipeline);
  const fingerprint = createHash('sha256').update(stableJson(parameters)).digest('hex');
  handle.run.inputs = [{ step: action.name, type: 'action', ref: action.name, vintage: model.version, fingerprint, fingerprintKind: 'parameters' }];
  try {
    if (ACTIONS_WRONG()) await writePastTheChangeLog(graph, plan, opts.sync);
    else pipeline.writes = { ...pipeline.writes, ...commitPlan(graph, plan, at) };
  } catch (e) {
    finishRun(pipeline, handle, 'failed', e);
    throw e;
  }
  pipeline.qualityReport = quality;
  const run = finishRun(pipeline, handle, 'succeeded');
  if (!ACTIONS_WRONG() && opts.sync?.cycle) await opts.sync.cycle();
  return finish({
    result: 'applied', allow: true, runId: run?.runId || runId, changes: plan.changes,
    violations: shaped.violations, quality, versionId: graph.latestDatasetVersion?.(flow.id)?.versionId || null,
  });
}

function openPipeline(graph, flow, runId) {
  return {
    graph,
    flow,
    runId,
    writes: { nodes: 0, edges: 0, deletedNodes: 0, deletedEdges: 0 },
    lastErrors: [],
    stats: {},
    qualityReport: null,
    finalWatermarks: null,
    resumedFrom: null,
  };
}

export function listAudit(graph, filter = {}) {
  return graph.listActionAudit(filter);
}
