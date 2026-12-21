var av=Object.create;var as=Object.defineProperty;var rv=Object.getOwnPropertyDescriptor;var iv=Object.getOwnPropertyNames;var ov=Object.getPrototypeOf,sv=Object.prototype.hasOwnProperty;var ze=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},lv=(e,n)=>{for(var t in n)as(e,t,{get:n[t],enumerable:!0})},cv=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of iv(n))!sv.call(e,r)&&r!==t&&as(e,r,{get:()=>n[r],enumerable:!(a=rv(n,r))||a.enumerable});return e};var Ve=(e,n,t)=>(t=e!=null?av(ov(e)):{},cv(n||!e||!e.__esModule?as(t,"default",{value:e,enumerable:!0}):t,e));var Xt=ze((Yw,rs)=>{"use strict";var Xn=typeof Reflect=="object"?Reflect:null,bu=Xn&&typeof Xn.apply=="function"?Xn.apply:function(n,t,a){return Function.prototype.apply.call(n,t,a)},Vr;Xn&&typeof Xn.ownKeys=="function"?Vr=Xn.ownKeys:Object.getOwnPropertySymbols?Vr=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:Vr=function(n){return Object.getOwnPropertyNames(n)};function uv(e){console&&console.warn&&console.warn(e)}var Su=Number.isNaN||function(n){return n!==n};function ve(){ve.init.call(this)}rs.exports=ve;rs.exports.once=gv;ve.EventEmitter=ve;ve.prototype._events=void 0;ve.prototype._eventsCount=0;ve.prototype._maxListeners=void 0;var xu=10;function qr(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Funct\
ion. Received type '+typeof e)}Object.defineProperty(ve,"defaultMaxListeners",{enumerable:!0,get:function(){return xu},set:function(e){if(typeof e!="number"||e<0||Su(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");xu=e}});ve.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ve.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||Su(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function ku(e){return e._maxListeners===void 0?ve.defaultMaxListeners:e._maxListeners}
ve.prototype.getMaxListeners=function(){return ku(this)};ve.prototype.emit=function(n){for(var t=[],a=1;a<arguments.length;a++)t.push(arguments[a]);var r=n==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[n];if(l===void 0)return!1;if(typeof l=="function")bu(l,this,t);else for(var c=l.length,u=Au(l,c),a=0;a<c;++a)bu(u[a],this,t);return!0};function Tu(e,n,t,a){var r,i,o;if(qr(t),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),i=e._events),o=i[n]),o===void 0)o=i[n]=t,++e._eventsCount;else if(typeof o=="function"?
o=i[n]=a?[t,o]:[o,t]:a?o.unshift(t):o.push(t),r=ku(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,uv(s)}return e}ve.prototype.addListener=function(n,t){return Tu(this,n,t,!1)};ve.prototype.on=ve.prototype.addListener;ve.prototype.prependListener=function(n,t){return Tu(this,n,t,!0)};function dv(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function wu(e,n,t){var a={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},r=dv.bind(a);return r.
listener=t,a.wrapFn=r,r}ve.prototype.once=function(n,t){return qr(t),this.on(n,wu(this,n,t)),this};ve.prototype.prependOnceListener=function(n,t){return qr(t),this.prependListener(n,wu(this,n,t)),this};ve.prototype.removeListener=function(n,t){var a,r,i,o,s;if(qr(t),r=this._events,r===void 0)return this;if(a=r[n],a===void 0)return this;if(a===t||a.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete r[n],r.removeListener&&this.emit("removeListener",n,a.listener||t));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===t||a[o].listener===t){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():hv(a,i),a.length===1&&(r[n]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};ve.prototype.off=ve.prototype.removeListener;
ve.prototype.removeAllListeners=function(n){var t,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[n]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=a[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(r=t.length-1;r>=0;r--)this.removeListener(n,t[r]);return this};function _u(e,n,t){var a=e._events;if(a===void 0)return[];var r=a[n];return r===void 0?[]:typeof r=="function"?t?[r.listener||
r]:[r]:t?fv(r):Au(r,r.length)}ve.prototype.listeners=function(n){return _u(this,n,!0)};ve.prototype.rawListeners=function(n){return _u(this,n,!1)};ve.listenerCount=function(e,n){return typeof e.listenerCount=="function"?e.listenerCount(n):Eu.call(e,n)};ve.prototype.listenerCount=Eu;function Eu(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ve.prototype.eventNames=function(){return this._eventsCount>0?Vr(this._events):[]};function Au(e,n){for(var t=new Array(n),a=0;a<n;++a)t[a]=e[a];return t}function hv(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function fv(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function gv(e,n){return new Promise(function(t,a){function r(o){e.removeListener(
n,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),t([].slice.call(arguments))}Cu(e,n,i,{once:!0}),n!=="error"&&pv(e,r,{once:!0})})}function pv(e,n,t){typeof e.on=="function"&&Cu(e,"error",n,t)}function Cu(e,n,t,a){if(typeof e.on=="function")a.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function r(i){a.once&&e.removeEventListener(n,r),t(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var Tn=ze((u2,fd)=>{fd.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var ml=ze(to=>{function hS(e){return typeof e!="number"||isNaN(e)?1:e}function fS(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i),t}function If(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var r=function(o){return a(o[e])},i=function(){
return a(void 0)};return typeof e=="string"?(t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return r(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},t.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},t.fromMinimalEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i,t.fromMinimalEntry=i),t}to.createNodeValueGetter=
fS;to.createEdgeValueGetter=If;to.createEdgeWeightGetter=function(e){return If(e,hS)}});var Of=ze((E_,Gf)=>{var Le=0,Te=1,fe=2,ge=3,jt=4,Vt=5,me=6,Nf=7,no=8,Ff=9,gS=0,pS=1,mS=2,Ie=0,ht=1,We=2,Pn=3,rn=4,_e=5,qe=6,Lt=7,Dt=8,zf=3,Tt=10,yS=3,Be=9,yl=10;Gf.exports=function(n,t,a){var r,i,o,s,l,c,u,d,f,p,g=t.length,m=a.length,y=n.adjustSizes,v=n.barnesHutTheta*n.barnesHutTheta,b,x,k,S,T,_,E,w=[];for(o=0;o<g;o+=Tt)t[o+jt]=t[o+fe],t[o+Vt]=t[o+ge],t[o+fe]=0,t[o+ge]=0;if(n.outboundAttractionDistribution){for(b=0,o=0;o<g;o+=Tt)b+=t[o+me];b/=g/Tt}if(n.barnesHutOptimize){var C=1/0,P=-1/0,A=1/0,D=-1/0,L,I,O;for(o=0;o<g;o+=Tt)C=Math.min(C,t[o+Le]),P=Math.max(P,t[o+Le]),A=Math.min(A,t[o+Te]),D=Math.max(D,t[o+Te]);var F=P-C,z=D-A;for(F>z?(A-=(F-z)/2,D=A+F):(C-=(z-F)/2,P=C+z),w[0+Ie]=-1,w[0+ht]=(C+P)/2,w[0+We]=(A+D)/2,w[0+Pn]=Math.max(P-C,D-A),w[0+rn]=-1,w[0+_e]=-1,w[0+qe]=0,w[0+Lt]=0,w[0+Dt]=
0,r=1,o=0;o<g;o+=Tt)for(i=0,O=zf;;)if(w[i+_e]>=0){t[o+Le]<w[i+ht]?t[o+Te]<w[i+We]?L=w[i+_e]:L=w[i+_e]+Be:t[o+Te]<w[i+We]?L=w[i+_e]+Be*2:L=w[i+_e]+Be*3,w[i+Lt]=(w[i+Lt]*w[i+qe]+t[o+Le]*t[o+me])/(w[i+qe]+t[o+me]),w[i+Dt]=(w[i+Dt]*w[i+qe]+t[o+Te]*t[o+me])/(w[i+qe]+t[o+me]),w[i+qe]+=t[o+me],i=L;continue}else if(w[i+Ie]<0){w[i+Ie]=o;break}else{if(w[i+_e]=r*Be,d=w[i+Pn]/2,f=w[i+_e],w[f+Ie]=-1,w[f+ht]=w[i+ht]-d,w[f+We]=w[i+We]-d,w[f+Pn]=d,w[f+rn]=f+Be,w[f+_e]=-1,w[f+qe]=0,w[f+Lt]=0,w[f+Dt]=0,f+=Be,w[f+Ie]=-1,w[f+ht]=w[i+ht]-d,w[f+We]=w[i+We]+d,w[f+Pn]=d,w[f+rn]=f+Be,w[f+_e]=-1,w[f+qe]=0,w[f+Lt]=0,w[f+Dt]=0,f+=Be,w[f+Ie]=-1,w[f+ht]=w[i+ht]+d,w[f+We]=w[i+We]-d,w[f+Pn]=d,w[f+rn]=f+Be,w[f+_e]=-1,w[f+qe]=0,w[f+Lt]=0,w[f+Dt]=0,f+=Be,w[f+Ie]=-1,w[f+ht]=w[i+ht]+d,w[f+We]=w[i+We]+d,w[f+Pn]=d,w[f+rn]=w[i+rn],
w[f+_e]=-1,w[f+qe]=0,w[f+Lt]=0,w[f+Dt]=0,r+=4,t[w[i+Ie]+Le]<w[i+ht]?t[w[i+Ie]+Te]<w[i+We]?L=w[i+_e]:L=w[i+_e]+Be:t[w[i+Ie]+Te]<w[i+We]?L=w[i+_e]+Be*2:L=w[i+_e]+Be*3,w[i+qe]=t[w[i+Ie]+me],w[i+Lt]=t[w[i+Ie]+Le],w[i+Dt]=t[w[i+Ie]+Te],w[L+Ie]=w[i+Ie],w[i+Ie]=-1,t[o+Le]<w[i+ht]?t[o+Te]<w[i+We]?I=w[i+_e]:I=w[i+_e]+Be:t[o+Te]<w[i+We]?I=w[i+_e]+Be*2:I=w[i+_e]+Be*3,L===I)if(O--){i=L;continue}else{O=zf;break}w[I+Ie]=o;break}}if(n.barnesHutOptimize)for(x=n.scalingRatio,o=0;o<g;o+=Tt)for(i=0;;)if(w[i+_e]>=0)if(_=Math.pow(t[o+Le]-w[i+Lt],2)+Math.pow(t[o+Te]-w[i+Dt],2),p=w[i+Pn],4*p*p/_<v){if(k=t[o+Le]-w[i+Lt],S=t[o+Te]-w[i+Dt],y===!0?_>0?(E=x*t[o+me]*w[i+qe]/_,t[o+fe]+=k*E,t[o+ge]+=S*E):_<0&&(E=-x*t[o+me]*w[i+qe]/Math.sqrt(_),t[o+fe]+=k*E,t[o+ge]+=S*E):_>0&&(E=x*t[o+me]*w[i+qe]/_,t[o+fe]+=k*E,t[o+ge]+=
S*E),i=w[i+rn],i<0)break;continue}else{i=w[i+_e];continue}else{if(c=w[i+Ie],c>=0&&c!==o&&(k=t[o+Le]-t[c+Le],S=t[o+Te]-t[c+Te],_=k*k+S*S,y===!0?_>0?(E=x*t[o+me]*t[c+me]/_,t[o+fe]+=k*E,t[o+ge]+=S*E):_<0&&(E=-x*t[o+me]*t[c+me]/Math.sqrt(_),t[o+fe]+=k*E,t[o+ge]+=S*E):_>0&&(E=x*t[o+me]*t[c+me]/_,t[o+fe]+=k*E,t[o+ge]+=S*E)),i=w[i+rn],i<0)break;continue}else for(x=n.scalingRatio,s=0;s<g;s+=Tt)for(l=0;l<s;l+=Tt)k=t[s+Le]-t[l+Le],S=t[s+Te]-t[l+Te],y===!0?(_=Math.sqrt(k*k+S*S)-t[s+no]-t[l+no],_>0?(E=x*t[s+me]*t[l+me]/_/_,t[s+fe]+=k*E,t[s+ge]+=S*E,t[l+fe]-=k*E,t[l+ge]-=S*E):_<0&&(E=100*x*t[s+me]*t[l+me],t[s+fe]+=k*E,t[s+ge]+=S*E,t[l+fe]-=k*E,t[l+ge]-=S*E)):(_=Math.sqrt(k*k+S*S),_>0&&(E=x*t[s+me]*t[l+me]/_/_,t[s+fe]+=k*E,t[s+ge]+=S*E,t[l+fe]-=k*E,t[l+ge]-=S*E));for(f=n.gravity/n.scalingRatio,x=n.scalingRatio,
o=0;o<g;o+=Tt)E=0,k=t[o+Le],S=t[o+Te],_=Math.sqrt(Math.pow(k,2)+Math.pow(S,2)),n.strongGravityMode?_>0&&(E=x*t[o+me]*f):_>0&&(E=x*t[o+me]*f/_),t[o+fe]-=k*E,t[o+ge]-=S*E;for(x=1*(n.outboundAttractionDistribution?b:1),u=0;u<m;u+=yS)s=a[u+gS],l=a[u+pS],d=a[u+mS],T=Math.pow(d,n.edgeWeightInfluence),k=t[s+Le]-t[l+Le],S=t[s+Te]-t[l+Te],y===!0?(_=Math.sqrt(k*k+S*S)-t[s+no]-t[l+no],n.linLogMode?n.outboundAttractionDistribution?_>0&&(E=-x*T*Math.log(1+_)/_/t[s+me]):_>0&&(E=-x*T*Math.log(1+_)/_):n.outboundAttractionDistribution?_>0&&(E=-x*T/t[s+me]):_>0&&(E=-x*T)):(_=Math.sqrt(Math.pow(k,2)+Math.pow(S,2)),n.linLogMode?n.outboundAttractionDistribution?_>0&&(E=-x*T*Math.log(1+_)/_/t[s+me]):_>0&&(E=-x*T*Math.log(1+_)/_):n.outboundAttractionDistribution?(_=1,E=-x*T/t[s+me]):(_=1,E=-x*T)),_>0&&(t[s+fe]+=
k*E,t[s+ge]+=S*E,t[l+fe]-=k*E,t[l+ge]-=S*E);var G,W,X,q,ae,Q;if(y===!0)for(o=0;o<g;o+=Tt)t[o+Ff]!==1&&(G=Math.sqrt(Math.pow(t[o+fe],2)+Math.pow(t[o+ge],2)),G>yl&&(t[o+fe]=t[o+fe]*yl/G,t[o+ge]=t[o+ge]*yl/G),W=t[o+me]*Math.sqrt((t[o+jt]-t[o+fe])*(t[o+jt]-t[o+fe])+(t[o+Vt]-t[o+ge])*(t[o+Vt]-t[o+ge])),X=Math.sqrt((t[o+jt]+t[o+fe])*(t[o+jt]+t[o+fe])+(t[o+Vt]+t[o+ge])*(t[o+Vt]+t[o+ge]))/2,q=.1*Math.log(1+X)/(1+Math.sqrt(W)),ae=t[o+Le]+t[o+fe]*(q/n.slowDown),t[o+Le]=ae,Q=t[o+Te]+t[o+ge]*(q/n.slowDown),t[o+Te]=Q);else for(o=0;o<g;o+=Tt)t[o+Ff]!==1&&(W=t[o+me]*Math.sqrt((t[o+jt]-t[o+fe])*(t[o+jt]-t[o+fe])+(t[o+Vt]-t[o+ge])*(t[o+Vt]-t[o+ge])),X=Math.sqrt((t[o+jt]+t[o+fe])*(t[o+jt]+t[o+fe])+(t[o+Vt]+t[o+ge])*(t[o+Vt]+t[o+ge]))/2,q=t[o+Nf]*Math.log(1+X)/(1+Math.sqrt(W)),t[o+Nf]=Math.min(1,Math.sqrt(q*
(Math.pow(t[o+fe],2)+Math.pow(t[o+ge],2))/(1+Math.sqrt(W)))),ae=t[o+Le]+t[o+fe]*(q/n.slowDown),t[o+Le]=ae,Q=t[o+Te]+t[o+ge]*(q/n.slowDown),t[o+Te]=Q);return{}}});var $f=ze(on=>{var cr=10,Bf=3;on.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,a,r;for(t=0,r=n.length;t<r;t++)if(n[t])for(a in n[t])e[a]=n[t][a];return e};on.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&
e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};on.graphToByteArrays=function(e,n){var t=e.order,a=e.size,r={},i,o=new Float32Array(
t*cr),s=new Float32Array(a*Bf);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=cr}),i=0,e.forEachEdge(function(l,c,u,d,f,p,g){var m=r[u],y=r[d],v=n(l,c,u,d,f,p,g);o[m+6]+=v,o[y+6]+=v,s[i]=m,s[i+1]=y,s[i+2]=v,i+=Bf}),{nodes:o,edges:s}};on.assignLayoutChanges=function(e,n,t){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=n[a],i.y=n[a+1],a+=cr,t?t(r,i):i})};on.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(a,r){n[t]=r.x,n[t+1]=r.y,t+=cr})};on.collectLayoutChanges=function(e,n,t){for(var a=e.nodes(),r={},i=0,o=0,s=n.length;i<s;i+=cr){if(t){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=n[i],l.y=n[i+1],l=t(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]=
{x:n[i],y:n[i+1]};o++}return r};on.createWorker=function(n){var t=window.URL||window.webkitURL,a=n.toString(),r=t.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return t.revokeObjectURL(r),i}});var Uf=ze((C_,Wf)=>{Wf.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var bl=ze((R_,jf)=>{var vS=Tn(),bS=ml().createEdgeWeightGetter,xS=Of(),ur=$f(),SS=Uf();function Hf(e,n,t){if(!vS(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var a=t.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=bS("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,i=typeof t.outputReducer=="function"?t.outputReducer:null,o=ur.assign({},SS,t.settings),s=ur.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=ur.graphToByteArrays(n,r),c;for(c=0;c<a;c++)xS(o,l.nodes,l.edges);
if(e){ur.assignLayoutChanges(n,l.nodes,i);return}return ur.collectLayoutChanges(n,l.nodes)}function kS(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var vl=Hf.bind(null,!1);vl.assign=Hf.bind(null,!0);vl.inferSettings=kS;jf.exports=vl});var xl=ze((L_,qf)=>{function TS(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function Vf(e,n){e=e||{};var t={};for(var a in n){var r=e[a],i=n[a];if(!TS(i)){t[a]=Vf(r,i);continue}r===void 0?t[a]=i:t[a]=r}return t}qf.exports=Vf});var Xf=ze((D_,Kf)=>{var wS=Tn();Kf.exports=function(n){if(!wS(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var Sl=ze((M_,Yf)=>{function Mt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Mt.prototype[Symbol.iterator]=function(){return this});Mt.of=function(){var e=arguments,n=e.length,t=0;return new Mt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Mt.empty=function(){var e=new Mt(function(){return{done:!0}});return e};Mt.fromSequence=function(e){var n=0,t=e.length;return new Mt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Mt.is=function(e){return e instanceof Mt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};Yf.exports=Mt});var ao=ze(Pt=>{var _S=Math.pow(2,8)-1,ES=Math.pow(2,16)-1,AS=Math.pow(2,32)-1,CS=Math.pow(2,7)-1,RS=Math.pow(2,15)-1,LS=Math.pow(2,31)-1;Pt.getPointerArray=function(e){var n=e-1;if(n<=_S)return Uint8Array;if(n<=ES)return Uint16Array;if(n<=AS)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};Pt.getSignedPointerArray=function(e){var n=e-1;return n<=CS?Int8Array:n<=RS?Int16Array:n<=LS?Int32Array:Float64Array};Pt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var DS={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};Pt.getMinimalRepresentation=
function(e,n){var t=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],i=Pt.getNumberType(o),r=DS[i.name],r>a&&(a=r,t=i);return t};Pt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};Pt.concat=function(){var e=0,n,t,a;for(n=0,a=arguments.length;n<a;n++)e+=arguments[n].length;var r=new arguments[0].constructor(e);for(n=0,t=0;n<a;n++)r.set(arguments[n],t),t+=arguments[n].length;return r};Pt.indices=function(e){for(var n=Pt.getPointerArray(e),t=new n(e),a=0;a<e;a++)t[a]=a;return t}});var Jf=ze((I_,Zf)=>{var kl=Sl(),MS=ao().getPointerArray;function $e(e,n){arguments.length<2&&(n=e,e=Array);var t=MS(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}$e.prototype.clear=function(){this.size=0};$e.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};$e.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};$e.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};$e.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.
sparse[n]=this.sparse[e],this.size--,!0)};$e.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};$e.prototype.keys=function(){var e=this.size,n=this.dense,t=0;return new kl(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};$e.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new kl(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};$e.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,a=0;return new kl(function(){if(a<e){var r=[n[a],t[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&($e.prototype[Symbol.iterator]=$e.prototype.entries);$e.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);
return Object.defineProperty(e,"constructor",{value:$e,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&($e.prototype[Symbol.for("nodejs.util.inspect.custom")]=$e.prototype.inspect);Zf.exports=$e});var eg=ze((N_,Qf)=>{var PS=Sl(),IS=ao().getPointerArray;function tt(e){var n=IS(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}tt.prototype.clear=function(){this.start=0,this.size=0};tt.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};tt.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};tt.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.
size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};tt.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(n,this.dense[r],i,this),r++,i++,r===t&&(r=0)};tt.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,a=this.start,r=0;return new PS(function(){if(r>=t)return{done:!0};var i=e[a];return a++,r++,a===n&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(tt.prototype[Symbol.iterator]=tt.prototype.values);tt.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:tt,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(tt.prototype[Symbol.for("nodejs.u\
til.inspect.custom")]=tt.prototype.inspect);Qf.exports=tt});var rg=ze((F_,ag)=>{function tg(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var ng=tg(Math.random);ng.createRandomIndex=tg;ag.exports=ng});var cg=ze(Tl=>{var sn=ao(),ig=xl(),og=ml().createEdgeWeightGetter,sg=Symbol.for("nodejs.util.inspect.custom"),lg={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Ee(e,n){n=ig(n,lg);var t=n.resolution,a=og(n.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=sn.getPointerArray(r),o=sn.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:sn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);
var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.undirectedDegreeWithoutSelfLoops(p),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.totalWeights[m]+=c*2,f.loops[m]=c*2;else{f.totalWeights[m]+=c,f.totalWeights[y]+=c;var k=--f.starts[m],S=--f.starts[y];f.neighborhood[k]=y,f.neighborhood[S]=m,f.weights[k]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ee.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[t]-=n+r,this.totalWeights[a]+=n+r,this.belongings[e]=a,this.counts[t]--,
this.counts[a]++,a};Ee.prototype.move=function(e,n,t){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=n+r,this.totalWeights[t]+=n+r,this.belongings[e]=t;var i=this.counts[a]--===1;this.counts[t]++,i&&(this.unused[this.U++]=a)};Ee.prototype.computeNodeDegree=function(e){var n,t,a,r=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],r+=a;return r};Ee.prototype.expensiveIsolate=function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};Ee.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};Ee.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in n||(n[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},
a++),this.belongings[i]=n[u];var g,m;if(this.keepDendrogram){for(g=this.dendrogram[this.level],m=new(sn.getPointerArray(a))(t),i=0;i<t;i++)m[i]=this.belongings[g[i]];this.dendrogram.push(m)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],f=e[u],p=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in p||(p[d]=0),p[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],p=f.adj,u=+u,this.totalWeights[u]=f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in p)this.neighborhood[c]=+d,this.weights[c]=p[d],r++,c++}return this.starts[a]=r,
this.E=r,this.U=0,this.level++,n};Ee.prototype.modularity=function(){var e,n,t,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],r=this.starts[t+1];a<r;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)i+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return i};Ee.prototype.delta=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t/r-i*n*this.resolution/(2*r*r)};Ee.prototype.deltaWithOwnCommunity=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t/r-(i-n)*n*this.resolution/(2*r*r)};Ee.prototype.fastDelta=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t-n*i*this.resolution/
(2*r)};Ee.prototype.fastDeltaWithOwnCommunity=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t-n*(i-n)*this.resolution/(2*r)};Ee.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ee.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),n};Ee.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=t.length;a<r;a++)n[this.nodes[a]]=t[a];return n};Ee.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,a,r;for(a=0,r=t.length;a<r;a++)this.graph.
setNodeAttribute(this.nodes[a],e,t[a])};Ee.prototype[sg]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ee,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],a=this;return n.forEach(function(r){e[r]=a[r].slice(0,e.E)}),t.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function De(e,n){n=ig(n,lg);var t=n.resolution,a=og(n.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=sn.getPointerArray(r),o=sn.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:sn.getPointerArray(
e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.outDegreeWithoutSelfLoops(p),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(p),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.loops[m]+=c,f.totalInWeights[m]+=c,
f.totalOutWeights[m]+=c;else{f.totalOutWeights[m]+=c,f.totalInWeights[y]+=c;var k=--f.starts[m],S=--f.offsets[y];f.neighborhood[k]=y,f.neighborhood[S]=m,f.weights[k]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}De.prototype.bounds=Ee.prototype.bounds;De.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};De.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};De.prototype.project=Ee.prototype.project;De.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),n};De.prototype.projectOut=function(){var e=this,
n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),n};De.prototype.isolate=function(e,n,t){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=n+i,this.totalInWeights[r]+=n+i,this.totalOutWeights[a]-=t+i,this.totalOutWeights[r]+=t+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};De.prototype.move=function(e,n,t,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=n+i,this.totalInWeights[a]+=n+i,this.totalOutWeights[r]-=t+i,this.totalOutWeights[a]+=t+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};De.prototype.computeNodeInDegree=function(e){
var n,t,a,r=0;for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],r+=a;return r};De.prototype.computeNodeOutDegree=function(e){var n,t,a,r=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)a=this.weights[n],r+=a;return r};De.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,t,a,n)};De.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p,g,m,y,v;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in n||(n[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=n[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(sn.getPointerArray(a))(t),i=0;i<
t;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],p=this.offsets[i],f=e[u],y=f.inAdj,v=f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],g=o<p,m=g?v:y,u===d){g&&(f.internalWeights+=this.weights[o]);continue}d in m||(m[d]=0),m[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],y=f.inAdj,v=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],r++,c++;this.offsets[u]=c;for(d in y)this.neighborhood[c]=
+d,this.weights[c]=y[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,n};De.prototype.modularity=function(){var e,n,t,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],r=this.offsets[t];a<r;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)i+=s[t]/o-this.totalInWeights[t]*this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return i};De.prototype.delta=function(e,n,t,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return n+=l,t+=l,a/i-(t*o+n*s)*this.resolution/(i*i)};De.prototype.deltaWithOwnCommunity=function(e,n,t,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return n+=l,t+=
l,a/i-(t*(o-n)+n*(s-t))*this.resolution/(i*i)};De.prototype.collect=Ee.prototype.collect;De.prototype.assign=Ee.prototype.assign;De.prototype[sg]=function(){var e={};Object.defineProperty(e,"constructor",{value:De,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return n.forEach(function(r){e[r]=a[r].slice(0,e.E)}),t.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};Tl.UndirectedLouvainIndex=Ee;Tl.DirectedLouvainIndex=De});var _l=ze((G_,pg)=>{var NS=xl(),FS=Tn(),zS=Xf(),ug=Jf(),dg=eg(),hg=rg().createRandomIndex,fg=cg(),GS=fg.UndirectedLouvainIndex,OS=fg.DirectedLouvainIndex,gg={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function ro(e,n,t){var a=e.get(n);typeof a>"u"&&(a=0),a+=t,e.set(n,a)}var BS=1e-10;function io(e,n,t,a,r){return Math.abs(a-r)<BS?e===n?!1:t>e:a>r}function $S(e,n,t){var a=new GS(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),r=hg(t.rng),i=!0,o=!0,s,l,c=new ug(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,k,S,T,_,E,w,C=0,P=0,A=[],D,L;for(t.fastLocalMoves&&(u=new dg(a.C));i;){if(x=a.C,i=!1,o=!0,t.fastLocalMoves){for(L=0,m=t.randomWalk?r(x):0,y=0;y<x;y++,m++)v=m%x,u.enqueue(v);for(;u.size!==0;){for(v=
u.dequeue(),P++,k=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],k+=p,ro(c,l,p);for(_=a.fastDeltaWithOwnCommunity(v,k,c.get(s)||0,s),T=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,w=a.fastDelta(v,k,S,l),E=io(T,s,l,w,_),E&&(_=w,T=l));if(_<0){if(T=a.isolate(v,k),T===s)continue}else{if(T===s)continue;a.move(v,k,T)}for(i=!0,L++,d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],l=a.belongings[b],l!==T&&u.enqueue(b)}A.push(L)}else for(D=[],A.push(D);o;){for(o=!1,L=0,m=t.randomWalk?r(x):0,y=0;y<x;y++,m++){for(v=m%x,P++,k=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],k+=p,ro(c,l,p);for(_=a.fastDeltaWithOwnCommunity(v,k,c.get(s)||0,s),
T=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,w=a.fastDelta(v,k,S,l),E=io(T,s,l,w,_),E&&(_=w,T=l));if(_<0){if(T=a.isolate(v,k),T===s)continue}else{if(T===s)continue;a.move(v,k,T)}o=!0,L++}D.push(L),i=o||i}i&&a.zoomOut()}var I={index:a,deltaComputations:C,nodesVisited:P,moves:A};return I}function WS(e,n,t){var a=new OS(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),r=hg(t.rng),i=!0,o=!0,s,l,c=new ug(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,k,S,T,_,E,w,C,P,A,D=0,L=0,I=[],O,F;for(t.fastLocalMoves&&(u=new dg(a.C));i;){if(S=a.C,i=!1,o=!0,t.fastLocalMoves){for(F=0,v=t.randomWalk?r(S):0,b=0;b<S;b++,v++)x=v%S,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),L++,T=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,k=a.neighborhood[d],
m=a.weights[d],l=a.belongings[k],g?_+=m:T+=m,ro(c,l,m);for(C=a.deltaWithOwnCommunity(x,T,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(x,T,_,E,l),P=io(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,T,_),w===s)continue}else{if(w===s)continue;a.move(x,T,_,w)}for(i=!0,F++,d=a.starts[x],f=a.starts[x+1];d<f;d++)k=a.neighborhood[d],l=a.belongings[k],l!==w&&u.enqueue(k)}I.push(F)}else for(O=[],I.push(O);o;){for(o=!1,F=0,v=t.randomWalk?r(S):0,b=0;b<S;b++,v++){for(x=v%S,L++,T=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,k=a.neighborhood[d],m=a.weights[d],l=a.belongings[k],g?_+=m:T+=m,ro(c,l,m);for(C=a.deltaWithOwnCommunity(x,T,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(
x,T,_,E,l),P=io(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,T,_),w===s)continue}else{if(w===s)continue;a.move(x,T,_,w)}o=!0,F++}O.push(F),i=o||i}i&&a.zoomOut()}var z={index:a,deltaComputations:D,nodesVisited:L,moves:I};return z}function wl(e,n,t,a){if(!FS(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=zS(t);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=NS(a,gg);var i=0;if(t.size===0){if(e){t.forEachNode(function(d){t.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return t.forEachNode(function(d){o[d]=i++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?$S:WS,l=s(n,t,a),c=l.index;if(!n){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var oo=wl.bind(null,!1,!1);oo.assign=wl.bind(null,!0,!1);oo.detailed=wl.bind(null,!1,!0);oo.defaults=gg;pg.exports=oo});var Mu=Ve(Xt(),1);function mv(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let a in arguments[n])e[a]=arguments[n][a];return e}var Me=mv;typeof Object.assign=="function"&&(Me=Object.assign);function lt(e,n,t,a){let r=e._nodes.get(n),i=null;return r&&(a==="mixed"?i=r.out&&r.out[t]||r.undirected&&r.undirected[t]:a==="directed"?i=r.out&&r.out[t]:i=r.undirected&&r.undirected[t]),i}function Ne(e){return typeof e=="object"&&e!==null}function Pu(e){let n;for(n in e)return!1;return!0}function st(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function bt(e,n,t){let a={enumerable:!0,configurable:!0};typeof t=="function"?a.get=t:(a.value=t,a.writable=!1),Object.defineProperty(e,n,a)}function Ru(e){return!(!Ne(e)||e.attributes&&
!Array.isArray(e.attributes))}function yv(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Gt(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(a=n.next(),a.done){n=null;continue}break}while(!0);return a}}}function Zn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Na=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},K=class e extends Na{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},j=class e extends Na{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace==
"function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ee=class e extends Na{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Iu(e,n){this.key=e,this.attributes=n,this.clear()}Iu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Nu(e,n){this.key=e,this.attributes=n,this.clear()}Nu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Fu(e,n){this.key=e,this.attributes=n,this.clear()}Fu.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Jn(e,n,t,a,r){
this.key=n,this.attributes=r,this.undirected=e,this.source=t,this.target=a}Jn.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&t===a)&&(this.target[n][t]=this)};Jn.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,a=this.target.key;this.undirected&&(e=n="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&t===a||(this.target[n][t]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[n][t]=this};Jn.prototype.detach=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),delete this.source[t][n],delete this.target[a][e]};Jn.prototype.detachMulti=function(){let e=this.source.
key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[a][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var zu=0,Gu=1,vv=2,Ou=3;function Ot(e,n,t,a,r,i,o){let s,l,c,u;if(a=""+a,t===zu){if(s=e._nodes.get(a),!s)throw new j(`Graph.${n}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(t===Ou){if(r=""+r,l=e._edges.get(r),!l)throw new j(`Graph.${n}: could not find the "${r}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new j(`Graph.${n}: the "${a}" node is not attached to the "${r}" edg\
e (${d}, ${f}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`);t===Gu?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function bv(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);return o.attributes[s]}}function xv(e,n,t){e.prototype[n]=function(a,r){let[i]=Ot(this,n,t,a,r);return i.attributes}}function Sv(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);return o.attributes.hasOwnProperty(s)}}function kv(e,n,t){e.prototype[n]=function(a,r,i,o){let[s,l,c]=Ot(this,n,t,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Tv(e,n,t){e.prototype[n]=function(a,r,i,o){let[s,l,c]=Ot(this,n,t,a,r,i,o);if(typeof c!="function")
throw new K(`Graph.${n}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function wv(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function _v(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);if(!Ne(s))throw new K(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Ev(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);if(!Ne(s))throw new K(`Graph.${n}: provided attr\
ibutes are not a plain object.`);return Me(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Av(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Ot(this,n,t,a,r,i);if(typeof s!="function")throw new K(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Cv=[{name:e=>`get${e}Attribute`,attacher:bv},{name:e=>`get${e}Attributes`,attacher:xv},{name:e=>`has${e}Attribute`,attacher:Sv},{name:e=>`set${e}Attribute`,attacher:kv},{name:e=>`update${e}Attribute`,attacher:Tv},{name:e=>`remove${e}Attribute`,attacher:wv},{name:e=>`replace${e}Attributes`,attacher:_v},{name:e=>`merge${e}Attributes`,attacher:Ev},{
name:e=>`update${e}Attributes`,attacher:Av}];function Rv(e){Cv.forEach(function({name:n,attacher:t}){t(e,n("Node"),zu),t(e,n("Source"),Gu),t(e,n("Target"),vv),t(e,n("Opposite"),Ou)})}function Lv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method wi\
th only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function Dv(e,n,t){e.prototype[n]=function(a){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=lt(this,i,o,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!==
"mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function Mv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find\
 an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Pv(e,n,t){e.prototype[n]=function(a,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+
r;if(r=arguments[2],i=arguments[3],o=lt(this,s,l,t),!o)throw new j(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Iv(e,n,t){e.prototype[n]=function(a,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`G\
raph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=lt(this,s,l,t),!o)throw new j(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new K(`Graph.${n}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.
attributes,name:r}),this}}function Nv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(
`Graph.${n}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Fv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this meth\
od with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Ne(r))throw new K(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function zv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one yo\
u want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Ne(r))throw new K(`Graph.${n}: provided attributes are not a plain object.`);return Me(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Gv(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: ca\
nnot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=lt(this,o,s,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new K(`Graph.${n}: provided updater is not a function.`);return i.
attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Ov=[{name:e=>`get${e}Attribute`,attacher:Lv},{name:e=>`get${e}Attributes`,attacher:Dv},{name:e=>`has${e}Attribute`,attacher:Mv},{name:e=>`set${e}Attribute`,attacher:Pv},{name:e=>`update${e}Attribute`,attacher:Iv},{name:e=>`remove${e}Attribute`,attacher:Nv},{name:e=>`replace${e}Attributes`,attacher:Fv},{name:e=>`merge${e}Attributes`,attacher:zv},{name:e=>`update${e}Attributes`,attacher:Gv}];function Bv(e){Ov.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var $v=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},
{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Wv(e,n,t,a){let r=!1;for(let i in n){if(i===a)continue;let o=n[i];if(r=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function Uv(e,n,t,a){let r,i,o,s=!1;for(let l in n)if(l!==a){r=n[l];do{if(i=r.source,o=r.target,s=t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function is(e,n){let t=Object.keys(e),a=t.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=t[i++];if(o===n){r=void 0;continue}r=e[o]}while(!r);
return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function Hv(e,n,t,a){let r=n[t];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function jv(e,n,t,a){let r=n[t];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function os(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let r={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,
targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function Vv(e,n){if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,a=new Array(t),r=n==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function Bu(e,n,t,a){if(n.size===0)return;let r=t!=="mixed"&&t!==n.type,i=t==="undirected",o,s,l=!1,c=n._edges.values();for(;o=
c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:f,target:p}=s;if(l=a(u,d,f.key,p.key,f.attributes,p.attributes,s.undirected),e&&l)return u}}function qv(e,n){if(e.size===0)return Zn();let t=n!=="mixed"&&n!==e.type,a=n==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(t&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function ss(e,n,t,a,r,i){let o=n?Uv:Wv,s;if(t!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||t!=="directed"&&(s=o(e,
r.undirected,i),e&&s))return s}function Kv(e,n,t,a){let r=[];return ss(!1,e,n,t,a,function(i){r.push(i)}),r}function Xv(e,n,t){let a=Zn();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(a=Gt(a,is(t.in))),n!=="in"&&typeof t.out<"u"&&(a=Gt(a,is(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(a=Gt(a,is(t.undirected))),a}function ls(e,n,t,a,r,i,o){let s=t?jv:Hv,l;if(n!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||n!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function Yv(e,n,t,a,r){let i=[];return ls(!1,e,n,t,a,r,function(o){i.push(o)}),i}function Zv(e,n,t,a){let r=Zn();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&a in t.in&&(r=Gt(r,os(
t.in,a))),typeof t.out<"u"&&n!=="in"&&a in t.out&&(n||t.key!==a)&&(r=Gt(r,os(t.out,a)))),e!=="directed"&&typeof t.undirected<"u"&&a in t.undirected&&(r=Gt(r,os(t.undirected,a))),r}function Jv(e,n){let{name:t,type:a,direction:r}=n;e.prototype[t]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return Vv(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new j(`Graph.${t}: could not find the "${i}" node in the graph.`);return Kv(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new j(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new j(`Graph.${t}:  could not find the "${o}" target node in the gra\
ph.`);return Yv(a,this.multi,r,s,o)}throw new K(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Qv(e,n){let{name:t,type:a,direction:r}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,Bu(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);return ss(!1,this.multi,a==="mixed"?this.type:a,r,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new j(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new j(`Graph.${i}:  could not find the "${u}" targe\
t node in the graph.`);return ls(!1,a,this.multi,r,f,u,d)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(f);let p=0;c.push((g,m,y,v,b,x,k)=>{d[p++]=u(g,m,y,v,b,x,k)})}else d=[],c.push((f,p,g,m,y,v,b)=>{d.push(u(f,p,g,m,y,v,b))});return this[i].apply(this,c),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,p,g,m,y,v,b)=>{u(f,p,g,m,y,v,b)&&d.push(f)}),this[i].apply(this,c),d};let l="reduce"+t[0].toUpperCase()+
t.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new K(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new K(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let f=d;return c.push((p,g,m,y,v,b,x)=>{f=u(f,p,g,m,y,v,b,x)}),this[i].apply(this,c),f}}function eb(e,n){let{name:t,type:a,direction:r}=n,i="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=
function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,Bu(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${l}" node in the graph.`);return ss(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new j(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new j(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return ls(!0,a,this.multi,r,d,c,u)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.
prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>c(d,f,p,g,m,y,v)),!!this[i].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>!c(d,f,p,g,m,y,v)),!this[i].apply(this,l)}}function tb(e,n){let{name:t,type:a,direction:r}=n,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Zn();if(!arguments.length)return qv(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}: could not find the "${o}" node in the graph.`);return Xv(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}:  could not find the "${o}" so\
urce node in the graph.`);if(!this._nodes.has(s))throw new j(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Zv(a,r,l,s)}throw new K(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function nb(e){$v.forEach(n=>{Jv(e,n),Qv(e,n),eb(e,n),tb(e,n)})}var ab=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function ei(){this.A=null,this.B=null}ei.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};ei.prototype.has=function(e){
return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function Pa(e,n,t,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===t?l:s;if(n&&n.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function cs(e,n,t,a,r){if(n!=="mixed"){if(n==="undirected")return Pa(e,null,a,a.undirected,r);if(typeof t=="string")return Pa(e,null,a,a[t],r)}let i=new ei,o;if(n!=="undirected"){if(t!=="out"){if(o=Pa(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(t!=="in"){if(o=Pa(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(n!=="directed"&&(o=Pa(e,i,a,a.undirected,r),e&&o))return o}function rb(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let a=[];return cs(!1,e,n,t,function(r){a.push(r)}),a}function Ia(e,n,t){
let a=Object.keys(t),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(t),{done:!0};let s=t[a[i++]],l=s.source,c=s.target;if(o=l===n?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function ib(e,n,t){if(e!=="mixed"){if(e==="undirected")return Ia(null,t,t.undirected);if(typeof n=="string")return Ia(null,t,t[n])}let a=Zn(),r=new ei;return e!=="undirected"&&(n!=="out"&&(a=Gt(a,Ia(r,t,t.in))),n!=="in"&&(a=Gt(a,Ia(r,t,t.out)))),e!=="directed"&&(a=Gt(a,Ia(r,t,t.undirected))),a}function ob(e,n){let{name:t,type:a,direction:r}=n;e.prototype[t]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new j(`Grap\
h.${t}: could not find the "${i}" node in the graph.`);return rb(a==="mixed"?this.type:a,r,o)}}function sb(e,n){let{name:t,type:a,direction:r}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);cs(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(f,p)=>{d.push(u(f,p))}),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(f,p)=>{u(f,p)&&d.push(f)}),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new K(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[i](c,(p,g)=>{f=u(f,p,g)}),f}}function lb(e,n){let{name:t,type:a,direction:r}=n,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${o}: could not find the "${c}" node in the graph.`);return cs(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(f,p)=>!u(f,p))}}function cb(e,n){let{name:t,type:a,direction:r}=n,i=t.
slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Zn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new j(`Graph.${i}: could not find the "${o}" node in the graph.`);return ib(a==="mixed"?this.type:a,r,s)}}function ub(e){ab.forEach(n=>{ob(e,n),sb(e,n),lb(e,n),cb(e,n)})}function Kr(e,n,t,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,f,p;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&p)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(n&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,
d.undirected),e&&p)return d;d=d.next}while(d)}}if(t&&!g&&(p=r(l.key,null,l.attributes,null,null,null,null),e&&p))return null}}function db(e,n){let t={key:e};return Pu(n.attributes)||(t.attributes=Me({},n.attributes)),t}function hb(e,n,t){let a={key:n,source:t.source.key,target:t.target.key};return Pu(t.attributes)||(a.attributes=Me({},t.attributes)),e==="mixed"&&t.undirected&&(a.undirected=!0),a}function fb(e){if(!Ne(e))throw new K('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new K("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function gb(e){
if(!Ne(e))throw new K('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new K("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new K("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new K("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var pb=yv(),mb=new Set(["directed","undirected","mixed"]),Lu=new Set(["domain","_events","_eventsCount","_maxListeners"]),yb=[{name:e=>`${e}Edge`,generateKey:!0},
{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],vb={allowSelfLoops:!0,multi:!1,type:"mixed"};function bb(e,n,t){if(t&&!Ne(t))throw new K(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new ee(`Graph.addNode: the "${n}" node already exist in the graph.`);let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Du(e,n,t){let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function $u(e,n,t,a,r,i,o,s){if(!a&&e.type==="undir\
ected")throw new ee(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ne(s))throw new K(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new ee(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new j(`Graph.${n}: source node "${i}" not found.`);if(!c)throw new j(`Graph.${n}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,
target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ee(`Graph.${n}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ee(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Jn(a,r,l,c,s);e._edges.set(r,d);let f=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function xb(e,n,t,a,r,i,o,s,l){if(!a&&
e.type==="undirected")throw new ee(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new K(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ne(s))throw new K(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new ee(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to \
false.`);let u=e._nodes.get(i),d=e._nodes.get(o),f,p;if(!t&&(f=e._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==i))throw new ee(`Graph.${n}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);p=f}if(!p&&!e.multi&&u&&(p=a?u.undirected[o]:u.out[o]),p){let b=[p.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=p.attributes;p.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:p.key,attributes:p.attributes})}else Me(p.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:p.key,attributes:p.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let g={key:null,undirected:a,source:i,target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=
""+r,e._edges.has(r))throw new ee(`Graph.${n}: the "${r}" edge already exists in the graph.`);let m=!1,y=!1;u||(u=Du(e,i,{}),m=!0,i===o&&(d=u,y=!0)),d||(d=Du(e,o,{}),y=!0),f=new Jn(a,r,u,d,s),e._edges.set(r,f);let v=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,v&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,v&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,g.key=r,e.emit("edgeAdded",g),[r,!0,m,y]}function Yn(e,n){e._edges.delete(n.key);let{source:t,target:a,attributes:r}=n,i=n.undirected,o=t===a;i?(t.undirectedDegree--,a.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,a.inDegree--,o&&(t.directedLoops--,e._directedSelfLoopCount--)),
e.multi?n.detachMulti():n.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:r,source:t.key,target:a.key,undirected:i})}var ue=class e extends Mu.EventEmitter{constructor(n){if(super(),n=Me({},vb,n),typeof n.multi!="boolean")throw new K(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!mb.has(n.type))throw new K(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new K(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?Iu:n.type==="directed"?Nu:Fu;st(this,"NodeDataClass",t);let a="geid_"+pb()+"_",r=0,i=()=>{let o;do o=a+r++;while(this.
_edges.has(o));return o};st(this,"_attributes",{}),st(this,"_nodes",new Map),st(this,"_edges",new Map),st(this,"_directedSize",0),st(this,"_undirectedSize",0),st(this,"_directedSelfLoopCount",0),st(this,"_undirectedSelfLoopCount",0),st(this,"_edgeKeyGenerator",i),st(this,"_options",n),Lu.forEach(o=>st(this,o,this[o])),bt(this,"order",()=>this._nodes.size),bt(this,"size",()=>this._edges.size),bt(this,"directedSize",()=>this._directedSize),bt(this,"undirectedSize",()=>this._undirectedSize),bt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),bt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),bt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),bt(this,"multi",this._options.multi),bt(this,"type",this._options.type),bt(this,"allow\
SelfLoops",this._options.allowSelfLoops),bt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+n,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.out.hasOwnProperty(t):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+n,r=this._edges.get(
a);return!!r&&r.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.undirected.hasOwnProperty(t):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let a=""+n;return this._edges.has(a)}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?typeof a.out<"u"&&a.out.hasOwnProperty(t)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(t):!1}throw new K(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="un\
directed")return;if(n=""+n,t=""+t,this.multi)throw new ee("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(n);if(!a)throw new j(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let r=a.out&&a.out[t]||void 0;if(r)return r.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new ee("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(n);if(!a)throw new j(`Graph.undire\
ctedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let r=a.undirected&&a.undirected[t]||void 0;if(r)return r.key}edge(n,t){if(this.multi)throw new ee("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.edge: could not find the "${t}" target node in the graph.`);let r=a.out&&a.out[t]||a.undirected&&a.undirected[t]||void 0;if(r)return r.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(
`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in||t in a.out}areOutNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.out}areInNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in a.undirected}areNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(
`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in a.in||t in a.out)||this.type!=="directed"&&t in a.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.in||this.type!=="directed"&&t in a.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.out||this.type!=="directed"&&t in a.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type===
"undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="\
undirected"&&(a+=t.inDegree),a}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.outDegree),a}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.degree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree),a}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)
throw new j(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in \
the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree,r+=t.directedLoops),a-r}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.outDegree,r+=t.directedLoops),a-r}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree,r+=t.directedLoops*
2),a-r}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let a=this._edges.get(t);if(!a)throw new j(`Graph.opposite: could not find the "${t}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(n===r)return i;if(n===i)return r;throw new j(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${r}, ${i}).`)}hasExtremity(n,t){n=""+n,t=""+t;let a=this.
_edges.get(n);if(!a)throw new j(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return a.source.key===t||a.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return bb(this,n,t).key}mergeNode(n,t){if(t&&!Ne(t))throw new K(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let a=this._nodes.get(n);return a?
(t&&(Me(a.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:a.attributes,data:t})),[n,!1]):(a=new this.NodeDataClass(n,t),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new K(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let a=this._nodes.get(n);if(a){if(t){let i=a.attributes;a.attributes=t(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:a.attributes})}return[n,!1]}let r=t?t({}):{};return a=new this.NodeDataClass(n,r),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:r}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.dropNode: could not find the "${n}" node in the graph.`);let a;if(this.
type!=="undirected"){for(let r in t.out){a=t.out[r];do Yn(this,a),a=a.next;while(a)}for(let r in t.in){a=t.in[r];do Yn(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in t.undirected){a=t.undirected[r];do Yn(this,a),a=a.next;while(a)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(t=lt(this,a,r,this.type),!t)throw new j(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new j(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return Yn(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new ee("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge\
 by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let a=lt(this,n,t,"directed");if(!a)throw new j(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Yn(this,a),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new ee("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropUndirectedEdge: cannot use a {source,target} combo when drop\
ping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=lt(this,n,t,"undirected");if(!a)throw new j(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Yn(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){
if(typeof t!="function")throw new K("Graph.updateAttribute: updater should be a function.");let a=this._attributes[n];return this._attributes[n]=t(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Ne(n))throw new K("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Ne(n))throw new K("Graph.mergeAttributes: provided attributes are not a plain object.");return Me(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,
data:n}),this}updateAttributes(n){if(typeof n!="function")throw new K("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new K("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!Ru(t))throw new K("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new K("Graph.updateEachEdgeAttributes: expec\
ting an updater function.");if(t&&!Ru(t))throw new K("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new K("Graph.forEachAdjacencyEntry: expecting a callback.");Kr(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new K("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Kr(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new K("Graph.forEachAssymetricA\
djacencyEntry: expecting a callback.");Kr(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new K("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Kr(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new K("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)r=a.value,n(r.key,r.attributes)}findNode(n){if(typeof n!="function")throw new K("Graph.findNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,n(r.key,r.attributes))return r.key}mapNodes(n){if(typeof n!="function")throw new K("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),a,r,i=new Array(this.
order),o=0;for(;a=t.next(),a.done!==!0;)r=a.value,i[o++]=n(r.key,r.attributes);return i}someNode(n){if(typeof n!="function")throw new K("Graph.someNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,n(r.key,r.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new K("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,!n(r.key,r.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new K("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),a,r,i=[];for(;a=t.next(),a.done!==!0;)r=a.value,n(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(n,t){if(typeof n!="function")throw new K("Graph.reduceNodes: expecting a call\
back.");if(arguments.length<2)throw new K("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=t,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=n(a,o.key,o.attributes);return a}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let a=t.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((r,i)=>{n[t++]=db(i,r)});let a=new Array(this._edges.size);return t=0,this._edges.forEach((r,i)=>{a[t++]=hb(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.
allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:a}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,c)=>{t?this.mergeNode(l,c):this.addNode(l,c)}),n.forEachEdge((l,c,u,d,f,p,g)=>{t?g?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):g?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Ne(n))throw new K("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Ne(n.attributes))throw new K("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let a,r,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new K("Graph.import: invalid nodes. Expecting an array.");
for(a=0,r=i.length;a<r;a++){o=i[a],fb(o);let{key:l,attributes:c}=o;t?this.mergeNode(l,c):this.addNode(l,c)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new K("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],gb(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,p;"key"in s?(p=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,p.call(this,s.key,c,u,d)):(p=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,p.call(this,c,u,d))}}return this}nullCopy(n){let t=new e(Me({},this._options,n));return t.replaceAttributes(Me({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this.
_nodes.forEach((a,r)=>{let i=Me({},a.attributes);a=new t.NodeDataClass(r,i),t._nodes.set(r,a)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new ee(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new ee("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new ee("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that do\
es not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,$u(t,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Me({},i.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});let t={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,t[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Lu.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);
return r.attributes=this._attributes,r.nodes=n,r.edges=t,st(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ue.prototype[Symbol.for("nodejs.util.inspect.custom")]=ue.prototype.inspect);yb.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),a=n==="add"?$u:xb;e.generateKey?ue.prototype[t]=function(r,i,o){return a(this,t,!0,(e.type||this.type)==="undirected",null,r,i,o,n==="update")}:ue.prototype[t]=function(r,i,o,s){return a(this,t,!1,(e.type||this.type)==="undirected",r,i,o,s,n==="update")}})});Rv(ue);Bv(ue);nb(ue);ub(ue);var Xr=class extends ue{constructor(n){let t=Me({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new K("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new K('Directed\
Graph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Yr=class extends ue{constructor(n){let t=Me({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new K("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new K('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Zr=class extends ue{constructor(n){let t=Me({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new K("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},Jr=class extends ue{constructor(n){let t=Me({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new K("MultiDirectedGraph.from: inconsistent indication that the graph should be simp\
le in given options!");if(t.type!=="directed")throw new K('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Qr=class extends ue{constructor(n){let t=Me({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new K("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new K('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function Qn(e){e.from=function(n,t){let a=Me({},n.options,t),r=new e(a);return r.import(n),r}}Qn(ue);Qn(Xr);Qn(Yr);Qn(Zr);Qn(Jr);Qn(Qr);ue.Graph=ue;ue.DirectedGraph=Xr;ue.UndirectedGraph=Yr;ue.MultiGraph=Zr;ue.MultiDirectedGraph=Jr;ue.MultiUndirectedGraph=Qr;ue.InvalidArgumentsGraphError=K;ue.NotFoundGraphError=
j;ue.UsageGraphError=ee;function ni(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function ai(e,n){if(e){if(typeof e=="string")return ni(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?ni(e,n):void 0}}function Sb(e){if(Array.isArray(e))return e}function kb(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(a=i.call(t)).done)&&(s.push(a.value),s.length!==n);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw r}}
return s}}function Tb(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,n){return Sb(e)||kb(e,n)||ai(e,n)||Tb()}function U(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=ai(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function Xe(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function za(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function us(e,n){var t=Math.sin(n),a=Math.cos(n);return e[0]=a,e[1]=t,e[3]=-t,e[4]=a,e}function ds(e,n,t){return e[6]=n,e[7]=t,e}function Bt(e,n){var t=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=n[0],f=n[1],p=n[2],g=n[3],m=n[4],y=n[5],v=n[6],b=n[7],x=n[8];return e[0]=d*t+f*i+p*l,e[1]=d*a+f*o+p*c,e[2]=d*r+f*s+p*u,e[3]=g*t+m*i+y*l,e[4]=g*a+m*o+y*c,e[5]=g*r+m*s+y*u,e[6]=v*t+b*i+x*l,e[7]=
v*a+b*o+x*c,e[8]=v*r+b*s+x*u,e}function ri(e,n){var t=Math.cos(n),a=Math.sin(n);return{x:t*e.x+a*e.y,y:-a*e.x+t*e.y}}function bn(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=n.x,u=n.y;return{x:c*a+u*i+s*t,y:c*r+u*o+l*t}}function Wu(e,n){var t=e.height/e.width,a=n.height/n.width;return t<1&&a>1||t>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/t,t))}function $t(e,n,t,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=n.width,u=n.height,d=Xe(),f=Math.min(c,u)-2*a,p=Wu(n,t);return r?(Bt(d,ds(Xe(),s,l)),Bt(d,za(Xe(),o)),Bt(d,us(Xe(),i)),Bt(d,za(Xe(),c/f/2/p,u/f/2/p))):(Bt(d,za(Xe(),2*(f/c)*p,2*(f/u)*p)),Bt(d,us(Xe(),-i)),Bt(d,za(Xe(),1/o)),Bt(d,ds(Xe(),-s,-l))),d}function hs(e,n,t){var a=bn(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),
r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/t.width}function ii(e,n,t,a,r){var i=Math.floor(n/r*a),o=Math.floor(e.drawingBufferHeight/r-t/r*a);return[i,o]}var ea={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"\
#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"\
#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",
wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Uu=new Int8Array(4),ti=new Int32Array(Uu.buffer,0,1),Hu=new Float32Array(Uu.buffer,
0,1),wb=/^\s*rgba?\s*\(/,_b=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Ga(e){var n=0,t=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in ea)return Ga(ea[i]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(wb.test(e)){var o=e.match(_b);o&&(n=+o[1],t=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:n,g:t,b:a,a:r}}function Oa(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=Ga(e),a=t.r,r=t.g,i=t.b,o=t.a;return n?[a/255*o,r/255*
o,i/255*o,o]:[a/255,r/255,i/255,o]}var ta={};for(Fa in ea)ta[Fa]=Ye(ea[Fa]),ta[ea[Fa]]=ta[Fa];var Fa;function ju(e,n,t,a,r){return ti[0]=a<<24|t<<16|n<<8|e,r&&(ti[0]=ti[0]&4278190079),Hu[0]}function Ye(e){if(e=e.toLowerCase(),typeof ta[e]<"u")return ta[e];var n=Ga(e),t=n.r,a=n.g,r=n.b,i=n.a;i=i*255|0;var o=ju(t,a,r,i,!0);return ta[e]=o,o}function Wt(e,n){Hu[0]=Ye(e);var t=ti[0];n&&(t=t|16777216);var a=t&255,r=t>>8&255,i=t>>16&255,o=t>>24&255;return[a,r,i,o]}function xn(e){var n=e>>>8&255,t=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|t<<8|n)>>>0}function oi(e,n,t,a){return(t<<24|n<<16|e<<8|a)>>>0}function fs(e,n,t,a,r,i){var o=ii(e,t,a,r,i),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],
p=d[1],g=d[2],m=d[3];return[f,p,g,m]}function gs(e){var n=Ga(e),t=n.r,a=n.g,r=n.b,i=n.a,o=(t/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function Eb(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Ku(e){var n=Eb(e,"string");return typeof n=="symbol"?n:n+""}function M(e,n,t){return(n=Ku(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Vu(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,a)}return t}function H(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Vu(Object(
t),!0).forEach(function(a){M(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Vu(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function ie(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function qu(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Ku(a.key),a)}}function oe(e,n,t){return n&&qu(e.prototype,n),t&&qu(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Sn(e){return Sn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Sn(e)}function Xu(){try{var e=!Boolean.prototype.
valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Xu=function(){return!!e})()}function Ab(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Cb(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ab(e)}function Se(e,n,t){return n=Sn(n),Cb(e,Xu()?Reflect.construct(n,t||[],Sn(e).constructor):n.apply(e,t))}function ps(e,n){return ps=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},ps(e,n)}function ke(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{
value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&ps(e,n)}function Rb(e){if(Array.isArray(e))return ni(e)}function Lb(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Db(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e){return Rb(e)||Lb(e)||ai(e)||Db()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},re(e)}function xt(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Yt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Ba(e){var n,t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,r=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!xt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(gs(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function $a(e,n){if(typeof e=="string"){var t=Oa(e).map(function(c){return c.toFixed(6)}),a=se(t,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Zt(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var a=$a(n,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function Wa(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function Ua(e){var n=e??{},t=n.segments,a=t===void 0?32:t,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var td=Ve(Xt());function Yu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function Zu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Ha={shapes:[Yt()],variables:{},layers:[Ba()],label:{},backdrop:{},labelAttachments:{}},na={paths:[Wa(),Ua()],extremities:[],variables:{},layers:[Zt()],defaultHead:"none",defaultTail:"none",label:{}},si=["nodes","topNodes"],li=["edges","topEdges"],ci=[].concat(li,si),Ju={nodes:Ha,edges:na,depthLayers:J(ci)};var Mb=function(n){return n},Pb=function(n){return n*n},Ib=function(n){return n*(2-n)},Nb=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},Fb=function(n){return n*n*n},zb=function(n){return--n*n*n+1},Gb=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},Ob=function(n){return n===0?0:Math.pow(2,10*(n-1))},Bb=function(n){return n===1?1:1-Math.pow(2,-10*n)},$b=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},ms={linear:Mb,quadraticIn:Pb,quadraticOut:Ib,quadraticInOut:Nb,cubicIn:Fb,cubicOut:zb,cubicInOut:Gb,exponentialIn:Ob,exponentialOut:Bb,exponentialInOut:$b};function ui(e){return e?typeof e=="function"?e:ms[e]:ms.linear}function vs(e){return re(e)==="object"&&e!==null&&"attribute"in e}function nd(e){return typeof e=="function"}function ad(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function rd(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function id(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Wb={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Ub={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Hb={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function od(e){return H(H({},Wb),e)}function sd(e){return H(H({},Ub),e)}function bs(e){return H(H({},Hb),e)}var jb={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"i\
sHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Vb={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var hi={nodes:H(H({},jb),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:H(H({},Vb),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function qb(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function Kb(e){return"dict"in e}function fi(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),r=a[0],i=a[1];return n[r]===i}):!1}function Xb(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function Yb(e,n,t){var a,r,i,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var p=ui(e.easing);f=p(f);
var g=(i=e.min)!==null&&i!==void 0?i:0,m=(o=e.max)!==null&&o!==void 0?o:1;return g+f*(m-g)}function Zb(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var a=String(t);return a in e.dict?e.dict[a]:e.defaultValue}function Jb(e,n,t){return Kb(e)?Zb(e,n):qb(e)?Yb(e,n):Xb(e,n)}function ld(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),r=a[0],i=a[1];return n[r]===i}):!1}function di(e,n,t,a,r,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(ad(e)){var o=e.when(n,t,a,r)?e.then:e.else;return o===void 0?i:di(o,n,t,a,r,i)}if(rd(e)){var s=fi(e.whenState,t)?e.then:e.else;return s===void 0?i:di(s,n,t,a,r,i)}if(id(e)){var l=ld(e.whenData,n)?e.then:
e.else;return l===void 0?i:di(l,n,t,a,r,i)}if(nd(e)){var c=e(n,t,a,r);return c??i}if(vs(e)){var u=Jb(e,n);return u??i}return e}function St(e){if(e==null)return"static";if(ad(e))return"graph-state";if(rd(e)){var n=St(e.then),t=e.else!==void 0?St(e.else):"static";return ct("item-state",ct(n,t))}if(id(e)){var a=St(e.then),r=e.else!==void 0?St(e.else):"static";return ct(a,r)}return nd(e)?"graph-state":(vs(e),"static")}function ct(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function xs(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",a=null,r=null,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.
values(l);c<u.length;c++)for(var d=u[c],f=0,p=Object.values(d);f<p.length;f++){var g=p[f];t=ct(t,St(g))}else if("matchState"in s&&"cases"in s){t=ct(t,"item-state");for(var m=s.cases,y=0,v=Object.values(m);y<v.length;y++)for(var b=v[y],x=0,k=Object.values(b);x<k.length;x++){var S=k[x];t=ct(t,St(S))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=ct(t,"item-state");var T=s.then;if(T&&re(T)==="object")for(var _=0,E=Object.values(T);_<E.length;_++){var w=E[_];t=ct(t,St(w))}var C=s.else;if(C&&re(C)==="object")for(var P=0,A=Object.values(C);P<A.length;P++){var D=A[P];t=ct(t,St(D))}}else if("whenData"in s){var L=s.then;if(L&&re(L)==="object")for(var I=0,O=Object.values(L);I<O.length;I++){var F=O[I];t=ct(t,St(F))}var z=s.else;if(z&&re(z)==="object")for(var G=0,W=Object.values(
z);G<W.length;G++){var X=W[G];t=ct(t,St(X))}}else for(var q=0,ae=Object.entries(s);q<ae.length;q++){var Q=se(ae[q],2),ne=Q[0],vt=Q[1];if(!ks.has(ne)&&(t=ct(t,St(vt)),(ne==="x"||ne==="y")&&vs(vt))){var je=vt.attribute;ne==="x"&&!a&&(a=je),ne==="y"&&!r&&(r=je)}}}}catch(zt){i.e(zt)}finally{i.f()}return{dependency:t,xAttribute:a,yAttribute:r}}var Ut={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transpar\
ent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Ss={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},ks=new Set(["when","whenState","whenData","then","else"]),Qu=Object.keys(Ut),Qb=Object.values(Ut),ed=Object.keys(Ss),e0=Object.values(Ss);function aa(e,n,t,a,r,i,o){for(var s in n){var l;if(!ks.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=di(n[s],t,a,r,i,c)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function cd(e,n,t,a,r,i,o){var s=U(n),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in
c&&"cases"in c){var u,d=String((u=t[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&aa(e,f[d],t,a,r,i,o)}else if("matchState"in c&&"cases"in c){var p,g=String((p=a[c.matchState])!==null&&p!==void 0?p:""),m=c.cases;g in m&&aa(e,m[g],t,a,r,i,o)}else if("when"in c&&"then"in c){var y=c.when;if(!y(t,a,r,i))continue;aa(e,c.then,t,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!fi(c.whenState,a))continue;aa(e,c.then,t,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!ld(c.whenData,t))continue;aa(e,c.then,t,a,r,i,o)}else aa(e,c,t,a,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Ts(e,n,t,a,r,i){for(var o=i||{},s=o,l=0,c=Qu.length;l<c;l++)s[Qu[l]]=Qb[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,p,g;return s.x=
(u=n.x)!==null&&u!==void 0?u:0,s.y=(d=n.y)!==null&&d!==void 0?d:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(p=n.color)!==null&&p!==void 0?p:"#666",o.label=(g=n.label)!==null&&g!==void 0?g:"",o}var m=Array.isArray(e)?e:[e];return cd(s,m,n,t,a,r,Ut),o}function ws(e,n,t,a,r,i){for(var o=i||{},s=o,l=0,c=ed.length;l<c;l++)s[ed[l]]=e0[l];if(!e){var u,d,f;return o.size=(u=n.size)!==null&&u!==void 0?u:1,o.color=(d=n.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var p=Array.isArray(e)?e:[e];return cd(s,p,n,t,a,r,Ss),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function t0(e,n,t){var a,r;if(e==null)return t;if(typeof e=="function")return(a=e(n))!==null&&a!==void 0?a:t;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(n),l=s?o.then:o.else;
return l===void 0?t:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:t:l??t}if(re(e)==="object"&&"whenState"in e){var c,u=e,d=fi(u.whenState,n),f=d?u.then:u.else;return f===void 0?t:typeof f=="function"?(c=f(n))!==null&&c!==void 0?c:t:f??t}return(r=e)!==null&&r!==void 0?r:t}function _s(e,n){var t={};if(!e)return t;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&re(l)==="object"&&ys(t,l,n)}else if("whenState"in o&&"then"in o){var c=fi(o.whenState,n),u=c?o.then:o.else;u&&re(u)==="object"&&ys(t,u,n)}else ys(t,o,n)}}catch(d){r.e(d)}finally{r.f()}return t}function ys(e,n,t){for(var a=0,r=Object.entries(n);a<r.length;a++){var i=se(r[a],2),o=i[0],s=i[1];ks.has(o)||(e[o]=t0(s,t))}}var gi=(function(e){
function n(){var t;return ie(this,n),t=Se(this,n),t.rawEmitter=t,t}return ke(n,e),oe(n)})(td.EventEmitter);var ud=Ju;function Es(e,n){var t=n.size;if(t!==0){var a=e.length;e.length+=t;var r=0;n.forEach(function(i){e[a+r]=i,r++})}}function dd(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var a=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];a&&Object.assign(e,a)}return e}function ra(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function hd(e,n){var t=e,a=n;for(var r in t)if(Object.prototype.hasOwnProperty.call(t,r)&&t[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==t[i])return!1;return!0}function kn(e,n,t){t?e.add(n):e.delete(n)}var gd=Ve(Tn());var pd={easing:"quadraticInOut",duration:150};function Jt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function As(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function pi(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function Cs(e,n,t){var a=e[n];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(t<i.offset||t>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function Rs(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var a=e[n],r=a.length,i=0;i<a.length;i++)if(t<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===t,c=s&&t+1===s.offset;
l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:t,count:1})}function md(e){if(!(0,gd.default)(e))throw new Error("Sigma: invalid graph instance.")}function mi(e){var n=se(e.x,2),t=n[0],a=n[1],r=se(e.y,2),i=r[0],o=r[1],s=Math.max(a-t,o-i),l=(a+t)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var yi={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,
labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function vi(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error(
"Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function yd(e){return dd({},yi,e)}var n0=new Set(["italic","oblique"]),a0=new Set(["bold","bolder","lighter"]);function bi(e){for(var n="normal",t="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(n0.has(s))t=s,i=o+1;else if(a0.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:n,style:t}}function ia(e,n,t){var a=document.createElement(e);if(n)for(var r in n)a.style[r]=n[r];if(t)for(var i in t)a.setAttribute(i,t[i]);return a}function ja(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var wd=Ve(Xt());function r0(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function _i(e){var n=0;return e.forEach(function(t){return n+=r0(t)}),n}function _d(e,n,t){var a=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,r=n.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(r,t),n.compileShader(r);var i=n.getShaderParameter(r,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(r);throw n.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return r}function Ai(e,n){return _d("VERTEX",e,n)}function Ci(e,n){return _d("FRAGMENT",e,n)}function Ri(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=n.length;a<r;a++)e.attachShader(t,n[a]);e.linkProgram(t);var i=e.getProgramParameter(t,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function Ls(e){var n=e.gl,t=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;n.deleteShader(r),n.deleteShader(i),n.deleteProgram(a),n.deleteBuffer(t)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var Ei=new Map,Ed=new Map,i0=0;function Is(e,n){var t,a=(t=e.variables)===null||t===void 0||(t=t[n.source||
n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,r=typeof a=="number"?a:typeof n.defaultValue=="number"?n.defaultValue:0;return le(r)}function Ya(e,n,t){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,t].concat(J(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),J(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function o0(e){var n,t=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){
var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Is(e,o))}),i=[].concat(J(a),J(r));return i.length>0&&(t+="#"+i.join("#")),t}function Ad(e){var n=o0(e);if(!Ei.has(n)){var t={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(t[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}Ei.set(n,{shape:e,uniformValues:t,slug:n}),Ed.set(n,i0++)}return n}function sa(e){var n;return(n=Ed.get(e))!==null&&n!==void 0?n:-1}function Cd(e){var n=[],t=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(t.has("rotate2D")?l=l.replace(r,""):t.add("rotate2D")),n.push(l)}}}catch(c){i.e(c)}finally{i.f()}return n.join(`
`)}function Rd(){return Cd(Array.from(Ei.values()).map(function(e){return e.shape}))}function Ld(e){var n=Array.from(Ei.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(a,r){var i=se(a,2),o=i[0],s=i[1].shape,l=Ya(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Is(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Li(e){return Cd(e)}function la(e){return J(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Dd(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(d){return Ya(d,"uv","size")},a=function(d){var f,p;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((p=d.inradiusFactor)!==null&&p!==void 0?p:1)};if(e.length===1){var r=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(r),`;
  context.inradiusFactor = `).concat(a(r),`;
}
`)}var i=e.map(function(u,d){return"    case ".concat(d,": // ").concat(u.name,`
      context.sdf = `).concat(t(u),`;
      context.inradiusFactor = `).concat(a(u),`;
      break;`)}).join(`
`),o=e[0],s="",l="shapeId";if(n&&n.length>1){var c=n.map(function(u,d){return"    case ".concat(u,": return ").concat(d,"; // ").concat(e[d].name)}).join(`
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
      context.sdf = `).concat(t(o),`;
      context.inradiusFactor = `).concat(a(o),`;
  }
}
`)}var _n={right:0,left:1,above:2,below:3,over:4},En=5,Di=3,Ns=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,ca=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Fs=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Md=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Pd=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Id=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Nd=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,zs=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Mi=2,Ct=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Mi,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),tn=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Mi,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Fd=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Mi,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),An=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function zd(e,n){var t=function(o){return Ya(o,"uv","size")};if(e.length===1)return{code:vd(t(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(vd("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function vd(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function s0(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=Sn(e))!==null;);return e}function Ds(){return Ds=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var a=s0(e,n);if(a){var r=Object.getOwnPropertyDescriptor(a,n);return r.get?r.get.call(arguments.length<3?e:t):r.value}},Ds.apply(null,arguments)}function Pe(e,n,t,a){var r=Ds(Sn(1&a?e.prototype:e),n,t);return 2&a&&typeof r=="function"?function(i){return r.apply(t,i)}:r}var l0=1024,c0=1.5,Gd=-1,Za=(function(){function e(n,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:l0;ie(this,e),M(this,"texture",null),M(this,"dirty",!1),M(this,"dirtyRangeStart",1/0),M(this,"dirtyRangeEnd",-1),M(this,"indexMap",new Map),M(this,"freeIndices",[]),M(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),
this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(t){var a=t*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(t*c0)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var a=this.indexMap.get(t);if(a!==void 0)return a;var r;return this.freeIndices.
length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(t,r),r}},{key:"free",value:function(t){var a=this.indexMap.get(t);if(a!==void 0){this.indexMap.delete(t),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(t){var a;return(a=this.indexMap.get(t))!==null&&a!==void 0?a:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,a=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.
TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),f=Math.min(i,u);if(d<f){var p=d-c,g=f-d,m=this.data.subarray(d*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,p,l,g,1,t.RGBA,t.FLOAT,m)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){
return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function ut(e){
var n={},t={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in n||(n[u]=a,t[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:n,specs:t}}var Pi=(function(e){function n(t,a,r){var i;return ie(this,n),i=Se(this,n,[t,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return ke(n,e),oe(n,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&
this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(Za);function Ii(e,n,t){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=n.offsets[u];if(d!==void 0){var f=t?.get(i);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(p){s.e(p)}finally{s.f()}}return a}function Ni(e,n,t,a,r,i){t.fill(0);for(var o=0,s=e.length;o<s;o++){
var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(n,l.sourceKey),u===null&&(u=n[l.sourceKey])}else u=n[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,p=Wt(f),g=se(p,4),m=g[0],y=g[1],v=g[2],b=g[3];t[c]=m/255,t[c+1]=y/255,t[c+2]=v/255,t[c+3]=b/255}else if(l.size===1)t[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var k=0;k<l.size;k++){var S;t[c+k]=(S=x[k])!==null&&S!==void 0?S:0}}}}var xi=["r","g","b","a"];function oa(e,n){var t=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,c=n.textureWidthUniform,u=n.textureSamplerUniform,
d=n.outputPrefix,f=d===void 0?"v_":d,p=[];p.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),p.push("");for(var g=0;g<r;g++)p.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(c,");")),p.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(g,", 0);"));p.push("");for(var m=[],y=function(){var k=b[v],S=a[k],T=t[k],_=Math.floor(T/4),E=T%4,w="".concat(s,"Texel").concat(_),C="".concat(s,"Texel").concat(_+1),P="".concat(s,"Fetched_").concat(k);if(S.size===1)p.push("  float ".concat(P," = ").concat(w,".").concat(xi[E],";"));else if(S.size===4&&E===0)p.push("  vec4 ".concat(P," = ").concat(w,";"));else{var A=E+S.size;if(A<=4){var D="v\
ec".concat(S.size),L=xi.slice(E,A).join("");p.push("  ".concat(D," ").concat(P," = ").concat(w,".").concat(L,";"))}else{var I=S.size===4?"vec4":"vec".concat(S.size),O=xi.slice(E).map(function(G){return"".concat(w,".").concat(G)}),F=xi.slice(0,A-4).map(function(G){return"".concat(C,".").concat(G)}),z=[].concat(J(O),J(F)).join(", ");p.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(z,");"))}}m.push("  ".concat(f).concat(k," = ").concat(P,";"))},v=0,b=o;v<b.length;v++)y();return{fetchCode:p.join(`
`),varyingAssignments:m.join(`
`)}}function Gs(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var u0=M(M(M(M(M(M(M(M({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function Si(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var nn=(function(){function e(n,t,a){ie(this,e),M(this,"floats",new Float32Array),M(this,"ints",new Uint32Array),M(this,"constantArray",new Float32Array),M(this,"capacity",0),M(this,"verticesCount",0),M(this,"bufferGeneration",0),M(this,"uploadedGeneration",new Map),M(this,"constantBufferGeneration",0),M(this,"uploadedConstantGeneration",new Map),M(this,"renderOffset",0),M(this,"renderCount",-1),M(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),M(this,"shadersLogged",!1),M(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRI\
BUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=_i(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",n,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,Si(r.VERTEX_SHADER_SOURCE),Si(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=_i(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<
this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){Ls(this.normalProgram),this.pickProgram&&Ls(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Ai(a,r),c=Ci(a,i),u=Ri(a,[l,c]),d={};this.UNIFORMS.forEach(function(g){var m=a.getUniformLocation(
u,g);m&&(d[g]=m)});var f={};this.ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)});var p;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)}),p=a.createBuffer(),p===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:p||{},uniformLocations:d,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(t){var a=this,r=0,i=t.gl,o=t.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,t,r,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){
var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,t,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.
bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,t,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t)})}},{key:"bindAttribute",value:function(t,a,r,i){var o=u0[t.type];if(typeof o!=
"number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=a.attributeLocations[t.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:_i(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,a,r){var i=a.attributeLocations[t.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?
this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,a){var r;Gs(a.gl,(r=a.uniformLocations[t.name])!==null&&r!==void 0?r:null,t)}},{key:"renderProgram",value:function(t,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(t,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(t,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=
!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:Si(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:Si(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),
o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,o):i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),an=2,Ja=7,Od={below:0,above:1,left:2,right:3};function d0(){var e=`#version 300 es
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

`.concat(Ct,`
`).concat(tn,`
`).concat(An,`
`).concat(zs,`
`).concat(ca,`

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
  float gap = `).concat(an.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var h0=`#version 300 es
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
`;function f0(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:En,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=d0(),d=h0,f=(function(p){function g(){var m;ie(this,g);for(var y=arguments.length,v=new Array(y),b=0;b<y;b++)v[b]=arguments[b];return m=Se(this,g,[].concat(v)),M(m,"totalCount",0),M(m,"bufferCapacity",0),m}return ke(g,p),oe(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTex\
ture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(y,v){var b=this.floats,x=y*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,
b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(y,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,y.matrix),b.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,y.sizeRatio),b.uniform1f(x.u_correctionRatio,y.correctionRatio),b.uniform1f(x.u_cameraAngle,y.cameraAngle),b.uniform1f(x.u_pixelRatio,y.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),b.uniform1i(
x.u_atlasTexture,Ja)}},{key:"reallocateAttachments",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(y,0,this.VERTICES,this.totalCount)}}])})(nn);return M(f,"labelMargin",l),new f(e,n,t)}var Qt=5;function Fi(e,n){return[].concat(J(n),J(e.map(function(t){var a;return{attributes:(a=t.attributes)!==null&&a!==void 0?a:[]}})))}function ua(e,n){var t=ut(Fi(e,n)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},i={},
o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=t.offsets[l],i[l]=t.specs[l]}}catch(c){o.e(c)}finally{o.f()}return H(H({},t),{},{offsets:r,specs:i})}function Bd(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(p){return p.uniforms}).filter(function(p){return t.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=n.flatMap(function(p){return p.uniforms}).filter(function(p){return t.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),o=Fi(e,n),s=new Set,l=o.flatMap(function(p){return p.attributes}).filter(function(p){var g=p.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(p){var g=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"out ".concat(m," v_").concat(g,";")}).join(`
`),c=oa(ut(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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
`).concat(Ct,`
`).concat(tn,`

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
`);return f}function $d(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=n.map(function(g,m){var y="layer_".concat(g.name),v=[].concat(J(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),J(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(m+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(y,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=n.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),c=new Set,u=Fi(e,n).flatMap(function(g){return g.attributes}).filter(function(g){var m=g.name.replace(/^a_/,"");return c.has(m)?!1:(c.add(m),!0)}).map(function(g){var m=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"in ".concat(y," v_").concat(m,";")}).join(`
`),d=Li(e),f=Dd(e,t),p=`#version 300 es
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
`).concat(n.map(function(g){return g.glsl}).join(`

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
`);return p}function Wd(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return t.add(r.name)})}),n.forEach(function(a){a.uniforms.forEach(function(r){return t.add(r.name)})}),Array.from(t)}function Ud(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,a=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:a}]}function Ms(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:Bd(
n,t),fragmentShader:$d(n,t,a,i),uniforms:Wd(n,t),attributes:Ud()}}function Hd(e,n,t){var a=ua(e,n),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(t," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function jd(e){var n,t,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=oa(ua(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(c,u){var d,f=i?i[u]:u;return"    case ".concat(f,": inradiusFactor = ").concat(le((d=c.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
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
`.concat(Hd(a,r,"out"),`

`).concat(Ct,`
`).concat(tn,`
`).concat(An,`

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

  `).concat(Ns,`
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
`);return l}function Vd(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,r=Li(n),i=la(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(p){return Ya(p,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,p){var g=a?a[p]:p;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),c=o(n[0]);s=`float nodeSdfNormalized;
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
`.concat(Hd(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Md,`
`).concat(Pd,`
`).concat(Id,`
`).concat(Nd,`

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
`);return d}function qd(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(la(e)),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.includes(r.name)||n.push(r.name)}}catch(i){t.e(i)}finally{t.f()}return n}function Kd(e){return{vertexShader:jd(e),fragmentShader:Vd(e),uniforms:qd(e.shapes)}}function Xd(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provide\
d in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,p=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:c,shapeGlobalIds:d},m=Kd(g),y=(function(v){function b(){var x;ie(this,b);for(var k=arguments.length,S=new Array(k),T=0;T<k;T++)S[T]=arguments[T];return x=Se(this,b,[].concat(S)),M(x,"totalBackdropCount",0),M(x,"bufferCapacity",0),x}return ke(b,v),oe(b,[{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,S=k.FLOAT,T=k.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:m.vertexShader,FRAGMENT_SHADER_SOURCE:m.fragmentShader,METHOD:T,UNIFORMS:m.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positio\
nMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(k,S){var T=this.floats,_=this.STRIDE,E=k*_;T[E++]=S.nodeIndex,T[E++]=S.labelWidth,T[E++]=S.labelHeight,T[E++]=S.textHeight,T[E++]=_n[S.position],T[E++]=S.labelAngle,T[E++]=S.backdropColor[0],T[E++]=S.backdropColor[1],T[E++]=S.backdropColor[2],T[E++]=S.backdropColor[3],T[E++]=S.backdropShadowColor[0],T[E++]=
S.backdropShadowColor[1],T[E++]=S.backdropShadowColor[2],T[E++]=S.backdropShadowColor[3],T[E++]=S.backdropShadowBlur,T[E++]=S.backdropPadding,T[E++]=S.backdropBorderColor[0],T[E++]=S.backdropBorderColor[1],T[E++]=S.backdropBorderColor[2],T[E++]=S.backdropBorderColor[3],T[E++]=S.backdropBorderWidth,T[E++]=S.backdropCornerRadius,T[E++]=S.backdropLabelPadding,T[E++]=S.backdropArea,T[E++]=S.labelBoxOffset[0],T[E++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(k,S){var T=S.gl,_=S.uniformLocations;T.uniformMatrix3fv(_.u_matrix,!1,k.matrix),T.uniform1f(_.u_sizeRatio,k.sizeRatio),T.uniform1f(_.u_correctionRatio,k.correctionRatio),T.uniform1f(_.u_cameraAngle,k.cameraAngle),T.uniform2f(_.u_resolution,k.width*k.pixelRatio,k.height*k.pixelRatio),T.uniform1f(_.u_pixelRatio,k.pixelRatio),T.uniform1f(
_.u_labelMargin,b.labelMargin),T.uniform1f(_.u_zoomLabelSizeRatio,1/p(k.zoomRatio)),T.uniform1f(_.u_labelPixelSnapping,k.labelPixelSnapping),T.uniform1i(_.u_nodeDataTexture,k.nodeDataTextureUnit),T.uniform1i(_.u_nodeDataTextureWidth,k.nodeDataTextureWidth),T.uniform1i(_.u_nodeFrameTexture,k.nodeFrameTextureUnit),T.uniform1i(_.u_nodeFrameTextureWidth,k.nodeFrameTextureWidth);var E=u();_.u_layerAttributeTexture&&E&&(E.bind(Qt),T.uniform1i(_.u_layerAttributeTexture,Qt),T.uniform1i(_.u_layerAttributeTextureWidth,E.getTextureWidth()),T.uniform1i(_.u_layerAttributeTexelsPerNode,E.getTexelsPerItem()));var w=U(la(l)),C;try{for(w.s();!(C=w.n()).done;){var P=C.value;this.setTypedUniform(P,S)}}catch(A){w.e(A)}finally{w.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===
0}},{key:"drawWebGL",value:function(k,S){var T=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?T.drawArraysInstanced(k,0,this.VERTICES,this.totalBackdropCount):T.drawArrays(k,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(k){this.totalBackdropCount=k,k>this.bufferCapacity&&(this.bufferCapacity=Math.max(k,Math.ceil(this.bufferCapacity*1.5)||10),Pe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(nn);return M(y,"labelMargin",f),new y(e,n,t)}var Os=(function(e){function n(){var t;ie(this,n);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return t=Se(this,n,[].concat(r)),M(t,"totalCharacterCount",0),M(t,"bufferCapacity",0),t}return ke(n,e),oe(n,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,
s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Pe(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(nn);function g0(){var e=`#version 300 es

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

`.concat(Ct,`
`).concat(tn,`
`).concat(An,`
`).concat(zs,`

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

  `).concat(Ns,`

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
`);return e}var p0=`#version 300 es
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
`;function m0(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:En,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=g0(),d=(function(f){function p(){var g;ie(this,p);for(var m=arguments.length,y=new Array(m),v=0;v<m;v++)y[v]=arguments[v];return g=Se(this,p,[].concat(y)),M(g,"totalCount",0),M(g,"bufferCapacity",0),g}return ke(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:p0,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_node\
DataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_padding",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(m,y){var v=this.floats,b=this.ints,x=m*this.STRIDE;v[x++]=y.nodeIndex,b[x++]=y.id,v[x++]=y.color,v[x++]=y.labelWidth,v[x++]=y.labelHeight,v[x++]=y.textHeight,v[x++]=y.positionMode,v[x++]=y.labelAngle,v[x++]=y.padding}},{key:"setUnifo\
rms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_labelMargin,p.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/c(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,m.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth)}},{key:"hasN\
othingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(nn);return M(d,"labelMargin",l),new d(e,n,t)}var At={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Va=2,Ka=1e20;function y0(e,n,t,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.
textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function v0(e,n,t,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(n),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,p=Math.ceil(c),g=Math.ceil(d),m=Math.max(0,Math.min(o-t,Math.ceil(d)+Math.ceil(f))),y=Math.min(o-t,p+Math.ceil(u)),v=m+2*t,b=y+2*t,x=Math.max(v*b,0),k=new Uint8ClampedArray(x),S={data:k,width:v,height:b,glyphWidth:m,glyphHeight:y,glyphTop:p,glyphLeft:g,glyphAdvance:l};if(m===0||y===0)return S;var T=e.gridInner,_=e.gridOuter;i.clearRect(t,t,m,y),i.fillText(n,t+g,t+p);var E=i.getImageData(t,t,m,y);_.fill(Ka,0,x),T.fill(0,
0,x);for(var w=0;w<y;w++)for(var C=0;C<m;C++){var P=E.data[4*(w*m+C)+3]/255;if(P!==0){var A=(w+t)*v+C+t;if(P===1)_[A]=0,T[A]=Ka;else{var D=.5-P;_[A]=D>0?D*D:0,T[A]=D<0?D*D:0}}}bd(_,0,0,v,b,v,e.f,e.v,e.z),bd(T,t,t,m,y,v,e.f,e.v,e.z);for(var L=0;L<x;L++){var I=Math.sqrt(_[L])-Math.sqrt(T[L]);k[L]=Math.round(255-255*(I/a+r))}return S}function bd(e,n,t,a,r,i,o,s,l){for(var c=n;c<n+a;c++)xd(e,t*i+c,i,r,o,s,l);for(var u=t;u<t+r;u++)xd(e,u*i+n,1,a,o,s,l)}function xd(e,n,t,a,r,i,o){i[0]=0,o[0]=-Ka,o[1]=Ka,r[0]=e[n];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[n+s*t];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=Ka}for(var f=0,p=0;f<a;f++){for(;o[p+1]<f;)p++;var g=i[p],m=f-g;e[n+f*t]=r[g]+m*m}}var wn=(function(e){function n(){var t,a=arguments.length>0&&
arguments[0]!==void 0?arguments[0]:{};return ie(this,n),t=Se(this,n),M(t,"fonts",new Map),M(t,"textures",[]),M(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),M(t,"pendingGlyphs",[]),M(t,"debounceTimer",null),t.options=H(H({},At),a),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return ke(n,e),oe(n,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=y0(this.options.fontSize,
a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.
measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},
{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,p=this.fonts.get(d);if(!(!p||p.glyphs.has(f))){var g=String.fromCodePoint(f),m=v0(p.generator,g,i,o,s),y=m.width,v=m.height;this.cursor.x+y+Va>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Va,this.cursor.rowHeight=0),this.cursor.y+v+Va>r&&(this.finalizeCurrentTexture(),this.cursor=
{x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=m.data,x=new Uint8ClampedArray(y*v*4),k=0;k<b.length;k++){var S=k*4;x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=b[k]}var T=new ImageData(x,y,v);this.ctx.putImageData(T,this.cursor.x,this.cursor.y);var _={charCode:f,width:m.glyphWidth,height:m.glyphHeight,bearingX:-m.glyphLeft-i,bearingY:m.glyphTop+i,advance:m.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:y,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};p.glyphs.set(f,_),this.cursor.x+=y+Va,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"fina\
lizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+Va),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(wd.EventEmitter);M(wn,"ATLAS_UPDATED_EVENT","atlasUpdated");var b0=At.fontSize;function Yd(){var e=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,n=`#version 300 es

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
const float ATLAS_FONT_SIZE = `.concat(le(b0),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Ct,`
`).concat(tn,`
`).concat(An,`
`).concat(Fs,`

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
`);return n}function Zd(){var e=`#version 300 es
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
`;return e}function Jd(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Qd(){return{vertexShader:Yd(),fragmentShader:Zd(),uniforms:Jd()}}function eh(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:En,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=Qd(),d=(function(f){function p(g,m,y){var v,b,x,k;if(ie(this,p),k=Se(this,p,[g,m,y]),M(k,"atlasTexture",null),M(k,"atlasNeedsUpdate",!1),M(k,"labelGlyphCache",new Map),k.atlasFontSize=At.fontSize*ja(),k.atlasManager=new wn({fontSize:k.atlasFontSize}),
k.gamma=.025,k.sdfBuffer=At.cutoff,k.atlasTexture=g.createTexture(),!k.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,k.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),k.atlasManager.on(wn.ATLAS_UPDATED_EVENT,function(){k.atlasNeedsUpdate=!0});var S={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return k.defaultFontKey=k.atlasManager.registerFont(
S),k}return ke(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_charOffset",size:2,type:y},{name:"a_charSize",size:2,type:y},{name:"a_texCoords",size:4,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_verticalCenter",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_labelAngle",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,
-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(m,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(m);return}var v=y.text,b=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],k=[],S=0,T=0,_=0,E=U(v),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=C.codePointAt(0);if(P===void 0){x.push(void 0),k.push(S);continue}var A=this.atlasManager.getGlyph(P,b);x.push(A),k.push(S),A&&(S+=A.advance,T=Math.max(T,A.bearingY),_=Math.max(_,A.atlasHeight-A.bearingY))}}catch(D){E.e(D)}finally{E.f()}this.labelGlyphCache.set(m,{glyphs:x,xOffsets:k,totalWidth:S,totalHeight:T+_,verticalCenterOffset:(T-_)/2})}},{key:"processCharacter",value:function(m,y,v,b){var x=this.floats,k=this.STRIDE,S=m*k,T=this.labelGlyphCache.get(y.parentKey);if(!T||!T.glyphs[b]){for(var _=0;_<
k;_++)x[S+_]=0;return}var E=T.glyphs[b],w=T.xOffsets[b],C=y.size/this.atlasFontSize,P=Ye(y.color),A=S;x[A++]=y.nodeIndex,x[A++]=(w+E.bearingX)*C,x[A++]=-E.bearingY*C,x[A++]=E.atlasWidth*C,x[A++]=E.atlasHeight*C,x[A++]=E.atlasX,x[A++]=E.atlasY,x[A++]=E.atlasWidth,x[A++]=E.atlasHeight,x[A++]=P,x[A++]=y.margin,x[A++]=_n[y.position],x[A++]=T.totalWidth*C,x[A++]=y.size,x[A++]=T.verticalCenterOffset*C,x[A++]=T.totalHeight*C,x[A++]=y.labelAngle}},{key:"processLabel",value:function(m,y,v){return this.prepareLabelGlyphs(m,v),Pe(p,"processLabel",this,3)([m,y,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var m=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var v=y[0];m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,
v.width,v.height,0,m.RGBA,m.UNSIGNED_BYTE,v.data),m.bindTexture(m.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,
m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/p.zoomToLabelSizeRatioFunction(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping)}},{key:"renderProgram",value:function(m,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Pe(p,"renderProgram",this,3)([m,y])}},{key:"registerFont",value:function(m){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont(
{family:m,weight:y,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(m,y,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,k=0,S=0,T=U(m),_;try{for(T.s();!(_=T.n()).done;){var E=_.value,w=E.codePointAt(0);if(w!==void 0){var C=this.atlasManager.getGlyph(w,b);C&&(x+=C.advance,k=Math.max(k,C.bearingY),S=Math.max(S,C.atlasHeight-C.bearingY))}}}catch(A){T.e(A)}finally{T.f()}var P=y/this.atlasFontSize;return{width:x*P,height:y,textHeight:(k+S)*P}}},{key:"ensureGlyphsReady",value:function(m,y){var v=y||this.defaultFontKey,b=U(m),x;try{for(b.s();!(x=b.n()).done;){var k=x.value;this.atlasManager.ensureGlyphs(k,v)}}catch(S){b.e(S)}finally{b.f()}this.
atlasManager.flush()}},{key:"kill",value:function(){var m=this.normalProgram.gl;this.atlasTexture&&(m.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(p,"kill",this,3)([])}}])})(Os);return M(d,"labelMargin",l),M(d,"zoomToLabelSizeRatioFunction",c),new d(e,n,t)}var x0=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function S0(e,n,t){var a=Li(e),r=la(e).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=zd(e,t),o=i.code,s=i.multiShape,l=ua(e,n),c=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),u=oa(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,p=`#version 300 es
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

`).concat(Ct,`
`).concat(tn,`
`).concat(a,`
`).concat(o,`
`).concat(Fs,`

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
`);return p}var Bs=(function(){function e(n,t){ie(this,e),M(this,"uniformLocations",{});var a=t.shapes,r=t.layers,i=t.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=la(a),this.hasAttributeData=Object.keys(ua(a,r).offsets).length>0,this.vertexShader=Ai(n,S0(a,r,i)),this.fragmentShader=Ci(n,x0),this.program=Ri(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(J(this.shapeUniforms.map(function(v){return v.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=n.getUniformLocation(
this.program,c)}}catch(v){s.e(v)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var p=se(f.value,2),g=p[0],m=p[1],y=n.getAttribLocation(this.program,g);y>=0&&(n.enableVertexAttribArray(y),n.vertexAttribPointer(y,1,n.FLOAT,!1,u,m))}}catch(v){d.e(v)}finally{d.f()}n.bindVertexArray(null)}return oe(e,[{key:"run",value:function(t,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(
l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Qt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Qt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Gs(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),
s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();M(Bs,"FLOATS_PER_POINT",3);function $s(e,n,t,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(_,E){var w=Ad(_);E===0&&(d=w),c[_.name]=E,u[E]=sa(w)});var f=J(a.layers),p=Ms({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),g=eh(e,null,t,{label:s}),m=Xd(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return T.getAttributeTexture()},label:s,shapeGlobalIds:l.length>
1?u:void 0}),y=m0(e,n,t,{label:s}),v=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?f0(e,null,t,{label:s}):null,b=new Bs(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),x=Fi(l,f),k=ut(x),S=(i=(function(_){function E(w,C,P){var A;ie(this,E),A=Se(this,E,[w,C,P]),M(A,"layerLifecycles",new Map),M(A,"layersNeedingRegeneration",new Set),M(A,"attrDescriptors",[]),A._pickingBuffer=C;var D=S.layerTextures.get(w);D||(D=new Pi(w,k),S.layerTextures.set(w,D)),A.layerAttributeTexture=D;var L=S.textureRefCounts.get(w)||0;S.textureRefCounts.set(w,L+1),A.packedAttributeData=new Float32Array(k.floatsPerItem),f.forEach(function(O,F){if(O.lifecycle){var z={gl:w,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(X){return w.getUniformLocation(A.normalProgram.program,
X)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(F)},requestRefresh:function(){P.refresh()}},G=O.lifecycle(z);A.layerLifecycles.set(F,G)}}),A.layerLifecycles.forEach(function(O){var F;(F=O.init)===null||F===void 0||F.call(O)});var I=new Map;return A.layerLifecycles.forEach(function(O,F){O.getAttributeData&&I.set(F,O)}),A.attrDescriptors=Ii(x,k,I),A}return ke(E,_),oe(E,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,P=C.FLOAT,A=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:A,UNIFORMS:p.uniforms,ATTRIBUTES:p.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;
if(this.layersNeedingRegeneration.size!==0){f=f.map(function(F,z){if(C.layersNeedingRegeneration.has(z)){var G=C.layerLifecycles.get(z);if(G!=null&&G.regenerate){var W=G.regenerate();return H(H({},W),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),p=Ms({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,A=this.normalProgram,D=A.program,L=A.buffer,I=A.vertexShader,O=A.fragmentShader;P.deleteProgram(D),P.deleteBuffer(L),P.deleteShader(I),P.deleteShader(O),this.normalProgram=this.getProgramInfo("normal",P,p.vertexShader,p.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){
this.layerAttributeTexture.upload()}},{key:"process",value:function(C,P,A,D){var L=P*this.STRIDE;if(A.visibility==="hidden"){for(var I=L+this.STRIDE;L<I;L++)this.floats[L]=0;this.floats[P*this.STRIDE]=Gd;return}this.processVisibleItem(xn(C),L,A,D)}},{key:"processVisibleItem",value:function(C,P,A,D){var L,I=this.floats,O=this.ints;if(I[P++]=D,O[P++]=C,I[P++]=(L=A.opacity)!==null&&L!==void 0?L:1,k.floatsPerItem!==0){var F=this.packedAttributeData;Ni(this.attrDescriptors,A,F,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(D,F)}}},{key:"setUniforms",value:function(C,P){var A=this,D=P.gl,L=P.uniformLocations;L.u_matrix&&D.uniformMatrix3fv(L.u_matrix,!1,C.matrix),L.u_sizeRatio&&D.uniform1f(L.u_sizeRatio,C.sizeRatio),L.u_correctionRatio&&D.uniform1f(L.u_correctionRatio,
C.correctionRatio),L.u_pickingPadding&&D.uniform1f(L.u_pickingPadding,C.nodePickingPadding),L.u_cameraAngle&&D.uniform1f(L.u_cameraAngle,C.cameraAngle),L.u_nodeDataTexture&&D.uniform1i(L.u_nodeDataTexture,C.nodeDataTextureUnit),L.u_nodeDataTextureWidth&&D.uniform1i(L.u_nodeDataTextureWidth,C.nodeDataTextureWidth),L.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Qt),D.uniform1i(L.u_layerAttributeTexture,Qt)),L.u_layerAttributeTextureWidth&&D.uniform1i(L.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),L.u_layerAttributeTexelsPerNode&&D.uniform1i(L.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})}),f.forEach(function(I){I.uniforms.forEach(function(O){
A.setTypedUniform(O,P)})})}},{key:"render",value:function(C,P,A){this.maybeRegenerateShaders(),Pe(E,"render",this,3)([C,P,A])}},{key:"renderProgram",value:function(C,P){var A=P.gl,D=P.program;A.useProgram(D),P===this.normalProgram&&this.layerLifecycles.forEach(function(L){var I;(I=L.beforeRender)===null||I===void 0||I.call(L)}),Pe(E,"renderProgram",this,3)([C,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var D;(D=A.kill)===null||D===void 0||D.call(A)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,P=(S.textureRefCounts.get(C)||1)-1;P<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(C),S.textureRefCounts.delete(C)):S.textureRefCounts.set(C,P),Pe(E,"kill",this,3)([])}}])})(nn),M(i,"layerTextures",new WeakMap),M(i,"textureRefCounts",new WeakMap),
i),T=new S(e,null,t);return{nodeProgram:T,labelProgram:g,backdropProgram:m,labelBackgroundProgram:y,attachmentProgram:v,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var en=6;function Qa(e){var n=e.offsets,t=e.specs,a=e.floatsPerItem,r=Object.keys(n);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(p){var g=t[p].size===1?"float":"vec".concat(t[p].size);return"".concat(g," v_").concat(p,";")}),l=s.map(function(p){return"out ".concat(p)}).join(`
`),c=s.map(function(p){return"in ".concat(p)}).join(`
`),u=oa(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function k0(e){return`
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
`)}function T0(e){return`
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
`)}function th(e){return`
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
`)}function Ws(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function w0(e){return`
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
`)}function _0(e){return`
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
`)}function E0(e){return`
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
`)}function A0(e){return`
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
`)}function ki(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function nh(e,n){var t=[];return ki(n,"path_".concat(e,"_length"))||t.push(w0(e)),ki(n,"path_".concat(e,"_closest_t"))||t.push(_0(e)),ki(n,"path_".concat(e,"_distance"))||t.push(E0(e)),ki(n,"path_".concat(e,"_t_at_distance"))||t.push(A0(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function ah(e){var n,t,a,r=e.paths,i=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var rh=WebGL2RenderingContext,Xa=rh.FLOAT,Sd=rh.UNSIGNED_BYTE;function C0(e,n,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth",
"u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Us(e){var n=new Set,t=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n.has(i.name)||(n.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(th(i.name)),t.push(nh(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return t.join(`

`)}function R0(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.push("// Extremity: ".concat(r.name)),n.push(r.glsl)}}catch(i){t.e(i)}finally{t.f()}return n.join(`

`)}var L0=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function D0(e,n){var t=n.queryName,a=n.pathFunc,r=n.returnType,i=n.params,o=n.args;if(e.length===1)return"".concat(r,"\
 ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Hs(e){return L0.map(function(n){return D0(e,n)}).join(`

`)}function M0(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,a){return"    case ".concat(a,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function P0(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.push(k0(r.name)),n.push(T0(r.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);n.push(`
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
}`))}return n.join(`

`)}function I0(e,n,t,a,r){var i=ut([].concat(J(e),J(t))),o=Qa(i),s=ua(a,r),l=Object.keys(s.offsets),c=function(_){var E=s.specs[_].size;return E===1?"float":"vec".concat(E)},u=l.map(function(T){return"".concat(c(T)," v_source_").concat(T,`;
`).concat(c(T)," v_target_").concat(T,";")}).join(`
`),d=oa(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=oa(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),p=l.map(function(T){return"".concat(c(T)," g_").concat(T,";")}).join(`
`),g=l.map(function(T){return"  g_".concat(T," = v_source_").concat(T,";")}).join(`
`),m=l.map(function(T){return"  g_".concat(T," = v_target_").concat(T,";")}).join(`
`),y=new Set,v=[],b=function(_){y.has(_.name)||(y.add(_.name),v.push("uniform ".concat(_.type," ").concat(_.name,";")))};e.forEach(function(T){return T.uniforms.forEach(b)}),n.forEach(function(T){return T.uniforms.forEach(b)});var x=n.map(function(T){return le(T.widthFactor)}).join(", "),k=Math.max.apply(Math,J(e.map(function(T){return T.minBodyLengthRatio||0}))),S=`#version 300 es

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Ct,`
`).concat(tn,`

// Shape SDFs for node boundary clamping
`).concat(Rd(),`
`).concat(Ld(new Set(l)),`

// Path functions
`).concat(Us(e),`
`).concat(Hs(e),`
`).concat(P0(e),`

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
  float minBodyLengthRatio = `).concat(le(k),`;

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
`);return S}var Ti=0,kd=1,wi=2;function N0(e,n,t){var a=[];t&&(a.push([Ti,0,-1],[Ti,0,1]),a.push([Ti,1,-1],[Ti,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([kd,i,-1],[kd,i,1])}return n&&(a.push([wi,0,-1],[wi,0,1]),a.push([wi,1,-1],[wi,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Xa},{name:"a_zoneT",size:1,type:Xa},{name:"a_side",size:1,type:Xa}],verticesPerEdge:a.length}}function F0(e,n,t,a){var r=ut([].concat(J(e),J(t))),i=Qa(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};e.forEach(function(y){return y.uniforms.forEach(c)}),n.forEach(
function(y){return y.uniforms.forEach(c)}),t.forEach(function(y){return y.uniforms.forEach(c)});var u=a.map(function(y){var v=y.size===1?"float":"vec".concat(y.size);return"in ".concat(v," ").concat(y.name,";")}).join(`
`),d=n.map(function(y){return le(y.widthFactor)}).join(", "),f=Math.max.apply(Math,J(e.map(function(y){return y.minBodyLengthRatio||0}))),p=t.some(function(y){return y.needsNodeColors}),g=e.some(function(y){return y.needsNodeSize}),m=`#version 300 es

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(d,`);

// All path functions
`).concat(Us(e),`

// Path selector functions
`).concat(Hs(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Ct,`
`).concat(p?Fd:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(An,`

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
  float minBodyLengthRatio = `).concat(le(f),`;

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
`);return m}function z0(e,n,t,a){var r=ut([].concat(J(e),J(t))),i=Qa(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)});var u=n.map(function(v){var b;return le((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,k;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):le((x=(k=n[0])===null||k===void 0?void 0:k.baseRatio)!==null&&x!==void 0?x:.5)},f=n.some(function(v){return xt(v.length)?
!0:v.length>0}),p=t.some(function(v){return v.needsNodeColors}),g=e.some(function(v){return v.needsNodeSize}),m=t.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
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

`).concat(n.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(n.length,"] = float[](").concat(u,");"):"",`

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
`).concat(Us(e),`

// Path selector functions
`).concat(Hs(e),`

// All extremity functions
`).concat(R0(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(M0(n),`

// Layer functions
`).concat(t.map(function(v){return v.glsl}).join(`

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
`);return y}function G0(e,n,t){var a=xt(n.length)?!0:n.length>0,r=xt(t.length)?!0:t.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return N0(e.segments,a,r)}function Ps(e){var n,t=ah(e),a=t.paths,r=t.extremities,i=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=U(r),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=U(r),v;try{for(y.s();!(v=y.n()).done;){var b=v.value,x="".concat(f.name,":").concat(m.name,":").concat(b.name),k=G0(f,m,b);s.set(x,k.verticesPerEdge),l.set(x,k.data);var S=U(k.attributes),T;try{for(S.s();!(T=S.n()).done;){var _=T.value;c.has(_.name)||c.set(_.name,_)}}catch(Q){S.e(Q)}finally{S.f()}}}catch(Q){
y.e(Q)}finally{y.f()}}}catch(Q){p.e(Q)}finally{p.f()}}}catch(Q){u.e(Q)}finally{u.f()}var E=Array.from(c.values()),w={};E.forEach(function(Q,ne){w[Q.name]=ne});var C=0,P="",A=U(s),D;try{for(A.s();!(D=A.n()).done;){var L=se(D.value,2),I=L[0],O=L[1];O>C&&(C=O,P=I)}}catch(Q){A.e(Q)}finally{A.f()}var F=l.get(P)||[],z=P.split(":"),G=se(z,1),W=G[0],X=a.find(function(Q){return Q.name===W}),q=[];X!=null&&X.generateConstantData?q=X.generateConstantData().attributes:q=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=F.map(function(Q){var ne=new Array(E.length).fill(0);return q.forEach(function(vt,je){var zt=w[vt.name];zt!==void 0&&je<Q.length&&(ne[zt]=Q[je])}),ne});return{vertexShader:F0(a,r,i,E),fragmentShader:z0(a,r,i,o),uniforms:C0(a,r,i),attributes:O0(),verticesPerEdge:C,constantData:ae,
constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function O0(e,n,t){return[{name:"a_edgeIndex",size:1,type:Xa},{name:"a_color",size:4,type:Sd,normalized:!0},{name:"a_id",size:4,type:Sd,normalized:!0},{name:"a_opacity",size:1,type:Xa}]}var B0=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,ih=(function(){function e(n,t){ie(this,e),M(this,"uniformLocations",{});var a=t.paths,r=t.extremities,i=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=ut([].concat(J(a),J(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(ua(o,s).offsets).length>0,this.vertexShader=Ai(n,I0(a,r,i,o,s)),this.fragmentShader=Ci(n,B0),this.program=Ri(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(J(a),J(r));c<u.length;c++){var d=u[c],f=U(d.uniforms),p;try{for(f.s();!(p=f.n()).done;){var g=p.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(x){f.e(x)}finally{f.f()}}var m=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataText\
ure","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(J(this.customUniforms.map(function(x){return x.name}))),y=U(m),v;try{for(y.s();!(v=y.n()).done;){var b=v.value;this.uniformLocations[b]=n.getUniformLocation(this.program,b)}}catch(x){y.e(x)}finally{y.f()}this.vao=n.createVertexArray()}return oe(e,[{key:"run",value:function(t,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(
l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(en),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,en),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&
s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Qt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Qt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Gs(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.
fragmentShader),t.deleteVertexArray(this.vao)}}])})();function qa(e,n,t,a,r,i){if(e.length===1)return"".concat(a," ").concat(n,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(n,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var $0=`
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
`;function W0(e,n){var t=le(e),a=le(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(t,") / (").concat(a," - ").concat(t,`);
  return 1.0;
}
`)}var U0=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,H0=`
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
`;function oh(e){var n=e.paths,t=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||th(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(nh(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(Ct,`
`).concat(An,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(qa(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(qa(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(qa(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(qa(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(qa(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat($0,`
`).concat(W0(t,a),`
`).concat(U0,`
`).concat(H0,`
`)}var j0=At.fontSize,V0=new Map,sh=24,Td=(sh+1)*2;function q0(e){var n=e.paths,t=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",c=Zt(),u=ut([].concat(J(n),[c])),d=Qa(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(j0),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(r),`;
const int RIBBON_SEGMENTS = `).concat(sh,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(oh({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return f}var K0=`#version 300 es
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
`;function lh(e,n,t,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Zt(),l=ut([].concat(J(i),[s])),c=Ii([].concat(J(i),[s]),l),u=q0(r),d=(function(f){function p(g,m,y){var v;return ie(this,p),v=Se(this,p,[g,m,y]),M(v,"totalCount",0),M(v,"bufferCapacity",0),M(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new Pi(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return ke(p,f),oe(p,[{key:"getDefinition",value:function(){for(var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP,x=[],k=0;k<Td;k++)x.push([k]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeD\
ataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Td,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:K0,METHOD:b,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_totalTextWidth",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_margin",size:1,type:y},{name:"a_padding",size:1,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:y}],CONSTANT_DATA:x}}},{key:"processEd\
geLabelBackground",value:function(m,y,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(y);var x=this.packedAttributeData;Ni(c,v.edgeAttributes,x,"",V0,0),this.edgeAttributeTexture.updateAllAttributes(y,x)}var k=this.floats,S=this.ints,T=m*this.STRIDE;k[T++]=v.edgeIndex,k[T++]=b,k[T++]=v.baseFontSize,k[T++]=v.totalTextWidth,k[T++]=v.positionMode,k[T++]=v.margin,k[T++]=v.padding,k[T++]=v.color,S[T++]=v.id}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width,m.height),b.u_nodeDataTexture!==
void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,m.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,m.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,m.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,m.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(m.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(en),v.uniform1i(
b.u_edgeAttributeTexture,en),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(m,y){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Pe(p,"renderProgram",this,3)([m,y])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(p,"kill",this,3)([])}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||
10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(nn);return new d(e,n,t)}function ch(e){var n,t,a,r,i,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var X0=At.fontSize,Y0=17/64;function Z0(e){var n=e.paths,t=e.hasBorder,a=t===void 0?!1:t,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=i==="scaled",p=n.
some(function(b){return b.hasSharpCorners}),g=Zt(),m=ut([].concat(J(n),[g])),y=Qa(m),v=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(X0),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(Y0),`;  // Baseline to visual center ratio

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
`).concat(oh({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`);return v}function J0(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,a=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(t?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(t?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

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

`).concat(t?`  // Fill alpha: fully opaque inside the glyph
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
`);return a}function Q0(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&a.push("u_zoomSizeRatio"),n&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){
r.e(u)}finally{r.f()}return a}function uh(e){var n=e.hasBorder,t=n===void 0?!1:n,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:Z0(e),fragmentShader:J0({hasBorder:t}),uniforms:Q0(e.paths,t,r)}}var ex=new Map;function tx(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function dh(e,n,t,a){var r=a.color,i=a.margin,o=a.textBorder,s=ch(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,p=!!o,g=uh({paths:l,hasBorder:p,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),m=(function(y){function v(b,x,k){var S;ie(this,v),S=Se(this,v,[b,x,k]),M(S,"atlasTexture",null),M(S,"atlasNeedsUpdate",!1),M(S,"refreshTimeout",null),M(S,"labelGlyphCache",new Map),
M(S,"edgeAttributeTexture",null);var T=Zt();if(S.attributeLayout=ut([].concat(J(l),[T])),S.attrDescriptors=Ii([].concat(J(l),[T]),S.attributeLayout),S.edgeAttributeTexture=new Pi(b,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new wn,S.gamma=.025,S.sdfBuffer=At.cutoff,S.atlasTexture=b.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,S.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),S.atlasManager.on(wn.ATLAS_UPDATED_EVENT,
function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var _={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(_),S}return ke(v,y),oe(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,k=x.FLOAT,S=x.UNSIGNED_BYTE,T=x.TRIANGLE_STRIP,_=new Set,E=[],w=U(l),C;try{for(w.s();!(C=w.n()).done;){var P=C.value,A=U(P.attributes),D;try{for(A.s();!(D=A.n()).done;){var L=D.value,I=L.name.startsWith("a_")?L.name:"a_".concat(L.name);_.has(I)||(_.add(I),E.push({name:I,size:L.size,type:L.type}))}}catch(O){A.e(O)}finally{A.f()}}}catch(O){w.e(O)}finally{w.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.
fragmentShader,METHOD:T,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:k},{name:"a_edgeAttrIndex",size:1,type:k},{name:"a_baseFontSize",size:1,type:k},{name:"a_charMetrics",size:4,type:k},{name:"a_charDims",size:4,type:k},{name:"a_texCoords",size:4,type:k},{name:"a_labelParams",size:2,type:k},{name:"a_color",size:4,type:S,normalized:!0}].concat(J(p?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),J(E.filter(function(O){return!["a_curvature","curvature"].includes(O.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:k}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,k){if(k.hidden||!k.text){this.labelGlyphCache.delete(x);return}var S=k.text,T=k.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,T);var _=[],
E=[],w=0,C=U(S),P;try{for(C.s();!(P=C.n()).done;){var A=P.value,D=A.codePointAt(0);if(D===void 0){_.push(void 0),E.push(w);continue}var L=this.atlasManager.getGlyph(D,T);_.push(L),E.push(w),L&&(w+=L.advance)}}catch(I){C.e(I)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:_,xOffsets:E,totalWidth:w})}},{key:"processCharacter",value:function(x,k,S,T){var _,E,w,C=this.floats,P=this.STRIDE,A=x*P,D=this.labelGlyphCache.get(k.parentKey);if(!D||!D.glyphs[T]){for(var L=0;L<P;L++)C[A+L]=0;return}var I=D.glyphs[T],O=D.xOffsets[T],F=v.labelColor,z=F&&re(F)==="object"&&"color"in F&&F.color?F.color:k.color,G=Ye(z),W=A;C[W++]=k.edgeIndex,C[W++]=(_=(E=this.edgeAttributeTexture)===null||E===void 0?void 0:E.getIndex(k.parentKey))!==null&&_!==void 0?_:0,C[W++]=k.size,C[W++]=O,C[W++]=I.advance,C[W++]=D.totalWidth,
C[W++]=tx(k.position),C[W++]=I.atlasWidth,C[W++]=I.atlasHeight,C[W++]=I.bearingX,C[W++]=-I.bearingY,C[W++]=I.atlasX,C[W++]=I.atlasY,C[W++]=I.atlasWidth,C[W++]=I.atlasHeight;var X=(w=v.labelMargin)!==null&&w!==void 0?w:k.margin;if(C[W++]=X,C[W++]=0,C[W++]=G,p&&o){var q;typeof o.color=="string"?q=o.color:q=o.color.color||"#ffffff",C[W++]=Ye(q)}var ae=new Set,Q=U(l),ne;try{for(Q.s();!(ne=Q.n()).done;){var vt=ne.value,je=U(vt.attributes),zt;try{for(je.s();!(zt=je.n()).done;){var Kn=zt.value,La=Kn.name.startsWith("a_")?Kn.name.slice(2):Kn.name;if(La!=="curvature"&&!ae.has(La)){ae.add(La);for(var Da=0;Da<Kn.size;Da++)C[W++]=0}}}catch(Ma){je.e(Ma)}finally{je.f()}}}catch(Ma){Q.e(Ma)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(x,k,S){if(this.prepareLabelGlyphs(x,S),this.edgeAttributeTexture&&
!S.hidden&&S.text){this.edgeAttributeTexture.allocate(x);var T=this.packedAttributeData;Ni(this.attrDescriptors,S.edgeAttributes,T,"",ex,0),this.edgeAttributeTexture.updateAllAttributes(x,T)}return Pe(v,"processLabel",this,3)([x,k,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,k=this.atlasManager.getTextures();if(k.length!==0){var S=k[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,S.width,S.height,0,x.RGBA,x.UNSIGNED_BYTE,S.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,k){var S=k.gl,T=k.uniformLocations,_=this.atlasManager.getTextures(),E=_.length>0?[_[0].width,_[0].height]:[1,1];if(S.uniformMatrix3fv(T.u_matrix,!1,x.matrix),S.uniform1f(T.u_sizeRatio,
x.sizeRatio),S.uniform1f(T.u_correctionRatio,x.correctionRatio),S.uniform1f(T.u_pixelRatio,x.pixelRatio),S.uniform1f(T.u_cameraAngle,x.cameraAngle),S.uniform1f(T.u_sdfBufferPixels,At.buffer),S.uniform2f(T.u_resolution,x.width,x.height),S.uniform2f(T.u_atlasSize,E[0],E[1]),S.uniform1f(T.u_gamma,this.gamma),S.uniform1f(T.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(T.u_atlas,0),T.u_nodeDataTexture!==void 0&&S.uniform1i(T.u_nodeDataTexture,x.nodeDataTextureUnit),T.u_nodeDataTextureWidth!==void 0&&S.uniform1i(T.u_nodeDataTextureWidth,x.nodeDataTextureWidth),T.u_edgeDataTexture!==void 0&&S.uniform1i(T.u_edgeDataTexture,x.edgeDataTextureUnit),T.u_edgeDataTextureWidth!==void 0&&S.uniform1i(T.u_edgeDataTextureWidth,x.edgeDataTextureWidth),
T.u_edgeFrameTexture!==void 0&&S.uniform1i(T.u_edgeFrameTexture,x.edgeFrameTextureUnit),T.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(T.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),p&&o&&T.u_borderWidth!==void 0){var w=o.width/At.buffer*this.sdfBuffer;S.uniform1f(T.u_borderWidth,w)}if(this.edgeAttributeTexture&&T.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(en),S.uniform1i(T.u_edgeAttributeTexture,en),S.uniform1i(T.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(T.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&T.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/C(x.zoomRatio);S.uniform1f(T.u_zoomSizeRatio,P)}}},{key:"renderProgram",value:function(x,k){
this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Pe(v,"renderProgram",this,3)([x,k])}},{key:"registerFont",value:function(x){var k=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:k,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,k){var S=k||this.defaultFontKey,T=U(x),_;try{for(T.s();!(_=T.n()).done;){var E=_.value;this.atlasManager.ensureGlyphs(E,S)}}catch(w){T.e(w)}finally{T.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,k){
var S=k||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var T=0,_=U(x),E;try{for(_.s();!(E=_.n()).done;){var w=E.value,C=w.codePointAt(0);if(C!==void 0){var P=this.atlasManager.getGlyph(C,S);P&&(T+=P.advance)}}}catch(A){_.e(A)}finally{_.f()}return T}},{key:"measureLabel",value:function(x,k,S){var T=this.measureLabelAtlasWidth(x,S),_=k/At.fontSize;return{width:T*_,height:k,textHeight:k}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.
destroy(),this.labelGlyphCache.clear(),Pe(v,"kill",this,3)([])}}])})(Os);return M(m,"labelColor",r),M(m,"labelMargin",i),new m(e,n,t)}function nx(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function js(e,n,t,a,r,i,o){var s,l,c=ah(a),u=c.paths,d=c.layers,f=c.defaultHead,p=c.defaultTail,g=[nx()].concat(J(c.extremities)),m={},y={};u.forEach(function(A,D){return m[A.name]=D}),g.forEach(function(A,D){return y[A.name]=D});var v=(s=y[f])!==null&&s!==void 0?s:0,b=(l=y[p])!==null&&l!==void 0?l:0,x=null,k=ut([].concat(J(u),J(d))),S=(function(A){function D(L,I,O){var F;ie(this,D),x||(x=Ps({paths:u,extremities:g,layers:d,antialias:r})),F=Se(this,D,[L,I,O]),M(F,"layerLifecycles",new Map),M(F,"needsShaderRegeneration",!1),M(F,"edgeAttributeTexture",null),M(F,"layout",k),M(F,"attrDescriptors",[]),M(F,"lifecycleIndexOffset",u.length),F._pickingBuffer=I,F.edgeAttributeTexture=new Pi(L,F.layout),F.packedAttributeData=
new Float32Array(F.layout.floatsPerItem),d.forEach(function(G,W){if(G.lifecycle){var X={gl:L,renderer:{refresh:function(){return O.refresh()}},getUniformLocation:function(ae){return L.getUniformLocation(F.normalProgram.program,ae)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){O.refresh()}};F.layerLifecycles.set(W,G.lifecycle(X))}}),F.layerLifecycles.forEach(function(G){var W;return(W=G.init)===null||W===void 0?void 0:W.call(G)});var z=new Map;return F.layerLifecycles.forEach(function(G,W){G.getAttributeData&&z.set(u.length+W,G)}),F.attrDescriptors=Ii([].concat(J(u),J(d)),F.layout,z),F}return ke(D,A),oe(D,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,O,F){var z=I,G=0,W=v,
X=b,q=O?z.selfLoopPath:F&&z.parallelPath?z.parallelPath:z.path;q&&m[q]!==void 0&&(G=m[q]),z.head&&z.head!=="none"&&y[z.head]!==void 0&&(W=y[z.head]),z.tail&&z.tail!=="none"&&y[z.tail]!==void 0&&(X=y[z.tail]);var ae=g[W],Q=g[X];return{pathId:G,headId:W,tailId:X,headLengthRatio:xt(ae.length)?0:ae.length,tailLengthRatio:xt(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,O=I.TRIANGLE_STRIP,F=O,z=x;return{VERTICES:z.verticesPerEdge,VERTEX_SHADER_SOURCE:z.vertexShader,FRAGMENT_SHADER_SOURCE:z.fragmentShader,METHOD:F,UNIFORMS:z.uniforms,ATTRIBUTES:z.attributes,CONSTANT_ATTRIBUTES:z.constantAttributes,CONSTANT_DATA:z.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var O=d.
map(function(ae,Q){var ne=I.layerLifecycles.get(Q);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=Ps({paths:u,extremities:g,layers:O,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,z=this.normalProgram,G=z.program,W=z.buffer,X=z.vertexShader,q=z.fragmentShader;F.deleteProgram(G),F.deleteBuffer(W),F.deleteShader(X),F.deleteShader(q),this.normalProgram=this.getProgramInfo("normal",F,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,O,F,z,G,W){var X=O*this.STRIDE;if(G.visibility==="hidden"||F.visibility==="hidden"||z.visibility==="hidden"){for(var q=X+this.STRIDE;X<q;X++)this.floats[X]=0;this.floats[O*this.STRIDE]=Gd;return}this.processVisibleItem(xn(I),X,F,z,G,W)}},{key:"processVisibleItem",value:function(I,O,F,z,G,W){
var X,q=this.floats,ae=this.ints;q[O++]=W,q[O++]=Ye(G.color),ae[O++]=I,q[O++]=(X=G.opacity)!==null&&X!==void 0?X:1;var Q=this.packedAttributeData;Ni(this.attrDescriptors,G,Q,G.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,Q)}},{key:"setUniforms",value:function(I,O){var F=this,z=O.gl,G=O.uniformLocations;G.u_matrix&&z.uniformMatrix3fv(G.u_matrix,!1,I.matrix),G.u_sizeRatio&&z.uniform1f(G.u_sizeRatio,I.sizeRatio),G.u_correctionRatio&&z.uniform1f(G.u_correctionRatio,I.correctionRatio),G.u_zoomRatio&&z.uniform1f(G.u_zoomRatio,I.zoomRatio),G.u_pixelRatio&&z.uniform1f(G.u_pixelRatio,I.pixelRatio),G.u_cameraAngle&&z.uniform1f(G.u_cameraAngle,I.cameraAngle),G.u_feather&&z.uniform1f(G.u_feather,I.antiAliasingFeather),G.u_minEdgeThickness&&
z.uniform1f(G.u_minEdgeThickness,I.minEdgeThickness),G.u_pickingPadding&&z.uniform1f(G.u_pickingPadding,I.edgePickingPadding),G.u_nodeDataTexture&&z.uniform1i(G.u_nodeDataTexture,I.nodeDataTextureUnit),G.u_nodeDataTextureWidth&&z.uniform1i(G.u_nodeDataTextureWidth,I.nodeDataTextureWidth),G.u_edgeDataTexture&&z.uniform1i(G.u_edgeDataTexture,I.edgeDataTextureUnit),G.u_edgeDataTextureWidth&&z.uniform1i(G.u_edgeDataTextureWidth,I.edgeDataTextureWidth),G.u_edgeFrameTexture&&z.uniform1i(G.u_edgeFrameTexture,I.edgeFrameTextureUnit),G.u_edgeFrameTextureWidth&&z.uniform1i(G.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(en),G.u_edgeAttributeTexture&&z.uniform1i(G.u_edgeAttributeTexture,en),G.u_edgeAttributeTextureWidth&&
z.uniform1i(G.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),G.u_edgeAttributeTexelsPerEdge&&z.uniform1i(G.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var W=new Set;u.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,O))})}),g.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,O))})}),d.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,O))})})}},{key:"render",value:function(I,O,F){this.maybeRegenerateShaders(),Pe(D,"render",this,3)([I,O,F])}},{key:"renderProgram",value:function(I,O){this.layerLifecycles.forEach(function(F){var z;return(z=F.beforeRender)===null||z===void 0?void 0:z.call(
F)}),Pe(D,"renderProgram",this,3)([I,O])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var O;return(O=I.kill)===null||O===void 0?void 0:O.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(D,"kill",this,3)([])}}])})(nn),T=g[v],_=g[b],E=H({paths:u,headLengthRatio:xt(T.length)?0:T.length,tailLengthRatio:xt(_.length)?0:_.length},a.label),w=ch(E),C=function(){return{labelProgram:dh(e,null,t,E),labelBackgroundProgram:lh(e,n,t,{shaderConfig:w})}},P=new ih(e,{paths:u,extremities:g,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new S(e,null,t),createLabelPrograms:C,framePass:P}}function ax(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function rx(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function ix(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function ox(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function sx(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function lx(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function cx(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function ux(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function dx(e){if(ax(e))return e;if(lx(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error(
"Invalid node shape specification: ".concat(JSON.stringify(e)))}function hx(e){if(rx(e))return e;if(Yu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function fx(e){if(ix(e))return e;if(cx(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function gx(e){if(sx(e))return e;if(Zu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function px(e){if(ox(e))return e;if(ux(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid e\
dge extremity specification: ".concat(JSON.stringify(e)))}function hh(e){var n,t,a=(n=e?.shapes)!==null&&n!==void 0?n:Ha.shapes,r=(t=e?.layers)!==null&&t!==void 0?t:Ha.layers,i=a.map(dx),o=r.map(hx);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function mx(e){var n,t,a,r=(n=e?.paths)!==null&&n!==void 0?n:na.paths,i=(t=e?.extremities)!==null&&t!==void 0?t:na.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:na.layers,s=r.map(fx),l=i.map(px).filter(function(u){return u!==null}),c=o.map(gx);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,
layers:c}}function fh(e,n){var t={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(t,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(t,n||{}),t}function gh(e,n,t,a,r){var i=hh(a),o=i.shapes,s=i.layers,l=fh(o,a?.variables),c=$s(e,n,t,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return H(H({},c),{},{variables:l})}function ph(e,n,t,a,r,i){var o=mx(a),s=o.paths,l=o.extremities,c=o.layers,u=hh(i),d=u.shapes,f=u.layers,p=fh(s,a?.variables),g=js(e,n,t,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,f);return H(H({},g),{},{variables:p,paths:s})}var yx=2;function mh(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:yx,r=n.canvas,i=r.width,o=r.height,s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=[],p=U(e),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=m.width+a,v=m.height+a;if(y>i||v>o||s+y>i&&l+c+v>o){f.push(m);continue}s+y>i&&(u=Math.max(u,s),s=0,l+=c,c=v),m.draw(n,s,l),d[m.key]={x:s,y:l,width:m.width,height:m.height},s+=y,c=Math.max(c,v)}}catch(b){p.e(b)}finally{p.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function Ze(e,n,t,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Ze=function(i,o,s,l){function c(u,d){Ze(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Ze(e,n,t,a)}function Je(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return Ze(b,"_invoke",(function(x,k,S){var T,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(L,I){return T=L,_=0,E=e,A.n=I,o}};function D(L,I){for(_=L,E=I,n=0;!P&&w&&!O&&n<C.length;n++){var O,F=C[n],z=A.p,G=F[2];L>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=L<2&&z<F[1])?(_=
0,A.v=I,A.n=F[1]):z<G&&(O=L<3||F[0]>I||I>G)&&(F[4]=L,F[5]=I,A.n=G,_=0))}if(O||L>1)return o;throw P=!0,I}return function(L,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),_=I,E=O;(n=_<2?e:E)||!P;){T||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,T){if(_||(L="next"),n=T[L]){if(!(n=n.call(T,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,_<2&&(_=0)}else _===1&&(n=T.return)&&n.call(T),_<2&&(E=TypeError("The iterator does not provide a '"+L+"' method"),_=1);T=e}else if((n=(P=A.n<0)?E:x.call(k,A))!==o)break}catch(F){T=e,_=1,E=F}finally{w=1}}return{value:n,done:P}}})(p,m,y),!0),b}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Ze(n={},a,function(){return this}),n),d=c.
prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,Ze(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,Ze(d,"constructor",c),Ze(c,"constructor",l),l.displayName="GeneratorFunction",Ze(c,r,"GeneratorFunction"),Ze(d),Ze(d,r,"Generator"),Ze(d,a,function(){return this}),Ze(d,"toString",function(){return"[object Generator]"}),(Je=function(){return{w:i,m:f}})()}function yh(e,n,t,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,r)}function ha(e){return function(){var n=this,t=arguments;return new Promise(function(a,r){var i=e.apply(n,t);function o(l){yh(i,a,r,o,s,"next",l)}function s(l){yh(i,a,r,o,s,"throw",l)}o(void 0)})}}var zi=new Map,vh=!1;function vx(e){
return new Promise(function(n,t){var a=new FileReader;a.onload=function(){return n(a.result)},a.onerror=t,a.readAsDataURL(e)})}function bx(e){if(!zi.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(vx).catch(function(){return zi.delete(e),null});zi.set(e,n)}return zi.get(e)}function xx(e){return Vs.apply(this,arguments)}function Vs(){return Vs=ha(Je().m(function e(n){var t,a,r;return Je().w(function(i){for(;;)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=n,a=Array.from(t.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=ha(Je().m(function s(l){var c;return Je().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,bx(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute(
"src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,t.innerHTML)}},e)})),Vs.apply(this,arguments)}function bh(e){return qs.apply(this,arguments)}function qs(){return qs=ha(Je().m(function e(n){var t,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return Je().w(function(y){for(;;)switch(y.n){case 0:if(t=m.length>1&&m[1]!==void 0?m[1]:1,a=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){y.n=1;break}return y.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){
y.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),y.a(2,null);case 2:return d=Math.ceil(s*t),f=Math.ceil(l*t),p=new Blob([a],{type:"image/svg+xml"}),g=URL.createObjectURL(p),y.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=f,x.getContext("2d").drawImage(b,0,0,d,f),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(k){if(k instanceof DOMException&&k.name==="SecurityError"){vh||(vh=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}
throw k}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},e)})),qs.apply(this,arguments)}function Sx(e,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var a=t.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(t),{width:Math.ceil(r),height:Math.ceil(i)}}function kx(e,n,t,a){return Ks.apply(this,arguments)}function Ks(){return Ks=ha(Je().m(function e(n,t,a,r){var i,o,s,l,c,u,d,f,p=arguments;return Je().w(function(g){for(;;)switch(g.n){case 0:return i=p.length>4&&p[4]!==void 0?p[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,g.n=1,xx(o);case 1:return s=g.v,(a==null||r==
null)&&(l=Sx(s,t),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,bh(f,1))}},e)})),Ks.apply(this,arguments)}function Tx(e){return Xs.apply(this,arguments)}function Xs(){return Xs=ha(Je().m(function e(n){var t,a=arguments,r;return Je().w(function(i){for(;;)switch(i.n){case 0:t=a.length>1&&a[1]!==void 0?a[1]:1,r=n.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.
a(2,bh(n.svg,t));case 3:return i.a(2,kx(n.html,n.css,n.width,n.height,t));case 4:return i.a(2)}},e)})),Xs.apply(this,arguments)}var da=2048,xh=(function(){function e(n,t,a){ie(this,e),M(this,"cache",new Map),M(this,"pending",new Set),M(this,"atlas",{}),M(this,"glTexture",null),M(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=da,this.packCanvas.height=da,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(t,a,r){var i=this,o="".concat(t,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=ha(Je().m(function d(f){var p;return Je().
w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),f){g.n=2;break}return g.a(2);case 2:return g.n=3,Tx(f,c);case 3:if(p=g.v,!(!p||p.width===0||p.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:p,width:p.width,height:p.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(c,u){t.push({key:u,width:c.width,height:c.height,draw:function(f,p,g){f.drawImage(c.image,p,g)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,da,da);var r=mh(t,this.packCtx,a),
i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(da,"x").concat(da," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Ja),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.
glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,a){var r="".concat(t,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(t){var a="".concat(t,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.
packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Ys=(function(){function e(n){ie(this,e),M(this,"buckets",new Map),M(this,"keyDepth",new Map);var t=U(n),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){t.e(i)}finally{t.f()}}return oe(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,a){var r,i=this.keyDepth.get(t);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(t)),o.add(t),this.keyDepth.set(t,a)}}},
{key:"remove",value:function(t){var a=this.keyDepth.get(t);a!==void 0&&(this.buckets.get(a).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;r.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,a){var r=this.buckets.get(t);return!r||r.size===0?[]:J(r).sort(function(i,o){return a(i)-a(o)})}}])})(),Sh=(function(e){function n(t,a){return ie(this,n),Se(this,n,[t,2,a])}return ke(n,e),oe(n,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Wt(u),p=se(f,4),g=p[0],m=p[1],y=p[2],v=p[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+
2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=g*65536+m*256+y,this.data[b+7]=v/255,this.markDirty(d)}}])})(Za),wx=1024,_x=1.5,Zs=(function(){function e(n,t){var a;if(ie(this,e),M(this,"texture",null),M(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((a=t.initialCapacity)!==null&&a!==void 0?a:wx);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.
log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var a=Math.min(t,this.maxTextureSize),r=Math.ceil(t/a);return{width:a,height:r}}},{key:"create",value:function(){var t=this.gl,a=this.channels===1?t.R32F:t.RGBA32F,r=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(
t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*_x));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"\
bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),kh=(function(e){function n(t,a){return ie(this,n),Se(this,n,[t,2,a])}return ke(n,e),oe(n,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.
length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var p=f*this.TEXELS_PER_ITEM*4;this.data[p+0]=r,this.data[p+1]=i,this.data[p+2]=o,this.data[p+3]=0,this.data[p+4]=s,this.data[p+5]=l,this.data[p+6]=c,this.data[p+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(Za);var H2=Ve(Xt()),j2=Ve(Tn());function Ex(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function Th(e,n){if(e==null)return{};var t,a,r=Ex(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)t=i[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}var Ax=["factor"],Cx=["factor"],wh=1.5,Js={x:.5,y:.5,angle:0,ratio:1},_h=(function(e){function n(){var t;ie(this,n);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return t=Se(this,n,[].concat(r)),M(t,"minRatio",null),M(t,"maxRatio",null),M(t,"enabled",!0),M(t,"enabledZooming",!0),M(t,"enabledPanning",!0),M(t,"enabledRotation",!0),M(t,"constrainState",null),M(t,"state",H({},Js)),M(t,"previousState",H(
{},Js)),M(t,"nextFrame",null),M(t,"currentAnimationFrom",null),M(t,"currentAnimationTo",null),M(t,"animationCallback",null),t}return ke(n,e),oe(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return H({},this.state)}},{key:"getPreviousState",value:function(){return H({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&
typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return hd(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,H(H({},pd),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==
null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?wh:r,o=Th(a,Ax);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?wh:r,o=Th(a,Cx);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Js,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=ui(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var p=r.duration>0?(Date.now()-l)/r.duration:1;if(p>=1){o.nextFrame=null,o.setState(
u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(p);o.setState({x:c.x+(u.x-c.x)*g,y:c.y+(u.y-c.y)*g,angle:c.angle+(u.angle-c.angle)*g,ratio:c.ratio+(u.ratio-c.ratio)*g}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new n;return r.setState(a)}}])})(gi);function Qe(e,n){var t=n.
getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function Rt(e,n){var t=H(H({},Qe(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function Cn(e){var n="x"in e?e:H(H({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Rx(e,n){var t=Rt(e,n);return t.delta=$h(e),t}var Lx=2;function Bi(e){for(var n=[],t=0,a=Math.min(e.length,Lx);t<a;t++)n.push(e[t]);return n}function er(e,n,t){var a={touches:Bi(e.touches).map(function(r){return Qe(r,t)}),previousTouches:n.map(function(r){return Qe(r,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=
!0},original:e};return a}function $h(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Wh=(function(e){function n(t,a){var r;return ie(this,n),r=Se(this,n),r.container=t,r.renderer=a,r}return ke(n,e),oe(n)})(gi),Dx=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Mx=Dx.reduce(function(e,n){return H(H({},e),{},M({},n,yi[n]))},{});function tr(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var Px=(function(e){function n(t,a){var r;return ie(this,n),r=Se(this,n,[t,a]),M(r,"enabled",!0),M(r,"draggedEven\
ts",0),M(r,"downStartTime",null),M(r,"lastMouseX",null),M(r,"lastMouseY",null),M(r,"isMouseDown",!1),M(r,"isMoving",!1),M(r,"isPanningStage",!1),M(r,"movingTimeout",null),M(r,"startCameraState",null),M(r,"clicks",0),M(r,"doubleClickTimeout",null),M(r,"isRightMouseDown",!1),M(r,"startRotationAngle",null),M(r,"startCameraAngle",null),M(r,"currentWheelDirection",0),M(r,"lastWheelAnimationId",0),M(r,"settings",Mx),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),t.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",r.handleDown,{capture:!1}),t.addEventListener(
"wheel",r.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",r.handleLeave,{capture:!1}),t.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return ke(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;
if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",Rt(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",Rt(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=Rt(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(
i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Qe(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||tr(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Qe(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Qe(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit(
"mousedown",Rt(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||tr(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",Rt(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Qe(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==
s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&f&&r.renderer.refresh()},0),this.emit("mouseup",Rt(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||tr(a))){var i=Rt(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=
window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Qe(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,p=u.y-d.y,g=o.getState(),m=g.x+f,y=g.y+p;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:m,y}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var v=Qe(a,this.container),b=v.x,x=v.y,k=this.container.offsetWidth/2,S=this.container.offsetHeight/2,T=Math.atan2(x-S,b-k),_=T-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+_}),a.preventDefault(),a.stopPropagation()}}}}},
{key:"handleLeave",value:function(a){tr(a)||this.emit("mouseleave",Rt(a,this.container))}},{key:"handleEnter",value:function(a){tr(a)||this.emit("mouseenter",Rt(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=Rx(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=$h(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),f=l>0?1:-1,p=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&p-this.lastWheelTriggerTime<
this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Qe(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=p}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Wh),Ix=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Nx=Ix.reduce(function(e,n){return H(H({},e),{},M({},n,yi[n]))},{}),Fx=(function(e){function n(t,a){var r;return ie(this,n),r=Se(this,n,[t,a]),M(r,"enabled",!0),M(r,"isMoving",!1),M(r,"hasMoved",!1),M(r,"isPanningStage",!1),M(r,"isZoomingSt\
age",!1),M(r,"touchMode",0),M(r,"startTouchesPositions",[]),M(r,"lastTouches",[]),M(r,"lastTap",null),M(r,"settings",Nx),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),t.addEventListener("touchstart",r.handleStart,{capture:!1}),t.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return ke(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"\
getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Bi(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(p){return Qe(p,r.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.
y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",er(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();
r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",er(a,this.lastTouches,this.container)),!a.touches.length){var s=Qe(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=er(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().
ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var p=er(a,this.lastTouches,this.container);this.emit("tap",p),this.lastTap={time:Date.now(),position:p.touches[0]||p.previousTouches[0]}}}this.lastTouches=Bi(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Bi(a.touches),s=o.map(function(q){return Qe(q,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=er(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(
function(q,ae){var Q=r.startTouchesPositions[ae];return Q&&(q.x!==Q.x||q.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var p=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=p.x,m=p.y,y=this.renderer.viewportToFramedGraph(s[0]),v=y.x,b=y.y;u.setState({x:d.x+g-v,y:d.y+m-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},k=s[0],S=k.x,T=k.y,_=s[1],E=_.x,w=_.y,C=Math.atan2(w-T,E-S)-this.
startTouchesAngle,P=Math.hypot(w-T,E-S)/this.startTouchesDistance,A=u.getBoundedRatio(d.ratio/P);x.ratio=A,x.angle=d.angle+C;var D=this.getDimensions(),L=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(D.width,D.height)-2*f,O=I/D.width,F=I/D.height,z=A/I,G=S-I/2/O,W=T-I/2/F,X=ri({x:G,y:W},x.angle);G=X.x,W=X.y,x.x=L.x-G*z,x.y=L.y+W*z,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Wh),zx=(function(){function e(n,t,a,r){ie(this,e),M(this,"pendingNode",null),M(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=a,this.emit=r}return oe(e,[{key:"start",value:function(t,a,r,i,o){var s=r(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:a,preventSigmaDefault:function(){
l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(p){u.e(p)}finally{u.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(t),d={x:u.x-s.x,y:u.y-s.y},f=U(i),p;try{for(f.s();!(p=f.n()).done;){var g=p.value,m=o.get(g);if(!(!m||!this.graph.hasNode(g))){var y={x:m.x+d.x,y:m.y+d.y};a?this.graph.mergeNodeAttributes(g,a(y,g)):(this.graph.setNodeAttribute(g,l,y.x),this.graph.setNodeAttribute(g,c,y.y))}}}catch(v){f.e(v)}finally{
f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,a=t.node,r=t.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Eh(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var Gx=(function(){function e(n,t){ie(this,e),M(this,"groups",new Map),
M(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return oe(e,[{key:"getGroupKey",value:function(t){return Eh(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,a){var r=this,i=a.split("\0")[0];t.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(t){var a=this.getGroupKey(t),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(t)||r.push(t),this.edgeToGroupKey.set(t,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(t){var a=this.edgeToGroupKey.get(t);if(a){this.edgeToGroupKey.delete(t);var r=this.groups.get(a);if(r){var i=r.indexOf(t);i!==-1&&r.splice(i,1),r.length===
0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(t){var a,r=this.edgeToGroupKey.get(t);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(a){return a!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Eh(u,d),p=t.groups.get(f);p||(p=[],t.groups.set(f,p)),p.push(l),t.edgeToGroupKey.set(l,f)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Ah(e,n){
var t;if(e===!1||e==="extend"||e==="separate")return e;var a=e[n];return a!==void 0?a:(t=e.default)!==null&&t!==void 0?t:!1}function Ch(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function Rh(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Ge={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,a){return n.setNodeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.cursor},isHitValid:function(n,t){var a;return((a=n.nodeDataCache[t])===null||a===void 0?void 0:a.visibility)!=="hidden"}},
edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,a){return n.setEdgeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return Rh(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return Ch(n.settings.nodeLabelEvents)},setHover:function(n,t,a){return n.setNodeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var r=Ah(a.settings.nodeLabelEvents,t);return r===
!1?null:r==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return Rh(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return Ch(n.settings.edgeLabelEvents)},setHover:function(n,t,a){return n.setEdgeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var r=Ah(a.settings.edgeLabelEvents,t);return r===!1?null:r==="extend"?{kind:"edge",key:n.key}:n}}},Dn=["node","edge","nodeLabel","edgeLabel"];function Ox(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Ln(e,n,t){var a;return(a=e.idsByKind[n].get(t))!==null&&a!==void 0?a:0}function Gi(e,n){
var t=U(Dn),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;if(r===n||Ge[r].parent===n){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,c=U(Dn),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===n)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Lh(e,n,t){var a=e.nextId++;return e.idsByKind[n].set(t,a),e.lookup[a]={kind:n,key:t},a}function Dh(e,n,t){for(var a=0,r=$i(n);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(t))}}function Bx(e,n){var t=U(Dn),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;if(Ge[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.
s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){i.e(S)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(S){t.e(S)}finally{t.f()}e.nextId=1;var l=U(Dn),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(Ge[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;p>=e.nextId&&(e.nextId=p+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var g=U(Dn),m;try{for(g.s();!(m=g.n()).done;){var y=m.value,v=Ge[y];if(!(v.parent===null||!v.isEnabled(n))){var b=U(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var k=x.value;e.idsByKind[y].set(k,e.nextId),e.lookup[e.nextId]={kind:y,key:k},e.nextId++}}catch(S){b.e(S)}finally{b.f()}}}}catch(S){g.e(S)}finally{g.f()}}function $x(e,n){var t=U(Dn),a;try{for(t.s();!(a=t.n()).done;){
var r=a.value,i=e[r],o=n[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Mh(e,n,t){Ge[n.kind].setHover(e,n.key,t)}function Wx(e,n){return Ge[n.kind].getCursor(e,n.key)}function nr(e,n){return"".concat(n).concat(Ge[e].eventSuffix)}function ar(e,n){return H(H({},n),{},M({},Ge[e.kind].payloadKey,e.key))}function Ux(e,n,t){var a=Ge[n.kind].resolveForVerb;return a?a(n,t,e):n}function Hx(e,n){var t=Ge[n.kind].isHitValid;return t?t(e,n.key):!0}function $i(e){return Dn.filter(function(n){return n===e||Ge[n].parent===e})}function Uh(e,n,t){return n&&(n=Ux(e,n,t)),n&&!Hx(e,n)&&(n=null),n}function Qs(e,n,t){var a=t==="wheel"?
e.stateManager.hovered:e.getHitAtPosition(n);return Uh(e,a,t)}function jx(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function Hh(e,n,t){var a={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:Uh(e,n,"enter"),o=e.stateManager,s=o.hovered;jx(s,i)||(s&&(Mh(e,s,!1),e.emit(nr(s.kind,"leave"),ar(s,a))),o.setHovered(i),i&&(Mh(e,i,!0),e.emit(nr(i.kind,"enter"),ar(i,a))),e.updateContainerCursor())}function Vx(e,n,t,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(Cn(i))},a.handleMoveBody=function(i){var o=Cn(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,
d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=Cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Hh(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=Cn(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=Cn(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=Qs(e,l,
o);if(u){e.emit(nr(u.kind,o),ar(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=Cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Qs(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(nr(l.kind,"down"),ar(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=Cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",H({node:l.node,allDraggedNodes:l.allNodes},s));var c=Qs(e,o,"up");if(c){e.emit(nr(c.kind,"up"),ar(c,s));return}e.emit("upStage",s)},n.on("mousemove",a.handleMove),n.on(
"mousemovebody",a.handleMoveBody),n.on("click",a.handleClick),n.on("rightClick",a.handleRightClick),n.on("doubleClick",a.handleDoubleClick),n.on("wheel",a.handleWheel),n.on("mousedown",a.handleDown),n.on("mouseup",a.handleUp),n.on("mouseleave",a.handleLeave),n.on("mouseenter",a.handleEnter),t.on("touchdown",a.handleDown),t.on("touchdown",a.handleMove),t.on("touchup",a.handleUp),t.on("touchmove",a.handleMove),t.on("tap",a.handleClick),t.on("doubletap",a.handleDoubleClick),t.on("touchmove",a.handleMoveBody)}function qx(e,n){var t=e.graph,a=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},
n.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(J(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{
edges:[r.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),
t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function Kx(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edge\
sCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var Xx={x:.5,y:.5,angle:0,ratio:1},Yx=8,Zx=.001;function Jx(e){var n=e.coords,t=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(n);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",f=a.width,p=a.height,g=e.extent,m=0;m<Yx;m++){for(var y=mi(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=$t(Xx,a,v,r),x=Ph(b,y({x:0,y:0}),f,p),k=Ph(b,y({x:1,y:0}),f,p),S=Math.hypot(k.x-x.x,k.y-x.y)||1,T=1/0,_=-1/0,E=1/0,w=-1/0,C=0,P=c.length;C<P;C++){var A=c[C],D=t[A],L=D.size/u*(d?S:1),I=-L,O=L,F=-L,z=L;if(s){var G=l(D,L);G&&(G.minX<I&&(I=G.minX),G.maxX>O&&(O=G.maxX),G.minY<F&&(F=G.minY),G.maxY>z&&(z=G.maxY))}var W=n[A],
X=W.x,q=W.y;T=Math.min(T,X+I/S),_=Math.max(_,X+O/S),E=Math.min(E,q-z/S),w=Math.max(w,q-F/S)}var ae={x:[T,_],y:[E,w]},Q=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(Math.abs(ae.x[0]-g.x[0]),Math.abs(ae.x[1]-g.x[1]),Math.abs(ae.y[0]-g.y[0]),Math.abs(ae.y[1]-g.y[1]));if(g=ae,ne/Q<Zx)break}return g}function Ph(e,n,t,a){var r=bn(e,n);return{x:(1+r.x)*t/2,y:(1-r.y)*a/2}}var Qx=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),e1=1500,t1=`.sigma-gesture-hint {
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
}`;function Ih(e){var n,t,a=ia("style");a.textContent=e,document.head.appendChild(a);var r=((n=(t=a.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return a.remove(),r}var Rn=null;function n1(){return Rn===null&&(Rn=t1,Ih("@scope {}")&&(Rn=`@scope {
`.concat(Rn,`
}`)),Ih("@layer sigma-gesture-hint {}")&&(Rn=`@layer sigma-gesture-hint {
`.concat(Rn,`
}`))),Rn}var a1=(function(){function e(n){ie(this,e),M(this,"hideTimeout",null),this.styleElement=ia("style"),this.styleElement.textContent=n1(),n.appendChild(this.styleElement),this.element=ia("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return oe(e,[{key:"show",value:function(t,a){var r=this,i=t==="touch"?a.sharedGestureTouchMessage:Qx?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},e1))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),
r1=(function(){function e(n){ie(this,e),M(this,"readBuffer",null),M(this,"fence",null),M(this,"result",new Uint8Array(4)),M(this,"generation",0),M(this,"readGeneration",0),M(this,"lastEvent",null),M(this,"active",!1),M(this,"dirty",!1),M(this,"rafId",null),M(this,"killed",!1),this.options=n}return oe(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,a=t.gl,
r=t.getFrameBuffer,i=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=ii(a,s.x,s.y,i(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(t)})}},{key:"poll",value:function(t){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(
this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(oi(l,c,u,d),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&
t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Nh=(function(){function e(n,t){ie(this,e),this.key=n,this.size=t}return oe(e,null,[{key:"compare",value:function(t,a){return t.size>a.size?-1:t.size<a.size||t.key>a.key?1:-1}}])})(),Oi=(function(){function e(){ie(this,e),M(this,"width",0),M(this,"height",0),M(this,"cellSize",0),M(this,"columns",0),M(this,"rows",0),M(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(t,a){this.width=t.width,this.height=t.height,this.cellSize=a,this.columns=Math.ceil(t.width/a),this.rows=Math.ceil(t.height/a),this.cells={}}},{key:"getIndex",value:function(t){var a=Math.floor(t.x/this.cellSize),r=Math.floor(t.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(t,a,r){
var i=new Nh(t,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var a=this.cells[t];a.sort(Nh.compare)}}},{key:"getLabelsToDisplay",value:function(t,a,r){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),p=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=f;g<=p;g++)for(var m=u;m<=d;m++){var y=g*this.columns+m,v=this.cells[y];if(v)for(var b=0;b<Math.min(l,v.length);b++)c.push(v[b].key)}else for(var x in this.cells)for(var k=this.cells[x],S=0;S<Math.min(l,k.length);S++)c.push(k[S].key);return c}}])})();function i1(e){var n=e.
graph,t=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;n.hasNode(c)&&n.forEachEdge(c,function(p){i.add(p)})}}catch(p){s.e(p)}finally{s.f()}var u=U(r),d;try{var f=function(){var g=d.value;if(o.has(g))return 1;n.forEachEdge(g,function(m,y,v,b){var x=v===g?b:v;r.has(x)&&i.add(m)})};for(u.s();!(d=u.n()).done;)f()}catch(p){u.e(p)}finally{u.f()}return Array.from(i)}var fa=150,ga=50,o1={both:0,node:1,label:2},s1={over:0,above:1,below:2,auto:3},Fh=12,l1=3,c1=(function(){function e(n){ie(this,e),M(this,"labelGrid",new Oi),M(this,"edgeAnchorGrid",new Oi),M(this,"displayedNodeLabels",new Set),M(this,"displayedEdgeLabels",new Set),M(this,"edgeLabelCandidates",[]),M(this,"renderedNodeLabels",new Set),
M(this,"labelSizeCache",new Map),M(this,"framePassPoints",new Float32Array(0)),M(this,"labelsDirty",!0),this.internals=n}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Oi,this.edgeAnchorGrid=new Oi}},{key:"processWebGLLabels",value:function(t){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=t.length;u<d;u++){var f=t[u],p=s[f];if(!(p.visibility==="hidden"||!p.label)){var g=p.labelFont||l,
m=c.get(g);m?m.push(p.label):c.set(g,[p.label])}}var y=U(c),v;try{for(y.s();!(v=y.n()).done;){var b=se(v.value,2),x=b[0],k=b[1],S=bi(x),T=S.family,_=S.weight,E=S.style,w=i.registerFont(T,_,E);i.ensureGlyphsReady(k,w)}}catch(C){y.e(C)}finally{y.f()}}},{key:"measureNodeLabel",value:function(t){var a,r;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=t.labelSize)!==null&&a!==void 0?a:14,c=t.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(t.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=bi(c),f=d.family,p=d.weight,g=d.style,m=o.registerFont(f,p,g),y=o.measureLabel(t.label,
l,m);return this.labelSizeCache.set(u,y),y}},{key:"nodeLabelBox",value:function(t,a){var r,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(t),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var p=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:En,g=a+p,m=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Di:0,y=u/2,v=d/2,b=y+m,x=v+m,k=f/2,S=0,T=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(g+y);break;case"above":T=-(g+k);break;case"below":T=g+k;break;case"over":break;default:S=g+y}var _=(l=t.labelAngle)!==null&&l!==void 0?l:0,E=ri({x:S,y:T},_),w=E.x,C=E.y,P=Math.abs(Math.cos(
_)),A=Math.abs(Math.sin(_)),D=P*b+A*x,L=A*b+P*x;return{minX:w-D,maxX:w+D,minY:C-L,maxY:C+L}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-fa,y:-ga}),s=this.internals.viewportToFramedGraph({x:r+fa,y:-ga}),l=this.internals.viewportToFramedGraph({x:-fa,y:i+ga}),c=this.internals.viewportToFramedGraph({x:r+fa,y:i+ga}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),p=Math.max(o.y,s.y,l.y,c.y),g=$t({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),m=function(G){var W=bn(g,G);return{x:(1+W.x)*r/2,y:(1-W.y)*i/2}},y=m({x:u,y:f}),v=m({x:d,y:f}),b=m({x:u,y:p}),
x=m({x:d,y:p}),k={x1:Math.min(y.x,v.x,b.x,x.x),y1:Math.min(y.y,v.y,b.y,x.y),x2:Math.max(y.x,v.x,b.x,x.x),y2:Math.max(y.y,v.y,b.y,x.y)},S=this.internals,T=S.settings,_=S.nodeDataCache,E=S.nodesWithForcedLabels,w=this.labelGrid.getLabelsToDisplay(t.ratio,T.labelDensity,k);Es(w,E);for(var C=0,P=w.length;C<P;C++){var A=w[C],D=_[A];if(!this.displayedNodeLabels.has(A)&&!(D.visibility==="hidden"||D.labelVisibility==="hidden")&&D.label&&!(D.x<u||D.x>d||D.y<f||D.y>p)){var L=this.internals.framedGraphToViewport(D),I=L.x,O=L.y,F=this.internals.scaleSize(D.size);!Jt(D)&&F<T.labelRenderedSizeThreshold||I<-fa-F||I>r+fa+F||O<-ga-F||O>i+ga+F||this.displayedNodeLabels.add(A)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,a=t.nodeDataCache,r=t.nodeDataTexture;if(!r)return{data:this.framePassPoints,
count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,p=a[f];if(p){var g=r.getIndex(f);g<0||(o[s*3]=g,o[s*3+1]=(u=_n[p.labelPosition||Ut.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=p.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(m){l.e(m)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var p=i[f];a&&p.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(je){
u.e(je)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var g,m,y,v=0,b=0,x=c.length;b<x;b++){var k=i[c[b]];v+=k.label.length}o.reallocate(v);for(var S=14,T=(g=s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&g!==void 0?g:En,_=Ut.labelPosition,E=(s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0||(y=y.font)===null||y===void 0?void 0:y.family)||"sans-serif",w=new Map,C=0,P=0,A=c.length;P<A;P++){var D,L,I,O,F=c[P],z=i[F],G=z.labelFont||E,W=w.get(G);if(W===void 0){var X=bi(G),q=X.family,ae=X.weight,Q=X.style;W=o.registerFont(q,ae,Q),w.set(G,W)}var ne={text:z.label,x:z.x,y:z.y,size:(D=z.labelSize)!==null&&D!==void 0?D:S,color:z.labelColor,nodeSize:z.size,margin:T,position:(L=z.labelPosition)!==null&&L!==void 0?L:_,hidden:!1,
forceLabel:Jt(z),type:"default",zIndex:(I=z.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:F,fontKey:W,labelAngle:(O=z.labelAngle)!==null&&O!==void 0?O:0,nodeIndex:l.getIndex(F)},vt=o.processLabel(F,C,ne);C+=vt}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],f=U(s),p;try{for(f.s();!(p=f.n()).done;){var g,m=p.value,y=o[m];if(!(!y||y.visibility==="hidden")&&!(a&&y.depth!==a)){var v=(g=u?.getIndex(m))!==null&&g!==void 0?g:-1;v<0||d.push({key:m,nodeIndex:v})}}}catch(vn){f.e(vn)}finally{f.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,k,S,T,_,E,w,C,P=d[b],A=P.key,D=P.nodeIndex,L=o[A],
I=this.displayedNodeLabels.has(A),O=I?this.measureNodeLabel(L):{width:0,height:0,textHeight:0},F=O.textHeight,z=O.width,G=O.height,W=0,X=0;if(I&&L.labelAttachment&&l){var q=l.getEntry(A,L.labelAttachment);if(q){var ae=L.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var Q=q.height/c;G+=Q+an,z=Math.max(z,q.width/c),X=ae==="below"?(Q+an)/2:-(Q+an)/2}else{var ne=q.width/c;z+=ne+an,G=Math.max(G,q.height/c),W=ae==="right"?(ne+an)/2:-(ne+an)/2}}}var vt=L.backdropColor?Wt(L.backdropColor):[255,255,255,255],je=L.backdropShadowColor?Wt(L.backdropShadowColor):[0,0,0,128],zt=vt.map(function(vn){return vn/255}),Kn=je.map(function(vn){return vn/255}),La=(x=L.backdropShadowBlur)!==null&&x!==void 0?x:12,Da=(k=L.backdropPadding)!==null&&k!==void 0?k:6,Ma=L.backdropBorderColor?Wt(L.backdropBorderColor):
[0,0,0,0],Zy=Ma.map(function(vn){return vn/255}),Jy=(S=L.backdropBorderWidth)!==null&&S!==void 0?S:0,Qy=(T=L.backdropCornerRadius)!==null&&T!==void 0?T:0,vu=(_=L.backdropLabelPadding)!==null&&_!==void 0?_:-1,ev=vu<0?Da:vu,tv=(E=o1[(w=L.backdropArea)!==null&&w!==void 0?w:"both"])!==null&&E!==void 0?E:0,nv={key:A,nodeIndex:D,label:L.label,labelWidth:z,labelHeight:G,textHeight:F,type:"default",position:L.labelPosition||Ut.labelPosition,labelAngle:(C=L.labelAngle)!==null&&C!==void 0?C:0,backdropColor:zt,backdropShadowColor:Kn,backdropShadowBlur:La,backdropPadding:Da,backdropBorderColor:Zy,backdropBorderWidth:Jy,backdropCornerRadius:Qy,backdropLabelPadding:ev,backdropArea:tv,labelBoxOffset:[W,X]};i.processBackdrop(b,nv)}i.invalidateBuffers(),i.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,a){
var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=Ge.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=o[f];!p||p.visibility==="hidden"||a&&p.labelDepth!==a||!l&&!p.labelBackgroundColor||c.push(f)}}catch(D){u.e(D)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var g=0;g<c.length;g++){var m,y,v,b,x=c[g],k=o[x],S=(m=s?.getIndex(x))!==null&&m!==void 0?m:-1;if(!(S<0)){var T=this.measureNodeLabel(k),_=T.width,E=T.height,w=T.textHeight,C=Ln(this.internals.pickingState,"nodeLabel",x)||Ln(this.internals.pickingState,"node",x),P=k.labelBackgroundColor?Ye(k.labelBackgroundColor):Ye("transparent"),A={nodeIndex:S,id:xn(C),color:P,labelWidth:_,labelHeight:E,textHeight:w,positionMode:(y=
_n[k.labelPosition||Ut.labelPosition])!==null&&y!==void 0?y:0,labelAngle:(v=k.labelAngle)!==null&&v!==void 0?v:0,padding:(b=k.labelBackgroundPadding)!==null&&b!==void 0?b:Di};i.processLabelBackground(g,A)}}i.invalidateBuffers(),i.render(t)}}},{key:"cacheAttachments",value:function(t){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var p=l.getNodeAttributes(d),g=this.measureNodeLabel(f),m=g.width,y=g.height,v={node:d,attributes:p,pixelRatio:i,labelWidth:m,labelHeight:y};r.renderAttachment(d,f.labelAttachment,v)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},
{key:"renderAttachments",value:function(t,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),p;try{for(f.s();!(p=f.n()).done;){var g,m,y,v,b=p.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var k=i.getEntry(b,x.labelAttachment);if(k){var S=(g=u?.getIndex(b))!==null&&g!==void 0?g:-1;if(!(S<0)){var T=this.measureNodeLabel(x),_=T.width,E=T.height,w=T.textHeight,C=(m=Od[x.labelAttachmentPlacement||"below"])!==null&&m!==void 0?m:0;o.processAttachment(d,{nodeIndex:S,atlasX:k.x,atlasY:k.y,atlasW:k.width,atlasH:k.height,attachWidth:k.width/c,attachHeight:k.height/
c,positionMode:(y=_n[x.labelPosition||Ut.labelPosition])!==null&&y!==void 0?y:0,attachmentPlacement:C,labelWidth:_,labelHeight:E,textHeight:w,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),d++}}}}}}catch(P){f.e(P)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(Ja),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,a=t.graph,r=t.stateManager,i=t.settings,o=t.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=i1({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});Es(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=
new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=r.extremities(d),p=i[f[0]],g=i[f[1]],m=o[d];!m||!p||!g||m.visibility==="hidden"||m.labelVisibility==="hidden"||p.visibility==="hidden"||g.visibility==="hidden"||t&&m.labelDepth!==t||m.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(t,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),p=U(f),g;try{for(p.s();!(g=p.n()).done;){var m=g.value;this.displayedEdgeLabels.add(m)}}catch(ne){p.
e(ne)}finally{p.f()}if(f.length!==0){if(this.labelsDirty){var y,v,b=0,x=U(f),k;try{for(x.s();!(k=x.n()).done;){var S=k.value;b+=s[S].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var T=(y=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&y!==void 0?y:5,_="over",E=0,w=U(f),C;try{for(w.s();!(C=w.n()).done;){var P,A,D=C.value,L=i.extremities(D),I=L[0],O=L[1],F=o[I],z=o[O],G=s[D],W=u.getIndex(I),X=u.getIndex(O),q=d.getIndex(D),ae={text:G.label,x:(F.x+z.x)/2,y:(F.y+z.y)/2,size:Fh,color:G.labelColor,nodeSize:0,nodeIndex:-1,margin:T,position:(P=G.labelPosition)!==null&&P!==void 0?P:_,hidden:!1,forceLabel:Jt(G),type:"default",zIndex:(A=G.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:D,fontKey:"",labelAngle:0,sourceX:F.x,sourceY:F.
y,targetX:z.x,targetY:z.y,sourceSize:F.size,targetSize:z.size,sourceShape:F.shape||"circle",targetShape:z.shape||"circle",edgeSize:G.size,offset:0,edgeAttributes:G,sourceNodeIndex:W,targetNodeIndex:X,edgeIndex:q},Q=c.processEdgeLabel(D,E,ae);E+=Q}}catch(ne){w.e(ne)}finally{w.f()}c.invalidateBuffers()}c.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=Ge.edgeLabel.writesPickingThisFrame(this.internals),p=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",m=this.filterEdgeLabelsForDepth(a),y=[],v=U(m),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!f&&
!c[x].labelBackgroundColor||y.push(x)}}catch(F){v.e(F)}finally{v.f()}if(y.length!==0){s.reallocate(y.length);for(var k=0;k<y.length;k++){var S,T,_,E=y[k],w=c[E],C=w.label,P=l.measureLabelAtlasWidth(C),A=(S=w.labelPosition)!==null&&S!==void 0?S:g,D=typeof A=="string"&&(T=s1[A])!==null&&T!==void 0?T:0,L=Ln(this.internals.pickingState,"edgeLabel",E)||Ln(this.internals.pickingState,"edge",E),I=w.labelBackgroundColor?Ye(w.labelBackgroundColor):Ye("transparent"),O={edgeIndex:d.getIndex(E),baseFontSize:Fh,totalTextWidth:P,positionMode:D,margin:p,padding:(_=w.labelBackgroundPadding)!==null&&_!==void 0?_:l1,color:I,id:xn(L),edgeAttributes:w};s.processEdgeLabelBackground(k,E,O)}s.invalidateBuffers(),s.render(t)}}}}])})(),u1=(function(){function e(n,t,a,r){ie(this,e),M(this,"nodeStates",new Map),M(this,
"edgeStates",new Map),M(this,"hovered",null),M(this,"dirtyNodes",new Set),M(this,"dirtyEdges",new Set),M(this,"graphStateChanged",!1),M(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=bs(r)}return oe(e,[{key:"getNodeState",value:function(t){t=""+t;var a=this.nodeStates.get(t);return a||(a=od(this.customNodeStateDefaults),this.nodeStates.set(t,a)),a}},{key:"getEdgeState",value:function(t){t=""+t;var a=this.edgeStates.get(t);return a||(a=sd(this.customEdgeStateDefaults),this.edgeStates.set(t,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,a=U(this.nodeStates),r;try{for(a.
s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.isHighlighted&&t.add(o)}}catch(l){a.e(l)}finally{a.f()}return t}},{key:"setNodeState",value:function(t,a){t=""+t;var r=this.getNodeState(t);if(ra(r,a)){var i=H(H({},r),a);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,a){t=""+t;var r=this.getEdgeState(t);if(ra(r,a)){var i=H(H({},r),a);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(ra(this.graphState,t)){var a=H(H({},this.graphState),t);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=
!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,a){var r=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(ra(l,a)){var c=H(H({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,a){var r=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(ra(l,a)){var c=H(H({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var a=U(t),r;try{for(a.s();!(r=
a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(t){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},
{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds($i("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds($i("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=bs(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,a){this.hovered&&this.hovered.key===a&&$i(t).includes(this.hovered.kind)&&(this.hovered=null)}},
{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFrom\
Edges",value:function(){var t,a=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=se(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(
s,H(H({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),zh=1,Gh=2,Oh=3,Bh=4,d1=(function(e){function n(t,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,
n),l=Se(this,n),M(l,"nodeReducer",null),M(l,"edgeReducer",null),M(l,"stageCanvas",null),M(l,"mouseLayer",null),M(l,"gestureHint",null),M(l,"extraElements",{}),M(l,"webGLContext",null),M(l,"pickingFrameBuffer",null),M(l,"pickingTexture",null),M(l,"pickingDepthBuffer",null),M(l,"activeListeners",{}),M(l,"nodeVariableEntries",[]),M(l,"edgeVariableEntries",[]),M(l,"edgePathsByName",new Map),M(l,"nodeProgramIndex",{}),M(l,"edgeProgramIndex",{}),M(l,"edgeTextureIndexCache",{}),M(l,"nodeGraphCoords",{}),M(l,"nodeExtent",{x:[0,1],y:[0,1]}),M(l,"matrix",Xe()),M(l,"invMatrix",Xe()),M(l,"correctionRatio",1),M(l,"frameId",0),M(l,"customBBox",null),M(l,"gpuTimerExt",void 0),M(l,"activeGpuTimerQuery",null),M(l,"pendingGpuTimerQueries",[]),M(l,"normalizationFunction",mi({x:[0,1],y:[0,1]})),M(l,"graphToVi\
ewportRatio",1),M(l,"pickingState",Ox()),M(l,"prevNodeVisibilities",{}),M(l,"width",0),M(l,"height",0),M(l,"autoRescaleFrozen",!1),M(l,"stylesDeclaration",null),M(l,"resolvedStageStyle",{}),M(l,"renderFrame",null),M(l,"contextLost",!1),M(l,"pendingProcess","full"),M(l,"needToRefreshState",!1),M(l,"checkEdgesEventsFrame",null),M(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),M(l,"depthLayers",J(ci)),M(l,"customLayerPrograms",new Map),M(l,"nodeShapeSlug",null),M(l,"sdfAtlas",null),M(l,"depthRanges",{nodes:{},edges:{}}),M(l,"nodeBaseDepth",{}),M(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,p=f===void 0?{}:f,g=c.nodeReducer,m=c.edgeReducer,y=c.customNodeState,v=c.customEdgeState,b=c.customGraphState;l.stateManager=new u1(function(){return l.scheduleStateRefresh()},
y,v,b);var x=u??ud;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:hi.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:hi.edges,stage:d.stage}:hi,l.nodeReducer=g??null,l.edgeReducer=m??null;var k=xs(l.stylesDeclaration.nodes);l.nodeReducer&&(k.dependency="graph-state"),l.edgeStyleAnalysis=xs(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=_s(l.stylesDeclaration.stage,l.stateManager.graphState));var S=yd(p);if(vi(S),S.enableNodeDrag){var T=k.xAttribute,_=k.yAttribute;if((!T||!_)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attri\
bute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(md(t),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new Gx(t,function(z,G){for(var W=0;W<z.length;W++){var X=l.stateManager.getEdgeState(z[W]);X.parallelIndex=W,X.parallelCount=G}});var E=new zx(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(z,G){return l.emit(z,G)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:J(ci),!(d!=null&&d.nodes)&&!si.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".concat(si.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!li.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".
concat(li.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Ys(l.depthLayers),edges:new Ys(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=ia("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var w=new Sh(l.webGLContext),C=new Zs(l.webGLContext,{channels:1}),P=new kh(l.webGLContext),A=new Zs(l.webGLContext,{channels:4}),D=l.webGLContext,L=new r1({gl:D,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.
pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(G,W){var X;return Hh(l.internals,(X=l.pickingState.lookup[G])!==null&&X!==void 0?X:null,W)}}),I=l.initPrograms(x,S),O=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,F=null;return O&&Object.keys(O).length>0&&(F=new xh(D,O,function(){return l.scheduleRender()})),l.internals=H(H({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:x,pixelRatio:ja(),graph:t,stateManager:l.stateManager,dragManager:E,hoverResolver:L,nodeStyleAnalysis:k,pickingState:l.pickingState},I),{},{attachmentManager:F,nodeDataTexture:w,nodeFrameTexture:C,edgeDataTexture:P,edgeFrameTexture:A,getDimensions:function(){return l.
getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(G){return l.getHitAtPosition(G)},setNodeState:function(G,W){return l.setNodeState(G,W)},setEdgeState:function(G,W){return l.setEdgeState(G,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(G){return l.viewportToFramedGraph(G)},viewportToGraph:function(G){return l.viewportToGraph(G)},framedGraphToViewport:function(G){return l.framedGraphToViewport(G)},scaleSize:function(G){return l.scaleSize(G)},emit:function(G,W){return l.emit(G,W)}}),l.labelRenderer=new c1(l.internals),l.resize(),
l.initializeWebGLLabels(),l.camera=new _h,l.bindCameraHandlers(),l.mouseCaptor=new Px(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Fx(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return ke(n,e),oe(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new wn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(
a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},
{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),
this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=fs(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=oi.apply(void 0,J(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return Vx(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return qx({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.
bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Kx(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.
internals.nodeShapeMap[a.shape]]:sa(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=Jx({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,q){return a.labelRenderer.nodeLabelBox(X,q)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=
mi(this.customBBox||this.nodeExtent);var f=new _h,p=$t(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",m=!1;Gi(this.pickingState,"node");for(var y=r.nodes(),v=0,b=y.length;v<b;v++){var x=y[v],k=this.internals.nodeDataCache[x],S=this.nodeGraphCoords[x];k.x=S.x,k.y=S.y,this.normalizationFunction.applyTo(k),k.visibility!==this.prevNodeVisibilities[x]&&(m=!0),typeof k.label=="string"&&k.visibility!=="hidden"&&k.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,k.size,this.framedGraphToViewport(k,{matrix:p})),g&&k.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(
x,k.size,this.framedGraphToViewport(k,{matrix:p}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(y.length);var T=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var _=this.internals.nodeDataCache,E=U(this.depthLayers),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=this.itemBuckets.nodes.getSorted(C,function(W){return _[W].zIndex});if(P.length!==0){this.depthRanges.nodes[C]=[{offset:T,count:P.length}];var A=U(P),D;try{for(A.s();!(D=A.n()).done;){var L=D.value;this.nodeBaseDepth[L]=C,Lh(this.pickingState,"node",L),this.addNodeToProgram(L,T++)}}catch(W){A.e(W)}finally{A.f()}}}}catch(W){E.e(W)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var I=0,O=y.length;I<O;I++)this.prevNodeVisibilities[y[I]]=this.internals.nodeDataCache[y[I]].
visibility;this.labelRenderer.processWebGLLabels(y);var F=U(this.customLayerPrograms.values()),z;try{for(F.s();!(z=F.n()).done;){var G=z.value.program;G.cacheData&&G.cacheData()}}catch(W){F.e(W)}finally{F.f()}return m}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;Gi(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(g){return o[g].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.edgeBaseDepth[p]=c,Lh(this.pickingState,"edge",p),this.addEdgeToProgram(
p,i++)}}catch(g){d.e(g)}finally{d.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(Cs(this.depthRanges.nodes,r,o),Rs(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(Cs(this.depthRanges.edges,r,o),Rs(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){
return a.cleanCameraState(i,r.cameraPanBoundaries&&re(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=H({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],p=se(c.y,2),g=p[0],m=p[1],y=[this.graphToViewport({x:d,y:g},{cameraState:a}),
this.graphToViewport({x:f,y:g},{cameraState:a}),this.graphToViewport({x:d,y:m},{cameraState:a}),this.graphToViewport({x:f,y:m},{cameraState:a})],v=1/0,b=-1/0,x=1/0,k=-1/0;y.forEach(function(L){var I=L.x,O=L.y;v=Math.min(v,I),b=Math.max(b,I),x=Math.min(x,O),k=Math.max(k,O)});var S=b-v,T=k-x,_=this.getDimensions(),E=_.width,w=_.height,C=0,P=0;if(S>=E?b<E-o?C=b-(E-o):v>o&&(C=v-o):b>E+o?C=b-(E+o):v<-o&&(C=v+o),T>=w?k<w-o?P=k-(w-o):x>o&&(P=x-o):k>w+o?P=k-(w+o):x<-o&&(P=x+o),C||P){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),D=this.viewportToFramedGraph({x:C,y:P},{cameraState:a});C=D.x-A.x,P=D.y-A.y,l.x+=C,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=$t(
a,r,i,o),this.invMatrix=$t(a,r,i,o,!0),this.correctionRatio=hs(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=H({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Bx(this.pickingState,this.internals),$x(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.
renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=
c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=Ge.edge.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var p=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),m=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(p.bindFramebuffer(p.FRAMEBUFFER,
this.pickingFrameBuffer),p.viewport(0,0,g,m),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Oh),this.internals.edgeDataTexture.bind(Bh),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(zh),this.internals.settings.renderLabels){
this.labelRenderer.computeDisplayedNodeLabels();var y=this.labelRenderer.buildFramePassPoints(),v=y.data,b=y.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(Gh)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=U(this.customLayerPrograms.values()),k;try{for(x.s();!(k=x.n()).done;){var S=k.value.program;S.preRender&&S.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.blendFunc(p.ONE,p.ONE_MINUS_SRC_ALPHA);var T=!this.internals.settings.hideLabelsOnMove||!o,_=U(this.depthLayers),E;try{for(_.s();!(E=_.n()).done;){var w=E.value,C=U(
this.customLayerPrograms.values()),P;try{for(C.s();!(P=C.n()).done;){var A=P.value;A.depth===w&&A.program.render(d)}}catch(ne){C.e(ne)}finally{C.f()}var D=this.depthRanges.edges[w];if(D&&(!this.internals.settings.hideEdgesOnMove||!o)){var L=U(D),I;try{for(L.s();!(I=L.n()).done;){var O=I.value,F=O.offset,z=O.count;z>0&&this.edgeProgram.render(f,F,z)}}catch(ne){L.e(ne)}finally{L.f()}}this.internals.settings.renderEdgeLabels&&T&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ge.edgeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderEdgeLabels(d,w)),this.labelRenderer.cacheAttachments(w),this.labelRenderer.renderBackdrops(H(H({},d),{},{pickingFrameBuffer:null}),w);var G=this.depthRanges.nodes[w];if(G){var W=U(G),X;try{for(W.s();!(X=
W.n()).done;){var q=X.value,ae=q.offset,Q=q.count;Q>0&&this.nodeProgram.render(d,ae,Q)}}catch(ne){W.e(ne)}finally{W.f()}}T&&(this.labelRenderer.renderAttachments(H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderLabelBackgrounds(Ge.nodeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,w))}}catch(ne){_.e(ne)}finally{_.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(p.bindFramebuffer(p.READ_FRAMEBUFFER,this.pickingFrameBuffer),p.bindFramebuffer(p.DRAW_FRAMEBUFFER,null),p.blitFramebuffer(0,0,g,m,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,p.COLOR_BUFFER_BIT,p.NEAREST)),this.internals.
settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=H({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=
this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,
r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<
l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],p=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:r[f])!==null&&c!==void 0?c:p.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(Ts(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.
nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},kn(this.internals.nodesWithForcedLabels,a,Jt(o)),kn(this.internals.nodesWithBackdrop,a,As(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){Dh(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.
delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,p=d.spread.compute(i.parallelIndex,i.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(p=-p),r[d.spread.variable]=p}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.
getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(ws(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,kn(this.internals.edgesWithForcedLabels,a,Jt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Dh(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.
delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges=
{},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Gi(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Gi(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.
apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(J(pi(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(Ln(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,f=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,p=this.edgeProgram.resolveEdgeIds(s,d,f),g=p.pathId,m=p.headId,y=p.tailId,v=p.headLengthRatio,b=p.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.
getIndex(c),s.size,v,b,g,m,y),this.edgeProgram.process(Ln(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,
labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Oh,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:Gh,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Bh,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:zh,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error(
'Sigma: layer "'.concat(a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();
if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,
1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=gh(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,p=s.framePass,g=s.shapeSlug,m=s.shapeNameToIndex,y=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=p,this.nodeVariableEntries=Object.entries(v),g&&(this.nodeShapeSlug=g);var b=ph(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,
a?.nodes),x=b.edgeProgram,k=b.createLabelPrograms,S=b.framePass,T=b.variables,_=b.paths;return this.createEdgeLabelPrograms=k,this.edgeProgram=x,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(T),this.edgePathsByName=new Map(_.map(function(E){return[E.name,E]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:m??null,nodeGlobalShapeIds:y??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===
null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=ia(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?
this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",H({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.
extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current lay\
ers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"\
setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNode\
DisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState(
{isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new a1(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&Wx(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.
resolvedStageStyle=_s(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return H({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return H({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return H({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=
r,vi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=H(H({},this.internals.settings),a),vi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=ja(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.
settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(J(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.
emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){a.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;
this.refreshNodeState(u)&&(s=!0)}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){a.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.refreshEdgeState(p)&&(s=!0)}}catch(g){d.e(g)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,
d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var p;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?p=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:p=sa(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,p].concat(J(pi(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var g=this.nodeProgramIndex[a];return g!==void 0&&(this.addNodeToProgram(a,g),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var m=this.internals.graph.getNodeAttributes(
a),y=this.stateManager.getNodeState(a),v=r.size,b=r.shape,x=r.depth,k=r.zIndex,S=r.labelAttachment,T=r.rotationAlignment,_=r.labelRotationAlignment,E=r.color;Ts(this.stylesDeclaration.nodes,m,y,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,m,y);var w=this.nodeGraphCoords[a],C=r.x!==w.x||r.y!==w.y;if(C&&(w.x=r.x,w.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),kn(this.internals.nodesWithForcedLabels,a,Jt(r)),kn(this.internals.nodesWithBackdrop,a,As(r)),C||r.size!==v||r.shape!==
b||r.rotationAlignment!==T||r.labelRotationAlignment!==_||r.color!==E){var P,A;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:A=sa(r.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[a,r.x,r.y,r.size,A].concat(J(pi(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var D=this.nodeProgramIndex[a];return D!==void 0&&(this.addNodeToProgram(a,D),this.nodeProgram.invalidateBuffers()),r.zIndex!==k}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];
i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,f=r.zIndex,p=r.size,g=r.path,m=r.selfLoopPath,y=r.parallelPath,v=r.head,b=r.tail;ws(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),kn(this.internals.edgesWithForcedLabels,a,Jt(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var k=r.size!==p||r.path!==g||r.selfLoopPath!==m||r.parallelPath!==y||r.head!==v||r.tail!==b;if(k)
this.addEdgeToProgram(a,x),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),T=this.internals.graph.target(a),_=this.internals.nodeDataCache[S],E=this.internals.nodeDataCache[T],w=this.edgeTextureIndexCache[a];this.edgeProgram.process(Ln(this.pickingState,"edge",a),x,_,E,r,w),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(_){return r.addNode(_)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(_){return r.addEdge(_)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===
null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var p,g,m=""+u[d],y=(p=this.internals.nodeDataCache[m])===null||p===void 0?void 0:p.labelAttachment;if(this.updateNode(m),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[m])!==null&&g!==void 0&&g.labelAttachment||y)&&this.internals.attachmentManager.invalidateNode(m),i){var v=this.nodeProgramIndex[m];if(v===void 0)throw new Error('Sigma: node "'.concat(m,`" can't be repaint`));this.addNodeToProgram(m,v)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,k=b.length;x<k;x++){var S=""+b[x];if(this.updateEdge(S),i){var T=this.edgeProgramIndex[S];if(T===void 0)throw new Error('Sigma: edge "'.concat(
S,`" can't be repaint`));this.addEdgeToProgram(S,T)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh(H(H({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof d=="number"&&(r=Math.max(r,d));var p=r/o,g={x:this.width/2,y:this.
height/2},m=this.viewportToFramedGraph(a),y=this.viewportToFramedGraph(g);return{angle:s,x:(m.x-y.x)*(1-p)+l,y:(m.y-y.y)*(1-p)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?$t(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=bn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.
y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?$t(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=bn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.
framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],f=d.x,p=d.y;f<i&&(i=f),f>o&&(o=f),p<s&&(s=p),p>l&&(l=p)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},
{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.
kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(g){c.e(g)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=
null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var p in this.extraElements)this.extraElements[p].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?
arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(gi),jh=d1;var e_=Ve(Xt());function Vh(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function Xh(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=Vh(t,0),i=Vh(a,0),o=`
`.concat(ca,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function qh(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function Yh(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=qh(t,0),i=qh(a,0),o=`
`.concat(ca,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function Kh(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function Zh(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=Kh(t,0),i=Kh(a,0),o=`
`.concat(ca,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var h1="pixels",f1="butt";function g1(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function p1(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function Jh(e){var n,t,a,r,i,o,s,l=e??{},c=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},u=(t=l.gapColor)!==null&&t!==void 0?t:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,p=(s=l.cap)!==null&&s!==void 0?s:f1,g=g1(l.solidExtremities),m=p1(l.solidMargin),
y=$a(c,"dashColor"),v=[d.dashSize,d.gapSize,d.dashOffset].map(function(A){var D;return((D=A.mode)!==null&&D!==void 0?D:h1)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:v},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[g.tail?1:0,g.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[m.tail,m.head]}],x=J(y.attributes),k=y.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var T=$a(u,"gapColor");S=T.glsl,x.push.apply(x,J(T.attributes)),k=k||T.needsNodeColors}var _=!("value"in d.dashSize),E=!("value"in d.gapSize),w=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(A){if("value"in d[A])b.push({name:"u_".concat(A),type:"float",value:d[A].value});else{var D;x.push({name:"\
a_".concat(A),size:1,type:WebGL2RenderingContext.FLOAT,source:d[A].attribute}),b.push({name:"u_".concat(A),type:"float",value:(D=d[A].default)!==null&&D!==void 0?D:0})}});var C=function(D,L){return L?"(v_".concat(D," > 0.0 ? v_").concat(D," : u_").concat(D,")"):"u_".concat(D)},P=`
// Dashed pattern layer with antialiased boundaries
// Uniforms:
//   u_dashSize: size of each dash (or default when using attribute)
//   u_gapSize: size of gaps between dashes (or default when using attribute)
//   u_dashOffset: offset to shift the pattern (or default when using attribute)
//   u_sizeMode: vec3 indicating if values are thickness-relative (x=dash, y=gap, z=offset)
//   u_align: pattern alignment (0=start, 0.5=center, 1=end)
//   u_solidExtremities: vec2(tail, head) - 1.0 means solid, 0.0 means dashed
//   u_solidMargin: vec2(tail, head) - extra solid margin in pixels
`.concat(_?"// Varying: v_dashSize for per-edge dash size":"",`
`).concat(E?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(w?"// Varying: v_dashOffset for per-edge dash offset":"",`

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
  float dashSizeValue = `).concat(C("dashSize",_),`;
  float gapSizeValue = `).concat(C("gapSize",E),`;
  float dashOffsetValue = `).concat(C("dashOffset",w),`;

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
  vec4 gapColor = `).concat(S,`;

  // Blend between gap and dash colors
  return mix(gapColor, dashColor, dashAlpha);
}
`);return{name:"dashed",glsl:P,uniforms:b,attributes:x,needsNodeColors:k}}function Qh(e){var n=e??{},t=n.segments,a=t===void 0?16:t,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Wi(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,r=n.rotateWithCamera,i=r===void 0?!1:r,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Ws("step"),`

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
const float STEP_INNER_CORNER_SKIP_FACTOR = `.concat(le(c),`;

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:p,cornerSkipGlsl:g,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function el(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,r=n.rotateWithCamera,i=r===void 0?!1:r,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(Ws("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function ef(e){var n=e??{},t=n.lengthRatio,a=t===void 0?5:t,r=n.widthRatio,i=r===void 0?4:r,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var r_=Ve(Tn());var s_=Ve(Xt());function Ui(e,n){return{type:"number",default:e,variable:n?.variable}}function tf(e,n){return{type:"color",default:e,variable:n?.variable}}function Hi(e,n){return{type:"string",default:e,variable:n?.variable}}function nf(e,n){return{type:"boolean",default:e,variable:n?.variable}}function ji(e,n){return{type:{enum:e},default:n,variable:!1}}function af(e,n){return{type:"array",items:e,minItems:n?.minItems}}function tl(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function m1(e){if(Array.isArray(e))return tl(e)}function y1(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function v1(e,n){if(e){if(typeof e=="string")return tl(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?tl(e,n):void 0}}function b1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function pa(e){return m1(e)||y1(e)||v1(e)||b1()}function qi(e){"@babel/helpers - typeof";return qi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},qi(e)}function nl(e){return qi(e)==="object"&&e!==null&&"attribute"in e}function rf(e){return typeof e=="string"}function Vi(e){return qi(e)==="object"&&e!==null&&"attribute"in e}function x1(e){var n=e.filter(function(y){return y.fill}).length,t=le(n||1),a=e.flatMap(function(y,v){if(y.fill)return[];var b=y.size,x=y.mode,k=x==="pixels",S;return Vi(b)?S="v_borderSize_".concat(v+1):S=le(typeof b=="number"?b:0),k?[
"  float borderSize_".concat(v+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(v+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),r=e.flatMap(function(y,v){return y.fill?[]:["borderSize_".concat(v+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(y,v){return y.fill?["  float borderSize_".concat(v+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(y,v){return"  float boundary_".concat(v+1," = boundary_").concat(v," - borderSize_").concat(v+1,";")}).join(`
`),l=e.map(function(y,v){var b=y.color;return nl(b)?"  vec4 borderColor_".concat(v+1," = v_borderColor_").concat(v+1,";"):"  vec4 borderColor_".concat(v+1," = u_borderColor_").concat(v+1,";")}).join(`
`),c=e.map(function(y,v){return"  borderColor_".concat(v+1,`.a *= bias;
  if (borderSize_`).concat(v+1," <= 2.0 * context.aaWidth) { borderColor_").concat(v+1," = ").concat(v===0?"borderColor_1":"borderColor_".concat(v),"; }")}).join(`
`),u=e.map(function(y,v){return v===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(v,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(v+1,", borderColor_").concat(v,", (context.sdf - boundary_").concat(v,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(v+1,`) {
    color = borderColor_`).concat(v+1,`;
  } else `)}).join(""),d=[].concat(pa(e.flatMap(function(y,v){var b=y.color;return nl(b)?["vec4 v_borderColor_".concat(v+1)]:[]})),pa(e.flatMap(function(y,v){var b=y.size;return Vi(b)?["float v_borderSize_".concat(v+1)]:[]}))),f=e.flatMap(function(y,v){var b=y.color;return rf(b)?["vec4 u_borderColor_".concat(v+1)]:[]}),p=[].concat(pa(d),pa(f)).join(", "),g=Vi(e[0].size),m=`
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
  float fillBorderSize = (shapeDepth - (`).concat(i,")) / ").concat(t,`;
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
`);return m}function of(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=t.flatMap(function(l,c){var u=l.color;return rf(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:Oa(u)}]:[]}),s=[].concat(pa(t.flatMap(function(l,c){var u=l.color;return nl(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),pa(t.flatMap(function(l,c){var u=l.size;return Vi(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:x1(t)}}var h_={borders:af({size:Ui(.1,{variable:!0}),color:tf("#000000",{variable:!0}),mode:ji(["relative","pixels"],"relative"),fill:nf(!1)})};var df=Ve(Xt());function S1(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function k1(e,n){if(e==null)return{};var t,a,r=S1(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)t=i[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}function T1(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function hf(e){var n=T1(e,"string");return typeof n=="symbol"?n:n+""}function Ht(e,n,t){return(n=hf(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,
configurable:!0,writable:!0}):e[n]=t,e}function sf(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,a)}return t}function Oe(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?sf(Object(t),!0).forEach(function(a){Ht(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):sf(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function al(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function w1(e){if(Array.isArray(e))return al(e)}function _1(e){if(typeof Symbol<"u"&&
e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function E1(e,n){if(e){if(typeof e=="string")return al(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?al(e,n):void 0}}function A1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ll(e){return w1(e)||_1(e)||E1(e)||A1()}function et(e,n,t,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}et=function(i,o,s,l){function c(u,d){et(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},et(e,n,t,a)}function Mn(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return et(b,"_invoke",(function(x,k,S){var T,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(L,I){return T=L,_=0,E=e,A.n=I,o}};function D(L,I){for(_=L,E=I,n=0;!P&&
w&&!O&&n<C.length;n++){var O,F=C[n],z=A.p,G=F[2];L>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=L<2&&z<F[1])?(_=0,A.v=I,A.n=F[1]):z<G&&(O=L<3||F[0]>I||I>G)&&(F[4]=L,F[5]=I,A.n=G,_=0))}if(O||L>1)return o;throw P=!0,I}return function(L,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),_=I,E=O;(n=_<2?e:E)||!P;){T||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,T){if(_||(L="next"),n=T[L]){if(!(n=n.call(T,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,_<2&&(_=0)}else _===1&&(n=T.return)&&n.call(T),_<2&&(E=TypeError("The iterator does not provide a '"+L+"' method"),_=1);T=e}else if((n=(P=A.n<0)?E:x.call(k,A))!==o)break}catch(F){T=e,_=1,E=F}finally{w=1}}return{value:n,done:P}}})(p,m,y),!0),b}var o={};function s(){}
function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(et(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,et(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,et(d,"constructor",c),et(c,"constructor",l),l.displayName="GeneratorFunction",et(c,r,"GeneratorFunction"),et(d),et(d,r,"Generator"),et(d,a,function(){return this}),et(d,"toString",function(){return"[object Generator]"}),(Mn=function(){return{w:i,m:f}})()}function Xi(e){return Xi=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Xi(e)}function ff(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,
[],function(){}))}catch{}return(ff=function(){return!!e})()}function C1(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function R1(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return C1(e)}function L1(e,n,t){return n=Xi(n),R1(e,ff()?Reflect.construct(n,t||[],Xi(e).constructor):n.apply(e,t))}function rl(e,n){return rl=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},rl(e,n)}function D1(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),
Object.defineProperty(e,"prototype",{writable:!1}),n&&rl(e,n)}function gf(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function lf(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,hf(a.key),a)}}function pf(e,n,t){return n&&lf(e.prototype,n),t&&lf(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function cf(e,n,t,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,r)}function cl(e){return function(){var n=this,t=arguments;return new Promise(function(a,r){var i=e.apply(n,t);function o(l){cf(i,a,r,o,s,"next",l)}function s(l){cf(i,a,r,o,s,"throw",l)}o(void 0)})}}var ul={size:{mode:"max",value:512},objectFit:"\
cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},M1=1;function il(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),t&&i.setAttribute("crossOrigin",t),i.src=e})}function P1(e){return ol.apply(this,arguments)}function ol(){return ol=cl(Mn().m(function e(n){var t,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return Mn().w(function(y){for(;;)switch(y.n){case 0:if(t=m.length>1&&m[1]!==void 0?m[1]:{},a=t.size,r=t.crossOrigin,r!=="use-credentials"){y.n=2;break}return y.n=1,fetch(n,{credentials:"include"});case 1:i=y.v,y.n=4;break;case 2:return y.n=3,fetch(n);case 3:i=y.
v;case 4:return y.n=5,i.text();case 5:if(o=y.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){y.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),p=URL.createObjectURL(f),g=il(p),g.finally(function(){return URL.revokeObjectURL(p)}),y.a(2,g)}},e)})),ol.apply(this,arguments)}function I1(e){return sl.apply(this,arguments)}function sl(){return sl=cl(Mn().m(function e(n){var t,a,r,i,o,s,l=arguments;return Mn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?
l[1]:{},r=a.size,i=a.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,P1(n,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,il(n,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,il(n,{crossOrigin:i});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),sl.apply(this,arguments)}function N1(e,n,t){var a=t.objectFit,r=t.size,i=t.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=n.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function F1(e,n,t){
for(var a=n.canvas,r=a.width,i=a.height,o=[],s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=0,p=e.length;f<p;f++){var g=e[f],m=g.key,y=g.image,v=g.sourceSize,b=g.sourceX,x=g.sourceY,k=g.destinationSize,S=k+M1;l+S>i||s+S>r&&l+S+c>i||(s+S>r&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:m,image:y,sourceX:b,sourceY:x,sourceSize:v,destinationX:s,destinationY:l,destinationSize:k}),d[m]={x:s,y:l,size:k},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var T=u,_=l+c,E=0,w=o.length;E<w;E++){var C=o[E],P=C.image,A=C.sourceSize,D=C.sourceX,L=C.sourceY,I=C.destinationSize,O=C.destinationX,F=C.destinationY,z=I/A,G=Math.max(D,0),W=Math.max(L,0),X=Math.min(D+A,P.width)-G,q=Math.min(L+A,P.height)-W;n.drawImage(P,G,W,X,q,O+(G-D)*z,F+(W-L)*z,X*z,q*z)}return{atlas:d,texture:n.getImageData(0,0,T,_),cursor:{x:s,y:l,rowHeight:c,
maxRowWidth:u}}}function z1(e,n,t){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:Oe({},a),textures:ll(r.slice(0,-1)),cursor:Oe({},i)},s=[];for(var l in n){var c,u=n[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(Oe({key:l},u))}}for(var f=function(){var g=F1(s,t,o.cursor),m=g.atlas,y=g.texture,v=g.cursor;o.cursor=v;var b=[];s.forEach(function(x){m[x.key]?o.atlas[x.key]=Oe(Oe({},m[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(y),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var G1=(function(){function e(){gf(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}
return pf(e,[{key:"getCorrectionOffset",value:function(t,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(t,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=i[u*a+d];c+=f,s+=f*d,l+=f*u}var p=s/c,g=l/c;return{x:p-a/2,y:g-a/2}}}])})(),Ki=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return gf(this,n),t=L1(this,n),Ht(t,"canvas",document.createElement("canvas")),Ht(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),Ht(t,"corrector",new G1),Ht(t,"imageStates",{}),Ht(t,"textures",[t.ctx.getImageData(0,0,1,1)]),Ht(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),
Ht(t,"atlas",{}),t.options=Oe(Oe({},ul),a),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return D1(n,e),pf(n,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=z1({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var t=cl(Mn().m(function r(i){var o,s;return Mn().
w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,I1(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=Oe({status:"ready",image:s},N1(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return t.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,
y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(df.EventEmitter);Ht(Ki,"NEW_TEXTURE_EVENT","newTexture");var m_={name:Hi("image"),drawingMode:ji(["image","color"],"image"),padding:Ui(0),colorAttribute:Hi("color"),imageAttribute:Hi("image")},O1={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},y_=Oe(Oe({},ul),{},{drawingMode:"image",shapeFactory:Yt,backgroundLayerFactory:Ba,padding:0,colorAttribute:"color",imageAttribute:"image"}),B1=["textureManager","textureManagerOptions"];function $1(e){var n=6,t=6;if(e==="image")return n;for(var a=0,r=0;r<
e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return n+i*t}function W1(e,n){var t=e.name,a=e.drawingMode,r=e.padding,i=le(1+2*r),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),c="v_texture_".concat(t),u="v_textureIndex_".concat(t),d="v_color_".concat(t),f=ll(new Array(o)).map(function(y,v){return"if (index == ".concat(v,") texel = texture(").concat(s,"[").concat(v,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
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
`);return m}function uf(e,n){var t=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,n),c=[],u=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:r}),{name:t,uniforms:c,attributes:u,glsl:W1(e,l)}}function mf(e){var n=Oe(Oe({},O1),e||{}),t=n.textureManager,a=n.textureManagerOptions,r=k1(n,B1),i=r,o=1,s=uf(i,o),l=t??new Ki(Oe(Oe({},ul),a));return Oe(Oe({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,p=u.requestRefresh,g=[],m=[],y={},v=$1(i.name),b=function(){for(;g.length<m.length;){var S=d.createTexture();S&&g.push(S)}for(var T=0;T<m.length;T++)
d.activeTexture(d.TEXTURE0+v+T),d.bindTexture(d.TEXTURE_2D,g[T]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,m[T]),d.generateMipmap(d.TEXTURE_2D)},x=function(S){var T=S.atlas,_=S.textures,E=_.length!==m.length;y=T,m=_,E&&(o=_.length||1,f()),b(),p()};return{init:function(){l.on(Ki.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),y=l.getAtlas(),m=l.getTextures(),b()},beforeRender:function(){for(var S=0;S<m.length;S++)d.activeTexture(d.TEXTURE0+v+S),d.bindTexture(d.TEXTURE_2D,g[S]);var T=u.getUniformLocation("u_atlas_".concat(i.name));T&&d.uniform1iv(T,ll(new Array(m.length||1)).map(function(_,E){return v+E}))},regenerate:function(){return uf(i,o)},getAttributeData:function(S,T){var _=S[i.imageAttribute];if(T==="__texture__"){var E=_?y[_]:void 0;if(E&&
typeof E.textureIndex=="number"){var w=m[E.textureIndex],C=w.width,P=w.height;return[E.x/C,E.y/P,E.size/C,E.size/P]}return[0,0,0,0]}if(T==="__textureIndex__"){var A;typeof _=="string"&&!y[_]&&l.registerImage(_);var D=_?y[_]:void 0;return(A=D?.textureIndex)!==null&&A!==void 0?A:0}return null},kill:function(){l.off(Ki.NEW_TEXTURE_EVENT,x);for(var S=0,T=g;S<T.length;S++){var _=T[S];d.deleteTexture(_)}g=[]}}}})}var U1=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],bf=["ne","nw","se","sw"],yf=["alert","count","lock","text","icon"],H1={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},j1={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},V1=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,
xf=/^[a-z0-9][a-z0-9_-]{0,40}$/,Sf=/^[a-z0-9][a-z0-9:_-]{0,80}$/,q1=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,K1=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,we=e=>e&&typeof e=="object"&&!Array.isArray(e),X1=/^(?:\/|\.\/|data:image\/)/i,rr=e=>typeof e=="string"&&X1.test(e)&&!/[\u0000-\u001f]/.test(e),Y1=e=>e?.startsWith("custom:")&&xf.test(e.slice(7))?`custom/${e.slice(7)}`:Sf.test(e||"")?e.replace(/:/g,"-"):null;function Yi(e,n){if(!Sf.test(e||"")||!V1.test(n||""))return null;let t=Y1(e);if(!t)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${a}`}function Zi(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return rr(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return rr(e)?{asset:e}:null;let t=e.
lastIndexOf("/"),a=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:a}:{set:n,name:a}}function Z1(e,n,t){if(!xf.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!we(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof n.package=="string"?n.package.trim():null;if(a&&!q1.test(a))return t.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return r&&!K1.test(r)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,
custom:!a,package:a,dir:r,suffix:typeof n.suffix=="string"?n.suffix:""}}function kf(e,n,t){if(!we(e)||e.enabled===!1)return null;let a={...H1};for(let[c,u]of Object.entries(we(e.iconSets)?e.iconSets:{})){let d=Z1(c,u,n);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||n.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=we(e.status)?e.status:{},o={...j1};for(let[c,u]of Object.entries(we(i.colors)?i.colors:{})){let d=t(u);d?o[c]=d:n.push(`symbols.status.colors.${c}: invalid colour`)}let s=we(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:we(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,
defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:we(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:we(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:we(e.legend)?e.legend:{}}}function Tf(e,n,t){switch(e){case"frame":if(U1.includes(n)||we(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||we(n)&&typeof n.property==
"string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||we(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||rr(n)||we(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||we(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!we(n)){t("corners must be an object");return}let a={};for(let[r,i]of Object.entries(n)){if(!bf.includes(r)){t(`unknown corner ${r}`);continue}if(i===null){a[r]=null;
continue}if(!we(i)||!yf.includes(i.kind)){t(`corner ${r}: kind must be one of ${yf.join(", ")}`);continue}a[r]=i}return a}}return n}var dt=(e,n)=>n==="id"?e.id:e.properties?.[n],vf=(e,n)=>(e||"{}").replace("{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function ir(e,n,t,a){let r=typeof n.status=="string"?n.status:we(n.status)?dt(e,n.status.property):t.statusProperty?dt(e,t.statusProperty):null,i=r!=null&&t.statusColors[r]||a,o=n.glyph;if(we(o)){let p=dt(e,o.property);o=we(o.map)?o.map[String(p)]??o.default??null:p??null}let s=Zi(o??n.icon??null,t.defaultSet),l=s&&(s.asset?rr(s.asset):t.sets[s.set]&&Yi(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=n.image;we(c)&&(c=dt(e,c.property)),c=rr(c)?c:null;let u=[];for(let p of bf){let g=n.corners?.[p];if(!g)continue;
let m=null;if(g.kind==="count"){let v=Number(g.property?dt(e,g.property):g.value);if(!Number.isFinite(v))continue;m=v>99?"99+":String(Math.round(v))}if(g.kind==="text"){let v=g.property?dt(e,g.property):g.text;if(v==null||v==="")continue;m=String(v).slice(0,4)}if(g.when&&!(dt(e,g.when.property)===g.when.value||String(dt(e,g.when.property))===String(g.when.value)))continue;let y=g.kind==="icon"?Zi(g.icon,t.defaultSet):null;u.push({corner:p,kind:g.kind,text:m,color:g.color||(g.kind==="alert"?"#E5484D":g.kind==="lock"?"#3B4252":"#1F2937"),icon:y&&t.sets[y.set]&&Yi(y.set,y.name)?`${y.set}/${y.name}`:null})}let d=n.sidc;we(d)?d=dt(e,d.property):d==null&&t.milsymbol&&(d=dt(e,t.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"compose\
d",frame:n.frame||"circle",fill:i,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:c,imageFit:n.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:wf(f)}}function wf(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${J1(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function J1(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function _f(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function Ef(e,n,t,a){if(!t||a===0)
return n;let r=[n],i=t.fields.uid;if(i&&a>=1){let s=dt(e,i.property);s!=null&&s!==""&&String(s)!==n&&r.push(`[${vf(i.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&a>=2){let s=dt(e,o.property);s!=null&&s!==""&&r.push(vf(o.format,s))}return r.join("  ")}function Af(e,n,t,a){let r=ir(e,n,t,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:wf({...i,corners:[]})}}var Cf=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),a=[t>>16,t>>8&255,t&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},ma=new Map,dl=new Map;function hl(e){if(dl.has(e))return dl.get(e);let n=new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e});return dl.set(e,n),n}function Rf(e,n,t){let a=`${e}|${n}`;if(ma.has(a))return ma.get(a);let r=Zi(e,t);if(r?.asset){let s=hl(r.asset);return ma.set(a,s),s}let i=r&&Yi(r.set,r.name);if(!i)return ma.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=hl(i);return ma.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(
/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return ma.set(a,o),o}function Ji(e,n,t=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=t+r*2*Math.PI/e;r?a.lineTo(n*Math.cos(i),n*Math.sin(i)):a.moveTo(n*Math.cos(i),n*Math.sin(i))}return a.closePath(),a}function Q1(e,n){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),a}let t=new Path2D;switch(e){case"square":{let a=n*.86;return t.rect(-a,-a,2*a,2*a),t}case"rectangle":return t.
rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return Ji(4,n*1.12);case"hexagon":return Ji(6,n,0);case"octagon":return Ji(8,n,Math.PI/8);case"triangle":return Ji(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let a=n*.48,r=n*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[f,p]=d(l-Math.PI/4),[g,m]=d(l+Math.PI/4),y=Math.atan2(p-u,f-c),v=Math.atan2(m-u,g-c);s===0&&t.moveTo(f,p),t.arc(c,u,r,y,v<y?v+2*Math.PI:v,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var eS={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[
-1,1]},Qi=class{constructor({size:n=96,defaultSet:t="lucide",onReady:a=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let a={ready:!1};return this.cache.set(n.key,a),this.compose(n).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(r=>{console.warn("symbol",n.key,r)}),null}async compose(n){let t=this.size,a=document.createElement("canvas");a.width=a.height=t;let r=a.getContext("2d");n.kind==="milsymbol"?await this.drawMil(r,n.sidc,t):await this.drawComposed(r,n,t);let i=document.createElement("canvas");i.width=i.height=t;let o=i.getContext(
"2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(n,t,a){let r=a*.34,i=Math.max(2,a*.045);n.save(),n.translate(a/2,a/2);let o=Q1(t.frame,r);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await hl(t.image);if(s){n.save(),n.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=t.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,p=u*d;n.drawImage(s,-f/2,-p/2,f,p),n.restore()}}if(n.lineWidth=i,n.strokeStyle=t.dash?"#FFFFFF":Cf(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([a*.075,a*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(Cf(t.fill)>
.45?"#111827":"#FFFFFF"),l=await Rf(t.glyph,s,this.defaultSet);if(l){let c=r*1.05;n.drawImage(l,-c/2,-c/2,c,c)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,a)}async drawBadge(n,t,a){let[r,i]=eS[t.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,a*.025),n.strokeStyle="#FFFFFF",n.stroke();let c=t.kind==="alert"?"!":t.text;c&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(c,s,l+o*.06));let u=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(u){let d=await Rf(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;n.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,a){if(!this.ms){
let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(t,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);n.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var tS=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Af:ir,fl=1,Lf=["circle","square","diamond","triangle","hexagon"],nS=new Set(["circle","square","diamond","triangle"]),Df=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Mf=new Set(["color","width","dash","arrow","curvature","opacity","label"]),aS=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),rS=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),iS={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E\
3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},oS={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},or={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},
sS=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,lS=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,cS=e=>typeof e=="string"&&(sS.test(e)||lS.test(e)),sr=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function uS(e,n){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%n}function Pf(e,{theme:n}={}){let t=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(b){t.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(t.push("style config must be an object"),a={}),a.version!==fl&&t.push(`style config version ${a.version} is not ${fl}; reading it as v${fl}`);let r=n||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&t.push(`unknown theme ${a.theme}`),"light")),i=oS[r],o=iS[r],s={...or.nodeDefaults,
...kt(a.nodeDefaults)?a.nodeDefaults:{}},l={...or.linkDefaults,...kt(a.linkDefaults)?a.linkDefaults:{}};s.label={...or.nodeDefaults.label,...kt(s.label)?s.label:{}};let c=lr(a.background,r,t,"background")||i.background;Lf.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(kt(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:uS(b,o.length)),o[u.get(b)%o.length]),f=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!kt(x)||!kt(x.apply)){t.push(`rule ${x?.id??b}: needs when/apply`);continue}let k=gl(x.when??{},t,x.id??b);if(!k)continue;let S=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),T=S==="link"?Mf:S==="node"?Df:new Set([...Df,...Mf]),_={};for(let[E,w]of Object.entries(x.apply)){
if(!T.has(E)){t.push(`rule ${x.id??b}: unknown channel ${E}`);continue}if(E==="color"||E==="borderColor"){let C=lr(w,r,t,`rule ${x.id??b} ${E}`);C&&(_[E]=C);continue}if(E==="shape"&&!Lf.includes(w)){t.push(`rule ${x.id??b}: unknown shape ${w}`);continue}if((E==="size"||E==="width")&&kt(w)){let C=dS(w,t,x.id??b);C&&(_[E]=C);continue}if((E==="size"||E==="width"||E==="opacity"||E==="borderWidth")&&typeof w!="number"){t.push(`rule ${x.id??b}: ${E} must be a number or scale`);continue}if(E==="dash"&&!["solid","dashed","dotted"].includes(w)){t.push(`rule ${x.id??b}: unknown dash ${w}`);continue}if(aS.has(E)){let C=Tf(E,w,P=>t.push(`rule ${x.id??b}: ${P}`));C!==void 0&&(_[E]=C);continue}_[E]=w}f.push({id:x.id??`rule-${b}`,kind:S,when:k,apply:_,raw:x})}let p=(b,x)=>{for(let k of f)if(!(k.kind&&k.kind!==
b.kind)&&k.when(b)){for(let[S,T]of Object.entries(k.apply))x[S]=typeof T=="function"?T(b,x[S]):S==="corners"?{...x.corners||{},...T}:T;x._rules.push(k.id)}return x},g=kf(a.symbols,t,b=>lr(b,r,null));function m(b){let x={color:lr(s.color,r,null)||d(b.type),size:sr(s.size,6),shape:s.shape,opacity:sr(s.opacity,1),borderColor:s.borderColor,borderWidth:sr(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return p(b,x),x.renderShape=nS.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),g&&(x.symbol=tS(b,x,g,x.color)),x}function y(b){let x={color:lr(l.color,r,null)||i.link,width:sr(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:sr(l.opacity,.8),label:typeof l.label=="string"?l.label:
null,_rules:[]};return p(b,x)}function v(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,k)=>k[1]-x[1]||x[0].localeCompare(k[0])).map(([x,k])=>{let S=m({kind:"node",type:x,properties:{}});return{type:x,count:k,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:r,symbols:g,colors:{...i,background:c},nodeStyle:m,linkStyle:y,legend:v,warnings:t,typeColor:d,settings:{...or.lod,...kt(a.lod)?a.lod:{},highlight:{...or.highlight,...kt(a.highlight)?a.highlight:{}}}}}var kt=e=>e&&typeof e=="object"&&!Array.isArray(e);function lr(e,n,t,a){return e==null?null:(kt(e)&&(e=e[n]??e.dark??e.light),cS(e)?e:(t?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function dS(e,n,t){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="str\
ing"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?g=>Math.log10(Math.max(g,1e-9)):g=>g,f=d(s),p=d(l);return(g,m)=>{let y=Number(g.properties?.[a]);if(!Number.isFinite(y)||r==="log"&&y<=0)return m;let v=p===f?0:Math.max(0,Math.min(1,(d(y)-f)/(p-f)));return c+v*(u-c)}}function gl(e,n,t){if(!kt(e))return n.push(`rule ${t}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"\
or":{if(!Array.isArray(i))return n.push(`rule ${t}: ${r} needs a list`),null;let o=i.map(s=>gl(s,n,t));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=gl(i,n,t);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!rS.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(
c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var eo=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of n.items)a.kind==="node"&&this.#t(a,t.get(a.id));for(let a of n.items)a.kind==="link"&&this.#e(a);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let a of n.upserts||[])a.kind===
"node"&&this.#t(a);for(let a of n.upserts||[])a.kind==="link"&&this.#e(a);for(let a of n.removes||[])this.#n(a);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let a=this.graph,r=a.hasNode(n.id);if(this.items.set(n.id,n),r)a.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let i=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);a.addNode(n.id,{item:n,type:n.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.
delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[a,r]=t.extremities(n.id);if(a===n.fromId&&r===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,type:n.type}),this.hooks.onItemChanged(n,!0);else for(let a of[n.fromId,n.toId])t.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(n.id))}#n(n){let t=this.graph,a=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let r of t.edges(n)){let i=this.items.get(r);if(t.dropEdge(r),i){let o=i.fromId===n?i.toId:i.fromId;for(let s of[n,o])this.pendingLinks.
has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(r)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(n)}};function pl(e,n){let t=new Set([n]),a=new Set;return e.hasNode(n)?(e.forEachEdge(n,(r,i,o,s)=>{a.add(r),t.add(o===n?s:o)}),{nodes:t,links:a}):{nodes:t,links:a}}var vk=Ve(bl(),1),bk=Ve(_l(),1);var yg=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",qt=10;function dr(e="auto",n="force"){return yg?n==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:n==="circular"?"slope":n==="hyperbolic"?"straight":"orthogonal"}function El(e="auto",n="force"){if(n==="bundle")return!0;let t=dr(e,n);return t==="orthogonal"||t==="rounded"||n==="circular"||n==="hyperbolic"}function lo(e,n,t){let a=n.x-e.x,r=n.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*t,y:e.y+r/i*t}}function ln(e,n=0,t=null){if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.w)&&Number.isFinite(t.h))return t;let a=Math.max(0,n||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function In(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Nn(e,n){let t=In(e),a=n.x-t.x,r=n.y-t.y;return Math.
abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:t.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:t.y,side:a>=0?"e":"w"}}function co(e,n=qt){return e.side==="n"?{x:e.x,y:e.y-n}:e.side==="s"?{x:e.x,y:e.y+n}:e.side==="w"?{x:e.x-n,y:e.y}:{x:e.x+n,y:e.y}}function cn(e){let n=[];for(let t of e){let a=n[n.length-1];if(a&&Math.hypot(a.x-t.x,a.y-t.y)<1e-6)continue;let r=n[n.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-t.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-t.y)<1e-6)){n[n.length-1]=t;continue}n.push(t)}return n}function vg(e,n,t,a){return e.y+e.h+qt<=n.y?(e.y+e.h+n.y)/2:n.y+n.h+qt<=e.y?(n.y+n.h+e.y)/2:(t.y+a.y)/2}function bg(e,n,t,a){return e.x+e.w+qt<=n.x?(e.x+e.w+n.x)/2:n.x+n.w+qt<=e.x?(n.x+n.w+e.x)/2:(t.x+a.x)/2}function US(e,n,{sourceRadius:t=0,targetRadius:a=0,
layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=lo(e,n,t),l=lo(n,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",f=Math.abs(d?u:c),p=Math.min(f*o,f*.35);if(d){let m=u>=0?1:-1;return[s,{x:s.x,y:s.y+m*p},{x:l.x,y:l.y-m*p},l]}let g=c>=0?1:-1;return[s,{x:s.x+g*p,y:s.y},{x:l.x-g*p,y:l.y},l]}function HS(e,n,t){let a=In(e),r=In(n);if(t){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?n.y:n.y+n.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?n.x:n.x+n.w,y:r.y,side:i?"w":"e"}}}function jS(e,n,t={}){let a=ln(e,t.sourceRadius||0,t.sourceBox),r=ln(n,t.targetRadius||0,t.targetBox),i=t.orientation!=="left"&&t.orientation!=="right",{a:o,b:s}=HS(a,r,
i),l=co(o),c=co(s);if(i){let d=vg(a,r,l,c);return cn([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=bg(a,r,l,c);return cn([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function VS(e,n,t,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>xg(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(ft(n),ft(t)),l=Math.max(ft(n),ft(t)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(f=>({...f}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],y:u},!Al(d,a))return cn(d)}return null}function qS(e,n,t={}){if(t.layoutKind==="hierarchy"||t.layoutKind==="force"){let d=Math.abs((e.y??0)-(n.y??0))<=Math.abs((e.x??0)-(n.x??0))*.2,f=jS(e,n,{...t,orientation:d?
"right":t.orientation||"down"}),p=(t.obstacles||[]).filter(y=>y&&y!==t.sourceBox&&y!==t.targetBox);if(!p.length||!Al(f,p))return f;let g=ln(e,t.sourceRadius||0,t.sourceBox),m=ln(n,t.targetRadius||0,t.targetBox);return Math.abs(ft(g)-ft(m))<=Math.max(g.h,m.h)*.75?KS(g,m,p)||f:VS(f,g,m,p)||f}let a=ln(e,t.sourceRadius||0,t.sourceBox),r=ln(n,t.targetRadius||0,t.targetBox),i=Nn(a,In(r)),o=Nn(r,In(a)),s=co(i),l=co(o),c=i.side==="n"||i.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=vg(a,r,s,l);return cn([i,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=bg(a,r,s,l);return cn([i,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return cn(c?[i,s,{x:s.x,y:l.y},l,o]:[i,s,{x:l.x,y:s.y},l,o])}function ft(e){return e.y+e.h/2}function mg(e){return e.x+e.w/2}function xg(e,n,t,a=3){let r=t.x-a,i=t.y-a,o=t.x+t.w+a,s=t.y+t.h+a;if(Math.abs(e.y-n.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,n.x);return Math.max(e.x,n.x)>r&&l<o}if(Math.abs(e.x-n.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,n.y);return Math.max(e.y,n.y)>i&&l<s}return!1}function Al(e,n){for(let t=1;t<e.length;t++)for(let a of n)if(xg(e[t-1],e[t],a))return!0;return!1}function KS(e,n,t){let a=[e,n,...t.filter(c=>Math.abs(ft(c)-ft(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-qt-6,i+qt+6,r-qt-18,i+qt+18],s=null,l=1/0;for(let c of o){let u={x:mg(e),y:c<ft(e)?e.y:e.y+e.h,side:c<ft(e)?"n":"s"},d={x:mg(n),y:c<ft(n)?n.y:n.y+n.h,side:c<ft(n)?"n":"s"},f=cn([u,{x:u.x,y:c},{x:d.x,y:c},d]),p=t.filter(g=>Al(f,[g])).length;if(p<l&&(l=p,s=f),!p)return f}return s}function so(e,n,t){let a=(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y);return Math.abs(a)<1e-6?0:a>0?1:2}function Cl(e,n,t,a){let r=so(e,n,t),i=so(e,n,a),o=so(t,a,e),s=so(t,a,n);if(!(r!==i&&o!==s))return null;let l=(e.x-n.x)*(t.y-a.y)-(e.y-n.y)*(t.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-t.x)*(t.y-a.y)-(e.y-t.y)*(t.x-a.x))/l,u=((e.x-t.x)*(e.y-n.y)-(e.y-t.y)*(e.x-n.x))/l,d={x:e.x+c*(n.x-e.x),y:e.y+c*(n.y-e.y)},f=3;return Math.hypot(d.x-e.x,d.y-e.y)<f||Math.hypot(d.x-n.x,d.y-n.y)<f||Math.hypot(d.x-t.x,d.y-t.y)<f||Math.hypot(d.x-a.x,d.y-a.y)<f?null:d}function XS(e,n,t,a){let r=Math.abs(e.y-n.y)<.8&&Math.abs(t.y-a.y)<.8&&Math.abs(e.y-t.y)<.8,i=Math.abs(e.x-n.x)<.8&&Math.abs(t.x-a.x)<.8&&Math.abs(e.x-t.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,n.x),Math.max(t.x,a.x))-Math.max(Math.min(e.x,n.x),Math.min(t.x,a.x))):Math.max(0,Math.min(Math.max(e.y,n.y),Math.max(t.y,a.y))-Math.
max(Math.min(e.y,n.y),Math.min(t.y,a.y)))}function YS(e,n){return e.source===n.source||e.source===n.target||e.target===n.source||e.target===n.target}function Rl(e=[]){let n=0,t=0,a=0,r=0;for(let i=0;i<e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],f=s[c],p=l[u-1],g=l[u];if(XS(d,f,p,g)>6){YS(e[i],e[o])?r++:a++;continue}if(!Cl(d,f,p,g))continue;n++;let v=Math.abs(Math.atan2(f.y-d.y,f.x-d.x)-Math.atan2(g.y-p.y,g.x-p.x))*180/Math.PI;Math.min(v%180,180-v%180)<75&&t++}}return{crossings:n,shallow:t,overlaps:a,sharedBuses:r}}function Sg(e=[],n=7){let t=e.map(()=>[]);if(!yg)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=Cl(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let f=u?i:o,p=u?s:l,g=u?a:r,m=f[p-1],y=f[p],v=Math.min(Math.abs(c.x-m.x),Math.abs(y.x-c.x)),b=Math.max(2.5,Math.min(n,v-.75));v<3||t[g].push({seg:p,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:t[r],hops:t[r].length}))}function kg(e=[]){return e.reduce((n,t)=>n+(t.jumps?.length||t.hops||0),0)}function ZS(e=[]){let n=[];for(let t=0;t<e.length;t++)for(let a=t+1;a<e.length;a++){let r=e[t].points||[],i=e[a].points||
[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=Cl(r[o-1],r[o],i[s-1],i[s]);l&&n.push(l)}}return n}function Tg(e=[],n=12){return ZS(e).map(t=>({x:t.x-n,y:t.y-n,w:n*2,h:n*2}))}function Ll(e,n,t={}){let a=dr(t.routing,t.layoutKind);if(a==="orthogonal"||a==="rounded")return qS(e,n,t);if(a==="straight"){let r=lo(e,n,t.sourceRadius||0),i=lo(n,e,t.targetRadius||0);return[r,i]}return t.layoutKind==="circular"&&a==="slope"?JS(e,n,t):US(e,n,t)}function JS(e,n,t={}){let a=ln(e,t.sourceRadius||0,t.sourceBox),r=ln(n,t.targetRadius||0,t.targetBox),i=Nn(a,In(r)),o=Nn(r,In(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,f=Math.min(90,d*.38),p={x:s-u/d*f,y:l+c/d*f},g={x:s+u/d*f,y:l-c/d*f},m=t.center||{x:(e.x+n.x)/2,y:(e.y+n.y)/2},y=Math.hypot(p.x-m.x,p.y-m.y)>=Math.
hypot(g.x-m.x,g.y-m.y)?p:g;return[i,y,o]}function wg(e,n,t="down"){let a=dr(e,n),r=t!=="left"&&t!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&n==="hierarchy"?r?"slopeDown":"slopeSide":null}var QS=["right","above","below","left"],_g=["above2","below2"];var Eg=[.5,.38,.62,.26,.74,.18,.82,.12,.88],Ag=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],Dg=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Fn(e,n){return Math.max(n,String(e||"").length*n*.72)}function ek(e,n,t=2){return e.x<n.x+n.w+t&&e.x+e.w+t>n.x&&e.y<n.y+n.h+t&&e.y+e.h+t>n.y}function Mg(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function Cg(e){return e+2+4}function Dl(e,n=e.fontSize||13,t=e.labelPosition||"right"){let a=Fn(e.label,n),r=n+2,i=e.r||6,o=3;if(t==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(t==="above"||t==="above2"){let s=e.y-i-o-r-(t==="above2"?Cg(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(t==="below"||t==="below2"){let s=e.y+i+o+(t==="below2"?Cg(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return t==="over"?nt(e,n):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function ho(e){return String(e.name||e.label||"")}function fo(e){return e.type?String(e.type):""}function Ml(e,n=e.fontSize||13){let t=fo(e);if(!t)return!1;let a=Fn(ho(e),n);return Fn(t,Math.max(11,n-1))<=Math.max(a,52)}function nt(e,n=e.fontSize||13){let t=ho(e),a=fo(e),r=Math.max(11,n-1),i=Ml(
e,n),o=Math.max(34,Fn(t,n),i?Fn(a,r):0)+12,s=i?n+r+12:Math.max(24,n+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function tk(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]}function nk(e,n){let t=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);t.push(s),a+=s}let r=Math.max(0,Math.min(1,n))*(a||1);for(let o=0;o<t.length;o++){if(r<=t[o]||o===t.length-1){let s=e[o],l=e[o+1],c=t[o]?r/t[o]:0,u=l.x-s.x,d=l.y-s.y,f=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/f,ty:d/f}}r-=t[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function Pg(e,n=e.fontSize||11,t=null){let a=Fn(e.label,n),r=n+2,i=t?t.x:(e.x1+e.x2)/2,o=t?t.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function ak(e){let n=[];for(let t=1;t<e.length;t++){
let a=e[t-1],r=e[t],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||n.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return n}function Rg(e,n,t,a,r,i){return{x:e.x+n*a-r/2,y:e.y+t*a-i/2,w:r,h:i}}function rk(e,n=e.fontSize||11){let t=Fn(e.label,n),a=n+2,r=tk(e),i=[],o=ak(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,f=c/u,p=-f,g=d;for(let m of Eg){let y={x:s.a.x+l*m,y:s.a.y+c*m};for(let v of Ag)i.push(Rg(y,p,g,v,t,a))}}if(!i.length)for(let s of Eg){let l=nk(r,s),c=-l.ty,u=l.tx;for(let d of Ag)i.push(Rg(l,c,u,d,t,a))}return i}function hr(e,{wrong:n=Dg}={}){return n?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function uo(e,n,t){for(let a of n)if(ek(e,a,t))return!0;return!1}function Lg(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",..._g]:[...QS,..._g]}function ik(e,n){if(n)return{...nt(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let t=e.r||6;return{x:e.x-t,y:e.y-t,w:t*2,h:t*2,owner:e.id}}function Ig({nodes:e=[],edges:n=[],minFont:t=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=Dg}={}){if(l)return ok({nodes:e,edges:n,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let y of e)d.push(ik(y,o));for(let y of s)y&&Number.isFinite(y.x)&&d.push(y);let f=new Map,p=new Map,g=[...e].sort((y,v)=>(v.priority||0)-(y.priority||0)||String(y.id).localeCompare(String(v.id)));for(let y of g){let v=Math.max(t,
Number(y.fontSize)||13),b=c.has(y.id);if(o){let T=nt(y,v),_=!!(y.label||y.name);f.set(y.id,{show:_,fontSize:v,box:T,position:"over",block:T});continue}let x=d.filter(T=>T.owner!==y.id),k=null;for(let T of Lg(y)){let _=Dl(y,v,T);if(!uo(_,x,a)){k={position:T,box:_};break}}if(!k){let T=Lg(y)[0]||"right";k={position:T,box:Dl(y,v,T)}}let S=!!y.label&&(b||!uo(k.box,x,a));f.set(y.id,{show:S,fontSize:v,box:k.box,position:k.position}),S&&d.push(k.box)}if(o)for(let y of f.values())y.show&&d.push(y.box);let m=[...n].sort((y,v)=>String(y.label||"").length-String(v.label||"").length||Math.hypot(v.x2-v.x1,v.y2-v.y1)-Math.hypot(y.x2-y.x1,y.y2-y.y1)||String(y.id).localeCompare(String(v.id)));for(let y of m){let v=Math.max(t,Number(y.fontSize)||11),b=hr(y),x=u.has(y.id),k=rk(y,v),S=k[0]||Pg(y,v),T=!1;for(let w of k)
if(!uo(w,d,a)){S=w,T=!0;break}let _=!uo(S,s,a),E=!!y.label&&_&&(x||T);p.set(y.id,{show:E,fontSize:v,box:S,angle:b}),E&&d.push(S)}return{nodes:f,edges:p}}function ok({nodes:e=[],edges:n=[],blocks:t=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=t?nt(i,5):Dl(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:t?"over":"right"})}for(let i of n)r.set(i.id,{show:!1,fontSize:5,box:Pg(i,5),angle:hr(i,{wrong:!0})});return{nodes:a,edges:r}}var Ng=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",sk=.999;function lk(e){return{x:e.x,y:-e.y}}function ck(e,n){return{x:e.x*n.x-e.y*n.y,y:e.x*n.y+e.y*n.x}}function uk(e,n){let t=n.x*n.x+n.y*n.y;return t>1e-18?{x:(e.x*n.x+e.y*n.y)/t,y:(e.y*n.x-e.x*n.y)/t}:{x:0,y:0}}function fr(e,n=sk){let t=Math.hypot(e.x,e.y);if(!(t>=n))return{x:e.x,y:e.y};let a=n/(t||1);return{x:e.x*a,y:e.y*a}}function Pl(e,n){let t={x:e.x-n.x,y:e.y-n.y},a=ck(lk(n),e);return uk(t,{x:1-a.x,y:-a.y})}function dk(e,n,t){let a=fr(n),r=fr(t),i=Pl(e,a);return fr(Pl(i,{x:-r.x,y:-r.y}))}function Fg(e){let n=new Map;for(let[t,a]of e)n.set(t,{x:a.x,y:a.y});return n}function zg(e,n,{wrong:t=Ng}={}){let a=e.get(n),r=Fg(e);if(!a)return r;if(t){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,fr(Pl(o,a)));return r}function Gg(e,n,t,{wrong:a=Ng}={}){let r=e.get(n),i=Fg(e);if(!r)return i;let o=fr(t);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,dk(l,r,o));return i}var hk=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";function fk(e=42){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gk(e,n){let t=e.map(i=>i.id).sort(),a=new Map(t.map((i,o)=>[i,o])),r=t.map((i,o)=>new Set([o]));for(let i of n){let o=a.get(i.source),s=a.get(i.target);o==null||s==null||o===s||(r[o].add(s),r[s].add(o))}return{ids:t,sets:r}}function pk(e,n){let t=0,[a,r]=e.size<n.size?[e,n]:[n,e];for(let o of a)r.has(o)&&t++;let i=e.size+n.size-t;return i?1-t/i:0}function Wg(e,n){let t=0;for(let a=0;a<e.length;a++)t+=e[a]*n[a];return t}function Og(e){return Math.sqrt(Wg(e,e))||1}function Bg(e,n){let t=n.length,a=new Float64Array(t);for(let r=0;r<t;r++){let i=0,o=e[r];for(let s=0;s<
t;s++)i+=o[s]*n[s];a[r]=i}return a}function $g(e,n,t=80){let a=n.length,r=Float64Array.from(n),i=Og(r);for(let s=0;s<a;s++)r[s]/=i;for(let s=0;s<t;s++){let l=Bg(e,r);i=Og(l);for(let c=0;c<a;c++)r[c]=l[c]/i}let o=Bg(e,r);return{vector:r,value:Wg(r,o)}}function mk(e,n){let t=e.length;if(t===0)return[];if(t===1)return[{x:0,y:0}];let a=Array.from({length:t},(b,x)=>Float64Array.from(e[x],k=>k*k)),r=new Float64Array(t),i=0;for(let b=0;b<t;b++){let x=0;for(let k=0;k<t;k++)x+=a[b][k];r[b]=x/t,i+=x}i/=t*t;let o=Array.from({length:t},(b,x)=>{let k=new Float64Array(t);for(let S=0;S<t;S++)k[S]=-.5*(a[x][S]-r[x]-r[S]+i);return k}),s=fk(n),l=()=>Float64Array.from({length:t},()=>s()-.5),c=$g(o,l()),u=Math.max(0,c.value);for(let b=0;b<t;b++)for(let x=0;x<t;x++)o[b][x]-=u*c.vector[b]*c.vector[x];let d=$g(o,
l()),f=Math.max(0,d.value),p=Math.sqrt(u),g=Math.sqrt(f),m=[];for(let b=0;b<t;b++)m.push({x:c.vector[b]*p,y:d.vector[b]*g});let y=m.findIndex(b=>Math.abs(b.x)>1e-12);if(y>=0&&m[y].x<0)for(let b of m)b.x=-b.x;let v=m.findIndex(b=>Math.abs(b.y)>1e-12);if(v>=0&&m[v].y<0)for(let b of m)b.y=-b.y;return m}function Il(e=[],n=[],{seed:t=1234,wrong:a=hk}={}){let r=new Map;if(!e.length)return r;let{ids:i,sets:o}=gk(e,n);if(a)return i.forEach(u=>{let d=2166136261;for(let f=0;f<u.length;f++)d^=u.charCodeAt(f),d=Math.imul(d,16777619);r.set(u,{x:(d>>>0)%1e3,y:(d>>>8)%1e3})}),r;let s=i.length,l=Array.from({length:s},()=>new Float64Array(s));for(let u=0;u<s;u++)for(let d=u+1;d<s;d++){let f=pk(o[u],o[d]);l[u][d]=f,l[d][u]=f}let c=mk(l,t);return i.forEach((u,d)=>r.set(u,c[d])),r}function yk(e){let n=nt({x:0,
y:0,label:e.label||e.id,name:e.label||e.id,type:e.type||"",fontSize:13},13);return{w:n.w,h:n.h}}function Nl(e,n,t=new Set){let a=new Map(n.map(u=>[u.id,u])),r=new Map(n.map(u=>[u.id,yk(u)])),i=8,o=n.map(u=>u.id).filter(u=>e.has(u)&&!t.has(u)).sort((u,d)=>{let f=e.get(u),p=e.get(d);return f.y-p.y||f.x-p.x||u.localeCompare(d)}),s=[],l=(u,d)=>u.x<d.x+d.w+i&&u.x+u.w+i>d.x&&u.y<d.y+d.h+i&&u.y+u.h+i>d.y,c=(u,d)=>{let f=r.get(u);return{x:d.x-f.w/2,y:d.y-f.h/2,w:f.w,h:f.h}};for(let u of n.map(d=>d.id).sort())!t.has(u)||!e.has(u)||s.push(c(u,e.get(u)));for(let u of o){let d=e.get(u),f={x:d.x,y:d.y},p=f;if(s.some(g=>l(c(u,f),g))){let g=!1;for(let m=1;m<=80&&!g;m++){let y=m*14,v=Math.max(8,m*6);for(let b=0;b<v;b++){let x=2*Math.PI*b/v,k={x:f.x+Math.cos(x)*y,y:f.y+Math.sin(x)*y};if(!s.some(S=>l(c(u,k),
S))){p=k,g=!0;break}}}}e.set(u,p),s.push(c(u,p))}return e}function Fl(e,n=180){let t=[...e.keys()];if(t.length<2)return e;let a=[];for(let l=0;l<t.length;l++){let c=e.get(t[l]),u=1/0;for(let d=0;d<t.length;d++){if(l===d)continue;let f=e.get(t[d]);u=Math.min(u,Math.hypot(c.x-f.x,c.y-f.y))}u>1e-6&&a.push(u)}a.sort((l,c)=>l-c);let r=a.length?a[Math.floor(a.length*.5)]:0,i=0;for(let l of t){let c=e.get(l);i=Math.max(i,Math.hypot(c.x,c.y))}let o=r>1e-6?n/r:i>1e-9?n*Math.sqrt(t.length)/i:1,s=new Map;for(let[l,c]of e)s.set(l,{x:c.x*o,y:c.y*o});return s}var Ug=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var zl={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},Z_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var Hg=typeof process<"u"&&process.env?.EMBEDDING_VIEW_IMPL==="wrong";function jg({x0:e,x1:n,y0:t,y1:a,maxW:r,maxH:i,viewW:o,viewH:s,wrong:l=Hg}={}){if(l)return 1;let c=Math.max(1,n-e+r+24),u=Math.max(1,a-t+i+24);return Math.min(1,(o-16)/c,(s-16)/u)}function Vg(e,n,t,a=Hg){let r=a?1:t;return{fontSize:Math.max(1,e*r),w:n.w*r,h:n.h*r}}var gr=typeof process<"u"&&process.env?.PROJECTION_IMPL==="wrong";function xk(e){let n=2166136261,t=String(e);for(let a=0;a<t.length;a++)n^=t.charCodeAt(a),n=Math.imul(n,16777619);return{x:(n>>>0)%1e3,y:(n>>>8)%1e3}}function Sk(e=[],n=[],{seed:t=1234,wrong:a=gr}={}){if(a){let i=new Map;for(let o of e)i.set(o.id,xk(o.id));return i}let r=Fl(Il(e,n,{seed:t}),24);return Nl(r,e),r}function kk(e,n=[],t={}){let a=Math.max(1,t.viewW||320),r=Math.max(1,t.viewH||240),i=t.pad??28,o=[],s=1/0,l=-1/0,c=1/0,u=-1/0;for(let v of n){let b=e.get(v.id);b&&(s=Math.min(s,b.x),l=Math.max(l,b.x),c=Math.min(c,b.y),u=Math.max(u,b.y),o.push({id:v.id,label:v.label||v.id,type:v.type||"",color:v.color||"#1F5FD1",x:b.x,y:b.y}))}if(!o.length)return[];let d=Math.max(1e-6,l-s),f=Math.max(1e-6,u-c),p=Math.min((a-i*2)/d,(r-i*
2)/f),g=(s+l)/2,m=(c+u)/2,y=o.length>80?3.5:o.length>48?4.5:6;return o.map(v=>({...v,sx:a/2+(v.x-g)*p,sy:r/2-(v.y-m)*p,r:y}))}function Tk(e=[],n=[],t=gr){let a=new Set(n);return e.map(r=>({...r,selected:t?!1:a.has(r.id)}))}function Ol(e=[],n,t,a=gr){if(a)return null;let r=null,i=1/0;for(let o of e){let s=Math.hypot(o.sx-n,o.sy-t),l=Math.max(10,(o.r||6)+5);s<=l&&s<i&&(r=o,i=s)}return r}function qg(e=[],n={},t=gr){if(t)return[];let a=Math.min(n.x0,n.x1),r=Math.max(n.x0,n.x1),i=Math.min(n.y0,n.y1),o=Math.max(n.y0,n.y1);return e.filter(s=>s.sx>=a&&s.sx<=r&&s.sy>=i&&s.sy<=o).map(s=>s.id)}function Gl(e){return e>0&&e<=48}function wk(e,n){return e.x<n.x+n.w&&e.x+e.w>n.x&&e.y<n.y+n.h&&e.y+e.h>n.y}function _k(e=[],{showAll:n=Gl(e.length),hoveredId:t=null,viewW:a=320,viewH:r=240}={}){let i=[],o=[],s=[
...e].sort((l,c)=>Number(c.selected)-Number(l.selected)||(l.id===t?-1:c.id===t?1:0)||l.id.localeCompare(c.id));for(let l of s){let c=l.selected||l.id===t;if(!n&&!c)continue;let u=String(l.label||l.id),d=Math.min(140,Math.max(24,u.length*6.2)),f=14,p=[{x:l.sx+l.r+4,y:l.sy-f/2},{x:l.sx-l.r-4-d,y:l.sy-f/2},{x:l.sx-d/2,y:l.sy-l.r-4-f},{x:l.sx-d/2,y:l.sy+l.r+4},{x:l.sx+l.r+4,y:l.sy-f-2},{x:l.sx+l.r+4,y:l.sy+2},{x:l.sx-l.r-4-d,y:l.sy-f-2},{x:l.sx-l.r-4-d,y:l.sy+2},{x:l.sx+l.r+10,y:l.sy-f/2},{x:l.sx-l.r-10-d,y:l.sy-f/2}],g=null;for(let m of p){let y={...m,w:d,h:f};if(!(y.x<2||y.y<2||y.x+y.w>a-2||y.y+y.h>r-2)&&!(!c&&o.some(v=>wk(y,v)))){g=y;break}}!g&&c&&(g={x:Math.max(2,Math.min(a-d-2,l.sx+l.r+4)),y:Math.max(2,Math.min(r-f-2,l.sy-f/2)),w:d,h:f}),g&&(o.push(g),i.push({id:l.id,text:u,...g,selected:!!l.
selected,hovered:l.id===t}))}return i}function Kg(e=[],n=[],t={},{seed:a=1234,selectedIds:r=[],hoveredId:i=null,wrong:o=gr}={}){let s=Sk(e,n,{seed:a,wrong:o}),l=kk(s,e,t),c=Tk(l,r,o),u=_k(c,{showAll:Gl(c.length),hoveredId:i,viewW:t.viewW,viewH:t.viewH});return{coords:s,points:c,labels:u,showAllLabels:Gl(c.length)}}var un=e=>document.querySelector(e);function Xg(e){let n=un("#view-projection"),t=un("#projection-canvas");if(n&&(n.onclick=()=>e.setProjectionOpen(!e.S.projectionOpen)),!t)return;let a=null,r=i=>{let o=t.getBoundingClientRect();return{x:i.clientX-o.left,y:i.clientY-o.top}};t.addEventListener("pointerdown",i=>{try{t.setPointerCapture(i.pointerId)}catch{}let o=r(i);a={x0:o.x,y0:o.y,x1:o.x,y1:o.y,additive:i.shiftKey||i.metaKey||i.ctrlKey,moved:!1}}),t.addEventListener("pointermove",i=>{let o=r(i);if(a){a.x1=o.x,a.y1=o.y,Math.hypot(a.x1-a.x0,a.y1-a.y0)>4&&(a.moved=!0),e.S.projectionBrush=a.moved?{...a}:null,e.renderProjectionView();return}let s=Ol(e.S.projectionModel?.points||[],o.x,o.y),l=s?.id||null;l!==e.S.projectionHover?(e.S.projectionHover=l,e.renderProjectionView()):Zg(e,s)}),t.addEventListener(
"pointerup",i=>{if(!a)return;let o=a;if(a=null,e.S.projectionBrush=null,o.moved){let s=qg(e.S.projectionModel?.points||[],o);e.selectNodes(s,o.additive)}else{let s=Ol(e.S.projectionModel?.points||[],o.x0,o.y0);s?e.select(s.id,o.additive):o.additive||e.clearSelection()}e.renderProjectionView()}),t.addEventListener("pointerleave",()=>{a||e.S.projectionHover&&(e.S.projectionHover=null,e.renderProjectionView())}),window.addEventListener("resize",()=>{e.S.projectionOpen&&e.renderProjectionView()})}function Yg(e,n){e.S.projectionOpen=!!n;let t=un("#projection-view");t&&(t.hidden=!e.S.projectionOpen),document.body.classList.toggle("projection-open",e.S.projectionOpen),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.projectionOpen&&zn(e)}function Zg(e,n){let t=un("#projection-readout");if(!t)return;
if(n){t.textContent=`${n.label} \xB7 ${n.type}`;return}let a=[...e.S.selected][0],r=a?e.S.projectionModel?.points.find(i=>i.id===a):null;if(r){t.textContent=`${r.label} \xB7 ${r.type}`;return}t.textContent=e.S.projectionModel?.showAllLabels?"Click or brush points":"Hover or select to read a label"}function zn(e){let n=un("#projection-view"),t=un("#projection-canvas"),a=un("#projection-note");if(!n||!t||!e.S.projectionOpen)return;let r=un("#projection-plot")||t.parentElement,i=Math.max(160,r?.clientWidth||320),o=Math.max(160,r?.clientHeight||280),s=e.visibleProjectionNodes(),l=e.visibleProjectionLinks(),c=Kg(s,l,{viewW:i,viewH:o},{seed:e.S.layout.seed??1234,selectedIds:[...e.S.selected],hoveredId:e.S.projectionHover});e.S.projectionModel=c;let u=Math.max(1,window.devicePixelRatio||1);t.width=
Math.round(i*u),t.height=Math.round(o*u),t.style.width=`${i}px`,t.style.height=`${o}px`;let d=t.getContext("2d");d.setTransform(u,0,0,u,0,0);let f=e.S.style?.colors||{};d.fillStyle=f.background||"#F7F8FB",d.fillRect(0,0,i,o),d.strokeStyle=f.dim||"#E3E7EE",d.strokeRect(.5,.5,i-1,o-1);for(let m of c.points)d.beginPath(),d.arc(m.sx,m.sy,m.selected?m.r+1.5:m.r,0,Math.PI*2),d.fillStyle=m.color,d.fill(),d.lineWidth=m.selected?2.5:1,d.strokeStyle=m.selected?f.select||"#D97706":f.panel||"#FFFFFF",d.stroke();d.font="11px system-ui, sans-serif",d.textBaseline="middle";for(let m of c.labels)d.fillStyle=m.selected||m.hovered?f.select||"#92400E":f.text||"#111827",d.fillText(m.text,m.x,m.y+m.h/2);let p=e.S.projectionBrush;if(p){let m=Math.min(p.x0,p.x1),y=Math.min(p.y0,p.y1);d.strokeStyle=f.select||"#D9\
7706",d.fillStyle="rgba(217, 119, 6, 0.12)",d.setLineDash([5,4]),d.strokeRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.fillRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.setLineDash([])}if(a){let m=c.showAllLabels?"":" \xB7 labels on hover or selection";a.textContent=`${c.points.length} nodes \xB7 embedding scatter${m}`}let g=e.S.projectionHover?c.points.find(m=>m.id===e.S.projectionHover):null;Zg(e,g)}var go=typeof process<"u"&&process.env?.SUPERNODE_IMPL==="wrong",Qg="sn:",ep="me:";function at(e){return String(e||"").startsWith(Qg)}function pr(e){return String(e||"").startsWith(ep)}function Gn(){return{groups:[],nextSeq:1}}function po(e,n){if(!e)return null;let t=e instanceof Map?e.get(n):e[n];if(!t)return null;let a=Array.isArray(t)?Number(t[0]):Number(t.x),r=Array.isArray(t)?Number(t[1]):Number(t.y);return Number.isFinite(a)&&Number.isFinite(r)?{x:a,y:r}:null}function Bl(e){let n={};if(!e)return n;let t=e instanceof Map?e.entries():Object.entries(e);for(let[a,r]of t){let i=po({[a]:r},a);i&&(n[a]=i)}return n}function Ek(e=[],n={}){let t=0,a=0,r=0;for(let i of e){let o=po(n,i);o&&(t+=o.x,a+=o.y,r+=1)}return r?{x:t/r,y:a/r}:{x:0,y:0}}function Ak({members:e=[],nodesById:n={},community:t=null}={}){
let a=e.length;if(t!=null&&t!=="")return`${Number.isFinite(Number(t))?`Community ${Number(t)+1}`:String(t)} \xB7 ${a} nodes`;let r=e.map(s=>String(n[s]?.label||s)).filter(Boolean);if(!r.length)return`Group \xB7 ${a} nodes`;let i=r.slice(0,2).join(", "),o=r.length>2?` +${r.length-2}`:"";return`${i}${o} \xB7 ${a} nodes`}function tp(e){return e?e instanceof Map?[...e.entries()]:Object.entries(e):[]}function np(e,n,t=null){let a=t?new Set(t):null,r=String(n),i=[];for(let[o,s]of tp(e))String(s)===r&&(a&&!a.has(o)||i.push(o));return i.sort()}function $l(e,n=null){let t=n?new Set(n):null,a=new Map;for(let[r,i]of tp(e)){if(t&&!t.has(r))continue;let o=String(i);a.has(o)||a.set(o,[]),a.get(o).push(r)}return[...a.entries()].map(([r,i])=>({id:r,members:i.sort(),count:i.length,label:Number.isFinite(Number(
r))?`Community ${Number(r)+1}`:`Community ${r}`})).sort((r,i)=>i.count-r.count||String(r.id).localeCompare(String(i.id)))}function Ck(e=[],n=[]){let t=new Map(n.map(i=>[i.id,i])),a=[],r=new Set;for(let i of e){let o=t.get(i),s=o?o.members:[i];for(let l of s)at(l)||r.has(l)||(r.add(l),a.push(l))}return a}function Rk(e=[]){let n=new Map;for(let t of e)for(let a of t.members)n.set(a,t.id);return n}function ap(e){return{source:e.source??e.s??e.fromId,target:e.target??e.t??e.toId}}function Lk(e=[],n=[],{wrong:t=go}={}){let a=Rk(n),r=new Set(a.keys()),i=new Map,o=[],s=[];for(let c of e){if(pr(c.id))continue;let{source:u,target:d}=ap(c);if(u==null||d==null)continue;let f=a.get(u)||u,p=a.get(d)||d,g=r.has(u),m=r.has(d);if(!g&&!m){s.push(c);continue}if(f===p){o.push(c);continue}let y=c.directed!==!1,
v=y?`${f}>${p}|d`:`${[f,p].sort().join("|")}|u`,b=i.get(v);if(!b){let k=y?[f,p]:[f,p].sort();b={id:`${ep}${v}`,source:k[0],target:k[1],directed:y,count:0,types:{},linkIds:[],meta:!0},i.set(v,b)}b.count+=1;let x=c.type||"";b.types[x]=(b.types[x]||0)+1,b.linkIds.push(c.id||`${u}>${d}`)}return{metaEdges:[...i.values()].map(c=>({...c,count:t?1:c.count,label:t||c.count<=1?c.count===1&&Object.keys(c.types)[0]||"":`\xD7${c.count}`})).sort((c,u)=>c.id.localeCompare(u.id)),kept:s,internal:o,hiddenMembers:r}}function Jg(e,n){let t={};for(let a of e){let r=po(n,a);r&&(t[a]={x:r.x,y:r.y})}return t}function mo(e,{nodes:n=[],links:t=[],positions:a={},wrong:r=go}={}){let i=e?.groups||[],o=new Set;for(let g of i)for(let m of g.members)o.add(m);let s=[];for(let g of n){if(o.has(g.id)||at(g.id))continue;let m=po(
a,g.id);s.push({...g,...m||{}})}for(let g of i)s.push({id:g.id,label:g.label,type:"Supernode",supernode:!0,count:g.count,members:[...g.members],community:g.community??null,x:g.x,y:g.y});let l=t.filter(g=>!pr(g.id)),{metaEdges:c,kept:u,internal:d}=Lk(l,i,{wrong:r}),f=[...u.filter(g=>{let{source:m,target:y}=ap(g);return!o.has(m)&&!o.has(y)}),...c],p={};for(let g of s)Number.isFinite(g.x)&&Number.isFinite(g.y)&&(p[g.id]={x:g.x,y:g.y});return{nodes:s,links:f,hiddenMembers:[...o],internal:d,metaEdges:c,positions:p}}function rp(e,{ids:n=[],nodes:t=[],links:a=[],positions:r={},label:i=null,community:o=null,kind:s="selection",wrong:l=go}={}){let c=e||Gn(),u=Ck(n,c.groups);if(u.length<2)return{ok:!1,reason:"need at least two nodes",state:c};let d=new Set(u),f=c.groups.filter(x=>!x.members.some(k=>d.
has(k))),p=Object.fromEntries(t.map(x=>[x.id,x])),g=c.nextSeq||1,m=Ek(u,r),y={id:`${Qg}${g}`,members:u.slice().sort(),label:i||Ak({members:u,nodesById:p,community:o}),community:o??null,kind:s,count:u.length,x:m.x,y:m.y,memberPositions:Jg(u,r),otherPositions:Jg([...t.map(x=>x.id),...f.map(x=>x.id)].filter(x=>!d.has(x)),r)},v={groups:[...f,y],nextSeq:g+1},b=Bl(r);b[y.id]={x:y.x,y:y.y};for(let x of u)delete b[x];return{ok:!0,state:v,group:y,positions:b,view:mo(v,{nodes:t,links:a,positions:{...Bl(r),[y.id]:{x:y.x,y:y.y}},wrong:l})}}function ip(e,n,{nodes:t=[],links:a=[],positions:r={},wrong:i=go}={}){let o=e||Gn(),s=o.groups.find(u=>u.id===n);if(!s)return{ok:!1,reason:"unknown supernode",state:o};let l=Bl(r);delete l[s.id];for(let[u,d]of Object.entries(s.memberPositions||{}))l[u]={x:d.x,y:d.y};
if(i)for(let u of Object.keys(l))s.members.includes(u)||(l[u]={x:l[u].x+25,y:l[u].y});let c={groups:o.groups.filter(u=>u.id!==n),nextSeq:o.nextSeq};return{ok:!0,state:c,group:s,positions:l,view:mo(c,{nodes:t,links:a,positions:l,wrong:i})}}function op(e=[],n,t=[]){let a=new Set(e),r=n?.groups||[],i=new Map(r.map(s=>[s.id,s])),o=[];for(let s of t)if(a.has(s))o.push(s);else{let l=i.get(s);l&&l.members.every(c=>a.has(c))&&o.push(s)}return o}var ya=e=>document.querySelector(e);function Wl(e){let n=[];return e.graph.forEachNode((t,a)=>{at(t)||a.item?.supernode||n.push({id:t,label:a.item?.label||a.label||t,type:a.item?.type||a.nodeType||""})}),n}function Ul(e){let n=[];return e.graph.forEachEdge((t,a,r,i)=>{if(pr(t)||a.item?.meta)return;let o=a.item||{};n.push({id:t,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1})}),n}function Hl(e){let n={};return e.graph.forEachNode((t,a)=>{Number.isFinite(a.x)&&Number.isFinite(a.y)&&(n[t]={x:a.x,y:a.y})}),n}function Dk(e){let n=e.renderer();return e.graph.filterNodes(t=>at(t)?!n.getNodeState(t).isHidden:!n.getNodeState(t).isHidden||e.S.supernodeHidden?.has(t))}function Mk(e){return{kind:"node",id:e.id,type:"Supernode",label:e.label,supernode:!0,version:1,sources:[],properties:{
count:e.count,members:e.members.join(", "),community:e.community}}}function Pk(e){return{kind:"link",id:e.id,type:e.label||(e.count>1?`\xD7${e.count}`:"meta"),label:e.count>1?`\xD7${e.count}`:Object.keys(e.types)[0]||"link",fromId:e.source,toId:e.target,directed:e.directed,meta:!0,version:1,sources:[],properties:{count:e.count,types:e.types,links:e.linkIds}}}function sp(e){let n=[];e.graph.forEachEdge(t=>{(pr(t)||e.graph.getEdgeAttribute(t,"item")?.meta)&&n.push(t)});for(let t of n)e.graph.hasEdge(t)&&e.graph.dropEdge(t)}function Ik(e){let n=[];e.graph.forEachNode(t=>{at(t)&&n.push(t)});for(let t of n)e.graph.hasNode(t)&&e.graph.dropNode(t)}function lp(e){let{S:n,graph:t}=e,a=n.supernodes||Gn(),r=Wl(e),i=Ul(e),o=Hl(e),s=mo(a,{nodes:r,links:i,positions:o});n.supernodeHidden=new Set(s.hiddenMembers),
sp(e);let l=new Set(a.groups.map(c=>c.id));t.forEachNode(c=>{at(c)&&!l.has(c)&&t.hasNode(c)&&t.dropNode(c)});for(let c of a.groups){let u=Mk(c);t.hasNode(c.id)?t.mergeNodeAttributes(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}):t.addNode(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}),e.restyleNode(c.id);let d=12+3.2*Math.sqrt(c.count);t.mergeNodeAttributes(c.id,{size:d,shape:"circle",label:`${c.label}`,color:e.S.style?.colors?.select||"#7C3AED"})}for(let c of s.metaEdges){if(!t.hasNode(c.source)||!t.hasNode(c.target))continue;let u=Pk(c);t.addDirectedEdgeWithKey(c.id,c.source,c.target,{item:u,type:u.type}),e.restyleEdge(c.id),t.mergeEdgeAttributes(c.id,{size:Math.min(8,1.2+Math.log2(1+c.count)),label:u.label})}e.applyVisibility(),e.scheduleLabelPlan?.(),e.renderer()?.refresh?.(),
yr(e)}function cp(e){let{S:n}=e;n.supernodes=Gn(),n.supernodeHidden=new Set,sp(e),Ik(e)}function va(e,n=[...e.S.selected],{community:t=null,kind:a="selection",label:r=null}={}){let{S:i}=e;i.supernodes||(i.supernodes=Gn());let o=rp(i.supernodes,{ids:n,nodes:Wl(e),links:Ul(e),positions:Hl(e),community:t,kind:a,label:r});return o.ok?(i.supernodes=o.state,lp(e),e.select(o.group.id),e.toast(`Grouped ${o.group.count} nodes into ${o.group.label}`),o.group):(e.toast(o.reason==="need at least two nodes"?"Select at least two nodes to group":o.reason),null)}function yo(e,n){let{S:t,graph:a}=e;if(!t.supernodes)return null;let r=ip(t.supernodes,n,{nodes:Wl(e),links:Ul(e),positions:Hl(e)});if(!r.ok)return null;t.supernodes=r.state;for(let[i,o]of Object.entries(r.group.memberPositions||{}))a.hasNode(i)&&
a.mergeNodeAttributes(i,{x:o.x,y:o.y,placed:!0});return lp(e),e.selectNodes(r.group.members),e.toast(`Expanded ${r.group.label}`),r.group}function vo(e){let n=[...e.S.selected].filter(t=>at(t));if(!n.length){e.toast("Select a supernode to expand");return}for(let t of n)yo(e,t)}async function Nk(e){if(e.S.communityResult?.values)return e.S.communityResult.values;if(e.runAlgo){let n=await e.runAlgo("louvain",{scopeKind:"visible",channels:null,ask:!1});if(n?.values)return n.values}return null}async function mr(e,n=null){let t=await Nk(e);if(!t)return e.toast("Run Louvain or Leiden in Analyze to find communities"),null;let a=Dk(e),r=[];for(let c of a)if(at(c)){let u=e.S.supernodes?.groups.find(d=>d.id===c);u&&r.push(...u.members)}else r.push(c);let i=$l(t,r);if(!i.length)return e.toast("No com\
munities on the visible drawing"),null;let o=n;if(o==null){let c=[...e.S.selected][0],u=at(c)?e.S.supernodes?.groups.find(f=>f.id===c)?.members[0]:c,d=u==null?null:t instanceof Map?t.get(u):t[u];o=d??i[0].id}let s=np(t,o,r),l=op(s,e.S.supernodes,a.filter(c=>e.graph.hasNode(c)));return va(e,l,{community:o,kind:"community"})}function yr(e){let n=ya("#community-collapse-list");if(!n)return;let t=e.S.communityResult?.values;if(!t){n.innerHTML='<p class="muted small">Run Louvain or Leiden, then collapse a community into a supernode.</p>';return}let a=[];e.graph.forEachNode(i=>{if(at(i)){let o=e.S.supernodes?.groups.find(s=>s.id===i);o&&a.push(...o.members)}else e.S.supernodeHidden?.has(i)||a.push(i)});let r=$l(t,a);n.innerHTML=r.map(i=>`<div class="community-collapse-row"><span>${i.label} \xB7 ${i.
count}</span><button type="button" data-community="${i.id}">Collapse community</button></div>`).join("")||'<p class="muted small">No communities on the visible drawing.</p>';for(let i of n.querySelectorAll("button[data-community]"))i.onclick=()=>mr(e,i.dataset.community)}function up(e,n){if(!at(n)||!e.graph.hasNode(n))return!1;let t=e.S.supernodes?.groups.find(o=>o.id===n),a=e.graph.getNodeAttribute(n,"item"),r=t?.members||[],i=ya("#details");return i&&(i.innerHTML=`<h3>${a.label}</h3><p class="muted">Supernode \xB7 ${r.length} nodes</p>
    <p class="small">Double-click or use Expand supernode to put the members back where they were.</p>
    <ul class="small">${r.map(o=>`<li>${e.graph.hasNode(o)&&e.graph.getNodeAttribute(o,"item")?.label||o}</li>`).join("")}</ul>`),!0}function dp(e){e.S.supernodes||(e.S.supernodes=Gn()),e.S.supernodeHidden||(e.S.supernodeHidden=new Set);let n=ya("#group-selection"),t=ya("#expand-supernode"),a=ya("#collapse-community"),r=ya("#bulk-group");n&&(n.onclick=()=>va(e)),t&&(t.onclick=()=>vo(e)),a&&(a.onclick=()=>mr(e)),r&&(r.onclick=()=>va(e)),yr(e)}function hp(e){return at(e)}var sE=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function fp(e=[]){let n=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",t=new Map;if(n){for(let i of e)t.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return t}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((m,y)=>({x:m.x+(c?y.x2:y.x1),y:m.y+(c?y.y2:y.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},f={x:i.x2,y:i.y2},p=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:f.x+(u.x-f.x)*.72,y:f.y+(u.y-f.y)*.72},g={x:(d.x+f.x)/2+(p.x-(d.x+
f.x)/2)*.85,y:(d.y+f.y)/2+(p.y-(d.y+f.y)/2)*.85};t.set(i.id,[d,p,g,f])}return t}function vr(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function On(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let a=e.properties?.[t];if(a!=null&&a!=="")return String(a)}return e.id}var jl=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",gp={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function pp(e,n){return e?n==="label"||n==="name"?e.label??e.name??"":n==="type"?e.type??"":n==="id"?e.id??"":n.startsWith("properties.")?e.properties?.[n.slice(11)]??"":e.properties?.[n]??e[n]??"":""}function Vl(e,n){return jl?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=pp(n,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function mp(e,n){return e?.templates?.[n]||null}function yp(e,n){return e?.edgeTemplates?.[n]||null}function vp(e,n,t){if(jl||!e||!n)return!0;if(e.filterType&&n.type!==e.filterType)return!1;if(e.filterProperty){
let a=String(pp(n,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[t]||[]).includes(e.tagFilter))}function bp(e,n,t){let a={...e||{}},r=String(t||"").trim();if(!n||!r)return a;let i=new Set(a[n]||[]);return i.add(r),a[n]=[...i],a}function xp(e=[]){if(jl)return[];let n=new Map;for(let t of e){let a=t?.type||"(none)";n.set(a,(n.get(a)||0)+1)}return[...n.entries()].sort((t,a)=>a[1]-t[1]||t[0].localeCompare(a[0]))}var ba=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Sp(e=[],n=[]){let t=new Set(n);return e.map(a=>({...a,selected:ba?!1:t.has(a.id)}))}function kp({linkedView:e="",designerTree:n=!1}={}){let t=e==="tree"||n;return ba?{linked:t,designer:t}:{linked:t,designer:!1}}function Tp(e,n,t=[]){let a=e.get(n)||[];return ba?{alreadyShown:!1,children:t.length?[]:a}:t.includes(n)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function wp(e=[],n=[]){if(ba)return[];let t=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of n){if(!t.has(i.source)||!t.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:t.get(i.target).label,type:t.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:t.get(i.source).
label,type:t.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function _p(e=[],n=[]){let t=new Set(n),a=r=>ba?!1:t.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function ql(e){if(!e||ba)return[];let n=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"l\
abel",value:e.label||""},...Object.entries(n).map(([t,a])=>({name:t,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var Ep=Ve(_l(),1),Xl=typeof process<"u"&&process.env?.MATRIX_IMPL==="wrong";function Fk(e=1){let n=Number(e)>>>0||1;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Yl=["default","community","degree","type"],Kl=(e,n)=>String(e.label||e.id).localeCompare(String(n.label||n.id))||String(e.id).localeCompare(String(n.id));function Zl(e=[]){return e.some(n=>n&&n.directed!==!1)}function zk(e=[],n=[]){let t=Object.fromEntries(e.map(a=>[a.id,0]));for(let a of n)!(a.source in t)||!(a.target in t)||(t[a.source]+=1,a.target!==a.source&&(t[a.target]+=1));return t}function Jl(e=[],n=[],t=1){let a=new ue({type:"undirected"});for(let r of e)a.addNode(r.id);for(let r of n)r.source===r.target||!a.hasNode(r.source)||!a.hasNode(
r.target)||a.hasEdge(r.source,r.target)||a.addEdge(r.source,r.target);return a.size?(0,Ep.default)(a,{rng:Fk(t)}):Object.fromEntries(e.map(r=>[r.id,0]))}function Ap(e=[],n=[],t="default",{communities:a=null,seed:r=1}={}){let i=e.map(l=>({...l}));if(Xl||!Yl.includes(t)||t==="default")return i;let o=zk(i,n);if(t==="degree")return i.sort((l,c)=>o[c.id]-o[l.id]||Kl(l,c));if(t==="type")return i.sort((l,c)=>String(l.type||"").localeCompare(String(c.type||""))||Kl(l,c));let s=a||Jl(i,n,r);return i.sort((l,c)=>{let u=s[l.id]??Number.POSITIVE_INFINITY,d=s[c.id]??Number.POSITIVE_INFINITY;return u-d||o[c.id]-o[l.id]||Kl(l,c)})}function Gk(){return{links:[],directedOut:!1,directedIn:!1,undirected:!1,loop:!1}}function Ok(e){return e.links.length?e.loop?"loop":e.undirected||e.directedOut&&e.directedIn?"\
both":e.directedOut?"out":e.directedIn?"in":"both":""}function Cp(e=[],n=[],{directed:t=Zl(n)}={}){let a=e.map(s=>s.id),r=new Map(a.map((s,l)=>[s,l])),i=a.length,o=Array.from({length:i},()=>Array.from({length:i},Gk));for(let s of n){let l=r.get(s.source),c=r.get(s.target);if(l==null||c==null)continue;let u=t&&s.directed!==!1,d={id:s.id,source:s.source,target:s.target,type:s.type||"",directed:u};if(l===c){o[l][c].links.push(d),o[l][c].loop=!0,u?o[l][c].directedOut=!0:o[l][c].undirected=!0;continue}o[l][c].links.push(d),u?o[l][c].directedOut=!0:(o[l][c].undirected=!0,o[c][l].links.push(d),o[c][l].undirected=!0)}if(t)for(let s=0;s<i;s++)for(let l=0;l<i;l++)s!==l&&o[l][s].directedOut&&(o[s][l].directedIn=!0);return{directed:t,order:a,nodes:e,index:r,cells:o,markAt(s,l){return Ok(o[s][l])}}}function Rp(e,n=[],t=[]){
let a=new Set(n),r=new Set(t),i=e.order.length,o=Array(i).fill(!1),s=Array(i).fill(!1),l=Array.from({length:i},()=>Array(i).fill(!1));if(Xl)return{rows:o,cols:s,cells:l};for(let c=0;c<i;c++)a.has(e.order[c])&&(o[c]=!0,s[c]=!0);for(let c=0;c<i;c++)for(let u=0;u<i;u++){let d=e.cells[c][u];if(!d.links.length)continue;let f=d.links.some(g=>r.has(g.id)),p=a.has(e.order[c])||a.has(e.order[u]);(f||p)&&(l[c][u]=!0)}return{rows:o,cols:s,cells:l}}function Lp(e,n){if(Xl||!e||!n)return{kind:"none",nodeIds:[],linkIds:[]};if(n.kind==="row"||n.kind==="column"){let t=e.order[n.kind==="row"?n.row:n.col];return t?{kind:"node",nodeIds:[t],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}if(n.kind==="cell"){let t=e.cells[n.row]?.[n.col];if(!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.links.length)return{kind:"\
link",nodeIds:[],linkIds:t.links.map(o=>o.id)};let a=e.order[n.row],r=e.order[n.col];return{kind:"node",nodeIds:a===r?[a]:[a,r].filter(Boolean),linkIds:[]}}return{kind:"none",nodeIds:[],linkIds:[]}}function Ql(e){return e>0&&e<=48}var bo=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",ec=.62,tc=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function Dp(e,n,t){return Number.isFinite(e)?t>n?(e-n)/(t-n):.5:0}function Mp(e,n,t){return bo?.2:e==null||!Number.isFinite(e)?ec:ec+(1-ec)*Dp(e,n,t)}function Pp(e,n,t){return bo||e==null||!Number.isFinite(e)?1.5:1.5+4*Dp(e,n,t)}function Bk(e){return bo?tc[0]:tc[Math.abs(Number(e)||0)%tc.length]}function $k(e){let n=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(n.length<=2)return n;let t=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=n.length-1;i>=0;i--){let o=n[i];for(;r.length>=2&&t(r[r.length-
2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function nc(e=[],n={},t=8){if(bo)return[];let a=new Map;for(let r of e){let i=n[r.id];i==null||!Number.isFinite(r.x)||!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(f=>{let p=(f.w||0)/2+t,g=(f.h||0)/2+t;return[{x:f.x-p,y:f.y-g},{x:f.x+p,y:f.y-g},{x:f.x+p,y:f.y+g},{x:f.x-p,y:f.y+g}]}),s=$k(o),l=Math.min(...o.map(f=>f.x)),c=Math.min(...o.map(f=>f.y)),u=Math.max(...o.map(f=>f.x)),d=Math.max(...o.map(f=>f.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:Bk(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var xa=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,ac=e=>Number.isFinite(e)&&e>=-90&&e<=90,rc=e=>Number.isFinite(e)&&e>=-180&&e<=180,Wk=["lat","latitude","y_lat"],Uk=["lon","lng","long","longitude","x_lon"];function Ip(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=xa(o[0]),l=xa(o[1]);rc(s)&&ac(l)&&(n=Math.min(n,s),a=Math.max(a,s),t=Math.min(t,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=Ip(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return n===1/0?null:[n,t,a,r]}function ic(e){let n=e?.properties||{},t=NaN,a=NaN;for(let o of Wk)if(n[o]!=null){t=xa(n[o]);
break}for(let o of Uk)if(n[o]!=null){a=xa(n[o]);break}if(ac(t)&&rc(a))return{lat:t,lon:a};let r=n.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=xa(r.coordinates[0]),s=xa(r.coordinates[1]);return ac(s)&&rc(o)?{lat:s,lon:o}:null}let i=Ip(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function oc(e){let n=String(e??"").replace(/\s+/g," ").trim();return n?`Approximate location: ${n}`:""}var SE=5*1024*1024;var Fp="External layers are disabled in settings",Hk="UNTRUSTED external data",dn=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS\
 terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint",
"external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CI\
SA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*
1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"\
CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],LE=new Map(dn.map(e=>[e.id,e]));function jk(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function Vk(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function qk(e){if(typeof e!="string"||!e.trim())return null;try{let n=new URL(e.trim());return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function sc(){return Object.fromEntries(dn.map(e=>[e.id,!1]))}function xo(e,n){return n==null?(e||[]).slice():(e||[]).filter(t=>{let a=t?.time?Date.parse(t.time):NaN;return Number.isFinite(a)?a<=n:!0})}function Np(e){let n=Math.max(0,Math.round(e/1e3));if(n<60)return`${n} s`;let t=Math.round(n/60);return t<60?`${t} min`:`${Math.round(t/60)} h`}function zp({on:e=!1,enabled:n=!0,fetchedAt:t=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(n===!1)return"disabled";if(!e)return"off";let s=typeof t=="number"?t:t?Date.parse(t):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${Np(l)}`:`fresh ${Np(l)}`}function Kk(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:qk(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.
geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?oc(e.matchedPlace):"",label:Hk,actions:[],trust:"UNTRUSTED",origin:"external"}}function Gp(e,n){return{card:Kk(e),selection:n,actions:[]}}function Op(e,{toggled:n={},timeCut:t=null}={}){let a=[];for(let r of dn){if(!(r.geometry==="none"||r.placeMatch===!0)||!n[r.id])continue;let o=xo(e?.[r.id]?.items||[],t).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=oc(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{
sections:a,readOnly:!0,actions:[]}}function Xk(e={}){return jk()||Vk()?dn.map(n=>n.id):dn.filter(n=>e?.[n.id]===!0).map(n=>n.id)}async function Bp({fetchImpl:e,toggled:n}={}){let t=Xk(n);if(!t.length)return{fetched:!1,ids:t};let a=e||globalThis.fetch;for(let r of t)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:t}}var Yk={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var Zk="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function lc(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var hn=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"st\
reamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"\
map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...dn.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,
marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"\
U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],cc=new Map(hn.map(e=>[e.id,e]));function Jk(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function Qk(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function eT(e){return[e.label,...e.keywords||[],e.source||"",Yk[e.group]||""].join(" ").toLowerCase()}function tT(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function Up(e){return{title:tT(e),search:eT(e),external:e.origin==="external",controlType:Qk(e)}}function uc(e,n){if(e?.origin==="external"&&e.kind==="toggle")return n?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function Hp(e,n,t={}){return hn.filter(a=>a.group===e&&Jk(a,t)&&uc(a,n)).length}function jp(e,n={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?n.live?"live":null:
e.origin!=="external"?null:zp({on:n.on===!0,enabled:n.enabled!==!1,fetchedAt:n.fetchedAt??null,ttlMs:n.ttlMs??e.refreshMs??0,stale:!!n.stale,error:n.error||null,now:n.now??Date.now()})}function dc({entry:e,on:n,count:t,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:a?`${t} truncated`:String(t)}function Vp(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function nT(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:sc()}}function So(e,n){e.push(`map.layers: unknown layer ${n}`)}function $p(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let a=[];for(let r of t){if(typeof r!="string"){So(n,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=cc.get(s);if(!c||c.kind==="note"||c.kind==="action"){So(n,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){So(n,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):So(n,s)}return a}function Wp(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=sc(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let a=t.indexOf("="),r=a===-1?t:
t.slice(0,a),i=a===-1?null:t.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function qp(e){let n=[];e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports");for(let t of dn)e.osint?.[t.id]&&n.push(t.id);return n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function Kp(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.
links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:qp(e).split(",").filter(Boolean)};return lc()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function hc(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function fc({saved:e=null,url:n={},webgl:t=!0,warnings:a=[]}={}){let r=nT(),i="flat";if(e&&typeof e=="object"){let o=$p(e.layers,a);if(o&&Wp(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,
l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=r.grid.resolution,s=$p(n.layers,a)||[];Wp(r,s),r.grid={...r.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?i=n.proj:a.push(`proj ${n.proj} ignored`)),i==="globe"&&t===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),lc()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function Xp(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",qp(n)),lc()?t.searchParams.delete("proj"):t.
searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function Yp({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:Zk,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function Zp(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var aT=[];async function Jp({fetchImpl:e,toggled:n}={}){let t=await Bp({fetchImpl:e,toggled:n});if(t.fetched)for(let a of t.ids)aT.push(`/api/explore/osint/${a}`);return t}var gc=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),rT="Article",pc=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),iT="MENTIONS",IE=Object.freeze([...gc,rT]),NE=Object.freeze([...pc,iT]),br=10;var FE=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),zE=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var GE=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var oT=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,xr="__custom__";function kr(e){return!e||e.kind==="embed"?!0:oT.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ce(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function Qp(e){let n=e?.activeName||e?.defaults?.chat,t=e?.view?.groups||[];for(let a of t){let r=(a.models||[]).find(i=>i.name===n);if(r)return r}return(e?.models||[]).find(a=>a.name===n)||e?.view?.active||null}function em(e,n){let t=n?.view?.groups||[],a=n?.activeName||n?.defaults?.chat||"",r=ce("option","Choose a model");r.value="",e.append(r);for(let i of t){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(kr(s))continue;let l=ce("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function tm(e){let n=e?.locality==="remote";return ce("span",n?"Remote":"Local",`mo\
del-pill ${n?"remote":"local"}`)}function nm(e,n){let t=ce("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>n.onExport?.(a.checked===!0),t.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),t}function ko(e,n,t={}){e.replaceChildren();let a=ce("div",null,"model-strip");a.append(ce("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),em(r,n),r.onchange=()=>t.onSelect?.(r.value);let i=Qp(n),o=ce("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>t.onOpen?.(),a.append(r,tm(i),o),e.append(a),i?.locality==="remote"&&
(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(nm(n,t)))}function sT(e,n,t){let a=e.value;e.replaceChildren();let r=[];for(let i of n||[]){if(i.tier!==t)continue;let o=ce("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function Sr(e,n){e.hidden=n!==!0,e.disabled=n!==!0}function lT(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function cT(e,n){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let t=n||e.keyRef||"";return e.keyEnv&&t===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment o\
r the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function mc(e,n,t={}){e.replaceChildren();let a=Qp(n);e.append(ce("p","Choose your own LLM","muted"));let r=ce("div",null,"model-row");r.append(ce("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),em(i,n),i.onchange=()=>t.onSelect?.(i.value);let o=ce("button","Settings");o.type="button",o.setAttribute("aria-expanded",n?.settingsOpen?"true":"false"),o.onclick=()=>t.onToggleSettings?.(),r.append(i,tm(a),o),e.append(r),a&&e.append(ce("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(nm(n,t)));
let s=n?.ollamaLocal;s&&!s.reachable&&e.append(ce("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ce("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!kr(C));if(l.length){e.append(ce("p","Installed on this computer","model-group"));for(let C of l){let P=ce("div",null,"model-installed");P.append(ce("span",C.label||`Ollama / ${C.name}`));let A=ce("button","Use installed model");A.type="button",A.onclick=()=>t.onUseInstalled?.(C.name),P.append(document.createTextNode(" "),A),e.append(P)}}let c=ce("div",null,"model-settings");c.hidden=!n?.settingsOpen,c.append(ce("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria\
-label","Backup models");let d=n?.backupPolicy||"ask-first";for(let C of n?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let P=ce("option",C.label);P.value=C.id,C.id===d&&(P.selected=!0),u.append(P)}u.onchange=()=>t.onBackup?.(u.value),c.append(u),c.append(ce("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(n?.backupModels)?n.backupModels:[],p=document.createElement("select");p.multiple=!0,p.size=4,p.setAttribute("aria-label","Backup model list");for(let C of n?.models||[]){if(kr(C)||C.kind&&C.kind!=="chat")continue;let P=ce("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?
"Remote":"Local"}`);P.value=C.name,P.selected=f.includes(C.name),p.append(P)}p.onchange=()=>t.onBackupModels?.([...p.selectedOptions].map(C=>C.value)),c.append(p),c.append(ce("p","Connect model","model-group"));let g=document.createElement("select");g.setAttribute("aria-label","Model tier");for(let[C,P]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let A=ce("option",P);A.value=C,g.append(A)}let m=document.createElement("select");m.setAttribute("aria-label","Provider");let y=document.createElement("select");y.setAttribute("aria-label","Model choice");let v=document.createElement("input");v.type="text",v.placeholder="model id",v.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="ht\
tp://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let k=ce("p","","muted"),S="",T=C=>{if(y.replaceChildren(),lT(C)){Sr(y,!1),Sr(v,!0),v.value="",v.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let D of C.models){if(kr(D))continue;let L=ce("option",D.label||D.id);L.value=D.id,y.append(L)}let P=ce("option","Custom model id\u2026");P.value=xr,y.append(P);let A=C.models.find(D=>!kr(D));y.value=A?.id||xr,Sr(y,!0),Sr(v,y.value===xr),v.value=""},_=()=>{sT(m,n?.presets,g.value);let C=(n?.presets||[]).find(D=>D.id===m.value)||null,P=(C?.id||"")!==S;S=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=
C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),P&&T(C);let A=cT(C,x.value.trim());k.textContent=A.text,k.className=A.className};g.onchange=()=>{x.value="",_()},m.onchange=()=>{x.value="",_()},y.onchange=()=>{let C=y.value===xr;Sr(v,C),C&&(v.value="",v.placeholder="model id")},x.oninput=()=>_(),_();let E=ce("button","Save connection");E.type="button",E.onclick=()=>{let C=(n?.presets||[]).find(D=>D.id===m.value),P=!y.disabled&&y.value===xr,A=y.disabled||y.hidden||P;t.onConnect?.({preset:m.value,model:A?v.value.trim():y.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:g.value})},c.append(g,m,y,v,b,x,k,E);let w=ce("button","Test");w.type="button",w.onclick=()=>t.onTest?.(a?.name),c.append(document.createTextNode(" "),w),e.append(c)}function de(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function uT(e,n){return`${e}	${n}`}function vc(e){return[...e].slice(0,br).map(n=>{let[t,a]=n.split("	");return{layerId:t,itemId:a}})}function am(e,{sections:n,picked:t,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=de("div",null,"osint-extract-bar"),l=t.size,c=de("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>br,c.onclick=()=>i(vc(t)),s.append(c),o){let u=de("div",null,"osint-model-slot");ko(u,o.state,o.handlers),s.append(u)}l>br&&s.append(de("span",`Select at most ${br}`,"muted")),e.append(s);for(let u of n){e.append(de("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let p of f){
let g=document.createElement("li"),m=uT(u.id,p.itemId),y=document.createElement("input");y.type="checkbox",y.checked=t.has(m),y.setAttribute("aria-label",`Select ${p.title||p.itemId}`),y.onchange=()=>a(m,y.checked),g.append(y,document.createTextNode(" "));let v=de("button",p.title||p.itemId,"osint-title");if(v.type="button",v.onclick=()=>r(p.full||p),g.append(v),p.locationLabel&&g.append(document.createTextNode(" "),de("span",p.locationLabel,"osint-approximate")),p.link){let b=document.createElement("a");b.href=p.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=p.link,g.append(document.createTextNode(" "),b)}d.append(g)}u.items.length>f.length&&d.append(de("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function yc(e,n,t){let a=de("label",null,"osint-field");
a.append(de("span",e));let r=document.createElement("input");return r.type="text",r.value=n||"",r.oninput=()=>t(r.value),a.append(r),a}function dT(e,n,t){let a=de("label",null,"osint-field");a.append(de("span","Type"));let r=document.createElement("select"),i=e==="entity"?gc:pc;for(let o of i){let s=de("option",o);s.value=o,o===n&&(s.selected=!0),r.append(s)}if(n&&!i.includes(n)){let o=de("option",n);o.value=n,o.selected=!0,r.append(o)}return r.onchange=()=>t(r.value),a.append(r),a}function hT(e,n){let t=de("article",null,"osint-extract-row");t.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(t.append(de("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.
itemId||""}`,"muted")),t.append(dT(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(t.append(yc("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){t.append(de("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(de("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=de("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},t.append(l)}}else t.append(yc("From",e.from,l=>{a.from=l})),t.append(yc("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&t.append(de("p","Cross-article link","muted"));let r=de("p",null,"osint-evidence");r.append(de("span","Evidence: "),document.createTextNode(e.evidence?.
quote||"")),t.append(r),e.url&&t.append(de("p",e.url,"muted"));let i=de("div",null,"row"),o=de("button","Reject");o.type="button",o.onclick=()=>n({decision:"reject",id:e.id});let s=de("button","Accept");return s.type="button",s.onclick=()=>n({decision:"accept",id:e.id,patch:a}),i.append(o,s),t.append(i),t}function rm(e,n,t){e.replaceChildren();let a=n?.pending||[];if(e.append(de("h3","Article extraction")),e.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(de("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(de("h4",c));for(let d of u)e.append(hT(d,t))}};s("Entities",r),s("Relationships",i),s("Cross-article relationsh\
ips",o);let l=de("button","Accept all staged");l.type="button",l.onclick=()=>t({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var fT=new Set(["high","critical","warn","error"]),im=[],om=null;function bc(e){im=(Array.isArray(e)?e:[]).map(n=>({cell:n?.cell,distinctTypes:n?.distinctTypes,severity:n?.priority||n?.severity,layers:Array.isArray(n?.layerIds)?n.layerIds:n?.layers,includesExternalData:n?.includesExternalData===!0,externalLabel:n?.externalLabel||null,trust:n?.trust||null})).filter(n=>typeof n.cell=="string"&&n.cell),clearTimeout(om),om=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:im})}).catch(()=>{})},1e3)}function Re(e,n,t){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function gT(e){let n=fT.has(e)?e:"";return Re("span",`alert-pill${n?` ${n}`:""}`,e||"alert")}function sm({$:e,toast:n,
ensureMap:t,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-note"),f=e("#alerts-health-summary"),p=e("#alert-rule-form"),g=[],m=[],y="Flow health has not been reported yet.",v=A=>String(A||"").split(",").map(D=>D.trim()).filter(Boolean);function b(A){if(!f)return;let D=g.filter(I=>I.type==="flow-health"&&!I.acked),L=D.slice(0,3).map(I=>`${I.severity||"alert"} ${I.check||I.condition||""}`.trim());f.textContent=`${y} ${D.length} unread flow-health alert${D.length===1?"":"s"}${L.length?`: ${L.join(", ")}`:""}.${A?` ${A}`:""}`}function x(){let A=g.filter(D=>!D.acked).length;l&&(l.textContent=String(A)),o.setAttribute("aria-label",`${A} unread alerts`)}function k(){
if(x(),b(),!!c){if(c.replaceChildren(),!g.length){c.append(Re("p","muted small","No alerts yet."));return}for(let A of g){let D=Re("article","alert-row"),L=Re("p","alert-actions");L.append(gT(A.severity)),L.append(Re("strong","",A.ruleName||"Alert")),A.acked&&L.append(Re("span","muted small","Acknowledged")),D.append(L),A.type==="h3-convergence"?(D.append(Re("p","",`H3 ${A.cell||""}`)),A.externalLabel&&D.append(Re("p","alert-untrusted",A.externalLabel)),A.trust&&D.append(Re("p","alert-untrusted",A.trust))):(D.append(Re("p","",[A.flowName||"flow",A.check||A.condition,A.transition].filter(Boolean).join(" \xB7 "))),A.detail&&D.append(Re("p","muted small",A.detail)));let I=Re("p","alert-actions");if(A.type==="h3-convergence"&&A.lat!=null&&A.lon!=null){let O=Re("button","","Show on map");O.type=
"button",O.onclick=()=>T(A),I.append(O)}if(!A.acked&&A.id){let O=Re("button","","Acknowledge");O.type="button",O.onclick=()=>E(A.id),I.append(O)}D.append(I),c.append(D)}}}function S(){if(u){if(u.replaceChildren(),!m.length){u.append(Re("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let A of m){let D=Re("article","alert-row");D.append(Re("p","",`${A.name} \xB7 ${A.type} \xB7 ${A.enabled===!1?"off":"on"}`)),A.webhookUrl&&D.append(Re("p","muted small",A.webhookUrl));let L=Re("p","alert-actions"),I=Re("button","",A.enabled===!1?"Enable":"Disable");I.type="button",I.onclick=()=>w(A);let O=Re("button","","Delete");O.type="button",O.onclick=()=>C(A.id),L.append(I,O),D.append(L),u.append(D)}}}async function T(A){try{await a("map"),await t(),r()?.
setCamera({center:[Number(A.lon),Number(A.lat)],zoom:5},!0),n(A.cell?`Showing ${A.cell}`:"Showing alert")}catch(D){n(D.message)}}async function _(){try{let A=await i("/api/alerts","GET");g=Array.isArray(A?.alerts)?A.alerts:[]}catch(A){g=[],b(A.message)}try{let A=await i("/api/alerts/rules","GET");m=Array.isArray(A?.rules)?A.rules:[],d&&(d.textContent=""),p&&(p.hidden=!1)}catch(A){m=[],d&&(d.textContent=A.message||"Alert rules are not available."),p&&(p.hidden=!0)}k(),S()}async function E(A){try{await i(`/api/alerts/${encodeURIComponent(A)}/ack`,"POST",{}),await _()}catch(D){n(D.message)}}async function w(A){try{await i(`/api/alerts/rules/${encodeURIComponent(A.id)}`,"POST",{enabled:A.enabled===!1}),await _()}catch(D){n(D.message)}}async function C(A){try{await i(`/api/alerts/rules/${encodeURIComponent(
A)}`,"DELETE"),await _()}catch(D){n(D.message)}}o.onclick=()=>{s.showModal?.(),_()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),p?.addEventListener("submit",async A=>{A.preventDefault();let D=e("#alert-type")?.value||"h3-convergence",L=e("#alert-bbox")?.value||"",I=L.trim()?L.split(",").map(F=>Number(F.trim())):null,O={name:e("#alert-name")?.value||"",type:D,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};D==="h3-convergence"?(O.minSeverity=e("#alert-severity")?.value||"high",O.minDistinctTypes=Number(e("#alert-types")?.value||3),O.layers=v(e("#alert-layers")?.value),I&&(O.bbox=I)):(O.flowName=e("#alert-flow")?.value||"",O.on=[...p.querySelectorAll('input[name="alert-on"]:checked')].map(F=>F.value));try{await i("/api/ale\
rts/rules","POST",O),p.reset(),n("Alert rule saved"),await _()}catch(F){n(F.message)}});let P=new EventSource("/api/events");P.addEventListener("alert",()=>{_()}),P.addEventListener("state",A=>{try{let D=JSON.parse(A.data),L=D?.health?.status||"unknown";y=`Flow ${D?.name||"current"} health ${L}.`,Array.isArray(D?.alerts?.recent)&&(g=D.alerts.recent),k()}catch{}}),_()}var Ro={};lv(Ro,{CATEGORICAL:()=>Sa,SHORTCUTS:()=>pm,applySelection:()=>ka,bulk:()=>Ae,clearEncodings:()=>Rc,closeMenu:()=>_o,collapseBy:()=>wo,detailsExtra:()=>Pc,edgeMenu:()=>Nc,encodeEdge:()=>Dc,encodeNode:()=>Lc,expandStream:()=>rt,findPaths:()=>$n,installCoreLoop:()=>Ac,isolatePaths:()=>wr,mapTo:()=>Cc,nodeMenu:()=>Ic,nodesInPolygon:()=>xm,onVisibilityChanged:()=>Mc,pointInPolygon:()=>bm,rampColor:()=>Ec,refreshPathControls:()=>Ao,renderEncLegend:()=>Wn,runAlgo:()=>wt,scopePayload:()=>wc,setTool:()=>fn,showPath:()=>Co,stageMenu:()=>Fc,stepPath:()=>Tc,updateBulkbar:()=>Ta,updateScopeBadge:()=>Tr});var $=null,V=e=>document.querySelector(e),pe=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Fe=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Sa=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],fm="#7d8590",gm="#4a505c",To=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Ec(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(To.length-1),t=Math.min(To.length-2,Math.floor(n)),a=n-t,r=To[t].map((i,o)=>Math.round(i+(To[t+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var pm=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selecti\
on"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],Bn=()=>window.__explore?.scale;function Ac(e){$=e;let{S:n}=$;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,
paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null,opacity:null,border:null},n.communityGroups=n.communityGroups!==!1,ST(),kT(),bT(),xT()}var mm=[],xc=!1;function lm(){xc=!1;let e=mm.splice(0);e.length&&$.addItems(e)}async function rt(e,{hops:n=1,linkTypes:t=null,direction:a="both",maxNodes:r=Number(V("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=$;if(!e.length)return null;for(let m of e)for(let y of[...l.collapsed.keys()])(y===m||y.startsWith(m+"|")&&(!t||t.some(v=>y===`${m}|${v}`)))&&l.collapsed.delete(y);if($.applyVisibility(),n>=2&&!s&&Bn()&&!await Bn().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:r},`Expanding ${e.
length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let u=null;Bn()&&$.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:r}).then(m=>{u=m.estNodes}).catch(()=>{});let d=()=>Bn()?.progress("expand",u?Math.min(.99,g.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${g.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),p=c.order<=5e3?c.nodes():e.filter(m=>c.hasNode(m));l.core.streaming++,document.body.dataset.streaming="1";let g={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let m=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:a,maxNodes:r,chunkSize:i,
exclude:p,slowMs:o})});if(!m.ok)throw new Error((await m.json().catch(()=>({}))).error||m.statusText);let y=new TextDecoder,v="",b=c.order;for await(let x of m.body){v+=y.decode(x,{stream:!0});let k;for(;(k=v.indexOf(`
`))>=0;){let S=v.slice(0,k);if(v=v.slice(k+1),!S.trim())continue;let T=JSON.parse(S);if(T.type==="chunk")g.chunks++,g.nodes+=T.nodes.length,g.links+=T.links.length,d(),g.firstChunkMs==null&&(g.firstChunkMs=performance.now()-f),mm.push(...T.nodes,...T.links),xc||(xc=!0,requestAnimationFrame(lm)),cm(g);else if(T.type==="end")g.truncated=T.stats.truncated,g.server=T.stats;else if(T.type==="error")throw new Error(T.error)}}return lm(),g.ms=performance.now()-f,g.newNodes=c.order-b,l.core.last=g,cm(g),s||$.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${g.newNodes} new nodes in ${g.chunks} chunks${g.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),g}catch(m){return $.toast("Expand failed: "+m.message),null}finally{--l.core.
streaming===0&&delete document.body.dataset.streaming,Tr(),Bn()?.progress("expand",!1)}}function cm(e){$.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Tr(){let{S:e,graph:n}=$,t=V("#scope-badge");if(!t)return;let a=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function wo(e,n=null){let{S:t,graph:a}=$,r=$.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{
if(n&&l.item.type!==n)return;let d=c===i?u:c;d!==i&&!t.pinned.has(d)&&!t.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,p)=>{if(c)return;let g=f===l?p:f;if(g===i){n&&d.item.type!==n&&(c=!0);return}g===l||o.has(g)||r.getNodeState(g).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}t.collapsed.set(n?`${i}|${n}`:i,o)}$.applyVisibility()}function Sc(e){return e?[...e.selectedOptions].map(n=>n.value):[]}function kc(e){let n=String(e||"").split(/[,\n]+/).map(a=>a.trim()).filter(Boolean),t=[];for(let a of n){if($.graph.hasNode(a)){t.push(a);continue}let r=null;$.graph.forEachNode((i,o)=>{!r&&(i===a||o.item?.label===a||$.label(i)===a)&&(r=i)}),t.push(r||a)}return[...new Set(t)]}function um(e){if(!e)return;
let n=[...$.S.selected].filter(a=>$.graph.hasNode(a)),t=kc(e.value);e.value=[...new Set([...t,...n])].join(", ")}function Ao(){let e=new Set,n=new Set;$.graph.forEachEdge((a,r)=>{r.item?.type&&e.add(r.item.type);for(let[i,o]of Object.entries(r.item?.properties||{}))typeof o=="number"&&Number.isFinite(o)&&n.add(i)});for(let a of["#paths-allow","#paths-block"]){let r=V(a);if(!r)continue;let i=Sc(r),o=[...e].sort().join("");r.dataset.types!==o&&(r.dataset.types=o,r.innerHTML=[...e].sort().map(s=>`<option ${i.includes(s)?"selected":""}>${pe(s)}</option>`).join(""))}let t=V("#paths-weight-list");t&&(t.innerHTML=[...n].sort().map(a=>`<option value="${pe(a)}">`).join(""))}function pT({maxHops:e,mode:n,directed:t,maxPaths:a}={}){Ao();let r=Sc(V("#paths-allow")),i=Sc(V("#paths-block")),o=(V("#path\
s-weight")?.value||"").trim();return{maxHops:e??(Number(V("#paths-hops")?.value)||4),mode:n??(V("#paths-mode")?.value||"all"),directed:t??!!V("#path-directed")?.checked,maxPaths:a??50,k:Number(V("#paths-k")?.value)||5,weightProperty:o||void 0,linkTypes:r.length?r:void 0,blockedLinkTypes:i.length?i:void 0,mustPass:kc(V("#paths-must")?.value),avoid:kc(V("#paths-avoid")?.value)}}async function $n(e,n,t={}){let{S:a}=$;if(!e||!n){let c=[...a.selected];if(c.length!==2)return $.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=c}let r=pT(t),i=await $.api(`/api/explore/session/${a.sessionId}/paths`,{fromId:e,toId:n,...r});if(a.core.paths=i.found?{...i,from:e,to:n,idx:-1}:null,!i.found)return a.pathIds=null,ym(),$.applyHighlight(),$.toast(i.message||"No path"),i;$.addItems(
i.items),Co(-1);let o=i.shortest?.cost,s=i.shortest?.hops,l=i.weightProperty&&o!=null?`, cost ${Fe(o)}`:"";return $.toast(`${i.paths.length} path${i.paths.length>1?"s":""} (shortest ${s} hop${s>1?"s":""}${l})${i.truncated?`, capped at ${r.mode==="kshortest"?r.k:r.maxPaths}`:""}`),V("#paths-isolate")?.checked&&wr(!0),i}function Co(e){let{S:n}=$,t=n.core.paths;if(!t)return;t.idx=e;let a=e<0?t.paths:[t.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(a.flatMap(o=>o.linkIds))];n.pathIds={nodeIds:r,linkIds:i},n.selected.clear(),n.core.isolate&&wr(!0),$.applyHighlight(),ym()}function wr(e){let{S:n}=$,t=n.core.paths;if(e&&t){let a=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),n.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else n.core.isolate=
null,n.core.isolateLinks=null;V("#paths-isolate")&&(V("#paths-isolate").checked=!!n.core.isolate),$.applyVisibility()}function ym(){let e=V("#paths-list");if(!e)return;let n=$.S.core.paths;if(!n){e.innerHTML="";return}let t=a=>pe($.graph.hasNode(a)?$.label(a):a);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((a,r)=>`<div class="path-item ${n.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b>${a.cost!=null&&a.cost!==a.hops?` \xB7 ${Fe(a.cost)}`:""} ${a.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}function Tc(e){let n=$.S.core.paths;if(!n?.paths?.length)return;let t=n.paths.length,a=n.idx<0?e>0?-1:0:n.idx;Co(((a+e)%t+t)%t)}var mT={pagerank:[["alpha",.85],["d\
irected",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],eigenvector:[["directed",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function dm(){let e=V("#algo").value,n=mT[e]||[];if(V("#algo-params").innerHTML=n.map(([t,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${a?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${pe(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...$.S.selected],a=V('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&t[0]&&(a.value=t[0]);let r=V('#algo-params [data-p="target"]');r&&
t[1]&&(r.value=t[1])}}function yT(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function wc(e){let{S:n,graph:t}=$,a=$.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function wt(e=V("#algo").value,{params:n=yT(),scopeKind:t=V("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=$;if(r&&Bn()&&!await Bn().confirmCost({
op:"algo",algo:e,params:n,scope:wc(t)},e))return null;i.core.pending++,document.body.dataset.algoBusy="1";try{let o=wc(t),s=performance.now(),l=await $.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},i.core.result=l,i.core.runs++,(e==="louvain"||e==="leiden")&&(i.communityResult=l,Wn(),$.renderCommunityList?.()),vT(l),$.scheduleLabelPlan?.();for(let c of a||[])Cc(c,l);return l}catch(o){return $.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function vT(e){let n=V("#algo-result");if(!n)return;let t=`<p class="small"><b>${pe(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${pe(e.scopeKind)}\
) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${Fe(e.average)} \xB7 transitivity ${Fe(e.transitivity)} \xB7 density ${Fe(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${pe(i.id)}"><span>${pe($.graph.hasNode(i.id)?$.label(i.id):i.id)}</span><span class="muted">${Fe(i.value)}</span></div>`).join("");n.innerHTML=t+a+r}function Cc(e,n=$.S.core.result){let{S:t}=$;
if(!n)return $.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return $.toast("This result is per link: map it to edge width");if((e==="opacity"||e==="border")&&n.kind!=="numeric")return $.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(n.values)),r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:a,min:r,max:i,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=vm(n.request.scopeKind),e==="edge"?$.graph.forEachEdge($.restyleEdge):$.graph.forEachNode($.restyleNode),$.renderer()?.refresh(),Wn(),$.scheduleLabelPlan?.(),document.
body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Rc(){let{S:e}=$;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=null,$.restyleAll(),Wn(),$.scheduleLabelPlan?.(),delete document.body.dataset.enc}var _c=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function Lc(e){let{S:n,graph:t}=$;if(!n.enc||!n.enc.size&&!n.enc.color&&!n.enc.opacity&&!n.enc.border)return;let a=t.getNodeAttributes(e),r={};if(n.enc.size){let i=n.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(_c(i,o)),r.encSize=o??null}if(n.enc.color){let i=n.enc.color,o=i.values.get(e),s=o==null?gm:i.kind==="categorical"?o<Sa.length?Sa[o]:fm:Ec(_c(i,o));r.color=s,r.encColor=
s,a.symbol,r.borderColor=s}if(n.enc.opacity){let i=n.enc.opacity,o=i.values.get(e);r.encOpacity=Mp(o,i.min,i.max)}if(n.enc.border){let i=n.enc.border,o=i.values.get(e);r.encBorder=Pp(o,i.min,i.max)}t.mergeNodeAttributes(e,r)}function Dc(e){let{S:n,graph:t}=$,a=n.enc?.edge;if(!a)return;let r;if(a.level==="link")r=a.values.get(e);else{let[i,o]=t.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:_c(a,r)),encWeight:r??null})}function Wn(){let{S:e}=$,n=V("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,Sa.length),o=r.slice(Sa.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour\
 = ${pe(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Sa[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${fm}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${pe(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Ec).join(",")})"></div><div class="enc-row small"><span>${Fe(a.min)}</span><span>${Fe(a.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${gm}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;t.push(`<div class="enc-h">Size = ${pe(a.algo)}</div\
><div class="enc-row small"><span>\u25CF ${Fe(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${Fe(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${pe(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Fe(a.min)}</span><span>${Fe(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;t.push(`<div class="enc-h">Opacity = ${pe(a.algo)}</div><div class="enc-row small"><span>${Fe(a.min)}</span><span>${Fe(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;t.push(`<div class="enc-h">Border weight = ${pe(a.algo)}</div><div class="enc-row small"><span>${Fe(a.min)}</span><span>${Fe(a.max)}</\
span></div>`)}e.communityResult&&e.communityGroups!==!1&&t.push(`<div class="enc-h">Groups = ${pe(e.communityResult.algo)} (${e.communityResult.count})</div>`),n.innerHTML=t.join(""),n.hidden=!t.length}function vm(e){let{S:n,graph:t}=$;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let a=$.renderer(),r=0,i=0;return t.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function Mc(){let{S:e}=$;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&vm(a.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.
timer=setTimeout(async()=>{let t=new Map;for(let[a,r]of n){let i=JSON.stringify(r.request);t.has(i)||t.set(i,{req:r.request,chs:[]}),t.get(i).chs.push(a)}for(let{req:a,chs:r}of t.values())await wt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});$.toast("Re-ran analysis for the new filter")},250))}function Pc(e){let{S:n}=$,t=[];for(let[a,r]of Object.entries(n.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);t.push(`<tr><th>${pe(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':Fe(i)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function bm(e,n,t){if($?.S.core.config?.uiWrong){let r=t.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[o,s]=t[r],[l,c]=t[i];
s>n!=c>n&&e<(l-o)*(n-s)/(c-s)+o&&(a=!a)}return a}function xm(e){let{graph:n}=$,t=$.renderer(),a=[];return n.forEachNode(r=>{if(t.getNodeState(r).isHidden)return;let i=t.getNodeDisplayData(r);if(!i)return;let o=t.framedGraphToViewport({x:i.x,y:i.y});bm(o.x,o.y,e)&&a.push(r)}),a}function ka(e,n="replace"){let{S:t}=$;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(a=>t.selected.add(a)):e.forEach(a=>t.selected.delete(a)),t.pathIds=null,$.applyHighlight(),Ta()}function fn(e){let{S:n}=$;n.core.tool=n.core.tool===e?null:e;let t=V("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===n.core.tool);if(n.core.tool){let a=V("#canvas").getBoundingClientRect();t.width=a.width,
t.height=a.height}}function bT(){let e=V("#lasso-layer"),n=e.getContext("2d"),t=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();t=[[r.clientX-i.left,r.clientY-i.top]],a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!t)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];$.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=$.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),($.S.core.tool==="box"?hm(t[0],t[1]):t).forEach(([l,c],u)=>u?n.lineTo(l,c):n.moveTo(l,c)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{
if(!t)return;let r=$.S.core.tool==="box"?hm(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),r.length>=3){let i=xm(r);ka(i,a),$.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}fn(null)})}var hm=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],Ae={hide(e=[...$.S.selected]){let{S:n}=$;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),$.applyVisibility(),$.applyHighlight(),Ta(),$.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=$,n=e.manualHidden.size;e.manualHidden.clear(),$.applyVisibility(),$.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...$.S.selected],n=null){let{S:t}=$,a=n??!e.every(r=>t.pinned.has(r));e.forEach(
r=>$.pin(r,a)),$.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...$.S.selected]){let{S:n}=$;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},$.applyVisibility(),$.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=$;e.neighborhood=null,wr(!1),$.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=$,t=$.renderer(),a=new Set;for(let r of e.selected)n.hasNode(r)&&n.forEachNeighbor(r,i=>{t.getNodeState(i).isHidden||a.add(i)});ka([...a],"add")},async analyze(e=[...$.S.selected]){if(e.length)return V("#algo-scope").value="selection",wt(V("#algo").value,{scopeKind:"selection",channels:[V("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[
...$.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=$.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let a=await $.api("/api/explore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await $.refreshViews?.(),$.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...$.S.selected]){if(!e.length)return;let n=Number(V("#q-hops").value)||1,t=V("#q-dir").value,a=[...V("#q-types").selectedOptions].map(r=>r.value);return rt(e,{hops:n,direction:t,linkTypes:a.length?a:null})}};function Ta(){let{S:e}=$,n=V("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>$.graph.hasNode(o)).length;n.hidden=t===0,V("#bul\
k-count").textContent=`${t} selected`,V("#bulk-paths").hidden=t!==2;let a=new Set;$.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...V("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");V("#q-types").dataset.types!==i&&(V("#q-types").dataset.types=i,V("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${pe(o)}</option>`).join("")),Ao()}function xT(){document.addEventListener("pointerdown",e=>{$.S.core.menu&&!e.target.closest("#ctx-menu")&&_o()},!0),V("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),V("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=$.S.core.menu?.acts[n.dataset.act];_o(),t?.()})}function _o(){let e=V("#ctx-menu");e.hidden=!0,
$.S.core.menu=null}function Eo(e,n,t,a){let r=V("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${pe(d.head)}</div>`;let f=`a${o++}`;return i[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${pe(d.key||"")}">${pe(d.label)}${d.hint?`<span class="muted">${pe(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${pe(t)}</div>${s}`,r.hidden=!1;let l=V("main").getBoundingClientRect(),c=r.offsetWidth,u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(n,l.height-u-4)}px`,$.S.core.menu={acts:i,items:a},r}async function Ic(e,n,t){let{S:a}=$;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,$.applyHighlight(),Ta());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expa\
nd ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>rt(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>rt(r,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>wo(r)},{label:"Group selection",key:"group",disabled:r.length<2&&!r.some(l=>String(l).startsWith("sn:")),run:()=>$.groupSelection?.()},{label:"Collapse community",key:"collapse-community",run:()=>$.collapseCommunity?.()},{label:"Expand supernode",key:"expand-supernode",disabled:!r.some(l=>String(l).startsWith("sn:")),run:()=>$.expandSelectedSupernodes?.()},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ae.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pi\
n",hint:"P",run:()=>Ae.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Ae.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ae.isolate(r)},...r.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>$n(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>wt("shortest_path",{params:{source:e},scopeKind:V("#algo-scope").value==="selection"?"all":V("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await wt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await rt([e,...c].slice(0,21),{hops:0,quiet:!0}),ka(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ae.saveAsView()}],s=Eo(n,t,i?`${r.length}\
 nodes`:$.label(e),o);try{let l=await $.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>rt(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>wo(r,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),Eo(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:$.label(e),o)}catch{}}function Nc(e,n,t){let{graph:a,S:r}=$,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);Eo(n,t,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>ka(
[o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ae.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),$.applyVisibility()}},{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>rt([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{V("#details").innerHTML=`<h3>${pe(i.item.type)}</h3><p class="muted">${pe(e)}<br>${pe(o)} \u2192 ${pe(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${pe(l)}</th><td>${pe(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function Fc(e,n){let{S:t}=$;Eo(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>$.fitCamera($.graph.filterNodes(a=>!$.renderer().getNodeState(a).isHidden))},
{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>$.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>fn("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>fn("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>Ae.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>Ae.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge&&!t.enc.opacity&&!t.enc.border&&!t.communityResult,run:()=>Rc()},{label:"Relayout",key:"relayout",run:()=>$.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>V("#help-dialog").showModal()}])}function ST(){let e=$.S.core.
config?.algorithms;V("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${pe(r.title.split(" (")[0])}</option>`).join("")||V("#algo").innerHTML,V("#algo").onchange=dm,dm(),V("#algo-run").onclick=()=>wt(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=V(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!$.S.core.result||$.S.core.result.algo!==V("#algo").value||$.S.core.result.scopeKind!==V("#algo-scope").value)&&await wt(),Cc(a)})}let n=V("#algo-groups");n&&(n.onchange=()=>{$.S.communityGroups=n.checked,Wn(),$.scheduleLabelPlan?.()}),V("#algo-clear").onclick=()=>{Rc(),$.renderCommunityList?.()},V("#algo-auto").onchange=a=>{$.S.core.auto=a.target.checked},V("#algo-result").onclick=a=>{let r=a.target.
closest("[data-id]");r&&$.graph.hasNode(r.dataset.id)&&($.select(r.dataset.id),$.focusNode(r.dataset.id))},V("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!$.S.enc.color)return;let i=Number(r.dataset.cat);ka([...$.S.enc.color.values].filter(([o,s])=>s===i&&$.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},V("#paths-find").onclick=()=>$n(),V("#paths-isolate").onchange=a=>wr(a.target.checked),V("#paths-list").onclick=a=>{let r=a.target.closest("[data-i]");r&&Co(Number(r.dataset.i))},V("#paths-prev")&&(V("#paths-prev").onclick=()=>Tc(-1)),V("#paths-next")&&(V("#paths-next").onclick=()=>Tc(1)),V("#paths-must-sel")&&(V("#paths-must-sel").onclick=()=>um(V("#paths-must"))),V("#paths-avoid-sel")&&(V("#paths-avoid-sel").onclick=()=>um(V("#paths-avoid"))),Ao();for(let a of document.
querySelectorAll("[data-tool]"))a.onclick=()=>fn(a.dataset.tool);let t={"bulk-expand":()=>rt([...$.S.selected],{hops:1}),"bulk-expand2":()=>rt([...$.S.selected],{hops:2}),"bulk-hide":()=>Ae.hide(),"bulk-pin":()=>Ae.pin(),"bulk-isolate":()=>Ae.isolate(),"bulk-paths":()=>$n(),"bulk-analyze":()=>Ae.analyze(),"bulk-view":()=>Ae.saveAsView(),"bulk-query":()=>Ae.query(),"bulk-clear":()=>$.clearSelection(),"bulk-neighbours":()=>Ae.selectNeighbors()};for(let[a,r]of Object.entries(t))V("#"+a).onclick=r;V("#help-list").innerHTML=pm.map(([a,r])=>`<tr><th><kbd>${pe(a)}</kbd></th><td>${pe(r)}</td></tr>`).join("")}function kT(){document.addEventListener("keydown",e=>{let{S:n}=$;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(i=>$.graph.
hasNode(i)),a=e.key,r=!0;a==="Escape"?n.core.menu?(_o(),e.stopImmediatePropagation()):n.core.tool?(fn(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?t.length&&rt(t,{hops:e.shiftKey?2:1}):a==="c"?t.length&&wo(t):a==="h"||a==="Delete"||a==="Backspace"?Ae.hide(t):a==="H"?Ae.unhideAll():a==="i"?Ae.isolate(t):a==="x"?Ae.clearFilter():a==="p"?t.length&&Ae.pin(t):a==="n"?Ae.selectNeighbors():a==="f"?$.fitCamera(t.length?t:$.graph.filterNodes(i=>!$.renderer().getNodeState(i).isHidden)):a==="l"?fn("lasso"):a==="b"?fn("box"):a==="g"?$n():a==="a"?wt(void 0,{ask:!0}):a==="?"?V("#help-dialog").open?V("#help-dialog").close():V("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var TT=Ve(bl(),1);var XE=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Sm(e){let n=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(n.length<3)return n;let t=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=n.length-1;i>=0;i--){let o=n[i];for(;r.length>=2&&t(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var ZE=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",km={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},wT=e=>e<300?"low":e<2e3?"medium":"high";function Tm(e,n,t){let a=n<500?400:n<3e3?200:n<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=i*(r?km.layout_force*20*(e==="community"?.4:1):km.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(i),estMs:o,level:wT(o)}}var Y=null,ye=e=>document.querySelector(e),_r=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Lo=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Ce=e=>Number(e).toLocaleString();function Am(e){Y=e;let{S:n}=Y,t=new URLSearchParams(location.search),a=Y.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",
paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=ye("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,ye("#lasso-layer")),n.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),_T(),Rm(),new ResizeObserver(()=>Kt()).observe(r),Do}var Do={refresh:gt,loadOverview:Ar,toggleCluster:Mm,setMode:Cm,setBundle:Io,bundleNow:Bc,progress:pt,confirmCost:DT,onVisibilityChanged:$c,onLayoutDone:No,onStageClick:Gc,nodeHiddenByCluster:AT,geometry:()=>Y.S.scale.geom,markDirty:Mo,
updateBadge:wa,draw:Kt,rendererChanged:()=>Rm()};function _T(){let{S:e}=Y,n=ye("#cl-mode"),t=ye("#cl-by"),a=ye("#cl-zoom"),r=ye("#cl-meta"),i=ye("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>Cm(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),Ar()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Lm(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,Kt()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Io(s.target.checked)),ye("#cl-expand-all")&&(ye("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||
[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);gt()}),ye("#cl-collapse-all")&&(ye("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);gt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(wm,150)};for(let s of["#algo","#algo-scope"])ye(s)?.addEventListener("change",o);setTimeout(wm,300)}async function wm(){let e=ye("#algo-cost");if(!(!e||!Y.S.core))try{let n=ye("#algo").value,t=Y.core.scopePayload(ye("#algo-scope").value),a=await Y.api("/api/explore/cost",{op:"algo",algo:n,scope:t});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Ce(a.nodes)} nodes / ${Ce(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,
e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Cm(e){let{S:n}=Y;n.scale.mode=e,localStorage.setItem("explore.clusters",e),ye("#cl-mode")&&(ye("#cl-mode").value=e),e!=="off"&&!n.scale.ov?Ar():gt()}async function Ar(){let{S:e}=Y;if(e.scale.mode==="off")return gt();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,pt("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),a=await Y.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-t,a.reqBy=n,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.
scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Y.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Ce(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(t){Y.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,pt("overview",!1)}gt()}var ET=()=>{let{S:e}=Y;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Y.graph.order>e.scale.autoAbove},Un=e=>(Y.
S.scale.members.get(e)||[]).filter(n=>Y.graph.hasNode(n));function Er(e){let n=Y.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&Y.S.core?.scope==="focus"&&Un(e).length):!1:!1}function AT(e){return Y.S.scale?.hidden.has(e)||!1}function gt(){let{S:e}=Y;e.scale.active=ET(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(Er(a.id))for(let r of Un(a.id))n.add(r)}let t=n.size!==e.scale.hidden.size||[...n].some(a=>!e.scale.hidden.has(a));e.scale.hidden=n,CT()&&Y.renderer()?.refresh(),t?Y.applyVisibility():(wa(),Kt()),e.scale.bundle.dirty=!0,Oc()}function CT(){let{S:e}=Y,n=Y.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="fo\
cus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Y.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[t,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,a],y:[r,i]}),!0)}function Mo(){let e=Y.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Po(){let{S:e,graph:n}=Y;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let a of e.scale.ov?.clusters||[]){let r=Un(a.id);if(!r.length){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,
l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let p=0;p<r.length;p+=1){let g=n.getNodeAttributes(r[p]);Number.isFinite(g.x)&&(i+=g.x,o+=g.y,s++,p%c===0&&l.push([g.x,g.y]))}if(!s){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,f=0;for(let[p,g]of l)f+=(p-u)**2+(g-d)**2;t.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Sm(l):l,loaded:r.length})}return e.scale.geom=t,t}var _m=null;function Rm(){let e=Y.renderer();if(!e||e===_m)return;_m=e,e.on("afterRender",Kt),e.getCamera().on("updated",()=>Lm());let n=ye("#canvas");n.addEventListener("mousemove",t=>{let a=Y.S.scale;if(!a?.active){ye("#scale-tip").hidden=!0;return}let r=n.getBoundingClientRect(),i=Dm(t.clientX-r.left,t.clientY-r.top),o=ye("#scale-tip");if(!i){o.hidden=!0,n.style.cursor=
"";return}let s=a.cById.get(i.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-r.left+14}px`,o.style.top=`${t.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${_r(c)} ${Ce(u)}`).join(" \xB7 ");o.innerHTML=`<b>${_r(s.label)}</b><br>${Ce(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>_r(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{ye("#scale-tip").hidden=!0})}function Lm(e=!1){let{S:n}=Y;if(!n.scale)return;let t=Y.renderer().getCamera().ratio,a=t>n.scale.zoomT;(a!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=a,n.scale.ov&&gt())}function Gc(e){let{S:n}=Y;if(!n.scale?.active)return!1;let t=Dm(e.x,e.y);return t?(Mm(t.id),!0):!1}
function Dm(e,n){let t=Y.S.scale.drawn;for(let a=t.length-1;a>=0;a--){let r=t[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,n-r.y)<=r.r+3)return r}for(let a=t.length-1;a>=0;a--){let r=t[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&n>=r.label[1]&&n<=r.label[3])return r}return null}async function Mm(e){let{S:n,graph:t}=Y;if(Er(e)){if(n.scale.uiWrong)return gt();let a=n.scale.cById.get(e),r=Po().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!Un(e).length||n.core?.scope==="focus"&&Un(e).length<Math.min(a.count,2e3))&&await RT(a);let i=Un(e),o=new Map;for(let s of i){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:r.x,y:r.y}))}gt(),Y.animateTo(o,450),Mo(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.
collapsed.add(e),n.scale.expanded.delete(e),gt(),document.body.dataset.lastToggle=`collapse:${e}`}async function RT(e){let{S:n,graph:t}=Y;pt("members",null,`Loading ${e.label}\u2026`);try{let a=await Y.api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),r=t.order<=5e3?t.nodes():[],i=await Y.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)n.scale.membership.set(c,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...a.ids])]),Y.addItems([...i.nodes,...i.links]);let o=Po().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!t.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+
.5)/s);t.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),n.newNodes.delete(c)}),Mo(),Y.toast(`${e.label}: loaded ${Ce(a.ids.length)} of ${Ce(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Y.toast("Loading cluster failed: "+a.message)}finally{pt("members",!1)}}function Kt(){let{S:e}=Y,n=e.scale?.canvas,t=Y.renderer();if(!n||!t)return;let a=ye("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(n.width!==Math.round(i*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(i*r),n.height=Math.round(o*r),n.style.width=i+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;
let u={cameraState:t.getCamera().getState()},d=t.graphToViewport({x:0,y:0},u),f=t.graphToViewport({x:1,y:0},u),p=t.graphToViewport({x:0,y:1},u),g=[f.x-d.x,f.y-d.y,p.x-d.x,p.y-d.y,d.x,d.y],m=Math.hypot(g[0],g[1])||1,y=(w,C)=>[g[0]*w+g[2]*C+g[4],g[1]*w+g[3]*C+g[5]],v=e.style?.colors||{};if(l&&LT(s,g,r,m,v),!c)return;let b=Po(),x=e.scale.ov,k=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=v.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let w=0;for(let C of x.metaEdges){if(w++>4e3)break;let P=b.get(C.source),A=b.get(C.target);if(!P||!A||!(Er(C.source)||Er(C.target)))continue;let[D,L]=y(P.x,P.y),[I,O]=y(A.x,A.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(D,L),s.lineTo(I,O),s.stroke()}s.
globalAlpha=1}s.setTransform(r,0,0,r,0,0);let S=[],T=Math.max(1,...x.clusters.map(w=>w.count)),_=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));x.clusters.forEach((w,C)=>{let P=b.get(w.id);if(!P)return;let A=Lo[C%Lo.length];if(Er(w.id)){let[D,L]=y(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(w.count/T))*_:Math.max(4,P.r*m);if(D<-I||L<-I||D>n.width/r+I||L>n.height/r+I)return;let O=k.size&&Un(w.id).some(F=>k.has(F));s.beginPath(),s.arc(D,L,I,0,Math.PI*2),s.fillStyle=A,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=O?4:1.5,s.strokeStyle=O?v.select||"#ffd400":A,s.stroke(),e.scale.drawn.push({id:w.id,kind:"bubble",x:D,y:L,r:I}),S.push({x:D,y:L,rad:I,count:w.count,label:w.label,i:C,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,O],F)=>{let[z,G]=y(I,
O);F?s.lineTo(z,G):s.moveTo(z,G)}),s.closePath(),s.fillStyle=A,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=A,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let D=1/0,L=0;for(let[I,O]of P.hull){let[F,z]=y(I,O);z<D&&(D=z,L=F)}S.push({x:L,y:D-8,rad:0,count:w.count,label:w.label,i:C,kind:"hull",id:w.id})}}),s.textAlign="center",s.textBaseline="middle";let E=[];S.sort((w,C)=>C.count-w.count);for(let w of S){let C=Ce(w.count),P=w.label.length>28?w.label.slice(0,27)+"\u2026":w.label;if(w.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+w.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,w.x,w.y),w.rad<16)continue;s.font="12px system-ui, sans-serif";let A=s.measureText(P).width,D=[w.x-A/2-3,w.y+w.rad+3,w.x+A/2+3,w.y+w.rad+
19];if(E.some(L=>!(D[2]<L[0]||D[0]>L[2]||D[3]<L[1]||D[1]>L[3])))continue;E.push(D),s.fillStyle=v.text||"#e6e8ee",s.fillText(P,w.x,w.y+w.rad+11)}else{s.font="12px system-ui, sans-serif";let A=`${P} (${C})`,D=s.measureText(A).width,L=[w.x-D/2-4,w.y-9,w.x+D/2+4,w.y+9];if(E.some(I=>!(L[2]<I[0]||L[0]>I[2]||L[3]<I[1]||L[1]>I[3])))continue;E.push(L),s.fillStyle=v.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(L[0],L[1],L[2]-L[0],L[3]-L[1]),s.globalAlpha=1,s.fillStyle=Lo[w.i%Lo.length],s.fillText(A,w.x,w.y),e.scale.drawn.push({id:w.id,kind:"hull",label:L})}}}function LT(e,n,t,a,r){let i=Y.S.scale.bundle;i.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=
.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var zc=null,Em=null;function Io(e){let{S:n}=Y;if(n.scale.bundle.on=!!e,ye("#bundle-on")&&(ye("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,Y.applyVisibility(),Kt();return}n.scale.bundle.dirty=!0,Bc()}function Oc(){let e=Y.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Em),Em=setTimeout(Bc,350))}function Bc(){let{S:e,graph:n}=Y,t=e.scale.bundle;if(!t.on)return;let a=Y.renderer();t.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=Po();for(let f of e.scale.ov.metaEdges){let p=d.get(f.source),g=d.get(f.target);if(p&&g&&r.push({id:f.id,x1:p.x,y1:p.y,x2:g.x,y2:g.y,w:f.count}),
r.length>=3e3)break}}else for(let d of t.eligible){if(!n.hasEdge(d))continue;let[f,p]=n.extremities(d);if(f===p)continue;let g=n.getNodeAttributes(f),m=n.getNodeAttributes(p);a.getNodeState(f).isHidden||a.getNodeState(p).isHidden||r.push({id:d,x1:g.x,y1:g.y,x2:m.x,y2:m.y})}let o=5e3,s=r.length,l=r.slice(0,o);zc||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++t.runId;t.running=!0,t.meta=i,pt("bundle",0,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();zc.onmessage=({data:d})=>{if(d.runId!==t.runId)return;if(d.type==="progress")return pt("bundle",d.progress,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);if(t.running=!1,pt("bundle",!1),d.type==="error"){Y.toast("Bundling failed: "+d.message);return}let f=new Map;for(let p=0;p<
d.ids.length;p++)f.set(d.ids[p],d.points.subarray(d.offsets[p],d.offsets[p+1]));t.paths=f,t.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},Pm(r.slice(o)),Y.setStatus("bundle",`${Ce(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Ce(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?Kt():Y.applyVisibility()},zc.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function Pm(e=[]){let n=Y.S.scale.bundle,t=new Path2D,a=new Path2D,r=Y.S.hlSets?.edges,i=!1;for(let[o,s]of n.paths){let l=r?.has(o)?(i=!0,a):t;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=i?a:null}function $c(e){let{S:n}=Y;
if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==t.key&&(t.key=a,t.dirty=!0),t.eligible=e,Oc(),t.paths&&!t.meta&&Pm()}return wa(),Kt(),t.on&&!!t.paths&&!t.meta}function No(){Mo(),Oc(),Kt()}async function wa(){let{S:e,graph:n}=Y,t=ye("#perf-badge");if(!t||!Y.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Y.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},wa()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=n.order,i=n.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Ce(r)}</b> / ${a?Ce(a.nodes):"?"} loaded (${o<
10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Ce(i)}</b> / ${a?Ce(a.links):"?"}${e.scale.active?` \xB7 overview ${Ce(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Ce(s)}`,Object.assign(t.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function pt(e,n,t){let{S:a}=Y,r=ye("#load-progress");if(!a.scale||!r)return;n===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:n,label:t??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector(
"span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function DT(e,n){let{S:t}=Y,a;try{a=await Y.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||t.scale.skipConfirm)return!0;let i=ye("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return ye("#cost-text").innerHTML=a.op==="neighborhood"?`${_r(n)} would load about <b>${Ce(a.estNodes)}</b> nodes and <b>${Ce(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${_r(n)} on <b>${Ce(a.nodes)}</b> nodes / <b>${Ce(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,ye("#cost-basis").textContent=a.basis?`Es\
timate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Im(e,n,t){return Tm(e,n,t)}function Nm(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(a);case"neq":return String(t)!==String(a);case"gt":return t!=null&&Number(t)>Number(a);case"gte":return t!=null&&Number(t)>=Number(a);case"lt":return t!=null&&Number(t)<Number(a);case"lte":return t!=null&&Number(t)<=Number(a);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(a).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(t))}return!0}var R=e=>document.querySelector(e),he=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},ru=async(e,n,t)=>{let a=n==="GET"?{method:n}:{method:n,headers:{"content-type":"application/json"},body:JSON.stringify(t||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},xe=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||xe.get("theme")||"light",styleConfig:null,style:null,designer:{...gp,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...zl,...JSON.parse(localStorage.getItem("explore.la\
yout")||"{}")},pinned:new Set,selected:new Set,selectedLinks:new Set,hovered:null,hoveredEdge:null,matrixOpen:!1,matrixOrder:"default",matrixModel:null,matrixMarks:null,matrixLayout:null,projectionOpen:!1,projectionModel:null,projectionHover:null,projectionBrush:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(xe.get("mode"))?xe.get(
"mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:xe.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:xe.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},N=new ue({type:"directed",multi:!0,allowSelfLoops:!0}),Ca=new eo(N,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function ey(){let e=xe.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=
n?JSON.parse(n):await he(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",Hn(h.styleConfig,!1)}function Hn(e,n=!0){h.style=Pf(e,{theme:h.theme}),h.style.symbols&&$r.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),B&&!!h.style.symbols!==ay&&(B.kill(),B=null,iu(),h.fieldLevel=0,be(),ot()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),R("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",R("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[a,r]of Object.entries(t))document.documentElement.style.setProperty(`--${a}`,r);Ft(),B?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var ty=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function Ke(e){if(!N.hasNode(e))return;let n=N.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),a=h.pinned.has(e),r=h.pm.enabled?h.pm.metrics[e]:null,i=r?.alert&&h.pm.alerts,o=r&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+r.degree)):t.size,s=[...t.badges||[],...i?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?$r.get(t.symbol):null,c=Vl(h.designer?.labelTemplate||"\
{label}",n)||On(n),u=ty(c,t.labelMaxLength||28),d=mp(h.designer,n.type),f=(h.style.symbols?Ef(n,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),p=d?.fontSize||t.fontSize||13,g=nt({x:0,y:0,label:f,name:f,type:n.type,fontSize:p},p),m=n.supernode?12+3.2*Math.sqrt(n.properties?.count||1):0;N.mergeNodeAttributes(e,{size:Math.max(m,Math.max(l?o*1.45:o,Math.max(g.w,g.h)/2)),color:n.supernode?"#7C3AED":d?.color||t.color,shape:n.supernode?"circle":d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:f,nodeType:n.type||"",labelSize:p,borderColor:a?h.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:0,labelShow:t.labelVisible,streamDegree:r?
r.degree:null,streamAlert:i?r.alert.alertId:null}),!n.supernode&&h.enc&&(h.enc.size||h.enc.color||h.enc.opacity||h.enc.border)&&Lc(e)}function PT(){return wg(h.layout.routing||"auto",h.layout.kind,h.layout.orientation)}function IT(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return ty(Number.isFinite(a)&&a>1?`${t} \xD7${a}`:t,22)}function Ra(e){if(!N.hasEdge(e))return;let n=N.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n),a=yp(h.designer,n.type);N.mergeEdgeAttributes(e,{size:t.width,color:a?.color||t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:IT(n,t),path:PT(),labelColor:h.style.
colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Dc(e)}function Ft(){h.style&&(N.forEachNode(Ke),N.forEachEdge(Ra),B?.refresh(),Qo(),Ko(),h.map.dirty=!0)}function jo(e,n){let t=e.name,a=n[0].toUpperCase()+n.slice(1),r=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${n}_`]],i=o=>r.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:n,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var NT=jo(Wi({orientation:"\
vertical"}),"stepDown"),FT=jo(Wi({orientation:"horizontal"}),"stepSide"),zT=jo(el({orientation:"vertical"}),"stepCurvedDown"),GT=jo(el({orientation:"horizontal"}),"stepCurvedSide");function ny(e,n){let t=n?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
void get${e[0].toUpperCase()+e.slice(1)}SegmentPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2) {
  vec2 delta = target - source;
  float span = abs(delta.${t});
  float stub = min(span * 0.18, span * 0.35);
  float dir = delta.${t} >= 0.0 ? 1.0 : -1.0;
  c1 = source;
  c2 = target;
  c1.${t} = source.${t} + dir * stub;
  c2.${t} = target.${t} - dir * stub;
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
`,uniforms:[],attributes:[]}}var OT=ny("slopeDown",!0),BT=ny("slopeSide",!1),B=null,ay=!1,Fm="rgba(0,0,0,0)",Wc=null,Uc=new Set,$r=new Qi({onReady:e=>{Uc.add(e),!Wc&&(Wc=requestAnimationFrame(()=>{Wc=null;let n=new Set(Uc);Uc.clear(),N.forEachNode((t,a)=>{a.symKey&&n.has(a.symKey)&&Ke(t)}),B?.refresh(),Ko(),h.presenting&&hu(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),ry=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function iu(){let e=()=>h.style.colors,n=ay=!!h.style?.symbols,t=()=>El(h.layout.routing||"auto",h.layout.kind),a=(i,o,s)=>t()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:i.color;B=new jh(N,R("#canvas"),{primitives:{nodes:{shapes:[Yt(),Xh({cornerRadius:.15}),Zh(),Yh()],layers:[of({borders:[{size:2,color:{attribute:"borderCol\
or",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[mf({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[Wa(),Ua(),Qh(),Wi(),NT,FT,zT,GT,OT,BT],extremities:[ef()],layers:[Jh({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,o)=>(i.size||6)*h.sizeScale*(h.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:
1),color:(i,o,s)=>i.symbol?Fm:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,o,s)=>o.isSelected?e().select:i.symbol?Fm:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...n?{image:(i,o,s)=>i.symbol?s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:Math.max(11,i.labelPlanSize||i.labelSize||14),labelColor:(i,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:i=>Mg(i.labelPlanPosition||"right"),labelVisibility:(i,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHovered||o.isSelected||o.isHighlighted?
"topNodes":"nodes",backdropVisibility:(i,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,o)=>(i.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(i,o,s)=>i.dashed&&!o.isPath?"rgba(0,0,0,0)":a(i,o,s),head:(i,o)=>t()?"none":i.head||"none",tail:(i,o)=>t()?"none":i.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:i=>Math.max(11,i.labelPlanSize||i.labelSize||11),labelVisibility:(i,o)=>o.isHighlighted||o.isPath?"visible":i.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelB\
ackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:N.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),n&&B.getCamera().on("updated",i=>{let o=_f(h.style.symbols,i.ratio);o!==(h.fieldLevel||0)&&(h.fieldLevel=
o,N.forEachNode(Ke))});{let i=null;B.getCamera().on("updated",()=>{N.size<=5e3||N.size>5e4||(B.getSetting("enableEdgeEvents")&&B.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>B.setSetting("enableEdgeEvents",!0),250))})}B.getCamera().on("updated",He),B.on("enterNode",({node:i})=>{h.hovered=i,Hm(i),He()}),B.on("leaveNode",()=>{h.hovered=null,jm(),He()}),B.on("enterEdge",({edge:i})=>{h.hoveredEdge=i,Hm(i),He()}),B.on("leaveEdge",()=>{h.hoveredEdge=null,jm(),He()}),B.on("clickNode",({node:i,event:o})=>{yt(i,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey),h.layout.kind==="hyperbolic"&&!h.hyperDragged&&Ay(i),h.hyperDragged=!1}),B.on("doubleClickNode",({node:i,event:o})=>{o?.preventSigmaDefault?.(),hp(i)?yo(it(),i):Go([i])}),B.on("clickStage",({event:i})=>{
h.scale&&Gc(i)||Vn()});let r=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let o=R("main").getBoundingClientRect();return[i.original.clientX-o.left,i.original.clientY-o.top]};B.on("rightClickNode",({node:i,event:o})=>{let[s,l]=r(o);Ic(i,s,l)}),B.on("rightClickEdge",({edge:i,event:o})=>{let[s,l]=r(o);Nc(i,s,l)}),B.on("rightClickStage",({event:i})=>{let[o,s]=r(i);Fc(o,s)}),B.on("nodeDragStart",({node:i})=>{KT(i),h.layout.kind==="hyperbolic"&&(h.hyperDrag={id:i,start:wy()})}),B.on("nodeDrag",({node:i})=>{h.layout.kind==="hyperbolic"&&h.hyperDrag?.id===i&&qm(i),He()}),B.on("nodeDragEnd",({node:i,allDraggedNodes:o})=>{if(h.layout.kind==="hyperbolic")h.hyperDrag&&qm(i),h.hyperDragged=!0,h.hyperDrag=null;else if(kw(o),R("#pin-on-drag").checked)for(let s of o)Ir(s,!0);h.scale&&No(),
He()}),h.scale&&Do.rendererChanged()}function ot(){B.setNodesState(N.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),B.setEdgesState(N.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)N.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)N.hasEdge(a)&&(n.add(a),B.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!N.hasNode(a))continue;let r=pl(N,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>n.add(i))}if(h.selectedLinks){for(let a of h.selectedLinks)if(N.hasEdge(a)){n.add(a);let[r,i]=N.extremities(a);e.add(r),e.add(i),B.setEdgeState(a,{isPath:!0})}}e.size&&B.setNodesState([...e],{isHighlighted:!0}),n.size&&B.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(a=>N.hasNode(a));t.length&&B.setNodesState(
t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,uw(),tw(),h.core&&Ta(),He()}function yt(e,n=!1){n||(h.selected.clear(),h.selectedLinks.clear()),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,ot()}function iy(e,n=!1){let t=(Array.isArray(e)?e:[e]).filter(a=>N.hasEdge(a));n||(h.selected.clear(),h.selectedLinks.clear());for(let a of t)h.selectedLinks.has(a)&&n?h.selectedLinks.delete(a):h.selectedLinks.add(a);h.pathIds=null,ot()}function Vo(e,n=!1){n||(h.selected.clear(),h.selectedLinks.clear());for(let t of e)N.hasNode(t)&&h.selected.add(t);h.pathIds=null,ot()}function Vn(){h.selected.clear(),h.selectedLinks.clear(),h.pathIds=null,ot()}function oy(){if(N.order>2e4)return te("Select all is capped at 20,000 visible nodes");h.selected=new Set(N.filterNodes(
e=>!B.getNodeState(e).isHidden)),h.selectedLinks.clear(),ot()}function qo(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function $T(e){let n=N.getNodeAttribute(e,"item");if(h.supernodeHidden?.has(e)||h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>WT(t,n))||!vp(h.designer,n,e)||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=qo(n);if(t!=null&&t>h.timeCut)return!0}return!1}var WT=Nm;function UT(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let n=new Set(
e.ids.filter(a=>N.hasNode(a))),t=[...n];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of t)N.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;n.has(d)||(n.add(d),r.push(d))});t=r}h.nbSet=n}function be(){UT();let e=[],n=[];N.forEachNode(r=>($T(r)?e:n).push(r)),e.length&&B.setNodesState(e,{isHidden:!0}),n.length&&B.setNodesState(n,{isHidden:!1});let t=[],a=[];if(N.forEachEdge((r,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(qo(l)??0)>h.timeCut||B.getNodeState(o).isHidden||B.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(r)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:a).push(r)}),t.length&&B.setEdgesState(t,{isHidden:!0}),a.length&&B.setEdgesState(a,{isHidden:!1}),
h.hideIsolated){let r=new Map;for(let o of a){let[s,l]=N.extremities(o);r.set(s,1),r.set(l,1)}let i=N.filterNodes(o=>!B.getNodeState(o).isHidden&&!r.has(o)&&!h.selected.has(o));i.length&&B.setNodesState(i,{isHidden:!0})}for(let r of h.selected)B.getNodeState(r)?.isHidden&&!h.scale?.hidden.has(r)&&h.selected.delete(r);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),$c(a)&&B.setEdgesState(a,{isHidden:!0})),Ko(),lu(),h.map.dirty=!0,h.core&&(Mc(),Tr()),h.matrixOpen&&Wr(),h.projectionOpen&&zn(gn())}function sy(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),be()}var Hc=null;function Ko(){Hc||(Hc=requestAnimationFrame(()=>{Hc=null;let e=new Map,n=new Set;N.forEachNode((a,r)=>{n.add(r.type),(!B?.getNodeState(
a).isHidden||h.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(B?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)n.has(a)&&e.set(a,e.get(a)||0);let t=h.style.legend(new Map([...e].map(([a,r])=>[a,h.hiddenTypes.has(a)?1:r])));R("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",R("#legend").innerHTML=t.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${Z(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Z(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}
var Z=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Cr=null;function HT(){return Cr||(Cr=new Worker("/explore/layout.worker.js",{type:"module"}),Cr.onmessage=VT,Cr)}var Zc=0,_a=null,jT=0,ly=[];function VT({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==Zc||!_a)return;if(!e.done&&_a.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;if(_a.forEach((t,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&N.hasNode(t)&&!h.pinned.has(t)&&n.set(t,{x:r,y:i})}),uy(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),Ea("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*
100)}%`),h.scale&&(pt("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:_a.length},setTimeout(()=>No(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done){h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,_a=null,ly.splice(0).forEach(i=>i());let a=h.lastLayoutFull&&h.map.mode!=="map",r=h.layout.animate?(h.layout.durationMs||400)+40:20;setTimeout(()=>{a&&h.layout.kind==="hyperbolic"?Ey():a&&h.layout.kind==="embedding"?Sw():a&&Jo(N.filterNodes(i=>!B.getNodeState(i).isHidden),!1),h.routeScale=null,Qo()},r)}}function Ue({full:e=!1}={}){if(!vr(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=N.filterNodes(d=>!B.
getNodeState(d).isHidden);if(!n.length)return;let t=new Set(n),a=!e&&h.layout.incremental,r=a?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||r==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=r==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(d=>{let f=N.getNodeAttributes(d),p=f.item,g={id:d,type:f.type,label:f.label,...i?{properties:p.properties}:{}};if(r==="timeline"){let m=h.layout.timeProperty?p.properties?.[h.layout.timeProperty]:p.eventTime??p.properties?.date??p.properties?.time??p.updatedAt,y=typeof m=="number"?m<1e11?m*1e3:m:Date.parse(m);Number.isFinite(y)&&(g.time=y)}else if(r==="ge\
o"){let m=ic(p);m&&(g.geo={lat:m.lat,lon:m.lon})}else if(o){let m=o.get(d);m!=null&&(g.group=m)}return g});if(!a&&n.length>5e3){let d=Im(r,n.length,0);Ea("layout",`${r} on ${n.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];N.forEachEdge((d,f,p,g)=>{t.has(p)&&t.has(g)&&l.push([p,g])});let c={};for(let d of n){let f=N.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;h.lastLayoutFull=!a,_a=n,Zc++,jT=performance.now(),HT().postMessage({type:"run",runId:Zc,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.
fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var jc=null;function cy(){if(!vr(h.map.mode).run){h.metrics.layoutDeferred=!0;return}jc||(jc=setTimeout(()=>{jc=null,Ue({full:!1})},120))}var Nt=null;function uy(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[a,r]of e)N.hasNode(a)&&N.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let t=new Map;for(let a of e.keys()){let r=N.getNodeAttributes(a);t.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}Nt={from:t,target:e,t0:performance.now(),d:n}}function qT(e){if(!Nt)return;let n=Math.min(1,(e-Nt.t0)/Nt.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[a,r]of Nt.target){if(!N.hasNode(a)||h.pinned.has(a))continue;let i=Nt.
from.get(a);N.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*t,y:i.y+(r.y-i.y)*t,placed:!0})}n>=1&&(Nt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function KT(e){Nt&&Nt.target.delete(e)}function dy(e){let n=[],t=[];N.forEachNode((p,g)=>{Number.isFinite(g.x)&&g.placed!==!1&&(n.push(g.x),t.push(g.y))});let a=n.length;n.sort((p,g)=>p-g),t.sort((p,g)=>p-g);let r=(p,g)=>p[Math.min(p.length-1,Math.floor(g*p.length))],i=r(n,.02),o=r(n,.98),s=r(t,.02),l=r(t,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let p of e){if(!N.hasNode(p))continue;let g=0,m=0,y=0;N.forEachNeighbor(p,(b,x)=>{Number.isFinite(x.x)&&x.placed!==!1&&(g+=x.x,m+=x.y,y++)});let v=Math.random()*Math.PI*2;y?N.mergeNodeAttributes(p,{x:g/y+Math.cos(v)*f,y:m/y+Math.sin(v)*f,placed:!0}):
N.mergeNodeAttributes(p,{x:c+Math.cos(v)*(d+f*3),y:u+Math.sin(v)*(d+f*3),placed:!0})}}function Ir(e,n){n?h.pinned.add(e):h.pinned.delete(e),Ke(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>N.hasNode(t)).map(t=>[t,[N.getNodeAttribute(t,"x"),N.getNodeAttribute(t,"y")]]))))}var Rr=null;async function XT({focus:e=h.core?.scope==="focus"}={}){h.scale&&pt("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:a}=await he("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&pt("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,ou(a),Rr?.close(),Rr=new EventSource(`/api/explore/session/${t}/events`),Rr.addEventListener("delta",r=>h.queue.
push(JSON.parse(r.data))),Rr.onopen=()=>Ea("live","live"),Rr.onerror=()=>Ea("live","reconnecting\u2026")}function ou(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&B,r=h.metrics.phases={t0:performance.now()};a&&(B.kill(),B=null),Ca.loadSnapshot(e,t),r.store=performance.now()-r.t0,cp(it()),h.sizeScale=ry(N.order),a&&iu(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(n))N.hasNode(l)&&h.pinned.add(l);let i=N.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>N.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),Ft(),r.style=performance.now()-r.t0,be(),r.visibility=performance.now()-r.t0,vr(
h.map.mode,{view:xe.get("view"),present:xe.get("present")==="1"}).run?Ue({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,py()}async function YT(){let e=await he(`/api/explore/session/${h.sessionId}/resync`,{});ou(e),te("Resynced after a delta gap")}function ZT(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let r of e){if(Ca.applyDelta(r).resync){h.queue.length=0,YT();return}h.lag=r.lag||h.lag}let t=[...h.newNodes].filter(r=>N.hasNode(r)&&!N.getNodeAttribute(r,"placed"));dy(t);for(let r of h.dirtyStyle)N.hasNode(r)?Ke(r):N.hasEdge(r)&&Ra(r);for(let r of t)Ke(r);h.dirtyStyle.clear(),h.er.enabled&&Dw(e),t.length?(be(),cy()):lu(),h.selected.size&&ot(),He();let a=performance.now()-n;h.metrics.deltaApplyMs.push(
a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),py()}function Xo(e){let n=e.trim().toLowerCase();if(!n)return[];let t=N.filterNodes((a,r)=>!B.getNodeState(a).isHidden&&[a,On(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(n)));return h.selected=new Set(t),h.selectedLinks.clear(),h.pathIds=null,ot(),t.length&&zo(t[0]),R("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "graph"',t}function zo(e){let n=B.getNodeDisplayData(e);n&&B.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(B.getCamera().ratio,.35)},{duration:500})}async function Jc(e){let n=await he(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Nr(n.items),R("#search-info").textContent=`${n.
items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>Xo(e),50)}function Nr(e){Ca.addItems(e);let n=[...h.newNodes].filter(t=>N.hasNode(t)&&!N.getNodeAttribute(t,"placed"));dy(n),n.forEach(Ke),N.forEachEdge((t,a)=>{a.size==null&&Ra(t)}),be(),n.length&&cy(),He()}var Dr=null;async function Go(e,n=0){if(!n)return rt(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);be();try{let t=await he(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(R("#expand-limit").value)||50,cursor:n});Nr(t.items),Dr=t.truncated?{ids:e,cursor:t.nextCursor}:null,R("#more").hidden=!Dr,te(`Expanded: ${t.items.filter(a=>a.kind==="node").length-e.length} neighbours${t.truncated?" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(a=>a.message).join("; "):
""}`)}catch(t){te("Expand failed: "+t.message)}}function hy(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;N.forEachNeighbor(n,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let r=!0;N.forEachNeighbor(a,i=>{i!==n&&!B.getNodeState(i).isHidden&&!t.has(i)&&(r=!1)}),r&&t.add(a)}),h.collapsed.set(n,t)}be()}async function fy(){if(h.core)return $n();let e=[...h.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let n=await he(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:R("#path-directed").checked});if(!n.found){h.pathIds=null,te(n.message||"No path");return}Nr(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),
ot(),te(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var Mr=null,gy=null;function py(){let e=1/0,n=-1/0;for(let t of Ca.items.values()){let a=qo(t);a!=null&&(a<e&&(e=a),a>n&&(n=a))}e!==1/0&&(Mr=e,gy=n,h.live&&(R("#time").value=1e3,R("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,be())))}function Qc(){let e=Number(R("#time").value);h.live=e>=1e3,R("#live").checked=h.live,h.timeCut=h.live||Mr==null?null:Mr+(gy-Mr)*(e/1e3),R("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),be(),Uy()}function Oo(){let e=[];return N.forEachNode((n,t)=>{B.getNodeState(n).isHidden||e.push({id:n,label:t.label||n,type:t.nodeType||t.item?.type||""})}),e.sort((n,t)=>n.type.localeCompare(t.type)||n.label.localeCompare(
t.label)||n.id.localeCompare(t.id))}function Fr(e){h.linkedView=e;let n=R("#linked-view");if(!n)return;if(!e){n.hidden=!0,n.innerHTML="";return}let t=Sp(Oo(),[...h.selected]);n.hidden=!1,e==="table"?n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${t.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${Z(a.id)}"><td><button type="button" data-id="${Z(a.id)}">${Z(a.label)}</button></td><td>${Z(a.type)}</td></tr>`).join("")}</tbody></table>`:(n.innerHTML=by(),xy(n));for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>yt(a.dataset.id)}function my(){let e=[];return N.forEachEdge((n,t,a,r)=>{B.getEdgeState(n).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden||e.push({source:a,target:r,type:t.item?.type||t.edgeType||""})}),e}function yy(e,n){
return h.treeOpen||(h.treeOpen=new Map),h.treeOpen.has(e)?h.treeOpen.get(e):n}function JT(){let e=new Map(Oo().map(t=>[t.id,[]])),n=new Map(Oo().map(t=>[t.id,t]));for(let t of my())!e.has(t.source)||!e.has(t.target)||t.source===t.target||(e.get(t.source).push({id:t.target,label:n.get(t.target).label,type:n.get(t.target).type,rel:t.type||""}),e.get(t.target).push({id:t.source,label:n.get(t.source).label,type:n.get(t.source).type,rel:t.type||""}));for(let t of e.values())t.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function vy(e,n,t,a){let r=Tp(t,e.id,n),i=`${Z(e.label)}${e.rel?` <span class="muted">${Z(e.rel)}</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(r.alreadyShown||!r.children.length)return`\
<li class="${o}"><button type="button" data-id="${Z(e.id)}">${i}</button></li>`;let s=`branch:${[...n,e.id].join("/")}`,l=yy(s,!1)||a.has(e.id),c=l?r.children.map(u=>vy(u,[...n,e.id],t,a)).join(""):"";return`<li class="${o}"><details data-tree="${Z(s)}"${l?" open":""}><summary><button type="button" data-id="${Z(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function by(){let e=_p(wp(Oo(),my()),[...h.selected]),n=JT(),t=new Set(h.selected);return e.map(a=>{let r=`type:${a.type}`,i=yy(r,!0)||a.nodes.some(o=>t.has(o.id)||o.children.some(s=>t.has(s.id)));return`<details data-tree="${Z(r)}"${i?" open":""}><summary>${Z(a.type)} (${a.nodes.length})</summary><ul>${a.nodes.map(o=>vy({...o,rel:""},[],n,t)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing \
visible.</p>'}function Yo(){let e=kp({linkedView:"tree",designerTree:!0});e.linked&&Fr("tree");let n=R("#designer-side");!e.designer&&n&&!n.hidden&&R("#designer-side-title")?.textContent==="Tree"&&(n.hidden=!0,document.body.classList.remove("designer-open")),R("#linked-view")?.scrollIntoView({block:"nearest"})}function xy(e){for(let n of e.querySelectorAll("details[data-tree]"))n.addEventListener("toggle",()=>{if(h.treeOpen||(h.treeOpen=new Map),h.treeOpen.set(n.dataset.tree,n.open),n.open&&n.dataset.tree.startsWith("branch:")&&!n.querySelector(":scope > ul")){let t=n.closest("#linked-view, #designer-side-body");if(h.linkedView==="tree")Fr("tree");else if(t){t.innerHTML=by(),xy(t);for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>yt(a.dataset.id)}}});e.querySelector(".select\
ed")?.scrollIntoView({block:"nearest"})}function QT(){let e=[];return N.forEachNode((n,t)=>{B.getNodeState(n).isHidden||e.push({id:n,label:t.label||n,type:t.nodeType||t.item?.type||"",color:t.color})}),e}function ew(){let e=[];return N.forEachEdge((n,t,a,r)=>{B.getEdgeState(n).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden||e.push({source:a,target:r})}),e}function it(){return{S:h,graph:N,renderer:()=>B,restyleNode:Ke,restyleEdge:Ra,applyVisibility:be,select:yt,selectNodes:Vo,toast:te,scheduleLabelPlan:He,runAlgo:(...e)=>wt(...e)}}function gn(){return{S:h,graph:N,get renderer(){return B},select:yt,selectNodes:Vo,clearSelection:Vn,visibleProjectionNodes:QT,visibleProjectionLinks:ew,renderProjectionView:()=>zn(gn()),setProjectionOpen:e=>{e&&h.matrixOpen&&su(!1),Yg(gn(),e)}}}
function tw(){h.linkedView&&Fr(h.linkedView),h.matrixOpen&&Wr(),h.projectionOpen&&zn(gn());let e=R("#designer-side"),n=R("#designer-side-title")?.textContent;e&&!e.hidden&&n==="Table"&&tu("table"),e&&!e.hidden&&n==="Tree"&&Yo()}function nw(){let e=[];return N.forEachEdge((n,t,a,r)=>{if(B.getEdgeState(n).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden)return;let i=t.item||{};e.push({id:n,source:a,target:r,type:i.type||t.edgeType||"",directed:i.directed!==!1})}),e}function aw(){let e=[];return N.forEachNode((n,t)=>{B.getNodeState(n).isHidden||e.push({id:n,label:t.label||n,type:t.nodeType||t.item?.type||""})}),e}function rw(e,n){if(h.communityResult?.values){let t=h.communityResult.values,a={};for(let r of e){let i=t instanceof Map?t.get(r.id):t[r.id];i!=null&&(a[r.id]=i)}if(Object.
keys(a).length)return a}return Jl(e,n,h.layout.seed??1)}function su(e){if(h.matrixOpen=!!e,h.matrixOpen&&h.projectionOpen){h.projectionOpen=!1;let t=R("#projection-view");t&&(t.hidden=!0),document.body.classList.remove("projection-open")}let n=R("#matrix-view");n&&(n.hidden=!h.matrixOpen),document.body.classList.toggle("matrix-open",h.matrixOpen),B?.resize?.(),B?.refresh(),h.matrixOpen&&Wr()}function zm(e){let n=e.label||e.id;return n.length>16?`${n.slice(0,15)}\u2026`:n}function iw(e,n){let t=n?118:18,a=n?118:18,r=Math.max(1,e),i=R("#matrix-scroll"),o=Math.max(160,(i?.clientWidth||320)-4),s=n?10:4,l=Math.floor((o-t)/r),c=Math.max(s,Math.min(16,l));return{labelBand:t,topBand:a,cell:c,n:r,size:t+r*c,height:a+r*c,showLabels:n}}function ow(e,n,t,a,r){let{labelBand:i,topBand:o,cell:s,n:l,size:c,
height:u,showLabels:d}=a;for(let f=0;f<l;f++){let p=o+f*s;t.rows[f]&&(e.fillStyle="#FEF3C7",e.fillRect(0,p,c,s)),d?(e.fillStyle=t.rows[f]?"#92400E":r.text||"#111827",e.fillText(zm(n[f]),4,p+s/2)):t.rows[f]&&(e.fillStyle="#D97706",e.fillRect(0,p,4,s))}for(let f=0;f<l;f++){let p=i+f*s;t.cols[f]&&(e.fillStyle="rgba(254, 243, 199, 0.7)",e.fillRect(p,0,s,u)),d?(e.save(),e.translate(p+s/2,o-4),e.rotate(-Math.PI/2),e.fillStyle=t.cols[f]?"#92400E":r.text||"#111827",e.fillText(zm(n[f]),0,0),e.restore()):t.cols[f]&&(e.fillStyle="#D97706",e.fillRect(p,0,s,4))}}function sw(e,n,t,a,r,i){let o=Math.max(1,Math.floor(i*.18));if(n==="out"&&t){e.beginPath(),e.moveTo(a+o,r+o),e.lineTo(a+i-o,r+i/2),e.lineTo(a+o,r+i-o),e.closePath(),e.fill();return}e.fillRect(a+o,r+o,i-o*2,i-o*2)}function lw(e,n,t,a,r){let{labelBand:i,
topBand:o,cell:s,n:l}=a;for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=i+u*s,f=o+c*s;e.strokeStyle=r.dim||"#E3E7EE",e.strokeRect(d+.5,f+.5,s-1,s-1);let p=n.markAt(c,u);p&&(e.fillStyle=t.cells[c][u]?"#D97706":r.select||"#1F5FD1",sw(e,p,n.directed,d,f,s))}}function Wr(){let e=R("#matrix-view"),n=R("#matrix-canvas"),t=R("#matrix-note"),a=R("#matrix-readout");if(!e||!n||!h.matrixOpen)return;let r=aw(),i=nw(),o=Zl(i),s=h.matrixOrder==="community"?rw(r,i):null,l=Ap(r,i,h.matrixOrder,{communities:s,seed:h.layout.seed??1}),c=Cp(l,i,{directed:o}),u=Rp(c,[...h.selected],[...h.selectedLinks||[]]);h.matrixModel=c,h.matrixMarks=u;let d=iw(l.length,Ql(l.length)),f=Math.max(1,window.devicePixelRatio||1);n.width=Math.round(d.size*f),n.height=Math.round(d.height*f),n.style.width=`${d.size}px`,n.style.height=
`${d.height}px`;let p=n.getContext("2d");p.setTransform(f,0,0,f,0,0);let g=h.style?.colors||{};if(p.fillStyle=g.background||"#F7F8FB",p.fillRect(0,0,d.size,d.height),p.font="11px system-ui, sans-serif",p.textBaseline="middle",ow(p,l,u,d,g),lw(p,c,u,d,g),h.matrixLayout=d,t){let y=o?"directed: row \u2192 column":"undirected",v=d.showLabels?"":" \xB7 labels on hover or selection";t.textContent=`${l.length} nodes \xB7 ${i.length} links \xB7 ${y} \xB7 order ${h.matrixOrder}${v}`}if(a&&!a.dataset.hold){let y=[...h.selected][0],v=y?l.find(b=>b.id===y):null;v?a.textContent=`${v.label} \xB7 ${v.type}`:a.textContent=d.showLabels?"Click a row, column or cell":"Hover or select to read a label"}let m=l.findIndex(y=>h.selected.has(y.id));if(m>=0){let y=R("#matrix-scroll");y&&(y.scrollTop=Math.max(0,d.topBand+
m*d.cell-y.clientHeight/3))}}function Gm(e){let n=R("#matrix-canvas"),t=h.matrixLayout;if(!n||!t)return null;let a=n.getBoundingClientRect(),r=e.clientX-a.left,i=e.clientY-a.top,{labelBand:o,topBand:s,cell:l,n:c}=t;if(r<0||i<0)return null;let u=Math.floor((r-o)/l),d=Math.floor((i-s)/l);return i<s&&u>=0&&u<c?{kind:"column",col:u,row:-1}:r<o&&d>=0&&d<c?{kind:"row",row:d,col:-1}:d>=0&&u>=0&&d<c&&u<c?{kind:"cell",row:d,col:u}:null}function Vc(e){let n=h.matrixModel,t=R("#matrix-readout");if(!n||!t)return;if(!e){t.textContent=Ql(n.order.length)?"Click a row, column or cell":"Hover or select to read a label";return}let a=s=>n.nodes[s];if(e.kind==="row"||e.kind==="column"){let s=a(e.kind==="row"?e.row:e.col);t.textContent=s?`${s.label} \xB7 ${s.type}`:"";return}let r=a(e.row),i=a(e.col),o=n.cells[e.
row][e.col];o.links.length?t.textContent=`${r.label} \u2192 ${i.label} \xB7 ${o.links.map(s=>s.type||"link").join(", ")}`:t.textContent=`${r.label} \xB7 ${i.label}`}function cw(){let e=R("#matrix-canvas"),n=R("#matrix-order");R("#view-matrix")&&(R("#view-matrix").onclick=()=>su(!h.matrixOpen)),n&&(n.onchange=t=>{h.matrixOrder=Yl.includes(t.target.value)?t.target.value:"default",Wr()}),e&&(e.addEventListener("mousemove",t=>Vc(Gm(t))),e.addEventListener("mouseleave",()=>Vc(null)),e.addEventListener("click",t=>{let a=Gm(t),r=Lp(h.matrixModel,a),i=t.shiftKey||t.metaKey||t.ctrlKey;r.kind==="link"?iy(r.linkIds,i):r.nodeIds.length===1?yt(r.nodeIds[0],i):r.nodeIds.length&&Vo(r.nodeIds,i),Vc(a)}))}function uw(){if(queueMicrotask(Gy),(!h.selected.size||![...h.selected][0]||!N.hasNode([...h.selected][0]))&&
h.selectedLinks?.size){let a=[...h.selectedLinks][0];if(N.hasEdge(a)){let r=N.getEdgeAttribute(a,"item")||{},[i,o]=N.extremities(a);R("#details").innerHTML=`<h3>${Z(r.label||r.type||"Link")}</h3><p class="muted">${Z(r.type||"")} \xB7 ${Z(i)} \u2192 ${Z(o)}</p>
        <table>${ql({id:a,type:r.type,label:r.label||r.type||"",properties:r.properties}).map(s=>`<tr><th>${Z(s.name)}</th><td>${Z(s.value)}</td></tr>`).join("")}</table>`;return}}let e=[...h.selected][0];if(!e||!N.hasNode(e)){R("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}if(up(it(),e))return;let n=N.getNodeAttribute(e,"item"),t=ql({id:e,type:n.type,label:On(n),properties:n.properties});R("#details").innerHTML=`<h3>${Z(On(n))}</h3><p class="muted">${Z(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${t.map(a=>`<tr><th>${Z(a.name)}</th><td>${Z(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${n.sources.map(a=>Z(a.sourceId)).join(", ")}<br>degree ${N.degree(e)}</p>${h.core?Pc(e):""}`}var Om={};function Ea(e,n){Om[e]=n,R("#status").textContent=Object.entries(Om).map(([t,a])=>`${t}: ${a}`).join("  \xB7  ")}function lu(){let e=N.filterNodes(t=>!B.getNodeState(t).isHidden).length;R("#counts").textContent=`${e.toLocaleString()} / ${N.order.toLocaleString()} nodes \xB7 ${N.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);R("#banner").hidden=!n,n&&(R("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Bm;function te(e){let n=R(
"#toast");n.textContent=e,n.hidden=!1,clearTimeout(Bm),Bm=setTimeout(()=>n.hidden=!0,3500)}var $m=performance.now(),qc=0,Kc=0,Wm=performance.now(),Um=0;function Sy(e){let n=e-$m;if($m=e,h.metrics.frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,Um=e+2e3):e>Um&&(h.metrics.degraded=!1),qc+=n,Kc++,e-Wm>500){h.metrics.fps=Math.round(1e3/(qc/Kc)),qc=0,Kc=0,Wm=e;let t=Object.entries(h.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");R("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}ZT(),qT(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?yn():h.map.hlDirty&&Oy()),requestAnimationFrame(
Sy)}function ky(e){h.map.view&&(h.map.view.colors=$o[e]||$o.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,Et=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),Hn(h.styleConfig,!1),R("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Lr(){localStorage.setItem("explore.designer",JSON.stringify(h.designer))}function dw(){let e=new Set,n=new Set;return N.forEachNode((t,a)=>{a.item?.type&&e.add(a.item.type)}),N.forEachEdge((t,a)=>{a.item?.type&&n.add(a.item.type)}),{nodes:[...e].sort(),edges:[...n].sort()}}function eu(){let e=dw(),n=R("#dz-node-type"),t=R("#dz-edge-type"),a=R("#dz-filter-type"),r=R("#dz-tag-filter");if(!n)return;n.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),t.innerHTML=
e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===h.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(h.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===h.designer.tagFilter?"selected":""}>${o}</option>`).join(""),R("#dz-label").value=h.designer.labelTemplate||"{label}",R("#dz-tooltip").value=h.designer.tooltipTemplate||"{label} \xB7 {type}"}function Hm(e){let n=R("#designer-tip");if(!n||!e)return;let t=N.hasNode(e)?N.getNodeAttribute(e,"item"):N.hasEdge(e)?N.getEdgeAttribute(e,"item"):null,a=Vl(h.designer.tooltipTemplate||"{label} \xB7 {type}",t);if(!a){n.hidden=!0;return}n.hidden=!1,n.textContent=a;let r=document.
querySelector("main").getBoundingClientRect(),i=N.hasNode(e)?B.getNodeDisplayData(e):null,o=i?B.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};n.style.left=`${Math.max(8,o.x+12)}px`,n.style.top=`${Math.max(8,o.y+12)}px`}function jm(){let e=R("#designer-tip");e&&(e.hidden=!0)}function tu(e){let n=R("#designer-side"),t=R("#designer-side-body");if(!n||!t)return;document.body.classList.add("designer-open"),n.hidden=!1,R("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=N.filterNodes(r=>!B.getNodeState(r).isHidden);if(e==="table")t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${h.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${N.getNodeAttribute(r,"label")}</button></td><td>${N.
getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Yo();return}else{let r=xp(a.map(o=>N.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));t.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of t.querySelectorAll("button[data-id]"))r.onclick=()=>yt(r.dataset.id);B?.resize?.(),He()}function hw(){if(!R("#designer-section"))return;eu(),R("#dz-apply-template").onclick=()=>{let n=R("#dz-node-type").value;n&&(h.designer.templates[n]={shape:R("#dz-shape").value,fontSize:Number(R("#dz-font").value)||13,color:R("#dz-color").value});let t=R("#dz-edge-type").value;t&&(h.designer.edgeTemplates[t]={color:R(
"#dz-edge-color").value}),h.designer.labelTemplate=R("#dz-label").value||"{label}",h.designer.tooltipTemplate=R("#dz-tooltip").value||"{label} \xB7 {type}",Lr(),Ft(),be()},R("#dz-filter-type").onchange=n=>{h.designer.filterType=n.target.value,Lr(),be()};let e=()=>{h.designer.filterProperty=R("#dz-filter-prop").value.trim(),h.designer.filterValue=R("#dz-filter-value").value.trim(),Lr(),be()};R("#dz-filter-prop").onchange=e,R("#dz-filter-value").onchange=e,R("#dz-search").oninput=n=>{let t=n.target.value.trim().toLowerCase();h.designer.filterProperty=t?"label":"",h.designer.filterValue=t,be(),t&&Xo(t)},R("#dz-tag-add").onclick=()=>{for(let n of h.selected)h.designer.tags=bp(h.designer.tags,n,R("#dz-tag").value);Lr(),eu(),be()},R("#dz-tag-filter").onchange=n=>{h.designer.tagFilter=n.target.value,
Lr(),be()},R("#dz-chart").onclick=()=>tu("chart"),R("#dz-tree").onclick=()=>Yo(),R("#dz-table").onclick=()=>{let n=document.querySelector('#x-drawer .dtabs button[data-d="table"]');n?n.click():tu("table")}}function fw(){R("#layout-kind").innerHTML=Ug.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),R("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,It(),Ft(),Ue({full:!0})},R("#relayout").onclick=()=>Ue({full:!0}),R("#view-tree").onclick=()=>{h.linkedView==="tree"?Fr(""):Yo()},R("#view-table").onclick=()=>Fr(h.linkedView==="table"?"":"table"),cw(),Xg(gn()),dp(it());for(let e of["incremental","animate"])R("#"+e).checked=!!h.layout[e],R("#"+e).onchange=n=>{h.layout[e]=n.target.checked,It()};R("#layout-seed").
value=h.layout.seed??1234,R("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,It(),Ue({full:!0}),h.projectionOpen&&zn(gn())},R("#layout-time").value=h.layout.timeProperty||"",R("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,It(),h.layout.kind==="timeline"&&Ue({full:!0})},R("#layout-group").value=h.layout.groupBy||"",R("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,It(),h.layout.kind==="community"&&Ue({full:!0})},R("#spacing").value=h.layout.spacing,R("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),It()},R("#orientation").value=h.layout.orientation,R("#orientation").onchange=e=>{h.layout.orientation=e.target.value,It(),Ft(),h.layout.kind==="hierarchy"&&Ue({full:!0})},R("#edge-routing")&&(R("#edge-\
routing").value=h.layout.routing||"auto",R("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,It(),Ft()}),R("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],It(),te(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Ue({full:!0})},R("#theme").onclick=()=>ky(h.theme==="dark"?"light":"dark"),R("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Jc:Xo)(e.target.value),e.key==="Escape"&&(e.target.value="",Vn())},R("#search-graph").onclick=()=>Jc(R("#search").value),R("#pin").onclick=()=>{for(let e of h.selected)Ir(e,!0);te(`Pinned ${h.selected.size}`)},R("#unpin").onclick=()=>{for(let e of h.selected)Ir(e,!1)},R("#expand").onclick=()=>h.selected.size&&Go([...h.selected]),R("#more").onclick=()=>Dr&&
Go(Dr.ids,Dr.cursor),R("#collapse").onclick=()=>h.selected.size&&hy([...h.selected]),R("#path").onclick=fy,R("#undo").onclick=Vm,R("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),sy(n.dataset.type))},R("#time").oninput=Qc,R("#live").onchange=e=>{h.live=e.target.checked,h.live&&(R("#time").value=1e3,Qc()),mt()},R("#style-edit").onclick=()=>{R("#style-dialog").showModal(),R("#style-json").value=JSON.stringify(h.styleConfig,null,2)},R("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(R("#style-json").value)}catch(t){R("#style-warnings").textContent="Not valid JSON: "+t.message;return}Hn(n)},R("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await ey(),R("#style-json").value=JSON.stringify(h.styleConfig,
null,2)},R("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-config.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&Vn(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),oy()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),Vm()),e.key==="/"&&(e.preventDefault(),R("#search").focus()))})}function It(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function Vm(){let e=h.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Ry(),It(),Ft(),Ue({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.
hiddenTypes,be()),e.kind==="collapse"&&(h.collapsed=e.collapsed,be()),e.kind==="hidden"&&(h.manualHidden=e.hidden,be()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,be())}function Zo({positions:e=!1}={}){let n=B.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(N.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+N.getNodeAttribute(a,"x").toFixed(3),+N.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.request.scopeKind}])):null,
style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(R("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:Kp(ts(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function gw(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);ly.push(()=>{clearTimeout(t),n()})})}var Ty=e=>new Promise(n=>setTimeout(n,e));function Jo(e,n=!0){B.refresh();let t=e.map(l=>B.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?B.getCamera().reset({duration:400}):B.getCamera().setState({x:.5,y:.5,ratio:1,
angle:0});let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of t)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return n?B.getCamera().animate(s,{duration:450}):B.getCamera().setState(s)}var Xc=null;function pw(){let e=B.framedGraphToViewport({x:0,y:0}),n=B.framedGraphToViewport({x:1,y:0}),t=B.framedGraphToViewport({x:0,y:1});return{sx:n.x-e.x||1,sy:t.y-e.y||1}}function mw(e,n,t,a){let r=e.map(s=>B.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(r.length<2)return r;let i=Nn(n,r[1]||r[0]),o=Nn(t,r[r.length-2]||r[r.length-1]);if(r[0]={...r[0],x:i.x,y:i.y,side:i.side},r[r.length-1]={...r[r.length-1],x:o.x,y:o.y,side:o.side},r.length>2&&h.layout.kind!=="circular"){Math.abs(r[1].x-r[0].
x)<Math.abs(r[1].y-r[0].y)?r[1]={...r[1],x:r[0].x}:r[1]={...r[1],y:r[0].y};let s=r.length;Math.abs(r[s-2].x-r[s-1].x)<Math.abs(r[s-2].y-r[s-1].y)?r[s-2]={...r[s-2],x:r[s-1].x}:r[s-2]={...r[s-2],y:r[s-1].y}}return r}function Qo(){if(!B||!h.style||h.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],n=[],t=[],a=[];(h.layout.kind==="embedding"||!h.routeScale)&&(h.routeScale=pw());let r=h.routeScale,i=h.layout.kind==="embedding"?cu():1;N.forEachNode((g,m)=>{if(B.getNodeState(g).isHidden)return;let y=B.getNodeDisplayData(g);if(!y)return;let v=B.framedGraphToViewport({x:y.x,y:y.y}),b=m.labelSize||13,x={id:g,x:v.x,y:v.y,r:y.size||m.size||6,label:m.label,name:m.label,type:m.nodeType||m.item?.type||"",fontSize:b,
priority:(h.selected.has(g)?1e3:0)+(h.hovered===g?800:0)+(m.size||6)};if(x.block=nt(x,x.fontSize),h.layout.kind==="embedding"){let T=Vg(b,x.block,i);x.fontSize=T.fontSize,x.block={x:x.x-T.w/2,y:x.y-T.h/2,w:T.w,h:T.h}}e.push(x);let k=y.x*r.sx,S=y.y*r.sy;a.push({id:g,x:k,y:S,block:{x:k-x.block.w/2,y:S-x.block.h/2,w:x.block.w,h:x.block.h}})});let o=new Map(e.map(g=>[g.id,g])),s=new Map(a.map(g=>[g.id,g])),l=[];h.layout.kind==="bundle"&&N.forEachEdge((g,m,y,v)=>{if(B.getEdgeState(g).isHidden)return;let b=o.get(y),x=o.get(v);!b||!x||l.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,group:m.item?.type||m.edgeType||y})});let c=h.layout.kind==="bundle"?fp(l):null;N.forEachEdge((g,m,y,v)=>{if(B.getEdgeState(g).isHidden)return;let b=o.get(y),x=o.get(v),k=s.get(y),S=s.get(v);if(!b||!x||!k||!S)return;let T=c?.
get(g);if(!T){let E=Ll({x:k.x,y:k.y},{x:S.x,y:S.y},{routing:h.layout.routing||"auto",layoutKind:h.layout.kind,orientation:h.layout.orientation,sourceRadius:Math.max(k.block.w,k.block.h)/2,targetRadius:Math.max(S.block.w,S.block.h)/2,sourceBox:k.block,targetBox:S.block,obstacles:a.map(w=>w.block),sourceId:y,targetId:v,edgeType:m.item?.type||m.edgeType||"",center:h.layout.kind==="circular"?{x:a.reduce((w,C)=>w+C.x,0)/Math.max(1,a.length),y:a.reduce((w,C)=>w+C.y,0)/Math.max(1,a.length)}:null});T=mw(E,b.block,x.block,r)}let _=B.getEdgeState(g);t.push({id:g,points:T,color:m.color,dashed:!!m.dashed,arrow:m.head==="arrow"||m.head==="both",width:(m.size||1)*(_.isHighlighted||_.isPath?2:1),highlight:!!(_.isHighlighted||_.isPath)}),m.label&&n.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,points:T,label:m.label,
fontSize:m.labelSize||11})});let u=[...h.selected,...h.hovered?[h.hovered]:[]],d=N.filterEdges((g,m,y,v)=>{let b=B.getEdgeState(g);return b.isHighlighted||b.isPath||g===h.hoveredEdge?!0:!!(h.hovered&&(y===h.hovered||v===h.hovered))}),f=t.map(g=>({...g,source:N.source(g.id),target:N.target(g.id)})),p=Ig({nodes:e,edges:n,forceNodes:u,forceEdges:d,blocks:!0,avoid:Tg(f,9)});if(h.layout.kind==="embedding"){let g=new Map(e.map(m=>[m.id,m]));for(let[m,y]of p.nodes){let v=g.get(m);v?.block&&(y.block=v.block,y.box=v.block,y.fontSize=v.fontSize)}}N.forEachNode(g=>{let m=p.nodes.get(g);N.hasNode(g)&&N.mergeNodeAttributes(g,{labelPlanShow:m?m.show:!1,labelPlanSize:m?.fontSize||11,labelPlanPosition:m?.position||"right"})}),N.forEachEdge(g=>{let m=p.edges.get(g);N.mergeEdgeAttributes(g,{labelPlanShow:m?
m.show:!1,labelPlanSize:m?.fontSize||11,labelPlanAngle:m?.angle??hr({})})}),h.labelPlan={nodes:p.nodes.size,edgesShown:[...p.edges.values()].filter(g=>g.show).length,edges:p.edges.size,nodeShown:[...p.nodes.values()].filter(g=>g.show).length},h.labelPlanDetail=p,h.connectorPlan=Sg(f),Tw(h.connectorPlan,e),h.crossingCounts={...Rl(f),jumps:kg(h.connectorPlan),labelsOnCrossings:ww(p,h.connectorPlan)},B.refresh(),xw(p,n,e,h.connectorPlan)}function yw(){let e=document.querySelector("#edge-label-layer");if(e)return e;let n=document.querySelector("main");return n?(e=document.createElement("canvas"),e.id="edge-label-layer",n.appendChild(e),e):null}function vw(e,n,t){if(!n||n.length<2)return;let a=n[n.length-1],r=n[n.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=
t,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function bw(e,n,t){let a=n.points;if(!a||a.length<2)return;let r=n.highlight?h.style?.colors?.hover||"#D97706":n.color||h.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,n.width||1.15),e.lineJoin="miter",e.lineCap="butt",n.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=n.jumps||[];if(h.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(h.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(t&&a.length>2){for(let s=1;s<a.length-1;s++){
let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,f=Math.hypot(u.x-c.x,u.y-c.y)||1,p=Math.min(8,d/2,f/2),g={x:c.x-(c.x-l.x)/d*p,y:c.y-(c.y-l.y)/d*p},m={x:c.x+(u.x-c.x)/f*p,y:c.y+(u.y-c.y)/f*p};e.lineTo(g.x,g.y),e.quadraticCurveTo(c.x,c.y,m.x,m.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,f)=>Math.abs(d.x-s.x)-Math.abs(f.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let f=d.up!==!1;u>0?e.arc(d.x,d.y,d.radius,Math.PI,0,f):e.arc(d.x,d.y,d.radius,0,Math.PI,!f)}e.lineTo(l.x,l.y)}e.stroke(),n.arrow&&vw(e,a,r),e.restore()}function xw(e,n,t=[],a=[]){let r=yw();if(!r||!B)return;let i=document.querySelector("#canvas")||
r.parentElement,o=i.clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),h.map.mode==="map")return;if(h.layout.kind==="hyperbolic"&&B){let g=B.graphToViewport({x:0,y:0}),m=B.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(g.x,g.y,Math.hypot(m.x-g.x,m.y-g.y),0,Math.PI*2),c.strokeStyle=h.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(n.map(g=>[g.id,g])),d=new Map(t.map(g=>[g.id,g]));c.textAlign="center",c.textBaseline="middle";let f=h.style?.colors?.text||"#111827",p=h.style?.colors?.panel||"#FFFFFF";if(h.communityGroups!==
!1&&h.communityResult?.values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of nc(g,h.communityResult.values)){let y=m.hull?.length?m.hull:[{x:m.x,y:m.y},{x:m.x+m.w,y:m.y},{x:m.x+m.w,y:m.y+m.h},{x:m.x,y:m.y+m.h}];c.beginPath(),c.moveTo(y[0].x,y[0].y);for(let v=1;v<y.length;v++)c.lineTo(y[v].x,y[v].y);c.closePath(),c.fillStyle=m.colour+"33",c.strokeStyle=m.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(El(h.layout.routing||"auto",h.layout.kind)){let g=dr(h.layout.routing||"auto",h.layout.kind)==="rounded";for(let m of a)bw(c,m,g)}if(h.enc?.size){let g=h.enc.size;for(let[m,y]of e.nodes){let v=y.block||y.box;if(!v||!N.hasNode(m))continue;let b=N.getNodeAttribute(m,"encSize");if(b==null)continue;let x=g.max>g.min?(b-g.min)/
(g.max-g.min):.5,k=3+11*Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=N.getNodeAttribute(m,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(v.x-k,v.y-k,v.w+k*2,v.h+k*2),c.restore()}}for(let[g,m]of e.nodes){let y=d.get(g);if(!y)continue;let v=m.block||m.box,b=N.hasNode(g)&&N.getNodeAttribute(g,"color")||"#64748B",x=h.selected.has(g),k=N.hasNode(g)?N.getNodeAttribute(g,"encOpacity"):null,S=N.hasNode(g)?N.getNodeAttribute(g,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(k)?k:1,c.fillStyle=p,c.strokeStyle=x?h.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,S||1.5):S||1.5,c.fillRect(v.x,v.y,v.w,v.h),c.strokeRect(v.x+.5,v.y+.5,v.w-1,v.h-1),c.restore(),!m.show)continue;let T=ho(y),_=fo(y);c.save(),c.globalAlpha=Number.isFinite(k)?k:1,c.
fillStyle=f,c.font=`${m.fontSize}px system-ui, sans-serif`;let E=h.layout.kind==="embedding"?cu():1;Ml(y,h.layout.kind==="embedding"?13:m.fontSize)?(c.fillText(T,v.x+v.w/2,v.y+v.h/2-6*E),c.fillStyle=h.style?.colors?.muted||"#5B6475",c.font=`${h.layout.kind==="embedding"?Math.max(1,11*E):Math.max(11,m.fontSize-1)}px system-ui, sans-serif`,c.fillText(_,v.x+v.w/2,v.y+v.h/2+8*E)):c.fillText(T,v.x+v.w/2,v.y+v.h/2),c.restore()}if(h.communityGroups!==!1&&h.communityResult?.values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of nc(g,h.communityResult.values)){let y=`${m.label} \xB7 ${m.count}`,v=m.hull?.length?m.hull.reduce((k,S)=>k+S.x,0)/m.hull.length:m.x+m.w/2,b=m.hull?.length?m.hull.reduce((k,S)=>k+S.y,0)/m.hull.length:m.
y+m.h/2;c.font="bold 13px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(y).width;c.fillStyle=h.style?.colors?.panel||"#FFFFFF",c.fillRect(v-x/2-5,b-9,x+10,18),c.strokeStyle=m.colour,c.lineWidth=1.5,c.strokeRect(v-x/2-4.5,b-8.5,x+9,17),c.fillStyle=m.colour,c.fillText(y,v,b)}}for(let[g,m]of e.edges){if(!m.show)continue;let y=u.get(g);if(!y)continue;let v=m.angle??hr(y),b=h.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(m.box.x+m.box.w/2,m.box.y+m.box.h/2),c.rotate(v),c.font=`${m.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-m.box.w/2-3,-m.box.h/2-2,m.box.w+6,m.box.h+4),c.fillStyle=f,c.fillText(y.label,0,0),c.restore()}}function wy(){let e=new Map;return N.forEachNode((n,t)=>{Number.isFinite(t.x)&&Number.isFinite(
t.y)&&e.set(n,{x:t.x,y:t.y})}),e}function _y(e){for(let[n,t]of e)N.hasNode(n)&&N.mergeNodeAttributes(n,{x:t.x,y:t.y,placed:!0});B?.refresh(),Ey(),He()}function cu(){if(!B)return 1;let e=B.graphToViewport({x:0,y:0}),n=B.graphToViewport({x:100,y:0});return Math.abs(n.x-e.x)/100||1}function Sw(){if(!B)return;B.refresh();let e=N.filterNodes(m=>!B.getNodeState(m).isHidden);if(!e.length)return;let n=1/0,t=-1/0,a=1/0,r=-1/0,i=0,o=0;for(let m of e){let y=N.getNodeAttribute(m,"x"),v=N.getNodeAttribute(m,"y"),b=nt({x:0,y:0,label:N.getNodeAttribute(m,"label"),name:N.getNodeAttribute(m,"label"),type:N.getNodeAttribute(m,"nodeType")||"",fontSize:13},13);i=Math.max(i,b.w),o=Math.max(o,b.h),n=Math.min(n,y),t=Math.max(t,y),a=Math.min(a,v),r=Math.max(r,v)}let s=B.getContainer().querySelector("canvas")||B.getContainer(),
l=Math.max(1,s.clientWidth||s.width||900),c=Math.max(1,s.clientHeight||s.height||700),u=jg({x0:n,x1:t,y0:a,y1:r,maxW:i,maxH:o,viewW:l,viewH:c}),d=cu(),f=B.getCamera().getState(),p=B.graphToViewport({x:(n+t)/2,y:(a+r)/2}),g=B.viewportToFramedGraph(p);B.getCamera().setState({x:g.x,y:g.y,ratio:Math.max(.02,f.ratio*d/u),angle:0})}function Ey(){if(!B)return;B.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>B.viewportToFramedGraph(B.graphToViewport({x:i,y:o}))),n=1/0,t=-1/0,a=1/0,r=-1/0;for(let i of e)n=Math.min(n,i.x),t=Math.max(t,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);B.getCamera().setState({x:(n+t)/2,y:(a+r)/2,ratio:Math.max(.08,Math.max(t-n,r-a)*1.2),angle:0})}function Ay(e){N.hasNode(e)&&_y(zg(wy(),e))}function qm(e){let n=h.hyperDrag?.start;if(!n?.has(e))return;let t={
x:N.getNodeAttribute(e,"x"),y:N.getNodeAttribute(e,"y")};_y(Gg(n,e,t))}function kw(e){if(!B||!e?.length)return;let n=B.framedGraphToViewport({x:0,y:0}),t=B.framedGraphToViewport({x:1,y:1}),a=t.x-n.x||1,r=t.y-n.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!N.hasNode(s))continue;let l=B.getNodeDisplayData(s);if(!l)continue;let c=B.framedGraphToViewport({x:l.x,y:l.y}),u=nt({id:s,x:c.x,y:c.y,label:N.getNodeAttribute(s,"label"),name:N.getNodeAttribute(s,"label"),type:N.getNodeAttribute(s,"nodeType")||"",fontSize:N.getNodeAttribute(s,"labelSize")||13},N.getNodeAttribute(s,"labelSize")||13),d=0,f=0;N.forEachNode(p=>{if(p===s||B.getNodeState(p).isHidden)return;let g=B.getNodeDisplayData(p);if(!g)return;let m=B.framedGraphToViewport({x:g.x,y:g.y}),y=nt({id:p,x:m.x,y:m.y,label:N.getNodeAttribute(
p,"label"),name:N.getNodeAttribute(p,"label"),type:N.getNodeAttribute(p,"nodeType")||"",fontSize:N.getNodeAttribute(p,"labelSize")||13},N.getNodeAttribute(p,"labelSize")||13),v=Math.min(u.x+u.w,y.x+y.w)-Math.max(u.x,y.x),b=Math.min(u.y+u.h,y.y+y.h)-Math.max(u.y,y.y);v<=2||b<=2||(v<b?d+=(c.x<m.x?-1:1)*(v+8):f+=(c.y<m.y?-1:1)*(b+8),o=!0)}),(d||f)&&N.mergeNodeAttributes(s,{x:N.getNodeAttribute(s,"x")+d/a,y:N.getNodeAttribute(s,"y")+f/r})}if(!o)break;B.refresh()}}function Tw(e,n){for(let t of e)for(let a of t.jumps||[]){let r=i=>n.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}function ww(e,n){let t=n.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;
let i=r.box;t.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){if(!r.show)continue;let i=r.block||r.box;t.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function He(){Xc||(Xc=setTimeout(()=>{Xc=null,Qo()},40))}async function Cy(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,R("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await he(e.style.url);Hn(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(Hn(e.style.inline,!1),h.styleUrl=null):t&&Hn(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,
h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,R("#pm-size").checked=h.pm.size,R("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&N.forEachNode(Ke));for(let i of[...h.pinned])N.hasNode(i)&&(h.pinned.delete(i),Ke(i));for(let i of e.pinned||[])N.hasNode(i)&&(h.pinned.add(i),Ke(i));e.time&&(R("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Qc()),e.layout&&(h.layout={...zl,...e.layout},Ry()),h.selected=new Set((e.selection||[]).filter(i=>N.hasNode(i))),h.selectedLinks.clear(),be(),ot(),await Iw(e.map,{animate:n});let r=e.positions&&Object.keys(e.positions).
length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))N.hasNode(i)&&N.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Nt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=gw();Ue({full:!0}),await i,h.layout.animate&&await Ty((h.layout.durationMs||400)+60)}B.refresh(),e.camera?n?await B.getCamera().animate(e.camera,{duration:450}):B.getCamera().setState(e.camera):await Jo(e.fit==="selection"&&h.selected.size?[...h.selected]:N.filterNodes(i=>!B.getNodeState(i).isHidden),n),Ft(),Ko(),lu(),h.core&&await _w(e.analysis)}async function _w(e){let n=h.enc.size||h.enc.color||h.enc.edge||h.enc.opacity||h.enc.border;h.enc={size:null,color:null,edge:null,opacity:null,border:null};let t=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.
algo,r.params||{},r.scope||"all"]);t.has(i)||t.set(i,{x:r,chs:[]}),t.get(i).chs.push(a)}for(let{x:a,chs:r}of t.values())await wt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});n&&!t.size&&(Ft(),Wn())}function Ry(){R("#layout-kind").value=h.layout.kind,R("#spacing").value=h.layout.spacing,R("#orientation").value=h.layout.orientation,R("#edge-routing")&&(R("#edge-routing").value=h.layout.routing||"auto"),R("#incremental").checked=!!h.layout.incremental,R("#animate").checked=!!h.layout.animate,R("#layout-seed").value=h.layout.seed??1234,R("#layout-time").value=h.layout.timeProperty||"",R("#layout-group").value=h.layout.groupBy||""}var zr={list:[],presentations:[]};async function mn(){let e=await he("/api/explore/views");zr.list=e.views,zr.presentations=e.presentations;let n=R(
"#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(a=>`<option value="${Z(a.id)}" ${a.id===t?"selected":""} title="${Z(a.description||"")}">${Z(a.name)}</option>`).join(""),R("#views-empty").hidden=e.views.length>0,e}async function Gr(e,{animate:n=!0,updateUrl:t=!0}={}){let a=await he(`/api/explore/views/${encodeURIComponent(e)}`);if(await Cy(a.state,{animate:n}),h.currentView=a,t&&!h.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return R("#view-list").value=a.id,R("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function Ly(e,{description:n="",positions:t=R("#view-positions").checked,id:a}={}){let r=await he("/api/explore/views",{id:a,name:e,description:n,state:Zo({positions:t})});return h.
currentView=r.view,await mn(),R("#view-current").textContent=r.view.name,te(`Saved view "${r.view.name}"`),r.view}async function Dy(e=h.currentView?.id){if(!e)return te("Load or save a view first");let n=await uu("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Zo({positions:R("#view-positions").checked})});return h.currentView=n.view,te(`Updated "${n.view.name}"`),n.view}async function My(e,n){let t=await uu("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await mn(),h.currentView?.id===e&&(h.currentView=t.view,R("#view-current").textContent=n),t.view}async function Py(e){await uu("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,R("#view-current").textContent=""),await mn()}var Iy=e=>`${location.origin}/explor\
e?view=${encodeURIComponent(e)}`;async function uu(e,n,t){let a=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function Ew(){let e=()=>R("#view-list").value||null;R("#view-list").ondblclick=()=>e()&&Gr(e()).catch(n=>te(n.message)),R("#view-load").onclick=()=>e()?Gr(e()).catch(n=>te(n.message)):te("Pick a view"),R("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await Ly(n).catch(t=>te(t.message))},R("#view-update").onclick=()=>Dy().catch(n=>te(n.message)),R("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",zr.list.find(a=>a.id===n)?.name||"");
t&&await My(n,t).catch(a=>te(a.message))},R("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${zr.list.find(t=>t.id===n)?.name}"?`)&&await Py(n).catch(t=>te(t.message))},R("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return te("Pick a view");let t=Iy(n);try{await navigator.clipboard.writeText(t),te("Link copied: "+t)}catch{prompt("Link to this view",t)}},R("#view-export").onclick=async()=>{let n=await he("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},R("#view-import").onclick=()=>R("#view-import-file").click(),R("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let a=await he("/api\
/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await mn(),te(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){te("Import failed: "+a.message)}n.target.value=""}},R("#present").onclick=()=>h.presenting?nu():du(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,a=!0;t==="ArrowRight"||t==="PageDown"||t===" "?au(1):t==="ArrowLeft"||t==="PageUp"?au(-1):t==="Home"?Or(0):t==="End"?Or((h.present?.viewIds.length||1)-1):t==="Escape"?nu():a=!1,a&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function du(e=xe.get("deck")){let n=await mn(),t=e&&n.presentations.find(r=>r.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(r=>r.id)};h.presenting=!0,
document.body.classList.add("presenting"),R("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},B.setSetting?.("labelDensity",.35),B.resize?.(),B.refresh();let a=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await Or(a>=0?a:0):hu(),document.body.dataset.presenting="1"}function nu(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,R("#present").textContent="Present",h.present=null,B.setSetting?.("labelDensity",.85),B.resize?.(),B.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var Km=Promise.resolve();function au(e){if(!h.present)return;let n=h.present.viewIds.length;return Or(
Math.max(0,Math.min(n-1,h.present.i+e)))}function Or(e){return Km=Km.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await Gr(h.present.viewIds[e],{updateUrl:!1}).catch(n=>te(n.message)),hu(),document.body.dataset.slide=String(e))})}function hu(){let e=h.currentView,n=e?.state?.presenter||{};R("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",R("#present-caption").textContent=n.caption||e?.description||"",R("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",R("#present-legend").innerHTML=Aw()}function Aw(){let e=new Map;N.forEachNode((c,u)=>{B.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let n=h.style.legend(e),t=h.
symbols?.legend?.(e)||null,a=(t?.types||n).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Z(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;N.forEachEdge((c,u)=>{B.getEdgeState(c).isHidden||r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=Cw().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Z(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Z(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?
`<h3>${Z(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${Z(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Z(l)}</p>`:""}`}function Cw(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:h.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let t=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=h.style.linkStyle({kind:"link",type:i,properties:{}});t.push({type:i,label:n[i]||i,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>$r.get(e)?.dataUrl||null,legend(e){let n=h.
style.symbols;if(!n)return null;let t=h.style.legend(e).map(r=>({...r,img:r.symbol?h.symbols.img(r.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:h.symbols.img(ir({id:"",properties:{}},r.apply||{},n,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:t,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let a=t.apply?.glyph;typeof a=="string"&&a.includes("/")&&n.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function Rw(){Ew(),await mn().catch(n=>console.warn("views",n));let e=xe.get("view");e&&await Gr(e,{animate:!1}).
catch(n=>{te(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&vr(h.map.mode).run&&Ue({full:!0})}),await Yy(),xe.get("present")==="1"&&await du()}window.__explore={graph:N,store:Ca,S:h,get renderer(){return B},core:Ro,applyVisibility:be,applyHighlight:ot,searchView:Xo,searchGraph:Jc,expand:Go,collapse:hy,toggleType:sy,setTheme:ky,runLayout:Ue,applyStyleConfig:Hn,select:yt,selectLink:iy,selectNodes:Vo,clearSelection:Vn,neighborhood:pl,findPath:fy,pin:Ir,focusHyperbolicNode:Ay,setMatrixOpen:su,renderMatrixView:Wr,setProjectionOpen:e=>gn().setProjectionOpen(e),renderProjectionView:()=>zn(gn()),groupSelection:e=>va(it(),e),expandSupernode:e=>yo(it(),e),expandSelectedSupernodes:()=>vo(it()),collapseCommunity:e=>mr(it(),e),renderCommunityList:()=>yr(it()),captureState:Zo,applyViewState:Cy,loadView:Gr,
saveView:Ly,updateView:Dy,renameView:My,deleteView:Py,refreshViews:mn,enterPresenter:du,exitPresenter:nu,stepSlide:au,goSlide:Or,viewUrl:Iy,views:zr,fitCamera:Jo,get atlas(){return $r}};async function Xm(){try{let e=[];N.forEachNode(i=>{e.length<2e4&&e.push(i)});let n=await he("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let a=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(i=>JSON.stringify(t[i])!==JSON.stringify(n.metrics[i])));a.forEach(Ke),a.size&&B?.refresh();let r=n.stats?.job||{};R("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){R("#pm-status").textContent="processor: "+e.message}}async function Lw(){
if((await he("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,R("#stream-metrics").hidden=!1;for(let n of["size","alerts"])R("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,N.forEachNode(Ke),B?.refresh()};await Xm(),setInterval(Xm,Number(xe.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var Ny=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function fu(){let e=new Map;N.forEachEdge((n,t,a,r)=>{t.item?.type==="RESOLVES_TO"&&e.set(a,r)}),h.er.recEntity=e,h.er.dirty=!1}function Fy(){for(let n of h.er.proj)N.hasEdge(n)&&N.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;N.forEachEdge((n,t,a,r)=>{let i=t.item;if(!i||Ny.has(i.type)||t.projected)return;let o=h.er.recEntity.get(a)||(N.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.
get(r)||(N.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[n,t]of e){if(!N.hasNode(t.ea)||!N.hasNode(t.eb))continue;let a={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type} \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};N.addEdgeWithKey(n,t.ea,t.eb,{item:a,projected:!0}),h.er.proj.add(n),Ra(n)}}function Bo(e){h.er.view=e,h.er.dirty&&fu(),Fy(),be(),B?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);zy()}var Yc=null;
function Dw(e){e.some(n=>n.upserts?.some(t=>Ny.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!Yc&&(Yc=setTimeout(()=>{Yc=null,fu(),h.er.view==="entities"&&Fy(),h.er.view!=="all"&&be(),zy()},300)))}function zy(){let e=0,n=0,t=0;N.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&n++)}),N.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&t++}),R("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var Fo=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function Ym(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<ta\
ble class="er-why">${e.map(a=>`<tr title="${Z(a.level||"")}"><th>${Z(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/t*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${n&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Z(a.a??"\u2205")} <span class="muted">vs</span> ${Z(a.b??"\u2205")}<br><span class="muted">${Z(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Gy(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(r=>N.hasNode(r)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let a=r=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=r,R("#details").append(t))};try{if(n.length===2){let c=await he(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return a(`<h3>Why: ${Z(c.decision)}</h3><p class="small">score <b>${Fo(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<b\
r>${Z(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Z(c.engine||"")}</p>
        ${Ym(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let r=N.getNodeAttribute(n[0],"item");if(r.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let i=await he(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${Z(c.id)}"><td>${Z(c.dataSource)}</td><td>${Z(c.recordId)}</td><td>${Z(c.label)}</td><td class="num">${c.matchedWith?Fo(c.score):"\u2013"}</td><td class="small">${Z(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${Z(c.entityId)}">${Z(c.label||c.entityId)}</a> ${Fo(c.score)} <span class="muted small">${Z(c.matchKey||"")}</span></li>`).join(""),
l="";if(r.type!=="Entity"){let c=await he(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${Z(c.b||"\u2013")} at <b>${Fo(c.score)}</b> ${Z(c.matchKey||"")}</p>${Ym(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Z(i.entity.id)}">${Z(i.entity.label)}</a> \xB7 ${Z(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(Z).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${Z(c.at.slice(11,19))} ${Z(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of t.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;N.hasNode(d)&&(yt(d),zo(d))};for(let c of t.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;N.hasNode(u)&&(h.er.view==="entities"&&Bo("all"),yt(u),zo(u))}}catch(r){a(`<p class="muted small">entity resolution: ${Z(r.message)}</p>`)}}async function Mw(){let e=await he("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,R("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>Bo(n.dataset.v);R("#er-possible").onchange=n=>{h.er.possible=n.target.checked,be(),B?.refresh()},fu(),Bo(h.er.view)}}window.__explore.setErView=
Bo;window.__explore.erDetails=Gy;var $o={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Ur(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let a=ic(n);return h.map.geo.set(e,{v:n.version,it:n,g:a}),a}function es(){let e=[];return N.forEachNode((n,t)=>{if(B.getNodeState(n).isHidden)return;let a=Ur(n,t.item);a&&e.push({id:n,lat:a.lat,lon:a.lon})}),e}var Et=0;function yn(){let e=performance.now();if(e-Et<200)return;
Et=e,h.map.dirty=!1;let n=[],t=new Map,a=Math.max(.45,ry(N.order));N.forEachNode((i,o)=>{if(B.getNodeState(i).isHidden)return;let s=Ur(i,o.item);s&&(t.set(i,s),n.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];h.map.links&&N.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||B.getEdgeState(i).isHidden)return;let c=t.get(s),u=t.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,r),Oy(),gu(),Br()}function Oy(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,
links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],a=N.hasNode(t)&&Ur(t,N.getNodeAttribute(t,"item")),r=h.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function gu(){let e=h.map.view?.stats();e&&(R("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,mt())}function Pw(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.
mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((n,t)=>{e.addEventListener("load",()=>n(),{once:!0}),e.addEventListener("error",()=>t(new Error("map stylesheet failed")),{once:!0})})}async function Hr(){return h.map.view?h.map.view:h.map.loading||=(async()=>{await Pw(),h.map.config||=await he("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:R("#map"),config:h.map.config,basemap:xe.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:$o[h.theme]||$o.dark,symbolUrl:a=>{let r=$r.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?yt(a,r):Vn(),onCellSelect:(a,r,i)=>{r||h.selected.clear();for(let o of a)N.hasNode(o)&&h.selected.add(o);h.pathIds=null,
ot(),R("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",pu();let r=R("#layers-notice");r&&(R("#layers-notice-text").textContent=a,r.hidden=!1,_t())},onOsint:a=>Xy(a),onConvergence:a=>qw(a)});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,R("#map-basemap").value=xe.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,Et=0,yn(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(es()),document.body.dataset.mapReady="1",Uy(),t})().catch(e=>{throw h.map.loading=null,te("Map failed to load: "+e.message),e})}async function Iw(e,{
animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],a=fc({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let r=R("#map-basemap")?.value;By(a),h.map.camera=e.camera||null,jn(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await Aa(e.mode),a.basemap&&a.basemap!==r&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),Et=0,yn(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(es(),n),n&&await Ty(500),h.map.heat&&await Wo()):await Aa("graph"),mt()}async function Aa(e,{fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Ue({full:!0}),h.
scale&&gt();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(R("#map").hidden=e==="graph",R("#map-section").hidden=e==="graph",B?.resize?.(),B?.refresh(),e!=="graph"){let t=await Hr();t.resize(),h.map.dirty=!0,Et=0,yn(),n&&t.fitTo(es())}Qo()}function jn(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),R("#map-res").min=t[0],R("#map-res").max=t[1]),R("#map-grid").value=e,R("#map-res").value=h.map.grid.resolution,R("#map-res").disabled=e==="none",R("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",R("#map-cell").textContent=
"",h.map.view?.setGrid(h.map.grid),h.map.heat&&Wo(),gu()}async function Wo(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await he(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){R("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),R("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){R("#map-heat-status").textContent="heat: "+e.message}}function Nw(){for(let n of document.
querySelectorAll("#view-mode button"))n.onclick=()=>Aa(n.dataset.m,{fit:!h.map.view}).catch(()=>{});R("#map-grid").onchange=n=>{jn(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),_t()},R("#map-res").oninput=n=>{jn(h.map.grid.kind,Number(n.target.value)),_t()},R("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),_t(),mt()},R("#map-cluster").checked=!!h.map.cluster,R("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),_t(),mt()},R("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,Et=0,_t(),mt()},R("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>N.hasNode(n)&&Ur(n,N.getNodeAttribute(n,"item"))).filter(Boolean):es(),!0),R("#m\
ap-basemap").onchange=async n=>{await Hr(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,Et=0,yn(),gu(),_t()},R("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&jn("h3",h.map.config?.streamGeoResolution??4),Wo(),_t(),mt()};let e=R("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,_t(),mt()}),setInterval(()=>{h.map.heat&&Wo()},Number(xe.get("heatEvery"))||2e3)}function jr(){let e={};for(let n of hn)n.origin==="external"&&n.kind==="toggle"&&(e[n.id]=!!document.getElementById(n.control)?.checked);return e}function ts(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:R("#map-basemap")?.value||h.map.basemap||
"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:jr(),osintStatus:h.map.osintStatus}}function Fw(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function By(e){if(h.map.links=e.links!==!1,R("#map-links").checked=h.map.links,h.map.points=e.points!==!1,R("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,R("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,R("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,R("#map-ports")&&(R("#map-ports").checked=h.map.ports),e.osint)for(let[n,t]of Object.entries(e.osint)){let a=cc.get(n),r=a&&document.getElementById(a.control);r&&(r.checked=!!t)}e.
basemap&&R("#map-basemap")&&(R("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",pu(),Wy()}function pu(){let e=h.map.projection==="globe",n=R("#proj-flat"),t=R("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function _t(){if(h.presenting||!location?.href)return;let e=Xp(location.href,ts());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function mt(){let e=h.map.view?.stats(),n=ts(),t=Fw();for(let a of hn){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=Up(a);r.dataset.
search=u.search,r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=uc(a,n),c=jp(a,{live:n.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?dc({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):dc({entry:a,on:l,count:Vp(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","p\
ublic-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${Hp(a,n,t)} on`)}}function $y(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!a||a.hidden||a.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let a=[...t.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");t.hidden=n?!a.some(r=>!r.hidden):!1}}function zw(){mt();
let e=R("#layers-search");e&&(e.oninput=()=>$y(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let n=R("#proj-flat"),t=R("#proj-globe");n&&(n.onclick=()=>Qm("flat")),t&&(t.onclick=()=>Qm("globe"));let a=R("#layers-notice-dismiss");if(a&&(a.onclick=()=>{R("#layers-notice").hidden=!0}),t){let l=Yp({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=l.disabled,l.disabled&&(t.title=l.title)}for(let l of hn){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{_t(),Wy()})}let r=R("#convergence-toggle"),
i=R("#convergence-res"),o=R("#convergence-graph"),s=()=>{Vw().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var Zm=0;async function Wy(){let e=++Zm,n=R("#osint-disabled");if(h.map.externalEnabled===!1){n&&(n.hidden=!1),Br();return}let t=jr();for(let a of hn)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!t[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Zm)return;if(i.freshness==="disabled"||i.error==="disabled"){h.map.externalEnabled=!1,n&&(n.hidden=!1,n.textContent=i.message||Fp);return}h.map.osintStatus[a.id]=i,h.map.view&&h.map.view.setOsint(a.id,xo(i.items||[],h.timeCut))}catch(r){h.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}ns(),mt(),Br()}function Uy(){
let e=jr();for(let n of hn){if(n.origin!=="external"||!e[n.id])continue;let t=h.map.osintStatus?.[n.id];t&&h.map.view&&h.map.view.setOsint(n.id,xo(t.items||[],h.timeCut))}ns(),Br()}function Gw(e,n){return(h.map.osintStatus?.[e]?.items||[]).find(t=>t.itemId===n)||null}function ns(){let e=R("#osint-list");if(!e)return;let n=Op(h.map.osintStatus,{toggled:jr(),timeCut:h.timeCut});if(!n.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,am(e,{sections:n.sections.map(t=>({...t,items:t.items.map(a=>({...a,full:Gw(t.id,a.itemId)||{...a,layerId:t.id}}))})),picked:h.osintPick,onToggle:(t,a)=>{a?h.osintPick.add(t):h.osintPick.delete(t),ns()},onOpen:t=>Xy(t),onExtract:t=>Vy(t),model:{state:qn(),handlers:Uo}})}function qn(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"\
ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function Ow(){let e=qn(),n=e.activeName;for(let t of e.view?.groups||[]){let a=(t.models||[]).find(r=>r.name===n);if(a)return a}return(e.models||[]).find(t=>t.name===n)||null}function pn(){let e=R("#osint-model-strip");e&&ko(e,qn(),Uo);let n=R("#models-panel");n&&R("#models-dialog")?.open&&mc(n,qn(),Uo),ns()}async function Bw(){try{let e=await ru("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),pn()}catch{}}function Hy(e){e&&(h.models.settingsOpen=!0);let n=R("#models-dialog"),t=R("#models-panel");t&&mc(t,qn(),Uo),n?.showModal?.()}
var Uo={onSelect:e=>{$w(e)},onExport:e=>{h.models.exportOptIn=e===!0,pn()},onOpen:()=>Hy(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,pn()},onBackup:e=>{Jm(e,qn().backupModels||[])},onBackupModels:e=>{Jm(qn().backupPolicy||"ask-first",e)},onUseInstalled:e=>{jy(e)},onConnect:e=>{Ww(e)},onTest:e=>{Uw(e)}};async function $w(e){if(h.models.exportOptIn=!1,!e){pn();return}if(e.startsWith("installed:")){await jy(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await ru("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(n){te(n.message)}pn()}async function Jm(e,n){try{h.models.catalog=await he("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:n||[]}),pn()}catch(t){te(t.message)}}
async function jy(e){h.models.exportOptIn=!1;try{h.models.catalog=await he("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),pn()}catch(n){te(n.message)}}async function Ww(e){try{h.models.catalog=await he("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),pn()}catch(n){te(n.message)}}async function Uw(e){try{let n=await he("/api/explore/models/test",{name:e||h.models.activeName});te(n.message||(n.keyConfigured?"Key detected":"Checked"))}catch(n){te(n.message)}}async function Vy(e){let n=e?.length?e:vc(h.osintPick);
if(!n.length||n.length>10){te("Select 1 to 10 OSINT items");return}let t=Ow();if(t?.locality==="remote"&&h.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:n,exportOptIn:t?.locality==="remote"&&h.models.exportOptIn===!0};t?.name&&!String(t.name).startsWith("installed:")&&(a.model=t.name);try{await he("/api/explore/osint/extract",a),await qy(),te(`Staged ${n.length} OSINT item${n.length===1?"":"s"} for review`)}catch(r){te(r.message)}}async function qy(){let e=R("#osint-extract-drawer");if(!e)return;let n=await he("/api/explore/osint/extracts");e.hidden=!1,rm(e,n,async t=>{try{let a=await he("/api/explore/osint/extracts/review",t);t.decision==="accept"&&await Hw(a),await qy()}catch(a){te(a.message)}})}async function Hw(e){
if(h.sessionId)try{ou(await he(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(Et=0,yn());let n=e?.entities?.length||0;te(n?`Accepted ${n} ${n===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function mu(){return!!R("#convergence-toggle")?.checked}function jw(){if(!R("#convergence-graph")?.checked||!B?.getNodeState)return[];let e=[];return N.forEachNode((n,t)=>{if(B.getNodeState(n).isHidden)return;let a=Ur(n,t.item);if(!a)return;let r=qo(t.item);e.push({itemId:n,title:On(t.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function Vw(){mu()&&!h.map.view&&await Hr(),Br()}function Br(){if(!mu()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=
null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),Ho(),bc([]);return}let n=h.map.view;if(!n?.evaluateConvergence)return;let t=jr(),a=h.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(t))r[l]=a&&c===!0;let o=n.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:jw(),includeGraph:!!R("#convergence-graph")?.checked,resolution:Number(R("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:Mr}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.
convergenceDrawn=!0,bc(o.flags),s!==h.map.convergenceSig&&(h.map.convergenceSig=s,n.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=null),Ho(),yu())}function Ho(){let e=R("#convergence-list"),n=document.querySelector('[data-oncount="convergence"]'),t=mu(),a=t?h.map.convergence?.flags||[]:[];if(n&&(n.textContent=t?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!t){e.hidden=!0,Ky();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority}\
 \xB7 score ${i.score} \xB7 ${i.cell}`,h.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=i.cell,Ho(),yu()},o.append(s),r.append(o)}e.append(r)}function Ky(){let e=R("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function qw(e){h.map.convergenceCell=e,Ho(),yu()}function yu(){let e=R("#convergence-card"),n=(h.map.convergence?.flags||[]).find(i=>i.cell===h.map.convergenceCell);if(!e||!n||!h.map.view?.describeConvergence){n||Ky();return}let t=h.map.view.describeConvergence(n);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${t.cell}`;let r=document.createElement("p");if(r.textContent=`${t.priority} \xB7 score ${t.score}`,e.append(a,r),t.externalLabel){let i=document.createElement("p");i.
className="osint-untrusted",i.textContent=t.externalLabel,e.append(i)}if(t.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=t.trust,e.append(i)}for(let i of t.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function Xy(e){let n=Gp(e,h.selected).card,t=R("#osint-card");if(!t)return;t.hidden=!1,t.replaceChildren();let a=document.createElement("strong");a.textContent=n.title;let r=document.createElement("p");r.textContent=
[n.provider,n.time,n.license,n.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=n.label,t.append(a,r,i),n.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=n.locationLabel,t.append(s)}if(n.link){let s=document.createElement("a");s.href=n.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=n.link,t.append(s)}let o=R("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>Vy([{layerId:e.layerId,itemId:e.itemId}]))}async function Qm(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",pu(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),_t())}async function Yy(){if(!h.map.urlPending)return;h.map.urlPending=
!1;let e=hc(xe);if(!e.hasLayers&&e.proj==null)return;let n=[],t=fc({saved:ts(),url:e,webgl:h.map.webgl!==!1,warnings:n});xe.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(xe.get("res")))&&(t.grid.resolution=Number(xe.get("res"))),h.map.layerWarnings=n;let a=R("#map-basemap")?.value;By(t),jn(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==a&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,Et=0,yn()),mt()}async function Kw(){if(h.map.webgl=Zp(),Nw(),zw(),Jp().catch(()=>{}),h.map.config=await he("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(R("#map-heat-row").hidden=!1,R("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=R("#map-p\
orts-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=hc(xe);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=xe.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,resolution:Number(xe.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}jn(h.map.grid.kind,h.map.grid.resolution),xe.get("view")||await Yy(),h.map.mode!=="graph"?await Aa(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",mt(),$y(R("#layers-search")?.value||"")}window.__explore.setMapMode=Aa;window.__explore.setGrid=jn;window.__explore.ensureMap=Hr;window.__explore.mapSync=()=>{Et=0,yn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){let n=he("/api/explore/core/config").catch(
()=>null);await ey(),await new Promise(r=>requestAnimationFrame(r)),R("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",iu(),fw(),hw();let t=await n;Ac({config:t,S:h,graph:N,store:Ca,api:he,toast:te,setStatus:Ea,addItems:Nr,applyVisibility:be,applyHighlight:ot,restyleNode:Ke,restyleEdge:Ra,restyleAll:Ft,select:yt,clearSelection:Vn,selectAllVisible:oy,pin:Ir,fitCamera:Jo,focusNode:zo,runLayout:Ue,captureState:Zo,refreshViews:()=>mn(),renderer:()=>B,scheduleLabelPlan:He,label:r=>On(N.getNodeAttribute(r,"item")),renderCommunityList:()=>yr(it()),groupSelection:()=>va(it()),collapseCommunity:r=>mr(it(),r),expandSelectedSupernodes:()=>vo(it())}),Am({config:t,S:h,graph:N,api:he,toast:te,setStatus:Ea,applyVisibility:be,addItems:Nr,animateTo:uy,renderer:()=>B,core:Ro}),window.__explore.
scale=Do;let a=xe.get("scope")||t?.scope||"auto";if(h.core.scope=a==="focus"||a==="auto"&&t&&t.counts.nodes>t.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await XT(),h.core.scope==="focus"){let r=xe.get("seeds")?.split(",").filter(Boolean)||[];r.length?await rt(r,{hops:Number(xe.get("hops")||1),maxNodes:Number(xe.get("max")||R("#expand-limit").value||500),quiet:!0}):te(`Large graph (${t?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Tr()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||N.order>h.scale.autoAbove))&&await Ar(),wa(),h.scale.bundle.on&&Io(!0),Lw().catch(r=>console.warn("processor overlay",r)),Mw().catch(r=>console.warn("entity resolution",r));for(let r of["nodeAdded","\
nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])N.on(r,He);requestAnimationFrame(Sy),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",eu(),requestAnimationFrame(()=>{sm({$:R,toast:te,ensureMap:Hr,setMapMode:Aa,mapView:()=>h.map.view,send:ru});let r=()=>Hy(!1),i=R("#models-brain");i&&(i.onclick=r);let o=R("#models-layers");o&&(o.onclick=r);let s=R("#models-close");s&&(s.onclick=()=>R("#models-dialog")?.close?.()),Bw()}),await Kw().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await Rw(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
