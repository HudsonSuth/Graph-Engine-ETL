var mS=Object.create;var ec=Object.defineProperty;var yS=Object.getOwnPropertyDescriptor;var vS=Object.getOwnPropertyNames;var bS=Object.getPrototypeOf,xS=Object.prototype.hasOwnProperty;var pe=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},tc=(e,t)=>{for(var n in t)ec(e,n,{get:t[n],enumerable:!0})},SS=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of vS(t))!xS.call(e,r)&&r!==n&&ec(e,r,{get:()=>t[r],enumerable:!(a=yS(t,r))||a.enumerable});return e};var Ne=(e,t,n)=>(n=e!=null?mS(bS(e)):{},SS(t||!e||!e.__esModule?ec(n,"default",{value:e,enumerable:!0}):n,e));var yn=pe((VR,nc)=>{"use strict";var La=typeof Reflect=="object"?Reflect:null,vh=La&&typeof La.apply=="function"?La.apply:function(t,n,a){return Function.prototype.apply.call(t,n,a)},co;La&&typeof La.ownKeys=="function"?co=La.ownKeys:Object.getOwnPropertySymbols?co=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:co=function(t){return Object.getOwnPropertyNames(t)};function wS(e){console&&console.warn&&console.warn(e)}var xh=Number.isNaN||function(t){return t!==t};function we(){we.init.call(this)}nc.exports=we;nc.exports.once=_S;we.EventEmitter=we;we.prototype._events=void 0;we.prototype._eventsCount=0;we.prototype._maxListeners=void 0;var bh=10;function uo(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Funct\
ion. Received type '+typeof e)}Object.defineProperty(we,"defaultMaxListeners",{enumerable:!0,get:function(){return bh},set:function(e){if(typeof e!="number"||e<0||xh(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");bh=e}});we.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};we.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||xh(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function Sh(e){return e._maxListeners===void 0?we.defaultMaxListeners:e._maxListeners}
we.prototype.getMaxListeners=function(){return Sh(this)};we.prototype.emit=function(t){for(var n=[],a=1;a<arguments.length;a++)n.push(arguments[a]);var r=t==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(n.length>0&&(o=n[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[t];if(l===void 0)return!1;if(typeof l=="function")vh(l,this,n);else for(var c=l.length,u=_h(l,c),a=0;a<c;++a)vh(u[a],this,n);return!0};function wh(e,t,n,a){var r,i,o;if(uo(n),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",t,n.listener?n.listener:n),i=e._events),o=i[t]),o===void 0)o=i[t]=n,++e._eventsCount;else if(typeof o=="function"?
o=i[t]=a?[n,o]:[o,n]:a?o.unshift(n):o.push(n),r=Sh(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=o.length,wS(s)}return e}we.prototype.addListener=function(t,n){return wh(this,t,n,!1)};we.prototype.on=we.prototype.addListener;we.prototype.prependListener=function(t,n){return wh(this,t,n,!0)};function kS(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function kh(e,t,n){var a={fired:!1,wrapFn:void 0,target:e,type:t,listener:n},r=kS.bind(a);return r.
listener=n,a.wrapFn=r,r}we.prototype.once=function(t,n){return uo(n),this.on(t,kh(this,t,n)),this};we.prototype.prependOnceListener=function(t,n){return uo(n),this.prependListener(t,kh(this,t,n)),this};we.prototype.removeListener=function(t,n){var a,r,i,o,s;if(uo(n),r=this._events,r===void 0)return this;if(a=r[t],a===void 0)return this;if(a===n||a.listener===n)--this._eventsCount===0?this._events=Object.create(null):(delete r[t],r.removeListener&&this.emit("removeListener",t,a.listener||n));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===n||a[o].listener===n){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():TS(a,i),a.length===1&&(r[t]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",t,s||n)}return this};we.prototype.off=we.prototype.removeListener;
we.prototype.removeAllListeners=function(t){var n,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[t]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(n=a[t],typeof n=="function")this.removeListener(t,n);else if(n!==void 0)for(r=n.length-1;r>=0;r--)this.removeListener(t,n[r]);return this};function Th(e,t,n){var a=e._events;if(a===void 0)return[];var r=a[t];return r===void 0?[]:typeof r=="function"?n?[r.listener||
r]:[r]:n?ES(r):_h(r,r.length)}we.prototype.listeners=function(t){return Th(this,t,!0)};we.prototype.rawListeners=function(t){return Th(this,t,!1)};we.listenerCount=function(e,t){return typeof e.listenerCount=="function"?e.listenerCount(t):Eh.call(e,t)};we.prototype.listenerCount=Eh;function Eh(e){var t=this._events;if(t!==void 0){var n=t[e];if(typeof n=="function")return 1;if(n!==void 0)return n.length}return 0}we.prototype.eventNames=function(){return this._eventsCount>0?co(this._events):[]};function _h(e,t){for(var n=new Array(t),a=0;a<t;++a)n[a]=e[a];return n}function TS(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function ES(e){for(var t=new Array(e.length),n=0;n<t.length;++n)t[n]=e[n].listener||e[n];return t}function _S(e,t){return new Promise(function(n,a){function r(o){e.removeListener(
t,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),n([].slice.call(arguments))}Ah(e,t,i,{once:!0}),t!=="error"&&AS(e,r,{once:!0})})}function AS(e,t,n){typeof e.on=="function"&&Ah(e,"error",t,n)}function Ah(e,t,n,a){if(typeof e.on=="function")a.once?e.once(t,n):e.on(t,n);else if(typeof e.addEventListener=="function")e.addEventListener(t,function r(i){a.once&&e.removeEventListener(t,r),n(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var Dt=pe((oD,fg)=>{fg.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var oi=pe(bs=>{function TE(e){return typeof e!="number"||isNaN(e)?1:e}function EE(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},n.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},n.fromEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i),n}function Dm(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){
return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},n.fromEntry=function(o,s){return r(s)},n.fromPartialEntry=n.fromEntry,n.fromMinimalEntry=n.fromEntry):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},n.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},n.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},n.fromMinimalEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i,n.fromMinimalEntry=i),n}bs.createNodeValueGetter=
EE;bs.createEdgeValueGetter=Dm;bs.createEdgeWeightGetter=function(e){return Dm(e,TE)}});var zm=pe((wI,Fm)=>{var Fe=0,Ae=1,me=2,ye=3,cn=4,un=5,be=6,Im=7,xs=8,Pm=9,_E=0,AE=1,CE=2,Be=0,St=1,Je=2,sa=3,_n=4,Me=5,tt=6,jt=7,Ht=8,Nm=3,Pt=10,ME=3,Ke=9,gu=10;Fm.exports=function(t,n,a){var r,i,o,s,l,c,u,d,f,p,g=n.length,m=a.length,y=t.adjustSizes,v=t.barnesHutTheta*t.barnesHutTheta,b,x,S,k,w,E,_,T=[];for(o=0;o<g;o+=Pt)n[o+cn]=n[o+me],n[o+un]=n[o+ye],n[o+me]=0,n[o+ye]=0;if(t.outboundAttractionDistribution){for(b=0,o=0;o<g;o+=Pt)b+=n[o+be];b/=g/Pt}if(t.barnesHutOptimize){var A=1/0,D=-1/0,C=1/0,L=-1/0,R,N,B;for(o=0;o<g;o+=Pt)A=Math.min(A,n[o+Fe]),D=Math.max(D,n[o+Fe]),C=Math.min(C,n[o+Ae]),L=Math.max(L,n[o+Ae]);var O=D-A,G=L-C;for(O>G?(C-=(O-G)/2,L=C+O):(A-=(G-O)/2,D=A+G),T[0+Be]=-1,T[0+St]=(A+D)/2,T[0+Je]=(C+L)/2,T[0+sa]=Math.max(D-A,L-C),T[0+_n]=-1,T[0+Me]=-1,T[0+tt]=0,T[0+jt]=0,T[0+Ht]=
0,r=1,o=0;o<g;o+=Pt)for(i=0,B=Nm;;)if(T[i+Me]>=0){n[o+Fe]<T[i+St]?n[o+Ae]<T[i+Je]?R=T[i+Me]:R=T[i+Me]+Ke:n[o+Ae]<T[i+Je]?R=T[i+Me]+Ke*2:R=T[i+Me]+Ke*3,T[i+jt]=(T[i+jt]*T[i+tt]+n[o+Fe]*n[o+be])/(T[i+tt]+n[o+be]),T[i+Ht]=(T[i+Ht]*T[i+tt]+n[o+Ae]*n[o+be])/(T[i+tt]+n[o+be]),T[i+tt]+=n[o+be],i=R;continue}else if(T[i+Be]<0){T[i+Be]=o;break}else{if(T[i+Me]=r*Ke,d=T[i+sa]/2,f=T[i+Me],T[f+Be]=-1,T[f+St]=T[i+St]-d,T[f+Je]=T[i+Je]-d,T[f+sa]=d,T[f+_n]=f+Ke,T[f+Me]=-1,T[f+tt]=0,T[f+jt]=0,T[f+Ht]=0,f+=Ke,T[f+Be]=-1,T[f+St]=T[i+St]-d,T[f+Je]=T[i+Je]+d,T[f+sa]=d,T[f+_n]=f+Ke,T[f+Me]=-1,T[f+tt]=0,T[f+jt]=0,T[f+Ht]=0,f+=Ke,T[f+Be]=-1,T[f+St]=T[i+St]+d,T[f+Je]=T[i+Je]-d,T[f+sa]=d,T[f+_n]=f+Ke,T[f+Me]=-1,T[f+tt]=0,T[f+jt]=0,T[f+Ht]=0,f+=Ke,T[f+Be]=-1,T[f+St]=T[i+St]+d,T[f+Je]=T[i+Je]+d,T[f+sa]=d,T[f+_n]=T[i+_n],
T[f+Me]=-1,T[f+tt]=0,T[f+jt]=0,T[f+Ht]=0,r+=4,n[T[i+Be]+Fe]<T[i+St]?n[T[i+Be]+Ae]<T[i+Je]?R=T[i+Me]:R=T[i+Me]+Ke:n[T[i+Be]+Ae]<T[i+Je]?R=T[i+Me]+Ke*2:R=T[i+Me]+Ke*3,T[i+tt]=n[T[i+Be]+be],T[i+jt]=n[T[i+Be]+Fe],T[i+Ht]=n[T[i+Be]+Ae],T[R+Be]=T[i+Be],T[i+Be]=-1,n[o+Fe]<T[i+St]?n[o+Ae]<T[i+Je]?N=T[i+Me]:N=T[i+Me]+Ke:n[o+Ae]<T[i+Je]?N=T[i+Me]+Ke*2:N=T[i+Me]+Ke*3,R===N)if(B--){i=R;continue}else{B=Nm;break}T[N+Be]=o;break}}if(t.barnesHutOptimize)for(x=t.scalingRatio,o=0;o<g;o+=Pt)for(i=0;;)if(T[i+Me]>=0)if(E=Math.pow(n[o+Fe]-T[i+jt],2)+Math.pow(n[o+Ae]-T[i+Ht],2),p=T[i+sa],4*p*p/E<v){if(S=n[o+Fe]-T[i+jt],k=n[o+Ae]-T[i+Ht],y===!0?E>0?(_=x*n[o+be]*T[i+tt]/E,n[o+me]+=S*_,n[o+ye]+=k*_):E<0&&(_=-x*n[o+be]*T[i+tt]/Math.sqrt(E),n[o+me]+=S*_,n[o+ye]+=k*_):E>0&&(_=x*n[o+be]*T[i+tt]/E,n[o+me]+=S*_,n[o+ye]+=
k*_),i=T[i+_n],i<0)break;continue}else{i=T[i+Me];continue}else{if(c=T[i+Be],c>=0&&c!==o&&(S=n[o+Fe]-n[c+Fe],k=n[o+Ae]-n[c+Ae],E=S*S+k*k,y===!0?E>0?(_=x*n[o+be]*n[c+be]/E,n[o+me]+=S*_,n[o+ye]+=k*_):E<0&&(_=-x*n[o+be]*n[c+be]/Math.sqrt(E),n[o+me]+=S*_,n[o+ye]+=k*_):E>0&&(_=x*n[o+be]*n[c+be]/E,n[o+me]+=S*_,n[o+ye]+=k*_)),i=T[i+_n],i<0)break;continue}else for(x=t.scalingRatio,s=0;s<g;s+=Pt)for(l=0;l<s;l+=Pt)S=n[s+Fe]-n[l+Fe],k=n[s+Ae]-n[l+Ae],y===!0?(E=Math.sqrt(S*S+k*k)-n[s+xs]-n[l+xs],E>0?(_=x*n[s+be]*n[l+be]/E/E,n[s+me]+=S*_,n[s+ye]+=k*_,n[l+me]-=S*_,n[l+ye]-=k*_):E<0&&(_=100*x*n[s+be]*n[l+be],n[s+me]+=S*_,n[s+ye]+=k*_,n[l+me]-=S*_,n[l+ye]-=k*_)):(E=Math.sqrt(S*S+k*k),E>0&&(_=x*n[s+be]*n[l+be]/E/E,n[s+me]+=S*_,n[s+ye]+=k*_,n[l+me]-=S*_,n[l+ye]-=k*_));for(f=t.gravity/t.scalingRatio,x=t.scalingRatio,
o=0;o<g;o+=Pt)_=0,S=n[o+Fe],k=n[o+Ae],E=Math.sqrt(Math.pow(S,2)+Math.pow(k,2)),t.strongGravityMode?E>0&&(_=x*n[o+be]*f):E>0&&(_=x*n[o+be]*f/E),n[o+me]-=S*_,n[o+ye]-=k*_;for(x=1*(t.outboundAttractionDistribution?b:1),u=0;u<m;u+=ME)s=a[u+_E],l=a[u+AE],d=a[u+CE],w=Math.pow(d,t.edgeWeightInfluence),S=n[s+Fe]-n[l+Fe],k=n[s+Ae]-n[l+Ae],y===!0?(E=Math.sqrt(S*S+k*k)-n[s+xs]-n[l+xs],t.linLogMode?t.outboundAttractionDistribution?E>0&&(_=-x*w*Math.log(1+E)/E/n[s+be]):E>0&&(_=-x*w*Math.log(1+E)/E):t.outboundAttractionDistribution?E>0&&(_=-x*w/n[s+be]):E>0&&(_=-x*w)):(E=Math.sqrt(Math.pow(S,2)+Math.pow(k,2)),t.linLogMode?t.outboundAttractionDistribution?E>0&&(_=-x*w*Math.log(1+E)/E/n[s+be]):E>0&&(_=-x*w*Math.log(1+E)/E):t.outboundAttractionDistribution?(E=1,_=-x*w/n[s+be]):(E=1,_=-x*w)),E>0&&(n[s+me]+=
S*_,n[s+ye]+=k*_,n[l+me]-=S*_,n[l+ye]-=k*_);var $,W,X,q,ae,Q;if(y===!0)for(o=0;o<g;o+=Pt)n[o+Pm]!==1&&($=Math.sqrt(Math.pow(n[o+me],2)+Math.pow(n[o+ye],2)),$>gu&&(n[o+me]=n[o+me]*gu/$,n[o+ye]=n[o+ye]*gu/$),W=n[o+be]*Math.sqrt((n[o+cn]-n[o+me])*(n[o+cn]-n[o+me])+(n[o+un]-n[o+ye])*(n[o+un]-n[o+ye])),X=Math.sqrt((n[o+cn]+n[o+me])*(n[o+cn]+n[o+me])+(n[o+un]+n[o+ye])*(n[o+un]+n[o+ye]))/2,q=.1*Math.log(1+X)/(1+Math.sqrt(W)),ae=n[o+Fe]+n[o+me]*(q/t.slowDown),n[o+Fe]=ae,Q=n[o+Ae]+n[o+ye]*(q/t.slowDown),n[o+Ae]=Q);else for(o=0;o<g;o+=Pt)n[o+Pm]!==1&&(W=n[o+be]*Math.sqrt((n[o+cn]-n[o+me])*(n[o+cn]-n[o+me])+(n[o+un]-n[o+ye])*(n[o+un]-n[o+ye])),X=Math.sqrt((n[o+cn]+n[o+me])*(n[o+cn]+n[o+me])+(n[o+un]+n[o+ye])*(n[o+un]+n[o+ye]))/2,q=n[o+Im]*Math.log(1+X)/(1+Math.sqrt(W)),n[o+Im]=Math.min(1,Math.sqrt(q*
(Math.pow(n[o+me],2)+Math.pow(n[o+ye],2))/(1+Math.sqrt(W)))),ae=n[o+Fe]+n[o+me]*(q/t.slowDown),n[o+Fe]=ae,Q=n[o+Ae]+n[o+ye]*(q/t.slowDown),n[o+Ae]=Q);return{}}});var Gm=pe(An=>{var si=10,Om=3;An.assign=function(e){e=e||{};var t=Array.prototype.slice.call(arguments).slice(1),n,a,r;for(n=0,r=t.length;n<r;n++)if(t[n])for(a in t[n])e[a]=t[n][a];return e};An.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&
e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};An.graphToByteArrays=function(e,t){var n=e.order,a=e.size,r={},i,o=new Float32Array(
n*si),s=new Float32Array(a*Om);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=si}),i=0,e.forEachEdge(function(l,c,u,d,f,p,g){var m=r[u],y=r[d],v=t(l,c,u,d,f,p,g);o[m+6]+=v,o[y+6]+=v,s[i]=m,s[i+1]=y,s[i+2]=v,i+=Om}),{nodes:o,edges:s}};An.assignLayoutChanges=function(e,t,n){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=t[a],i.y=t[a+1],a+=si,n?n(r,i):i})};An.readGraphPositions=function(e,t){var n=0;e.forEachNode(function(a,r){t[n]=r.x,t[n+1]=r.y,n+=si})};An.collectLayoutChanges=function(e,t,n){for(var a=e.nodes(),r={},i=0,o=0,s=t.length;i<s;i+=si){if(n){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=t[i],l.y=t[i+1],l=n(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]=
{x:t[i],y:t[i+1]};o++}return r};An.createWorker=function(t){var n=window.URL||window.webkitURL,a=t.toString(),r=n.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return n.revokeObjectURL(r),i}});var Bm=pe((TI,$m)=>{$m.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var mu=pe((EI,Um)=>{var LE=Dt(),RE=oi().createEdgeWeightGetter,DE=zm(),li=Gm(),IE=Bm();function Wm(e,t,n){if(!LE(t))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof n=="number"&&(n={iterations:n});var a=n.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=RE("getEdgeWeight"in n?n.getEdgeWeight:"weight").fromEntry,i=typeof n.outputReducer=="function"?n.outputReducer:null,o=li.assign({},IE,n.settings),s=li.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=li.graphToByteArrays(t,r),c;for(c=0;c<a;c++)DE(o,l.nodes,l.edges);
if(e){li.assignLayoutChanges(t,l.nodes,i);return}return li.collectLayoutChanges(t,l.nodes)}function PE(e){var t=typeof e=="number"?e:e.order;return{barnesHutOptimize:t>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(t)}}var pu=Wm.bind(null,!1);pu.assign=Wm.bind(null,!0);pu.inferSettings=PE;Um.exports=pu});var Ss=pe((_I,Hm)=>{function NE(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function jm(e,t){e=e||{};var n={};for(var a in t){var r=e[a],i=t[a];if(!NE(i)){n[a]=jm(r,i);continue}r===void 0?n[a]=i:n[a]=r}return n}Hm.exports=jm});var qm=pe((AI,Vm)=>{var FE=Dt();Vm.exports=function(t){if(!FE(t))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var n=t.type;return n!=="mixed"?n:t.directedSize===0&&t.undirectedSize===0||t.directedSize>0&&t.undirectedSize>0?"mixed":t.directedSize>0?"directed":"undirected"}});var ws=pe((CI,Km)=>{function Vt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Vt.prototype[Symbol.iterator]=function(){return this});Vt.of=function(){var e=arguments,t=e.length,n=0;return new Vt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Vt.empty=function(){var e=new Vt(function(){return{done:!0}});return e};Vt.fromSequence=function(e){var t=0,n=e.length;return new Vt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Vt.is=function(e){return e instanceof Vt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};Km.exports=Vt});var Ja=pe(qt=>{var zE=Math.pow(2,8)-1,OE=Math.pow(2,16)-1,GE=Math.pow(2,32)-1,$E=Math.pow(2,7)-1,BE=Math.pow(2,15)-1,WE=Math.pow(2,31)-1;qt.getPointerArray=function(e){var t=e-1;if(t<=zE)return Uint8Array;if(t<=OE)return Uint16Array;if(t<=GE)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};qt.getSignedPointerArray=function(e){var t=e-1;return t<=$E?Int8Array:t<=BE?Int16Array:t<=WE?Int32Array:Float64Array};qt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var UE={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};qt.getMinimalRepresentation=
function(e,t){var n=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=t?t(e[s]):e[s],i=qt.getNumberType(o),r=UE[i.name],r>a&&(a=r,n=i);return n};qt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};qt.concat=function(){var e=0,t,n,a;for(t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;var r=new arguments[0].constructor(e);for(t=0,n=0;t<a;t++)r.set(arguments[t],n),n+=arguments[t].length;return r};qt.indices=function(e){for(var t=qt.getPointerArray(e),n=new t(e),a=0;a<e;a++)n[a]=a;return n}});var Ym=pe((LI,Xm)=>{var yu=ws(),jE=Ja().getPointerArray;function Xe(e,t){arguments.length<2&&(t=e,e=Array);var n=jE(t);this.size=0,this.length=t,this.dense=new n(t),this.sparse=new n(t),this.vals=new e(t)}Xe.prototype.clear=function(){this.size=0};Xe.prototype.has=function(e){var t=this.sparse[e];return t<this.size&&this.dense[t]===e};Xe.prototype.get=function(e){var t=this.sparse[e];if(t<this.size&&this.dense[t]===e)return this.vals[t]};Xe.prototype.set=function(e,t){var n=this.sparse[e];return n<this.size&&this.dense[n]===e?(this.vals[n]=t,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=t,this.size++,this)};Xe.prototype.delete=function(e){var t=this.sparse[e];return t>=this.size||this.dense[t]!==e?!1:(t=this.dense[this.size-1],this.dense[this.sparse[e]]=t,this.
sparse[t]=this.sparse[e],this.size--,!0)};Xe.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=0;n<this.size;n++)e.call(t,this.vals[n],this.dense[n])};Xe.prototype.keys=function(){var e=this.size,t=this.dense,n=0;return new yu(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Xe.prototype.values=function(){var e=this.size,t=this.vals,n=0;return new yu(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Xe.prototype.entries=function(){var e=this.size,t=this.dense,n=this.vals,a=0;return new yu(function(){if(a<e){var r=[t[a],n[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(Xe.prototype[Symbol.iterator]=Xe.prototype.entries);Xe.prototype.inspect=function(){for(var e=new Map,t=0;t<this.size;t++)e.set(this.dense[t],this.vals[t]);
return Object.defineProperty(e,"constructor",{value:Xe,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Xe.prototype[Symbol.for("nodejs.util.inspect.custom")]=Xe.prototype.inspect);Xm.exports=Xe});var Jm=pe((RI,Zm)=>{var HE=ws(),VE=Ja().getPointerArray;function ft(e){var t=VE(e);this.start=0,this.size=0,this.capacity=e,this.dense=new t(e),this.sparse=new t(e)}ft.prototype.clear=function(){this.start=0,this.size=0};ft.prototype.has=function(e){if(this.size===0)return!1;var t=this.sparse[e],n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;return n&&this.dense[t]===e};ft.prototype.enqueue=function(e){var t=this.sparse[e];if(this.size!==0){var n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;if(n&&this.dense[t]===e)return this}return t=(this.start+this.size)%this.capacity,this.dense[t]=e,this.sparse[e]=t,this.size++,this};ft.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.
size--,this.start++,this.start===this.capacity&&(this.start=0);var t=this.dense[e];return this.sparse[t]=this.capacity,t}};ft.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(t,this.dense[r],i,this),r++,i++,r===n&&(r=0)};ft.prototype.values=function(){var e=this.dense,t=this.capacity,n=this.size,a=this.start,r=0;return new HE(function(){if(r>=n)return{done:!0};var i=e[a];return a++,r++,a===t&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(ft.prototype[Symbol.iterator]=ft.prototype.values);ft.prototype.inspect=function(){var e=[];return this.forEach(function(t){e.push(t)}),Object.defineProperty(e,"constructor",{value:ft,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(ft.prototype[Symbol.for("nodejs.u\
til.inspect.custom")]=ft.prototype.inspect);Zm.exports=ft});var ny=pe((DI,ty)=>{function Qm(e){return function(t){return typeof t!="number"&&(t=t.length),Math.floor(e()*t)}}var ey=Qm(Math.random);ey.createRandomIndex=Qm;ty.exports=ey});var sy=pe(vu=>{var Cn=Ja(),ay=Ss(),ry=oi().createEdgeWeightGetter,iy=Symbol.for("nodejs.util.inspect.custom"),oy={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Le(e,t){t=ay(t,oy);var n=t.resolution,a=ry(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Cn.getPointerArray(r),o=Cn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Cn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);
var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.undirectedDegreeWithoutSelfLoops(p),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.totalWeights[m]+=c*2,f.loops[m]=c*2;else{f.totalWeights[m]+=c,f.totalWeights[y]+=c;var S=--f.starts[m],k=--f.starts[y];f.neighborhood[S]=y,f.neighborhood[k]=m,f.weights[S]=c,f.weights[k]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Le.prototype.isolate=function(e,t){var n=this.belongings[e];if(this.counts[n]===1)return n;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[n]-=t+r,this.totalWeights[a]+=t+r,this.belongings[e]=a,this.counts[n]--,
this.counts[a]++,a};Le.prototype.move=function(e,t,n){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=t+r,this.totalWeights[n]+=t+r,this.belongings[e]=n;var i=this.counts[a]--===1;this.counts[n]++,i&&(this.unused[this.U++]=a)};Le.prototype.computeNodeDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Le.prototype.expensiveIsolate=function(e){var t=this.computeNodeDegree(e);return this.isolate(e,t)};Le.prototype.expensiveMove=function(e,t){var n=this.computeNodeDegree(e);this.move(e,n,t)};Le.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},
a++),this.belongings[i]=t[u];var g,m;if(this.keepDendrogram){for(g=this.dendrogram[this.level],m=new(Cn.getPointerArray(a))(n),i=0;i<n;i++)m[i]=this.belongings[g[i]];this.dendrogram.push(m)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],f=e[u],p=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in p||(p[d]=0),p[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],p=f.adj,u=+u,this.totalWeights[u]=f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in p)this.neighborhood[c]=+d,this.weights[c]=p[d],r++,c++}return this.starts[a]=r,
this.E=r,this.U=0,this.level++,t};Le.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.starts[n+1];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-Math.pow(this.totalWeights[n]/o,2)*this.resolution;return i};Le.prototype.delta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-i*t*this.resolution/(2*r*r)};Le.prototype.deltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-(i-t)*t*this.resolution/(2*r*r)};Le.prototype.fastDelta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*i*this.resolution/
(2*r)};Le.prototype.fastDeltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*(i-t)*this.resolution/(2*r)};Le.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Le.prototype.project=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Le.prototype.collect=function(e){arguments.length<1&&(e=this.level);var t={},n=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)t[this.nodes[a]]=n[a];return t};Le.prototype.assign=function(e,t){arguments.length<2&&(t=this.level);var n=this.keepDendrogram?this.dendrogram[t]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)this.graph.
setNodeAttribute(this.nodes[a],e,n[a])};Le.prototype[iy]=function(){var e={};Object.defineProperty(e,"constructor",{value:Le,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","loops","belongings","totalWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function ze(e,t){t=ay(t,oy);var n=t.resolution,a=ry(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Cn.getPointerArray(r),o=Cn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Cn.getPointerArray(
e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.outDegreeWithoutSelfLoops(p),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(p),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.loops[m]+=c,f.totalInWeights[m]+=c,
f.totalOutWeights[m]+=c;else{f.totalOutWeights[m]+=c,f.totalInWeights[y]+=c;var S=--f.starts[m],k=--f.offsets[y];f.neighborhood[S]=y,f.neighborhood[k]=m,f.weights[S]=c,f.weights[k]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}ze.prototype.bounds=Le.prototype.bounds;ze.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};ze.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};ze.prototype.project=Le.prototype.project;ze.prototype.projectIn=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};ze.prototype.projectOut=function(){var e=this,
t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),t};ze.prototype.isolate=function(e,t,n){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=t+i,this.totalInWeights[r]+=t+i,this.totalOutWeights[a]-=n+i,this.totalOutWeights[r]+=n+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};ze.prototype.move=function(e,t,n,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=t+i,this.totalInWeights[a]+=t+i,this.totalOutWeights[r]-=n+i,this.totalOutWeights[a]+=n+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};ze.prototype.computeNodeInDegree=function(e){
var t,n,a,r=0;for(t=this.offsets[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};ze.prototype.computeNodeOutDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.offsets[e];t<n;t++)a=this.weights[t],r+=a;return r};ze.prototype.expensiveMove=function(e,t){var n=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,n,a,t)};ze.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p,g,m,y,v;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(Cn.getPointerArray(a))(n),i=0;i<
n;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],p=this.offsets[i],f=e[u],y=f.inAdj,v=f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],g=o<p,m=g?v:y,u===d){g&&(f.internalWeights+=this.weights[o]);continue}d in m||(m[d]=0),m[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],y=f.inAdj,v=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],r++,c++;this.offsets[u]=c;for(d in y)this.neighborhood[c]=
+d,this.weights[c]=y[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};ze.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.offsets[n];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-this.totalInWeights[n]*this.totalOutWeights[n]/Math.pow(o,2)*this.resolution;return i};ze.prototype.delta=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*o+t*s)*this.resolution/(i*i)};ze.prototype.deltaWithOwnCommunity=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=
l,a/i-(n*(o-t)+t*(s-n))*this.resolution/(i*i)};ze.prototype.collect=Le.prototype.collect;ze.prototype.assign=Le.prototype.assign;ze.prototype[iy]=function(){var e={};Object.defineProperty(e,"constructor",{value:ze,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};vu.UndirectedLouvainIndex=Le;vu.DirectedLouvainIndex=ze});var _s=pe((PI,hy)=>{var qE=Ss(),KE=Dt(),XE=qm(),ly=Ym(),cy=Jm(),uy=ny().createRandomIndex,dy=sy(),YE=dy.UndirectedLouvainIndex,ZE=dy.DirectedLouvainIndex,fy={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function ks(e,t,n){var a=e.get(t);typeof a>"u"&&(a=0),a+=n,e.set(t,a)}var JE=1e-10;function Ts(e,t,n,a,r){return Math.abs(a-r)<JE?e===t?!1:n>e:a>r}function QE(e,t,n){var a=new YE(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=uy(n.rng),i=!0,o=!0,s,l,c=new ly(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,S,k,w,E,_,T,A=0,D=0,C=[],L,R;for(n.fastLocalMoves&&(u=new cy(a.C));i;){if(x=a.C,i=!1,o=!0,n.fastLocalMoves){for(R=0,m=n.randomWalk?r(x):0,y=0;y<x;y++,m++)v=m%x,u.enqueue(v);for(;u.size!==0;){for(v=
u.dequeue(),D++,S=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],S+=p,ks(c,l,p);for(E=a.fastDeltaWithOwnCommunity(v,S,c.get(s)||0,s),w=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(k=c.vals[g],A++,T=a.fastDelta(v,S,k,l),_=Ts(w,s,l,T,E),_&&(E=T,w=l));if(E<0){if(w=a.isolate(v,S),w===s)continue}else{if(w===s)continue;a.move(v,S,w)}for(i=!0,R++,d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],l=a.belongings[b],l!==w&&u.enqueue(b)}C.push(R)}else for(L=[],C.push(L);o;){for(o=!1,R=0,m=n.randomWalk?r(x):0,y=0;y<x;y++,m++){for(v=m%x,D++,S=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],S+=p,ks(c,l,p);for(E=a.fastDeltaWithOwnCommunity(v,S,c.get(s)||0,s),
w=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(k=c.vals[g],A++,T=a.fastDelta(v,S,k,l),_=Ts(w,s,l,T,E),_&&(E=T,w=l));if(E<0){if(w=a.isolate(v,S),w===s)continue}else{if(w===s)continue;a.move(v,S,w)}o=!0,R++}L.push(R),i=o||i}i&&a.zoomOut()}var N={index:a,deltaComputations:A,nodesVisited:D,moves:C};return N}function e_(e,t,n){var a=new ZE(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=uy(n.rng),i=!0,o=!0,s,l,c=new ly(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,S,k,w,E,_,T,A,D,C,L=0,R=0,N=[],B,O;for(n.fastLocalMoves&&(u=new cy(a.C));i;){if(k=a.C,i=!1,o=!0,n.fastLocalMoves){for(O=0,v=n.randomWalk?r(k):0,b=0;b<k;b++,v++)x=v%k,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),R++,w=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,S=a.neighborhood[d],
m=a.weights[d],l=a.belongings[S],g?E+=m:w+=m,ks(c,l,m);for(A=a.deltaWithOwnCommunity(x,w,E,c.get(s)||0,s),T=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(_=c.vals[y],L++,C=a.delta(x,w,E,_,l),D=Ts(T,s,l,C,A),D&&(A=C,T=l));if(A<0){if(T=a.isolate(x,w,E),T===s)continue}else{if(T===s)continue;a.move(x,w,E,T)}for(i=!0,O++,d=a.starts[x],f=a.starts[x+1];d<f;d++)S=a.neighborhood[d],l=a.belongings[S],l!==T&&u.enqueue(S)}N.push(O)}else for(B=[],N.push(B);o;){for(o=!1,O=0,v=n.randomWalk?r(k):0,b=0;b<k;b++,v++){for(x=v%k,R++,w=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,S=a.neighborhood[d],m=a.weights[d],l=a.belongings[S],g?E+=m:w+=m,ks(c,l,m);for(A=a.deltaWithOwnCommunity(x,w,E,c.get(s)||0,s),T=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(_=c.vals[y],L++,C=a.delta(
x,w,E,_,l),D=Ts(T,s,l,C,A),D&&(A=C,T=l));if(A<0){if(T=a.isolate(x,w,E),T===s)continue}else{if(T===s)continue;a.move(x,w,E,T)}o=!0,O++}B.push(O),i=o||i}i&&a.zoomOut()}var G={index:a,deltaComputations:L,nodesVisited:R,moves:N};return G}function bu(e,t,n,a){if(!KE(n))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=XE(n);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=qE(a,fy);var i=0;if(n.size===0){if(e){n.forEachNode(function(d){n.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return n.forEachNode(function(d){o[d]=i++}),t?{communities:o,count:n.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?QE:e_,l=s(t,n,a),c=l.index;if(!t){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Es=bu.bind(null,!1,!1);Es.assign=bu.bind(null,!0,!1);Es.detailed=bu.bind(null,!1,!0);Es.defaults=fy;hy.exports=Es});var Ov=pe(Qu=>{var js=Ja(),hA=oi().createEdgeWeightGetter;function zv(e,t){return e==="outbound"||e==="inbound"?t.directedSize+t.undirectedSize*2:e==="in"||e==="out"||e==="directed"?t.directedSize:t.undirectedSize*2}function hn(e,t){t=t||"outbound";var n=e[t+"Neighbors"].bind(e),a=zv(t,e),r=js.getPointerArray(a),i=js.getPointerArray(e.order);this.graph=e,this.neighborhood=new i(a),this.starts=new r(e.order+1),this.nodes=e.nodes();var o={},s,l,c,u,d,f,p=0;for(s=0,l=e.order;s<l;s++)o[this.nodes[s]]=s;for(s=0,l=e.order;s<l;s++)for(d=this.nodes[s],f=n(d),this.starts[s]=p,c=0,u=f.length;c<u;c++)this.neighborhood[p++]=o[f[c]];this.starts[s]=p}hn.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};hn.prototype.project=function(){var e=this,t={};return e.nodes.forEach(function(n,a){
t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};hn.prototype.collect=function(e){var t,n,a={};for(t=0,n=e.length;t<n;t++)a[this.nodes[t]]=e[t];return a};hn.prototype.assign=function(e,t){var n=0;this.graph.updateEachNodeAttributes(function(a,r){return r[e]=t[n++],r},{attributes:[e]})};Qu.NeighborhoodIndex=hn;function vi(e,t,n){n=n||"outbound";var a=e[n+"Edges"].bind(e),r=zv(n,e),i=js.getPointerArray(r),o=js.getPointerArray(e.order),s=hA(t).fromMinimalEntry;this.graph=e,this.neighborhood=new o(r),this.weights=new Float64Array(r),this.outDegrees=new Float64Array(e.order),this.starts=new i(e.order+1),this.nodes=e.nodes();var l={},c,u,d,f,p,g,m,y,v,b=0;for(c=0,u=e.order;c<u;c++)l[this.nodes[c]]=c;for(c=0,u=e.order;c<u;c++)for(p=this.nodes[c],
m=a(p),this.starts[c]=b,d=0,f=m.length;d<f;d++)y=m[d],g=e.opposite(p,y),v=s(y,e.getEdgeAttributes(y)),this.neighborhood[b]=l[g],this.weights[b++]=v,this.outDegrees[c]+=v;this.starts[c]=b}vi.prototype.bounds=hn.prototype.bounds;vi.prototype.project=hn.prototype.project;vi.prototype.collect=hn.prototype.collect;vi.prototype.assign=hn.prototype.assign;Qu.WeightedNeighborhoodIndex=vi});var Wv=pe((gP,Bv)=>{var gA=Dt(),pA=Ss(),mA=Ov().WeightedNeighborhoodIndex,yA={nodePagerankAttribute:"pagerank",getEdgeWeight:"weight",alpha:.85,maxIterations:100,tolerance:1e-6};function Gv(e,t,n){if(!gA(t))throw new Error("graphology-metrics/centrality/pagerank: the given graph is not a valid graphology instance.");n=pA(n,yA);var a=n.alpha,r=n.maxIterations,i=n.tolerance,o=n.nodePagerankAttribute,s=t.order,l=1/s,c=new mA(t,n.getEdgeWeight),u,d,f,p,g=new Float64Array(t.order),m=new Float64Array(c.weights.length),y=[];for(u=0;u<s;u++)for(g[u]=l,f=c.starts[u+1],p=c.outDegrees[u],p===0&&y.push(u),d=c.starts[u];d<f;d++)m[d]=c.weights[d]/p;for(var v=0,b=0,x,S,k,w=!1;v<r;){for(k=g,g=new Float64Array(t.order),x=0,u=0,f=y.length;u<f;u++)x+=k[y[u]];for(x*=a,u=0;u<s;u++){for(f=c.starts[u+1],d=c.starts[u];d<
f;d++)S=c.neighborhood[d],g[S]+=a*k[u]*m[d];g[u]+=x*l+(1-a)*l}for(b=0,u=0;u<s;u++)b+=Math.abs(g[u]-k[u]);if(b<s*i){w=!0;break}v++}if(!w)throw Error("graphology-metrics/centrality/pagerank: failed to converge.");if(e){c.assign(o,g);return}return c.collect(g)}var $v=Gv.bind(null,!1);$v.assign=Gv.bind(null,!0);Bv.exports=$v});var jv=pe(Uv=>{Uv.copyNode=function(e,t,n){return n=Object.assign({},n),e.addNode(t,n)}});var Hv=pe(bi=>{bi.addEdge=function(t,n,a,r,i,o){return n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};bi.copyEdge=function(t,n,a,r,i,o){return o=Object.assign({},o),n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};bi.mergeEdge=function(t,n,a,r,i,o){return n?a==null?t.mergeUndirectedEdge(r,i,o):t.mergeUndirectedEdgeWithKey(a,r,i,o):a==null?t.mergeDirectedEdge(r,i,o):t.mergeDirectedEdgeWithKey(a,r,i,o)};bi.updateEdge=function(t,n,a,r,i,o){return n?a==null?t.updateUndirectedEdge(r,i,o):t.updateUndirectedEdgeWithKey(a,r,i,o):a==null?t.updateDirectedEdge(r,i,o):t.updateDirectedEdgeWithKey(a,r,i,o)}});var qv=pe((yP,Vv)=>{function In(e){this.graph=e,this.stack=new Array(e.order),this.seen=new Set,this.size=0}In.prototype.hasAlreadySeenEverything=function(){return this.seen.size===this.graph.order};In.prototype.countUnseenNodes=function(){return this.graph.order-this.seen.size};In.prototype.forEachNodeYetUnseen=function(e){var t=this.seen,n=this.graph;n.someNode(function(a,r){if(t.size===n.order)return!0;if(t.has(a))return!1;var i=e(a,r);return!!i})};In.prototype.has=function(e){return this.seen.has(e)};In.prototype.push=function(e){var t=this.seen.size;return this.seen.add(e),t===this.seen.size?!1:(this.stack[this.size++]=e,!0)};In.prototype.pushWith=function(e,t){var n=this.seen.size;return this.seen.add(e),n===this.seen.size?!1:(this.stack[this.size++]=t,!0)};In.prototype.pop=function(){
if(this.size!==0)return this.stack[--this.size]};Vv.exports=In});var Yv=pe(Xt=>{var xi=Dt(),vA=jv().copyNode,bA=Hv().copyEdge,Hs=qv();function Kv(e,t){if(!xi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new Hs(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=[];n.push(r);for(var o;n.size!==0;)o=n.pop(),i.push(o),e.forEachNeighbor(o,a);t(i)})}}function Xv(e,t){if(!xi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new Hs(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=0;n.push(r);for(var o;n.size!==0;)o=n.pop(),i++,e.forEachNeighbor(o,a);t(i)})}}function xA(e,t,n){if(!xi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return;var a=new Hs(
e),r;function i(o,s,l,c,u,d,f){r===c&&(c=l),t(o,s,l,c,u,d,f)&&a.push(c)}a.forEachNodeYetUnseen(function(o){var s=0;for(a.push(o);a.size!==0;)r=a.pop(),s++,e.forEachEdge(r,i);n(s)})}function SA(e){var t=0;return Xv(e,function(){t++}),t}function wA(e){var t=[];return Kv(e,function(n){t.push(n)}),t}function ed(e){if(!xi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];var t=new Hs(e),n=t.push.bind(t),a=[],r;return t.forEachNodeYetUnseen(function(i){r=[],t.push(i);for(var o;t.size!==0;)o=t.pop(),r.push(o),e.forEachNeighbor(o,n);return r.length>a.length&&(a=r),a.length>t.countUnseenNodes()}),a}function kA(e){var t=ed(e),n=e.nullCopy();return t.forEach(function(a){vA(n,a,e.getNodeAttributes(a))}),e.forEachEdge(function(a,r,i,o,s,l,c){
n.hasNode(i)&&bA(n,c,a,i,o,r)}),n}function TA(e){var t=new Set(ed(e));e.forEachNode(function(n){t.has(n)||e.dropNode(n)})}function EA(e){if(!xi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];if(e.type==="undirected")throw new Error("graphology-components: the given graph is undirected");var t=e.nodes(),n=[],a,r;if(!e.size){for(a=0,r=t.length;a<r;a++)n.push([t[a]]);return n}var i=1,o=[],s=[],l=new Map,c=new Set,u,d,f,p=function(g){var m,y=e.outboundNeighbors(g),v;l.set(g,i++),o.push(g),s.push(g);for(var b=0,x=y.length;b<x;b++)if(m=y[b],l.has(m)){if(v=l.get(m),!c.has(m))for(;l.get(o[o.length-1])>v;)o.pop()}else p(m);if(l.get(o[o.length-1])===l.get(g)){u=[];do d=s.pop(),u.push(d),c.add(d);while(d!==g);n.push(u),o.pop()}};for(a=
0,r=t.length;a<r;a++)f=t[a],c.has(f)||p(f);return n}Xt.forEachConnectedComponent=Kv;Xt.forEachConnectedComponentOrder=Xv;Xt.forEachConnectedComponentOrderWithEdgeFilter=xA;Xt.countConnectedComponents=SA;Xt.connectedComponents=wA;Xt.largestConnectedComponent=ed;Xt.largestConnectedComponentSubgraph=kA;Xt.cropToLargestConnectedComponent=TA;Xt.stronglyConnectedComponents=EA});var Zv=pe(td=>{td.ARRAY_BUFFER_SUPPORT=typeof ArrayBuffer<"u";td.SYMBOL_SUPPORT=typeof Symbol<"u"});var Vs=pe((xP,Qv)=>{var Jv=Zv(),_A=Jv.ARRAY_BUFFER_SUPPORT,AA=Jv.SYMBOL_SUPPORT;Qv.exports=function(t,n){var a,r,i,o,s;if(!t)throw new Error("obliterator/forEach: invalid iterable.");if(typeof n!="function")throw new Error("obliterator/forEach: expecting a callback.");if(Array.isArray(t)||_A&&ArrayBuffer.isView(t)||typeof t=="string"||t.toString()==="[object Arguments]"){for(i=0,o=t.length;i<o;i++)n(t[i],i);return}if(typeof t.forEach=="function"){t.forEach(n);return}if(AA&&Symbol.iterator in t&&typeof t.next!="function"&&(t=t[Symbol.iterator]()),typeof t.next=="function"){for(a=t,i=0;s=a.next(),s.done!==!0;)n(s.value,i),i++;return}for(r in t)t.hasOwnProperty(r)&&n(t[r],r)}});var nb=pe((SP,tb)=>{var eb=ws(),CA=Vs();function Ie(){this.clear()}Ie.prototype.clear=function(){this.items=[],this.offset=0,this.size=0};Ie.prototype.enqueue=function(e){return this.items.push(e),++this.size};Ie.prototype.dequeue=function(){if(this.size){var e=this.items[this.offset];return++this.offset*2>=this.items.length&&(this.items=this.items.slice(this.offset),this.offset=0),this.size--,e}};Ie.prototype.peek=function(){if(this.size)return this.items[this.offset]};Ie.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.offset,a=0,r=this.items.length;n<r;n++,a++)e.call(t,this.items[n],a,this)};Ie.prototype.toArray=function(){return this.items.slice(this.offset)};Ie.prototype.values=function(){var e=this.items,t=this.offset;return new eb(function(){if(t>=e.length)
return{done:!0};var n=e[t];return t++,{value:n,done:!1}})};Ie.prototype.entries=function(){var e=this.items,t=this.offset,n=0;return new eb(function(){if(t>=e.length)return{done:!0};var a=e[t];return t++,{value:[n++,a],done:!1}})};typeof Symbol<"u"&&(Ie.prototype[Symbol.iterator]=Ie.prototype.values);Ie.prototype.toString=function(){return this.toArray().join(",")};Ie.prototype.toJSON=function(){return this.toArray()};Ie.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:Ie,enumerable:!1}),e};typeof Symbol<"u"&&(Ie.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ie.prototype.inspect);Ie.from=function(e){var t=new Ie;return CA(e,function(n){t.enqueue(n)}),t};Ie.of=function(){return Ie.from(arguments)};tb.exports=Ie});var rb=pe((wP,ab)=>{ab.exports=function(t,n){var a=n.length;if(a!==0){var r=t.length;t.length+=a;for(var i=0;i<a;i++)t[r+i]=n[i]}}});var ad=pe(ar=>{var nd=Dt(),MA=nb(),LA=rb();function RA(e,t,n){if(!nd(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<3)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 3.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');if(!e.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" target node does not exist in the given graph.');if(t=""+t,n=""+n,t===n)return[t];var a=e.inboundNeighbors.bind(e),r=e.outboundNeighbors.bind(e),i={},o={};i[t]=null,o[n]=null;var s=[t],l=[n],c,u,d,f,p,g,m,y,v=!1;e:for(;s.length&&l.length;)if(s.length<=l.length){for(c=s,s=[],p=0,m=c.length;p<m;p++)for(u=c[p],d=r(u),g=0,y=d.length;g<y;g++)if(f=
d[g],f in i||(s.push(f),i[f]=u),f in o){v=!0;break e}}else for(c=l,l=[],p=0,m=c.length;p<m;p++)for(u=c[p],d=a(u),g=0,y=d.length;g<y;g++)if(f=d[g],f in o||(l.push(f),o[f]=u),f in i){v=!0;break e}if(!v)return null;for(var b=[];f;)b.unshift(f),f=i[f];for(f=o[b[b.length-1]];f;)b.push(f),f=o[f];return b.length?b:null}function DA(e,t){if(!nd(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<2)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 2.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');t=""+t;var n={},a={},r,i,o,s,l,c;for(n[t]=!0,a[t]=[t];Object.keys(n).length;){r=n,n={};for(o in r)for(i=e.outboundNeighbors(o),l=0,c=i.length;l<c;l++)
s=i[l],a[s]||(a[s]=a[o].concat(s),n[s]=!0)}return a}function ib(e,t,n){if(!nd(t))throw new Error("graphology-shortest-path: invalid graphology instance.");if(!t.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" source node does not exist in the given graph.');n=""+n;var a=new Set,r={},i=0;r[n]=0;for(var o=[n],s,l,c;o.length!==0;){var u=[];for(s=0,l=o.length;s<l;s++)c=o[s],!a.has(c)&&(a.add(c),LA(u,t[e](c)),r[c]=i);i++,o=u}return r}var IA=ib.bind(null,"outboundNeighbors"),PA=ib.bind(null,"neighbors");function NA(e,t){t=""+t;var n=[],a={},r={},i=e.nodes(),o,s,l,c,u,d,f,p,g;for(d=0,p=i.length;d<p;d++)c=i[d],a[c]=[],r[c]=0;var m={};r[t]=1,m[t]=0;for(var y=MA.of(t);y.size;)for(c=y.dequeue(),n.push(c),o=m[c],s=r[c],l=e.outboundNeighbors(c),f=0,g=l.length;f<g;f++)u=l[f],u in m||(y.
enqueue(u),m[u]=o+1),m[u]===o+1&&(r[u]+=s,a[u].push(c));return[n,a,r]}ar.bidirectional=RA;ar.singleSource=DA;ar.singleSourceLength=IA;ar.undirectedSingleSourceLength=PA;ar.brandes=NA});var ob=pe(Si=>{var FA=function(e,t){return e<t?-1:e>t?1:0},zA=function(e,t){return e<t?1:e>t?-1:0};function OA(e){return function(t,n){return e(n,t)}}function GA(e){return e===2?function(t,n){return t[0]<n[0]?-1:t[0]>n[0]?1:t[1]<n[1]?-1:t[1]>n[1]?1:0}:function(t,n){for(var a=0;a<e;){if(t[a]<n[a])return-1;if(t[a]>n[a])return 1;a++}return 0}}Si.DEFAULT_COMPARATOR=FA;Si.DEFAULT_REVERSE_COMPARATOR=zA;Si.reverseComparator=OA;Si.createTupleComparator=GA});var cb=pe(wi=>{var sb=Vs(),lb=Ja();function $A(e){return Array.isArray(e)||lb.isTypedArray(e)}function rd(e){if(typeof e.length=="number")return e.length;if(typeof e.size=="number")return e.size}function BA(e){var t=rd(e),n=typeof t=="number"?new Array(t):[],a=0;return sb(e,function(r){n[a++]=r}),n}function WA(e){var t=rd(e),n=typeof t=="number"?lb.getPointerArray(t):Array,a=typeof t=="number"?new Array(t):[],r=typeof t=="number"?new n(t):[],i=0;return sb(e,function(o){a[i]=o,r[i]=i++}),[a,r]}wi.isArrayLike=$A;wi.guessLength=rd;wi.toArray=BA;wi.toArrayWithIndices=WA});var gb=pe((_P,hb)=>{var qs=Vs(),ub=ob(),Yt=cb(),Xs=ub.DEFAULT_COMPARATOR,id=ub.reverseComparator;function od(e,t,n,a){for(var r=t[a],i,o;a>n;){if(i=a-1>>1,o=t[i],e(r,o)<0){t[a]=o,a=i;continue}break}t[a]=r}function ki(e,t,n){for(var a=t.length,r=n,i=t[n],o=2*n+1,s;o<a;)s=o+1,s<a&&e(t[o],t[s])>=0&&(o=s),t[n]=t[o],n=o,o=2*n+1;t[n]=i,od(e,t,r,n)}function db(e,t,n){t.push(n),od(e,t,0,t.length-1)}function sd(e,t){var n=t.pop();if(t.length!==0){var a=t[0];return t[0]=n,ki(e,t,0),a}return n}function rr(e,t,n){if(t.length===0)throw new Error("mnemonist/heap.replace: cannot pop an empty heap.");var a=t[0];return t[0]=n,ki(e,t,0),a}function fb(e,t,n){var a;return t.length!==0&&e(t[0],n)<0&&(a=t[0],t[0]=n,n=a,ki(e,t,0)),n}function pa(e,t){for(var n=t.length,a=n>>1,r=a;--r>=0;)ki(e,t,r)}function ld(e,t){
for(var n=t.length,a=0,r=new Array(n);a<n;)r[a++]=sd(e,t);return r}function UA(e,t,n){arguments.length===2&&(n=t,t=e,e=Xs);var a=id(e),r,i,o,s=1/0,l;if(t===1){if(Yt.isArrayLike(n)){for(r=0,i=n.length;r<i;r++)o=n[r],(s===1/0||e(o,s)<0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return qs(n,function(u){(s===1/0||e(u,s)<0)&&(s=u)}),[s]}if(Yt.isArrayLike(n)){if(t>=n.length)return n.slice().sort(e);for(l=n.slice(0,t),pa(a,l),r=t,i=n.length;r<i;r++)a(n[r],l[0])>0&&rr(a,l,n[r]);return l.sort(e)}var c=Yt.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,qs(n,function(u){r<t?l[r]=u:(r===t&&pa(a,l),a(u,l[0])>0&&rr(a,l,u)),r++}),l.length>r&&(l.length=r),l.sort(e)}function jA(e,t,n){arguments.length===2&&(n=t,t=e,e=Xs);var a=id(e),r,i,o,s=-1/0,l;if(t===1){if(Yt.isArrayLike(n)){for(r=0,i=
n.length;r<i;r++)o=n[r],(s===-1/0||e(o,s)>0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return qs(n,function(u){(s===-1/0||e(u,s)>0)&&(s=u)}),[s]}if(Yt.isArrayLike(n)){if(t>=n.length)return n.slice().sort(a);for(l=n.slice(0,t),pa(e,l),r=t,i=n.length;r<i;r++)e(n[r],l[0])>0&&rr(e,l,n[r]);return l.sort(a)}var c=Yt.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,qs(n,function(u){r<t?l[r]=u:(r===t&&pa(e,l),e(u,l[0])>0&&rr(e,l,u)),r++}),l.length>r&&(l.length=r),l.sort(a)}function xe(e){if(this.clear(),this.comparator=e||Xs,typeof this.comparator!="function")throw new Error("mnemonist/Heap.constructor: given comparator should be a function.")}xe.prototype.clear=function(){this.items=[],this.size=0};xe.prototype.push=function(e){return db(this.comparator,this.items,e),++this.size};
xe.prototype.peek=function(){return this.items[0]};xe.prototype.pop=function(){return this.size!==0&&this.size--,sd(this.comparator,this.items)};xe.prototype.replace=function(e){return rr(this.comparator,this.items,e)};xe.prototype.pushpop=function(e){return fb(this.comparator,this.items,e)};xe.prototype.consume=function(){return this.size=0,ld(this.comparator,this.items)};xe.prototype.toArray=function(){return ld(this.comparator,this.items.slice())};xe.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:xe,enumerable:!1}),e};typeof Symbol<"u"&&(xe.prototype[Symbol.for("nodejs.util.inspect.custom")]=xe.prototype.inspect);function Ks(e){if(this.clear(),this.comparator=e||Xs,typeof this.comparator!="function")throw new Error("mnemonist/MaxHea\
p.constructor: given comparator should be a function.");this.comparator=id(this.comparator)}Ks.prototype=xe.prototype;xe.from=function(e,t){var n=new xe(t),a;return Yt.isArrayLike(e)?a=e.slice():a=Yt.toArray(e),pa(n.comparator,a),n.items=a,n.size=a.length,n};Ks.from=function(e,t){var n=new Ks(t),a;return Yt.isArrayLike(e)?a=e.slice():a=Yt.toArray(e),pa(n.comparator,a),n.items=a,n.size=a.length,n};xe.siftUp=ki;xe.siftDown=od;xe.push=db;xe.pop=sd;xe.replace=rr;xe.pushpop=fb;xe.heapify=pa;xe.consume=ld;xe.nsmallest=UA;xe.nlargest=jA;xe.MinHeap=xe;xe.MaxHeap=Ks;hb.exports=xe});var mb=pe(Zs=>{var pb=Dt(),ud=oi().createEdgeWeightGetter,Ys=gb(),dd="weight";function cd(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:0}function HA(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:e[3]>t[3]?1:e[3]<t[3]?-1:0}function VA(e,t,n,a){if(t=""+t,n=""+n,!pb(e))throw new Error("graphology-shortest-path/dijkstra: invalid graphology instance.");if(t&&!e.hasNode(t))throw new Error('graphology-shortest-path/dijkstra: the "'+t+'" source node does not exist in the given graph.');if(n&&!e.hasNode(n))throw new Error('graphology-shortest-path/dijkstra: the "'+n+'" target node does not exist in the given graph.');if(a=ud(a||dd).fromMinimalEntry,t===n)return[0,[t]];var r=[{},{}],i=[{},{}],o=[new Ys(cd),new Ys(cd)],
s=[{},{}];i[0][t]=[t],i[1][n]=[n],s[0][t]=0,s[1][n]=0;var l=[],c=1/0,u=0,d=1,f,p,g,m,y,v,b,x,S;for(o[0].push([0,u++,t]),o[1].push([0,u++,n]);o[0].size&&o[1].size;)if(d=1-d,f=o[d].pop(),m=f[0],y=f[2],!(y in r[d])){if(r[d][y]=m,y in r[1-d])return[c,l];for(p=d===1?e.inboundEdges(y):e.outboundEdges(y),x=0,S=p.length;x<S;x++){if(b=p[x],v=e.opposite(y,b),g=r[d][y]+a(b,e.getEdgeAttributes(b)),v in r[d]&&g<r[d][v])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(v in s[d])||g<s[d][v])&&(s[d][v]=g,o[d].push([g,u++,v]),i[d][v]=i[d][y].concat(v),v in s[0]&&v in s[1]&&(m=s[0][v]+s[1][v],(l.length===0||c>m)&&(c=m,l=i[0][v].concat(i[1][v].slice(0,-1).reverse()))))}}return[1/0,null]}function qA(e,t,n,a,r,i){if(!pb(e))throw new Error(
"graphology-shortest-path/dijkstra: invalid graphology instance.");if(r&&!e.hasNode(r))throw new Error('graphology-shortest-path/dijkstra: the "'+r+'" target node does not exist in the given graph.');n=ud(n||dd).fromMinimalEntry;var o={},s={},l=new Ys(cd),c=0,u,d,f,p,g,m,y,v,b,x,S;for(v=0,x=t.length;v<x;v++)p=t[v],s[p]=0,l.push([0,c++,p]),i&&(i[p]=[p]);for(;l.size;)if(d=l.pop(),y=d[0],p=d[2],!(p in o)){if(o[p]=y,p===r)break;for(u=e.outboundEdges(p),b=0,S=u.length;b<S;b++)if(m=u[b],g=e.opposite(p,m),f=n(m,e.getEdgeAttributes(m))+o[p],!(a&&f>a)){if(g in o&&f<o[g])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(g in s)||f<s[g])&&(s[g]=f,l.push([f,c++,g]),i&&(i[g]=i[p].concat(g)))}}return o}function KA(e,t,n){var a={};
return qA(e,[t],n,0,null,a),a}function XA(e,t,n,a){return VA(e,t,n,a)[1]}function YA(e,t,n){t=""+t,n=ud(n||dd).fromMinimalEntry;var a=[],r={},i={},o=e.nodes(),s,l,c,u,d,f,p,g,m,y;for(m=0,y=o.length;m<y;m++)f=o[m],r[f]=[],i[f]=0;var v={};i[t]=1;var b={};b[t]=0;var x=0,S=new Ys(HA);for(S.push([0,x++,t,t]);S.size;)if(l=S.pop(),u=l[0],c=l[2],f=l[3],!(f in v))for(i[f]+=i[c],a.push(f),v[f]=u,s=e.outboundEdges(f),m=0,y=s.length;m<y;m++)g=s[m],p=e.opposite(f,g),d=u+n(g,e.getEdgeAttributes(g)),!(p in v)&&(!(p in b)||d<b[p])?(b[p]=d,S.push([d,x++,f,p]),i[p]=0,r[p]=[f]):d===b[p]&&(i[p]+=i[f],r[p].push(f));return[a,r,i]}Zs.bidirectional=XA;Zs.singleSource=KA;Zs.brandes=YA});var Rh=Ne(yn(),1);function CS(){let e=arguments[0];for(let t=1,n=arguments.length;t<n;t++)if(arguments[t])for(let a in arguments[t])e[a]=arguments[t][a];return e}var Ge=CS;typeof Object.assign=="function"&&(Ge=Object.assign);function yt(e,t,n,a){let r=e._nodes.get(t),i=null;return r&&(a==="mixed"?i=r.out&&r.out[n]||r.undirected&&r.undirected[n]:a==="directed"?i=r.out&&r.out[n]:i=r.undirected&&r.undirected[n]),i}function je(e){return typeof e=="object"&&e!==null}function Dh(e){let t;for(t in e)return!1;return!0}function mt(e,t,n){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:n})}function Mt(e,t,n){let a={enumerable:!0,configurable:!0};typeof n=="function"?a.get=n:(a.value=n,a.writable=!1),Object.defineProperty(e,t,a)}function Ch(e){return!(!je(e)||e.attributes&&
!Array.isArray(e.attributes))}function MS(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function tn(){let e=arguments,t=null,n=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(t===null){if(n++,n>=e.length)return{done:!0};t=e[n][Symbol.iterator]()}if(a=t.next(),a.done){t=null;continue}break}while(!0);return a}}}function Da(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Dr=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},K=class e extends Dr{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},V=class e extends Dr{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace==
"function"&&Error.captureStackTrace(this,e.prototype.constructor)}},te=class e extends Dr{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Ih(e,t){this.key=e,this.attributes=t,this.clear()}Ih.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Ph(e,t){this.key=e,this.attributes=t,this.clear()}Ph.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Nh(e,t){this.key=e,this.attributes=t,this.clear()}Nh.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Ia(e,t,n,a,r){
this.key=t,this.attributes=r,this.undirected=e,this.source=n,this.target=a}Ia.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let n=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&n===a)&&(this.target[t][n]=this)};Ia.prototype.attachMulti=function(){let e="out",t="in",n=this.source.key,a=this.target.key;this.undirected&&(e=t="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&n===a||(this.target[t][n]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[t][n]=this};Ia.prototype.detach=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),delete this.source[n][t],delete this.target[a][e]};Ia.prototype.detachMulti=function(){let e=this.source.
key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[n][t],delete this.target[a][e]):(this.next.previous=void 0,this.source[n][t]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Fh=0,zh=1,LS=2,Oh=3;function nn(e,t,n,a,r,i,o){let s,l,c,u;if(a=""+a,n===Fh){if(s=e._nodes.get(a),!s)throw new V(`Graph.${t}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(n===Oh){if(r=""+r,l=e._edges.get(r),!l)throw new V(`Graph.${t}: could not find the "${r}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new V(`Graph.${t}: the "${a}" node is not attached to the "${r}" edg\
e (${d}, ${f}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`);n===zh?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function RS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);return o.attributes[s]}}function DS(e,t,n){e.prototype[t]=function(a,r){let[i]=nn(this,t,n,a,r);return i.attributes}}function IS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);return o.attributes.hasOwnProperty(s)}}function PS(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=nn(this,t,n,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function NS(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=nn(this,t,n,a,r,i,o);if(typeof c!="function")
throw new K(`Graph.${t}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function FS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function zS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);if(!je(s))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function OS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);if(!je(s))throw new K(`Graph.${t}: provided attr\
ibutes are not a plain object.`);return Ge(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function GS(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=nn(this,t,n,a,r,i);if(typeof s!="function")throw new K(`Graph.${t}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var $S=[{name:e=>`get${e}Attribute`,attacher:RS},{name:e=>`get${e}Attributes`,attacher:DS},{name:e=>`has${e}Attribute`,attacher:IS},{name:e=>`set${e}Attribute`,attacher:PS},{name:e=>`update${e}Attribute`,attacher:NS},{name:e=>`remove${e}Attribute`,attacher:FS},{name:e=>`replace${e}Attributes`,attacher:zS},{name:e=>`merge${e}Attributes`,attacher:OS},{
name:e=>`update${e}Attributes`,attacher:GS}];function BS(e){$S.forEach(function({name:t,attacher:n}){n(e,t("Node"),Fh),n(e,t("Source"),zh),n(e,t("Target"),LS),n(e,t("Opposite"),Oh)})}function WS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method wi\
th only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function US(e,t,n){e.prototype[t]=function(a){let r;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=yt(this,i,o,n),!r)throw new V(`Graph.${t}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(n!==
"mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function jS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find\
 an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function HS(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+
r;if(r=arguments[2],i=arguments[3],o=yt(this,s,l,n),!o)throw new V(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function VS(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new te(`G\
raph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=yt(this,s,l,n),!o)throw new V(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new K(`Graph.${t}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.
attributes,name:r}),this}}function qS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function KS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this meth\
od with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!je(r))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function XS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one yo\
u want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!je(r))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return Ge(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function YS(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new te(`Graph.${t}: ca\
nnot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=yt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new te(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new K(`Graph.${t}: provided updater is not a function.`);return i.
attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var ZS=[{name:e=>`get${e}Attribute`,attacher:WS},{name:e=>`get${e}Attributes`,attacher:US},{name:e=>`has${e}Attribute`,attacher:jS},{name:e=>`set${e}Attribute`,attacher:HS},{name:e=>`update${e}Attribute`,attacher:VS},{name:e=>`remove${e}Attribute`,attacher:qS},{name:e=>`replace${e}Attributes`,attacher:KS},{name:e=>`merge${e}Attributes`,attacher:XS},{name:e=>`update${e}Attributes`,attacher:YS}];function JS(e){ZS.forEach(function({name:t,attacher:n}){n(e,t("Edge"),"mixed"),n(e,t("DirectedEdge"),"directed"),n(e,t("UndirectedEdge"),"undirected")})}var QS=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},
{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function ew(e,t,n,a){let r=!1;for(let i in t){if(i===a)continue;let o=t[i];if(r=n(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function tw(e,t,n,a){let r,i,o,s=!1;for(let l in t)if(l!==a){r=t[l];do{if(i=r.source,o=r.target,s=n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function ac(e,t){let n=Object.keys(e),a=n.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=n[i++];if(o===t){r=void 0;continue}r=e[o]}while(!r);
return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function nw(e,t,n,a){let r=t[n];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function aw(e,t,n,a){let r=t[n];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function rc(e,t){let n=e[t];if(n.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!n)return{done:!0};let r={edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,
targetAttributes:n.target.attributes,undirected:n.undirected};return n=n.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected}})}}}function rw(e,t){if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let n=t==="undirected"?e.undirectedSize:e.directedSize,a=new Array(n),r=t==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function Gh(e,t,n,a){if(t.size===0)return;let r=n!=="mixed"&&n!==t.type,i=n==="undirected",o,s,l=!1,c=t._edges.values();for(;o=
c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:f,target:p}=s;if(l=a(u,d,f.key,p.key,f.attributes,p.attributes,s.undirected),e&&l)return u}}function iw(e,t){if(e.size===0)return Da();let n=t!=="mixed"&&t!==e.type,a=t==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(n&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function ic(e,t,n,a,r,i){let o=t?tw:ew,s;if(n!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||n!=="directed"&&(s=o(e,
r.undirected,i),e&&s))return s}function ow(e,t,n,a){let r=[];return ic(!1,e,t,n,a,function(i){r.push(i)}),r}function sw(e,t,n){let a=Da();return e!=="undirected"&&(t!=="out"&&typeof n.in<"u"&&(a=tn(a,ac(n.in))),t!=="in"&&typeof n.out<"u"&&(a=tn(a,ac(n.out,t?void 0:n.key)))),e!=="directed"&&typeof n.undirected<"u"&&(a=tn(a,ac(n.undirected))),a}function oc(e,t,n,a,r,i,o){let s=n?aw:nw,l;if(t!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||t!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function lw(e,t,n,a,r){let i=[];return oc(!1,e,t,n,a,r,function(o){i.push(o)}),i}function cw(e,t,n,a){let r=Da();return e!=="undirected"&&(typeof n.in<"u"&&t!=="out"&&a in n.in&&(r=tn(r,rc(
n.in,a))),typeof n.out<"u"&&t!=="in"&&a in n.out&&(t||n.key!==a)&&(r=tn(r,rc(n.out,a)))),e!=="directed"&&typeof n.undirected<"u"&&a in n.undirected&&(r=tn(r,rc(n.undirected,a))),r}function uw(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return rw(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new V(`Graph.${n}: could not find the "${i}" node in the graph.`);return ow(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new V(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new V(`Graph.${n}:  could not find the "${o}" target node in the gra\
ph.`);return lw(a,this.multi,r,s,o)}throw new K(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function dw(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,Gh(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new V(`Graph.${i}: could not find the "${c}" node in the graph.`);return ic(!1,this.multi,a==="mixed"?this.type:a,r,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new V(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new V(`Graph.${i}:  could not find the "${u}" targe\
t node in the graph.`);return oc(!1,a,this.multi,r,f,u,d)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(f);let p=0;c.push((g,m,y,v,b,x,S)=>{d[p++]=u(g,m,y,v,b,x,S)})}else d=[],c.push((f,p,g,m,y,v,b)=>{d.push(u(f,p,g,m,y,v,b))});return this[i].apply(this,c),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,p,g,m,y,v,b)=>{u(f,p,g,m,y,v,b)&&d.push(f)}),this[i].apply(this,c),d};let l="reduce"+n[0].toUpperCase()+
n.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new K(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new K(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let f=d;return c.push((p,g,m,y,v,b,x)=>{f=u(f,p,g,m,y,v,b,x)}),this[i].apply(this,c),f}}function fw(e,t){let{name:n,type:a,direction:r}=t,i="find"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=
function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,Gh(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new V(`Graph.${i}: could not find the "${l}" node in the graph.`);return ic(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new V(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new V(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return oc(!0,a,this.multi,r,d,c,u)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[o]=function(){let l=Array.
prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>c(d,f,p,g,m,y,v)),!!this[i].apply(this,l)};let s="every"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>!c(d,f,p,g,m,y,v)),!this[i].apply(this,l)}}function hw(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Da();if(!arguments.length)return iw(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new V(`Graph.${i}: could not find the "${o}" node in the graph.`);return sw(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new V(`Graph.${i}:  could not find the "${o}" so\
urce node in the graph.`);if(!this._nodes.has(s))throw new V(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return cw(a,r,l,s)}throw new K(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function gw(e){QS.forEach(t=>{uw(e,t),dw(e,t),fw(e,t),hw(e,t)})}var pw=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function vo(){this.A=null,this.B=null}vo.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};vo.prototype.has=function(e){
return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function Lr(e,t,n,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===n?l:s;if(t&&t.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function sc(e,t,n,a,r){if(t!=="mixed"){if(t==="undirected")return Lr(e,null,a,a.undirected,r);if(typeof n=="string")return Lr(e,null,a,a[n],r)}let i=new vo,o;if(t!=="undirected"){if(n!=="out"){if(o=Lr(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(n!=="in"){if(o=Lr(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(t!=="directed"&&(o=Lr(e,i,a,a.undirected,r),e&&o))return o}function mw(e,t,n){if(e!=="mixed"){if(e==="undirected")return Object.keys(n.undirected);if(typeof t=="string")return Object.keys(n[t])}let a=[];return sc(!1,e,t,n,function(r){a.push(r)}),a}function Rr(e,t,n){
let a=Object.keys(n),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(n),{done:!0};let s=n[a[i++]],l=s.source,c=s.target;if(o=l===t?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function yw(e,t,n){if(e!=="mixed"){if(e==="undirected")return Rr(null,n,n.undirected);if(typeof t=="string")return Rr(null,n,n[t])}let a=Da(),r=new vo;return e!=="undirected"&&(t!=="out"&&(a=tn(a,Rr(r,n,n.in))),t!=="in"&&(a=tn(a,Rr(r,n,n.out)))),e!=="directed"&&(a=tn(a,Rr(r,n,n.undirected))),a}function vw(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new V(`Grap\
h.${n}: could not find the "${i}" node in the graph.`);return mw(a==="mixed"?this.type:a,r,o)}}function bw(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new V(`Graph.${i}: could not find the "${c}" node in the graph.`);sc(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(f,p)=>{d.push(u(f,p))}),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(f,p)=>{u(f,p)&&d.push(f)}),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new K(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[i](c,(p,g)=>{f=u(f,p,g)}),f}}function xw(e,t){let{name:n,type:a,direction:r}=t,i=n[0].toUpperCase()+n.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new V(`Graph.${o}: could not find the "${c}" node in the graph.`);return sc(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(f,p)=>!u(f,p))}}function Sw(e,t){let{name:n,type:a,direction:r}=t,i=n.
slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Da();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new V(`Graph.${i}: could not find the "${o}" node in the graph.`);return yw(a==="mixed"?this.type:a,r,s)}}function ww(e){pw.forEach(t=>{vw(e,t),bw(e,t),xw(e,t),Sw(e,t)})}function fo(e,t,n,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,f,p;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&p)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(t&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,
d.undirected),e&&p)return d;d=d.next}while(d)}}if(n&&!g&&(p=r(l.key,null,l.attributes,null,null,null,null),e&&p))return null}}function kw(e,t){let n={key:e};return Dh(t.attributes)||(n.attributes=Ge({},t.attributes)),n}function Tw(e,t,n){let a={key:t,source:n.source.key,target:n.target.key};return Dh(n.attributes)||(a.attributes=Ge({},n.attributes)),e==="mixed"&&n.undirected&&(a.undirected=!0),a}function Ew(e){if(!je(e))throw new K('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new K("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!je(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function _w(e){
if(!je(e))throw new K('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new K("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new K("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!je(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new K("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Aw=MS(),Cw=new Set(["directed","undirected","mixed"]),Mh=new Set(["domain","_events","_eventsCount","_maxListeners"]),Mw=[{name:e=>`${e}Edge`,generateKey:!0},
{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],Lw={allowSelfLoops:!0,multi:!1,type:"mixed"};function Rw(e,t,n){if(n&&!je(n))throw new K(`Graph.addNode: invalid attributes. Expecting an object but got "${n}"`);if(t=""+t,n=n||{},e._nodes.has(t))throw new te(`Graph.addNode: the "${t}" node already exist in the graph.`);let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function Lh(e,t,n){let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function $h(e,t,n,a,r,i,o,s){if(!a&&e.type==="undir\
ected")throw new te(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new te(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!je(s))throw new K(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new te(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new V(`Graph.${t}: source node "${i}" not found.`);if(!c)throw new V(`Graph.${t}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,
target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new te(`Graph.${t}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new te(`Graph.${t}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Ia(a,r,l,c,s);e._edges.set(r,d);let f=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function Dw(e,t,n,a,r,i,o,s,l){if(!a&&
e.type==="undirected")throw new te(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new te(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new K(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!je(s))throw new K(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new te(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to \
false.`);let u=e._nodes.get(i),d=e._nodes.get(o),f,p;if(!n&&(f=e._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==i))throw new te(`Graph.${t}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);p=f}if(!p&&!e.multi&&u&&(p=a?u.undirected[o]:u.out[o]),p){let b=[p.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=p.attributes;p.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:p.key,attributes:p.attributes})}else Ge(p.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:p.key,attributes:p.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let g={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=
""+r,e._edges.has(r))throw new te(`Graph.${t}: the "${r}" edge already exists in the graph.`);let m=!1,y=!1;u||(u=Lh(e,i,{}),m=!0,i===o&&(d=u,y=!0)),d||(d=Lh(e,o,{}),y=!0),f=new Ia(a,r,u,d,s),e._edges.set(r,f);let v=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,v&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,v&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,g.key=r,e.emit("edgeAdded",g),[r,!0,m,y]}function Ra(e,t){e._edges.delete(t.key);let{source:n,target:a,attributes:r}=t,i=t.undirected,o=n===a;i?(n.undirectedDegree--,a.undirectedDegree--,o&&(n.undirectedLoops--,e._undirectedSelfLoopCount--)):(n.outDegree--,a.inDegree--,o&&(n.directedLoops--,e._directedSelfLoopCount--)),
e.multi?t.detachMulti():t.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:r,source:n.key,target:a.key,undirected:i})}var ue=class e extends Rh.EventEmitter{constructor(t){if(super(),t=Ge({},Lw,t),typeof t.multi!="boolean")throw new K(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!Cw.has(t.type))throw new K(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new K(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let n=t.type==="mixed"?Ih:t.type==="directed"?Ph:Nh;mt(this,"NodeDataClass",n);let a="geid_"+Aw()+"_",r=0,i=()=>{let o;do o=a+r++;while(this.
_edges.has(o));return o};mt(this,"_attributes",{}),mt(this,"_nodes",new Map),mt(this,"_edges",new Map),mt(this,"_directedSize",0),mt(this,"_undirectedSize",0),mt(this,"_directedSelfLoopCount",0),mt(this,"_undirectedSelfLoopCount",0),mt(this,"_edgeKeyGenerator",i),mt(this,"_options",t),Mh.forEach(o=>mt(this,o,this[o])),Mt(this,"order",()=>this._nodes.size),Mt(this,"size",()=>this._edges.size),Mt(this,"directedSize",()=>this._directedSize),Mt(this,"undirectedSize",()=>this._undirectedSize),Mt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Mt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Mt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Mt(this,"multi",this._options.multi),Mt(this,"type",this._options.type),Mt(this,"allow\
SelfLoops",this._options.allowSelfLoops),Mt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,n){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.out.hasOwnProperty(n):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,n){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(
a);return!!r&&r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.undirected.hasOwnProperty(n):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,n){if(arguments.length===1){let a=""+t;return this._edges.has(a)}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?typeof a.out<"u"&&a.out.hasOwnProperty(n)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(n):!1}throw new K(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,n){if(this.type==="un\
directed")return;if(t=""+t,n=""+n,this.multi)throw new te("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(t);if(!a)throw new V(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.directedEdge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||void 0;if(r)return r.key}undirectedEdge(t,n){if(this.type==="directed")return;if(t=""+t,n=""+n,this.multi)throw new te("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(t);if(!a)throw new V(`Graph.undire\
ctedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.undirectedEdge: could not find the "${n}" target node in the graph.`);let r=a.undirected&&a.undirected[n]||void 0;if(r)return r.key}edge(t,n){if(this.multi)throw new te("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.edge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||a.undirected&&a.undirected[n]||void 0;if(r)return r.key}areDirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(
`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in||n in a.out}areOutNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.out}areInNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in}areUndirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:n in a.undirected}areNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(
`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(n in a.in||n in a.out)||this.type!=="directed"&&n in a.undirected}areInboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.in||this.type!=="directed"&&n in a.undirected}areOutboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.out||this.type!=="directed"&&n in a.undirected}inDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type===
"undirected"?0:n.inDegree}outDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree}directedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree}undirectedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree}inboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="\
undirected"&&(a+=n.inDegree),a}outboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.outDegree),a}degree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.degree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree),a}inDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree-n.directedLoops}outDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)
throw new V(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree-n.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree-n.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree-n.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in \
the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree,r+=n.directedLoops),a-r}outboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.outDegree,r+=n.directedLoops),a-r}degreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree,r+=n.directedLoops*
2),a-r}source(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.source: could not find the "${t}" edge in the graph.`);return n.source.key}target(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.target: could not find the "${t}" edge in the graph.`);return n.target.key}extremities(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.extremities: could not find the "${t}" edge in the graph.`);return[n.source.key,n.target.key]}opposite(t,n){t=""+t,n=""+n;let a=this._edges.get(n);if(!a)throw new V(`Graph.opposite: could not find the "${n}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(t===r)return i;if(t===i)return r;throw new V(`Graph.opposite: the "${t}" node is not attached to the "${n}" edge (${r}, ${i}).`)}hasExtremity(t,n){t=""+t,n=""+n;let a=this.
_edges.get(t);if(!a)throw new V(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return a.source.key===n||a.target.key===n}isUndirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return n.undirected}isDirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!n.undirected}isSelfLoop(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isSelfLoop: could not find the "${t}" edge in the graph.`);return n.source===n.target}addNode(t,n){return Rw(this,t,n).key}mergeNode(t,n){if(n&&!je(n))throw new K(`Graph.mergeNode: invalid attributes. Expecting an object but got "${n}"`);t=""+t,n=n||{};let a=this._nodes.get(t);return a?
(n&&(Ge(a.attributes,n),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:a.attributes,data:n})),[t,!1]):(a=new this.NodeDataClass(t,n),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:n}),[t,!0])}updateNode(t,n){if(n&&typeof n!="function")throw new K(`Graph.updateNode: invalid updater function. Expecting a function but got "${n}"`);t=""+t;let a=this._nodes.get(t);if(a){if(n){let i=a.attributes;a.attributes=n(i),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:a.attributes})}return[t,!1]}let r=n?n({}):{};return a=new this.NodeDataClass(t,r),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:r}),[t,!0]}dropNode(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.dropNode: could not find the "${t}" node in the graph.`);let a;if(this.
type!=="undirected"){for(let r in n.out){a=n.out[r];do Ra(this,a),a=a.next;while(a)}for(let r in n.in){a=n.in[r];do Ra(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in n.undirected){a=n.undirected[r];do Ra(this,a),a=a.next;while(a)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:n.attributes})}dropEdge(t){let n;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(n=yt(this,a,r,this.type),!n)throw new V(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(t=""+t,n=this._edges.get(t),!n)throw new V(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return Ra(this,n),this}dropDirectedEdge(t,n){if(arguments.length<2)throw new te("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge\
 by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new te("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,n=""+n;let a=yt(this,t,n,"directed");if(!a)throw new V(`Graph.dropDirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return Ra(this,a),this}dropUndirectedEdge(t,n){if(arguments.length<2)throw new te("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new te("Graph.dropUndirectedEdge: cannot use a {source,target} combo when drop\
ping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=yt(this,t,n,"undirected");if(!a)throw new V(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return Ra(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let t=this._nodes.values(),n;for(;n=t.next(),n.done!==!0;)n.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,n){return this._attributes[t]=n,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,n){
if(typeof n!="function")throw new K("Graph.updateAttribute: updater should be a function.");let a=this._attributes[t];return this._attributes[t]=n(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!je(t))throw new K("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!je(t))throw new K("Graph.mergeAttributes: provided attributes are not a plain object.");return Ge(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,
data:t}),this}updateAttributes(t){if(typeof t!="function")throw new K("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,n){if(typeof t!="function")throw new K("Graph.updateEachNodeAttributes: expecting an updater function.");if(n&&!Ch(n))throw new K("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=t(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:n||null})}updateEachEdgeAttributes(t,n){if(typeof t!="function")throw new K("Graph.updateEachEdgeAttributes: expec\
ting an updater function.");if(n&&!Ch(n))throw new K("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:n||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new K("Graph.forEachAdjacencyEntry: expecting a callback.");fo(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new K("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");fo(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new K("Graph.forEachAssymetricA\
djacencyEntry: expecting a callback.");fo(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new K("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");fo(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new K("Graph.forEachNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)}findNode(t){if(typeof t!="function")throw new K("Graph.findNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return r.key}mapNodes(t){if(typeof t!="function")throw new K("Graph.mapNode: expecting a callback.");let n=this._nodes.values(),a,r,i=new Array(this.
order),o=0;for(;a=n.next(),a.done!==!0;)r=a.value,i[o++]=t(r.key,r.attributes);return i}someNode(t){if(typeof t!="function")throw new K("Graph.someNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return!0;return!1}everyNode(t){if(typeof t!="function")throw new K("Graph.everyNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,!t(r.key,r.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new K("Graph.filterNodes: expecting a callback.");let n=this._nodes.values(),a,r,i=[];for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(t,n){if(typeof t!="function")throw new K("Graph.reduceNodes: expecting a call\
back.");if(arguments.length<2)throw new K("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=n,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=t(a,o.key,o.attributes);return a}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let n=t.next();if(n.done)return n;let a=n.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),n=0;this._nodes.forEach((r,i)=>{t[n++]=kw(i,r)});let a=new Array(this._edges.size);return n=0,this._edges.forEach((r,i)=>{a[n++]=Tw(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.
allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:a}}import(t,n=!1){if(t instanceof e)return t.forEachNode((l,c)=>{n?this.mergeNode(l,c):this.addNode(l,c)}),t.forEachEdge((l,c,u,d,f,p,g)=>{n?g?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):g?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!je(t))throw new K("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!je(t.attributes))throw new K("Graph.import: invalid attributes. Expecting a plain object.");n?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let a,r,i,o,s;if(t.nodes){if(i=t.nodes,!Array.isArray(i))throw new K("Graph.import: invalid nodes. Expecting an array.");
for(a=0,r=i.length;a<r;a++){o=i[a],Ew(o);let{key:l,attributes:c}=o;n?this.mergeNode(l,c):this.addNode(l,c)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=t.edges,!Array.isArray(i))throw new K("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],_w(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,p;"key"in s?(p=n?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,p.call(this,s.key,c,u,d)):(p=n?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,p.call(this,c,u,d))}}return this}nullCopy(t){let n=new e(Ge({},this._options,t));return n.replaceAttributes(Ge({},this.getAttributes())),n}emptyCopy(t){let n=this.nullCopy(t);return this.
_nodes.forEach((a,r)=>{let i=Ge({},a.attributes);a=new n.NodeDataClass(r,i),n._nodes.set(r,a)}),n}copy(t){if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new te(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new te("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new te("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that do\
es not because this would mean losing information about the current graph.");let n=this.emptyCopy(t),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,$h(n,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Ge({},i.attributes));return n}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let t={};this._nodes.forEach((i,o)=>{t[o]=i.attributes});let n={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,n[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Mh.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);
return r.attributes=this._attributes,r.nodes=t,r.edges=n,mt(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ue.prototype[Symbol.for("nodejs.util.inspect.custom")]=ue.prototype.inspect);Mw.forEach(e=>{["add","merge","update"].forEach(t=>{let n=e.name(t),a=t==="add"?$h:Dw;e.generateKey?ue.prototype[n]=function(r,i,o){return a(this,n,!0,(e.type||this.type)==="undirected",null,r,i,o,t==="update")}:ue.prototype[n]=function(r,i,o,s){return a(this,n,!1,(e.type||this.type)==="undirected",r,i,o,s,t==="update")}})});BS(ue);JS(ue);gw(ue);ww(ue);var ho=class extends ue{constructor(t){let n=Ge({type:"directed"},t);if("multi"in n&&n.multi!==!1)throw new K("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="directed")throw new K('Directed\
Graph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},go=class extends ue{constructor(t){let n=Ge({type:"undirected"},t);if("multi"in n&&n.multi!==!1)throw new K("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="undirected")throw new K('UndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},po=class extends ue{constructor(t){let n=Ge({multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(n)}},mo=class extends ue{constructor(t){let n=Ge({type:"directed",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiDirectedGraph.from: inconsistent indication that the graph should be simp\
le in given options!");if(n.type!=="directed")throw new K('MultiDirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},yo=class extends ue{constructor(t){let n=Ge({type:"undirected",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="undirected")throw new K('MultiUndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}};function Pa(e){e.from=function(t,n){let a=Ge({},t.options,n),r=new e(a);return r.import(t),r}}Pa(ue);Pa(ho);Pa(go);Pa(po);Pa(mo);Pa(yo);ue.Graph=ue;ue.DirectedGraph=ho;ue.UndirectedGraph=go;ue.MultiGraph=po;ue.MultiDirectedGraph=mo;ue.MultiUndirectedGraph=yo;ue.InvalidArgumentsGraphError=K;ue.NotFoundGraphError=
V;ue.UsageGraphError=te;function xo(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function So(e,t){if(e){if(typeof e=="string")return xo(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?xo(e,t):void 0}}function Iw(e){if(Array.isArray(e))return e}function Pw(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=i.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw r}}
return s}}function Nw(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function le(e,t){return Iw(e)||Pw(e,t)||So(e,t)||Nw()}function U(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=So(e))||t&&e&&typeof e.length=="number"){n&&(e=n);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function ot(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Pr(e,t,n){return e[0]=t,e[4]=typeof n=="number"?n:t,e}function lc(e,t){var n=Math.sin(t),a=Math.cos(t);return e[0]=a,e[1]=n,e[3]=-n,e[4]=a,e}function cc(e,t,n){return e[6]=t,e[7]=n,e}function an(e,t){var n=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=t[0],f=t[1],p=t[2],g=t[3],m=t[4],y=t[5],v=t[6],b=t[7],x=t[8];return e[0]=d*n+f*i+p*l,e[1]=d*a+f*o+p*c,e[2]=d*r+f*s+p*u,e[3]=g*n+m*i+y*l,e[4]=g*a+m*o+y*c,e[5]=g*r+m*s+y*u,e[6]=v*n+b*i+x*l,e[7]=
v*a+b*o+x*c,e[8]=v*r+b*s+x*u,e}function wo(e,t){var n=Math.cos(t),a=Math.sin(t);return{x:n*e.x+a*e.y,y:-a*e.x+n*e.y}}function Kn(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=t.x,u=t.y;return{x:c*a+u*i+s*n,y:c*r+u*o+l*n}}function Bh(e,t){var n=e.height/e.width,a=t.height/t.width;return n<1&&a>1||n>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/n,n))}function rn(e,t,n,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=t.width,u=t.height,d=ot(),f=Math.min(c,u)-2*a,p=Bh(t,n);return r?(an(d,cc(ot(),s,l)),an(d,Pr(ot(),o)),an(d,lc(ot(),i)),an(d,Pr(ot(),c/f/2/p,u/f/2/p))):(an(d,Pr(ot(),2*(f/c)*p,2*(f/u)*p)),an(d,lc(ot(),-i)),an(d,Pr(ot(),1/o)),an(d,cc(ot(),-s,-l))),d}function uc(e,t,n){var a=Kn(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),
r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/n.width}function ko(e,t,n,a,r){var i=Math.floor(t/r*a),o=Math.floor(e.drawingBufferHeight/r-n/r*a);return[i,o]}var Na={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"\
#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"\
#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",
wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Wh=new Int8Array(4),bo=new Int32Array(Wh.buffer,0,1),Uh=new Float32Array(Wh.buffer,
0,1),Fw=/^\s*rgba?\s*\(/,zw=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Nr(e){var t=0,n=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Na)return Nr(Na[i]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),n=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(Fw.test(e)){var o=e.match(zw);o&&(t=+o[1],n=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:t,g:n,b:a,a:r}}function Fr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=Nr(e),a=n.r,r=n.g,i=n.b,o=n.a;return t?[a/255*o,r/255*
o,i/255*o,o]:[a/255,r/255,i/255,o]}var Fa={};for(Ir in Na)Fa[Ir]=st(Na[Ir]),Fa[Na[Ir]]=Fa[Ir];var Ir;function jh(e,t,n,a,r){return bo[0]=a<<24|n<<16|t<<8|e,r&&(bo[0]=bo[0]&4278190079),Uh[0]}function st(e){if(e=e.toLowerCase(),typeof Fa[e]<"u")return Fa[e];var t=Nr(e),n=t.r,a=t.g,r=t.b,i=t.a;i=i*255|0;var o=jh(n,a,r,i,!0);return Fa[e]=o,o}function on(e,t){Uh[0]=st(e);var n=bo[0];t&&(n=n|16777216);var a=n&255,r=n>>8&255,i=n>>16&255,o=n>>24&255;return[a,r,i,o]}function Xn(e){var t=e>>>8&255,n=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|n<<8|t)>>>0}function To(e,t,n,a){return(n<<24|t<<16|e<<8|a)>>>0}function dc(e,t,n,a,r,i){var o=ko(e,n,a,r,i),s=le(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=le(u,4),f=d[0],
p=d[1],g=d[2],m=d[3];return[f,p,g,m]}function fc(e){var t=Nr(e),n=t.r,a=t.g,r=t.b,i=t.a,o=(n/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function Ow(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qh(e){var t=Ow(e,"string");return typeof t=="symbol"?t:t+""}function I(e,t,n){return(t=qh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Hh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function j(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Hh(Object(
n),!0).forEach(function(a){I(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Hh(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ie(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Vh(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,qh(a.key),a)}}function oe(e,t,n){return t&&Vh(e.prototype,t),n&&Vh(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Yn(e){return Yn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},Yn(e)}function Kh(){try{var e=!Boolean.prototype.
valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Kh=function(){return!!e})()}function Gw(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function $w(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Gw(e)}function Ee(e,t,n){return t=Yn(t),$w(e,Kh()?Reflect.construct(t,n||[],Yn(e).constructor):t.apply(e,n))}function hc(e,t){return hc=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},hc(e,t)}function _e(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{
value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&hc(e,t)}function Bw(e){if(Array.isArray(e))return xo(e)}function Ww(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Uw(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e){return Bw(e)||Ww(e)||So(e)||Uw()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},re(e)}function Lt(e){return re(e)==="object"&&e!==null&&"attribute"in e}function vn(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function zr(e){var t,n=WebGL2RenderingContext,a=n.UNSIGNED_BYTE,r=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!Lt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(fc(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function Or(e,t){if(typeof e=="string"){var n=Fr(e).map(function(c){return c.toFixed(6)}),a=le(n,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function bn(e){var t=e?.color;if(t===void 0){var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}var a=Or(t,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function Gr(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function $r(e){var t=e??{},n=t.segments,a=n===void 0?32:n,r=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic B\xE9zier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the B\xE9zier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var eg=Ne(yn());function Xh(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function Yh(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Br={shapes:[vn()],variables:{},layers:[zr()],label:{},backdrop:{},labelAttachments:{}},za={paths:[Gr(),$r()],extremities:[],variables:{},layers:[bn()],defaultHead:"none",defaultTail:"none",label:{}},Eo=["nodes","topNodes"],_o=["edges","topEdges"],Ao=[].concat(_o,Eo),Zh={nodes:Br,edges:za,depthLayers:J(Ao)};var jw=function(t){return t},Hw=function(t){return t*t},Vw=function(t){return t*(2-t)},qw=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},Kw=function(t){return t*t*t},Xw=function(t){return--t*t*t+1},Yw=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},Zw=function(t){return t===0?0:Math.pow(2,10*(t-1))},Jw=function(t){return t===1?1:1-Math.pow(2,-10*t)},Qw=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},gc={linear:jw,quadraticIn:Hw,quadraticOut:Vw,quadraticInOut:qw,cubicIn:Kw,cubicOut:Xw,cubicInOut:Yw,exponentialIn:Zw,exponentialOut:Jw,exponentialInOut:Qw};function Co(e){return e?typeof e=="function"?e:gc[e]:gc.linear}function mc(e){return re(e)==="object"&&e!==null&&"attribute"in e}function tg(e){return typeof e=="function"}function ng(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function ag(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function rg(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var ek={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},tk={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},nk={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function ig(e){return j(j({},ek),e)}function og(e){return j(j({},tk),e)}function yc(e){return j(j({},nk),e)}var ak={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"i\
sHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},rk={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Lo={nodes:j(j({},ak),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:j(j({},rk),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function ik(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function ok(e){return"dict"in e}function Ro(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(n){return t[n]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=le(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function sk(e,t){var n=t[e.attribute];return n===void 0?e.defaultValue:n}function lk(e,t,n){var a,r,i,o,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var p=Co(e.easing);f=p(f);
var g=(i=e.min)!==null&&i!==void 0?i:0,m=(o=e.max)!==null&&o!==void 0?o:1;return g+f*(m-g)}function ck(e,t){var n=t[e.attribute];if(n===void 0)return e.defaultValue;var a=String(n);return a in e.dict?e.dict[a]:e.defaultValue}function uk(e,t,n){return ok(e)?ck(e,t):ik(e)?lk(e,t):sk(e,t)}function sg(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(n){return!!t[n]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=le(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function Mo(e,t,n,a,r,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(ng(e)){var o=e.when(t,n,a,r)?e.then:e.else;return o===void 0?i:Mo(o,t,n,a,r,i)}if(ag(e)){var s=Ro(e.whenState,n)?e.then:e.else;return s===void 0?i:Mo(s,t,n,a,r,i)}if(rg(e)){var l=sg(e.whenData,t)?e.then:
e.else;return l===void 0?i:Mo(l,t,n,a,r,i)}if(tg(e)){var c=e(t,n,a,r);return c??i}if(mc(e)){var u=uk(e,t);return u??i}return e}function Rt(e){if(e==null)return"static";if(ng(e))return"graph-state";if(ag(e)){var t=Rt(e.then),n=e.else!==void 0?Rt(e.else):"static";return vt("item-state",vt(t,n))}if(rg(e)){var a=Rt(e.then),r=e.else!==void 0?Rt(e.else):"static";return vt(a,r)}return tg(e)?"graph-state":(mc(e),"static")}function vt(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function vc(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],n="static",a=null,r=null,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.
values(l);c<u.length;c++)for(var d=u[c],f=0,p=Object.values(d);f<p.length;f++){var g=p[f];n=vt(n,Rt(g))}else if("matchState"in s&&"cases"in s){n=vt(n,"item-state");for(var m=s.cases,y=0,v=Object.values(m);y<v.length;y++)for(var b=v[y],x=0,S=Object.values(b);x<S.length;x++){var k=S[x];n=vt(n,Rt(k))}}else if("when"in s&&"then"in s)n="graph-state";else if("whenState"in s){n=vt(n,"item-state");var w=s.then;if(w&&re(w)==="object")for(var E=0,_=Object.values(w);E<_.length;E++){var T=_[E];n=vt(n,Rt(T))}var A=s.else;if(A&&re(A)==="object")for(var D=0,C=Object.values(A);D<C.length;D++){var L=C[D];n=vt(n,Rt(L))}}else if("whenData"in s){var R=s.then;if(R&&re(R)==="object")for(var N=0,B=Object.values(R);N<B.length;N++){var O=B[N];n=vt(n,Rt(O))}var G=s.else;if(G&&re(G)==="object")for(var $=0,W=Object.values(
G);$<W.length;$++){var X=W[$];n=vt(n,Rt(X))}}else for(var q=0,ae=Object.entries(s);q<ae.length;q++){var Q=le(ae[q],2),ne=Q[0],Ct=Q[1];if(!xc.has(ne)&&(n=vt(n,Rt(Ct)),(ne==="x"||ne==="y")&&mc(Ct))){var et=Ct.attribute;ne==="x"&&!a&&(a=et),ne==="y"&&!r&&(r=et)}}}}catch(en){i.e(en)}finally{i.f()}return{dependency:n,xAttribute:a,yAttribute:r}}var sn={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transpar\
ent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},bc={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},xc=new Set(["when","whenState","whenData","then","else"]),Jh=Object.keys(sn),dk=Object.values(sn),Qh=Object.keys(bc),fk=Object.values(bc);function Oa(e,t,n,a,r,i,o){for(var s in t){var l;if(!xc.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Mo(t[s],n,a,r,i,c)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function lg(e,t,n,a,r,i,o){var s=U(t),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in
c&&"cases"in c){var u,d=String((u=n[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&Oa(e,f[d],n,a,r,i,o)}else if("matchState"in c&&"cases"in c){var p,g=String((p=a[c.matchState])!==null&&p!==void 0?p:""),m=c.cases;g in m&&Oa(e,m[g],n,a,r,i,o)}else if("when"in c&&"then"in c){var y=c.when;if(!y(n,a,r,i))continue;Oa(e,c.then,n,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!Ro(c.whenState,a))continue;Oa(e,c.then,n,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!sg(c.whenData,n))continue;Oa(e,c.then,n,a,r,i,o)}else Oa(e,c,n,a,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Sc(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=Jh.length;l<c;l++)s[Jh[l]]=dk[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,p,g;return s.x=
(u=t.x)!==null&&u!==void 0?u:0,s.y=(d=t.y)!==null&&d!==void 0?d:0,o.size=(f=t.size)!==null&&f!==void 0?f:10,o.color=(p=t.color)!==null&&p!==void 0?p:"#666",o.label=(g=t.label)!==null&&g!==void 0?g:"",o}var m=Array.isArray(e)?e:[e];return lg(s,m,t,n,a,r,sn),o}function wc(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=Qh.length;l<c;l++)s[Qh[l]]=fk[l];if(!e){var u,d,f;return o.size=(u=t.size)!==null&&u!==void 0?u:1,o.color=(d=t.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=t.label)!==null&&f!==void 0?f:"",o}var p=Array.isArray(e)?e:[e];return lg(s,p,t,n,a,r,bc),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function hk(e,t,n){var a,r;if(e==null)return n;if(typeof e=="function")return(a=e(t))!==null&&a!==void 0?a:n;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(t),l=s?o.then:o.else;
return l===void 0?n:typeof l=="function"?(i=l(t))!==null&&i!==void 0?i:n:l??n}if(re(e)==="object"&&"whenState"in e){var c,u=e,d=Ro(u.whenState,t),f=d?u.then:u.else;return f===void 0?n:typeof f=="function"?(c=f(t))!==null&&c!==void 0?c:n:f??n}return(r=e)!==null&&r!==void 0?r:n}function kc(e,t){var n={};if(!e)return n;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(t),l=s?o.then:o.else;l&&re(l)==="object"&&pc(n,l,t)}else if("whenState"in o&&"then"in o){var c=Ro(o.whenState,t),u=c?o.then:o.else;u&&re(u)==="object"&&pc(n,u,t)}else pc(n,o,t)}}catch(d){r.e(d)}finally{r.f()}return n}function pc(e,t,n){for(var a=0,r=Object.entries(t);a<r.length;a++){var i=le(r[a],2),o=i[0],s=i[1];xc.has(o)||(e[o]=hk(s,n))}}var Do=(function(e){
function t(){var n;return ie(this,t),n=Ee(this,t),n.rawEmitter=n,n}return _e(t,e),oe(t)})(eg.EventEmitter);var cg=Zh;function Tc(e,t){var n=t.size;if(n!==0){var a=e.length;e.length+=n;var r=0;t.forEach(function(i){e[a+r]=i,r++})}}function ug(e){e=e||{};for(var t=0,n=arguments.length<=1?0:arguments.length-1;t<n;t++){var a=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];a&&Object.assign(e,a)}return e}function Ga(e,t){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&t[n]!==e[n])return!0;return!1}function dg(e,t){var n=e,a=t;for(var r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&n[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==n[i])return!1;return!0}function Zn(e,t,n){n?e.add(t):e.delete(t)}var hg=Ne(Dt());var gg={easing:"quadraticInOut",duration:150};function xn(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function Ec(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function Io(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function _c(e,t,n){var a=e[t];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(n<i.offset||n>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(n===i.offset)i.offset++,i.count--;else if(n===i.offset+i.count-1)i.count--;else{var o=n+1,s=i.offset+i.count-o;i.count=n-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function Ac(e,t,n){if(!e[t]){e[t]=[{offset:n,count:1}];return}for(var a=e[t],r=a.length,i=0;i<a.length;i++)if(n<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===n,c=s&&n+1===s.offset;
l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:n,count:1})}function pg(e){if(!(0,hg.default)(e))throw new Error("Sigma: invalid graph instance.")}function Po(e){var t=le(e.x,2),n=t[0],a=t[1],r=le(e.y,2),i=r[0],o=r[1],s=Math.max(a-n,o-i),l=(a+n)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var No={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,
labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Fo(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,n=e.maxCameraRatio;if(typeof t=="number"&&typeof n=="number"&&n<t)throw new Error(
"Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function mg(e){return ug({},No,e)}var gk=new Set(["italic","oblique"]),pk=new Set(["bold","bolder","lighter"]);function zo(e){for(var t="normal",n="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(gk.has(s))n=s,i=o+1;else if(pk.has(s)||/^\d{3}$/.test(s))t=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:t,style:n}}function $a(e,t,n){var a=document.createElement(e);if(t)for(var r in t)a.style[r]=t[r];if(n)for(var i in n)a.setAttribute(i,n[i]);return a}function Wr(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var kg=Ne(yn());function mk(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,n=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!n)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function Uo(e){var t=0;return e.forEach(function(n){return t+=mk(n)}),t}function Tg(e,t,n){var a=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,r=t.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(r,n),t.compileShader(r);var i=t.getShaderParameter(r,t.COMPILE_STATUS);if(!i){var o=t.getShaderInfoLog(r);throw t.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(n))}return r}function Ho(e,t){return Tg("VERTEX",e,t)}function Vo(e,t){return Tg("FRAGMENT",e,t)}function qo(e,t){var n=e.createProgram();if(n===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=t.length;a<r;a++)e.attachShader(n,t[a]);e.linkProgram(n);var i=e.getProgramParameter(n,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error("loadProgram: error while linking the program: ".concat(o))}return n}function Cc(e){var t=e.gl,n=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;t.deleteShader(r),t.deleteShader(i),t.deleteProgram(a),t.deleteBuffer(n)}function ce(e){return e%1===0?e.toFixed(1):e.toString()}var jo=new Map,Eg=new Map,yk=0;function Dc(e,t){var n,a=(n=e.variables)===null||n===void 0||(n=n[t.source||
t.name.replace(/^a_/,"")])===null||n===void 0?void 0:n.default,r=typeof a=="number"?a:typeof t.defaultValue=="number"?t.defaultValue:0;return ce(r)}function qr(e,t,n){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[t,n].concat(J(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return ce((s=o.value)!==null&&s!==void 0?s:0)})),J(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function vk(e){var t,n=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(o){
var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Dc(e,o))}),i=[].concat(J(a),J(r));return i.length>0&&(n+="#"+i.join("#")),n}function _g(e){var t=vk(e);if(!jo.has(t)){var n={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(n[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}jo.set(t,{shape:e,uniformValues:n,slug:t}),Eg.set(t,yk++)}return t}function Wa(e){var t;return(t=Eg.get(e))!==null&&t!==void 0?t:-1}function Ag(e){var t=[],n=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(n.has("rotate2D")?l=l.replace(r,""):n.add("rotate2D")),t.push(l)}}}catch(c){i.e(c)}finally{i.f()}return t.join(`
`)}function Cg(){return Ag(Array.from(jo.values()).map(function(e){return e.shape}))}function Mg(e){var t=Array.from(jo.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var n=t.map(function(a,r){var i=le(a,2),o=i[0],s=i[1].shape,l=qr(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Dc(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return length(uv) - size;
  }
}
`)}function Ko(e){return Ag(e)}function Ua(e){return J(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function Lg(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var n=function(d){return qr(d,"uv","size")},a=function(d){var f,p;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:ce((p=d.inradiusFactor)!==null&&p!==void 0?p:1)};if(e.length===1){var r=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(n(r),`;
  context.inradiusFactor = `).concat(a(r),`;
}
`)}var i=e.map(function(u,d){return"    case ".concat(d,": // ").concat(u.name,`
      context.sdf = `).concat(n(u),`;
      context.inradiusFactor = `).concat(a(u),`;
      break;`)}).join(`
`),o=e[0],s="",l="shapeId";if(t&&t.length>1){var c=t.map(function(u,d){return"    case ".concat(u,": return ").concat(d,"; // ").concat(e[d].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(c,`
    default: return 0;
  }
}
`),l="globalToLocalShapeId(shapeId)"}return"".concat(s,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(l,`) {
`).concat(i,`
    default:
      context.sdf = `).concat(n(o),`;
      context.inradiusFactor = `).concat(a(o),`;
  }
}
`)}var Qn={right:0,left:1,above:2,below:3,over:4},ea=5,Xo=3,Ic=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,ja=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Pc=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Rg=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Dg=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Ig=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Pg=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Nc=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Yo=2,Wt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Yo,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),kn=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Yo,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Ng=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Yo,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),ta=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Fg(e,t){var n=function(o){return qr(o,"uv","size")};if(e.length===1)return{code:yg(n(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(t?t[o]:o,": return ").concat(n(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(n(e[0]),`;
  }
}
int g_shapeId;
`).concat(yg("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function yg(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function bk(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=Yn(e))!==null;);return e}function Mc(){return Mc=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,n){var a=bk(e,t);if(a){var r=Object.getOwnPropertyDescriptor(a,t);return r.get?r.get.call(arguments.length<3?e:n):r.value}},Mc.apply(null,arguments)}function $e(e,t,n,a){var r=Mc(Yn(1&a?e.prototype:e),t,n);return 2&a&&typeof r=="function"?function(i){return r.apply(n,i)}:r}var xk=1024,Sk=1.5,zg=-1,Kr=(function(){function e(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:xk;ie(this,e),I(this,"texture",null),I(this,"dirty",!1),I(this,"dirtyRangeStart",1/0),I(this,"dirtyRangeEnd",-1),I(this,"indexMap",new Map),I(this,"freeIndices",[]),I(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),
this.TEXELS_PER_ITEM=n,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(n){var a=n*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"createTexture",value:function(){var n=this.gl;this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.textureWidth,this.textureHeight,0,n.RGBA,n.FLOAT,this.data),n.texParameteri(
n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null)}},{key:"resize",value:function(n){if(!(n<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(n*Sk)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(n){var a=this.indexMap.get(n);if(a!==void 0)return a;var r;return this.freeIndices.
length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(n,r),r}},{key:"free",value:function(n){var a=this.indexMap.get(n);if(a!==void 0){this.indexMap.delete(n),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(n){var a;return(a=this.indexMap.get(n))!==null&&a!==void 0?a:-1}},{key:"has",value:function(n){return this.indexMap.has(n)}},{key:"markDirty",value:function(n){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,n),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,n+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var n=this.gl,a=this.textureWidth;n.activeTexture(n.TEXTURE0),n.bindTexture(n.
TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),f=Math.min(i,u);if(d<f){var p=d-c,g=f-d,m=this.data.subarray(d*4,f*4);n.texSubImage2D(n.TEXTURE_2D,0,p,l,g,1,n.RGBA,n.FLOAT,m)}}n.bindTexture(n.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){
return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function bt(e){
var t={},n={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in t||(t[u]=a,n[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:t,specs:n}}var Zo=(function(e){function t(n,a,r){var i;return ie(this,t),i=Ee(this,t,[n,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return _e(t,e),oe(t,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&
this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(Kr);function Jo(e,t,n){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=t.offsets[u];if(d!==void 0){var f=n?.get(i);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(p){s.e(p)}finally{s.f()}}return a}function Qo(e,t,n,a,r,i){n.fill(0);for(var o=0,s=e.length;o<s;o++){
var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,p=on(f),g=le(p,4),m=g[0],y=g[1],v=g[2],b=g[3];n[c]=m/255,n[c+1]=y/255,n[c+2]=v/255,n[c+3]=b/255}else if(l.size===1)n[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var S=0;S<l.size;S++){var k;n[c+S]=(k=x[S])!==null&&k!==void 0?k:0}}}}var Oo=["r","g","b","a"];function Ba(e,t){var n=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(n);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,c=t.textureWidthUniform,u=t.textureSamplerUniform,
d=t.outputPrefix,f=d===void 0?"v_":d,p=[];p.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),p.push("");for(var g=0;g<r;g++)p.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(c,");")),p.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(g,", 0);"));p.push("");for(var m=[],y=function(){var S=b[v],k=a[S],w=n[S],E=Math.floor(w/4),_=w%4,T="".concat(s,"Texel").concat(E),A="".concat(s,"Texel").concat(E+1),D="".concat(s,"Fetched_").concat(S);if(k.size===1)p.push("  float ".concat(D," = ").concat(T,".").concat(Oo[_],";"));else if(k.size===4&&_===0)p.push("  vec4 ".concat(D," = ").concat(T,";"));else{var C=_+k.size;if(C<=4){var L="v\
ec".concat(k.size),R=Oo.slice(_,C).join("");p.push("  ".concat(L," ").concat(D," = ").concat(T,".").concat(R,";"))}else{var N=k.size===4?"vec4":"vec".concat(k.size),B=Oo.slice(_).map(function($){return"".concat(T,".").concat($)}),O=Oo.slice(0,C-4).map(function($){return"".concat(A,".").concat($)}),G=[].concat(J(B),J(O)).join(", ");p.push("  ".concat(N," ").concat(D," = ").concat(N,"(").concat(G,");"))}}m.push("  ".concat(f).concat(S," = ").concat(D,";"))},v=0,b=o;v<b.length;v++)y();return{fetchCode:p.join(`
`),varyingAssignments:m.join(`
`)}}function Fc(e,t,n){if(!(!t||n.type==="sampler2D"))switch(n.type){case"float":e.uniform1f(t,n.value);break;case"int":case"bool":e.uniform1i(t,n.value);break;case"vec2":e.uniform2fv(t,n.value);break;case"vec3":e.uniform3fv(t,n.value);break;case"vec4":e.uniform4fv(t,n.value);break;case"mat3":e.uniformMatrix3fv(t,!1,n.value);break;case"mat4":e.uniformMatrix4fv(t,!1,n.value);break}}var wk=I(I(I(I(I(I(I(I({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function Go(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var Tn=(function(){function e(t,n,a){ie(this,e),I(this,"floats",new Float32Array),I(this,"ints",new Uint32Array),I(this,"constantArray",new Float32Array),I(this,"capacity",0),I(this,"verticesCount",0),I(this,"bufferGeneration",0),I(this,"uploadedGeneration",new Map),I(this,"constantBufferGeneration",0),I(this,"uploadedConstantGeneration",new Map),I(this,"renderOffset",0),I(this,"renderCount",-1),I(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),I(this,"shadersLogged",!1),I(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRI\
BUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Uo(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",t,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,Go(r.VERTEX_SHADER_SOURCE),Go(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Uo(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<
this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){Cc(this.normalProgram),this.pickProgram&&Cc(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(n,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Ho(a,r),c=Vo(a,i),u=qo(a,[l,c]),d={};this.UNIFORMS.forEach(function(g){var m=a.getUniformLocation(
u,g);m&&(d[g]=m)});var f={};this.ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)});var p;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)}),p=a.createBuffer(),p===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:n,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:p||{},uniformLocations:d,attributeLocations:f,isPicking:n==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(n){var a=this,r=0,i=n.gl,o=n.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,n.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!1)}),this.uploadedConstantGeneration.get(n.constantBuffer)!==this.constantBufferGeneration){
var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(n.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,n.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.
bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(n){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n)})}},{key:"bindAttribute",value:function(n,a,r,i){var o=wk[n.type];if(typeof o!=
"number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(n.type,'"'));var s=a.attributeLocations[n.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Uo(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,n.size,n.type,n.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return n.size*o}},{key:"unbindAttribute",value:function(n,a,r){var i=a.attributeLocations[n.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(n){n!==this.capacity&&(this.capacity=n,this.verticesCount=this.VERTICES*n,this.floats=new Float32Array(this.isInstanced?
this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(n,a){var r;Fc(a.gl,(r=a.uniformLocations[n.name])!==null&&r!==void 0?r:null,n)}},{key:"renderProgram",value:function(n,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(n,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(n,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=
!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:Go(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:Go(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(n,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&n.pickingFrameBuffer){var s=Math.ceil(n.width*n.pixelRatio/n.downSizingRatio),l=Math.ceil(n.height*n.pixelRatio/n.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,n.pickingFrameBuffer),
o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(n,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio)}}}},{key:"drawWebGL",value:function(n,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(n,0,this.VERTICES,o):i.drawArrays(n,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),En=2,Xr=7,Og={below:0,above:1,left:2,right:3};function kk(){var e=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048\xD72048 \u2014 matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(Wt,`
`).concat(kn,`
`).concat(ta,`
`).concat(Nc,`
`).concat(ja,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(En.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size \u2014 never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return e}var Tk=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function Ek(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ea,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=kk(),d=Tk,f=(function(p){function g(){var m;ie(this,g);for(var y=arguments.length,v=new Array(y),b=0;b<y;b++)v[b]=arguments[b];return m=Ee(this,g,[].concat(v)),I(m,"totalCount",0),I(m,"bufferCapacity",0),m}return _e(g,p),oe(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTex\
ture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(y,v){var b=this.floats,x=y*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,
b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(y,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,y.matrix),b.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,y.sizeRatio),b.uniform1f(x.u_correctionRatio,y.correctionRatio),b.uniform1f(x.u_cameraAngle,y.cameraAngle),b.uniform1f(x.u_pixelRatio,y.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),b.uniform1i(
x.u_atlasTexture,Xr)}},{key:"reallocateAttachments",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),$e(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(y,0,this.VERTICES,this.totalCount)}}])})(Tn);return I(f,"labelMargin",l),new f(e,t,n)}var Sn=5;function es(e,t){return[].concat(J(t),J(e.map(function(n){var a;return{attributes:(a=n.attributes)!==null&&a!==void 0?a:[]}})))}function Ha(e,t){var n=bt(es(e,t)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},i={},
o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=n.offsets[l],i[l]=n.specs[l]}}catch(c){o.e(c)}finally{o.f()}return j(j({},n),{},{offsets:r,specs:i})}function Gg(e,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=t.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),o=es(e,t),s=new Set,l=o.flatMap(function(p){return p.attributes}).filter(function(p){var g=p.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(p){var g=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"out ".concat(m," v_").concat(g,";")}).join(`
`),c=Ba(bt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(r,`
`).concat(i,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(l,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Wt,`
`).concat(kn,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing \u2014 neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(u,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(d,`
}
`);return f}function $g(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=t.map(function(g,m){var y="layer_".concat(g.name),v=[].concat(J(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),J(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(m+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(y,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=t.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),c=new Set,u=es(e,t).flatMap(function(g){return g.attributes}).filter(function(g){var m=g.name.replace(/^a_/,"");return c.has(m)?!1:(c.add(m),!0)}).map(function(g){var m=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"in ".concat(y," v_").concat(m,";")}).join(`
`),d=Ko(e),f=Lg(e,n),p=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(u,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(d,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(f,`

// Layer functions
`).concat(t.map(function(g){return g.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(r,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(a?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return p}function Bg(e,t){var n=new Set;return n.add("u_matrix"),n.add("u_sizeRatio"),n.add("u_correctionRatio"),n.add("u_cameraAngle"),n.add("u_pickingPadding"),n.add("u_nodeDataTexture"),n.add("u_nodeDataTextureWidth"),n.add("u_layerAttributeTexture"),n.add("u_layerAttributeTextureWidth"),n.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),t.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),Array.from(n)}function Wg(e){var t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,a=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:n,normalized:!0},{name:"a_opacity",size:1,type:a}]}function Lc(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:Gg(
t,n),fragmentShader:$g(t,n,a,i),uniforms:Bg(t,n),attributes:Wg()}}function Ug(e,t,n){var a=Ha(e,t),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(n," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function jg(e){var t,n,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=Ba(Ha(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(ce((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(ce((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(c,u){var d,f=i?i[u]:u;return"    case ".concat(f,": inradiusFactor = ").concat(ce((d=c.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
`),`
    default: break;
  }`),l=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(Ug(a,r,"out"),`

`).concat(Wt,`
`).concat(kn,`
`).concat(ta,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(Ic,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(s,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) \u2014 text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset \u2014 otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return l}function Hg(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=Ko(t),i=Ua(t).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(p){return qr(p,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(o(t[0]),";");else{var l=t.map(function(f,p){var g=a?a[p]:p;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),c=o(t[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(c,`;
  }`)}var u=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,d=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(Ug(t,n,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Rg,`
`).concat(Dg,`
`).concat(Ig,`
`).concat(Pg,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(u,`

  // Query the correct shape SDF based on shapeId
  `).concat(s,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return d}function Vg(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],n=U(Ua(e)),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.includes(r.name)||t.push(r.name)}}catch(i){n.e(i)}finally{n.f()}return t}function qg(e){return{vertexShader:jg(e),fragmentShader:Hg(e),uniforms:Vg(e.shapes)}}function Kg(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provide\
d in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,p=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:c,shapeGlobalIds:d},m=qg(g),y=(function(v){function b(){var x;ie(this,b);for(var S=arguments.length,k=new Array(S),w=0;w<S;w++)k[w]=arguments[w];return x=Ee(this,b,[].concat(k)),I(x,"totalBackdropCount",0),I(x,"bufferCapacity",0),x}return _e(b,v),oe(b,[{key:"getDefinition",value:function(){var S=WebGL2RenderingContext,k=S.FLOAT,w=S.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:m.vertexShader,FRAGMENT_SHADER_SOURCE:m.fragmentShader,METHOD:w,UNIFORMS:m.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:k},{name:"a_labelWidth",size:1,type:k},{name:"a_labelHeight",size:1,type:k},{name:"a_textHeight",size:1,type:k},{name:"a_positio\
nMode",size:1,type:k},{name:"a_labelAngle",size:1,type:k},{name:"a_backdropColor",size:4,type:k},{name:"a_backdropShadowColor",size:4,type:k},{name:"a_backdropShadowBlur",size:1,type:k},{name:"a_backdropPadding",size:1,type:k},{name:"a_backdropBorderColor",size:4,type:k},{name:"a_backdropExtra",size:4,type:k},{name:"a_labelBoxOffset",size:2,type:k}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:k}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(S,k){var w=this.floats,E=this.STRIDE,_=S*E;w[_++]=k.nodeIndex,w[_++]=k.labelWidth,w[_++]=k.labelHeight,w[_++]=k.textHeight,w[_++]=Qn[k.position],w[_++]=k.labelAngle,w[_++]=k.backdropColor[0],w[_++]=k.backdropColor[1],w[_++]=k.backdropColor[2],w[_++]=k.backdropColor[3],w[_++]=k.backdropShadowColor[0],w[_++]=
k.backdropShadowColor[1],w[_++]=k.backdropShadowColor[2],w[_++]=k.backdropShadowColor[3],w[_++]=k.backdropShadowBlur,w[_++]=k.backdropPadding,w[_++]=k.backdropBorderColor[0],w[_++]=k.backdropBorderColor[1],w[_++]=k.backdropBorderColor[2],w[_++]=k.backdropBorderColor[3],w[_++]=k.backdropBorderWidth,w[_++]=k.backdropCornerRadius,w[_++]=k.backdropLabelPadding,w[_++]=k.backdropArea,w[_++]=k.labelBoxOffset[0],w[_++]=k.labelBoxOffset[1]}},{key:"setUniforms",value:function(S,k){var w=k.gl,E=k.uniformLocations;w.uniformMatrix3fv(E.u_matrix,!1,S.matrix),w.uniform1f(E.u_sizeRatio,S.sizeRatio),w.uniform1f(E.u_correctionRatio,S.correctionRatio),w.uniform1f(E.u_cameraAngle,S.cameraAngle),w.uniform2f(E.u_resolution,S.width*S.pixelRatio,S.height*S.pixelRatio),w.uniform1f(E.u_pixelRatio,S.pixelRatio),w.uniform1f(
E.u_labelMargin,b.labelMargin),w.uniform1f(E.u_zoomLabelSizeRatio,1/p(S.zoomRatio)),w.uniform1f(E.u_labelPixelSnapping,S.labelPixelSnapping),w.uniform1i(E.u_nodeDataTexture,S.nodeDataTextureUnit),w.uniform1i(E.u_nodeDataTextureWidth,S.nodeDataTextureWidth),w.uniform1i(E.u_nodeFrameTexture,S.nodeFrameTextureUnit),w.uniform1i(E.u_nodeFrameTextureWidth,S.nodeFrameTextureWidth);var _=u();E.u_layerAttributeTexture&&_&&(_.bind(Sn),w.uniform1i(E.u_layerAttributeTexture,Sn),w.uniform1i(E.u_layerAttributeTextureWidth,_.getTextureWidth()),w.uniform1i(E.u_layerAttributeTexelsPerNode,_.getTexelsPerItem()));var T=U(Ua(l)),A;try{for(T.s();!(A=T.n()).done;){var D=A.value;this.setTypedUniform(D,k)}}catch(C){T.e(C)}finally{T.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===
0}},{key:"drawWebGL",value:function(S,k){var w=k.gl;this.totalBackdropCount!==0&&(this.isInstanced?w.drawArraysInstanced(S,0,this.VERTICES,this.totalBackdropCount):w.drawArrays(S,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(S){this.totalBackdropCount=S,S>this.bufferCapacity&&(this.bufferCapacity=Math.max(S,Math.ceil(this.bufferCapacity*1.5)||10),$e(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(Tn);return I(y,"labelMargin",f),new y(e,t,n)}var zc=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Ee(this,t,[].concat(r)),I(n,"totalCharacterCount",0),I(n,"bufferCapacity",0),n}return _e(t,e),oe(t,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,
s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),$e(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(Tn);function _k(){var e=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(Wt,`
`).concat(kn,`
`).concat(ta,`
`).concat(Nc,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(Ic,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return e}var Ak=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function Ck(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ea,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=_k(),d=(function(f){function p(){var g;ie(this,p);for(var m=arguments.length,y=new Array(m),v=0;v<m;v++)y[v]=arguments[v];return g=Ee(this,p,[].concat(y)),I(g,"totalCount",0),I(g,"bufferCapacity",0),g}return _e(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Ak,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_node\
DataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_padding",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(m,y){var v=this.floats,b=this.ints,x=m*this.STRIDE;v[x++]=y.nodeIndex,b[x++]=y.id,v[x++]=y.color,v[x++]=y.labelWidth,v[x++]=y.labelHeight,v[x++]=y.textHeight,v[x++]=y.positionMode,v[x++]=y.labelAngle,v[x++]=y.padding}},{key:"setUnifo\
rms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_labelMargin,p.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/c(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,m.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth)}},{key:"hasN\
othingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),$e(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(Tn);return I(d,"labelMargin",l),new d(e,t,n)}var Bt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Ur=2,Hr=1e20;function Mk(e,t,n,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(n," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.
textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function Lk(e,t,n,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(t),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,p=Math.ceil(c),g=Math.ceil(d),m=Math.max(0,Math.min(o-n,Math.ceil(d)+Math.ceil(f))),y=Math.min(o-n,p+Math.ceil(u)),v=m+2*n,b=y+2*n,x=Math.max(v*b,0),S=new Uint8ClampedArray(x),k={data:S,width:v,height:b,glyphWidth:m,glyphHeight:y,glyphTop:p,glyphLeft:g,glyphAdvance:l};if(m===0||y===0)return k;var w=e.gridInner,E=e.gridOuter;i.clearRect(n,n,m,y),i.fillText(t,n+g,n+p);var _=i.getImageData(n,n,m,y);E.fill(Hr,0,x),w.fill(0,
0,x);for(var T=0;T<y;T++)for(var A=0;A<m;A++){var D=_.data[4*(T*m+A)+3]/255;if(D!==0){var C=(T+n)*v+A+n;if(D===1)E[C]=0,w[C]=Hr;else{var L=.5-D;E[C]=L>0?L*L:0,w[C]=L<0?L*L:0}}}vg(E,0,0,v,b,v,e.f,e.v,e.z),vg(w,n,n,m,y,v,e.f,e.v,e.z);for(var R=0;R<x;R++){var N=Math.sqrt(E[R])-Math.sqrt(w[R]);S[R]=Math.round(255-255*(N/a+r))}return k}function vg(e,t,n,a,r,i,o,s,l){for(var c=t;c<t+a;c++)bg(e,n*i+c,i,r,o,s,l);for(var u=n;u<n+r;u++)bg(e,u*i+t,1,a,o,s,l)}function bg(e,t,n,a,r,i,o){i[0]=0,o[0]=-Hr,o[1]=Hr,r[0]=e[t];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[t+s*n];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=Hr}for(var f=0,p=0;f<a;f++){for(;o[p+1]<f;)p++;var g=i[p],m=f-g;e[t+f*n]=r[g]+m*m}}var Jn=(function(e){function t(){var n,a=arguments.length>0&&
arguments[0]!==void 0?arguments[0]:{};return ie(this,t),n=Ee(this,t),I(n,"fonts",new Map),I(n,"textures",[]),I(n,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),I(n,"pendingGlyphs",[]),I(n,"debounceTimer",null),n.options=j(j({},Bt),a),n.canvas=document.createElement("canvas"),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n.ctx=n.canvas.getContext("2d",{willReadFrequently:!0}),n.measureCanvas=document.createElement("canvas"),n.measureCtx=n.measureCanvas.getContext("2d"),n.textures.push(n.ctx.getImageData(0,0,1,1)),n}return _e(t,e),oe(t,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=Mk(this.options.fontSize,
a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.
measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},
{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,p=this.fonts.get(d);if(!(!p||p.glyphs.has(f))){var g=String.fromCodePoint(f),m=Lk(p.generator,g,i,o,s),y=m.width,v=m.height;this.cursor.x+y+Ur>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Ur,this.cursor.rowHeight=0),this.cursor.y+v+Ur>r&&(this.finalizeCurrentTexture(),this.cursor=
{x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=m.data,x=new Uint8ClampedArray(y*v*4),S=0;S<b.length;S++){var k=S*4;x[k]=255,x[k+1]=255,x[k+2]=255,x[k+3]=b[S]}var w=new ImageData(x,y,v);this.ctx.putImageData(w,this.cursor.x,this.cursor.y);var E={charCode:f,width:m.glyphWidth,height:m.glyphHeight,bearingX:-m.glyphLeft-i,bearingY:m.glyphTop+i,advance:m.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:y,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};p.glyphs.set(f,E),this.cursor.x+=y+Ur,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(_){l.e(_)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"fina\
lizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+Ur),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(kg.EventEmitter);I(Jn,"ATLAS_UPDATED_EVENT","atlasUpdated");var Rk=Bt.fontSize;function Xg(){var e=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,t=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(ce(Rk),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Wt,`
`).concat(kn,`
`).concat(ta,`
`).concat(Pc,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(e,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return t}function Yg(){var e=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return e}function Zg(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Jg(){return{vertexShader:Xg(),fragmentShader:Yg(),uniforms:Zg()}}function Qg(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ea,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=Jg(),d=(function(f){function p(g,m,y){var v,b,x,S;if(ie(this,p),S=Ee(this,p,[g,m,y]),I(S,"atlasTexture",null),I(S,"atlasNeedsUpdate",!1),I(S,"labelGlyphCache",new Map),S.atlasFontSize=Bt.fontSize*Wr(),S.atlasManager=new Jn({fontSize:S.atlasFontSize}),
S.gamma=.025,S.sdfBuffer=Bt.cutoff,S.atlasTexture=g.createTexture(),!S.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,S.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),S.atlasManager.on(Jn.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0});var k={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return S.defaultFontKey=S.atlasManager.registerFont(
k),S}return _e(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_charOffset",size:2,type:y},{name:"a_charSize",size:2,type:y},{name:"a_texCoords",size:4,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_verticalCenter",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_labelAngle",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,
-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(m,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(m);return}var v=y.text,b=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],S=[],k=0,w=0,E=0,_=U(v),T;try{for(_.s();!(T=_.n()).done;){var A=T.value,D=A.codePointAt(0);if(D===void 0){x.push(void 0),S.push(k);continue}var C=this.atlasManager.getGlyph(D,b);x.push(C),S.push(k),C&&(k+=C.advance,w=Math.max(w,C.bearingY),E=Math.max(E,C.atlasHeight-C.bearingY))}}catch(L){_.e(L)}finally{_.f()}this.labelGlyphCache.set(m,{glyphs:x,xOffsets:S,totalWidth:k,totalHeight:w+E,verticalCenterOffset:(w-E)/2})}},{key:"processCharacter",value:function(m,y,v,b){var x=this.floats,S=this.STRIDE,k=m*S,w=this.labelGlyphCache.get(y.parentKey);if(!w||!w.glyphs[b]){for(var E=0;E<
S;E++)x[k+E]=0;return}var _=w.glyphs[b],T=w.xOffsets[b],A=y.size/this.atlasFontSize,D=st(y.color),C=k;x[C++]=y.nodeIndex,x[C++]=(T+_.bearingX)*A,x[C++]=-_.bearingY*A,x[C++]=_.atlasWidth*A,x[C++]=_.atlasHeight*A,x[C++]=_.atlasX,x[C++]=_.atlasY,x[C++]=_.atlasWidth,x[C++]=_.atlasHeight,x[C++]=D,x[C++]=y.margin,x[C++]=Qn[y.position],x[C++]=w.totalWidth*A,x[C++]=y.size,x[C++]=w.verticalCenterOffset*A,x[C++]=w.totalHeight*A,x[C++]=y.labelAngle}},{key:"processLabel",value:function(m,y,v){return this.prepareLabelGlyphs(m,v),$e(p,"processLabel",this,3)([m,y,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var m=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var v=y[0];m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,
v.width,v.height,0,m.RGBA,m.UNSIGNED_BYTE,v.data),m.bindTexture(m.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,
m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/p.zoomToLabelSizeRatioFunction(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping)}},{key:"renderProgram",value:function(m,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),$e(p,"renderProgram",this,3)([m,y])}},{key:"registerFont",value:function(m){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont(
{family:m,weight:y,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(m,y,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,S=0,k=0,w=U(m),E;try{for(w.s();!(E=w.n()).done;){var _=E.value,T=_.codePointAt(0);if(T!==void 0){var A=this.atlasManager.getGlyph(T,b);A&&(x+=A.advance,S=Math.max(S,A.bearingY),k=Math.max(k,A.atlasHeight-A.bearingY))}}}catch(C){w.e(C)}finally{w.f()}var D=y/this.atlasFontSize;return{width:x*D,height:y,textHeight:(S+k)*D}}},{key:"ensureGlyphsReady",value:function(m,y){var v=y||this.defaultFontKey,b=U(m),x;try{for(b.s();!(x=b.n()).done;){var S=x.value;this.atlasManager.ensureGlyphs(S,v)}}catch(k){b.e(k)}finally{b.f()}this.
atlasManager.flush()}},{key:"kill",value:function(){var m=this.normalProgram.gl;this.atlasTexture&&(m.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),$e(p,"kill",this,3)([])}}])})(zc);return I(d,"labelMargin",l),I(d,"zoomToLabelSizeRatioFunction",c),new d(e,t,n)}var Dk=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Ik(e,t,n){var a=Ko(e),r=Ua(e).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=Fg(e,n),o=i.code,s=i.multiShape,l=Ha(e,t),c=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),u=Ba(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,p=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(r,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(c,`

`).concat(Wt,`
`).concat(kn,`
`).concat(a,`
`).concat(o,`
`).concat(Pc,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(d,`
`).concat(f,`
  `).concat(s?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return p}var Oc=(function(){function e(t,n){ie(this,e),I(this,"uniformLocations",{});var a=n.shapes,r=n.layers,i=n.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=Ua(a),this.hasAttributeData=Object.keys(Ha(a,r).offsets).length>0,this.vertexShader=Ho(t,Ik(a,r,i)),this.fragmentShader=Vo(t,Dk),this.program=qo(t,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(J(this.shapeUniforms.map(function(v){return v.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=t.getUniformLocation(
this.program,c)}}catch(v){s.e(v)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var p=le(f.value,2),g=p[0],m=p[1],y=t.getAttribLocation(this.program,g);y>=0&&(t.enableVertexAttribArray(y),t.vertexAttribPointer(y,1,t.FLOAT,!1,u,m))}}catch(v){d.e(v)}finally{d.f()}t.bindVertexArray(null)}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,n.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(
l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Sn),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Sn),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Fc(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),
s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteBuffer(this.buffer),n.deleteVertexArray(this.vao)}}])})();I(Oc,"FLOATS_PER_POINT",3);function Gc(e,t,n,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(E,_){var T=_g(E);_===0&&(d=T),c[E.name]=_,u[_]=Wa(T)});var f=J(a.layers),p=Lc({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),g=Qg(e,null,n,{label:s}),m=Kg(e,null,n,{shapes:l,layers:f,getAttributeTexture:function(){return w.getAttributeTexture()},label:s,shapeGlobalIds:l.length>
1?u:void 0}),y=Ck(e,t,n,{label:s}),v=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?Ek(e,null,n,{label:s}):null,b=new Oc(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),x=es(l,f),S=bt(x),k=(i=(function(E){function _(T,A,D){var C;ie(this,_),C=Ee(this,_,[T,A,D]),I(C,"layerLifecycles",new Map),I(C,"layersNeedingRegeneration",new Set),I(C,"attrDescriptors",[]),C._pickingBuffer=A;var L=k.layerTextures.get(T);L||(L=new Zo(T,S),k.layerTextures.set(T,L)),C.layerAttributeTexture=L;var R=k.textureRefCounts.get(T)||0;k.textureRefCounts.set(T,R+1),C.packedAttributeData=new Float32Array(S.floatsPerItem),f.forEach(function(B,O){if(B.lifecycle){var G={gl:T,renderer:{refresh:function(){return D.refresh()}},getUniformLocation:function(X){return T.getUniformLocation(C.normalProgram.program,
X)},requestShaderRegeneration:function(){C.layersNeedingRegeneration.add(O)},requestRefresh:function(){D.refresh()}},$=B.lifecycle(G);C.layerLifecycles.set(O,$)}}),C.layerLifecycles.forEach(function(B){var O;(O=B.init)===null||O===void 0||O.call(B)});var N=new Map;return C.layerLifecycles.forEach(function(B,O){B.getAttributeData&&N.set(O,B)}),C.attrDescriptors=Jo(x,S,N),C}return _e(_,E),oe(_,[{key:"getDefinition",value:function(){var A=WebGL2RenderingContext,D=A.FLOAT,C=A.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:C,UNIFORMS:p.uniforms,ATTRIBUTES:p.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:D}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var A=this;
if(this.layersNeedingRegeneration.size!==0){f=f.map(function(O,G){if(A.layersNeedingRegeneration.has(G)){var $=A.layerLifecycles.get(G);if($!=null&&$.regenerate){var W=$.regenerate();return j(j({},W),{},{lifecycle:O.lifecycle})}}return O}),this.layersNeedingRegeneration.clear(),p=Lc({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var D=this.normalProgram.gl,C=this.normalProgram,L=C.program,R=C.buffer,N=C.vertexShader,B=C.fragmentShader;D.deleteProgram(L),D.deleteBuffer(R),D.deleteShader(N),D.deleteShader(B),this.normalProgram=this.getProgramInfo("normal",D,p.vertexShader,p.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){
this.layerAttributeTexture.upload()}},{key:"process",value:function(A,D,C,L){var R=D*this.STRIDE;if(C.visibility==="hidden"){for(var N=R+this.STRIDE;R<N;R++)this.floats[R]=0;this.floats[D*this.STRIDE]=zg;return}this.processVisibleItem(Xn(A),R,C,L)}},{key:"processVisibleItem",value:function(A,D,C,L){var R,N=this.floats,B=this.ints;if(N[D++]=L,B[D++]=A,N[D++]=(R=C.opacity)!==null&&R!==void 0?R:1,S.floatsPerItem!==0){var O=this.packedAttributeData;Qo(this.attrDescriptors,C,O,C.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(L,O)}}},{key:"setUniforms",value:function(A,D){var C=this,L=D.gl,R=D.uniformLocations;R.u_matrix&&L.uniformMatrix3fv(R.u_matrix,!1,A.matrix),R.u_sizeRatio&&L.uniform1f(R.u_sizeRatio,A.sizeRatio),R.u_correctionRatio&&L.uniform1f(R.u_correctionRatio,
A.correctionRatio),R.u_pickingPadding&&L.uniform1f(R.u_pickingPadding,A.nodePickingPadding),R.u_cameraAngle&&L.uniform1f(R.u_cameraAngle,A.cameraAngle),R.u_nodeDataTexture&&L.uniform1i(R.u_nodeDataTexture,A.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&L.uniform1i(R.u_nodeDataTextureWidth,A.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Sn),L.uniform1i(R.u_layerAttributeTexture,Sn)),R.u_layerAttributeTextureWidth&&L.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&L.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(N){N.uniforms.forEach(function(B){C.setTypedUniform(B,D)})}),f.forEach(function(N){N.uniforms.forEach(function(B){
C.setTypedUniform(B,D)})})}},{key:"render",value:function(A,D,C){this.maybeRegenerateShaders(),$e(_,"render",this,3)([A,D,C])}},{key:"renderProgram",value:function(A,D){var C=D.gl,L=D.program;C.useProgram(L),D===this.normalProgram&&this.layerLifecycles.forEach(function(R){var N;(N=R.beforeRender)===null||N===void 0||N.call(R)}),$e(_,"renderProgram",this,3)([A,D])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(C){var L;(L=C.kill)===null||L===void 0||L.call(C)}),this.layerLifecycles.clear();var A=this.normalProgram.gl,D=(k.textureRefCounts.get(A)||1)-1;D<=0?(this.layerAttributeTexture.kill(),k.layerTextures.delete(A),k.textureRefCounts.delete(A)):k.textureRefCounts.set(A,D),$e(_,"kill",this,3)([])}}])})(Tn),I(i,"layerTextures",new WeakMap),I(i,"textureRefCounts",new WeakMap),
i),w=new k(e,null,n);return{nodeProgram:w,labelProgram:g,backdropProgram:m,labelBackgroundProgram:y,attachmentProgram:v,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var wn=6;function Yr(e){var t=e.offsets,n=e.specs,a=e.floatsPerItem,r=Object.keys(t);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(p){var g=n[p].size===1?"float":"vec".concat(n[p].size);return"".concat(g," v_").concat(p,";")}),l=s.map(function(p){return"out ".concat(p)}).join(`
`),c=s.map(function(p){return"in ".concat(p)}).join(`
`),u=Ba(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function Pk(e){return`
float findSourceClampT_`.concat(e,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function Nk(e){return`
float findTargetClampT_`.concat(e,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function ep(e){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(e,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(e,`_position(t1, source, target);
  vec2 p2 = path_`).concat(e,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(e,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(e,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function $c(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function Fk(e){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(e,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(e,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(e,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function zk(e){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(e,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(e,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(e,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(e,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function Ok(e){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(e,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(e,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(e,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(e,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function Gk(e){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(e,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(e,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(e,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(e,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function $o(e,t){var n=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return n.test(e)}function tp(e,t){var n=[];return $o(t,"path_".concat(e,"_length"))||n.push(Fk(e)),$o(t,"path_".concat(e,"_closest_t"))||n.push(zk(e)),$o(t,"path_".concat(e,"_distance"))||n.push(Ok(e)),$o(t,"path_".concat(e,"_t_at_distance"))||n.push(Gk(e)),n.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(n.join(`
`)):""}function np(e){var t,n,a,r=e.paths,i=e.layers,o=(t=e.extremities)!==null&&t!==void 0?t:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(n=e.defaultHead)!==null&&n!==void 0?n:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var ap=WebGL2RenderingContext,Vr=ap.FLOAT,xg=ap.UNSIGNED_BYTE;function $k(e,t,n){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth",
"u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Bc(e){var t=new Set,n=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t.has(i.name)||(t.add(i.name),n.push("// Path: ".concat(i.name)),n.push(i.glsl),n.push(ep(i.name)),n.push(tp(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return n.join(`

`)}function Bk(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push("// Extremity: ".concat(r.name)),t.push(r.glsl)}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}var Wk=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Uk(e,t){var n=t.queryName,a=t.pathFunc,r=t.returnType,i=t.params,o=t.args;if(e.length===1)return"".concat(r,"\
 ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Wc(e){return Wk.map(function(t){return Uk(e,t)}).join(`

`)}function jk(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(n,a){return"    case ".concat(a,": return extremity_").concat(n.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Hk(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push(Pk(r.name)),t.push(Nk(r.name))}}catch(s){n.e(s)}finally{n.f()}if(e.length===1)t.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);t.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return t.join(`

`)}function Vk(e,t,n,a,r){var i=bt([].concat(J(e),J(n))),o=Yr(i),s=Ha(a,r),l=Object.keys(s.offsets),c=function(E){var _=s.specs[E].size;return _===1?"float":"vec".concat(_)},u=l.map(function(w){return"".concat(c(w)," v_source_").concat(w,`;
`).concat(c(w)," v_target_").concat(w,";")}).join(`
`),d=Ba(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Ba(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),p=l.map(function(w){return"".concat(c(w)," g_").concat(w,";")}).join(`
`),g=l.map(function(w){return"  g_".concat(w," = v_source_").concat(w,";")}).join(`
`),m=l.map(function(w){return"  g_".concat(w," = v_target_").concat(w,";")}).join(`
`),y=new Set,v=[],b=function(E){y.has(E.name)||(y.add(E.name),v.push("uniform ".concat(E.type," ").concat(E.name,";")))};e.forEach(function(w){return w.uniforms.forEach(b)}),t.forEach(function(w){return w.uniforms.forEach(b)});var x=t.map(function(w){return ce(w.widthFactor)}).join(", "),S=Math.max.apply(Math,J(e.map(function(w){return w.minBodyLengthRatio||0}))),k=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(o.uniformDeclarations,`

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(v.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(u,`
`).concat(p,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Wt,`
`).concat(kn,`

// Shape SDFs for node boundary clamping
`).concat(Cg(),`
`).concat(Mg(new Set(l)),`

// Path functions
`).concat(Bc(e),`
`).concat(Wc(e),`
`).concat(Hk(e),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Fetch node shape attributes for both endpoints
`).concat(d.fetchCode,`
`).concat(d.varyingAssignments,`
`).concat(f.fetchCode,`
`).concat(f.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(ce(S),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(g,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(m,`
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps \u2014 not the ungated boundary ones above \u2014 so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(g,`
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(m,`
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return k}var Bo=0,Sg=1,Wo=2;function qk(e,t,n){var a=[];n&&(a.push([Bo,0,-1],[Bo,0,1]),a.push([Bo,1,-1],[Bo,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([Sg,i,-1],[Sg,i,1])}return t&&(a.push([Wo,0,-1],[Wo,0,1]),a.push([Wo,1,-1],[Wo,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Vr},{name:"a_zoneT",size:1,type:Vr},{name:"a_side",size:1,type:Vr}],verticesPerEdge:a.length}}function Kk(e,t,n,a){var r=bt([].concat(J(e),J(n))),i=Yr(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};e.forEach(function(y){return y.uniforms.forEach(c)}),t.forEach(
function(y){return y.uniforms.forEach(c)}),n.forEach(function(y){return y.uniforms.forEach(c)});var u=a.map(function(y){var v=y.size===1?"float":"vec".concat(y.size);return"in ".concat(v," ").concat(y.name,";")}).join(`
`),d=t.map(function(y){return ce(y.widthFactor)}).join(", "),f=Math.max.apply(Math,J(e.map(function(y){return y.minBodyLengthRatio||0}))),p=n.some(function(y){return y.needsNodeColors}),g=e.some(function(y){return y.needsNodeSize}),m=`#version 300 es

// Constant attributes (per vertex)
`.concat(u,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(i.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(g?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(p?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(i.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(d,`);

// All path functions
`).concat(Bc(e),`

// Path selector functions
`).concat(Wc(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Wt,`
`).concat(p?Ng:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(ta,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing \u2014
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(i.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(i.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(g?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(p?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(ce(f),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity \u2192 body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return m}function Xk(e,t,n,a){var r=bt([].concat(J(e),J(n))),i=Yr(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)});var u=t.map(function(v){var b;return ce((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,S;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):ce((x=(S=t[0])===null||S===void 0?void 0:S.baseRatio)!==null&&x!==void 0?x:.5)},f=t.some(function(v){return Lt(v.length)?
!0:v.length>0}),p=n.some(function(v){return v.needsNodeColors}),g=e.some(function(v){return v.needsNodeSize}),m=n.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
  color = blendOver(color, layer_`).concat(v.name,"(context));")}).join(`

`),y=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(g?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(p?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(i.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(t.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(t.length,"] = float[](").concat(u,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(Bc(e),`

// Path selector functions
`).concat(Wc(e),`

// All extremity functions
`).concat(Bk(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(jk(t),`

// Layer functions
`).concat(n.map(function(v){return v.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(e.every(function(v){return v.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:e.every(function(v){return!v.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(e.filter(function(v){return v.linearParameterization}).map(function(v){return"v_pathId == ".concat(e.indexOf(v))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(f?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(d("v_headId"),`;
  float tailBaseRatio = `).concat(d("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(a?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(m,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return y}function Yk(e,t,n){var a=Lt(t.length)?!0:t.length>0,r=Lt(n.length)?!0:n.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return qk(e.segments,a,r)}function Rc(e){var t,n=np(e),a=n.paths,r=n.extremities,i=n.layers,o=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=U(r),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=U(r),v;try{for(y.s();!(v=y.n()).done;){var b=v.value,x="".concat(f.name,":").concat(m.name,":").concat(b.name),S=Yk(f,m,b);s.set(x,S.verticesPerEdge),l.set(x,S.data);var k=U(S.attributes),w;try{for(k.s();!(w=k.n()).done;){var E=w.value;c.has(E.name)||c.set(E.name,E)}}catch(Q){k.e(Q)}finally{k.f()}}}catch(Q){
y.e(Q)}finally{y.f()}}}catch(Q){p.e(Q)}finally{p.f()}}}catch(Q){u.e(Q)}finally{u.f()}var _=Array.from(c.values()),T={};_.forEach(function(Q,ne){T[Q.name]=ne});var A=0,D="",C=U(s),L;try{for(C.s();!(L=C.n()).done;){var R=le(L.value,2),N=R[0],B=R[1];B>A&&(A=B,D=N)}}catch(Q){C.e(Q)}finally{C.f()}var O=l.get(D)||[],G=D.split(":"),$=le(G,1),W=$[0],X=a.find(function(Q){return Q.name===W}),q=[];X!=null&&X.generateConstantData?q=X.generateConstantData().attributes:q=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=O.map(function(Q){var ne=new Array(_.length).fill(0);return q.forEach(function(Ct,et){var en=T[Ct.name];en!==void 0&&et<Q.length&&(ne[en]=Q[et])}),ne});return{vertexShader:Kk(a,r,i,_),fragmentShader:Xk(a,r,i,o),uniforms:$k(a,r,i),attributes:Zk(),verticesPerEdge:A,constantData:ae,
constantAttributes:_,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Zk(e,t,n){return[{name:"a_edgeIndex",size:1,type:Vr},{name:"a_color",size:4,type:xg,normalized:!0},{name:"a_id",size:4,type:xg,normalized:!0},{name:"a_opacity",size:1,type:Vr}]}var Jk=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,rp=(function(){function e(t,n){ie(this,e),I(this,"uniformLocations",{});var a=n.paths,r=n.extremities,i=n.layers,o=n.nodeShapes,s=n.nodeLayers;this.gl=t,this.hasAttributeData=bt([].concat(J(a),J(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Ha(o,s).offsets).length>0,this.vertexShader=Ho(t,Vk(a,r,i,o,s)),this.fragmentShader=Vo(t,Jk),this.program=qo(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(J(a),J(r));c<u.length;c++){var d=u[c],f=U(d.uniforms),p;try{for(f.s();!(p=f.n()).done;){var g=p.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(x){f.e(x)}finally{f.f()}}var m=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataText\
ure","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(J(this.customUniforms.map(function(x){return x.name}))),y=U(m),v;try{for(y.s();!(v=y.n()).done;){var b=v.value;this.uniformLocations[b]=t.getUniformLocation(this.program,b)}}catch(x){y.e(x)}finally{y.f()}this.vao=t.createVertexArray()}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,n.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,n.correctionRatio),l.u_cameraAngle&&s.uniform1f(
l.u_cameraAngle,n.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,n.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,n.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,n.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(wn),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,wn),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&
s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Sn),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Sn),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Fc(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.
fragmentShader),n.deleteVertexArray(this.vao)}}])})();function jr(e,t,n,a,r,i){if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
  }
}`)}var Qk=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function eT(e,t){var n=ce(e),a=ce(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(n,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(n,") / (").concat(a," - ").concat(n,`);
  return 1.0;
}
`)}var tT=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,nT=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;function ip(e){var t=e.paths,n=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=t.some(function(s){return s.hasSharpCorners}),i=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||ep(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(tp(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(t.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(t.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(Wt,`
`).concat(ta,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(jr(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(jr(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(jr(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(jr(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(jr(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Qk,`
`).concat(eT(n,a),`
`).concat(tT,`
`).concat(nT,`
`)}var aT=Bt.fontSize,rT=new Map,op=24,wg=(op+1)*2;function iT(e){var t=e.paths,n=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=n==="scaled",c=bn(),u=bt([].concat(J(t),[c])),d=Yr(u),f=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(l?"uniform float u_zoomSizeRatio;":"",`

`).concat(d.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(ce(aT),`;
const float HEAD_RATIO = `).concat(ce(a),`;
const float TAIL_RATIO = `).concat(ce(r),`;
const int RIBBON_SEGMENTS = `).concat(op,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ip({paths:t,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(d.fetchCode,`
`).concat(d.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(l?`float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`,`
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(s?"screenDir":"1.0",`;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return f}var oT=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function sp(e,t,n,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=bn(),l=bt([].concat(J(i),[s])),c=Jo([].concat(J(i),[s]),l),u=iT(r),d=(function(f){function p(g,m,y){var v;return ie(this,p),v=Ee(this,p,[g,m,y]),I(v,"totalCount",0),I(v,"bufferCapacity",0),I(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new Zo(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return _e(p,f),oe(p,[{key:"getDefinition",value:function(){for(var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP,x=[],S=0;S<wg;S++)x.push([S]);var k=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeD\
ataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&k.push("u_zoomSizeRatio"),l.floatsPerItem>0&&k.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:wg,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:oT,METHOD:b,UNIFORMS:k,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_totalTextWidth",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_margin",size:1,type:y},{name:"a_padding",size:1,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:y}],CONSTANT_DATA:x}}},{key:"processEd\
geLabelBackground",value:function(m,y,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(y);var x=this.packedAttributeData;Qo(c,v.edgeAttributes,x,"",rT,0),this.edgeAttributeTexture.updateAllAttributes(y,x)}var S=this.floats,k=this.ints,w=m*this.STRIDE;S[w++]=v.edgeIndex,S[w++]=b,S[w++]=v.baseFontSize,S[w++]=v.totalTextWidth,S[w++]=v.positionMode,S[w++]=v.margin,S[w++]=v.padding,S[w++]=v.color,k[w++]=v.id}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width,m.height),b.u_nodeDataTexture!==
void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,m.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,m.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,m.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,m.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(m.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(wn),v.uniform1i(
b.u_edgeAttributeTexture,wn),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(m,y){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),$e(p,"renderProgram",this,3)([m,y])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),$e(p,"kill",this,3)([])}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||
10),$e(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(Tn);return new d(e,t,n)}function lp(e){var t,n,a,r,i,o;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(n=e.tailLengthRatio)!==null&&n!==void 0?n:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var sT=Bt.fontSize,lT=17/64;function cT(e){var t=e.paths,n=e.hasBorder,a=n===void 0?!1:n,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=i==="scaled",p=t.
some(function(b){return b.hasSharpCorners}),g=bn(),m=bt([].concat(J(t),[g])),y=Yr(m),v=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(a?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(f?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(y.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(a?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(a?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(ce(sT),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(ce(lT),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(y.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ip({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(y.fetchCode,`
`).concat(y.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(f?`// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`,`

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size \u2014 used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(d?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(f?`// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`,`
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(p?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(f?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`):"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset \u2248 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(p?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(p?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(p?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(f?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(a?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(f?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return v}function uT(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,n=t===void 0?!1:t,a=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(n?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(n?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(n?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(n?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return a}function dT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];n==="scaled"&&a.push("u_zoomSizeRatio"),t&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){
r.e(u)}finally{r.f()}return a}function cp(e){var t=e.hasBorder,n=t===void 0?!1:t,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:cT(e),fragmentShader:uT({hasBorder:n}),uniforms:dT(e.paths,n,r)}}var fT=new Map;function hT(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function up(e,t,n,a){var r=a.color,i=a.margin,o=a.textBorder,s=lp(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,p=!!o,g=cp({paths:l,hasBorder:p,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),m=(function(y){function v(b,x,S){var k;ie(this,v),k=Ee(this,v,[b,x,S]),I(k,"atlasTexture",null),I(k,"atlasNeedsUpdate",!1),I(k,"refreshTimeout",null),I(k,"labelGlyphCache",new Map),
I(k,"edgeAttributeTexture",null);var w=bn();if(k.attributeLayout=bt([].concat(J(l),[w])),k.attrDescriptors=Jo([].concat(J(l),[w]),k.attributeLayout),k.edgeAttributeTexture=new Zo(b,k.attributeLayout),k.packedAttributeData=new Float32Array(k.attributeLayout.floatsPerItem),k.atlasManager=new Jn,k.gamma=.025,k.sdfBuffer=Bt.cutoff,k.atlasTexture=b.createTexture(),!k.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,k.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),k.atlasManager.on(Jn.ATLAS_UPDATED_EVENT,
function(){k.atlasNeedsUpdate=!0,k.refreshTimeout!==null&&clearTimeout(k.refreshTimeout),k.refreshTimeout=setTimeout(function(){k.refreshTimeout=null,k.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return k.defaultFontKey=k.atlasManager.registerFont(E),k}return _e(v,y),oe(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,S=x.FLOAT,k=x.UNSIGNED_BYTE,w=x.TRIANGLE_STRIP,E=new Set,_=[],T=U(l),A;try{for(T.s();!(A=T.n()).done;){var D=A.value,C=U(D.attributes),L;try{for(C.s();!(L=C.n()).done;){var R=L.value,N=R.name.startsWith("a_")?R.name:"a_".concat(R.name);E.has(N)||(E.add(N),_.push({name:N,size:R.size,type:R.type}))}}catch(B){C.e(B)}finally{C.f()}}}catch(B){T.e(B)}finally{T.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.
fragmentShader,METHOD:w,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:S},{name:"a_edgeAttrIndex",size:1,type:S},{name:"a_baseFontSize",size:1,type:S},{name:"a_charMetrics",size:4,type:S},{name:"a_charDims",size:4,type:S},{name:"a_texCoords",size:4,type:S},{name:"a_labelParams",size:2,type:S},{name:"a_color",size:4,type:k,normalized:!0}].concat(J(p?[{name:"a_borderColor",size:4,type:k,normalized:!0}]:[]),J(_.filter(function(B){return!["a_curvature","curvature"].includes(B.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,S){if(S.hidden||!S.text){this.labelGlyphCache.delete(x);return}var k=S.text,w=S.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(k,w);var E=[],
_=[],T=0,A=U(k),D;try{for(A.s();!(D=A.n()).done;){var C=D.value,L=C.codePointAt(0);if(L===void 0){E.push(void 0),_.push(T);continue}var R=this.atlasManager.getGlyph(L,w);E.push(R),_.push(T),R&&(T+=R.advance)}}catch(N){A.e(N)}finally{A.f()}this.labelGlyphCache.set(x,{glyphs:E,xOffsets:_,totalWidth:T})}},{key:"processCharacter",value:function(x,S,k,w){var E,_,T,A=this.floats,D=this.STRIDE,C=x*D,L=this.labelGlyphCache.get(S.parentKey);if(!L||!L.glyphs[w]){for(var R=0;R<D;R++)A[C+R]=0;return}var N=L.glyphs[w],B=L.xOffsets[w],O=v.labelColor,G=O&&re(O)==="object"&&"color"in O&&O.color?O.color:S.color,$=st(G),W=C;A[W++]=S.edgeIndex,A[W++]=(E=(_=this.edgeAttributeTexture)===null||_===void 0?void 0:_.getIndex(S.parentKey))!==null&&E!==void 0?E:0,A[W++]=S.size,A[W++]=B,A[W++]=N.advance,A[W++]=L.totalWidth,
A[W++]=hT(S.position),A[W++]=N.atlasWidth,A[W++]=N.atlasHeight,A[W++]=N.bearingX,A[W++]=-N.bearingY,A[W++]=N.atlasX,A[W++]=N.atlasY,A[W++]=N.atlasWidth,A[W++]=N.atlasHeight;var X=(T=v.labelMargin)!==null&&T!==void 0?T:S.margin;if(A[W++]=X,A[W++]=0,A[W++]=$,p&&o){var q;typeof o.color=="string"?q=o.color:q=o.color.color||"#ffffff",A[W++]=st(q)}var ae=new Set,Q=U(l),ne;try{for(Q.s();!(ne=Q.n()).done;){var Ct=ne.value,et=U(Ct.attributes),en;try{for(et.s();!(en=et.n()).done;){var Ma=en.value,Ar=Ma.name.startsWith("a_")?Ma.name.slice(2):Ma.name;if(Ar!=="curvature"&&!ae.has(Ar)){ae.add(Ar);for(var Cr=0;Cr<Ma.size;Cr++)A[W++]=0}}}catch(Mr){et.e(Mr)}finally{et.f()}}}catch(Mr){Q.e(Mr)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(x,S,k){if(this.prepareLabelGlyphs(x,k),this.edgeAttributeTexture&&
!k.hidden&&k.text){this.edgeAttributeTexture.allocate(x);var w=this.packedAttributeData;Qo(this.attrDescriptors,k.edgeAttributes,w,"",fT,0),this.edgeAttributeTexture.updateAllAttributes(x,w)}return $e(v,"processLabel",this,3)([x,S,k])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,S=this.atlasManager.getTextures();if(S.length!==0){var k=S[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,k.width,k.height,0,x.RGBA,x.UNSIGNED_BYTE,k.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,S){var k=S.gl,w=S.uniformLocations,E=this.atlasManager.getTextures(),_=E.length>0?[E[0].width,E[0].height]:[1,1];if(k.uniformMatrix3fv(w.u_matrix,!1,x.matrix),k.uniform1f(w.u_sizeRatio,
x.sizeRatio),k.uniform1f(w.u_correctionRatio,x.correctionRatio),k.uniform1f(w.u_pixelRatio,x.pixelRatio),k.uniform1f(w.u_cameraAngle,x.cameraAngle),k.uniform1f(w.u_sdfBufferPixels,Bt.buffer),k.uniform2f(w.u_resolution,x.width,x.height),k.uniform2f(w.u_atlasSize,_[0],_[1]),k.uniform1f(w.u_gamma,this.gamma),k.uniform1f(w.u_sdfBuffer,this.sdfBuffer),k.activeTexture(k.TEXTURE0),k.bindTexture(k.TEXTURE_2D,this.atlasTexture),k.uniform1i(w.u_atlas,0),w.u_nodeDataTexture!==void 0&&k.uniform1i(w.u_nodeDataTexture,x.nodeDataTextureUnit),w.u_nodeDataTextureWidth!==void 0&&k.uniform1i(w.u_nodeDataTextureWidth,x.nodeDataTextureWidth),w.u_edgeDataTexture!==void 0&&k.uniform1i(w.u_edgeDataTexture,x.edgeDataTextureUnit),w.u_edgeDataTextureWidth!==void 0&&k.uniform1i(w.u_edgeDataTextureWidth,x.edgeDataTextureWidth),
w.u_edgeFrameTexture!==void 0&&k.uniform1i(w.u_edgeFrameTexture,x.edgeFrameTextureUnit),w.u_edgeFrameTextureWidth!==void 0&&k.uniform1i(w.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),p&&o&&w.u_borderWidth!==void 0){var T=o.width/Bt.buffer*this.sdfBuffer;k.uniform1f(w.u_borderWidth,T)}if(this.edgeAttributeTexture&&w.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(wn),k.uniform1i(w.u_edgeAttributeTexture,wn),k.uniform1i(w.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),k.uniform1i(w.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&w.u_zoomSizeRatio!==void 0){var A=this.renderer.getSetting("zoomToSizeRatioFunction"),D=1/A(x.zoomRatio);k.uniform1f(w.u_zoomSizeRatio,D)}}},{key:"renderProgram",value:function(x,S){
this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),$e(v,"renderProgram",this,3)([x,S])}},{key:"registerFont",value:function(x){var S=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",k=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:S,style:k})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,S){var k=S||this.defaultFontKey,w=U(x),E;try{for(w.s();!(E=w.n()).done;){var _=E.value;this.atlasManager.ensureGlyphs(_,k)}}catch(T){w.e(T)}finally{w.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,S){
var k=S||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,k),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var w=0,E=U(x),_;try{for(E.s();!(_=E.n()).done;){var T=_.value,A=T.codePointAt(0);if(A!==void 0){var D=this.atlasManager.getGlyph(A,k);D&&(w+=D.advance)}}}catch(C){E.e(C)}finally{E.f()}return w}},{key:"measureLabel",value:function(x,S,k){var w=this.measureLabelAtlasWidth(x,k),E=S/Bt.fontSize;return{width:w*E,height:S,textHeight:S}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.
destroy(),this.labelGlyphCache.clear(),$e(v,"kill",this,3)([])}}])})(zc);return I(m,"labelColor",r),I(m,"labelMargin",i),new m(e,t,n)}function gT(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Uc(e,t,n,a,r,i,o){var s,l,c=np(a),u=c.paths,d=c.layers,f=c.defaultHead,p=c.defaultTail,g=[gT()].concat(J(c.extremities)),m={},y={};u.forEach(function(C,L){return m[C.name]=L}),g.forEach(function(C,L){return y[C.name]=L});var v=(s=y[f])!==null&&s!==void 0?s:0,b=(l=y[p])!==null&&l!==void 0?l:0,x=null,S=bt([].concat(J(u),J(d))),k=(function(C){function L(R,N,B){var O;ie(this,L),x||(x=Rc({paths:u,extremities:g,layers:d,antialias:r})),O=Ee(this,L,[R,N,B]),I(O,"layerLifecycles",new Map),I(O,"needsShaderRegeneration",!1),I(O,"edgeAttributeTexture",null),I(O,"layout",S),I(O,"attrDescriptors",[]),I(O,"lifecycleIndexOffset",u.length),O._pickingBuffer=N,O.edgeAttributeTexture=new Zo(R,O.layout),O.packedAttributeData=
new Float32Array(O.layout.floatsPerItem),d.forEach(function($,W){if($.lifecycle){var X={gl:R,renderer:{refresh:function(){return B.refresh()}},getUniformLocation:function(ae){return R.getUniformLocation(O.normalProgram.program,ae)},requestShaderRegeneration:function(){O.needsShaderRegeneration=!0},requestRefresh:function(){B.refresh()}};O.layerLifecycles.set(W,$.lifecycle(X))}}),O.layerLifecycles.forEach(function($){var W;return(W=$.init)===null||W===void 0?void 0:W.call($)});var G=new Map;return O.layerLifecycles.forEach(function($,W){$.getAttributeData&&G.set(u.length+W,$)}),O.attrDescriptors=Jo([].concat(J(u),J(d)),O.layout,G),O}return _e(L,C),oe(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(N,B,O){var G=N,$=0,W=v,
X=b,q=B?G.selfLoopPath:O&&G.parallelPath?G.parallelPath:G.path;q&&m[q]!==void 0&&($=m[q]),G.head&&G.head!=="none"&&y[G.head]!==void 0&&(W=y[G.head]),G.tail&&G.tail!=="none"&&y[G.tail]!==void 0&&(X=y[G.tail]);var ae=g[W],Q=g[X];return{pathId:$,headId:W,tailId:X,headLengthRatio:Lt(ae.length)?0:ae.length,tailLengthRatio:Lt(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var N=WebGL2RenderingContext,B=N.TRIANGLE_STRIP,O=B,G=x;return{VERTICES:G.verticesPerEdge,VERTEX_SHADER_SOURCE:G.vertexShader,FRAGMENT_SHADER_SOURCE:G.fragmentShader,METHOD:O,UNIFORMS:G.uniforms,ATTRIBUTES:G.attributes,CONSTANT_ATTRIBUTES:G.constantAttributes,CONSTANT_DATA:G.constantData}}},{key:"maybeRegenerateShaders",value:function(){var N=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var B=d.
map(function(ae,Q){var ne=N.layerLifecycles.get(Q);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=Rc({paths:u,extremities:g,layers:B,antialias:this.renderer.getSetting("antialiasEdges")});var O=this.normalProgram.gl,G=this.normalProgram,$=G.program,W=G.buffer,X=G.vertexShader,q=G.fragmentShader;O.deleteProgram($),O.deleteBuffer(W),O.deleteShader(X),O.deleteShader(q),this.normalProgram=this.getProgramInfo("normal",O,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(N,B,O,G,$,W){var X=B*this.STRIDE;if($.visibility==="hidden"||O.visibility==="hidden"||G.visibility==="hidden"){for(var q=X+this.STRIDE;X<q;X++)this.floats[X]=0;this.floats[B*this.STRIDE]=zg;return}this.processVisibleItem(Xn(N),X,O,G,$,W)}},{key:"processVisibleItem",value:function(N,B,O,G,$,W){
var X,q=this.floats,ae=this.ints;q[B++]=W,q[B++]=st($.color),ae[B++]=N,q[B++]=(X=$.opacity)!==null&&X!==void 0?X:1;var Q=this.packedAttributeData;Qo(this.attrDescriptors,$,Q,$.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,Q)}},{key:"setUniforms",value:function(N,B){var O=this,G=B.gl,$=B.uniformLocations;$.u_matrix&&G.uniformMatrix3fv($.u_matrix,!1,N.matrix),$.u_sizeRatio&&G.uniform1f($.u_sizeRatio,N.sizeRatio),$.u_correctionRatio&&G.uniform1f($.u_correctionRatio,N.correctionRatio),$.u_zoomRatio&&G.uniform1f($.u_zoomRatio,N.zoomRatio),$.u_pixelRatio&&G.uniform1f($.u_pixelRatio,N.pixelRatio),$.u_cameraAngle&&G.uniform1f($.u_cameraAngle,N.cameraAngle),$.u_feather&&G.uniform1f($.u_feather,N.antiAliasingFeather),$.u_minEdgeThickness&&
G.uniform1f($.u_minEdgeThickness,N.minEdgeThickness),$.u_pickingPadding&&G.uniform1f($.u_pickingPadding,N.edgePickingPadding),$.u_nodeDataTexture&&G.uniform1i($.u_nodeDataTexture,N.nodeDataTextureUnit),$.u_nodeDataTextureWidth&&G.uniform1i($.u_nodeDataTextureWidth,N.nodeDataTextureWidth),$.u_edgeDataTexture&&G.uniform1i($.u_edgeDataTexture,N.edgeDataTextureUnit),$.u_edgeDataTextureWidth&&G.uniform1i($.u_edgeDataTextureWidth,N.edgeDataTextureWidth),$.u_edgeFrameTexture&&G.uniform1i($.u_edgeFrameTexture,N.edgeFrameTextureUnit),$.u_edgeFrameTextureWidth&&G.uniform1i($.u_edgeFrameTextureWidth,N.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(wn),$.u_edgeAttributeTexture&&G.uniform1i($.u_edgeAttributeTexture,wn),$.u_edgeAttributeTextureWidth&&
G.uniform1i($.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),$.u_edgeAttributeTexelsPerEdge&&G.uniform1i($.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var W=new Set;u.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),O.setTypedUniform(q,B))})}),g.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),O.setTypedUniform(q,B))})}),d.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),O.setTypedUniform(q,B))})})}},{key:"render",value:function(N,B,O){this.maybeRegenerateShaders(),$e(L,"render",this,3)([N,B,O])}},{key:"renderProgram",value:function(N,B){this.layerLifecycles.forEach(function(O){var G;return(G=O.beforeRender)===null||G===void 0?void 0:G.call(
O)}),$e(L,"renderProgram",this,3)([N,B])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(N){var B;return(B=N.kill)===null||B===void 0?void 0:B.call(N)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),$e(L,"kill",this,3)([])}}])})(Tn),w=g[v],E=g[b],_=j({paths:u,headLengthRatio:Lt(w.length)?0:w.length,tailLengthRatio:Lt(E.length)?0:E.length},a.label),T=lp(_),A=function(){return{labelProgram:up(e,null,n,_),labelBackgroundProgram:sp(e,t,n,{shaderConfig:T})}},D=new rp(e,{paths:u,extremities:g,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new k(e,null,n),createLabelPrograms:A,framePass:D}}function pT(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function mT(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function yT(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function vT(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function bT(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function xT(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function ST(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function wT(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function kT(e){if(pT(e))return e;if(xT(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error(
"Invalid node shape specification: ".concat(JSON.stringify(e)))}function TT(e){if(mT(e))return e;if(Xh(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function ET(e){if(yT(e))return e;if(ST(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function _T(e){if(bT(e))return e;if(Yh(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function AT(e){if(vT(e))return e;if(wT(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid e\
dge extremity specification: ".concat(JSON.stringify(e)))}function dp(e){var t,n,a=(t=e?.shapes)!==null&&t!==void 0?t:Br.shapes,r=(n=e?.layers)!==null&&n!==void 0?n:Br.layers,i=a.map(kT),o=r.map(TT);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function CT(e){var t,n,a,r=(t=e?.paths)!==null&&t!==void 0?t:za.paths,i=(n=e?.extremities)!==null&&n!==void 0?n:za.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:za.layers,s=r.map(ET),l=i.map(AT).filter(function(u){return u!==null}),c=o.map(_T);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,
layers:c}}function fp(e,t){var n={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(n,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(n,t||{}),n}function hp(e,t,n,a,r){var i=dp(a),o=i.shapes,s=i.layers,l=fp(o,a?.variables),c=Gc(e,t,n,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return j(j({},c),{},{variables:l})}function gp(e,t,n,a,r,i){var o=CT(a),s=o.paths,l=o.extremities,c=o.layers,u=dp(i),d=u.shapes,f=u.layers,p=fp(s,a?.variables),g=Uc(e,t,n,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,f);return j(j({},g),{},{variables:p,paths:s})}var MT=2;function pp(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:MT,r=t.canvas,i=r.width,o=r.height,s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=[],p=U(e),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=m.width+a,v=m.height+a;if(y>i||v>o||s+y>i&&l+c+v>o){f.push(m);continue}s+y>i&&(u=Math.max(u,s),s=0,l+=c,c=v),m.draw(t,s,l),d[m.key]={x:s,y:l,width:m.width,height:m.height},s+=y,c=Math.max(c,v)}}catch(b){p.e(b)}finally{p.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function lt(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}lt=function(i,o,s,l){function c(u,d){lt(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},lt(e,t,n,a)}function ct(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return lt(b,"_invoke",(function(x,S,k){var w,E,_,T=0,A=k||[],D=!1,C={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,N){return w=R,E=0,_=e,C.n=N,o}};function L(R,N){for(E=R,_=N,t=0;!D&&T&&!B&&t<A.length;t++){var B,O=A[t],G=C.p,$=O[2];R>3?(B=$===N)&&(_=O[(E=O[4])?5:(E=3,3)],O[4]=O[5]=e):O[0]<=G&&((B=R<2&&G<O[1])?(E=
0,C.v=N,C.n=O[1]):G<$&&(B=R<3||O[0]>N||N>$)&&(O[4]=R,O[5]=N,C.n=$,E=0))}if(B||R>1)return o;throw D=!0,N}return function(R,N,B){if(T>1)throw TypeError("Generator is already running");for(D&&N===1&&L(N,B),E=N,_=B;(t=E<2?e:_)||!D;){w||(E?E<3?(E>1&&(C.n=-1),L(E,_)):C.n=_:C.v=_);try{if(T=2,w){if(E||(R="next"),t=w[R]){if(!(t=t.call(w,_)))throw TypeError("iterator result is not an object");if(!t.done)return t;_=t.value,E<2&&(E=0)}else E===1&&(t=w.return)&&t.call(w),E<2&&(_=TypeError("The iterator does not provide a '"+R+"' method"),E=1);w=e}else if((t=(D=C.n<0)?_:x.call(S,C))!==o)break}catch(O){w=e,E=1,_=O}finally{T=1}}return{value:t,done:D}}})(p,m,y),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(lt(t={},a,function(){return this}),t),d=c.
prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,lt(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,lt(d,"constructor",c),lt(c,"constructor",l),l.displayName="GeneratorFunction",lt(c,r,"GeneratorFunction"),lt(d),lt(d,r,"Generator"),lt(d,a,function(){return this}),lt(d,"toString",function(){return"[object Generator]"}),(ct=function(){return{w:i,m:f}})()}function mp(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function qa(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){mp(i,a,r,o,s,"next",l)}function s(l){mp(i,a,r,o,s,"throw",l)}o(void 0)})}}var ts=new Map,yp=!1;function LT(e){
return new Promise(function(t,n){var a=new FileReader;a.onload=function(){return t(a.result)},a.onerror=n,a.readAsDataURL(e)})}function RT(e){if(!ts.has(e)){var t=fetch(e).then(function(n){return n.blob()}).then(LT).catch(function(){return ts.delete(e),null});ts.set(e,t)}return ts.get(e)}function DT(e){return jc.apply(this,arguments)}function jc(){return jc=qa(ct().m(function e(t){var n,a,r;return ct().w(function(i){for(;;)switch(i.n){case 0:return n=document.createElement("div"),n.innerHTML=t,a=Array.from(n.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=qa(ct().m(function s(l){var c;return ct().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,RT(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute(
"src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,n.innerHTML)}},e)})),jc.apply(this,arguments)}function vp(e){return Hc.apply(this,arguments)}function Hc(){return Hc=qa(ct().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return ct().w(function(y){for(;;)switch(y.n){case 0:if(n=m.length>1&&m[1]!==void 0?m[1]:1,a=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){y.n=1;break}return y.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){
y.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),y.a(2,null);case 2:return d=Math.ceil(s*n),f=Math.ceil(l*n),p=new Blob([a],{type:"image/svg+xml"}),g=URL.createObjectURL(p),y.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=f,x.getContext("2d").drawImage(b,0,0,d,f),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(S){if(S instanceof DOMException&&S.name==="SecurityError"){yp||(yp=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}
throw S}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},e)})),Hc.apply(this,arguments)}function IT(e,t){var n=document.createElement("div");n.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",n.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(n);var a=n.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(n),{width:Math.ceil(r),height:Math.ceil(i)}}function PT(e,t,n,a){return Vc.apply(this,arguments)}function Vc(){return Vc=qa(ct().m(function e(t,n,a,r){var i,o,s,l,c,u,d,f,p=arguments;return ct().w(function(g){for(;;)switch(g.n){case 0:return i=p.length>4&&p[4]!==void 0?p[4]:1,o=t instanceof HTMLElement?t.outerHTML:t,g.n=1,DT(o);case 1:return s=g.v,(a==null||r==
null)&&(l=IT(s,n),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=n?"<style>".concat(n,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,vp(f,1))}},e)})),Vc.apply(this,arguments)}function NT(e){return qc.apply(this,arguments)}function qc(){return qc=qa(ct().m(function e(t){var n,a=arguments,r;return ct().w(function(i){for(;;)switch(i.n){case 0:n=a.length>1&&a[1]!==void 0?a[1]:1,r=t.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,t.canvas);case 2:return i.
a(2,vp(t.svg,n));case 3:return i.a(2,PT(t.html,t.css,t.width,t.height,n));case 4:return i.a(2)}},e)})),qc.apply(this,arguments)}var Va=2048,bp=(function(){function e(t,n,a){ie(this,e),I(this,"cache",new Map),I(this,"pending",new Set),I(this,"atlas",{}),I(this,"glTexture",null),I(this,"dirty",!0),this.gl=t,this.renderers=n,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=Va,this.packCanvas.height=Va,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(n,a,r){var i=this,o="".concat(n,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=qa(ct().m(function d(f){var p;return ct().
w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),f){g.n=2;break}return g.a(2);case 2:return g.n=3,NT(f,c);case 3:if(p=g.v,!(!p||p.width===0||p.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:p,width:p.width,height:p.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var n=[];if(this.cache.forEach(function(c,u){n.push({key:u,width:c.width,height:c.height,draw:function(f,p,g){f.drawImage(c.image,p,g)}})}),n.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,Va,Va);var r=pp(n,this.packCtx,a),
i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(Va,"x").concat(Va," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Xr),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(n){if(this.
glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(n,a){var r="".concat(n,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(n){var a="".concat(n,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.
packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Kc=(function(){function e(t){ie(this,e),I(this,"buckets",new Map),I(this,"keyDepth",new Map);var n=U(t),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){n.e(i)}finally{n.f()}}return oe(e,[{key:"has",value:function(n){return this.keyDepth.has(n)}},{key:"getBucket",value:function(n){return this.buckets.get(n)}},{key:"set",value:function(n,a){var r,i=this.keyDepth.get(n);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(n)),o.add(n),this.keyDepth.set(n,a)}}},
{key:"remove",value:function(n){var a=this.keyDepth.get(n);a!==void 0&&(this.buckets.get(a).delete(n),this.keyDepth.delete(n))}},{key:"clearAll",value:function(){var n=U(this.buckets.values()),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;r.clear()}}catch(i){n.e(i)}finally{n.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(n,a){var r=this.buckets.get(n);return!r||r.size===0?[]:J(r).sort(function(i,o){return a(i)-a(o)})}}])})(),xp=(function(e){function t(n,a){return ie(this,t),Ee(this,t,[n,2,a])}return _e(t,e),oe(t,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=on(u),p=le(f,4),g=p[0],m=p[1],y=p[2],v=p[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+
2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=g*65536+m*256+y,this.data[b+7]=v/255,this.markDirty(d)}}])})(Kr),FT=1024,zT=1.5,Xc=(function(){function e(t,n){var a;if(ie(this,e),I(this,"texture",null),I(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=n.channels,this.capacity=this.roundUpToPowerOfTwo((a=n.initialCapacity)!==null&&a!==void 0?a:FT);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.
log2(Math.max(1,n))))}},{key:"computeDimensions",value:function(n){var a=Math.min(n,this.maxTextureSize),r=Math.ceil(n/a);return{width:a,height:r}}},{key:"create",value:function(){var n=this.gl,a=this.channels===1?n.R32F:n.RGBA32F,r=this.channels===1?n.RED:n.RGBA;if(this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.framebuffer=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.framebufferTexture2D(
n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(n){if(!(n<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(n*zT));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"\
bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var n=this.gl;this.texture&&(n.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(n.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Sp=(function(e){function t(n,a){return ie(this,t),Ee(this,t,[n,2,a])}return _e(t,e),oe(t,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.
length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var p=f*this.TEXELS_PER_ITEM*4;this.data[p+0]=r,this.data[p+1]=i,this.data[p+2]=o,this.data[p+3]=0,this.data[p+4]=s,this.data[p+5]=l,this.data[p+6]=c,this.data[p+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(Kr);var $D=Ne(yn()),BD=Ne(Dt());function OT(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function wp(e,t){if(e==null)return{};var n,a,r=OT(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}var GT=["factor"],$T=["factor"],kp=1.5,Yc={x:.5,y:.5,angle:0,ratio:1},Tp=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Ee(this,t,[].concat(r)),I(n,"minRatio",null),I(n,"maxRatio",null),I(n,"enabled",!0),I(n,"enabledZooming",!0),I(n,"enabledPanning",!0),I(n,"enabledRotation",!0),I(n,"constrainState",null),I(n,"state",j({},Yc)),I(n,"previousState",j(
{},Yc)),I(n,"nextFrame",null),I(n,"currentAnimationFrom",null),I(n,"currentAnimationTo",null),I(n,"animationCallback",null),n}return _e(t,e),oe(t,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return j({},this.state)}},{key:"getPreviousState",value:function(){return j({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&
typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return dg(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,j(j({},gg),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==
null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?kp:r,o=wp(a,GT);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?kp:r,o=wp(a,$T);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Yc,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=Co(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var p=r.duration>0?(Date.now()-l)/r.duration:1;if(p>=1){o.nextFrame=null,o.setState(
u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(p);o.setState({x:c.x+(u.x-c.x)*g,y:c.y+(u.y-c.y)*g,angle:c.angle+(u.angle-c.angle)*g,ratio:c.ratio+(u.ratio-c.ratio)*g}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new t;return r.setState(a)}}])})(Do);function ut(e,t){var n=t.
getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function Ut(e,t){var n=j(j({},ut(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e});return n}function na(e){var t="x"in e?e:j(j({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function BT(e,t){var n=Ut(e,t);return n.delta=$p(e),n}var WT=2;function rs(e){for(var t=[],n=0,a=Math.min(e.length,WT);n<a;n++)t.push(e[n]);return t}function Zr(e,t,n){var a={touches:rs(e.touches).map(function(r){return ut(r,n)}),previousTouches:t.map(function(r){return ut(r,n)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=
!0},original:e};return a}function $p(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Bp=(function(e){function t(n,a){var r;return ie(this,t),r=Ee(this,t),r.container=n,r.renderer=a,r}return _e(t,e),oe(t)})(Do),UT=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],jT=UT.reduce(function(e,t){return j(j({},e),{},I({},t,No[t]))},{});function Jr(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var HT=(function(e){function t(n,a){var r;return ie(this,t),r=Ee(this,t,[n,a]),I(r,"enabled",!0),I(r,"draggedEven\
ts",0),I(r,"downStartTime",null),I(r,"lastMouseX",null),I(r,"lastMouseY",null),I(r,"isMouseDown",!1),I(r,"isMoving",!1),I(r,"isPanningStage",!1),I(r,"movingTimeout",null),I(r,"startCameraState",null),I(r,"clicks",0),I(r,"doubleClickTimeout",null),I(r,"isRightMouseDown",!1),I(r,"startRotationAngle",null),I(r,"startCameraAngle",null),I(r,"currentWheelDirection",0),I(r,"lastWheelAnimationId",0),I(r,"settings",jT),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),n.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),n.addEventListener("pointerdown",r.handleDown,{capture:!1}),n.addEventListener(
"wheel",r.handleWheel,{capture:!1,passive:!1}),n.addEventListener("pointerleave",r.handleLeave,{capture:!1}),n.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return _e(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;
if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",Ut(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",Ut(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=Ut(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(
i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(ut(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Jr(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=ut(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=ut(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit(
"mousedown",Ut(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||Jr(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",Ut(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=ut(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==
s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&f&&r.renderer.refresh()},0),this.emit("mouseup",Ut(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||Jr(a))){var i=Ut(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=
window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=ut(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,p=u.y-d.y,g=o.getState(),m=g.x+f,y=g.y+p;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:m,y}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var v=ut(a,this.container),b=v.x,x=v.y,S=this.container.offsetWidth/2,k=this.container.offsetHeight/2,w=Math.atan2(x-k,b-S),E=w-this.startRotationAngle,_=this.renderer.getCamera();_.setState({angle:this.startCameraAngle+E}),a.preventDefault(),a.stopPropagation()}}}}},
{key:"handleLeave",value:function(a){Jr(a)||this.emit("mouseleave",Ut(a,this.container))}},{key:"handleEnter",value:function(a){Jr(a)||this.emit("mouseenter",Ut(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=BT(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=$p(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),f=l>0?1:-1,p=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&p-this.lastWheelTriggerTime<
this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(ut(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=p}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Bp),VT=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],qT=VT.reduce(function(e,t){return j(j({},e),{},I({},t,No[t]))},{}),KT=(function(e){function t(n,a){var r;return ie(this,t),r=Ee(this,t,[n,a]),I(r,"enabled",!0),I(r,"isMoving",!1),I(r,"hasMoved",!1),I(r,"isPanningStage",!1),I(r,"isZoomingSt\
age",!1),I(r,"touchMode",0),I(r,"startTouchesPositions",[]),I(r,"lastTouches",[]),I(r,"lastTap",null),I(r,"settings",qT),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),n.addEventListener("touchstart",r.handleStart,{capture:!1}),n.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return _e(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"\
getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=rs(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(p){return ut(p,r.container)}),this.touchMode===2){var o=le(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.
y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",Zr(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();
r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Zr(a,this.lastTouches,this.container)),!a.touches.length){var s=ut(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Zr(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().
ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var p=Zr(a,this.lastTouches,this.container);this.emit("tap",p),this.lastTap={time:Date.now(),position:p.touches[0]||p.previousTouches[0]}}}this.lastTouches=rs(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=rs(a.touches),s=o.map(function(q){return ut(q,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Zr(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(
function(q,ae){var Q=r.startTouchesPositions[ae];return Q&&(q.x!==Q.x||q.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var p=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=p.x,m=p.y,y=this.renderer.viewportToFramedGraph(s[0]),v=y.x,b=y.y;u.setState({x:d.x+g-v,y:d.y+m-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},S=s[0],k=S.x,w=S.y,E=s[1],_=E.x,T=E.y,A=Math.atan2(T-w,_-k)-this.
startTouchesAngle,D=Math.hypot(T-w,_-k)/this.startTouchesDistance,C=u.getBoundedRatio(d.ratio/D);x.ratio=C,x.angle=d.angle+A;var L=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),N=Math.min(L.width,L.height)-2*f,B=N/L.width,O=N/L.height,G=C/N,$=k-N/2/B,W=w-N/2/O,X=wo({x:$,y:W},x.angle);$=X.x,W=X.y,x.x=R.x-$*G,x.y=R.y+W*G,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Bp),XT=(function(){function e(t,n,a,r){ie(this,e),I(this,"pendingNode",null),I(this,"session",null),this.graph=t,this.viewportToGraph=n,this.setNodesState=a,this.emit=r}return oe(e,[{key:"start",value:function(n,a,r,i,o){var s=r(n),l=!1;if(this.emit("nodeDragStart",{node:n,allDraggedNodes:s,event:a,preventSigmaDefault:function(){
l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(p){u.e(p)}finally{u.f()}return this.session={node:n,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(n,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(n),d={x:u.x-s.x,y:u.y-s.y},f=U(i),p;try{for(f.s();!(p=f.n()).done;){var g=p.value,m=o.get(g);if(!(!m||!this.graph.hasNode(g))){var y={x:m.x+d.x,y:m.y+d.y};a?this.graph.mergeNodeAttributes(g,a(y,g)):(this.graph.setNodeAttribute(g,l,y.x),this.graph.setNodeAttribute(g,c,y.y))}}}catch(v){f.e(v)}finally{
f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var n=this.session,a=n.node,r=n.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(n){n===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===n?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(n)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==n}),this.session.startNodePositions.delete(n)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Ep(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var YT=(function(){function e(t,n){ie(this,e),I(this,"groups",new Map),
I(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=n}return oe(e,[{key:"getGroupKey",value:function(n){return Ep(this.graph.source(n),this.graph.target(n))}},{key:"sortGroup",value:function(n,a){var r=this,i=a.split("\0")[0];n.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(n){var a=this.getGroupKey(n),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(n)||r.push(n),this.edgeToGroupKey.set(n,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(n){var a=this.edgeToGroupKey.get(n);if(a){this.edgeToGroupKey.delete(n);var r=this.groups.get(a);if(r){var i=r.indexOf(n);i!==-1&&r.splice(i,1),r.length===
0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(n){var a,r=this.edgeToGroupKey.get(n);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(n){return this.getGroup(n).filter(function(a){return a!==n})}},{key:"rebuild",value:function(){var n=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Ep(u,d),p=n.groups.get(f);p||(p=[],n.groups.set(f,p)),p.push(l),n.edgeToGroupKey.set(l,f)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=le(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function _p(e,t){
var n;if(e===!1||e==="extend"||e==="separate")return e;var a=e[t];return a!==void 0?a:(n=e.default)!==null&&n!==void 0?n:!1}function Ap(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function Cp(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Ve={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,n,a){return t.setNodeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.cursor},isHitValid:function(t,n){var a;return((a=t.nodeDataCache[n])===null||a===void 0?void 0:a.visibility)!=="hidden"}},
edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,n,a){return t.setEdgeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return Cp(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return Ap(t.settings.nodeLabelEvents)},setHover:function(t,n,a){return t.setNodeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=_p(a.settings.nodeLabelEvents,n);return r===
!1?null:r==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return Cp(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return Ap(t.settings.edgeLabelEvents)},setHover:function(t,n,a){return t.setEdgeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=_p(a.settings.edgeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"edge",key:t.key}:t}}},ia=["node","edge","nodeLabel","edgeLabel"];function ZT(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function ra(e,t,n){var a;return(a=e.idsByKind[t].get(n))!==null&&a!==void 0?a:0}function ns(e,t){
var n=U(ia),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(r===t||Ve[r].parent===t){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){n.e(f)}finally{n.f()}var l=1,c=U(ia),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===t)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Mp(e,t,n){var a=e.nextId++;return e.idsByKind[t].set(n,a),e.lookup[a]={kind:t,key:n},a}function Lp(e,t,n){for(var a=0,r=is(t);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(n);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(n))}}function JT(e,t){var n=U(ia),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(Ve[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.
s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(k){i.e(k)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(k){n.e(k)}finally{n.f()}e.nextId=1;var l=U(ia),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(Ve[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;p>=e.nextId&&(e.nextId=p+1)}}catch(k){d.e(k)}finally{d.f()}}}}catch(k){l.e(k)}finally{l.f()}var g=U(ia),m;try{for(g.s();!(m=g.n()).done;){var y=m.value,v=Ve[y];if(!(v.parent===null||!v.isEnabled(t))){var b=U(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var S=x.value;e.idsByKind[y].set(S,e.nextId),e.lookup[e.nextId]={kind:y,key:S},e.nextId++}}catch(k){b.e(k)}finally{b.f()}}}}catch(k){g.e(k)}finally{g.f()}}function QT(e,t){var n=U(ia),a;try{for(n.s();!(a=n.n()).done;){
var r=a.value,i=e[r],o=t[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var c=le(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){n.e(f)}finally{n.f()}return!0}function Rp(e,t,n){Ve[t.kind].setHover(e,t.key,n)}function e2(e,t){return Ve[t.kind].getCursor(e,t.key)}function Qr(e,t){return"".concat(t).concat(Ve[e].eventSuffix)}function ei(e,t){return j(j({},t),{},I({},Ve[e.kind].payloadKey,e.key))}function t2(e,t,n){var a=Ve[t.kind].resolveForVerb;return a?a(t,n,e):t}function n2(e,t){var n=Ve[t.kind].isHitValid;return n?n(e,t.key):!0}function is(e){return ia.filter(function(t){return t===e||Ve[t].parent===e})}function Wp(e,t,n){return t&&(t=t2(e,t,n)),t&&!n2(e,t)&&(t=null),t}function Zc(e,t,n){var a=n==="wheel"?
e.stateManager.hovered:e.getHitAtPosition(t);return Wp(e,a,n)}function a2(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function Up(e,t,n){var a={event:n,preventSigmaDefault:function(){return n.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:Wp(e,t,"enter"),o=e.stateManager,s=o.hovered;a2(s,i)||(s&&(Rp(e,s,!1),e.emit(Qr(s.kind,"leave"),ei(s,a))),o.setHovered(i),i&&(Rp(e,i,!0),e.emit(Qr(i.kind,"enter"),ei(i,a))),e.updateContainerCursor())}function r2(e,t,n,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(na(i))},a.handleMoveBody=function(i){var o=na(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,
d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=na(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Up(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=na(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=na(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=Zc(e,l,
o);if(u){e.emit(Qr(u.kind,o),ei(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=na(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Zc(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Qr(l.kind,"down"),ei(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=na(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",j({node:l.node,allDraggedNodes:l.allNodes},s));var c=Zc(e,o,"up");if(c){e.emit(Qr(c.kind,"up"),ei(c,s));return}e.emit("upStage",s)},t.on("mousemove",a.handleMove),t.on(
"mousemovebody",a.handleMoveBody),t.on("click",a.handleClick),t.on("rightClick",a.handleRightClick),t.on("doubleClick",a.handleDoubleClick),t.on("wheel",a.handleWheel),t.on("mousedown",a.handleDown),t.on("mouseup",a.handleUp),t.on("mouseleave",a.handleLeave),t.on("mouseenter",a.handleEnter),n.on("touchdown",a.handleDown),n.on("touchdown",a.handleMove),n.on("touchup",a.handleUp),n.on("touchmove",a.handleMove),n.on("tap",a.handleClick),n.on("doubletap",a.handleDoubleClick),n.on("touchmove",a.handleMoveBody)}function i2(e,t){var n=e.graph,a=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:n.nodes()},skipIndexation:!s,schedule:!0})},
t.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:n.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(J(o))},schedule:!0})},t.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{
edges:[r.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},n.on("nodeAdded",t.addNodeGraphUpdate),n.on("nodeDropped",t.dropNodeGraphUpdate),n.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),n.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),n.on("edgeAdded",t.addEdgeGraphUpdate),
n.on("edgeDropped",t.dropEdgeGraphUpdate),n.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),n.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),n.on("edgesCleared",t.clearEdgesGraphUpdate),n.on("cleared",t.clearGraphUpdate)}function o2(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edge\
sCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var s2={x:.5,y:.5,angle:0,ratio:1},l2=8,c2=.001;function u2(e){var t=e.coords,n=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(t);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",f=a.width,p=a.height,g=e.extent,m=0;m<l2;m++){for(var y=Po(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=rn(s2,a,v,r),x=Dp(b,y({x:0,y:0}),f,p),S=Dp(b,y({x:1,y:0}),f,p),k=Math.hypot(S.x-x.x,S.y-x.y)||1,w=1/0,E=-1/0,_=1/0,T=-1/0,A=0,D=c.length;A<D;A++){var C=c[A],L=n[C],R=L.size/u*(d?k:1),N=-R,B=R,O=-R,G=R;if(s){var $=l(L,R);$&&($.minX<N&&(N=$.minX),$.maxX>B&&(B=$.maxX),$.minY<O&&(O=$.minY),$.maxY>G&&(G=$.maxY))}var W=t[C],
X=W.x,q=W.y;w=Math.min(w,X+N/k),E=Math.max(E,X+B/k),_=Math.min(_,q-G/k),T=Math.max(T,q-O/k)}var ae={x:[w,E],y:[_,T]},Q=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(Math.abs(ae.x[0]-g.x[0]),Math.abs(ae.x[1]-g.x[1]),Math.abs(ae.y[0]-g.y[0]),Math.abs(ae.y[1]-g.y[1]));if(g=ae,ne/Q<c2)break}return g}function Dp(e,t,n,a){var r=Kn(e,t);return{x:(1+r.x)*n/2,y:(1-r.y)*a/2}}var d2=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),f2=1500,h2=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function Ip(e){var t,n,a=$a("style");a.textContent=e,document.head.appendChild(a);var r=((t=(n=a.sheet)===null||n===void 0?void 0:n.cssRules.length)!==null&&t!==void 0?t:0)>0;return a.remove(),r}var aa=null;function g2(){return aa===null&&(aa=h2,Ip("@scope {}")&&(aa=`@scope {
`.concat(aa,`
}`)),Ip("@layer sigma-gesture-hint {}")&&(aa=`@layer sigma-gesture-hint {
`.concat(aa,`
}`))),aa}var p2=(function(){function e(t){ie(this,e),I(this,"hideTimeout",null),this.styleElement=$a("style"),this.styleElement.textContent=g2(),t.appendChild(this.styleElement),this.element=$a("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return oe(e,[{key:"show",value:function(n,a){var r=this,i=n==="touch"?a.sharedGestureTouchMessage:d2?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},f2))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),
m2=(function(){function e(t){ie(this,e),I(this,"readBuffer",null),I(this,"fence",null),I(this,"result",new Uint8Array(4)),I(this,"generation",0),I(this,"readGeneration",0),I(this,"lastEvent",null),I(this,"active",!1),I(this,"dirty",!1),I(this,"rafId",null),I(this,"killed",!1),this.options=t}return oe(e,[{key:"pointerMoved",value:function(n){this.lastEvent=n,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var n=this.options,a=n.gl,
r=n.getFrameBuffer,i=n.getPixelRatio,o=n.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=ko(a,s.x,s.y,i(),o()),c=le(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(n){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(n)})}},{key:"poll",value:function(n){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(
this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(n);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=le(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(To(l,c,u,d),n)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var n=this.options.gl;this.fence&&
n.deleteSync(this.fence),this.fence=null,this.readBuffer&&n.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Pp=(function(){function e(t,n){ie(this,e),this.key=t,this.size=n}return oe(e,null,[{key:"compare",value:function(n,a){return n.size>a.size?-1:n.size<a.size||n.key>a.key?1:-1}}])})(),as=(function(){function e(){ie(this,e),I(this,"width",0),I(this,"height",0),I(this,"cellSize",0),I(this,"columns",0),I(this,"rows",0),I(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(n,a){this.width=n.width,this.height=n.height,this.cellSize=a,this.columns=Math.ceil(n.width/a),this.rows=Math.ceil(n.height/a),this.cells={}}},{key:"getIndex",value:function(n){var a=Math.floor(n.x/this.cellSize),r=Math.floor(n.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(n,a,r){
var i=new Pp(n,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var n in this.cells){var a=this.cells[n];a.sort(Pp.compare)}}},{key:"getLabelsToDisplay",value:function(n,a,r){var i=this.cellSize*this.cellSize,o=i/n/n,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),p=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=f;g<=p;g++)for(var m=u;m<=d;m++){var y=g*this.columns+m,v=this.cells[y];if(v)for(var b=0;b<Math.min(l,v.length);b++)c.push(v[b].key)}else for(var x in this.cells)for(var S=this.cells[x],k=0;k<Math.min(l,S.length);k++)c.push(S[k].key);return c}}])})();function y2(e){var t=e.
graph,n=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);n&&o.add(n);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;t.hasNode(c)&&t.forEachEdge(c,function(p){i.add(p)})}}catch(p){s.e(p)}finally{s.f()}var u=U(r),d;try{var f=function(){var g=d.value;if(o.has(g))return 1;t.forEachEdge(g,function(m,y,v,b){var x=v===g?b:v;r.has(x)&&i.add(m)})};for(u.s();!(d=u.n()).done;)f()}catch(p){u.e(p)}finally{u.f()}return Array.from(i)}var Ka=150,Xa=50,v2={both:0,node:1,label:2},b2={over:0,above:1,below:2,auto:3},Np=12,x2=3,S2=(function(){function e(t){ie(this,e),I(this,"labelGrid",new as),I(this,"edgeAnchorGrid",new as),I(this,"displayedNodeLabels",new Set),I(this,"displayedEdgeLabels",new Set),I(this,"edgeLabelCandidates",[]),I(this,"renderedNodeLabels",new Set),
I(this,"labelSizeCache",new Map),I(this,"framePassPoints",new Float32Array(0)),I(this,"labelsDirty",!0),this.internals=t}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new as,this.edgeAnchorGrid=new as}},{key:"processWebGLLabels",value:function(n){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=n.length;u<d;u++){var f=n[u],p=s[f];if(!(p.visibility==="hidden"||!p.label)){var g=p.labelFont||l,
m=c.get(g);m?m.push(p.label):c.set(g,[p.label])}}var y=U(c),v;try{for(y.s();!(v=y.n()).done;){var b=le(v.value,2),x=b[0],S=b[1],k=zo(x),w=k.family,E=k.weight,_=k.style,T=i.registerFont(w,E,_);i.ensureGlyphsReady(S,T)}}catch(A){y.e(A)}finally{y.f()}}},{key:"measureNodeLabel",value:function(n){var a,r;if(!n.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=n.labelSize)!==null&&a!==void 0?a:14,c=n.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(n.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=zo(c),f=d.family,p=d.weight,g=d.style,m=o.registerFont(f,p,g),y=o.measureLabel(n.label,
l,m);return this.labelSizeCache.set(u,y),y}},{key:"nodeLabelBox",value:function(n,a){var r,i,o,s,l;if(n.visibility==="hidden"||n.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(n),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var p=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:ea,g=a+p,m=n.labelBackgroundColor?(o=n.labelBackgroundPadding)!==null&&o!==void 0?o:Xo:0,y=u/2,v=d/2,b=y+m,x=v+m,S=f/2,k=0,w=0;switch((s=n.labelPosition)!==null&&s!==void 0?s:"right"){case"left":k=-(g+y);break;case"above":w=-(g+S);break;case"below":w=g+S;break;case"over":break;default:k=g+y}var E=(l=n.labelAngle)!==null&&l!==void 0?l:0,_=wo({x:k,y:w},E),T=_.x,A=_.y,D=Math.abs(Math.cos(
E)),C=Math.abs(Math.sin(E)),L=D*b+C*x,R=C*b+D*x;return{minX:T-L,maxX:T+L,minY:A-R,maxY:A+R}}},{key:"computeDisplayedNodeLabels",value:function(){var n=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-Ka,y:-Xa}),s=this.internals.viewportToFramedGraph({x:r+Ka,y:-Xa}),l=this.internals.viewportToFramedGraph({x:-Ka,y:i+Xa}),c=this.internals.viewportToFramedGraph({x:r+Ka,y:i+Xa}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),p=Math.max(o.y,s.y,l.y,c.y),g=rn({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),m=function($){var W=Kn(g,$);return{x:(1+W.x)*r/2,y:(1-W.y)*i/2}},y=m({x:u,y:f}),v=m({x:d,y:f}),b=m({x:u,y:p}),
x=m({x:d,y:p}),S={x1:Math.min(y.x,v.x,b.x,x.x),y1:Math.min(y.y,v.y,b.y,x.y),x2:Math.max(y.x,v.x,b.x,x.x),y2:Math.max(y.y,v.y,b.y,x.y)},k=this.internals,w=k.settings,E=k.nodeDataCache,_=k.nodesWithForcedLabels,T=this.labelGrid.getLabelsToDisplay(n.ratio,w.labelDensity,S);Tc(T,_);for(var A=0,D=T.length;A<D;A++){var C=T[A],L=E[C];if(!this.displayedNodeLabels.has(C)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<u||L.x>d||L.y<f||L.y>p)){var R=this.internals.framedGraphToViewport(L),N=R.x,B=R.y,O=this.internals.scaleSize(L.size);!xn(L)&&O<w.labelRenderedSizeThreshold||N<-Ka-O||N>r+Ka+O||B<-Xa-O||B>i+Xa+O||this.displayedNodeLabels.add(C)}}}},{key:"buildFramePassPoints",value:function(){var n=this.internals,a=n.nodeDataCache,r=n.nodeDataTexture;if(!r)return{data:this.framePassPoints,
count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,p=a[f];if(p){var g=r.getIndex(f);g<0||(o[s*3]=g,o[s*3+1]=(u=Qn[p.labelPosition||sn.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=p.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(m){l.e(m)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(n,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var p=i[f];a&&p.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(et){
u.e(et)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var g,m,y,v=0,b=0,x=c.length;b<x;b++){var S=i[c[b]];v+=S.label.length}o.reallocate(v);for(var k=14,w=(g=s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&g!==void 0?g:ea,E=sn.labelPosition,_=(s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0||(y=y.font)===null||y===void 0?void 0:y.family)||"sans-serif",T=new Map,A=0,D=0,C=c.length;D<C;D++){var L,R,N,B,O=c[D],G=i[O],$=G.labelFont||_,W=T.get($);if(W===void 0){var X=zo($),q=X.family,ae=X.weight,Q=X.style;W=o.registerFont(q,ae,Q),T.set($,W)}var ne={text:G.label,x:G.x,y:G.y,size:(L=G.labelSize)!==null&&L!==void 0?L:k,color:G.labelColor,nodeSize:G.size,margin:w,position:(R=G.labelPosition)!==null&&R!==void 0?R:E,hidden:!1,
forceLabel:xn(G),type:"default",zIndex:(N=G.zIndex)!==null&&N!==void 0?N:0,parentType:"node",parentKey:O,fontKey:W,labelAngle:(B=G.labelAngle)!==null&&B!==void 0?B:0,nodeIndex:l.getIndex(O)},Ct=o.processLabel(O,A,ne);A+=Ct}o.invalidateBuffers()}o.render(n)}}},{key:"renderBackdrops",value:function(n,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],f=U(s),p;try{for(f.s();!(p=f.n()).done;){var g,m=p.value,y=o[m];if(!(!y||y.visibility==="hidden")&&!(a&&y.depth!==a)){var v=(g=u?.getIndex(m))!==null&&g!==void 0?g:-1;v<0||d.push({key:m,nodeIndex:v})}}}catch(qn){f.e(qn)}finally{f.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,S,k,w,E,_,T,A,D=d[b],C=D.key,L=D.nodeIndex,R=o[C],
N=this.displayedNodeLabels.has(C),B=N?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},O=B.textHeight,G=B.width,$=B.height,W=0,X=0;if(N&&R.labelAttachment&&l){var q=l.getEntry(C,R.labelAttachment);if(q){var ae=R.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var Q=q.height/c;$+=Q+En,G=Math.max(G,q.width/c),X=ae==="below"?(Q+En)/2:-(Q+En)/2}else{var ne=q.width/c;G+=ne+En,$=Math.max($,q.height/c),W=ae==="right"?(ne+En)/2:-(ne+En)/2}}}var Ct=R.backdropColor?on(R.backdropColor):[255,255,255,255],et=R.backdropShadowColor?on(R.backdropShadowColor):[0,0,0,128],en=Ct.map(function(qn){return qn/255}),Ma=et.map(function(qn){return qn/255}),Ar=(x=R.backdropShadowBlur)!==null&&x!==void 0?x:12,Cr=(S=R.backdropPadding)!==null&&S!==void 0?S:6,Mr=R.backdropBorderColor?on(R.backdropBorderColor):
[0,0,0,0],uS=Mr.map(function(qn){return qn/255}),dS=(k=R.backdropBorderWidth)!==null&&k!==void 0?k:0,fS=(w=R.backdropCornerRadius)!==null&&w!==void 0?w:0,yh=(E=R.backdropLabelPadding)!==null&&E!==void 0?E:-1,hS=yh<0?Cr:yh,gS=(_=v2[(T=R.backdropArea)!==null&&T!==void 0?T:"both"])!==null&&_!==void 0?_:0,pS={key:C,nodeIndex:L,label:R.label,labelWidth:G,labelHeight:$,textHeight:O,type:"default",position:R.labelPosition||sn.labelPosition,labelAngle:(A=R.labelAngle)!==null&&A!==void 0?A:0,backdropColor:en,backdropShadowColor:Ma,backdropShadowBlur:Ar,backdropPadding:Cr,backdropBorderColor:uS,backdropBorderWidth:dS,backdropCornerRadius:fS,backdropLabelPadding:hS,backdropArea:gS,labelBoxOffset:[W,X]};i.processBackdrop(b,pS)}i.invalidateBuffers(),i.render(n)}}},{key:"renderLabelBackgrounds",value:function(n,a){
var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=Ve.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=o[f];!p||p.visibility==="hidden"||a&&p.labelDepth!==a||!l&&!p.labelBackgroundColor||c.push(f)}}catch(L){u.e(L)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var g=0;g<c.length;g++){var m,y,v,b,x=c[g],S=o[x],k=(m=s?.getIndex(x))!==null&&m!==void 0?m:-1;if(!(k<0)){var w=this.measureNodeLabel(S),E=w.width,_=w.height,T=w.textHeight,A=ra(this.internals.pickingState,"nodeLabel",x)||ra(this.internals.pickingState,"node",x),D=S.labelBackgroundColor?st(S.labelBackgroundColor):st("transparent"),C={nodeIndex:k,id:Xn(A),color:D,labelWidth:E,labelHeight:_,textHeight:T,positionMode:(y=
Qn[S.labelPosition||sn.labelPosition])!==null&&y!==void 0?y:0,labelAngle:(v=S.labelAngle)!==null&&v!==void 0?v:0,padding:(b=S.labelBackgroundPadding)!==null&&b!==void 0?b:Xo};i.processLabelBackground(g,C)}}i.invalidateBuffers(),i.render(n)}}},{key:"cacheAttachments",value:function(n){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(n&&f.depth!==n)&&f.labelAttachment){var p=l.getNodeAttributes(d),g=this.measureNodeLabel(f),m=g.width,y=g.height,v={node:d,attributes:p,pixelRatio:i,labelWidth:m,labelHeight:y};r.renderAttachment(d,f.labelAttachment,v)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},
{key:"renderAttachments",value:function(n,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),p;try{for(f.s();!(p=f.n()).done;){var g,m,y,v,b=p.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var S=i.getEntry(b,x.labelAttachment);if(S){var k=(g=u?.getIndex(b))!==null&&g!==void 0?g:-1;if(!(k<0)){var w=this.measureNodeLabel(x),E=w.width,_=w.height,T=w.textHeight,A=(m=Og[x.labelAttachmentPlacement||"below"])!==null&&m!==void 0?m:0;o.processAttachment(d,{nodeIndex:k,atlasX:S.x,atlasY:S.y,atlasW:S.width,atlasH:S.height,attachWidth:S.width/c,attachHeight:S.height/
c,positionMode:(y=Qn[x.labelPosition||sn.labelPosition])!==null&&y!==void 0?y:0,attachmentPlacement:A,labelWidth:E,labelHeight:_,textHeight:T,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),d++}}}}}}catch(D){f.e(D)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(Xr),o.invalidateBuffers(),o.render(n))}}},{key:"computeDisplayedEdgeLabels",value:function(){var n=this.internals,a=n.graph,r=n.stateManager,i=n.settings,o=n.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=y2({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});Tc(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=
new Set}},{key:"filterEdgeLabelsForDepth",value:function(n){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=r.extremities(d),p=i[f[0]],g=i[f[1]],m=o[d];!m||!p||!g||m.visibility==="hidden"||m.labelVisibility==="hidden"||p.visibility==="hidden"||g.visibility==="hidden"||n&&m.labelDepth!==n||m.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(n,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),p=U(f),g;try{for(p.s();!(g=p.n()).done;){var m=g.value;this.displayedEdgeLabels.add(m)}}catch(ne){p.
e(ne)}finally{p.f()}if(f.length!==0){if(this.labelsDirty){var y,v,b=0,x=U(f),S;try{for(x.s();!(S=x.n()).done;){var k=S.value;b+=s[k].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var w=(y=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&y!==void 0?y:5,E="over",_=0,T=U(f),A;try{for(T.s();!(A=T.n()).done;){var D,C,L=A.value,R=i.extremities(L),N=R[0],B=R[1],O=o[N],G=o[B],$=s[L],W=u.getIndex(N),X=u.getIndex(B),q=d.getIndex(L),ae={text:$.label,x:(O.x+G.x)/2,y:(O.y+G.y)/2,size:Np,color:$.labelColor,nodeSize:0,nodeIndex:-1,margin:w,position:(D=$.labelPosition)!==null&&D!==void 0?D:E,hidden:!1,forceLabel:xn($),type:"default",zIndex:(C=$.zIndex)!==null&&C!==void 0?C:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:O.x,sourceY:O.
y,targetX:G.x,targetY:G.y,sourceSize:O.size,targetSize:G.size,sourceShape:O.shape||"circle",targetShape:G.shape||"circle",edgeSize:$.size,offset:0,edgeAttributes:$,sourceNodeIndex:W,targetNodeIndex:X,edgeIndex:q},Q=c.processEdgeLabel(L,_,ae);_+=Q}}catch(ne){T.e(ne)}finally{T.f()}c.invalidateBuffers()}c.render(n)}}}},{key:"renderEdgeLabelBackgrounds",value:function(n,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=Ve.edgeLabel.writesPickingThisFrame(this.internals),p=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",m=this.filterEdgeLabelsForDepth(a),y=[],v=U(m),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!f&&
!c[x].labelBackgroundColor||y.push(x)}}catch(O){v.e(O)}finally{v.f()}if(y.length!==0){s.reallocate(y.length);for(var S=0;S<y.length;S++){var k,w,E,_=y[S],T=c[_],A=T.label,D=l.measureLabelAtlasWidth(A),C=(k=T.labelPosition)!==null&&k!==void 0?k:g,L=typeof C=="string"&&(w=b2[C])!==null&&w!==void 0?w:0,R=ra(this.internals.pickingState,"edgeLabel",_)||ra(this.internals.pickingState,"edge",_),N=T.labelBackgroundColor?st(T.labelBackgroundColor):st("transparent"),B={edgeIndex:d.getIndex(_),baseFontSize:Np,totalTextWidth:D,positionMode:L,margin:p,padding:(E=T.labelBackgroundPadding)!==null&&E!==void 0?E:x2,color:N,id:Xn(R),edgeAttributes:T};s.processEdgeLabelBackground(S,_,B)}s.invalidateBuffers(),s.render(n)}}}}])})(),w2=(function(){function e(t,n,a,r){ie(this,e),I(this,"nodeStates",new Map),I(this,
"edgeStates",new Map),I(this,"hovered",null),I(this,"dirtyNodes",new Set),I(this,"dirtyEdges",new Set),I(this,"graphStateChanged",!1),I(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=n,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=yc(r)}return oe(e,[{key:"getNodeState",value:function(n){n=""+n;var a=this.nodeStates.get(n);return a||(a=ig(this.customNodeStateDefaults),this.nodeStates.set(n,a)),a}},{key:"getEdgeState",value:function(n){n=""+n;var a=this.edgeStates.get(n);return a||(a=og(this.customEdgeStateDefaults),this.edgeStates.set(n,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var n=new Set,a=U(this.nodeStates),r;try{for(a.
s();!(r=a.n()).done;){var i=le(r.value,2),o=i[0],s=i[1];s.isHighlighted&&n.add(o)}}catch(l){a.e(l)}finally{a.f()}return n}},{key:"setNodeState",value:function(n,a){n=""+n;var r=this.getNodeState(n);if(Ga(r,a)){var i=j(j({},r),a);this.nodeStates.set(n,i),this.dirtyNodes.add(n),this.updateHoveredNodeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(n,a){n=""+n;var r=this.getEdgeState(n);if(Ga(r,a)){var i=j(j({},r),a);this.edgeStates.set(n,i),this.dirtyEdges.add(n),this.updateHoveredEdgeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(n){if(Ga(this.graphState,n)){var a=j(j({},this.graphState),n);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=
!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Ga(l,a)){var c=j(j({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Ga(l,a)){var c=j(j({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(n){var a=U(n),r;try{for(a.s();!(r=
a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(n){this.nodeStates.delete(n),this.dirtyNodes.delete(n),this.clearHoveredFor("node",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(n){this.edgeStates.delete(n),this.dirtyEdges.delete(n),this.clearHoveredFor("edge",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(n){var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(n){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},
{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(is("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(is("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=yc(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(n){this.hovered=n}},{key:"clearHoveredFor",value:function(n,a){this.hovered&&this.hovered.key===a&&is(n).includes(this.hovered.kind)&&(this.hovered=null)}},
{key:"clearHoveredForKinds",value:function(n){this.hovered&&n.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var n,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=le(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFrom\
Edges",value:function(){var n,a=((n=this.hovered)===null||n===void 0?void 0:n.kind)==="node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=le(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(
s,j(j({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===n&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,j(j({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===n&&(this.hovered=null)}}])})(),Fp=1,zp=2,Op=3,Gp=4,k2=(function(e){function t(n,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,
t),l=Ee(this,t),I(l,"nodeReducer",null),I(l,"edgeReducer",null),I(l,"stageCanvas",null),I(l,"mouseLayer",null),I(l,"gestureHint",null),I(l,"extraElements",{}),I(l,"webGLContext",null),I(l,"pickingFrameBuffer",null),I(l,"pickingTexture",null),I(l,"pickingDepthBuffer",null),I(l,"activeListeners",{}),I(l,"nodeVariableEntries",[]),I(l,"edgeVariableEntries",[]),I(l,"edgePathsByName",new Map),I(l,"nodeProgramIndex",{}),I(l,"edgeProgramIndex",{}),I(l,"edgeTextureIndexCache",{}),I(l,"nodeGraphCoords",{}),I(l,"nodeExtent",{x:[0,1],y:[0,1]}),I(l,"matrix",ot()),I(l,"invMatrix",ot()),I(l,"correctionRatio",1),I(l,"frameId",0),I(l,"customBBox",null),I(l,"gpuTimerExt",void 0),I(l,"activeGpuTimerQuery",null),I(l,"pendingGpuTimerQueries",[]),I(l,"normalizationFunction",Po({x:[0,1],y:[0,1]})),I(l,"graphToVi\
ewportRatio",1),I(l,"pickingState",ZT()),I(l,"prevNodeVisibilities",{}),I(l,"width",0),I(l,"height",0),I(l,"autoRescaleFrozen",!1),I(l,"stylesDeclaration",null),I(l,"resolvedStageStyle",{}),I(l,"renderFrame",null),I(l,"contextLost",!1),I(l,"pendingProcess","full"),I(l,"needToRefreshState",!1),I(l,"checkEdgesEventsFrame",null),I(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),I(l,"depthLayers",J(Ao)),I(l,"customLayerPrograms",new Map),I(l,"nodeShapeSlug",null),I(l,"sdfAtlas",null),I(l,"depthRanges",{nodes:{},edges:{}}),I(l,"nodeBaseDepth",{}),I(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,p=f===void 0?{}:f,g=c.nodeReducer,m=c.edgeReducer,y=c.customNodeState,v=c.customEdgeState,b=c.customGraphState;l.stateManager=new w2(function(){return l.scheduleStateRefresh()},
y,v,b);var x=u??cg;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:Lo.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:Lo.edges,stage:d.stage}:Lo,l.nodeReducer=g??null,l.edgeReducer=m??null;var S=vc(l.stylesDeclaration.nodes);l.nodeReducer&&(S.dependency="graph-state"),l.edgeStyleAnalysis=vc(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=kc(l.stylesDeclaration.stage,l.stateManager.graphState));var k=mg(p);if(Fo(k),k.enableNodeDrag){var w=S.xAttribute,E=S.yAttribute;if((!w||!E)&&!k.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attri\
bute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(pg(n),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new YT(n,function(G,$){for(var W=0;W<G.length;W++){var X=l.stateManager.getEdgeState(G[W]);X.parallelIndex=W,X.parallelCount=$}});var _=new XT(n,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(G,$){return l.emit(G,$)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:J(Ao),!(d!=null&&d.nodes)&&!Eo.every(function(G){return l.depthLayers.includes(G)}))throw new Error("Sigma: depthLayers must include ".concat(Eo.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!_o.every(function(G){return l.depthLayers.includes(G)}))throw new Error("Sigma: depthLayers must include ".
concat(_o.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Kc(l.depthLayers),edges:new Kc(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=$a("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var T=new xp(l.webGLContext),A=new Xc(l.webGLContext,{channels:1}),D=new Sp(l.webGLContext),C=new Xc(l.webGLContext,{channels:4}),L=l.webGLContext,R=new m2({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.
pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function($,W){var X;return Up(l.internals,(X=l.pickingState.lookup[$])!==null&&X!==void 0?X:null,W)}}),N=l.initPrograms(x,k),B=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,O=null;return B&&Object.keys(B).length>0&&(O=new bp(L,B,function(){return l.scheduleRender()})),l.internals=j(j({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:k,primitives:x,pixelRatio:Wr(),graph:n,stateManager:l.stateManager,dragManager:_,hoverResolver:R,nodeStyleAnalysis:S,pickingState:l.pickingState},N),{},{attachmentManager:O,nodeDataTexture:T,nodeFrameTexture:A,edgeDataTexture:D,edgeFrameTexture:C,getDimensions:function(){return l.
getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function($){return l.getHitAtPosition($)},setNodeState:function($,W){return l.setNodeState($,W)},setEdgeState:function($,W){return l.setEdgeState($,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function($){return l.viewportToFramedGraph($)},viewportToGraph:function($){return l.viewportToGraph($)},framedGraphToViewport:function($){return l.framedGraphToViewport($)},scaleSize:function($){return l.scaleSize($)},emit:function($,W){return l.emit($,W)}}),l.labelRenderer=new S2(l.internals),l.resize(),
l.initializeWebGLLabels(),l.camera=new Tp,l.bindCameraHandlers(),l.mouseCaptor=new HT(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new KT(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return _e(t,e),oe(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Jn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(
a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},
{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),
this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=dc(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=To.apply(void 0,J(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return r2(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return i2({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.
bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){o2(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.
internals.nodeShapeMap[a.shape]]:Wa(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=u2({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,q){return a.labelRenderer.nodeLabelBox(X,q)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=
Po(this.customBBox||this.nodeExtent);var f=new Tp,p=rn(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",m=!1;ns(this.pickingState,"node");for(var y=r.nodes(),v=0,b=y.length;v<b;v++){var x=y[v],S=this.internals.nodeDataCache[x],k=this.nodeGraphCoords[x];S.x=k.x,S.y=k.y,this.normalizationFunction.applyTo(S),S.visibility!==this.prevNodeVisibilities[x]&&(m=!0),typeof S.label=="string"&&S.visibility!=="hidden"&&S.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,S.size,this.framedGraphToViewport(S,{matrix:p})),g&&S.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(
x,S.size,this.framedGraphToViewport(S,{matrix:p}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(y.length);var w=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var E=this.internals.nodeDataCache,_=U(this.depthLayers),T;try{for(_.s();!(T=_.n()).done;){var A=T.value,D=this.itemBuckets.nodes.getSorted(A,function(W){return E[W].zIndex});if(D.length!==0){this.depthRanges.nodes[A]=[{offset:w,count:D.length}];var C=U(D),L;try{for(C.s();!(L=C.n()).done;){var R=L.value;this.nodeBaseDepth[R]=A,Mp(this.pickingState,"node",R),this.addNodeToProgram(R,w++)}}catch(W){C.e(W)}finally{C.f()}}}}catch(W){_.e(W)}finally{_.f()}this.nodeProgram.invalidateBuffers();for(var N=0,B=y.length;N<B;N++)this.prevNodeVisibilities[y[N]]=this.internals.nodeDataCache[y[N]].
visibility;this.labelRenderer.processWebGLLabels(y);var O=U(this.customLayerPrograms.values()),G;try{for(O.s();!(G=O.n()).done;){var $=G.value.program;$.cacheData&&$.cacheData()}}catch(W){O.e(W)}finally{O.f()}return m}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;ns(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(g){return o[g].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.edgeBaseDepth[p]=c,Mp(this.pickingState,"edge",p),this.addEdgeToProgram(
p,i++)}}catch(g){d.e(g)}finally{d.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(_c(this.depthRanges.nodes,r,o),Ac(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(_c(this.depthRanges.edges,r,o),Ac(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){
return a.cleanCameraState(i,r.cameraPanBoundaries&&re(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=j({},a),c=s||this.nodeExtent,u=le(c.x,2),d=u[0],f=u[1],p=le(c.y,2),g=p[0],m=p[1],y=[this.graphToViewport({x:d,y:g},{cameraState:a}),
this.graphToViewport({x:f,y:g},{cameraState:a}),this.graphToViewport({x:d,y:m},{cameraState:a}),this.graphToViewport({x:f,y:m},{cameraState:a})],v=1/0,b=-1/0,x=1/0,S=-1/0;y.forEach(function(R){var N=R.x,B=R.y;v=Math.min(v,N),b=Math.max(b,N),x=Math.min(x,B),S=Math.max(S,B)});var k=b-v,w=S-x,E=this.getDimensions(),_=E.width,T=E.height,A=0,D=0;if(k>=_?b<_-o?A=b-(_-o):v>o&&(A=v-o):b>_+o?A=b-(_+o):v<-o&&(A=v+o),w>=T?S<T-o?D=S-(T-o):x>o&&(D=x-o):S>T+o?D=S-(T+o):x<-o&&(D=x+o),A||D){var C=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),L=this.viewportToFramedGraph({x:A,y:D},{cameraState:a});A=L.x-C.x,D=L.y-C.y,l.x+=A,l.y+=D}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=rn(
a,r,i,o),this.invMatrix=rn(a,r,i,o,!0),this.correctionRatio=uc(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=j({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),JT(this.pickingState,this.internals),QT(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.
renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=
c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=Ve.edge.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var p=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),m=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(p.bindFramebuffer(p.FRAMEBUFFER,
this.pickingFrameBuffer),p.viewport(0,0,g,m),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Op),this.internals.edgeDataTexture.bind(Gp),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Fp),this.internals.settings.renderLabels){
this.labelRenderer.computeDisplayedNodeLabels();var y=this.labelRenderer.buildFramePassPoints(),v=y.data,b=y.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(zp)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=U(this.customLayerPrograms.values()),S;try{for(x.s();!(S=x.n()).done;){var k=S.value.program;k.preRender&&k.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.blendFunc(p.ONE,p.ONE_MINUS_SRC_ALPHA);var w=!this.internals.settings.hideLabelsOnMove||!o,E=U(this.depthLayers),_;try{for(E.s();!(_=E.n()).done;){var T=_.value,A=U(
this.customLayerPrograms.values()),D;try{for(A.s();!(D=A.n()).done;){var C=D.value;C.depth===T&&C.program.render(d)}}catch(ne){A.e(ne)}finally{A.f()}var L=this.depthRanges.edges[T];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=U(L),N;try{for(R.s();!(N=R.n()).done;){var B=N.value,O=B.offset,G=B.count;G>0&&this.edgeProgram.render(f,O,G)}}catch(ne){R.e(ne)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&w&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ve.edgeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderEdgeLabels(d,T)),this.labelRenderer.cacheAttachments(T),this.labelRenderer.renderBackdrops(j(j({},d),{},{pickingFrameBuffer:null}),T);var $=this.depthRanges.nodes[T];if($){var W=U($),X;try{for(W.s();!(X=
W.n()).done;){var q=X.value,ae=q.offset,Q=q.count;Q>0&&this.nodeProgram.render(d,ae,Q)}}catch(ne){W.e(ne)}finally{W.f()}}w&&(this.labelRenderer.renderAttachments(j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderLabelBackgrounds(Ve.nodeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,T))}}catch(ne){E.e(ne)}finally{E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(p.bindFramebuffer(p.READ_FRAMEBUFFER,this.pickingFrameBuffer),p.bindFramebuffer(p.DRAW_FRAMEBUFFER,null),p.blitFramebuffer(0,0,g,m,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,p.COLOR_BUFFER_BIT,p.NEAREST)),this.internals.
settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=j({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=
this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,
r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<
l;s++){var c,u,d=le(this.nodeVariableEntries[s],2),f=d[0],p=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:r[f])!==null&&c!==void 0?c:p.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(Sc(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.
nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},Zn(this.internals.nodesWithForcedLabels,a,xn(o)),Zn(this.internals.nodesWithBackdrop,a,Ec(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){Lp(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.
delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=le(this.edgeVariableEntries[o],2),d=u[0],f=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,p=d.spread.compute(i.parallelIndex,i.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(p=-p),r[d.spread.variable]=p}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.
getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(wc(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,Zn(this.internals.edgesWithForcedLabels,a,xn(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Lp(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.
delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges=
{},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),ns(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),ns(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.
apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(J(Io(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(ra(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,f=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,p=this.edgeProgram.resolveEdgeIds(s,d,f),g=p.pathId,m=p.headId,y=p.tailId,v=p.headLengthRatio,b=p.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.
getIndex(c),s.size,v,b,g,m,y),this.edgeProgram.process(ra(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,
labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Op,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:zp,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Gp,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Fp,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error(
'Sigma: layer "'.concat(a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();
if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,
1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=hp(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,p=s.framePass,g=s.shapeSlug,m=s.shapeNameToIndex,y=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=p,this.nodeVariableEntries=Object.entries(v),g&&(this.nodeShapeSlug=g);var b=gp(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,
a?.nodes),x=b.edgeProgram,S=b.createLabelPrograms,k=b.framePass,w=b.variables,E=b.paths;return this.createEdgeLabelPrograms=S,this.edgeProgram=x,this.edgeFramePass=k,this.edgeVariableEntries=Object.entries(w),this.edgePathsByName=new Map(E.map(function(_){return[_.name,_]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:m??null,nodeGlobalShapeIds:y??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===
null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=$a(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?
this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",j({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.
extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current lay\
ers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"\
setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNode\
DisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState(
{isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new p2(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&e2(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.
resolvedStageStyle=kc(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return j({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return j({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return j({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=
r,Fo(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=j(j({},this.internals.settings),a),Fo(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Wr(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.
settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(J(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.
emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){a.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;
this.refreshNodeState(u)&&(s=!0)}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){a.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.refreshEdgeState(p)&&(s=!0)}}catch(g){d.e(g)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,
d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var p;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?p=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:p=Wa(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,p].concat(J(Io(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var g=this.nodeProgramIndex[a];return g!==void 0&&(this.addNodeToProgram(a,g),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var m=this.internals.graph.getNodeAttributes(
a),y=this.stateManager.getNodeState(a),v=r.size,b=r.shape,x=r.depth,S=r.zIndex,k=r.labelAttachment,w=r.rotationAlignment,E=r.labelRotationAlignment,_=r.color;Sc(this.stylesDeclaration.nodes,m,y,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,m,y);var T=this.nodeGraphCoords[a],A=r.x!==T.x||r.y!==T.y;if(A&&(T.x=r.x,T.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==k&&this.internals.attachmentManager.invalidateNode(a),Zn(this.internals.nodesWithForcedLabels,a,xn(r)),Zn(this.internals.nodesWithBackdrop,a,Ec(r)),A||r.size!==v||r.shape!==
b||r.rotationAlignment!==w||r.labelRotationAlignment!==E||r.color!==_){var D,C;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?C=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:C=Wa(r.shape||"circle"),(D=this.internals.nodeDataTexture).updateNode.apply(D,[a,r.x,r.y,r.size,C].concat(J(Io(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var L=this.nodeProgramIndex[a];return L!==void 0&&(this.addNodeToProgram(a,L),this.nodeProgram.invalidateBuffers()),r.zIndex!==S}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];
i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,f=r.zIndex,p=r.size,g=r.path,m=r.selfLoopPath,y=r.parallelPath,v=r.head,b=r.tail;wc(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),Zn(this.internals.edgesWithForcedLabels,a,xn(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var S=r.size!==p||r.path!==g||r.selfLoopPath!==m||r.parallelPath!==y||r.head!==v||r.tail!==b;if(S)
this.addEdgeToProgram(a,x),this.edgeProgram.invalidateBuffers();else{var k=this.internals.graph.source(a),w=this.internals.graph.target(a),E=this.internals.nodeDataCache[k],_=this.internals.nodeDataCache[w],T=this.edgeTextureIndexCache[a];this.edgeProgram.process(ra(this.pickingState,"edge",a),x,E,_,r,T),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E){return r.addNode(E)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(E){return r.addEdge(E)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===
null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var p,g,m=""+u[d],y=(p=this.internals.nodeDataCache[m])===null||p===void 0?void 0:p.labelAttachment;if(this.updateNode(m),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[m])!==null&&g!==void 0&&g.labelAttachment||y)&&this.internals.attachmentManager.invalidateNode(m),i){var v=this.nodeProgramIndex[m];if(v===void 0)throw new Error('Sigma: node "'.concat(m,`" can't be repaint`));this.addNodeToProgram(m,v)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,S=b.length;x<S;x++){var k=""+b[x];if(this.updateEdge(k),i){var w=this.edgeProgramIndex[k];if(w===void 0)throw new Error('Sigma: edge "'.concat(
k,`" can't be repaint`));this.addEdgeToProgram(k,w)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh(j(j({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof d=="number"&&(r=Math.max(r,d));var p=r/o,g={x:this.width/2,y:this.
height/2},m=this.viewportToFramedGraph(a),y=this.viewportToFramedGraph(g);return{angle:s,x:(m.x-y.x)*(1-p)+l,y:(m.y-y.y)*(1-p)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?rn(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=Kn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.
y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?rn(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=Kn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.
framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],f=d.x,p=d.y;f<i&&(i=f),f>o&&(o=f),p<s&&(s=p),p>l&&(l=p)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},
{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.
kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(g){c.e(g)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=
null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var p in this.extraElements)this.extraElements[p].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?
arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Do),jp=k2;var YD=Ne(yn());function Hp(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function Kp(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=Hp(n,0),i=Hp(a,0),o=`
`.concat(ja,`
float sdf_square(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Distance to box with given corner radius
  // Based on Inigo Quilez's box SDF: https://iquilezles.org/articles/distfunctions2d/
  vec2 d = abs(p) - vec2(size - cornerRadius);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerRadius;
}
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function Vp(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function Xp(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=Vp(n,0),i=Vp(a,0),o=`
`.concat(ja,`
float sdf_triangle(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Equilateral triangle SDF
  // Based on Inigo Quilez's triangle SDF: https://iquilezles.org/articles/distfunctions2d/
  //
  // The IQ formula uses parameter 'r' where the triangle has width = 2r.
  // For circumradius R (distance from centroid to vertex):
  //   R = r * 2 / sqrt(3), so r = R * sqrt(3) / 2
  const float k = sqrt(3.0);
  float r = size * k / 2.0;

  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) {
    p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  }
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  float dist = -length(p) * sign(p.y);

  // Apply corner radius if specified
  if (cornerRadius > 0.0) {
    dist = dist + cornerRadius;
  }

  return dist;
}
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function qp(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function Yp(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=qp(n,0),i=qp(a,0),o=`
`.concat(ja,`
float sdf_diamond(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Diamond SDF - using rhombus formula from Inigo Quilez
  // https://iquilezles.org/articles/distfunctions2d/
  // For a diamond (square rotated 45\xB0), b = (size, size)
  vec2 b = vec2(size, -size);
  p = abs(p);
  float h = clamp((dot(b, p) + b.y * b.y) / dot(b, b), 0.0, 1.0);
  p -= b * vec2(h, h - 1.0);
  float d = length(p) * sign(p.x);

  // Apply corner radius if specified
  if (cornerRadius > 0.0) {
    d = d + cornerRadius;
  }

  return d;
}
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var T2="pixels",E2="butt";function _2(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function A2(e){var t,n;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(t=e.tail)!==null&&t!==void 0?t:0,head:(n=e.head)!==null&&n!==void 0?n:0}}function Zp(e){var t,n,a,r,i,o,s,l=e??{},c=(t=l.dashColor)!==null&&t!==void 0?t:{attribute:"color"},u=(n=l.gapColor)!==null&&n!==void 0?n:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,p=(s=l.cap)!==null&&s!==void 0?s:E2,g=_2(l.solidExtremities),m=A2(l.solidMargin),
y=Or(c,"dashColor"),v=[d.dashSize,d.gapSize,d.dashOffset].map(function(C){var L;return((L=C.mode)!==null&&L!==void 0?L:T2)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:v},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[g.tail?1:0,g.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[m.tail,m.head]}],x=J(y.attributes),S=y.needsNodeColors,k;if(typeof u=="number")k="vec4(dashColor.rgb, dashColor.a * ".concat(ce(u),")");else{var w=Or(u,"gapColor");k=w.glsl,x.push.apply(x,J(w.attributes)),S=S||w.needsNodeColors}var E=!("value"in d.dashSize),_=!("value"in d.gapSize),T=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(C){if("value"in d[C])b.push({name:"u_".concat(C),type:"float",value:d[C].value});else{var L;x.push({name:"\
a_".concat(C),size:1,type:WebGL2RenderingContext.FLOAT,source:d[C].attribute}),b.push({name:"u_".concat(C),type:"float",value:(L=d[C].default)!==null&&L!==void 0?L:0})}});var A=function(L,R){return R?"(v_".concat(L," > 0.0 ? v_").concat(L," : u_").concat(L,")"):"u_".concat(L)},D=`
// Dashed pattern layer with antialiased boundaries
// Uniforms:
//   u_dashSize: size of each dash (or default when using attribute)
//   u_gapSize: size of gaps between dashes (or default when using attribute)
//   u_dashOffset: offset to shift the pattern (or default when using attribute)
//   u_sizeMode: vec3 indicating if values are thickness-relative (x=dash, y=gap, z=offset)
//   u_align: pattern alignment (0=start, 0.5=center, 1=end)
//   u_solidExtremities: vec2(tail, head) - 1.0 means solid, 0.0 means dashed
//   u_solidMargin: vec2(tail, head) - extra solid margin in pixels
`.concat(E?"// Varying: v_dashSize for per-edge dash size":"",`
`).concat(_?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(T?"// Varying: v_dashOffset for per-edge dash offset":"",`

vec4 layer_dashed(EdgeContext ctx) {
  // Dash color (straight alpha, matching v_color and blendOver)
  vec4 dashColor = `).concat(y.glsl,`;

  // Check for solid zones first (extremities and margins)
  // v_zone: 0=tail extremity, 1=body, 2=head extremity
  // v_tailLengthRatio and v_headLengthRatio give extremity lengths as ratio of thickness

  // Tail solid zone check
  if (u_solidExtremities.x > 0.5 && v_zone < 0.5) {
    // In tail extremity zone and solidExtremities.tail is enabled
    return dashColor;
  }
  // Head solid zone check
  if (u_solidExtremities.y > 0.5 && v_zone > 1.5) {
    // In head extremity zone and solidExtremities.head is enabled
    return dashColor;
  }

  // Compute extremity lengths in world units for margin calculation
  float tailExtremityLength = v_tailLengthRatio * ctx.thickness;
  float headExtremityLength = v_headLengthRatio * ctx.thickness;

  // Convert pixel margins to world units (same formula as thickness conversion)
  float tailMarginWorld = u_solidMargin.x * u_correctionRatio / u_sizeRatio;
  float headMarginWorld = u_solidMargin.y * u_correctionRatio / u_sizeRatio;

  // Tail margin check (margin starts after extremity zone)
  float tailSolidZone = (u_solidExtremities.x > 0.5 ? tailExtremityLength : 0.0) + tailMarginWorld;
  if (ctx.distanceFromSource < tailSolidZone) {
    return dashColor;
  }

  // Head margin check (margin starts before extremity zone)
  float headSolidZone = (u_solidExtremities.y > 0.5 ? headExtremityLength : 0.0) + headMarginWorld;
  if (ctx.distanceToTarget < headSolidZone) {
    return dashColor;
  }

  // Get dash size values (from attribute if available, otherwise uniform)
  float dashSizeValue = `).concat(A("dashSize",E),`;
  float gapSizeValue = `).concat(A("gapSize",_),`;
  float dashOffsetValue = `).concat(A("dashOffset",T),`;

  // Compute actual sizes (either in pixels converted to world units, or relative to thickness)
  float pixelToWorld = u_correctionRatio / u_sizeRatio;
  float dashSize = dashSizeValue * (u_sizeMode.x > 0.5 ? ctx.thickness : pixelToWorld);
  float gapSize = gapSizeValue * (u_sizeMode.y > 0.5 ? ctx.thickness : pixelToWorld);
  float dashOffset = dashOffsetValue * (u_sizeMode.z > 0.5 ? ctx.thickness : pixelToWorld);

  // Early return when no visible dash pattern:
  // - dashSize \u2248 0: no dashes to show, return transparent (let plain layer show through)
  // - gapSize \u2248 0: all dash/no gap, effectively solid, return transparent (let plain layer handle it)
  // Threshold scales with pixelToWorld so it stays ~0.1px regardless of zoom
  float dashThreshold = 0.1 * pixelToWorld;
  if (dashSize < dashThreshold || gapSize < dashThreshold) {
    return vec4(0.0);
  }

  // Pattern length is dash + gap
  float patternLength = dashSize + gapSize;

  // Adjust distances for solid zones (pattern starts after solid zones)
  float adjustedDistFromSource = ctx.distanceFromSource - tailSolidZone;
  float adjustedDistToTarget = ctx.distanceToTarget - headSolidZone;

  // Compute alignment anchor point
  // - align: 0 \u2192 anchor at start, pattern begins with a dash
  // - align: 1 \u2192 anchor at end, pattern ends with a dash
  // - align: 0.5 \u2192 anchor at center, pattern is symmetric
  float dashedLength = adjustedDistFromSource + adjustedDistToTarget;
  float anchorDist = u_align * dashedLength;

  // Position within the repeating pattern
  // By subtracting anchorDist, we ensure the anchor point maps to position 0 in the pattern
  // This avoids the unstable mod(dashedLength, patternLength) operation
  float posInPattern = mod(adjustedDistFromSource - anchorDist + dashOffset, patternLength);

  // Signed longitudinal distance to the nearest dash center, wrapping across
  // pattern repetitions so both dash edges antialias correctly
  float longFromCenter =
    mod(posInPattern - dashSize * 0.5 + patternLength * 0.5, patternLength) - patternLength * 0.5;

  // Compute signed distance field for the dash
  // Positive inside dash, negative inside gap
`).concat(p==="round"?`  // Capsule SDF: round caps carved inside the dash length, so a dash never
  // exceeds dashSize. Dashes shorter than the thickness degenerate to circles
  // (dots) of diameter dashSize.
  // ctx.sdf is 0 at the stroke boundary, so shift it back to centerline distance
  float transverse = ctx.sdf + ctx.thickness * 0.5;
  float capRadius = min(ctx.thickness, dashSize) * 0.5;
  float halfLength = dashSize * 0.5 - capRadius;
  vec2 q = vec2(max(abs(longFromCenter) - halfLength, 0.0), transverse);
  float sdf = capRadius - length(q);`:"  float sdf = dashSize * 0.5 - abs(longFromCenter);",`

  // Apply antialiasing using smoothstep
  // aaWidth is in world units, same as our distance
  float dashAlpha = smoothstep(-ctx.aaWidth, ctx.aaWidth, sdf);

  // Gap color (straight alpha, like the dash color)
  vec4 gapColor = `).concat(k,`;

  // Blend between gap and dash colors
  return mix(gapColor, dashColor, dashAlpha);
}
`);return{name:"dashed",glsl:D,uniforms:b,attributes:x,needsNodeColors:S}}function Jp(e){var t=e??{},n=t.segments,a=n===void 0?16:n,r=`
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t \u2208 [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function os(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(ce(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(ce(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat($c("step"),`

// ============================================================================
// HELPER: Get step segment points (source, corner1, corner2, target)
// ============================================================================
void getStepSegmentPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2) {
  vec2 delta = target - source;

  // Determine orientation
  bool horizontalFirst;
  if (STEP_ORIENTATION == 1) {
    horizontalFirst = true;
  } else if (STEP_ORIENTATION == 2) {
    horizontalFirst = false;
  } else if (STEP_ORIENTATION == 3) {
    // Fixed angle mode: first segment goes in fixed direction
    vec2 dir = vec2(cos(STEP_FIXED_ANGLE), sin(STEP_FIXED_ANGLE));
    float projLen = dot(delta, dir) * STEP_OFFSET;
    c1 = source + dir * projLen;
    // Last segment goes in same fixed direction
    c2 = target - dir * (dot(delta, dir) * (1.0 - STEP_OFFSET));
    return;
  } else {
    // Automatic: choose based on which delta is larger
    horizontalFirst = abs(delta.x) >= abs(delta.y);
  }

  if (horizontalFirst) {
    // H\u2192V\u2192H pattern
    float midX = source.x + delta.x * STEP_OFFSET;
    c1 = vec2(midX, source.y);
    c2 = vec2(midX, target.y);
  } else {
    // V\u2192H\u2192V pattern
    float midY = source.y + delta.y * STEP_OFFSET;
    c1 = vec2(source.x, midY);
    c2 = vec2(target.x, midY);
  }
}

// ============================================================================
// POSITION - Core function for vertex placement
// ============================================================================
vec2 path_step_position(float t, vec2 source, vec2 target) {
  // Apply camera rotation if not rotating with camera
  vec2 src = source;
  vec2 tgt = target;
  if (!STEP_ROTATE_WITH_CAMERA) {
    src = step_rotate(source, -u_cameraAngle);
    tgt = step_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Handle degenerate case (aligned nodes) -> straight line
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    vec2 result = mix(src, tgt, t);
    if (!STEP_ROTATE_WITH_CAMERA) {
      result = step_rotate(result, u_cameraAngle);
    }
    return result;
  }

  // Get segment points
  vec2 c1, c2;
  getStepSegmentPoints(src, tgt, c1, c2);

  // Compute segment lengths
  float L1 = length(c1 - src);
  float L2 = length(c2 - c1);
  float L3 = length(tgt - c2);
  float totalLen = L1 + L2 + L3;

  // Find position along path
  float dist = t * totalLen;
  vec2 result;

  if (dist <= L1) {
    float localT = dist / max(L1, 0.0001);
    result = mix(src, c1, localT);
  } else if (dist <= L1 + L2) {
    float localT = (dist - L1) / max(L2, 0.0001);
    result = mix(c1, c2, localT);
  } else {
    float localT = (dist - L1 - L2) / max(L3, 0.0001);
    result = mix(c2, tgt, localT);
  }

  // Rotate back to world space if needed
  if (!STEP_ROTATE_WITH_CAMERA) {
    result = step_rotate(result, u_cameraAngle);
  }

  return result;
}

// ============================================================================
// LENGTH - Total path length
// ============================================================================
float path_step_length(vec2 source, vec2 target) {
  // Apply camera rotation if not rotating with camera
  vec2 src = source;
  vec2 tgt = target;
  if (!STEP_ROTATE_WITH_CAMERA) {
    src = step_rotate(source, -u_cameraAngle);
    tgt = step_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Handle degenerate case
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    return length(delta);
  }

  vec2 c1, c2;
  getStepSegmentPoints(src, tgt, c1, c2);

  return length(c1 - src) + length(c2 - c1) + length(tgt - c2);
}
`),p=`
// ============================================================================
// ANALYTICAL TANGENT - Exact segment direction with narrow blend at corners
// ============================================================================
// This provides precise tangent computation for edge labels, avoiding the
// 45-degree rotation artifacts that numerical differentiation causes at corners.

vec2 path_step_tangent(float t, vec2 source, vec2 target) {
  // Apply camera rotation if not rotating with camera
  vec2 src = source;
  vec2 tgt = target;
  if (!STEP_ROTATE_WITH_CAMERA) {
    src = step_rotate(source, -u_cameraAngle);
    tgt = step_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Handle degenerate case (aligned nodes) -> straight line
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    vec2 dir = length(delta) > 0.0001 ? normalize(delta) : vec2(1.0, 0.0);
    if (!STEP_ROTATE_WITH_CAMERA) {
      dir = step_rotate(dir, u_cameraAngle);
    }
    return dir;
  }

  // Get segment points
  vec2 c1, c2;
  getStepSegmentPoints(src, tgt, c1, c2);

  // Compute segment lengths and corner t values
  float L1 = length(c1 - src);
  float L2 = length(c2 - c1);
  float L3 = length(tgt - c2);
  float totalLen = L1 + L2 + L3;

  float tCorner1 = L1 / totalLen;
  float tCorner2 = (L1 + L2) / totalLen;

  // Segment directions
  vec2 dir1 = normalize(c1 - src);
  vec2 dir2 = normalize(c2 - c1);
  vec2 dir3 = normalize(tgt - c2);

  // Narrow blend zone at corners (2% of total t range)
  // This creates a smooth transition over a few characters at corners
  float blendZone = 0.02;

  vec2 tangent;
  if (t < tCorner1 - blendZone) {
    tangent = dir1;
  } else if (t < tCorner1 + blendZone) {
    float blend = smoothstep(tCorner1 - blendZone, tCorner1 + blendZone, t);
    tangent = normalize(mix(dir1, dir2, blend));
  } else if (t < tCorner2 - blendZone) {
    tangent = dir2;
  } else if (t < tCorner2 + blendZone) {
    float blend = smoothstep(tCorner2 - blendZone, tCorner2 + blendZone, t);
    tangent = normalize(mix(dir2, dir3, blend));
  } else {
    tangent = dir3;
  }

  // Rotate back to world space if needed
  if (!STEP_ROTATE_WITH_CAMERA) {
    tangent = step_rotate(tangent, u_cameraAngle);
  }

  return tangent;
}

// Normal is perpendicular to tangent
vec2 path_step_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_step_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`,g=`
// ============================================================================
// CORNER SKIP HELPERS - For above/below label positioning on step edges
// ============================================================================
// When labels are positioned above or below a step edge, characters can
// overlap at "concave" corners (inner side of the bend). These helpers
// detect concave corners and compute skip distances to create gaps.

// Constant for inner corner skip factor (baked from options)
const float STEP_INNER_CORNER_SKIP_FACTOR = `.concat(ce(c),`;

// Returns the t values for the two corners of the step path.
// x = t at corner 1 (between segment A and B)
// y = t at corner 2 (between segment B and C)
vec2 path_step_getCornerTs(vec2 source, vec2 target) {
  vec2 src = source;
  vec2 tgt = target;
  if (!STEP_ROTATE_WITH_CAMERA) {
    src = step_rotate(source, -u_cameraAngle);
    tgt = step_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Degenerate case: no real corners
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    return vec2(0.5, 0.5);
  }

  vec2 c1, c2;
  getStepSegmentPoints(src, tgt, c1, c2);

  float L1 = length(c1 - src);
  float L2 = length(c2 - c1);
  float L3 = length(tgt - c2);
  float totalLen = L1 + L2 + L3;

  return vec2(L1 / totalLen, (L1 + L2) / totalLen);
}

// Determines which corners are concave relative to the label position.
// A corner is "concave" for a label if the label is on the inner side of the bend.
//
// perpOffset > 0 means "above" (left side of path direction in screen coords)
// perpOffset < 0 means "below" (right side of path direction)
//
// Returns: x = 1.0 if corner 1 is concave, 0.0 otherwise
//          y = 1.0 if corner 2 is concave, 0.0 otherwise
vec2 path_step_getCornerConcavity(vec2 source, vec2 target, float perpOffset) {
  if (abs(perpOffset) < 0.0001) {
    return vec2(0.0); // Centerline mode - no corners to skip
  }

  vec2 src = source;
  vec2 tgt = target;
  if (!STEP_ROTATE_WITH_CAMERA) {
    src = step_rotate(source, -u_cameraAngle);
    tgt = step_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Degenerate case: no corners
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    return vec2(0.0);
  }

  vec2 c1, c2;
  getStepSegmentPoints(src, tgt, c1, c2);

  // Segment directions (in rotated space)
  vec2 dir1 = normalize(c1 - src);
  vec2 dir2 = normalize(c2 - c1);
  vec2 dir3 = normalize(tgt - c2);

  // Cross product gives bend direction:
  // Positive = counter-clockwise turn (left turn)
  // Negative = clockwise turn (right turn)
  // cross(a, b) = a.x * b.y - a.y * b.x
  float bend1 = dir1.x * dir2.y - dir1.y * dir2.x;
  float bend2 = dir2.x * dir3.y - dir2.y * dir3.x;

  // A corner is concave for the label if:
  // - The bend goes one way (CW or CCW)
  // - The label is on the same side as the bend (inside the bend)
  //
  // When bend is positive (CCW/left turn) and perpOffset > 0 (above/left side),
  // the label is on the INNER side (concave) - skip needed.
  //
  // When bend is positive (CCW/left turn) and perpOffset < 0 (below/right side),
  // the label is on the OUTER side (convex) - no skip needed.
  //
  // Formula: concave if (bend * perpOffset) > 0
  float concave1 = (bend1 * perpOffset > 0.0) ? 1.0 : 0.0;
  float concave2 = (bend2 * perpOffset > 0.0) ? 1.0 : 0.0;

  return vec2(concave1, concave2);
}
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:p,cornerSkipGlsl:g,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function Jc(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(ce(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(ce(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(ce(c),`;

`).concat($c("stepC"),`

// ============================================================================
// HELPER: Get taxi segment points with corner radius info
// ============================================================================
void getStepCSegmentPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2, out float cornerRadius) {
  vec2 delta = target - source;

  // Determine orientation
  bool horizontalFirst;
  if (STEPC_ORIENTATION == 1) {
    horizontalFirst = true;
  } else if (STEPC_ORIENTATION == 2) {
    horizontalFirst = false;
  } else if (STEPC_ORIENTATION == 3) {
    vec2 dir = vec2(cos(STEPC_FIXED_ANGLE), sin(STEPC_FIXED_ANGLE));
    float projLen = dot(delta, dir) * STEPC_OFFSET;
    c1 = source + dir * projLen;
    c2 = target - dir * (dot(delta, dir) * (1.0 - STEPC_OFFSET));
    float L1 = length(c1 - source);
    float L2 = length(c2 - c1);
    float L3 = length(target - c2);
    cornerRadius = min(min(L1, L2 * 0.5), L3) * STEPC_CORNER_RATIO;
    return;
  } else {
    horizontalFirst = abs(delta.x) >= abs(delta.y);
  }

  if (horizontalFirst) {
    float midX = source.x + delta.x * STEPC_OFFSET;
    c1 = vec2(midX, source.y);
    c2 = vec2(midX, target.y);
  } else {
    float midY = source.y + delta.y * STEPC_OFFSET;
    c1 = vec2(source.x, midY);
    c2 = vec2(target.x, midY);
  }

  // Compute corner radius based on shortest segment
  float L1 = length(c1 - source);
  float L2 = length(c2 - c1);
  float L3 = length(target - c2);
  cornerRadius = min(min(L1, L2 * 0.5), L3) * STEPC_CORNER_RATIO;
}

// ============================================================================
// HELPER: Quadratic bezier evaluation
// ============================================================================
vec2 stepC_bezier(vec2 p0, vec2 p1, vec2 p2, float t) {
  float mt = 1.0 - t;
  return mt * mt * p0 + 2.0 * mt * t * p1 + t * t * p2;
}

vec2 stepC_bezierTangent(vec2 p0, vec2 p1, vec2 p2, float t) {
  return normalize(2.0 * (1.0 - t) * (p1 - p0) + 2.0 * t * (p2 - p1));
}

float stepC_bezierLength(vec2 p0, vec2 p1, vec2 p2) {
  // Approximate length using 8 samples
  float len = 0.0;
  vec2 prev = p0;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) / 8.0;
    vec2 curr = stepC_bezier(p0, p1, p2, t);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}

// ============================================================================
// PATH LENGTH - Total path length with rounded corners
// ============================================================================
float path_stepCurved_length(vec2 source, vec2 target) {
  vec2 src = source;
  vec2 tgt = target;
  if (!STEPC_ROTATE_WITH_CAMERA) {
    src = stepC_rotate(source, -u_cameraAngle);
    tgt = stepC_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    return length(delta);
  }

  vec2 c1, c2;
  float r;
  getStepCSegmentPoints(src, tgt, c1, c2, r);

  // Segment lengths (shortened by corner radius on each end)
  float L1 = max(length(c1 - src) - r, 0.0);
  float L2 = max(length(c2 - c1) - 2.0 * r, 0.0);
  float L3 = max(length(tgt - c2) - r, 0.0);

  // Corner arc lengths
  vec2 dir1 = normalize(c1 - src);
  vec2 dir2 = normalize(c2 - c1);
  vec2 dir3 = normalize(tgt - c2);

  vec2 corner1_start = c1 - dir1 * r;
  vec2 corner1_end = c1 + dir2 * r;
  vec2 corner2_start = c2 - dir2 * r;
  vec2 corner2_end = c2 + dir3 * r;

  float arc1 = stepC_bezierLength(corner1_start, c1, corner1_end);
  float arc2 = stepC_bezierLength(corner2_start, c2, corner2_end);

  return L1 + arc1 + L2 + arc2 + L3;
}

// ============================================================================
// POSITION - Position along rounded path
// ============================================================================
vec2 path_stepCurved_position(float t, vec2 source, vec2 target) {
  vec2 src = source;
  vec2 tgt = target;
  if (!STEPC_ROTATE_WITH_CAMERA) {
    src = stepC_rotate(source, -u_cameraAngle);
    tgt = stepC_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) {
    vec2 result = mix(src, tgt, t);
    if (!STEPC_ROTATE_WITH_CAMERA) {
      result = stepC_rotate(result, u_cameraAngle);
    }
    return result;
  }

  vec2 c1, c2;
  float r;
  getStepCSegmentPoints(src, tgt, c1, c2, r);

  vec2 dir1 = normalize(c1 - src);
  vec2 dir2 = normalize(c2 - c1);
  vec2 dir3 = normalize(tgt - c2);

  // Key points
  vec2 seg1_end = c1 - dir1 * r;
  vec2 corner1_end = c1 + dir2 * r;
  vec2 seg2_end = c2 - dir2 * r;
  vec2 corner2_end = c2 + dir3 * r;

  // Segment lengths
  float L1 = length(seg1_end - src);
  float arc1 = stepC_bezierLength(seg1_end, c1, corner1_end);
  float L2 = length(seg2_end - corner1_end);
  float arc2 = stepC_bezierLength(seg2_end, c2, corner2_end);
  float L3 = length(tgt - corner2_end);
  float totalLen = L1 + arc1 + L2 + arc2 + L3;

  float dist = t * totalLen;
  vec2 result;

  if (dist <= L1) {
    float localT = dist / max(L1, 0.0001);
    result = mix(src, seg1_end, localT);
  } else if (dist <= L1 + arc1) {
    float localDist = dist - L1;
    float localT = localDist / max(arc1, 0.0001);
    result = stepC_bezier(seg1_end, c1, corner1_end, localT);
  } else if (dist <= L1 + arc1 + L2) {
    float localDist = dist - L1 - arc1;
    float localT = localDist / max(L2, 0.0001);
    result = mix(corner1_end, seg2_end, localT);
  } else if (dist <= L1 + arc1 + L2 + arc2) {
    float localDist = dist - L1 - arc1 - L2;
    float localT = localDist / max(arc2, 0.0001);
    result = stepC_bezier(seg2_end, c2, corner2_end, localT);
  } else {
    float localDist = dist - L1 - arc1 - L2 - arc2;
    float localT = localDist / max(L3, 0.0001);
    result = mix(corner2_end, tgt, localT);
  }

  if (!STEPC_ROTATE_WITH_CAMERA) {
    result = stepC_rotate(result, u_cameraAngle);
  }
  return result;
}
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function Qp(e){var t=e??{},n=t.lengthRatio,a=n===void 0?5:n,r=t.widthRatio,i=r===void 0?4:r,o=t.margin,s=o===void 0?0:o,l=`
// Arrow SDF: triangle with base at x=0, tip at x=lengthRatio
// uv.x: 0 (base) to lengthRatio (tip), uv.y: [-halfW, +halfW]
// Returns signed distance (negative inside, positive outside)
float extremity_arrow(vec2 uv, float lengthRatio, float widthRatio) {
  float x = uv.x;
  float y = abs(uv.y);
  float halfW = widthRatio * 0.5;

  // Past the tip: euclidean distance to tip point
  if (x > lengthRatio) {
    return length(vec2(x - lengthRatio, y));
  }

  // Back edge: signed distance to x=0 line
  float backDist = -x;

  // Side edge: signed distance to sloped triangle edge
  float clampedX = max(0.0, x);
  float maxY = halfW * (1.0 - clampedX / lengthRatio);
  float sideDist = y - maxY;

  // Convex shape SDF = max of half-plane distances
  return max(backDist, sideDist);
}
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var eI=Ne(Dt());var aI=Ne(yn());function ss(e,t){return{type:"number",default:e,variable:t?.variable}}function em(e,t){return{type:"color",default:e,variable:t?.variable}}function ls(e,t){return{type:"string",default:e,variable:t?.variable}}function tm(e,t){return{type:"boolean",default:e,variable:t?.variable}}function cs(e,t){return{type:{enum:e},default:t,variable:!1}}function nm(e,t){return{type:"array",items:e,minItems:t?.minItems}}function Qc(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function C2(e){if(Array.isArray(e))return Qc(e)}function M2(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function L2(e,t){if(e){if(typeof e=="string")return Qc(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Qc(e,t):void 0}}function R2(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ya(e){return C2(e)||M2(e)||L2(e)||R2()}function ds(e){"@babel/helpers - typeof";return ds=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ds(e)}function eu(e){return ds(e)==="object"&&e!==null&&"attribute"in e}function am(e){return typeof e=="string"}function us(e){return ds(e)==="object"&&e!==null&&"attribute"in e}function D2(e){var t=e.filter(function(y){return y.fill}).length,n=ce(t||1),a=e.flatMap(function(y,v){if(y.fill)return[];var b=y.size,x=y.mode,S=x==="pixels",k;return us(b)?k="v_borderSize_".concat(v+1):k=ce(typeof b=="number"?b:0),S?[
"  float borderSize_".concat(v+1," = ").concat(k," * context.pixelToUV;")]:["  float borderSize_".concat(v+1," = context.shapeHalfSize * ").concat(k,";")]}).join(`
`),r=e.flatMap(function(y,v){return y.fill?[]:["borderSize_".concat(v+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(y,v){return y.fill?["  float borderSize_".concat(v+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(y,v){return"  float boundary_".concat(v+1," = boundary_").concat(v," - borderSize_").concat(v+1,";")}).join(`
`),l=e.map(function(y,v){var b=y.color;return eu(b)?"  vec4 borderColor_".concat(v+1," = v_borderColor_").concat(v+1,";"):"  vec4 borderColor_".concat(v+1," = u_borderColor_").concat(v+1,";")}).join(`
`),c=e.map(function(y,v){return"  borderColor_".concat(v+1,`.a *= bias;
  if (borderSize_`).concat(v+1," <= 2.0 * context.aaWidth) { borderColor_").concat(v+1," = ").concat(v===0?"borderColor_1":"borderColor_".concat(v),"; }")}).join(`
`),u=e.map(function(y,v){return v===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(v,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(v+1,", borderColor_").concat(v,", (context.sdf - boundary_").concat(v,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(v+1,`) {
    color = borderColor_`).concat(v+1,`;
  } else `)}).join(""),d=[].concat(Ya(e.flatMap(function(y,v){var b=y.color;return eu(b)?["vec4 v_borderColor_".concat(v+1)]:[]})),Ya(e.flatMap(function(y,v){var b=y.size;return us(b)?["float v_borderSize_".concat(v+1)]:[]}))),f=e.flatMap(function(y,v){var b=y.color;return am(b)?["vec4 u_borderColor_".concat(v+1)]:[]}),p=[].concat(Ya(d),Ya(f)).join(", "),g=us(e[0].size),m=`
vec4 layer_border(`.concat(p,`) {
  const float bias = 255.0 / 254.0;

  // Calculate border sizes (using context.shapeSize and context.pixelSize)
`).concat(a,`
`).concat(g?`
  // Early return if first border size is effectively zero (layer disabled)
  if (borderSize_1 <= context.aaWidth) {
    return vec4(0.0);
  }
`:"",`
  // Calculate fill border size (distribute remaining space)
  // Use inradiusFactor to get actual shape depth from the bounding size
  // For circle/square (inradiusFactor=1.0), this equals shapeSize
  // For triangle (inradiusFactor=0.5), this is half of shapeSize
  float shapeDepth = context.shapeSize * context.inradiusFactor;
  float fillBorderSize = (shapeDepth - (`).concat(i,")) / ").concat(n,`;
`).concat(o,`

  // Calculate cumulative boundaries (from outside to inside in SDF space)
  float boundary_0 = 0.0;  // Shape edge at context.sdf=0
`).concat(s,`

  // Set up colors
`).concat(l,`
`).concat(c,`

  // Select color based on SDF position with antialiasing
  // Note: outer edge AA (context.sdf > 0 transition) is handled by the composed generator's smoothstep
  vec4 color = vec4(0.0);
  `).concat(u,"{ color = borderColor_").concat(e.length,`; }

  return color;
}
`);return m}function rm(e){var t,n=(t=e?.borders)!==null&&t!==void 0?t:[];if(n.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=n.flatMap(function(l,c){var u=l.color;return am(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:Fr(u)}]:[]}),s=[].concat(Ya(n.flatMap(function(l,c){var u=l.color;return eu(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),Ya(n.flatMap(function(l,c){var u=l.size;return us(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:D2(n)}}var lI={borders:nm({size:ss(.1,{variable:!0}),color:em("#000000",{variable:!0}),mode:cs(["relative","pixels"],"relative"),fill:tm(!1)})};var cm=Ne(yn());function I2(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function P2(e,t){if(e==null)return{};var n,a,r=I2(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function N2(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function um(e){var t=N2(e,"string");return typeof t=="symbol"?t:t+""}function ln(e,t,n){return(t=um(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,
configurable:!0,writable:!0}):e[t]=n,e}function im(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function qe(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?im(Object(n),!0).forEach(function(a){ln(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):im(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tu(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function F2(e){if(Array.isArray(e))return tu(e)}function z2(e){if(typeof Symbol<"u"&&
e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function O2(e,t){if(e){if(typeof e=="string")return tu(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?tu(e,t):void 0}}function G2(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ou(e){return F2(e)||z2(e)||O2(e)||G2()}function dt(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}dt=function(i,o,s,l){function c(u,d){dt(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},dt(e,t,n,a)}function oa(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return dt(b,"_invoke",(function(x,S,k){var w,E,_,T=0,A=k||[],D=!1,C={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,N){return w=R,E=0,_=e,C.n=N,o}};function L(R,N){for(E=R,_=N,t=0;!D&&
T&&!B&&t<A.length;t++){var B,O=A[t],G=C.p,$=O[2];R>3?(B=$===N)&&(_=O[(E=O[4])?5:(E=3,3)],O[4]=O[5]=e):O[0]<=G&&((B=R<2&&G<O[1])?(E=0,C.v=N,C.n=O[1]):G<$&&(B=R<3||O[0]>N||N>$)&&(O[4]=R,O[5]=N,C.n=$,E=0))}if(B||R>1)return o;throw D=!0,N}return function(R,N,B){if(T>1)throw TypeError("Generator is already running");for(D&&N===1&&L(N,B),E=N,_=B;(t=E<2?e:_)||!D;){w||(E?E<3?(E>1&&(C.n=-1),L(E,_)):C.n=_:C.v=_);try{if(T=2,w){if(E||(R="next"),t=w[R]){if(!(t=t.call(w,_)))throw TypeError("iterator result is not an object");if(!t.done)return t;_=t.value,E<2&&(E=0)}else E===1&&(t=w.return)&&t.call(w),E<2&&(_=TypeError("The iterator does not provide a '"+R+"' method"),E=1);w=e}else if((t=(D=C.n<0)?_:x.call(S,C))!==o)break}catch(O){w=e,E=1,_=O}finally{T=1}}return{value:t,done:D}}})(p,m,y),!0),b}var o={};function s(){}
function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(dt(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,dt(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,dt(d,"constructor",c),dt(c,"constructor",l),l.displayName="GeneratorFunction",dt(c,r,"GeneratorFunction"),dt(d),dt(d,r,"Generator"),dt(d,a,function(){return this}),dt(d,"toString",function(){return"[object Generator]"}),(oa=function(){return{w:i,m:f}})()}function hs(e){return hs=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},hs(e)}function dm(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,
[],function(){}))}catch{}return(dm=function(){return!!e})()}function $2(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function B2(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return $2(e)}function W2(e,t,n){return t=hs(t),B2(e,dm()?Reflect.construct(t,n||[],hs(e).constructor):t.apply(e,n))}function nu(e,t){return nu=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},nu(e,t)}function U2(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),
Object.defineProperty(e,"prototype",{writable:!1}),t&&nu(e,t)}function fm(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function om(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,um(a.key),a)}}function hm(e,t,n){return t&&om(e.prototype,t),n&&om(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function sm(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function su(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){sm(i,a,r,o,s,"next",l)}function s(l){sm(i,a,r,o,s,"throw",l)}o(void 0)})}}var lu={size:{mode:"max",value:512},objectFit:"\
cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},j2=1;function au(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),n&&i.setAttribute("crossOrigin",n),i.src=e})}function H2(e){return ru.apply(this,arguments)}function ru(){return ru=su(oa().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return oa().w(function(y){for(;;)switch(y.n){case 0:if(n=m.length>1&&m[1]!==void 0?m[1]:{},a=n.size,r=n.crossOrigin,r!=="use-credentials"){y.n=2;break}return y.n=1,fetch(t,{credentials:"include"});case 1:i=y.v,y.n=4;break;case 2:return y.n=3,fetch(t);case 3:i=y.
v;case 4:return y.n=5,i.text();case 5:if(o=y.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){y.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),p=URL.createObjectURL(f),g=au(p),g.finally(function(){return URL.revokeObjectURL(p)}),y.a(2,g)}},e)})),ru.apply(this,arguments)}function V2(e){return iu.apply(this,arguments)}function iu(){return iu=su(oa().m(function e(t){var n,a,r,i,o,s,l=arguments;return oa().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?
l[1]:{},r=a.size,i=a.crossOrigin,o=((n=t.split(/[#?]/)[0].split(".").pop())===null||n===void 0?void 0:n.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,H2(t,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,au(t,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,au(t,{crossOrigin:i});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),iu.apply(this,arguments)}function q2(e,t,n){var a=n.objectFit,r=n.size,i=n.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=t.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function K2(e,t,n){
for(var a=t.canvas,r=a.width,i=a.height,o=[],s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=0,p=e.length;f<p;f++){var g=e[f],m=g.key,y=g.image,v=g.sourceSize,b=g.sourceX,x=g.sourceY,S=g.destinationSize,k=S+j2;l+k>i||s+k>r&&l+k+c>i||(s+k>r&&(u=Math.max(u,s),s=0,l+=c,c=k),o.push({key:m,image:y,sourceX:b,sourceY:x,sourceSize:v,destinationX:s,destinationY:l,destinationSize:S}),d[m]={x:s,y:l,size:S},s+=k,c=Math.max(c,k))}u=Math.max(u,s);for(var w=u,E=l+c,_=0,T=o.length;_<T;_++){var A=o[_],D=A.image,C=A.sourceSize,L=A.sourceX,R=A.sourceY,N=A.destinationSize,B=A.destinationX,O=A.destinationY,G=N/C,$=Math.max(L,0),W=Math.max(R,0),X=Math.min(L+C,D.width)-$,q=Math.min(R+C,D.height)-W;t.drawImage(D,$,W,X,q,B+($-L)*G,O+(W-R)*G,X*G,q*G)}return{atlas:d,texture:t.getImageData(0,0,w,E),cursor:{x:s,y:l,rowHeight:c,
maxRowWidth:u}}}function X2(e,t,n){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:qe({},a),textures:ou(r.slice(0,-1)),cursor:qe({},i)},s=[];for(var l in t){var c,u=t[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(qe({key:l},u))}}for(var f=function(){var g=K2(s,n,o.cursor),m=g.atlas,y=g.texture,v=g.cursor;o.cursor=v;var b=[];s.forEach(function(x){m[x.key]?o.atlas[x.key]=qe(qe({},m[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(y),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},n.clearRect(0,0,n.canvas.width,n.canvas.height))};s.length;)f();return o}var Y2=(function(){function e(){fm(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}
return hm(e,[{key:"getCorrectionOffset",value:function(n,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(n,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=i[u*a+d];c+=f,s+=f*d,l+=f*u}var p=s/c,g=l/c;return{x:p-a/2,y:g-a/2}}}])})(),fs=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return fm(this,t),n=W2(this,t),ln(n,"canvas",document.createElement("canvas")),ln(n,"ctx",n.canvas.getContext("2d",{willReadFrequently:!0})),ln(n,"corrector",new Y2),ln(n,"imageStates",{}),ln(n,"textures",[n.ctx.getImageData(0,0,1,1)]),ln(n,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),
ln(n,"atlas",{}),n.options=qe(qe({},lu),a),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n}return U2(t,e),hm(t,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=X2({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(t.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var n=su(oa().m(function r(i){var o,s;return oa().
w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,V2(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=qe({status:"ready",image:s},q2(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return n.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,
y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(cm.EventEmitter);ln(fs,"NEW_TEXTURE_EVENT","newTexture");var fI={name:ls("image"),drawingMode:cs(["image","color"],"image"),padding:ss(0),colorAttribute:ls("color"),imageAttribute:ls("image")},Z2={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},hI=qe(qe({},lu),{},{drawingMode:"image",shapeFactory:vn,backgroundLayerFactory:zr,padding:0,colorAttribute:"color",imageAttribute:"image"}),J2=["textureManager","textureManagerOptions"];function Q2(e){var t=6,n=6;if(e==="image")return t;for(var a=0,r=0;r<
e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return t+i*n}function eE(e,t){var n=e.name,a=e.drawingMode,r=e.padding,i=ce(1+2*r),o=Math.max(1,t),s="u_atlas_".concat(n),l="layer_".concat(n),c="v_texture_".concat(n),u="v_textureIndex_".concat(n),d="v_color_".concat(n),f=ou(new Array(o)).map(function(y,v){return"if (index == ".concat(v,") texel = texture(").concat(s,"[").concat(v,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),p=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),g=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),m=`
// Texture atlas uniform - declared here because generator doesn't support sampler2D arrays
uniform sampler2D `.concat(s,"[").concat(o,`];

vec4 `).concat(l,"(").concat(g,`) {
  const float bias = 255.0 / 254.0;
  const float paddingRatio = `).concat(i,`;

  vec4 color = vec4(0.0);

  // Calculate coordinate within the texture
  // The UV is in [-1, 1] range, convert to [0, 1] for texture sampling
  // Note: Camera rotation is handled at the program level (vertex shader)
  vec2 coordinateInTexture = context.uv * vec2(paddingRatio, -paddingRatio) * 0.5 + vec2(0.5, 0.5);
  int index = int(`).concat(u,` + 0.5); // +0.5 to avoid rounding errors

  bool noTextureFound = false;
  vec4 texel = vec4(0.0);

  // No image to display - return transparent
  if (`).concat(c,`.w <= 0.0) {
    // Return transparent when no image
  }
  // Image loaded into the texture
  else {
    `).concat(f,`
    `).concat(p,`

    if (!noTextureFound) {
      `).concat(a==="color"?`// Colorize all visible image pixels with the specified color attribute
      color = mix(vec4(0.0), `.concat(d,", texel.a);"):`// Image mode: render image pixels as-is
      color = texel;`,`

      // Erase pixels "in the padding"
      // context.uv is in [-1, 1], so we check against 1.0 / paddingRatio
      float maxUV = 1.0 / paddingRatio;
      if (abs(context.uv.x) > maxUV || abs(context.uv.y) > maxUV) {
        color = vec4(0.0);
      }
    }
  }

  color.a *= bias;
  return color;
}
`);return m}function lm(e,t){var n=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,t),c=[],u=[{name:"texture_".concat(n),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(n),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(n),size:4,type:s,normalized:!0,source:r}),{name:n,uniforms:c,attributes:u,glsl:eE(e,l)}}function gm(e){var t=qe(qe({},Z2),e||{}),n=t.textureManager,a=t.textureManagerOptions,r=P2(t,J2),i=r,o=1,s=lm(i,o),l=n??new fs(qe(qe({},lu),a));return qe(qe({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,p=u.requestRefresh,g=[],m=[],y={},v=Q2(i.name),b=function(){for(;g.length<m.length;){var k=d.createTexture();k&&g.push(k)}for(var w=0;w<m.length;w++)
d.activeTexture(d.TEXTURE0+v+w),d.bindTexture(d.TEXTURE_2D,g[w]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,m[w]),d.generateMipmap(d.TEXTURE_2D)},x=function(k){var w=k.atlas,E=k.textures,_=E.length!==m.length;y=w,m=E,_&&(o=E.length||1,f()),b(),p()};return{init:function(){l.on(fs.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),y=l.getAtlas(),m=l.getTextures(),b()},beforeRender:function(){for(var k=0;k<m.length;k++)d.activeTexture(d.TEXTURE0+v+k),d.bindTexture(d.TEXTURE_2D,g[k]);var w=u.getUniformLocation("u_atlas_".concat(i.name));w&&d.uniform1iv(w,ou(new Array(m.length||1)).map(function(E,_){return v+_}))},regenerate:function(){return lm(i,o)},getAttributeData:function(k,w){var E=k[i.imageAttribute];if(w==="__texture__"){var _=E?y[E]:void 0;if(_&&
typeof _.textureIndex=="number"){var T=m[_.textureIndex],A=T.width,D=T.height;return[_.x/A,_.y/D,_.size/A,_.size/D]}return[0,0,0,0]}if(w==="__textureIndex__"){var C;typeof E=="string"&&!y[E]&&l.registerImage(E);var L=E?y[E]:void 0;return(C=L?.textureIndex)!==null&&C!==void 0?C:0}return null},kill:function(){l.off(fs.NEW_TEXTURE_EVENT,x);for(var k=0,w=g;k<w.length;k++){var E=w[k];d.deleteTexture(E)}g=[]}}}})}var tE=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],ym=["ne","nw","se","sw"],pm=["alert","count","lock","text","icon"],nE={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},aE={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},rE=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,
vm=/^[a-z0-9][a-z0-9_-]{0,40}$/,bm=/^[a-z0-9][a-z0-9:_-]{0,80}$/,iE=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,oE=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,Ce=e=>e&&typeof e=="object"&&!Array.isArray(e),sE=/^(?:\/|\.\/|data:image\/)/i,ti=e=>typeof e=="string"&&sE.test(e)&&!/[\u0000-\u001f]/.test(e),lE=e=>e?.startsWith("custom:")&&vm.test(e.slice(7))?`custom/${e.slice(7)}`:bm.test(e||"")?e.replace(/:/g,"-"):null;function gs(e,t){if(!bm.test(e||"")||!rE.test(t||""))return null;let n=lE(e);if(!n)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(t)?t:`${t}.svg`;return`/explore/icons/${n}/${a}`}function ps(e,t){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return ti(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return ti(e)?{asset:e}:null;let n=e.
lastIndexOf("/"),a=n>0?e.slice(n+1):e;return n>0?{set:e.slice(0,n),name:a}:{set:t,name:a}}function cE(e,t,n){if(!vm.test(e))return n.push(`symbols.iconSets: bad set name ${e}`),null;if(!Ce(t))return n.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof t.license!="string"||!t.license.trim())return n.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof t.package=="string"?t.package.trim():null;if(a&&!iE.test(a))return n.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof t.dir=="string"?t.dir.replace(/^\/+|\/+$/g,""):"";return r&&!oE.test(r)?(n.push(`symbols.iconSets.${e}: bad folder path`),null):{license:t.license.trim(),name:t.name||e,url:t.source||null,attribution:t.attribution||null,
custom:!a,package:a,dir:r,suffix:typeof t.suffix=="string"?t.suffix:""}}function xm(e,t,n){if(!Ce(e)||e.enabled===!1)return null;let a={...nE};for(let[c,u]of Object.entries(Ce(e.iconSets)?e.iconSets:{})){let d=cE(c,u,t);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||t.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=Ce(e.status)?e.status:{},o={...aE};for(let[c,u]of Object.entries(Ce(i.colors)?i.colors:{})){let d=n(u);d?o[c]=d:t.push(`symbols.status.colors.${c}: invalid colour`)}let s=Ce(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:Ce(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,
defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:n(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:Ce(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:Ce(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:Ce(e.legend)?e.legend:{}}}function Sm(e,t,n){switch(e){case"frame":if(tE.includes(t)||Ce(t)&&typeof t.path=="string"&&t.path.length<4e3)return t;n(`unknown frame ${JSON.stringify(t)}`);return;case"frameDash":if(["solid","dashed"].includes(t))return t;n("frameDash must be solid or dashed");return;case"status":if(typeof t=="string"||Ce(t)&&typeof t.property==
"string")return t;n("status must be a key or {property}");return;case"glyph":if(t===null||typeof t=="string"||Ce(t)&&typeof t.property=="string")return t;n("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(t===null||ti(t)||Ce(t)&&typeof t.property=="string")return t;n("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(t))return t;n("imageFit must be cover or contain");return;case"sidc":if(typeof t=="string"||Ce(t)&&typeof t.property=="string")return t;n("sidc must be a code or {property}");return;case"corners":{if(!Ce(t)){n("corners must be an object");return}let a={};for(let[r,i]of Object.entries(t)){if(!ym.includes(r)){n(`unknown corner ${r}`);continue}if(i===null){a[r]=null;
continue}if(!Ce(i)||!pm.includes(i.kind)){n(`corner ${r}: kind must be one of ${pm.join(", ")}`);continue}a[r]=i}return a}}return t}var xt=(e,t)=>t==="id"?e.id:e.properties?.[t],mm=(e,t)=>(e||"{}").replace("{}",typeof t=="number"?Number.isInteger(t)?String(t):t.toFixed(1):String(t));function ni(e,t,n,a){let r=typeof t.status=="string"?t.status:Ce(t.status)?xt(e,t.status.property):n.statusProperty?xt(e,n.statusProperty):null,i=r!=null&&n.statusColors[r]||a,o=t.glyph;if(Ce(o)){let p=xt(e,o.property);o=Ce(o.map)?o.map[String(p)]??o.default??null:p??null}let s=ps(o??t.icon??null,n.defaultSet),l=s&&(s.asset?ti(s.asset):n.sets[s.set]&&gs(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=t.image;Ce(c)&&(c=xt(e,c.property)),c=ti(c)?c:null;let u=[];for(let p of ym){let g=t.corners?.[p];if(!g)continue;
let m=null;if(g.kind==="count"){let v=Number(g.property?xt(e,g.property):g.value);if(!Number.isFinite(v))continue;m=v>99?"99+":String(Math.round(v))}if(g.kind==="text"){let v=g.property?xt(e,g.property):g.text;if(v==null||v==="")continue;m=String(v).slice(0,4)}if(g.when&&!(xt(e,g.when.property)===g.when.value||String(xt(e,g.when.property))===String(g.when.value)))continue;let y=g.kind==="icon"?ps(g.icon,n.defaultSet):null;u.push({corner:p,kind:g.kind,text:m,color:g.color||(g.kind==="alert"?"#E5484D":g.kind==="lock"?"#3B4252":"#1F2937"),icon:y&&n.sets[y.set]&&gs(y.set,y.name)?`${y.set}/${y.name}`:null})}let d=t.sidc;Ce(d)?d=xt(e,d.property):d==null&&n.milsymbol&&(d=xt(e,n.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"compose\
d",frame:t.frame||"circle",fill:i,dash:t.frameDash==="dashed",glyph:l,glyphColor:n.glyphColor,image:c,imageFit:t.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:wm(f)}}function wm(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${uE(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(t=>`${t.corner}:${t.kind}:${t.text??""}:${t.color}:${t.icon||""}`)].join("|")}function uE(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function km(e,t){if(!e)return 0;let n=0;return e.fields.uid&&t<=e.fields.uid.maxRatio&&(n=1),e.fields.quantity?.property&&t<=e.fields.quantity.maxRatio&&(n=2),n}function Tm(e,t,n,a){if(!n||a===0)
return t;let r=[t],i=n.fields.uid;if(i&&a>=1){let s=xt(e,i.property);s!=null&&s!==""&&String(s)!==t&&r.push(`[${mm(i.format,s)}]`)}let o=n.fields.quantity;if(o?.property&&a>=2){let s=xt(e,o.property);s!=null&&s!==""&&r.push(mm(o.format,s))}return r.join("  ")}function Em(e,t,n,a){let r=ni(e,t,n,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:wm({...i,corners:[]})}}var _m=e=>{let t=/^#?([0-9a-f]{6})/i.exec(e||"");if(!t)return .5;let n=parseInt(t[1],16),a=[n>>16,n>>8&255,n&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},Za=new Map,cu=new Map;function uu(e){if(cu.has(e))return cu.get(e);let t=new Promise(n=>{let a=new Image;a.onload=()=>n(a),a.onerror=()=>n(null),a.src=e});return cu.set(e,t),t}function Am(e,t,n){let a=`${e}|${t}`;if(Za.has(a))return Za.get(a);let r=ps(e,n);if(r?.asset){let s=uu(r.asset);return Za.set(a,s),s}let i=r&&gs(r.set,r.name);if(!i)return Za.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=uu(i);return Za.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,t).replace(
/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return Za.set(a,o),o}function ms(e,t,n=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=n+r*2*Math.PI/e;r?a.lineTo(t*Math.cos(i),t*Math.sin(i)):a.moveTo(t*Math.cos(i),t*Math.sin(i))}return a.closePath(),a}function dE(e,t){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-t,-t).scale(2*t/100)),a}let n=new Path2D;switch(e){case"square":{let a=t*.86;return n.rect(-a,-a,2*a,2*a),n}case"rectangle":return n.
rect(-t,-t*.66,2*t,t*1.32),n;case"diamond":return ms(4,t*1.12);case"hexagon":return ms(6,t,0);case"octagon":return ms(8,t,Math.PI/8);case"triangle":return ms(3,t*1.15);case"shield":return n.moveTo(-t*.85,-t*.85),n.lineTo(t*.85,-t*.85),n.lineTo(t*.85,t*.1),n.quadraticCurveTo(t*.8,t*.75,0,t),n.quadraticCurveTo(-t*.8,t*.75,-t*.85,t*.1),n.closePath(),n;case"quatrefoil":{let a=t*.48,r=t*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[f,p]=d(l-Math.PI/4),[g,m]=d(l+Math.PI/4),y=Math.atan2(p-u,f-c),v=Math.atan2(m-u,g-c);s===0&&n.moveTo(f,p),n.arc(c,u,r,y,v<y?v+2*Math.PI:v,!1)}return n.closePath(),n}default:return n.arc(0,0,t,0,2*Math.PI),n}}var fE={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[
-1,1]},ys=class{constructor({size:t=96,defaultSet:n="lucide",onReady:a=()=>{}}={}){this.size=t,this.defaultSet=n,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:t,defaultSet:n}){t&&t!==this.size&&(this.size=t,this.cache.clear()),n&&(this.defaultSet=n)}get(t){let n=this.cache.get(t.key);if(n)return n.ready?n:null;let a={ready:!1};return this.cache.set(t.key,a),this.compose(t).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(t.key)}).catch(r=>{console.warn("symbol",t.key,r)}),null}async compose(t){let n=this.size,a=document.createElement("canvas");a.width=a.height=n;let r=a.getContext("2d");t.kind==="milsymbol"?await this.drawMil(r,t.sidc,n):await this.drawComposed(r,t,n);let i=document.createElement("canvas");i.width=i.height=n;let o=i.getContext(
"2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(t,n,a){let r=a*.34,i=Math.max(2,a*.045);t.save(),t.translate(a/2,a/2);let o=dE(n.frame,r);if(t.globalAlpha=n.dash?.7:1,t.fillStyle=n.fill,t.fill(o),t.globalAlpha=1,n.image){let s=await uu(n.image);if(s){t.save(),t.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=n.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,p=u*d;t.drawImage(s,-f/2,-p/2,f,p),t.restore()}}if(t.lineWidth=i,t.strokeStyle=n.dash?"#FFFFFF":_m(n.fill)>.45?"#111827":"#F4F6FA",t.lineJoin="round",n.dash&&t.setLineDash([a*.075,a*.05]),t.stroke(o),t.setLineDash([]),n.glyph){let s=n.glyphColor||(_m(n.fill)>
.45?"#111827":"#FFFFFF"),l=await Am(n.glyph,s,this.defaultSet);if(l){let c=r*1.05;t.drawImage(l,-c/2,-c/2,c,c)}}t.restore();for(let s of n.corners||[])await this.drawBadge(t,s,a)}async drawBadge(t,n,a){let[r,i]=fE[n.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;t.beginPath(),t.arc(s,l,o,0,2*Math.PI),t.fillStyle=n.color,t.fill(),t.lineWidth=Math.max(1.5,a*.025),t.strokeStyle="#FFFFFF",t.stroke();let c=n.kind==="alert"?"!":n.text;c&&(t.fillStyle="#FFFFFF",t.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,s,l+o*.06));let u=n.kind==="lock"?"lucide/lock":n.kind==="icon"?n.icon:null;if(u){let d=await Am(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;t.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(t,n,a){if(!this.ms){
let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(n,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);t.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var hE=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Em:ni,du=1,Cm=["circle","square","diamond","triangle","hexagon"],gE=new Set(["circle","square","diamond","triangle"]),Mm=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Lm=new Set(["color","width","dash","arrow","curvature","opacity","label"]),pE=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),mE=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),yE={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E\
3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},vE={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},ai={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},
bE=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xE=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,SE=e=>typeof e=="string"&&(bE.test(e)||xE.test(e)),ri=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function wE(e,t){let n=2166136261;for(let a=0;a<e.length;a++)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)%t}function Rm(e,{theme:t}={}){let n=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(b){n.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(n.push("style config must be an object"),a={}),a.version!==du&&n.push(`style config version ${a.version} is not ${du}; reading it as v${du}`);let r=t||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&n.push(`unknown theme ${a.theme}`),"light")),i=vE[r],o=yE[r],s={...ai.nodeDefaults,
...It(a.nodeDefaults)?a.nodeDefaults:{}},l={...ai.linkDefaults,...It(a.linkDefaults)?a.linkDefaults:{}};s.label={...ai.nodeDefaults.label,...It(s.label)?s.label:{}};let c=ii(a.background,r,n,"background")||i.background;Cm.includes(s.shape)||(n.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(It(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:wE(b,o.length)),o[u.get(b)%o.length]),f=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!It(x)||!It(x.apply)){n.push(`rule ${x?.id??b}: needs when/apply`);continue}let S=fu(x.when??{},n,x.id??b);if(!S)continue;let k=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),w=k==="link"?Lm:k==="node"?Mm:new Set([...Mm,...Lm]),E={};for(let[_,T]of Object.entries(x.apply)){
if(!w.has(_)){n.push(`rule ${x.id??b}: unknown channel ${_}`);continue}if(_==="color"||_==="borderColor"){let A=ii(T,r,n,`rule ${x.id??b} ${_}`);A&&(E[_]=A);continue}if(_==="shape"&&!Cm.includes(T)){n.push(`rule ${x.id??b}: unknown shape ${T}`);continue}if((_==="size"||_==="width")&&It(T)){let A=kE(T,n,x.id??b);A&&(E[_]=A);continue}if((_==="size"||_==="width"||_==="opacity"||_==="borderWidth")&&typeof T!="number"){n.push(`rule ${x.id??b}: ${_} must be a number or scale`);continue}if(_==="dash"&&!["solid","dashed","dotted"].includes(T)){n.push(`rule ${x.id??b}: unknown dash ${T}`);continue}if(pE.has(_)){let A=Sm(_,T,D=>n.push(`rule ${x.id??b}: ${D}`));A!==void 0&&(E[_]=A);continue}E[_]=T}f.push({id:x.id??`rule-${b}`,kind:k,when:S,apply:E,raw:x})}let p=(b,x)=>{for(let S of f)if(!(S.kind&&S.kind!==
b.kind)&&S.when(b)){for(let[k,w]of Object.entries(S.apply))x[k]=typeof w=="function"?w(b,x[k]):k==="corners"?{...x.corners||{},...w}:w;x._rules.push(S.id)}return x},g=xm(a.symbols,n,b=>ii(b,r,null));function m(b){let x={color:ii(s.color,r,null)||d(b.type),size:ri(s.size,6),shape:s.shape,opacity:ri(s.opacity,1),borderColor:s.borderColor,borderWidth:ri(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return p(b,x),x.renderShape=gE.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),g&&(x.symbol=hE(b,x,g,x.color)),x}function y(b){let x={color:ii(l.color,r,null)||i.link,width:ri(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:ri(l.opacity,.8),label:typeof l.label=="string"?l.label:
null,_rules:[]};return p(b,x)}function v(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,S)=>S[1]-x[1]||x[0].localeCompare(S[0])).map(([x,S])=>{let k=m({kind:"node",type:x,properties:{}});return{type:x,count:S,color:k.color,shape:k.shape,...k.symbol?{symbol:k.symbol}:{}}})}return{config:a,theme:r,symbols:g,colors:{...i,background:c},nodeStyle:m,linkStyle:y,legend:v,warnings:n,typeColor:d,settings:{...ai.lod,...It(a.lod)?a.lod:{},highlight:{...ai.highlight,...It(a.highlight)?a.highlight:{}}}}}var It=e=>e&&typeof e=="object"&&!Array.isArray(e);function ii(e,t,n,a){return e==null?null:(It(e)&&(e=e[t]??e.dark??e.light),SE(e)?e:(n?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function kE(e,t,n){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="str\
ing"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return t.push(`rule ${n}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?g=>Math.log10(Math.max(g,1e-9)):g=>g,f=d(s),p=d(l);return(g,m)=>{let y=Number(g.properties?.[a]);if(!Number.isFinite(y)||r==="log"&&y<=0)return m;let v=p===f?0:Math.max(0,Math.min(1,(d(y)-f)/(p-f)));return c+v*(u-c)}}function fu(e,t,n){if(!It(e))return t.push(`rule ${n}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"\
or":{if(!Array.isArray(i))return t.push(`rule ${n}: ${r} needs a list`),null;let o=i.map(s=>fu(s,t,n));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=fu(i,t,n);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!mE.has(o))return t.push(`rule ${n}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(
c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return t.push(`rule ${n}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var vs=class{constructor(t,{onNodeAdded:n=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=t,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:n,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(t,n=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of t.items)a.kind==="node"&&this.#t(a,n.get(a.id));for(let a of t.items)a.kind==="link"&&this.#e(a);this.deltaSeq=t.deltaCursor||0}applyDelta(t){if(t.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(t.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let n=globalThis.performance?.now?.()??Date.now();for(let a of t.upserts||[])a.kind===
"node"&&this.#t(a);for(let a of t.upserts||[])a.kind==="link"&&this.#e(a);for(let a of t.removes||[])this.#n(a);return this.deltaSeq=t.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(t.upserts?.length||0)+(t.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-n,{ok:!0}}addItems(t){for(let n of t)n.kind==="node"&&this.#t(n);for(let n of t)n.kind==="link"&&this.#e(n)}#t(t,n){let a=this.graph,r=a.hasNode(t.id);if(this.items.set(t.id,t),r)a.mergeNodeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);else{let i=n||(typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null);a.addNode(t.id,{item:t,type:t.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(t);let o=this.pendingLinks.get(t.id);if(o){this.pendingLinks.
delete(t.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(t){let n=this.graph;if(this.items.set(t.id,t),n.hasEdge(t.id)){let[a,r]=n.extremities(t.id);if(a===t.fromId&&r===t.toId){n.mergeEdgeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);return}n.dropEdge(t.id)}if(n.hasNode(t.fromId)&&n.hasNode(t.toId))n.addDirectedEdgeWithKey(t.id,t.fromId,t.toId,{item:t,type:t.type}),this.hooks.onItemChanged(t,!0);else for(let a of[t.fromId,t.toId])n.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(t.id))}#n(t){let n=this.graph,a=this.items.get(t);if(this.items.delete(t),n.hasNode(t)){for(let r of n.edges(t)){let i=this.items.get(r);if(n.dropEdge(r),i){let o=i.fromId===t?i.toId:i.fromId;for(let s of[t,o])this.pendingLinks.
has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(t).add(r)}}n.dropNode(t),this.hooks.onNodeRemoved(t)}else n.hasEdge(t)&&n.dropEdge(t);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(t)}};function hu(e,t){let n=new Set([t]),a=new Set;return e.hasNode(t)?(e.forEachEdge(t,(r,i,o,s)=>{a.add(r),n.add(o===t?s:o)}),{nodes:n,links:a}):{nodes:n,links:a}}var L_=Ne(mu(),1),R_=Ne(_s(),1);var py=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",dn=10;function ci(e="auto",t="force"){return py?t==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:t==="circular"?"slope":t==="hyperbolic"?"straight":"orthogonal"}function xu(e="auto",t="force"){if(t==="bundle")return!0;let n=ci(e,t);return n==="orthogonal"||n==="rounded"||t==="circular"||t==="hyperbolic"}function Cs(e,t,n){let a=t.x-e.x,r=t.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*n,y:e.y+r/i*n}}function Mn(e,t=0,n=null){if(n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.w)&&Number.isFinite(n.h))return n;let a=Math.max(0,t||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function la(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function ca(e,t){let n=la(e),a=t.x-n.x,r=t.y-n.y;return Math.
abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:n.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:n.y,side:a>=0?"e":"w"}}function Ms(e,t=dn){return e.side==="n"?{x:e.x,y:e.y-t}:e.side==="s"?{x:e.x,y:e.y+t}:e.side==="w"?{x:e.x-t,y:e.y}:{x:e.x+t,y:e.y}}function Ln(e){let t=[];for(let n of e){let a=t[t.length-1];if(a&&Math.hypot(a.x-n.x,a.y-n.y)<1e-6)continue;let r=t[t.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-n.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-n.y)<1e-6)){t[t.length-1]=n;continue}t.push(n)}return t}function my(e,t,n,a){return e.y+e.h+dn<=t.y?(e.y+e.h+t.y)/2:t.y+t.h+dn<=e.y?(t.y+t.h+e.y)/2:(n.y+a.y)/2}function yy(e,t,n,a){return e.x+e.w+dn<=t.x?(e.x+e.w+t.x)/2:t.x+t.w+dn<=e.x?(t.x+t.w+e.x)/2:(n.x+a.x)/2}function t_(e,t,{sourceRadius:n=0,targetRadius:a=0,
layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=Cs(e,t,n),l=Cs(t,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",f=Math.abs(d?u:c),p=Math.min(f*o,f*.35);if(d){let m=u>=0?1:-1;return[s,{x:s.x,y:s.y+m*p},{x:l.x,y:l.y-m*p},l]}let g=c>=0?1:-1;return[s,{x:s.x+g*p,y:s.y},{x:l.x-g*p,y:l.y},l]}function n_(e,t,n){let a=la(e),r=la(t);if(n){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?t.y:t.y+t.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?t.x:t.x+t.w,y:r.y,side:i?"w":"e"}}}function a_(e,t,n={}){let a=Mn(e,n.sourceRadius||0,n.sourceBox),r=Mn(t,n.targetRadius||0,n.targetBox),i=n.orientation!=="left"&&n.orientation!=="right",{a:o,b:s}=n_(a,r,
i),l=Ms(o),c=Ms(s);if(i){let d=my(a,r,l,c);return Ln([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=yy(a,r,l,c);return Ln([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function r_(e,t,n,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>vy(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(wt(t),wt(n)),l=Math.max(wt(t),wt(n)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(f=>({...f}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],y:u},!Su(d,a))return Ln(d)}return null}function i_(e,t,n={}){if(n.layoutKind==="hierarchy"||n.layoutKind==="force"){let d=Math.abs((e.y??0)-(t.y??0))<=Math.abs((e.x??0)-(t.x??0))*.2,f=a_(e,t,{...n,orientation:d?
"right":n.orientation||"down"}),p=(n.obstacles||[]).filter(y=>y&&y!==n.sourceBox&&y!==n.targetBox);if(!p.length||!Su(f,p))return f;let g=Mn(e,n.sourceRadius||0,n.sourceBox),m=Mn(t,n.targetRadius||0,n.targetBox);return Math.abs(wt(g)-wt(m))<=Math.max(g.h,m.h)*.75?o_(g,m,p)||f:r_(f,g,m,p)||f}let a=Mn(e,n.sourceRadius||0,n.sourceBox),r=Mn(t,n.targetRadius||0,n.targetBox),i=ca(a,la(r)),o=ca(r,la(a)),s=Ms(i),l=Ms(o),c=i.side==="n"||i.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=my(a,r,s,l);return Ln([i,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=yy(a,r,s,l);return Ln([i,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return Ln(c?[i,s,{x:s.x,y:l.y},l,o]:[i,s,{x:l.x,y:s.y},l,o])}function wt(e){return e.y+e.h/2}function gy(e){return e.x+e.w/2}function vy(e,t,n,a=3){let r=n.x-a,i=n.y-a,o=n.x+n.w+a,s=n.y+n.h+a;if(Math.abs(e.y-t.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,t.x);return Math.max(e.x,t.x)>r&&l<o}if(Math.abs(e.x-t.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,t.y);return Math.max(e.y,t.y)>i&&l<s}return!1}function Su(e,t){for(let n=1;n<e.length;n++)for(let a of t)if(vy(e[n-1],e[n],a))return!0;return!1}function o_(e,t,n){let a=[e,t,...n.filter(c=>Math.abs(wt(c)-wt(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-dn-6,i+dn+6,r-dn-18,i+dn+18],s=null,l=1/0;for(let c of o){let u={x:gy(e),y:c<wt(e)?e.y:e.y+e.h,side:c<wt(e)?"n":"s"},d={x:gy(t),y:c<wt(t)?t.y:t.y+t.h,side:c<wt(t)?"n":"s"},f=Ln([u,{x:u.x,y:c},{x:d.x,y:c},d]),p=n.filter(g=>Su(f,[g])).length;if(p<l&&(l=p,s=f),!p)return f}return s}function As(e,t,n){let a=(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y);return Math.abs(a)<1e-6?0:a>0?1:2}function wu(e,t,n,a){let r=As(e,t,n),i=As(e,t,a),o=As(n,a,e),s=As(n,a,t);if(!(r!==i&&o!==s))return null;let l=(e.x-t.x)*(n.y-a.y)-(e.y-t.y)*(n.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-n.x)*(n.y-a.y)-(e.y-n.y)*(n.x-a.x))/l,u=((e.x-n.x)*(e.y-t.y)-(e.y-n.y)*(e.x-t.x))/l,d={x:e.x+c*(t.x-e.x),y:e.y+c*(t.y-e.y)},f=3;return Math.hypot(d.x-e.x,d.y-e.y)<f||Math.hypot(d.x-t.x,d.y-t.y)<f||Math.hypot(d.x-n.x,d.y-n.y)<f||Math.hypot(d.x-a.x,d.y-a.y)<f?null:d}function s_(e,t,n,a){let r=Math.abs(e.y-t.y)<.8&&Math.abs(n.y-a.y)<.8&&Math.abs(e.y-n.y)<.8,i=Math.abs(e.x-t.x)<.8&&Math.abs(n.x-a.x)<.8&&Math.abs(e.x-n.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,t.x),Math.max(n.x,a.x))-Math.max(Math.min(e.x,t.x),Math.min(n.x,a.x))):Math.max(0,Math.min(Math.max(e.y,t.y),Math.max(n.y,a.y))-Math.
max(Math.min(e.y,t.y),Math.min(n.y,a.y)))}function l_(e,t){return e.source===t.source||e.source===t.target||e.target===t.source||e.target===t.target}function ku(e=[]){let t=0,n=0,a=0,r=0;for(let i=0;i<e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],f=s[c],p=l[u-1],g=l[u];if(s_(d,f,p,g)>6){l_(e[i],e[o])?r++:a++;continue}if(!wu(d,f,p,g))continue;t++;let v=Math.abs(Math.atan2(f.y-d.y,f.x-d.x)-Math.atan2(g.y-p.y,g.x-p.x))*180/Math.PI;Math.min(v%180,180-v%180)<75&&n++}}return{crossings:t,shallow:n,overlaps:a,sharedBuses:r}}function by(e=[],t=7){let n=e.map(()=>[]);if(!py)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=wu(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let f=u?i:o,p=u?s:l,g=u?a:r,m=f[p-1],y=f[p],v=Math.min(Math.abs(c.x-m.x),Math.abs(y.x-c.x)),b=Math.max(2.5,Math.min(t,v-.75));v<3||n[g].push({seg:p,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:n[r],hops:n[r].length}))}function xy(e=[]){return e.reduce((t,n)=>t+(n.jumps?.length||n.hops||0),0)}function c_(e=[]){let t=[];for(let n=0;n<e.length;n++)for(let a=n+1;a<e.length;a++){let r=e[n].points||[],i=e[a].points||
[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=wu(r[o-1],r[o],i[s-1],i[s]);l&&t.push(l)}}return t}function Sy(e=[],t=12){return c_(e).map(n=>({x:n.x-t,y:n.y-t,w:t*2,h:t*2}))}function Tu(e,t,n={}){let a=ci(n.routing,n.layoutKind);if(a==="orthogonal"||a==="rounded")return i_(e,t,n);if(a==="straight"){let r=Cs(e,t,n.sourceRadius||0),i=Cs(t,e,n.targetRadius||0);return[r,i]}return n.layoutKind==="circular"&&a==="slope"?u_(e,t,n):t_(e,t,n)}function u_(e,t,n={}){let a=Mn(e,n.sourceRadius||0,n.sourceBox),r=Mn(t,n.targetRadius||0,n.targetBox),i=ca(a,la(r)),o=ca(r,la(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,f=Math.min(90,d*.38),p={x:s-u/d*f,y:l+c/d*f},g={x:s+u/d*f,y:l-c/d*f},m=n.center||{x:(e.x+t.x)/2,y:(e.y+t.y)/2},y=Math.hypot(p.x-m.x,p.y-m.y)>=Math.
hypot(g.x-m.x,g.y-m.y)?p:g;return[i,y,o]}function wy(e,t,n="down"){let a=ci(e,t),r=n!=="left"&&n!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&t==="hierarchy"?r?"slopeDown":"slopeSide":null}var d_=["right","above","below","left"],ky=["above2","below2"];var Ty=[.5,.38,.62,.26,.74,.18,.82,.12,.88],Ey=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],My=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function ua(e,t){return Math.max(t,String(e||"").length*t*.72)}function f_(e,t,n=2){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function Ly(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function _y(e){return e+2+4}function Eu(e,t=e.fontSize||13,n=e.labelPosition||"right"){let a=ua(e.label,t),r=t+2,i=e.r||6,o=3;if(n==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(n==="above"||n==="above2"){let s=e.y-i-o-r-(n==="above2"?_y(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(n==="below"||n==="below2"){let s=e.y+i+o+(n==="below2"?_y(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return n==="over"?ht(e,t):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function Rs(e){return String(e.name||e.label||"")}function Ds(e){return e.type?String(e.type):""}function _u(e,t=e.fontSize||13){let n=Ds(e);if(!n)return!1;let a=ua(Rs(e),t);return ua(n,Math.max(11,t-1))<=Math.max(a,52)}function ht(e,t=e.fontSize||13){let n=Rs(e),a=Ds(e),r=Math.max(11,t-1),i=_u(
e,t),o=Math.max(34,ua(n,t),i?ua(a,r):0)+12,s=i?t+r+12:Math.max(24,t+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function h_(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]}function g_(e,t){let n=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);n.push(s),a+=s}let r=Math.max(0,Math.min(1,t))*(a||1);for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1){let s=e[o],l=e[o+1],c=n[o]?r/n[o]:0,u=l.x-s.x,d=l.y-s.y,f=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/f,ty:d/f}}r-=n[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function Ry(e,t=e.fontSize||11,n=null){let a=ua(e.label,t),r=t+2,i=n?n.x:(e.x1+e.x2)/2,o=n?n.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function p_(e){let t=[];for(let n=1;n<e.length;n++){
let a=e[n-1],r=e[n],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||t.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return t}function Ay(e,t,n,a,r,i){return{x:e.x+t*a-r/2,y:e.y+n*a-i/2,w:r,h:i}}function m_(e,t=e.fontSize||11){let n=ua(e.label,t),a=t+2,r=h_(e),i=[],o=p_(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,f=c/u,p=-f,g=d;for(let m of Ty){let y={x:s.a.x+l*m,y:s.a.y+c*m};for(let v of Ey)i.push(Ay(y,p,g,v,n,a))}}if(!i.length)for(let s of Ty){let l=g_(r,s),c=-l.ty,u=l.tx;for(let d of Ey)i.push(Ay(l,c,u,d,n,a))}return i}function ui(e,{wrong:t=My}={}){return t?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function Ls(e,t,n){for(let a of t)if(f_(e,a,n))return!0;return!1}function Cy(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...ky]:[...d_,...ky]}function y_(e,t){if(t)return{...ht(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let n=e.r||6;return{x:e.x-n,y:e.y-n,w:n*2,h:n*2,owner:e.id}}function Dy({nodes:e=[],edges:t=[],minFont:n=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=My}={}){if(l)return v_({nodes:e,edges:t,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let y of e)d.push(y_(y,o));for(let y of s)y&&Number.isFinite(y.x)&&d.push(y);let f=new Map,p=new Map,g=[...e].sort((y,v)=>(v.priority||0)-(y.priority||0)||String(y.id).localeCompare(String(v.id)));for(let y of g){let v=Math.max(n,
Number(y.fontSize)||13),b=c.has(y.id);if(o){let w=ht(y,v),E=!!(y.label||y.name);f.set(y.id,{show:E,fontSize:v,box:w,position:"over",block:w});continue}let x=d.filter(w=>w.owner!==y.id),S=null;for(let w of Cy(y)){let E=Eu(y,v,w);if(!Ls(E,x,a)){S={position:w,box:E};break}}if(!S){let w=Cy(y)[0]||"right";S={position:w,box:Eu(y,v,w)}}let k=!!y.label&&(b||!Ls(S.box,x,a));f.set(y.id,{show:k,fontSize:v,box:S.box,position:S.position}),k&&d.push(S.box)}if(o)for(let y of f.values())y.show&&d.push(y.box);let m=[...t].sort((y,v)=>String(y.label||"").length-String(v.label||"").length||Math.hypot(v.x2-v.x1,v.y2-v.y1)-Math.hypot(y.x2-y.x1,y.y2-y.y1)||String(y.id).localeCompare(String(v.id)));for(let y of m){let v=Math.max(n,Number(y.fontSize)||11),b=ui(y),x=u.has(y.id),S=m_(y,v),k=S[0]||Ry(y,v),w=!1;for(let T of S)
if(!Ls(T,d,a)){k=T,w=!0;break}let E=!Ls(k,s,a),_=!!y.label&&E&&(x||w);p.set(y.id,{show:_,fontSize:v,box:k,angle:b}),_&&d.push(k)}return{nodes:f,edges:p}}function v_({nodes:e=[],edges:t=[],blocks:n=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=n?ht(i,5):Eu(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:n?"over":"right"})}for(let i of t)r.set(i.id,{show:!1,fontSize:5,box:Ry(i,5),angle:ui(i,{wrong:!0})});return{nodes:a,edges:r}}var Iy=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",b_=.999;function x_(e){return{x:e.x,y:-e.y}}function S_(e,t){return{x:e.x*t.x-e.y*t.y,y:e.x*t.y+e.y*t.x}}function w_(e,t){let n=t.x*t.x+t.y*t.y;return n>1e-18?{x:(e.x*t.x+e.y*t.y)/n,y:(e.y*t.x-e.x*t.y)/n}:{x:0,y:0}}function di(e,t=b_){let n=Math.hypot(e.x,e.y);if(!(n>=t))return{x:e.x,y:e.y};let a=t/(n||1);return{x:e.x*a,y:e.y*a}}function Au(e,t){let n={x:e.x-t.x,y:e.y-t.y},a=S_(x_(t),e);return w_(n,{x:1-a.x,y:-a.y})}function k_(e,t,n){let a=di(t),r=di(n),i=Au(e,a);return di(Au(i,{x:-r.x,y:-r.y}))}function Py(e){let t=new Map;for(let[n,a]of e)t.set(n,{x:a.x,y:a.y});return t}function Ny(e,t,{wrong:n=Iy}={}){let a=e.get(t),r=Py(e);if(!a)return r;if(n){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,di(Au(o,a)));return r}function Fy(e,t,n,{wrong:a=Iy}={}){let r=e.get(t),i=Py(e);if(!r)return i;let o=di(n);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,k_(l,r,o));return i}var T_=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";function E_(e=42){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function __(e,t){let n=e.map(i=>i.id).sort(),a=new Map(n.map((i,o)=>[i,o])),r=n.map((i,o)=>new Set([o]));for(let i of t){let o=a.get(i.source),s=a.get(i.target);o==null||s==null||o===s||(r[o].add(s),r[s].add(o))}return{ids:n,sets:r}}function A_(e,t){let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let o of a)r.has(o)&&n++;let i=e.size+t.size-n;return i?1-n/i:0}function $y(e,t){let n=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a];return n}function zy(e){return Math.sqrt($y(e,e))||1}function Oy(e,t){let n=t.length,a=new Float64Array(n);for(let r=0;r<n;r++){let i=0,o=e[r];for(let s=0;s<
n;s++)i+=o[s]*t[s];a[r]=i}return a}function Gy(e,t,n=80){let a=t.length,r=Float64Array.from(t),i=zy(r);for(let s=0;s<a;s++)r[s]/=i;for(let s=0;s<n;s++){let l=Oy(e,r);i=zy(l);for(let c=0;c<a;c++)r[c]=l[c]/i}let o=Oy(e,r);return{vector:r,value:$y(r,o)}}function C_(e,t){let n=e.length;if(n===0)return[];if(n===1)return[{x:0,y:0}];let a=Array.from({length:n},(b,x)=>Float64Array.from(e[x],S=>S*S)),r=new Float64Array(n),i=0;for(let b=0;b<n;b++){let x=0;for(let S=0;S<n;S++)x+=a[b][S];r[b]=x/n,i+=x}i/=n*n;let o=Array.from({length:n},(b,x)=>{let S=new Float64Array(n);for(let k=0;k<n;k++)S[k]=-.5*(a[x][k]-r[x]-r[k]+i);return S}),s=E_(t),l=()=>Float64Array.from({length:n},()=>s()-.5),c=Gy(o,l()),u=Math.max(0,c.value);for(let b=0;b<n;b++)for(let x=0;x<n;x++)o[b][x]-=u*c.vector[b]*c.vector[x];let d=Gy(o,
l()),f=Math.max(0,d.value),p=Math.sqrt(u),g=Math.sqrt(f),m=[];for(let b=0;b<n;b++)m.push({x:c.vector[b]*p,y:d.vector[b]*g});let y=m.findIndex(b=>Math.abs(b.x)>1e-12);if(y>=0&&m[y].x<0)for(let b of m)b.x=-b.x;let v=m.findIndex(b=>Math.abs(b.y)>1e-12);if(v>=0&&m[v].y<0)for(let b of m)b.y=-b.y;return m}function Cu(e=[],t=[],{seed:n=1234,wrong:a=T_}={}){let r=new Map;if(!e.length)return r;let{ids:i,sets:o}=__(e,t);if(a)return i.forEach(u=>{let d=2166136261;for(let f=0;f<u.length;f++)d^=u.charCodeAt(f),d=Math.imul(d,16777619);r.set(u,{x:(d>>>0)%1e3,y:(d>>>8)%1e3})}),r;let s=i.length,l=Array.from({length:s},()=>new Float64Array(s));for(let u=0;u<s;u++)for(let d=u+1;d<s;d++){let f=A_(o[u],o[d]);l[u][d]=f,l[d][u]=f}let c=C_(l,n);return i.forEach((u,d)=>r.set(u,c[d])),r}function M_(e){let t=ht({x:0,
y:0,label:e.label||e.id,name:e.label||e.id,type:e.type||"",fontSize:13},13);return{w:t.w,h:t.h}}function Mu(e,t,n=new Set){let a=new Map(t.map(u=>[u.id,u])),r=new Map(t.map(u=>[u.id,M_(u)])),i=8,o=t.map(u=>u.id).filter(u=>e.has(u)&&!n.has(u)).sort((u,d)=>{let f=e.get(u),p=e.get(d);return f.y-p.y||f.x-p.x||u.localeCompare(d)}),s=[],l=(u,d)=>u.x<d.x+d.w+i&&u.x+u.w+i>d.x&&u.y<d.y+d.h+i&&u.y+u.h+i>d.y,c=(u,d)=>{let f=r.get(u);return{x:d.x-f.w/2,y:d.y-f.h/2,w:f.w,h:f.h}};for(let u of t.map(d=>d.id).sort())!n.has(u)||!e.has(u)||s.push(c(u,e.get(u)));for(let u of o){let d=e.get(u),f={x:d.x,y:d.y},p=f;if(s.some(g=>l(c(u,f),g))){let g=!1;for(let m=1;m<=80&&!g;m++){let y=m*14,v=Math.max(8,m*6);for(let b=0;b<v;b++){let x=2*Math.PI*b/v,S={x:f.x+Math.cos(x)*y,y:f.y+Math.sin(x)*y};if(!s.some(k=>l(c(u,S),
k))){p=S,g=!0;break}}}}e.set(u,p),s.push(c(u,p))}return e}function Lu(e,t=180){let n=[...e.keys()];if(n.length<2)return e;let a=[];for(let l=0;l<n.length;l++){let c=e.get(n[l]),u=1/0;for(let d=0;d<n.length;d++){if(l===d)continue;let f=e.get(n[d]);u=Math.min(u,Math.hypot(c.x-f.x,c.y-f.y))}u>1e-6&&a.push(u)}a.sort((l,c)=>l-c);let r=a.length?a[Math.floor(a.length*.5)]:0,i=0;for(let l of n){let c=e.get(l);i=Math.max(i,Math.hypot(c.x,c.y))}let o=r>1e-6?t/r:i>1e-9?t*Math.sqrt(n.length)/i:1,s=new Map;for(let[l,c]of e)s.set(l,{x:c.x*o,y:c.y*o});return s}var By=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var Ru={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},qI=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var Wy=typeof process<"u"&&process.env?.EMBEDDING_VIEW_IMPL==="wrong";function Uy({x0:e,x1:t,y0:n,y1:a,maxW:r,maxH:i,viewW:o,viewH:s,wrong:l=Wy}={}){if(l)return 1;let c=Math.max(1,t-e+r+24),u=Math.max(1,a-n+i+24);return Math.min(1,(o-16)/c,(s-16)/u)}function jy(e,t,n,a=Wy){let r=a?1:n;return{fontSize:Math.max(1,e*r),w:t.w*r,h:t.h*r}}var fi=typeof process<"u"&&process.env?.PROJECTION_IMPL==="wrong";function D_(e){let t=2166136261,n=String(e);for(let a=0;a<n.length;a++)t^=n.charCodeAt(a),t=Math.imul(t,16777619);return{x:(t>>>0)%1e3,y:(t>>>8)%1e3}}function I_(e=[],t=[],{seed:n=1234,wrong:a=fi}={}){if(a){let i=new Map;for(let o of e)i.set(o.id,D_(o.id));return i}let r=Lu(Cu(e,t,{seed:n}),24);return Mu(r,e),r}function P_(e,t=[],n={}){let a=Math.max(1,n.viewW||320),r=Math.max(1,n.viewH||240),i=n.pad??28,o=[],s=1/0,l=-1/0,c=1/0,u=-1/0;for(let v of t){let b=e.get(v.id);b&&(s=Math.min(s,b.x),l=Math.max(l,b.x),c=Math.min(c,b.y),u=Math.max(u,b.y),o.push({id:v.id,label:v.label||v.id,type:v.type||"",color:v.color||"#1F5FD1",x:b.x,y:b.y}))}if(!o.length)return[];let d=Math.max(1e-6,l-s),f=Math.max(1e-6,u-c),p=Math.min((a-i*2)/d,(r-i*
2)/f),g=(s+l)/2,m=(c+u)/2,y=o.length>80?3.5:o.length>48?4.5:6;return o.map(v=>({...v,sx:a/2+(v.x-g)*p,sy:r/2-(v.y-m)*p,r:y}))}function N_(e=[],t=[],n=fi){let a=new Set(t);return e.map(r=>({...r,selected:n?!1:a.has(r.id)}))}function Iu(e=[],t,n,a=fi){if(a)return null;let r=null,i=1/0;for(let o of e){let s=Math.hypot(o.sx-t,o.sy-n),l=Math.max(10,(o.r||6)+5);s<=l&&s<i&&(r=o,i=s)}return r}function Hy(e=[],t={},n=fi){if(n)return[];let a=Math.min(t.x0,t.x1),r=Math.max(t.x0,t.x1),i=Math.min(t.y0,t.y1),o=Math.max(t.y0,t.y1);return e.filter(s=>s.sx>=a&&s.sx<=r&&s.sy>=i&&s.sy<=o).map(s=>s.id)}function Du(e){return e>0&&e<=48}function F_(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y}function z_(e=[],{showAll:t=Du(e.length),hoveredId:n=null,viewW:a=320,viewH:r=240}={}){let i=[],o=[],s=[
...e].sort((l,c)=>Number(c.selected)-Number(l.selected)||(l.id===n?-1:c.id===n?1:0)||l.id.localeCompare(c.id));for(let l of s){let c=l.selected||l.id===n;if(!t&&!c)continue;let u=String(l.label||l.id),d=Math.min(140,Math.max(24,u.length*6.2)),f=14,p=[{x:l.sx+l.r+4,y:l.sy-f/2},{x:l.sx-l.r-4-d,y:l.sy-f/2},{x:l.sx-d/2,y:l.sy-l.r-4-f},{x:l.sx-d/2,y:l.sy+l.r+4},{x:l.sx+l.r+4,y:l.sy-f-2},{x:l.sx+l.r+4,y:l.sy+2},{x:l.sx-l.r-4-d,y:l.sy-f-2},{x:l.sx-l.r-4-d,y:l.sy+2},{x:l.sx+l.r+10,y:l.sy-f/2},{x:l.sx-l.r-10-d,y:l.sy-f/2}],g=null;for(let m of p){let y={...m,w:d,h:f};if(!(y.x<2||y.y<2||y.x+y.w>a-2||y.y+y.h>r-2)&&!(!c&&o.some(v=>F_(y,v)))){g=y;break}}!g&&c&&(g={x:Math.max(2,Math.min(a-d-2,l.sx+l.r+4)),y:Math.max(2,Math.min(r-f-2,l.sy-f/2)),w:d,h:f}),g&&(o.push(g),i.push({id:l.id,text:u,...g,selected:!!l.
selected,hovered:l.id===n}))}return i}function Vy(e=[],t=[],n={},{seed:a=1234,selectedIds:r=[],hoveredId:i=null,wrong:o=fi}={}){let s=I_(e,t,{seed:a,wrong:o}),l=P_(s,e,n),c=N_(l,r,o),u=z_(c,{showAll:Du(c.length),hoveredId:i,viewW:n.viewW,viewH:n.viewH});return{coords:s,points:c,labels:u,showAllLabels:Du(c.length)}}var Rn=e=>document.querySelector(e);function qy(e){let t=Rn("#view-projection"),n=Rn("#projection-canvas");if(t&&(t.onclick=()=>e.setProjectionOpen(!e.S.projectionOpen)),!n)return;let a=null,r=i=>{let o=n.getBoundingClientRect();return{x:i.clientX-o.left,y:i.clientY-o.top}};n.addEventListener("pointerdown",i=>{try{n.setPointerCapture(i.pointerId)}catch{}let o=r(i);a={x0:o.x,y0:o.y,x1:o.x,y1:o.y,additive:i.shiftKey||i.metaKey||i.ctrlKey,moved:!1}}),n.addEventListener("pointermove",i=>{let o=r(i);if(a){a.x1=o.x,a.y1=o.y,Math.hypot(a.x1-a.x0,a.y1-a.y0)>4&&(a.moved=!0),e.S.projectionBrush=a.moved?{...a}:null,e.renderProjectionView();return}let s=Iu(e.S.projectionModel?.points||[],o.x,o.y),l=s?.id||null;l!==e.S.projectionHover?(e.S.projectionHover=l,e.renderProjectionView()):Xy(e,s)}),n.addEventListener(
"pointerup",i=>{if(!a)return;let o=a;if(a=null,e.S.projectionBrush=null,o.moved){let s=Hy(e.S.projectionModel?.points||[],o);e.selectNodes(s,o.additive)}else{let s=Iu(e.S.projectionModel?.points||[],o.x0,o.y0);s?e.select(s.id,o.additive):o.additive||e.clearSelection()}e.renderProjectionView()}),n.addEventListener("pointerleave",()=>{a||e.S.projectionHover&&(e.S.projectionHover=null,e.renderProjectionView())}),window.addEventListener("resize",()=>{e.S.projectionOpen&&e.renderProjectionView()})}function Ky(e,t){e.S.projectionOpen=!!t;let n=Rn("#projection-view");n&&(n.hidden=!e.S.projectionOpen),document.body.classList.toggle("projection-open",e.S.projectionOpen),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.projectionOpen&&da(e)}function Xy(e,t){let n=Rn("#projection-readout");if(!n)return;
if(t){n.textContent=`${t.label} \xB7 ${t.type}`;return}let a=[...e.S.selected][0],r=a?e.S.projectionModel?.points.find(i=>i.id===a):null;if(r){n.textContent=`${r.label} \xB7 ${r.type}`;return}n.textContent=e.S.projectionModel?.showAllLabels?"Click or brush points":"Hover or select to read a label"}function da(e){let t=Rn("#projection-view"),n=Rn("#projection-canvas"),a=Rn("#projection-note");if(!t||!n||!e.S.projectionOpen)return;let r=Rn("#projection-plot")||n.parentElement,i=Math.max(160,r?.clientWidth||320),o=Math.max(160,r?.clientHeight||280),s=e.visibleProjectionNodes(),l=e.visibleProjectionLinks(),c=Vy(s,l,{viewW:i,viewH:o},{seed:e.S.layout.seed??1234,selectedIds:[...e.S.selected],hoveredId:e.S.projectionHover});e.S.projectionModel=c;let u=Math.max(1,window.devicePixelRatio||1);n.width=
Math.round(i*u),n.height=Math.round(o*u),n.style.width=`${i}px`,n.style.height=`${o}px`;let d=n.getContext("2d");d.setTransform(u,0,0,u,0,0);let f=e.S.style?.colors||{};d.fillStyle=f.background||"#F7F8FB",d.fillRect(0,0,i,o),d.strokeStyle=f.dim||"#E3E7EE",d.strokeRect(.5,.5,i-1,o-1);for(let m of c.points)d.beginPath(),d.arc(m.sx,m.sy,m.selected?m.r+1.5:m.r,0,Math.PI*2),d.fillStyle=m.color,d.fill(),d.lineWidth=m.selected?2.5:1,d.strokeStyle=m.selected?f.select||"#D97706":f.panel||"#FFFFFF",d.stroke();d.font="11px system-ui, sans-serif",d.textBaseline="middle";for(let m of c.labels)d.fillStyle=m.selected||m.hovered?f.select||"#92400E":f.text||"#111827",d.fillText(m.text,m.x,m.y+m.h/2);let p=e.S.projectionBrush;if(p){let m=Math.min(p.x0,p.x1),y=Math.min(p.y0,p.y1);d.strokeStyle=f.select||"#D9\
7706",d.fillStyle="rgba(217, 119, 6, 0.12)",d.setLineDash([5,4]),d.strokeRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.fillRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.setLineDash([])}if(a){let m=c.showAllLabels?"":" \xB7 labels on hover or selection";a.textContent=`${c.points.length} nodes \xB7 embedding scatter${m}`}let g=e.S.projectionHover?c.points.find(m=>m.id===e.S.projectionHover):null;Xy(e,g)}var Yy=Ne(_s(),1),Nu=typeof process<"u"&&process.env?.MATRIX_IMPL==="wrong";function O_(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Fu=["default","community","degree","type"],Pu=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function zu(e=[]){return e.some(t=>t&&t.directed!==!1)}function G_(e=[],t=[]){let n=Object.fromEntries(e.map(a=>[a.id,0]));for(let a of t)!(a.source in n)||!(a.target in n)||(n[a.source]+=1,a.target!==a.source&&(n[a.target]+=1));return n}function fa(e=[],t=[],n=1){let a=new ue({type:"undirected"});for(let r of e)a.addNode(r.id);for(let r of t)r.source===r.target||!a.hasNode(r.source)||!a.hasNode(
r.target)||a.hasEdge(r.source,r.target)||a.addEdge(r.source,r.target);return a.size?(0,Yy.default)(a,{rng:O_(n)}):Object.fromEntries(e.map(r=>[r.id,0]))}function Zy(e=[],t=[],n="default",{communities:a=null,seed:r=1}={}){let i=e.map(l=>({...l}));if(Nu||!Fu.includes(n)||n==="default")return i;let o=G_(i,t);if(n==="degree")return i.sort((l,c)=>o[c.id]-o[l.id]||Pu(l,c));if(n==="type")return i.sort((l,c)=>String(l.type||"").localeCompare(String(c.type||""))||Pu(l,c));let s=a||fa(i,t,r);return i.sort((l,c)=>{let u=s[l.id]??Number.POSITIVE_INFINITY,d=s[c.id]??Number.POSITIVE_INFINITY;return u-d||o[c.id]-o[l.id]||Pu(l,c)})}function $_(){return{links:[],directedOut:!1,directedIn:!1,undirected:!1,loop:!1}}function B_(e){return e.links.length?e.loop?"loop":e.undirected||e.directedOut&&e.directedIn?"\
both":e.directedOut?"out":e.directedIn?"in":"both":""}function Jy(e=[],t=[],{directed:n=zu(t)}={}){let a=e.map(s=>s.id),r=new Map(a.map((s,l)=>[s,l])),i=a.length,o=Array.from({length:i},()=>Array.from({length:i},$_));for(let s of t){let l=r.get(s.source),c=r.get(s.target);if(l==null||c==null)continue;let u=n&&s.directed!==!1,d={id:s.id,source:s.source,target:s.target,type:s.type||"",directed:u};if(l===c){o[l][c].links.push(d),o[l][c].loop=!0,u?o[l][c].directedOut=!0:o[l][c].undirected=!0;continue}o[l][c].links.push(d),u?o[l][c].directedOut=!0:(o[l][c].undirected=!0,o[c][l].links.push(d),o[c][l].undirected=!0)}if(n)for(let s=0;s<i;s++)for(let l=0;l<i;l++)s!==l&&o[l][s].directedOut&&(o[s][l].directedIn=!0);return{directed:n,order:a,nodes:e,index:r,cells:o,markAt(s,l){return B_(o[s][l])}}}function Qy(e,t=[],n=[]){
let a=new Set(t),r=new Set(n),i=e.order.length,o=Array(i).fill(!1),s=Array(i).fill(!1),l=Array.from({length:i},()=>Array(i).fill(!1));if(Nu)return{rows:o,cols:s,cells:l};for(let c=0;c<i;c++)a.has(e.order[c])&&(o[c]=!0,s[c]=!0);for(let c=0;c<i;c++)for(let u=0;u<i;u++){let d=e.cells[c][u];if(!d.links.length)continue;let f=d.links.some(g=>r.has(g.id)),p=a.has(e.order[c])||a.has(e.order[u]);(f||p)&&(l[c][u]=!0)}return{rows:o,cols:s,cells:l}}function ev(e,t){if(Nu||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="row"||t.kind==="column"){let n=e.order[t.kind==="row"?t.row:t.col];return n?{kind:"node",nodeIds:[n],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}if(t.kind==="cell"){let n=e.cells[t.row]?.[t.col];if(!n)return{kind:"none",nodeIds:[],linkIds:[]};if(n.links.length)return{kind:"\
link",nodeIds:[],linkIds:n.links.map(o=>o.id)};let a=e.order[t.row],r=e.order[t.col];return{kind:"node",nodeIds:a===r?[a]:[a,r].filter(Boolean),linkIds:[]}}return{kind:"none",nodeIds:[],linkIds:[]}}function Ou(e){return e>0&&e<=48}var Kt=typeof process<"u"&&process.env?.FLOW_IMPL==="wrong",Ps=["type","community","property"],tv=["weight","qty","quantity","stock","count","value","amount","cost"],nv=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function Gu(e){let t=Number(e);return Number.isFinite(t)?t:null}function av(e){return e?.properties&&typeof e.properties=="object"?e.properties:{}}function $u(e=[]){let t=new Set;for(let n of e){let a=av(n);for(let[r,i]of Object.entries(a))Gu(i)!=null&&t.add(r);for(let r of tv)Gu(n?.[r])!=null&&t.add(r)}return[...t].sort((n,a)=>n.localeCompare(a))}function Bu(e=[],t="auto"){if(Kt||t==="count"||t==="")return null;let n=$u(e);if(t&&t!=="auto")return n.includes(t)?t:n[0]||null;for(let a of tv)if(n.includes(a))return a;return n[0]||
null}function Ns(e,t){if(Kt||!t)return 1;let n=av(e)[t]??e?.[t],a=Gu(n);return a!=null&&a>0?a:1}function Is(e,t="type",{communities:n=null,property:a=""}={}){if(Kt)return"all";if(t==="community"){let r=n?.[e.id];return r==null?"none":String(r)}if(t==="property"){let r=e?.properties&&typeof e.properties=="object"?e.properties:{},i=a?r[a]??e?.[a]:null;return i==null||i===""?"(none)":String(i)}return String(e?.type||e?.kind||"(none)")}function rv(e=[]){let t=new Set;for(let n of e){let a=n?.properties&&typeof n.properties=="object"?n.properties:{};for(let[r,i]of Object.entries(a))i!=null&&typeof i!="object"&&t.add(r)}return[...t].sort((n,a)=>n.localeCompare(a))}function W_(e,t){let n=0,a=[],r=new Set,i=new Map,o=new Map,s=[],l=c=>{i.set(c,n),o.set(c,n),n+=1,a.push(c),r.add(c);for(let u of t.get(
c)||[])i.has(u)?r.has(u)&&o.set(c,Math.min(o.get(c),i.get(u))):(l(u),o.set(c,Math.min(o.get(c),o.get(u))));if(o.get(c)===i.get(c)){let u=[],d;do d=a.pop(),r.delete(d),u.push(d);while(d!==c);s.push(u)}};for(let c of e)i.has(c)||l(c);return s}function U_(e,t){if(Kt)return Object.fromEntries(e.map(d=>[d,0]));let n=new Map(e.map(d=>[d,[]]));for(let d of t)!n.has(d.from)||!n.has(d.to)||d.from===d.to||n.get(d.from).push(d.to);let a=W_(e,n),r=new Map;a.forEach((d,f)=>{for(let p of d)r.set(p,f)});let i=new Map(a.map((d,f)=>[f,new Set])),o=new Map(a.map((d,f)=>[f,0]));for(let d of t){let f=r.get(d.from),p=r.get(d.to);f==null||p==null||f===p||i.get(f).has(p)||(i.get(f).add(p),o.set(p,o.get(p)+1))}let s=new Map(a.map((d,f)=>[f,0])),l=[...o].filter(([,d])=>d===0).map(([d])=>d),c=new Set(l);for(;l.length;){
let d=l.shift();for(let f of i.get(d))s.set(f,Math.max(s.get(f),s.get(d)+1)),o.set(f,o.get(f)-1),o.get(f)===0&&!c.has(f)&&(c.add(f),l.push(f))}let u={};for(let d of e)u[d]=s.get(r.get(d))??0;return u}function j_(e,t,n,a,r){let i=(e+n)/2,o=1-r,s=o*o*o*e+3*o*o*r*i+3*o*r*r*i+r*r*r*n,l=o*o*o*t+3*o*o*r*t+3*o*r*r*a+r*r*r*a;return{x:s,y:l}}function H_(e,t,n){let a=1/0;for(let r=0;r<=24;r++){let i=e.sameLayer?V_(e,r/24):j_(e.x0,e.y0,e.x1,e.y1,r/24);a=Math.min(a,Math.hypot(i.x-t,i.y-n))}return a}function V_(e,t){let n=e.x0+e.arc,a=(e.y0+e.y1)/2,r=Math.max(8,e.arc),i=Math.max(6,Math.abs(e.y1-e.y0)/2+e.thickness/2),o=-Math.PI/2+t*Math.PI;return{x:n+Math.cos(o)*r*.15+r*.85,y:a+Math.sin(o)*i}}function iv(e=[],t=[],{grouping:n="type",property:a="",weightProperty:r="auto",communities:i=null,seed:o=1}={}){
let s=Ps.includes(n)?n:"type",l=s==="community"?i||fa(e,t,o):null,c=Bu(t,r),u=new Map,d=new Map;for(let T of e){let A=Is(T,s,{communities:l,property:a});u.has(A)||u.set(A,[]),u.get(A).push(T),d.set(T.id,T)}for(let T of u.values())T.sort(nv);let f=[];for(let T of t)!d.has(T.source)||!d.has(T.target)||f.push({...T,weight:Ns(T,c)});let p=[],g=new Map;for(let T of f){let A=Is(d.get(T.source),s,{communities:l,property:a}),D=Is(d.get(T.target),s,{communities:l,property:a}),C=`${A}\0${D}`;g.set(C,(g.get(C)||0)+T.weight)}for(let[T,A]of g){let[D,C]=T.split("\0");p.push({from:D,to:C,weight:A})}let m=[...u.keys()],y=U_(m,p),v=m.map(T=>({id:T,label:s==="community"?`Community ${T}`:T,rank:y[T]??0,nodeIds:u.get(T).map(A=>A.id)})).sort((T,A)=>T.rank-A.rank||T.label.localeCompare(A.label));v.forEach((T,A)=>{
T.index=A});let b=new Map;for(let T of v)for(let A of T.nodeIds)b.set(A,T.index);let x=Object.fromEntries(e.map(T=>[T.id,0])),S=Object.fromEntries(e.map(T=>[T.id,0]));for(let T of f)S[T.source]+=T.weight,x[T.target]+=T.weight;let k=[],w=0,E=0,_=0;for(let T of f){if(Kt&&(b.get(T.source)===b.get(T.target)||b.get(T.source)>b.get(T.target)))continue;let A=b.get(T.source),D=b.get(T.target),C=A===D,L=!C&&A>D;C?w+=1:L?E+=1:_+=1,k.push({id:T.id,source:T.source,target:T.target,type:T.type||"",weight:T.weight,fromCol:A,toCol:D,sameLayer:C,reverse:L,directed:T.directed!==!1})}return{grouping:s,property:a,weightProperty:c,weightLabel:c||"link count",columns:v,nodes:e.map(T=>({...T,group:Is(T,s,{communities:l,property:a}),column:b.get(T.id),value:Math.max(x[T.id]||0,S[T.id]||0,1),inWeight:x[T.id]||0,outWeight:S[T.
id]||0})),bands:k,links:f,stats:{nodes:e.length,links:f.length,columns:v.length,sameLayer:w,reverse:E,forward:_,totalWeight:f.reduce((T,A)=>T+A.weight,0)},note:q_(w,E)}}function q_(e,t){let n=[];return t&&n.push(`${t} reverse band${t===1?"":"s"} from cycles (drawn dashed)`),e&&n.push(`${e} same-layer link${e===1?"":"s"} drawn as side arcs`),n.length?`${n.join(". ")}. Cycles are condensed into strongly connected components before ranking so a loop cannot break the columns.`:"Layers ranked left to right by flow. Cycles are condensed before ranking."}function ov(e,t={}){let n=Math.max(280,t.viewW||520),a=Math.max(180,t.viewH||320),r=72,i=28,o=16,s=e.columns||[],l=Math.max(1,s.length),c=16,u=n-r*2,d=l===1?0:(u-c)/(l-1),f=4,p=[],g=new Map;s.forEach((b,x)=>{let S=e.nodes.filter(T=>T.column===b.index).
sort(nv),k=S.reduce((T,A)=>T+A.value,0)||1,w=Math.max(24,a-i-o-f*Math.max(0,S.length-1)),E=i,_=r+x*d;b.x=_,b.y=i,b.w=c,b.h=a-i-o;for(let T of S){let A=Math.max(6,T.value/k*w),D={id:T.id,label:T.label||T.id,type:T.type||"",group:T.group,column:b.index,x:_,y:E,w:c,h:A,value:T.value,color:T.color||"#1F5FD1"};p.push(D),g.set(T.id,D),E+=A+f}});let m=Math.max(1,...e.bands.map(b=>b.weight)),y=18,v=e.bands.map(b=>{let x=g.get(b.source),S=g.get(b.target),k=Math.max(1.5,b.weight/m*y);if(!x||!S)return{...b,thickness:k,x0:0,y0:0,x1:0,y1:0};if(b.sameLayer)return{...b,thickness:k,x0:x.x+x.w,y0:x.y+x.h/2,x1:S.x+S.w,y1:S.y+S.h/2,arc:18+k};let w=x.column<=S.column;return{...b,thickness:k,x0:w?x.x+x.w:x.x,y0:x.y+x.h/2,x1:w?S.x:S.x+S.w,y1:S.y+S.h/2}});return{viewW:n,viewH:a,columns:s,blocks:p,bands:v,blockById:g,
maxWeight:m}}function sv(e,t=[],n=[]){let a=new Set(t),r=new Set(n),i=(e?.blocks||[]).map(l=>({...l,selected:Kt?!1:a.has(l.id)})),o=(e?.bands||[]).map(l=>({...l,selected:Kt?!1:r.has(l.id)||a.has(l.source)||a.has(l.target)})),s=(e?.columns||[]).map(l=>({...l,selected:Kt?!1:l.nodeIds.some(c=>a.has(c))}));return{blocks:i,bands:o,columns:s}}function lv(e,t){if(Kt||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="block")return t.id?{kind:"node",nodeIds:[t.id],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="column"){let n=e.columns.find(a=>a.id===t.id||a.index===t.index);return n?{kind:"node",nodeIds:[...n.nodeIds],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}return t.kind==="band"?t.id?{kind:"link",nodeIds:[],linkIds:[t.id]}:{kind:"none",nodeIds:[],linkIds:[]}:{kind:"\
none",nodeIds:[],linkIds:[]}}function Wu(e,t,n){if(Kt||!e)return null;for(let i of e.columns||[])if(t>=i.x-4&&t<=i.x+i.w+4&&n>=4&&n<=24)return{kind:"column",id:i.id,index:i.index};for(let i of e.blocks||[])if(t>=i.x&&t<=i.x+i.w&&n>=i.y&&n<=i.y+i.h)return{kind:"block",id:i.id};let a=null,r=1/0;for(let i of e.bands||[]){let o=H_(i,t,n);o<=i.thickness/2+3&&o<r&&(r=o,a={kind:"band",id:i.id})}return a}function Uu(e){return e>0&&e<=48}var K_=typeof process<"u"&&process.env?.FLOW_IMPL==="wrong",uv="independent-cascade",Fs=1,X_=.45,ju=[.5,1,2,4],zs="Independent cascade from the selected nodes. Each newly reached node tries each unused neighbour once. Probability is link weight over the largest visible weight, or 0.45 when links have no weight property. The seed keeps a run repeatable.";function Y_(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Hu(e){let t=Number(e);return ju.includes(t)?t:1}function Vu(e=1){return Math.round(800/Hu(e))}function Z_(e,t){let n=new Set(e.map(r=>r.id)),a=new Map(e.map(r=>[r.id,[]]));for(let r of t)!n.has(r.source)||!n.has(r.target)||r.source===r.target||(a.get(r.source).push(
r),r.directed===!1&&a.get(r.target).push({...r,source:r.target,target:r.source}));return a}function dv(e=[],t=[],{seeds:n=[],seed:a=Fs,weightProperty:r="auto",maxSteps:i=32}={}){let o=new Set(e.map(b=>b.id)),s=[...new Set(n.map(String))].filter(b=>o.has(b)).sort(),l=Bu(t,r),c=t.map(b=>Ns(b,l)),u=Math.max(1,...c,1),d=Object.fromEntries(e.map(b=>[b.id,null])),f=Object.fromEntries(e.map(b=>[b.id,0])),p=[];if(!s.length)return J_({seed:a,weightProp:l,message:"Select one or more nodes to start diffusion."});for(let b of s)d[b]=0,f[b]=1;if(p.push(s.length),K_)return cv({nodes:e,stepReached:d,probability:f,reachedPerStep:p,seed:a,weightProp:l,start:s});let g=Z_(e,t),m=Y_(a),y=[...s],v=0;for(;y.length&&v<i;){v+=1;let b=[],x=[];for(let w of y)for(let E of g.get(w)||[]){if(d[E.target]!=null)continue;
let _=Ns(E,l),T=l?Math.min(1,Math.max(.05,_/u)):X_;x.push({target:E.target,p:T,from:w,linkId:E.id})}x.sort((w,E)=>w.target.localeCompare(E.target)||w.from.localeCompare(E.from)||String(w.linkId).localeCompare(String(E.linkId)));let S=new Set;for(let w of x){if(d[w.target]!=null)continue;let E=`${w.from}\0${w.target}\0${w.linkId}`;if(S.has(E))continue;S.add(E);let _=m();f[w.target]=Math.max(f[w.target],w.p),_<=w.p&&(d[w.target]=v,b.push(w.target))}let k=[...new Set(b)].sort();if(!k.length)break;p.push(k.length),y=k}return cv({nodes:e,stepReached:d,probability:f,reachedPerStep:p,seed:a,weightProp:l,start:s})}function J_({seed:e,weightProp:t,message:n}){return{model:uv,seed:e,weightProperty:t,seeds:[],stepReached:{},probability:{},reachedPerStep:[],steps:0,totalReached:0,currentStep:0,message:n,
doc:zs}}function cv({nodes:e,stepReached:t,probability:n,reachedPerStep:a,seed:r,weightProp:i,start:o}){let s=e.filter(c=>t[c.id]!=null),l=a.length?a.length-1:0;return{model:uv,seed:r,weightProperty:i,seeds:o,stepReached:t,probability:n,reachedPerStep:a,steps:l,totalReached:s.length,currentStep:l,message:null,doc:zs}}function Q_(e){let t=["#1F5FD1","#0F766E","#CA8A04","#C2410C","#7C3AED","#BE185D","#0369A1","#4D7C0F"];return e==null||e<0?null:t[e%t.length]}function fv(e,t=0){let n={};if(!e?.stepReached)return n;for(let[a,r]of Object.entries(e.stepReached))r==null||r>t||(n[a]=Q_(r));return n}function hv(e,t=e?.currentStep??0){if(!e||e.message)return{steps:0,reachedPerStep:[],totalReached:0,currentStep:0,text:e?.message||"Diffusion has not been run."};let n=Math.max(0,Math.min(t,e.steps)),a=e.
reachedPerStep.slice(0,n+1),r=a.reduce((o,s)=>o+s,0),i=a.map((o,s)=>`${s}:${o}`).join(" \xB7 ");return{steps:e.steps,reachedPerStep:a,totalReached:r,currentStep:n,text:`Step ${n} of ${e.steps} \xB7 reached ${r} \xB7 per step ${i||"0"}`}}function hi(e,t,n){return Math.max(0,Math.min(n,e+t))}var de=e=>document.querySelector(e);function mv(e){let t=[];return e.graph.forEachNode((n,a)=>{if(e.renderer?.getNodeState(n)?.isHidden)return;let r=a.item||{};t.push({id:n,label:a.label||r.label||n,type:a.nodeType||r.type||"",color:a.color||"#1F5FD1",properties:r.properties||{}})}),t}function yv(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{if(e.renderer?.getEdgeState(n)?.isHidden||e.renderer?.getNodeState(r)?.isHidden||e.renderer?.getNodeState(i)?.isHidden)return;let o=a.item||{};t.push({id:n,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1,properties:o.properties||{}})}),t}function gv(e,t,n,a){if(!e)return;let r=a?[`<option value="">${a}</option>`]:[];for(let i of t)r.push(`<option value="${pv(i)}">${pv(i)}</option>`);e.innerHTML=r.join(""),[...e.options].some(
i=>i.value===n)&&(e.value=n)}var pv=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function eA(e){e.S.matrixOpen&&e.setMatrixOpen?.(!1),e.S.projectionOpen&&e.setProjectionOpen?.(!1),e.S.eventsOpen&&e.setEventsOpen?.(!1),e.S.historyOpen&&e.setHistoryOpen?.(!1)}function Qa(e,t){e.S.flowOpen=!!t;let n=de("#flow-view");n&&(n.hidden=!e.S.flowOpen),document.body.classList.toggle("flow-open",e.S.flowOpen),e.S.flowOpen&&eA(e),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.flowOpen&&fn(e)}function tA(e,t,n){if(e.beginPath(),t.sameLayer){let a=t.x0+(t.arc||18),r=(t.y0+t.y1)/2,i=Math.max(6,Math.abs(t.y1-t.y0)/2+t.thickness/2);e.ellipse(a,r,Math.max(8,(t.arc||18)*.7),i,0,-Math.PI/2,Math.PI/2)}else{let a=(t.x0+t.x1)/2;e.moveTo(t.x0,t.y0),e.
bezierCurveTo(a,t.y0,a,t.y1,t.x1,t.y1)}e.strokeStyle=n?"#D97706":t.reverse?"rgba(124, 58, 237, 0.45)":"rgba(31, 95, 209, 0.38)",e.lineWidth=t.thickness,e.lineCap="butt",t.reverse&&e.setLineDash([5,4]),e.stroke(),e.setLineDash([])}function fn(e){let t=de("#flow-view"),n=de("#flow-canvas"),a=de("#flow-note"),r=de("#flow-readout");if(!t||!n||!e.S.flowOpen)return;let i=de("#flow-plot")||n.parentElement,o=Math.max(240,i?.clientWidth||520),s=Math.max(180,i?.clientHeight||280),l=mv(e),c=yv(e),u=Ps.includes(e.S.flowGrouping)?e.S.flowGrouping:"type",d=u==="community"?fa(l,c,e.S.layout?.seed??1):null,f=iv(l,c,{grouping:u,property:e.S.flowProperty||"",weightProperty:e.S.flowWeight||"auto",communities:d,seed:e.S.layout?.seed??1}),p=ov(f,{viewW:o,viewH:s}),g=sv(p,[...e.S.selected],[...e.S.selectedLinks||
[]]);e.S.flowModel=f,e.S.flowLayout={...p,blocks:g.blocks,bands:g.bands,columns:g.columns};let m=de("#flow-grouping");m&&m.value!==u&&(m.value=u),gv(de("#flow-property"),rv(l),e.S.flowProperty||"","property"),gv(de("#flow-weight"),["auto","count",...$u(c)],e.S.flowWeight||"auto");let y=de("#flow-property-wrap");y&&(y.hidden=u!=="property");let v=Math.max(1,window.devicePixelRatio||1);n.width=Math.round(o*v),n.height=Math.round(s*v),n.style.width=`${o}px`,n.style.height=`${s}px`;let b=n.getContext("2d");b.setTransform(v,0,0,v,0,0);let x=e.S.style?.colors||{};b.fillStyle=x.background||"#F7F8FB",b.fillRect(0,0,o,s);for(let w of g.bands)tA(b,w,w.selected);for(let w of g.blocks)b.fillStyle=w.selected?"#D97706":w.color,b.fillRect(w.x,w.y,w.w,w.h),b.strokeStyle=w.selected?"#92400E":x.panel||"#FFF\
FFF",b.strokeRect(w.x+.5,w.y+.5,w.w-1,w.h-1);b.font="11px system-ui, sans-serif",b.textBaseline="middle";let S=Uu(l.length),k=Math.max(0,g.columns.length-1);for(let w of g.columns){b.fillStyle=w.selected?"#92400E":x.text||"#111827";let E=w.label.length>11?`${w.label.slice(0,10)}\u2026`:w.label;b.fillText(E,Math.max(4,w.x-2),14)}for(let w of g.blocks){if(w.h<11)continue;let E=w.selected,_=w.column===0||w.column===k;if(!E&&!_&&!S||!E&&!_)continue;b.fillStyle=E?"#92400E":x.text||"#111827";let T=w.label.length>12?`${w.label.slice(0,11)}\u2026`:w.label;w.column===0?(b.textAlign="right",b.fillText(T,w.x-4,w.y+w.h/2),b.textAlign="left"):b.fillText(T,w.x+w.w+4,w.y+w.h/2)}if(a){let w=S?"":" \xB7 labels on hover or selection";a.textContent=`${f.stats.nodes} nodes \xB7 ${f.stats.links} links \xB7 ${f.
stats.columns} layers by ${u} \xB7 weight ${f.weightLabel}${w}. ${f.note}`}r&&!r.dataset.hold&&(r.textContent=S?"Click a block, band or layer name":"Hover or select to read a label"),ha(e)}function qu(e,t){let n=de("#flow-readout"),a=e.S.flowLayout;if(!n||!a)return;if(!t){n.textContent=Uu(a.blocks.length)?"Click a block, band or layer name":"Hover or select to read a label";return}if(t.kind==="block"){let i=a.blocks.find(o=>o.id===t.id);n.textContent=i?`${i.label} \xB7 ${i.type} \xB7 flow ${i.value}`:"";return}if(t.kind==="column"){let i=a.columns.find(o=>o.id===t.id);n.textContent=i?`${i.label} \xB7 ${i.nodeIds.length} nodes`:"";return}let r=a.bands.find(i=>i.id===t.id);r&&(n.textContent=`${r.source} \u2192 ${r.target} \xB7 ${r.type||"link"} \xB7 weight ${r.weight}${r.reverse?" \xB7 reverse":
""}${r.sameLayer?" \xB7 same layer":""}`)}function vv(e){let t={};e.graph.forEachNode((n,a)=>{t[n]={x:a.x,y:a.y}}),e.S.diffusionHeld=t}function bv(e){let t=e.S.diffusionHeld||{};for(let[n,a]of Object.entries(t))e.graph.hasNode(n)&&(!Number.isFinite(a.x)||!Number.isFinite(a.y)||e.graph.mergeNodeAttributes(n,{x:a.x,y:a.y}))}function gi(e){let t=e.S.diffusion,n=e.S.diffusionStep??0;e.S.diffusionColors=t?fv(t,n):null,vv(e),e.restyleAll?.(),bv(e),e.renderer?.refresh?.()}function Dn(e){e.S.diffusionTimer&&(clearTimeout(e.S.diffusionTimer),e.S.diffusionTimer=null),e.S.diffusionPlaying=!1;let t=de("#diffusion-play");t&&(t.textContent="Play",t.setAttribute("aria-pressed","false"))}function nA(e){Dn(e),e.S.diffusionPlaying=!0;let t=de("#diffusion-play");t&&(t.textContent="Pause",t.setAttribute("aria\
-pressed","true"));let n=()=>{if(!e.S.diffusionPlaying||!e.S.diffusion)return;let a=e.S.diffusion.steps;if(e.S.diffusionStep>=a){Dn(e);return}if(e.S.diffusionStep=hi(e.S.diffusionStep,1,a),gi(e),ha(e),e.S.diffusionStep>=a){Dn(e);return}e.S.diffusionTimer=setTimeout(n,Vu(e.S.diffusionSpeed))};e.S.diffusionTimer=setTimeout(n,Vu(e.S.diffusionSpeed))}function Os(e){let t=mv(e),n=yv(e),a=[...e.S.selected],r=Number(de("#diffusion-seed")?.value||e.S.diffusionSeed||Fs)||Fs;e.S.diffusionSeed=r;let i=dv(t,n,{seeds:a,seed:r,weightProperty:e.S.flowWeight||"auto"});return e.S.diffusion=i,e.S.diffusionStep=0,Dn(e),gi(e),ha(e),i.message&&e.toast?.(i.message),i}function Ku(e){Dn(e),e.S.diffusion=null,e.S.diffusionStep=0,e.S.diffusionColors=null,vv(e),e.restyleAll?.(),bv(e),e.renderer?.refresh?.(),ha(e)}function xv(e,t){
e.S.diffusion&&(e.S.diffusionStep=hi(0,t,e.S.diffusion.steps),gi(e),ha(e))}function ha(e){let t=de("#diffusion-summary"),n=de("#diffusion-doc");if(n&&(n.textContent=zs),!!t){if(!e.S.diffusion){t.textContent="Select nodes, then Start. Play steps the cascade. Positions stay put.";return}t.textContent=hv(e.S.diffusion,e.S.diffusionStep??0).text}}function Sv(e){de("#view-flow")&&(de("#view-flow").onclick=()=>Qa(e,!e.S.flowOpen));let t=de("#flow-grouping");t&&(t.onchange=o=>{e.S.flowGrouping=Ps.includes(o.target.value)?o.target.value:"type",fn(e)});let n=de("#flow-property");n&&(n.onchange=o=>{e.S.flowProperty=o.target.value,fn(e)});let a=de("#flow-weight");a&&(a.onchange=o=>{e.S.flowWeight=o.target.value||"auto",fn(e)});let r=de("#flow-canvas");r&&(r.addEventListener("mousemove",o=>{let s=r.getBoundingClientRect();
qu(e,Wu(e.S.flowLayout,o.clientX-s.left,o.clientY-s.top))}),r.addEventListener("mouseleave",()=>qu(e,null)),r.addEventListener("click",o=>{let s=r.getBoundingClientRect(),l=Wu(e.S.flowLayout,o.clientX-s.left,o.clientY-s.top),c=lv(e.S.flowModel,l),u=o.shiftKey||o.metaKey||o.ctrlKey;c.kind==="link"?e.selectLink(c.linkIds,u):c.nodeIds.length===1?e.select(c.nodeIds[0],u):c.nodeIds.length&&e.selectNodes(c.nodeIds,u),qu(e,l)})),de("#diffusion-start")&&(de("#diffusion-start").onclick=()=>Os(e)),de("#diffusion-reset")&&(de("#diffusion-reset").onclick=()=>Ku(e)),de("#diffusion-play")&&(de("#diffusion-play").onclick=()=>{e.S.diffusion||Os(e),!(!e.S.diffusion||e.S.diffusion.message)&&(e.S.diffusionPlaying?Dn(e):nA(e))}),de("#diffusion-next")&&(de("#diffusion-next").onclick=()=>{e.S.diffusion&&(Dn(e),
e.S.diffusionStep=hi(e.S.diffusionStep??0,1,e.S.diffusion.steps),gi(e),ha(e))}),de("#diffusion-prev")&&(de("#diffusion-prev").onclick=()=>{e.S.diffusion&&(Dn(e),e.S.diffusionStep=hi(e.S.diffusionStep??0,-1,e.S.diffusion.steps),gi(e),ha(e))});let i=de("#diffusion-speed");i&&(i.innerHTML=ju.map(o=>`<option value="${o}" ${o===1?"selected":""}>${o}\xD7</option>`).join(""),i.onchange=()=>{e.S.diffusionSpeed=Hu(i.value)}),window.addEventListener("resize",()=>{e.S.flowOpen&&fn(e)})}var Gs=typeof process<"u"&&process.env?.SUPERNODE_IMPL==="wrong",kv="sn:",Tv="me:";function gt(e){return String(e||"").startsWith(kv)}function pi(e){return String(e||"").startsWith(Tv)}function ga(){return{groups:[],nextSeq:1}}function $s(e,t){if(!e)return null;let n=e instanceof Map?e.get(t):e[t];if(!n)return null;let a=Array.isArray(n)?Number(n[0]):Number(n.x),r=Array.isArray(n)?Number(n[1]):Number(n.y);return Number.isFinite(a)&&Number.isFinite(r)?{x:a,y:r}:null}function Xu(e){let t={};if(!e)return t;let n=e instanceof Map?e.entries():Object.entries(e);for(let[a,r]of n){let i=$s({[a]:r},a);i&&(t[a]=i)}return t}function aA(e=[],t={}){let n=0,a=0,r=0;for(let i of e){let o=$s(t,i);o&&(n+=o.x,a+=o.y,r+=1)}return r?{x:n/r,y:a/r}:{x:0,y:0}}function rA({members:e=[],nodesById:t={},community:n=null}={}){
let a=e.length;if(n!=null&&n!=="")return`${Number.isFinite(Number(n))?`Community ${Number(n)+1}`:String(n)} \xB7 ${a} nodes`;let r=e.map(s=>String(t[s]?.label||s)).filter(Boolean);if(!r.length)return`Group \xB7 ${a} nodes`;let i=r.slice(0,2).join(", "),o=r.length>2?` +${r.length-2}`:"";return`${i}${o} \xB7 ${a} nodes`}function Ev(e){return e?e instanceof Map?[...e.entries()]:Object.entries(e):[]}function _v(e,t,n=null){let a=n?new Set(n):null,r=String(t),i=[];for(let[o,s]of Ev(e))String(s)===r&&(a&&!a.has(o)||i.push(o));return i.sort()}function mi(e,t=null){let n=t?new Set(t):null,a=new Map;for(let[r,i]of Ev(e)){if(n&&!n.has(r))continue;let o=String(i);a.has(o)||a.set(o,[]),a.get(o).push(r)}return[...a.entries()].map(([r,i])=>({id:r,members:i.sort(),count:i.length,label:Number.isFinite(Number(
r))?`Community ${Number(r)+1}`:`Community ${r}`})).sort((r,i)=>i.count-r.count||String(r.id).localeCompare(String(i.id)))}function iA(e=[],t=[]){let n=new Map(t.map(i=>[i.id,i])),a=[],r=new Set;for(let i of e){let o=n.get(i),s=o?o.members:[i];for(let l of s)gt(l)||r.has(l)||(r.add(l),a.push(l))}return a}function oA(e=[]){let t=new Map;for(let n of e)for(let a of n.members)t.set(a,n.id);return t}function Av(e){return{source:e.source??e.s??e.fromId,target:e.target??e.t??e.toId}}function sA(e=[],t=[],{wrong:n=Gs}={}){let a=oA(t),r=new Set(a.keys()),i=new Map,o=[],s=[];for(let c of e){if(pi(c.id))continue;let{source:u,target:d}=Av(c);if(u==null||d==null)continue;let f=a.get(u)||u,p=a.get(d)||d,g=r.has(u),m=r.has(d);if(!g&&!m){s.push(c);continue}if(f===p){o.push(c);continue}let y=c.directed!==!1,
v=y?`${f}>${p}|d`:`${[f,p].sort().join("|")}|u`,b=i.get(v);if(!b){let S=y?[f,p]:[f,p].sort();b={id:`${Tv}${v}`,source:S[0],target:S[1],directed:y,count:0,types:{},linkIds:[],meta:!0},i.set(v,b)}b.count+=1;let x=c.type||"";b.types[x]=(b.types[x]||0)+1,b.linkIds.push(c.id||`${u}>${d}`)}return{metaEdges:[...i.values()].map(c=>({...c,count:n?1:c.count,label:n||c.count<=1?c.count===1&&Object.keys(c.types)[0]||"":`\xD7${c.count}`})).sort((c,u)=>c.id.localeCompare(u.id)),kept:s,internal:o,hiddenMembers:r}}function wv(e,t){let n={};for(let a of e){let r=$s(t,a);r&&(n[a]={x:r.x,y:r.y})}return n}function Bs(e,{nodes:t=[],links:n=[],positions:a={},wrong:r=Gs}={}){let i=e?.groups||[],o=new Set;for(let g of i)for(let m of g.members)o.add(m);let s=[];for(let g of t){if(o.has(g.id)||gt(g.id))continue;let m=$s(
a,g.id);s.push({...g,...m||{}})}for(let g of i)s.push({id:g.id,label:g.label,type:"Supernode",supernode:!0,count:g.count,members:[...g.members],community:g.community??null,x:g.x,y:g.y});let l=n.filter(g=>!pi(g.id)),{metaEdges:c,kept:u,internal:d}=sA(l,i,{wrong:r}),f=[...u.filter(g=>{let{source:m,target:y}=Av(g);return!o.has(m)&&!o.has(y)}),...c],p={};for(let g of s)Number.isFinite(g.x)&&Number.isFinite(g.y)&&(p[g.id]={x:g.x,y:g.y});return{nodes:s,links:f,hiddenMembers:[...o],internal:d,metaEdges:c,positions:p}}function Cv(e,{ids:t=[],nodes:n=[],links:a=[],positions:r={},label:i=null,community:o=null,kind:s="selection",wrong:l=Gs}={}){let c=e||ga(),u=iA(t,c.groups);if(u.length<2)return{ok:!1,reason:"need at least two nodes",state:c};let d=new Set(u),f=c.groups.filter(x=>!x.members.some(S=>d.
has(S))),p=Object.fromEntries(n.map(x=>[x.id,x])),g=c.nextSeq||1,m=aA(u,r),y={id:`${kv}${g}`,members:u.slice().sort(),label:i||rA({members:u,nodesById:p,community:o}),community:o??null,kind:s,count:u.length,x:m.x,y:m.y,memberPositions:wv(u,r),otherPositions:wv([...n.map(x=>x.id),...f.map(x=>x.id)].filter(x=>!d.has(x)),r)},v={groups:[...f,y],nextSeq:g+1},b=Xu(r);b[y.id]={x:y.x,y:y.y};for(let x of u)delete b[x];return{ok:!0,state:v,group:y,positions:b,view:Bs(v,{nodes:n,links:a,positions:{...Xu(r),[y.id]:{x:y.x,y:y.y}},wrong:l})}}function Mv(e,t,{nodes:n=[],links:a=[],positions:r={},wrong:i=Gs}={}){let o=e||ga(),s=o.groups.find(u=>u.id===t);if(!s)return{ok:!1,reason:"unknown supernode",state:o};let l=Xu(r);delete l[s.id];for(let[u,d]of Object.entries(s.memberPositions||{}))l[u]={x:d.x,y:d.y};
if(i)for(let u of Object.keys(l))s.members.includes(u)||(l[u]={x:l[u].x+25,y:l[u].y});let c={groups:o.groups.filter(u=>u.id!==t),nextSeq:o.nextSeq};return{ok:!0,state:c,group:s,positions:l,view:Bs(c,{nodes:n,links:a,positions:l,wrong:i})}}function Lv(e=[],t,n=[]){let a=new Set(e),r=t?.groups||[],i=new Map(r.map(s=>[s.id,s])),o=[];for(let s of n)if(a.has(s))o.push(s);else{let l=i.get(s);l&&l.members.every(c=>a.has(c))&&o.push(s)}return o}var er=e=>document.querySelector(e);function Yu(e){let t=[];return e.graph.forEachNode((n,a)=>{gt(n)||a.item?.supernode||t.push({id:n,label:a.item?.label||a.label||n,type:a.item?.type||a.nodeType||""})}),t}function Zu(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{if(pi(n)||a.item?.meta)return;let o=a.item||{};t.push({id:n,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1})}),t}function Ju(e){let t={};return e.graph.forEachNode((n,a)=>{Number.isFinite(a.x)&&Number.isFinite(a.y)&&(t[n]={x:a.x,y:a.y})}),t}function lA(e){let t=e.renderer();return e.graph.filterNodes(n=>gt(n)?!t.getNodeState(n).isHidden:!t.getNodeState(n).isHidden||e.S.supernodeHidden?.has(n))}function cA(e){return{kind:"node",id:e.id,type:"Supernode",label:e.label,supernode:!0,version:1,sources:[],properties:{
count:e.count,members:e.members.join(", "),community:e.community}}}function uA(e){return{kind:"link",id:e.id,type:e.label||(e.count>1?`\xD7${e.count}`:"meta"),label:e.count>1?`\xD7${e.count}`:Object.keys(e.types)[0]||"link",fromId:e.source,toId:e.target,directed:e.directed,meta:!0,version:1,sources:[],properties:{count:e.count,types:e.types,links:e.linkIds}}}function Rv(e){let t=[];e.graph.forEachEdge(n=>{(pi(n)||e.graph.getEdgeAttribute(n,"item")?.meta)&&t.push(n)});for(let n of t)e.graph.hasEdge(n)&&e.graph.dropEdge(n)}function dA(e){let t=[];e.graph.forEachNode(n=>{gt(n)&&t.push(n)});for(let n of t)e.graph.hasNode(n)&&e.graph.dropNode(n)}function Dv(e){let{S:t,graph:n}=e,a=t.supernodes||ga(),r=Yu(e),i=Zu(e),o=Ju(e),s=Bs(a,{nodes:r,links:i,positions:o});t.supernodeHidden=new Set(s.hiddenMembers),
Rv(e);let l=new Set(a.groups.map(c=>c.id));n.forEachNode(c=>{gt(c)&&!l.has(c)&&n.hasNode(c)&&n.dropNode(c)});for(let c of a.groups){let u=cA(c);n.hasNode(c.id)?n.mergeNodeAttributes(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}):n.addNode(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}),e.restyleNode(c.id);let d=12+3.2*Math.sqrt(c.count);n.mergeNodeAttributes(c.id,{size:d,shape:"circle",label:`${c.label}`,color:e.S.style?.colors?.select||"#7C3AED"})}for(let c of s.metaEdges){if(!n.hasNode(c.source)||!n.hasNode(c.target))continue;let u=uA(c);n.addDirectedEdgeWithKey(c.id,c.source,c.target,{item:u,type:u.type}),e.restyleEdge(c.id),n.mergeEdgeAttributes(c.id,{size:Math.min(8,1.2+Math.log2(1+c.count)),label:u.label})}e.applyVisibility(),e.scheduleLabelPlan?.(),e.renderer()?.refresh?.(),
yi(e)}function Iv(e){let{S:t}=e;t.supernodes=ga(),t.supernodeHidden=new Set,Rv(e),dA(e)}function tr(e,t=[...e.S.selected],{community:n=null,kind:a="selection",label:r=null}={}){let{S:i}=e;i.supernodes||(i.supernodes=ga());let o=Cv(i.supernodes,{ids:t,nodes:Yu(e),links:Zu(e),positions:Ju(e),community:n,kind:a,label:r});return o.ok?(i.supernodes=o.state,Dv(e),e.select(o.group.id),e.toast(`Grouped ${o.group.count} nodes into ${o.group.label}`),o.group):(e.toast(o.reason==="need at least two nodes"?"Select at least two nodes to group":o.reason),null)}function Ws(e,t){let{S:n,graph:a}=e;if(!n.supernodes)return null;let r=Mv(n.supernodes,t,{nodes:Yu(e),links:Zu(e),positions:Ju(e)});if(!r.ok)return null;n.supernodes=r.state;for(let[i,o]of Object.entries(r.group.memberPositions||{}))a.hasNode(i)&&
a.mergeNodeAttributes(i,{x:o.x,y:o.y,placed:!0});return Dv(e),e.selectNodes(r.group.members),e.toast(`Expanded ${r.group.label}`),r.group}function Us(e){let t=[...e.S.selected].filter(n=>gt(n));if(!t.length){e.toast("Select a supernode to expand");return}for(let n of t)Ws(e,n)}async function fA(e){if(e.S.communityResult?.values)return e.S.communityResult.values;if(e.runAlgo){let t=await e.runAlgo("louvain",{scopeKind:"visible",channels:null,ask:!1});if(t?.values)return t.values}return null}async function nr(e,t=null){let n=await fA(e);if(!n)return e.toast("Run Louvain or Leiden in Analyze to find communities"),null;let a=lA(e),r=[];for(let c of a)if(gt(c)){let u=e.S.supernodes?.groups.find(d=>d.id===c);u&&r.push(...u.members)}else r.push(c);let i=mi(n,r);if(!i.length)return e.toast("No com\
munities on the visible drawing"),null;let o=t;if(o==null){let c=[...e.S.selected][0],u=gt(c)?e.S.supernodes?.groups.find(f=>f.id===c)?.members[0]:c,d=u==null?null:n instanceof Map?n.get(u):n[u];o=d??i[0].id}let s=_v(n,o,r),l=Lv(s,e.S.supernodes,a.filter(c=>e.graph.hasNode(c)));return tr(e,l,{community:o,kind:"community"})}function yi(e){let t=er("#community-collapse-list");if(!t)return;let n=e.S.communityResult?.values;if(!n){t.innerHTML='<p class="muted small">Run Louvain or Leiden, then collapse a community into a supernode.</p>';return}let a=[];e.graph.forEachNode(i=>{if(gt(i)){let o=e.S.supernodes?.groups.find(s=>s.id===i);o&&a.push(...o.members)}else e.S.supernodeHidden?.has(i)||a.push(i)});let r=mi(n,a);t.innerHTML=r.map(i=>`<div class="community-collapse-row"><span>${i.label} \xB7 ${i.
count}</span><button type="button" data-community="${i.id}">Collapse community</button></div>`).join("")||'<p class="muted small">No communities on the visible drawing.</p>';for(let i of t.querySelectorAll("button[data-community]"))i.onclick=()=>nr(e,i.dataset.community)}function Pv(e,t){if(!gt(t)||!e.graph.hasNode(t))return!1;let n=e.S.supernodes?.groups.find(o=>o.id===t),a=e.graph.getNodeAttribute(t,"item"),r=n?.members||[],i=er("#details");return i&&(i.innerHTML=`<h3>${a.label}</h3><p class="muted">Supernode \xB7 ${r.length} nodes</p>
    <p class="small">Double-click or use Expand supernode to put the members back where they were.</p>
    <ul class="small">${r.map(o=>`<li>${e.graph.hasNode(o)&&e.graph.getNodeAttribute(o,"item")?.label||o}</li>`).join("")}</ul>`),!0}function Nv(e){e.S.supernodes||(e.S.supernodes=ga()),e.S.supernodeHidden||(e.S.supernodeHidden=new Set);let t=er("#group-selection"),n=er("#expand-supernode"),a=er("#collapse-community"),r=er("#bulk-group");t&&(t.onclick=()=>tr(e)),n&&(n.onclick=()=>Us(e)),a&&(a.onclick=()=>nr(e)),r&&(r.onclick=()=>tr(e)),yi(e)}function Fv(e){return gt(e)}var iC=Ne(Wv(),1),oC=Ne(_s(),1),sC=Ne(Yv(),1),lC=Ne(ad(),1),cC=Ne(ad(),1),uC=Ne(mb(),1);var hd={};tc(hd,{degreeProfiles:()=>yb,profileSimilarity:()=>fd,structuralSim:()=>QA});var ZA=e=>{let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)n.s===n.t||!t.has(n.s)||!t.has(n.t)||(t.get(n.s).add(n.t),t.get(n.t).add(n.s));return t};function yb(e){let t=ZA(e),n=new Map(e.nodes.map(r=>[r,t.get(r).size])),a=new Map;for(let r of e.nodes){let i=new Map;for(let o of t.get(r)){let s=n.get(o)||0;i.set(s,(i.get(s)||0)+1)}a.set(r,{degree:n.get(r),hist:i})}return a}function JA(e,t){if(!e.size&&!t.size)return 1;if(!e.size||!t.size)return 0;let n=0,a=0,r=0;for(let[i,o]of e){a+=o*o;let s=t.get(i);s&&(n+=o*s)}for(let i of t.values())r+=i*i;return a&&r?n/Math.sqrt(a*r):0}function fd(e,t){if(!e||!t)return 0;let n=JA(e.hist,t.hist),a=e.degree===0&&t.degree===0?1:Math.min(e.degree,t.degree)/
Math.max(e.degree,t.degree,1);return n*a}function QA(e,{node:t=null,k:n=20}={}){let a=yb(e);if(t!=null){if(!a.has(t))throw Object.assign(new Error(`node ${t} is not in the scope`),{code:"bad_request"});let i=a.get(t),o={};for(let l of e.nodes)l!==t&&(o[l]=fd(i,a.get(l)));let s=Object.entries(o).sort((l,c)=>c[1]-l[1]||(l[0]<c[0]?-1:1)).slice(0,Math.max(0,Number(n)||0));return{level:"node",values:Object.fromEntries(s),node:t,candidates:Math.max(0,e.nodes.length-1)}}let r={};for(let i of e.links)a.has(i.s)&&a.has(i.t)&&(r[i.id]=i.s===i.t?1:fd(a.get(i.s),a.get(i.t)));return{level:"link",values:r}}var gd={};tc(gd,{degreeProfiles:()=>eC,profileSimilarity:()=>tC,structuralSim:()=>nC});var bb=e=>{let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)n.s===n.t||!t.has(n.s)||!t.has(n.t)||(t.get(n.s).add(n.t),t.get(n.t).add(n.s));return t},vb=(e,t)=>{if(!e.size&&!t.size)return 0;let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let i of a)r.has(i)&&n++;return n/(e.size+t.size-n)};function eC(e){let t=bb(e);return new Map(e.nodes.map(n=>[n,{degree:t.get(n).size,hist:new Map}]))}function tC(){return 0}function nC(e,{node:t=null,k:n=20}={}){let a=bb(e);if(t!=null){if(!a.has(t))throw Object.assign(new Error(`node ${t} is not in the scope`),{code:"bad_request"});let i=a.get(t),o=new Set;for(let c of i)for(let u of a.get(c))u!==t&&o.add(u);let s={};for(let c of o)s[c]=vb(i,a.get(c));let l=Object.
entries(s).sort((c,u)=>u[1]-c[1]||(c[0]<u[0]?-1:1)).slice(0,Math.max(0,Number(n)||0));return{level:"node",values:Object.fromEntries(l),node:t,candidates:o.size}}let r={};for(let i of e.links)a.has(i.s)&&a.has(i.t)&&(r[i.id]=i.s===i.t?1:vb(a.get(i.s),a.get(i.t)));return{level:"link",values:r}}var aC=globalThis.process?.env?.STRUCTURAL_SIM_IMPL==="wrong"?"wrong":"correct",pd=aC==="wrong"?gd:hd,CP=pd.degreeProfiles,MP=pd.profileSimilarity,rC=pd.structuralSim;var dC={degree:{level:"node",kind:"numeric",title:"Degree",params:{}},pagerank:{level:"node",kind:"numeric",title:"PageRank",params:{alpha:.85,directed:!0}},betweenness:{level:"node",kind:"numeric",title:"Betweenness (exact up to exactMax nodes, sampled above)",params:{exactMax:2e3,samples:256,seed:1}},louvain:{level:"node",kind:"categorical",title:"Louvain communities",params:{resolution:1,seed:1}},leiden:{level:"node",kind:"categorical",title:"Leiden communities",params:{resolution:1,seed:1,iterations:2,theta:.01}},components:{level:"node",kind:"categorical",title:"Connected components",params:{}},shortest_path:{level:"node",kind:"numeric",title:"Shortest path / hop distance from a source",params:{source:null,target:null,weightProperty:null}},jaccard:{level:"link",kind:"numeric",title:"J\
accard similarity (per link, or top-k similar to one node)",params:{node:null,k:20}},structural_sim:{level:"link",kind:"numeric",title:"Role similarity (neighbourhood degree profiles, or top-k similar to one node)",params:{node:null,k:20}},eigenvector:{level:"node",kind:"numeric",title:"Eigenvector centrality",params:{directed:!1,maxIterations:100,tolerance:1e-6}},closeness:{level:"node",kind:"numeric",title:"Closeness centrality",params:{directed:!1}},clustering:{level:"node",kind:"numeric",title:"Clustering coefficient",params:{directed:!1}}},IP=Object.keys(dC);function Sb(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function md(e){let t=e.nodes,n=t.length,a=new Map(t.map((f,p)=>[
f,p])),r=new Map;for(let f of e.links){let p=a.get(f.s),g=a.get(f.t);if(p===void 0||g===void 0||p===g)continue;let m=Math.min(p,g),y=Math.max(p,g),v=m*n+y,b=Number.isFinite(f.w)?f.w:1;r.set(v,(r.get(v)||0)+b)}let i=new Int32Array(n);for(let f of r.keys())i[Math.floor(f/n)]++,i[f%n]++;let o=new Int32Array(n+1);for(let f=0;f<n;f++)o[f+1]=o[f]+i[f];let s=new Int32Array(o[n]),l=new Float64Array(o[n]),c=o.slice(0,n);for(let[f,p]of r){let g=Math.floor(f/n),m=f%n;s[c[g]]=m,l[c[g]++]=p,s[c[m]]=g,l[c[m]++]=p}let u=new Float64Array(n),d=0;for(let f=0;f<n;f++){let p=0;for(let g=o[f];g<o[f+1];g++)p+=l[g];u[f]=p,d+=p}return{n,ids:t,index:a,start:o,to:s,w:l,strength:u,m2:d}}function yd(e){let t=Object.fromEntries(e.nodes.map(a=>[a,0])),n=new Set(e.nodes);for(let a of e.links)!n.has(a.s)||!n.has(a.t)||(t[a.s]++,t[a.t]++);return{values:t}}function wb(e,{exactMax:t=2e3,samples:n=256,seed:a=1}={}){let r=md(e),i=r.n,o=new Float64Array(i),s,l=!1;if(i<=t||n>=i)s=Array.from({length:i},(y,v)=>v);else{l=!0;let y=Sb(a),v=Array.from({length:i},(b,x)=>x);for(let b=i-1;b>0;b--){let x=Math.floor(y()*(b+1));[v[b],v[x]]=[v[x],v[b]]}s=v.slice(0,n)}let c=new Float64Array(i),u=new Int32Array(i),d=new Float64Array(i),f=new Int32Array(i),p=new Int32Array(i);for(let y of s){u.fill(-1),c.fill(0),d.fill(0),u[y]=0,c[y]=1;let v=0,b=0,x=0;for(p[b++]=y;v<b;){let S=p[v++];f[x++]=S;for(let k=r.start[S];k<r.start[S+1];k++){let w=r.to[k];u[w]<0&&(u[w]=u[S]+1,p[b++]=w),u[w]===u[S]+1&&(c[w]+=c[S])}}for(let S=x-1;S>0;S--){let k=f[S];for(let w=r.start[k];w<r.start[k+1];w++){let E=r.to[w];u[E]===u[k]-1&&(d[E]+=c[E]/c[k]*(1+d[k]))}o[k]+=d[k]}}let g=i>2?1/((i-1)*
(i-2)):1;l&&(g*=i/s.length);let m={};for(let y=0;y<i;y++)m[r.ids[y]]=o[y]*g;return{values:m,approximate:l,samples:s.length,exactMax:t}}function fC(e,t,n=1,a=md(e)){if(!a.m2)return 0;let r=new Map,i=new Map;for(let s=0;s<a.n;s++){let l=t[a.ids[s]];i.set(l,(i.get(l)||0)+a.strength[s]);for(let c=a.start[s];c<a.start[s+1];c++)t[a.ids[a.to[c]]]===l&&r.set(l,(r.get(l)||0)+a.w[c])}let o=0;for(let[s,l]of i)o+=(r.get(s)||0)/a.m2-n*(l/a.m2)**2;return o}var xb=(e,t)=>{let n=new Map,a=new Map;t.forEach((s,l)=>{n.set(s,(n.get(s)||0)+1),a.has(s)||a.set(s,l)});let r=[...n.keys()].sort((s,l)=>n.get(l)-n.get(s)||a.get(s)-a.get(l)),i=new Map(r.map((s,l)=>[s,l])),o={};return e.forEach((s,l)=>{o[s]=i.get(t[l])}),{values:o,count:r.length,sizes:r.map(s=>n.get(s))}};function Qs(e,{resolution:t=1,seed:n=1,iterations:a=2,theta:r=.01,maxLevels:i=64}={}){let o=md(e),s=o.n,l=Sb(n),c=t;if(!o.m2)return{...xb(e.nodes,e.nodes.map((g,m)=>m)),modularity:0};let u=o.m2,d=Int32Array.from({length:s},(p,g)=>g);for(let p=0;p<a;p++){let g=d.slice(),m={n:s,start:o.start,to:o.to,w:o.w,K:o.strength},y=d.slice(),v=Int32Array.from({length:s},(b,x)=>x);for(let b=0;b<i&&(y=gC(m,y,c,u,l),new Set(y).size!==m.n);b++){let S=pC(m,y,c,u,l,r);new Set(S).size===m.n&&(S=y);let{G:k,map:w}=mC(m,S),E=new Int32Array(k.n);for(let _=0;_<m.n;_++)E[w[_]]=y[_];for(let _=0;_<s;_++)v[_]=w[v[_]];m=k,y=E}for(let b=0;b<s;b++)d[b]=y[v[b]];if(d=Int32Array.from(Js(d)),p>0&&g.every((b,x)=>b===d[x]))break}let f=xb(e.nodes,[...d]);return{...f,modularity:fC(e,f.values,c,o),params:{resolution:t,seed:n,iterations:a,
theta:r}}}function Js(e){let t=new Map;return Array.from(e,n=>(t.has(n)||t.set(n,t.size),t.get(n)))}function hC(e,t){let n=Array.from({length:e},(a,r)=>r);for(let a=e-1;a>0;a--){let r=Math.floor(t()*(a+1));[n[a],n[r]]=[n[r],n[a]]}return n}function gC(e,t,n,a,r){let i=e.n,o=Js(t),s=new Float64Array(i+1),l=[];for(let y=0;y<i;y++)s[o[y]]+=e.K[y];let c=new Uint8Array(i+1);for(let y of o)c[y]=1;for(let y=i-1;y>=0;y--)c[y]||l.push(y);let u=new Int32Array(i+1);for(let y of o)u[y]++;let d=hC(i,r),f=new Uint8Array(i).fill(1),p=0,g=new Float64Array(i+1),m=[];for(;p<d.length;){let y=d[p++];f[y]=0;let v=o[y],b=e.K[y];for(let k=e.start[y];k<e.start[y+1];k++){let w=o[e.to[k]];g[w]===0&&m.push(w),g[w]+=e.w[k]}s[v]-=b,u[v]--;let x=v,S=g[v]-n*b*s[v]/a;for(let k of m){if(k===v)continue;let w=g[k]-n*b*s[k]/a;
w>S+1e-12&&(S=w,x=k)}S<-1e-12&&u[v]>0&&(x=l.length?l.pop():v);for(let k of m)g[k]=0;if(m.length=0,s[x]+=b,u[x]++,u[v]===0&&v!==x&&l.push(v),x!==v){o[y]=x;for(let k=e.start[y];k<e.start[y+1];k++){let w=e.to[k];o[w]!==x&&!f[w]&&(f[w]=1,d.push(w))}}}return Int32Array.from(Js(o))}function pC(e,t,n,a,r,i){let o=e.n,s=Int32Array.from({length:o},(m,y)=>y),l=Float64Array.from(e.K),c=new Int32Array(o).fill(1),u=new Float64Array(o),d=new Map;for(let m=0;m<o;m++)d.has(t[m])||d.set(t[m],[]),d.get(t[m]).push(m);let f=new Map;for(let[m,y]of d)f.set(m,y.reduce((v,b)=>v+e.K[b],0));for(let m=0;m<o;m++){let y=0;for(let v=e.start[m];v<e.start[m+1];v++){let b=e.to[v];b!==m&&t[b]===t[m]&&(y+=e.w[v])}u[m]=y}let p=new Float64Array(o),g=[];for(let[m,y]of d){if(y.length===1)continue;let v=f.get(m),b=y.filter(x=>u[x]>=
n*e.K[x]*(v-e.K[x])/a);for(let x=b.length-1;x>0;x--){let S=Math.floor(r()*(x+1));[b[x],b[S]]=[b[S],b[x]]}for(let x of b){if(c[s[x]]!==1)continue;for(let _=e.start[x];_<e.start[x+1];_++){let T=e.to[_];if(T===x||t[T]!==m)continue;let A=s[T];p[A]===0&&g.push(A),p[A]+=e.w[_]}let S=s[x],k=e.K[x],w=[[S,0]];for(let _ of g){if(_===S||u[_]<n*l[_]*(v-l[_])/a)continue;let T=p[_]-n*k*l[_]/a;T>=0&&w.push([_,T])}let E=S;if(w.length>1){let _=Math.max(...w.map(C=>C[1])),T=w.map(([,C])=>Math.exp((C-_)/i)),A=T.reduce((C,L)=>C+L,0),D=r()*A;for(let C=0;C<w.length;C++)if(D-=T[C],D<=0){E=w[C][0];break}D>0&&(E=w[w.length-1][0])}if(E!==S){let _=p[E];u[E]=u[E]+u[S]-2*_,l[E]+=k,c[E]++,c[S]=0,l[S]=0,s[x]=E}for(let _ of g)p[_]=0;g.length=0}}return Int32Array.from(Js(s))}function mC(e,t){let n=Math.max(-1,...t)+1,a=new Float64Array(
n),r=Array.from({length:n},()=>new Map);for(let l=0;l<e.n;l++){let c=t[l];a[c]+=e.K[l];for(let u=e.start[l];u<e.start[l+1];u++){let d=t[e.to[u]];d!==c&&r[c].set(d,(r[c].get(d)||0)+e.w[u])}}let i=new Int32Array(n+1);for(let l=0;l<n;l++)i[l+1]=i[l]+r[l].size;let o=new Int32Array(i[n]),s=new Float64Array(i[n]);for(let l=0;l<n;l++){let c=i[l];for(let[u,d]of r[l])o[c]=u,s[c++]=d}return{G:{n,start:i,to:o,w:s,K:a},map:t}}var yC=typeof process<"u"&&process.env?.INSIGHTS_IMPL==="wrong",bd=3.5,xd=3,Eb=.5,_b=3,Ab=3,vC="sn:";function Cb(e){return String(e||"").startsWith(vC)}function bC(e){return String(typeof e=="string"||typeof e=="number"?e:e?.id??"")}function xC(e){return{id:e?.id!=null?String(e.id):null,s:String(e?.s??e?.source??e?.fromId??""),t:String(e?.t??e?.target??e?.toId??"")}}function SC(e={}){let t=new Set((e.hiddenIds||[]).map(String)),n=[],a=new Set;for(let i of e.nodes||[]){let o=bC(i);!o||t.has(o)||a.has(o)||(a.add(o),n.push(o))}let r=[];for(let[i,o]of(e.links||[]).entries()){let{id:s,s:l,t:c}=xC(o);!l||!c||l===c||!a.has(l)||!a.has(c)||r.push({id:s||`e${i}`,s:l,t:c})}return{nodes:n,links:r}}function wC(e,t){return e<t?`${e}\0${t}`:`${t}\0${e}`}function kC(e){let t=new Map(e.nodes.map(n=>[n,[]]));
for(let n of e.links)t.get(n.s).push({to:n.t,id:n.id}),t.get(n.t).push({to:n.s,id:n.id});return t}function vd(e,{dropNode:t=null,dropLink:n=null}={}){let a=t?new Set([t]):null,r=new Map;for(let s of e.nodes)a?.has(s)||r.set(s,[]);for(let s of e.links)n&&s.id===n||!r.has(s.s)||!r.has(s.t)||(r.get(s.s).push(s.t),r.get(s.t).push(s.s));let i=new Set,o=0;for(let s of r.keys()){if(i.has(s))continue;o+=1;let l=[s];for(i.add(s);l.length;){let c=l.pop();for(let u of r.get(c))i.has(u)||(i.add(u),l.push(u))}}return o}function Sd(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function TC(e,t){return Sd(e.map(n=>Math.abs(n-t)))}function EC(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function kb(e,t){let n=Sd(
t),a=TC(t,n);if(a>0)return{z:.6745*(e-n)/a,median:n,scale:a,method:"mad"};let r=EC(t,n);return r>0?{z:(e-n)/(1.253314*r),median:n,scale:r,method:"meanAD"}:{z:0,median:n,scale:0,method:"flat"}}function Pn(e,t){return t?typeof t=="function"?t(e)||e:t[e]||e:e}function ir(e){return Number.isFinite(e)?Math.abs(e)>=100||Number.isInteger(e)?String(Math.round(e*1e3)/1e3):e.toFixed(3).replace(/0+$/,"").replace(/\.$/,""):String(e)}function _C(e){let t=kC(e),n=new Map,a=new Map,r=0,i=new Set,o=new Set;function s(l,c){n.set(l,r),a.set(l,r),r+=1;let u=0;for(let{to:d,id:f}of t.get(l))f!==c&&(n.has(d)?a.set(l,Math.min(a.get(l),n.get(d))):(u+=1,s(d,f),a.set(l,Math.min(a.get(l),a.get(d))),a.get(d)>n.get(l)&&o.add(f),c!=null&&a.get(d)>=n.get(l)&&i.add(l)));c==null&&u>1&&i.add(l)}for(let l of e.nodes)n.has(l)||
s(l,null);return{articulation:i,bridgeIds:o}}function AC(e,t){let{articulation:n,bridgeIds:a}=_C(e),r=vd(e),i=[...n].sort().map(s=>{let l=vd(e,{dropNode:s}),c=Pn(s,t),u=Cb(s)?" supernode":"";return{kind:"bridge-node",id:s,nodeIds:[s],linkIds:[],explanation:`Removing ${c}${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}),o=e.links.filter(s=>a.has(s.id)).map(s=>{let l=vd(e,{dropLink:s.id}),c=Pn(s.s,t),u=Pn(s.t,t);return{kind:"bridge-link",id:s.id,nodeIds:[s.s,s.t],linkIds:[s.id],explanation:`Removing the link between ${c} and ${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}).sort((s,l)=>s.id.localeCompare(l.id));return{nodes:i,links:o}}function CC(e,t){let n=e.nodes[0],a=n?[{kind:"bridge-node",id:n,nodeIds:[n],linkIds:[],explanation:`\
Wrong: ${Pn(n,t)} is treated as a bridge.`,componentsAfter:0}]:[],r=e.links[0],i=r?[{kind:"bridge-link",id:r.id,nodeIds:[r.s,r.t],linkIds:[r.id],explanation:`Wrong: link ${r.id} is treated as a bridge.`,componentsAfter:0}]:[];return{nodes:a,links:i}}function MC(e,t){let n={nodes:e.nodes,links:e.links.map(l=>({...l,directed:!1}))},a=yd(n).values,r=wb(n,{exactMax:4e3,samples:256,seed:1}).values,i=e.nodes.map(l=>a[l]||0),o=e.nodes.map(l=>r[l]||0),s=[];for(let l of e.nodes){let c=a[l]||0,u=r[l]||0,d=kb(c,i),f=kb(u,o),p=[];if(Math.abs(d.z)>=bd){let g=d.z>0?"above":"below";p.push(`degree ${ir(c)} is ${ir(Math.abs(d.z))} robust deviations ${g} the typical ${ir(d.median)}`)}if(Math.abs(f.z)>=bd){let g=f.z>0?"above":"below";p.push(`betweenness ${ir(u)} is ${ir(Math.abs(f.z))} robust deviations ${g}\
 the typical ${ir(f.median)}`)}p.length&&s.push({kind:"outlier",id:l,nodeIds:[l],linkIds:[],degree:c,betweenness:u,degreeZ:d.z,betweennessZ:f.z,score:Math.max(Math.abs(d.z),Math.abs(f.z)),explanation:`${Pn(l,t)} is unusual: ${p.join("; ")}.`})}return s.sort((l,c)=>c.score-l.score||l.id.localeCompare(c.id))}function LC(e,t){let n={nodes:e.nodes,links:e.links},a=yd(n).values,r=e.nodes.map(s=>a[s]||0),i=Sd(r),o=e.nodes.find(s=>(a[s]||0)===i)||e.nodes[0];return o?[{kind:"outlier",id:o,nodeIds:[o],linkIds:[],degree:a[o]||0,betweenness:0,degreeZ:0,betweennessZ:0,score:0,explanation:`Wrong: ${Pn(o,t)} is flagged even though its degree is typical.`}]:[]}function Mb(e,t){let n=new Set(e),a=new Set,r=0;for(let s of t){if(!n.has(s.s)||!n.has(s.t)||s.s===s.t)continue;let l=wC(s.s,s.t);a.has(l)||(a.add(
l),r+=1)}let i=e.length,o=i>1?i*(i-1)/2:0;return{edges:r,possible:o,density:o?r/o:0}}function RC(e){let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)t.get(n.s).add(n.t),t.get(n.t).add(n.s);return t}function DC(e,t=Ab){let n=RC(e),a=[],r=(i,o,s)=>{if(!o.size&&!s.size){i.length>=t&&a.push([...i].sort());return}let l=[...o,...s][0],c=n.get(l)||new Set;for(let u of[...o]){if(c.has(u))continue;let d=n.get(u)||new Set;r([...i,u],new Set([...o].filter(f=>d.has(f))),new Set([...s].filter(f=>d.has(f)))),o.delete(u),s.add(u)}};return r([],new Set(e.nodes),new Set),a}function Tb(e,t,n,a,r){let i=Mb(t,n.links),o=t.slice(0,2).map(s=>Pn(s,a)).join(", ");return{kind:"cluster",id:e,source:r,nodeIds:t,linkIds:n.links.filter(s=>t.includes(s.s)&&t.includes(s.t)).map(s=>s.id),size:t.length,edges:i.
edges,density:i.density,explanation:`${t.length} nodes including ${o} share ${i.edges} of ${i.possible} possible internal links (density ${i.density.toFixed(2)}).`}}function IC(e,t){if(e.nodes.length<xd)return[];let n={nodes:e.nodes,links:e.links.map(s=>({...s,directed:!1}))},a=Qs(n,{seed:1}).values,r=new Map;for(let s of e.nodes){let l=a[s];r.has(l)||r.set(l,[]),r.get(l).push(s)}let i=[],o=new Set;for(let[s,l]of r){if(l.sort(),l.length<xd)continue;let c=Mb(l,e.links);if(c.density<Eb||c.edges<_b)continue;let u=l.join("\0");o.add(u),i.push(Tb(`cluster:leiden:${s}`,l,e,t,"leiden"))}return DC(e).forEach((s,l)=>{let c=s.join("\0");o.has(c)||(o.add(c),i.push(Tb(`cluster:clique:${l}`,s,e,t,"clique")))}),i.sort((s,l)=>l.size-s.size||l.density-s.density||s.id.localeCompare(l.id))}function PC(e,t){
if(e.nodes.length<2)return[];let n=e.nodes.slice(0,2);return[{kind:"cluster",id:"cluster:wrong",community:0,nodeIds:n,linkIds:[],size:n.length,edges:0,density:0,explanation:`Wrong: ${n.map(a=>Pn(a,t)).join(" and ")} are treated as a dense cluster.`}]}function Lb(e={},{labels:t=null,wrong:n=yC}={}){let a=SC(e),r=a.nodes.filter(Cb),i=n?CC(a,t):AC(a,t),o=n?LC(a,t):MC(a,t),s=n?PC(a,t):IC(a,t);return{graph:a,directed:!1,supernodes:r,rules:{connectivity:"undirected",outliers:`modified z-score |z| >= ${bd} on degree or betweenness (MAD, or mean absolute deviation when MAD is 0)`,clusters:`Leiden communities with at least ${xd} nodes, internal density >= ${Eb}, and at least ${_b} internal links, plus maximal cliques of at least ${Ab} nodes`,supernodes:"visible supernodes are analysed as single nod\
es; hidden members are left out"},bridges:i,outliers:o,clusters:s}}var or=e=>document.querySelector(e),Ti=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function NC(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];t.forEachNode(l=>{r.has(l)||a?.getNodeState(l)?.isHidden||i.push(l)});let o=new Set(i),s=[];return t.forEachEdge((l,c,u,d)=>{!o.has(u)||!o.has(d)||a?.getEdgeState(l)?.isHidden||s.push({id:l,s:u,t:d})}),{nodes:i,links:s}}function FC(e,t){if(!e)return null;let[n,a]=t.split("|");return n==="bridge-node"?e.bridges.nodes.find(r=>r.id===a)||null:n==="bridge-link"?e.bridges.links.find(r=>r.id===a)||null:n==="outlier"?e.outliers.find(r=>r.id===a)||null:n==="cluster"&&e.clusters.find(r=>r.id===a)||null}function el(e,t,n,a){return t.length?`<div class="insight-h">${Ti(e)}</div>`+t.map(r=>{let i=n(r);return`<div cla\
ss="insight-item" data-insight="${Ti(i)}"><b>${Ti(a(r))}</b><div class="muted">${Ti(r.explanation)}</div></div>`}).join(""):`<p class="muted small">${Ti(e)}: none on the visible graph.</p>`}function tl(e){let t=or("#insights-list");if(!t)return;let n=e.S.insights;if(!n){t.innerHTML='<p class="muted small">Find bridges, outliers, and dense clusters on the visible graph.</p>';return}let a=i=>e.label?.(i)||i;t.innerHTML=`<p class="muted small">${n.graph.nodes.length} visible nodes \xB7 undirected connectivity \xB7 supernodes count as one node</p>`+el("Bridge nodes",n.bridges.nodes,i=>`bridge-node|${i.id}`,i=>a(i.id))+el("Bridge links",n.bridges.links,i=>`bridge-link|${i.id}`,i=>`${a(i.nodeIds[0])} \u2014 ${a(i.nodeIds[1])}`)+el("Outliers",n.outliers,i=>`outlier|${i.id}`,i=>a(i.id))+el("Dense \
clusters",n.clusters,i=>`cluster|${i.id}`,i=>`${i.size} nodes`);let r=e.S.insightKey;r&&t.querySelector(`[data-insight="${CSS.escape(r)}"]`)?.classList.add("on")}function wd(e){let t=NC(e),n=Lb(t,{labels:a=>e.label?.(a)||a});return e.S.insights=n,e.S.insightKey=null,e.S.insightIds=null,tl(e),e.toast?.(`${n.bridges.nodes.length+n.bridges.links.length} bridges, ${n.outliers.length} outliers, ${n.clusters.length} dense clusters`),n}function kd(e,t){let n=FC(e.S.insights,t);if(!n)return null;e.S.insightKey=t,e.S.insightIds={nodeIds:n.nodeIds.filter(i=>e.graph.hasNode(i)),linkIds:n.linkIds.filter(i=>e.graph.hasEdge(i))},e.S.pathIds=null,e.S.motifIds=null,e.S.motifKey=null,e.S.selected=new Set(e.S.insightIds.nodeIds),e.S.selectedLinks=new Set(e.S.insightIds.linkIds),e.applyHighlight();let a=e.S.
insightIds.nodeIds;a.length===1&&e.graph.hasNode(a[0])?e.fitCamera?.([a[0],...e.graph.neighbors(a[0])]):a.length>1&&e.fitCamera?.(a),tl(e);let r=or("#insights-detail");return r&&(r.textContent=n.explanation),n}function zC(e){e.S.insights=null,e.S.insightKey=null,e.S.insightIds=null;let t=or("#insights-detail");t&&(t.textContent=""),tl(e),e.applyHighlight()}function Rb(e){let t=or("#insights-run");t&&(t.onclick=()=>wd(e));let n=or("#insights-clear");n&&(n.onclick=()=>zC(e));let a=or("#insights-list");a&&(a.onclick=r=>{let i=r.target.closest("[data-insight]");i&&kd(e,i.dataset.insight)}),tl(e)}var sr=e=>document.querySelector(e);function OC(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];return t.forEachNode(o=>{r.has(o)||a?.getNodeState(o)?.isHidden||i.push(o)}),i}function Ei(e,{bad:t=!1}={}){let n=sr("#ask-answer"),a=sr("#ask-banner");if(n&&(n.textContent=e||"",n.classList.toggle("bad",!!t)),a){a.hidden=!e;let r=String(e||"").split(/(?<=\.)\s/)[0]||e||"";a.textContent=r.length>180?`${r.slice(0,177)}\u2026`:r,a.title=e||"",a.classList.toggle("bad",!!t)}}function GC(e,t){let n=(t.nodeIds||t.ids||[]).filter(r=>e.graph.hasNode(r)),a=(t.linkIds||[]).filter(r=>e.graph.hasEdge(r));if(e.S.insightIds=n.length||a.length?{nodeIds:n,linkIds:a}:null,e.S.insightKey=n.length||a.length?"ask":null,e.S.motifIds=null,e.S.motifKey=null,e.S.pathIds=null,e.S.selected=new Set(
n),e.S.selectedLinks=new Set(a),t.values&&t.encode==="size-color"&&e.mapTo){let r=t.values;e.mapTo("size",{algo:t.metric||"ask",kind:"numeric",level:"node",values:r,request:{scopeKind:"visible"}}),e.mapTo("color",{algo:t.metric||"ask",kind:"numeric",level:"node",values:r,request:{scopeKind:"visible"}})}else e.clearEncodings?.();e.applyHighlight(),n.length===1?e.fitCamera?.([n[0],...e.graph.neighbors(n[0])]):n.length>1&&e.fitCamera?.(n)}async function nl(e,t){let n=String(t||"").trim();if(!n)return Ei("Type a question first.",{bad:!0}),null;let a=OC(e),r=await e.send("/api/explore/nl-ask",{question:n,ids:a}),i=(r.ids||r.nodeIds||[]).filter(o=>!e.graph.hasNode(o));if(i.length&&e.addItems&&r.items?.length)e.addItems(r.items);else if(i.length&&e.searchGraph)for(let o of i.slice(0,20)){let s=o;
try{await e.searchGraph(s)}catch{}}return Ei(r.answer||"No answer.",{bad:r.understood===!1||r.missing}),GC(e,r),r}function $C(e){let t=sr("#ask");t&&(t.value=""),Ei(""),e.S.insightIds=null,e.S.insightKey=null,e.clearEncodings?.(),e.applyHighlight()}function Db(e){let t=sr("#ask"),n=sr("#ask-run");if(!t||!n)return;n.onclick=()=>nl(e,t.value).catch(r=>Ei(r.message,{bad:!0})),t.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),nl(e,t.value).catch(i=>Ei(i.message,{bad:!0})))};let a=sr("#ask-clear");a&&(a.onclick=()=>$C(e))}var ma=e=>document.querySelector(e),Ed=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),_d=null,Fb=null,al=null,Ad=null;function Ib(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];return t.forEachNode(o=>{if(!r.has(o)){if(n.scale?.hidden?.has(o)){i.push(o);return}a?.getNodeState(o)?.isHidden||i.push(o)}}),i.sort(),i}function Pb(e){return e.join("\0")}function Nb(e,t,{hidden:n=!1}={}){let a=ma("#layout-reco");if(a){if(n||!t){a.hidden=!0,a.innerHTML="";return}a.hidden=!1,a.innerHTML=`<p class="small"><b>Suggested layout: ${Ed(t.layout)}</b></p>
    <p class="small" id="layout-reco-reason">${Ed(t.reason)}</p>
    <div class="row"><button type="button" id="layout-reco-apply">Apply</button><button type="button" id="layout-reco-ignore">Ignore</button></div>`,ma("#layout-reco-apply").onclick=()=>Cd(e,t).catch(r=>e.toast?.(r.message)),ma("#layout-reco-ignore").onclick=()=>BC()}}function BC(){_d=Fb;let e=ma("#layout-reco");e&&(e.hidden=!0,e.innerHTML="")}async function Cd(e,t=Ad){if(!t?.layout)return null;await e.applyRecommendation(t);let n=ma("#layout-reco");return n&&!n.hidden&&(n.querySelector(".layout-reco-applied")||n.insertAdjacentHTML("beforeend",'<p class="muted small layout-reco-applied">Applied. Layout controls stay available.</p>')),t}async function _i(e){let t=Ib(e),n=Pb(t);if(Fb=n,_d&&_d===n)return Nb(e,null,{hidden:!0}),null;if(al===n)return Ad;al=n;try{let a=await e.send("/api/explore\
/layout-recommend",{ids:t});return Pb(Ib(e))!==n||(Ad=a,Nb(e,a)),a}catch(a){let r=ma("#layout-reco");return r&&(r.hidden=!1,r.innerHTML=`<p class="small bad">${Ed(a.message||"Could not suggest a layout.")}</p>`),null}finally{al===n&&(al=null)}}var Td=null;function zb(e){Td||(Td=setTimeout(()=>{Td=null,_i(e).catch(()=>{})},350))}function Ob(e){ma("#layout-reco")&&_i(e).catch(()=>{})}var WC=typeof process<"u"&&process.env?.MOTIFS_IMPL==="wrong",Md=3,Ld=4,UC=400,$b=8e3,jC=400,HC="sn:",Rd=[{id:"triangle",name:"Triangle",directed:!1,explanation:"Three nodes with a link between every pair (closed triple). Direction is ignored."},{id:"open-triad",name:"Open triad",directed:!1,explanation:"A node linked to two others that are not linked to each other. Direction is ignored."},{id:"star",name:"Star",directed:!1,explanation:"A centre linked to at least three leaves, with no links among those leaves. Direction is ignored."},{id:"hub",name:"Hub",directed:!1,explanation:"A node with undirected degree at least 4, shown with its neighbours. Direction is ignored."},{id:"square",name:"Square",directed:!1,explanation:"Four nodes joined in a 4-cycle. Chords are allowed. Direction is ign\
ored."},{id:"feed-forward",name:"Feed-forward loop",directed:!0,explanation:"A \u2192 B, B \u2192 C, and A \u2192 C: a shortcut over a two-step path. Link direction matters."},{id:"directed-cycle",name:"Directed 3-cycle",directed:!0,explanation:"A \u2192 B \u2192 C \u2192 A. Link direction matters."},{id:"chain",name:"Directed chain",directed:!0,explanation:"A \u2192 B \u2192 C with three distinct nodes. Link direction matters."}];function VC(e){return String(e||"").startsWith(HC)}function qC(e){return String(typeof e=="string"||typeof e=="number"?e:e?.id??"")}function KC(e){return{id:e?.id!=null?String(e.id):null,s:String(e?.s??e?.source??e?.fromId??""),t:String(e?.t??e?.target??e?.toId??""),directed:e?.directed!==!1}}function Bb(e,t){return e<t?`${e}\0${t}`:`${t}\0${e}`}function rl(e,t){
return`${e}\0${t}`}function XC(e={}){let t=new Set((e.hiddenIds||[]).map(String)),n=[],a=new Set;for(let i of e.nodes||[]){let o=qC(i);!o||t.has(o)||a.has(o)||(a.add(o),n.push(o))}let r=[];for(let[i,o]of(e.links||[]).entries()){let{id:s,s:l,t:c,directed:u}=KC(o);!l||!c||l===c||!a.has(l)||!a.has(c)||r.push({id:s||`e${i}`,s:l,t:c,directed:u})}return{nodes:n,links:r}}function Gb(e,t,n){let a=e.get(t);a&&a.add(n)}function YC(e){let t=new Map(e.nodes.map(o=>[o,new Set])),n=new Map(e.nodes.map(o=>[o,new Set])),a=new Map(e.nodes.map(o=>[o,new Set])),r=new Map,i=new Map;for(let o of e.links){Gb(t,o.s,o.t),Gb(t,o.t,o.s);let s=Bb(o.s,o.t);if(r.has(s)||r.set(s,[]),r.get(s).push(o.id),o.directed){n.get(o.s).add(o.t),a.get(o.t).add(o.s);let l=rl(o.s,o.t);i.has(l)||i.set(l,[]),i.get(l).push(o.id)}else{n.
get(o.s).add(o.t),n.get(o.t).add(o.s),a.get(o.s).add(o.t),a.get(o.t).add(o.s);for(let l of[rl(o.s,o.t),rl(o.t,o.s)])i.has(l)||i.set(l,[]),i.get(l).push(o.id)}}return{undirected:t,out:n,inn:a,pairLinks:r,arcLinks:i}}function ZC(e,t){let n=new Set(t);return e.links.filter(a=>n.has(a.s)&&n.has(a.t)).map(a=>a.id)}function Ai(e,t){let n=[];for(let a=0;a<t.length;a++)for(let r=a+1;r<t.length;r++){let i=e.pairLinks.get(Bb(t[a],t[r]));i&&n.push(...i)}return n}function Dd(e,t){let n=[],a=new Set;for(let[r,i]of t)for(let o of e.arcLinks.get(rl(r,i))||[])a.has(o)||(a.add(o),n.push(o));return n}function We(e,t){return t?typeof t=="function"?t(e)||e:t[e]||e:e}function Id(e,t){return e.map(n=>We(n,t)).join(", ")}function gn(e,t,n,a,r,i={}){return{kind:e,id:t,nodeIds:n,linkIds:a,explanation:r,...i}}function Wb(e,{
directed:t=!1}={}){let n=e.length,a=null,r=t?[e]:[e,[...e].reverse()];for(let i of r)for(let o=0;o<n;o++){let l=[...i.slice(o),...i.slice(0,o)].join("\0");(a==null||l<a)&&(a=l)}return a.split("\0")}function Nn(e,t){return Date.now()-e>t}function Fn(e,t,n,a,r){return e.length>=n?(a[r]=!0,!1):(e.push(t),!0)}function JC(e,t,n,a,r,i,o){let s=[],l=new Set,c=[...e.nodes].sort();for(let u of c){if(Nn(i,o)){r.triangle=!0,r.time=!0;break}let d=[...t.undirected.get(u)||[]].filter(f=>f>u).sort();for(let f=0;f<d.length;f++){let p=d[f],g=t.undirected.get(p)||new Set;for(let m=f+1;m<d.length;m++){let y=d[m];if(!g.has(y))continue;let v=`${u}\0${p}\0${y}`;if(l.has(v))continue;l.add(v);let b=[u,p,y],x=gn("triangle",`triangle:${v}`,b,Ai(t,b),`${Id(b,n)} form a triangle: each pair is linked.`);if(!Fn(s,x,a,r,
"triangle"))return s}}}return s}function QC(e,t,n,a,r,i,o){let s=[],l=[...e.nodes].sort();for(let c of l){if(Nn(i,o)){r["open-triad"]=!0,r.time=!0;break}let u=[...t.undirected.get(c)||[]].sort();for(let d=0;d<u.length;d++){let f=u[d],p=t.undirected.get(f)||new Set;for(let g=d+1;g<u.length;g++){let m=u[g];if(p.has(m))continue;let y=[c,f,m],v=gn("open-triad",`open-triad:${c}\0${f}\0${m}`,y,Ai(t,y),`${We(c,n)} is linked to ${We(f,n)} and ${We(m,n)}, which are not linked to each other.`);if(!Fn(s,v,a,r,"open-triad"))return s}}}return s}function eM(e,t){for(let n=0;n<t.length;n++){let a=e.undirected.get(t[n])||new Set;for(let r=n+1;r<t.length;r++)if(a.has(t[r]))return!1}return!0}function tM(e,t,n,a,r,i,o){let s=[],l=e.nodes.map(c=>({id:c,deg:(t.undirected.get(c)||new Set).size})).filter(c=>c.deg>=
Md).sort((c,u)=>u.deg-c.deg||c.id.localeCompare(u.id));for(let{id:c}of l){if(Nn(i,o)){r.star=!0,r.time=!0;break}let u=[...t.undirected.get(c)||[]].sort();if(!eM(t,u))continue;let d=[c,...u],f=gn("star",`star:${c}`,d,Ai(t,d),`${We(c,n)} is a star centre with ${u.length} leaves and no links among those leaves.`,{leaves:u.length});if(!Fn(s,f,a,r,"star"))return s}return s}function nM(e,t,n,a,r,i,o){let s=[],l=e.nodes.map(c=>({id:c,deg:(t.undirected.get(c)||new Set).size})).filter(c=>c.deg>=Ld).sort((c,u)=>u.deg-c.deg||c.id.localeCompare(u.id));for(let{id:c,deg:u}of l){if(Nn(i,o)){r.hub=!0,r.time=!0;break}let d=[...t.undirected.get(c)||[]].sort(),f=[c,...d],p=gn("hub",`hub:${c}`,f,Ai(t,[c,...d]),`${We(c,n)} is a hub with undirected degree ${u}.`,{degree:u});if(!Fn(s,p,a,r,"hub"))return s}return s}
function aM(e,t,n,a,r,i,o){let s=[];if(e.nodes.length>$b)return r.square=!0,r.squareSkipped=!0,s;let l=new Set,c=[...e.nodes].sort();for(let u of c){if(Nn(i,o)){r.square=!0,r.time=!0;break}let d=[...t.undirected.get(u)||[]].sort();for(let f=0;f<d.length;f++){let p=d[f],g=t.undirected.get(p)||new Set;for(let m=f+1;m<d.length;m++){let y=d[m],v=t.undirected.get(y)||new Set,b=g.size<v.size?g:v,x=b===g?v:g;for(let S of b){if(S===u||S===p||S===y||!x.has(S))continue;let k=Wb([p,u,y,S]),w=k.join("\0");if(l.has(w))continue;l.add(w);let E=gn("square",`square:${w}`,k,Ai(t,k),`${Id(k,n)} form a 4-cycle.`);if(!Fn(s,E,a,r,"square"))return s}}}}return s}function rM(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(Nn(i,o)){r["feed-forward"]=!0,r.time=!0;break}for(let u of[...t.out.get(
c)||[]].sort())if(u!==c)for(let d of t.out.get(u)||[]){if(d===c||d===u||!(t.out.get(c)||new Set).has(d))continue;let f=`${c}\0${u}\0${d}`;if(l.has(f))continue;l.add(f);let p=[c,u,d],g=gn("feed-forward",`feed-forward:${f}`,p,Dd(t,[[c,u],[u,d],[c,d]]),`${We(c,n)} \u2192 ${We(u,n)} \u2192 ${We(d,n)}, with a shortcut ${We(c,n)} \u2192 ${We(d,n)}.`);if(!Fn(s,g,a,r,"feed-forward"))return s}}return s}function iM(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(Nn(i,o)){r["directed-cycle"]=!0,r.time=!0;break}for(let u of t.out.get(c)||[])if(!(u<=c))for(let d of t.out.get(u)||[]){if(d===c||d===u||d<=c||!(t.out.get(d)||new Set).has(c))continue;let f=Wb([c,u,d],{directed:!0}),p=f.join("\0");if(l.has(p))continue;l.add(p);let g=gn("directed-cycle",`directed-cycle:${p}`,f,Dd(t,[[f[0],
f[1]],[f[1],f[2]],[f[2],f[0]]]),`${We(f[0],n)} \u2192 ${We(f[1],n)} \u2192 ${We(f[2],n)} \u2192 ${We(f[0],n)}.`);if(!Fn(s,g,a,r,"directed-cycle"))return s}}return s}function oM(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(Nn(i,o)){r.chain=!0,r.time=!0;break}for(let u of[...t.out.get(c)||[]].sort())if(u!==c)for(let d of[...t.out.get(u)||[]].sort()){if(d===c||d===u)continue;let f=`${c}\0${u}\0${d}`;if(l.has(f))continue;l.add(f);let p=[c,u,d],g=gn("chain",`chain:${f}`,p,Dd(t,[[c,u],[u,d]]),`${We(c,n)} \u2192 ${We(u,n)} \u2192 ${We(d,n)}.`);if(!Fn(s,g,a,r,"chain"))return s}}return s}function sM(e,t){let n=new Map(e.nodes.map(i=>[i,new Set]));for(let i of e.links)n.get(i.s)?.add(i.t),n.get(i.t)?.add(i.s);let a=[];for(let i of e.nodes){let o=[...n.get(i)||[]];for(let s=0;s<
o.length;s++)for(let l=s+1;l<o.length;l++){let c=[o[s],i,o[l]].sort();a.push(gn("triangle",`triangle:wrong:${c.join("\0")}:${a.length}`,c,ZC(e,c),`Wrong: ${Id(c,t)} counted as a triangle without requiring the closing link.`))}}let r=[];return{triangle:a,"open-triad":r,star:r,hub:r,square:r,"feed-forward":a.map((i,o)=>({...i,kind:"feed-forward",id:`feed-forward:wrong:${o}`})),"directed-cycle":r,chain:r}}function lM(e,t){let n={};for(let a of e.nodes)n[a]={triangle:0,"open-triad":0,star:0,hub:0,square:0,"feed-forward":0,"directed-cycle":0,chain:0};for(let a of Rd)for(let r of t[a.id]||[])for(let i of r.nodeIds)n[i]&&(n[i][a.id]+=1);return n}function cM(e,t){let n=[];for(let a of Rd){let r=(t[a.id]||[]).filter(i=>i.nodeIds.includes(e));r.length&&n.push({type:a.id,name:a.name,count:r.length,instanceIds:r.
map(i=>i.id)})}return n}function Ub(e={},{labels:t=null,wrong:n=WC,cap:a=UC,timeBudgetMs:r=jC}={}){let i=XC(e),o=i.nodes.filter(VC),s={},l=Date.now(),c=YC(i),u=n?sM(i,t):{triangle:JC(i,c,t,a,s,l,r),"open-triad":QC(i,c,t,a,s,l,r),star:tM(i,c,t,a,s,l,r),hub:nM(i,c,t,a,s,l,r),square:aM(i,c,t,a,s,l,r),"feed-forward":rM(i,c,t,a,s,l,r),"directed-cycle":iM(i,c,t,a,s,l,r),chain:oM(i,c,t,a,s,l,r)},d=Rd.map(f=>({...f,count:(u[f.id]||[]).length,truncated:!!s[f.id],instances:u[f.id]||[]}));return{graph:i,supernodes:o,types:d,byType:u,participation:lM(i,u),membershipOf:f=>cM(f,u),truncated:Object.keys(s).some(f=>s[f]),caps:{perType:a,timeBudgetMs:r,squaresSkippedAbove:$b,starMinLeaves:Md,hubMinDegree:Ld},flags:s,rules:{selfLinks:"ignored",parallelLinks:"collapsed for detection; every parallel link amon\
g the motif nodes is highlighted",undirected:"triangles, open triads, stars, hubs, and squares treat links as undirected",directed:"feed-forward loops, directed 3-cycles, and chains use link direction; undirected links count both ways",triangle:"three nodes with an undirected link between every pair",openTriad:"exactly two of the three undirected pairs are linked",star:`centre with at least ${Md} neighbours and no links among those neighbours`,hub:`undirected degree at least ${Ld}`,square:"four distinct nodes with undirected edges forming a cycle; chords allowed",feedForward:"directed arcs A\u2192B, B\u2192C, and A\u2192C",directedCycle:"directed arcs A\u2192B, B\u2192C, and C\u2192A",chain:"directed path A\u2192B\u2192C on three distinct nodes",supernodes:"visible supernodes are analysed \
as single nodes; hidden members are left out",cap:`at most ${a} instances per motif type; enumeration also stops after ${r} ms`},ms:Date.now()-l}}function jb(e,{typeId:t=null,instanceId:n=null,allOfType:a=!1}={}){if(!e)return{nodeIds:[],linkIds:[]};let r=[];if(n)for(let s of e.types){let l=s.instances.find(c=>c.id===n);if(l){r=[l];break}}else a&&t&&(r=e.byType[t]||[]);let i=new Set,o=new Set;for(let s of r){for(let l of s.nodeIds)i.add(l);for(let l of s.linkIds)o.add(l)}return{nodeIds:[...i],linkIds:[...o]}}function Hb(e,t="triangle"){let n={};if(!e?.participation)return n;for(let[a,r]of Object.entries(e.participation))n[a]=r[t]||0;return n}var Ye=e=>document.querySelector(e),lr=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Pd=60;function uM(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];t.forEachNode(l=>{r.has(l)||a?.getNodeState(l)?.isHidden||i.push(l)});let o=new Set(i),s=[];return t.forEachEdge((l,c,u,d)=>{if(!o.has(u)||!o.has(d)||a?.getEdgeState(l)?.isHidden)return;let f=c.item||{};s.push({id:l,s:u,t:d,directed:f.directed!==!1})}),{nodes:i,links:s}}function qb(e,t){return e?.types.find(n=>n.id===t)||null}function dM(e,t){if(!e)return null;for(let n of e.types){let a=n.instances.find(r=>r.id===t);if(a)return a}return null}function fM(e){let t=e.S.motifs;if(!t)return[];let n=e.S.motifType;return n&&t.byType[n]?t.byType[n]:t.types.flatMap(a=>a.instances)}function Kb(e,t,{key:n=null,
typeId:a=null,all:r=!1}={}){e.S.motifKey=n,e.S.motifType=a,e.S.motifAll=r,e.S.motifIds={nodeIds:t.nodeIds.filter(o=>e.graph.hasNode(o)),linkIds:t.linkIds.filter(o=>e.graph.hasEdge(o))},e.S.pathIds=null,e.S.insightIds=null,e.S.insightKey=null,e.S.selected=new Set(e.S.motifIds.nodeIds),e.S.selectedLinks=new Set(e.S.motifIds.linkIds),e.applyHighlight();let i=e.S.motifIds.nodeIds;i.length===1&&e.graph.hasNode(i[0])?e.fitCamera?.([i[0],...e.graph.neighbors(i[0])]):i.length>1&&e.fitCamera?.(i)}function Ci(e){let t=Ye("#motifs-list");if(!t)return;let n=e.S.motifs;if(!n){t.innerHTML='<p class="muted small">Find triangles and other small repeated patterns on the visible graph.</p>';let s=Ye("#motifs-selected");s&&(s.textContent="");return}let a=s=>e.label?.(s)||s,r=n.truncated?` \xB7 capped at ${n.
caps.perType} per type or ${n.caps.timeBudgetMs} ms`:"",i=`<p class="muted small">${n.graph.nodes.length} visible nodes \xB7 self-links ignored \xB7 parallel links collapsed${r}</p>`;for(let s of n.types){let l=s.truncated?"+":"";if(i+=`<div class="motif-h"><span>${lr(s.name)} \xB7 ${s.count}${l}</span><button type="button" class="motif-all" data-motif-all="${lr(s.id)}" title="Highlight every ${lr(s.name)} instance">All</button></div>`,i+=`<p class="muted small">${lr(s.explanation)}</p>`,!s.instances.length){i+='<p class="muted small">None on the visible graph.</p>';continue}let c=s.instances.slice(0,Pd);i+=c.map(u=>{let d=u.nodeIds.map(f=>a(f)).join(" \xB7 ");return`<div class="motif-item" data-motif="${lr(u.id)}"><b>${lr(d)}</b></div>`}).join(""),s.instances.length>Pd&&(i+=`<p class="mut\
ed small">Showing ${Pd} of ${s.instances.length}. Prev/Next steps through every stored instance.</p>`)}t.innerHTML=i;let o=e.S.motifKey;o&&t.querySelector(`[data-motif="${CSS.escape(o)}"]`)?.classList.add("on"),Nd(e)}function Nd(e){let t=Ye("#motifs-selected");if(!t)return;let n=e.S.motifs,a=[...e.S.selected||[]];if(!n||a.length!==1){t.textContent="";return}let r=n.membershipOf(a[0]),i=e.label?.(a[0])||a[0];if(!r.length){t.textContent=`${i} is in none of the stored motifs.`;return}t.textContent=`${i}: `+r.map(o=>`${o.count} ${o.name}`).join(", ")}function Fd(e){let t=uM(e),n=Ub(t,{labels:r=>e.label?.(r)||r});e.S.motifs=n,e.S.motifKey=null,e.S.motifType=null,e.S.motifAll=!1,e.S.motifIds=null,Ci(e);let a=n.types.filter(r=>r.count).map(r=>`${r.count} ${r.name.toLowerCase()}`).join(", ");return e.
toast?.(a||"No motifs on the visible graph"),n}function ol(e,t){let n=dM(e.S.motifs,t);if(!n)return null;Kb(e,{nodeIds:n.nodeIds,linkIds:n.linkIds},{key:n.id,typeId:n.kind,all:!1}),Ci(e);let a=Ye("#motifs-detail");return a&&(a.textContent=n.explanation),n}function zd(e,t){let n=qb(e.S.motifs,t);if(!n)return null;let a=jb(e.S.motifs,{typeId:t,allOfType:!0});Kb(e,a,{key:null,typeId:t,all:!0}),Ci(e);let r=Ye("#motifs-detail");return r&&(r.textContent=n.count?`Highlighting all ${n.count} ${n.name.toLowerCase()} instance${n.count===1?"":"s"}.`:`No ${n.name.toLowerCase()} instances on the visible graph.`),n}function il(e,t){let n=fM(e);if(!n.length)return null;let a=n.findIndex(i=>i.id===e.S.motifKey),r=a<0?t>0?0:n.length-1:(a+t+n.length)%n.length;return ol(e,n[r].id)}function hM(e){e.S.motifs=null,
e.S.motifKey=null,e.S.motifType=null,e.S.motifAll=!1,e.S.motifIds=null;let t=Ye("#motifs-detail");t&&(t.textContent="");let n=Ye("#motifs-selected");n&&(n.textContent=""),Ci(e),e.applyHighlight()}function Vb(e,t,n="triangle"){let a=e.S.motifs;if(!a)return e.toast?.("Find motifs first"),null;let r=Hb(a,n),i=qb(a,n);return e.mapTo?.(t,{algo:`${i?.name||n} count`,runId:`motifs:${n}`,kind:"numeric",level:"node",values:r,request:{algo:`motifs:${n}`,scopeKind:"visible"}}),r}function Xb(e){let t=Ye("#motifs-run");t&&(t.onclick=()=>Fd(e));let n=Ye("#motifs-clear");n&&(n.onclick=()=>hM(e));let a=Ye("#motifs-prev");a&&(a.onclick=()=>il(e,-1));let r=Ye("#motifs-next");r&&(r.onclick=()=>il(e,1));let i=Ye("#motifs-map-size");i&&(i.onclick=()=>Vb(e,"size",Ye("#motifs-map-type")?.value||"triangle"));let o=Ye(
"#motifs-map-color");o&&(o.onclick=()=>Vb(e,"color",Ye("#motifs-map-type")?.value||"triangle"));let s=Ye("#motifs-list");s&&(s.onclick=l=>{let c=l.target.closest("[data-motif-all]");if(c){zd(e,c.dataset.motifAll);return}let u=l.target.closest("[data-motif]");u&&ol(e,u.dataset.motif)}),Ci(e)}var sl=typeof process<"u"&&process.env?.TEMPORAL_IMPL==="wrong",cr=1e3,Yb=20,gM=400,Od=[.5,1,2,4];function Jb(e){if(e==null||e==="")return null;if(typeof e=="number"&&Number.isFinite(e))return e<1e11?e*1e3:e;let t=Date.parse(e);return Number.isNaN(t)?null:t}function pM(e){return e?Jb(e.eventTime||e.updatedAt):null}function Gd(e){if(!e)return null;let t=pM(e);if(t!=null)return t;let n=e.properties||{};return Jb(n.date??n.time??n.ts??n.timestamp)}function ya(e){let t=Number(e);return!Number.isFinite(t)||t<=0?1:Od.includes(t)?t:Math.max(.25,Math.min(8,t))}function Qb(e,{step:t=Yb,speed:n=1}={}){let a=Number(e),r=Number.isFinite(a)?a:0;if(sl)return Math.max(0,Math.min(cr,Math.round(Math.random()*cr)));let i=Math.max(1,Number(t)||Yb)*ya(n);return Math.min(cr,r+i)}function $d(e){return Number(e)>=cr}function e0(e=1){return Math.max(40,gM/ya(e))}function t0(e){let t={};for(let n of e||[]){let a=n?.id;a!=null&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&(t[a]={x:n.x,y:n.y})}return t}function n0(e,t){let n=[...t||[]];return sl?n.map((a,r)=>({...a,x:(Number.isFinite(a.x)?a.x:0)+80+r*3,y:(Number.isFinite(a.y)?a.y:0)-60-r*2})):n.map(a=>{let r=e?.[a.id];return r?{...a,x:r.x,y:r.y}:{...a}})}function Zb(e){return`${e.kind==="link"?"link":"node"}:${e.type||"item"}`}function a0(e,{width:t=640,height:n=280,pad:a=28,tMin:r=null,tMax:i=null,timeCut:o=null}={}){let s=[];for(let v of e||[]){let b=Gd(v);b!=null&&s.push({id:v.id,kind:v.kind==="link"?"link":"node",type:v.type||"item",label:v.label||v.id,fromId:v.fromId||null,toId:v.toId||null,t:b})}s.sort((v,b)=>v.t-b.t||String(v.id).localeCompare(String(b.id)));let l=r,c=i;(l==null||c==null)&&(l=s.length?s[0].t:0,c=s.length?s[s.length-1].t:1),c<=l&&(c=l+1);let u=[],d=new Map;for(let v of s){let b=Zb(v);d.has(b)||(d.set(b,u.length),u.push({key:b,kind:v.kind,type:v.type}))}let f=Math.max(1,t-a*2),p=Math.max(1,n-a*2),g=u.length?p/u.length:p,m=s.map(v=>{let b=d.get(Zb(v)),x=sl?a:a+(v.t-l)/(c-l)*f,S=a+b*g+g/2;return{...v,lane:b,x,y:S,afterCut:o!=
null&&v.t>o}}),y=o==null?null:a+(Math.min(c,Math.max(l,o))-l)/(c-l)*f;return{tMin:l,tMax:c,width:t,height:n,pad:a,lanes:u,marks:m,playheadX:y,timeFields:["eventTime","updatedAt","properties.date","properties.time","properties.ts"]}}function r0(e,t,n,a=7){if(!e?.marks?.length)return null;let r=null,i=a;for(let o of e.marks){let s=Math.hypot(o.x-t,o.y-n);s<=i&&(r=o,i=s)}return r}function i0(e){let t=e||{};return sl?"history unavailable":`${t.added??0} added, ${t.removed??0} removed, ${t.changed??0} changed between the two times.`}function o0(e,t=600,n=36){let a=e?.buckets||[],r=e?.from??0,i=e?.to??r,o=e?.bucketMs||1,s=Math.max(1,...a.map(c=>c.count||0)),l=Math.max(1,i-r+o);return a.map(c=>({at:c.at,count:c.count,x:(c.at-r)/l*t,y:n-2-(n-4)*(c.count||0)/s,w:Math.max(2,t/Math.max(1,a.length)-1),
h:(n-4)*(c.count||0)/s}))}function Bd(e){return new Date(e-new Date(e).getTimezoneOffset()*6e4).toISOString().slice(0,19)}var ve=e=>document.querySelector(e),pt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ll=e=>new Date(e).toLocaleString();async function s0(e){let t=await fetch(e),a=(t.headers.get("content-type")||"").includes("json")?await t.json():await t.text();if(!t.ok)throw new Error(a?.error||a||t.statusText);return a}function mM(e){let t=[];for(let n of e.store.items.values())t.push(n);return t}function l0(e){let t=[];return e.graph.forEachNode((n,a)=>t.push({id:n,x:a.x,y:a.y})),t}function yM(e){let t=t0(l0(e));return e.S.heldPositions=t,t}function vM(e){let t=e.S.heldPositions||{},n=n0(t,l0(e));for(let a of n)e.graph.hasNode(a.id)&&(!Number.isFinite(a.x)||!Number.isFinite(a.y)||e.graph.mergeNodeAttributes(a.id,{x:a.x,y:a.y,placed:!0}))}function Wd(e){
yM(e),e.applyVisibility(),vM(e),e.renderer?.()?.refresh?.(),e.S.eventsOpen&&cl(e)}function c0(e){let t=ve("#time-play");t&&(t.textContent=e?"Pause":"Play",t.setAttribute("aria-pressed",e?"true":"false"))}function ur(e){e.S.playbackTimer&&(clearTimeout(e.S.playbackTimer),e.S.playbackTimer=null),e.S.playbackPlaying=!1,c0(!1)}function Ud(e){let t=ve("#time");if(!t)return Number(cr);let n=ya(ve("#time-speed")?.value||e.S.playbackSpeed||1),a=Qb(t.value,{speed:n});return t.value=String(Math.round(a)),e.onTime(),$d(t.value)&&ur(e),Number(t.value)}function u0(e){if(!e.S.playbackPlaying)return;let t=ya(ve("#time-speed")?.value||e.S.playbackSpeed||1);e.S.playbackTimer=setTimeout(()=>{e.S.playbackTimer=null,e.S.playbackPlaying&&(Ud(e),e.S.playbackPlaying&&u0(e))},e0(t))}function jd(e){let t=ve("#time");
t&&(($d(t.value)||e.S.live)&&(t.value="0",e.onTime()),e.S.playbackPlaying=!0,e.S.playbackSpeed=ya(ve("#time-speed")?.value||1),c0(!0),u0(e))}function bM(e){e.S.playbackPlaying?ur(e):jd(e)}function d0(e,t){t!=="events"&&e.S.eventsOpen&&va(e,!1),t!=="history"&&e.S.historyOpen&&ba(e,!1),t!=="matrix"&&e.S.matrixOpen&&e.setMatrixOpen?.(!1),t!=="projection"&&e.S.projectionOpen&&e.setProjectionOpen?.(!1),t!=="flow"&&e.S.flowOpen&&e.setFlowOpen?.(!1)}function va(e,t){e.S.eventsOpen=!!t;let n=ve("#events-view");n&&(n.hidden=!e.S.eventsOpen),document.body.classList.toggle("events-open",e.S.eventsOpen),e.S.eventsOpen&&(d0(e,"events"),cl(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}function cl(e){let t=ve("#events-canvas"),n=ve("#events-note");if(!t)return null;let a=ve("#events-plot"),r=Math.
max(280,a?.clientWidth||520),i=Math.max(180,a?.clientHeight||280);t.width=r,t.height=i;let o=a0(mM(e),{width:r,height:i,tMin:e.timeMin?.()??null,tMax:e.timeMax?.()??null,timeCut:e.S.timeCut});e.S.eventPlot=o;let s=t.getContext("2d"),l=document.documentElement.dataset.theme==="dark";s.fillStyle=l?"#111827":"#F7F8FB",s.fillRect(0,0,r,i),s.strokeStyle=l?"#374151":"#E3E7EE",s.fillStyle=l?"#D1D5DB":"#5B6475",s.font="11px system-ui, sans-serif";let c=o.lanes.length?(i-o.pad*2)/o.lanes.length:i;for(let d=0;d<o.lanes.length;d++){let f=o.pad+(d+.5)*c;s.beginPath(),s.moveTo(o.pad,f),s.lineTo(r-o.pad,f),s.stroke(),c>=14&&s.fillText(`${o.lanes[d].kind} ${o.lanes[d].type}`,4,f-4)}if(s.fillStyle=l?"#9CA3AF":"#5B6475",o.tMin!=null){s.fillText(new Date(o.tMin).toLocaleString(),o.pad,i-8);let d=new Date(o.
tMax).toLocaleString();s.fillText(d,Math.max(o.pad,r-o.pad-s.measureText(d).width),i-8)}let u=e.S.bursts?.found?e.burstBands?.(o,e.S.bursts)||[]:[];for(let d of u)s.fillStyle=l?"rgba(217, 119, 6, 0.28)":"rgba(217, 119, 6, 0.22)",s.fillRect(d.x,o.pad-4,d.w,i-o.pad*2+8);for(let d of o.marks)s.globalAlpha=d.afterCut?.28:1,s.fillStyle=d.kind==="link"?"#C2410C":"#1F5FD1",d.kind==="link"?s.fillRect(d.x-1.5,d.y-7,3,14):(s.beginPath(),s.arc(d.x,d.y,4,0,Math.PI*2),s.fill());return s.globalAlpha=1,o.playheadX!=null&&(s.strokeStyle="#D97706",s.beginPath(),s.moveTo(o.playheadX,o.pad-6),s.lineTo(o.playheadX,i-o.pad+6),s.stroke()),n&&(n.textContent=o.marks.length?`${o.marks.length} timed items \xB7 lanes by kind and type \xB7 time from eventTime, else updatedAt, else date/time/ts`:"No items have eventTi\
me, updatedAt, or a date/time/ts property."),o}function ba(e,t){e.S.historyOpen=!!t;let n=ve("#history-view");n&&(n.hidden=!e.S.historyOpen),document.body.classList.toggle("history-open",e.S.historyOpen),e.S.historyOpen&&(d0(e,"history"),xM(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}async function xM(e){let t=ve("#history-body");if(!t)return;t.innerHTML='<p class="muted">Loading history\u2026</p>';let n;try{n=await s0("/api/explore/x/history/timeline")}catch(o){t.innerHTML=`<p class="muted">${pt(o.message)}</p>`;return}if(!n.events){t.innerHTML='<p class="muted">No history yet. Changes are recorded from now on.</p>';return}let a=600,r=o0(n,a,36);t.innerHTML=`<div class="drow"><svg width="${a}" height="36" aria-label="Changes over time">${r.map(o=>`<rect x="${o.x}" y="${o.y}\
" width="${o.w}" height="${o.h}" fill="#93b4f5"><title>${pt(ll(o.at))}: ${o.count} changes</title></rect>`).join("")}</svg><span class="muted small">${n.events} changes recorded, ${pt(ll(n.from))} \u2013 ${pt(ll(n.to))}</span></div>
   <div class="drow"><label class="small">From <input type="datetime-local" step="1" id="h-from" value="${Bd(Math.round((n.from+n.to)/2))}"></label><label class="small">To <input type="datetime-local" step="1" id="h-to" value="${Bd(Date.now())}"></label>
   <button class="primary" id="h-go">Compare</button><button id="h-show" disabled title="Select the added and changed things that are on the graph">Select on graph</button><span id="h-sum" class="muted small" role="status"></span></div><div id="h-out"></div>`;let i=null;ve("#h-go").onclick=async()=>{let o=new Date(ve("#h-from").value).getTime(),s=new Date(ve("#h-to").value).getTime();try{i=await s0(`/api/explore/x/history/compare?from=${o}&to=${s}`)}catch(u){ve("#h-sum").textContent=u.message;return}let l=i0(i.summary);ve("#h-sum").textContent=l,e.toast?.(l);let c=(u,d)=>`<li class="${d}" data-id="${pt(u.id)}">${pt(u.type)} <b>${pt(u.label)}</b></li>`;ve("#h-out").innerHTML=`<div class="dcols"><div><h2>Added (${i.summary.added})</h2><ul>${i.added.slice(0,300).map(u=>c(u,"diff-add")).join("")}\
</ul></div>
      <div><h2>Removed (${i.summary.removed})</h2><ul>${i.removed.slice(0,300).map(u=>c(u,"diff-del")).join("")}</ul></div>
      <div><h2>Changed (${i.summary.changed})</h2><ul>${i.changed.slice(0,300).map(u=>`<li class="diff-chg" data-id="${pt(u.after.id)}">${pt(u.after.type)} <b>${pt(u.after.label)}</b><br><span class="small">${u.fields.map(d=>`${pt(d)}: <span class="diff-del">${pt(u.before.properties?.[d]??"\u2014")}</span> \u2192 <span class="diff-add">${pt(u.after.properties?.[d]??"\u2014")}</span>`).join("<br>")}</span></li>`).join("")}</ul></div></div>`;for(let u of ve("#h-out").querySelectorAll("li[data-id]"))u.onclick=()=>{e.graph.hasNode(u.dataset.id)?(e.select(u.dataset.id),e.fitCamera?.([u.dataset.id])):e.toast?.("Not on the graph right now (removed, or not loaded).")};ve("#h-show").disabled=!1,e.S.historyCompare=i},ve("#h-show").onclick=()=>{if(!i)return;let o=[...i.added.map(s=>s.id),...i.changed.
map(s=>s.after.id)].filter(s=>e.graph.hasNode(s));e.selectNodes?.(o),e.toast?.(`${o.length} added or changed things selected.`)}}function f0(e){e.S.playbackPlaying=!1,e.S.playbackSpeed=1,e.S.eventsOpen=!1,e.S.historyOpen=!1,e.S.heldPositions={};let t=ve("#time-play");t&&(t.onclick=()=>bM(e));let n=ve("#time-speed");n&&([...n.options].length||(n.innerHTML=Od.map(o=>`<option value="${o}" ${o===1?"selected":""}>${o}\xD7</option>`).join("")),n.onchange=()=>{e.S.playbackSpeed=ya(n.value)});let a=ve("#time");a&&a.addEventListener("pointerdown",()=>ur(e));let r=ve("#live");r&&r.addEventListener("change",()=>{r.checked&&ur(e)}),ve("#view-events")&&(ve("#view-events").onclick=()=>va(e,!e.S.eventsOpen)),ve("#view-history")&&(ve("#view-history").onclick=()=>ba(e,!e.S.historyOpen));let i=ve("#events-c\
anvas");i&&i.addEventListener("click",o=>{let s=i.getBoundingClientRect(),l=r0(e.S.eventPlot,o.clientX-s.left,o.clientY-s.top);if(!l)return;l.kind==="link"&&e.graph.hasEdge(l.id)?e.selectLink?.(l.id):e.graph.hasNode(l.id)&&(e.select(l.id),e.fitCamera?.([l.id]));let c=ve("#events-readout");c&&(c.textContent=`${l.kind} ${l.label} \xB7 ${ll(l.t)}`)})}var ul=typeof process<"u"&&process.env?.PATHS_IMPL==="wrong",Hd=e=>(Array.isArray(e)?e:e==null||e===""?[]:[e]).map(String).filter(Boolean),h0=e=>{let t=Hd(e);return t.length?new Set(t):null};function g0(e={}){let t=ul?null:h0(e.allowedLinkTypes??e.linkTypes),n=ul?null:h0(e.blockedLinkTypes),a=ul?[]:[...new Set(Hd(e.mustPass??e.mustPassNodes))],r=ul?[]:[...new Set(Hd(e.avoid??e.avoidNodes))];return{allowed:t,blocked:n,mustPass:a,avoid:r}}function Vd(e,{allowed:t,blocked:n}){let a=String(e?.type??"");return!(t&&!t.has(a)||n&&n.has(a))}var Li=typeof process<"u"&&process.env?.TEMPORAL_METRICS_IMPL==="wrong";var SM=1e3,p0="This dataset has no usable time spread: timed items share one clock, or the clocks differ by less than one second (typical of a single ingest batch). Temporal metrics need a real time range.",Kd="No time-respecting path exists between these nodes. Links must be traversed in non-decreasing time order.",Mi={windows:12,factor:2,minCount:3,text:"Split [tMin, tMax] into 12 equal windows. Activity is the count of visible nodes and links whose plot time falls in the window. Baseline is the median window count. A window is a burst when its count is at least 3 and at least twice max(baseline, 1)."},wM=6,kM=1,m0=.5,y0=.3;function Ri(e){let t=Array.isArray(e?.nodes)?e.nodes:[],n=Array.isArray(e?.links)?e.links:[];return{nodes:t,links:n}}function Nt(e){return Gd(e)}function dr(e){let t=[];
for(let o of e||[]){let s=Nt(o);s!=null&&t.push(s)}if(!t.length)return{usable:!1,timed:0,distinct:0,min:null,max:null,message:(e||[]).length?p0:"No visible nodes or links are available for temporal metrics."};let n=t[0],a=t[0],r=new Set(t);for(let o of t)o<n&&(n=o),o>a&&(a=o);let i=r.size>=2&&a-n>=SM;return{usable:i,timed:t.length,distinct:r.size,min:n,max:a,message:i?null:p0}}function S0(e,t){let n=Nt(e);if(n!=null)return n;let a=t.get(e?.toId),r=t.get(e?.fromId);return Nt(a)??Nt(r)}function w0(e){return new Map((e||[]).map(t=>[String(t.id),t]))}function TM(e,t){return(e||[]).find(n=>String(n.id)===String(t))}function qd(e,t){return e.time-t.time||e.hops-t.hops||(e.node<t.node?-1:e.node>t.node?1:0)}var dl=class{constructor(){this.a=[]}get size(){return this.a.length}push(t){let n=this.a;n.
push(t);let a=n.length-1;for(;a>0;){let r=a-1>>1;if(qd(n[r],t)<=0)break;n[a]=n[r],a=r}n[a]=t}pop(){let t=this.a;if(!t.length)return null;let n=t[0],a=t.pop();if(!t.length)return n;let r=0;for(;;){let i=r*2+1;if(i>=t.length||(i+1<t.length&&qd(t[i+1],t[i])<0&&i++,qd(a,t[i])<=0))break;t[r]=t[i],r=i}return t[r]=a,n}};function v0(e,t,n){let a=e.get(t);return a==null?n:n|1<<a}function k0(e,t,{directed:n,allowed:a,blocked:r,avoid:i,from:o,to:s}){let l=new Set((i||[]).filter(d=>d!==o&&d!==s)),c=new Map,u=(d,f,p,g)=>{c.has(d)||c.set(d,[]),c.get(d).push({id:f,linkId:p.id,time:g,type:p.type})};for(let d of e){if(!d||d.fromId===d.toId||!Vd(d,{allowed:a,blocked:r})||l.has(d.fromId)||l.has(d.toId))continue;let f=S0(d,t);if(f==null)continue;let p=!n||d.directed===!1;u(d.fromId,d.toId,d,f),p&&u(d.toId,d.fromId,
d,f)}for(let d of c.values())d.sort((f,p)=>f.time-p.time||(f.id<p.id?-1:f.id>p.id?1:0)||(f.linkId<p.linkId?-1:1));return{adj:c,banned:l}}function T0(e,t,n,a){return t.map((r,i)=>{let o=n.get(r),s=S0(o,a);return{linkId:r,fromId:e[i],toId:e[i+1],time:s}})}function E0(e,t={}){let{nodes:n,links:a}=Ri(e),r=String(t.from??""),i=String(t.to??""),o=Math.max(1,Math.min(8,Number(t.maxHops)||8)),s=!!t.directed,l=dr([...n,...a]);if(!l.usable)return{found:!1,reason:"no-spread",message:l.message,path:null,spread:l};let c=w0(n),u=new Map(a.map(E=>[E.id,E])),{allowed:d,blocked:f,mustPass:p,avoid:g}=g0(t);if(Li)return EM(e,{from:r,to:i,maxHops:o,directed:s,allowed:d,blocked:f,mustPass:p,avoid:g,nodesById:c,linksById:u,spread:l});if(!c.has(r)||!c.has(i))return{found:!1,reason:"missing",message:"start or end is not on the visible graph",path:null,spread:l};if(r===i)return{found:!0,path:{nodeIds:[r],linkIds:[],hops:0,hopTimes:[],arrival:Nt(c.get(r)),departure:Nt(c.get(r))},spread:l};let{adj:m,banned:y}=k0(a,c,{directed:s,allowed:d,blocked:f,avoid:g,from:r,to:i}),
v=p.filter(E=>E!==r&&E!==i);if(v.some(E=>y.has(E)||g.includes(E)))return{found:!1,reason:"constraints",message:Kd,path:null,spread:l};let b=new Map(v.map((E,_)=>[E,_])),x=v.length?(1<<v.length)-1:0,S=v0(b,r,0),k=new dl,w=new Map;for(k.push({node:r,time:-1/0,hops:0,mask:S,nodeIds:[r],linkIds:[]}),w.set(`${r}|${S}`,-1/0);k.size;){let E=k.pop(),_=`${E.node}|${E.mask}`;if(w.get(_)!==E.time)continue;if(E.node===i&&E.mask===x){let A=T0(E.nodeIds,E.linkIds,u,c);return{found:!0,path:{nodeIds:E.nodeIds,linkIds:E.linkIds,hops:E.hops,hopTimes:A,departure:A[0]?.time??null,arrival:A.length?A[A.length-1].time:E.time},spread:l}}if(E.hops>=o)continue;let T=new Set(E.nodeIds);for(let A of m.get(E.node)||[]){if(y.has(A.id)&&A.id!==i||T.has(A.id)||A.time<E.time)continue;let D=E.hops+1,C=v0(b,A.id,E.mask),L=`${A.
id}|${C}`;w.has(L)&&w.get(L)<=A.time||(w.set(L,A.time),k.push({node:A.id,time:A.time,hops:D,mask:C,nodeIds:[...E.nodeIds,A.id],linkIds:[...E.linkIds,A.linkId]}))}}return{found:!1,reason:"none",message:Kd,path:null,spread:l}}function EM(e,{from:t,to:n,maxHops:a,directed:r,allowed:i,blocked:o,avoid:s,nodesById:l,linksById:c,spread:u}){let{links:d}=Ri(e),f=new Map,p=(y,v,b)=>{f.has(y)||f.set(y,[]),f.get(y).push({id:v,linkId:b.id})};for(let y of d)Vd(y,{allowed:i,blocked:o})&&(s.includes(y.fromId)||s.includes(y.toId)||(p(y.fromId,y.toId,y),(!r||y.directed===!1)&&p(y.toId,y.fromId,y)));let g=[{node:t,nodeIds:[t],linkIds:[]}],m=new Set([t]);for(;g.length;){let y=g.shift();if(y.node===n){let v=T0(y.nodeIds,y.linkIds,c,l);return{found:!0,path:{nodeIds:y.nodeIds,linkIds:y.linkIds,hops:y.linkIds.length,
hopTimes:v,departure:v[0]?.time??null,arrival:v.at(-1)?.time??null},spread:u}}if(!(y.linkIds.length>=a))for(let v of f.get(y.node)||[])m.has(v.id)||(m.add(v.id),g.push({node:v.id,nodeIds:[...y.nodeIds,v.id],linkIds:[...y.linkIds,v.linkId]}))}return{found:!1,reason:"none",message:Kd,path:null,spread:u}}function _M(e,t,n){let a=new Map([[e,-1/0]]),r=new dl;for(r.push({node:e,time:-1/0,hops:0});r.size;){let i=r.pop();if(a.get(i.node)===i.time&&!(i.hops>=n))for(let o of t.get(i.node)||[]){if(o.time<i.time)continue;let s=a.get(o.id);s!=null&&s<=o.time||(a.set(o.id,o.time),r.push({node:o.id,time:o.time,hops:i.hops+1}))}}return a}function _0(e,t={}){let{nodes:n,links:a}=Ri(e),r=n.map(p=>String(p.id)),i=dr([...n,...a]);if(!i.usable)return{found:!1,reason:"no-spread",message:i.message,values:{},spread:i,algo:"temporal_closeness"};if(Li)return{found:!0,values:Object.fromEntries(r.map(g=>[g,Nt(TM(n,g))||0])),spread:i,algo:"temporal_closeness",message:null};let o=!!t.directed,s=Math.max(1,Math.min(12,Number(t.maxHops)||8)),l=w0(n),{adj:c}=k0(a,l,{directed:o,allowed:null,blocked:null,avoid:[],from:null,
to:null}),u=r.length,d={},f=i.min;for(let p of r){let g=_M(p,c,s),m=1,y=0,v=Math.max(1,i.max-i.min);for(let b of r){if(b===p)continue;let x=g.get(b);if(x==null||x===-1/0)continue;let S=Math.max(1/v,(x-f)/v);y+=S,m++}d[p]=m>1&&u>1&&y>0?(m-1)/(u-1)*((m-1)/y):0}return{found:!0,values:d,spread:i,algo:"temporal_closeness",message:null,level:"node",kind:"numeric"}}function AM(e,t,n){let a=e.filter(o=>{let s=Nt(o);return s==null||s<=n}),r=new Set(a.map(o=>String(o.id))),i=t.filter(o=>{if(!r.has(String(o.fromId))||!r.has(String(o.toId)))return!1;let s=Nt(o);return s==null||s<=n});return{nodes:a.map(o=>String(o.id)),links:i.map(o=>({id:o.id,s:String(o.fromId),t:String(o.toId),directed:o.directed!==!1}))}}function CM(e){let t=new Map;for(let[n,a]of Object.entries(e||{})){let r=String(a);t.has(r)||t.
set(r,[]),t.get(r).push(n)}return[...t.entries()].map(([n,a])=>({id:n,members:a.sort()})).sort((n,a)=>a.members.length-n.members.length||n.id.localeCompare(a.id))}function b0(e,t){let n=new Set(e),a=new Set(t),r=0;for(let o of n)a.has(o)&&r++;let i=n.size+a.size-r;return i?r/i:0}function x0(e,t){if(!t.length)return 0;let n=new Set(t),a=0;for(let r of e)n.has(r)&&a++;return a/t.length}function MM(e,t){let n=[],a=t.map(i=>({...i,sources:[]})),r=e.map(i=>({...i,targets:[]}));for(let i=0;i<e.length;i++)for(let o=0;o<t.length;o++){let s=x0(t[o].members,e[i].members),l=x0(e[i].members,t[o].members);(s>=y0||l>=y0||b0(e[i].members,t[o].members)>=m0)&&(r[i].targets.push(o),a[o].sources.push(i))}for(let i=0;i<r.length;i++){let o=r[i].targets;o.length?o.length>1&&n.push({kind:"split",from:[e[i].id],to:o.
map(s=>t[s].id),members:e[i].members}):n.push({kind:"disappear",from:[e[i].id],to:[],members:e[i].members})}for(let i=0;i<a.length;i++){let o=a[i].sources;if(!o.length)n.push({kind:"appear",from:[],to:[t[i].id],members:t[i].members});else if(o.length>1)n.push({kind:"merge",from:o.map(s=>e[s].id),to:[t[i].id],members:t[i].members});else if(r[o[0]].targets.length===1){let s=b0(e[o[0]].members,t[i].members);n.push({kind:(s>=m0,"persist"),from:[e[o[0]].id],to:[t[i].id],members:t[i].members,jaccard:s})}}return n}function A0(e,t={}){let{nodes:n,links:a}=Ri(e),r=dr([...n,...a]);if(!r.usable)return{found:!1,reason:"no-spread",message:r.message,windows:[],events:[],spread:r};let i=Math.max(2,Math.min(12,Number(t.windows)||wM)),o=Number(t.seed)||kM,s=r.max-r.min,l=[];for(let u=1;u<=i;u++){let d=r.min+
s*u/i,f=AM(n,a,d),p=Li?{values:Object.fromEntries(f.nodes.map(m=>[m,0])),count:f.nodes.length?1:0}:Qs({nodes:f.nodes,links:f.links},{seed:o}),g=CM(p.values);l.push({index:u,cut:d,nodes:f.nodes.length,links:f.links.length,count:g.length,communities:g})}let c=[];for(let u=1;u<l.length;u++){let d=Li?l[u].communities.map(f=>({kind:"persist",from:[f.id],to:[f.id],members:f.members})):MM(l[u-1].communities,l[u].communities);c.push({from:l[u-1].index,to:l[u].index,cut:l[u].cut,changes:d})}return{found:!0,windows:l,events:c,spread:r,seed:o,message:null}}function LM(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function C0(e,t={}){let{nodes:n,links:a}=Ri(e),r=[...n,...a],i=dr(r);if(!i.usable)return{found:!1,reason:"no-spread",
message:i.message,windows:[],bursts:[],items:[],spread:i,rule:Mi};let o=Math.max(4,Math.min(24,Number(t.windows)||Mi.windows)),l=(i.max-i.min)/o,c=Array.from({length:o},(p,g)=>({index:g,start:i.min+g*l,end:g===o-1?i.max:i.min+(g+1)*l,count:0,itemIds:[]}));for(let p of r){let g=Nt(p);if(g==null)continue;let m=Math.floor((g-i.min)/l);m>=o&&(m=o-1),m<0&&(m=0),c[m].count++,c[m].itemIds.push(p.id)}let u=LM(c.map(p=>p.count)),d=[];for(let p of c){let g=Mi.factor*Math.max(u,1),m=Li?p.count>0:p.count>=Mi.minCount&&p.count>=g;p.burst=m,p.baseline=u,p.threshold=g,m&&d.push(p)}let f=[...new Set(d.flatMap(p=>p.itemIds))];return{found:!0,windows:c,bursts:d,items:f,baseline:u,spread:i,rule:Mi,message:d.length?null:"No burst windows: no time window is at least twice the median activity and at least 3 ite\
ms."}}var pn=e=>document.querySelector(e),zn=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),M0=e=>e==null||!Number.isFinite(e)?"\u2014":new Date(e).toLocaleString();function RM(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[],o=c=>{if(r.has(c)||n.manualHidden?.has(c))return;let u=e.store?.items?.get(c)||t.getNodeAttribute(c,"item")||{id:c};i.push({...u,id:c,kind:"node"})};t.forEachNode(c=>{a?.getNodeState(c)?.isHidden||o(c)}),i.length||t.forEachNode(c=>o(c));let s=new Set(i.map(c=>c.id)),l=[];return t.forEachEdge((c,u,d,f)=>{if(!s.has(d)||!s.has(f)||a?.getEdgeState(c)?.isHidden)return;let p=e.store?.items?.get(c)||u.item||t.getEdgeAttribute(c,"item")||{id:c,fromId:d,toId:f};l.push({...p,id:c,fromId:p.fromId||d,
toId:p.toId||f,kind:"link"})}),{nodes:i,links:l}}function fl(e){let t=RM(e),n=dr([...t.nodes,...t.links]);return{graph:t,spread:n}}function Zt(e,t){let n=pn(e);n&&(n.textContent=t||"")}function hl(e,t,n,a={}){let{graph:r,spread:i}=fl(e);if(!i.usable)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(i.message),Zt("#paths-temporal-note",i.message),{found:!1,message:i.message,paths:[],shortest:null,items:[]};let o=E0(r,{from:t,to:n,maxHops:a.maxHops,directed:a.directed,linkTypes:a.linkTypes,blockedLinkTypes:a.blockedLinkTypes,mustPass:a.mustPass,avoid:a.avoid});if(!o.found)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(o.message),Zt("#paths-temporal-note",o.message),{found:!1,message:o.message,paths:[],shortest:null,items:[]};let s={nodeIds:o.
path.nodeIds,linkIds:o.path.linkIds,hops:o.path.hops,cost:o.path.hops,hopTimes:o.path.hopTimes,arrival:o.path.arrival,departure:o.path.departure},l=(s.hopTimes||[]).map((c,u)=>`${u+1}. ${M0(c.time)}`).join(" \xB7 ");return Zt("#paths-temporal-note",l?`Hop times: ${l}`:"Time-respecting path"),{found:!0,temporal:!0,shortest:s,paths:[s],truncated:!1,items:[],message:null}}function gl(e){let{graph:t,spread:n}=fl(e),a="visible";if(!n.usable){e.toast?.(n.message);let g=pn("#algo-result");return g&&(g.innerHTML=`<p class="small">${zn(n.message)}</p>`),Zt("#temporal-metrics-note",n.message),null}let r=performance.now(),o=_0(t,{directed:!1,maxHops:8}).values||{},s=Object.values(o),l=1/0,c=-1/0,u=0;for(let g of s)g<l&&(l=g),g>c&&(c=g),u+=g;let d=Object.entries(o).sort((g,m)=>m[1]-g[1]||g[0].localeCompare(
m[0])).slice(0,20).map(([g,m])=>({id:g,value:m})),f={runId:`temporal-closeness-${Date.now()}`,algo:"temporal_closeness",level:"node",kind:"numeric",params:{directed:!1},scope:{kind:"ids",nodes:t.nodes.length,links:t.links.length},values:o,stats:{count:s.length,min:s.length?l:null,max:s.length?c:null,mean:s.length?u/s.length:null,ms:performance.now()-r,nodes:t.nodes.length,links:t.links.length},top:d,scopeKind:a,request:{algo:"temporal_closeness",params:{},scopeKind:a},message:"Temporal closeness from earliest-arrival time-respecting paths on the visible graph."};e.S.core.result=f,e.S.core.runs++;let p=pn("#algo-result");if(p){let g=`<p class="small"><b>temporal closeness</b> on ${t.nodes.length.toLocaleString()} visible nodes / ${t.links.length.toLocaleString()} links \xB7 earliest-arrival ti\
me-respecting paths</p>`,m=d.slice(0,8).map(y=>`<div class="top-item" data-id="${zn(y.id)}"><span>${zn(e.label?.(y.id)||y.id)}</span><span class="muted">${Number(y.value).toExponential(2)}</span></div>`).join("");p.innerHTML=g+m}return Zt("#temporal-metrics-note",f.message),f}function Xd(e,t){let n=pn("#evolving-communities");if(!n)return;if(!t){n.innerHTML="";return}if(!t.found){n.innerHTML=`<p class="muted small">${zn(t.message)}</p>`;return}let a=t.windows.map(s=>`<tr><td>${s.index}</td><td>${zn(M0(s.cut))}</td><td>${s.nodes}</td><td>${s.count}</td></tr>`).join(""),r=t.events.flatMap(s=>s.changes.map(l=>({step:s,ch:l}))),i=r.slice(0,40).map(({step:s,ch:l})=>`<tr><td>${s.from}\u2192${s.to}</td><td>${zn(l.kind)}</td><td>${zn((l.from||[]).join(","))} \u2192 ${zn((l.to||[]).join(","))}</td>\
<td>${l.members?.length??0}</td></tr>`).join(""),o=r.length>40?`<p class="muted small">${r.length-40} more community changes not shown.</p>`:"";n.innerHTML=`<p class="muted small">Leiden seed ${t.seed} on ${t.windows.length} cumulative cuts of the visible graph.</p>
    <table class="small temporal-table"><thead><tr><th>Cut</th><th>Time</th><th>Nodes</th><th>Communities</th></tr></thead><tbody>${a}</tbody></table>
    <table class="small temporal-table"><thead><tr><th>Step</th><th>Change</th><th>Ids</th><th>Size</th></tr></thead><tbody>${i||'<tr><td colspan="4">No community changes.</td></tr>'}</tbody></table>${o}`}function Yd(e){let{graph:t,spread:n}=fl(e);if(!n.usable)return e.S.evolving={found:!1,message:n.message},Xd(e,e.S.evolving),e.toast?.(n.message),e.S.evolving;let a=A0(t,{seed:1,windows:6});e.S.evolving=a,Xd(e,a);let r={};for(let i of a.events)for(let o of i.changes)r[o.kind]=(r[o.kind]||0)+1;return e.toast?.(`Communities across ${a.windows.length} cuts: ${r.persist||0} persist, ${r.split||0} split, ${r.merge||0} merge, ${r.appear||0} appear, ${r.disappear||0} disappear`),a}function Zd(e){let{graph:t,spread:n}=fl(e);if(!n.usable)return e.S.bursts={found:!1,message:n.message,bursts:[],items:[]},
e.S.insightIds=null,e.S.motifIds=null,e.applyHighlight?.(),Zt("#events-burst-note",n.message),e.toast?.(n.message),e.renderEventPlot?.(),e.S.bursts;let a=C0(t);e.S.bursts=a;let r=a.items.filter(s=>e.graph.hasNode(s)),i=a.items.filter(s=>e.graph.hasEdge(s));e.S.insightIds=a.bursts.length?{nodeIds:r,linkIds:i}:null,e.S.motifIds=null,e.S.pathIds=null,e.applyHighlight?.();let o=a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} \xB7 ${a.rule.text}`:a.message||a.rule.text;return Zt("#events-burst-note",o),e.toast?.(a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} highlighted`:o),e.renderEventPlot?.(),a}function L0(e,t){if(!e||!t?.bursts?.length)return[];let{tMin:n,tMax:a,pad:r,width:i}=e;if(n==null||a==null||a<=n)return[];let o=Math.max(1,i-r*
2);return t.bursts.map(s=>({x:r+(s.start-n)/(a-n)*o,w:Math.max(2,(s.end-s.start)/(a-n)*o),start:s.start,end:s.end,count:s.count}))}function DM(){let e=pn("#algo");if(e&&![...e.options].some(t=>t.value==="temporal_closeness")){let t=document.createElement("option");t.value="temporal_closeness",t.dataset.kind="numeric",t.dataset.level="node",t.textContent="Temporal closeness",e.appendChild(t)}}function R0(e){e.S.evolving=null,e.S.bursts=null,DM();let t=pn("#paths-mode");if(t&&![...t.options].some(i=>i.value==="temporal")){let i=document.createElement("option");i.value="temporal",i.textContent="time-respecting",t.appendChild(i)}let n=pn("#evolving-run");n&&(n.onclick=()=>Yd(e));let a=pn("#events-bursts");a&&(a.onclick=()=>Zd(e));let r=pn("#temporal-clear");r&&(r.onclick=()=>{e.S.evolving=null,
e.S.bursts=null,e.S.insightIds=null,Xd(e,null),Zt("#temporal-metrics-note",""),Zt("#events-burst-note",""),Zt("#paths-temporal-note",""),e.applyHighlight?.(),e.renderEventPlot?.()})}var eN=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function D0(e=[]){let t=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",n=new Map;if(t){for(let i of e)n.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return n}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((m,y)=>({x:m.x+(c?y.x2:y.x1),y:m.y+(c?y.y2:y.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},f={x:i.x2,y:i.y2},p=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:f.x+(u.x-f.x)*.72,y:f.y+(u.y-f.y)*.72},g={x:(d.x+f.x)/2+(p.x-(d.x+
f.x)/2)*.85,y:(d.y+f.y)/2+(p.y-(d.y+f.y)/2)*.85};n.set(i.id,[d,p,g,f])}return n}function Di(e,{view:t=null,present:n=!1}={}){return e==="map"?{run:!1,reason:"map"}:n?{run:!1,reason:"present"}:t?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Ft(e,t=["name","title","label"]){if(e.label)return e.label;for(let n of t){let a=e.properties?.[n];if(a!=null&&a!=="")return String(a)}return e.id}var Jd=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",I0={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function P0(e,t){return e?t==="label"||t==="name"?e.label??e.name??"":t==="type"?e.type??"":t==="id"?e.id??"":t.startsWith("properties.")?e.properties?.[t.slice(11)]??"":e.properties?.[t]??e[t]??"":""}function Qd(e,t){return Jd?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=P0(t,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function N0(e,t){return e?.templates?.[t]||null}function F0(e,t){return e?.edgeTemplates?.[t]||null}function z0(e,t,n){if(Jd||!e||!t)return!0;if(e.filterType&&t.type!==e.filterType)return!1;if(e.filterProperty){
let a=String(P0(t,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[n]||[]).includes(e.tagFilter))}function O0(e,t,n){let a={...e||{}},r=String(n||"").trim();if(!t||!r)return a;let i=new Set(a[t]||[]);return i.add(r),a[t]=[...i],a}function G0(e=[]){if(Jd)return[];let t=new Map;for(let n of e){let a=n?.type||"(none)";t.set(a,(t.get(a)||0)+1)}return[...t.entries()].sort((n,a)=>a[1]-n[1]||n[0].localeCompare(a[0]))}var fr=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function $0(e=[],t=[]){let n=new Set(t);return e.map(a=>({...a,selected:fr?!1:n.has(a.id)}))}function B0({linkedView:e="",designerTree:t=!1}={}){let n=e==="tree"||t;return fr?{linked:n,designer:n}:{linked:n,designer:!1}}function W0(e,t,n=[]){let a=e.get(t)||[];return fr?{alreadyShown:!1,children:n.length?[]:a}:n.includes(t)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function U0(e=[],t=[]){if(fr)return[];let n=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of t){if(!n.has(i.source)||!n.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:n.get(i.target).label,type:n.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:n.get(i.source).
label,type:n.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function j0(e=[],t=[]){let n=new Set(t),a=r=>fr?!1:n.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function ef(e){if(!e||fr)return[];let t=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"l\
abel",value:e.label||""},...Object.entries(t).map(([n,a])=>({name:n,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var pl=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",tf=.62,nf=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function H0(e,t,n){return Number.isFinite(e)?n>t?(e-t)/(n-t):.5:0}function V0(e,t,n){return pl?.2:e==null||!Number.isFinite(e)?tf:tf+(1-tf)*H0(e,t,n)}function q0(e,t,n){return pl||e==null||!Number.isFinite(e)?1.5:1.5+4*H0(e,t,n)}function IM(e){return pl?nf[0]:nf[Math.abs(Number(e)||0)%nf.length]}function PM(e){let t=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(t.length<=2)return t;let n=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-
2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function af(e=[],t={},n=8){if(pl)return[];let a=new Map;for(let r of e){let i=t[r.id];i==null||!Number.isFinite(r.x)||!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(f=>{let p=(f.w||0)/2+n,g=(f.h||0)/2+n;return[{x:f.x-p,y:f.y-g},{x:f.x+p,y:f.y-g},{x:f.x+p,y:f.y+g},{x:f.x-p,y:f.y+g}]}),s=PM(o),l=Math.min(...o.map(f=>f.x)),c=Math.min(...o.map(f=>f.y)),u=Math.max(...o.map(f=>f.x)),d=Math.max(...o.map(f=>f.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:IM(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var hr=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,rf=e=>Number.isFinite(e)&&e>=-90&&e<=90,of=e=>Number.isFinite(e)&&e>=-180&&e<=180,NM=["lat","latitude","y_lat"],FM=["lon","lng","long","longitude","x_lon"];function K0(e){if(!e||typeof e!="object")return null;let t=1/0,n=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=hr(o[0]),l=hr(o[1]);of(s)&&rf(l)&&(t=Math.min(t,s),a=Math.max(a,s),n=Math.min(n,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=K0(o);s&&(t=Math.min(t,s[0]),n=Math.min(n,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return t===1/0?null:[t,n,a,r]}function sf(e){let t=e?.properties||{},n=NaN,a=NaN;for(let o of NM)if(t[o]!=null){n=hr(t[o]);
break}for(let o of FM)if(t[o]!=null){a=hr(t[o]);break}if(rf(n)&&of(a))return{lat:n,lon:a};let r=t.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=hr(r.coordinates[0]),s=hr(r.coordinates[1]);return rf(s)&&of(o)?{lat:s,lon:o}:null}let i=K0(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function lf(e){let t=String(e??"").replace(/\s+/g," ").trim();return t?`Approximate location: ${t}`:""}var fN=5*1024*1024;var Y0="External layers are disabled in settings",zM="UNTRUSTED external data",On=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS\
 terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint",
"external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CI\
SA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*
1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"\
CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],SN=new Map(On.map(e=>[e.id,e]));function OM(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function GM(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function $M(e){if(typeof e!="string"||!e.trim())return null;try{let t=new URL(e.trim());return t.protocol!=="http:"&&t.protocol!=="https:"?null:t.toString()}catch{return null}}function cf(){return Object.fromEntries(On.map(e=>[e.id,!1]))}function ml(e,t){return t==null?(e||[]).slice():(e||[]).filter(n=>{let a=n?.time?Date.parse(n.time):NaN;return Number.isFinite(a)?a<=t:!0})}function X0(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;let n=Math.round(t/60);return n<60?`${n} min`:`${Math.round(n/60)} h`}function Z0({on:e=!1,enabled:t=!0,fetchedAt:n=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(t===!1)return"disabled";if(!e)return"off";let s=typeof n=="number"?n:n?Date.parse(n):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${X0(l)}`:`fresh ${X0(l)}`}function BM(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:$M(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.
geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?lf(e.matchedPlace):"",label:zM,actions:[],trust:"UNTRUSTED",origin:"external"}}function J0(e,t){return{card:BM(e),selection:t,actions:[]}}function Q0(e,{toggled:t={},timeCut:n=null}={}){let a=[];for(let r of On){if(!(r.geometry==="none"||r.placeMatch===!0)||!t[r.id])continue;let o=ml(e?.[r.id]?.items||[],n).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=lf(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{
sections:a,readOnly:!0,actions:[]}}function WM(e={}){return OM()||GM()?On.map(t=>t.id):On.filter(t=>e?.[t.id]===!0).map(t=>t.id)}async function ex({fetchImpl:e,toggled:t}={}){let n=WM(t);if(!n.length)return{fetched:!1,ids:n};let a=e||globalThis.fetch;for(let r of n)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:n}}var UM={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var jM="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function uf(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var Gn=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"st\
reamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"\
map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...On.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,
marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"\
U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],df=new Map(Gn.map(e=>[e.id,e]));function HM(e,{streamGeo:t=!1,portsLoaded:n=!1}={}){return e.requires==="streamGeo"?!!t:e.requires==="portsDataset"?!!n:!0}function VM(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function qM(e){return[e.label,...e.keywords||[],e.source||"",UM[e.group]||""].join(" ").toLowerCase()}function KM(e){let t=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&t.push(`Attribution: ${e.attribution}`),`${t.map(n=>n.replace(/\.+$/,"")).join(". ")}.`}function ax(e){return{title:KM(e),search:qM(e),external:e.origin==="external",controlType:VM(e)}}function ff(e,t){if(e?.origin==="external"&&e.kind==="toggle")return t?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!t?.[e.stateKey];case"choice":return e.id==="sg.grid"?(t?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function rx(e,t,n={}){return Gn.filter(a=>a.group===e&&HM(a,n)&&ff(a,t)).length}function ix(e,t={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?t.live?"live":null:
e.origin!=="external"?null:Z0({on:t.on===!0,enabled:t.enabled!==!1,fetchedAt:t.fetchedAt??null,ttlMs:t.ttlMs??e.refreshMs??0,stale:!!t.stale,error:t.error||null,now:t.now??Date.now()})}function hf({entry:e,on:t,count:n,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!t||n==null||!Number.isFinite(Number(n))?null:a?`${n} truncated`:String(n)}function ox(e,t){return!e||!t?null:e.id==="sg.points"?t.points:e.id==="sg.links"?t.links:e.id==="sg.grid"?t.grid?.kind&&t.grid.kind!=="none"?t.cells:null:e.id==="sg.heat"?t.heatCells??null:e.id==="sg.cluster"?t.clusters??null:null}function XM(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:cf()}}function yl(e,t){e.push(`map.layers: unknown layer ${t}`)}function tx(e,t=[]){if(e==null)return null;let n=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!n)return t.push("map.layers ignored"),null;let a=[];for(let r of n){if(typeof r!="string"){yl(t,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=df.get(s);if(!c||c.kind==="note"||c.kind==="action"){yl(t,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){yl(t,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):yl(t,s)}return a}function nx(e,t){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=cf(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let n of t){let a=n.indexOf("="),r=a===-1?n:
n.slice(0,a),i=a===-1?null:n.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function sx(e){let t=[];e.points&&t.push("sg.points"),e.links&&t.push("sg.links"),e.cluster&&t.push("sg.cluster"),e.heat&&t.push("sg.heat"),e.ports&&t.push("ref.ports");for(let n of On)e.osint?.[n.id]&&t.push(n.id);return t.push(`sg.grid=${e.grid?.kind||"none"}`),t.push(`ref.basemap=${e.basemap||"auto"}`),t.join(",")}function lx(e,t={}){let n={mode:t.mode||"graph",camera:t.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.
links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:sx(e).split(",").filter(Boolean)};return uf()||(n.projection=e.projection==="globe"?"globe":"flat"),n}function gf(e){let t=e?.get?e.get("layers"):e?.layers,n=e?.get?e.get("proj"):e?.proj;return{hasLayers:t!=null,layers:t==null?void 0:String(t),proj:n==null||n===""?void 0:String(n)}}function pf({saved:e=null,url:t={},webgl:n=!0,warnings:a=[]}={}){let r=XM(),i="flat";if(e&&typeof e=="object"){let o=tx(e.layers,a);if(o&&nx(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,
l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(t.hasLayers){let o=r.grid.resolution,s=tx(t.layers,a)||[];nx(r,s),r.grid={...r.grid,resolution:o}}return t.proj!=null&&t.proj!==""&&(t.proj==="flat"||t.proj==="globe"?i=t.proj:a.push(`proj ${t.proj} ignored`)),i==="globe"&&n===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),uf()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function cx(e,t){let n=new URL(e,"http://127.0.0.1");return n.searchParams.set("layers",sx(t)),uf()?n.searchParams.delete("proj"):n.
searchParams.set("proj",t.projection==="globe"?"globe":"flat"),n}function ux({webgl:e,projection:t="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:jM,pressed:!1};let n=t==="globe";return{disabled:!1,projection:n?"globe":"flat",title:n?"Globe projection is on":"Show the map on a globe",pressed:n}}function dx(e=globalThis.document){try{let t=e?.createElement?.("canvas");return t?.getContext?!!(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")):!1}catch{return!1}}var YM=[];async function fx({fetchImpl:e,toggled:t}={}){let n=await ex({fetchImpl:e,toggled:t});if(n.fetched)for(let a of n.ids)YM.push(`/api/explore/osint/${a}`);return n}var mf=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),ZM="Article",yf=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),JM="MENTIONS",EN=Object.freeze([...mf,ZM]),_N=Object.freeze([...yf,JM]),Ii=10;var AN=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),CN=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var MN=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var QM=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,Pi="__custom__";function Fi(e){return!e||e.kind==="embed"?!0:QM.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function fe(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function hx(e){let t=e?.activeName||e?.defaults?.chat,n=e?.view?.groups||[];for(let a of n){let r=(a.models||[]).find(i=>i.name===t);if(r)return r}return(e?.models||[]).find(a=>a.name===t)||e?.view?.active||null}function gx(e,t){let n=t?.view?.groups||[],a=t?.activeName||t?.defaults?.chat||"",r=fe("option","Choose a model");r.value="",e.append(r);for(let i of n){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(Fi(s))continue;let l=fe("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function px(e){let t=e?.locality==="remote";return fe("span",t?"Remote":"Local",`mo\
del-pill ${t?"remote":"local"}`)}function mx(e,t){let n=fe("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>t.onExport?.(a.checked===!0),n.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),n}function vl(e,t,n={}){e.replaceChildren();let a=fe("div",null,"model-strip");a.append(fe("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),gx(r,t),r.onchange=()=>n.onSelect?.(r.value);let i=hx(t),o=fe("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>n.onOpen?.(),a.append(r,px(i),o),e.append(a),i?.locality==="remote"&&
(e.append(fe("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(mx(t,n)))}function eL(e,t,n){let a=e.value;e.replaceChildren();let r=[];for(let i of t||[]){if(i.tier!==n)continue;let o=fe("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function Ni(e,t){e.hidden=t!==!0,e.disabled=t!==!0}function tL(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function nL(e,t){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let n=t||e.keyRef||"";return e.keyEnv&&n===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment o\
r the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function vf(e,t,n={}){e.replaceChildren();let a=hx(t);e.append(fe("p","Choose your own LLM","muted"));let r=fe("div",null,"model-row");r.append(fe("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),gx(i,t),i.onchange=()=>n.onSelect?.(i.value);let o=fe("button","Settings");o.type="button",o.setAttribute("aria-expanded",t?.settingsOpen?"true":"false"),o.onclick=()=>n.onToggleSettings?.(),r.append(i,px(a),o),e.append(r),a&&e.append(fe("p",a.label||a.name)),a?.locality==="remote"&&(e.append(fe("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(mx(t,n)));
let s=t?.ollamaLocal;s&&!s.reachable&&e.append(fe("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(fe("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(A=>!A.saved&&!Fi(A));if(l.length){e.append(fe("p","Installed on this computer","model-group"));for(let A of l){let D=fe("div",null,"model-installed");D.append(fe("span",A.label||`Ollama / ${A.name}`));let C=fe("button","Use installed model");C.type="button",C.onclick=()=>n.onUseInstalled?.(A.name),D.append(document.createTextNode(" "),C),e.append(D)}}let c=fe("div",null,"model-settings");c.hidden=!t?.settingsOpen,c.append(fe("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria\
-label","Backup models");let d=t?.backupPolicy||"ask-first";for(let A of t?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let D=fe("option",A.label);D.value=A.id,A.id===d&&(D.selected=!0),u.append(D)}u.onchange=()=>n.onBackup?.(u.value),c.append(u),c.append(fe("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(t?.backupModels)?t.backupModels:[],p=document.createElement("select");p.multiple=!0,p.size=4,p.setAttribute("aria-label","Backup model list");for(let A of t?.models||[]){if(Fi(A)||A.kind&&A.kind!=="chat")continue;let D=fe("option",`${A.label||A.name} \xB7 ${A.locality==="remote"?
"Remote":"Local"}`);D.value=A.name,D.selected=f.includes(A.name),p.append(D)}p.onchange=()=>n.onBackupModels?.([...p.selectedOptions].map(A=>A.value)),c.append(p),c.append(fe("p","Connect model","model-group"));let g=document.createElement("select");g.setAttribute("aria-label","Model tier");for(let[A,D]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let C=fe("option",D);C.value=A,g.append(C)}let m=document.createElement("select");m.setAttribute("aria-label","Provider");let y=document.createElement("select");y.setAttribute("aria-label","Model choice");let v=document.createElement("input");v.type="text",v.placeholder="model id",v.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="ht\
tp://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let S=fe("p","","muted"),k="",w=A=>{if(y.replaceChildren(),tL(A)){Ni(y,!1),Ni(v,!0),v.value="",v.placeholder=A?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let L of A.models){if(Fi(L))continue;let R=fe("option",L.label||L.id);R.value=L.id,y.append(R)}let D=fe("option","Custom model id\u2026");D.value=Pi,y.append(D);let C=A.models.find(L=>!Fi(L));y.value=C?.id||Pi,Ni(y,!0),Ni(v,y.value===Pi),v.value=""},E=()=>{eL(m,t?.presets,g.value);let A=(t?.presets||[]).find(L=>L.id===m.value)||null,D=(A?.id||"")!==k;k=A?.id||"",b.hidden=!A?.customURL,A?.baseURL&&A.customURL&&(b.placeholder=
A.baseURL),A?.keyRef&&!x.value&&(x.value=A.keyRef),D&&w(A);let C=nL(A,x.value.trim());S.textContent=C.text,S.className=C.className};g.onchange=()=>{x.value="",E()},m.onchange=()=>{x.value="",E()},y.onchange=()=>{let A=y.value===Pi;Ni(v,A),A&&(v.value="",v.placeholder="model id")},x.oninput=()=>E(),E();let _=fe("button","Save connection");_.type="button",_.onclick=()=>{let A=(t?.presets||[]).find(L=>L.id===m.value),D=!y.disabled&&y.value===Pi,C=y.disabled||y.hidden||D;n.onConnect?.({preset:m.value,model:C?v.value.trim():y.value,baseURL:A?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:g.value})},c.append(g,m,y,v,b,x,S,_);let T=fe("button","Test");T.type="button",T.onclick=()=>n.onTest?.(a?.name),c.append(document.createTextNode(" "),T),e.append(c)}function he(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function aL(e,t){return`${e}	${t}`}function xf(e){return[...e].slice(0,Ii).map(t=>{let[n,a]=t.split("	");return{layerId:n,itemId:a}})}function yx(e,{sections:t,picked:n,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=he("div",null,"osint-extract-bar"),l=n.size,c=he("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>Ii,c.onclick=()=>i(xf(n)),s.append(c),o){let u=he("div",null,"osint-model-slot");vl(u,o.state,o.handlers),s.append(u)}l>Ii&&s.append(he("span",`Select at most ${Ii}`,"muted")),e.append(s);for(let u of t){e.append(he("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let p of f){
let g=document.createElement("li"),m=aL(u.id,p.itemId),y=document.createElement("input");y.type="checkbox",y.checked=n.has(m),y.setAttribute("aria-label",`Select ${p.title||p.itemId}`),y.onchange=()=>a(m,y.checked),g.append(y,document.createTextNode(" "));let v=he("button",p.title||p.itemId,"osint-title");if(v.type="button",v.onclick=()=>r(p.full||p),g.append(v),p.locationLabel&&g.append(document.createTextNode(" "),he("span",p.locationLabel,"osint-approximate")),p.link){let b=document.createElement("a");b.href=p.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=p.link,g.append(document.createTextNode(" "),b)}d.append(g)}u.items.length>f.length&&d.append(he("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function bf(e,t,n){let a=he("label",null,"osint-field");
a.append(he("span",e));let r=document.createElement("input");return r.type="text",r.value=t||"",r.oninput=()=>n(r.value),a.append(r),a}function rL(e,t,n){let a=he("label",null,"osint-field");a.append(he("span","Type"));let r=document.createElement("select"),i=e==="entity"?mf:yf;for(let o of i){let s=he("option",o);s.value=o,o===t&&(s.selected=!0),r.append(s)}if(t&&!i.includes(t)){let o=he("option",t);o.value=t,o.selected=!0,r.append(o)}return r.onchange=()=>n(r.value),a.append(r),a}function iL(e,t){let n=he("article",null,"osint-extract-row");n.append(he("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(n.append(he("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.
itemId||""}`,"muted")),n.append(rL(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(n.append(bf("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){n.append(he("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(he("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=he("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},n.append(l)}}else n.append(bf("From",e.from,l=>{a.from=l})),n.append(bf("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&n.append(he("p","Cross-article link","muted"));let r=he("p",null,"osint-evidence");r.append(he("span","Evidence: "),document.createTextNode(e.evidence?.
quote||"")),n.append(r),e.url&&n.append(he("p",e.url,"muted"));let i=he("div",null,"row"),o=he("button","Reject");o.type="button",o.onclick=()=>t({decision:"reject",id:e.id});let s=he("button","Accept");return s.type="button",s.onclick=()=>t({decision:"accept",id:e.id,patch:a}),i.append(o,s),n.append(i),n}function vx(e,t,n){e.replaceChildren();let a=t?.pending||[];if(e.append(he("h3","Article extraction")),e.append(he("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(he("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(he("h4",c));for(let d of u)e.append(iL(d,n))}};s("Entities",r),s("Relationships",i),s("Cross-article relationsh\
ips",o);let l=he("button","Accept all staged");l.type="button",l.onclick=()=>n({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var oL=new Set(["high","critical","warn","error"]),bx=[],xx=null;function Sf(e){bx=(Array.isArray(e)?e:[]).map(t=>({cell:t?.cell,distinctTypes:t?.distinctTypes,severity:t?.priority||t?.severity,layers:Array.isArray(t?.layerIds)?t.layerIds:t?.layers,includesExternalData:t?.includesExternalData===!0,externalLabel:t?.externalLabel||null,trust:t?.trust||null})).filter(t=>typeof t.cell=="string"&&t.cell),clearTimeout(xx),xx=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:bx})}).catch(()=>{})},1e3)}function Pe(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function sL(e){let t=oL.has(e)?e:"";return Pe("span",`alert-pill${t?` ${t}`:""}`,e||"alert")}function Sx({$:e,toast:t,
ensureMap:n,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-note"),f=e("#alerts-health-summary"),p=e("#alert-rule-form"),g=[],m=[],y="Flow health has not been reported yet.",v=C=>String(C||"").split(",").map(L=>L.trim()).filter(Boolean);function b(C){if(!f)return;let L=g.filter(N=>N.type==="flow-health"&&!N.acked),R=L.slice(0,3).map(N=>`${N.severity||"alert"} ${N.check||N.condition||""}`.trim());f.textContent=`${y} ${L.length} unread flow-health alert${L.length===1?"":"s"}${R.length?`: ${R.join(", ")}`:""}.${C?` ${C}`:""}`}function x(){let C=g.filter(L=>!L.acked).length;l&&(l.textContent=String(C)),o.setAttribute("aria-label",`${C} unread alerts`)}function S(){
if(x(),b(),!!c){if(c.replaceChildren(),!g.length){c.append(Pe("p","muted small","No alerts yet."));return}for(let C of g){let L=Pe("article","alert-row"),R=Pe("p","alert-actions");R.append(sL(C.severity)),R.append(Pe("strong","",C.ruleName||"Alert")),C.acked&&R.append(Pe("span","muted small","Acknowledged")),L.append(R),C.type==="h3-convergence"?(L.append(Pe("p","",`H3 ${C.cell||""}`)),C.externalLabel&&L.append(Pe("p","alert-untrusted",C.externalLabel)),C.trust&&L.append(Pe("p","alert-untrusted",C.trust))):(L.append(Pe("p","",[C.flowName||"flow",C.check||C.condition,C.transition].filter(Boolean).join(" \xB7 "))),C.detail&&L.append(Pe("p","muted small",C.detail)));let N=Pe("p","alert-actions");if(C.type==="h3-convergence"&&C.lat!=null&&C.lon!=null){let B=Pe("button","","Show on map");B.type=
"button",B.onclick=()=>w(C),N.append(B)}if(!C.acked&&C.id){let B=Pe("button","","Acknowledge");B.type="button",B.onclick=()=>_(C.id),N.append(B)}L.append(N),c.append(L)}}}function k(){if(u){if(u.replaceChildren(),!m.length){u.append(Pe("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let C of m){let L=Pe("article","alert-row");L.append(Pe("p","",`${C.name} \xB7 ${C.type} \xB7 ${C.enabled===!1?"off":"on"}`)),C.webhookUrl&&L.append(Pe("p","muted small",C.webhookUrl));let R=Pe("p","alert-actions"),N=Pe("button","",C.enabled===!1?"Enable":"Disable");N.type="button",N.onclick=()=>T(C);let B=Pe("button","","Delete");B.type="button",B.onclick=()=>A(C.id),R.append(N,B),L.append(R),u.append(L)}}}async function w(C){try{await a("map"),await n(),r()?.
setCamera({center:[Number(C.lon),Number(C.lat)],zoom:5},!0),t(C.cell?`Showing ${C.cell}`:"Showing alert")}catch(L){t(L.message)}}async function E(){try{let C=await i("/api/alerts","GET");g=Array.isArray(C?.alerts)?C.alerts:[]}catch(C){g=[],b(C.message)}try{let C=await i("/api/alerts/rules","GET");m=Array.isArray(C?.rules)?C.rules:[],d&&(d.textContent=""),p&&(p.hidden=!1)}catch(C){m=[],d&&(d.textContent=C.message||"Alert rules are not available."),p&&(p.hidden=!0)}S(),k()}async function _(C){try{await i(`/api/alerts/${encodeURIComponent(C)}/ack`,"POST",{}),await E()}catch(L){t(L.message)}}async function T(C){try{await i(`/api/alerts/rules/${encodeURIComponent(C.id)}`,"POST",{enabled:C.enabled===!1}),await E()}catch(L){t(L.message)}}async function A(C){try{await i(`/api/alerts/rules/${encodeURIComponent(
C)}`,"DELETE"),await E()}catch(L){t(L.message)}}o.onclick=()=>{s.showModal?.(),E()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),p?.addEventListener("submit",async C=>{C.preventDefault();let L=e("#alert-type")?.value||"h3-convergence",R=e("#alert-bbox")?.value||"",N=R.trim()?R.split(",").map(O=>Number(O.trim())):null,B={name:e("#alert-name")?.value||"",type:L,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};L==="h3-convergence"?(B.minSeverity=e("#alert-severity")?.value||"high",B.minDistinctTypes=Number(e("#alert-types")?.value||3),B.layers=v(e("#alert-layers")?.value),N&&(B.bbox=N)):(B.flowName=e("#alert-flow")?.value||"",B.on=[...p.querySelectorAll('input[name="alert-on"]:checked')].map(O=>O.value));try{await i("/api/ale\
rts/rules","POST",B),p.reset(),t("Alert rule saved"),await E()}catch(O){t(O.message)}});let D=new EventSource("/api/events");D.addEventListener("alert",()=>{E()}),D.addEventListener("state",C=>{try{let L=JSON.parse(C.data),R=L?.health?.status||"unknown";y=`Flow ${L?.name||"current"} health ${R}.`,Array.isArray(L?.alerts?.recent)&&(g=L.alerts.recent),S()}catch{}}),E()}var El={};tc(El,{CATEGORICAL:()=>gr,SHORTCUTS:()=>Rx,applySelection:()=>wa,bulk:()=>Re,clearEncodings:()=>Gi,closeMenu:()=>wl,collapseBy:()=>xl,detailsExtra:()=>If,edgeMenu:()=>Nf,encodeEdge:()=>Rf,encodeNode:()=>Lf,expandStream:()=>nt,findPaths:()=>Sa,installCoreLoop:()=>Mf,isolatePaths:()=>pr,mapTo:()=>Bn,nodeMenu:()=>Pf,nodesInPolygon:()=>Nx,onVisibilityChanged:()=>Df,pointInPolygon:()=>Px,rampColor:()=>Cf,refreshPathControls:()=>Tl,renderEncLegend:()=>Wn,runAlgo:()=>kt,scopePayload:()=>Sl,setTool:()=>$n,showPath:()=>zi,stageMenu:()=>Ff,stepPath:()=>_f,updateBulkbar:()=>mr,updateScopeBadge:()=>Oi});var F=null,H=e=>document.querySelector(e),se=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Ue=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),gr=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],Mx="#7d8590",Lx="#4a505c",bl=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Cf(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let t=e*(bl.length-1),n=Math.min(bl.length-2,Math.floor(t)),a=t-n,r=bl[n].map((i,o)=>Math.round(i+(bl[n+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var Rx=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selecti\
on"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],xa=()=>window.__explore?.scale;function Mf(e){F=e;let{S:t}=F;t.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,
paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},t.manualHidden=t.manualHidden||new Set,t.enc={size:null,color:null,edge:null,opacity:null,border:null},t.communityGroups=t.communityGroups!==!1,mL(),yL(),gL(),pL()}var Dx=[],wf=!1;function wx(){wf=!1;let e=Dx.splice(0);e.length&&F.addItems(e)}async function nt(e,{hops:t=1,linkTypes:n=null,direction:a="both",maxNodes:r=Number(H("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=F;if(!e.length)return null;for(let m of e)for(let y of[...l.collapsed.keys()])(y===m||y.startsWith(m+"|")&&(!n||n.some(v=>y===`${m}|${v}`)))&&l.collapsed.delete(y);if(F.applyVisibility(),t>=2&&!s&&xa()&&!await xa().confirmCost({op:"neighborhood",seeds:e,hops:t,maxNodes:r},`Expanding ${e.
length===1?e[0]:e.length+" nodes"} by ${t} hops`))return null;let u=null;xa()&&F.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:t,maxNodes:r}).then(m=>{u=m.estNodes}).catch(()=>{});let d=()=>xa()?.progress("expand",u?Math.min(.99,g.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${g.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),p=c.order<=5e3?c.nodes():e.filter(m=>c.hasNode(m));l.core.streaming++,document.body.dataset.streaming="1";let g={seeds:e.length,hops:t,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let m=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:t,linkTypes:n,direction:a,maxNodes:r,chunkSize:i,
exclude:p,slowMs:o})});if(!m.ok)throw new Error((await m.json().catch(()=>({}))).error||m.statusText);let y=new TextDecoder,v="",b=c.order;for await(let x of m.body){v+=y.decode(x,{stream:!0});let S;for(;(S=v.indexOf(`
`))>=0;){let k=v.slice(0,S);if(v=v.slice(S+1),!k.trim())continue;let w=JSON.parse(k);if(w.type==="chunk")g.chunks++,g.nodes+=w.nodes.length,g.links+=w.links.length,d(),g.firstChunkMs==null&&(g.firstChunkMs=performance.now()-f),Dx.push(...w.nodes,...w.links),wf||(wf=!0,requestAnimationFrame(wx)),kx(g);else if(w.type==="end")g.truncated=w.stats.truncated,g.server=w.stats;else if(w.type==="error")throw new Error(w.error)}}return wx(),g.ms=performance.now()-f,g.newNodes=c.order-b,l.core.last=g,kx(g),s||F.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${t} hop${t>1?"s":""}${n?` over ${n.join(", ")}`:""}: ${g.newNodes} new nodes in ${g.chunks} chunks${g.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),g}catch(m){return F.toast("Expand failed: "+m.message),null}finally{--l.core.
streaming===0&&delete document.body.dataset.streaming,Oi(),xa()?.progress("expand",!1)}}function kx(e){F.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Oi(){let{S:e,graph:t}=F,n=H("#scope-badge");if(!n)return;let a=e.core.config?.counts?.nodes;n.hidden=e.core.scope!=="focus",n.textContent=e.core.scope==="focus"?`focus: ${t.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function xl(e,t=null){let{S:n,graph:a}=F,r=F.renderer();n.undo.push({kind:"collapse",collapsed:new Map([...n.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{
if(t&&l.item.type!==t)return;let d=c===i?u:c;d!==i&&!n.pinned.has(d)&&!n.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,p)=>{if(c)return;let g=f===l?p:f;if(g===i){t&&d.item.type!==t&&(c=!0);return}g===l||o.has(g)||r.getNodeState(g).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}n.collapsed.set(t?`${i}|${t}`:i,o)}F.applyVisibility()}function kf(e){return e?[...e.selectedOptions].map(t=>t.value):[]}function Tf(e){let t=String(e||"").split(/[,\n]+/).map(a=>a.trim()).filter(Boolean),n=[];for(let a of t){if(F.graph.hasNode(a)){n.push(a);continue}let r=null;F.graph.forEachNode((i,o)=>{!r&&(i===a||o.item?.label===a||F.label(i)===a)&&(r=i)}),n.push(r||a)}return[...new Set(n)]}function Tx(e){if(!e)return;
let t=[...F.S.selected].filter(a=>F.graph.hasNode(a)),n=Tf(e.value);e.value=[...new Set([...n,...t])].join(", ")}function Tl(){let e=new Set,t=new Set;F.graph.forEachEdge((a,r)=>{r.item?.type&&e.add(r.item.type);for(let[i,o]of Object.entries(r.item?.properties||{}))typeof o=="number"&&Number.isFinite(o)&&t.add(i)});for(let a of["#paths-allow","#paths-block"]){let r=H(a);if(!r)continue;let i=kf(r),o=[...e].sort().join("");r.dataset.types!==o&&(r.dataset.types=o,r.innerHTML=[...e].sort().map(s=>`<option ${i.includes(s)?"selected":""}>${se(s)}</option>`).join(""))}let n=H("#paths-weight-list");n&&(n.innerHTML=[...t].sort().map(a=>`<option value="${se(a)}">`).join(""))}function lL({maxHops:e,mode:t,directed:n,maxPaths:a}={}){Tl();let r=kf(H("#paths-allow")),i=kf(H("#paths-block")),o=(H("#path\
s-weight")?.value||"").trim();return{maxHops:e??(Number(H("#paths-hops")?.value)||4),mode:t??(H("#paths-mode")?.value||"all"),directed:n??!!H("#path-directed")?.checked,maxPaths:a??50,k:Number(H("#paths-k")?.value)||5,weightProperty:o||void 0,linkTypes:r.length?r:void 0,blockedLinkTypes:i.length?i:void 0,mustPass:Tf(H("#paths-must")?.value),avoid:Tf(H("#paths-avoid")?.value)}}async function Sa(e,t,n={}){let{S:a}=F;if(!e||!t){let c=[...a.selected];if(c.length!==2)return F.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,t]=c}let r=lL(n);if(r.mode==="temporal"){let c=hl(F,e,t,r);if(a.core.paths=c.found?{...c,from:e,to:t,idx:-1}:null,!c.found)return a.pathIds=null,Ef(),F.applyHighlight(),F.toast(c.message||"No time-respecting path"),c;zi(-1);let u=c.shortest?.hops;
return F.toast(`Time-respecting path (${u} hop${u===1?"":"s"})`),H("#paths-isolate")?.checked&&pr(!0),c}let i=await F.api(`/api/explore/session/${a.sessionId}/paths`,{fromId:e,toId:t,...r});if(a.core.paths=i.found?{...i,from:e,to:t,idx:-1}:null,!i.found)return a.pathIds=null,Ef(),F.applyHighlight(),F.toast(i.message||"No path"),i;F.addItems(i.items),zi(-1);let o=i.shortest?.cost,s=i.shortest?.hops,l=i.weightProperty&&o!=null?`, cost ${Ue(o)}`:"";return F.toast(`${i.paths.length} path${i.paths.length>1?"s":""} (shortest ${s} hop${s>1?"s":""}${l})${i.truncated?`, capped at ${r.mode==="kshortest"?r.k:r.maxPaths}`:""}`),H("#paths-isolate")?.checked&&pr(!0),i}function zi(e){let{S:t}=F,n=t.core.paths;if(!n)return;n.idx=e;let a=e<0?n.paths:[n.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(
a.flatMap(o=>o.linkIds))];t.pathIds={nodeIds:r,linkIds:i},t.selected.clear(),t.motifIds=null,t.motifKey=null,t.core.isolate&&pr(!0),F.applyHighlight(),Ef()}function pr(e){let{S:t}=F,n=t.core.paths;if(e&&n){let a=n.idx<0?n.paths:[n.paths[n.idx]];t.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),t.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else t.core.isolate=null,t.core.isolateLinks=null;H("#paths-isolate")&&(H("#paths-isolate").checked=!!t.core.isolate),F.applyVisibility()}function Ef(){let e=H("#paths-list");if(!e)return;let t=F.S.core.paths;if(!t){e.innerHTML="";return}let n=a=>se(F.graph.hasNode(a)?F.label(a):a);e.innerHTML=`<div class="path-item ${t.idx<0?"on":""}" data-i="-1">All ${t.paths.length} path${t.paths.length>1?"s":""}${t.truncated?" (capped)":""}</div>`+t.paths.slice(0,
50).map((a,r)=>{let i=(a.hopTimes||[]).map(o=>o.time==null?"\u2014":new Date(o.time).toLocaleString()).join(" \xB7 ");return`<div class="path-item ${t.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b>${a.cost!=null&&a.cost!==a.hops?` \xB7 ${Ue(a.cost)}`:""} ${a.nodeIds.map(n).join(" \u2192 ")}${i?`<div class="muted">Hop times: ${se(i)}</div>`:""}</div>`}).join("")}function _f(e){let t=F.S.core.paths;if(!t?.paths?.length)return;let n=t.paths.length,a=t.idx<0?e>0?-1:0:t.idx;zi(((a+e)%n+n)%n)}var cL={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],structural_sim:[["node",""],["k",20]],eigenvector:[["directe\
d",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function Ex(){let e=H("#algo").value,t=cL[e]||[];if(H("#algo-params").innerHTML=t.map(([n,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${n}" ${a?"checked":""}> ${n}</label>`:`<label class="small">${n} <input data-p="${n}" value="${se(a)}" size="8"></label>`).join(""),["shortest_path","jaccard","structural_sim"].includes(e)){let n=[...F.S.selected],a=H('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&n[0]&&(a.value=n[0]);let r=H('#algo-params [data-p="target"]');r&&n[1]&&(r.value=n[1])}}function uL(){let e={};for(let t of document.querySelectorAll("#algo-params [data-p]")){let n=t.dataset.p;t.type==="checkbox"?e[n]=t.checked:t.value!==""&&(e[n]=/^-?\d+(\.\d+)?$/.test(t.value)?
Number(t.value):t.value)}return e}function Sl(e){let{S:t,graph:n}=F,a=F.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...t.hiddenTypes],hiddenLinkTypes:[...t.hiddenEdgeTypes],where:t.where}:e==="visible"?{kind:"ids",ids:n.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...t.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...t.selected],hiddenLinkTypes:[...t.hiddenEdgeTypes]}:{kind:"all"}}async function kt(e=H("#algo").value,{params:t=uL(),scopeKind:n=H("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=F;if(e==="temporal_closeness"){let o=gl(F);if(!o)return null;F.scheduleLabelPlan?.();for(let s of a||[])Bn(s,o);return o}if(r&&xa()&&!await xa().confirmCost({op:"algo",algo:e,params:t,scope:Sl(n)},e))return null;i.core.pending++,document.body.dataset.algoBusy=
"1";try{let o=Sl(n),s=performance.now(),l=await F.api("/api/explore/algo/run",{algo:e,params:t,scope:o});l.clientMs=performance.now()-s,l.scopeKind=n,l.request={algo:e,params:t,scopeKind:n},i.core.result=l,i.core.runs++,i.core.compare=null,(e==="louvain"||e==="leiden")&&(i.communityResult=l,Wn(),F.renderCommunityList?.()),dL(l),F.scheduleLabelPlan?.();for(let c of a||[])Bn(c,l);return l}catch(o){return F.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function dL(e){let t=H("#algo-result");if(!t)return;let n=`<p class="small"><b>${se(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${se(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:
""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${Ue(e.average)} \xB7 transitivity ${Ue(e.transitivity)} \xB7 density ${Ue(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:e.algo==="structural_sim"?'<p class="small">Role similarity from neighbourhood degree profiles. Jaccard stays available beside this ranking.</p>':"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${se(i.id)}"><span>${se(F.graph.hasNode(i.id)?F.label(i.id):i.id)}</span><span class="muted">${Ue(i.value)}</span></div>`).join("");
t.innerHTML=n+a+r}function _x(e){return Object.entries(e||{}).sort((t,n)=>n[1]-t[1]||(t[0]<n[0]?-1:1)).slice(0,8).map(([t,n])=>`<div class="top-item" data-id="${se(t)}"><span class="muted">${Ue(n)}</span><span>${se(F.graph.hasNode(t)?F.label(t):t)}</span></div>`).join("")||'<p class="muted small">none</p>'}function fL(e,t,n){let a=H("#algo-result");if(!a)return;let r=F.graph.hasNode(e)?F.label(e):e;a.innerHTML=`<p class="small"><b>Similar to ${se(r)}</b> \xB7 Jaccard next to role</p>
    <div class="sim-compare" id="sim-compare">
      <div><div class="sim-h">Jaccard (shared neighbours)</div>${_x(t.values)}</div>
      <div><div class="sim-h">Role (degree profiles)</div>${_x(n.values)}</div>
    </div>`}async function Ax(e,t){let n=await kt(e,{params:{node:t,k:20},scopeKind:"all",channels:["color"]});if(!n)return null;let a=Object.keys(n.values);return await nt([t,...a].slice(0,21),{hops:0,quiet:!0}),wa(a,"replace"),n}async function hL(e){let{S:t}=F;t.core.pending++,document.body.dataset.algoBusy="1";try{let n=Sl("all"),[a,r]=await Promise.all([F.api("/api/explore/algo/run",{algo:"jaccard",params:{node:e,k:20},scope:n}),F.api("/api/explore/algo/run",{algo:"structural_sim",params:{node:e,k:20},scope:n})]);a.scopeKind="all",a.request={algo:"jaccard",params:{node:e,k:20},scopeKind:"all"},r.scopeKind="all",r.request={algo:"structural_sim",params:{node:e,k:20},scopeKind:"all"},t.core.result=r,t.core.compare={node:e,jaccard:a,role:r},t.core.runs++,fL(e,a,r),Bn("color",r),t.enc.color&&
(t.enc.color.values.set(e,1),t.enc.color.max<1&&(t.enc.color.max=1),F.graph.forEachNode(F.restyleNode),F.renderer()?.refresh(),Wn());let i=[...new Set([...Object.keys(a.values),...Object.keys(r.values)])];return await nt([e,...i].slice(0,41),{hops:0,quiet:!0}),wa([e,...i],"replace"),F.scheduleLabelPlan?.(),t.core.compare}catch(n){return F.toast(`compare failed: ${n.message}`),null}finally{--t.core.pending===0&&delete document.body.dataset.algoBusy}}function Bn(e,t=F.S.core.result){let{S:n}=F;if(!t)return F.toast("Run an algorithm first");if(t.level==="link"&&e!=="edge")return F.toast("This result is per link: map it to edge width");if((e==="opacity"||e==="border")&&t.kind!=="numeric")return F.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(t.values)),
r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:t.algo,runId:t.runId,kind:t.kind,level:t.level,values:a,min:r,max:i,request:t.request,count:t.count};if(t.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}n.enc[e]=o,n.core.sig[e]=Ix(t.request.scopeKind),e==="edge"?F.graph.forEachEdge(F.restyleEdge):F.graph.forEachNode(F.restyleNode),F.renderer()?.refresh(),Wn(),F.scheduleLabelPlan?.(),document.body.dataset.enc=Object.entries(n.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Gi(){let{S:e}=F;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=null,F.restyleAll(),Wn(),F.scheduleLabelPlan?.(),delete document.body.dataset.enc}var Af=(e,t)=>e.
max>e.min?(t-e.min)/(e.max-e.min):.5;function Lf(e){let{S:t,graph:n}=F;if(!t.enc||!t.enc.size&&!t.enc.color&&!t.enc.opacity&&!t.enc.border)return;let a=n.getNodeAttributes(e),r={};if(t.enc.size){let i=t.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(Af(i,o)),r.encSize=o??null}if(t.enc.color){let i=t.enc.color,o=i.values.get(e),s=o==null?Lx:i.kind==="categorical"?o<gr.length?gr[o]:Mx:Cf(Af(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}if(t.enc.opacity){let i=t.enc.opacity,o=i.values.get(e);r.encOpacity=V0(o,i.min,i.max)}if(t.enc.border){let i=t.enc.border,o=i.values.get(e);r.encBorder=q0(o,i.min,i.max)}n.mergeNodeAttributes(e,r)}function Rf(e){let{S:t,graph:n}=F,a=t.enc?.edge;if(!a)return;let r;if(a.level===
"link")r=a.values.get(e);else{let[i,o]=n.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}n.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:Af(a,r)),encWeight:r??null})}function Wn(){let{S:e}=F,t=H("#enc-legend");if(!t)return;let n=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,gr.length),o=r.slice(gr.length).reduce((s,l)=>s+l[1],0);n.push(`<div class="enc-h">Colour = ${se(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${gr[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${Mx}"></span>other<span\
 class="muted">${o.toLocaleString()}</span></div>`:""))}else n.push(`<div class="enc-h">Colour = ${se(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Cf).join(",")})"></div><div class="enc-row small"><span>${Ue(a.min)}</span><span>${Ue(a.max)}</span></div>`);n.push(`<div class="enc-row small"><span class="sw" style="background:${Lx}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;n.push(`<div class="enc-h">Size = ${se(a.algo)}</div><div class="enc-row small"><span>\u25CF ${Ue(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${Ue(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;n.push(`<div class="enc-h">Edge width = ${se(
a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Ue(a.min)}</span><span>${Ue(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;n.push(`<div class="enc-h">Opacity = ${se(a.algo)}</div><div class="enc-row small"><span>${Ue(a.min)}</span><span>${Ue(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;n.push(`<div class="enc-h">Border weight = ${se(a.algo)}</div><div class="enc-row small"><span>${Ue(a.min)}</span><span>${Ue(a.max)}</span></div>`)}e.communityResult&&e.communityGroups!==!1&&n.push(`<div class="enc-h">Groups = ${se(e.communityResult.algo)} (${e.communityResult.count})</div>`),t.innerHTML=n.join(""),t.hidden=!n.length}function Ix(e){let{S:t,graph:n}=F;if(e==="filter")return JSON.stringify([[...t.hiddenTypes].sort(),[...t.hiddenEdgeTypes].
sort(),t.where]);if(e==="visible"){let a=F.renderer(),r=0,i=0;return n.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...t.hiddenEdgeTypes].sort()}`}return"static"}function Df(){let{S:e}=F;if(!e.core?.auto||!e.enc)return;let t=Object.entries(e.enc).filter(([n,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&Ix(a.request.scopeKind)!==e.core.sig[n]);t.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let n=new Map;for(let[a,r]of t){let i=JSON.stringify(r.request);n.has(i)||n.set(i,{req:r.request,chs:[]}),n.get(i).chs.push(a)}for(let{req:a,chs:r}of n.values())await kt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});F.toast("Re-ran analysis for the new filter")},250))}function If(e){
let{S:t}=F,n=[];for(let[a,r]of Object.entries(t.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);n.push(`<tr><th>${se(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':Ue(i)}</td></tr>`)}return n.length?`<table class="enc-values">${n.join("")}</table>`:""}function Px(e,t,n){if(F?.S.core.config?.uiWrong){let r=n.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=n.length-1;r<n.length;i=r++){let[o,s]=n[r],[l,c]=n[i];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(a=!a)}return a}function Nx(e){let{graph:t}=F,n=F.renderer(),a=[];return t.forEachNode(r=>{if(n.getNodeState(r).isHidden)return;let i=n.getNodeDisplayData(r);if(!i)return;let o=n.framedGraphToViewport({x:i.x,y:i.y});Px(o.x,o.y,e)&&a.push(r)}),a}function wa(e,t="replace"){let{S:n}=F;t==="\
replace"?n.selected=new Set(e):t==="add"?e.forEach(a=>n.selected.add(a)):e.forEach(a=>n.selected.delete(a)),n.pathIds=null,n.insightIds=null,n.insightKey=null,n.motifIds=null,n.motifKey=null,F.applyHighlight(),mr()}function $n(e){let{S:t}=F;t.core.tool=t.core.tool===e?null:e;let n=H("#lasso-layer");n.hidden=!t.core.tool,document.body.dataset.tool=t.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===t.core.tool);if(t.core.tool){let a=H("#canvas").getBoundingClientRect();n.width=a.width,n.height=a.height}}function gL(){let e=H("#lasso-layer"),t=e.getContext("2d"),n=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();n=[[r.clientX-i.left,r.clientY-i.top]],
a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!n)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];F.S.core.tool==="box"?n=[n[0],o]:n.push(o),t.clearRect(0,0,e.width,e.height),t.strokeStyle=F.S.style.colors.select||"#4c9aff",t.fillStyle="rgba(76,154,255,0.12)",t.lineWidth=1.5,t.setLineDash([5,4]),t.beginPath(),(F.S.core.tool==="box"?Cx(n[0],n[1]):n).forEach(([l,c],u)=>u?t.lineTo(l,c):t.moveTo(l,c)),t.closePath(),t.fill(),t.stroke()}),e.addEventListener("pointerup",()=>{if(!n)return;let r=F.S.core.tool==="box"?Cx(n[0],n.at(-1)):n;if(n=null,t.clearRect(0,0,e.width,e.height),r.length>=3){let i=Nx(r);wa(i,a),F.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}$n(null)})}var Cx=(e,t)=>[[e[0],
e[1]],[t[0],e[1]],[t[0],t[1]],[e[0],t[1]]],Re={hide(e=[...F.S.selected]){let{S:t}=F;e.length&&(t.undo.push({kind:"hidden",hidden:new Set(t.manualHidden)}),e.forEach(n=>t.manualHidden.add(n)),t.selected.clear(),F.applyVisibility(),F.applyHighlight(),mr(),F.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=F,t=e.manualHidden.size;e.manualHidden.clear(),F.applyVisibility(),F.toast(`Showing ${t} hidden node${t===1?"":"s"} again`)},pin(e=[...F.S.selected],t=null){let{S:n}=F,a=t??!e.every(r=>n.pinned.has(r));e.forEach(r=>F.pin(r,a)),F.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...F.S.selected]){let{S:t}=F;e.length&&(t.undo.push({kind:"neighborhood",neighborhood:t.neighborhood}),t.neighborhood={ids:e,depth:0},F.applyVisibility(),F.toast(`Filter: only the ${e.
length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=F;e.neighborhood=null,pr(!1),F.applyVisibility()},selectNeighbors(){let{S:e,graph:t}=F,n=F.renderer(),a=new Set;for(let r of e.selected)t.hasNode(r)&&t.forEachNeighbor(r,i=>{n.getNodeState(i).isHidden||a.add(i)});wa([...a],"add")},async analyze(e=[...F.S.selected]){if(e.length)return H("#algo-scope").value="selection",kt(H("#algo").value,{scopeKind:"selection",channels:[H("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,t=[...F.S.selected]){if(!t.length||(e=e||prompt("Name for a view of the selection",`Selection of ${t.length}`),!e))return null;let n=F.captureState();n.selection=t,n.filters={...n.filters,neighborhood:{ids:t,depth:0}},n.camera=null,n.fit="sel\
ection";let a=await F.api("/api/explore/views",{name:e,description:`Saved from a selection of ${t.length} nodes`,state:n});return await F.refreshViews?.(),F.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...F.S.selected]){if(!e.length)return;let t=Number(H("#q-hops").value)||1,n=H("#q-dir").value,a=[...H("#q-types").selectedOptions].map(r=>r.value);return nt(e,{hops:t,direction:n,linkTypes:a.length?a:null})}};function mr(){let{S:e}=F,t=H("#bulkbar");if(!t)return;let n=[...e.selected].filter(o=>F.graph.hasNode(o)).length;t.hidden=n===0,H("#bulk-count").textContent=`${n} selected`,H("#bulk-paths").hidden=n!==2;let a=new Set;F.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...H("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");H("#q-types").dataset.types!==
i&&(H("#q-types").dataset.types=i,H("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${se(o)}</option>`).join("")),Tl()}function pL(){document.addEventListener("pointerdown",e=>{F.S.core.menu&&!e.target.closest("#ctx-menu")&&wl()},!0),H("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),H("#ctx-menu").addEventListener("click",e=>{let t=e.target.closest("[data-act]");if(!t||t.classList.contains("dis"))return;let n=F.S.core.menu?.acts[t.dataset.act];wl(),n?.()})}function wl(){let e=H("#ctx-menu");e.hidden=!0,F.S.core.menu=null}function kl(e,t,n,a){let r=H("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${se(d.head)}</div>`;let f=`a${o++}`;return i[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-a\
ct="${f}" data-key="${se(d.key||"")}">${se(d.label)}${d.hint?`<span class="muted">${se(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${se(n)}</div>${s}`,r.hidden=!1;let l=H("main").getBoundingClientRect(),c=r.offsetWidth,u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(t,l.height-u-4)}px`,F.S.core.menu={acts:i,items:a},r}async function Pf(e,t,n){let{S:a}=F;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,a.motifIds=null,a.motifKey=null,F.applyHighlight(),mr());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>nt(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>nt(r,{hops:2})},{head:"Expand by relationship"},{label:"l\
oading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>xl(r)},{label:"Group selection",key:"group",disabled:r.length<2&&!r.some(l=>String(l).startsWith("sn:")),run:()=>F.groupSelection?.()},{label:"Collapse community",key:"collapse-community",run:()=>F.collapseCommunity?.()},{label:"Expand supernode",key:"expand-supernode",disabled:!r.some(l=>String(l).startsWith("sn:")),run:()=>F.expandSelectedSupernodes?.()},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Re.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Re.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Re.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Re.isolate(r)},...r.length===2?[{label:"Find paths between",
key:"paths",hint:"G",run:()=>Sa(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>kt("shortest_path",{params:{source:e},scopeKind:H("#algo-scope").value==="selection"?"all":H("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:()=>Ax("jaccard",e)},{label:"Similar nodes (role)",key:"similar-role",run:()=>Ax("structural_sim",e)},{label:"Compare Jaccard and role",key:"similar-compare",run:()=>hL(e)},{label:"Save selection as view\u2026",key:"saveview",run:()=>Re.saveAsView()}],s=kl(t,n,i?`${r.length} nodes`:F.label(e),o);try{let l=await F.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expan\
d ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>nt(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>xl(r,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),kl(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:F.label(e),o)}catch{}}function Nf(e,t,n){let{graph:a,S:r}=F,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);kl(t,n,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>wa([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Re.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),F.applyVisibility()}},{label:`Expand e\
nds over ${i.item.type}`,key:"expandtype",run:()=>nt([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{H("#details").innerHTML=`<h3>${se(i.item.type)}</h3><p class="muted">${se(e)}<br>${se(o)} \u2192 ${se(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${se(l)}</th><td>${se(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function Ff(e,t){let{S:n}=F;kl(e,t,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>F.fitCamera(F.graph.filterNodes(a=>!F.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>F.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>$n("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>$n("box")},"\
-",{label:`Show hidden (${n.manualHidden.size})`,key:"unhide",disabled:!n.manualHidden.size,run:()=>Re.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!n.neighborhood&&!n.core.isolate,run:()=>Re.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!n.enc.size&&!n.enc.color&&!n.enc.edge&&!n.enc.opacity&&!n.enc.border&&!n.communityResult,run:()=>Gi()},{label:"Relayout",key:"relayout",run:()=>F.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>H("#help-dialog").showModal()}])}function mL(){let e=F.S.core.config?.algorithms;H("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${se(r.title.split(" (")[0])}</option>`).join("")||H("#algo").innerHTML,
H("#algo")&&![...H("#algo").options].some(a=>a.value==="temporal_closeness")&&H("#algo").insertAdjacentHTML("beforeend",'<option value="temporal_closeness" data-kind="numeric" data-level="node">Temporal closeness</option>'),H("#algo").onchange=Ex,Ex(),H("#algo-run").onclick=()=>kt(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=H(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!F.S.core.result||F.S.core.result.algo!==H("#algo").value||F.S.core.result.scopeKind!==H("#algo-scope").value)&&await kt(),Bn(a)})}let t=H("#algo-groups");t&&(t.onchange=()=>{F.S.communityGroups=t.checked,Wn(),F.scheduleLabelPlan?.()}),H("#algo-clear").onclick=()=>{Gi(),F.renderCommunityList?.()},H("#algo-auto").onchange=a=>{F.S.core.auto=a.target.checked},H("#algo-result").onclick=a=>{let r=a.
target.closest("[data-id]");r&&F.graph.hasNode(r.dataset.id)&&(F.select(r.dataset.id),F.focusNode(r.dataset.id))},H("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!F.S.enc.color)return;let i=Number(r.dataset.cat);wa([...F.S.enc.color.values].filter(([o,s])=>s===i&&F.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},H("#paths-find").onclick=()=>Sa(),H("#paths-isolate").onchange=a=>pr(a.target.checked),H("#paths-list").onclick=a=>{let r=a.target.closest("[data-i]");r&&zi(Number(r.dataset.i))},H("#paths-prev")&&(H("#paths-prev").onclick=()=>_f(-1)),H("#paths-next")&&(H("#paths-next").onclick=()=>_f(1)),H("#paths-must-sel")&&(H("#paths-must-sel").onclick=()=>Tx(H("#paths-must"))),H("#paths-avoid-sel")&&(H("#paths-avoid-sel").onclick=()=>Tx(H("#paths-avoid"))),
Tl();for(let a of document.querySelectorAll("[data-tool]"))a.onclick=()=>$n(a.dataset.tool);let n={"bulk-expand":()=>nt([...F.S.selected],{hops:1}),"bulk-expand2":()=>nt([...F.S.selected],{hops:2}),"bulk-hide":()=>Re.hide(),"bulk-pin":()=>Re.pin(),"bulk-isolate":()=>Re.isolate(),"bulk-paths":()=>Sa(),"bulk-analyze":()=>Re.analyze(),"bulk-view":()=>Re.saveAsView(),"bulk-query":()=>Re.query(),"bulk-clear":()=>F.clearSelection(),"bulk-neighbours":()=>Re.selectNeighbors()};for(let[a,r]of Object.entries(n))H("#"+a).onclick=r;H("#help-list").innerHTML=Rx.map(([a,r])=>`<tr><th><kbd>${se(a)}</kbd></th><td>${se(r)}</td></tr>`).join("")}function yL(){document.addEventListener("keydown",e=>{let{S:t}=F;if(t.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let n=[...t.
selected].filter(i=>F.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?t.core.menu?(wl(),e.stopImmediatePropagation()):t.core.tool?($n(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?n.length&&nt(n,{hops:e.shiftKey?2:1}):a==="c"?n.length&&xl(n):a==="h"||a==="Delete"||a==="Backspace"?Re.hide(n):a==="H"?Re.unhideAll():a==="i"?Re.isolate(n):a==="x"?Re.clearFilter():a==="p"?n.length&&Re.pin(n):a==="n"?Re.selectNeighbors():a==="f"?F.fitCamera(n.length?n:F.graph.filterNodes(i=>!F.renderer().getNodeState(i).isHidden)):a==="l"?$n("lasso"):a==="b"?$n("box"):a==="g"?Sa():a==="a"?kt(void 0,{ask:!0}):a==="?"?H("#help-dialog").open?H("#help-dialog").close():H("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var vL=Ne(mu(),1);var BN=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Fx(e){let t=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(t.length<3)return t;let n=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var UN=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",zx={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,structural_sim:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},bL=e=>e<300?"low":e<2e3?"medium":"high";function Ox(e,t,n){let a=t<500?400:t<3e3?200:t<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(t*Math.log2(t+2)+n):t*Math.log2(t+2)+n,o=i*(r?zx.layout_force*20*(e==="community"?.4:1):zx.layout_simple)/1e6;return{kind:e,nodes:t,links:n,ops:Math.round(i),estMs:o,level:bL(o)}}var Y=null,Se=e=>document.querySelector(e),$i=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),_l=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],De=e=>Number(e).toLocaleString();function Wx(e){Y=e;let{S:t}=Y,n=new URLSearchParams(location.search),a=Y.config||{};t.scale={mode:n.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:n.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(n.get("clusterZoom")||.6),autoAbove:Number(n.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:n.get("bundle")==="1",
paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=Se("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,Se("#lasso-layer")),t.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),xL(),jx(),new ResizeObserver(()=>mn()).observe(r),Al}var Al={refresh:Tt,loadOverview:Wi,toggleCluster:qx,setMode:Ux,setBundle:Ll,bundleNow:$f,progress:Et,confirmCost:_L,onVisibilityChanged:Bf,onLayoutDone:Rl,onStageClick:Of,nodeHiddenByCluster:wL,geometry:()=>Y.S.scale.geom,markDirty:Cl,
updateBadge:yr,draw:mn,rendererChanged:()=>jx()};function xL(){let{S:e}=Y,t=Se("#cl-mode"),n=Se("#cl-by"),a=Se("#cl-zoom"),r=Se("#cl-meta"),i=Se("#bundle-on");t&&(t.value=e.scale.mode,t.onchange=s=>Ux(s.target.value)),n&&([...n.options].some(s=>s.value===e.scale.by)||n.add(new Option(e.scale.by,e.scale.by)),n.value=e.scale.by,n.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),Wi()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Hx(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,mn()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Ll(s.target.checked)),Se("#cl-expand-all")&&(Se("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||
[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);Tt()}),Se("#cl-collapse-all")&&(Se("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);Tt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(Gx,150)};for(let s of["#algo","#algo-scope"])Se(s)?.addEventListener("change",o);setTimeout(Gx,300)}async function Gx(){let e=Se("#algo-cost");if(!(!e||!Y.S.core))try{let t=Se("#algo").value,n=Y.core.scopePayload(Se("#algo-scope").value),a=await Y.api("/api/explore/cost",{op:"algo",algo:t,scope:n});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${De(a.nodes)} nodes / ${De(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,
e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Ux(e){let{S:t}=Y;t.scale.mode=e,localStorage.setItem("explore.clusters",e),Se("#cl-mode")&&(Se("#cl-mode").value=e),e!=="off"&&!t.scale.ov?Wi():Tt()}async function Wi(){let{S:e}=Y;if(e.scale.mode==="off")return Tt();let t=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,Et("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let n=performance.now(),a=await Y.api("/api/explore/clusters",{by:t,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-n,a.reqBy=t,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.
scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Y.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${De(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(n){Y.toast("Cluster overview failed: "+n.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,Et("overview",!1)}Tt()}var SL=()=>{let{S:e}=Y;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Y.graph.order>e.scale.autoAbove},ka=e=>(Y.
S.scale.members.get(e)||[]).filter(t=>Y.graph.hasNode(t));function Bi(e){let t=Y.S.scale;return t.active?t.collapsed.has(e)?!0:t.zoomedOut&&!t.expanded.has(e)?!(t.mode==="auto"&&Y.S.core?.scope==="focus"&&ka(e).length):!1:!1}function wL(e){return Y.S.scale?.hidden.has(e)||!1}function Tt(){let{S:e}=Y;e.scale.active=SL(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let t=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(Bi(a.id))for(let r of ka(a.id))t.add(r)}let n=t.size!==e.scale.hidden.size||[...t].some(a=>!e.scale.hidden.has(a));e.scale.hidden=t,kL()&&Y.renderer()?.refresh(),n?Y.applyVisibility():(yr(),mn()),e.scale.bundle.dirty=!0,Gf()}function kL(){let{S:e}=Y,t=Y.renderer();if(!t)return!1;if(!(e.scale.active&&e.core?.scope==="fo\
cus"))return e.scale.bbox?(t.setCustomBBox(null),e.scale.bbox=null,!0):!1;let n=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)n=Math.min(n,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Y.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(n=Math.min(n,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[n,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,t.setCustomBBox({x:[n,a],y:[r,i]}),!0)}function Cl(){let e=Y.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Ml(){let{S:e,graph:t}=Y;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let n=new Map;for(let a of e.scale.ov?.clusters||[]){let r=ka(a.id);if(!r.length){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,
l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let p=0;p<r.length;p+=1){let g=t.getNodeAttributes(r[p]);Number.isFinite(g.x)&&(i+=g.x,o+=g.y,s++,p%c===0&&l.push([g.x,g.y]))}if(!s){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,f=0;for(let[p,g]of l)f+=(p-u)**2+(g-d)**2;n.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Fx(l):l,loaded:r.length})}return e.scale.geom=n,n}var $x=null;function jx(){let e=Y.renderer();if(!e||e===$x)return;$x=e,e.on("afterRender",mn),e.getCamera().on("updated",()=>Hx());let t=Se("#canvas");t.addEventListener("mousemove",n=>{let a=Y.S.scale;if(!a?.active){Se("#scale-tip").hidden=!0;return}let r=t.getBoundingClientRect(),i=Vx(n.clientX-r.left,n.clientY-r.top),o=Se("#scale-tip");if(!i){o.hidden=!0,t.style.cursor=
"";return}let s=a.cById.get(i.id);t.style.cursor="pointer",o.hidden=!1,o.style.left=`${n.clientX-r.left+14}px`,o.style.top=`${n.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${$i(c)} ${De(u)}`).join(" \xB7 ");o.innerHTML=`<b>${$i(s.label)}</b><br>${De(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>$i(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),t.addEventListener("mouseleave",()=>{Se("#scale-tip").hidden=!0})}function Hx(e=!1){let{S:t}=Y;if(!t.scale)return;let n=Y.renderer().getCamera().ratio,a=n>t.scale.zoomT;(a!==t.scale.zoomedOut||e)&&(t.scale.zoomedOut=a,t.scale.ov&&Tt())}function Of(e){let{S:t}=Y;if(!t.scale?.active)return!1;let n=Vx(e.x,e.y);return n?(qx(n.id),!0):!1}
function Vx(e,t){let n=Y.S.scale.drawn;for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,t-r.y)<=r.r+3)return r}for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&t>=r.label[1]&&t<=r.label[3])return r}return null}async function qx(e){let{S:t,graph:n}=Y;if(Bi(e)){if(t.scale.uiWrong)return Tt();let a=t.scale.cById.get(e),r=Ml().get(e);t.scale.expanded.add(e),t.scale.collapsed.delete(e),(!ka(e).length||t.core?.scope==="focus"&&ka(e).length<Math.min(a.count,2e3))&&await TL(a);let i=ka(e),o=new Map;for(let s of i){let l=n.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),n.mergeNodeAttributes(s,{x:r.x,y:r.y}))}Tt(),Y.animateTo(o,450),Cl(),document.body.dataset.lastToggle=`expand:${e}`}else t.scale.
collapsed.add(e),t.scale.expanded.delete(e),Tt(),document.body.dataset.lastToggle=`collapse:${e}`}async function TL(e){let{S:t,graph:n}=Y;Et("members",null,`Loading ${e.label}\u2026`);try{let a=await Y.api("/api/explore/clusters/members",{by:t.scale.ov.reqBy,seed:t.layout.seed??1,maxClusters:t.scale.maxClusters,cluster:e.id,max:2e3}),r=n.order<=5e3?n.nodes():[],i=await Y.api(`/api/explore/session/${t.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)t.scale.membership.set(c,e.id);t.scale.members.set(e.id,[...new Set([...t.scale.members.get(e.id)||[],...a.ids])]),Y.addItems([...i.nodes,...i.links]);let o=Ml().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!n.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+
.5)/s);n.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),t.newNodes.delete(c)}),Cl(),Y.toast(`${e.label}: loaded ${De(a.ids.length)} of ${De(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Y.toast("Loading cluster failed: "+a.message)}finally{Et("members",!1)}}function mn(){let{S:e}=Y,t=e.scale?.canvas,n=Y.renderer();if(!t||!n)return;let a=Se("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(t.width!==Math.round(i*r)||t.height!==Math.round(o*r))&&(t.width=Math.round(i*r),t.height=Math.round(o*r),t.style.width=i+"px",t.style.height=o+"px");let s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;
let u={cameraState:n.getCamera().getState()},d=n.graphToViewport({x:0,y:0},u),f=n.graphToViewport({x:1,y:0},u),p=n.graphToViewport({x:0,y:1},u),g=[f.x-d.x,f.y-d.y,p.x-d.x,p.y-d.y,d.x,d.y],m=Math.hypot(g[0],g[1])||1,y=(T,A)=>[g[0]*T+g[2]*A+g[4],g[1]*T+g[3]*A+g[5]],v=e.style?.colors||{};if(l&&EL(s,g,r,m,v),!c)return;let b=Ml(),x=e.scale.ov,S=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=v.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let T=0;for(let A of x.metaEdges){if(T++>4e3)break;let D=b.get(A.source),C=b.get(A.target);if(!D||!C||!(Bi(A.source)||Bi(A.target)))continue;let[L,R]=y(D.x,D.y),[N,B]=y(C.x,C.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+A.count)),s.beginPath(),s.moveTo(L,R),s.lineTo(N,B),s.stroke()}s.
globalAlpha=1}s.setTransform(r,0,0,r,0,0);let k=[],w=Math.max(1,...x.clusters.map(T=>T.count)),E=Math.max(.7,Math.min(2.2,Math.sqrt(1/n.getCamera().ratio)));x.clusters.forEach((T,A)=>{let D=b.get(T.id);if(!D)return;let C=_l[A%_l.length];if(Bi(T.id)){let[L,R]=y(D.x,D.y),N=D.loaded?(7+35*Math.sqrt(T.count/w))*E:Math.max(4,D.r*m);if(L<-N||R<-N||L>t.width/r+N||R>t.height/r+N)return;let B=S.size&&ka(T.id).some(O=>S.has(O));s.beginPath(),s.arc(L,R,N,0,Math.PI*2),s.fillStyle=C,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=B?4:1.5,s.strokeStyle=B?v.select||"#ffd400":C,s.stroke(),e.scale.drawn.push({id:T.id,kind:"bubble",x:L,y:R,r:N}),k.push({x:L,y:R,rad:N,count:T.count,label:T.label,i:A,kind:"bubble"})}else if(D.hull&&D.hull.length>=3){s.beginPath(),D.hull.forEach(([N,B],O)=>{let[G,$]=y(N,
B);O?s.lineTo(G,$):s.moveTo(G,$)}),s.closePath(),s.fillStyle=C,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=C,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let L=1/0,R=0;for(let[N,B]of D.hull){let[O,G]=y(N,B);G<L&&(L=G,R=O)}k.push({x:R,y:L-8,rad:0,count:T.count,label:T.label,i:A,kind:"hull",id:T.id})}}),s.textAlign="center",s.textBaseline="middle";let _=[];k.sort((T,A)=>A.count-T.count);for(let T of k){let A=De(T.count),D=T.label.length>28?T.label.slice(0,27)+"\u2026":T.label;if(T.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+T.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(A,T.x,T.y),T.rad<16)continue;s.font="12px system-ui, sans-serif";let C=s.measureText(D).width,L=[T.x-C/2-3,T.y+T.rad+3,T.x+C/2+3,T.y+T.rad+
19];if(_.some(R=>!(L[2]<R[0]||L[0]>R[2]||L[3]<R[1]||L[1]>R[3])))continue;_.push(L),s.fillStyle=v.text||"#e6e8ee",s.fillText(D,T.x,T.y+T.rad+11)}else{s.font="12px system-ui, sans-serif";let C=`${D} (${A})`,L=s.measureText(C).width,R=[T.x-L/2-4,T.y-9,T.x+L/2+4,T.y+9];if(_.some(N=>!(R[2]<N[0]||R[0]>N[2]||R[3]<N[1]||R[1]>N[3])))continue;_.push(R),s.fillStyle=v.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=_l[T.i%_l.length],s.fillText(C,T.x,T.y),e.scale.drawn.push({id:T.id,kind:"hull",label:R})}}}function EL(e,t,n,a,r){let i=Y.S.scale.bundle;i.path&&(e.setTransform(t[0]*n,t[1]*n,t[2]*n,t[3]*n,t[4]*n,t[5]*n),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=
.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(n,0,0,n,0,0))}var zf=null,Bx=null;function Ll(e){let{S:t}=Y;if(t.scale.bundle.on=!!e,Se("#bundle-on")&&(Se("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){t.scale.bundle.paths=null,t.scale.bundle.path=null,Y.applyVisibility(),mn();return}t.scale.bundle.dirty=!0,$f()}function Gf(){let e=Y.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Bx),Bx=setTimeout($f,350))}function $f(){let{S:e,graph:t}=Y,n=e.scale.bundle;if(!n.on)return;let a=Y.renderer();n.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=Ml();for(let f of e.scale.ov.metaEdges){let p=d.get(f.source),g=d.get(f.target);if(p&&g&&r.push({id:f.id,x1:p.x,y1:p.y,x2:g.x,y2:g.y,w:f.count}),
r.length>=3e3)break}}else for(let d of n.eligible){if(!t.hasEdge(d))continue;let[f,p]=t.extremities(d);if(f===p)continue;let g=t.getNodeAttributes(f),m=t.getNodeAttributes(p);a.getNodeState(f).isHidden||a.getNodeState(p).isHidden||r.push({id:d,x1:g.x,y1:g.y,x2:m.x,y2:m.y})}let o=5e3,s=r.length,l=r.slice(0,o);zf||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++n.runId;n.running=!0,n.meta=i,Et("bundle",0,`Bundling ${De(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();zf.onmessage=({data:d})=>{if(d.runId!==n.runId)return;if(d.type==="progress")return Et("bundle",d.progress,`Bundling ${De(l.length)} ${i?"cluster links":"links"}\u2026`);if(n.running=!1,Et("bundle",!1),d.type==="error"){Y.toast("Bundling failed: "+d.message);return}let f=new Map;for(let p=0;p<
d.ids.length;p++)f.set(d.ids[p],d.points.subarray(d.offsets[p],d.offsets[p+1]));n.paths=f,n.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},Kx(r.slice(o)),Y.setStatus("bundle",`${De(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${De(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?mn():Y.applyVisibility()},zf.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function Kx(e=[]){let t=Y.S.scale.bundle,n=new Path2D,a=new Path2D,r=Y.S.hlSets?.edges,i=!1;for(let[o,s]of t.paths){let l=r?.has(o)?(i=!0,a):n;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)n.moveTo(o.x1,o.y1),n.lineTo(o.x2,o.y2);t.path=n,t.hlPath=i?a:null}function Bf(e){let{S:t}=Y;
if(!t.scale)return!1;let n=t.scale.bundle;if(n.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==n.key&&(n.key=a,n.dirty=!0),n.eligible=e,Gf(),n.paths&&!n.meta&&Kx()}return yr(),mn(),n.on&&!!n.paths&&!n.meta}function Rl(){Cl(),Gf(),mn()}async function yr(){let{S:e,graph:t}=Y,n=Se("#perf-badge");if(!n||!Y.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Y.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},yr()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=t.order,i=t.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;n.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${De(r)}</b> / ${a?De(a.nodes):"?"} loaded (${o<
10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${De(i)}</b> / ${a?De(a.links):"?"}${e.scale.active?` \xB7 overview ${De(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${De(s)}`,Object.assign(n.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function Et(e,t,n){let{S:a}=Y,r=Se("#load-progress");if(!a.scale||!r)return;t===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:t,label:n??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector(
"span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function _L(e,t){let{S:n}=Y,a;try{a=await Y.api("/api/explore/cost",e)}catch{return!0}if(n.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||n.scale.skipConfirm)return!0;let i=Se("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return Se("#cost-text").innerHTML=a.op==="neighborhood"?`${$i(t)} would load about <b>${De(a.estNodes)}</b> nodes and <b>${De(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${$i(t)} on <b>${De(a.nodes)}</b> nodes / <b>${De(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,Se("#cost-basis").textContent=a.basis?`Es\
timate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Xx(e,t,n){return Ox(e,t,n)}function Yx(e,t){if(!e||!e.property||e.type&&e.type!==t.type)return!0;let n=t.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(n)===String(a);case"neq":return String(n)!==String(a);case"gt":return n!=null&&Number(n)>Number(a);case"gte":return n!=null&&Number(n)>=Number(a);case"lt":return n!=null&&Number(n)<Number(a);case"lte":return n!=null&&Number(n)<=Number(a);case"contains":return typeof n=="string"&&n.toLowerCase().includes(String(a).toLowerCase());case"exists":return n!=null&&n!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(n))}return!0}var M=e=>document.querySelector(e),ge=async(e,t)=>{let n=await fetch(e,t===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error((await n.json().catch(()=>({}))).error||n.statusText);return n.json()},to=async(e,t,n)=>{let a=t==="GET"?{method:t}:{method:t,headers:{"content-type":"application/json"},body:JSON.stringify(n||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},ke=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||ke.get("theme")||"light",styleConfig:null,style:null,designer:{...I0,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...Ru,...JSON.parse(localStorage.getItem("explore.la\
yout")||"{}")},pinned:new Set,selected:new Set,selectedLinks:new Set,hovered:null,hoveredEdge:null,matrixOpen:!1,matrixOrder:"default",matrixModel:null,matrixMarks:null,matrixLayout:null,projectionOpen:!1,projectionModel:null,projectionHover:null,projectionBrush:null,flowOpen:!1,flowGrouping:"type",flowProperty:"",flowWeight:"auto",flowModel:null,flowLayout:null,diffusion:null,diffusionStep:0,diffusionSeed:1,diffusionSpeed:1,diffusionPlaying:!1,diffusionTimer:null,diffusionColors:null,diffusionHeld:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,playbackPlaying:!1,playbackSpeed:1,playbackTimer:null,heldPositions:{},eventsOpen:!1,historyOpen:!1,eventPlot:null,historyCompare:null,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,
layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ke.get("mode"))?ke.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ke.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,
view:ke.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},P=new ue({type:"directed",multi:!0,allowSelfLoops:!0}),Ca=new vs(P,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function p1(){let e=ke.get("style"),t=e?null:localStorage.getItem("explore.style");h.styleConfig=t?JSON.parse(t):await ge(e||"/explore/style-config.v1.json"),h.styleUrl=t?null:e||"/explore/style-config.v1.json",Ta(h.styleConfig,!1)}function Ta(e,t=!0){h.style=Rm(e,{theme:h.theme}),h.style.symbols&&no.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),z&&!!h.style.symbols!==v1&&(z.kill(),z=null,ah(),h.fieldLevel=0,Te(),He()),h.styleConfig=e,t&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=
null),M("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",M("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let n=h.style.colors;for(let[a,r]of Object.entries(n))document.documentElement.style.setProperty(`--${a}`,r);At(),z?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var m1=(e,t)=>e.length>t?e.slice(0,t-1)+"\u2026":e;function rt(e){if(!P.hasNode(e))return;let t=P.getNodeAttribute(e,"item"),n=h.style.nodeStyle(t),a=h.pinned.has(e),r=h.pm.enabled?h.pm.metrics[e]:null,i=r?.alert&&h.pm.alerts,o=r&&h.pm.size?n.size*Math.min(3,1+.35*Math.log2(1+r.degree)):n.size,s=[...n.badges||[],...i?["\u26A0"]:[]];t.type==="Entity"&&!n.symbol&&t.properties?.recordCount>1&&s.push(`\xD7${t.properties.recordCount}`);let l=n.symbol?no.get(n.symbol):null,c=Qd(h.designer?.labelTemplate||"\
{label}",t)||Ft(t),u=m1(c,n.labelMaxLength||28),d=N0(h.designer,t.type),f=(h.style.symbols?Tm(t,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),p=d?.fontSize||n.fontSize||13,g=ht({x:0,y:0,label:f,name:f,type:t.type,fontSize:p},p),m=t.supernode?12+3.2*Math.sqrt(t.properties?.count||1):0;P.mergeNodeAttributes(e,{size:Math.max(m,Math.max(l?o*1.45:o,Math.max(g.w,g.h)/2)),color:t.supernode?"#7C3AED":d?.color||n.color,shape:t.supernode?"circle":d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:n.symbol&&!l?n.symbol.key:null,symId:n.symbol?n.symbol.key:null,label:f,nodeType:t.type||"",labelSize:p,borderColor:a?h.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":n.borderWidth>0&&n.borderColor?n.borderColor:n.color,opacity:0,labelShow:n.labelVisible,streamDegree:r?
r.degree:null,streamAlert:i?r.alert.alertId:null}),!t.supernode&&h.enc&&(h.enc.size||h.enc.color||h.enc.opacity||h.enc.border)&&Lf(e),h.diffusionColors&&(h.diffusionColors[e]?P.mergeNodeAttributes(e,{color:h.diffusionColors[e],borderColor:h.diffusionColors[e]}):P.mergeNodeAttributes(e,{color:"#C5CAD3",borderColor:"#C5CAD3"}))}function CL(){return wy(h.layout.routing||"auto",h.layout.kind,h.layout.orientation)}function ML(e,t){let n=t.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return m1(Number.isFinite(a)&&a>1?`${n} \xD7${a}`:n,22)}function Tr(e){if(!P.hasEdge(e))return;let t=P.getEdgeAttribute(e,"item"),n=h.style.linkStyle(t),a=F0(h.designer,t.type);P.mergeEdgeAttributes(e,{size:n.width,color:a?.
color||n.color,head:n.arrow==="to"||n.arrow==="both"?"arrow":"none",tail:n.arrow==="both"?"arrow":"none",dashed:n.dash==="dashed"||n.dash==="dotted",label:ML(t,n),path:CL(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Rf(e)}function At(){h.style&&(P.forEachNode(rt),P.forEachEdge(Tr),z?.refresh(),Yl(),Vl(),h.map.dirty=!0)}function Ul(e,t){let n=e.name,a=t[0].toUpperCase()+t.slice(1),r=n==="step"?[["path_step_",`path_${t}_`],["STEP_",t==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${t}_`]]:[["path_stepCurved_",`path_${t}_`],["STEPC_",t==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${t}_`]],i=o=>r.
reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:t,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var LL=Ul(os({orientation:"vertical"}),"stepDown"),RL=Ul(os({orientation:"horizontal"}),"stepSide"),DL=Ul(Jc({orientation:"vertical"}),"stepCurvedDown"),IL=Ul(Jc({orientation:"horizontal"}),"stepCurvedSide");function y1(e,t){let n=t?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
void get${e[0].toUpperCase()+e.slice(1)}SegmentPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2) {
  vec2 delta = target - source;
  float span = abs(delta.${n});
  float stub = min(span * 0.18, span * 0.35);
  float dir = delta.${n} >= 0.0 ? 1.0 : -1.0;
  c1 = source;
  c2 = target;
  c1.${n} = source.${n} + dir * stub;
  c2.${n} = target.${n} - dir * stub;
}
vec2 path_${e}_position(float t, vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return mix(source, target, t);
  vec2 c1, c2;
  get${e[0].toUpperCase()+e.slice(1)}SegmentPoints(source, target, c1, c2);
  float L1 = length(c1 - source), L2 = length(c2 - c1), L3 = length(target - c2);
  float totalLen = max(L1 + L2 + L3, 0.0001);
  float dist = t * totalLen;
  if (dist <= L1) return mix(source, c1, dist / max(L1, 0.0001));
  if (dist <= L1 + L2) return mix(c1, c2, (dist - L1) / max(L2, 0.0001));
  return mix(c2, target, (dist - L1 - L2) / max(L3, 0.0001));
}
float path_${e}_length(vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return length(delta);
  vec2 c1, c2;
  get${e[0].toUpperCase()+e.slice(1)}SegmentPoints(source, target, c1, c2);
  return length(c1 - source) + length(c2 - c1) + length(target - c2);
}
`,analyticalTangentGlsl:`
vec2 path_${e}_tangent(float t, vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return length(delta) > 0.0001 ? normalize(delta) : vec2(1.0, 0.0);
  vec2 c1, c2;
  get${e[0].toUpperCase()+e.slice(1)}SegmentPoints(source, target, c1, c2);
  float L1 = length(c1 - source), L2 = length(c2 - c1), L3 = length(target - c2);
  float totalLen = max(L1 + L2 + L3, 0.0001);
  float t1 = L1 / totalLen, t2 = (L1 + L2) / totalLen;
  if (t < t1) return length(c1 - source) > 0.0001 ? normalize(c1 - source) : vec2(1.0, 0.0);
  if (t < t2) return length(c2 - c1) > 0.0001 ? normalize(c2 - c1) : vec2(1.0, 0.0);
  return length(target - c2) > 0.0001 ? normalize(target - c2) : vec2(1.0, 0.0);
}
vec2 path_${e}_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_${e}_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`,uniforms:[],attributes:[]}}var PL=y1("slopeDown",!0),NL=y1("slopeSide",!1),z=null,v1=!1,Zx="rgba(0,0,0,0)",Wf=null,Uf=new Set,no=new ys({onReady:e=>{Uf.add(e),!Wf&&(Wf=requestAnimationFrame(()=>{Wf=null;let t=new Set(Uf);Uf.clear(),P.forEachNode((n,a)=>{a.symKey&&t.has(a.symKey)&&rt(n)}),z?.refresh(),Vl(),h.presenting&&dh(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),b1=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function ah(){let e=()=>h.style.colors,t=v1=!!h.style?.symbols,n=()=>xu(h.layout.routing||"auto",h.layout.kind),a=(i,o,s)=>n()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:i.color;z=new jp(P,M("#canvas"),{primitives:{nodes:{shapes:[vn(),Kp({cornerRadius:.15}),Yp(),Xp()],layers:[rm({borders:[{size:2,color:{attribute:"borderCol\
or",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...t?[gm({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[Gr(),$r(),Jp(),os(),LL,RL,DL,IL,PL,NL],extremities:[Qp()],layers:[Zp({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,o)=>(i.size||6)*h.sizeScale*(h.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:
1),color:(i,o,s)=>i.symbol?Zx:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,o,s)=>o.isSelected?e().select:i.symbol?Zx:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...t?{image:(i,o,s)=>i.symbol?s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:Math.max(11,i.labelPlanSize||i.labelSize||14),labelColor:(i,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:i=>Ly(i.labelPlanPosition||"right"),labelVisibility:(i,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHovered||o.isSelected||o.isHighlighted?
"topNodes":"nodes",backdropVisibility:(i,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,o)=>(i.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(i,o,s)=>i.dashed&&!o.isPath?"rgba(0,0,0,0)":a(i,o,s),head:(i,o)=>n()?"none":i.head||"none",tail:(i,o)=>n()?"none":i.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:i=>Math.max(11,i.labelPlanSize||i.labelSize||11),labelVisibility:(i,o)=>o.isHighlighted||o.isPath?"visible":i.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelB\
ackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:P.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),t&&z.getCamera().on("updated",i=>{let o=km(h.style.symbols,i.ratio);o!==(h.fieldLevel||0)&&(h.fieldLevel=
o,P.forEachNode(rt))});{let i=null;z.getCamera().on("updated",()=>{P.size<=5e3||P.size>5e4||(z.getSetting("enableEdgeEvents")&&z.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>z.setSetting("enableEdgeEvents",!0),250))})}z.getCamera().on("updated",Qe),z.on("enterNode",({node:i})=>{h.hovered=i,i1(i),Qe()}),z.on("leaveNode",()=>{h.hovered=null,o1(),Qe()}),z.on("enterEdge",({edge:i})=>{h.hoveredEdge=i,i1(i),Qe()}),z.on("leaveEdge",()=>{h.hoveredEdge=null,o1(),Qe()}),z.on("clickNode",({node:i,event:o})=>{it(i,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey),h.layout.kind==="hyperbolic"&&!h.hyperDragged&&B1(i),h.hyperDragged=!1}),z.on("doubleClickNode",({node:i,event:o})=>{o?.preventSigmaDefault?.(),Fv(i)?Ws(at(),i):Nl([i])}),z.on("clickStage",({event:i})=>{
h.scale&&Of(i)||_a()});let r=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let o=M("main").getBoundingClientRect();return[i.original.clientX-o.left,i.original.clientY-o.top]};z.on("rightClickNode",({node:i,event:o})=>{let[s,l]=r(o);Pf(i,s,l)}),z.on("rightClickEdge",({edge:i,event:o})=>{let[s,l]=r(o);Nf(i,s,l)}),z.on("rightClickStage",({event:i})=>{let[o,s]=r(i);Ff(o,s)}),z.on("nodeDragStart",({node:i})=>{UL(i),h.layout.kind==="hyperbolic"&&(h.hyperDrag={id:i,start:O1()})}),z.on("nodeDrag",({node:i})=>{h.layout.kind==="hyperbolic"&&h.hyperDrag?.id===i&&l1(i),Qe()}),z.on("nodeDragEnd",({node:i,allDraggedNodes:o})=>{if(h.layout.kind==="hyperbolic")h.hyperDrag&&l1(i),h.hyperDragged=!0,h.hyperDrag=null;else if(vR(o),M("#pin-on-drag").checked)for(let s of o)Ki(s,!0);h.scale&&Rl(),
Qe()}),h.scale&&Al.rendererChanged()}function He(){z.setNodesState(P.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),z.setEdgesState(P.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,t=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)P.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}if(h.motifIds){for(let a of h.motifIds.nodeIds)P.hasNode(a)&&e.add(a);for(let a of h.motifIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}else if(h.insightIds){for(let a of h.insightIds.nodeIds)P.hasNode(a)&&e.add(a);for(let a of h.insightIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}else{for(let a of h.selected){if(!P.hasNode(a))continue;let r=hu(P,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>t.
add(i))}if(h.selectedLinks){for(let a of h.selectedLinks)if(P.hasEdge(a)){t.add(a);let[r,i]=P.extremities(a);e.add(r),e.add(i),z.setEdgeState(a,{isPath:!0})}}}e.size&&z.setNodesState([...e],{isHighlighted:!0}),t.size&&z.setEdgesState([...t],{isHighlighted:!0});let n=[...h.selected].filter(a=>P.hasNode(a));n.length&&z.setNodesState(n,{isSelected:!0}),h.hlSets={nodes:e,edges:t},h.map.hlDirty=!0,oR(),ZL(),h.core&&mr(),Nd(br()),Qe()}function ao(){h.insightIds=null,h.insightKey=null}function Er(){h.motifIds=null,h.motifKey=null,h.motifAll=!1}function it(e,t=!1){t||(h.selected.clear(),h.selectedLinks.clear()),h.selected.has(e)&&t?h.selected.delete(e):h.selected.add(e),h.pathIds=null,ao(),Er(),He()}function jl(e,t=!1){let n=(Array.isArray(e)?e:[e]).filter(a=>P.hasEdge(a));t||(h.selected.clear(),h.
selectedLinks.clear());for(let a of n)h.selectedLinks.has(a)&&t?h.selectedLinks.delete(a):h.selectedLinks.add(a);h.pathIds=null,ao(),Er(),He()}function _r(e,t=!1){t||(h.selected.clear(),h.selectedLinks.clear());for(let n of e)P.hasNode(n)&&h.selected.add(n);h.pathIds=null,ao(),Er(),He()}function _a(){h.selected.clear(),h.selectedLinks.clear(),h.pathIds=null,ao(),Er(),He()}function x1(){if(P.order>2e4)return ee("Select all is capped at 20,000 visible nodes");h.selected=new Set(P.filterNodes(e=>!z.getNodeState(e).isHidden)),h.selectedLinks.clear(),ao(),Er(),He()}function Hl(e){let t=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(t)?null:t}function FL(e){let t=P.getNodeAttribute(e,"item");if(h.supernodeHidden?.has(e)||h.scale?.hidden.has(e)||h.hiddenTypes.has(t.type)||h.manualHidden?.
has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let n=t.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?n:!n&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(n=>zL(n,t))||!z0(h.designer,t,e)||h.nbSet&&!h.nbSet.has(e))return!0;for(let n of h.collapsed.values())if(n.has(e))return!0;if(h.timeCut!=null){let n=Hl(t);if(n!=null&&n>h.timeCut)return!0}return!1}var zL=Yx;function OL(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let t=new Set(e.ids.filter(a=>P.hasNode(a))),n=[...t];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of n)P.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;t.has(d)||(t.add(d),r.push(d))});n=r}h.nbSet=t}function Te(){
OL();let e=[],t=[];P.forEachNode(r=>(FL(r)?e:t).push(r)),e.length&&z.setNodesState(e,{isHidden:!0}),t.length&&z.setNodesState(t,{isHidden:!1});let n=[],a=[];if(P.forEachEdge((r,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(Hl(l)??0)>h.timeCut||z.getNodeState(o).isHidden||z.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(r)||!h.er.possible&&l.type==="POSSIBLY_SAME"?n:a).push(r)}),n.length&&z.setEdgesState(n,{isHidden:!0}),a.length&&z.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let r=new Map;for(let o of a){let[s,l]=P.extremities(o);r.set(s,1),r.set(l,1)}let i=P.filterNodes(o=>!z.getNodeState(o).isHidden&&!r.has(o)&&!h.selected.has(o));i.length&&z.setNodesState(i,{isHidden:!0})}for(let r of h.selected)z.getNodeState(r)?.isHidden&&!h.scale?.
hidden.has(r)&&h.selected.delete(r);h.scale&&(h.scale.visCount=t.length-(h.hideIsolated,0),Bf(a)&&z.setEdgesState(a,{isHidden:!0})),Vl(),oh(),h.map.dirty=!0,h.core&&(Df(),Oi()),h.matrixOpen&&io(),h.projectionOpen&&da(Qt()),h.flowOpen&&fn(Gt()),zb(Yi())}function S1(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),Te()}var jf=null;function Vl(){jf||(jf=requestAnimationFrame(()=>{jf=null;let e=new Map,t=new Set;P.forEachNode((a,r)=>{t.add(r.type),(!z?.getNodeState(a).isHidden||h.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(z?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)t.has(a)&&e.set(a,e.get(a)||0);let n=h.style.legend(new Map([...e].map(([a,r])=>[a,h.hiddenTypes.has(a)?1:r])));M(
"#legend-title").textContent=h.styleConfig?.legend?.title||"Types",M("#legend").innerHTML=n.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${Z(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Z(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var Z=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Ui=null;function GL(){return Ui||(Ui=new Worker("/explore/layout.worker.js",{type:"module"}),Ui.onmessage=BL,Ui)}var Zf=0,vr=null,$L=0,w1=[];function BL({data:e}){if(e.type==="error")
return ee("Layout error: "+e.message);if(e.runId!==Zf||!vr)return;if(!e.done&&vr.length>3e3){let n=performance.now();if(n-(h.lastStreamApply||0)<750)return;h.lastStreamApply=n}let t=new Map;if(vr.forEach((n,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&P.hasNode(n)&&!h.pinned.has(n)&&t.set(n,{x:r,y:i})}),T1(t,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),wr("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(Et("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:vr.length},setTimeout(()=>Rl(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done){h.metrics.lastLayoutMs=
e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,vr=null,w1.splice(0).forEach(i=>i());let a=h.lastLayoutFull&&h.map.mode!=="map",r=h.layout.animate?(h.layout.durationMs||400)+40:20;setTimeout(()=>{a&&h.layout.kind==="hyperbolic"?$1():a&&h.layout.kind==="embedding"?yR():a&&jn(P.filterNodes(i=>!z.getNodeState(i).isHidden),!1),h.routeScale=null,Yl()},r)}}function Ze({full:e=!1}={}){if(!Di(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let t=P.filterNodes(d=>!z.getNodeState(d).isHidden);if(!t.length)return;let n=new Set(t),a=!e&&h.layout.incremental,r=a?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||r==="community"&&h.layout.groupBy&&h.layout.
groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=r==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=t.map(d=>{let f=P.getNodeAttributes(d),p=f.item,g={id:d,type:f.type,label:f.label,...i?{properties:p.properties}:{}};if(r==="timeline"){let m=h.layout.timeProperty?p.properties?.[h.layout.timeProperty]:p.eventTime??p.properties?.date??p.properties?.time??p.updatedAt,y=typeof m=="number"?m<1e11?m*1e3:m:Date.parse(m);Number.isFinite(y)&&(g.time=y)}else if(r==="geo"){let m=sf(p);m&&(g.geo={lat:m.lat,lon:m.lon})}else if(o){let m=o.get(d);m!=null&&(g.group=m)}return g});if(!a&&t.length>5e3){let d=Xx(r,t.length,0);wr("layout",`${r} on ${t.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.
estMs/1e3).toFixed(1)+" s"}`)}let l=[];P.forEachEdge((d,f,p,g)=>{n.has(p)&&n.has(g)&&l.push([p,g])});let c={};for(let d of t){let f=P.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;h.lastLayoutFull=!a,vr=t,Zf++,$L=performance.now(),GL().postMessage({type:"run",runId:Zf,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var Hf=null;function k1(){if(!h.playbackPlaying){if(!Di(h.map.mode).run){h.metrics.layoutDeferred=!0;return}Hf||(Hf=setTimeout(()=>{
Hf=null,Ze({full:!1})},120))}}var Jt=null;function T1(e,t){if(!h.layout.animate||h.metrics.degraded||t<=0){for(let[a,r]of e)P.hasNode(a)&&P.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let n=new Map;for(let a of e.keys()){let r=P.getNodeAttributes(a);n.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}Jt={from:n,target:e,t0:performance.now(),d:t}}function WL(e){if(!Jt)return;let t=Math.min(1,(e-Jt.t0)/Jt.d),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(let[a,r]of Jt.target){if(!P.hasNode(a)||h.pinned.has(a))continue;let i=Jt.from.get(a);P.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*n,y:i.y+(r.y-i.y)*n,placed:!0})}t>=1&&(Jt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function UL(e){Jt&&Jt.target.delete(e)}function E1(e){let t=[],n=[];P.forEachNode((p,g)=>{
Number.isFinite(g.x)&&g.placed!==!1&&(t.push(g.x),n.push(g.y))});let a=t.length;t.sort((p,g)=>p-g),n.sort((p,g)=>p-g);let r=(p,g)=>p[Math.min(p.length-1,Math.floor(g*p.length))],i=r(t,.02),o=r(t,.98),s=r(n,.02),l=r(n,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let p of e){if(!P.hasNode(p))continue;let g=0,m=0,y=0;P.forEachNeighbor(p,(b,x)=>{Number.isFinite(x.x)&&x.placed!==!1&&(g+=x.x,m+=x.y,y++)});let v=Math.random()*Math.PI*2;y?P.mergeNodeAttributes(p,{x:g/y+Math.cos(v)*f,y:m/y+Math.sin(v)*f,placed:!0}):P.mergeNodeAttributes(p,{x:c+Math.cos(v)*(d+f*3),y:u+Math.sin(v)*(d+f*3),placed:!0})}}function Ki(e,t){t?h.pinned.add(e):h.pinned.delete(e),rt(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(
n=>P.hasNode(n)).map(n=>[n,[P.getNodeAttribute(n,"x"),P.getNodeAttribute(n,"y")]]))))}var ji=null;async function jL({focus:e=h.core?.scope==="focus"}={}){h.scale&&Et("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let t=performance.now(),{sessionId:n,snapshot:a}=await ge("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&Et("snapshot",!1));h.metrics.fetchMs=performance.now()-t,h.sessionId=n,rh(a),ji?.close(),ji=new EventSource(`/api/explore/session/${n}/events`),ji.addEventListener("delta",r=>h.queue.push(JSON.parse(r.data))),ji.onopen=()=>wr("live","live"),ji.onerror=()=>wr("live","reconnecting\u2026")}function rh(e){let t=JSON.parse(localStorage.getItem("explore.pins")||"{}"),n=new Map(Object.entries(t).map(([l,c])=>[l,{x:c[0],y:c[1]}])),
a=e.items.length>2e3&&z,r=h.metrics.phases={t0:performance.now()};a&&(z.kill(),z=null),Ca.loadSnapshot(e,n),r.store=performance.now()-r.t0,Iv(at()),h.sizeScale=b1(P.order),a&&ah(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(t))P.hasNode(l)&&h.pinned.add(l);let i=P.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>P.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),At(),r.style=performance.now()-r.t0,Te(),r.visibility=performance.now()-r.t0,Di(h.map.mode,{view:ke.get("view"),present:ke.get("present")==="1"}).run?Ze({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,C1()}async function HL(){let e=await ge(`/api/explore/session/${h.
sessionId}/resync`,{});rh(e),ee("Resynced after a delta gap")}function VL(){if(!h.queue.length)return;let e=h.queue.splice(0),t=performance.now();for(let r of e){if(Ca.applyDelta(r).resync){h.queue.length=0,HL();return}h.lag=r.lag||h.lag}let n=[...h.newNodes].filter(r=>P.hasNode(r)&&!P.getNodeAttribute(r,"placed"));E1(n);for(let r of h.dirtyStyle)P.hasNode(r)?rt(r):P.hasEdge(r)&&Tr(r);for(let r of n)rt(r);h.dirtyStyle.clear(),h.er.enabled&&AR(e),n.length?(Te(),k1()):oh(),h.selected.size&&He(),Qe();let a=performance.now()-t;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),C1()}function ql(e){let t=e.trim().toLowerCase();if(!t)return[];let n=P.filterNodes((a,r)=>!z.getNodeState(a).isHidden&&[a,Ft(r.item),...Object.values(r.item.properties).filter(
i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(t)));return h.selected=new Set(n),h.selectedLinks.clear(),h.pathIds=null,He(),n.length&&Il(n[0]),M("#search-info").textContent=n.length?`${n.length} in view`:'no match in view \u2014 try "graph"',n}function Il(e){let t=z.getNodeDisplayData(e);t&&z.getCamera().animate({x:t.x,y:t.y,ratio:Math.min(z.getCamera().ratio,.35)},{duration:500})}async function Pl(e){let t=await ge(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Sr(t.items),M("#search-info").textContent=`${t.items.length} from graph${t.truncated?" (more\u2026)":""}`,setTimeout(()=>ql(e),50)}function Sr(e){Ca.addItems(e);let t=[...h.newNodes].filter(n=>P.hasNode(n)&&!P.getNodeAttribute(n,"placed"));E1(t),t.forEach(rt),P.forEachEdge((n,a)=>{a.size==null&&
Tr(n)}),Te(),t.length&&k1(),Qe()}var Vi=null;async function Nl(e,t=0){if(!t)return nt(e,{hops:1});for(let n of e)h.collapsed.has(n)&&h.collapsed.delete(n);Te();try{let n=await ge(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(M("#expand-limit").value)||50,cursor:t});Sr(n.items),Vi=n.truncated?{ids:e,cursor:n.nextCursor}:null,M("#more").hidden=!Vi,ee(`Expanded: ${n.items.filter(a=>a.kind==="node").length-e.length} neighbours${n.truncated?" (more available)":""}${n.warnings?.length?" \u2014 "+n.warnings.map(a=>a.message).join("; "):""}`)}catch(n){ee("Expand failed: "+n.message)}}function _1(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([t,n])=>[t,new Set(n)]))});for(let t of e){let n=new Set;P.forEachNeighbor(t,a=>{if(h.pinned.has(a)||h.selected.has(
a)||e.includes(a))return;let r=!0;P.forEachNeighbor(a,i=>{i!==t&&!z.getNodeState(i).isHidden&&!n.has(i)&&(r=!1)}),r&&n.add(a)}),h.collapsed.set(t,n)}Te()}async function A1(){if(h.core)return Sa();let e=[...h.selected];if(e.length!==2)return ee("Select exactly two nodes (shift-click) for a path");let t=await ge(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:M("#path-directed").checked});if(!t.found){h.pathIds=null,ee(t.message||"No path");return}Sr(t.items),h.pathIds={nodeIds:t.nodeIds,linkIds:t.linkIds},h.selected.clear(),Er(),He(),ee(`Path: ${t.linkIds.length} hops${t.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var xr=null,ih=null;function C1(){let e=1/0,t=-1/0;for(let n of Ca.items.values()){let a=Hl(n);a!=null&&(a<e&&(e=a),a>t&&(t=a))}e!==1/0&&
(xr=e,ih=t,h.live&&(M("#time").value=1e3,M("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,Wd(Oe()))))}function Fl(){let e=Number(M("#time").value);h.live=e>=1e3,M("#live").checked=h.live,h.timeCut=h.live||xr==null?null:xr+(ih-xr)*(e/1e3),M("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),Wd(Oe()),nS()}function Oe(){return{S:h,graph:P,store:Ca,renderer:()=>z,applyVisibility:Te,onTime:Fl,select:it,selectLink:jl,selectNodes:_r,fitCamera:jn,toast:ee,setMatrixOpen:ro,setProjectionOpen:e=>Qt().setProjectionOpen(e),setFlowOpen:e=>Qa(Gt(),e),timeMin:()=>xr,timeMax:()=>ih,applyHighlight:He,label:e=>Ft(P.getNodeAttribute(e,"item")),burstBands:L0,renderEventPlot:()=>cl(Oe())}}function zl(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(
t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e.sort((t,n)=>t.type.localeCompare(n.type)||t.label.localeCompare(n.label)||t.id.localeCompare(n.id))}function Xi(e){h.linkedView=e;let t=M("#linked-view");if(!t)return;if(!e){t.hidden=!0,t.innerHTML="";return}let n=$0(zl(),[...h.selected]);t.hidden=!1,e==="table"?t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${n.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${Z(a.id)}"><td><button type="button" data-id="${Z(a.id)}">${Z(a.label)}</button></td><td>${Z(a.type)}</td></tr>`).join("")}</tbody></table>`:(t.innerHTML=D1(),I1(t));for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>it(a.dataset.id)}function M1(){let e=[];return P.forEachEdge((t,n,a,r)=>{z.getEdgeState(
t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden||e.push({source:a,target:r,type:n.item?.type||n.edgeType||""})}),e}function L1(e,t){return h.treeOpen||(h.treeOpen=new Map),h.treeOpen.has(e)?h.treeOpen.get(e):t}function qL(){let e=new Map(zl().map(n=>[n.id,[]])),t=new Map(zl().map(n=>[n.id,n]));for(let n of M1())!e.has(n.source)||!e.has(n.target)||n.source===n.target||(e.get(n.source).push({id:n.target,label:t.get(n.target).label,type:t.get(n.target).type,rel:n.type||""}),e.get(n.target).push({id:n.source,label:t.get(n.source).label,type:t.get(n.source).type,rel:n.type||""}));for(let n of e.values())n.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function R1(e,t,n,a){let r=W0(n,e.id,t),i=`${Z(e.label)}${e.rel?` <span class="muted">${Z(e.rel)}\
</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(r.alreadyShown||!r.children.length)return`<li class="${o}"><button type="button" data-id="${Z(e.id)}">${i}</button></li>`;let s=`branch:${[...t,e.id].join("/")}`,l=L1(s,!1)||a.has(e.id),c=l?r.children.map(u=>R1(u,[...t,e.id],n,a)).join(""):"";return`<li class="${o}"><details data-tree="${Z(s)}"${l?" open":""}><summary><button type="button" data-id="${Z(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function D1(){let e=j0(U0(zl(),M1()),[...h.selected]),t=qL(),n=new Set(h.selected);return e.map(a=>{let r=`type:${a.type}`,i=L1(r,!0)||a.nodes.some(o=>n.has(o.id)||o.children.some(s=>n.has(s.id)));return`<details data-tree="${Z(r)}"${i?" open":""}><summary>${Z(a.type)}\
 (${a.nodes.length})</summary><ul>${a.nodes.map(o=>R1({...o,rel:""},[],t,n)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function Kl(){let e=B0({linkedView:"tree",designerTree:!0});e.linked&&Xi("tree");let t=M("#designer-side");!e.designer&&t&&!t.hidden&&M("#designer-side-title")?.textContent==="Tree"&&(t.hidden=!0,document.body.classList.remove("designer-open")),M("#linked-view")?.scrollIntoView({block:"nearest"})}function I1(e){for(let t of e.querySelectorAll("details[data-tree]"))t.addEventListener("toggle",()=>{if(h.treeOpen||(h.treeOpen=new Map),h.treeOpen.set(t.dataset.tree,t.open),t.open&&t.dataset.tree.startsWith("branch:")&&!t.querySelector(":scope > ul")){let n=t.closest("#linked-view, #designer-side-body");if(h.linkedView==="tree")Xi("tree");else if(n){
n.innerHTML=D1(),I1(n);for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>it(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function KL(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||"",color:n.color})}),e}function XL(){let e=[];return P.forEachEdge((t,n,a,r)=>{z.getEdgeState(t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden||e.push({source:a,target:r})}),e}function at(){return{S:h,graph:P,renderer:()=>z,restyleNode:rt,restyleEdge:Tr,applyVisibility:Te,select:it,selectNodes:_r,toast:ee,scheduleLabelPlan:Qe,runAlgo:(...e)=>kt(...e)}}function Jf(){return{S:h,graph:P,renderer:()=>z,applyHighlight:He,fitCamera:jn,toast:ee,label:e=>Ft(P.getNodeAttribute(
e,"item"))}}function br(){return{S:h,graph:P,renderer:()=>z,applyHighlight:He,fitCamera:jn,toast:ee,label:e=>Ft(P.getNodeAttribute(e,"item")),mapTo:(e,t)=>Bn(e,t)}}function P1(){return{S:h,graph:P,renderer:()=>z,applyHighlight:He,fitCamera:jn,toast:ee,addItems:Sr,searchGraph:Pl,send:(e,t)=>to(e,"POST",t),mapTo:(e,t)=>Bn(e,t),clearEncodings:()=>Gi(),label:e=>Ft(P.getNodeAttribute(e,"item"))}}function Yi(){return{S:h,graph:P,renderer:()=>z,toast:ee,send:(e,t)=>to(e,"POST",t),applyRecommendation:e=>YL(e)}}async function YL(e){if(!e?.layout)return;h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.layout,e.timeProperty&&(h.layout.timeProperty=e.timeProperty),e.groupBy&&(h.layout.groupBy=e.groupBy),e.layout==="hierarchy"&&!h.layout.orientation&&(h.layout.orientation="down"),zt(),
lh(),At(),await Ze({full:!0});let t=e.grouping?.kind;if(t==="hulls"||t==="supernodes"||e.layout==="community"){await kt("leiden",{params:{resolution:1,seed:1},scopeKind:"visible",channels:["color"]}),h.communityGroups=!0;let n=M("#algo-groups");n&&(n.checked=!0)}if(t==="supernodes"&&h.communityResult?.values){let n=P.filterNodes(r=>!z.getNodeState(r).isHidden),a=mi(h.communityResult.values,n);for(let r of a)nr(at(),r.id)}}function Qt(){return{S:h,graph:P,get renderer(){return z},select:it,selectNodes:_r,clearSelection:_a,visibleProjectionNodes:KL,visibleProjectionLinks:XL,renderProjectionView:()=>da(Qt()),setProjectionOpen:e=>{e&&h.matrixOpen&&ro(!1),e&&h.flowOpen&&Qa(Gt(),!1),e&&h.eventsOpen&&va(Oe(),!1),e&&h.historyOpen&&ba(Oe(),!1),Ky(Qt(),e)}}}function Gt(){return{S:h,graph:P,get renderer(){
return z},select:it,selectLink:jl,selectNodes:_r,restyleAll:At,toast:ee,setMatrixOpen:ro,setProjectionOpen:e=>Qt().setProjectionOpen(e),setEventsOpen:e=>va(Oe(),e),setHistoryOpen:e=>ba(Oe(),e)}}function ZL(){h.linkedView&&Xi(h.linkedView),h.matrixOpen&&io(),h.projectionOpen&&da(Qt()),h.flowOpen&&fn(Gt());let e=M("#designer-side"),t=M("#designer-side-title")?.textContent;e&&!e.hidden&&t==="Table"&&eh("table"),e&&!e.hidden&&t==="Tree"&&Kl()}function JL(){let e=[];return P.forEachEdge((t,n,a,r)=>{if(z.getEdgeState(t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden)return;let i=n.item||{};e.push({id:t,source:a,target:r,type:i.type||n.edgeType||"",directed:i.directed!==!1})}),e}function QL(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(t).isHidden||e.push({id:t,label:n.
label||t,type:n.nodeType||n.item?.type||""})}),e}function eR(e,t){if(h.communityResult?.values){let n=h.communityResult.values,a={};for(let r of e){let i=n instanceof Map?n.get(r.id):n[r.id];i!=null&&(a[r.id]=i)}if(Object.keys(a).length)return a}return fa(e,t,h.layout.seed??1)}function ro(e){if(h.matrixOpen=!!e,h.matrixOpen&&h.projectionOpen){h.projectionOpen=!1;let n=M("#projection-view");n&&(n.hidden=!0),document.body.classList.remove("projection-open")}h.matrixOpen&&h.eventsOpen&&va(Oe(),!1),h.matrixOpen&&h.historyOpen&&ba(Oe(),!1),h.matrixOpen&&h.flowOpen&&Qa(Gt(),!1);let t=M("#matrix-view");t&&(t.hidden=!h.matrixOpen),document.body.classList.toggle("matrix-open",h.matrixOpen),z?.resize?.(),z?.refresh(),h.matrixOpen&&io()}function Jx(e){let t=e.label||e.id;return t.length>16?`${t.slice(
0,15)}\u2026`:t}function tR(e,t){let n=t?118:18,a=t?118:18,r=Math.max(1,e),i=M("#matrix-scroll"),o=Math.max(160,(i?.clientWidth||320)-4),s=t?10:4,l=Math.floor((o-n)/r),c=Math.max(s,Math.min(16,l));return{labelBand:n,topBand:a,cell:c,n:r,size:n+r*c,height:a+r*c,showLabels:t}}function nR(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l,size:c,height:u,showLabels:d}=a;for(let f=0;f<l;f++){let p=o+f*s;n.rows[f]&&(e.fillStyle="#FEF3C7",e.fillRect(0,p,c,s)),d?(e.fillStyle=n.rows[f]?"#92400E":r.text||"#111827",e.fillText(Jx(t[f]),4,p+s/2)):n.rows[f]&&(e.fillStyle="#D97706",e.fillRect(0,p,4,s))}for(let f=0;f<l;f++){let p=i+f*s;n.cols[f]&&(e.fillStyle="rgba(254, 243, 199, 0.7)",e.fillRect(p,0,s,u)),d?(e.save(),e.translate(p+s/2,o-4),e.rotate(-Math.PI/2),e.fillStyle=n.cols[f]?"#92400E":r.text||"#1118\
27",e.fillText(Jx(t[f]),0,0),e.restore()):n.cols[f]&&(e.fillStyle="#D97706",e.fillRect(p,0,s,4))}}function aR(e,t,n,a,r,i){let o=Math.max(1,Math.floor(i*.18));if(t==="out"&&n){e.beginPath(),e.moveTo(a+o,r+o),e.lineTo(a+i-o,r+i/2),e.lineTo(a+o,r+i-o),e.closePath(),e.fill();return}e.fillRect(a+o,r+o,i-o*2,i-o*2)}function rR(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l}=a;for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=i+u*s,f=o+c*s;e.strokeStyle=r.dim||"#E3E7EE",e.strokeRect(d+.5,f+.5,s-1,s-1);let p=t.markAt(c,u);p&&(e.fillStyle=n.cells[c][u]?"#D97706":r.select||"#1F5FD1",aR(e,p,t.directed,d,f,s))}}function io(){let e=M("#matrix-view"),t=M("#matrix-canvas"),n=M("#matrix-note"),a=M("#matrix-readout");if(!e||!t||!h.matrixOpen)return;let r=QL(),i=JL(),o=zu(i),s=h.matrixOrder==="community"?eR(
r,i):null,l=Zy(r,i,h.matrixOrder,{communities:s,seed:h.layout.seed??1}),c=Jy(l,i,{directed:o}),u=Qy(c,[...h.selected],[...h.selectedLinks||[]]);h.matrixModel=c,h.matrixMarks=u;let d=tR(l.length,Ou(l.length)),f=Math.max(1,window.devicePixelRatio||1);t.width=Math.round(d.size*f),t.height=Math.round(d.height*f),t.style.width=`${d.size}px`,t.style.height=`${d.height}px`;let p=t.getContext("2d");p.setTransform(f,0,0,f,0,0);let g=h.style?.colors||{};if(p.fillStyle=g.background||"#F7F8FB",p.fillRect(0,0,d.size,d.height),p.font="11px system-ui, sans-serif",p.textBaseline="middle",nR(p,l,u,d,g),rR(p,c,u,d,g),h.matrixLayout=d,n){let y=o?"directed: row \u2192 column":"undirected",v=d.showLabels?"":" \xB7 labels on hover or selection";n.textContent=`${l.length} nodes \xB7 ${i.length} links \xB7 ${y} \xB7\
 order ${h.matrixOrder}${v}`}if(a&&!a.dataset.hold){let y=[...h.selected][0],v=y?l.find(b=>b.id===y):null;v?a.textContent=`${v.label} \xB7 ${v.type}`:a.textContent=d.showLabels?"Click a row, column or cell":"Hover or select to read a label"}let m=l.findIndex(y=>h.selected.has(y.id));if(m>=0){let y=M("#matrix-scroll");y&&(y.scrollTop=Math.max(0,d.topBand+m*d.cell-y.clientHeight/3))}}function Qx(e){let t=M("#matrix-canvas"),n=h.matrixLayout;if(!t||!n)return null;let a=t.getBoundingClientRect(),r=e.clientX-a.left,i=e.clientY-a.top,{labelBand:o,topBand:s,cell:l,n:c}=n;if(r<0||i<0)return null;let u=Math.floor((r-o)/l),d=Math.floor((i-s)/l);return i<s&&u>=0&&u<c?{kind:"column",col:u,row:-1}:r<o&&d>=0&&d<c?{kind:"row",row:d,col:-1}:d>=0&&u>=0&&d<c&&u<c?{kind:"cell",row:d,col:u}:null}function Vf(e){
let t=h.matrixModel,n=M("#matrix-readout");if(!t||!n)return;if(!e){n.textContent=Ou(t.order.length)?"Click a row, column or cell":"Hover or select to read a label";return}let a=s=>t.nodes[s];if(e.kind==="row"||e.kind==="column"){let s=a(e.kind==="row"?e.row:e.col);n.textContent=s?`${s.label} \xB7 ${s.type}`:"";return}let r=a(e.row),i=a(e.col),o=t.cells[e.row][e.col];o.links.length?n.textContent=`${r.label} \u2192 ${i.label} \xB7 ${o.links.map(s=>s.type||"link").join(", ")}`:n.textContent=`${r.label} \xB7 ${i.label}`}function iR(){let e=M("#matrix-canvas"),t=M("#matrix-order");M("#view-matrix")&&(M("#view-matrix").onclick=()=>ro(!h.matrixOpen)),t&&(t.onchange=n=>{h.matrixOrder=Fu.includes(n.target.value)?n.target.value:"default",io()}),e&&(e.addEventListener("mousemove",n=>Vf(Qx(n))),e.addEventListener(
"mouseleave",()=>Vf(null)),e.addEventListener("click",n=>{let a=Qx(n),r=ev(h.matrixModel,a),i=n.shiftKey||n.metaKey||n.ctrlKey;r.kind==="link"?jl(r.linkIds,i):r.nodeIds.length===1?it(r.nodeIds[0],i):r.nodeIds.length&&_r(r.nodeIds,i),Vf(a)}))}function oR(){if(queueMicrotask(Z1),(!h.selected.size||![...h.selected][0]||!P.hasNode([...h.selected][0]))&&h.selectedLinks?.size){let a=[...h.selectedLinks][0];if(P.hasEdge(a)){let r=P.getEdgeAttribute(a,"item")||{},[i,o]=P.extremities(a);M("#details").innerHTML=`<h3>${Z(r.label||r.type||"Link")}</h3><p class="muted">${Z(r.type||"")} \xB7 ${Z(i)} \u2192 ${Z(o)}</p>
        <table>${ef({id:a,type:r.type,label:r.label||r.type||"",properties:r.properties}).map(s=>`<tr><th>${Z(s.name)}</th><td>${Z(s.value)}</td></tr>`).join("")}</table>`;return}}let e=[...h.selected][0];if(!e||!P.hasNode(e)){M("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}if(Pv(at(),e))return;let t=P.getNodeAttribute(e,"item"),n=ef({id:e,type:t.type,label:Ft(t),properties:t.properties});M("#details").innerHTML=`<h3>${Z(Ft(t))}</h3><p class="muted">${Z(t.type)} \xB7 v${t.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${n.map(a=>`<tr><th>${Z(a.name)}</th><td>${Z(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${t.sources.map(a=>Z(a.sourceId)).join(", ")}<br>degree ${P.degree(e)}</p>${h.core?If(e):""}`}var e1={};function wr(e,t){e1[e]=t,M("#status").textContent=Object.entries(e1).map(([n,a])=>`${n}: ${a}`).join("  \xB7  ")}function oh(){let e=P.filterNodes(n=>!z.getNodeState(n).isHidden).length;M("#counts").textContent=`${e.toLocaleString()} / ${P.order.toLocaleString()} nodes \xB7 ${P.size.toLocaleString()} links`;let t=e>(h.style?.settings.autoClusterAbove||15e3);M("#banner").hidden=!t,t&&(M("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var t1;function ee(e){let t=M(
"#toast");t.textContent=e,t.hidden=!1,clearTimeout(t1),t1=setTimeout(()=>t.hidden=!0,3500)}var n1=performance.now(),qf=0,Kf=0,a1=performance.now(),r1=0;function N1(e){let t=e-n1;if(n1=e,h.metrics.frameMs.push(t),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),t>200?(h.metrics.degraded=!0,r1=e+2e3):e>r1&&(h.metrics.degraded=!1),qf+=t,Kf++,e-a1>500){h.metrics.fps=Math.round(1e3/(qf/Kf)),qf=0,Kf=0,a1=e;let n=Object.entries(h.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");M("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${n?" \xB7 "+n:""}`}VL(),WL(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?Vn():h.map.hlDirty&&J1()),requestAnimationFrame(
N1)}function F1(e){h.map.view&&(h.map.view.colors=Gl[e]||Gl.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,$t=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),Ta(h.styleConfig,!1),M("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Hi(){localStorage.setItem("explore.designer",JSON.stringify(h.designer))}function sR(){let e=new Set,t=new Set;return P.forEachNode((n,a)=>{a.item?.type&&e.add(a.item.type)}),P.forEachEdge((n,a)=>{a.item?.type&&t.add(a.item.type)}),{nodes:[...e].sort(),edges:[...t].sort()}}function Qf(){let e=sR(),t=M("#dz-node-type"),n=M("#dz-edge-type"),a=M("#dz-filter-type"),r=M("#dz-tag-filter");if(!t)return;t.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),n.innerHTML=
e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===h.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(h.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===h.designer.tagFilter?"selected":""}>${o}</option>`).join(""),M("#dz-label").value=h.designer.labelTemplate||"{label}",M("#dz-tooltip").value=h.designer.tooltipTemplate||"{label} \xB7 {type}"}function i1(e){let t=M("#designer-tip");if(!t||!e)return;let n=P.hasNode(e)?P.getNodeAttribute(e,"item"):P.hasEdge(e)?P.getEdgeAttribute(e,"item"):null,a=Qd(h.designer.tooltipTemplate||"{label} \xB7 {type}",n);if(!a){t.hidden=!0;return}t.hidden=!1,t.textContent=a;let r=document.
querySelector("main").getBoundingClientRect(),i=P.hasNode(e)?z.getNodeDisplayData(e):null,o=i?z.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};t.style.left=`${Math.max(8,o.x+12)}px`,t.style.top=`${Math.max(8,o.y+12)}px`}function o1(){let e=M("#designer-tip");e&&(e.hidden=!0)}function eh(e){let t=M("#designer-side"),n=M("#designer-side-body");if(!t||!n)return;document.body.classList.add("designer-open"),t.hidden=!1,M("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=P.filterNodes(r=>!z.getNodeState(r).isHidden);if(e==="table")n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${h.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${P.getNodeAttribute(r,"label")}</button></td><td>${P.
getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Kl();return}else{let r=G0(a.map(o=>P.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));n.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of n.querySelectorAll("button[data-id]"))r.onclick=()=>it(r.dataset.id);z?.resize?.(),Qe()}function lR(){if(!M("#designer-section"))return;Qf(),M("#dz-apply-template").onclick=()=>{let t=M("#dz-node-type").value;t&&(h.designer.templates[t]={shape:M("#dz-shape").value,fontSize:Number(M("#dz-font").value)||13,color:M("#dz-color").value});let n=M("#dz-edge-type").value;n&&(h.designer.edgeTemplates[n]={color:M(
"#dz-edge-color").value}),h.designer.labelTemplate=M("#dz-label").value||"{label}",h.designer.tooltipTemplate=M("#dz-tooltip").value||"{label} \xB7 {type}",Hi(),At(),Te()},M("#dz-filter-type").onchange=t=>{h.designer.filterType=t.target.value,Hi(),Te()};let e=()=>{h.designer.filterProperty=M("#dz-filter-prop").value.trim(),h.designer.filterValue=M("#dz-filter-value").value.trim(),Hi(),Te()};M("#dz-filter-prop").onchange=e,M("#dz-filter-value").onchange=e,M("#dz-search").oninput=t=>{let n=t.target.value.trim().toLowerCase();h.designer.filterProperty=n?"label":"",h.designer.filterValue=n,Te(),n&&ql(n)},M("#dz-tag-add").onclick=()=>{for(let t of h.selected)h.designer.tags=O0(h.designer.tags,t,M("#dz-tag").value);Hi(),Qf(),Te()},M("#dz-tag-filter").onchange=t=>{h.designer.tagFilter=t.target.value,
Hi(),Te()},M("#dz-chart").onclick=()=>eh("chart"),M("#dz-tree").onclick=()=>Kl(),M("#dz-table").onclick=()=>{let t=document.querySelector('#x-drawer .dtabs button[data-d="table"]');t?t.click():eh("table")}}function cR(){M("#layout-kind").innerHTML=By.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),M("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,zt(),At(),Ze({full:!0})},M("#relayout").onclick=()=>Ze({full:!0}),M("#view-tree").onclick=()=>{h.linkedView==="tree"?Xi(""):Kl()},M("#view-table").onclick=()=>Xi(h.linkedView==="table"?"":"table"),iR(),qy(Qt()),Sv(Gt()),Nv(at()),f0(Oe()),R0(Oe());for(let e of["incremental","animate"])M("#"+e).checked=!!h.layout[e],M("#"+e).onchange=t=>{h.layout[e]=t.target.checked,
zt()};M("#layout-seed").value=h.layout.seed??1234,M("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,zt(),Ze({full:!0}),h.projectionOpen&&da(Qt())},M("#layout-time").value=h.layout.timeProperty||"",M("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,zt(),h.layout.kind==="timeline"&&Ze({full:!0})},M("#layout-group").value=h.layout.groupBy||"",M("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,zt(),h.layout.kind==="community"&&Ze({full:!0})},M("#spacing").value=h.layout.spacing,M("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),zt()},M("#orientation").value=h.layout.orientation,M("#orientation").onchange=e=>{h.layout.orientation=e.target.value,zt(),At(),h.layout.kind==="hierarchy"&&Ze({full:!0})},M("#ed\
ge-routing")&&(M("#edge-routing").value=h.layout.routing||"auto",M("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,zt(),At()}),M("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],zt(),ee(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Ze({full:!0})},M("#theme").onclick=()=>F1(h.theme==="dark"?"light":"dark"),M("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Pl:ql)(e.target.value),e.key==="Escape"&&(e.target.value="",_a())},M("#search-graph").onclick=()=>Pl(M("#search").value),M("#pin").onclick=()=>{for(let e of h.selected)Ki(e,!0);ee(`Pinned ${h.selected.size}`)},M("#unpin").onclick=()=>{for(let e of h.selected)Ki(e,!1)},M("#expand").onclick=()=>h.selected.size&&Nl([...h.selected]),M(
"#more").onclick=()=>Vi&&Nl(Vi.ids,Vi.cursor),M("#collapse").onclick=()=>h.selected.size&&_1([...h.selected]),M("#path").onclick=A1,M("#undo").onclick=s1,M("#legend").onclick=e=>{let t=e.target.closest(".legend-item");t&&(e.preventDefault(),S1(t.dataset.type))},M("#time").oninput=Fl,M("#live").onchange=e=>{h.live=e.target.checked,h.live&&(M("#time").value=1e3,Fl()),_t()},M("#style-edit").onclick=()=>{M("#style-dialog").showModal(),M("#style-json").value=JSON.stringify(h.styleConfig,null,2)},M("#style-apply").onclick=e=>{e.preventDefault();let t;try{t=JSON.parse(M("#style-json").value)}catch(n){M("#style-warnings").textContent="Not valid JSON: "+n.message;return}Ta(t)},M("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await p1(),M("#style-json").
value=JSON.stringify(h.styleConfig,null,2)},M("#style-download").onclick=e=>{e.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),t.download=`style-config.v${h.styleConfig.version}.json`,t.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&_a(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),x1()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),s1()),e.key==="/"&&(e.preventDefault(),M("#search").focus()))})}function zt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function s1(){let e=h.undo.pop();if(!e)return ee("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,lh(),zt(),At(),Ze({full:!0})),
e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,Te()),e.kind==="collapse"&&(h.collapsed=e.collapsed,Te()),e.kind==="hidden"&&(h.manualHidden=e.hidden,Te()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,Te())}function Xl({positions:e=!1}={}){let t=z.getCamera().getState(),n={version:1,layout:{...h.layout},positions:e?Object.fromEntries(P.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+P.getNodeAttribute(a,"x").toFixed(3),+P.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,
scope:r.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:t.x,y:t.y,ratio:t.ratio,angle:t.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(M("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:lx(Jl(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(n.presenter=h.currentView.state.presenter),n}function uR(e=15e3){return new Promise(t=>{let n=setTimeout(t,e);w1.push(()=>{clearTimeout(n),t()})})}var z1=e=>new Promise(t=>setTimeout(t,e));function jn(e,t=!0){z.refresh();let n=e.map(l=>z.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!n.length)return t?z.getCamera().reset({duration:400}):z.
getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of n)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return t?z.getCamera().animate(s,{duration:450}):z.getCamera().setState(s)}var Xf=null;function dR(){let e=z.framedGraphToViewport({x:0,y:0}),t=z.framedGraphToViewport({x:1,y:0}),n=z.framedGraphToViewport({x:0,y:1});return{sx:t.x-e.x||1,sy:n.y-e.y||1}}function fR(e,t,n,a){let r=e.map(s=>z.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(r.length<2)return r;let i=ca(t,r[1]||r[0]),o=ca(n,r[r.length-2]||r[r.length-1]);if(r[0]={...r[0],x:i.x,y:i.y,side:i.side},r[r.length-1]={...r[r.length-1],x:o.x,y:o.y,side:o.side},r.length>2&&h.layout.
kind!=="circular"){Math.abs(r[1].x-r[0].x)<Math.abs(r[1].y-r[0].y)?r[1]={...r[1],x:r[0].x}:r[1]={...r[1],y:r[0].y};let s=r.length;Math.abs(r[s-2].x-r[s-1].x)<Math.abs(r[s-2].y-r[s-1].y)?r[s-2]={...r[s-2],x:r[s-1].x}:r[s-2]={...r[s-2],y:r[s-1].y}}return r}function Yl(){if(!z||!h.style||h.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],t=[],n=[],a=[];(h.layout.kind==="embedding"||!h.routeScale)&&(h.routeScale=dR());let r=h.routeScale,i=h.layout.kind==="embedding"?sh():1;P.forEachNode((g,m)=>{if(z.getNodeState(g).isHidden)return;let y=z.getNodeDisplayData(g);if(!y)return;let v=z.framedGraphToViewport({x:y.x,y:y.y}),b=m.labelSize||13,x={id:g,x:v.x,y:v.y,r:y.size||m.size||6,label:m.label,name:m.label,type:m.
nodeType||m.item?.type||"",fontSize:b,priority:(h.selected.has(g)||h.insightIds?.nodeIds?.includes(g)||h.motifIds?.nodeIds?.includes(g)?1e3:0)+(h.hovered===g?800:0)+(m.size||6)};if(x.block=ht(x,x.fontSize),h.layout.kind==="embedding"){let w=jy(b,x.block,i);x.fontSize=w.fontSize,x.block={x:x.x-w.w/2,y:x.y-w.h/2,w:w.w,h:w.h}}e.push(x);let S=y.x*r.sx,k=y.y*r.sy;a.push({id:g,x:S,y:k,block:{x:S-x.block.w/2,y:k-x.block.h/2,w:x.block.w,h:x.block.h}})});let o=new Map(e.map(g=>[g.id,g])),s=new Map(a.map(g=>[g.id,g])),l=[];h.layout.kind==="bundle"&&P.forEachEdge((g,m,y,v)=>{if(z.getEdgeState(g).isHidden)return;let b=o.get(y),x=o.get(v);!b||!x||l.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,group:m.item?.type||m.edgeType||y})});let c=h.layout.kind==="bundle"?D0(l):null;P.forEachEdge((g,m,y,v)=>{if(z.getEdgeState(
g).isHidden)return;let b=o.get(y),x=o.get(v),S=s.get(y),k=s.get(v);if(!b||!x||!S||!k)return;let w=c?.get(g);if(!w){let _=Tu({x:S.x,y:S.y},{x:k.x,y:k.y},{routing:h.layout.routing||"auto",layoutKind:h.layout.kind,orientation:h.layout.orientation,sourceRadius:Math.max(S.block.w,S.block.h)/2,targetRadius:Math.max(k.block.w,k.block.h)/2,sourceBox:S.block,targetBox:k.block,obstacles:a.map(T=>T.block),sourceId:y,targetId:v,edgeType:m.item?.type||m.edgeType||"",center:h.layout.kind==="circular"?{x:a.reduce((T,A)=>T+A.x,0)/Math.max(1,a.length),y:a.reduce((T,A)=>T+A.y,0)/Math.max(1,a.length)}:null});w=fR(_,b.block,x.block,r)}let E=z.getEdgeState(g);n.push({id:g,points:w,color:m.color,dashed:!!m.dashed,arrow:m.head==="arrow"||m.head==="both",width:(m.size||1)*(E.isHighlighted||E.isPath?2:1),highlight:!!(E.
isHighlighted||E.isPath)}),m.label&&t.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,points:w,label:m.label,fontSize:m.labelSize||11})});let u=[...h.selected,...h.insightIds?.nodeIds||[],...h.motifIds?.nodeIds||[],...h.hovered?[h.hovered]:[]],d=P.filterEdges((g,m,y,v)=>{let b=z.getEdgeState(g);return b.isHighlighted||b.isPath||g===h.hoveredEdge?!0:!!(h.hovered&&(y===h.hovered||v===h.hovered))}),f=n.map(g=>({...g,source:P.source(g.id),target:P.target(g.id)})),p=Dy({nodes:e,edges:t,forceNodes:u,forceEdges:d,blocks:!0,avoid:Sy(f,9)});if(h.layout.kind==="embedding"){let g=new Map(e.map(m=>[m.id,m]));for(let[m,y]of p.nodes){let v=g.get(m);v?.block&&(y.block=v.block,y.box=v.block,y.fontSize=v.fontSize)}}P.forEachNode(g=>{let m=p.nodes.get(g);P.hasNode(g)&&P.mergeNodeAttributes(g,{labelPlanShow:m?m.show:
!1,labelPlanSize:m?.fontSize||11,labelPlanPosition:m?.position||"right"})}),P.forEachEdge(g=>{let m=p.edges.get(g);P.mergeEdgeAttributes(g,{labelPlanShow:m?m.show:!1,labelPlanSize:m?.fontSize||11,labelPlanAngle:m?.angle??ui({})})}),h.labelPlan={nodes:p.nodes.size,edgesShown:[...p.edges.values()].filter(g=>g.show).length,edges:p.edges.size,nodeShown:[...p.nodes.values()].filter(g=>g.show).length},h.labelPlanDetail=p,h.connectorPlan=by(f),bR(h.connectorPlan,e),h.crossingCounts={...ku(f),jumps:xy(h.connectorPlan),labelsOnCrossings:xR(p,h.connectorPlan)},z.refresh(),mR(p,t,e,h.connectorPlan)}function hR(){let e=document.querySelector("#edge-label-layer");if(e)return e;let t=document.querySelector("main");return t?(e=document.createElement("canvas"),e.id="edge-label-layer",t.appendChild(e),e):null}
function gR(e,t,n){if(!t||t.length<2)return;let a=t[t.length-1],r=t[t.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=n,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function pR(e,t,n){let a=t.points;if(!a||a.length<2)return;let r=t.highlight?h.style?.colors?.hover||"#D97706":t.color||h.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,t.width||1.15),e.lineJoin="miter",e.lineCap="butt",t.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=t.jumps||[];if(h.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(
o.x,o.y)}else if(h.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(n&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,f=Math.hypot(u.x-c.x,u.y-c.y)||1,p=Math.min(8,d/2,f/2),g={x:c.x-(c.x-l.x)/d*p,y:c.y-(c.y-l.y)/d*p},m={x:c.x+(u.x-c.x)/f*p,y:c.y+(u.y-c.y)/f*p};e.lineTo(g.x,g.y),e.quadraticCurveTo(c.x,c.y,m.x,m.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,f)=>Math.abs(d.x-s.x)-Math.abs(f.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let f=d.up!==!1;u>0?e.arc(d.x,d.y,d.radius,Math.PI,0,f):e.arc(d.x,d.y,d.radius,0,Math.PI,
!f)}e.lineTo(l.x,l.y)}e.stroke(),t.arrow&&gR(e,a,r),e.restore()}function mR(e,t,n=[],a=[]){let r=hR();if(!r||!z)return;let i=document.querySelector("#canvas")||r.parentElement,o=i.clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),h.map.mode==="map")return;if(h.layout.kind==="hyperbolic"&&z){let g=z.graphToViewport({x:0,y:0}),m=z.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(g.x,g.y,Math.hypot(m.x-g.x,m.y-g.y),0,Math.PI*2),c.strokeStyle=h.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(t.map(g=>[g.id,g])),d=new Map(
n.map(g=>[g.id,g]));c.textAlign="center",c.textBaseline="middle";let f=h.style?.colors?.text||"#111827",p=h.style?.colors?.panel||"#FFFFFF";if(h.communityGroups!==!1&&h.communityResult?.values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of af(g,h.communityResult.values)){let y=m.hull?.length?m.hull:[{x:m.x,y:m.y},{x:m.x+m.w,y:m.y},{x:m.x+m.w,y:m.y+m.h},{x:m.x,y:m.y+m.h}];c.beginPath(),c.moveTo(y[0].x,y[0].y);for(let v=1;v<y.length;v++)c.lineTo(y[v].x,y[v].y);c.closePath(),c.fillStyle=m.colour+"33",c.strokeStyle=m.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(xu(h.layout.routing||"auto",h.layout.kind)){let g=ci(h.layout.routing||"auto",h.layout.kind)==="rounded";for(let m of a)pR(c,m,g)}if(h.enc?.size){let g=h.enc.size;
for(let[m,y]of e.nodes){let v=y.block||y.box;if(!v||!P.hasNode(m))continue;let b=P.getNodeAttribute(m,"encSize");if(b==null)continue;let x=g.max>g.min?(b-g.min)/(g.max-g.min):.5,S=3+11*Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=P.getNodeAttribute(m,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(v.x-S,v.y-S,v.w+S*2,v.h+S*2),c.restore()}}for(let[g,m]of e.nodes){let y=d.get(g);if(!y)continue;let v=m.block||m.box,b=P.hasNode(g)&&P.getNodeAttribute(g,"color")||"#64748B",x=h.selected.has(g),S=P.hasNode(g)?P.getNodeAttribute(g,"encOpacity"):null,k=P.hasNode(g)?P.getNodeAttribute(g,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(S)?S:1,c.fillStyle=p,c.strokeStyle=x?h.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,k||1.5):k||1.5,c.fillRect(
v.x,v.y,v.w,v.h),c.strokeRect(v.x+.5,v.y+.5,v.w-1,v.h-1),c.restore(),!m.show)continue;let w=Rs(y),E=Ds(y);c.save(),c.globalAlpha=Number.isFinite(S)?S:1,c.fillStyle=f,c.font=`${m.fontSize}px system-ui, sans-serif`;let _=h.layout.kind==="embedding"?sh():1;_u(y,h.layout.kind==="embedding"?13:m.fontSize)?(c.fillText(w,v.x+v.w/2,v.y+v.h/2-6*_),c.fillStyle=h.style?.colors?.muted||"#5B6475",c.font=`${h.layout.kind==="embedding"?Math.max(1,11*_):Math.max(11,m.fontSize-1)}px system-ui, sans-serif`,c.fillText(E,v.x+v.w/2,v.y+v.h/2+8*_)):c.fillText(w,v.x+v.w/2,v.y+v.h/2),c.restore()}if(h.communityGroups!==!1&&h.communityResult?.values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of af(g,h.communityResult.values)){let y=`${m.label}\
 \xB7 ${m.count}`,v=m.hull?.length?m.hull.reduce((S,k)=>S+k.x,0)/m.hull.length:m.x+m.w/2,b=m.hull?.length?m.hull.reduce((S,k)=>S+k.y,0)/m.hull.length:m.y+m.h/2;c.font="bold 13px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(y).width;c.fillStyle=h.style?.colors?.panel||"#FFFFFF",c.fillRect(v-x/2-5,b-9,x+10,18),c.strokeStyle=m.colour,c.lineWidth=1.5,c.strokeRect(v-x/2-4.5,b-8.5,x+9,17),c.fillStyle=m.colour,c.fillText(y,v,b)}}for(let[g,m]of e.edges){if(!m.show)continue;let y=u.get(g);if(!y)continue;let v=m.angle??ui(y),b=h.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(m.box.x+m.box.w/2,m.box.y+m.box.h/2),c.rotate(v),c.font=`${m.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-m.box.w/2-3,-m.box.h/2-2,m.box.w+6,m.box.
h+4),c.fillStyle=f,c.fillText(y.label,0,0),c.restore()}}function O1(){let e=new Map;return P.forEachNode((t,n)=>{Number.isFinite(n.x)&&Number.isFinite(n.y)&&e.set(t,{x:n.x,y:n.y})}),e}function G1(e){for(let[t,n]of e)P.hasNode(t)&&P.mergeNodeAttributes(t,{x:n.x,y:n.y,placed:!0});z?.refresh(),$1(),Qe()}function sh(){if(!z)return 1;let e=z.graphToViewport({x:0,y:0}),t=z.graphToViewport({x:100,y:0});return Math.abs(t.x-e.x)/100||1}function yR(){if(!z)return;z.refresh();let e=P.filterNodes(m=>!z.getNodeState(m).isHidden);if(!e.length)return;let t=1/0,n=-1/0,a=1/0,r=-1/0,i=0,o=0;for(let m of e){let y=P.getNodeAttribute(m,"x"),v=P.getNodeAttribute(m,"y"),b=ht({x:0,y:0,label:P.getNodeAttribute(m,"label"),name:P.getNodeAttribute(m,"label"),type:P.getNodeAttribute(m,"nodeType")||"",fontSize:13},13);
i=Math.max(i,b.w),o=Math.max(o,b.h),t=Math.min(t,y),n=Math.max(n,y),a=Math.min(a,v),r=Math.max(r,v)}let s=z.getContainer().querySelector("canvas")||z.getContainer(),l=Math.max(1,s.clientWidth||s.width||900),c=Math.max(1,s.clientHeight||s.height||700),u=Uy({x0:t,x1:n,y0:a,y1:r,maxW:i,maxH:o,viewW:l,viewH:c}),d=sh(),f=z.getCamera().getState(),p=z.graphToViewport({x:(t+n)/2,y:(a+r)/2}),g=z.viewportToFramedGraph(p);z.getCamera().setState({x:g.x,y:g.y,ratio:Math.max(.02,f.ratio*d/u),angle:0})}function $1(){if(!z)return;z.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>z.viewportToFramedGraph(z.graphToViewport({x:i,y:o}))),t=1/0,n=-1/0,a=1/0,r=-1/0;for(let i of e)t=Math.min(t,i.x),n=Math.max(n,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);z.getCamera().setState({x:(t+n)/2,y:(a+r)/
2,ratio:Math.max(.08,Math.max(n-t,r-a)*1.2),angle:0})}function B1(e){P.hasNode(e)&&G1(Ny(O1(),e))}function l1(e){let t=h.hyperDrag?.start;if(!t?.has(e))return;let n={x:P.getNodeAttribute(e,"x"),y:P.getNodeAttribute(e,"y")};G1(Fy(t,e,n))}function vR(e){if(!z||!e?.length)return;let t=z.framedGraphToViewport({x:0,y:0}),n=z.framedGraphToViewport({x:1,y:1}),a=n.x-t.x||1,r=n.y-t.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!P.hasNode(s))continue;let l=z.getNodeDisplayData(s);if(!l)continue;let c=z.framedGraphToViewport({x:l.x,y:l.y}),u=ht({id:s,x:c.x,y:c.y,label:P.getNodeAttribute(s,"label"),name:P.getNodeAttribute(s,"label"),type:P.getNodeAttribute(s,"nodeType")||"",fontSize:P.getNodeAttribute(s,"labelSize")||13},P.getNodeAttribute(s,"labelSize")||13),d=0,f=0;P.forEachNode(p=>{if(p===s||
z.getNodeState(p).isHidden)return;let g=z.getNodeDisplayData(p);if(!g)return;let m=z.framedGraphToViewport({x:g.x,y:g.y}),y=ht({id:p,x:m.x,y:m.y,label:P.getNodeAttribute(p,"label"),name:P.getNodeAttribute(p,"label"),type:P.getNodeAttribute(p,"nodeType")||"",fontSize:P.getNodeAttribute(p,"labelSize")||13},P.getNodeAttribute(p,"labelSize")||13),v=Math.min(u.x+u.w,y.x+y.w)-Math.max(u.x,y.x),b=Math.min(u.y+u.h,y.y+y.h)-Math.max(u.y,y.y);v<=2||b<=2||(v<b?d+=(c.x<m.x?-1:1)*(v+8):f+=(c.y<m.y?-1:1)*(b+8),o=!0)}),(d||f)&&P.mergeNodeAttributes(s,{x:P.getNodeAttribute(s,"x")+d/a,y:P.getNodeAttribute(s,"y")+f/r})}if(!o)break;z.refresh()}}function bR(e,t){for(let n of e)for(let a of n.jumps||[]){let r=i=>t.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.
radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}function xR(e,t){let n=t.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;let i=r.box;n.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){if(!r.show)continue;let i=r.block||r.box;n.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function Qe(){Xf||(Xf=setTimeout(()=>{Xf=null,Yl()},40))}async function W1(e,{animate:t=!0}={}){e=e||{};let n=e.theme&&e.theme!==h.theme;if(n&&(h.theme=e.theme,M("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await ge(e.style.url);Ta(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(Ta(e.style.inline,!1),h.styleUrl=null):n&&Ta(h.styleConfig,
!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,M("#pm-size").checked=h.pm.size,M("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&P.forEachNode(rt));for(let i of[...h.pinned])P.hasNode(i)&&(h.pinned.delete(i),rt(i));for(let i of e.pinned||[])P.hasNode(i)&&(h.pinned.add(i),rt(i));e.time&&(M("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Fl()),e.layout&&(h.layout={...Ru,...e.layout},
lh()),h.selected=new Set((e.selection||[]).filter(i=>P.hasNode(i))),h.selectedLinks.clear(),Te(),He(),await LR(e.map,{animate:t});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))P.hasNode(i)&&P.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Jt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=uR();Ze({full:!0}),await i,h.layout.animate&&await z1((h.layout.durationMs||400)+60)}z.refresh(),e.camera?t?await z.getCamera().animate(e.camera,{duration:450}):z.getCamera().setState(e.camera):await jn(e.fit==="selection"&&h.selected.size?[...h.selected]:P.filterNodes(i=>!z.getNodeState(i).isHidden),t),At(),Vl(),oh(),h.core&&await SR(e.analysis)}async function SR(e){let t=h.enc.size||h.enc.color||h.enc.edge||h.enc.opacity||
h.enc.border;h.enc={size:null,color:null,edge:null,opacity:null,border:null};let n=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);n.has(i)||n.set(i,{x:r,chs:[]}),n.get(i).chs.push(a)}for(let{x:a,chs:r}of n.values())await kt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});t&&!n.size&&(At(),Wn())}function lh(){M("#layout-kind").value=h.layout.kind,M("#spacing").value=h.layout.spacing,M("#orientation").value=h.layout.orientation,M("#edge-routing")&&(M("#edge-routing").value=h.layout.routing||"auto"),M("#incremental").checked=!!h.layout.incremental,M("#animate").checked=!!h.layout.animate,M("#layout-seed").value=h.layout.seed??1234,M("#layout-time").value=h.layout.timeProperty||"",M("#layout-group").
value=h.layout.groupBy||""}var Zi={list:[],presentations:[]};async function Hn(){let e=await ge("/api/explore/views");Zi.list=e.views,Zi.presentations=e.presentations;let t=M("#view-list"),n=h.currentView?.id;return t.innerHTML=e.views.map(a=>`<option value="${Z(a.id)}" ${a.id===n?"selected":""} title="${Z(a.description||"")}">${Z(a.name)}</option>`).join(""),M("#views-empty").hidden=e.views.length>0,e}async function Ji(e,{animate:t=!0,updateUrl:n=!0}={}){let a=await ge(`/api/explore/views/${encodeURIComponent(e)}`);if(await W1(a.state,{animate:t}),h.currentView=a,n&&!h.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return M("#view-list").value=a.id,M("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function U1(e,{
description:t="",positions:n=M("#view-positions").checked,id:a}={}){let r=await ge("/api/explore/views",{id:a,name:e,description:t,state:Xl({positions:n})});return h.currentView=r.view,await Hn(),M("#view-current").textContent=r.view.name,ee(`Saved view "${r.view.name}"`),r.view}async function j1(e=h.currentView?.id){if(!e)return ee("Load or save a view first");let t=await ch("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Xl({positions:M("#view-positions").checked})});return h.currentView=t.view,ee(`Updated "${t.view.name}"`),t.view}async function H1(e,t){let n=await ch("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:t});return await Hn(),h.currentView?.id===e&&(h.currentView=n.view,M("#view-current").textContent=t),n.view}async function V1(e){await ch("DELETE",`/api/\
explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,M("#view-current").textContent=""),await Hn()}var q1=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function ch(e,t,n){let a=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:n===void 0?void 0:JSON.stringify(n)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function wR(){let e=()=>M("#view-list").value||null;M("#view-list").ondblclick=()=>e()&&Ji(e()).catch(t=>ee(t.message)),M("#view-load").onclick=()=>e()?Ji(e()).catch(t=>ee(t.message)):ee("Pick a view"),M("#view-save").onclick=async()=>{let t=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");t&&await U1(t).catch(n=>ee(n.message))},M("#view-u\
pdate").onclick=()=>j1().catch(t=>ee(t.message)),M("#view-rename").onclick=async()=>{let t=e();if(!t)return;let n=prompt("New name",Zi.list.find(a=>a.id===t)?.name||"");n&&await H1(t,n).catch(a=>ee(a.message))},M("#view-delete").onclick=async()=>{let t=e();t&&confirm(`Delete view "${Zi.list.find(n=>n.id===t)?.name}"?`)&&await V1(t).catch(n=>ee(n.message))},M("#view-link").onclick=async()=>{let t=e()||h.currentView?.id;if(!t)return ee("Pick a view");let n=q1(t);try{await navigator.clipboard.writeText(n),ee("Link copied: "+n)}catch{prompt("Link to this view",n)}},M("#view-export").onclick=async()=>{let t=await ge("/api/explore/views-export"),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n.download="explore-views.json",
n.click()},M("#view-import").onclick=()=>M("#view-import-file").click(),M("#view-import-file").onchange=async t=>{let n=t.target.files[0];if(n){try{let a=await ge("/api/explore/views-import",{bundle:JSON.parse(await n.text()),mode:"merge"});await Hn(),ee(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){ee("Import failed: "+a.message)}t.target.value=""}},M("#present").onclick=()=>h.presenting?th():uh(),document.addEventListener("keydown",t=>{if(!h.presenting||t.target.matches("input, textarea, select"))return;let n=t.key,a=!0;n==="ArrowRight"||n==="PageDown"||n===" "?nh(1):n==="ArrowLeft"||n==="PageUp"?nh(-1):n==="Home"?Qi(0):n==="End"?Qi((h.present?.viewIds.length||1)-1):n==="Escape"?th():a=!1,a&&(t.preventDefault(),t.stopImmediatePropagation())},!0)}async function uh(e=ke.
get("deck")){let t=await Hn(),n=e&&t.presentations.find(r=>r.id===e)||t.presentations[0]||{id:"all",name:"All views",viewIds:t.views.map(r=>r.id)};h.presenting=!0,document.body.classList.add("presenting"),M("#present").textContent="Exit presenter",h.present={deck:n,viewIds:n.viewIds,i:-1},z.setSetting?.("labelDensity",.35),z.resize?.(),z.refresh();let a=h.currentView?n.viewIds.indexOf(h.currentView.id):-1;n.viewIds.length?await Qi(a>=0?a:0):dh(),document.body.dataset.presenting="1"}function th(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,M("#present").textContent="Present",h.present=null,z.setSetting?.("labelDensity",.85),z.resize?.(),z.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.
set("view",h.currentView.id),history.replaceState(null,"",e)}}var c1=Promise.resolve();function nh(e){if(!h.present)return;let t=h.present.viewIds.length;return Qi(Math.max(0,Math.min(t-1,h.present.i+e)))}function Qi(e){return c1=c1.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await Ji(h.present.viewIds[e],{updateUrl:!1}).catch(t=>ee(t.message)),dh(),document.body.dataset.slide=String(e))})}function dh(){let e=h.currentView,t=e?.state?.presenter||{};M("#present-title").textContent=t.title||e?.name||h.styleConfig?.legend?.title||"Explore",M("#present-caption").textContent=t.caption||e?.description||"",M("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",M("#present-leg\
end").innerHTML=kR()}function kR(){let e=new Map;P.forEachNode((c,u)=>{z.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let t=h.style.legend(e),n=h.symbols?.legend?.(e)||null,a=(n?.types||t).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Z(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;P.forEachEdge((c,u)=>{z.getEdgeState(c).isHidden||r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=TR().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Z(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(n?.modifiers||
[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Z(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${Z(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${Z(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Z(l)}</p>`:""}`}function TR(){let e=h.styleConfig||{},t=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:h.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let n=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=h.style.linkStyle({kind:"l\
ink",type:i,properties:{}});n.push({type:i,label:t[i]||i,color:o.color,dash:o.dash!=="solid"})}return n}h.symbols={img:e=>no.get(e)?.dataUrl||null,legend(e){let t=h.style.symbols;if(!t)return null;let n=h.style.legend(e).map(r=>({...r,img:r.symbol?h.symbols.img(r.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:h.symbols.img(ni({id:"",properties:{}},r.apply||{},t,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:n,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let t=new Set([e.defaultSet]);for(let n of h.styleConfig.rules||[]){let a=n.apply?.glyph;typeof a=="string"&&a.includes("/")&&t.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...t].filter(n=>e.sets[n]).map(n=>`${e.sets[n].name} (${e.sets[n].license})${e.sets[n].attribution?
" \u2014 "+e.sets[n].attribution:""}`).join(", ")}};async function ER(){wR(),await Hn().catch(t=>console.warn("views",t));let e=ke.get("view");e&&await Ji(e,{animate:!1}).catch(t=>{ee(`View "${e}": ${t.message}`),h.metrics.layoutDeferred&&Di(h.map.mode).run&&Ze({full:!0})}),await cS(),ke.get("present")==="1"&&await uh()}window.__explore={graph:P,store:Ca,S:h,get renderer(){return z},core:El,applyVisibility:Te,applyHighlight:He,searchView:ql,searchGraph:Pl,expand:Nl,collapse:_1,toggleType:S1,setTheme:F1,runLayout:Ze,applyStyleConfig:Ta,select:it,selectLink:jl,selectNodes:_r,clearSelection:_a,neighborhood:hu,findPath:A1,pin:Ki,focusHyperbolicNode:B1,setMatrixOpen:ro,renderMatrixView:io,setProjectionOpen:e=>Qt().setProjectionOpen(e),renderProjectionView:()=>da(Qt()),setFlowOpen:e=>Qa(Gt(),e),
renderFlowView:()=>fn(Gt()),startDiffusion:()=>Os(Gt()),resetDiffusion:()=>Ku(Gt()),setDiffusionStep:e=>xv(Gt(),e),groupSelection:e=>tr(at(),e),expandSupernode:e=>Ws(at(),e),expandSelectedSupernodes:()=>Us(at()),collapseCommunity:e=>nr(at(),e),renderCommunityList:()=>yi(at()),findInsights:()=>wd(Jf()),selectInsight:e=>kd(Jf(),e),findMotifs:()=>Fd(br()),selectMotif:e=>ol(br(),e),ask:e=>nl(P1(),e),refreshLayoutRecommend:()=>_i(Yi()),applyLayoutRecommend:e=>Cd(Yi(),e),highlightMotifType:e=>zd(br(),e),stepMotif:e=>il(br(),e),startPlayback:()=>jd(Oe()),stopPlayback:()=>ur(Oe()),stepPlayback:()=>Ud(Oe()),setEventsOpen:e=>va(Oe(),e),setHistoryOpen:e=>ba(Oe(),e),findTemporalPath:(e,t,n)=>hl(Oe(),e,t,n),runTemporalCloseness:()=>gl(Oe()),runEvolvingCommunities:()=>Yd(Oe()),runBursts:()=>Zd(Oe()),captureState:Xl,
applyViewState:W1,loadView:Ji,saveView:U1,updateView:j1,renameView:H1,deleteView:V1,refreshViews:Hn,enterPresenter:uh,exitPresenter:th,stepSlide:nh,goSlide:Qi,viewUrl:q1,views:Zi,fitCamera:jn,get atlas(){return no}};async function u1(){try{let e=[];P.forEachNode(i=>{e.length<2e4&&e.push(i)});let t=await ge("/api/explore/processor/metrics",{ids:e}),n=h.pm.metrics;h.pm.metrics=t.metrics,h.pm.polls++;let a=new Set([...Object.keys(n),...Object.keys(t.metrics)].filter(i=>JSON.stringify(n[i])!==JSON.stringify(t.metrics[i])));a.forEach(rt),a.size&&z?.refresh();let r=t.stats?.job||{};M("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(t.metrics).length} nodes \xB7 ${t.alerts.length} alerts`}catch(e){M("#pm-status").textContent="p\
rocessor: "+e.message}}async function _R(){if((await ge("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,M("#stream-metrics").hidden=!1;for(let t of["size","alerts"])M("#pm-"+t).onchange=n=>{h.pm[t]=n.target.checked,P.forEachNode(rt),z?.refresh()};await u1(),setInterval(u1,Number(ke.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var K1=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function fh(){let e=new Map;P.forEachEdge((t,n,a,r)=>{n.item?.type==="RESOLVES_TO"&&e.set(a,r)}),h.er.recEntity=e,h.er.dirty=!1}function X1(){for(let t of h.er.proj)P.hasEdge(t)&&P.dropEdge(t);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;P.forEachEdge((t,n,a,r)=>{let i=n.item;if(!i||K1.has(i.type)||n.projected)return;let o=h.er.recEntity.get(a)||(P.getNodeAttribute(a,"\
item")?.type==="Entity"?a:null),s=h.er.recEntity.get(r)||(P.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[t,n]of e){if(!P.hasNode(n.ea)||!P.hasNode(n.eb))continue;let a={id:t,kind:"link",type:n.type,fromId:n.ea,toId:n.eb,label:n.n>1?`${n.type} \xD7${n.n}`:n.type,properties:{projected:!0,records:n.n},sources:[],version:1};P.addEdgeWithKey(t,n.ea,n.eb,{item:a,projected:!0}),h.er.proj.add(t),Tr(t)}}function Ol(e){h.er.view=e,h.er.dirty&&fh(),X1(),Te(),z?.refresh();let t=new URL(location.href);e==="all"?t.searchParams.delete("er"):t.searchParams.set("er",e),history.replaceState(null,"",t);for(let n of document.querySelectorAll("#er-view button"))n.classList.
toggle("active",n.dataset.v===e);Y1()}var Yf=null;function AR(e){e.some(t=>t.upserts?.some(n=>K1.has(n.type)||n.type==="Entity")||t.removes?.length)&&(h.er.dirty=!0,!Yf&&(Yf=setTimeout(()=>{Yf=null,fh(),h.er.view==="entities"&&X1(),h.er.view!=="all"&&Te(),Y1()},300)))}function Y1(){let e=0,t=0,n=0;P.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&t++)}),P.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&n++}),M("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${t} with 2+ records) \xB7 ${n} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var Dl=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function d1(e,{values:t=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let n=Math.
max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${Z(a.level||"")}"><th>${Z(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/n*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${t&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Z(a.a??"\u2205")} <span class="muted">vs</span> ${Z(a.b??"\u2205")}<br><span class="muted">${Z(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Z1(){if(!h.er.enabled)return;let e=++h.er.token,t=[...h.selected].filter(r=>P.hasNode(r)),n=document.createElement("div");n.id="er-panel",n.className="er-panel";let a=r=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),n.innerHTML=r,M("#details").append(n))};try{if(t.length===2){let c=await ge(`/api/explore/er/why?a=${encodeURIComponent(t[0])}&b=${encodeURIComponent(t[1])}`);return a(`<h3>Why: ${Z(c.decision)}</h3><p class="small">score <b>${Dl(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<b\
r>${Z(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Z(c.engine||"")}</p>
        ${d1(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(t.length!==1)return;let r=P.getNodeAttribute(t[0],"item");if(r.type!=="Entity"&&!h.er.recEntity.has(t[0]))return;let i=await ge(`/api/explore/er/entity?id=${encodeURIComponent(t[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${Z(c.id)}"><td>${Z(c.dataSource)}</td><td>${Z(c.recordId)}</td><td>${Z(c.label)}</td><td class="num">${c.matchedWith?Dl(c.score):"\u2013"}</td><td class="small">${Z(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${Z(c.entityId)}">${Z(c.label||c.entityId)}</a> ${Dl(c.score)} <span class="muted small">${Z(c.matchKey||"")}</span></li>`).join(""),
l="";if(r.type!=="Entity"){let c=await ge(`/api/explore/er/why?a=${encodeURIComponent(t[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${Z(c.b||"\u2013")} at <b>${Dl(c.score)}</b> ${Z(c.matchKey||"")}</p>${d1(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Z(i.entity.id)}">${Z(i.entity.label)}</a> \xB7 ${Z(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(Z).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${Z(c.at.slice(11,19))} ${Z(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of n.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;P.hasNode(d)&&(it(d),Il(d))};for(let c of n.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;P.hasNode(u)&&(h.er.view==="entities"&&Ol("all"),it(u),Il(u))}}catch(r){a(`<p class="muted small">entity resolution: ${Z(r.message)}</p>`)}}async function CR(){let e=await ge("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,M("#er-section").hidden=!1;for(let t of document.querySelectorAll("#er-view button"))t.onclick=()=>Ol(t.dataset.v);M("#er-possible").onchange=t=>{h.er.possible=t.target.checked,Te(),z?.refresh()},fh(),Ol(h.er.view)}}window.__explore.setErView=
Ol;window.__explore.erDetails=Z1;var Gl={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function oo(e,t){let n=h.map.geo.get(e);if(n&&n.v===t.version&&n.it===t)return n.g;let a=sf(t);return h.map.geo.set(e,{v:t.version,it:t,g:a}),a}function Zl(){let e=[];return P.forEachNode((t,n)=>{if(z.getNodeState(t).isHidden)return;let a=oo(t,n.item);a&&e.push({id:t,lat:a.lat,lon:a.lon})}),e}var $t=0;function Vn(){let e=performance.now();if(e-$t<200)return;
$t=e,h.map.dirty=!1;let t=[],n=new Map,a=Math.max(.45,b1(P.order));P.forEachNode((i,o)=>{if(z.getNodeState(i).isHidden)return;let s=oo(i,o.item);s&&(n.set(i,s),t.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];h.map.links&&P.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||z.getEdgeState(i).isHidden)return;let c=n.get(s),u=n.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(t,r),J1(),hh(),eo()}function J1(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,
links:e.edges,any:e.nodes.size>0||h.selected.size>0});let t=[...h.selected].join(`
`);if(t!==h.map.lastSel&&(h.map.lastSel=t,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let n=[...h.selected][0],a=P.hasNode(n)&&oo(n,P.getNodeAttribute(n,"item")),r=h.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function hh(){let e=h.map.view?.stats();e&&(M("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,_t())}function MR(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.
mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((t,n)=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>n(new Error("map stylesheet failed")),{once:!0})})}async function so(){return h.map.view?h.map.view:h.map.loading||=(async()=>{await MR(),h.map.config||=await ge("/api/explore/geo/config");let e="/explore/map.js",{createMap:t}=await import(e),n=await t({container:M("#map"),config:h.map.config,basemap:ke.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:Gl[h.theme]||Gl.dark,symbolUrl:a=>{let r=no.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?it(a,r):_a(),onCellSelect:(a,r,i)=>{r||h.selected.clear();for(let o of a)P.hasNode(o)&&h.selected.add(o);h.pathIds=null,
He(),M("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",gh();let r=M("#layers-notice");r&&(M("#layers-notice-text").textContent=a,r.hidden=!1,Ot())},onOsint:a=>lS(a),onConvergence:a=>UR(a)});return n.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},n.uiWrong=!!h.core?.config?.scaleUiWrong,n.setClustering(h.map.cluster),h.map.view=n,n.setPoints(h.map.points),h.map.basemap=n.basemap,M("#map-basemap").value=ke.get("basemap")||h.map.config.basemap,n.setGrid(h.map.grid),h.map.dirty=!0,$t=0,Vn(),h.map.camera?n.setCamera(h.map.camera):n.fitTo(Zl()),document.body.dataset.mapReady="1",nS(),n})().catch(e=>{throw h.map.loading=null,ee("Map failed to load: "+e.message),e})}async function LR(e,{
animate:t=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let n=[],a=pf({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:n});h.map.layerWarnings=n;let r=M("#map-basemap")?.value;Q1(a),h.map.camera=e.camera||null,Ea(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await kr(e.mode),a.basemap&&a.basemap!==r&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),$t=0,Vn(),e.camera?h.map.view.setCamera(e.camera,t):h.map.view.fitTo(Zl(),t),t&&await z1(500),h.map.heat&&await $l()):await kr("graph"),_t()}async function kr(e,{fit:t=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Ze({full:!0}),h.
scale&&Tt();for(let n of document.querySelectorAll("#view-mode button"))n.classList.toggle("on",n.dataset.m===e);if(M("#map").hidden=e==="graph",M("#map-section").hidden=e==="graph",z?.resize?.(),z?.refresh(),e!=="graph"){let n=await so();n.resize(),h.map.dirty=!0,$t=0,Vn(),t&&n.fitTo(Zl())}Yl()}function Ea(e,t){h.map.grid={kind:e,resolution:t??h.map.grid.resolution};let n={h3:[0,10],mgrs:[0,4]}[e];n&&(h.map.grid.resolution=Math.max(n[0],Math.min(n[1],h.map.grid.resolution)),M("#map-res").min=n[0],M("#map-res").max=n[1]),M("#map-grid").value=e,M("#map-res").value=h.map.grid.resolution,M("#map-res").disabled=e==="none",M("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",M("#map-cell").textContent=
"",h.map.view?.setGrid(h.map.grid),h.map.heat&&$l(),hh()}async function $l(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let t=(await ge(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!t.available){M("#map-heat-status").textContent=t.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=t,h.map.view.setHeat({kind:"h3",resolution:t.resolution,counts:t.counts},!0),M("#map-heat-status").textContent=`Flink: ${Object.keys(t.counts).length} cells \xB7 ${t.events} events in the last ${t.windows} \xD7 ${Math.round(t.windowMs/1e3)} s windows (res ${t.resolution})`}catch(e){M("#map-heat-status").textContent="heat: "+e.message}}function RR(){for(let t of document.
querySelectorAll("#view-mode button"))t.onclick=()=>kr(t.dataset.m,{fit:!h.map.view}).catch(()=>{});M("#map-grid").onchange=t=>{Ea(t.target.value,t.target.value==="h3"?3:t.target.value==="mgrs"?0:void 0),Ot()},M("#map-res").oninput=t=>{Ea(h.map.grid.kind,Number(t.target.value)),Ot()},M("#map-points").onchange=t=>{h.map.points=t.target.checked,h.map.view?.setPoints(h.map.points),Ot(),_t()},M("#map-cluster").checked=!!h.map.cluster,M("#map-cluster").onchange=t=>{h.map.cluster=t.target.checked,h.map.view?.setClustering(h.map.cluster),Ot(),_t()},M("#map-links").onchange=t=>{h.map.links=t.target.checked,h.map.dirty=!0,$t=0,Ot(),_t()},M("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(t=>P.hasNode(t)&&oo(t,P.getNodeAttribute(t,"item"))).filter(Boolean):Zl(),!0),M("#m\
ap-basemap").onchange=async t=>{await so(),await h.map.view.setBasemap(t.target.value),h.map.basemap=t.target.value,h.map.dirty=!0,$t=0,Vn(),hh(),Ot()},M("#map-heat").onchange=t=>{h.map.heat=t.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&Ea("h3",h.map.config?.streamGeoResolution??4),$l(),Ot(),_t()};let e=M("#map-ports");e&&(e.onchange=t=>{h.map.ports=t.target.checked,Ot(),_t()}),setInterval(()=>{h.map.heat&&$l()},Number(ke.get("heatEvery"))||2e3)}function lo(){let e={};for(let t of Gn)t.origin==="external"&&t.kind==="toggle"&&(e[t.id]=!!document.getElementById(t.control)?.checked);return e}function Jl(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:M("#map-basemap")?.value||h.map.basemap||
"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:lo(),osintStatus:h.map.osintStatus}}function DR(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function Q1(e){if(h.map.links=e.links!==!1,M("#map-links").checked=h.map.links,h.map.points=e.points!==!1,M("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,M("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,M("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,M("#map-ports")&&(M("#map-ports").checked=h.map.ports),e.osint)for(let[t,n]of Object.entries(e.osint)){let a=df.get(t),r=a&&document.getElementById(a.control);r&&(r.checked=!!n)}e.
basemap&&M("#map-basemap")&&(M("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",gh(),tS()}function gh(){let e=h.map.projection==="globe",t=M("#proj-flat"),n=M("#proj-globe");!t||!n||(t.setAttribute("aria-pressed",e?"false":"true"),n.setAttribute("aria-pressed",e?"true":"false"),t.classList.toggle("on",!e),n.classList.toggle("on",e))}function Ot(){if(h.presenting||!location?.href)return;let e=cx(location.href,Jl());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function _t(){let e=h.map.view?.stats(),t=Jl(),n=DR();for(let a of Gn){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=ax(a);r.dataset.
search=u.search,r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=ff(a,t),c=ix(a,{live:t.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?hf({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):hf({entry:a,on:l,count:ox(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","p\
ublic-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${rx(a,t,n)} on`)}}function eS(e){let t=String(e||"").trim().toLowerCase();for(let n of document.querySelectorAll("#layers-panel .layer-row")){if(n.dataset.available==="0"){n.hidden=!0;continue}n.hidden=t?!(n.dataset.search||n.textContent||"").toLowerCase().includes(t):!1}for(let n of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${n.dataset.layerExtra}"]`);n.hidden=!a||a.hidden||a.dataset.available==="0"}for(let n of document.querySelectorAll("#layers-panel .layer-group")){let a=[...n.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");n.hidden=t?!a.some(r=>!r.hidden):!1}}function IR(){_t();
let e=M("#layers-search");e&&(e.oninput=()=>eS(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let t=M("#proj-flat"),n=M("#proj-globe");t&&(t.onclick=()=>g1("flat")),n&&(n.onclick=()=>g1("globe"));let a=M("#layers-notice-dismiss");if(a&&(a.onclick=()=>{M("#layers-notice").hidden=!0}),n){let l=ux({webgl:h.map.webgl!==!1,projection:h.map.projection});n.disabled=l.disabled,l.disabled&&(n.title=l.title)}for(let l of Gn){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{Ot(),tS()})}let r=M("#convergence-toggle"),
i=M("#convergence-res"),o=M("#convergence-graph"),s=()=>{WR().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var f1=0;async function tS(){let e=++f1,t=M("#osint-disabled");if(h.map.externalEnabled===!1){t&&(t.hidden=!1),eo();return}let n=lo();for(let a of Gn)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!n[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==f1)return;if(i.freshness==="disabled"||i.error==="disabled"){h.map.externalEnabled=!1,t&&(t.hidden=!1,t.textContent=i.message||Y0);return}h.map.osintStatus[a.id]=i,h.map.view&&h.map.view.setOsint(a.id,ml(i.items||[],h.timeCut))}catch(r){h.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}Ql(),_t(),eo()}function nS(){
let e=lo();for(let t of Gn){if(t.origin!=="external"||!e[t.id])continue;let n=h.map.osintStatus?.[t.id];n&&h.map.view&&h.map.view.setOsint(t.id,ml(n.items||[],h.timeCut))}Ql(),eo()}function PR(e,t){return(h.map.osintStatus?.[e]?.items||[]).find(n=>n.itemId===t)||null}function Ql(){let e=M("#osint-list");if(!e)return;let t=Q0(h.map.osintStatus,{toggled:lo(),timeCut:h.timeCut});if(!t.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,yx(e,{sections:t.sections.map(n=>({...n,items:n.items.map(a=>({...a,full:PR(n.id,a.itemId)||{...a,layerId:n.id}}))})),picked:h.osintPick,onToggle:(n,a)=>{a?h.osintPick.add(n):h.osintPick.delete(n),Ql()},onOpen:n=>lS(n),onExtract:n=>iS(n),model:{state:Aa(),handlers:Bl}})}function Aa(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"\
ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function NR(){let e=Aa(),t=e.activeName;for(let n of e.view?.groups||[]){let a=(n.models||[]).find(r=>r.name===t);if(a)return a}return(e.models||[]).find(n=>n.name===t)||null}function Un(){let e=M("#osint-model-strip");e&&vl(e,Aa(),Bl);let t=M("#models-panel");t&&M("#models-dialog")?.open&&vf(t,Aa(),Bl),Ql()}async function FR(){try{let e=await to("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),Un()}catch{}}function aS(e){e&&(h.models.settingsOpen=!0);let t=M("#models-dialog"),n=M("#models-panel");n&&vf(n,Aa(),Bl),t?.showModal?.()}
var Bl={onSelect:e=>{zR(e)},onExport:e=>{h.models.exportOptIn=e===!0,Un()},onOpen:()=>aS(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,Un()},onBackup:e=>{h1(e,Aa().backupModels||[])},onBackupModels:e=>{h1(Aa().backupPolicy||"ask-first",e)},onUseInstalled:e=>{rS(e)},onConnect:e=>{OR(e)},onTest:e=>{GR(e)}};async function zR(e){if(h.models.exportOptIn=!1,!e){Un();return}if(e.startsWith("installed:")){await rS(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await to("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(t){ee(t.message)}Un()}async function h1(e,t){try{h.models.catalog=await ge("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:t||[]}),Un()}catch(n){ee(n.message)}}
async function rS(e){h.models.exportOptIn=!1;try{h.models.catalog=await ge("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,ee(`Using Ollama / ${e}`),Un()}catch(t){ee(t.message)}}async function OR(e){try{h.models.catalog=await ge("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,ee("Model saved. A key stays in the environment or the secret store."),Un()}catch(t){ee(t.message)}}async function GR(e){try{let t=await ge("/api/explore/models/test",{name:e||h.models.activeName});ee(t.message||(t.keyConfigured?"Key detected":"Checked"))}catch(t){ee(t.message)}}async function iS(e){let t=e?.length?e:xf(h.osintPick);
if(!t.length||t.length>10){ee("Select 1 to 10 OSINT items");return}let n=NR();if(n?.locality==="remote"&&h.models.exportOptIn!==!0){ee("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:t,exportOptIn:n?.locality==="remote"&&h.models.exportOptIn===!0};n?.name&&!String(n.name).startsWith("installed:")&&(a.model=n.name);try{await ge("/api/explore/osint/extract",a),await oS(),ee(`Staged ${t.length} OSINT item${t.length===1?"":"s"} for review`)}catch(r){ee(r.message)}}async function oS(){let e=M("#osint-extract-drawer");if(!e)return;let t=await ge("/api/explore/osint/extracts");e.hidden=!1,vx(e,t,async n=>{try{let a=await ge("/api/explore/osint/extracts/review",n);n.decision==="accept"&&await $R(a),await oS()}catch(a){ee(a.message)}})}async function $R(e){
if(h.sessionId)try{rh(await ge(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&($t=0,Vn());let t=e?.entities?.length||0;ee(t?`Accepted ${t} ${t===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function ph(){return!!M("#convergence-toggle")?.checked}function BR(){if(!M("#convergence-graph")?.checked||!z?.getNodeState)return[];let e=[];return P.forEachNode((t,n)=>{if(z.getNodeState(t).isHidden)return;let a=oo(t,n.item);if(!a)return;let r=Hl(n.item);e.push({itemId:t,title:Ft(n.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function WR(){ph()&&!h.map.view&&await so(),eo()}function eo(){if(!ph()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=
null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),Wl(),Sf([]);return}let t=h.map.view;if(!t?.evaluateConvergence)return;let n=lo(),a=h.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(n))r[l]=a&&c===!0;let o=t.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:BR(),includeGraph:!!M("#convergence-graph")?.checked,resolution:Number(M("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:xr}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.
convergenceDrawn=!0,Sf(o.flags),s!==h.map.convergenceSig&&(h.map.convergenceSig=s,t.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=null),Wl(),mh())}function Wl(){let e=M("#convergence-list"),t=document.querySelector('[data-oncount="convergence"]'),n=ph(),a=n?h.map.convergence?.flags||[]:[];if(t&&(t.textContent=n?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!n){e.hidden=!0,sS();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority}\
 \xB7 score ${i.score} \xB7 ${i.cell}`,h.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=i.cell,Wl(),mh()},o.append(s),r.append(o)}e.append(r)}function sS(){let e=M("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function UR(e){h.map.convergenceCell=e,Wl(),mh()}function mh(){let e=M("#convergence-card"),t=(h.map.convergence?.flags||[]).find(i=>i.cell===h.map.convergenceCell);if(!e||!t||!h.map.view?.describeConvergence){t||sS();return}let n=h.map.view.describeConvergence(t);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${n.cell}`;let r=document.createElement("p");if(r.textContent=`${n.priority} \xB7 score ${n.score}`,e.append(a,r),n.externalLabel){let i=document.createElement("p");i.
className="osint-untrusted",i.textContent=n.externalLabel,e.append(i)}if(n.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.trust,e.append(i)}for(let i of n.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function lS(e){let t=J0(e,h.selected).card,n=M("#osint-card");if(!n)return;n.hidden=!1,n.replaceChildren();let a=document.createElement("strong");a.textContent=t.title;let r=document.createElement("p");r.textContent=
[t.provider,t.time,t.license,t.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=t.label,n.append(a,r,i),t.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=t.locationLabel,n.append(s)}if(t.link){let s=document.createElement("a");s.href=t.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=t.link,n.append(s)}let o=M("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>iS([{layerId:e.layerId,itemId:e.itemId}]))}async function g1(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",gh(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),Ot())}async function cS(){if(!h.map.urlPending)return;h.map.urlPending=
!1;let e=gf(ke);if(!e.hasLayers&&e.proj==null)return;let t=[],n=pf({saved:Jl(),url:e,webgl:h.map.webgl!==!1,warnings:t});ke.get("res")!=null&&n.grid.kind!=="none"&&Number.isFinite(Number(ke.get("res")))&&(n.grid.resolution=Number(ke.get("res"))),h.map.layerWarnings=t;let a=M("#map-basemap")?.value;Q1(n),Ea(n.grid.kind,n.grid.resolution),h.map.view&&(n.basemap&&n.basemap!==a&&(await h.map.view.setBasemap(n.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(n.projection),h.map.dirty=!0,$t=0,Vn()),_t()}async function jR(){if(h.map.webgl=dx(),RR(),IR(),fx().catch(()=>{}),h.map.config=await ge("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(M("#map-heat-row").hidden=!1,M("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let t=M("#map-p\
orts-row");t&&(t.hidden=!1,t.dataset.available="1")}let e=gf(ke);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let t=ke.get("grid");t&&["h3","mgrs","none"].includes(t)?h.map.grid={kind:t,resolution:Number(ke.get("res")??(t==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}Ea(h.map.grid.kind,h.map.grid.resolution),ke.get("view")||await cS(),h.map.mode!=="graph"?await kr(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",_t(),eS(M("#layers-search")?.value||"")}window.__explore.setMapMode=kr;window.__explore.setGrid=Ea;window.__explore.ensureMap=so;window.__explore.mapSync=()=>{$t=0,Vn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){let t=ge("/api/explore/core/config").catch(
()=>null);await p1(),await new Promise(r=>requestAnimationFrame(r)),M("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",ah(),cR(),lR(),Rb(Jf()),Xb(br()),Db(P1()),Ob(Yi());let n=await t;Mf({config:n,S:h,graph:P,store:Ca,api:ge,toast:ee,setStatus:wr,addItems:Sr,applyVisibility:Te,applyHighlight:He,restyleNode:rt,restyleEdge:Tr,restyleAll:At,select:it,clearSelection:_a,selectAllVisible:x1,pin:Ki,fitCamera:jn,focusNode:Il,runLayout:Ze,captureState:Xl,refreshViews:()=>Hn(),renderer:()=>z,scheduleLabelPlan:Qe,label:r=>Ft(P.getNodeAttribute(r,"item")),renderCommunityList:()=>yi(at()),groupSelection:()=>tr(at()),collapseCommunity:r=>nr(at(),r),expandSelectedSupernodes:()=>Us(at())}),Wx({config:n,S:h,graph:P,api:ge,toast:ee,setStatus:wr,applyVisibility:Te,addItems:Sr,animateTo:T1,
renderer:()=>z,core:El}),window.__explore.scale=Al;let a=ke.get("scope")||n?.scope||"auto";if(h.core.scope=a==="focus"||a==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await jL(),h.core.scope==="focus"){let r=ke.get("seeds")?.split(",").filter(Boolean)||[];r.length?await nt(r,{hops:Number(ke.get("hops")||1),maxNodes:Number(ke.get("max")||M("#expand-limit").value||500),quiet:!0}):ee(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Oi()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||P.order>h.scale.autoAbove))&&await Wi(),yr(),h.scale.bundle.on&&Ll(!0),_R().catch(r=>console.warn("processor overlay",r)),CR().catch(r=>console.warn("entity \
resolution",r));for(let r of["nodeAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])P.on(r,Qe);requestAnimationFrame(N1),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",_i(Yi()).catch(()=>{}),Qf(),requestAnimationFrame(()=>{Sx({$:M,toast:ee,ensureMap:so,setMapMode:kr,mapView:()=>h.map.view,send:to});let r=()=>aS(!1),i=M("#models-brain");i&&(i.onclick=r);let o=M("#models-layers");o&&(o.onclick=r);let s=M("#models-close");s&&(s.onclick=()=>M("#models-dialog")?.close?.()),FR()}),await jR().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await ER(),document.body.dataset.viewsReady="1"})().catch(e=>{console.
error(e),ee("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
