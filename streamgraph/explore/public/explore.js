var Ym=Object.create;var zo=Object.defineProperty;var Zm=Object.getOwnPropertyDescriptor;var Jm=Object.getOwnPropertyNames;var Qm=Object.getPrototypeOf,ey=Object.prototype.hasOwnProperty;var Fe=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},ty=(e,t)=>{for(var n in t)zo(e,n,{get:t[n],enumerable:!0})},ny=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Jm(t))!ey.call(e,r)&&r!==n&&zo(e,r,{get:()=>t[r],enumerable:!(a=Zm(t,r))||a.enumerable});return e};var je=(e,t,n)=>(n=e!=null?Ym(Qm(e)):{},ny(t||!e||!e.__esModule?zo(n,"default",{value:e,enumerable:!0}):n,e));var qt=Fe((bk,Go)=>{"use strict";var Wn=typeof Reflect=="object"?Reflect:null,Oc=Wn&&typeof Wn.apply=="function"?Wn.apply:function(t,n,a){return Function.prototype.apply.call(t,n,a)},Ir;Wn&&typeof Wn.ownKeys=="function"?Ir=Wn.ownKeys:Object.getOwnPropertySymbols?Ir=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:Ir=function(t){return Object.getOwnPropertyNames(t)};function ay(e){console&&console.warn&&console.warn(e)}var $c=Number.isNaN||function(t){return t!==t};function ve(){ve.init.call(this)}Go.exports=ve;Go.exports.once=sy;ve.EventEmitter=ve;ve.prototype._events=void 0;ve.prototype._eventsCount=0;ve.prototype._maxListeners=void 0;var Bc=10;function Nr(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(ve,"defaultMaxListeners",{enumerable:!0,get:function(){return Bc},set:function(e){if(typeof e!="number"||e<0||$c(e))throw new RangeError('The value\
 of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Bc=e}});ve.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ve.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||$c(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function Wc(e){return e._maxListeners===void 0?ve.defaultMaxListeners:e._maxListeners}ve.prototype.getMaxListeners=function(){return Wc(this)};ve.prototype.emit=function(t){for(var n=[],a=1;a<arguments.length;a++)n.push(arguments[a]);var r=t==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(n.length>0&&(o=n[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[t];if(l===
void 0)return!1;if(typeof l=="function")Oc(l,this,n);else for(var c=l.length,u=qc(l,c),a=0;a<c;++a)Oc(u[a],this,n);return!0};function Uc(e,t,n,a){var r,i,o;if(Nr(n),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",t,n.listener?n.listener:n),i=e._events),o=i[t]),o===void 0)o=i[t]=n,++e._eventsCount;else if(typeof o=="function"?o=i[t]=a?[n,o]:[o,n]:a?o.unshift(n):o.push(n),r=Wc(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=o.length,ay(s)}return e}ve.prototype.addListener=function(t,n){return Uc(this,t,n,!1)};ve.prototype.on=ve.prototype.addListener;ve.prototype.prependListener=function(t,n){return Uc(this,t,n,!0)};function ry(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.
fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Hc(e,t,n){var a={fired:!1,wrapFn:void 0,target:e,type:t,listener:n},r=ry.bind(a);return r.listener=n,a.wrapFn=r,r}ve.prototype.once=function(t,n){return Nr(n),this.on(t,Hc(this,t,n)),this};ve.prototype.prependOnceListener=function(t,n){return Nr(n),this.prependListener(t,Hc(this,t,n)),this};ve.prototype.removeListener=function(t,n){var a,r,i,o,s;if(Nr(n),r=this._events,r===void 0)return this;if(a=r[t],a===void 0)return this;if(a===n||a.listener===n)--this._eventsCount===0?this._events=Object.create(null):(delete r[t],r.removeListener&&this.emit("removeListener",t,a.listener||n));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===n||a[o].listener===n){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():iy(a,i),a.length===1&&(r[t]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",t,s||n)}return this};ve.prototype.off=ve.prototype.removeListener;
ve.prototype.removeAllListeners=function(t){var n,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[t]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(n=a[t],typeof n=="function")this.removeListener(t,n);else if(n!==void 0)for(r=n.length-1;r>=0;r--)this.removeListener(t,n[r]);return this};function jc(e,t,n){var a=e._events;if(a===void 0)return[];var r=a[t];return r===void 0?[]:typeof r=="function"?n?[r.listener||r]:[r]:n?oy(r):qc(r,r.length)}ve.prototype.listeners=function(t){return jc(this,t,!0)};ve.prototype.rawListeners=function(t){return jc(this,t,!1)};ve.listenerCount=function(e,t){return typeof e.listenerCount==
"function"?e.listenerCount(t):Vc.call(e,t)};ve.prototype.listenerCount=Vc;function Vc(e){var t=this._events;if(t!==void 0){var n=t[e];if(typeof n=="function")return 1;if(n!==void 0)return n.length}return 0}ve.prototype.eventNames=function(){return this._eventsCount>0?Ir(this._events):[]};function qc(e,t){for(var n=new Array(t),a=0;a<t;++a)n[a]=e[a];return n}function iy(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function oy(e){for(var t=new Array(e.length),n=0;n<t.length;++n)t[n]=e[n].listener||e[n];return t}function sy(e,t){return new Promise(function(n,a){function r(o){e.removeListener(t,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),n([].slice.call(arguments))}Kc(e,t,i,{once:!0}),t!=="error"&&ly(e,r,{once:!0})})}function ly(e,t,n){typeof e.on=="function"&&Kc(e,"error",t,n)}function Kc(e,t,n,a){if(typeof e.on=="function")a.once?e.once(t,n):e.on(t,n);else if(typeof e.addEventListener=="function")e.addEventListener(t,function r(i){a.once&&e.removeEventListener(
t,r),n(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var bn=Fe((Pk,Pu)=>{Pu.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var Ys=Fe(Ui=>{function i1(e){return typeof e!="number"||isNaN(e)?1:e}function o1(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},n.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},n.fromEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i),n}function Qh(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},n.fromEntry=function(o,s){return r(s)},n.fromPartialEntry=n.fromEntry,
n.fromMinimalEntry=n.fromEntry):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},n.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},n.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},n.fromMinimalEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i,n.fromMinimalEntry=i),n}Ui.createNodeValueGetter=o1;Ui.createEdgeValueGetter=Qh;Ui.createEdgeWeightGetter=function(e){return Qh(e,i1)}});var rf=Fe((Xw,af)=>{var Le=0,ke=1,fe=2,ge=3,Ut=4,Ht=5,pe=6,ef=7,Hi=8,tf=9,s1=0,l1=1,c1=2,Ie=0,ct=1,$e=2,Rn=3,nn=4,_e=5,Ve=6,Et=7,At=8,nf=3,bt=10,u1=3,Oe=9,Zs=10;af.exports=function(t,n,a){var r,i,o,s,l,c,u,d,f,g,p=n.length,v=a.length,y=t.adjustSizes,m=t.barnesHutTheta*t.barnesHutTheta,b,x,T,S,k,_,E,w=[];for(o=0;o<p;o+=bt)n[o+Ut]=n[o+fe],n[o+Ht]=n[o+ge],n[o+fe]=0,n[o+ge]=0;if(t.outboundAttractionDistribution){for(b=0,o=0;o<p;o+=bt)b+=n[o+pe];b/=p/bt}if(t.barnesHutOptimize){var C=1/0,P=-1/0,A=1/0,D=-1/0,L,I,O;for(o=0;o<p;o+=bt)C=Math.min(C,n[o+Le]),P=Math.max(P,n[o+Le]),A=Math.min(A,n[o+ke]),D=Math.max(D,n[o+ke]);var F=P-C,z=D-A;for(F>z?(A-=(F-z)/2,D=A+F):(C-=(z-F)/2,P=C+z),w[0+Ie]=-1,w[0+ct]=(C+P)/2,w[0+$e]=(A+D)/2,w[0+Rn]=Math.max(P-C,D-A),w[0+nn]=-1,w[0+_e]=-1,w[0+Ve]=0,w[0+Et]=0,w[0+At]=0,r=1,o=0;o<p;o+=bt)for(i=0,O=nf;;)if(w[i+_e]>=0){n[o+Le]<w[i+ct]?n[o+ke]<w[i+$e]?L=w[i+_e]:L=w[i+_e]+Oe:n[o+ke]<w[i+$e]?L=w[i+_e]+Oe*2:L=w[i+_e]+Oe*3,w[i+Et]=(w[i+Et]*w[i+Ve]+n[o+Le]*n[o+pe])/(w[i+Ve]+
n[o+pe]),w[i+At]=(w[i+At]*w[i+Ve]+n[o+ke]*n[o+pe])/(w[i+Ve]+n[o+pe]),w[i+Ve]+=n[o+pe],i=L;continue}else if(w[i+Ie]<0){w[i+Ie]=o;break}else{if(w[i+_e]=r*Oe,d=w[i+Rn]/2,f=w[i+_e],w[f+Ie]=-1,w[f+ct]=w[i+ct]-d,w[f+$e]=w[i+$e]-d,w[f+Rn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+Ve]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]-d,w[f+$e]=w[i+$e]+d,w[f+Rn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+Ve]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]+d,w[f+$e]=w[i+$e]-d,w[f+Rn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+Ve]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]+d,w[f+$e]=w[i+$e]+d,w[f+Rn]=d,w[f+nn]=w[i+nn],w[f+_e]=-1,w[f+Ve]=0,w[f+Et]=0,w[f+At]=0,r+=4,n[w[i+Ie]+Le]<w[i+ct]?n[w[i+Ie]+ke]<w[i+$e]?L=w[i+_e]:L=w[i+_e]+Oe:n[w[i+Ie]+ke]<w[i+$e]?L=w[i+_e]+Oe*2:L=w[i+_e]+Oe*3,w[i+Ve]=n[w[i+Ie]+pe],w[i+Et]=n[w[i+Ie]+Le],w[i+At]=n[w[i+Ie]+ke],w[L+Ie]=w[i+Ie],w[i+Ie]=-1,n[o+Le]<w[i+ct]?n[o+ke]<w[i+$e]?I=w[i+_e]:I=w[i+_e]+Oe:n[o+ke]<w[i+$e]?I=w[i+_e]+Oe*2:I=w[i+_e]+Oe*3,L===I)if(O--){i=L;continue}else{O=nf;break}
w[I+Ie]=o;break}}if(t.barnesHutOptimize)for(x=t.scalingRatio,o=0;o<p;o+=bt)for(i=0;;)if(w[i+_e]>=0)if(_=Math.pow(n[o+Le]-w[i+Et],2)+Math.pow(n[o+ke]-w[i+At],2),g=w[i+Rn],4*g*g/_<m){if(T=n[o+Le]-w[i+Et],S=n[o+ke]-w[i+At],y===!0?_>0?(E=x*n[o+pe]*w[i+Ve]/_,n[o+fe]+=T*E,n[o+ge]+=S*E):_<0&&(E=-x*n[o+pe]*w[i+Ve]/Math.sqrt(_),n[o+fe]+=T*E,n[o+ge]+=S*E):_>0&&(E=x*n[o+pe]*w[i+Ve]/_,n[o+fe]+=T*E,n[o+ge]+=S*E),i=w[i+nn],i<0)break;continue}else{i=w[i+_e];continue}else{if(c=w[i+Ie],c>=0&&c!==o&&(T=n[o+Le]-n[c+Le],S=n[o+ke]-n[c+ke],_=T*T+S*S,y===!0?_>0?(E=x*n[o+pe]*n[c+pe]/_,n[o+fe]+=T*E,n[o+ge]+=S*E):_<0&&(E=-x*n[o+pe]*n[c+pe]/Math.sqrt(_),n[o+fe]+=T*E,n[o+ge]+=S*E):_>0&&(E=x*n[o+pe]*n[c+pe]/_,n[o+fe]+=T*E,n[o+ge]+=S*E)),i=w[i+nn],i<0)break;continue}else for(x=t.scalingRatio,s=0;s<p;s+=bt)for(l=0;l<s;l+=bt)T=n[s+Le]-n[l+Le],S=n[s+ke]-n[l+ke],y===!0?(_=Math.sqrt(T*T+S*S)-n[s+Hi]-n[l+Hi],_>0?(E=x*n[s+pe]*n[l+pe]/_/_,n[s+fe]+=T*E,n[s+ge]+=S*E,n[l+fe]-=T*E,n[l+ge]-=S*E):_<0&&(E=100*x*n[s+pe]*n[l+pe],n[s+
fe]+=T*E,n[s+ge]+=S*E,n[l+fe]-=T*E,n[l+ge]-=S*E)):(_=Math.sqrt(T*T+S*S),_>0&&(E=x*n[s+pe]*n[l+pe]/_/_,n[s+fe]+=T*E,n[s+ge]+=S*E,n[l+fe]-=T*E,n[l+ge]-=S*E));for(f=t.gravity/t.scalingRatio,x=t.scalingRatio,o=0;o<p;o+=bt)E=0,T=n[o+Le],S=n[o+ke],_=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),t.strongGravityMode?_>0&&(E=x*n[o+pe]*f):_>0&&(E=x*n[o+pe]*f/_),n[o+fe]-=T*E,n[o+ge]-=S*E;for(x=1*(t.outboundAttractionDistribution?b:1),u=0;u<v;u+=u1)s=a[u+s1],l=a[u+l1],d=a[u+c1],k=Math.pow(d,t.edgeWeightInfluence),T=n[s+Le]-n[l+Le],S=n[s+ke]-n[l+ke],y===!0?(_=Math.sqrt(T*T+S*S)-n[s+Hi]-n[l+Hi],t.linLogMode?t.outboundAttractionDistribution?_>0&&(E=-x*k*Math.log(1+_)/_/n[s+pe]):_>0&&(E=-x*k*Math.log(1+_)/_):t.outboundAttractionDistribution?_>0&&(E=-x*k/n[s+pe]):_>0&&(E=-x*k)):(_=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),t.linLogMode?t.outboundAttractionDistribution?_>0&&(E=-x*k*Math.log(1+_)/_/n[s+pe]):_>0&&(E=-x*k*Math.log(1+_)/_):t.outboundAttractionDistribution?(_=1,E=-x*k/n[s+pe]):(_=1,E=-x*k)),_>0&&(n[s+fe]+=
T*E,n[s+ge]+=S*E,n[l+fe]-=T*E,n[l+ge]-=S*E);var G,W,K,V,ae,Q;if(y===!0)for(o=0;o<p;o+=bt)n[o+tf]!==1&&(G=Math.sqrt(Math.pow(n[o+fe],2)+Math.pow(n[o+ge],2)),G>Zs&&(n[o+fe]=n[o+fe]*Zs/G,n[o+ge]=n[o+ge]*Zs/G),W=n[o+pe]*Math.sqrt((n[o+Ut]-n[o+fe])*(n[o+Ut]-n[o+fe])+(n[o+Ht]-n[o+ge])*(n[o+Ht]-n[o+ge])),K=Math.sqrt((n[o+Ut]+n[o+fe])*(n[o+Ut]+n[o+fe])+(n[o+Ht]+n[o+ge])*(n[o+Ht]+n[o+ge]))/2,V=.1*Math.log(1+K)/(1+Math.sqrt(W)),ae=n[o+Le]+n[o+fe]*(V/t.slowDown),n[o+Le]=ae,Q=n[o+ke]+n[o+ge]*(V/t.slowDown),n[o+ke]=Q);else for(o=0;o<p;o+=bt)n[o+tf]!==1&&(W=n[o+pe]*Math.sqrt((n[o+Ut]-n[o+fe])*(n[o+Ut]-n[o+fe])+(n[o+Ht]-n[o+ge])*(n[o+Ht]-n[o+ge])),K=Math.sqrt((n[o+Ut]+n[o+fe])*(n[o+Ut]+n[o+fe])+(n[o+Ht]+n[o+ge])*(n[o+Ht]+n[o+ge]))/2,V=n[o+ef]*Math.log(1+K)/(1+Math.sqrt(W)),n[o+ef]=Math.min(1,Math.sqrt(V*(Math.pow(n[o+fe],2)+Math.pow(n[o+ge],2))/(1+Math.sqrt(W)))),ae=n[o+Le]+n[o+fe]*(V/t.slowDown),n[o+Le]=ae,Q=n[o+ke]+n[o+ge]*(V/t.slowDown),n[o+ke]=Q);return{}}});var sf=Fe(an=>{var er=10,of=3;an.assign=function(e){e=e||{};var t=Array.prototype.slice.call(arguments).slice(1),n,a,r;for(n=0,r=t.length;n<r;n++)if(t[n])for(a in t[n])e[a]=t[n][a];return e};an.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a \
boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};an.graphToByteArrays=function(e,t){var n=e.order,a=e.size,r={},i,o=new Float32Array(n*er),s=new Float32Array(a*of);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=er}),i=0,e.forEachEdge(function(l,c,u,d,f,g,p){var v=r[u],y=r[d],m=t(l,c,u,d,f,g,p);o[v+6]+=m,o[y+6]+=m,s[i]=v,s[i+1]=y,s[i+2]=m,i+=of}),{nodes:o,edges:s}};an.assignLayoutChanges=function(e,t,n){
var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=t[a],i.y=t[a+1],a+=er,n?n(r,i):i})};an.readGraphPositions=function(e,t){var n=0;e.forEachNode(function(a,r){t[n]=r.x,t[n+1]=r.y,n+=er})};an.collectLayoutChanges=function(e,t,n){for(var a=e.nodes(),r={},i=0,o=0,s=t.length;i<s;i+=er){if(n){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=t[i],l.y=t[i+1],l=n(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]={x:t[i],y:t[i+1]};o++}return r};an.createWorker=function(t){var n=window.URL||window.webkitURL,a=t.toString(),r=n.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return n.revokeObjectURL(r),i}});var cf=Fe((Zw,lf)=>{lf.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var Qs=Fe((Jw,df)=>{var d1=bn(),h1=Ys().createEdgeWeightGetter,f1=rf(),tr=sf(),g1=cf();function uf(e,t,n){if(!d1(t))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof n=="number"&&(n={iterations:n});var a=n.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=h1("getEdgeWeight"in n?n.getEdgeWeight:"weight").fromEntry,i=typeof n.outputReducer=="function"?n.outputReducer:null,o=tr.assign({},g1,n.settings),s=tr.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=tr.graphToByteArrays(t,r),c;for(c=0;c<a;c++)f1(o,l.nodes,l.edges);if(e){tr.assignLayoutChanges(t,l.nodes,i);return}return tr.collectLayoutChanges(t,l.nodes)}function p1(e){var t=typeof e=="number"?e:e.order;return{barnesHutOptimize:t>2e3,strongGravityMode:!0,gravity:.05,
scalingRatio:10,slowDown:1+Math.log(t)}}var Js=uf.bind(null,!1);Js.assign=uf.bind(null,!0);Js.inferSettings=p1;df.exports=Js});var el=Fe((Qw,ff)=>{function m1(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function hf(e,t){e=e||{};var n={};for(var a in t){var r=e[a],i=t[a];if(!m1(i)){n[a]=hf(r,i);continue}r===void 0?n[a]=i:n[a]=r}return n}ff.exports=hf});var pf=Fe((e2,gf)=>{var y1=bn();gf.exports=function(t){if(!y1(t))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var n=t.type;return n!=="mixed"?n:t.directedSize===0&&t.undirectedSize===0||t.directedSize>0&&t.undirectedSize>0?"mixed":t.directedSize>0?"directed":"undirected"}});var tl=Fe((t2,mf)=>{function Ct(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Ct.prototype[Symbol.iterator]=function(){return this});Ct.of=function(){var e=arguments,t=e.length,n=0;return new Ct(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Ct.empty=function(){var e=new Ct(function(){return{done:!0}});return e};Ct.fromSequence=function(e){var t=0,n=e.length;return new Ct(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Ct.is=function(e){return e instanceof Ct?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};mf.exports=Ct});var ji=Fe(Rt=>{var v1=Math.pow(2,8)-1,b1=Math.pow(2,16)-1,x1=Math.pow(2,32)-1,S1=Math.pow(2,7)-1,T1=Math.pow(2,15)-1,k1=Math.pow(2,31)-1;Rt.getPointerArray=function(e){var t=e-1;if(t<=v1)return Uint8Array;if(t<=b1)return Uint16Array;if(t<=x1)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};Rt.getSignedPointerArray=function(e){var t=e-1;return t<=S1?Int8Array:t<=T1?Int16Array:t<=k1?Int32Array:Float64Array};Rt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var w1={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};Rt.getMinimalRepresentation=function(e,t){var n=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=t?t(e[s]):e[s],i=Rt.getNumberType(o),r=w1[i.name],r>a&&(a=r,n=i);return n};Rt.isTypedArray=function(e){return typeof ArrayBuffer<
"u"&&ArrayBuffer.isView(e)};Rt.concat=function(){var e=0,t,n,a;for(t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;var r=new arguments[0].constructor(e);for(t=0,n=0;t<a;t++)r.set(arguments[t],n),n+=arguments[t].length;return r};Rt.indices=function(e){for(var t=Rt.getPointerArray(e),n=new t(e),a=0;a<e;a++)n[a]=a;return n}});var vf=Fe((a2,yf)=>{var nl=tl(),_1=ji().getPointerArray;function Be(e,t){arguments.length<2&&(t=e,e=Array);var n=_1(t);this.size=0,this.length=t,this.dense=new n(t),this.sparse=new n(t),this.vals=new e(t)}Be.prototype.clear=function(){this.size=0};Be.prototype.has=function(e){var t=this.sparse[e];return t<this.size&&this.dense[t]===e};Be.prototype.get=function(e){var t=this.sparse[e];if(t<this.size&&this.dense[t]===e)return this.vals[t]};Be.prototype.set=function(e,t){var n=this.sparse[e];return n<this.size&&this.dense[n]===e?(this.vals[n]=t,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=t,this.size++,this)};Be.prototype.delete=function(e){var t=this.sparse[e];return t>=this.size||this.dense[t]!==e?!1:(t=this.dense[this.size-1],this.dense[this.sparse[e]]=t,this.sparse[t]=this.sparse[e],this.size--,!0)};Be.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=0;n<this.size;n++)e.call(t,this.vals[n],this.dense[n])};Be.prototype.keys=function(){
var e=this.size,t=this.dense,n=0;return new nl(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Be.prototype.values=function(){var e=this.size,t=this.vals,n=0;return new nl(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Be.prototype.entries=function(){var e=this.size,t=this.dense,n=this.vals,a=0;return new nl(function(){if(a<e){var r=[t[a],n[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(Be.prototype[Symbol.iterator]=Be.prototype.entries);Be.prototype.inspect=function(){for(var e=new Map,t=0;t<this.size;t++)e.set(this.dense[t],this.vals[t]);return Object.defineProperty(e,"constructor",{value:Be,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Be.prototype[Symbol.for("nodejs.util.inspect.custom")]=Be.prototype.inspect);yf.exports=Be});var xf=Fe((r2,bf)=>{var E1=tl(),A1=ji().getPointerArray;function et(e){var t=A1(e);this.start=0,this.size=0,this.capacity=e,this.dense=new t(e),this.sparse=new t(e)}et.prototype.clear=function(){this.start=0,this.size=0};et.prototype.has=function(e){if(this.size===0)return!1;var t=this.sparse[e],n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;return n&&this.dense[t]===e};et.prototype.enqueue=function(e){var t=this.sparse[e];if(this.size!==0){var n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;if(n&&this.dense[t]===e)return this}return t=(this.start+this.size)%this.capacity,this.dense[t]=e,this.sparse[e]=t,this.size++,this};et.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var t=this.dense[e];return this.sparse[t]=this.capacity,t}};et.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.
capacity,a=this.size,r=this.start,i=0;i<a;)e.call(t,this.dense[r],i,this),r++,i++,r===n&&(r=0)};et.prototype.values=function(){var e=this.dense,t=this.capacity,n=this.size,a=this.start,r=0;return new E1(function(){if(r>=n)return{done:!0};var i=e[a];return a++,r++,a===t&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(et.prototype[Symbol.iterator]=et.prototype.values);et.prototype.inspect=function(){var e=[];return this.forEach(function(t){e.push(t)}),Object.defineProperty(e,"constructor",{value:et,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(et.prototype[Symbol.for("nodejs.util.inspect.custom")]=et.prototype.inspect);bf.exports=et});var wf=Fe((i2,kf)=>{function Sf(e){return function(t){return typeof t!="number"&&(t=t.length),Math.floor(e()*t)}}var Tf=Sf(Math.random);Tf.createRandomIndex=Sf;kf.exports=Tf});var Rf=Fe(al=>{var rn=ji(),_f=el(),Ef=Ys().createEdgeWeightGetter,Af=Symbol.for("nodejs.util.inspect.custom"),Cf={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Ee(e,t){t=_f(t,Cf);var n=t.resolution,a=Ef(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=rn.getPointerArray(r),o=rn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:rn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,v,y,m,b,x){
if(c=a(g,p,v,y,m,b,x),v=l[v],y=l[y],f.M+=c,v===y)f.totalWeights[v]+=c*2,f.loops[v]=c*2;else{f.totalWeights[v]+=c,f.totalWeights[y]+=c;var T=--f.starts[v],S=--f.starts[y];f.neighborhood[T]=y,f.neighborhood[S]=v,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ee.prototype.isolate=function(e,t){var n=this.belongings[e];if(this.counts[n]===1)return n;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[n]-=t+r,this.totalWeights[a]+=t+r,this.belongings[e]=a,this.counts[n]--,this.counts[a]++,a};Ee.prototype.move=function(e,t,n){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=t+r,this.totalWeights[n]+=t+r,this.belongings[e]=n;var i=this.counts[a]--===1;this.counts[n]++,i&&(this.unused[this.U++]=a)};Ee.prototype.computeNodeDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Ee.prototype.expensiveIsolate=
function(e){var t=this.computeNodeDegree(e);return this.isolate(e,t)};Ee.prototype.expensiveMove=function(e,t){var n=this.computeNodeDegree(e);this.move(e,n,t)};Ee.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,g;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var p,v;if(this.keepDendrogram){for(p=this.dendrogram[this.level],v=new(rn.getPointerArray(a))(n),i=0;i<n;i++)v[i]=this.belongings[p[i]];this.dendrogram.push(v)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],f=e[u],g=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],g=f.adj,u=+u,this.totalWeights[u]=
f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in g)this.neighborhood[c]=+d,this.weights[c]=g[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};Ee.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.starts[n+1];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-Math.pow(this.totalWeights[n]/o,2)*this.resolution;return i};Ee.prototype.delta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-i*t*this.resolution/(2*r*r)};Ee.prototype.deltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-(i-t)*t*this.resolution/(2*r*r)};Ee.prototype.fastDelta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*i*this.resolution/(2*r)};Ee.
prototype.fastDeltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*(i-t)*this.resolution/(2*r)};Ee.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ee.prototype.project=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Ee.prototype.collect=function(e){arguments.length<1&&(e=this.level);var t={},n=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)t[this.nodes[a]]=n[a];return t};Ee.prototype.assign=function(e,t){arguments.length<2&&(t=this.level);var n=this.keepDendrogram?this.dendrogram[t]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)this.graph.setNodeAttribute(this.nodes[a],e,n[a])};Ee.prototype[Af]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ee,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,
e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","loops","belongings","totalWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function De(e,t){t=_f(t,Cf);var n=t.resolution,a=Ef(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=rn.getPointerArray(r),o=rn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:rn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=
new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.outDegreeWithoutSelfLoops(g),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(g),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,v,y,m,b,x){if(c=a(g,p,v,y,m,b,x),v=l[v],y=l[y],f.M+=c,v===y)f.loops[v]+=c,f.totalInWeights[v]+=c,f.totalOutWeights[v]+=c;else{f.totalOutWeights[v]+=c,f.totalInWeights[y]+=c;var T=--f.starts[v],S=--f.offsets[y];f.neighborhood[T]=y,f.neighborhood[S]=v,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}De.prototype.bounds=Ee.prototype.bounds;De.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};De.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};De.prototype.project=Ee.prototype.project;De.prototype.projectIn=function(){var e=this,t={};return e.nodes.slice(0,this.
C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};De.prototype.projectOut=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),t};De.prototype.isolate=function(e,t,n){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=t+i,this.totalInWeights[r]+=t+i,this.totalOutWeights[a]-=n+i,this.totalOutWeights[r]+=n+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};De.prototype.move=function(e,t,n,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=t+i,this.totalInWeights[a]+=t+i,this.totalOutWeights[r]-=n+i,this.totalOutWeights[a]+=n+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};De.prototype.computeNodeInDegree=function(e){var t,n,a,r=0;
for(t=this.offsets[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};De.prototype.computeNodeOutDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.offsets[e];t<n;t++)a=this.weights[t],r+=a;return r};De.prototype.expensiveMove=function(e,t){var n=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,n,a,t)};De.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,g,p,v,y,m;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(rn.getPointerArray(a))(n),i=0;i<n;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],g=this.offsets[i],f=e[u],y=f.inAdj,m=
f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],p=o<g,v=p?m:y,u===d){p&&(f.internalWeights+=this.weights[o]);continue}d in v||(v[d]=0),v[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],y=f.inAdj,m=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in m)this.neighborhood[c]=+d,this.weights[c]=m[d],r++,c++;this.offsets[u]=c;for(d in y)this.neighborhood[c]=+d,this.weights[c]=y[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};De.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.offsets[n];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-this.totalInWeights[n]*
this.totalOutWeights[n]/Math.pow(o,2)*this.resolution;return i};De.prototype.delta=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*o+t*s)*this.resolution/(i*i)};De.prototype.deltaWithOwnCommunity=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*(o-t)+t*(s-n))*this.resolution/(i*i)};De.prototype.collect=Ee.prototype.collect;De.prototype.assign=Ee.prototype.assign;De.prototype[Af]=function(){var e={};Object.defineProperty(e,"constructor",{value:De,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.
slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};al.UndirectedLouvainIndex=Ee;al.DirectedLouvainIndex=De});var il=Fe((s2,Nf)=>{var C1=el(),R1=bn(),L1=pf(),Lf=vf(),Df=xf(),Mf=wf().createRandomIndex,Pf=Rf(),D1=Pf.UndirectedLouvainIndex,M1=Pf.DirectedLouvainIndex,If={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function Vi(e,t,n){var a=e.get(t);typeof a>"u"&&(a=0),a+=n,e.set(t,a)}var P1=1e-10;function qi(e,t,n,a,r){return Math.abs(a-r)<P1?e===t?!1:n>e:a>r}function I1(e,t,n){var a=new D1(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Mf(n.rng),i=!0,o=!0,s,l,c=new Lf(Float64Array,a.C),u,d,f,g,p,v,y,m,b,x,T,S,k,_,E,w,C=0,P=0,A=[],D,L;for(n.fastLocalMoves&&(u=new Df(a.C));i;){if(x=a.C,i=!1,o=!0,n.fastLocalMoves){for(L=0,v=n.randomWalk?r(x):0,y=0;y<x;y++,v++)m=v%x,u.enqueue(m);for(;u.size!==0;){for(m=u.dequeue(),P++,T=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],T+=g,Vi(c,l,g);for(_=a.fastDeltaWithOwnCommunity(m,T,c.get(
s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],C++,w=a.fastDelta(m,T,S,l),E=qi(k,s,l,w,_),E&&(_=w,k=l));if(_<0){if(k=a.isolate(m,T),k===s)continue}else{if(k===s)continue;a.move(m,T,k)}for(i=!0,L++,d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],l=a.belongings[b],l!==k&&u.enqueue(b)}A.push(L)}else for(D=[],A.push(D);o;){for(o=!1,L=0,v=n.randomWalk?r(x):0,y=0;y<x;y++,v++){for(m=v%x,P++,T=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],T+=g,Vi(c,l,g);for(_=a.fastDeltaWithOwnCommunity(m,T,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],C++,w=a.fastDelta(m,T,S,l),E=qi(k,s,l,w,_),E&&(_=w,k=l));if(_<0){if(k=a.isolate(m,T),k===s)continue}else{if(k===s)continue;a.move(m,T,k)}o=!0,L++}D.push(L),i=o||i}i&&a.zoomOut()}var I={index:a,deltaComputations:C,nodesVisited:P,moves:A};return I}function N1(e,t,n){var a=new M1(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),
r=Mf(n.rng),i=!0,o=!0,s,l,c=new Lf(Float64Array,a.C),u,d,f,g,p,v,y,m,b,x,T,S,k,_,E,w,C,P,A,D=0,L=0,I=[],O,F;for(n.fastLocalMoves&&(u=new Df(a.C));i;){if(S=a.C,i=!1,o=!0,n.fastLocalMoves){for(F=0,m=n.randomWalk?r(S):0,b=0;b<S;b++,m++)x=m%S,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),L++,k=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],g=a.offsets[x];d<f;d++)p=d<g,T=a.neighborhood[d],v=a.weights[d],l=a.belongings[T],p?_+=v:k+=v,Vi(c,l,v);for(C=a.deltaWithOwnCommunity(x,k,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(x,k,_,E,l),P=qi(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,k,_),w===s)continue}else{if(w===s)continue;a.move(x,k,_,w)}for(i=!0,F++,d=a.starts[x],f=a.starts[x+1];d<f;d++)T=a.neighborhood[d],l=a.belongings[T],l!==w&&u.enqueue(T)}I.push(F)}else for(O=[],I.push(O);o;){for(o=!1,F=0,m=n.randomWalk?r(S):0,b=0;b<S;b++,m++){for(x=m%S,L++,k=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],g=a.offsets[x];d<
f;d++)p=d<g,T=a.neighborhood[d],v=a.weights[d],l=a.belongings[T],p?_+=v:k+=v,Vi(c,l,v);for(C=a.deltaWithOwnCommunity(x,k,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(x,k,_,E,l),P=qi(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,k,_),w===s)continue}else{if(w===s)continue;a.move(x,k,_,w)}o=!0,F++}O.push(F),i=o||i}i&&a.zoomOut()}var z={index:a,deltaComputations:D,nodesVisited:L,moves:I};return z}function rl(e,t,n,a){if(!R1(n))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=L1(n);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=C1(a,If);var i=0;if(n.size===0){if(e){n.forEachNode(function(d){n.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return n.forEachNode(function(d){o[d]=i++}),t?{communities:o,count:n.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?I1:N1,l=s(t,n,a),c=l.index;if(!t){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Ki=rl.bind(null,!1,!1);Ki.assign=rl.bind(null,!0,!1);Ki.detailed=rl.bind(null,!1,!0);Ki.defaults=If;Nf.exports=Ki});var Jc=je(qt(),1);function cy(){let e=arguments[0];for(let t=1,n=arguments.length;t<n;t++)if(arguments[t])for(let a in arguments[t])e[a]=arguments[t][a];return e}var Me=cy;typeof Object.assign=="function"&&(Me=Object.assign);function it(e,t,n,a){let r=e._nodes.get(t),i=null;return r&&(a==="mixed"?i=r.out&&r.out[n]||r.undirected&&r.undirected[n]:a==="directed"?i=r.out&&r.out[n]:i=r.undirected&&r.undirected[n]),i}function Ne(e){return typeof e=="object"&&e!==null}function Qc(e){let t;for(t in e)return!1;return!0}function rt(e,t,n){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:n})}function pt(e,t,n){let a={enumerable:!0,configurable:!0};typeof n=="function"?a.get=n:(a.value=n,a.writable=!1),Object.defineProperty(e,t,a)}function Xc(e){return!(!Ne(e)||e.attributes&&!Array.isArray(e.attributes))}function uy(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Ft(){let e=arguments,t=null,n=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{
if(t===null){if(n++,n>=e.length)return{done:!0};t=e[n][Symbol.iterator]()}if(a=t.next(),a.done){t=null;continue}break}while(!0);return a}}}function Hn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Ea=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},q=class e extends Ea{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},j=class e extends Ea{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ee=class e extends Ea{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function eu(e,t){this.key=e,this.attributes=t,this.clear()}eu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=
0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function tu(e,t){this.key=e,this.attributes=t,this.clear()}tu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function nu(e,t){this.key=e,this.attributes=t,this.clear()}nu.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function jn(e,t,n,a,r){this.key=t,this.attributes=r,this.undirected=e,this.source=n,this.target=a}jn.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let n=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&n===a)&&(this.target[t][n]=this)};jn.prototype.attachMulti=function(){let e="out",t="in",n=this.source.key,a=this.target.key;this.undirected&&(e=t="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&n===a||(this.target[t][n]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[t][n]=this};jn.prototype.
detach=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),delete this.source[n][t],delete this.target[a][e]};jn.prototype.detachMulti=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[n][t],delete this.target[a][e]):(this.next.previous=void 0,this.source[n][t]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var au=0,ru=1,dy=2,iu=3;function zt(e,t,n,a,r,i,o){let s,l,c,u;if(a=""+a,n===au){if(s=e._nodes.get(a),!s)throw new j(`Graph.${t}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(n===iu){if(r=""+r,l=e._edges.get(r),!l)throw new j(`Graph.${t}: could not find the "${r}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new j(`Graph.${t}: the "${a}" node is not attached to \
the "${r}" edge (${d}, ${f}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`);n===ru?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function hy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return o.attributes[s]}}function fy(e,t,n){e.prototype[t]=function(a,r){let[i]=zt(this,t,n,a,r);return i.attributes}}function gy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return o.attributes.hasOwnProperty(s)}}function py(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=zt(this,t,n,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function my(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=zt(this,t,n,a,r,i,o);if(typeof c!="function")throw new q(`Graph.${t}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),
this}}function yy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function vy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(!Ne(s))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function by(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(!Ne(s))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return Me(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function xy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(typeof s!="function")throw new q(`Graph.${t}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",
{key:o.key,type:"update",attributes:o.attributes}),this}}var Sy=[{name:e=>`get${e}Attribute`,attacher:hy},{name:e=>`get${e}Attributes`,attacher:fy},{name:e=>`has${e}Attribute`,attacher:gy},{name:e=>`set${e}Attribute`,attacher:py},{name:e=>`update${e}Attribute`,attacher:my},{name:e=>`remove${e}Attribute`,attacher:yy},{name:e=>`replace${e}Attributes`,attacher:vy},{name:e=>`merge${e}Attributes`,attacher:by},{name:e=>`update${e}Attributes`,attacher:xy}];function Ty(e){Sy.forEach(function({name:t,attacher:n}){n(e,t("Node"),au),n(e,t("Source"),ru),n(e,t("Target"),dy),n(e,t("Opposite"),iu)})}function ky(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+
a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function wy(e,t,n){e.prototype[t]=function(a){let r;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=it(this,i,o,n),!r)throw new j(`Graph.${t}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(n!==
"mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function _y(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this\
 key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Ey(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=it(this,s,l,n),!o)throw new j(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${t}: could not f\
ind the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Ay(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=it(this,s,l,n),!o)throw new j(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${t}: could not find the "${a}" edge in \
the graph.`)}if(typeof i!="function")throw new q(`Graph.${t}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Cy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Ry(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the \
"${a}" edge in the graph.`)}if(!Ne(r))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Ly(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!Ne(r))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return Me(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Dy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=
""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${t}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var My=[{name:e=>`get${e}Attribute`,attacher:ky},{name:e=>`get${e}Attributes`,attacher:wy},{name:e=>`has${e}Attribute`,attacher:_y},{name:e=>`set${e}Attribute`,attacher:Ey},{name:e=>`update${e}Attribute`,attacher:Ay},{name:e=>`remove${e}Attribute`,attacher:Cy},{name:e=>`replace${e}Attributes`,attacher:Ry},{name:e=>`merge${e}Attributes`,attacher:Ly},{name:e=>`update${e}Attributes`,attacher:Dy}];function Py(e){My.forEach(function({name:t,attacher:n}){n(e,t("Edge"),"mixed"),n(e,t("DirectedEdge"),"directed"),n(e,t("UndirectedEdge"),"undirected")})}var Iy=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{
name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Ny(e,t,n,a){let r=!1;for(let i in t){if(i===a)continue;let o=t[i];if(r=n(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function Fy(e,t,n,a){let r,i,o,s=!1;for(let l in t)if(l!==a){r=t[l];do{if(i=r.source,o=r.target,s=n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function Oo(e,t){let n=Object.keys(e),a=n.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=n[i++];if(o===t){r=void 0;continue}r=e[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}
function zy(e,t,n,a){let r=t[n];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function Gy(e,t,n,a){let r=t[n];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function Bo(e,t){let n=e[t];if(n.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!n)return{done:!0};let r={edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected};return n=n.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected}})}}}function Oy(e,t){
if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let n=t==="undirected"?e.undirectedSize:e.directedSize,a=new Array(n),r=t==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function ou(e,t,n,a){if(t.size===0)return;let r=n!=="mixed"&&n!==t.type,i=n==="undirected",o,s,l=!1,c=t._edges.values();for(;o=c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:f,target:g}=s;if(l=a(u,d,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return u}}function By(e,t){if(e.size===0)return Hn();let n=t!=="mixed"&&t!==e.type,a=t==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(n&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,
undirected:o.undirected},done:!1}}}}function $o(e,t,n,a,r,i){let o=t?Fy:Ny,s;if(n!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||n!=="directed"&&(s=o(e,r.undirected,i),e&&s))return s}function $y(e,t,n,a){let r=[];return $o(!1,e,t,n,a,function(i){r.push(i)}),r}function Wy(e,t,n){let a=Hn();return e!=="undirected"&&(t!=="out"&&typeof n.in<"u"&&(a=Ft(a,Oo(n.in))),t!=="in"&&typeof n.out<"u"&&(a=Ft(a,Oo(n.out,t?void 0:n.key)))),e!=="directed"&&typeof n.undirected<"u"&&(a=Ft(a,Oo(n.undirected))),a}function Wo(e,t,n,a,r,i,o){let s=n?Gy:zy,l;if(t!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||t!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function Uy(e,t,n,a,r){let i=[];return Wo(!1,e,t,n,a,r,function(o){i.push(o)}),i}function Hy(e,t,n,a){let r=Hn();return e!=="undirected"&&(typeof n.in<"u"&&t!=="out"&&a in n.in&&(r=Ft(
r,Bo(n.in,a))),typeof n.out<"u"&&t!=="in"&&a in n.out&&(t||n.key!==a)&&(r=Ft(r,Bo(n.out,a)))),e!=="directed"&&typeof n.undirected<"u"&&a in n.undirected&&(r=Ft(r,Bo(n.undirected,a))),r}function jy(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return Oy(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new j(`Graph.${n}: could not find the "${i}" node in the graph.`);return $y(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new j(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new j(`Graph.${n}:  could not find the "${o}" target node in the graph.`);return Uy(a,this.multi,r,s,o)}throw new q(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Vy(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+
n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,ou(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);return $o(!1,this.multi,a==="mixed"?this.type:a,r,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new j(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new j(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return Wo(!1,a,this.multi,r,f,u,d)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(
f);let g=0;c.push((p,v,y,m,b,x,T)=>{d[g++]=u(p,v,y,m,b,x,T)})}else d=[],c.push((f,g,p,v,y,m,b)=>{d.push(u(f,g,p,v,y,m,b))});return this[i].apply(this,c),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,g,p,v,y,m,b)=>{u(f,g,p,v,y,m,b)&&d.push(f)}),this[i].apply(this,c),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],
d=c[3],c=[c[0],c[1]]);let f=d;return c.push((g,p,v,y,m,b,x)=>{f=u(f,g,p,v,y,m,b,x)}),this[i].apply(this,c),f}}function qy(e,t){let{name:n,type:a,direction:r}=t,i="find"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,ou(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${l}" node in the graph.`);return $o(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new j(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new j(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return Wo(!0,a,this.multi,r,d,c,u)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[o]=function(){
let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,v,y,m)=>c(d,f,g,p,v,y,m)),!!this[i].apply(this,l)};let s="every"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,v,y,m)=>!c(d,f,g,p,v,y,m)),!this[i].apply(this,l)}}function Ky(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Hn();if(!arguments.length)return By(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}: could not find the "${o}" node in the graph.`);return Wy(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new j(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Hy(a,r,l,s)}throw new q(`Graph.${i}: too many argume\
nts (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Xy(e){Iy.forEach(t=>{jy(e,t),Vy(e,t),qy(e,t),Ky(e,t)})}var Yy=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Wr(){this.A=null,this.B=null}Wr.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};Wr.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function wa(e,t,n,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===n?l:s;if(t&&t.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function Uo(e,t,n,a,r){if(t!=="mixed"){if(t==="undirected")return wa(e,null,a,a.undirected,r);if(typeof n=="string")return wa(e,null,a,a[n],r)}let i=new Wr,o;if(t!==
"undirected"){if(n!=="out"){if(o=wa(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(n!=="in"){if(o=wa(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(t!=="directed"&&(o=wa(e,i,a,a.undirected,r),e&&o))return o}function Zy(e,t,n){if(e!=="mixed"){if(e==="undirected")return Object.keys(n.undirected);if(typeof t=="string")return Object.keys(n[t])}let a=[];return Uo(!1,e,t,n,function(r){a.push(r)}),a}function _a(e,t,n){let a=Object.keys(n),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(n),{done:!0};let s=n[a[i++]],l=s.source,c=s.target;if(o=l===t?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function Jy(e,t,n){if(e!=="mixed"){if(e==="undirected")return _a(null,n,n.undirected);if(typeof t=="string")return _a(null,n,n[t])}let a=Hn(),r=new Wr;return e!=="undirected"&&(t!=="out"&&(a=Ft(a,_a(r,n,n.in))),t!=="in"&&(a=Ft(a,_a(r,n,n.out)))),e!=="directed"&&(a=Ft(a,_a(r,n,n.undirected))),
a}function Qy(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new j(`Graph.${n}: could not find the "${i}" node in the graph.`);return Zy(a==="mixed"?this.type:a,r,o)}}function ev(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);Uo(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(f,g)=>{d.push(u(f,g))}),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(f,g)=>{u(f,g)&&d.push(f)}),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new q(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[i](c,(g,p)=>{f=u(f,g,p)}),f}}function tv(e,t){let{name:n,type:a,direction:r}=t,i=n[0].toUpperCase()+n.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${o}: could not find the "${c}" node in the graph.`);return Uo(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(f,g)=>!u(f,g))}}function nv(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Hn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new j(`Graph.${i}: could not fin\
d the "${o}" node in the graph.`);return Jy(a==="mixed"?this.type:a,r,s)}}function av(e){Yy.forEach(t=>{Qy(e,t),ev(e,t),tv(e,t),nv(e,t)})}function Fr(e,t,n,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,f,g;for(;s=i.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,p=!0,g=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(t&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),p=!0,g=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(n&&!p&&(g=r(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function rv(e,t){let n={key:e};return Qc(t.attributes)||(n.attributes=Me({},t.attributes)),n}function iv(e,t,n){let a={key:t,source:n.source.key,target:n.target.key};return Qc(n.attributes)||(a.attributes=Me({},n.attributes)),e==="mixed"&&n.undirected&&(a.undirected=
!0),a}function ov(e){if(!Ne(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function sv(e){if(!Ne(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid \
undirectedness information. Undirected should be boolean or omitted.")}var lv=uy(),cv=new Set(["directed","undirected","mixed"]),Yc=new Set(["domain","_events","_eventsCount","_maxListeners"]),uv=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],dv={allowSelfLoops:!0,multi:!1,type:"mixed"};function hv(e,t,n){if(n&&!Ne(n))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${n}"`);if(t=""+t,n=n||{},e._nodes.has(t))throw new ee(`Graph.addNode: the "${t}" node already exist in the graph.`);let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function Zc(e,t,n){let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function su(e,t,n,a,r,i,o,s){
if(!a&&e.type==="undirected")throw new ee(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ne(s))throw new q(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new j(`Graph.${t}: source node "${i}" not found.`);if(!c)throw new j(`Graph.${t}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?
typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ee(`Graph.${t}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new jn(a,r,l,c,s);e._edges.set(r,d);let f=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function fv(e,t,n,a,r,i,o,s,l){if(!a&&e.type==="undirected")throw new ee(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){
if(typeof s!="function")throw new q(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ne(s))throw new q(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=e._nodes.get(i),d=e._nodes.get(o),f,g;if(!n&&(f=e._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==i))throw new ee(`Graph.${t}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&u&&(g=a?u.undirected[o]:u.out[o]),g){let b=[g.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=g.attributes;g.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else Me(g.
attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let p={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);let v=!1,y=!1;u||(u=Zc(e,i,{}),v=!0,i===o&&(d=u,y=!0)),d||(d=Zc(e,o,{}),y=!0),f=new jn(a,r,u,d,s),e._edges.set(r,f);let m=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,m&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,m&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,p.key=r,e.emit("edgeAdded",p),[r,!0,v,y]}function Un(e,t){e._edges.delete(t.key);let{source:n,target:a,attributes:r}=t,i=t.undirected,o=n===a;i?(n.undirectedDegree--,a.undirectedDegree--,o&&(n.undirectedLoops--,e._undirectedSelfLoopCount--)):(n.outDegree--,a.inDegree--,o&&(n.directedLoops--,
e._directedSelfLoopCount--)),e.multi?t.detachMulti():t.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:r,source:n.key,target:a.key,undirected:i})}var ue=class e extends Jc.EventEmitter{constructor(t){if(super(),t=Me({},dv,t),typeof t.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!cv.has(t.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let n=t.type==="mixed"?eu:t.type==="directed"?tu:nu;rt(this,"NodeDataClass",n);let a="geid_"+lv()+"_",r=0,i=()=>{let o;do o=a+r++;while(this._edges.has(o));return o};rt(this,"_attributes",{}),rt(this,"_nodes",new Map),rt(this,"_edges",new Map),rt(this,"_directedSize",0),rt(this,"_undirectedSize",0),
rt(this,"_directedSelfLoopCount",0),rt(this,"_undirectedSelfLoopCount",0),rt(this,"_edgeKeyGenerator",i),rt(this,"_options",t),Yc.forEach(o=>rt(this,o,this[o])),pt(this,"order",()=>this._nodes.size),pt(this,"size",()=>this._edges.size),pt(this,"directedSize",()=>this._directedSize),pt(this,"undirectedSize",()=>this._undirectedSize),pt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),pt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),pt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),pt(this,"multi",this._options.multi),pt(this,"type",this._options.type),pt(this,"allowSelfLoops",this._options.allowSelfLoops),pt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,n){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+t,r=this._edges.
get(a);return!!r&&!r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.out.hasOwnProperty(n):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,n){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(a);return!!r&&r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.undirected.hasOwnProperty(n):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,n){if(arguments.length===1){let a=""+t;return this._edges.has(a)}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?typeof a.out<"u"&&a.out.hasOwnProperty(n)||typeof a.undirected<"u"&&a.undirected.
hasOwnProperty(n):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,n){if(this.type==="undirected")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(t);if(!a)throw new j(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.directedEdge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||void 0;if(r)return r.key}undirectedEdge(t,n){if(this.type==="directed")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.
get(t);if(!a)throw new j(`Graph.undirectedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.undirectedEdge: could not find the "${n}" target node in the graph.`);let r=a.undirected&&a.undirected[n]||void 0;if(r)return r.key}edge(t,n){if(this.multi)throw new ee("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.edge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||a.undirected&&a.undirected[n]||void 0;if(r)return r.key}areDirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in||n in a.out}areOutNeighbors(t,n){t=""+
t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.out}areInNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in}areUndirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:n in a.undirected}areNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(n in a.in||n in a.out)||this.type!=="directed"&&n in a.undirected}areInboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undir\
ected"&&n in a.in||this.type!=="directed"&&n in a.undirected}areOutboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.out||this.type!=="directed"&&n in a.undirected}inDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree}outDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree}directedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree}undirectedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.
type==="directed"?0:n.undirectedDegree}inboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree),a}outboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.outDegree),a}degree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.degree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree),a}inDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree-n.directedLoops}outDegreeWithoutSelfLoops(t){
t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree-n.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree-n.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree-n.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree,r+=n.directedLoops),
a-r}outboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.outDegree,r+=n.directedLoops),a-r}degreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree,r+=n.directedLoops*2),a-r}source(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.source: could not find the "${t}" edge in the graph.`);return n.source.key}target(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.target: could not find the "${t}" edge in the graph.`);return n.target.key}extremities(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(
`Graph.extremities: could not find the "${t}" edge in the graph.`);return[n.source.key,n.target.key]}opposite(t,n){t=""+t,n=""+n;let a=this._edges.get(n);if(!a)throw new j(`Graph.opposite: could not find the "${n}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(t===r)return i;if(t===i)return r;throw new j(`Graph.opposite: the "${t}" node is not attached to the "${n}" edge (${r}, ${i}).`)}hasExtremity(t,n){t=""+t,n=""+n;let a=this._edges.get(t);if(!a)throw new j(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return a.source.key===n||a.target.key===n}isUndirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return n.undirected}isDirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!n.undirected}isSelfLoop(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isSelfLoop: could not find the "${t}" \
edge in the graph.`);return n.source===n.target}addNode(t,n){return hv(this,t,n).key}mergeNode(t,n){if(n&&!Ne(n))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${n}"`);t=""+t,n=n||{};let a=this._nodes.get(t);return a?(n&&(Me(a.attributes,n),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:a.attributes,data:n})),[t,!1]):(a=new this.NodeDataClass(t,n),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:n}),[t,!0])}updateNode(t,n){if(n&&typeof n!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${n}"`);t=""+t;let a=this._nodes.get(t);if(a){if(n){let i=a.attributes;a.attributes=n(i),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:a.attributes})}return[t,!1]}let r=n?n({}):{};return a=new this.NodeDataClass(t,r),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:r}),[t,!0]}dropNode(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.dropNode: could no\
t find the "${t}" node in the graph.`);let a;if(this.type!=="undirected"){for(let r in n.out){a=n.out[r];do Un(this,a),a=a.next;while(a)}for(let r in n.in){a=n.in[r];do Un(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in n.undirected){a=n.undirected[r];do Un(this,a),a=a.next;while(a)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:n.attributes})}dropEdge(t){let n;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(n=it(this,a,r,this.type),!n)throw new j(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(t=""+t,n=this._edges.get(t),!n)throw new j(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return Un(this,n),this}dropDirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropDirectedEdg\
e: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,n=""+n;let a=it(this,t,n,"directed");if(!a)throw new j(`Graph.dropDirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return Un(this,a),this}dropUndirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=it(this,t,n,"undirected");if(!a)throw new j(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return Un(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.
emit("cleared")}clearEdges(){let t=this._nodes.values(),n;for(;n=t.next(),n.done!==!0;)n.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,n){return this._attributes[t]=n,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,n){if(typeof n!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[t];return this._attributes[t]=n(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!Ne(t))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("at\
tributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!Ne(t))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return Me(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:t}),this}updateAttributes(t){if(typeof t!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,n){if(typeof t!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(n&&!Xc(n))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=t(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:n||null})}updateEachEdgeAttributes(t,n){
if(typeof t!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(n&&!Xc(n))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:n||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");Fr(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Fr(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Fr(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="functio\
n")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Fr(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new q("Graph.forEachNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)}findNode(t){if(typeof t!="function")throw new q("Graph.findNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return r.key}mapNodes(t){if(typeof t!="function")throw new q("Graph.mapNode: expecting a callback.");let n=this._nodes.values(),a,r,i=new Array(this.order),o=0;for(;a=n.next(),a.done!==!0;)r=a.value,i[o++]=t(r.key,r.attributes);return i}someNode(t){if(typeof t!="function")throw new q("Graph.someNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return!0;return!1}everyNode(t){if(typeof t!="functio\
n")throw new q("Graph.everyNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,!t(r.key,r.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new q("Graph.filterNodes: expecting a callback.");let n=this._nodes.values(),a,r,i=[];for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(t,n){if(typeof t!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=n,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=t(a,o.key,o.attributes);return a}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let n=t.next();if(n.done)return n;let a=n.value;return{value:{node:a.key,
attributes:a.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),n=0;this._nodes.forEach((r,i)=>{t[n++]=rv(i,r)});let a=new Array(this._edges.size);return n=0,this._edges.forEach((r,i)=>{a[n++]=iv(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:a}}import(t,n=!1){if(t instanceof e)return t.forEachNode((l,c)=>{n?this.mergeNode(l,c):this.addNode(l,c)}),t.forEachEdge((l,c,u,d,f,g,p)=>{n?p?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):p?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Ne(t))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!Ne(t.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");n?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let a,r,i,o,s;if(t.nodes){if(i=
t.nodes,!Array.isArray(i))throw new q("Graph.import: invalid nodes. Expecting an array.");for(a=0,r=i.length;a<r;a++){o=i[a],ov(o);let{key:l,attributes:c}=o;n?this.mergeNode(l,c):this.addNode(l,c)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=t.edges,!Array.isArray(i))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],sv(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,g;"key"in s?(g=n?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,c,u,d)):(g=n?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,c,u,d))}}return this}nullCopy(t){let n=new e(Me({},this._options,t));return n.replaceAttributes(Me({},this.getAttributes())),n}emptyCopy(t){let n=this.nullCopy(t);return this._nodes.forEach((a,r)=>{let i=Me({},a.attributes);a=new n.NodeDataClass(r,i),n._nodes.set(r,a)}),n}copy(t){
if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new ee(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new ee("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new ee("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let n=this.emptyCopy(t),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,su(n,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Me({},i.attributes));return n}toJSON(){return this.export()}toString(){return"[\
object Graph]"}inspect(){let t={};this._nodes.forEach((i,o)=>{t[o]=i.attributes});let n={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,n[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Yc.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=t,r.edges=n,rt(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ue.prototype[Symbol.for("nodejs.util.inspect.custom")]=ue.prototype.inspect);uv.forEach(e=>{["add","merge","update"].forEach(t=>{let n=e.name(t),a=t==="add"?su:fv;e.generateKey?ue.prototype[n]=function(r,i,o){return a(this,n,!0,(e.type||this.type)==="undirected",null,r,i,o,t==="update")}:ue.prototype[n]=function(r,i,o,s){return a(this,n,!1,(e.type||this.type)==="undirected",r,i,o,s,t===
"update")}})});Ty(ue);Py(ue);Xy(ue);av(ue);var zr=class extends ue{constructor(t){let n=Me({type:"directed"},t);if("multi"in n&&n.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Gr=class extends ue{constructor(t){let n=Me({type:"undirected"},t);if("multi"in n&&n.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Or=class extends ue{constructor(t){let n=Me({multi:!0},t);if("multi"in n&&n.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(n)}},Br=class extends ue{constructor(t){let n=Me({type:"directed",multi:!0},t);if("multi"in n&&n.multi!==!0)
throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},$r=class extends ue{constructor(t){let n=Me({type:"undirected",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}};function Vn(e){e.from=function(t,n){let a=Me({},t.options,n),r=new e(a);return r.import(t),r}}Vn(ue);Vn(zr);Vn(Gr);Vn(Or);Vn(Br);Vn($r);ue.Graph=ue;ue.DirectedGraph=zr;ue.UndirectedGraph=Gr;ue.MultiGraph=Or;ue.MultiDirectedGraph=Br;ue.MultiUndirectedGraph=$r;ue.InvalidArgumentsGraphError=q;ue.NotFoundGraphError=j;ue.UsageGraphError=ee;function Hr(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function jr(e,t){if(e){if(typeof e=="string")return Hr(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Hr(e,t):void 0}}function gv(e){if(Array.isArray(e))return e}function pv(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=i.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw r}}return s}}function mv(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,t){return gv(e)||pv(e,t)||jr(e,t)||mv()}function U(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=jr(e))||t&&e&&typeof e.length=="number"){n&&(e=n);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function Ke(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Ca(e,t,n){return e[0]=t,e[4]=typeof n=="number"?n:t,e}function Ho(e,t){var n=Math.sin(t),a=Math.cos(t);return e[0]=a,e[1]=n,e[3]=-n,e[4]=a,e}function jo(e,t,n){return e[6]=t,e[7]=n,e}function Gt(e,t){var n=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=t[0],f=t[1],g=t[2],p=t[3],v=t[4],y=t[5],m=t[6],b=t[7],x=t[8];return e[0]=d*n+f*i+g*l,e[1]=d*a+f*o+g*c,e[2]=d*r+f*s+g*u,e[3]=p*n+v*i+y*l,e[4]=p*a+v*o+y*c,e[5]=p*r+v*s+y*u,e[6]=m*n+b*i+x*l,e[7]=m*a+b*o+x*c,e[8]=m*r+b*s+x*u,e}function Vr(e,t){var n=Math.cos(t),a=Math.sin(t);return{x:n*e.x+a*e.y,y:-a*e.x+n*e.y}}function pn(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],
r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=t.x,u=t.y;return{x:c*a+u*i+s*n,y:c*r+u*o+l*n}}function lu(e,t){var n=e.height/e.width,a=t.height/t.width;return n<1&&a>1||n>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/n,n))}function Ot(e,t,n,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=t.width,u=t.height,d=Ke(),f=Math.min(c,u)-2*a,g=lu(t,n);return r?(Gt(d,jo(Ke(),s,l)),Gt(d,Ca(Ke(),o)),Gt(d,Ho(Ke(),i)),Gt(d,Ca(Ke(),c/f/2/g,u/f/2/g))):(Gt(d,Ca(Ke(),2*(f/c)*g,2*(f/u)*g)),Gt(d,Ho(Ke(),-i)),Gt(d,Ca(Ke(),1/o)),Gt(d,jo(Ke(),-s,-l))),d}function Vo(e,t,n){var a=pn(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/n.width}function qr(e,t,n,a,r){var i=Math.floor(t/r*a),o=Math.floor(e.drawingBufferHeight/r-n/r*a);return[i,o]}var qn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"\
#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"\
#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"\
#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},cu=new Int8Array(4),Ur=new Int32Array(cu.buffer,0,1),uu=new Float32Array(cu.buffer,0,1),yv=/^\s*rgba?\s*\(/,vv=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Ra(e){var t=0,n=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,
a:0};if(i in qn)return Ra(qn[i]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),n=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(yv.test(e)){var o=e.match(vv);o&&(t=+o[1],n=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:t,g:n,b:a,a:r}}function La(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=Ra(e),a=n.r,r=n.g,i=n.b,o=n.a;return t?[a/255*o,r/255*o,i/255*o,o]:[a/255,r/255,i/255,o]}var Kn={};for(Aa in qn)Kn[Aa]=Xe(qn[Aa]),Kn[qn[Aa]]=Kn[Aa];var Aa;function du(e,t,n,a,r){return Ur[0]=a<<24|n<<16|t<<8|e,r&&(Ur[0]=Ur[0]&4278190079),uu[0]}function Xe(e){if(e=e.toLowerCase(),typeof Kn[e]<"u")return Kn[e];var t=Ra(e),n=t.r,a=t.g,r=t.b,i=t.a;i=i*255|0;var o=du(n,a,r,i,!0);return Kn[e]=o,o}function Bt(e,t){uu[0]=Xe(e);var n=Ur[0];t&&(n=n|16777216);var a=n&
255,r=n>>8&255,i=n>>16&255,o=n>>24&255;return[a,r,i,o]}function mn(e){var t=e>>>8&255,n=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|n<<8|t)>>>0}function Kr(e,t,n,a){return(n<<24|t<<16|e<<8|a)>>>0}function qo(e,t,n,a,r,i){var o=qr(e,n,a,r,i),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],g=d[1],p=d[2],v=d[3];return[f,g,p,v]}function Ko(e){var t=Ra(e),n=t.r,a=t.g,r=t.b,i=t.a,o=(n/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function bv(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function gu(e){var t=bv(e,"string");return typeof t=="symbol"?t:t+""}function M(e,t,n){return(t=gu(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function hu(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function H(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hu(Object(n),!0).forEach(function(a){M(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hu(Object(n)).forEach(function(a){Object.defineProperty(e,a,
Object.getOwnPropertyDescriptor(n,a))})}return e}function ie(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function fu(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,gu(a.key),a)}}function oe(e,t,n){return t&&fu(e.prototype,t),n&&fu(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function yn(e){return yn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},yn(e)}function pu(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(pu=function(){return!!e})()}function xv(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Sv(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");
return xv(e)}function Se(e,t,n){return t=yn(t),Sv(e,pu()?Reflect.construct(t,n||[],yn(e).constructor):t.apply(e,n))}function Xo(e,t){return Xo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Xo(e,t)}function Te(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Xo(e,t)}function Tv(e){if(Array.isArray(e))return Hr(e)}function kv(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function wv(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e){return Tv(e)||kv(e)||jr(e)||wv()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},re(e)}function mt(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Kt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Da(e){var t,n=WebGL2RenderingContext,a=n.UNSIGNED_BYTE,r=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!mt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Ko(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function Ma(e,t){if(typeof e=="string"){var n=La(e).map(function(c){return c.toFixed(6)}),a=se(n,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Xt(e){var t=e?.color;if(t===void 0){var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}var a=Ma(t,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function Pa(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function Ia(e){var t=e??{},n=t.segments,a=n===void 0?32:n,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Su=je(qt());function mu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function yu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Na={shapes:[Kt()],variables:{},layers:[Da()],label:{},backdrop:{},labelAttachments:{}},Xn={paths:[Pa(),Ia()],extremities:[],variables:{},layers:[Xt()],defaultHead:"none",defaultTail:"none",label:{}},Xr=["nodes","topNodes"],Yr=["edges","topEdges"],Zr=[].concat(Yr,Xr),vu={nodes:Na,edges:Xn,depthLayers:J(Zr)};var _v=function(t){return t},Ev=function(t){return t*t},Av=function(t){return t*(2-t)},Cv=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},Rv=function(t){return t*t*t},Lv=function(t){return--t*t*t+1},Dv=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},Mv=function(t){return t===0?0:Math.pow(2,10*(t-1))},Pv=function(t){return t===1?1:1-Math.pow(2,-10*t)},Iv=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},Yo={linear:_v,quadraticIn:Ev,quadraticOut:Av,quadraticInOut:Cv,cubicIn:Rv,cubicOut:Lv,cubicInOut:Dv,exponentialIn:Mv,exponentialOut:Pv,exponentialInOut:Iv};function Jr(e){return e?typeof e=="function"?e:Yo[e]:Yo.linear}function Jo(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Tu(e){return typeof e=="function"}function ku(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function wu(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function _u(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Nv={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Fv={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},zv={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Eu(e){return H(H({},Nv),e)}function Au(e){return H(H({},Fv),e)}function Qo(e){return H(H({},zv),e)}var Gv={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"\
hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Ov={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var ei={nodes:H(H({},Gv),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:H(H({},Ov),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Bv(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function $v(e){return"dict"in e}function ti(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(n){return t[n]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function Wv(e,t){var n=t[e.attribute];return n===void 0?e.defaultValue:n}function Uv(e,t,n){var a,r,i,o,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var g=Jr(e.easing);f=g(f);var p=(i=e.min)!==null&&i!==void 0?i:0,v=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(v-p)}function Hv(e,t){var n=t[e.attribute];if(n===void 0)return e.defaultValue;var a=String(n);return a in e.dict?
e.dict[a]:e.defaultValue}function jv(e,t,n){return $v(e)?Hv(e,t):Bv(e)?Uv(e,t):Wv(e,t)}function Cu(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(n){return!!t[n]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function Qr(e,t,n,a,r,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(ku(e)){var o=e.when(t,n,a,r)?e.then:e.else;return o===void 0?i:Qr(o,t,n,a,r,i)}if(wu(e)){var s=ti(e.whenState,n)?e.then:e.else;return s===void 0?i:Qr(s,t,n,a,r,i)}if(_u(e)){var l=Cu(e.whenData,t)?e.then:e.else;return l===void 0?i:Qr(l,t,n,a,r,i)}if(Tu(e)){var c=e(t,n,a,r);return c??i}if(Jo(e)){var u=jv(e,t);return u??i}return e}function yt(e){if(e==null)return"static";if(ku(e))return"graph-state";if(wu(e)){var t=yt(e.then),n=e.else!==void 0?yt(e.else):"static";return ot("item-state",ot(t,n))}if(_u(e)){var a=yt(e.then),r=e.else!==void 0?yt(e.else):"static";return ot(a,r)}return Tu(e)?"graph-sta\
te":(Jo(e),"static")}function ot(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function es(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],n="static",a=null,r=null,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.values(l);c<u.length;c++)for(var d=u[c],f=0,g=Object.values(d);f<g.length;f++){var p=g[f];n=ot(n,yt(p))}else if("matchState"in s&&"cases"in s){n=ot(n,"item-state");for(var v=s.cases,y=0,m=Object.values(v);y<m.length;y++)for(var b=m[y],x=0,T=Object.values(b);x<T.length;x++){var S=T[x];n=ot(n,yt(S))}}else if("when"in s&&"then"in s)n="graph-state";else if("whenState"in s){n=ot(n,"item-state");var k=s.then;if(k&&re(k)==="object")for(var _=0,E=Object.values(k);_<E.length;_++){var w=E[_];n=ot(n,yt(w))}var C=s.else;if(C&&re(C)==="object")for(var P=0,A=Object.values(C);P<A.length;P++){var D=A[P];
n=ot(n,yt(D))}}else if("whenData"in s){var L=s.then;if(L&&re(L)==="object")for(var I=0,O=Object.values(L);I<O.length;I++){var F=O[I];n=ot(n,yt(F))}var z=s.else;if(z&&re(z)==="object")for(var G=0,W=Object.values(z);G<W.length;G++){var K=W[G];n=ot(n,yt(K))}}else for(var V=0,ae=Object.entries(s);V<ae.length;V++){var Q=se(ae[V],2),ne=Q[0],gt=Q[1];if(!ns.has(ne)&&(n=ot(n,yt(gt)),(ne==="x"||ne==="y")&&Jo(gt))){var He=gt.attribute;ne==="x"&&!a&&(a=He),ne==="y"&&!r&&(r=He)}}}}catch(Nt){i.e(Nt)}finally{i.f()}return{dependency:n,xAttribute:a,yAttribute:r}}var $t={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"\
transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},ts={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},ns=new Set(["when","whenState","whenData","then","else"]),bu=Object.keys($t),Vv=Object.values($t),xu=Object.keys(ts),qv=Object.values(ts);function Yn(e,t,n,a,r,i,o){for(var s in t){var l;if(!ns.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Qr(t[s],n,a,r,i,c)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function Ru(e,t,n,a,r,i,o){var s=U(t),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in c&&"cases"in c){var u,d=String((u=n[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&Yn(e,f[d],n,a,r,i,o)}else if("matchState"in c&&"cases"in c){var g,p=String((g=a[c.matchState])!==
null&&g!==void 0?g:""),v=c.cases;p in v&&Yn(e,v[p],n,a,r,i,o)}else if("when"in c&&"then"in c){var y=c.when;if(!y(n,a,r,i))continue;Yn(e,c.then,n,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!ti(c.whenState,a))continue;Yn(e,c.then,n,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!Cu(c.whenData,n))continue;Yn(e,c.then,n,a,r,i,o)}else Yn(e,c,n,a,r,i,o)}}catch(m){s.e(m)}finally{s.f()}}function as(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=bu.length;l<c;l++)s[bu[l]]=Vv[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,g,p;return s.x=(u=t.x)!==null&&u!==void 0?u:0,s.y=(d=t.y)!==null&&d!==void 0?d:0,o.size=(f=t.size)!==null&&f!==void 0?f:10,o.color=(g=t.color)!==null&&g!==void 0?g:"#666",o.label=(p=t.label)!==null&&p!==void 0?p:"",o}var v=Array.isArray(e)?e:[e];return Ru(s,v,t,n,a,r,$t),o}function rs(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=xu.length;l<c;l++)s[xu[l]]=qv[l];if(!e){var u,d,f;return o.size=(u=t.size)!==null&&
u!==void 0?u:1,o.color=(d=t.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=t.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return Ru(s,g,t,n,a,r,ts),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function Kv(e,t,n){var a,r;if(e==null)return n;if(typeof e=="function")return(a=e(t))!==null&&a!==void 0?a:n;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(t),l=s?o.then:o.else;return l===void 0?n:typeof l=="function"?(i=l(t))!==null&&i!==void 0?i:n:l??n}if(re(e)==="object"&&"whenState"in e){var c,u=e,d=ti(u.whenState,t),f=d?u.then:u.else;return f===void 0?n:typeof f=="function"?(c=f(t))!==null&&c!==void 0?c:n:f??n}return(r=e)!==null&&r!==void 0?r:n}function is(e,t){var n={};if(!e)return n;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(t),l=s?o.then:o.else;l&&re(l)==="object"&&Zo(n,l,t)}else if("whenState"in o&&"then"in o){var c=ti(o.whenState,t),u=c?o.then:o.else;u&&re(u)==="object"&&
Zo(n,u,t)}else Zo(n,o,t)}}catch(d){r.e(d)}finally{r.f()}return n}function Zo(e,t,n){for(var a=0,r=Object.entries(t);a<r.length;a++){var i=se(r[a],2),o=i[0],s=i[1];ns.has(o)||(e[o]=Kv(s,n))}}var ni=(function(e){function t(){var n;return ie(this,t),n=Se(this,t),n.rawEmitter=n,n}return Te(t,e),oe(t)})(Su.EventEmitter);var Lu=vu;function os(e,t){var n=t.size;if(n!==0){var a=e.length;e.length+=n;var r=0;t.forEach(function(i){e[a+r]=i,r++})}}function Du(e){e=e||{};for(var t=0,n=arguments.length<=1?0:arguments.length-1;t<n;t++){var a=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];a&&Object.assign(e,a)}return e}function Zn(e,t){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&t[n]!==e[n])return!0;return!1}function Mu(e,t){var n=e,a=t;for(var r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&n[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==n[i])return!1;return!0}function vn(e,t,n){n?e.add(t):e.delete(t)}var Iu=je(bn());var Nu={easing:"quadraticInOut",duration:150};function Yt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function ss(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function ai(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function ls(e,t,n){var a=e[t];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(n<i.offset||n>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(n===i.offset)i.offset++,i.count--;else if(n===i.offset+i.count-1)i.count--;else{var o=n+1,s=i.offset+i.count-o;i.count=n-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function cs(e,t,n){if(!e[t]){e[t]=[{offset:n,count:1}];return}for(var a=e[t],r=a.length,i=0;i<a.length;i++)if(n<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===n,c=s&&n+1===s.offset;l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:n,count:1})}function Fu(e){if(!(0,Iu.default)(e))throw new Error("Sigma: invalid graph instance.")}
function ri(e){var t=se(e.x,2),n=t[0],a=t[1],r=se(e.y,2),i=r[0],o=r[1],s=Math.max(a-n,o-i),l=(a+n)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var ii={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,
gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function oi(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,n=e.maxCameraRatio;if(typeof t=="number"&&typeof n=="number"&&n<t)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function zu(e){return Du({},ii,e)}var Xv=new Set(["italic","oblique"]),Yv=new Set(["bold","bolder","lighter"]);function si(e){for(var t="normal",n="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(Xv.has(s))n=s,i=o+1;else if(Yv.has(s)||/^\d{3}$/.test(s))t=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:t,style:n}}function Jn(e,t,n){var a=document.createElement(e);if(t)for(var r in t)a.style[r]=t[r];if(n)for(var i in n)a.setAttribute(i,n[i]);return a}function Fa(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var Hu=je(qt());function Zv(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,n=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!n)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function fi(e){var t=0;return e.forEach(function(n){return t+=Zv(n)}),t}function ju(e,t,n){var a=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,r=t.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(r,n),t.compileShader(r);var i=t.getShaderParameter(r,t.COMPILE_STATUS);if(!i){var o=t.getShaderInfoLog(r);throw t.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(n))}return r}function pi(e,t){return ju("VERTEX",e,t)}function mi(e,t){return ju("FRAGMENT",e,t)}function yi(e,t){var n=e.createProgram();if(n===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=t.length;a<r;a++)e.attachShader(n,t[a]);e.linkProgram(n);var i=e.getProgramParameter(n,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error("loadProgram: error while linking the program: ".concat(o))}return n}function us(e){var t=e.gl,n=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;t.deleteShader(r),t.deleteShader(i),t.deleteProgram(a),t.deleteBuffer(n)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var gi=new Map,Vu=new Map,Jv=0;function gs(e,t){var n,a=(n=e.variables)===null||n===void 0||(n=n[t.source||t.name.replace(/^a_/,"")])===null||n===void 0?void 0:n.default,r=typeof a=="number"?a:typeof t.defaultValue=="number"?t.defaultValue:0;return le(r)}function $a(e,t,n){var a,r=arguments.length>3&&
arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[t,n].concat(J(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),J(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function Qv(e){var t,n=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(gs(e,o))}),i=[].concat(J(a),J(r));return i.length>0&&(n+="#"+i.join("#")),n}function qu(e){var t=Qv(e);if(!gi.has(t)){var n={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(n[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}gi.set(t,{shape:e,uniformValues:n,
slug:t}),Vu.set(t,Jv++)}return t}function ea(e){var t;return(t=Vu.get(e))!==null&&t!==void 0?t:-1}function Ku(e){var t=[],n=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(n.has("rotate2D")?l=l.replace(r,""):n.add("rotate2D")),t.push(l)}}}catch(c){i.e(c)}finally{i.f()}return t.join(`
`)}function Xu(){return Ku(Array.from(gi.values()).map(function(e){return e.shape}))}function Yu(e){var t=Array.from(gi.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var n=t.map(function(a,r){var i=se(a,2),o=i[0],s=i[1].shape,l=$a(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):gs(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return length(uv) - size;
  }
}
`)}function vi(e){return Ku(e)}function ta(e){return J(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function Zu(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var n=function(d){return $a(d,"uv","size")},a=function(d){var f,g;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var r=e[0];return`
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
`)}var Sn={right:0,left:1,above:2,below:3,over:4},Tn=5,bi=3,ps=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,na=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,ms=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Ju=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Qu=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,ed=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,td=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,ys=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,xi=2,wt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xi,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Qt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xi,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),nd=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xi,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),kn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function ad(e,t){var n=function(o){return $a(o,"uv","size")};if(e.length===1)return{code:Gu(n(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(t?t[o]:o,": return ").concat(n(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(n(e[0]),`;
  }
}
int g_shapeId;
`).concat(Gu("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function Gu(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function eb(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=yn(e))!==null;);return e}function ds(){return ds=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,n){var a=eb(e,t);if(a){var r=Object.getOwnPropertyDescriptor(a,t);return r.get?r.get.call(arguments.length<3?e:n):r.value}},ds.apply(null,arguments)}function Pe(e,t,n,a){var r=ds(yn(1&a?e.prototype:e),t,n);return 2&a&&typeof r=="function"?function(i){return r.apply(n,i)}:r}var tb=1024,nb=1.5,rd=-1,Wa=(function(){function e(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:tb;ie(this,e),M(this,"texture",null),M(this,"dirty",!1),M(this,"dirtyRangeStart",1/0),M(this,"dirtyRangeEnd",-1),M(this,"indexMap",new Map),M(this,"freeIndices",[]),M(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=n,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(
this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(n){var a=n*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"createTexture",value:function(){var n=this.gl;this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.textureWidth,this.textureHeight,0,n.RGBA,n.FLOAT,this.data),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null)}},{key:"resize",value:function(n){if(!(n<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(n*nb)),r=this.gl,i=this.computeTextureDimensions(
a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(n){var a=this.indexMap.get(n);if(a!==void 0)return a;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(n,r),r}},{key:"free",value:function(n){var a=this.indexMap.get(n);if(a!==void 0){this.indexMap.delete(n),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(n){var a;return(a=this.indexMap.get(n))!==null&&a!==void 0?a:-1}},{key:"has",value:function(n){return this.indexMap.has(n)}},{key:"markDirty",value:function(n){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,n),this.
dirtyRangeEnd=Math.max(this.dirtyRangeEnd,n+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var n=this.gl,a=this.textureWidth;n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),f=Math.min(i,u);if(d<f){var g=d-c,p=f-d,v=this.data.subarray(d*4,f*4);n.texSubImage2D(n.TEXTURE_2D,0,g,l,p,1,n.RGBA,n.FLOAT,v)}}n.bindTexture(n.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.
textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function st(e){var t={},n={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in t||(t[u]=a,n[u]=c,a+=c.size)}}catch(d){
s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:t,specs:n}}var Si=(function(e){function t(n,a,r){var i;return ie(this,t),i=Se(this,t,[n,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return Te(t,e),oe(t,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(Wa);function Ti(e,t,n){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=t.offsets[u];if(d!==void 0){var f=n?.get(i);a.push({sourceKey:c.
source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function ki(e,t,n,a,r,i){n.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,g=Bt(f),p=se(g,4),v=p[0],y=p[1],m=p[2],b=p[3];n[c]=v/255,n[c+1]=y/255,n[c+2]=m/255,n[c+3]=b/255}else if(l.size===1)n[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var T=0;T<l.size;T++){var S;n[c+T]=(S=x[T])!==null&&S!==void 0?S:0}}}}var li=["r","g","b","a"];function Qn(e,t){var n=e.offsets,a=e.specs,r=e.texelsPerItem,
i=e.floatsPerItem,o=Object.keys(n);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,c=t.textureWidthUniform,u=t.textureSamplerUniform,d=t.outputPrefix,f=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<r;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(c,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var v=[],y=function(){var T=b[m],S=a[T],k=n[T],_=Math.floor(k/4),E=k%4,w="".concat(s,"Texel").concat(_),C="".concat(s,"Texel").concat(_+1),P="".concat(s,"Fetched_").concat(T);if(S.size===1)g.push("  float ".concat(P," = ").concat(w,".").concat(li[E],";"));else if(S.size===4&&E===0)g.push("  vec4 ".concat(P," = ").concat(w,";"));else{var A=E+S.size;if(A<=4){var D="vec".concat(S.
size),L=li.slice(E,A).join("");g.push("  ".concat(D," ").concat(P," = ").concat(w,".").concat(L,";"))}else{var I=S.size===4?"vec4":"vec".concat(S.size),O=li.slice(E).map(function(G){return"".concat(w,".").concat(G)}),F=li.slice(0,A-4).map(function(G){return"".concat(C,".").concat(G)}),z=[].concat(J(O),J(F)).join(", ");g.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(z,");"))}}v.push("  ".concat(f).concat(T," = ").concat(P,";"))},m=0,b=o;m<b.length;m++)y();return{fetchCode:g.join(`
`),varyingAssignments:v.join(`
`)}}function vs(e,t,n){if(!(!t||n.type==="sampler2D"))switch(n.type){case"float":e.uniform1f(t,n.value);break;case"int":case"bool":e.uniform1i(t,n.value);break;case"vec2":e.uniform2fv(t,n.value);break;case"vec3":e.uniform3fv(t,n.value);break;case"vec4":e.uniform4fv(t,n.value);break;case"mat3":e.uniformMatrix3fv(t,!1,n.value);break;case"mat4":e.uniformMatrix4fv(t,!1,n.value);break}}var ab=M(M(M(M(M(M(M(M({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function ci(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var en=(function(){function e(t,n,a){ie(this,e),M(this,"floats",new Float32Array),M(this,"ints",new Uint32Array),M(this,"constantArray",new Float32Array),M(this,"capacity",0),M(this,"verticesCount",0),M(this,"bufferGeneration",0),M(this,"uploadedGeneration",new Map),M(this,"constantBufferGeneration",0),M(this,"uploadedConstantGeneration",new Map),M(this,"renderOffset",0),M(this,"renderCount",-1),M(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),M(this,"shadersLogged",!1),M(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=fi(this.ATTRIBUTES),this.STRIDE=this.
VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",t,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,ci(r.VERTEX_SHADER_SOURCE),ci(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=fi(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){us(this.normalProgram),this.pickProgram&&us(this.pickProgram)}},
{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(n,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=pi(a,r),c=mi(a,i),u=yi(a,[l,c]),d={};this.UNIFORMS.forEach(function(p){var v=a.getUniformLocation(u,p);v&&(d[p]=v)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:n,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:f,isPicking:n==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(n){var a=this,r=0,i=n.gl,o=n.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,
n.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!1)}),this.uploadedConstantGeneration.get(n.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(n.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,n.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(
i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(n){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n)})}},{key:"bindAttribute",value:function(n,a,r,i){var o=ab[n.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(n.type,'"'));var s=a.attributeLocations[n.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?
(i?this.ATTRIBUTES_ITEMS_COUNT:fi(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,n.size,n.type,n.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return n.size*o}},{key:"unbindAttribute",value:function(n,a,r){var i=a.attributeLocations[n.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(n){n!==this.capacity&&(this.capacity=n,this.verticesCount=this.VERTICES*n,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(n,a){var r;vs(a.
gl,(r=a.uniformLocations[n.name])!==null&&r!==void 0?r:null,n)}},{key:"renderProgram",value:function(n,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(n,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(n,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:ci(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:ci(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(n,this.normalProgram),this.unbindProgram(this.
normalProgram),this.pickProgram&&n.pickingFrameBuffer){var s=Math.ceil(n.width*n.pixelRatio/n.downSizingRatio),l=Math.ceil(n.height*n.pixelRatio/n.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,n.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(n,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio)}}}},{key:"drawWebGL",value:function(n,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(n,0,this.VERTICES,o):i.drawArrays(n,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),tn=2,Ua=7,id={below:0,above:1,left:2,right:3};function rb(){var e=`#version 300 es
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

`.concat(wt,`
`).concat(Qt,`
`).concat(kn,`
`).concat(ys,`
`).concat(na,`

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
  float gap = `).concat(tn.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var ib=`#version 300 es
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
`;function ob(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Tn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=rb(),d=ib,f=(function(g){function p(){var v;ie(this,p);for(var y=arguments.length,m=new Array(y),b=0;b<y;b++)m[b]=arguments[b];return v=Se(this,p,[].concat(m)),M(v,"totalCount",0),M(v,"bufferCapacity",0),v}return Te(p,g),oe(p,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,
type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(y,m){var b=this.floats,x=y*this.STRIDE;b[x++]=m.nodeIndex,b[x++]=m.atlasX,b[x++]=m.atlasY,b[x++]=m.atlasW,b[x++]=m.atlasH,b[x++]=m.attachWidth,b[x++]=m.attachHeight,b[x++]=m.positionMode,b[x++]=m.attachmentPlacement,b[x++]=m.labelWidth,b[x++]=m.labelHeight,b[x++]=m.textHeight,b[x++]=m.labelAngle}},{key:"setUniforms",value:function(y,m){var b=m.gl,x=m.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,y.matrix),b.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,y.sizeRatio),b.uniform1f(x.u_correctionRatio,y.correctionRatio),b.uniform1f(x.u_cameraAngle,
y.cameraAngle),b.uniform1f(x.u_pixelRatio,y.pixelRatio),b.uniform1f(x.u_labelMargin,p.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),b.uniform1i(x.u_atlasTexture,Ua)}},{key:"reallocateAttachments",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,m){var b=m.gl;this.totalCount!==0&&b.drawArraysInstanced(y,0,this.VERTICES,this.totalCount)}}])})(en);return M(f,"labelMargin",l),new f(e,t,n)}var Zt=5;function wi(e,t){return[].concat(J(t),J(e.map(function(n){var a;return{attributes:(a=n.attributes)!==null&&
a!==void 0?a:[]}})))}function aa(e,t){var n=st(wi(e,t)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},i={},o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=n.offsets[l],i[l]=n.specs[l]}}catch(c){o.e(c)}finally{o.f()}return H(H({},n),{},{offsets:r,specs:i})}function od(e,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(g){return g.uniforms}).filter(function(g){return n.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=t.flatMap(function(g){return g.uniforms}).filter(function(g){return n.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=wi(e,t),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),v=g.size===1?"float":"vec".concat(g.size);return"out ".concat(v," v_").concat(p,";")}).join(`
`),c=Qn(st(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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
`).concat(wt,`
`).concat(Qt,`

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
`);return f}function sd(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=t.map(function(p,v){var y="layer_".concat(p.name),m=[].concat(J(p.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),J(p.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(v+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(y,"(").concat(m,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=t.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),c=new Set,u=wi(e,t).flatMap(function(p){return p.attributes}).filter(function(p){var v=p.name.replace(/^a_/,"");return c.has(v)?!1:(c.add(v),!0)}).map(function(p){var v=p.name.replace(/^a_/,""),y=p.size===1?"float":"vec".concat(p.size);return"in ".concat(y," v_").concat(v,";")}).join(`
`),d=vi(e),f=Zu(e,n),g=`#version 300 es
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
`).concat(t.map(function(p){return p.glsl}).join(`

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
`);return g}function ld(e,t){var n=new Set;return n.add("u_matrix"),n.add("u_sizeRatio"),n.add("u_correctionRatio"),n.add("u_cameraAngle"),n.add("u_pickingPadding"),n.add("u_nodeDataTexture"),n.add("u_nodeDataTextureWidth"),n.add("u_layerAttributeTexture"),n.add("u_layerAttributeTextureWidth"),n.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),t.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),Array.from(n)}function cd(e){var t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,a=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:n,normalized:!0},{name:"a_opacity",size:1,type:a}]}function hs(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:od(t,n),fragmentShader:sd(t,n,a,i),uniforms:ld(t,n),attributes:cd()}}function ud(e,t,n){var a=aa(e,t),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(n," ").concat(r[i].size===
1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function dd(e){var t,n,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=Qn(aa(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),`;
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
`.concat(ud(a,r,"out"),`

`).concat(wt,`
`).concat(Qt,`
`).concat(kn,`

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

  `).concat(ps,`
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
`);return l}function hd(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=vi(t),i=ta(t).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return $a(g,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(o(t[0]),";");else{var l=t.map(function(f,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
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
`.concat(ud(t,n,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Ju,`
`).concat(Qu,`
`).concat(ed,`
`).concat(td,`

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
`);return d}function fd(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],n=U(ta(e)),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.includes(r.name)||t.push(r.name)}}catch(i){n.e(i)}finally{n.f()}return t}function gd(e){return{vertexShader:dd(e),fragmentShader:hd(e),uniforms:fd(e.shapes)}}function pd(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,g=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},p={shapes:l,layers:c,shapeGlobalIds:d},v=gd(p),y=(function(m){function b(){
var x;ie(this,b);for(var T=arguments.length,S=new Array(T),k=0;k<T;k++)S[k]=arguments[k];return x=Se(this,b,[].concat(S)),M(x,"totalBackdropCount",0),M(x,"bufferCapacity",0),x}return Te(b,m),oe(b,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,S=T.FLOAT,k=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:k,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positionMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[
[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,S){var k=this.floats,_=this.STRIDE,E=T*_;k[E++]=S.nodeIndex,k[E++]=S.labelWidth,k[E++]=S.labelHeight,k[E++]=S.textHeight,k[E++]=Sn[S.position],k[E++]=S.labelAngle,k[E++]=S.backdropColor[0],k[E++]=S.backdropColor[1],k[E++]=S.backdropColor[2],k[E++]=S.backdropColor[3],k[E++]=S.backdropShadowColor[0],k[E++]=S.backdropShadowColor[1],k[E++]=S.backdropShadowColor[2],k[E++]=S.backdropShadowColor[3],k[E++]=S.backdropShadowBlur,k[E++]=S.backdropPadding,k[E++]=S.backdropBorderColor[0],k[E++]=S.backdropBorderColor[1],k[E++]=S.backdropBorderColor[2],k[E++]=S.backdropBorderColor[3],k[E++]=S.backdropBorderWidth,k[E++]=S.backdropCornerRadius,k[E++]=S.backdropLabelPadding,k[E++]=S.backdropArea,k[E++]=S.labelBoxOffset[0],k[E++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,S){var k=S.gl,_=S.uniformLocations;k.uniformMatrix3fv(_.u_matrix,!1,T.matrix),k.uniform1f(_.u_sizeRatio,T.sizeRatio),k.uniform1f(_.u_correctionRatio,
T.correctionRatio),k.uniform1f(_.u_cameraAngle,T.cameraAngle),k.uniform2f(_.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),k.uniform1f(_.u_pixelRatio,T.pixelRatio),k.uniform1f(_.u_labelMargin,b.labelMargin),k.uniform1f(_.u_zoomLabelSizeRatio,1/g(T.zoomRatio)),k.uniform1f(_.u_labelPixelSnapping,T.labelPixelSnapping),k.uniform1i(_.u_nodeDataTexture,T.nodeDataTextureUnit),k.uniform1i(_.u_nodeDataTextureWidth,T.nodeDataTextureWidth),k.uniform1i(_.u_nodeFrameTexture,T.nodeFrameTextureUnit),k.uniform1i(_.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var E=u();_.u_layerAttributeTexture&&E&&(E.bind(Zt),k.uniform1i(_.u_layerAttributeTexture,Zt),k.uniform1i(_.u_layerAttributeTextureWidth,E.getTextureWidth()),k.uniform1i(_.u_layerAttributeTexelsPerNode,E.getTexelsPerItem()));var w=U(ta(l)),C;try{for(w.s();!(C=w.n()).done;){var P=C.value;this.setTypedUniform(P,S)}}catch(A){w.e(A)}finally{w.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"dra\
wWebGL",value:function(T,S){var k=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Pe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return M(y,"labelMargin",f),new y(e,t,n)}var bs=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Se(this,t,[].concat(r)),M(n,"totalCharacterCount",0),M(n,"bufferCapacity",0),n}return Te(t,e),oe(t,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.
totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Pe(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);function sb(){var e=`#version 300 es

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

`.concat(wt,`
`).concat(Qt,`
`).concat(kn,`
`).concat(ys,`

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

  `).concat(ps,`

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
`);return e}var lb=`#version 300 es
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
`;function cb(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Tn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=sb(),d=(function(f){function g(){var p;ie(this,g);for(var v=arguments.length,y=new Array(v),m=0;m<v;m++)y[m]=arguments[m];return p=Se(this,g,[].concat(y)),M(p,"totalCount",0),M(p,"bufferCapacity",0),p}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:lb,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},
{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_padding",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(v,y){var m=this.floats,b=this.ints,x=v*this.STRIDE;m[x++]=y.nodeIndex,b[x++]=y.id,m[x++]=y.color,m[x++]=y.labelWidth,m[x++]=y.labelHeight,m[x++]=y.textHeight,m[x++]=y.positionMode,m[x++]=y.labelAngle,m[x++]=y.padding}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_labelMargin,g.labelMargin),m.uniform1f(
b.u_zoomLabelSizeRatio,1/c(v.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),m.uniform1f(b.u_pickingPadding,v.labelPickingPadding),m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,y){var m=y.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return M(d,"labelMargin",l),new d(e,t,n)}var kt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},za=2,Oa=1e20;function ub(e,t,n,a,r){var i=e+r*4,o=document.
createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(n," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function db(e,t,n,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(t),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(c),p=Math.ceil(d),v=Math.max(0,Math.min(o-n,Math.ceil(d)+Math.ceil(f))),y=Math.min(o-n,g+Math.ceil(u)),m=v+2*n,b=y+2*n,x=Math.max(m*b,0),T=new Uint8ClampedArray(x),S={data:T,width:m,height:b,glyphWidth:v,glyphHeight:y,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(v===0||y===0)return S;var k=e.gridInner,_=e.gridOuter;i.clearRect(n,n,v,y),i.fillText(t,n+p,n+g);var E=i.getImageData(n,n,v,y);_.fill(Oa,0,x),k.fill(0,0,x);
for(var w=0;w<y;w++)for(var C=0;C<v;C++){var P=E.data[4*(w*v+C)+3]/255;if(P!==0){var A=(w+n)*m+C+n;if(P===1)_[A]=0,k[A]=Oa;else{var D=.5-P;_[A]=D>0?D*D:0,k[A]=D<0?D*D:0}}}Ou(_,0,0,m,b,m,e.f,e.v,e.z),Ou(k,n,n,v,y,m,e.f,e.v,e.z);for(var L=0;L<x;L++){var I=Math.sqrt(_[L])-Math.sqrt(k[L]);T[L]=Math.round(255-255*(I/a+r))}return S}function Ou(e,t,n,a,r,i,o,s,l){for(var c=t;c<t+a;c++)Bu(e,n*i+c,i,r,o,s,l);for(var u=n;u<n+r;u++)Bu(e,u*i+t,1,a,o,s,l)}function Bu(e,t,n,a,r,i,o){i[0]=0,o[0]=-Oa,o[1]=Oa,r[0]=e[t];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[t+s*n];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=Oa}for(var f=0,g=0;f<a;f++){for(;o[g+1]<f;)g++;var p=i[g],v=f-p;e[t+f*n]=r[p]+v*v}}var xn=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return ie(this,t),n=Se(this,t),M(n,"fonts",new Map),M(n,"textures",[]),M(n,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),M(n,"pendingGlyphs",[]),M(n,"debounceTimer",null),
n.options=H(H({},kt),a),n.canvas=document.createElement("canvas"),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n.ctx=n.canvas.getContext("2d",{willReadFrequently:!0}),n.measureCanvas=document.createElement("canvas"),n.measureCtx=n.measureCanvas.getContext("2d"),n.textures.push(n.ctx.getImageData(0,0,1,1)),n}return Te(t,e),oe(t,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=ub(this.options.fontSize,a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.
push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),
this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),v=db(g.generator,p,i,o,s),y=v.width,m=v.height;this.cursor.x+y+za>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+za,this.cursor.rowHeight=0),this.cursor.y+m+za>r&&(this.finalizeCurrentTexture(),this.cursor={
x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=v.data,x=new Uint8ClampedArray(y*m*4),T=0;T<b.length;T++){var S=T*4;x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=b[T]}var k=new ImageData(x,y,m);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var _={charCode:f,width:v.glyphWidth,height:v.glyphHeight,bearingX:-v.glyphLeft-i,bearingY:v.glyphTop+i,advance:v.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:y,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,_),this.cursor.x+=y+za,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+
za),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(Hu.EventEmitter);M(xn,"ATLAS_UPDATED_EVENT","atlasUpdated");var hb=kt.fontSize;function md(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(hb),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(wt,`
`).concat(Qt,`
`).concat(kn,`
`).concat(ms,`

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
`);return t}function yd(){var e=`#version 300 es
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
`;return e}function vd(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function bd(){return{vertexShader:md(),fragmentShader:yd(),uniforms:vd()}}function xd(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Tn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=bd(),d=(function(f){function g(p,v,y){var m,b,x,T;if(ie(this,g),T=Se(this,g,[p,v,y]),M(T,"atlasTexture",null),M(T,"atlasNeedsUpdate",!1),M(T,"labelGlyphCache",new Map),T.atlasFontSize=kt.fontSize*Fa(),T.atlasManager=new xn({fontSize:T.atlasFontSize}),T.gamma=.025,T.sdfBuffer=kt.cutoff,T.atlasTexture=p.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,T.atlasTexture),
p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),T.atlasManager.on(xn.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var S={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(S),T}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_charOffset",size:2,type:y},{name:"a_charSize",size:2,type:y},{name:"a\
_texCoords",size:4,type:y},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_verticalCenter",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_labelAngle",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(v,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(v);return}var m=y.text,b=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b);var x=[],T=[],S=0,k=0,_=0,E=U(m),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=C.codePointAt(0);if(P===void 0){x.push(void 0),T.push(S);continue}var A=this.atlasManager.getGlyph(P,b);x.push(A),T.push(S),A&&(S+=A.advance,k=Math.max(k,A.bearingY),_=Math.max(_,A.atlasHeight-A.bearingY))}}catch(D){E.e(D)}finally{E.f()}this.labelGlyphCache.set(v,{glyphs:x,xOffsets:T,totalWidth:S,
totalHeight:k+_,verticalCenterOffset:(k-_)/2})}},{key:"processCharacter",value:function(v,y,m,b){var x=this.floats,T=this.STRIDE,S=v*T,k=this.labelGlyphCache.get(y.parentKey);if(!k||!k.glyphs[b]){for(var _=0;_<T;_++)x[S+_]=0;return}var E=k.glyphs[b],w=k.xOffsets[b],C=y.size/this.atlasFontSize,P=Xe(y.color),A=S;x[A++]=y.nodeIndex,x[A++]=(w+E.bearingX)*C,x[A++]=-E.bearingY*C,x[A++]=E.atlasWidth*C,x[A++]=E.atlasHeight*C,x[A++]=E.atlasX,x[A++]=E.atlasY,x[A++]=E.atlasWidth,x[A++]=E.atlasHeight,x[A++]=P,x[A++]=y.margin,x[A++]=Sn[y.position],x[A++]=k.totalWidth*C,x[A++]=y.size,x[A++]=k.verticalCenterOffset*C,x[A++]=k.totalHeight*C,x[A++]=y.labelAngle}},{key:"processLabel",value:function(v,y,m){return this.prepareLabelGlyphs(v,m),Pe(g,"processLabel",this,3)([v,y,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var v=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var m=y[0];v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.texImage2D(v.TEXTURE_2D,
0,v.RGBA,m.width,m.height,0,v.RGBA,v.UNSIGNED_BYTE,m.data),v.bindTexture(v.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?m.uniform2f(b.u_atlasSize,x[0].width,x[0].height):m.uniform2f(b.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),m.uniform1f(b.u_gamma,this.gamma),
m.uniform1f(b.u_sdfBuffer,this.sdfBuffer),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(v.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping)}},{key:"renderProgram",value:function(v,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Pe(g,"renderProgram",this,3)([v,y])}},{key:"registerFont",value:function(v){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:v,weight:y,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(v,y,m){var b=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,T=0,S=0,k=U(v),_;try{for(k.s();!(_=k.n()).done;){var E=_.value,w=E.codePointAt(0);if(w!==void 0){
var C=this.atlasManager.getGlyph(w,b);C&&(x+=C.advance,T=Math.max(T,C.bearingY),S=Math.max(S,C.atlasHeight-C.bearingY))}}}catch(A){k.e(A)}finally{k.f()}var P=y/this.atlasFontSize;return{width:x*P,height:y,textHeight:(T+S)*P}}},{key:"ensureGlyphsReady",value:function(v,y){var m=y||this.defaultFontKey,b=U(v),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;this.atlasManager.ensureGlyphs(T,m)}}catch(S){b.e(S)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var v=this.normalProgram.gl;this.atlasTexture&&(v.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(g,"kill",this,3)([])}}])})(bs);return M(d,"labelMargin",l),M(d,"zoomToLabelSizeRatioFunction",c),new d(e,t,n)}var fb=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function gb(e,t,n){var a=vi(e),r=ta(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=ad(e,n),o=i.code,s=i.multiShape,l=aa(e,t),c=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=Qn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,g=`#version 300 es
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

`).concat(wt,`
`).concat(Qt,`
`).concat(a,`
`).concat(o,`
`).concat(ms,`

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
`);return g}var xs=(function(){function e(t,n){ie(this,e),M(this,"uniformLocations",{});var a=n.shapes,r=n.layers,i=n.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=ta(a),this.hasAttributeData=Object.keys(aa(a,r).offsets).length>0,this.vertexShader=pi(t,gb(a,r,i)),this.fragmentShader=mi(t,fb),this.program=yi(t,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(J(this.shapeUniforms.map(function(m){return m.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=t.getUniformLocation(this.program,c)}}catch(m){s.e(m)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.
buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var g=se(f.value,2),p=g[0],v=g[1],y=t.getAttribLocation(this.program,p);y>=0&&(t.enableVertexAttribArray(y),t.vertexAttribPointer(y,1,t.FLOAT,!1,u,v))}}catch(m){d.e(m)}finally{d.f()}t.bindVertexArray(null)}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,n.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Zt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Zt),l.u_layerAttributeTextureWidth&&
s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;vs(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteBuffer(this.buffer),n.deleteVertexArray(this.vao)}}])})();M(xs,"FLOATS_PER_POINT",3);function Ss(e,t,n,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(_,E){var w=qu(_);E===0&&(d=w),c[_.name]=E,u[E]=ea(w)});var f=J(a.layers),g=hs({shapes:l,layers:f,
shapeGlobalIds:l.length>1?u:void 0,antialias:r}),p=xd(e,null,n,{label:s}),v=pd(e,null,n,{shapes:l,layers:f,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?u:void 0}),y=cb(e,t,n,{label:s}),m=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?ob(e,null,n,{label:s}):null,b=new xs(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),x=wi(l,f),T=st(x),S=(i=(function(_){function E(w,C,P){var A;ie(this,E),A=Se(this,E,[w,C,P]),M(A,"layerLifecycles",new Map),M(A,"layersNeedingRegeneration",new Set),M(A,"attrDescriptors",[]),A._pickingBuffer=C;var D=S.layerTextures.get(w);D||(D=new Si(w,T),S.layerTextures.set(w,D)),A.layerAttributeTexture=D;var L=S.textureRefCounts.get(w)||0;S.textureRefCounts.set(w,L+1),A.packedAttributeData=new Float32Array(T.floatsPerItem),f.forEach(function(O,F){if(O.lifecycle){var z={gl:w,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(K){return w.getUniformLocation(A.normalProgram.
program,K)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(F)},requestRefresh:function(){P.refresh()}},G=O.lifecycle(z);A.layerLifecycles.set(F,G)}}),A.layerLifecycles.forEach(function(O){var F;(F=O.init)===null||F===void 0||F.call(O)});var I=new Map;return A.layerLifecycles.forEach(function(O,F){O.getAttributeData&&I.set(F,O)}),A.attrDescriptors=Ti(x,T,I),A}return Te(E,_),oe(E,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,P=C.FLOAT,A=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:A,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(F,z){if(C.layersNeedingRegeneration.has(z)){var G=C.layerLifecycles.get(z);if(G!=null&&G.regenerate){var W=G.regenerate();return H(
H({},W),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),g=hs({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,A=this.normalProgram,D=A.program,L=A.buffer,I=A.vertexShader,O=A.fragmentShader;P.deleteProgram(D),P.deleteBuffer(L),P.deleteShader(I),P.deleteShader(O),this.normalProgram=this.getProgramInfo("normal",P,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(C,P,A,D){var L=P*this.STRIDE;if(A.visibility==="hidden"){for(var I=L+this.STRIDE;L<I;L++)this.floats[L]=0;this.floats[P*this.STRIDE]=rd;return}this.processVisibleItem(mn(C),L,A,D)}},{key:"processVisibleItem",value:function(C,P,A,D){var L,I=this.floats,O=this.ints;if(I[P++]=D,O[P++]=C,I[P++]=(L=A.opacity)!==null&&L!==void 0?
L:1,T.floatsPerItem!==0){var F=this.packedAttributeData;ki(this.attrDescriptors,A,F,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(D,F)}}},{key:"setUniforms",value:function(C,P){var A=this,D=P.gl,L=P.uniformLocations;L.u_matrix&&D.uniformMatrix3fv(L.u_matrix,!1,C.matrix),L.u_sizeRatio&&D.uniform1f(L.u_sizeRatio,C.sizeRatio),L.u_correctionRatio&&D.uniform1f(L.u_correctionRatio,C.correctionRatio),L.u_pickingPadding&&D.uniform1f(L.u_pickingPadding,C.nodePickingPadding),L.u_cameraAngle&&D.uniform1f(L.u_cameraAngle,C.cameraAngle),L.u_nodeDataTexture&&D.uniform1i(L.u_nodeDataTexture,C.nodeDataTextureUnit),L.u_nodeDataTextureWidth&&D.uniform1i(L.u_nodeDataTextureWidth,C.nodeDataTextureWidth),L.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Zt),D.uniform1i(L.u_layerAttributeTexture,Zt)),L.u_layerAttributeTextureWidth&&D.uniform1i(L.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),L.u_layerAttributeTexelsPerNode&&D.uniform1i(
L.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})}),f.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})})}},{key:"render",value:function(C,P,A){this.maybeRegenerateShaders(),Pe(E,"render",this,3)([C,P,A])}},{key:"renderProgram",value:function(C,P){var A=P.gl,D=P.program;A.useProgram(D),P===this.normalProgram&&this.layerLifecycles.forEach(function(L){var I;(I=L.beforeRender)===null||I===void 0||I.call(L)}),Pe(E,"renderProgram",this,3)([C,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var D;(D=A.kill)===null||D===void 0||D.call(A)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,P=(S.textureRefCounts.get(C)||1)-1;P<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(C),S.textureRefCounts.delete(C)):S.textureRefCounts.set(C,P),Pe(E,"kill",this,3)([])}}])})(en),M(i,"layerTextures",new WeakMap),M(i,"textureRefCou\
nts",new WeakMap),i),k=new S(e,null,n);return{nodeProgram:k,labelProgram:p,backdropProgram:v,labelBackgroundProgram:y,attachmentProgram:m,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Jt=6;function Ha(e){var t=e.offsets,n=e.specs,a=e.floatsPerItem,r=Object.keys(t);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(g){var p=n[g].size===1?"float":"vec".concat(n[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),c=s.map(function(g){return"in ".concat(g)}).join(`
`),u=Qn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function pb(e){return`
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
`)}function mb(e){return`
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
`)}function Sd(e){return`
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
`)}function Ts(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function yb(e){return`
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
`)}function vb(e){return`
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
`)}function bb(e){return`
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
`)}function xb(e){return`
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
`)}function ui(e,t){var n=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return n.test(e)}function Td(e,t){var n=[];return ui(t,"path_".concat(e,"_length"))||n.push(yb(e)),ui(t,"path_".concat(e,"_closest_t"))||n.push(vb(e)),ui(t,"path_".concat(e,"_distance"))||n.push(bb(e)),ui(t,"path_".concat(e,"_t_at_distance"))||n.push(xb(e)),n.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(n.join(`
`)):""}function kd(e){var t,n,a,r=e.paths,i=e.layers,o=(t=e.extremities)!==null&&t!==void 0?t:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(n=e.defaultHead)!==null&&n!==void 0?n:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var wd=WebGL2RenderingContext,Ba=wd.FLOAT,$u=wd.UNSIGNED_BYTE;function Sb(e,t,n){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(
function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function ks(e){var t=new Set,n=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t.has(i.name)||(t.add(i.name),n.push("// Path: ".concat(i.name)),n.push(i.glsl),n.push(Sd(i.name)),n.push(Td(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return n.join(`

`)}function Tb(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push("// Extremity: ".concat(r.name)),t.push(r.glsl)}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}var kb=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function wb(e,t){var n=t.queryName,a=t.pathFunc,r=t.returnType,i=t.params,o=t.args;if(e.length===1)return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function ws(e){return kb.map(function(t){return wb(e,t)}).join(`

`)}function _b(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(n,a){return"    case ".concat(a,": return extremity_").concat(n.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Eb(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push(pb(r.name)),t.push(mb(r.name))}}catch(s){n.e(s)}finally{n.f()}if(e.length===1)t.push(`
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

`)}function Ab(e,t,n,a,r){var i=st([].concat(J(e),J(n))),o=Ha(i),s=aa(a,r),l=Object.keys(s.offsets),c=function(_){var E=s.specs[_].size;return E===1?"float":"vec".concat(E)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=Qn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Qn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
`),p=l.map(function(k){return"  g_".concat(k," = v_source_").concat(k,";")}).join(`
`),v=l.map(function(k){return"  g_".concat(k," = v_target_").concat(k,";")}).join(`
`),y=new Set,m=[],b=function(_){y.has(_.name)||(y.add(_.name),m.push("uniform ".concat(_.type," ").concat(_.name,";")))};e.forEach(function(k){return k.uniforms.forEach(b)}),t.forEach(function(k){return k.uniforms.forEach(b)});var x=t.map(function(k){return le(k.widthFactor)}).join(", "),T=Math.max.apply(Math,J(e.map(function(k){return k.minBodyLengthRatio||0}))),S=`#version 300 es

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
`).concat(m.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(u,`
`).concat(g,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(wt,`
`).concat(Qt,`

// Shape SDFs for node boundary clamping
`).concat(Xu(),`
`).concat(Yu(new Set(l)),`

// Path functions
`).concat(ks(e),`
`).concat(ws(e),`
`).concat(Eb(e),`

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
  float minBodyLengthRatio = `).concat(le(T),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(p,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(v,`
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
`).concat(p,`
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
`).concat(v,`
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
`);return S}var di=0,Wu=1,hi=2;function Cb(e,t,n){var a=[];n&&(a.push([di,0,-1],[di,0,1]),a.push([di,1,-1],[di,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([Wu,i,-1],[Wu,i,1])}return t&&(a.push([hi,0,-1],[hi,0,1]),a.push([hi,1,-1],[hi,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Ba},{name:"a_zoneT",size:1,type:Ba},{name:"a_side",size:1,type:Ba}],verticesPerEdge:a.length}}function Rb(e,t,n,a){var r=st([].concat(J(e),J(n))),i=Ha(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(y){return y.uniforms.forEach(c)}),t.forEach(function(y){return y.uniforms.forEach(c)}),n.forEach(function(y){return y.uniforms.forEach(c)});var u=a.map(function(y){var m=y.size===1?"float":"vec".concat(y.size);return"in ".concat(m," ").concat(
y.name,";")}).join(`
`),d=t.map(function(y){return le(y.widthFactor)}).join(", "),f=Math.max.apply(Math,J(e.map(function(y){return y.minBodyLengthRatio||0}))),g=n.some(function(y){return y.needsNodeColors}),p=e.some(function(y){return y.needsNodeSize}),v=`#version 300 es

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
`).concat(p?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(g?`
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
`).concat(ks(e),`

// Path selector functions
`).concat(ws(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(wt,`
`).concat(g?nd:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(kn,`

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
`).concat(p?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(g?`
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
`);return v}function Lb(e,t,n,a){var r=st([].concat(J(e),J(n))),i=Ha(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)});var u=t.map(function(m){var b;return le((b=m.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,T;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):le((x=(T=t[0])===null||T===void 0?void 0:T.baseRatio)!==null&&x!==void 0?x:.5)},f=t.some(function(m){return mt(m.length)?!0:m.length>0}),g=n.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),v=n.map(function(m,b){return"  // Layer ".concat(b+1,": ").concat(m.name,`
  color = blendOver(color, layer_`).concat(m.name,"(context));")}).join(`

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
`.concat(p?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(g?`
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
`).concat(ks(e),`

// Path selector functions
`).concat(ws(e),`

// All extremity functions
`).concat(Tb(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(_b(t),`

// Layer functions
`).concat(n.map(function(m){return m.glsl}).join(`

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
`).concat(e.every(function(m){return m.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:e.every(function(m){return!m.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(e.filter(function(m){return m.linearParameterization}).map(function(m){return"v_pathId == ".concat(e.indexOf(m))}).join(" || "),`) {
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

`).concat(v,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return y}function Db(e,t,n){var a=mt(t.length)?!0:t.length>0,r=mt(n.length)?!0:n.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Cb(e.segments,a,r)}function fs(e){var t,n=kd(e),a=n.paths,r=n.extremities,i=n.layers,o=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=U(r),p;try{for(g.s();!(p=g.n()).done;){var v=p.value,y=U(r),m;try{for(y.s();!(m=y.n()).done;){var b=m.value,x="".concat(f.name,":").concat(v.name,":").concat(b.name),T=Db(f,v,b);s.set(x,T.verticesPerEdge),l.set(x,T.data);var S=U(T.attributes),k;try{for(S.s();!(k=S.n()).done;){var _=k.value;c.has(_.name)||c.set(_.name,_)}}catch(Q){S.e(Q)}finally{S.f()}}}catch(Q){y.e(Q)}finally{y.f()}}}catch(Q){g.e(Q)}finally{g.f()}}}catch(Q){u.e(Q)}finally{u.f()}var E=Array.from(c.values()),w={};E.forEach(function(Q,ne){w[Q.name]=ne});var C=0,P="",A=U(s),D;try{for(A.
s();!(D=A.n()).done;){var L=se(D.value,2),I=L[0],O=L[1];O>C&&(C=O,P=I)}}catch(Q){A.e(Q)}finally{A.f()}var F=l.get(P)||[],z=P.split(":"),G=se(z,1),W=G[0],K=a.find(function(Q){return Q.name===W}),V=[];K!=null&&K.generateConstantData?V=K.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=F.map(function(Q){var ne=new Array(E.length).fill(0);return V.forEach(function(gt,He){var Nt=w[gt.name];Nt!==void 0&&He<Q.length&&(ne[Nt]=Q[He])}),ne});return{vertexShader:Rb(a,r,i,E),fragmentShader:Lb(a,r,i,o),uniforms:Sb(a,r,i),attributes:Mb(),verticesPerEdge:C,constantData:ae,constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Mb(e,t,n){return[{name:"a_edgeIndex",size:1,type:Ba},{name:"a_color",size:4,type:$u,normalized:!0},{name:"a_id",size:4,type:$u,normalized:!0},{name:"a_opacity",size:1,type:Ba}]}var Pb=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,_d=(function(){function e(t,n){ie(this,e),M(this,"uniformLocations",{});var a=n.paths,r=n.extremities,i=n.layers,o=n.nodeShapes,s=n.nodeLayers;this.gl=t,this.hasAttributeData=st([].concat(J(a),J(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(aa(o,s).offsets).length>0,this.vertexShader=pi(t,Ab(a,r,i,o,s)),this.fragmentShader=mi(t,Pb),this.program=yi(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(J(a),J(r));c<u.length;c++){var d=u[c],f=U(d.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(x){f.e(x)}finally{f.f()}}var v=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerN\
ode","u_frameTextureWidth","u_frameTextureHeight"].concat(J(this.customUniforms.map(function(x){return x.name}))),y=U(v),m;try{for(y.s();!(m=y.n()).done;){var b=m.value;this.uniformLocations[b]=t.getUniformLocation(this.program,b)}}catch(x){y.e(x)}finally{y.f()}this.vao=t.createVertexArray()}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,n.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,n.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,n.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,n.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,n.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,
n.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Jt),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Jt),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Zt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Zt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;vs(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.
drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteVertexArray(this.vao)}}])})();function Ga(e,t,n,a,r,i){if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
  }
}`)}var Ib=`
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
`;function Nb(e,t){var n=le(e),a=le(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(n,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(n,") / (").concat(a," - ").concat(n,`);
  return 1.0;
}
`)}var Fb=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,zb=`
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
`;function Ed(e){var t=e.paths,n=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=t.some(function(s){return s.hasSharpCorners}),i=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Sd(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Td(s.name,s.glsl),`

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

`.concat(wt,`
`).concat(kn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Ga(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ga(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ga(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ga(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Ga(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Ib,`
`).concat(Nb(n,a),`
`).concat(Fb,`
`).concat(zb,`
`)}var Gb=kt.fontSize,Ob=new Map,Ad=24,Uu=(Ad+1)*2;function Bb(e){var t=e.paths,n=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=n==="scaled",c=Xt(),u=st([].concat(J(t),[c])),d=Ha(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(Gb),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(r),`;
const int RIBBON_SEGMENTS = `).concat(Ad,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Ed({paths:t,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return f}var $b=`#version 300 es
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
`;function Cd(e,t,n,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Xt(),l=st([].concat(J(i),[s])),c=Ti([].concat(J(i),[s]),l),u=Bb(r),d=(function(f){function g(p,v,y){var m;return ie(this,g),m=Se(this,g,[p,v,y]),M(m,"totalCount",0),M(m,"bufferCapacity",0),M(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new Si(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){for(var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP,x=[],T=0;T<Uu;T++)x.push([T]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeT\
exture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Uu,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:$b,METHOD:b,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_totalTextWidth",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_margin",size:1,type:y},{name:"a_padding",size:1,type:y},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:y}],CONSTANT_DATA:x}}},{key:"processEdgeLabelBackground",value:function(v,y,m){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(y);var x=this.packedAttributeData;ki(c,m.edgeAttributes,x,"",Ob,0),this.edgeAttributeTexture.updateAllAttributes(y,x)}var T=this.floats,S=this.ints,k=v*this.STRIDE;T[k++]=m.edgeIndex,T[k++]=b,T[k++]=m.baseFontSize,T[k++]=m.totalTextWidth,T[k++]=m.positionMode,T[k++]=
m.margin,T[k++]=m.padding,T[k++]=m.color,S[k++]=m.id}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;if(m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width,v.height),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&m.uniform1i(b.u_edgeDataTexture,v.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&m.uniform1i(b.u_edgeDataTextureWidth,v.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&m.uniform1i(b.u_edgeFrameTexture,v.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(b.u_edgeFrameTextureWidth,v.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.
getSetting("zoomToSizeRatioFunction");m.uniform1f(b.u_zoomSizeRatio,1/x(v.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Jt),m.uniform1i(b.u_edgeAttributeTexture,Jt),m.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(v,y){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Pe(g,"renderProgram",this,3)([v,y])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(v,y){var m=y.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*
1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return new d(e,t,n)}function Rd(e){var t,n,a,r,i,o;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(n=e.tailLengthRatio)!==null&&n!==void 0?n:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Wb=kt.fontSize,Ub=17/64;function Hb(e){var t=e.paths,n=e.hasBorder,a=n===void 0?!1:n,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=i==="scaled",g=t.some(function(b){return b.hasSharpCorners}),p=Xt(),v=st([].concat(J(t),[p])),y=Ha(v),m=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(Wb),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(Ub),`;  // Baseline to visual center ratio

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
`).concat(Ed({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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

    `).concat(g?`// -----------------------------------------------------------------------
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

      `).concat(g?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(g?`// Check for concave corner crossings and add skip distance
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

        `).concat(g?`if (accumDist + segDist >= effectiveTargetDist) {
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
`);return m}function jb(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,n=t===void 0?!1:t,a=`#version 300 es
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
`);return a}function Vb(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];n==="scaled"&&a.push("u_zoomSizeRatio"),t&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){r.e(u)}finally{r.f()}return a}function Ld(e){var t=e.hasBorder,n=t===void 0?!1:t,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:Hb(e),fragmentShader:jb({hasBorder:n}),uniforms:Vb(
e.paths,n,r)}}var qb=new Map;function Kb(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Dd(e,t,n,a){var r=a.color,i=a.margin,o=a.textBorder,s=Rd(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=Ld({paths:l,hasBorder:g,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),v=(function(y){function m(b,x,T){var S;ie(this,m),S=Se(this,m,[b,x,T]),M(S,"atlasTexture",null),M(S,"atlasNeedsUpdate",!1),M(S,"refreshTimeout",null),M(S,"labelGlyphCache",new Map),M(S,"edgeAttributeTexture",null);var k=Xt();if(S.attributeLayout=st([].concat(J(l),[k])),S.attrDescriptors=Ti([].concat(J(l),[k]),S.attributeLayout),S.edgeAttributeTexture=new Si(b,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new xn,S.gamma=.025,S.sdfBuffer=kt.cutoff,S.atlasTexture=b.createTexture(),!S.atlasTexture)throw new Error(
"EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,S.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),S.atlasManager.on(xn.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var _={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(_),S}return Te(m,y),oe(m,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,T=x.FLOAT,S=x.UNSIGNED_BYTE,k=x.TRIANGLE_STRIP,_=new Set,E=[],w=U(l),C;try{for(w.s();!(C=w.n()).done;){var P=C.value,A=U(P.attributes),D;try{for(A.s();!(D=A.n()).done;){var L=D.value,I=L.name.startsWith("\
a_")?L.name:"a_".concat(L.name);_.has(I)||(_.add(I),E.push({name:I,size:L.size,type:L.type}))}}catch(O){A.e(O)}finally{A.f()}}}catch(O){w.e(O)}finally{w.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:k,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:S,normalized:!0}].concat(J(g?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),J(E.filter(function(O){return!["a_curvature","curvature"].includes(O.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(x);return}var S=T.text,k=T.fontKey||this.defaultFontKey;this.atlasManager.
ensureGlyphs(S,k);var _=[],E=[],w=0,C=U(S),P;try{for(C.s();!(P=C.n()).done;){var A=P.value,D=A.codePointAt(0);if(D===void 0){_.push(void 0),E.push(w);continue}var L=this.atlasManager.getGlyph(D,k);_.push(L),E.push(w),L&&(w+=L.advance)}}catch(I){C.e(I)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:_,xOffsets:E,totalWidth:w})}},{key:"processCharacter",value:function(x,T,S,k){var _,E,w,C=this.floats,P=this.STRIDE,A=x*P,D=this.labelGlyphCache.get(T.parentKey);if(!D||!D.glyphs[k]){for(var L=0;L<P;L++)C[A+L]=0;return}var I=D.glyphs[k],O=D.xOffsets[k],F=m.labelColor,z=F&&re(F)==="object"&&"color"in F&&F.color?F.color:T.color,G=Xe(z),W=A;C[W++]=T.edgeIndex,C[W++]=(_=(E=this.edgeAttributeTexture)===null||E===void 0?void 0:E.getIndex(T.parentKey))!==null&&_!==void 0?_:0,C[W++]=T.size,C[W++]=O,C[W++]=I.advance,C[W++]=D.totalWidth,C[W++]=Kb(T.position),C[W++]=I.atlasWidth,C[W++]=I.atlasHeight,C[W++]=I.bearingX,C[W++]=-I.bearingY,C[W++]=I.atlasX,C[W++]=I.atlasY,C[W++]=I.atlasWidth,C[W++]=I.atlasHeight;
var K=(w=m.labelMargin)!==null&&w!==void 0?w:T.margin;if(C[W++]=K,C[W++]=0,C[W++]=G,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",C[W++]=Xe(V)}var ae=new Set,Q=U(l),ne;try{for(Q.s();!(ne=Q.n()).done;){var gt=ne.value,He=U(gt.attributes),Nt;try{for(He.s();!(Nt=He.n()).done;){var $n=Nt.value,Sa=$n.name.startsWith("a_")?$n.name.slice(2):$n.name;if(Sa!=="curvature"&&!ae.has(Sa)){ae.add(Sa);for(var Ta=0;Ta<$n.size;Ta++)C[W++]=0}}}catch(ka){He.e(ka)}finally{He.f()}}}catch(ka){Q.e(ka)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(x,T,S){if(this.prepareLabelGlyphs(x,S),this.edgeAttributeTexture&&!S.hidden&&S.text){this.edgeAttributeTexture.allocate(x);var k=this.packedAttributeData;ki(this.attrDescriptors,S.edgeAttributes,k,"",qb,0),this.edgeAttributeTexture.updateAllAttributes(x,k)}return Pe(m,"processLabel",this,3)([x,T,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,T=this.atlasManager.getTextures();
if(T.length!==0){var S=T[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,S.width,S.height,0,x.RGBA,x.UNSIGNED_BYTE,S.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,T){var S=T.gl,k=T.uniformLocations,_=this.atlasManager.getTextures(),E=_.length>0?[_[0].width,_[0].height]:[1,1];if(S.uniformMatrix3fv(k.u_matrix,!1,x.matrix),S.uniform1f(k.u_sizeRatio,x.sizeRatio),S.uniform1f(k.u_correctionRatio,x.correctionRatio),S.uniform1f(k.u_pixelRatio,x.pixelRatio),S.uniform1f(k.u_cameraAngle,x.cameraAngle),S.uniform1f(k.u_sdfBufferPixels,kt.buffer),S.uniform2f(k.u_resolution,x.width,x.height),S.uniform2f(k.u_atlasSize,E[0],E[1]),S.uniform1f(k.u_gamma,this.gamma),S.uniform1f(k.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&S.uniform1i(k.u_nodeDataTexture,x.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==
void 0&&S.uniform1i(k.u_nodeDataTextureWidth,x.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&S.uniform1i(k.u_edgeDataTexture,x.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&S.uniform1i(k.u_edgeDataTextureWidth,x.edgeDataTextureWidth),k.u_edgeFrameTexture!==void 0&&S.uniform1i(k.u_edgeFrameTexture,x.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(k.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),g&&o&&k.u_borderWidth!==void 0){var w=o.width/kt.buffer*this.sdfBuffer;S.uniform1f(k.u_borderWidth,w)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Jt),S.uniform1i(k.u_edgeAttributeTexture,Jt),S.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/C(x.zoomRatio);S.uniform1f(k.u_zoomSizeRatio,
P)}}},{key:"renderProgram",value:function(x,T){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Pe(m,"renderProgram",this,3)([x,T])}},{key:"registerFont",value:function(x){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:T,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,T){var S=T||this.defaultFontKey,k=U(x),_;try{for(k.s();!(_=k.n()).done;){var E=_.value;this.atlasManager.ensureGlyphs(E,S)}}catch(w){k.e(w)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,T){var S=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,_=U(x),E;try{for(_.
s();!(E=_.n()).done;){var w=E.value,C=w.codePointAt(0);if(C!==void 0){var P=this.atlasManager.getGlyph(C,S);P&&(k+=P.advance)}}}catch(A){_.e(A)}finally{_.f()}return k}},{key:"measureLabel",value:function(x,T,S){var k=this.measureLabelAtlasWidth(x,S),_=T/kt.fontSize;return{width:k*_,height:T,textHeight:T}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(m,"kill",this,3)([])}}])})(bs);return M(v,"labelColor",r),M(v,"labelMargin",i),new v(e,t,n)}function Xb(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function _s(e,t,n,a,r,i,o){var s,l,c=kd(a),u=c.paths,d=c.layers,f=c.defaultHead,g=c.defaultTail,p=[Xb()].concat(J(c.extremities)),v={},y={};u.forEach(function(A,D){return v[A.name]=D}),p.forEach(function(A,D){return y[A.name]=D});var m=(s=y[f])!==null&&s!==void 0?s:0,b=(l=y[g])!==null&&l!==void 0?l:0,x=null,T=st([].concat(J(u),J(d))),S=(function(A){function D(L,I,O){var F;ie(this,D),x||(x=fs({paths:u,extremities:p,layers:d,antialias:r})),F=Se(this,D,[L,I,O]),M(F,"layerLifecycles",new Map),M(F,"needsShaderRegeneration",!1),M(F,"edgeAttributeTexture",null),M(F,"layout",T),M(F,"attrDescriptors",[]),M(F,"lifecycleIndexOffset",u.length),F._pickingBuffer=I,F.edgeAttributeTexture=new Si(L,F.layout),F.packedAttributeData=new Float32Array(F.layout.floatsPerItem),d.forEach(function(G,W){if(G.lifecycle){var K={gl:L,renderer:{refresh:function(){return O.refresh()}},getUniformLocation:function(ae){return L.getUniformLocation(
F.normalProgram.program,ae)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){O.refresh()}};F.layerLifecycles.set(W,G.lifecycle(K))}}),F.layerLifecycles.forEach(function(G){var W;return(W=G.init)===null||W===void 0?void 0:W.call(G)});var z=new Map;return F.layerLifecycles.forEach(function(G,W){G.getAttributeData&&z.set(u.length+W,G)}),F.attrDescriptors=Ti([].concat(J(u),J(d)),F.layout,z),F}return Te(D,A),oe(D,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,O,F){var z=I,G=0,W=m,K=b,V=O?z.selfLoopPath:F&&z.parallelPath?z.parallelPath:z.path;V&&v[V]!==void 0&&(G=v[V]),z.head&&z.head!=="none"&&y[z.head]!==void 0&&(W=y[z.head]),z.tail&&z.tail!=="none"&&y[z.tail]!==void 0&&(K=y[z.tail]);var ae=p[W],Q=p[K];return{pathId:G,headId:W,tailId:K,headLengthRatio:mt(ae.length)?0:ae.length,tailLengthRatio:mt(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,
O=I.TRIANGLE_STRIP,F=O,z=x;return{VERTICES:z.verticesPerEdge,VERTEX_SHADER_SOURCE:z.vertexShader,FRAGMENT_SHADER_SOURCE:z.fragmentShader,METHOD:F,UNIFORMS:z.uniforms,ATTRIBUTES:z.attributes,CONSTANT_ATTRIBUTES:z.constantAttributes,CONSTANT_DATA:z.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var O=d.map(function(ae,Q){var ne=I.layerLifecycles.get(Q);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=fs({paths:u,extremities:p,layers:O,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,z=this.normalProgram,G=z.program,W=z.buffer,K=z.vertexShader,V=z.fragmentShader;F.deleteProgram(G),F.deleteBuffer(W),F.deleteShader(K),F.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",F,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,O,F,z,G,W){var K=O*this.STRIDE;if(G.visibility==="hidden"||F.visibility==="hidden"||z.visibility===
"hidden"){for(var V=K+this.STRIDE;K<V;K++)this.floats[K]=0;this.floats[O*this.STRIDE]=rd;return}this.processVisibleItem(mn(I),K,F,z,G,W)}},{key:"processVisibleItem",value:function(I,O,F,z,G,W){var K,V=this.floats,ae=this.ints;V[O++]=W,V[O++]=Xe(G.color),ae[O++]=I,V[O++]=(K=G.opacity)!==null&&K!==void 0?K:1;var Q=this.packedAttributeData;ki(this.attrDescriptors,G,Q,G.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,Q)}},{key:"setUniforms",value:function(I,O){var F=this,z=O.gl,G=O.uniformLocations;G.u_matrix&&z.uniformMatrix3fv(G.u_matrix,!1,I.matrix),G.u_sizeRatio&&z.uniform1f(G.u_sizeRatio,I.sizeRatio),G.u_correctionRatio&&z.uniform1f(G.u_correctionRatio,I.correctionRatio),G.u_zoomRatio&&z.uniform1f(G.u_zoomRatio,I.zoomRatio),G.u_pixelRatio&&z.uniform1f(G.u_pixelRatio,I.pixelRatio),G.u_cameraAngle&&z.uniform1f(G.u_cameraAngle,I.cameraAngle),G.u_feather&&z.uniform1f(G.u_feather,I.antiAliasingFeather),G.u_minEdgeThickness&&z.uniform1f(
G.u_minEdgeThickness,I.minEdgeThickness),G.u_pickingPadding&&z.uniform1f(G.u_pickingPadding,I.edgePickingPadding),G.u_nodeDataTexture&&z.uniform1i(G.u_nodeDataTexture,I.nodeDataTextureUnit),G.u_nodeDataTextureWidth&&z.uniform1i(G.u_nodeDataTextureWidth,I.nodeDataTextureWidth),G.u_edgeDataTexture&&z.uniform1i(G.u_edgeDataTexture,I.edgeDataTextureUnit),G.u_edgeDataTextureWidth&&z.uniform1i(G.u_edgeDataTextureWidth,I.edgeDataTextureWidth),G.u_edgeFrameTexture&&z.uniform1i(G.u_edgeFrameTexture,I.edgeFrameTextureUnit),G.u_edgeFrameTextureWidth&&z.uniform1i(G.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Jt),G.u_edgeAttributeTexture&&z.uniform1i(G.u_edgeAttributeTexture,Jt),G.u_edgeAttributeTextureWidth&&z.uniform1i(G.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),G.u_edgeAttributeTexelsPerEdge&&z.uniform1i(G.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));
var W=new Set;u.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),F.setTypedUniform(V,O))})}),p.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),F.setTypedUniform(V,O))})}),d.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),F.setTypedUniform(V,O))})})}},{key:"render",value:function(I,O,F){this.maybeRegenerateShaders(),Pe(D,"render",this,3)([I,O,F])}},{key:"renderProgram",value:function(I,O){this.layerLifecycles.forEach(function(F){var z;return(z=F.beforeRender)===null||z===void 0?void 0:z.call(F)}),Pe(D,"renderProgram",this,3)([I,O])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var O;return(O=I.kill)===null||O===void 0?void 0:O.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),
Pe(D,"kill",this,3)([])}}])})(en),k=p[m],_=p[b],E=H({paths:u,headLengthRatio:mt(k.length)?0:k.length,tailLengthRatio:mt(_.length)?0:_.length},a.label),w=Rd(E),C=function(){return{labelProgram:Dd(e,null,n,E),labelBackgroundProgram:Cd(e,t,n,{shaderConfig:w})}},P=new _d(e,{paths:u,extremities:p,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new S(e,null,n),createLabelPrograms:C,framePass:P}}function Yb(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function Zb(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Jb(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function Qb(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function e0(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function t0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function n0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function a0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function r0(e){if(Yb(e))return e;if(t0(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function i0(e){if(Zb(e))return e;if(mu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid nod\
e layer specification: ".concat(JSON.stringify(e)))}function o0(e){if(Jb(e))return e;if(n0(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function s0(e){if(e0(e))return e;if(yu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function l0(e){if(Qb(e))return e;if(a0(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function Md(e){var t,n,a=(t=e?.shapes)!==null&&t!==void 0?t:Na.shapes,r=(n=e?.layers)!==null&&n!==void 0?n:Na.layers,i=a.map(r0),o=r.map(i0);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function c0(e){
var t,n,a,r=(t=e?.paths)!==null&&t!==void 0?t:Xn.paths,i=(n=e?.extremities)!==null&&n!==void 0?n:Xn.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:Xn.layers,s=r.map(o0),l=i.map(l0).filter(function(u){return u!==null}),c=o.map(s0);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:c}}function Pd(e,t){var n={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(n,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(n,t||{}),n}function Id(e,t,n,a,r){var i=Md(a),o=i.shapes,s=i.layers,l=Pd(o,a?.variables),c=Ss(e,t,n,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return H(H({},c),{},{variables:l})}function Nd(e,t,n,a,r,i){var o=c0(a),s=o.paths,l=o.extremities,c=o.layers,u=Md(i),d=u.shapes,f=u.layers,g=Pd(s,a?.variables),p=_s(e,t,n,{paths:s,extremities:l,layers:c,
defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,f);return H(H({},p),{},{variables:g,paths:s})}var u0=2;function Fd(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:u0,r=t.canvas,i=r.width,o=r.height,s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=[],g=U(e),p;try{for(g.s();!(p=g.n()).done;){var v=p.value,y=v.width+a,m=v.height+a;if(y>i||m>o||s+y>i&&l+c+m>o){f.push(v);continue}s+y>i&&(u=Math.max(u,s),s=0,l+=c,c=m),v.draw(t,s,l),d[v.key]={x:s,y:l,width:v.width,height:v.height},s+=y,c=Math.max(c,m)}}catch(b){g.e(b)}finally{g.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function Ye(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Ye=function(i,o,s,l){function c(u,d){Ye(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Ye(e,t,n,a)}function Ze(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(g,p,v,y){var m=p&&p.prototype instanceof s?p:s,b=Object.create(m.prototype);return Ye(b,"_invoke",(function(x,T,S){var k,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(L,I){return k=L,_=0,E=e,A.n=I,o}};function D(L,I){for(_=L,E=I,t=0;!P&&w&&!O&&t<C.length;t++){var O,F=C[t],z=A.p,G=F[2];L>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=L<2&&z<F[1])?(_=0,A.v=I,A.n=F[1]):z<G&&(O=L<3||F[0]>I||I>G)&&(F[4]=L,F[5]=I,A.n=G,_=0))}if(O||L>1)return o;throw P=!0,I}return function(L,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(
I,O),_=I,E=O;(t=_<2?e:E)||!P;){k||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,k){if(_||(L="next"),t=k[L]){if(!(t=t.call(k,E)))throw TypeError("iterator result is not an object");if(!t.done)return t;E=t.value,_<2&&(_=0)}else _===1&&(t=k.return)&&t.call(k),_<2&&(E=TypeError("The iterator does not provide a '"+L+"' method"),_=1);k=e}else if((t=(P=A.n<0)?E:x.call(T,A))!==o)break}catch(F){k=e,_=1,E=F}finally{w=1}}return{value:t,done:P}}})(g,v,y),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(Ye(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Ye(g,r,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Ye(d,"constructor",c),Ye(c,"constructor",l),l.displayName="GeneratorFunction",Ye(c,r,"GeneratorFunction"),Ye(d),Ye(d,r,"Generator"),Ye(d,a,function(){return this}),Ye(d,"toString",function(){
return"[object Generator]"}),(Ze=function(){return{w:i,m:f}})()}function zd(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function ia(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){zd(i,a,r,o,s,"next",l)}function s(l){zd(i,a,r,o,s,"throw",l)}o(void 0)})}}var _i=new Map,Gd=!1;function d0(e){return new Promise(function(t,n){var a=new FileReader;a.onload=function(){return t(a.result)},a.onerror=n,a.readAsDataURL(e)})}function h0(e){if(!_i.has(e)){var t=fetch(e).then(function(n){return n.blob()}).then(d0).catch(function(){return _i.delete(e),null});_i.set(e,t)}return _i.get(e)}function f0(e){return Es.apply(this,arguments)}function Es(){return Es=ia(Ze().m(function e(t){var n,a,r;return Ze().w(function(i){for(;;)switch(i.n){case 0:return n=document.createElement("div"),n.innerHTML=t,a=Array.from(n.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute(
"src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=ia(Ze().m(function s(l){var c;return Ze().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,h0(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute("src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,n.innerHTML)}},e)})),Es.apply(this,arguments)}function Od(e){return As.apply(this,arguments)}function As(){return As=ia(Ze().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,g,p,v=arguments;return Ze().w(function(y){for(;;)switch(y.n){case 0:if(n=v.length>1&&v[1]!==void 0?v[1]:1,a=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){y.n=1;break}return y.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),
!(!(s>0)||!(l>0))){y.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),y.a(2,null);case 2:return d=Math.ceil(s*n),f=Math.ceil(l*n),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),y.a(2,new Promise(function(m){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=f,x.getContext("2d").drawImage(b,0,0,d,f),URL.revokeObjectURL(p);try{x.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){Gd||(Gd=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw T}m(x)},b.onerror=function(){URL.revokeObjectURL(p),m(null)},b.src=p}))}},e)})),As.apply(this,arguments)}function g0(e,t){var n=document.createElement("div");n.style.cssText=
"position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",n.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(n);var a=n.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(n),{width:Math.ceil(r),height:Math.ceil(i)}}function p0(e,t,n,a){return Cs.apply(this,arguments)}function Cs(){return Cs=ia(Ze().m(function e(t,n,a,r){var i,o,s,l,c,u,d,f,g=arguments;return Ze().w(function(p){for(;;)switch(p.n){case 0:return i=g.length>4&&g[4]!==void 0?g[4]:1,o=t instanceof HTMLElement?t.outerHTML:t,p.n=1,f0(o);case 1:return s=p.v,(a==null||r==null)&&(l=g0(s,n),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=n?"<style>".concat(n,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;pa\
dding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,Od(f,1))}},e)})),Cs.apply(this,arguments)}function m0(e){return Rs.apply(this,arguments)}function Rs(){return Rs=ia(Ze().m(function e(t){var n,a=arguments,r;return Ze().w(function(i){for(;;)switch(i.n){case 0:n=a.length>1&&a[1]!==void 0?a[1]:1,r=t.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,t.canvas);case 2:return i.a(2,Od(t.svg,n));case 3:return i.a(2,p0(t.html,t.css,t.width,t.height,n));case 4:return i.a(2)}},e)})),Rs.apply(this,arguments)}var ra=2048,Bd=(function(){function e(t,n,a){ie(this,e),M(this,"cache",new Map),M(this,"pending",new Set),M(this,"atlas",{}),M(this,"glTexture",null),M(this,"dirty",!0),this.gl=t,this.renderers=n,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=ra,this.packCanvas.height=ra,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(n,a,r){var i=this,o="".concat(n,"\
:").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=ia(Ze().m(function d(f){var g;return Ze().w(function(p){for(;;)switch(p.n){case 0:if(i.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(i.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,m0(f,c);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:i.cache.set(o,{image:g,width:g.width,height:g.height}),i.dirty=!0,i.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var n=[];if(this.cache.forEach(function(c,u){n.push({key:u,width:c.width,height:c.height,draw:function(f,g,p){f.drawImage(c.image,g,p)}})}),n.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,ra,
ra);var r=Fd(n,this.packCtx,a),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(ra,"x").concat(ra," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Ua),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(n){if(this.glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(n,a){var r="".concat(n,":").concat(
a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(n){var a="".concat(n,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Ls=(function(){function e(t){ie(this,e),M(this,"buckets",new Map),M(this,"keyDepth",new Map);var n=U(t),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){n.e(
i)}finally{n.f()}}return oe(e,[{key:"has",value:function(n){return this.keyDepth.has(n)}},{key:"getBucket",value:function(n){return this.buckets.get(n)}},{key:"set",value:function(n,a){var r,i=this.keyDepth.get(n);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(n)),o.add(n),this.keyDepth.set(n,a)}}},{key:"remove",value:function(n){var a=this.keyDepth.get(n);a!==void 0&&(this.buckets.get(a).delete(n),this.keyDepth.delete(n))}},{key:"clearAll",value:function(){var n=U(this.buckets.values()),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;r.clear()}}catch(i){n.e(i)}finally{n.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(n,a){var r=this.buckets.get(n);return!r||r.size===0?[]:J(r).sort(function(i,o){return a(i)-a(o)})}}])})(),$d=(function(e){function t(n,a){return ie(this,t),Se(this,t,[n,2,a])}return Te(t,e),oe(t,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){
var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Bt(u),g=se(f,4),p=g[0],v=g[1],y=g[2],m=g[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=p*65536+v*256+y,this.data[b+7]=m/255,this.markDirty(d)}}])})(Wa),y0=1024,v0=1.5,Ds=(function(){function e(t,n){var a;if(ie(this,e),M(this,"texture",null),M(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=n.channels,this.capacity=this.roundUpToPowerOfTwo((a=n.initialCapacity)!==null&&a!==void 0?a:y0);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(
2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"computeDimensions",value:function(n){var a=Math.min(n,this.maxTextureSize),r=Math.ceil(n/a);return{width:a,height:r}}},{key:"create",value:function(){var n=this.gl,a=this.channels===1?n.R32F:n.RGBA32F,r=this.channels===1?n.RED:n.RGBA;if(this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.framebuffer=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer f\
or frame-pass placement is incomplete.");n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(n){if(!(n<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(n*v0));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_b\
uffer_float"),this.create()}},{key:"kill",value:function(){var n=this.gl;this.texture&&(n.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(n.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Wd=(function(e){function t(n,a){return ie(this,t),Se(this,t,[n,2,a])}return Te(t,e),oe(t,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=r,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=c,this.data[g+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(Wa);var fw=je(qt()),gw=je(bn());function b0(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Ud(e,t){if(e==null)return{};var n,a,r=b0(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}var x0=["factor"],S0=["factor"],Hd=1.5,Ms={x:.5,y:.5,angle:0,ratio:1},jd=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Se(this,t,[].concat(r)),M(n,"minRatio",null),M(n,"maxRatio",null),M(n,"enabled",!0),M(n,"enabledZooming",!0),M(n,"enabledPanning",!0),M(n,"enabledRotation",!0),M(n,"constrainState",null),M(n,"state",H({},Ms)),M(n,"previousState",H({},Ms)),M(n,"nextFrame",null),M(n,"currentAnimationFrom",null),M(n,"currentAnimationTo",null),M(n,"animationCallback",null),n}return Te(t,e),oe(t,[{key:"x",get:function(){return this.state.x}},{key:"\
y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return H({},this.state)}},{key:"getPreviousState",value:function(){return H({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return Mu(
this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,H(H({},Nu),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?Hd:r,o=Ud(a,x0);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?Hd:r,o=Ud(a,S0);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Ms,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,
s=Jr(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=r.duration>0?(Date.now()-l)/r.duration:1;if(g>=1){o.nextFrame=null,o.setState(u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:c.x+(u.x-c.x)*p,y:c.y+(u.y-c.y)*p,angle:c.angle+(u.angle-c.angle)*p,ratio:c.ratio+(u.ratio-c.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new t;return r.setState(a)}}])})(ni);function Je(e,t){
var n=t.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function _t(e,t){var n=H(H({},Je(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e});return n}function wn(e){var t="x"in e?e:H(H({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function T0(e,t){var n=_t(e,t);return n.delta=sh(e),n}var k0=2;function Ci(e){for(var t=[],n=0,a=Math.min(e.length,k0);n<a;n++)t.push(e[n]);return t}function ja(e,t,n){var a={touches:Ci(e.touches).map(function(r){return Je(r,n)}),previousTouches:t.map(function(r){return Je(r,n)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e};return a}function sh(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract d\
elta from event.")}var lh=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t),r.container=n,r.renderer=a,r}return Te(t,e),oe(t)})(ni),w0=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],_0=w0.reduce(function(e,t){return H(H({},e),{},M({},t,ii[t]))},{});function Va(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var E0=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t,[n,a]),M(r,"enabled",!0),M(r,"draggedEvents",0),M(r,"downStartTime",null),M(r,"lastMouseX",null),M(r,"lastMouseY",null),M(r,"isMouseDown",!1),M(r,"isMoving",!1),M(r,"isPanningStage",!1),M(r,"movingTimeout",null),M(r,"startCameraState",null),M(r,"clicks",0),M(r,"doubleClickTimeout",null),M(r,"isRightMouseDown",!1),M(r,"startRotationAngle",null),M(r,"startCameraAngle",null),M(r,"currentWheelDirection",0),M(r,"la\
stWheelAnimationId",0),M(r,"settings",_0),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),n.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),n.addEventListener("pointerdown",r.handleDown,{capture:!1}),n.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),n.addEventListener("pointerleave",r.handleLeave,{capture:!1}),n.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return Te(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("poin\
terleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",_t(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",_t(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=_t(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.
renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Je(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Va(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Je(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Je(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",_t(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||Va(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.
isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",_t(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Je(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&f&&r.renderer.refresh()},0),this.emit("mouseup",_t(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&
this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||Va(a))){var i=_t(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Je(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,g=u.y-d.y,p=o.getState(),v=p.x+f,y=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:v,y}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var m=Je(a,this.container),
b=m.x,x=m.y,T=this.container.offsetWidth/2,S=this.container.offsetHeight/2,k=Math.atan2(x-S,b-T),_=k-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+_}),a.preventDefault(),a.stopPropagation()}}}}},{key:"handleLeave",value:function(a){Va(a)||this.emit("mouseleave",_t(a,this.container))}},{key:"handleEnter",value:function(a){Va(a)||this.emit("mouseenter",_t(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=T0(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=sh(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),f=l>0?1:-1,g=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&
g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Je(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===p&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(lh),A0=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],C0=A0.reduce(function(e,t){return H(H({},e),{},M({},t,ii[t]))},{}),R0=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t,[n,a]),M(r,"enabled",!0),M(r,"isMoving",!1),M(r,"hasMoved",!1),M(r,"isPanningStage",!1),M(r,"isZoomingStage",!1),M(r,"touchMode",0),M(r,"startTouchesPositions",[]),M(r,"lastTouches",[]),M(r,"lastTap",null),M(r,"settings",C0),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.
handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),n.addEventListener("touchstart",r.handleStart,{capture:!1}),n.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return Te(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=
a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Ci(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(g){return Je(g,r.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",ja(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&
(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",ja(a,this.lastTouches,this.container)),!a.touches.length){var s=Je(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=ja(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(
d.getState().ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=ja(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Ci(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Ci(a.touches),s=o.map(function(V){return Je(V,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=ja(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,ae){var Q=r.startTouchesPositions[ae];return Q&&(V.x!==Q.x||V.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("t\
ouch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,v=g.y,y=this.renderer.viewportToFramedGraph(s[0]),m=y.x,b=y.y;u.setState({x:d.x+p-m,y:d.y+v-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},T=s[0],S=T.x,k=T.y,_=s[1],E=_.x,w=_.y,C=Math.atan2(w-k,E-S)-this.startTouchesAngle,P=Math.hypot(w-k,E-S)/this.startTouchesDistance,A=u.getBoundedRatio(d.ratio/P);x.ratio=A,x.angle=d.angle+C;var D=this.getDimensions(),L=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(D.width,D.height)-2*f,O=I/D.width,F=I/D.height,z=A/I,G=S-I/2/O,W=k-I/2/F,K=Vr({x:G,y:W},x.angle);G=K.x,W=K.y,x.x=L.x-G*z,x.y=L.
y+W*z,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(lh),L0=(function(){function e(t,n,a,r){ie(this,e),M(this,"pendingNode",null),M(this,"session",null),this.graph=t,this.viewportToGraph=n,this.setNodesState=a,this.emit=r}return oe(e,[{key:"start",value:function(n,a,r,i,o){var s=r(n),l=!1;if(this.emit("nodeDragStart",{node:n,allDraggedNodes:s,event:a,preventSigmaDefault:function(){l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(g){u.e(g)}finally{u.f()}return this.session={node:n,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(n,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(n),d={x:u.x-s.x,y:u.y-s.y},f=U(i),g;try{for(f.s();!(g=f.n()).done;){
var p=g.value,v=o.get(p);if(!(!v||!this.graph.hasNode(p))){var y={x:v.x+d.x,y:v.y+d.y};a?this.graph.mergeNodeAttributes(p,a(y,p)):(this.graph.setNodeAttribute(p,l,y.x),this.graph.setNodeAttribute(p,c,y.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var n=this.session,a=n.node,r=n.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(n){n===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===n?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(n)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==n}),this.session.startNodePositions.delete(n)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Vd(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var D0=(function(){function e(t,n){ie(
this,e),M(this,"groups",new Map),M(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=n}return oe(e,[{key:"getGroupKey",value:function(n){return Vd(this.graph.source(n),this.graph.target(n))}},{key:"sortGroup",value:function(n,a){var r=this,i=a.split("\0")[0];n.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(n){var a=this.getGroupKey(n),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(n)||r.push(n),this.edgeToGroupKey.set(n,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(n){var a=this.edgeToGroupKey.get(n);if(a){this.edgeToGroupKey.delete(n);var r=this.groups.get(a);if(r){var i=r.indexOf(n);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(n){var a,r=this.edgeToGroupKey.get(n);return r?(a=this.groups.get(r))!==
null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(n){return this.getGroup(n).filter(function(a){return a!==n})}},{key:"rebuild",value:function(){var n=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Vd(u,d),g=n.groups.get(f);g||(g=[],n.groups.set(f,g)),g.push(l),n.edgeToGroupKey.set(l,f)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function qd(e,t){var n;if(e===!1||e==="extend"||e==="separate")return e;var a=e[t];return a!==void 0?a:(n=e.default)!==null&&n!==void 0?n:!1}function Kd(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function Xd(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.
values(e).includes("separate")}var ze={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,n,a){return t.setNodeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.cursor},isHitValid:function(t,n){var a;return((a=t.nodeDataCache[n])===null||a===void 0?void 0:a.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,n,a){return t.setEdgeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return Xd(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return Kd(t.settings.nodeLabelEvents)},setHover:function(t,n,a){
return t.setNodeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=qd(a.settings.nodeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return Xd(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return Kd(t.settings.edgeLabelEvents)},setHover:function(t,n,a){return t.setEdgeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=qd(a.settings.edgeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"edge",key:t.key}:t}}},An=["node","edge","nodeLabel","edgeLabel"];function M0(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function En(e,t,n){var a;return(a=e.idsByKind[t].get(n))!==null&&
a!==void 0?a:0}function Ei(e,t){var n=U(An),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(r===t||ze[r].parent===t){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){n.e(f)}finally{n.f()}var l=1,c=U(An),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===t)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Yd(e,t,n){var a=e.nextId++;return e.idsByKind[t].set(n,a),e.lookup[a]={kind:t,key:n},a}function Zd(e,t,n){for(var a=0,r=Ri(t);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(n);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(n))}}function P0(e,t){var n=U(An),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(ze[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){i.e(S)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(S){n.e(S)}finally{n.f()}e.nextId=1;var l=U(An),c;
try{for(l.s();!(c=l.n()).done;){var u=c.value;if(ze[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var p=U(An),v;try{for(p.s();!(v=p.n()).done;){var y=v.value,m=ze[y];if(!(m.parent===null||!m.isEnabled(t))){var b=U(e.idsByKind[m.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;e.idsByKind[y].set(T,e.nextId),e.lookup[e.nextId]={kind:y,key:T},e.nextId++}}catch(S){b.e(S)}finally{b.f()}}}}catch(S){p.e(S)}finally{p.f()}}function I0(e,t){var n=U(An),a;try{for(n.s();!(a=n.n()).done;){var r=a.value,i=e[r],o=t[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){n.e(f)}finally{n.f()}return!0}function Jd(e,t,n){ze[t.kind].setHover(e,t.key,n)}function N0(e,t){return ze[t.kind].getCursor(e,t.key)}function qa(e,t){
return"".concat(t).concat(ze[e].eventSuffix)}function Ka(e,t){return H(H({},t),{},M({},ze[e.kind].payloadKey,e.key))}function F0(e,t,n){var a=ze[t.kind].resolveForVerb;return a?a(t,n,e):t}function z0(e,t){var n=ze[t.kind].isHitValid;return n?n(e,t.key):!0}function Ri(e){return An.filter(function(t){return t===e||ze[t].parent===e})}function ch(e,t,n){return t&&(t=F0(e,t,n)),t&&!z0(e,t)&&(t=null),t}function Ps(e,t,n){var a=n==="wheel"?e.stateManager.hovered:e.getHitAtPosition(t);return ch(e,a,n)}function G0(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function uh(e,t,n){var a={event:n,preventSigmaDefault:function(){return n.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:ch(e,t,"enter"),o=e.stateManager,s=o.hovered;G0(s,i)||(s&&(Jd(e,s,!1),e.emit(qa(s.kind,"leave"),Ka(s,a))),o.setHovered(i),i&&(Jd(e,i,!0),e.emit(qa(i.kind,"enter"),Ka(i,a))),e.updateContainerCursor())}function O0(e,t,n,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener(
"resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(wn(i))},a.handleMoveBody=function(i){var o=wn(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=wn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),uh(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=wn(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=wn(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},
u=Ps(e,l,o);if(u){e.emit(qa(u.kind,o),Ka(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=wn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Ps(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(qa(l.kind,"down"),Ka(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=wn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",H({node:l.node,allDraggedNodes:l.allNodes},s));var c=Ps(e,o,"up");if(c){e.emit(qa(c.kind,"up"),Ka(c,s));return}e.emit("upStage",s)},t.on("mousemove",a.handleMove),t.on("mousemovebody",a.handleMoveBody),t.on("click",a.handleClick),t.on("rightClick",a.handleRightClick),t.on("doubleClick",a.handleDoubleClick),t.on("wheel",a.handleWheel),t.on("mousedown",a.handleDown),
t.on("mouseup",a.handleUp),t.on("mouseleave",a.handleLeave),t.on("mouseenter",a.handleEnter),n.on("touchdown",a.handleDown),n.on("touchdown",a.handleMove),n.on("touchup",a.handleUp),n.on("touchmove",a.handleMove),n.on("tap",a.handleClick),n.on("doubletap",a.handleDoubleClick),n.on("touchmove",a.handleMoveBody)}function B0(e,t){var n=e.graph,a=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:n.nodes()},skipIndexation:!s,schedule:!0})},t.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:n.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(r){e.
refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(J(o))},schedule:!0})},t.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},n.on("nodeAdded",
t.addNodeGraphUpdate),n.on("nodeDropped",t.dropNodeGraphUpdate),n.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),n.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),n.on("edgeAdded",t.addEdgeGraphUpdate),n.on("edgeDropped",t.dropEdgeGraphUpdate),n.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),n.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),n.on("edgesCleared",t.clearEdgesGraphUpdate),n.on("cleared",t.clearGraphUpdate)}function $0(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),
e.removeListener("edgesCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var W0={x:.5,y:.5,angle:0,ratio:1},U0=8,H0=.001;function j0(e){var t=e.coords,n=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(t);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",f=a.width,g=a.height,p=e.extent,v=0;v<U0;v++){for(var y=ri(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},b=Ot(W0,a,m,r),x=Qd(b,y({x:0,y:0}),f,g),T=Qd(b,y({x:1,y:0}),f,g),S=Math.hypot(T.x-x.x,T.y-x.y)||1,k=1/0,_=-1/0,E=1/0,w=-1/0,C=0,P=c.length;C<P;C++){var A=c[C],D=n[A],L=D.size/u*(d?S:1),I=-L,O=L,F=-L,z=L;if(s){var G=l(D,L);G&&(G.minX<I&&(I=G.minX),G.maxX>O&&(O=G.maxX),G.minY<F&&(F=G.minY),G.maxY>z&&(z=G.maxY))}var W=t[A],K=W.x,V=W.y;k=Math.min(k,K+I/S),_=Math.max(_,K+O/S),E=Math.min(E,V-z/S),w=Math.max(w,V-F/S)}var ae={x:[k,_],y:[E,w]},Q=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(
Math.abs(ae.x[0]-p.x[0]),Math.abs(ae.x[1]-p.x[1]),Math.abs(ae.y[0]-p.y[0]),Math.abs(ae.y[1]-p.y[1]));if(p=ae,ne/Q<H0)break}return p}function Qd(e,t,n,a){var r=pn(e,t);return{x:(1+r.x)*n/2,y:(1-r.y)*a/2}}var V0=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),q0=1500,K0=`.sigma-gesture-hint {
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
}`;function eh(e){var t,n,a=Jn("style");a.textContent=e,document.head.appendChild(a);var r=((t=(n=a.sheet)===null||n===void 0?void 0:n.cssRules.length)!==null&&t!==void 0?t:0)>0;return a.remove(),r}var _n=null;function X0(){return _n===null&&(_n=K0,eh("@scope {}")&&(_n=`@scope {
`.concat(_n,`
}`)),eh("@layer sigma-gesture-hint {}")&&(_n=`@layer sigma-gesture-hint {
`.concat(_n,`
}`))),_n}var Y0=(function(){function e(t){ie(this,e),M(this,"hideTimeout",null),this.styleElement=Jn("style"),this.styleElement.textContent=X0(),t.appendChild(this.styleElement),this.element=Jn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return oe(e,[{key:"show",value:function(n,a){var r=this,i=n==="touch"?a.sharedGestureTouchMessage:V0?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},q0))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Z0=(function(){function e(t){ie(this,e),M(this,"readBuffer",null),M(this,"fence",null),M(this,"result",new Uint8Array(4)),M(this,"generation",0),M(this,"readGeneration",0),M(this,"lastE\
vent",null),M(this,"active",!1),M(this,"dirty",!1),M(this,"rafId",null),M(this,"killed",!1),this.options=t}return oe(e,[{key:"pointerMoved",value:function(n){this.lastEvent=n,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var n=this.options,a=n.gl,r=n.getFrameBuffer,i=n.getPixelRatio,o=n.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=qr(a,s.x,s.y,i(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,
0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(n){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(n)})}},{key:"poll",value:function(n){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(n);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(Kr(l,c,u,d),n)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),
this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var n=this.options.gl;this.fence&&n.deleteSync(this.fence),this.fence=null,this.readBuffer&&n.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),th=(function(){function e(t,n){ie(this,e),this.key=t,this.size=n}return oe(e,null,[{key:"compare",value:function(n,a){return n.size>a.size?-1:n.size<a.size||n.key>a.key?1:-1}}])})(),Ai=(function(){function e(){ie(this,e),M(this,"width",0),M(this,"height",0),M(this,"cellSize",0),M(this,"columns",0),M(this,"rows",0),M(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(n,a){this.width=n.width,this.height=n.height,this.cellSize=a,this.columns=Math.ceil(n.width/a),this.rows=Math.ceil(n.height/a),this.cells={}}},{key:"getIndex",value:function(n){var a=Math.floor(n.x/this.cellSize),r=Math.floor(n.y/this.cellSize);return r*this.columns+a}},{key:"add",
value:function(n,a,r){var i=new th(n,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var n in this.cells){var a=this.cells[n];a.sort(th.compare)}}},{key:"getLabelsToDisplay",value:function(n,a,r){var i=this.cellSize*this.cellSize,o=i/n/n,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),p=f;p<=g;p++)for(var v=u;v<=d;v++){var y=p*this.columns+v,m=this.cells[y];if(m)for(var b=0;b<Math.min(l,m.length);b++)c.push(m[b].key)}else for(var x in this.cells)for(var T=this.cells[x],S=0;S<Math.min(l,T.length);S++)c.push(T[S].key);return c}}])})();function J0(e){var t=e.graph,n=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);n&&o.add(n);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;t.hasNode(c)&&t.
forEachEdge(c,function(g){i.add(g)})}}catch(g){s.e(g)}finally{s.f()}var u=U(r),d;try{var f=function(){var p=d.value;if(o.has(p))return 1;t.forEachEdge(p,function(v,y,m,b){var x=m===p?b:m;r.has(x)&&i.add(v)})};for(u.s();!(d=u.n()).done;)f()}catch(g){u.e(g)}finally{u.f()}return Array.from(i)}var oa=150,sa=50,Q0={both:0,node:1,label:2},ex={over:0,above:1,below:2,auto:3},nh=12,tx=3,nx=(function(){function e(t){ie(this,e),M(this,"labelGrid",new Ai),M(this,"edgeAnchorGrid",new Ai),M(this,"displayedNodeLabels",new Set),M(this,"displayedEdgeLabels",new Set),M(this,"edgeLabelCandidates",[]),M(this,"renderedNodeLabels",new Set),M(this,"labelSizeCache",new Map),M(this,"framePassPoints",new Float32Array(0)),M(this,"labelsDirty",!0),this.internals=t}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){
this.labelGrid=new Ai,this.edgeAnchorGrid=new Ai}},{key:"processWebGLLabels",value:function(n){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=n.length;u<d;u++){var f=n[u],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,v=c.get(p);v?v.push(g.label):c.set(p,[g.label])}}var y=U(c),m;try{for(y.s();!(m=y.n()).done;){var b=se(m.value,2),x=b[0],T=b[1],S=si(x),k=S.family,_=S.weight,E=S.style,w=i.registerFont(k,_,E);i.ensureGlyphsReady(T,w)}}catch(C){y.e(C)}finally{y.f()}}},{key:"measureNodeLabel",value:function(n){var a,r;if(!n.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=n.labelSize)!==null&&a!==void 0?a:14,c=n.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||
"sans-serif",u="".concat(n.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=si(c),f=d.family,g=d.weight,p=d.style,v=o.registerFont(f,g,p),y=o.measureLabel(n.label,l,v);return this.labelSizeCache.set(u,y),y}},{key:"nodeLabelBox",value:function(n,a){var r,i,o,s,l;if(n.visibility==="hidden"||n.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(n),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var g=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:Tn,p=a+g,v=n.labelBackgroundColor?(o=n.labelBackgroundPadding)!==null&&o!==void 0?o:bi:0,y=u/2,m=d/2,b=y+v,x=m+v,T=f/2,S=0,k=0;switch((s=n.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(p+y);break;case"above":k=-(p+T);break;case"below":k=p+T;break;case"over":break;default:S=p+y}var _=(l=n.labelAngle)!==null&&l!==void 0?l:0,E=Vr({x:S,y:k},_),w=E.x,C=E.y,
P=Math.abs(Math.cos(_)),A=Math.abs(Math.sin(_)),D=P*b+A*x,L=A*b+P*x;return{minX:w-D,maxX:w+D,minY:C-L,maxY:C+L}}},{key:"computeDisplayedNodeLabels",value:function(){var n=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-oa,y:-sa}),s=this.internals.viewportToFramedGraph({x:r+oa,y:-sa}),l=this.internals.viewportToFramedGraph({x:-oa,y:i+sa}),c=this.internals.viewportToFramedGraph({x:r+oa,y:i+sa}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),g=Math.max(o.y,s.y,l.y,c.y),p=Ot({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),v=function(G){var W=pn(p,G);return{x:(1+W.x)*r/2,y:(1-W.y)*i/2}},y=v({x:u,y:f}),m=v({x:d,y:f}),b=v({x:u,y:g}),x=v({x:d,y:g}),T={x1:Math.min(y.x,m.x,b.x,x.x),y1:Math.min(y.y,m.y,b.y,x.y),x2:Math.max(y.x,m.x,b.x,x.x),y2:Math.max(y.y,m.y,b.y,x.y)},S=this.internals,k=S.settings,_=S.nodeDataCache,
E=S.nodesWithForcedLabels,w=this.labelGrid.getLabelsToDisplay(n.ratio,k.labelDensity,T);os(w,E);for(var C=0,P=w.length;C<P;C++){var A=w[C],D=_[A];if(!this.displayedNodeLabels.has(A)&&!(D.visibility==="hidden"||D.labelVisibility==="hidden")&&D.label&&!(D.x<u||D.x>d||D.y<f||D.y>g)){var L=this.internals.framedGraphToViewport(D),I=L.x,O=L.y,F=this.internals.scaleSize(D.size);!Yt(D)&&F<k.labelRenderedSizeThreshold||I<-oa-F||I>r+oa+F||O<-sa-F||O>i+sa+F||this.displayedNodeLabels.add(A)}}}},{key:"buildFramePassPoints",value:function(){var n=this.internals,a=n.nodeDataCache,r=n.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,g=a[f];if(g){var p=r.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(u=Sn[g.labelPosition||$t.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=g.
labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(v){l.e(v)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(n,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var g=i[f];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(He){u.e(He)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var p,v,y,m=0,b=0,x=c.length;b<x;b++){var T=i[c[b]];m+=T.label.length}o.reallocate(m);for(var S=14,k=(p=s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&p!==void 0?p:Tn,_=$t.labelPosition,E=(s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0||(y=y.font)===null||y===void 0?void 0:y.family)||"sans-serif",w=new Map,C=0,P=0,A=c.length;P<A;P++){var D,L,I,O,F=c[P],z=i[F],G=z.labelFont||E,W=w.get(G);if(W===void 0){var K=si(G),V=K.family,
ae=K.weight,Q=K.style;W=o.registerFont(V,ae,Q),w.set(G,W)}var ne={text:z.label,x:z.x,y:z.y,size:(D=z.labelSize)!==null&&D!==void 0?D:S,color:z.labelColor,nodeSize:z.size,margin:k,position:(L=z.labelPosition)!==null&&L!==void 0?L:_,hidden:!1,forceLabel:Yt(z),type:"default",zIndex:(I=z.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:F,fontKey:W,labelAngle:(O=z.labelAngle)!==null&&O!==void 0?O:0,nodeIndex:l.getIndex(F)},gt=o.processLabel(F,C,ne);C+=gt}o.invalidateBuffers()}o.render(n)}}},{key:"renderBackdrops",value:function(n,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],f=U(s),g;try{for(f.s();!(g=f.n()).done;){var p,v=g.value,y=o[v];if(!(!y||y.visibility==="hidden")&&!(a&&y.depth!==a)){var m=(p=u?.getIndex(v))!==null&&p!==void 0?p:-1;m<0||d.push({key:v,nodeIndex:m})}}}catch(gn){f.e(gn)}finally{f.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,T,S,k,
_,E,w,C,P=d[b],A=P.key,D=P.nodeIndex,L=o[A],I=this.displayedNodeLabels.has(A),O=I?this.measureNodeLabel(L):{width:0,height:0,textHeight:0},F=O.textHeight,z=O.width,G=O.height,W=0,K=0;if(I&&L.labelAttachment&&l){var V=l.getEntry(A,L.labelAttachment);if(V){var ae=L.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var Q=V.height/c;G+=Q+tn,z=Math.max(z,V.width/c),K=ae==="below"?(Q+tn)/2:-(Q+tn)/2}else{var ne=V.width/c;z+=ne+tn,G=Math.max(G,V.height/c),W=ae==="right"?(ne+tn)/2:-(ne+tn)/2}}}var gt=L.backdropColor?Bt(L.backdropColor):[255,255,255,255],He=L.backdropShadowColor?Bt(L.backdropShadowColor):[0,0,0,128],Nt=gt.map(function(gn){return gn/255}),$n=He.map(function(gn){return gn/255}),Sa=(x=L.backdropShadowBlur)!==null&&x!==void 0?x:12,Ta=(T=L.backdropPadding)!==null&&T!==void 0?T:6,ka=L.backdropBorderColor?Bt(L.backdropBorderColor):[0,0,0,0],Hm=ka.map(function(gn){return gn/255}),jm=(S=L.backdropBorderWidth)!==null&&S!==void 0?S:0,Vm=(k=L.backdropCornerRadius)!==null&&k!==
void 0?k:0,Gc=(_=L.backdropLabelPadding)!==null&&_!==void 0?_:-1,qm=Gc<0?Ta:Gc,Km=(E=Q0[(w=L.backdropArea)!==null&&w!==void 0?w:"both"])!==null&&E!==void 0?E:0,Xm={key:A,nodeIndex:D,label:L.label,labelWidth:z,labelHeight:G,textHeight:F,type:"default",position:L.labelPosition||$t.labelPosition,labelAngle:(C=L.labelAngle)!==null&&C!==void 0?C:0,backdropColor:Nt,backdropShadowColor:$n,backdropShadowBlur:Sa,backdropPadding:Ta,backdropBorderColor:Hm,backdropBorderWidth:jm,backdropCornerRadius:Vm,backdropLabelPadding:qm,backdropArea:Km,labelBoxOffset:[W,K]};i.processBackdrop(b,Xm)}i.invalidateBuffers(),i.render(n)}}},{key:"renderLabelBackgrounds",value:function(n,a){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=ze.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=o[f];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||c.push(f)}}catch(D){u.
e(D)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var p=0;p<c.length;p++){var v,y,m,b,x=c[p],T=o[x],S=(v=s?.getIndex(x))!==null&&v!==void 0?v:-1;if(!(S<0)){var k=this.measureNodeLabel(T),_=k.width,E=k.height,w=k.textHeight,C=En(this.internals.pickingState,"nodeLabel",x)||En(this.internals.pickingState,"node",x),P=T.labelBackgroundColor?Xe(T.labelBackgroundColor):Xe("transparent"),A={nodeIndex:S,id:mn(C),color:P,labelWidth:_,labelHeight:E,textHeight:w,positionMode:(y=Sn[T.labelPosition||$t.labelPosition])!==null&&y!==void 0?y:0,labelAngle:(m=T.labelAngle)!==null&&m!==void 0?m:0,padding:(b=T.labelBackgroundPadding)!==null&&b!==void 0?b:bi};i.processLabelBackground(p,A)}}i.invalidateBuffers(),i.render(n)}}},{key:"cacheAttachments",value:function(n){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.
visibility==="hidden")&&!(n&&f.depth!==n)&&f.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(f),v=p.width,y=p.height,m={node:d,attributes:g,pixelRatio:i,labelWidth:v,labelHeight:y};r.renderAttachment(d,f.labelAttachment,m)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(n,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),g;try{for(f.s();!(g=f.n()).done;){var p,v,y,m,b=g.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var T=i.getEntry(b,x.labelAttachment);if(T){var S=(p=u?.getIndex(b))!==null&&p!==void 0?p:-1;if(!(S<0)){var k=this.measureNodeLabel(x),_=k.width,E=k.height,w=k.textHeight,C=(v=id[x.labelAttachmentPlacement||"below"])!==null&&v!==void 0?v:0;o.processAttachment(d,{nodeIndex:S,
atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/c,attachHeight:T.height/c,positionMode:(y=Sn[x.labelPosition||$t.labelPosition])!==null&&y!==void 0?y:0,attachmentPlacement:C,labelWidth:_,labelHeight:E,textHeight:w,labelAngle:(m=x.labelAngle)!==null&&m!==void 0?m:0}),d++}}}}}}catch(P){f.e(P)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(Ua),o.invalidateBuffers(),o.render(n))}}},{key:"computeDisplayedEdgeLabels",value:function(){var n=this.internals,a=n.graph,r=n.stateManager,i=n.settings,o=n.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=J0({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});os(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(n){for(var a=this.internals,
r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=r.extremities(d),g=i[f[0]],p=i[f[1]],v=o[d];!v||!g||!p||v.visibility==="hidden"||v.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||n&&v.labelDepth!==n||v.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(n,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),g=U(f),p;try{for(g.s();!(p=g.n()).done;){var v=p.value;this.displayedEdgeLabels.add(v)}}catch(ne){g.e(ne)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var y,m,b=0,x=U(f),T;try{for(x.s();!(T=x.n()).done;){var S=T.value;b+=s[S].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var k=(y=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.
margin)!==null&&y!==void 0?y:5,_="over",E=0,w=U(f),C;try{for(w.s();!(C=w.n()).done;){var P,A,D=C.value,L=i.extremities(D),I=L[0],O=L[1],F=o[I],z=o[O],G=s[D],W=u.getIndex(I),K=u.getIndex(O),V=d.getIndex(D),ae={text:G.label,x:(F.x+z.x)/2,y:(F.y+z.y)/2,size:nh,color:G.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(P=G.labelPosition)!==null&&P!==void 0?P:_,hidden:!1,forceLabel:Yt(G),type:"default",zIndex:(A=G.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:D,fontKey:"",labelAngle:0,sourceX:F.x,sourceY:F.y,targetX:z.x,targetY:z.y,sourceSize:F.size,targetSize:z.size,sourceShape:F.shape||"circle",targetShape:z.shape||"circle",edgeSize:G.size,offset:0,edgeAttributes:G,sourceNodeIndex:W,targetNodeIndex:K,edgeIndex:V},Q=c.processEdgeLabel(D,E,ae);E+=Q}}catch(ne){w.e(ne)}finally{w.f()}c.invalidateBuffers()}c.render(n)}}}},{key:"renderEdgeLabelBackgrounds",value:function(n,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,
d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=ze.edgeLabel.writesPickingThisFrame(this.internals),g=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,p="over",v=this.filterEdgeLabelsForDepth(a),y=[],m=U(v),b;try{for(m.s();!(b=m.n()).done;){var x=b.value;!f&&!c[x].labelBackgroundColor||y.push(x)}}catch(F){m.e(F)}finally{m.f()}if(y.length!==0){s.reallocate(y.length);for(var T=0;T<y.length;T++){var S,k,_,E=y[T],w=c[E],C=w.label,P=l.measureLabelAtlasWidth(C),A=(S=w.labelPosition)!==null&&S!==void 0?S:p,D=typeof A=="string"&&(k=ex[A])!==null&&k!==void 0?k:0,L=En(this.internals.pickingState,"edgeLabel",E)||En(this.internals.pickingState,"edge",E),I=w.labelBackgroundColor?Xe(w.labelBackgroundColor):Xe("transparent"),O={edgeIndex:d.getIndex(E),baseFontSize:nh,totalTextWidth:P,positionMode:D,margin:g,padding:(_=w.labelBackgroundPadding)!==null&&_!==void 0?_:tx,color:I,id:mn(L),edgeAttributes:w};s.processEdgeLabelBackground(T,E,O)}s.
invalidateBuffers(),s.render(n)}}}}])})(),ax=(function(){function e(t,n,a,r){ie(this,e),M(this,"nodeStates",new Map),M(this,"edgeStates",new Map),M(this,"hovered",null),M(this,"dirtyNodes",new Set),M(this,"dirtyEdges",new Set),M(this,"graphStateChanged",!1),M(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=n,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=Qo(r)}return oe(e,[{key:"getNodeState",value:function(n){n=""+n;var a=this.nodeStates.get(n);return a||(a=Eu(this.customNodeStateDefaults),this.nodeStates.set(n,a)),a}},{key:"getEdgeState",value:function(n){n=""+n;var a=this.edgeStates.get(n);return a||(a=Au(this.customEdgeStateDefaults),this.edgeStates.set(n,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var n=new Set,a=U(this.nodeStates),r;try{for(a.s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.isHighlighted&&n.
add(o)}}catch(l){a.e(l)}finally{a.f()}return n}},{key:"setNodeState",value:function(n,a){n=""+n;var r=this.getNodeState(n);if(Zn(r,a)){var i=H(H({},r),a);this.nodeStates.set(n,i),this.dirtyNodes.add(n),this.updateHoveredNodeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(n,a){n=""+n;var r=this.getEdgeState(n);if(Zn(r,a)){var i=H(H({},r),a);this.edgeStates.set(n,i),this.dirtyEdges.add(n),this.updateHoveredEdgeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(n){if(Zn(this.graphState,n)){var a=H(H({},this.graphState),n);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Zn(l,a)){var c=H(H({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(
s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Zn(l,a)){var c=H(H({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(n){var a=U(n),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(n){this.nodeStates.delete(n),this.dirtyNodes.delete(n),this.clearHoveredFor("node",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(n){this.edgeStates.delete(n),this.dirtyEdges.delete(n),this.clearHoveredFor("edge",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(n){
var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(n){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ri("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ri("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=Qo(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(n){this.hovered=n}},{key:"clearHovere\
dFor",value:function(n,a){this.hovered&&this.hovered.key===a&&Ri(n).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(n){this.hovered&&n.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var n,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var n,a=((n=this.hovered)===null||n===void 0?void 0:n.kind)===
"node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=se(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===n&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)
if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===n&&(this.hovered=null)}}])})(),ah=1,rh=2,ih=3,oh=4,rx=(function(e){function t(n,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,t),l=Se(this,t),M(l,"nodeReducer",null),M(l,"edgeReducer",null),M(l,"stageCanvas",null),M(l,"mouseLayer",null),M(l,"gestureHint",null),M(l,"extraElements",{}),M(l,"webGLContext",null),M(l,"pickingFrameBuffer",null),M(l,"pickingTexture",null),M(l,"pickingDepthBuffer",null),M(l,"activeListeners",{}),M(l,"nodeVariableEntries",[]),M(l,"edgeVariableEntries",[]),M(l,"edgePathsByName",new Map),M(l,"nodeProgramIndex",{}),M(l,"edgeProgramIndex",{}),M(l,"edgeTextureIndexCache",{}),M(l,"nodeGr\
aphCoords",{}),M(l,"nodeExtent",{x:[0,1],y:[0,1]}),M(l,"matrix",Ke()),M(l,"invMatrix",Ke()),M(l,"correctionRatio",1),M(l,"frameId",0),M(l,"customBBox",null),M(l,"gpuTimerExt",void 0),M(l,"activeGpuTimerQuery",null),M(l,"pendingGpuTimerQueries",[]),M(l,"normalizationFunction",ri({x:[0,1],y:[0,1]})),M(l,"graphToViewportRatio",1),M(l,"pickingState",M0()),M(l,"prevNodeVisibilities",{}),M(l,"width",0),M(l,"height",0),M(l,"autoRescaleFrozen",!1),M(l,"stylesDeclaration",null),M(l,"resolvedStageStyle",{}),M(l,"renderFrame",null),M(l,"contextLost",!1),M(l,"pendingProcess","full"),M(l,"needToRefreshState",!1),M(l,"checkEdgesEventsFrame",null),M(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),M(l,"depthLayers",J(Zr)),M(l,"customLayerPrograms",new Map),M(l,"nodeShapeSlug",null),M(l,"sdfAtlas",null),M(l,"depthRanges",{nodes:{},edges:{}}),M(l,"nodeBaseDepth",{}),M(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,g=f===void 0?{}:f,p=c.nodeReducer,v=c.edgeReducer,
y=c.customNodeState,m=c.customEdgeState,b=c.customGraphState;l.stateManager=new ax(function(){return l.scheduleStateRefresh()},y,m,b);var x=u??Lu;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:ei.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:ei.edges,stage:d.stage}:ei,l.nodeReducer=p??null,l.edgeReducer=v??null;var T=es(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=es(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=is(l.stylesDeclaration.stage,l.stateManager.graphState));var S=zu(g);if(oi(S),S.enableNodeDrag){var k=T.xAttribute,_=T.yAttribute;if((!k||!_)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Fu(n),
!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new D0(n,function(z,G){for(var W=0;W<z.length;W++){var K=l.stateManager.getEdgeState(z[W]);K.parallelIndex=W,K.parallelCount=G}});var E=new L0(n,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(z,G){return l.emit(z,G)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:J(Zr),!(d!=null&&d.nodes)&&!Xr.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".concat(Xr.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!Yr.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".concat(Yr.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Ls(l.depthLayers),edges:new Ls(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Jn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(
l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var w=new $d(l.webGLContext),C=new Ds(l.webGLContext,{channels:1}),P=new Wd(l.webGLContext),A=new Ds(l.webGLContext,{channels:4}),D=l.webGLContext,L=new Z0({gl:D,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(G,W){var K;return uh(l.internals,(K=l.pickingState.lookup[G])!==null&&K!==void 0?K:null,W)}}),I=l.initPrograms(x,S),O=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,F=null;return O&&Object.keys(O).length>0&&(F=new Bd(D,O,function(){return l.scheduleRender()})),l.internals=H(H({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,
edgesWithForcedLabels:new Set,settings:S,primitives:x,pixelRatio:Fa(),graph:n,stateManager:l.stateManager,dragManager:E,hoverResolver:L,nodeStyleAnalysis:T,pickingState:l.pickingState},I),{},{attachmentManager:F,nodeDataTexture:w,nodeFrameTexture:C,edgeDataTexture:P,edgeFrameTexture:A,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(G){return l.getHitAtPosition(G)},setNodeState:function(G,W){return l.setNodeState(G,W)},setEdgeState:function(G,W){return l.setEdgeState(G,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(G){return l.viewportToFramedGraph(G)},viewportToGraph:function(G){return l.viewportToGraph(G)},framedGraphToViewport:function(G){return l.framedGraphToViewport(G)},scaleSize:function(G){
return l.scaleSize(G)},emit:function(G,W){return l.emit(G,W)}}),l.labelRenderer=new nx(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new jd,l.bindCameraHandlers(),l.mouseCaptor=new E0(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new R0(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Te(t,e),oe(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new xn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.
pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.
setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=qo(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Kr.apply(void 0,J(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"\
bindEventHandlers",value:function(){return O0(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return B0({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){$0(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){
return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:ea(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=j0({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(K,V){return a.labelRenderer.nodeLabelBox(K,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=ri(this.customBBox||this.nodeExtent);
var f=new jd,g=Ot(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var p=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",v=!1;Ei(this.pickingState,"node");for(var y=r.nodes(),m=0,b=y.length;m<b;m++){var x=y[m],T=this.internals.nodeDataCache[x],S=this.nodeGraphCoords[x];T.x=S.x,T.y=S.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[x]&&(v=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,T.size,this.framedGraphToViewport(T,{matrix:g})),p&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(x,T.size,this.framedGraphToViewport(T,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(y.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var _=this.
internals.nodeDataCache,E=U(this.depthLayers),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=this.itemBuckets.nodes.getSorted(C,function(W){return _[W].zIndex});if(P.length!==0){this.depthRanges.nodes[C]=[{offset:k,count:P.length}];var A=U(P),D;try{for(A.s();!(D=A.n()).done;){var L=D.value;this.nodeBaseDepth[L]=C,Yd(this.pickingState,"node",L),this.addNodeToProgram(L,k++)}}catch(W){A.e(W)}finally{A.f()}}}}catch(W){E.e(W)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var I=0,O=y.length;I<O;I++)this.prevNodeVisibilities[y[I]]=this.internals.nodeDataCache[y[I]].visibility;this.labelRenderer.processWebGLLabels(y);var F=U(this.customLayerPrograms.values()),z;try{for(F.s();!(z=F.n()).done;){var G=z.value.program;G.cacheData&&G.cacheData()}}catch(W){F.e(W)}finally{F.f()}return v}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;Ei(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.
internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.edgeBaseDepth[g]=c,Yd(this.pickingState,"edge",g),this.addEdgeToProgram(g,i++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(ls(this.depthRanges.nodes,r,o),cs(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(ls(this.depthRanges.edges,r,o),cs(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,
this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return a.cleanCameraState(i,r.cameraPanBoundaries&&re(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=H({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],g=se(c.y,2),p=g[0],v=g[1],y=[this.graphToViewport({x:d,y:p},{cameraState:a}),this.graphToViewport({x:f,y:p},{cameraState:a}),
this.graphToViewport({x:d,y:v},{cameraState:a}),this.graphToViewport({x:f,y:v},{cameraState:a})],m=1/0,b=-1/0,x=1/0,T=-1/0;y.forEach(function(L){var I=L.x,O=L.y;m=Math.min(m,I),b=Math.max(b,I),x=Math.min(x,O),T=Math.max(T,O)});var S=b-m,k=T-x,_=this.getDimensions(),E=_.width,w=_.height,C=0,P=0;if(S>=E?b<E-o?C=b-(E-o):m>o&&(C=m-o):b>E+o?C=b-(E+o):m<-o&&(C=m+o),k>=w?T<w-o?P=T-(w-o):x>o&&(P=x-o):T>w+o?P=T-(w+o):x<-o&&(P=x+o),C||P){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),D=this.viewportToFramedGraph({x:C,y:P},{cameraState:a});C=D.x-A.x,P=D.y-A.y,l.x+=C,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Ot(a,r,i,o),this.invMatrix=Ot(a,r,i,o,!0),this.correctionRatio=Vo(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===
null||a===void 0||a.clear();var r=H({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),P0(this.pickingState,this.internals),I0(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,
o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=ze.edge.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.
pickingDownSizingRatio),v=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,v),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(ih),this.internals.edgeDataTexture.bind(oh),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(ah),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();
var y=this.labelRenderer.buildFramePassPoints(),m=y.data,b=y.count;this.nodeFramePass.run(m,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(rh)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=U(this.customLayerPrograms.values()),T;try{for(x.s();!(T=x.n()).done;){var S=T.value.program;S.preRender&&S.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,_=U(this.depthLayers),E;try{for(_.s();!(E=_.n()).done;){var w=E.value,C=U(this.customLayerPrograms.values()),P;try{for(C.s();!(P=C.n()).done;){var A=P.value;A.depth===w&&A.program.render(d)}}catch(ne){C.e(ne)}finally{C.f()}var D=this.depthRanges.edges[w];if(D&&(!this.internals.settings.hideEdgesOnMove||!o)){var L=U(D),
I;try{for(L.s();!(I=L.n()).done;){var O=I.value,F=O.offset,z=O.count;z>0&&this.edgeProgram.render(f,F,z)}}catch(ne){L.e(ne)}finally{L.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(ze.edgeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderEdgeLabels(d,w)),this.labelRenderer.cacheAttachments(w),this.labelRenderer.renderBackdrops(H(H({},d),{},{pickingFrameBuffer:null}),w);var G=this.depthRanges.nodes[w];if(G){var W=U(G),K;try{for(W.s();!(K=W.n()).done;){var V=K.value,ae=V.offset,Q=V.count;Q>0&&this.nodeProgram.render(d,ae,Q)}}catch(ne){W.e(ne)}finally{W.f()}}k&&(this.labelRenderer.renderAttachments(H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderLabelBackgrounds(ze.nodeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,w))}}catch(ne){_.e(ne)}finally{
_.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,v,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=H({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_l\
ogRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,r=this.gpuTimerExt;if(!r){this.
pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],g=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:r[f])!==null&&c!==void 0?c:g.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.
stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(as(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},vn(this.internals.nodesWithForcedLabels,a,Yt(o)),vn(this.internals.nodesWithBackdrop,a,ss(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.
applyTo(r)}},{key:"removeNode",value:function(a){Zd(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(i.parallelIndex,
i.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),r[d.spread.variable]=g}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(rs(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,vn(this.internals.edgesWithForcedLabels,a,Yt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Zd(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNo\
deIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.
nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Ei(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Ei(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(J(ai(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(En(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=
u;var d=l===c,f=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,f),p=g.pathId,v=g.headId,y=g.tailId,m=g.headLengthRatio,b=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,m,b,p,v,y),this.edgeProgram.process(En(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.
internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:ih,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:rh,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:oh,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:ah,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error('Sigma: layer "'.concat(a,'" does \
not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(
a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=Id(o,this.pickingFrameBuffer,i,
a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,v=s.shapeNameToIndex,y=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var b=Nd(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,a?.nodes),x=b.edgeProgram,T=b.createLabelPrograms,S=b.framePass,k=b.variables,_=b.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=x,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(_.map(function(E){return[E.name,E]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:v??null,nodeGlobalShapeIds:y??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),
(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=Jn(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(
i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",H({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)
throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),
this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.
width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},
{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Y0(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&N0(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=is(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},
{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return H({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return H({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return H({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=r,oi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=H(H({},this.internals.settings),a),oi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.
width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Fa(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(J(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+
"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(
u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.
invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=ea(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,g].concat(J(ai(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var v=this.internals.graph.getNodeAttributes(a),y=this.stateManager.getNodeState(a),m=r.size,b=r.shape,x=r.depth,T=r.zIndex,S=r.labelAttachment,k=r.rotationAlignment,_=r.labelRotationAlignment,E=r.color;as(this.stylesDeclaration.nodes,v,y,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,v,y);var w=this.nodeGraphCoords[a],C=r.x!==w.x||r.y!==w.y;if(C&&(w.x=r.x,w.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.
shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),vn(this.internals.nodesWithForcedLabels,a,Yt(r)),vn(this.internals.nodesWithBackdrop,a,ss(r)),C||r.size!==m||r.shape!==b||r.rotationAlignment!==k||r.labelRotationAlignment!==_||r.color!==E){var P,A;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:A=ea(r.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[a,r.x,r.y,r.size,A].concat(J(ai(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var D=this.nodeProgramIndex[a];return D!==void 0&&(this.addNodeToProgram(a,D),this.nodeProgram.invalidateBuffers()),r.zIndex!==T}},{key:"\
refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,f=r.zIndex,g=r.size,p=r.path,v=r.selfLoopPath,y=r.parallelPath,m=r.head,b=r.tail;rs(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),vn(this.internals.edgesWithForcedLabels,a,Yt(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var T=r.size!==g||r.path!==p||r.selfLoopPath!==v||r.parallelPath!==y||r.head!==m||r.tail!==b;if(T)this.addEdgeToProgram(
a,x),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),k=this.internals.graph.target(a),_=this.internals.nodeDataCache[S],E=this.internals.nodeDataCache[k],w=this.edgeTextureIndexCache[a];this.edgeProgram.process(En(this.pickingState,"edge",a),x,_,E,r,w),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(_){return r.addNode(_)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(_){return r.addEdge(_)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var g,p,v=""+u[d],y=(g=this.internals.nodeDataCache[v])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(v),this.internals.attachmentManager&&((p=
this.internals.nodeDataCache[v])!==null&&p!==void 0&&p.labelAttachment||y)&&this.internals.attachmentManager.invalidateNode(v),i){var m=this.nodeProgramIndex[v];if(m===void 0)throw new Error('Sigma: node "'.concat(v,`" can't be repaint`));this.addNodeToProgram(v,m)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,T=b.length;x<T;x++){var S=""+b[x];if(this.updateEdge(S),i){var k=this.edgeProgramIndex[S];if(k===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,k)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},
{key:"scheduleRefresh",value:function(a){return this.refresh(H(H({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof d=="number"&&(r=Math.max(r,d));var g=r/o,p={x:this.width/2,y:this.height/2},v=this.viewportToFramedGraph(a),y=this.viewportToFramedGraph(p);return{angle:s,x:(v.x-y.x)*(1-g)+l,y:(v.y-y.y)*(1-g)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ot(r.cameraState||this.camera.getState(),r.viewportDimensions||
this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=pn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ot(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=pn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(
a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],f=d.x,g=d.y;f<i&&(i=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),
this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=
null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(p){c.e(p)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements=
{}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(ni),dh=rx;var kw=je(qt());function hh(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function ph(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=hh(n,0),i=hh(a,0),o=`
`.concat(na,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function fh(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function mh(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=fh(n,0),i=fh(a,0),o=`
`.concat(na,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function gh(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function yh(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=gh(n,0),i=gh(a,0),o=`
`.concat(na,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var ix="pixels",ox="butt";function sx(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function lx(e){var t,n;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(t=e.tail)!==null&&t!==void 0?t:0,head:(n=e.head)!==null&&n!==void 0?n:0}}function vh(e){var t,n,a,r,i,o,s,l=e??{},c=(t=l.dashColor)!==null&&t!==void 0?t:{attribute:"color"},u=(n=l.gapColor)!==null&&n!==void 0?n:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:ox,p=sx(l.solidExtremities),v=lx(l.solidMargin),y=Ma(c,"dashColor"),m=[d.dashSize,d.gapSize,d.dashOffset].map(function(A){var D;return((D=A.mode)!==null&&D!==void 0?D:ix)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_ali\
gn",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[v.tail,v.head]}],x=J(y.attributes),T=y.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var k=Ma(u,"gapColor");S=k.glsl,x.push.apply(x,J(k.attributes)),T=T||k.needsNodeColors}var _=!("value"in d.dashSize),E=!("value"in d.gapSize),w=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(A){if("value"in d[A])b.push({name:"u_".concat(A),type:"float",value:d[A].value});else{var D;x.push({name:"a_".concat(A),size:1,type:WebGL2RenderingContext.FLOAT,source:d[A].attribute}),b.push({name:"u_".concat(A),type:"float",value:(D=d[A].default)!==null&&D!==void 0?D:0})}});var C=function(D,L){return L?"(v_".concat(D," > 0.0 ? v_").concat(D," : u_").concat(D,")"):"u_".concat(D)},P=`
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
`).concat(g==="round"?`  // Capsule SDF: round caps carved inside the dash length, so a dash never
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
`);return{name:"dashed",glsl:P,uniforms:b,attributes:x,needsNodeColors:T}}function bh(e){var t=e??{},n=t.segments,a=n===void 0?16:n,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Li(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Ts("step"),`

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
`),g=`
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
`,p=`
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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function Is(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(Ts("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function xh(e){var t=e??{},n=t.lengthRatio,a=n===void 0?5:n,r=t.widthRatio,i=r===void 0?4:r,o=t.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var Aw=je(bn());var Lw=je(qt());function Di(e,t){return{type:"number",default:e,variable:t?.variable}}function Sh(e,t){return{type:"color",default:e,variable:t?.variable}}function Mi(e,t){return{type:"string",default:e,variable:t?.variable}}function Th(e,t){return{type:"boolean",default:e,variable:t?.variable}}function Pi(e,t){return{type:{enum:e},default:t,variable:!1}}function kh(e,t){return{type:"array",items:e,minItems:t?.minItems}}function Ns(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function cx(e){if(Array.isArray(e))return Ns(e)}function ux(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function dx(e,t){if(e){if(typeof e=="string")return Ns(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ns(e,t):void 0}}function hx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function la(e){return cx(e)||ux(e)||dx(e)||hx()}function Ni(e){"@babel/helpers - typeof";return Ni=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ni(e)}function Fs(e){return Ni(e)==="object"&&e!==null&&"attribute"in e}function wh(e){return typeof e=="string"}function Ii(e){return Ni(e)==="object"&&e!==null&&"attribute"in e}function fx(e){var t=e.filter(function(y){return y.fill}).length,n=le(t||1),a=e.flatMap(function(y,m){if(y.fill)return[];var b=y.size,x=y.mode,T=x==="pixels",S;return Ii(b)?S="v_borderSize_".concat(m+1):S=le(typeof b=="number"?b:0),T?["  float borderSize_".concat(m+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),r=e.flatMap(function(y,m){return y.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(y,m){return y.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(y,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(y,m){var b=y.color;return Fs(b)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),c=e.map(function(y,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),u=e.map(function(y,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),d=[].concat(la(e.flatMap(function(y,m){var b=y.color;return Fs(b)?["vec4 v_borderColor_".concat(m+1)]:[]})),la(e.flatMap(function(y,m){var b=y.size;return Ii(b)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(y,m){var b=y.color;return wh(b)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat(la(d),la(f)).join(", "),p=Ii(e[0].size),v=`
vec4 layer_border(`.concat(g,`) {
  const float bias = 255.0 / 254.0;

  // Calculate border sizes (using context.shapeSize and context.pixelSize)
`).concat(a,`
`).concat(p?`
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
`);return v}function _h(e){var t,n=(t=e?.borders)!==null&&t!==void 0?t:[];if(n.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=n.flatMap(function(l,c){var u=l.color;return wh(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:La(u)}]:[]}),s=[].concat(la(n.flatMap(function(l,c){var u=l.color;return Fs(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),la(n.flatMap(function(l,c){var u=l.size;return Ii(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:fx(n)}}var Nw={borders:kh({size:Di(.1,{variable:!0}),color:Sh("#000000",{variable:!0}),mode:Pi(["relative","pixels"],"relative"),fill:Th(!1)})};var Lh=je(qt());function gx(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function px(e,t){if(e==null)return{};var n,a,r=gx(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function mx(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Dh(e){var t=mx(e,"string");return typeof t=="symbol"?t:t+""}function Wt(e,t,n){return(t=Dh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Eh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.
getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function Ge(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Eh(Object(n),!0).forEach(function(a){Wt(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Eh(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function zs(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function yx(e){if(Array.isArray(e))return zs(e)}function vx(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function bx(e,t){if(e){if(typeof e=="string")return zs(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?zs(e,t):void 0}}function xx(){throw new TypeError(`Invalid \
attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ws(e){return yx(e)||vx(e)||bx(e)||xx()}function Qe(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Qe=function(i,o,s,l){function c(u,d){Qe(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Qe(e,t,n,a)}function Cn(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(g,p,v,y){var m=p&&p.prototype instanceof s?p:s,b=Object.create(m.prototype);return Qe(b,"_invoke",(function(x,T,S){var k,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(L,I){return k=L,_=0,E=e,A.n=I,o}};function D(L,I){for(_=L,E=I,t=0;!P&&w&&!O&&t<C.length;t++){var O,F=C[t],z=A.p,G=F[2];L>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=L<2&&z<F[1])?(_=0,A.v=I,A.n=F[1]):z<G&&(O=L<3||F[0]>I||I>G)&&(F[4]=L,F[5]=I,A.n=G,
_=0))}if(O||L>1)return o;throw P=!0,I}return function(L,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),_=I,E=O;(t=_<2?e:E)||!P;){k||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,k){if(_||(L="next"),t=k[L]){if(!(t=t.call(k,E)))throw TypeError("iterator result is not an object");if(!t.done)return t;E=t.value,_<2&&(_=0)}else _===1&&(t=k.return)&&t.call(k),_<2&&(E=TypeError("The iterator does not provide a '"+L+"' method"),_=1);k=e}else if((t=(P=A.n<0)?E:x.call(T,A))!==o)break}catch(F){k=e,_=1,E=F}finally{w=1}}return{value:t,done:P}}})(g,v,y),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(Qe(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Qe(g,r,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Qe(d,"constructor",c),Qe(c,"constructor",l),l.displayName=
"GeneratorFunction",Qe(c,r,"GeneratorFunction"),Qe(d),Qe(d,r,"Generator"),Qe(d,a,function(){return this}),Qe(d,"toString",function(){return"[object Generator]"}),(Cn=function(){return{w:i,m:f}})()}function zi(e){return zi=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},zi(e)}function Mh(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Mh=function(){return!!e})()}function Sx(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Tx(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Sx(e)}function kx(e,t,n){return t=zi(t),Tx(e,Mh()?Reflect.construct(t,n||[],zi(e).constructor):t.apply(e,n))}function Gs(e,t){return Gs=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,
n},Gs(e,t)}function wx(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Gs(e,t)}function Ph(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Ah(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Dh(a.key),a)}}function Ih(e,t,n){return t&&Ah(e.prototype,t),n&&Ah(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Ch(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function Us(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Ch(i,a,r,o,s,"next",l)}function s(l){Ch(i,a,r,o,s,"throw",l)}o(void 0)})}}var Hs={size:{
mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},_x=1;function Os(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),n&&i.setAttribute("crossOrigin",n),i.src=e})}function Ex(e){return Bs.apply(this,arguments)}function Bs(){return Bs=Us(Cn().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,g,p,v=arguments;return Cn().w(function(y){for(;;)switch(y.n){case 0:if(n=v.length>1&&v[1]!==void 0?v[1]:{},a=n.size,r=n.crossOrigin,r!=="use-credentials"){y.n=2;break}return y.n=1,fetch(t,{credentials:"include"});case 1:i=y.v,y.n=4;break;case 2:return y.n=3,fetch(t);case 3:i=y.v;case 4:return y.n=5,i.text();case 5:if(o=y.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("he\
ight"),!(!c||!u)){y.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=Os(g),p.finally(function(){return URL.revokeObjectURL(g)}),y.a(2,p)}},e)})),Bs.apply(this,arguments)}function Ax(e){return $s.apply(this,arguments)}function $s(){return $s=Us(Cn().m(function e(t){var n,a,r,i,o,s,l=arguments;return Cn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?l[1]:{},r=a.size,i=a.crossOrigin,o=((n=t.split(/[#?]/)[0].split(".").pop())===null||n===void 0?void 0:n.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,Ex(t,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,Os(t,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,Os(t,{crossOrigin:i});case 7:s=
c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),$s.apply(this,arguments)}function Cx(e,t,n){var a=n.objectFit,r=n.size,i=n.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=t.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function Rx(e,t,n){for(var a=t.canvas,r=a.width,i=a.height,o=[],s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=0,g=e.length;f<g;f++){var p=e[f],v=p.key,y=p.image,m=p.sourceSize,b=p.sourceX,x=p.sourceY,T=p.destinationSize,S=T+_x;l+S>i||s+S>r&&l+S+c>i||(s+S>r&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:v,image:y,sourceX:b,sourceY:x,sourceSize:m,destinationX:s,destinationY:l,destinationSize:T}),d[v]={x:s,y:l,size:T},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var k=u,_=l+c,E=0,w=o.length;E<w;E++){var C=o[E],P=C.image,A=C.sourceSize,D=C.sourceX,L=C.sourceY,I=C.destinationSize,O=C.
destinationX,F=C.destinationY,z=I/A,G=Math.max(D,0),W=Math.max(L,0),K=Math.min(D+A,P.width)-G,V=Math.min(L+A,P.height)-W;t.drawImage(P,G,W,K,V,O+(G-D)*z,F+(W-L)*z,K*z,V*z)}return{atlas:d,texture:t.getImageData(0,0,k,_),cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u}}}function Lx(e,t,n){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:Ge({},a),textures:Ws(r.slice(0,-1)),cursor:Ge({},i)},s=[];for(var l in t){var c,u=t[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(Ge({key:l},u))}}for(var f=function(){var p=Rx(s,n,o.cursor),v=p.atlas,y=p.texture,m=p.cursor;o.cursor=m;var b=[];s.forEach(function(x){v[x.key]?o.atlas[x.key]=Ge(Ge({},v[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(y),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},n.clearRect(0,0,n.canvas.width,n.canvas.height))};s.length;)f();return o}var Dx=(function(){function e(){Ph(this,e),this.canvas=document.createElement("canvas"),this.context=
this.canvas.getContext("2d",{willReadFrequently:!0})}return Ih(e,[{key:"getCorrectionOffset",value:function(n,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(n,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=i[u*a+d];c+=f,s+=f*d,l+=f*u}var g=s/c,p=l/c;return{x:g-a/2,y:p-a/2}}}])})(),Fi=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Ph(this,t),n=kx(this,t),Wt(n,"canvas",document.createElement("canvas")),Wt(n,"ctx",n.canvas.getContext("2d",{willReadFrequently:!0})),Wt(n,"corrector",new Dx),Wt(n,"imageStates",{}),Wt(n,"textures",[n.ctx.getImageData(0,0,1,1)]),Wt(n,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),Wt(n,"atlas",{}),n.options=Ge(Ge({},Hs),a),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n}return wx(
t,e),Ih(t,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=Lx({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(t.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var n=Us(Cn().m(function r(i){var o,s;return Cn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,Ax(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=Ge({status:"ready",image:s},Cx(
s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return n.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(Lh.EventEmitter);Wt(Fi,"NEW_TEXTURE_EVENT","newTexture");var Ow={name:Mi("image"),drawingMode:Pi(["image","color"],"image"),padding:Di(0),colorAttribute:Mi("color"),imageAttribute:Mi("image")},Mx={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"\
image"},Bw=Ge(Ge({},Hs),{},{drawingMode:"image",shapeFactory:Kt,backgroundLayerFactory:Da,padding:0,colorAttribute:"color",imageAttribute:"image"}),Px=["textureManager","textureManagerOptions"];function Ix(e){var t=6,n=6;if(e==="image")return t;for(var a=0,r=0;r<e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return t+i*n}function Nx(e,t){var n=e.name,a=e.drawingMode,r=e.padding,i=le(1+2*r),o=Math.max(1,t),s="u_atlas_".concat(n),l="layer_".concat(n),c="v_texture_".concat(n),u="v_textureIndex_".concat(n),d="v_color_".concat(n),f=Ws(new Array(o)).map(function(y,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),p=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),v=`
// Texture atlas uniform - declared here because generator doesn't support sampler2D arrays
uniform sampler2D `.concat(s,"[").concat(o,`];

vec4 `).concat(l,"(").concat(p,`) {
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
    `).concat(g,`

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
`);return v}function Rh(e,t){var n=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,t),c=[],u=[{name:"texture_".concat(n),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(n),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(n),size:4,type:s,normalized:!0,source:r}),{name:n,uniforms:c,attributes:u,glsl:Nx(e,l)}}function Nh(e){var t=Ge(Ge({},Mx),e||{}),n=t.textureManager,a=t.textureManagerOptions,r=px(t,Px),i=r,o=1,s=Rh(i,o),l=n??new Fi(Ge(Ge({},Hs),a));return Ge(Ge({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,g=u.requestRefresh,p=[],v=[],y={},m=Ix(i.name),b=function(){for(;p.length<v.length;){var S=d.createTexture();S&&p.push(S)}for(var k=0;k<v.length;k++)d.activeTexture(d.TEXTURE0+m+k),d.bindTexture(d.TEXTURE_2D,p[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,v[k]),d.generateMipmap(d.TEXTURE_2D)},x=function(S){var k=S.atlas,_=S.
textures,E=_.length!==v.length;y=k,v=_,E&&(o=_.length||1,f()),b(),g()};return{init:function(){l.on(Fi.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),y=l.getAtlas(),v=l.getTextures(),b()},beforeRender:function(){for(var S=0;S<v.length;S++)d.activeTexture(d.TEXTURE0+m+S),d.bindTexture(d.TEXTURE_2D,p[S]);var k=u.getUniformLocation("u_atlas_".concat(i.name));k&&d.uniform1iv(k,Ws(new Array(v.length||1)).map(function(_,E){return m+E}))},regenerate:function(){return Rh(i,o)},getAttributeData:function(S,k){var _=S[i.imageAttribute];if(k==="__texture__"){var E=_?y[_]:void 0;if(E&&typeof E.textureIndex=="number"){var w=v[E.textureIndex],C=w.width,P=w.height;return[E.x/C,E.y/P,E.size/C,E.size/P]}return[0,0,0,0]}if(k==="__textureIndex__"){var A;typeof _=="string"&&!y[_]&&l.registerImage(_);var D=_?y[_]:void 0;return(A=D?.textureIndex)!==null&&A!==void 0?A:0}return null},kill:function(){l.off(Fi.NEW_TEXTURE_EVENT,x);for(var S=0,k=p;S<k.length;S++){var _=k[S];d.deleteTexture(
_)}p=[]}}}})}var Fx=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],Gh=["ne","nw","se","sw"],Fh=["alert","count","lock","text","icon"],zx={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},Gx={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},Ox=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,Oh=/^[a-z0-9][a-z0-9_-]{0,40}$/,Bh=/^[a-z0-9][a-z0-9:_-]{0,80}$/,Bx=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,$x=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,we=e=>e&&typeof e==
"object"&&!Array.isArray(e),Wx=/^(?:\/|\.\/|data:image\/)/i,Xa=e=>typeof e=="string"&&Wx.test(e)&&!/[\u0000-\u001f]/.test(e),Ux=e=>e?.startsWith("custom:")&&Oh.test(e.slice(7))?`custom/${e.slice(7)}`:Bh.test(e||"")?e.replace(/:/g,"-"):null;function Gi(e,t){if(!Bh.test(e||"")||!Ox.test(t||""))return null;let n=Ux(e);if(!n)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(t)?t:`${t}.svg`;return`/explore/icons/${n}/${a}`}function Oi(e,t){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Xa(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Xa(e)?{asset:e}:null;let n=e.lastIndexOf("/"),a=n>0?e.slice(n+1):e;return n>0?{set:e.slice(0,n),name:a}:{set:t,name:a}}function Hx(e,t,n){if(!Oh.test(e))return n.push(`symbols.iconSets: bad set name ${e}`),null;if(!we(t))return n.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof t.license!="string"||!t.license.trim())return n.push(`symbols.iconSets.${e}: a "license" field is required for custom and packag\
e icons (set ignored)`),null;let a=typeof t.package=="string"?t.package.trim():null;if(a&&!Bx.test(a))return n.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof t.dir=="string"?t.dir.replace(/^\/+|\/+$/g,""):"";return r&&!$x.test(r)?(n.push(`symbols.iconSets.${e}: bad folder path`),null):{license:t.license.trim(),name:t.name||e,url:t.source||null,attribution:t.attribution||null,custom:!a,package:a,dir:r,suffix:typeof t.suffix=="string"?t.suffix:""}}function $h(e,t,n){if(!we(e)||e.enabled===!1)return null;let a={...zx};for(let[c,u]of Object.entries(we(e.iconSets)?e.iconSets:{})){let d=Hx(c,u,t);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||t.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=we(e.status)?e.status:{},o={...Gx};for(let[c,u]of Object.entries(we(i.colors)?i.colors:{})){let d=n(u);d?o[c]=d:t.push(`symbols.status.colors.${c}: invalid colour`)}let s=we(e.fields)?e.fields:{},l=(c,u)=>c===
!1?null:we(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:n(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:we(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:we(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:we(e.legend)?e.legend:{}}}function Wh(e,t,n){switch(e){case"frame":if(Fx.includes(t)||we(t)&&typeof t.path=="string"&&t.path.length<4e3)return t;n(`unknown frame ${JSON.stringify(t)}`);return;case"frameDash":if(["solid","dashed"].includes(t))return t;n("frameDash must be solid or dashed");return;case"status":if(typeof t=="string"||we(t)&&typeof t.property==
"string")return t;n("status must be a key or {property}");return;case"glyph":if(t===null||typeof t=="string"||we(t)&&typeof t.property=="string")return t;n("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(t===null||Xa(t)||we(t)&&typeof t.property=="string")return t;n("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(t))return t;n("imageFit must be cover or contain");return;case"sidc":if(typeof t=="string"||we(t)&&typeof t.property=="string")return t;n("sidc must be a code or {property}");return;case"corners":{if(!we(t)){n("corners must be an object");return}let a={};for(let[r,i]of Object.entries(t)){if(!Gh.includes(r)){n(`unknown corner ${r}`);continue}if(i===null){a[r]=null;continue}if(!we(i)||!Fh.includes(i.kind)){n(`corner ${r}: kind must be one of ${Fh.join(", ")}`);continue}a[r]=i}return a}}return t}var lt=(e,t)=>t==="id"?e.id:e.properties?.[t],zh=(e,t)=>(e||"{}").replace(
"{}",typeof t=="number"?Number.isInteger(t)?String(t):t.toFixed(1):String(t));function Ya(e,t,n,a){let r=typeof t.status=="string"?t.status:we(t.status)?lt(e,t.status.property):n.statusProperty?lt(e,n.statusProperty):null,i=r!=null&&n.statusColors[r]||a,o=t.glyph;if(we(o)){let g=lt(e,o.property);o=we(o.map)?o.map[String(g)]??o.default??null:g??null}let s=Oi(o??t.icon??null,n.defaultSet),l=s&&(s.asset?Xa(s.asset):n.sets[s.set]&&Gi(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=t.image;we(c)&&(c=lt(e,c.property)),c=Xa(c)?c:null;let u=[];for(let g of Gh){let p=t.corners?.[g];if(!p)continue;let v=null;if(p.kind==="count"){let m=Number(p.property?lt(e,p.property):p.value);if(!Number.isFinite(m))continue;v=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?lt(e,p.property):p.text;if(m==null||m==="")continue;v=String(m).slice(0,4)}if(p.when&&!(lt(e,p.when.property)===p.when.value||String(lt(e,p.when.property))===String(p.when.value)))continue;let y=p.kind==="icon"?Oi(p.
icon,n.defaultSet):null;u.push({corner:g,kind:p.kind,text:v,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:y&&n.sets[y.set]&&Gi(y.set,y.name)?`${y.set}/${y.name}`:null})}let d=t.sidc;we(d)?d=lt(e,d.property):d==null&&n.milsymbol&&(d=lt(e,n.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"composed",frame:t.frame||"circle",fill:i,dash:t.frameDash==="dashed",glyph:l,glyphColor:n.glyphColor,image:c,imageFit:t.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:Uh(f)}}function Uh(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${jx(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(t=>`${t.corner}:${t.kind}:${t.text??""}:${t.color}:${t.icon||""}`)].join("|")}function jx(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(
36)}function Hh(e,t){if(!e)return 0;let n=0;return e.fields.uid&&t<=e.fields.uid.maxRatio&&(n=1),e.fields.quantity?.property&&t<=e.fields.quantity.maxRatio&&(n=2),n}function jh(e,t,n,a){if(!n||a===0)return t;let r=[t],i=n.fields.uid;if(i&&a>=1){let s=lt(e,i.property);s!=null&&s!==""&&String(s)!==t&&r.push(`[${zh(i.format,s)}]`)}let o=n.fields.quantity;if(o?.property&&a>=2){let s=lt(e,o.property);s!=null&&s!==""&&r.push(zh(o.format,s))}return r.join("  ")}function Vh(e,t,n,a){let r=Ya(e,t,n,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:Uh({...i,corners:[]})}}var qh=e=>{let t=/^#?([0-9a-f]{6})/i.exec(e||"");if(!t)return .5;let n=parseInt(t[1],16),a=[n>>16,n>>8&255,n&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},ca=new Map,js=new Map;function Vs(e){if(js.has(e))return js.get(e);let t=new Promise(n=>{let a=new Image;a.onload=()=>n(a),a.onerror=()=>n(null),a.src=e});return js.set(e,t),t}function Kh(e,t,n){let a=`${e}|${t}`;if(ca.has(a))return ca.get(a);let r=Oi(e,n);if(r?.asset){let s=Vs(r.asset);return ca.set(a,s),s}let i=r&&Gi(r.set,r.name);if(!i)return ca.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=Vs(i);return ca.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,t).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;
c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return ca.set(a,o),o}function Bi(e,t,n=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=n+r*2*Math.PI/e;r?a.lineTo(t*Math.cos(i),t*Math.sin(i)):a.moveTo(t*Math.cos(i),t*Math.sin(i))}return a.closePath(),a}function Vx(e,t){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-t,-t).scale(2*t/100)),a}let n=new Path2D;switch(e){case"square":{let a=t*.86;return n.rect(-a,-a,2*a,2*a),n}case"rectangle":return n.rect(-t,-t*.66,2*t,t*1.32),n;case"diamond":return Bi(4,t*1.12);case"hexagon":return Bi(6,t,0);case"octagon":return Bi(8,t,Math.PI/8);case"triangle":return Bi(3,t*1.15);case"shield":return n.moveTo(-t*.85,-t*.85),n.lineTo(t*.85,-t*.85),n.lineTo(t*.85,t*.1),n.quadraticCurveTo(t*.8,t*.75,0,t),n.quadraticCurveTo(-t*.8,t*.75,-t*.85,t*.1),n.closePath(),n;case"quatrefoil":{let a=t*.48,r=t*.55,i=Math.SQRT1_2,
o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[f,g]=d(l-Math.PI/4),[p,v]=d(l+Math.PI/4),y=Math.atan2(g-u,f-c),m=Math.atan2(v-u,p-c);s===0&&n.moveTo(f,g),n.arc(c,u,r,y,m<y?m+2*Math.PI:m,!1)}return n.closePath(),n}default:return n.arc(0,0,t,0,2*Math.PI),n}}var qx={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},$i=class{constructor({size:t=96,defaultSet:n="lucide",onReady:a=()=>{}}={}){this.size=t,this.defaultSet=n,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:t,defaultSet:n}){t&&t!==this.size&&(this.size=t,this.cache.clear()),n&&(this.defaultSet=n)}get(t){let n=this.cache.get(t.key);if(n)return n.ready?n:null;let a={ready:!1};return this.cache.set(t.key,a),this.compose(t).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(t.key)}).catch(r=>{console.warn("symbol",t.key,r)}),null}async compose(t){let n=this.size,a=document.createElement("canvas");a.
width=a.height=n;let r=a.getContext("2d");t.kind==="milsymbol"?await this.drawMil(r,t.sidc,n):await this.drawComposed(r,t,n);let i=document.createElement("canvas");i.width=i.height=n;let o=i.getContext("2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(t,n,a){let r=a*.34,i=Math.max(2,a*.045);t.save(),t.translate(a/2,a/2);let o=Vx(n.frame,r);if(t.globalAlpha=n.dash?.7:1,t.fillStyle=n.fill,t.fill(o),t.globalAlpha=1,n.image){let s=await Vs(n.image);if(s){t.save(),t.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=n.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,g=u*d;t.drawImage(s,-f/2,-g/2,f,g),t.restore()}}if(t.lineWidth=i,t.strokeStyle=n.dash?"#FFFFFF":qh(n.fill)>.45?"#111827":"#F4F6FA",t.lineJoin="round",n.dash&&t.setLineDash([a*.075,a*.05]),t.stroke(o),t.setLineDash([]),n.glyph){let s=n.glyphColor||(qh(n.fill)>
.45?"#111827":"#FFFFFF"),l=await Kh(n.glyph,s,this.defaultSet);if(l){let c=r*1.05;t.drawImage(l,-c/2,-c/2,c,c)}}t.restore();for(let s of n.corners||[])await this.drawBadge(t,s,a)}async drawBadge(t,n,a){let[r,i]=qx[n.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;t.beginPath(),t.arc(s,l,o,0,2*Math.PI),t.fillStyle=n.color,t.fill(),t.lineWidth=Math.max(1.5,a*.025),t.strokeStyle="#FFFFFF",t.stroke();let c=n.kind==="alert"?"!":n.text;c&&(t.fillStyle="#FFFFFF",t.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,s,l+o*.06));let u=n.kind==="lock"?"lucide/lock":n.kind==="icon"?n.icon:null;if(u){let d=await Kh(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;t.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(t,n,a){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(n,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);t.drawImage(
o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var Kx=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Vh:Ya,qs=1,Xh=["circle","square","diamond","triangle","hexagon"],Xx=new Set(["circle","square","diamond","triangle"]),Yh=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Zh=new Set(["color","width","dash","arrow","curvature","opacity","label"]),Yx=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Zx=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),Jx={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},Qx={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",
hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Za={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},e1=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,t1=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,n1=e=>typeof e=="string"&&(e1.test(e)||t1.test(e)),Ja=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function a1(e,t){let n=2166136261;for(let a=0;a<e.length;a++)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)%t}function Jh(e,{theme:t}={}){let n=[],a=e;if(typeof a=="string")try{
a=JSON.parse(a)}catch(b){n.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(n.push("style config must be an object"),a={}),a.version!==qs&&n.push(`style config version ${a.version} is not ${qs}; reading it as v${qs}`);let r=t||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&n.push(`unknown theme ${a.theme}`),"light")),i=Qx[r],o=Jx[r],s={...Za.nodeDefaults,...vt(a.nodeDefaults)?a.nodeDefaults:{}},l={...Za.linkDefaults,...vt(a.linkDefaults)?a.linkDefaults:{}};s.label={...Za.nodeDefaults.label,...vt(s.label)?s.label:{}};let c=Qa(a.background,r,n,"background")||i.background;Xh.includes(s.shape)||(n.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(vt(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:a1(b,o.length)),o[u.get(b)%o.length]),f=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!vt(x)||!vt(x.apply)){n.push(`rule ${x?.id??b}: needs wh\
en/apply`);continue}let T=Ks(x.when??{},n,x.id??b);if(!T)continue;let S=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),k=S==="link"?Zh:S==="node"?Yh:new Set([...Yh,...Zh]),_={};for(let[E,w]of Object.entries(x.apply)){if(!k.has(E)){n.push(`rule ${x.id??b}: unknown channel ${E}`);continue}if(E==="color"||E==="borderColor"){let C=Qa(w,r,n,`rule ${x.id??b} ${E}`);C&&(_[E]=C);continue}if(E==="shape"&&!Xh.includes(w)){n.push(`rule ${x.id??b}: unknown shape ${w}`);continue}if((E==="size"||E==="width")&&vt(w)){let C=r1(w,n,x.id??b);C&&(_[E]=C);continue}if((E==="size"||E==="width"||E==="opacity"||E==="borderWidth")&&typeof w!="number"){n.push(`rule ${x.id??b}: ${E} must be a number or scale`);continue}if(E==="dash"&&!["solid","dashed","dotted"].includes(w)){n.push(`rule ${x.id??b}: unknown dash ${w}`);continue}if(Yx.has(E)){let C=Wh(E,w,P=>n.push(`rule ${x.id??b}: ${P}`));C!==void 0&&(_[E]=C);continue}_[E]=w}f.push({id:x.id??`rule-${b}`,kind:S,when:T,apply:_,raw:x})}let g=(b,x)=>{
for(let T of f)if(!(T.kind&&T.kind!==b.kind)&&T.when(b)){for(let[S,k]of Object.entries(T.apply))x[S]=typeof k=="function"?k(b,x[S]):S==="corners"?{...x.corners||{},...k}:k;x._rules.push(T.id)}return x},p=$h(a.symbols,n,b=>Qa(b,r,null));function v(b){let x={color:Qa(s.color,r,null)||d(b.type),size:Ja(s.size,6),shape:s.shape,opacity:Ja(s.opacity,1),borderColor:s.borderColor,borderWidth:Ja(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(b,x),x.renderShape=Xx.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),p&&(x.symbol=Kx(b,x,p,x.color)),x}function y(b){let x={color:Qa(l.color,r,null)||i.link,width:Ja(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Ja(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(b,x)}function m(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,T)=>T[1]-x[1]||x[0].localeCompare(T[0])).map(([x,T])=>{let S=v({kind:"\
node",type:x,properties:{}});return{type:x,count:T,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:r,symbols:p,colors:{...i,background:c},nodeStyle:v,linkStyle:y,legend:m,warnings:n,typeColor:d,settings:{...Za.lod,...vt(a.lod)?a.lod:{},highlight:{...Za.highlight,...vt(a.highlight)?a.highlight:{}}}}}var vt=e=>e&&typeof e=="object"&&!Array.isArray(e);function Qa(e,t,n,a){return e==null?null:(vt(e)&&(e=e[t]??e.dark??e.light),n1(e)?e:(n?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function r1(e,t,n){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="string"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return t.push(`rule ${n}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=d(s),g=d(l);return(p,v)=>{let y=Number(p.properties?.[a]);if(!Number.isFinite(y)||r==="log"&&y<=0)return v;let m=g===f?0:Math.
max(0,Math.min(1,(d(y)-f)/(g-f)));return c+m*(u-c)}}function Ks(e,t,n){if(!vt(e))return t.push(`rule ${n}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"or":{if(!Array.isArray(i))return t.push(`rule ${n}: ${r} needs a list`),null;let o=i.map(s=>Ks(s,t,n));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=Ks(i,t,n);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!Zx.has(o))return t.push(`rule ${n}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(
s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return t.push(`rule ${n}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var Wi=class{constructor(t,{onNodeAdded:n=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=t,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:n,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(t,n=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of t.items)a.kind==="node"&&this.#t(a,n.get(a.id));for(let a of t.items)a.kind==="link"&&this.#e(a);this.deltaSeq=t.deltaCursor||0}applyDelta(t){if(t.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(t.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let n=globalThis.performance?.now?.()??Date.now();for(let a of t.upserts||[])a.kind==="node"&&this.#t(a);for(let a of t.upserts||[])a.kind==="link"&&this.#e(a);for(let a of t.removes||[])this.#n(a);return this.deltaSeq=t.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=
(t.upserts?.length||0)+(t.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-n,{ok:!0}}addItems(t){for(let n of t)n.kind==="node"&&this.#t(n);for(let n of t)n.kind==="link"&&this.#e(n)}#t(t,n){let a=this.graph,r=a.hasNode(t.id);if(this.items.set(t.id,t),r)a.mergeNodeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);else{let i=n||(typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null);a.addNode(t.id,{item:t,type:t.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(t);let o=this.pendingLinks.get(t.id);if(o){this.pendingLinks.delete(t.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(t){let n=this.graph;if(this.items.set(t.id,t),n.hasEdge(t.id)){let[a,r]=n.extremities(t.id);if(a===t.fromId&&r===t.toId){n.mergeEdgeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);return}n.dropEdge(t.id)}if(n.hasNode(t.fromId)&&n.hasNode(t.toId))n.addDirectedEdgeWithKey(t.id,t.fromId,t.toId,{item:t,
type:t.type}),this.hooks.onItemChanged(t,!0);else for(let a of[t.fromId,t.toId])n.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(t.id))}#n(t){let n=this.graph,a=this.items.get(t);if(this.items.delete(t),n.hasNode(t)){for(let r of n.edges(t)){let i=this.items.get(r);if(n.dropEdge(r),i){let o=i.fromId===t?i.toId:i.fromId;for(let s of[t,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(t).add(r)}}n.dropNode(t),this.hooks.onNodeRemoved(t)}else n.hasEdge(t)&&n.dropEdge(t);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(t)}};function Xs(e,t){let n=new Set([t]),a=new Set;return e.hasNode(t)?(e.forEachEdge(t,(r,i,o,s)=>{a.add(r),n.add(o===t?s:o)}),{nodes:n,links:a}):{nodes:n,links:a}}var iS=je(Qs(),1),oS=je(il(),1);var zf=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",jt=10;function nr(e="auto",t="force"){return zf?t==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:t==="circular"?"slope":t==="hyperbolic"?"straight":"orthogonal"}function ol(e="auto",t="force"){if(t==="bundle")return!0;let n=nr(e,t);return n==="orthogonal"||n==="rounded"||t==="circular"||t==="hyperbolic"}function Yi(e,t,n){let a=t.x-e.x,r=t.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*n,y:e.y+r/i*n}}function on(e,t=0,n=null){if(n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.w)&&Number.isFinite(n.h))return n;let a=Math.max(0,t||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function Ln(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Dn(e,t){let n=Ln(e),a=t.x-n.x,r=t.y-n.y;return Math.abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:n.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:n.y,side:a>=0?"e":"w"}}function Zi(e,t=jt){return e.side==="n"?{x:e.x,y:e.
y-t}:e.side==="s"?{x:e.x,y:e.y+t}:e.side==="w"?{x:e.x-t,y:e.y}:{x:e.x+t,y:e.y}}function sn(e){let t=[];for(let n of e){let a=t[t.length-1];if(a&&Math.hypot(a.x-n.x,a.y-n.y)<1e-6)continue;let r=t[t.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-n.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-n.y)<1e-6)){t[t.length-1]=n;continue}t.push(n)}return t}function Gf(e,t,n,a){return e.y+e.h+jt<=t.y?(e.y+e.h+t.y)/2:t.y+t.h+jt<=e.y?(t.y+t.h+e.y)/2:(n.y+a.y)/2}function Of(e,t,n,a){return e.x+e.w+jt<=t.x?(e.x+e.w+t.x)/2:t.x+t.w+jt<=e.x?(t.x+t.w+e.x)/2:(n.x+a.x)/2}function F1(e,t,{sourceRadius:n=0,targetRadius:a=0,layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=Yi(e,t,n),l=Yi(t,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",f=Math.abs(d?u:c),g=Math.min(f*o,f*.35);if(d){let v=u>=0?1:-1;return[s,{x:s.x,y:s.y+v*g},{x:l.x,y:l.y-v*g},l]}let p=c>=0?1:-1;return[s,{x:s.x+p*g,y:s.y},{x:l.x-p*g,y:l.y},l]}function z1(e,t,n){
let a=Ln(e),r=Ln(t);if(n){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?t.y:t.y+t.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?t.x:t.x+t.w,y:r.y,side:i?"w":"e"}}}function G1(e,t,n={}){let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=n.orientation!=="left"&&n.orientation!=="right",{a:o,b:s}=z1(a,r,i),l=Zi(o),c=Zi(s);if(i){let d=Gf(a,r,l,c);return sn([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=Of(a,r,l,c);return sn([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function O1(e,t,n,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>Bf(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(ut(t),ut(n)),l=Math.max(ut(t),ut(n)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(f=>({...f}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],
y:u},!sl(d,a))return sn(d)}return null}function B1(e,t,n={}){if(n.layoutKind==="hierarchy"||n.layoutKind==="force"){let d=Math.abs((e.y??0)-(t.y??0))<=Math.abs((e.x??0)-(t.x??0))*.2,f=G1(e,t,{...n,orientation:d?"right":n.orientation||"down"}),g=(n.obstacles||[]).filter(y=>y&&y!==n.sourceBox&&y!==n.targetBox);if(!g.length||!sl(f,g))return f;let p=on(e,n.sourceRadius||0,n.sourceBox),v=on(t,n.targetRadius||0,n.targetBox);return Math.abs(ut(p)-ut(v))<=Math.max(p.h,v.h)*.75?$1(p,v,g)||f:O1(f,p,v,g)||f}let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=Dn(a,Ln(r)),o=Dn(r,Ln(a)),s=Zi(i),l=Zi(o),c=i.side==="n"||i.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=Gf(a,r,s,l);return sn([i,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=Of(a,r,s,l);return sn([i,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return sn(c?[i,s,{x:s.x,y:l.y},l,o]:[i,s,{x:l.x,y:s.y},l,o])}function ut(e){return e.y+e.h/2}function Ff(e){return e.x+e.w/2}function Bf(e,t,n,a=3){let r=n.x-a,i=n.y-a,o=n.x+n.w+a,s=n.y+n.h+a;if(Math.abs(e.y-t.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,t.x);return Math.max(e.x,t.x)>r&&l<o}if(Math.abs(e.x-t.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,t.y);return Math.max(e.y,t.y)>i&&l<s}return!1}function sl(e,t){for(let n=1;n<e.length;n++)for(let a of t)if(Bf(e[n-1],e[n],a))return!0;return!1}function $1(e,t,n){let a=[e,t,...n.filter(c=>Math.abs(ut(c)-ut(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-jt-6,i+jt+6,r-jt-18,i+jt+18],s=null,l=1/0;for(let c of o){let u={x:Ff(e),y:c<ut(e)?e.y:e.y+e.h,side:c<ut(e)?"n":"s"},d={x:Ff(t),y:c<ut(t)?t.y:t.y+t.h,side:c<ut(t)?"n":"s"},f=sn([u,{x:u.x,y:c},{x:d.x,y:c},d]),g=n.filter(p=>sl(f,[p])).length;if(g<l&&(l=g,s=f),!g)return f}return s}function Xi(e,t,n){let a=(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y);return Math.abs(a)<1e-6?0:a>0?1:2}function ll(e,t,n,a){let r=Xi(e,t,n),i=Xi(e,t,a),o=Xi(n,a,e),s=Xi(n,a,t);if(!(r!==i&&o!==s))return null;let l=(e.x-t.x)*(n.y-a.y)-(e.y-t.y)*(n.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-n.x)*(n.y-a.y)-(e.y-n.y)*(n.x-a.x))/l,u=((e.x-n.x)*(e.y-t.y)-(e.y-n.y)*(e.x-t.x))/l,d={x:e.x+c*(t.x-e.x),y:e.y+c*(t.y-e.y)},f=3;return Math.hypot(d.x-e.x,d.y-e.y)<f||Math.hypot(d.x-t.x,d.y-t.y)<f||Math.hypot(d.x-n.x,d.y-n.y)<f||Math.hypot(d.x-a.x,d.y-a.y)<f?null:d}function W1(e,t,n,a){let r=Math.abs(e.y-t.y)<.8&&Math.abs(n.y-a.y)<.8&&Math.abs(e.y-n.y)<.8,i=Math.abs(e.x-t.x)<.8&&Math.abs(n.x-a.x)<.8&&Math.abs(e.x-n.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,t.x),Math.max(n.x,a.x))-Math.max(Math.min(e.x,t.x),Math.min(n.x,a.x))):Math.max(0,Math.min(Math.max(e.y,t.y),Math.max(n.y,a.y))-Math.max(Math.min(e.y,t.y),Math.min(n.y,a.y)))}function U1(e,t){return e.source===t.source||e.source===t.target||e.target===t.source||e.target===t.target}function cl(e=[]){let t=0,n=0,a=0,r=0;for(let i=0;i<
e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],f=s[c],g=l[u-1],p=l[u];if(W1(d,f,g,p)>6){U1(e[i],e[o])?r++:a++;continue}if(!ll(d,f,g,p))continue;t++;let m=Math.abs(Math.atan2(f.y-d.y,f.x-d.x)-Math.atan2(p.y-g.y,p.x-g.x))*180/Math.PI;Math.min(m%180,180-m%180)<75&&n++}}return{crossings:t,shallow:n,overlaps:a,sharedBuses:r}}function $f(e=[],t=7){let n=e.map(()=>[]);if(!zf)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=ll(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let f=u?i:o,g=u?s:l,p=u?a:r,v=f[g-1],y=f[g],m=Math.min(Math.abs(c.x-v.x),Math.abs(y.x-c.x)),b=Math.max(2.5,Math.min(t,m-.75));m<3||n[p].push({seg:g,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:n[r],hops:n[r].length}))}function Wf(e=[]){return e.reduce((t,n)=>t+(n.jumps?.length||n.hops||0),0)}function H1(e=[]){let t=[];for(let n=0;n<e.length;n++)for(let a=n+1;a<e.length;a++){let r=e[n].points||[],i=e[a].points||[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=ll(r[o-1],r[o],i[s-1],i[s]);l&&t.push(l)}}return t}function Uf(e=[],t=12){return H1(e).map(n=>({x:n.x-t,y:n.y-t,w:t*2,h:t*2}))}function ul(e,t,n={}){
let a=nr(n.routing,n.layoutKind);if(a==="orthogonal"||a==="rounded")return B1(e,t,n);if(a==="straight"){let r=Yi(e,t,n.sourceRadius||0),i=Yi(t,e,n.targetRadius||0);return[r,i]}return n.layoutKind==="circular"&&a==="slope"?j1(e,t,n):F1(e,t,n)}function j1(e,t,n={}){let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=Dn(a,Ln(r)),o=Dn(r,Ln(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,f=Math.min(90,d*.38),g={x:s-u/d*f,y:l+c/d*f},p={x:s+u/d*f,y:l-c/d*f},v=n.center||{x:(e.x+t.x)/2,y:(e.y+t.y)/2},y=Math.hypot(g.x-v.x,g.y-v.y)>=Math.hypot(p.x-v.x,p.y-v.y)?g:p;return[i,y,o]}function Hf(e,t,n="down"){let a=nr(e,t),r=n!=="left"&&n!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&t==="hierarchy"?r?"slopeDown":"slopeSide":null}var V1=["right","above","below","left"],jf=["above2","below2"];var Vf=[.5,.38,.62,.26,.74,.18,.82,.12,.88],qf=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],Zf=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Mn(e,t){return Math.max(t,String(e||"").length*t*.72)}function q1(e,t,n=2){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function Jf(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function Kf(e){return e+2+4}function dl(e,t=e.fontSize||13,n=e.labelPosition||"right"){let a=Mn(e.label,t),r=t+2,i=e.r||6,o=3;if(n==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(n==="above"||n==="above2"){let s=e.y-i-o-r-(n==="above2"?Kf(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(n==="below"||n==="below2"){let s=e.y+i+o+(n==="below2"?Kf(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return n==="over"?xt(e,t):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function Qi(e){return String(e.name||e.label||"")}function eo(e){return e.type?String(e.type):""}function hl(e,t=e.fontSize||13){let n=eo(e);if(!n)return!1;let a=Mn(Qi(e),t);return Mn(n,Math.max(11,t-1))<=Math.max(a,52)}function xt(e,t=e.fontSize||13){let n=Qi(e),a=eo(e),r=Math.max(11,t-1),i=hl(e,t),o=Math.max(34,Mn(n,t),i?Mn(a,r):0)+12,s=i?t+r+12:Math.max(24,t+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function K1(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},
{x:e.x2,y:e.y2}]}function X1(e,t){let n=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);n.push(s),a+=s}let r=Math.max(0,Math.min(1,t))*(a||1);for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1){let s=e[o],l=e[o+1],c=n[o]?r/n[o]:0,u=l.x-s.x,d=l.y-s.y,f=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/f,ty:d/f}}r-=n[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function Qf(e,t=e.fontSize||11,n=null){let a=Mn(e.label,t),r=t+2,i=n?n.x:(e.x1+e.x2)/2,o=n?n.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function Y1(e){let t=[];for(let n=1;n<e.length;n++){let a=e[n-1],r=e[n],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||t.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return t}function Xf(e,t,n,a,r,i){return{x:e.x+t*a-r/2,y:e.y+n*a-i/2,w:r,h:i}}function Z1(e,t=e.fontSize||11){let n=Mn(e.label,t),a=t+2,r=K1(e),i=[],o=Y1(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,f=c/u,g=-f,
p=d;for(let v of Vf){let y={x:s.a.x+l*v,y:s.a.y+c*v};for(let m of qf)i.push(Xf(y,g,p,m,n,a))}}if(!i.length)for(let s of Vf){let l=X1(r,s),c=-l.ty,u=l.tx;for(let d of qf)i.push(Xf(l,c,u,d,n,a))}return i}function ar(e,{wrong:t=Zf}={}){return t?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function Ji(e,t,n){for(let a of t)if(q1(e,a,n))return!0;return!1}function Yf(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...jf]:[...V1,...jf]}function J1(e,t){if(t)return{...xt(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let n=e.r||6;return{x:e.x-n,y:e.y-n,w:n*2,h:n*2,owner:e.id}}function eg({nodes:e=[],edges:t=[],minFont:n=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=Zf}={}){if(l)return Q1({nodes:e,edges:t,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let y of e)d.push(J1(y,o));for(let y of s)y&&Number.isFinite(y.x)&&d.push(y);let f=new Map,g=new Map,p=[...e].sort((y,m)=>(m.priority||0)-(y.priority||0)||String(y.id).localeCompare(String(m.id)));for(let y of p){let m=Math.max(n,Number(y.fontSize)||13),b=c.has(y.id);if(o){let k=xt(y,m),_=!!(y.label||y.name);f.set(y.id,{show:_,fontSize:m,box:k,position:"over",block:k});continue}let x=d.filter(k=>k.owner!==y.id),T=null;for(let k of Yf(
y)){let _=dl(y,m,k);if(!Ji(_,x,a)){T={position:k,box:_};break}}if(!T){let k=Yf(y)[0]||"right";T={position:k,box:dl(y,m,k)}}let S=!!y.label&&(b||!Ji(T.box,x,a));f.set(y.id,{show:S,fontSize:m,box:T.box,position:T.position}),S&&d.push(T.box)}if(o)for(let y of f.values())y.show&&d.push(y.box);let v=[...t].sort((y,m)=>String(y.label||"").length-String(m.label||"").length||Math.hypot(m.x2-m.x1,m.y2-m.y1)-Math.hypot(y.x2-y.x1,y.y2-y.y1)||String(y.id).localeCompare(String(m.id)));for(let y of v){let m=Math.max(n,Number(y.fontSize)||11),b=ar(y),x=u.has(y.id),T=Z1(y,m),S=T[0]||Qf(y,m),k=!1;for(let w of T)if(!Ji(w,d,a)){S=w,k=!0;break}let _=!Ji(S,s,a),E=!!y.label&&_&&(x||k);g.set(y.id,{show:E,fontSize:m,box:S,angle:b}),E&&d.push(S)}return{nodes:f,edges:g}}function Q1({nodes:e=[],edges:t=[],blocks:n=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=n?xt(i,5):dl(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:n?"over":"right"})}for(let i of t)r.set(i.id,{show:!1,fontSize:5,
box:Qf(i,5),angle:ar(i,{wrong:!0})});return{nodes:a,edges:r}}var tg=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",eS=.999;function tS(e){return{x:e.x,y:-e.y}}function nS(e,t){return{x:e.x*t.x-e.y*t.y,y:e.x*t.y+e.y*t.x}}function aS(e,t){let n=t.x*t.x+t.y*t.y;return n>1e-18?{x:(e.x*t.x+e.y*t.y)/n,y:(e.y*t.x-e.x*t.y)/n}:{x:0,y:0}}function rr(e,t=eS){let n=Math.hypot(e.x,e.y);if(!(n>=t))return{x:e.x,y:e.y};let a=t/(n||1);return{x:e.x*a,y:e.y*a}}function fl(e,t){let n={x:e.x-t.x,y:e.y-t.y},a=nS(tS(t),e);return aS(n,{x:1-a.x,y:-a.y})}function rS(e,t,n){let a=rr(t),r=rr(n),i=fl(e,a);return rr(fl(i,{x:-r.x,y:-r.y}))}function ng(e){let t=new Map;for(let[n,a]of e)t.set(n,{x:a.x,y:a.y});return t}function ag(e,t,{wrong:n=tg}={}){let a=e.get(t),r=ng(e);if(!a)return r;if(n){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,rr(fl(o,a)));return r}function rg(e,t,n,{wrong:a=tg}={}){let r=e.get(t),i=ng(e);if(!r)return i;let o=rr(n);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,rS(l,r,o));return i}var h2=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";var ig=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var gl={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},w2=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var E2=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function og(e=[]){let t=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",n=new Map;if(t){for(let i of e)n.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return n}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((v,y)=>({x:v.x+(c?y.x2:y.x1),y:v.y+(c?y.y2:y.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},f={x:i.x2,y:i.y2},g=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:f.x+(u.x-f.x)*.72,y:f.y+(u.y-f.y)*.72},p={x:(d.x+f.x)/2+(g.x-(d.x+f.x)/2)*.85,y:(d.y+f.y)/2+(g.y-(d.y+f.y)/2)*.85};n.set(i.id,[d,g,p,f])}return n}function ir(e,{view:t=null,present:n=!1}={}){return e==="map"?{run:!1,reason:"map"}:n?{run:!1,reason:"present"}:t?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Pn(e,t=["name","title","label"]){if(e.label)return e.label;for(let n of t){let a=e.properties?.[n];if(a!=null&&a!=="")return String(a)}return e.id}var pl=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",sg={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function lg(e,t){return e?t==="label"||t==="name"?e.label??e.name??"":t==="type"?e.type??"":t==="id"?e.id??"":t.startsWith("properties.")?e.properties?.[t.slice(11)]??"":e.properties?.[t]??e[t]??"":""}function ml(e,t){return pl?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=lg(t,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function cg(e,t){return e?.templates?.[t]||null}function ug(e,t){return e?.edgeTemplates?.[t]||null}function dg(e,t,n){if(pl||!e||!t)return!0;if(e.filterType&&t.type!==e.filterType)return!1;if(e.filterProperty){let a=String(lg(t,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[n]||[]).includes(e.tagFilter))}function hg(e,t,n){
let a={...e||{}},r=String(n||"").trim();if(!t||!r)return a;let i=new Set(a[t]||[]);return i.add(r),a[t]=[...i],a}function fg(e=[]){if(pl)return[];let t=new Map;for(let n of e){let a=n?.type||"(none)";t.set(a,(t.get(a)||0)+1)}return[...t.entries()].sort((n,a)=>a[1]-n[1]||n[0].localeCompare(a[0]))}var ua=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function gg(e=[],t=[]){let n=new Set(t);return e.map(a=>({...a,selected:ua?!1:n.has(a.id)}))}function pg({linkedView:e="",designerTree:t=!1}={}){let n=e==="tree"||t;return ua?{linked:n,designer:n}:{linked:n,designer:!1}}function mg(e,t,n=[]){let a=e.get(t)||[];return ua?{alreadyShown:!1,children:n.length?[]:a}:n.includes(t)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function yg(e=[],t=[]){if(ua)return[];let n=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of t){if(!n.has(i.source)||!n.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:n.get(i.target).label,type:n.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:n.get(i.source).label,type:n.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].
sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function vg(e=[],t=[]){let n=new Set(t),a=r=>ua?!1:n.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function yl(e){if(!e||ua)return[];let t=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"label",value:e.label||""},...Object.entries(t).map(([n,a])=>({name:n,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var bg=je(il(),1),bl=typeof process<"u"&&process.env?.MATRIX_IMPL==="wrong";function sS(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var xl=["default","community","degree","type"],vl=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function Sl(e=[]){return e.some(t=>t&&t.directed!==!1)}function lS(e=[],t=[]){let n=Object.fromEntries(e.map(a=>[a.id,0]));for(let a of t)!(a.source in n)||!(a.target in n)||(n[a.source]+=1,a.target!==a.source&&(n[a.target]+=1));return n}function Tl(e=[],t=[],n=1){let a=new ue({type:"undirected"});for(let r of e)a.addNode(r.id);for(let r of t)r.source===r.target||!a.hasNode(r.source)||!a.hasNode(r.target)||a.hasEdge(r.source,r.target)||a.addEdge(r.source,r.target);return a.size?(0,bg.default)(a,{rng:sS(n)}):Object.fromEntries(e.map(r=>[r.id,0]))}function xg(e=[],t=[],n="default",{communities:a=null,
seed:r=1}={}){let i=e.map(l=>({...l}));if(bl||!xl.includes(n)||n==="default")return i;let o=lS(i,t);if(n==="degree")return i.sort((l,c)=>o[c.id]-o[l.id]||vl(l,c));if(n==="type")return i.sort((l,c)=>String(l.type||"").localeCompare(String(c.type||""))||vl(l,c));let s=a||Tl(i,t,r);return i.sort((l,c)=>{let u=s[l.id]??Number.POSITIVE_INFINITY,d=s[c.id]??Number.POSITIVE_INFINITY;return u-d||o[c.id]-o[l.id]||vl(l,c)})}function cS(){return{links:[],directedOut:!1,directedIn:!1,undirected:!1,loop:!1}}function uS(e){return e.links.length?e.loop?"loop":e.undirected||e.directedOut&&e.directedIn?"both":e.directedOut?"out":e.directedIn?"in":"both":""}function Sg(e=[],t=[],{directed:n=Sl(t)}={}){let a=e.map(s=>s.id),r=new Map(a.map((s,l)=>[s,l])),i=a.length,o=Array.from({length:i},()=>Array.from({length:i},cS));for(let s of t){let l=r.get(s.source),c=r.get(s.target);if(l==null||c==null)continue;let u=n&&s.directed!==!1,d={id:s.id,source:s.source,target:s.target,type:s.type||"",directed:u};if(l===c){
o[l][c].links.push(d),o[l][c].loop=!0,u?o[l][c].directedOut=!0:o[l][c].undirected=!0;continue}o[l][c].links.push(d),u?o[l][c].directedOut=!0:(o[l][c].undirected=!0,o[c][l].links.push(d),o[c][l].undirected=!0)}if(n)for(let s=0;s<i;s++)for(let l=0;l<i;l++)s!==l&&o[l][s].directedOut&&(o[s][l].directedIn=!0);return{directed:n,order:a,nodes:e,index:r,cells:o,markAt(s,l){return uS(o[s][l])}}}function Tg(e,t=[],n=[]){let a=new Set(t),r=new Set(n),i=e.order.length,o=Array(i).fill(!1),s=Array(i).fill(!1),l=Array.from({length:i},()=>Array(i).fill(!1));if(bl)return{rows:o,cols:s,cells:l};for(let c=0;c<i;c++)a.has(e.order[c])&&(o[c]=!0,s[c]=!0);for(let c=0;c<i;c++)for(let u=0;u<i;u++){let d=e.cells[c][u];if(!d.links.length)continue;let f=d.links.some(p=>r.has(p.id)),g=a.has(e.order[c])||a.has(e.order[u]);(f||g)&&(l[c][u]=!0)}return{rows:o,cols:s,cells:l}}function kg(e,t){if(bl||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="row"||t.kind==="column"){let n=e.order[t.kind==="row"?t.row:
t.col];return n?{kind:"node",nodeIds:[n],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}if(t.kind==="cell"){let n=e.cells[t.row]?.[t.col];if(!n)return{kind:"none",nodeIds:[],linkIds:[]};if(n.links.length)return{kind:"link",nodeIds:[],linkIds:n.links.map(o=>o.id)};let a=e.order[t.row],r=e.order[t.col];return{kind:"node",nodeIds:a===r?[a]:[a,r].filter(Boolean),linkIds:[]}}return{kind:"none",nodeIds:[],linkIds:[]}}function kl(e){return e>0&&e<=48}var to=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",wl=.62,_l=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function wg(e,t,n){return Number.isFinite(e)?n>t?(e-t)/(n-t):.5:0}function _g(e,t,n){return to?.2:e==null||!Number.isFinite(e)?wl:wl+(1-wl)*wg(e,t,n)}function Eg(e,t,n){return to||e==null||!Number.isFinite(e)?1.5:1.5+4*wg(e,t,n)}function dS(e){return to?_l[0]:_l[Math.abs(Number(e)||0)%_l.length]}function hS(e){let t=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(t.length<=2)return t;let n=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function El(e=[],t={},n=8){if(to)return[];let a=new Map;for(let r of e){let i=t[r.id];i==null||!Number.isFinite(r.x)||
!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(f=>{let g=(f.w||0)/2+n,p=(f.h||0)/2+n;return[{x:f.x-g,y:f.y-p},{x:f.x+g,y:f.y-p},{x:f.x+g,y:f.y+p},{x:f.x-g,y:f.y+p}]}),s=hS(o),l=Math.min(...o.map(f=>f.x)),c=Math.min(...o.map(f=>f.y)),u=Math.max(...o.map(f=>f.x)),d=Math.max(...o.map(f=>f.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:dS(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var da=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,Al=e=>Number.isFinite(e)&&e>=-90&&e<=90,Cl=e=>Number.isFinite(e)&&e>=-180&&e<=180,fS=["lat","latitude","y_lat"],gS=["lon","lng","long","longitude","x_lon"];function Ag(e){if(!e||typeof e!="object")return null;let t=1/0,n=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=da(o[0]),l=da(o[1]);Cl(s)&&Al(l)&&(t=Math.min(t,s),a=Math.max(a,s),n=Math.min(n,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=Ag(o);s&&(t=Math.min(t,s[0]),n=Math.min(n,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return t===1/0?null:[t,n,a,r]}function Rl(e){let t=e?.properties||{},n=NaN,a=NaN;for(let o of fS)if(t[o]!=null){n=da(t[o]);break}for(let o of gS)if(t[o]!=null){a=da(t[o]);break}if(Al(n)&&Cl(a))return{lat:n,lon:a};let r=t.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&
Array.isArray(r.coordinates)){let o=da(r.coordinates[0]),s=da(r.coordinates[1]);return Al(s)&&Cl(o)?{lat:s,lon:o}:null}let i=Ag(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function Ll(e){let t=String(e??"").replace(/\s+/g," ").trim();return t?`Approximate location: ${t}`:""}var B2=5*1024*1024;var Rg="External layers are disabled in settings",pS="UNTRUSTED external data",ln=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"P\
UBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","\
world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CISA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condi\
tion"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswa\
tch",label:"CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],X2=new Map(ln.map(e=>[e.id,e]));function mS(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function yS(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function vS(e){if(typeof e!="string"||!e.trim())return null;try{let t=new URL(e.trim());return t.protocol!=="http:"&&t.protocol!=="https:"?null:t.toString()}catch{return null}}function Dl(){return Object.fromEntries(ln.map(e=>[e.id,!1]))}function no(e,t){return t==null?(e||[]).slice():(e||[]).filter(n=>{let a=n?.time?Date.parse(n.time):NaN;return Number.isFinite(a)?a<=t:!0})}function Cg(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;let n=Math.round(t/60);return n<60?`${n} min`:`${Math.round(n/60)} h`}function Lg({on:e=!1,enabled:t=!0,fetchedAt:n=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(t===!1)return"disabled";if(!e)return"off";let s=typeof n=="number"?n:n?Date.parse(n):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${Cg(l)}`:`fresh ${Cg(l)}`}function bS(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:vS(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?Ll(e.matchedPlace):"",label:pS,actions:[],trust:"U\
NTRUSTED",origin:"external"}}function Dg(e,t){return{card:bS(e),selection:t,actions:[]}}function Mg(e,{toggled:t={},timeCut:n=null}={}){let a=[];for(let r of ln){if(!(r.geometry==="none"||r.placeMatch===!0)||!t[r.id])continue;let o=no(e?.[r.id]?.items||[],n).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=Ll(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{sections:a,readOnly:!0,actions:[]}}function xS(e={}){return mS()||yS()?ln.map(t=>t.id):ln.filter(t=>e?.[t.id]===!0).map(t=>t.id)}async function Pg({fetchImpl:e,toggled:t}={}){let n=xS(t);if(!n.length)return{fetched:!1,ids:n};let a=e||globalThis.fetch;for(let r of n)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:n}}var SS={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var TS="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Ml(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var cn=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"\
StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"\
own"},...ln.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"\
ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Pl=new Map(cn.map(e=>[e.id,e]));function kS(e,{streamGeo:t=!1,portsLoaded:n=!1}={}){return e.requires==="streamGeo"?!!t:e.requires==="portsDataset"?!!n:!0}function wS(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function _S(e){return[e.label,...e.keywords||[],e.source||"",SS[e.group]||""].join(" ").toLowerCase()}function ES(e){let t=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&t.push(`Attribution: ${e.attribution}`),`${t.map(n=>n.replace(/\.+$/,"")).join(". ")}.`}function Fg(e){return{title:ES(e),search:_S(e),external:e.origin==="external",controlType:wS(e)}}function Il(e,t){if(e?.origin==="external"&&e.kind==="toggle")return t?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!t?.[e.stateKey];case"choice":return e.id==="sg.grid"?(t?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function zg(e,t,n={}){return cn.filter(a=>a.group===e&&kS(a,n)&&Il(a,t)).length}function Gg(e,t={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?t.live?"live":null:e.origin!=="external"?null:Lg({on:t.on===!0,enabled:t.enabled!==!1,fetchedAt:t.fetchedAt??null,ttlMs:t.ttlMs??e.refreshMs??0,stale:!!t.stale,error:t.error||null,now:t.now??Date.now()})}function Nl({
entry:e,on:t,count:n,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!t||n==null||!Number.isFinite(Number(n))?null:a?`${n} truncated`:String(n)}function Og(e,t){return!e||!t?null:e.id==="sg.points"?t.points:e.id==="sg.links"?t.links:e.id==="sg.grid"?t.grid?.kind&&t.grid.kind!=="none"?t.cells:null:e.id==="sg.heat"?t.heatCells??null:e.id==="sg.cluster"?t.clusters??null:null}function AS(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:Dl()}}function ao(e,t){e.push(`map.layers: unknown layer ${t}`)}function Ig(e,t=[]){if(e==null)return null;let n=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!n)return t.push("map.layers ignored"),null;let a=[];for(let r of n){if(typeof r!="string"){ao(t,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=Pl.get(s);if(!c||c.kind==="note"||c.kind==="action"){ao(t,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){ao(t,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):ao(t,s)}return a}function Ng(e,t){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=Dl(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let n of t){let a=n.indexOf("="),r=a===-1?n:n.slice(0,a),i=a===-1?null:n.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid=
{...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function Bg(e){let t=[];e.points&&t.push("sg.points"),e.links&&t.push("sg.links"),e.cluster&&t.push("sg.cluster"),e.heat&&t.push("sg.heat"),e.ports&&t.push("ref.ports");for(let n of ln)e.osint?.[n.id]&&t.push(n.id);return t.push(`sg.grid=${e.grid?.kind||"none"}`),t.push(`ref.basemap=${e.basemap||"auto"}`),t.join(",")}function $g(e,t={}){let n={mode:t.mode||"graph",camera:t.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:Bg(e).split(",").filter(Boolean)};return Ml()||(n.projection=e.projection==="globe"?"globe":"flat"),n}function Fl(e){let t=e?.get?e.get("layers"):e?.layers,n=e?.get?e.get("proj"):e?.proj;return{hasLayers:t!=null,layers:t==null?void 0:String(t),proj:n==null||n===""?void 0:String(n)}}function zl({saved:e=null,url:t={},
webgl:n=!0,warnings:a=[]}={}){let r=AS(),i="flat";if(e&&typeof e=="object"){let o=Ig(e.layers,a);if(o&&Ng(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(t.hasLayers){let o=r.grid.resolution,s=Ig(t.layers,a)||[];Ng(r,s),r.grid={...r.grid,resolution:o}}return t.proj!=null&&t.proj!==""&&(t.proj==="flat"||t.proj==="globe"?i=t.proj:a.push(`proj ${t.proj} ignored`)),i==="globe"&&n===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavai\
lable")),Ml()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function Wg(e,t){let n=new URL(e,"http://127.0.0.1");return n.searchParams.set("layers",Bg(t)),Ml()?n.searchParams.delete("proj"):n.searchParams.set("proj",t.projection==="globe"?"globe":"flat"),n}function Ug({webgl:e,projection:t="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:TS,pressed:!1};let n=t==="globe";return{disabled:!1,projection:n?"globe":"flat",title:n?"Globe projection is on":"Show the map on a globe",pressed:n}}function Hg(e=globalThis.document){try{let t=e?.createElement?.("canvas");return t?.getContext?!!(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")):!1}catch{return!1}}var CS=[];async function jg({fetchImpl:e,toggled:t}={}){let n=await Pg({fetchImpl:e,toggled:t});if(n.fetched)for(let a of n.ids)CS.push(`/api/explore/osint/${a}`);return n}var Gl=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),RS="Article",Ol=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),LS="MENTIONS",Q2=Object.freeze([...Gl,RS]),e_=Object.freeze([...Ol,LS]),or=10;var t_=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),n_=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var a_=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var DS=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,sr="__custom__";function cr(e){return!e||e.kind==="embed"?!0:DS.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ce(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function Vg(e){let t=e?.activeName||e?.defaults?.chat,n=e?.view?.groups||[];for(let a of n){let r=(a.models||[]).find(i=>i.name===t);if(r)return r}return(e?.models||[]).find(a=>a.name===t)||e?.view?.active||null}function qg(e,t){let n=t?.view?.groups||[],a=t?.activeName||t?.defaults?.chat||"",r=ce("option","Choose a model");r.value="",e.append(r);for(let i of n){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(cr(s))continue;let l=ce("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function Kg(e){let t=e?.locality==="remote";return ce("span",t?"Remote":"Local",`model-pill ${t?"remote":"local"}`)}function Xg(e,t){let n=ce("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-la\
bel","Allow sending cached article text to this remote model"),a.onchange=()=>t.onExport?.(a.checked===!0),n.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),n}function ro(e,t,n={}){e.replaceChildren();let a=ce("div",null,"model-strip");a.append(ce("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),qg(r,t),r.onchange=()=>n.onSelect?.(r.value);let i=Vg(t),o=ce("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>n.onOpen?.(),a.append(r,Kg(i),o),e.append(a),i?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(Xg(t,n)))}function MS(e,t,n){let a=e.value;e.replaceChildren();let r=[];for(let i of t||[]){if(i.tier!==n)continue;let o=ce("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function lr(e,t){e.hidden=t!==!0,e.disabled=t!==!0}function PS(e){return!e||e.tier==="local"||e.customURL||
!(e.models||[]).length}function IS(e,t){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let n=t||e.keyRef||"";return e.keyEnv&&n===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment or the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function Bl(e,t,n={}){e.replaceChildren();let a=Vg(t);e.append(ce("p","Choose your own LLM","muted"));let r=ce("div",null,"model-row");r.append(ce("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),qg(i,t),i.onchange=()=>n.onSelect?.(i.value);let o=ce("button","Settings");o.type="button",o.setAttribute("aria-expanded",t?.settingsOpen?"true":"false"),o.onclick=()=>n.onToggleSettings?.(),
r.append(i,Kg(a),o),e.append(r),a&&e.append(ce("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(Xg(t,n)));let s=t?.ollamaLocal;s&&!s.reachable&&e.append(ce("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ce("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!cr(C));if(l.length){e.append(ce("p","Installed on this computer","model-group"));for(let C of l){let P=ce("div",null,"model-installed");P.append(ce("span",C.label||`Ollama / ${C.name}`));let A=ce("button","Use installed model");A.type="button",A.onclick=()=>n.onUseInstalled?.(C.name),P.append(document.createTextNode(" "),A),e.append(P)}}let c=ce("div",null,"model-settings");c.hidden=!t?.settingsOpen,c.append(ce("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria-label","Back\
up models");let d=t?.backupPolicy||"ask-first";for(let C of t?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let P=ce("option",C.label);P.value=C.id,C.id===d&&(P.selected=!0),u.append(P)}u.onchange=()=>n.onBackup?.(u.value),c.append(u),c.append(ce("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(t?.backupModels)?t.backupModels:[],g=document.createElement("select");g.multiple=!0,g.size=4,g.setAttribute("aria-label","Backup model list");for(let C of t?.models||[]){if(cr(C)||C.kind&&C.kind!=="chat")continue;let P=ce("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?"Remote":"Local"}`);P.value=C.name,P.selected=f.includes(C.name),g.append(P)}g.onchange=()=>n.onBackupModels?.([...g.selectedOptions].map(C=>C.value)),c.append(g),c.append(ce("p","Connect model","model-group"));let p=document.
createElement("select");p.setAttribute("aria-label","Model tier");for(let[C,P]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let A=ce("option",P);A.value=C,p.append(A)}let v=document.createElement("select");v.setAttribute("aria-label","Provider");let y=document.createElement("select");y.setAttribute("aria-label","Model choice");let m=document.createElement("input");m.type="text",m.placeholder="model id",m.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="http://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let T=ce("p","","muted"),S="",k=C=>{if(y.replaceChildren(),PS(C)){lr(y,!1),lr(m,!0),m.value="",m.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let D of C.models){if(cr(D))continue;let L=ce(
"option",D.label||D.id);L.value=D.id,y.append(L)}let P=ce("option","Custom model id\u2026");P.value=sr,y.append(P);let A=C.models.find(D=>!cr(D));y.value=A?.id||sr,lr(y,!0),lr(m,y.value===sr),m.value=""},_=()=>{MS(v,t?.presets,p.value);let C=(t?.presets||[]).find(D=>D.id===v.value)||null,P=(C?.id||"")!==S;S=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),P&&k(C);let A=IS(C,x.value.trim());T.textContent=A.text,T.className=A.className};p.onchange=()=>{x.value="",_()},v.onchange=()=>{x.value="",_()},y.onchange=()=>{let C=y.value===sr;lr(m,C),C&&(m.value="",m.placeholder="model id")},x.oninput=()=>_(),_();let E=ce("button","Save connection");E.type="button",E.onclick=()=>{let C=(t?.presets||[]).find(D=>D.id===v.value),P=!y.disabled&&y.value===sr,A=y.disabled||y.hidden||P;n.onConnect?.({preset:v.value,model:A?m.value.trim():y.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:p.value})},c.append(
p,v,y,m,b,x,T,E);let w=ce("button","Test");w.type="button",w.onclick=()=>n.onTest?.(a?.name),c.append(document.createTextNode(" "),w),e.append(c)}function de(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function NS(e,t){return`${e}	${t}`}function Wl(e){return[...e].slice(0,or).map(t=>{let[n,a]=t.split("	");return{layerId:n,itemId:a}})}function Yg(e,{sections:t,picked:n,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=de("div",null,"osint-extract-bar"),l=n.size,c=de("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>or,c.onclick=()=>i(Wl(n)),s.append(c),o){let u=de("div",null,"osint-model-slot");ro(u,o.state,o.handlers),s.append(u)}l>or&&s.append(de("span",`Select at most ${or}`,"muted")),e.append(s);for(let u of t){e.append(de("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let g of f){let p=document.createElement("li"),v=NS(u.id,g.itemId),y=document.createElement("input");y.type="checkbox",y.checked=n.has(v),y.setAttribute("aria-label",`Select ${g.title||g.itemId}`),y.onchange=
()=>a(v,y.checked),p.append(y,document.createTextNode(" "));let m=de("button",g.title||g.itemId,"osint-title");if(m.type="button",m.onclick=()=>r(g.full||g),p.append(m),g.locationLabel&&p.append(document.createTextNode(" "),de("span",g.locationLabel,"osint-approximate")),g.link){let b=document.createElement("a");b.href=g.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=g.link,p.append(document.createTextNode(" "),b)}d.append(p)}u.items.length>f.length&&d.append(de("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function $l(e,t,n){let a=de("label",null,"osint-field");a.append(de("span",e));let r=document.createElement("input");return r.type="text",r.value=t||"",r.oninput=()=>n(r.value),a.append(r),a}function FS(e,t,n){let a=de("label",null,"osint-field");a.append(de("span","Type"));let r=document.createElement("select"),i=e==="entity"?Gl:Ol;for(let o of i){let s=de("option",o);s.value=o,o===t&&(s.selected=!0),r.append(s)}if(t&&!i.includes(t)){let o=de("opt\
ion",t);o.value=t,o.selected=!0,r.append(o)}return r.onchange=()=>n(r.value),a.append(r),a}function zS(e,t){let n=de("article",null,"osint-extract-row");n.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(n.append(de("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.itemId||""}`,"muted")),n.append(FS(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(n.append($l("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){n.append(de("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(de("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=de("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},n.append(l)}}else n.append($l("From",e.from,l=>{a.from=l})),n.append(
$l("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&n.append(de("p","Cross-article link","muted"));let r=de("p",null,"osint-evidence");r.append(de("span","Evidence: "),document.createTextNode(e.evidence?.quote||"")),n.append(r),e.url&&n.append(de("p",e.url,"muted"));let i=de("div",null,"row"),o=de("button","Reject");o.type="button",o.onclick=()=>t({decision:"reject",id:e.id});let s=de("button","Accept");return s.type="button",s.onclick=()=>t({decision:"accept",id:e.id,patch:a}),i.append(o,s),n.append(i),n}function Zg(e,t,n){e.replaceChildren();let a=t?.pending||[];if(e.append(de("h3","Article extraction")),e.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(de("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(de("h4",c));for(let d of u)e.append(zS(d,n))}};s("Entities",r),s("Relationships",i),s("Cross-article rela\
tionships",o);let l=de("button","Accept all staged");l.type="button",l.onclick=()=>n({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var GS=new Set(["high","critical","warn","error"]),Jg=[],Qg=null;function Ul(e){Jg=(Array.isArray(e)?e:[]).map(t=>({cell:t?.cell,distinctTypes:t?.distinctTypes,severity:t?.priority||t?.severity,layers:Array.isArray(t?.layerIds)?t.layerIds:t?.layers,includesExternalData:t?.includesExternalData===!0,externalLabel:t?.externalLabel||null,trust:t?.trust||null})).filter(t=>typeof t.cell=="string"&&t.cell),clearTimeout(Qg),Qg=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:Jg})}).catch(()=>{})},1e3)}function Re(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function OS(e){let t=GS.has(e)?e:"";return Re("span",`alert-pill${t?` ${t}`:""}`,e||"alert")}function ep({$:e,toast:t,ensureMap:n,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-no\
te"),f=e("#alerts-health-summary"),g=e("#alert-rule-form"),p=[],v=[],y="Flow health has not been reported yet.",m=A=>String(A||"").split(",").map(D=>D.trim()).filter(Boolean);function b(A){if(!f)return;let D=p.filter(I=>I.type==="flow-health"&&!I.acked),L=D.slice(0,3).map(I=>`${I.severity||"alert"} ${I.check||I.condition||""}`.trim());f.textContent=`${y} ${D.length} unread flow-health alert${D.length===1?"":"s"}${L.length?`: ${L.join(", ")}`:""}.${A?` ${A}`:""}`}function x(){let A=p.filter(D=>!D.acked).length;l&&(l.textContent=String(A)),o.setAttribute("aria-label",`${A} unread alerts`)}function T(){if(x(),b(),!!c){if(c.replaceChildren(),!p.length){c.append(Re("p","muted small","No alerts yet."));return}for(let A of p){let D=Re("article","alert-row"),L=Re("p","alert-actions");L.append(OS(A.severity)),L.append(Re("strong","",A.ruleName||"Alert")),A.acked&&L.append(Re("span","muted small","Acknowledged")),D.append(L),A.type==="h3-convergence"?(D.append(Re("p","",`H3 ${A.cell||""}`)),A.externalLabel&&
D.append(Re("p","alert-untrusted",A.externalLabel)),A.trust&&D.append(Re("p","alert-untrusted",A.trust))):(D.append(Re("p","",[A.flowName||"flow",A.check||A.condition,A.transition].filter(Boolean).join(" \xB7 "))),A.detail&&D.append(Re("p","muted small",A.detail)));let I=Re("p","alert-actions");if(A.type==="h3-convergence"&&A.lat!=null&&A.lon!=null){let O=Re("button","","Show on map");O.type="button",O.onclick=()=>k(A),I.append(O)}if(!A.acked&&A.id){let O=Re("button","","Acknowledge");O.type="button",O.onclick=()=>E(A.id),I.append(O)}D.append(I),c.append(D)}}}function S(){if(u){if(u.replaceChildren(),!v.length){u.append(Re("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let A of v){let D=Re("article","alert-row");D.append(Re("p","",`${A.name} \xB7 ${A.type} \xB7 ${A.enabled===!1?"off":"on"}`)),A.webhookUrl&&D.append(Re("p","muted small",A.webhookUrl));let L=Re("p","alert-actions"),I=Re("button","",A.enabled===!1?"Enable":"Disable");I.type=
"button",I.onclick=()=>w(A);let O=Re("button","","Delete");O.type="button",O.onclick=()=>C(A.id),L.append(I,O),D.append(L),u.append(D)}}}async function k(A){try{await a("map"),await n(),r()?.setCamera({center:[Number(A.lon),Number(A.lat)],zoom:5},!0),t(A.cell?`Showing ${A.cell}`:"Showing alert")}catch(D){t(D.message)}}async function _(){try{let A=await i("/api/alerts","GET");p=Array.isArray(A?.alerts)?A.alerts:[]}catch(A){p=[],b(A.message)}try{let A=await i("/api/alerts/rules","GET");v=Array.isArray(A?.rules)?A.rules:[],d&&(d.textContent=""),g&&(g.hidden=!1)}catch(A){v=[],d&&(d.textContent=A.message||"Alert rules are not available."),g&&(g.hidden=!0)}T(),S()}async function E(A){try{await i(`/api/alerts/${encodeURIComponent(A)}/ack`,"POST",{}),await _()}catch(D){t(D.message)}}async function w(A){try{await i(`/api/alerts/rules/${encodeURIComponent(A.id)}`,"POST",{enabled:A.enabled===!1}),await _()}catch(D){t(D.message)}}async function C(A){try{await i(`/api/alerts/rules/${encodeURIComponent(
A)}`,"DELETE"),await _()}catch(D){t(D.message)}}o.onclick=()=>{s.showModal?.(),_()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),g?.addEventListener("submit",async A=>{A.preventDefault();let D=e("#alert-type")?.value||"h3-convergence",L=e("#alert-bbox")?.value||"",I=L.trim()?L.split(",").map(F=>Number(F.trim())):null,O={name:e("#alert-name")?.value||"",type:D,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};D==="h3-convergence"?(O.minSeverity=e("#alert-severity")?.value||"high",O.minDistinctTypes=Number(e("#alert-types")?.value||3),O.layers=m(e("#alert-layers")?.value),I&&(O.bbox=I)):(O.flowName=e("#alert-flow")?.value||"",O.on=[...g.querySelectorAll('input[name="alert-on"]:checked')].map(F=>F.value));try{await i("/api/alerts/rules","POST",O),g.reset(),t("Alert rule saved"),await _()}catch(F){t(F.message)}});let P=new EventSource("/api/events");P.addEventListener("alert",()=>{_()}),P.addEventListener("state",A=>{try{let D=JSON.
parse(A.data),L=D?.health?.status||"unknown";y=`Flow ${D?.name||"current"} health ${L}.`,Array.isArray(D?.alerts?.recent)&&(p=D.alerts.recent),T()}catch{}}),_()}var co={};ty(co,{CATEGORICAL:()=>ha,SHORTCUTS:()=>sp,applySelection:()=>fa,bulk:()=>Ae,clearEncodings:()=>Zl,closeMenu:()=>so,collapseBy:()=>oo,detailsExtra:()=>tc,edgeMenu:()=>ac,encodeEdge:()=>Ql,encodeNode:()=>Jl,expandStream:()=>tt,findPaths:()=>Nn,installCoreLoop:()=>Kl,isolatePaths:()=>dr,mapTo:()=>Yl,nodeMenu:()=>nc,nodesInPolygon:()=>hp,onVisibilityChanged:()=>ec,pointInPolygon:()=>dp,rampColor:()=>ql,renderEncLegend:()=>Fn,runAlgo:()=>Lt,scopePayload:()=>jl,setTool:()=>un,showPath:()=>Xl,stageMenu:()=>rc,updateBulkbar:()=>ga,updateScopeBadge:()=>ur});var $=null,X=e=>document.querySelector(e),me=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),We=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),ha=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],ip="#7d8590",op="#4a505c",io=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function ql(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let t=e*(io.length-1),n=Math.min(io.length-2,Math.floor(t)),a=t-n,r=io[n].map((i,o)=>Math.round(i+(io[n+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var sp=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbo\
urs to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],In=()=>window.__explore?.scale;function Kl(e){$=e;let{S:t}=$;t.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},t.manualHidden=t.manualHidden||new Set,t.enc={size:null,color:null,edge:null,opacity:null,border:null},t.communityGroups=t.communityGroups!==!1,jS(),VS(),US(),HS()}var lp=[],Hl=!1;function tp(){Hl=!1;let e=lp.splice(0);e.length&&$.addItems(e)}async function tt(e,{hops:t=1,linkTypes:n=null,direction:a="\
both",maxNodes:r=Number(X("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=$;if(!e.length)return null;for(let v of e)for(let y of[...l.collapsed.keys()])(y===v||y.startsWith(v+"|")&&(!n||n.some(m=>y===`${v}|${m}`)))&&l.collapsed.delete(y);if($.applyVisibility(),t>=2&&!s&&In()&&!await In().confirmCost({op:"neighborhood",seeds:e,hops:t,maxNodes:r},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${t} hops`))return null;let u=null;In()&&$.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:t,maxNodes:r}).then(v=>{u=v.estNodes}).catch(()=>{});let d=()=>In()?.progress("expand",u?Math.min(.99,p.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),g=c.order<=5e3?c.nodes():e.filter(v=>c.hasNode(v));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:t,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let v=await fetch(
`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:t,linkTypes:n,direction:a,maxNodes:r,chunkSize:i,exclude:g,slowMs:o})});if(!v.ok)throw new Error((await v.json().catch(()=>({}))).error||v.statusText);let y=new TextDecoder,m="",b=c.order;for await(let x of v.body){m+=y.decode(x,{stream:!0});let T;for(;(T=m.indexOf(`
`))>=0;){let S=m.slice(0,T);if(m=m.slice(T+1),!S.trim())continue;let k=JSON.parse(S);if(k.type==="chunk")p.chunks++,p.nodes+=k.nodes.length,p.links+=k.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),lp.push(...k.nodes,...k.links),Hl||(Hl=!0,requestAnimationFrame(tp)),np(p);else if(k.type==="end")p.truncated=k.stats.truncated,p.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return tp(),p.ms=performance.now()-f,p.newNodes=c.order-b,l.core.last=p,np(p),s||$.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${t} hop${t>1?"s":""}${n?` over ${n.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),p}catch(v){return $.toast("Expand failed: "+v.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,ur(),In()?.progress("expand",!1)}}function np(e){$.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=
null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function ur(){let{S:e,graph:t}=$,n=X("#scope-badge");if(!n)return;let a=e.core.config?.counts?.nodes;n.hidden=e.core.scope!=="focus",n.textContent=e.core.scope==="focus"?`focus: ${t.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function oo(e,t=null){let{S:n,graph:a}=$,r=$.renderer();n.undo.push({kind:"collapse",collapsed:new Map([...n.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{if(t&&l.item.type!==t)return;let d=c===i?u:c;d!==i&&!n.pinned.has(d)&&!n.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,g)=>{if(c)return;let p=f===l?g:f;if(p===i){t&&d.item.type!==t&&(c=!0);return}p===l||o.has(p)||r.getNodeState(p).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}n.collapsed.set(
t?`${i}|${t}`:i,o)}$.applyVisibility()}async function Nn(e,t,{maxHops:n=Number(X("#paths-hops")?.value)||4,mode:a=X("#paths-mode")?.value||"all",directed:r=!!X("#path-directed")?.checked,maxPaths:i=50}={}){let{S:o}=$;if(!e||!t){let l=[...o.selected];if(l.length!==2)return $.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,t]=l}let s=await $.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:t,maxHops:n,mode:a,directed:r,maxPaths:i});return o.core.paths=s.found?{...s,from:e,to:t,idx:-1}:null,s.found?($.addItems(s.items),Xl(-1),$.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${i}`:""}`),X("#paths-isolate")?.checked&&dr(!0),s):(o.pathIds=null,cp(),$.applyHighlight(),$.toast(s.message||"No path"),s)}function Xl(e){let{S:t}=$,n=t.core.paths;if(!n)return;n.idx=e;let a=e<0?n.paths:[n.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(a.flatMap(
o=>o.linkIds))];t.pathIds={nodeIds:r,linkIds:i},t.selected.clear(),t.core.isolate&&dr(!0),$.applyHighlight(),cp()}function dr(e){let{S:t}=$,n=t.core.paths;if(e&&n){let a=n.idx<0?n.paths:[n.paths[n.idx]];t.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),t.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else t.core.isolate=null,t.core.isolateLinks=null;X("#paths-isolate")&&(X("#paths-isolate").checked=!!t.core.isolate),$.applyVisibility()}function cp(){let e=X("#paths-list");if(!e)return;let t=$.S.core.paths;if(!t){e.innerHTML="";return}let n=a=>me($.graph.hasNode(a)?$.label(a):a);e.innerHTML=`<div class="path-item ${t.idx<0?"on":""}" data-i="-1">All ${t.paths.length} path${t.paths.length>1?"s":""}${t.truncated?" (capped)":""}</div>`+t.paths.slice(0,50).map((a,r)=>`<div class="path-item ${t.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b> ${a.nodeIds.map(n).join(" \u2192 ")}</div>`).join("")}var BS={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],
louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],eigenvector:[["directed",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function ap(){let e=X("#algo").value,t=BS[e]||[];if(X("#algo-params").innerHTML=t.map(([n,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${n}" ${a?"checked":""}> ${n}</label>`:`<label class="small">${n} <input data-p="${n}" value="${me(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let n=[...$.S.selected],a=X('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&n[0]&&(a.value=n[0]);let r=X('#algo-params [data-p="target"]');r&&n[1]&&(r.value=n[1])}}function $S(){let e={};for(let t of document.querySelectorAll("#algo-params [data-p]")){let n=t.dataset.p;t.type==="checkbox"?e[n]=t.checked:t.value!==""&&(e[n]=/^-?\d+(\.\d+)?$/.test(t.value)?Number(t.value):t.value)}return e}function jl(e){
let{S:t,graph:n}=$,a=$.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...t.hiddenTypes],hiddenLinkTypes:[...t.hiddenEdgeTypes],where:t.where}:e==="visible"?{kind:"ids",ids:n.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...t.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...t.selected],hiddenLinkTypes:[...t.hiddenEdgeTypes]}:{kind:"all"}}async function Lt(e=X("#algo").value,{params:t=$S(),scopeKind:n=X("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=$;if(r&&In()&&!await In().confirmCost({op:"algo",algo:e,params:t,scope:jl(n)},e))return null;i.core.pending++,document.body.dataset.algoBusy="1";try{let o=jl(n),s=performance.now(),l=await $.api("/api/explore/algo/run",{algo:e,params:t,scope:o});l.clientMs=performance.now()-s,l.scopeKind=n,l.request={algo:e,params:t,scopeKind:n},i.core.result=l,i.core.runs++,(e==="louvain"||e==="leiden")&&(i.communityResult=l,Fn()),WS(l),$.scheduleLabelPlan?.();for(let c of a||[])Yl(c,l);return l}catch(o){return $.
toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function WS(e){let t=X("#algo-result");if(!t)return;let n=`<p class="small"><b>${me(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${me(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${We(e.average)} \xB7 transitivity ${We(e.transitivity)} \xB7 density ${We(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${me(i.id)}"><span>${me($.graph.hasNode(i.id)?$.label(i.id):i.id)}</span><span \
class="muted">${We(i.value)}</span></div>`).join("");t.innerHTML=n+a+r}function Yl(e,t=$.S.core.result){let{S:n}=$;if(!t)return $.toast("Run an algorithm first");if(t.level==="link"&&e!=="edge")return $.toast("This result is per link: map it to edge width");if((e==="opacity"||e==="border")&&t.kind!=="numeric")return $.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(t.values)),r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:t.algo,runId:t.runId,kind:t.kind,level:t.level,values:a,min:r,max:i,request:t.request,count:t.count};if(t.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}n.enc[e]=o,n.core.sig[e]=up(t.request.scopeKind),e==="edge"?$.graph.forEachEdge($.restyleEdge):$.graph.forEachNode($.restyleNode),$.renderer()?.refresh(),Fn(),$.scheduleLabelPlan?.(),document.body.dataset.enc=Object.entries(n.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).
join(",")}function Zl(){let{S:e}=$;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=null,$.restyleAll(),Fn(),$.scheduleLabelPlan?.(),delete document.body.dataset.enc}var Vl=(e,t)=>e.max>e.min?(t-e.min)/(e.max-e.min):.5;function Jl(e){let{S:t,graph:n}=$;if(!t.enc||!t.enc.size&&!t.enc.color&&!t.enc.opacity&&!t.enc.border)return;let a=n.getNodeAttributes(e),r={};if(t.enc.size){let i=t.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(Vl(i,o)),r.encSize=o??null}if(t.enc.color){let i=t.enc.color,o=i.values.get(e),s=o==null?op:i.kind==="categorical"?o<ha.length?ha[o]:ip:ql(Vl(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}if(t.enc.opacity){let i=t.enc.opacity,o=i.values.get(e);r.encOpacity=_g(o,i.min,i.max)}if(t.enc.border){let i=t.enc.border,o=i.values.get(e);r.encBorder=Eg(o,i.min,i.max)}n.mergeNodeAttributes(e,r)}function Ql(e){let{S:t,graph:n}=$,a=t.enc?.edge;if(!a)return;
let r;if(a.level==="link")r=a.values.get(e);else{let[i,o]=n.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}n.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:Vl(a,r)),encWeight:r??null})}function Fn(){let{S:e}=$,t=X("#enc-legend");if(!t)return;let n=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,ha.length),o=r.slice(ha.length).reduce((s,l)=>s+l[1],0);n.push(`<div class="enc-h">Colour = ${me(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${ha[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${ip}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else n.push(`<div class="enc-h">Colour = ${me(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,
.5,.75,1].map(ql).join(",")})"></div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`);n.push(`<div class="enc-row small"><span class="sw" style="background:${op}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;n.push(`<div class="enc-h">Size = ${me(a.algo)}</div><div class="enc-row small"><span>\u25CF ${We(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${We(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;n.push(`<div class="enc-h">Edge width = ${me(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;n.push(`<div class="enc-h">Opacity = ${me(a.algo)}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;n.push(`<div class="en\
c-h">Border weight = ${me(a.algo)}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}e.communityResult&&e.communityGroups!==!1&&n.push(`<div class="enc-h">Groups = ${me(e.communityResult.algo)} (${e.communityResult.count})</div>`),t.innerHTML=n.join(""),t.hidden=!n.length}function up(e){let{S:t,graph:n}=$;if(e==="filter")return JSON.stringify([[...t.hiddenTypes].sort(),[...t.hiddenEdgeTypes].sort(),t.where]);if(e==="visible"){let a=$.renderer(),r=0,i=0;return n.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...t.hiddenEdgeTypes].sort()}`}return"static"}function ec(){let{S:e}=$;if(!e.core?.auto||!e.enc)return;let t=Object.entries(e.enc).filter(([n,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&up(a.request.scopeKind)!==e.core.sig[n]);t.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let n=new Map;for(let[a,r]of t){let i=JSON.stringify(r.request);
n.has(i)||n.set(i,{req:r.request,chs:[]}),n.get(i).chs.push(a)}for(let{req:a,chs:r}of n.values())await Lt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});$.toast("Re-ran analysis for the new filter")},250))}function tc(e){let{S:t}=$,n=[];for(let[a,r]of Object.entries(t.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);n.push(`<tr><th>${me(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':We(i)}</td></tr>`)}return n.length?`<table class="enc-values">${n.join("")}</table>`:""}function dp(e,t,n){if($?.S.core.config?.uiWrong){let r=n.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=n.length-1;r<n.length;i=r++){let[o,s]=n[r],[l,c]=n[i];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(a=!a)}return a}function hp(e){let{graph:t}=$,n=$.renderer(),a=[];return t.forEachNode(r=>{if(n.getNodeState(r).isHidden)return;let i=n.getNodeDisplayData(r);if(!i)return;let o=n.framedGraphToViewport({x:i.x,y:i.y});dp(o.x,o.y,e)&&a.push(r)}),a}function fa(e,t="\
replace"){let{S:n}=$;t==="replace"?n.selected=new Set(e):t==="add"?e.forEach(a=>n.selected.add(a)):e.forEach(a=>n.selected.delete(a)),n.pathIds=null,$.applyHighlight(),ga()}function un(e){let{S:t}=$;t.core.tool=t.core.tool===e?null:e;let n=X("#lasso-layer");n.hidden=!t.core.tool,document.body.dataset.tool=t.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===t.core.tool);if(t.core.tool){let a=X("#canvas").getBoundingClientRect();n.width=a.width,n.height=a.height}}function US(){let e=X("#lasso-layer"),t=e.getContext("2d"),n=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();n=[[r.clientX-i.left,r.clientY-i.top]],a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!n)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];$.S.core.tool==="box"?n=[n[0],o]:n.push(o),t.clearRect(0,0,e.width,e.
height),t.strokeStyle=$.S.style.colors.select||"#4c9aff",t.fillStyle="rgba(76,154,255,0.12)",t.lineWidth=1.5,t.setLineDash([5,4]),t.beginPath(),($.S.core.tool==="box"?rp(n[0],n[1]):n).forEach(([l,c],u)=>u?t.lineTo(l,c):t.moveTo(l,c)),t.closePath(),t.fill(),t.stroke()}),e.addEventListener("pointerup",()=>{if(!n)return;let r=$.S.core.tool==="box"?rp(n[0],n.at(-1)):n;if(n=null,t.clearRect(0,0,e.width,e.height),r.length>=3){let i=hp(r);fa(i,a),$.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}un(null)})}var rp=(e,t)=>[[e[0],e[1]],[t[0],e[1]],[t[0],t[1]],[e[0],t[1]]],Ae={hide(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"hidden",hidden:new Set(t.manualHidden)}),e.forEach(n=>t.manualHidden.add(n)),t.selected.clear(),$.applyVisibility(),$.applyHighlight(),ga(),$.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=$,t=e.manualHidden.size;e.manualHidden.clear(),$.applyVisibility(),$.toast(`Showing ${t} hidden node${t===
1?"":"s"} again`)},pin(e=[...$.S.selected],t=null){let{S:n}=$,a=t??!e.every(r=>n.pinned.has(r));e.forEach(r=>$.pin(r,a)),$.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"neighborhood",neighborhood:t.neighborhood}),t.neighborhood={ids:e,depth:0},$.applyVisibility(),$.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=$;e.neighborhood=null,dr(!1),$.applyVisibility()},selectNeighbors(){let{S:e,graph:t}=$,n=$.renderer(),a=new Set;for(let r of e.selected)t.hasNode(r)&&t.forEachNeighbor(r,i=>{n.getNodeState(i).isHidden||a.add(i)});fa([...a],"add")},async analyze(e=[...$.S.selected]){if(e.length)return X("#algo-scope").value="selection",Lt(X("#algo").value,{scopeKind:"selection",channels:[X("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,t=[...$.S.selected]){if(!t.length||(e=e||prompt("Name for a view of the selec\
tion",`Selection of ${t.length}`),!e))return null;let n=$.captureState();n.selection=t,n.filters={...n.filters,neighborhood:{ids:t,depth:0}},n.camera=null,n.fit="selection";let a=await $.api("/api/explore/views",{name:e,description:`Saved from a selection of ${t.length} nodes`,state:n});return await $.refreshViews?.(),$.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...$.S.selected]){if(!e.length)return;let t=Number(X("#q-hops").value)||1,n=X("#q-dir").value,a=[...X("#q-types").selectedOptions].map(r=>r.value);return tt(e,{hops:t,direction:n,linkTypes:a.length?a:null})}};function ga(){let{S:e}=$,t=X("#bulkbar");if(!t)return;let n=[...e.selected].filter(o=>$.graph.hasNode(o)).length;t.hidden=n===0,X("#bulk-count").textContent=`${n} selected`,X("#bulk-paths").hidden=n!==2;let a=new Set;$.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...X("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");X("#q-types").dataset.types!==i&&(X("#q-types").dataset.types=
i,X("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${me(o)}</option>`).join(""))}function HS(){document.addEventListener("pointerdown",e=>{$.S.core.menu&&!e.target.closest("#ctx-menu")&&so()},!0),X("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),X("#ctx-menu").addEventListener("click",e=>{let t=e.target.closest("[data-act]");if(!t||t.classList.contains("dis"))return;let n=$.S.core.menu?.acts[t.dataset.act];so(),n?.()})}function so(){let e=X("#ctx-menu");e.hidden=!0,$.S.core.menu=null}function lo(e,t,n,a){let r=X("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${me(d.head)}</div>`;let f=`a${o++}`;return i[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${me(d.key||"")}">${me(d.label)}${d.hint?`<span class="muted">${me(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${me(n)}</div>${s}`,r.hidden=!1;let l=X("main").getBoundingClientRect(),c=r.offsetWidth,
u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(t,l.height-u-4)}px`,$.S.core.menu={acts:i,items:a},r}async function nc(e,t,n){let{S:a}=$;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,$.applyHighlight(),ga());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>tt(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>tt(r,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>oo(r)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ae.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ae.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Ae.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ae.isolate(r)},...r.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>Nn(
r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Lt("shortest_path",{params:{source:e},scopeKind:X("#algo-scope").value==="selection"?"all":X("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await Lt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await tt([e,...c].slice(0,21),{hops:0,quiet:!0}),fa(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ae.saveAsView()}],s=lo(t,n,i?`${r.length} nodes`:$.label(e),o);try{let l=await $.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>tt(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collaps\
e:${d.type}`,run:()=>oo(r,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),lo(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:$.label(e),o)}catch{}}function ac(e,t,n){let{graph:a,S:r}=$,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);lo(t,n,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>fa([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ae.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),$.applyVisibility()}},{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>tt([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{X("#details").innerHTML=`<h3>${me(i.item.type)}</h3><p class="muted">${me(e)}<br>${me(o)} \u2192 ${me(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${me(l)}</th><td>${me(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table\
>`}}])}function rc(e,t){let{S:n}=$;lo(e,t,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>$.fitCamera($.graph.filterNodes(a=>!$.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>$.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>un("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>un("box")},"-",{label:`Show hidden (${n.manualHidden.size})`,key:"unhide",disabled:!n.manualHidden.size,run:()=>Ae.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!n.neighborhood&&!n.core.isolate,run:()=>Ae.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!n.enc.size&&!n.enc.color&&!n.enc.edge&&!n.enc.opacity&&!n.enc.border&&!n.communityResult,run:()=>Zl()},{label:"Relayout",key:"relayout",run:()=>$.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>X("#help-dialog").showModal()}])}function jS(){let e=$.S.core.config?.algorithms;
X("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${me(r.title.split(" (")[0])}</option>`).join("")||X("#algo").innerHTML,X("#algo").onchange=ap,ap(),X("#algo-run").onclick=()=>Lt(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=X(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!$.S.core.result||$.S.core.result.algo!==X("#algo").value||$.S.core.result.scopeKind!==X("#algo-scope").value)&&await Lt(),Yl(a)})}let t=X("#algo-groups");t&&(t.onchange=()=>{$.S.communityGroups=t.checked,Fn(),$.scheduleLabelPlan?.()}),X("#algo-clear").onclick=Zl,X("#algo-auto").onchange=a=>{$.S.core.auto=a.target.checked},X("#algo-result").onclick=a=>{let r=a.target.closest("[data-id]");r&&$.graph.hasNode(r.dataset.id)&&($.select(r.dataset.id),$.focusNode(r.dataset.id))},X("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!$.S.enc.color)return;let i=Number(r.dataset.cat);fa([...$.S.enc.color.values].
filter(([o,s])=>s===i&&$.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},X("#paths-find").onclick=()=>Nn(),X("#paths-isolate").onchange=a=>dr(a.target.checked),X("#paths-list").onclick=a=>{let r=a.target.closest("[data-i]");r&&Xl(Number(r.dataset.i))};for(let a of document.querySelectorAll("[data-tool]"))a.onclick=()=>un(a.dataset.tool);let n={"bulk-expand":()=>tt([...$.S.selected],{hops:1}),"bulk-expand2":()=>tt([...$.S.selected],{hops:2}),"bulk-hide":()=>Ae.hide(),"bulk-pin":()=>Ae.pin(),"bulk-isolate":()=>Ae.isolate(),"bulk-paths":()=>Nn(),"bulk-analyze":()=>Ae.analyze(),"bulk-view":()=>Ae.saveAsView(),"bulk-query":()=>Ae.query(),"bulk-clear":()=>$.clearSelection(),"bulk-neighbours":()=>Ae.selectNeighbors()};for(let[a,r]of Object.entries(n))X("#"+a).onclick=r;X("#help-list").innerHTML=sp.map(([a,r])=>`<tr><th><kbd>${me(a)}</kbd></th><td>${me(r)}</td></tr>`).join("")}function VS(){document.addEventListener("keydown",e=>{let{S:t}=$;if(t.presenting||e.target.matches("input\
, textarea, select")||e.ctrlKey||e.metaKey)return;let n=[...t.selected].filter(i=>$.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?t.core.menu?(so(),e.stopImmediatePropagation()):t.core.tool?(un(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?n.length&&tt(n,{hops:e.shiftKey?2:1}):a==="c"?n.length&&oo(n):a==="h"||a==="Delete"||a==="Backspace"?Ae.hide(n):a==="H"?Ae.unhideAll():a==="i"?Ae.isolate(n):a==="x"?Ae.clearFilter():a==="p"?n.length&&Ae.pin(n):a==="n"?Ae.selectNeighbors():a==="f"?$.fitCamera(n.length?n:$.graph.filterNodes(i=>!$.renderer().getNodeState(i).isHidden)):a==="l"?un("lasso"):a==="b"?un("box"):a==="g"?Nn():a==="a"?Lt(void 0,{ask:!0}):a==="?"?X("#help-dialog").open?X("#help-dialog").close():X("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var qS=je(Qs(),1);var g_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function fp(e){let t=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(t.length<3)return t;let n=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var m_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",gp={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},KS=e=>e<300?"low":e<2e3?"medium":"high";function pp(e,t,n){let a=t<500?400:t<3e3?200:t<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(t*Math.log2(t+2)+n):t*Math.log2(t+2)+n,o=i*(r?gp.layout_force*20*(e==="community"?.4:1):gp.layout_simple)/1e6;return{kind:e,nodes:t,links:n,ops:Math.round(i),estMs:o,level:KS(o)}}var Y=null,ye=e=>document.querySelector(e),hr=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),uo=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Ce=e=>Number(e).toLocaleString();function bp(e){Y=e;let{S:t}=Y,n=new URLSearchParams(location.search),a=Y.config||{};t.scale={mode:n.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:n.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(n.get("clusterZoom")||.6),autoAbove:Number(n.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:n.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=ye("main"),i=document.createElement(
"canvas");i.id="scale-layer",r.insertBefore(i,ye("#lasso-layer")),t.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),XS(),Sp(),new ResizeObserver(()=>Vt()).observe(r),ho}var ho={refresh:dt,loadOverview:gr,toggleCluster:wp,setMode:xp,setBundle:po,bundleNow:lc,progress:ht,confirmCost:tT,onVisibilityChanged:cc,onLayoutDone:mo,onStageClick:oc,nodeHiddenByCluster:ZS,geometry:()=>Y.S.scale.geom,markDirty:fo,updateBadge:pa,draw:Vt,rendererChanged:()=>Sp()};function XS(){let{S:e}=Y,t=ye("#cl-mode"),n=ye("#cl-by"),a=ye("#cl-zoom"),r=ye("#cl-meta"),i=ye("#bundle-on");t&&(t.value=e.scale.mode,t.onchange=s=>xp(s.target.value)),n&&([...n.options].some(s=>s.value===e.scale.by)||n.add(new Option(e.scale.by,e.scale.by)),n.value=e.scale.by,n.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explo\
re.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),gr()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Tp(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,Vt()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>po(s.target.checked)),ye("#cl-expand-all")&&(ye("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);dt()}),ye("#cl-collapse-all")&&(ye("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);dt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(mp,150)};for(let s of["#algo","#algo-scope"])ye(s)?.addEventListener("change",o);setTimeout(mp,300)}async function mp(){let e=ye("#algo-cost");if(!(!e||!Y.S.core))try{let t=ye("#algo").value,n=Y.core.scopePayload(ye("#algo-scope").value),a=await Y.api("/api/explore/cost",{op:"algo",algo:t,scope:n});
e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Ce(a.nodes)} nodes / ${Ce(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function xp(e){let{S:t}=Y;t.scale.mode=e,localStorage.setItem("explore.clusters",e),ye("#cl-mode")&&(ye("#cl-mode").value=e),e!=="off"&&!t.scale.ov?gr():dt()}async function gr(){let{S:e}=Y;if(e.scale.mode==="off")return dt();let t=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,ht("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let n=performance.now(),a=await Y.api("/api/explore/clusters",{by:t,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-n,a.reqBy=t,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[
r,i]of e.scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Y.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Ce(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(n){Y.toast("Cluster overview failed: "+n.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,ht("overview",!1)}dt()}var YS=()=>{let{S:e}=Y;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Y.graph.order>e.scale.autoAbove},zn=e=>(Y.S.scale.members.get(e)||[]).filter(t=>Y.graph.hasNode(t));function fr(e){let t=Y.S.scale;return t.active?t.collapsed.has(e)?!0:t.zoomedOut&&!t.expanded.has(e)?!(t.mode==="auto"&&Y.S.core?.scope===
"focus"&&zn(e).length):!1:!1}function ZS(e){return Y.S.scale?.hidden.has(e)||!1}function dt(){let{S:e}=Y;e.scale.active=YS(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let t=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(fr(a.id))for(let r of zn(a.id))t.add(r)}let n=t.size!==e.scale.hidden.size||[...t].some(a=>!e.scale.hidden.has(a));e.scale.hidden=t,JS()&&Y.renderer()?.refresh(),n?Y.applyVisibility():(pa(),Vt()),e.scale.bundle.dirty=!0,sc()}function JS(){let{S:e}=Y,t=Y.renderer();if(!t)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(t.setCustomBBox(null),e.scale.bbox=null,!0):!1;let n=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)n=Math.min(n,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Y.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(n=Math.min(n,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[n,a,r,i].map(s=>Math.round(s)).join(",");
return e.scale.bbox===o?!1:(e.scale.bbox=o,t.setCustomBBox({x:[n,a],y:[r,i]}),!0)}function fo(){let e=Y.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function go(){let{S:e,graph:t}=Y;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let n=new Map;for(let a of e.scale.ov?.clusters||[]){let r=zn(a.id);if(!r.length){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let g=0;g<r.length;g+=1){let p=t.getNodeAttributes(r[g]);Number.isFinite(p.x)&&(i+=p.x,o+=p.y,s++,g%c===0&&l.push([p.x,p.y]))}if(!s){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,f=0;for(let[g,p]of l)f+=(g-u)**2+(p-d)**2;n.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?fp(l):l,loaded:r.length})}return e.scale.geom=n,n}var yp=null;function Sp(){let e=Y.renderer();if(!e||e===yp)return;yp=e,e.on("afterRender",Vt),e.getCamera().on("updated",()=>Tp());let t=ye("#canvas");t.addEventListener(
"mousemove",n=>{let a=Y.S.scale;if(!a?.active){ye("#scale-tip").hidden=!0;return}let r=t.getBoundingClientRect(),i=kp(n.clientX-r.left,n.clientY-r.top),o=ye("#scale-tip");if(!i){o.hidden=!0,t.style.cursor="";return}let s=a.cById.get(i.id);t.style.cursor="pointer",o.hidden=!1,o.style.left=`${n.clientX-r.left+14}px`,o.style.top=`${n.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${hr(c)} ${Ce(u)}`).join(" \xB7 ");o.innerHTML=`<b>${hr(s.label)}</b><br>${Ce(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>hr(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),t.addEventListener("mouseleave",()=>{ye("#scale-tip").hidden=!0})}function Tp(e=!1){let{S:t}=Y;if(!t.scale)return;let n=Y.renderer().getCamera().ratio,a=n>t.scale.zoomT;(a!==t.scale.zoomedOut||e)&&(t.scale.zoomedOut=a,t.scale.ov&&dt())}function oc(e){let{S:t}=Y;if(!t.scale?.active)return!1;let n=kp(e.x,e.y);return n?(wp(n.id),!0):
!1}function kp(e,t){let n=Y.S.scale.drawn;for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,t-r.y)<=r.r+3)return r}for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&t>=r.label[1]&&t<=r.label[3])return r}return null}async function wp(e){let{S:t,graph:n}=Y;if(fr(e)){if(t.scale.uiWrong)return dt();let a=t.scale.cById.get(e),r=go().get(e);t.scale.expanded.add(e),t.scale.collapsed.delete(e),(!zn(e).length||t.core?.scope==="focus"&&zn(e).length<Math.min(a.count,2e3))&&await QS(a);let i=zn(e),o=new Map;for(let s of i){let l=n.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),n.mergeNodeAttributes(s,{x:r.x,y:r.y}))}dt(),Y.animateTo(o,450),fo(),document.body.dataset.lastToggle=`expand:${e}`}else t.scale.collapsed.add(e),t.scale.expanded.delete(e),dt(),document.body.dataset.lastToggle=`collapse:${e}`}async function QS(e){let{S:t,graph:n}=Y;ht("members",null,`Loading ${e.label}\u2026`);try{let a=await Y.
api("/api/explore/clusters/members",{by:t.scale.ov.reqBy,seed:t.layout.seed??1,maxClusters:t.scale.maxClusters,cluster:e.id,max:2e3}),r=n.order<=5e3?n.nodes():[],i=await Y.api(`/api/explore/session/${t.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)t.scale.membership.set(c,e.id);t.scale.members.set(e.id,[...new Set([...t.scale.members.get(e.id)||[],...a.ids])]),Y.addItems([...i.nodes,...i.links]);let o=go().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!n.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+.5)/s);n.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),t.newNodes.delete(c)}),fo(),Y.toast(`${e.label}: loaded ${Ce(a.ids.length)} of ${Ce(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Y.toast("Loading cluster failed: "+a.message)}finally{ht("members",!1)}}function Vt(){let{S:e}=Y,t=e.scale?.canvas,n=Y.renderer();if(!t||!n)return;let a=ye(
"main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(t.width!==Math.round(i*r)||t.height!==Math.round(o*r))&&(t.width=Math.round(i*r),t.height=Math.round(o*r),t.style.width=i+"px",t.style.height=o+"px");let s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;let u={cameraState:n.getCamera().getState()},d=n.graphToViewport({x:0,y:0},u),f=n.graphToViewport({x:1,y:0},u),g=n.graphToViewport({x:0,y:1},u),p=[f.x-d.x,f.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],v=Math.hypot(p[0],p[1])||1,y=(w,C)=>[p[0]*w+p[2]*C+p[4],p[1]*w+p[3]*C+p[5]],m=e.style?.colors||{};if(l&&eT(s,p,r,v,m),!c)return;let b=go(),x=e.scale.ov,T=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let w=0;for(let C of x.metaEdges){if(w++>4e3)break;let P=b.get(C.source),A=b.get(
C.target);if(!P||!A||!(fr(C.source)||fr(C.target)))continue;let[D,L]=y(P.x,P.y),[I,O]=y(A.x,A.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(D,L),s.lineTo(I,O),s.stroke()}s.globalAlpha=1}s.setTransform(r,0,0,r,0,0);let S=[],k=Math.max(1,...x.clusters.map(w=>w.count)),_=Math.max(.7,Math.min(2.2,Math.sqrt(1/n.getCamera().ratio)));x.clusters.forEach((w,C)=>{let P=b.get(w.id);if(!P)return;let A=uo[C%uo.length];if(fr(w.id)){let[D,L]=y(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(w.count/k))*_:Math.max(4,P.r*v);if(D<-I||L<-I||D>t.width/r+I||L>t.height/r+I)return;let O=T.size&&zn(w.id).some(F=>T.has(F));s.beginPath(),s.arc(D,L,I,0,Math.PI*2),s.fillStyle=A,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=O?4:1.5,s.strokeStyle=O?m.select||"#ffd400":A,s.stroke(),e.scale.drawn.push({id:w.id,kind:"bubble",x:D,y:L,r:I}),S.push({x:D,y:L,rad:I,count:w.count,label:w.label,i:C,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,O],F)=>{let[z,G]=y(
I,O);F?s.lineTo(z,G):s.moveTo(z,G)}),s.closePath(),s.fillStyle=A,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=A,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let D=1/0,L=0;for(let[I,O]of P.hull){let[F,z]=y(I,O);z<D&&(D=z,L=F)}S.push({x:L,y:D-8,rad:0,count:w.count,label:w.label,i:C,kind:"hull",id:w.id})}}),s.textAlign="center",s.textBaseline="middle";let E=[];S.sort((w,C)=>C.count-w.count);for(let w of S){let C=Ce(w.count),P=w.label.length>28?w.label.slice(0,27)+"\u2026":w.label;if(w.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+w.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,w.x,w.y),w.rad<16)continue;s.font="12px system-ui, sans-serif";let A=s.measureText(P).width,D=[w.x-A/2-3,w.y+w.rad+3,w.x+A/2+3,w.y+w.rad+19];if(E.some(L=>!(D[2]<L[0]||D[0]>L[2]||D[3]<L[1]||D[1]>L[3])))continue;E.push(D),s.fillStyle=m.text||"#e6e8ee",s.fillText(P,w.x,w.y+w.rad+11)}else{s.font="12px system-ui, sans-serif";let A=`${P} \
(${C})`,D=s.measureText(A).width,L=[w.x-D/2-4,w.y-9,w.x+D/2+4,w.y+9];if(E.some(I=>!(L[2]<I[0]||L[0]>I[2]||L[3]<I[1]||L[1]>I[3])))continue;E.push(L),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(L[0],L[1],L[2]-L[0],L[3]-L[1]),s.globalAlpha=1,s.fillStyle=uo[w.i%uo.length],s.fillText(A,w.x,w.y),e.scale.drawn.push({id:w.id,kind:"hull",label:L})}}}function eT(e,t,n,a,r){let i=Y.S.scale.bundle;i.path&&(e.setTransform(t[0]*n,t[1]*n,t[2]*n,t[3]*n,t[4]*n,t[5]*n),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(n,0,0,n,0,0))}var ic=null,vp=null;function po(e){let{S:t}=Y;if(t.scale.bundle.on=!!e,ye("#bundle-on")&&(ye("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){t.scale.bundle.paths=null,t.scale.bundle.path=null,Y.applyVisibility(),Vt();return}t.scale.bundle.dirty=!0,
lc()}function sc(){let e=Y.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(vp),vp=setTimeout(lc,350))}function lc(){let{S:e,graph:t}=Y,n=e.scale.bundle;if(!n.on)return;let a=Y.renderer();n.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=go();for(let f of e.scale.ov.metaEdges){let g=d.get(f.source),p=d.get(f.target);if(g&&p&&r.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),r.length>=3e3)break}}else for(let d of n.eligible){if(!t.hasEdge(d))continue;let[f,g]=t.extremities(d);if(f===g)continue;let p=t.getNodeAttributes(f),v=t.getNodeAttributes(g);a.getNodeState(f).isHidden||a.getNodeState(g).isHidden||r.push({id:d,x1:p.x,y1:p.y,x2:v.x,y2:v.y})}let o=5e3,s=r.length,l=r.slice(0,o);ic||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++n.runId;n.running=!0,n.meta=i,ht("bundle",0,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();ic.onmessage=({data:d})=>{if(d.runId!==n.runId)return;if(d.type==="progress")return ht(
"bundle",d.progress,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);if(n.running=!1,ht("bundle",!1),d.type==="error"){Y.toast("Bundling failed: "+d.message);return}let f=new Map;for(let g=0;g<d.ids.length;g++)f.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));n.paths=f,n.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},_p(r.slice(o)),Y.setStatus("bundle",`${Ce(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Ce(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?Vt():Y.applyVisibility()},ic.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function _p(e=[]){let t=Y.S.scale.bundle,n=new Path2D,a=new Path2D,r=Y.S.hlSets?.edges,i=!1;for(let[o,s]of t.paths){let l=r?.has(o)?(i=!0,a):n;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)n.moveTo(o.x1,o.y1),n.lineTo(o.x2,o.y2);t.path=n,t.hlPath=i?a:null}function cc(e){let{
S:t}=Y;if(!t.scale)return!1;let n=t.scale.bundle;if(n.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==n.key&&(n.key=a,n.dirty=!0),n.eligible=e,sc(),n.paths&&!n.meta&&_p()}return pa(),Vt(),n.on&&!!n.paths&&!n.meta}function mo(){fo(),sc(),Vt()}async function pa(){let{S:e,graph:t}=Y,n=ye("#perf-badge");if(!n||!Y.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Y.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},pa()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=t.order,i=t.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;n.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Ce(r)}</b> / ${a?Ce(a.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Ce(i)}</b> / ${a?Ce(a.links):"?"}${e.scale.active?` \xB7 overview ${Ce(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Ce(s)}`,Object.
assign(n.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function ht(e,t,n){let{S:a}=Y,r=ye("#load-progress");if(!a.scale||!r)return;t===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:t,label:n??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector("span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function tT(e,t){let{S:n}=Y,a;try{a=await Y.api("/api/explore/cost",e)}catch{return!0}if(n.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||n.scale.skipConfirm)return!0;let i=ye("#cost-dialog");if(!i)return!0;let o=a.
estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return ye("#cost-text").innerHTML=a.op==="neighborhood"?`${hr(t)} would load about <b>${Ce(a.estNodes)}</b> nodes and <b>${Ce(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${hr(t)} on <b>${Ce(a.nodes)}</b> nodes / <b>${Ce(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,ye("#cost-basis").textContent=a.basis?`Estimate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Ep(e,t,n){return pp(e,t,n)}function Ap(e,t){if(!e||!e.property||e.type&&e.type!==t.type)return!0;let n=t.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(n)===String(a);case"neq":return String(n)!==String(a);case"gt":return n!=null&&Number(n)>Number(a);case"gte":return n!=null&&Number(n)>=Number(a);case"lt":return n!=null&&Number(n)<Number(a);case"lte":return n!=null&&Number(n)<=Number(a);case"contains":return typeof n=="string"&&n.toLowerCase().includes(String(a).toLowerCase());case"exists":return n!=null&&n!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(n))}return!0}var R=e=>document.querySelector(e),he=async(e,t)=>{let n=await fetch(e,t===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error((await n.json().catch(()=>({}))).error||n.statusText);return n.json()},Ec=async(e,t,n)=>{let a=t==="GET"?{method:t}:{method:t,headers:{"content-type":"application/json"},body:JSON.stringify(n||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},be=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||be.get("theme")||"light",styleConfig:null,style:null,designer:{...sg,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...gl,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,selectedLinks:new Set,hovered:null,hoveredEdge:null,matrixOpen:!1,matrixOrder:"default",matrixModel:null,matrixMarks:null,matrixLayout:null,hiddenTypes:new Set,
collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(be.get("mode"))?be.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:be.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:be.get("er")||"all",possible:!0,recEntity:new Map,
proj:new Set,dirty:!0,token:0}},N=new ue({type:"directed",multi:!0,allowSelfLoops:!0}),xa=new Wi(N,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function Vp(){let e=be.get("style"),t=e?null:localStorage.getItem("explore.style");h.styleConfig=t?JSON.parse(t):await he(e||"/explore/style-config.v1.json"),h.styleUrl=t?null:e||"/explore/style-config.v1.json",Gn(h.styleConfig,!1)}function Gn(e,t=!0){h.style=Jh(e,{theme:h.theme}),h.style.symbols&&Rr.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),B&&!!h.style.symbols!==Xp&&(B.kill(),B=null,Ac(),h.fieldLevel=0,xe(),at()),h.styleConfig=e,t&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),R("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",R("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let n=h.style.colors;for(let[a,r]of Object.entries(n))document.documentElement.style.setProperty(`--${a}`,r);Pt(),B?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var qp=(e,t)=>e.length>t?e.slice(0,t-1)+"\u2026":e;function nt(e){if(!N.hasNode(e))return;let t=N.getNodeAttribute(e,"item"),n=h.style.nodeStyle(t),a=h.pinned.has(e),r=h.pm.enabled?h.pm.metrics[e]:null,i=r?.alert&&h.pm.alerts,o=r&&h.pm.size?n.size*Math.min(3,1+.35*Math.log2(1+r.degree)):n.size,s=[...n.badges||[],...i?["\u26A0"]:[]];t.type==="Entity"&&!n.symbol&&t.properties?.recordCount>1&&s.push(`\xD7${t.properties.recordCount}`);let l=n.symbol?Rr.get(n.symbol):null,c=ml(h.designer?.labelTemplate||"{label}",t)||Pn(t),u=qp(c,n.labelMaxLength||28),d=cg(h.designer,t.type),f=(h.style.symbols?jh(t,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),g=d?.fontSize||n.fontSize||13,p=xt({x:0,
y:0,label:f,name:f,type:t.type,fontSize:g},g);N.mergeNodeAttributes(e,{size:Math.max(l?o*1.45:o,Math.max(p.w,p.h)/2),color:d?.color||n.color,shape:d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:n.symbol&&!l?n.symbol.key:null,symId:n.symbol?n.symbol.key:null,label:f,nodeType:t.type||"",labelSize:g,borderColor:a?h.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":n.borderWidth>0&&n.borderColor?n.borderColor:n.color,opacity:0,labelShow:n.labelVisible,streamDegree:r?r.degree:null,streamAlert:i?r.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color||h.enc.opacity||h.enc.border)&&Jl(e)}function aT(){return Hf(h.layout.routing||"auto",h.layout.kind,h.layout.orientation)}function rT(e,t){let n=t.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return qp(Number.isFinite(a)&&a>1?`${n} \xD7${a}`:n,22)}function Cr(e){if(!N.hasEdge(e))return;let t=N.getEdgeAttribute(e,"item"),
n=h.style.linkStyle(t),a=ug(h.designer,t.type);N.mergeEdgeAttributes(e,{size:n.width,color:a?.color||n.color,head:n.arrow==="to"||n.arrow==="both"?"arrow":"none",tail:n.arrow==="both"?"arrow":"none",dashed:n.dash==="dashed"||n.dash==="dotted",label:rT(t,n),path:aT(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Ql(e)}function Pt(){h.style&&(N.forEachNode(nt),N.forEachEdge(Cr),B?.refresh(),Po(),Co(),h.map.dirty=!0)}function Eo(e,t){let n=e.name,a=t[0].toUpperCase()+t.slice(1),r=n==="step"?[["path_step_",`path_${t}_`],["STEP_",t==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${t}_`]]:[["path_stepCurved_",`path_${t}_`],["STEPC_",t==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${t}_`]],i=o=>r.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:t,glsl:i(e.glsl),analyticalTangentGlsl:i(
e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var iT=Eo(Li({orientation:"vertical"}),"stepDown"),oT=Eo(Li({orientation:"horizontal"}),"stepSide"),sT=Eo(Is({orientation:"vertical"}),"stepCurvedDown"),lT=Eo(Is({orientation:"horizontal"}),"stepCurvedSide");function Kp(e,t){let n=t?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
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
`,uniforms:[],attributes:[]}}var cT=Kp("slopeDown",!0),uT=Kp("slopeSide",!1),B=null,Xp=!1,Cp="rgba(0,0,0,0)",uc=null,dc=new Set,Rr=new $i({onReady:e=>{dc.add(e),!uc&&(uc=requestAnimationFrame(()=>{uc=null;let t=new Set(dc);dc.clear(),N.forEachNode((n,a)=>{a.symKey&&t.has(a.symKey)&&nt(n)}),B?.refresh(),Co(),h.presenting&&Mc(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),Yp=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function Ac(){let e=()=>h.style.colors,t=Xp=!!h.style?.symbols,n=()=>ol(h.layout.routing||"auto",h.layout.kind),a=(i,o,s)=>n()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:i.color;B=new dh(N,R("#canvas"),{primitives:{nodes:{shapes:[Kt(),ph({cornerRadius:.15}),yh(),mh()],layers:[_h({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...t?[Nh({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.
symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[Pa(),Ia(),bh(),Li(),iT,oT,sT,lT,cT,uT],extremities:[xh()],layers:[vh({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,o)=>(i.size||6)*h.sizeScale*(h.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:1),color:(i,o,s)=>i.symbol?Cp:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,o,s)=>o.isSelected?e().select:i.symbol?Cp:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...t?{image:(i,o,s)=>i.symbol?s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:
null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:Math.max(11,i.labelPlanSize||i.labelSize||14),labelColor:(i,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:i=>Jf(i.labelPlanPosition||"right"),labelVisibility:(i,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHovered||o.isSelected||o.isHighlighted?"topNodes":"nodes",backdropVisibility:(i,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,o)=>(i.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(i,o,s)=>i.dashed&&!o.isPath?"rgba(0,0,0,0)":a(i,o,s),head:(i,o)=>n()?"none":i.head||"none",tail:(i,o)=>n()?"none":i.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:i=>Math.max(11,i.labelPlanSize||i.labelSize||11),labelVisibility:(i,o)=>o.
isHighlighted||o.isPath?"visible":i.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:N.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),t&&B.getCamera().on("updated",i=>{let o=Hh(h.style.symbols,i.ratio);o!==(h.fieldLevel||0)&&(h.fieldLevel=o,N.forEachNode(nt))});
{let i=null;B.getCamera().on("updated",()=>{N.size<=5e3||N.size>5e4||(B.getSetting("enableEdgeEvents")&&B.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>B.setSetting("enableEdgeEvents",!0),250))})}B.getCamera().on("updated",qe),B.on("enterNode",({node:i})=>{h.hovered=i,Fp(i),qe()}),B.on("leaveNode",()=>{h.hovered=null,zp(),qe()}),B.on("enterEdge",({edge:i})=>{h.hoveredEdge=i,Fp(i),qe()}),B.on("leaveEdge",()=>{h.hoveredEdge=null,zp(),qe()}),B.on("clickNode",({node:i,event:o})=>{It(i,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey),h.layout.kind==="hyperbolic"&&!h.hyperDragged&&xm(i),h.hyperDragged=!1}),B.on("doubleClickNode",({node:i,event:o})=>{o?.preventSigmaDefault?.(),bo([i])}),B.on("clickStage",({event:i})=>{h.scale&&oc(i)||ya()});let r=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let o=R("main").getBoundingClientRect();return[i.original.clientX-o.left,i.original.clientY-o.top]};B.on("rightClickNode",({node:i,event:o})=>{let[s,
l]=r(o);nc(i,s,l)}),B.on("rightClickEdge",({edge:i,event:o})=>{let[s,l]=r(o);ac(i,s,l)}),B.on("rightClickStage",({event:i})=>{let[o,s]=r(i);rc(o,s)}),B.on("nodeDragStart",({node:i})=>{bT(i),h.layout.kind==="hyperbolic"&&(h.hyperDrag={id:i,start:ym()})}),B.on("nodeDrag",({node:i})=>{h.layout.kind==="hyperbolic"&&h.hyperDrag?.id===i&&Op(i),qe()}),B.on("nodeDragEnd",({node:i,allDraggedNodes:o})=>{if(h.layout.kind==="hyperbolic")h.hyperDrag&&Op(i),h.hyperDragged=!0,h.hyperDrag=null;else if(jT(o),R("#pin-on-drag").checked)for(let s of o)Sr(s,!0);h.scale&&mo(),qe()}),h.scale&&ho.rendererChanged()}function at(){B.setNodesState(N.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),B.setEdgesState(N.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,t=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)N.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)N.hasEdge(a)&&(t.add(a),B.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!N.hasNode(a))continue;let r=Xs(N,a);r.nodes.forEach(i=>e.
add(i)),r.links.forEach(i=>t.add(i))}if(h.selectedLinks){for(let a of h.selectedLinks)if(N.hasEdge(a)){t.add(a);let[r,i]=N.extremities(a);e.add(r),e.add(i),B.setEdgeState(a,{isPath:!0})}}e.size&&B.setNodesState([...e],{isHighlighted:!0}),t.size&&B.setEdgesState([...t],{isHighlighted:!0});let n=[...h.selected].filter(a=>N.hasNode(a));n.length&&B.setNodesState(n,{isSelected:!0}),h.hlSets={nodes:e,edges:t},h.map.hlDirty=!0,PT(),wT(),h.core&&ga(),qe()}function It(e,t=!1){t||(h.selected.clear(),h.selectedLinks.clear()),h.selected.has(e)&&t?h.selected.delete(e):h.selected.add(e),h.pathIds=null,at()}function Zp(e,t=!1){let n=(Array.isArray(e)?e:[e]).filter(a=>N.hasEdge(a));t||(h.selected.clear(),h.selectedLinks.clear());for(let a of n)h.selectedLinks.has(a)&&t?h.selectedLinks.delete(a):h.selectedLinks.add(a);h.pathIds=null,at()}function dT(e,t=!1){t||(h.selected.clear(),h.selectedLinks.clear());for(let n of e)N.hasNode(n)&&h.selected.add(n);h.pathIds=null,at()}function ya(){h.selected.clear(),
h.selectedLinks.clear(),h.pathIds=null,at()}function Jp(){if(N.order>2e4)return te("Select all is capped at 20,000 visible nodes");h.selected=new Set(N.filterNodes(e=>!B.getNodeState(e).isHidden)),h.selectedLinks.clear(),at()}function Ao(e){let t=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(t)?null:t}function hT(e){let t=N.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(t.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let n=t.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?n:!n&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(n=>fT(n,t))||!dg(h.designer,t,e)||h.nbSet&&!h.nbSet.has(e))return!0;for(let n of h.collapsed.values())if(n.has(e))return!0;if(h.timeCut!=null){let n=Ao(t);if(n!=null&&n>h.timeCut)return!0}return!1}var fT=Ap;function gT(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let t=new Set(e.ids.filter(a=>N.hasNode(a))),n=[...t];for(let a=0;a<(e.
depth??1);a++){let r=[];for(let i of n)N.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;t.has(d)||(t.add(d),r.push(d))});n=r}h.nbSet=t}function xe(){gT();let e=[],t=[];N.forEachNode(r=>(hT(r)?e:t).push(r)),e.length&&B.setNodesState(e,{isHidden:!0}),t.length&&B.setNodesState(t,{isHidden:!1});let n=[],a=[];if(N.forEachEdge((r,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(Ao(l)??0)>h.timeCut||B.getNodeState(o).isHidden||B.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(r)||!h.er.possible&&l.type==="POSSIBLY_SAME"?n:a).push(r)}),n.length&&B.setEdgesState(n,{isHidden:!0}),a.length&&B.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let r=new Map;for(let o of a){let[s,l]=N.extremities(o);r.set(s,1),r.set(l,1)}let i=N.filterNodes(o=>!B.getNodeState(o).isHidden&&!r.has(o)&&!h.selected.has(o));i.length&&B.setNodesState(i,{isHidden:!0})}for(let r of h.selected)
B.getNodeState(r)?.isHidden&&!h.scale?.hidden.has(r)&&h.selected.delete(r);h.scale&&(h.scale.visCount=t.length-(h.hideIsolated,0),cc(a)&&B.setEdgesState(a,{isHidden:!0})),Co(),Rc(),h.map.dirty=!0,h.core&&(ec(),ur()),h.matrixOpen&&Lr()}function Qp(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),xe()}var hc=null;function Co(){hc||(hc=requestAnimationFrame(()=>{hc=null;let e=new Map,t=new Set;N.forEachNode((a,r)=>{t.add(r.type),(!B?.getNodeState(a).isHidden||h.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(B?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)t.has(a)&&e.set(a,e.get(a)||0);let n=h.style.legend(new Map([...e].map(([a,r])=>[a,h.hiddenTypes.has(a)?1:r])));R("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",R("#legend").innerHTML=n.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${Z(a.type)}"><input type="checkbox" ${h.
hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Z(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var Z=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),pr=null;function pT(){return pr||(pr=new Worker("/explore/layout.worker.js",{type:"module"}),pr.onmessage=yT,pr)}var bc=0,ma=null,mT=0,em=[];function yT({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==bc||!ma)return;if(!e.done&&ma.length>3e3){let n=performance.now();if(n-(h.lastStreamApply||0)<750)return;h.lastStreamApply=n}let t=new Map;if(ma.forEach((n,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&N.hasNode(n)&&!h.pinned.has(n)&&t.set(n,{x:r,y:i})}),nm(t,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),
va("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(ht("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:ma.length},setTimeout(()=>mo(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done){h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,ma=null,em.splice(0).forEach(i=>i());let a=h.lastLayoutFull&&h.map.mode!=="map",r=h.layout.animate?(h.layout.durationMs||400)+40:20;setTimeout(()=>{a&&h.layout.kind==="hyperbolic"?bm():a&&h.layout.kind==="embedding"?HT():a&&Mo(N.filterNodes(i=>!B.getNodeState(i).isHidden),!1),h.routeScale=null,Po()},r)}}function Ue({full:e=!1}={}){if(!ir(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let t=N.filterNodes(d=>!B.getNodeState(d).isHidden);if(!t.length)return;let n=new Set(t),
a=!e&&h.layout.incremental,r=a?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||r==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=r==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=t.map(d=>{let f=N.getNodeAttributes(d),g=f.item,p={id:d,type:f.type,label:f.label,...i?{properties:g.properties}:{}};if(r==="timeline"){let v=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,y=typeof v=="number"?v<1e11?v*1e3:v:Date.parse(v);Number.isFinite(y)&&(p.time=y)}else if(r==="geo"){let v=Rl(g);v&&(p.geo={lat:v.lat,lon:v.lon})}else if(o){let v=o.get(d);v!=null&&(p.group=v)}return p});if(!a&&t.length>5e3){let d=Ep(r,t.length,0);va("layout",`${r} on ${t.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).
toFixed(1)+" s"}`)}let l=[];N.forEachEdge((d,f,g,p)=>{n.has(g)&&n.has(p)&&l.push([g,p])});let c={};for(let d of t){let f=N.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;h.lastLayoutFull=!a,ma=t,bc++,mT=performance.now(),pT().postMessage({type:"run",runId:bc,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var fc=null;function tm(){if(!ir(h.map.mode).run){h.metrics.layoutDeferred=!0;return}fc||(fc=setTimeout(()=>{fc=null,Ue({full:!1})},120))}var Mt=null;function nm(e,t){if(!h.layout.animate||h.metrics.degraded||t<=0){for(let[a,r]of e)N.hasNode(a)&&N.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let n=new Map;for(let a of e.keys()){
let r=N.getNodeAttributes(a);n.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}Mt={from:n,target:e,t0:performance.now(),d:t}}function vT(e){if(!Mt)return;let t=Math.min(1,(e-Mt.t0)/Mt.d),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(let[a,r]of Mt.target){if(!N.hasNode(a)||h.pinned.has(a))continue;let i=Mt.from.get(a);N.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*n,y:i.y+(r.y-i.y)*n,placed:!0})}t>=1&&(Mt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function bT(e){Mt&&Mt.target.delete(e)}function am(e){let t=[],n=[];N.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(t.push(p.x),n.push(p.y))});let a=t.length;t.sort((g,p)=>g-p),n.sort((g,p)=>g-p);let r=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],i=r(t,.02),o=r(t,.98),s=r(n,.02),l=r(n,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let g of e){if(!N.hasNode(g))continue;let p=0,v=0,y=0;N.forEachNeighbor(g,(b,x)=>{Number.isFinite(x.x)&&x.placed!==
!1&&(p+=x.x,v+=x.y,y++)});let m=Math.random()*Math.PI*2;y?N.mergeNodeAttributes(g,{x:p/y+Math.cos(m)*f,y:v/y+Math.sin(m)*f,placed:!0}):N.mergeNodeAttributes(g,{x:c+Math.cos(m)*(d+f*3),y:u+Math.sin(m)*(d+f*3),placed:!0})}}function Sr(e,t){t?h.pinned.add(e):h.pinned.delete(e),nt(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(n=>N.hasNode(n)).map(n=>[n,[N.getNodeAttribute(n,"x"),N.getNodeAttribute(n,"y")]]))))}var mr=null;async function xT({focus:e=h.core?.scope==="focus"}={}){h.scale&&ht("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let t=performance.now(),{sessionId:n,snapshot:a}=await he("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&ht("snapshot",!1));h.metrics.fetchMs=performance.now()-t,h.sessionId=n,Cc(a),mr?.close(),mr=new EventSource(`/api/explore/session/${n}/events`),mr.addEventListener("delta",r=>h.queue.push(JSON.parse(r.data))),mr.onopen=()=>va("live","live"),mr.onerror=
()=>va("live","reconnecting\u2026")}function Cc(e){let t=JSON.parse(localStorage.getItem("explore.pins")||"{}"),n=new Map(Object.entries(t).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&B,r=h.metrics.phases={t0:performance.now()};a&&(B.kill(),B=null),xa.loadSnapshot(e,n),r.store=performance.now()-r.t0,h.sizeScale=Yp(N.order),a&&Ac(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(t))N.hasNode(l)&&h.pinned.add(l);let i=N.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>N.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),Pt(),r.style=performance.now()-r.t0,xe(),r.visibility=performance.now()-r.t0,ir(h.map.mode,{view:be.get("view"),present:be.get("present")==="1"}).run?Ue({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,sm()}async function ST(){let e=await he(`/api/explore/session/${h.sessionId}/resync`,{});Cc(e),te(
"Resynced after a delta gap")}function TT(){if(!h.queue.length)return;let e=h.queue.splice(0),t=performance.now();for(let r of e){if(xa.applyDelta(r).resync){h.queue.length=0,ST();return}h.lag=r.lag||h.lag}let n=[...h.newNodes].filter(r=>N.hasNode(r)&&!N.getNodeAttribute(r,"placed"));am(n);for(let r of h.dirtyStyle)N.hasNode(r)?nt(r):N.hasEdge(r)&&Cr(r);for(let r of n)nt(r);h.dirtyStyle.clear(),h.er.enabled&&ek(e),n.length?(xe(),tm()):Rc(),h.selected.size&&at(),qe();let a=performance.now()-t;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),sm()}function Ro(e){let t=e.trim().toLowerCase();if(!t)return[];let n=N.filterNodes((a,r)=>!B.getNodeState(a).isHidden&&[a,Pn(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(t)));return h.selected=new Set(n),h.selectedLinks.clear(),h.pathIds=null,at(),n.length&&vo(n[0]),R("#search-info").textContent=n.length?`${n.length} in view`:'n\
o match in view \u2014 try "graph"',n}function vo(e){let t=B.getNodeDisplayData(e);t&&B.getCamera().animate({x:t.x,y:t.y,ratio:Math.min(B.getCamera().ratio,.35)},{duration:500})}async function xc(e){let t=await he(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Tr(t.items),R("#search-info").textContent=`${t.items.length} from graph${t.truncated?" (more\u2026)":""}`,setTimeout(()=>Ro(e),50)}function Tr(e){xa.addItems(e);let t=[...h.newNodes].filter(n=>N.hasNode(n)&&!N.getNodeAttribute(n,"placed"));am(t),t.forEach(nt),N.forEachEdge((n,a)=>{a.size==null&&Cr(n)}),xe(),t.length&&tm(),qe()}var vr=null;async function bo(e,t=0){if(!t)return tt(e,{hops:1});for(let n of e)h.collapsed.has(n)&&h.collapsed.delete(n);xe();try{let n=await he(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(R("#expand-limit").value)||50,cursor:t});Tr(n.items),vr=n.truncated?{ids:e,cursor:n.nextCursor}:null,R("#more").hidden=!vr,te(`Expanded: ${n.items.filter(a=>a.kind==="node").length-
e.length} neighbours${n.truncated?" (more available)":""}${n.warnings?.length?" \u2014 "+n.warnings.map(a=>a.message).join("; "):""}`)}catch(n){te("Expand failed: "+n.message)}}function rm(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([t,n])=>[t,new Set(n)]))});for(let t of e){let n=new Set;N.forEachNeighbor(t,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let r=!0;N.forEachNeighbor(a,i=>{i!==t&&!B.getNodeState(i).isHidden&&!n.has(i)&&(r=!1)}),r&&n.add(a)}),h.collapsed.set(t,n)}xe()}async function im(){if(h.core)return Nn();let e=[...h.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let t=await he(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:R("#path-directed").checked});if(!t.found){h.pathIds=null,te(t.message||"No path");return}Tr(t.items),h.pathIds={nodeIds:t.nodeIds,linkIds:t.linkIds},h.selected.clear(),at(),te(`Path: ${t.linkIds.length} hops${t.incomplete?" (in-memory \
graph only; may be incomplete)":""}`)}var br=null,om=null;function sm(){let e=1/0,t=-1/0;for(let n of xa.items.values()){let a=Ao(n);a!=null&&(a<e&&(e=a),a>t&&(t=a))}e!==1/0&&(br=e,om=t,h.live&&(R("#time").value=1e3,R("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,xe())))}function Sc(){let e=Number(R("#time").value);h.live=e>=1e3,R("#live").checked=h.live,h.timeCut=h.live||br==null?null:br+(om-br)*(e/1e3),R("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),xe(),Fm()}function xo(){let e=[];return N.forEachNode((t,n)=>{B.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e.sort((t,n)=>t.type.localeCompare(n.type)||t.label.localeCompare(n.label)||t.id.localeCompare(n.id))}function kr(e){h.linkedView=e;let t=R("#linked-view");if(!t)return;if(!e){t.hidden=!0,t.innerHTML="";return}let n=gg(xo(),[...h.selected]);t.hidden=!1,e==="table"?t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</t\
h></tr></thead><tbody>${n.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${Z(a.id)}"><td><button type="button" data-id="${Z(a.id)}">${Z(a.label)}</button></td><td>${Z(a.type)}</td></tr>`).join("")}</tbody></table>`:(t.innerHTML=dm(),hm(t));for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>It(a.dataset.id)}function lm(){let e=[];return N.forEachEdge((t,n,a,r)=>{B.getEdgeState(t).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden||e.push({source:a,target:r,type:n.item?.type||n.edgeType||""})}),e}function cm(e,t){return h.treeOpen||(h.treeOpen=new Map),h.treeOpen.has(e)?h.treeOpen.get(e):t}function kT(){let e=new Map(xo().map(n=>[n.id,[]])),t=new Map(xo().map(n=>[n.id,n]));for(let n of lm())!e.has(n.source)||!e.has(n.target)||n.source===n.target||(e.get(n.source).push({id:n.target,label:t.get(n.target).label,type:t.get(n.target).type,rel:n.type||""}),e.get(n.target).push({id:n.source,label:t.get(n.source).label,type:t.get(n.source).type,rel:n.type||""}));
for(let n of e.values())n.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function um(e,t,n,a){let r=mg(n,e.id,t),i=`${Z(e.label)}${e.rel?` <span class="muted">${Z(e.rel)}</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(r.alreadyShown||!r.children.length)return`<li class="${o}"><button type="button" data-id="${Z(e.id)}">${i}</button></li>`;let s=`branch:${[...t,e.id].join("/")}`,l=cm(s,!1)||a.has(e.id),c=l?r.children.map(u=>um(u,[...t,e.id],n,a)).join(""):"";return`<li class="${o}"><details data-tree="${Z(s)}"${l?" open":""}><summary><button type="button" data-id="${Z(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function dm(){let e=vg(yg(xo(),lm()),[...h.selected]),t=kT(),n=new Set(h.selected);return e.map(a=>{let r=`type:${a.type}`,i=cm(r,!0)||a.nodes.some(o=>n.has(o.id)||o.children.some(s=>n.has(s.id)));return`<details data-tree="${Z(r)}"${i?" open":""}><summary>${Z(a.
type)} (${a.nodes.length})</summary><ul>${a.nodes.map(o=>um({...o,rel:""},[],t,n)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function Lo(){let e=pg({linkedView:"tree",designerTree:!0});e.linked&&kr("tree");let t=R("#designer-side");!e.designer&&t&&!t.hidden&&R("#designer-side-title")?.textContent==="Tree"&&(t.hidden=!0,document.body.classList.remove("designer-open")),R("#linked-view")?.scrollIntoView({block:"nearest"})}function hm(e){for(let t of e.querySelectorAll("details[data-tree]"))t.addEventListener("toggle",()=>{if(h.treeOpen||(h.treeOpen=new Map),h.treeOpen.set(t.dataset.tree,t.open),t.open&&t.dataset.tree.startsWith("branch:")&&!t.querySelector(":scope > ul")){let n=t.closest("#linked-view, #designer-side-body");if(h.linkedView==="tree")kr("tree");else if(n){n.innerHTML=dm(),hm(n);for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>It(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function wT(){
h.linkedView&&kr(h.linkedView),h.matrixOpen&&Lr();let e=R("#designer-side"),t=R("#designer-side-title")?.textContent;e&&!e.hidden&&t==="Table"&&kc("table"),e&&!e.hidden&&t==="Tree"&&Lo()}function _T(){let e=[];return N.forEachEdge((t,n,a,r)=>{if(B.getEdgeState(t).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden)return;let i=n.item||{};e.push({id:t,source:a,target:r,type:i.type||n.edgeType||"",directed:i.directed!==!1})}),e}function ET(){let e=[];return N.forEachNode((t,n)=>{B.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e}function AT(e,t){if(h.communityResult?.values){let n=h.communityResult.values,a={};for(let r of e){let i=n instanceof Map?n.get(r.id):n[r.id];i!=null&&(a[r.id]=i)}if(Object.keys(a).length)return a}return Tl(e,t,h.layout.seed??1)}function fm(e){h.matrixOpen=!!e;let t=R("#matrix-view");t&&(t.hidden=!h.matrixOpen),document.body.classList.toggle("matrix-open",h.matrixOpen),B?.resize?.(),B?.refresh(),h.matrixOpen&&
Lr()}function Rp(e){let t=e.label||e.id;return t.length>16?`${t.slice(0,15)}\u2026`:t}function CT(e,t){let n=t?118:18,a=t?118:18,r=Math.max(1,e),i=R("#matrix-scroll"),o=Math.max(160,(i?.clientWidth||320)-4),s=t?10:4,l=Math.floor((o-n)/r),c=Math.max(s,Math.min(16,l));return{labelBand:n,topBand:a,cell:c,n:r,size:n+r*c,height:a+r*c,showLabels:t}}function RT(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l,size:c,height:u,showLabels:d}=a;for(let f=0;f<l;f++){let g=o+f*s;n.rows[f]&&(e.fillStyle="#FEF3C7",e.fillRect(0,g,c,s)),d?(e.fillStyle=n.rows[f]?"#92400E":r.text||"#111827",e.fillText(Rp(t[f]),4,g+s/2)):n.rows[f]&&(e.fillStyle="#D97706",e.fillRect(0,g,4,s))}for(let f=0;f<l;f++){let g=i+f*s;n.cols[f]&&(e.fillStyle="rgba(254, 243, 199, 0.7)",e.fillRect(g,0,s,u)),d?(e.save(),e.translate(g+s/2,o-4),e.rotate(-Math.PI/2),e.fillStyle=n.cols[f]?"#92400E":r.text||"#111827",e.fillText(Rp(t[f]),0,0),e.restore()):n.cols[f]&&(e.fillStyle="#D97706",e.fillRect(g,0,s,4))}}function LT(e,t,n,a,r,i){let o=Math.
max(1,Math.floor(i*.18));if(t==="out"&&n){e.beginPath(),e.moveTo(a+o,r+o),e.lineTo(a+i-o,r+i/2),e.lineTo(a+o,r+i-o),e.closePath(),e.fill();return}e.fillRect(a+o,r+o,i-o*2,i-o*2)}function DT(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l}=a;for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=i+u*s,f=o+c*s;e.strokeStyle=r.dim||"#E3E7EE",e.strokeRect(d+.5,f+.5,s-1,s-1);let g=t.markAt(c,u);g&&(e.fillStyle=n.cells[c][u]?"#D97706":r.select||"#1F5FD1",LT(e,g,t.directed,d,f,s))}}function Lr(){let e=R("#matrix-view"),t=R("#matrix-canvas"),n=R("#matrix-note"),a=R("#matrix-readout");if(!e||!t||!h.matrixOpen)return;let r=ET(),i=_T(),o=Sl(i),s=h.matrixOrder==="community"?AT(r,i):null,l=xg(r,i,h.matrixOrder,{communities:s,seed:h.layout.seed??1}),c=Sg(l,i,{directed:o}),u=Tg(c,[...h.selected],[...h.selectedLinks||[]]);h.matrixModel=c,h.matrixMarks=u;let d=CT(l.length,kl(l.length)),f=Math.max(1,window.devicePixelRatio||1);t.width=Math.round(d.size*f),t.height=Math.round(d.height*f),t.style.width=`${d.size}\
px`,t.style.height=`${d.height}px`;let g=t.getContext("2d");g.setTransform(f,0,0,f,0,0);let p=h.style?.colors||{};if(g.fillStyle=p.background||"#F7F8FB",g.fillRect(0,0,d.size,d.height),g.font="11px system-ui, sans-serif",g.textBaseline="middle",RT(g,l,u,d,p),DT(g,c,u,d,p),h.matrixLayout=d,n){let y=o?"directed: row \u2192 column":"undirected",m=d.showLabels?"":" \xB7 labels on hover or selection";n.textContent=`${l.length} nodes \xB7 ${i.length} links \xB7 ${y} \xB7 order ${h.matrixOrder}${m}`}if(a&&!a.dataset.hold){let y=[...h.selected][0],m=y?l.find(b=>b.id===y):null;m?a.textContent=`${m.label} \xB7 ${m.type}`:a.textContent=d.showLabels?"Click a row, column or cell":"Hover or select to read a label"}let v=l.findIndex(y=>h.selected.has(y.id));if(v>=0){let y=R("#matrix-scroll");y&&(y.scrollTop=Math.max(0,d.topBand+v*d.cell-y.clientHeight/3))}}function Lp(e){let t=R("#matrix-canvas"),n=h.matrixLayout;if(!t||!n)return null;let a=t.getBoundingClientRect(),r=e.clientX-a.left,i=e.clientY-a.top,
{labelBand:o,topBand:s,cell:l,n:c}=n;if(r<0||i<0)return null;let u=Math.floor((r-o)/l),d=Math.floor((i-s)/l);return i<s&&u>=0&&u<c?{kind:"column",col:u,row:-1}:r<o&&d>=0&&d<c?{kind:"row",row:d,col:-1}:d>=0&&u>=0&&d<c&&u<c?{kind:"cell",row:d,col:u}:null}function gc(e){let t=h.matrixModel,n=R("#matrix-readout");if(!t||!n)return;if(!e){n.textContent=kl(t.order.length)?"Click a row, column or cell":"Hover or select to read a label";return}let a=s=>t.nodes[s];if(e.kind==="row"||e.kind==="column"){let s=a(e.kind==="row"?e.row:e.col);n.textContent=s?`${s.label} \xB7 ${s.type}`:"";return}let r=a(e.row),i=a(e.col),o=t.cells[e.row][e.col];o.links.length?n.textContent=`${r.label} \u2192 ${i.label} \xB7 ${o.links.map(s=>s.type||"link").join(", ")}`:n.textContent=`${r.label} \xB7 ${i.label}`}function MT(){let e=R("#matrix-canvas"),t=R("#matrix-order");R("#view-matrix")&&(R("#view-matrix").onclick=()=>fm(!h.matrixOpen)),t&&(t.onchange=n=>{h.matrixOrder=xl.includes(n.target.value)?n.target.value:"def\
ault",Lr()}),e&&(e.addEventListener("mousemove",n=>gc(Lp(n))),e.addEventListener("mouseleave",()=>gc(null)),e.addEventListener("click",n=>{let a=Lp(n),r=kg(h.matrixModel,a),i=n.shiftKey||n.metaKey||n.ctrlKey;r.kind==="link"?Zp(r.linkIds,i):r.nodeIds.length===1?It(r.nodeIds[0],i):r.nodeIds.length&&dT(r.nodeIds,i),gc(a)}))}function PT(){if(queueMicrotask(Dm),(!h.selected.size||![...h.selected][0]||!N.hasNode([...h.selected][0]))&&h.selectedLinks?.size){let a=[...h.selectedLinks][0];if(N.hasEdge(a)){let r=N.getEdgeAttribute(a,"item")||{},[i,o]=N.extremities(a);R("#details").innerHTML=`<h3>${Z(r.label||r.type||"Link")}</h3><p class="muted">${Z(r.type||"")} \xB7 ${Z(i)} \u2192 ${Z(o)}</p>
        <table>${yl({id:a,type:r.type,label:r.label||r.type||"",properties:r.properties}).map(s=>`<tr><th>${Z(s.name)}</th><td>${Z(s.value)}</td></tr>`).join("")}</table>`;return}}let e=[...h.selected][0];if(!e||!N.hasNode(e)){R("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let t=N.getNodeAttribute(e,"item"),n=yl({id:e,type:t.type,label:Pn(t),properties:t.properties});R("#details").innerHTML=`<h3>${Z(Pn(t))}</h3><p class="muted">${Z(t.type)} \xB7 v${t.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${n.map(a=>`<tr><th>${Z(a.name)}</th><td>${Z(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${t.sources.map(a=>Z(a.sourceId)).join(", ")}<br>degree ${N.degree(e)}</p>${h.core?tc(e):""}`}var Dp={};function va(e,t){Dp[e]=t,R("#status").textContent=Object.entries(Dp).map(([n,a])=>`${n}: ${a}`).join("  \xB7  ")}function Rc(){let e=N.filterNodes(n=>!B.getNodeState(n).isHidden).length;R("#counts").textContent=`${e.toLocaleString()} / ${N.order.toLocaleString()} nodes \xB7 ${N.size.toLocaleString()} links`;let t=e>(h.style?.settings.autoClusterAbove||15e3);R("#banner").hidden=!t,t&&(R("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Mp;function te(e){let t=R("#toast");t.textContent=e,t.hidden=!1,clearTimeout(Mp),Mp=setTimeout(()=>t.hidden=!0,3500)}var Pp=performance.now(),pc=0,mc=0,Ip=performance.now(),Np=0;function gm(e){let t=e-Pp;if(Pp=e,h.metrics.
frameMs.push(t),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),t>200?(h.metrics.degraded=!0,Np=e+2e3):e>Np&&(h.metrics.degraded=!1),pc+=t,mc++,e-Ip>500){h.metrics.fps=Math.round(1e3/(pc/mc)),pc=0,mc=0,Ip=e;let n=Object.entries(h.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");R("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${n?" \xB7 "+n:""}`}TT(),vT(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?fn():h.map.hlDirty&&Mm()),requestAnimationFrame(gm)}function pm(e){h.map.view&&(h.map.view.colors=To[e]||To.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,Tt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),Gn(h.styleConfig,!1),R("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function yr(){localStorage.setItem("explore.designer",JSON.stringify(
h.designer))}function IT(){let e=new Set,t=new Set;return N.forEachNode((n,a)=>{a.item?.type&&e.add(a.item.type)}),N.forEachEdge((n,a)=>{a.item?.type&&t.add(a.item.type)}),{nodes:[...e].sort(),edges:[...t].sort()}}function Tc(){let e=IT(),t=R("#dz-node-type"),n=R("#dz-edge-type"),a=R("#dz-filter-type"),r=R("#dz-tag-filter");if(!t)return;t.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),n.innerHTML=e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===h.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(h.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===h.designer.tagFilter?"selected":""}>${o}</option>`).join(""),R("#dz-label").value=h.designer.labelTemplate||"{label}",R("#dz-tooltip").value=h.designer.tooltipTemplate||"{label} \xB7 {type}"}function Fp(e){let t=R("#designer-tip");if(!t||!e)return;let n=N.
hasNode(e)?N.getNodeAttribute(e,"item"):N.hasEdge(e)?N.getEdgeAttribute(e,"item"):null,a=ml(h.designer.tooltipTemplate||"{label} \xB7 {type}",n);if(!a){t.hidden=!0;return}t.hidden=!1,t.textContent=a;let r=document.querySelector("main").getBoundingClientRect(),i=N.hasNode(e)?B.getNodeDisplayData(e):null,o=i?B.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};t.style.left=`${Math.max(8,o.x+12)}px`,t.style.top=`${Math.max(8,o.y+12)}px`}function zp(){let e=R("#designer-tip");e&&(e.hidden=!0)}function kc(e){let t=R("#designer-side"),n=R("#designer-side-body");if(!t||!n)return;document.body.classList.add("designer-open"),t.hidden=!1,R("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=N.filterNodes(r=>!B.getNodeState(r).isHidden);if(e==="table")n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${h.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${N.getNodeAttribute(r,"label")}</butt\
on></td><td>${N.getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Lo();return}else{let r=fg(a.map(o=>N.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));n.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of n.querySelectorAll("button[data-id]"))r.onclick=()=>It(r.dataset.id);B?.resize?.(),qe()}function NT(){if(!R("#designer-section"))return;Tc(),R("#dz-apply-template").onclick=()=>{let t=R("#dz-node-type").value;t&&(h.designer.templates[t]={shape:R("#dz-shape").value,fontSize:Number(R("#dz-font").value)||13,color:R("#dz-color").value});let n=R("#dz-edge-type").value;n&&(h.designer.edgeTemplates[n]={color:R("#dz-edge-color").value}),h.designer.labelTemplate=R("#dz-label").value||"{label}",h.designer.tooltipTemplate=R("#dz-tooltip").value||"{label} \xB7 {type}",yr(),Pt(),xe()},R("#dz-filte\
r-type").onchange=t=>{h.designer.filterType=t.target.value,yr(),xe()};let e=()=>{h.designer.filterProperty=R("#dz-filter-prop").value.trim(),h.designer.filterValue=R("#dz-filter-value").value.trim(),yr(),xe()};R("#dz-filter-prop").onchange=e,R("#dz-filter-value").onchange=e,R("#dz-search").oninput=t=>{let n=t.target.value.trim().toLowerCase();h.designer.filterProperty=n?"label":"",h.designer.filterValue=n,xe(),n&&Ro(n)},R("#dz-tag-add").onclick=()=>{for(let t of h.selected)h.designer.tags=hg(h.designer.tags,t,R("#dz-tag").value);yr(),Tc(),xe()},R("#dz-tag-filter").onchange=t=>{h.designer.tagFilter=t.target.value,yr(),xe()},R("#dz-chart").onclick=()=>kc("chart"),R("#dz-tree").onclick=()=>Lo(),R("#dz-table").onclick=()=>{let t=document.querySelector('#x-drawer .dtabs button[data-d="table"]');t?t.click():kc("table")}}function FT(){R("#layout-kind").innerHTML=ig.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),R("#layout-kind").onchange=e=>{h.undo.push({kind:"lay\
out",layout:{...h.layout}}),h.layout.kind=e.target.value,Dt(),Pt(),Ue({full:!0})},R("#relayout").onclick=()=>Ue({full:!0}),R("#view-tree").onclick=()=>{h.linkedView==="tree"?kr(""):Lo()},R("#view-table").onclick=()=>kr(h.linkedView==="table"?"":"table"),MT();for(let e of["incremental","animate"])R("#"+e).checked=!!h.layout[e],R("#"+e).onchange=t=>{h.layout[e]=t.target.checked,Dt()};R("#layout-seed").value=h.layout.seed??1234,R("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,Dt(),Ue({full:!0})},R("#layout-time").value=h.layout.timeProperty||"",R("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,Dt(),h.layout.kind==="timeline"&&Ue({full:!0})},R("#layout-group").value=h.layout.groupBy||"",R("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,Dt(),h.layout.kind==="community"&&Ue({full:!0})},R("#spacing").value=h.layout.spacing,R("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),Dt()},R("#orientation").value=
h.layout.orientation,R("#orientation").onchange=e=>{h.layout.orientation=e.target.value,Dt(),Pt(),h.layout.kind==="hierarchy"&&Ue({full:!0})},R("#edge-routing")&&(R("#edge-routing").value=h.layout.routing||"auto",R("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,Dt(),Pt()}),R("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],Dt(),te(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Ue({full:!0})},R("#theme").onclick=()=>pm(h.theme==="dark"?"light":"dark"),R("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?xc:Ro)(e.target.value),e.key==="Escape"&&(e.target.value="",ya())},R("#search-graph").onclick=()=>xc(R("#search").value),R("#pin").onclick=()=>{for(let e of h.selected)Sr(e,!0);te(`Pinned ${h.selected.size}`)},R("#unpin").onclick=()=>{for(let e of h.selected)Sr(e,!1)},R("#expand").onclick=()=>h.selected.size&&bo([...h.selected]),R("#more").onclick=()=>vr&&bo(vr.ids,vr.cursor),R("#co\
llapse").onclick=()=>h.selected.size&&rm([...h.selected]),R("#path").onclick=im,R("#undo").onclick=Gp,R("#legend").onclick=e=>{let t=e.target.closest(".legend-item");t&&(e.preventDefault(),Qp(t.dataset.type))},R("#time").oninput=Sc,R("#live").onchange=e=>{h.live=e.target.checked,h.live&&(R("#time").value=1e3,Sc()),ft()},R("#style-edit").onclick=()=>{R("#style-dialog").showModal(),R("#style-json").value=JSON.stringify(h.styleConfig,null,2)},R("#style-apply").onclick=e=>{e.preventDefault();let t;try{t=JSON.parse(R("#style-json").value)}catch(n){R("#style-warnings").textContent="Not valid JSON: "+n.message;return}Gn(t)},R("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await Vp(),R("#style-json").value=JSON.stringify(h.styleConfig,null,2)},R("#style-download").onclick=e=>{e.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),t.download=`style-\
config.v${h.styleConfig.version}.json`,t.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&ya(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),Jp()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),Gp()),e.key==="/"&&(e.preventDefault(),R("#search").focus()))})}function Dt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function Gp(){let e=h.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Tm(),Dt(),Pt(),Ue({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,xe()),e.kind==="collapse"&&(h.collapsed=e.collapsed,xe()),e.kind==="hidden"&&(h.manualHidden=e.hidden,xe()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,xe())}function Do({positions:e=!1}={}){let t=B.getCamera().getState(),n={version:1,layout:{...h.layout},positions:e?Object.fromEntries(N.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+N.getNodeAttribute(a,"x").toFixed(3),+N.getNodeAttribute(
a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:t.x,y:t.y,ratio:t.ratio,angle:t.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(R("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:$g(No(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(n.presenter=h.currentView.state.presenter),n}function zT(e=15e3){return new Promise(t=>{let n=setTimeout(t,e);em.push(()=>{clearTimeout(n),t()})})}var mm=e=>new Promise(t=>setTimeout(t,e));function Mo(e,t=!0){B.
refresh();let n=e.map(l=>B.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!n.length)return t?B.getCamera().reset({duration:400}):B.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of n)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return t?B.getCamera().animate(s,{duration:450}):B.getCamera().setState(s)}var yc=null;function GT(){let e=B.framedGraphToViewport({x:0,y:0}),t=B.framedGraphToViewport({x:1,y:0}),n=B.framedGraphToViewport({x:0,y:1});return{sx:t.x-e.x||1,sy:n.y-e.y||1}}function OT(e,t,n,a){let r=e.map(s=>B.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(r.length<2)return r;let i=Dn(t,r[1]||r[0]),o=Dn(n,r[r.length-2]||r[r.length-1]);if(r[0]={...r[0],x:i.x,y:i.y,side:i.side},r[r.length-1]={...r[r.length-1],x:o.x,y:o.y,side:o.side},r.length>2&&h.layout.kind!=="circular"){Math.abs(r[1].x-r[0].x)<Math.abs(r[1].
y-r[0].y)?r[1]={...r[1],x:r[0].x}:r[1]={...r[1],y:r[0].y};let s=r.length;Math.abs(r[s-2].x-r[s-1].x)<Math.abs(r[s-2].y-r[s-1].y)?r[s-2]={...r[s-2],x:r[s-1].x}:r[s-2]={...r[s-2],y:r[s-1].y}}return r}function Po(){if(!B||!h.style||h.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],t=[],n=[],a=[];h.routeScale||(h.routeScale=GT());let r=h.routeScale;N.forEachNode((g,p)=>{if(B.getNodeState(g).isHidden)return;let v=B.getNodeDisplayData(g);if(!v)return;let y=B.framedGraphToViewport({x:v.x,y:v.y}),m={id:g,x:y.x,y:y.y,r:v.size||p.size||6,label:p.label,name:p.label,type:p.nodeType||p.item?.type||"",fontSize:p.labelSize||13,priority:(h.selected.has(g)?1e3:0)+(h.hovered===g?800:0)+(p.size||6)};m.block=xt(m,m.fontSize),e.push(m);let b=v.x*r.sx,x=v.y*r.sy;a.push({id:g,x:b,y:x,block:{x:b-m.block.w/2,y:x-m.block.h/2,w:m.block.w,h:m.block.h}})});let i=new Map(e.map(g=>[g.id,g])),o=new Map(a.map(g=>[g.id,g])),s=[];
h.layout.kind==="bundle"&&N.forEachEdge((g,p,v,y)=>{if(B.getEdgeState(g).isHidden)return;let m=i.get(v),b=i.get(y);!m||!b||s.push({id:g,x1:m.x,y1:m.y,x2:b.x,y2:b.y,group:p.item?.type||p.edgeType||v})});let l=h.layout.kind==="bundle"?og(s):null;N.forEachEdge((g,p,v,y)=>{if(B.getEdgeState(g).isHidden)return;let m=i.get(v),b=i.get(y),x=o.get(v),T=o.get(y);if(!m||!b||!x||!T)return;let S=l?.get(g);if(!S){let _=ul({x:x.x,y:x.y},{x:T.x,y:T.y},{routing:h.layout.routing||"auto",layoutKind:h.layout.kind,orientation:h.layout.orientation,sourceRadius:Math.max(x.block.w,x.block.h)/2,targetRadius:Math.max(T.block.w,T.block.h)/2,sourceBox:x.block,targetBox:T.block,obstacles:a.map(E=>E.block),sourceId:v,targetId:y,edgeType:p.item?.type||p.edgeType||"",center:h.layout.kind==="circular"?{x:a.reduce((E,w)=>E+w.x,0)/Math.max(1,a.length),y:a.reduce((E,w)=>E+w.y,0)/Math.max(1,a.length)}:null});S=OT(_,m.block,b.block,r)}let k=B.getEdgeState(g);n.push({id:g,points:S,color:p.color,dashed:!!p.dashed,arrow:p.head===
"arrow"||p.head==="both",width:(p.size||1)*(k.isHighlighted||k.isPath?2:1),highlight:!!(k.isHighlighted||k.isPath)}),p.label&&t.push({id:g,x1:m.x,y1:m.y,x2:b.x,y2:b.y,points:S,label:p.label,fontSize:p.labelSize||11})});let c=[...h.selected,...h.hovered?[h.hovered]:[]],u=N.filterEdges((g,p,v,y)=>{let m=B.getEdgeState(g);return m.isHighlighted||m.isPath||g===h.hoveredEdge?!0:!!(h.hovered&&(v===h.hovered||y===h.hovered))}),d=n.map(g=>({...g,source:N.source(g.id),target:N.target(g.id)})),f=eg({nodes:e,edges:t,forceNodes:c,forceEdges:u,blocks:!0,avoid:Uf(d,9)});N.forEachNode(g=>{let p=f.nodes.get(g);N.hasNode(g)&&N.mergeNodeAttributes(g,{labelPlanShow:p?p.show:!1,labelPlanSize:p?.fontSize||11,labelPlanPosition:p?.position||"right"})}),N.forEachEdge(g=>{let p=f.edges.get(g);N.mergeEdgeAttributes(g,{labelPlanShow:p?p.show:!1,labelPlanSize:p?.fontSize||11,labelPlanAngle:p?.angle??ar({})})}),h.labelPlan={nodes:f.nodes.size,edgesShown:[...f.edges.values()].filter(g=>g.show).length,edges:f.edges.
size,nodeShown:[...f.nodes.values()].filter(g=>g.show).length},h.labelPlanDetail=f,h.connectorPlan=$f(d),VT(h.connectorPlan,e),h.crossingCounts={...cl(d),jumps:Wf(h.connectorPlan),labelsOnCrossings:qT(f,h.connectorPlan)},B.refresh(),UT(f,t,e,h.connectorPlan)}function BT(){let e=document.querySelector("#edge-label-layer");if(e)return e;let t=document.querySelector("main");return t?(e=document.createElement("canvas"),e.id="edge-label-layer",t.appendChild(e),e):null}function $T(e,t,n){if(!t||t.length<2)return;let a=t[t.length-1],r=t[t.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=n,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function WT(e,t,n){let a=t.points;if(!a||a.length<2)return;let r=t.highlight?h.style?.colors?.hover||"#D97706":t.color||h.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,t.width||1.15),e.lineJoin="miter",e.lineCap=
"butt",t.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=t.jumps||[];if(h.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(h.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(n&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,f=Math.hypot(u.x-c.x,u.y-c.y)||1,g=Math.min(8,d/2,f/2),p={x:c.x-(c.x-l.x)/d*g,y:c.y-(c.y-l.y)/d*g},v={x:c.x+(u.x-c.x)/f*g,y:c.y+(u.y-c.y)/f*g};e.lineTo(p.x,p.y),e.quadraticCurveTo(c.x,c.y,v.x,v.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,f)=>Math.abs(d.x-s.x)-Math.abs(f.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let f=d.up!==!1;u>0?e.
arc(d.x,d.y,d.radius,Math.PI,0,f):e.arc(d.x,d.y,d.radius,0,Math.PI,!f)}e.lineTo(l.x,l.y)}e.stroke(),t.arrow&&$T(e,a,r),e.restore()}function UT(e,t,n=[],a=[]){let r=BT();if(!r||!B)return;let i=document.querySelector("#canvas")||r.parentElement,o=i.clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),h.map.mode==="map")return;if(h.layout.kind==="hyperbolic"&&B){let p=B.graphToViewport({x:0,y:0}),v=B.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(p.x,p.y,Math.hypot(v.x-p.x,v.y-p.y),0,Math.PI*2),c.strokeStyle=h.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(t.map(p=>[p.id,p])),d=new Map(n.map(p=>[p.id,p]));c.textAlign="center",c.textBaseline="middle";let f=h.style?.colors?.text||"#111827",g=h.style?.colors?.panel||
"#FFFFFF";if(h.communityGroups!==!1&&h.communityResult?.values){let p=[];for(let[v,y]of e.nodes){let m=y.block||y.box;m&&p.push({id:v,x:m.x+m.w/2,y:m.y+m.h/2,w:m.w,h:m.h})}for(let v of El(p,h.communityResult.values)){let y=v.hull?.length?v.hull:[{x:v.x,y:v.y},{x:v.x+v.w,y:v.y},{x:v.x+v.w,y:v.y+v.h},{x:v.x,y:v.y+v.h}];c.beginPath(),c.moveTo(y[0].x,y[0].y);for(let m=1;m<y.length;m++)c.lineTo(y[m].x,y[m].y);c.closePath(),c.fillStyle=v.colour+"33",c.strokeStyle=v.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(ol(h.layout.routing||"auto",h.layout.kind)){let p=nr(h.layout.routing||"auto",h.layout.kind)==="rounded";for(let v of a)WT(c,v,p)}if(h.enc?.size){let p=h.enc.size;for(let[v,y]of e.nodes){let m=y.block||y.box;if(!m||!N.hasNode(v))continue;let b=N.getNodeAttribute(v,"encSize");if(b==null)continue;let x=p.max>p.min?(b-p.min)/(p.max-p.min):.5,T=3+11*Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=N.getNodeAttribute(v,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(
m.x-T,m.y-T,m.w+T*2,m.h+T*2),c.restore()}}for(let[p,v]of e.nodes){let y=d.get(p);if(!y)continue;let m=v.block||v.box,b=N.hasNode(p)&&N.getNodeAttribute(p,"color")||"#64748B",x=h.selected.has(p),T=N.hasNode(p)?N.getNodeAttribute(p,"encOpacity"):null,S=N.hasNode(p)?N.getNodeAttribute(p,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(T)?T:1,c.fillStyle=g,c.strokeStyle=x?h.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,S||1.5):S||1.5,c.fillRect(m.x,m.y,m.w,m.h),c.strokeRect(m.x+.5,m.y+.5,m.w-1,m.h-1),c.restore(),!v.show)continue;let k=Qi(y),_=eo(y);c.save(),c.globalAlpha=Number.isFinite(T)?T:1,c.fillStyle=f,c.font=`${v.fontSize}px system-ui, sans-serif`,hl(y,v.fontSize)?(c.fillText(k,m.x+m.w/2,m.y+m.h/2-6),c.fillStyle=h.style?.colors?.muted||"#5B6475",c.font=`${Math.max(11,v.fontSize-1)}px system-ui, sans-serif`,c.fillText(_,m.x+m.w/2,m.y+m.h/2+8)):c.fillText(k,m.x+m.w/2,m.y+m.h/2),c.restore()}if(h.communityGroups!==!1&&h.communityResult?.values){let p=[];for(let[
v,y]of e.nodes){let m=y.block||y.box;m&&p.push({id:v,x:m.x+m.w/2,y:m.y+m.h/2,w:m.w,h:m.h})}for(let v of El(p,h.communityResult.values)){let y=`${v.label} \xB7 ${v.count}`,m=v.hull?.length?v.hull.reduce((T,S)=>T+S.x,0)/v.hull.length:v.x+v.w/2,b=v.hull?.length?v.hull.reduce((T,S)=>T+S.y,0)/v.hull.length:v.y+v.h/2;c.font="bold 13px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(y).width;c.fillStyle=h.style?.colors?.panel||"#FFFFFF",c.fillRect(m-x/2-5,b-9,x+10,18),c.strokeStyle=v.colour,c.lineWidth=1.5,c.strokeRect(m-x/2-4.5,b-8.5,x+9,17),c.fillStyle=v.colour,c.fillText(y,m,b)}}for(let[p,v]of e.edges){if(!v.show)continue;let y=u.get(p);if(!y)continue;let m=v.angle??ar(y),b=h.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(v.box.x+v.box.w/2,v.box.y+v.box.h/2),c.rotate(m),c.font=`${v.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-v.box.w/2-3,-v.box.h/2-2,v.box.w+6,v.box.h+4),c.fillStyle=f,c.fillText(y.label,0,0),c.restore()}}
function ym(){let e=new Map;return N.forEachNode((t,n)=>{Number.isFinite(n.x)&&Number.isFinite(n.y)&&e.set(t,{x:n.x,y:n.y})}),e}function vm(e){for(let[t,n]of e)N.hasNode(t)&&N.mergeNodeAttributes(t,{x:n.x,y:n.y,placed:!0});B?.refresh(),bm(),qe()}function HT(){if(!B)return;B.refresh();let e=N.filterNodes(d=>!B.getNodeState(d).isHidden);if(!e.length)return;let t=1/0,n=-1/0,a=1/0,r=-1/0;for(let d of e){let f=N.getNodeAttribute(d,"x"),g=N.getNodeAttribute(d,"y");t=Math.min(t,f),n=Math.max(n,f),a=Math.min(a,g),r=Math.max(r,g)}let i=B.graphToViewport({x:0,y:0}),o=B.graphToViewport({x:100,y:0}),s=Math.abs(o.x-i.x)/100||1,l=B.getCamera().getState(),c=B.graphToViewport({x:(t+n)/2,y:(a+r)/2}),u=B.viewportToFramedGraph(c);B.getCamera().setState({x:u.x,y:u.y,ratio:Math.max(.02,l.ratio*s),angle:0})}function bm(){if(!B)return;B.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>B.viewportToFramedGraph(B.graphToViewport({x:i,y:o}))),t=1/0,n=-1/0,a=1/0,r=-1/0;for(let i of e)t=Math.min(
t,i.x),n=Math.max(n,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);B.getCamera().setState({x:(t+n)/2,y:(a+r)/2,ratio:Math.max(.08,Math.max(n-t,r-a)*1.2),angle:0})}function xm(e){N.hasNode(e)&&vm(ag(ym(),e))}function Op(e){let t=h.hyperDrag?.start;if(!t?.has(e))return;let n={x:N.getNodeAttribute(e,"x"),y:N.getNodeAttribute(e,"y")};vm(rg(t,e,n))}function jT(e){if(!B||!e?.length)return;let t=B.framedGraphToViewport({x:0,y:0}),n=B.framedGraphToViewport({x:1,y:1}),a=n.x-t.x||1,r=n.y-t.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!N.hasNode(s))continue;let l=B.getNodeDisplayData(s);if(!l)continue;let c=B.framedGraphToViewport({x:l.x,y:l.y}),u=xt({id:s,x:c.x,y:c.y,label:N.getNodeAttribute(s,"label"),name:N.getNodeAttribute(s,"label"),type:N.getNodeAttribute(s,"nodeType")||"",fontSize:N.getNodeAttribute(s,"labelSize")||13},N.getNodeAttribute(s,"labelSize")||13),d=0,f=0;N.forEachNode(g=>{if(g===s||B.getNodeState(g).isHidden)return;let p=B.getNodeDisplayData(g);if(!p)return;let v=B.framedGraphToViewport(
{x:p.x,y:p.y}),y=xt({id:g,x:v.x,y:v.y,label:N.getNodeAttribute(g,"label"),name:N.getNodeAttribute(g,"label"),type:N.getNodeAttribute(g,"nodeType")||"",fontSize:N.getNodeAttribute(g,"labelSize")||13},N.getNodeAttribute(g,"labelSize")||13),m=Math.min(u.x+u.w,y.x+y.w)-Math.max(u.x,y.x),b=Math.min(u.y+u.h,y.y+y.h)-Math.max(u.y,y.y);m<=2||b<=2||(m<b?d+=(c.x<v.x?-1:1)*(m+8):f+=(c.y<v.y?-1:1)*(b+8),o=!0)}),(d||f)&&N.mergeNodeAttributes(s,{x:N.getNodeAttribute(s,"x")+d/a,y:N.getNodeAttribute(s,"y")+f/r})}if(!o)break;B.refresh()}}function VT(e,t){for(let n of e)for(let a of n.jumps||[]){let r=i=>t.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}function qT(e,t){let n=t.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;let i=r.box;n.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){
if(!r.show)continue;let i=r.block||r.box;n.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function qe(){yc||(yc=setTimeout(()=>{yc=null,Po()},40))}async function Sm(e,{animate:t=!0}={}){e=e||{};let n=e.theme&&e.theme!==h.theme;if(n&&(h.theme=e.theme,R("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await he(e.style.url);Gn(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(Gn(e.style.inline,!1),h.styleUrl=null):n&&Gn(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,R("#pm-size").checked=h.pm.size,R("#pm-alerts").checked=h.pm.alerts,h.pm.
enabled&&N.forEachNode(nt));for(let i of[...h.pinned])N.hasNode(i)&&(h.pinned.delete(i),nt(i));for(let i of e.pinned||[])N.hasNode(i)&&(h.pinned.add(i),nt(i));e.time&&(R("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Sc()),e.layout&&(h.layout={...gl,...e.layout},Tm()),h.selected=new Set((e.selection||[]).filter(i=>N.hasNode(i))),h.selectedLinks.clear(),xe(),at(),await ak(e.map,{animate:t});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))N.hasNode(i)&&N.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Mt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=zT();Ue({full:!0}),await i,h.layout.animate&&await mm((h.layout.durationMs||400)+60)}B.refresh(),e.camera?t?await B.getCamera().animate(e.camera,{duration:450}):B.getCamera().setState(e.camera):await Mo(e.fit==="selection"&&h.selected.size?[...h.selected]:N.filterNodes(i=>!B.getNodeState(i).isHidden),t),Pt(),Co(),Rc(),h.core&&await KT(
e.analysis)}async function KT(e){let t=h.enc.size||h.enc.color||h.enc.edge||h.enc.opacity||h.enc.border;h.enc={size:null,color:null,edge:null,opacity:null,border:null};let n=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);n.has(i)||n.set(i,{x:r,chs:[]}),n.get(i).chs.push(a)}for(let{x:a,chs:r}of n.values())await Lt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});t&&!n.size&&(Pt(),Fn())}function Tm(){R("#layout-kind").value=h.layout.kind,R("#spacing").value=h.layout.spacing,R("#orientation").value=h.layout.orientation,R("#edge-routing")&&(R("#edge-routing").value=h.layout.routing||"auto"),R("#incremental").checked=!!h.layout.incremental,R("#animate").checked=!!h.layout.animate,R("#layout-seed").value=h.layout.seed??1234,R("#layout-time").value=h.layout.timeProperty||"",R("#layout-group").value=h.layout.groupBy||""}var wr={list:[],presentations:[]};async function hn(){let e=await he("/api/explo\
re/views");wr.list=e.views,wr.presentations=e.presentations;let t=R("#view-list"),n=h.currentView?.id;return t.innerHTML=e.views.map(a=>`<option value="${Z(a.id)}" ${a.id===n?"selected":""} title="${Z(a.description||"")}">${Z(a.name)}</option>`).join(""),R("#views-empty").hidden=e.views.length>0,e}async function _r(e,{animate:t=!0,updateUrl:n=!0}={}){let a=await he(`/api/explore/views/${encodeURIComponent(e)}`);if(await Sm(a.state,{animate:t}),h.currentView=a,n&&!h.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return R("#view-list").value=a.id,R("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function km(e,{description:t="",positions:n=R("#view-positions").checked,id:a}={}){let r=await he("/api/explore/views",{id:a,name:e,description:t,state:Do({positions:n})});return h.currentView=r.view,await hn(),R("#view-current").textContent=r.view.name,te(`Saved view "${r.view.name}"`),r.view}async function wm(e=h.
currentView?.id){if(!e)return te("Load or save a view first");let t=await Lc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Do({positions:R("#view-positions").checked})});return h.currentView=t.view,te(`Updated "${t.view.name}"`),t.view}async function _m(e,t){let n=await Lc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:t});return await hn(),h.currentView?.id===e&&(h.currentView=n.view,R("#view-current").textContent=t),n.view}async function Em(e){await Lc("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,R("#view-current").textContent=""),await hn()}var Am=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function Lc(e,t,n){let a=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:n===void 0?void 0:JSON.stringify(n)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function XT(){let e=()=>R("#view-list").value||null;R("#view-list").ondblclick=
()=>e()&&_r(e()).catch(t=>te(t.message)),R("#view-load").onclick=()=>e()?_r(e()).catch(t=>te(t.message)):te("Pick a view"),R("#view-save").onclick=async()=>{let t=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");t&&await km(t).catch(n=>te(n.message))},R("#view-update").onclick=()=>wm().catch(t=>te(t.message)),R("#view-rename").onclick=async()=>{let t=e();if(!t)return;let n=prompt("New name",wr.list.find(a=>a.id===t)?.name||"");n&&await _m(t,n).catch(a=>te(a.message))},R("#view-delete").onclick=async()=>{let t=e();t&&confirm(`Delete view "${wr.list.find(n=>n.id===t)?.name}"?`)&&await Em(t).catch(n=>te(n.message))},R("#view-link").onclick=async()=>{let t=e()||h.currentView?.id;if(!t)return te("Pick a view");let n=Am(t);try{await navigator.clipboard.writeText(n),te("Link copied: "+n)}catch{prompt("Link to this view",n)}},R("#view-export").onclick=async()=>{let t=await he("/api/explore/views-export"),n=document.createElement("a");n.href=URL.createObjectURL(new Blob(
[JSON.stringify(t,null,2)],{type:"application/json"})),n.download="explore-views.json",n.click()},R("#view-import").onclick=()=>R("#view-import-file").click(),R("#view-import-file").onchange=async t=>{let n=t.target.files[0];if(n){try{let a=await he("/api/explore/views-import",{bundle:JSON.parse(await n.text()),mode:"merge"});await hn(),te(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){te("Import failed: "+a.message)}t.target.value=""}},R("#present").onclick=()=>h.presenting?wc():Dc(),document.addEventListener("keydown",t=>{if(!h.presenting||t.target.matches("input, textarea, select"))return;let n=t.key,a=!0;n==="ArrowRight"||n==="PageDown"||n===" "?_c(1):n==="ArrowLeft"||n==="PageUp"?_c(-1):n==="Home"?Er(0):n==="End"?Er((h.present?.viewIds.length||1)-1):n==="Escape"?wc():a=!1,a&&(t.preventDefault(),t.stopImmediatePropagation())},!0)}async function Dc(e=be.get("deck")){let t=await hn(),n=e&&t.presentations.find(r=>r.id===e)||t.presentations[0]||{id:"all",name:"\
All views",viewIds:t.views.map(r=>r.id)};h.presenting=!0,document.body.classList.add("presenting"),R("#present").textContent="Exit presenter",h.present={deck:n,viewIds:n.viewIds,i:-1},B.setSetting?.("labelDensity",.35),B.resize?.(),B.refresh();let a=h.currentView?n.viewIds.indexOf(h.currentView.id):-1;n.viewIds.length?await Er(a>=0?a:0):Mc(),document.body.dataset.presenting="1"}function wc(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,R("#present").textContent="Present",h.present=null,B.setSetting?.("labelDensity",.85),B.resize?.(),B.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var Bp=Promise.resolve();function _c(e){if(!h.present)return;let t=h.present.viewIds.length;return Er(Math.max(0,Math.min(t-1,h.present.i+e)))}function Er(e){return Bp=Bp.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||
(h.present.i=e,await _r(h.present.viewIds[e],{updateUrl:!1}).catch(t=>te(t.message)),Mc(),document.body.dataset.slide=String(e))})}function Mc(){let e=h.currentView,t=e?.state?.presenter||{};R("#present-title").textContent=t.title||e?.name||h.styleConfig?.legend?.title||"Explore",R("#present-caption").textContent=t.caption||e?.description||"",R("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",R("#present-legend").innerHTML=YT()}function YT(){let e=new Map;N.forEachNode((c,u)=>{B.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let t=h.style.legend(e),n=h.symbols?.legend?.(e)||null,a=(n?.types||t).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Z(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;N.forEachEdge((c,u)=>{B.getEdgeState(c).isHidden||
r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=ZT().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Z(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(n?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Z(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${Z(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${Z(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Z(l)}</p>`:""}`}function ZT(){let e=h.styleConfig||{},t=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:h.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let n=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!==
"link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=h.style.linkStyle({kind:"link",type:i,properties:{}});n.push({type:i,label:t[i]||i,color:o.color,dash:o.dash!=="solid"})}return n}h.symbols={img:e=>Rr.get(e)?.dataUrl||null,legend(e){let t=h.style.symbols;if(!t)return null;let n=h.style.legend(e).map(r=>({...r,img:r.symbol?h.symbols.img(r.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:h.symbols.img(Ya({id:"",properties:{}},r.apply||{},t,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:n,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let t=new Set([e.defaultSet]);for(let n of h.styleConfig.rules||[]){let a=n.apply?.glyph;typeof a=="string"&&a.includes("/")&&t.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...t].filter(n=>e.sets[n]).map(n=>`${e.sets[n].name} (${e.sets[n].license})${e.sets[n].attribution?" \u2014 "+e.sets[n].attribution:""}`).join(", ")}};async function JT(){XT(),await hn().catch(
t=>console.warn("views",t));let e=be.get("view");e&&await _r(e,{animate:!1}).catch(t=>{te(`View "${e}": ${t.message}`),h.metrics.layoutDeferred&&ir(h.map.mode).run&&Ue({full:!0})}),await Um(),be.get("present")==="1"&&await Dc()}window.__explore={graph:N,store:xa,S:h,get renderer(){return B},core:co,applyVisibility:xe,applyHighlight:at,searchView:Ro,searchGraph:xc,expand:bo,collapse:rm,toggleType:Qp,setTheme:pm,runLayout:Ue,applyStyleConfig:Gn,select:It,selectLink:Zp,clearSelection:ya,neighborhood:Xs,findPath:im,pin:Sr,focusHyperbolicNode:xm,setMatrixOpen:fm,renderMatrixView:Lr,captureState:Do,applyViewState:Sm,loadView:_r,saveView:km,updateView:wm,renameView:_m,deleteView:Em,refreshViews:hn,enterPresenter:Dc,exitPresenter:wc,stepSlide:_c,goSlide:Er,viewUrl:Am,views:wr,fitCamera:Mo,get atlas(){return Rr}};async function $p(){try{let e=[];N.forEachNode(i=>{e.length<2e4&&e.push(i)});let t=await he("/api/explore/processor/metrics",{ids:e}),n=h.pm.metrics;h.pm.metrics=t.metrics,h.pm.polls++;
let a=new Set([...Object.keys(n),...Object.keys(t.metrics)].filter(i=>JSON.stringify(n[i])!==JSON.stringify(t.metrics[i])));a.forEach(nt),a.size&&B?.refresh();let r=t.stats?.job||{};R("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(t.metrics).length} nodes \xB7 ${t.alerts.length} alerts`}catch(e){R("#pm-status").textContent="processor: "+e.message}}async function QT(){if((await he("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,R("#stream-metrics").hidden=!1;for(let t of["size","alerts"])R("#pm-"+t).onchange=n=>{h.pm[t]=n.target.checked,N.forEachNode(nt),B?.refresh()};await $p(),setInterval($p,Number(be.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var Cm=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function Pc(){let e=new Map;N.forEachEdge((t,n,a,r)=>{n.item?.type==="RESOLVES_TO"&&e.set(a,r)}),h.er.recEntity=e,h.er.dirty=!1}function Rm(){for(let t of h.er.proj)N.hasEdge(t)&&N.dropEdge(t);
if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;N.forEachEdge((t,n,a,r)=>{let i=n.item;if(!i||Cm.has(i.type)||n.projected)return;let o=h.er.recEntity.get(a)||(N.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(r)||(N.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[t,n]of e){if(!N.hasNode(n.ea)||!N.hasNode(n.eb))continue;let a={id:t,kind:"link",type:n.type,fromId:n.ea,toId:n.eb,label:n.n>1?`${n.type} \xD7${n.n}`:n.type,properties:{projected:!0,records:n.n},sources:[],version:1};N.addEdgeWithKey(t,n.ea,n.eb,{item:a,projected:!0}),h.er.proj.add(t),Cr(t)}}function So(e){h.er.view=e,h.er.dirty&&Pc(),Rm(),xe(),B?.refresh();let t=new URL(location.href);e==="all"?t.searchParams.delete("er"):t.searchParams.set("er",e),history.replaceState(null,"",t);for(let n of document.querySelectorAll("#er-view button"))n.classList.
toggle("active",n.dataset.v===e);Lm()}var vc=null;function ek(e){e.some(t=>t.upserts?.some(n=>Cm.has(n.type)||n.type==="Entity")||t.removes?.length)&&(h.er.dirty=!0,!vc&&(vc=setTimeout(()=>{vc=null,Pc(),h.er.view==="entities"&&Rm(),h.er.view!=="all"&&xe(),Lm()},300)))}function Lm(){let e=0,t=0,n=0;N.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&t++)}),N.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&n++}),R("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${t} with 2+ records) \xB7 ${n} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var yo=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function Wp(e,{values:t=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let n=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${Z(a.level||"")}"><th>${Z(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" styl\
e="width:${Math.round(Math.abs(a.weight)/n*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${t&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Z(a.a??"\u2205")} <span class="muted">vs</span> ${Z(a.b??"\u2205")}<br><span class="muted">${Z(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Dm(){if(!h.er.enabled)return;let e=++h.er.token,t=[...h.selected].filter(r=>N.hasNode(r)),n=document.createElement("div");n.id="er-panel",n.className="er-panel";let a=r=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),n.innerHTML=r,R("#details").append(n))};try{if(t.length===2){let c=await he(`/api/explore/er/why?a=${encodeURIComponent(t[0])}&b=${encodeURIComponent(t[1])}`);return a(`<h3>Why: ${Z(c.decision)}</h3><p class="small">score <b>${yo(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<br>${Z(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Z(c.engine||"")}</p>
        ${Wp(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(t.length!==1)return;let r=N.getNodeAttribute(t[0],"item");if(r.type!=="Entity"&&!h.er.recEntity.has(t[0]))return;let i=await he(`/api/explore/er/entity?id=${encodeURIComponent(t[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${Z(c.id)}"><td>${Z(c.dataSource)}</td><td>${Z(c.recordId)}</td><td>${Z(c.label)}</td><td class="num">${c.matchedWith?yo(c.score):"\u2013"}</td><td class="small">${Z(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${Z(c.entityId)}">${Z(c.label||c.entityId)}</a> ${yo(c.score)} <span class="muted small">${Z(c.matchKey||"")}</span></li>`).join(""),l="";if(r.type!=="Entity"){let c=await he(`/api/explore/er/why?a=${encodeURIComponent(t[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched wi\
th ${Z(c.b||"\u2013")} at <b>${yo(c.score)}</b> ${Z(c.matchKey||"")}</p>${Wp(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Z(i.entity.id)}">${Z(i.entity.label)}</a> \xB7 ${Z(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(Z).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${Z(c.at.slice(11,19))} ${Z(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of n.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;N.hasNode(d)&&(It(d),vo(d))};for(let c of n.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;N.hasNode(u)&&(h.er.view==="entities"&&So("all"),It(u),vo(u))}}catch(r){a(`<p class="muted small">entity resolution: ${Z(r.message)}</p>`)}}async function tk(){let e=await he("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,R("#er-section").hidden=!1;for(let t of document.querySelectorAll("#er-view button"))t.onclick=()=>So(t.dataset.v);R("#er-possible").onchange=t=>{h.er.possible=t.target.checked,xe(),B?.refresh()},Pc(),So(h.er.view)}}window.__explore.setErView=So;window.__explore.erDetails=Dm;var To={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"\
rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Dr(e,t){let n=h.map.geo.get(e);if(n&&n.v===t.version&&n.it===t)return n.g;let a=Rl(t);return h.map.geo.set(e,{v:t.version,it:t,g:a}),a}function Io(){let e=[];return N.forEachNode((t,n)=>{if(B.getNodeState(t).isHidden)return;let a=Dr(t,n.item);a&&e.push({id:t,lat:a.lat,lon:a.lon})}),e}var Tt=0;function fn(){let e=performance.now();if(e-Tt<200)return;Tt=e,h.map.dirty=!1;let t=[],n=new Map,a=Math.max(.45,Yp(N.order));N.forEachNode((i,o)=>{if(B.getNodeState(i).isHidden)return;let s=Dr(i,o.item);s&&(n.set(i,s),t.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];h.map.links&&N.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||B.getEdgeState(
i).isHidden)return;let c=n.get(s),u=n.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(t,r),Mm(),Ic(),Ar()}function Mm(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let t=[...h.selected].join(`
`);if(t!==h.map.lastSel&&(h.map.lastSel=t,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let n=[...h.selected][0],a=N.hasNode(n)&&Dr(n,N.getNodeAttribute(n,"item")),r=h.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function Ic(){let e=h.map.view?.stats();e&&(R("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,ft())}function nk(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((t,n)=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>n(new Error("map stylesheet failed")),
{once:!0})})}async function Mr(){return h.map.view?h.map.view:h.map.loading||=(async()=>{await nk(),h.map.config||=await he("/api/explore/geo/config");let e="/explore/map.js",{createMap:t}=await import(e),n=await t({container:R("#map"),config:h.map.config,basemap:be.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:To[h.theme]||To.dark,symbolUrl:a=>{let r=Rr.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?It(a,r):ya(),onCellSelect:(a,r,i)=>{r||h.selected.clear();for(let o of a)N.hasNode(o)&&h.selected.add(o);h.pathIds=null,at(),R("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",Nc();let r=R("#layers-notice");r&&(R("#layers-notice-text").textContent=a,r.hidden=!1,St())},onOsint:a=>Wm(a),onConvergence:a=>mk(a)});return n.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},n.uiWrong=!!h.core?.config?.scaleUiWrong,
n.setClustering(h.map.cluster),h.map.view=n,n.setPoints(h.map.points),h.map.basemap=n.basemap,R("#map-basemap").value=be.get("basemap")||h.map.config.basemap,n.setGrid(h.map.grid),h.map.dirty=!0,Tt=0,fn(),h.map.camera?n.setCamera(h.map.camera):n.fitTo(Io()),document.body.dataset.mapReady="1",Fm(),n})().catch(e=>{throw h.map.loading=null,te("Map failed to load: "+e.message),e})}async function ak(e,{animate:t=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let n=[],a=zl({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:n});h.map.layerWarnings=n;let r=R("#map-basemap")?.value;Pm(a),h.map.camera=e.camera||null,On(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await ba(e.mode),a.basemap&&a.basemap!==r&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),Tt=0,fn(),e.camera?h.map.view.setCamera(e.camera,t):h.map.view.fitTo(Io(),t),t&&await mm(500),h.map.heat&&await ko()):await ba("graph"),ft()}async function ba(e,{
fit:t=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Ue({full:!0}),h.scale&&dt();for(let n of document.querySelectorAll("#view-mode button"))n.classList.toggle("on",n.dataset.m===e);if(R("#map").hidden=e==="graph",R("#map-section").hidden=e==="graph",B?.resize?.(),B?.refresh(),e!=="graph"){let n=await Mr();n.resize(),h.map.dirty=!0,Tt=0,fn(),t&&n.fitTo(Io())}Po()}function On(e,t){h.map.grid={kind:e,resolution:t??h.map.grid.resolution};let n={h3:[0,10],mgrs:[0,4]}[e];n&&(h.map.grid.resolution=Math.max(n[0],Math.min(n[1],h.map.grid.resolution)),R("#map-res").min=n[0],R("#map-res").max=n[1]),R("#map-grid").value=e,R("#map-res").value=h.map.grid.resolution,R("#map-res").disabled=e==="none",R("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",R("#map-cell").textContent="",h.map.view?.setGrid(
h.map.grid),h.map.heat&&ko(),Ic()}async function ko(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let t=(await he(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!t.available){R("#map-heat-status").textContent=t.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=t,h.map.view.setHeat({kind:"h3",resolution:t.resolution,counts:t.counts},!0),R("#map-heat-status").textContent=`Flink: ${Object.keys(t.counts).length} cells \xB7 ${t.events} events in the last ${t.windows} \xD7 ${Math.round(t.windowMs/1e3)} s windows (res ${t.resolution})`}catch(e){R("#map-heat-status").textContent="heat: "+e.message}}function rk(){for(let t of document.querySelectorAll("#view-mode button"))t.onclick=()=>ba(t.dataset.m,{fit:!h.map.view}).catch(()=>{});R("#map-grid").onchange=t=>{On(t.target.value,t.target.value==="h3"?3:t.target.value==="mgrs"?0:void 0),St()},R(
"#map-res").oninput=t=>{On(h.map.grid.kind,Number(t.target.value)),St()},R("#map-points").onchange=t=>{h.map.points=t.target.checked,h.map.view?.setPoints(h.map.points),St(),ft()},R("#map-cluster").checked=!!h.map.cluster,R("#map-cluster").onchange=t=>{h.map.cluster=t.target.checked,h.map.view?.setClustering(h.map.cluster),St(),ft()},R("#map-links").onchange=t=>{h.map.links=t.target.checked,h.map.dirty=!0,Tt=0,St(),ft()},R("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(t=>N.hasNode(t)&&Dr(t,N.getNodeAttribute(t,"item"))).filter(Boolean):Io(),!0),R("#map-basemap").onchange=async t=>{await Mr(),await h.map.view.setBasemap(t.target.value),h.map.basemap=t.target.value,h.map.dirty=!0,Tt=0,fn(),Ic(),St()},R("#map-heat").onchange=t=>{h.map.heat=t.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&On("h3",h.map.config?.streamGeoResolution??4),ko(),St(),ft()};let e=R("#map-ports");e&&(e.onchange=t=>{h.map.ports=t.target.checked,St(),ft()}),setInterval(()=>{h.map.heat&&
ko()},Number(be.get("heatEvery"))||2e3)}function Pr(){let e={};for(let t of cn)t.origin==="external"&&t.kind==="toggle"&&(e[t.id]=!!document.getElementById(t.control)?.checked);return e}function No(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:R("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:Pr(),osintStatus:h.map.osintStatus}}function ik(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function Pm(e){if(h.map.links=e.links!==!1,R("#map-links").checked=h.map.links,h.map.points=e.points!==!1,R("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,R("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,R("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.
ports,R("#map-ports")&&(R("#map-ports").checked=h.map.ports),e.osint)for(let[t,n]of Object.entries(e.osint)){let a=Pl.get(t),r=a&&document.getElementById(a.control);r&&(r.checked=!!n)}e.basemap&&R("#map-basemap")&&(R("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",Nc(),Nm()}function Nc(){let e=h.map.projection==="globe",t=R("#proj-flat"),n=R("#proj-globe");!t||!n||(t.setAttribute("aria-pressed",e?"false":"true"),n.setAttribute("aria-pressed",e?"true":"false"),t.classList.toggle("on",!e),n.classList.toggle("on",e))}function St(){if(h.presenting||!location?.href)return;let e=Wg(location.href,No());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function ft(){let e=h.map.view?.stats(),t=No(),n=ik();for(let a of cn){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=Fg(a);r.dataset.search=u.search,
r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=Il(a,t),c=Gg(a,{live:t.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?Nl({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):Nl({entry:a,on:l,count:Og(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","public-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${zg(a,t,n)} on`)}}function Im(e){let t=String(e||"").trim().toLowerCase();for(let n of document.querySelectorAll("#\
layers-panel .layer-row")){if(n.dataset.available==="0"){n.hidden=!0;continue}n.hidden=t?!(n.dataset.search||n.textContent||"").toLowerCase().includes(t):!1}for(let n of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${n.dataset.layerExtra}"]`);n.hidden=!a||a.hidden||a.dataset.available==="0"}for(let n of document.querySelectorAll("#layers-panel .layer-group")){let a=[...n.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");n.hidden=t?!a.some(r=>!r.hidden):!1}}function ok(){ft();let e=R("#layers-search");e&&(e.oninput=()=>Im(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let t=R("#proj-flat"),n=R("#proj-globe");t&&(t.onclick=()=>jp("flat")),n&&(n.onclick=()=>jp("glob\
e"));let a=R("#layers-notice-dismiss");if(a&&(a.onclick=()=>{R("#layers-notice").hidden=!0}),n){let l=Ug({webgl:h.map.webgl!==!1,projection:h.map.projection});n.disabled=l.disabled,l.disabled&&(n.title=l.title)}for(let l of cn){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{St(),Nm()})}let r=R("#convergence-toggle"),i=R("#convergence-res"),o=R("#convergence-graph"),s=()=>{pk().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var Up=0;async function Nm(){let e=++Up,t=R("#osint-disabled");if(h.map.externalEnabled===!1){t&&(t.hidden=!1),Ar();return}let n=Pr();for(let a of cn)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!n[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Up)return;if(i.freshness==="disabled"||i.error==="disabled"){h.map.externalEnabled=!1,t&&(t.hidden=!1,t.textContent=i.message||Rg);return}h.map.osintStatus[a.id]=
i,h.map.view&&h.map.view.setOsint(a.id,no(i.items||[],h.timeCut))}catch(r){h.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}Fo(),ft(),Ar()}function Fm(){let e=Pr();for(let t of cn){if(t.origin!=="external"||!e[t.id])continue;let n=h.map.osintStatus?.[t.id];n&&h.map.view&&h.map.view.setOsint(t.id,no(n.items||[],h.timeCut))}Fo(),Ar()}function sk(e,t){return(h.map.osintStatus?.[e]?.items||[]).find(n=>n.itemId===t)||null}function Fo(){let e=R("#osint-list");if(!e)return;let t=Mg(h.map.osintStatus,{toggled:Pr(),timeCut:h.timeCut});if(!t.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,Yg(e,{sections:t.sections.map(n=>({...n,items:n.items.map(a=>({...a,full:sk(n.id,a.itemId)||{...a,layerId:n.id}}))})),picked:h.osintPick,onToggle:(n,a)=>{a?h.osintPick.add(n):h.osintPick.delete(n),Fo()},onOpen:n=>Wm(n),onExtract:n=>Om(n),model:{state:Bn(),handlers:wo}})}function Bn(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"a\
sk-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function lk(){let e=Bn(),t=e.activeName;for(let n of e.view?.groups||[]){let a=(n.models||[]).find(r=>r.name===t);if(a)return a}return(e.models||[]).find(n=>n.name===t)||null}function dn(){let e=R("#osint-model-strip");e&&ro(e,Bn(),wo);let t=R("#models-panel");t&&R("#models-dialog")?.open&&Bl(t,Bn(),wo),Fo()}async function ck(){try{let e=await Ec("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),dn()}catch{}}function zm(e){e&&(h.models.settingsOpen=!0);let t=R("#models-dialog"),n=R("#models-panel");n&&Bl(n,Bn(),wo),t?.showModal?.()}var wo={onSelect:e=>{uk(e)},onExport:e=>{h.models.exportOptIn=e===!0,dn()},onOpen:()=>zm(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,dn()},onBackup:e=>{Hp(e,Bn().backupModels||
[])},onBackupModels:e=>{Hp(Bn().backupPolicy||"ask-first",e)},onUseInstalled:e=>{Gm(e)},onConnect:e=>{dk(e)},onTest:e=>{hk(e)}};async function uk(e){if(h.models.exportOptIn=!1,!e){dn();return}if(e.startsWith("installed:")){await Gm(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await Ec("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(t){te(t.message)}dn()}async function Hp(e,t){try{h.models.catalog=await he("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:t||[]}),dn()}catch(n){te(n.message)}}async function Gm(e){h.models.exportOptIn=!1;try{h.models.catalog=await he("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),dn()}catch(t){te(t.message)}}async function dk(e){try{h.models.catalog=await he("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.
catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),dn()}catch(t){te(t.message)}}async function hk(e){try{let t=await he("/api/explore/models/test",{name:e||h.models.activeName});te(t.message||(t.keyConfigured?"Key detected":"Checked"))}catch(t){te(t.message)}}async function Om(e){let t=e?.length?e:Wl(h.osintPick);if(!t.length||t.length>10){te("Select 1 to 10 OSINT items");return}let n=lk();if(n?.locality==="remote"&&h.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:t,exportOptIn:n?.locality==="remote"&&h.models.exportOptIn===!0};n?.name&&!String(n.name).startsWith("installed:")&&(a.model=n.name);try{await he("/api/explore/osint/extract",a),await Bm(),te(`Staged ${t.length} OSINT item${t.length===1?"":"s"} for review`)}catch(r){te(r.message)}}async function Bm(){let e=R("#osint-extract-drawer");if(!e)return;let t=await he(
"/api/explore/osint/extracts");e.hidden=!1,Zg(e,t,async n=>{try{let a=await he("/api/explore/osint/extracts/review",n);n.decision==="accept"&&await fk(a),await Bm()}catch(a){te(a.message)}})}async function fk(e){if(h.sessionId)try{Cc(await he(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(Tt=0,fn());let t=e?.entities?.length||0;te(t?`Accepted ${t} ${t===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function Fc(){return!!R("#convergence-toggle")?.checked}function gk(){if(!R("#convergence-graph")?.checked||!B?.getNodeState)return[];let e=[];return N.forEachNode((t,n)=>{if(B.getNodeState(t).isHidden)return;let a=Dr(t,n.item);if(!a)return;let r=Ao(n.item);e.push({itemId:t,title:Pn(n.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function pk(){Fc()&&!h.map.view&&await Mr(),Ar()}function Ar(){if(!Fc()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=
null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),_o(),Ul([]);return}let t=h.map.view;if(!t?.evaluateConvergence)return;let n=Pr(),a=h.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(n))r[l]=a&&c===!0;let o=t.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:gk(),includeGraph:!!R("#convergence-graph")?.checked,resolution:Number(R("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:br}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.convergenceDrawn=!0,Ul(o.flags),s!==h.map.convergenceSig&&(h.map.convergenceSig=s,t.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=
null),_o(),zc())}function _o(){let e=R("#convergence-list"),t=document.querySelector('[data-oncount="convergence"]'),n=Fc(),a=n?h.map.convergence?.flags||[]:[];if(t&&(t.textContent=n?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!n){e.hidden=!0,$m();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority} \xB7 score ${i.score} \xB7 ${i.cell}`,h.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=i.cell,_o(),zc()},o.append(s),r.append(o)}e.append(r)}function $m(){let e=R("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function mk(e){h.map.convergenceCell=e,_o(),zc()}function zc(){let e=R("#convergence-card"),t=(h.map.convergence?.flags||
[]).find(i=>i.cell===h.map.convergenceCell);if(!e||!t||!h.map.view?.describeConvergence){t||$m();return}let n=h.map.view.describeConvergence(t);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${n.cell}`;let r=document.createElement("p");if(r.textContent=`${n.priority} \xB7 score ${n.score}`,e.append(a,r),n.externalLabel){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.externalLabel,e.append(i)}if(n.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.trust,e.append(i)}for(let i of n.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function Wm(e){
let t=Dg(e,h.selected).card,n=R("#osint-card");if(!n)return;n.hidden=!1,n.replaceChildren();let a=document.createElement("strong");a.textContent=t.title;let r=document.createElement("p");r.textContent=[t.provider,t.time,t.license,t.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=t.label,n.append(a,r,i),t.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=t.locationLabel,n.append(s)}if(t.link){let s=document.createElement("a");s.href=t.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=t.link,n.append(s)}let o=R("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>Om([{layerId:e.layerId,itemId:e.itemId}]))}async function jp(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",Nc(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),St())}async function Um(){if(!h.map.urlPending)return;h.map.urlPending=
!1;let e=Fl(be);if(!e.hasLayers&&e.proj==null)return;let t=[],n=zl({saved:No(),url:e,webgl:h.map.webgl!==!1,warnings:t});be.get("res")!=null&&n.grid.kind!=="none"&&Number.isFinite(Number(be.get("res")))&&(n.grid.resolution=Number(be.get("res"))),h.map.layerWarnings=t;let a=R("#map-basemap")?.value;Pm(n),On(n.grid.kind,n.grid.resolution),h.map.view&&(n.basemap&&n.basemap!==a&&(await h.map.view.setBasemap(n.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(n.projection),h.map.dirty=!0,Tt=0,fn()),ft()}async function yk(){if(h.map.webgl=Hg(),rk(),ok(),jg().catch(()=>{}),h.map.config=await he("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(R("#map-heat-row").hidden=!1,R("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let t=R("#map-ports-row");t&&(t.hidden=!1,t.dataset.available="1")}let e=Fl(be);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let t=be.get("grid");t&&["h3","mgrs","none"].includes(t)?h.map.grid={kind:t,
resolution:Number(be.get("res")??(t==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}On(h.map.grid.kind,h.map.grid.resolution),be.get("view")||await Um(),h.map.mode!=="graph"?await ba(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",ft(),Im(R("#layers-search")?.value||"")}window.__explore.setMapMode=ba;window.__explore.setGrid=On;window.__explore.ensureMap=Mr;window.__explore.mapSync=()=>{Tt=0,fn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){let t=he("/api/explore/core/config").catch(()=>null);await Vp(),await new Promise(r=>requestAnimationFrame(r)),R("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",Ac(),FT(),NT();let n=await t;Kl({config:n,S:h,graph:N,store:xa,api:he,toast:te,setStatus:va,addItems:Tr,applyVisibility:xe,applyHighlight:at,restyleNode:nt,restyleEdge:Cr,restyleAll:Pt,select:It,clearSelection:ya,selectAllVisible:Jp,pin:Sr,fitCamera:Mo,focusNode:vo,
runLayout:Ue,captureState:Do,refreshViews:()=>hn(),renderer:()=>B,scheduleLabelPlan:qe,label:r=>Pn(N.getNodeAttribute(r,"item"))}),bp({config:n,S:h,graph:N,api:he,toast:te,setStatus:va,applyVisibility:xe,addItems:Tr,animateTo:nm,renderer:()=>B,core:co}),window.__explore.scale=ho;let a=be.get("scope")||n?.scope||"auto";if(h.core.scope=a==="focus"||a==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await xT(),h.core.scope==="focus"){let r=be.get("seeds")?.split(",").filter(Boolean)||[];r.length?await tt(r,{hops:Number(be.get("hops")||1),maxNodes:Number(be.get("max")||R("#expand-limit").value||500),quiet:!0}):te(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),ur()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||N.order>h.scale.autoAbove))&&await gr(),pa(),h.scale.bundle.on&&po(!0),QT().catch(r=>console.warn("processor overlay",r)),tk().catch(
r=>console.warn("entity resolution",r));for(let r of["nodeAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])N.on(r,qe);requestAnimationFrame(gm),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",Tc(),requestAnimationFrame(()=>{ep({$:R,toast:te,ensureMap:Mr,setMapMode:ba,mapView:()=>h.map.view,send:Ec});let r=()=>zm(!1),i=R("#models-brain");i&&(i.onclick=r);let o=R("#models-layers");o&&(o.onclick=r);let s=R("#models-close");s&&(s.onclick=()=>R("#models-dialog")?.close?.()),ck()}),await yk().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await JT(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
