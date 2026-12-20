var ny=Object.create;var Bo=Object.defineProperty;var ay=Object.getOwnPropertyDescriptor;var ry=Object.getOwnPropertyNames;var iy=Object.getPrototypeOf,oy=Object.prototype.hasOwnProperty;var Fe=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},sy=(e,t)=>{for(var n in t)Bo(e,n,{get:t[n],enumerable:!0})},ly=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ry(t))!oy.call(e,r)&&r!==n&&Bo(e,r,{get:()=>t[r],enumerable:!(a=ay(t,r))||a.enumerable});return e};var qe=(e,t,n)=>(n=e!=null?ny(iy(e)):{},ly(t||!e||!e.__esModule?Bo(n,"default",{value:e,enumerable:!0}):n,e));var qt=Fe((Ek,Wo)=>{"use strict";var Vn=typeof Reflect=="object"?Reflect:null,Bc=Vn&&typeof Vn.apply=="function"?Vn.apply:function(t,n,a){return Function.prototype.apply.call(t,n,a)},zr;Vn&&typeof Vn.ownKeys=="function"?zr=Vn.ownKeys:Object.getOwnPropertySymbols?zr=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:zr=function(t){return Object.getOwnPropertyNames(t)};function cy(e){console&&console.warn&&console.warn(e)}var $c=Number.isNaN||function(t){return t!==t};function ve(){ve.init.call(this)}Wo.exports=ve;Wo.exports.once=fy;ve.EventEmitter=ve;ve.prototype._events=void 0;ve.prototype._eventsCount=0;ve.prototype._maxListeners=void 0;var Wc=10;function Gr(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Funct\
ion. Received type '+typeof e)}Object.defineProperty(ve,"defaultMaxListeners",{enumerable:!0,get:function(){return Wc},set:function(e){if(typeof e!="number"||e<0||$c(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Wc=e}});ve.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ve.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||$c(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function Uc(e){return e._maxListeners===void 0?ve.defaultMaxListeners:e._maxListeners}
ve.prototype.getMaxListeners=function(){return Uc(this)};ve.prototype.emit=function(t){for(var n=[],a=1;a<arguments.length;a++)n.push(arguments[a]);var r=t==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(n.length>0&&(o=n[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[t];if(l===void 0)return!1;if(typeof l=="function")Bc(l,this,n);else for(var c=l.length,u=Kc(l,c),a=0;a<c;++a)Bc(u[a],this,n);return!0};function Hc(e,t,n,a){var r,i,o;if(Gr(n),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",t,n.listener?n.listener:n),i=e._events),o=i[t]),o===void 0)o=i[t]=n,++e._eventsCount;else if(typeof o=="function"?
o=i[t]=a?[n,o]:[o,n]:a?o.unshift(n):o.push(n),r=Uc(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=o.length,cy(s)}return e}ve.prototype.addListener=function(t,n){return Hc(this,t,n,!1)};ve.prototype.on=ve.prototype.addListener;ve.prototype.prependListener=function(t,n){return Hc(this,t,n,!0)};function uy(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function jc(e,t,n){var a={fired:!1,wrapFn:void 0,target:e,type:t,listener:n},r=uy.bind(a);return r.
listener=n,a.wrapFn=r,r}ve.prototype.once=function(t,n){return Gr(n),this.on(t,jc(this,t,n)),this};ve.prototype.prependOnceListener=function(t,n){return Gr(n),this.prependListener(t,jc(this,t,n)),this};ve.prototype.removeListener=function(t,n){var a,r,i,o,s;if(Gr(n),r=this._events,r===void 0)return this;if(a=r[t],a===void 0)return this;if(a===n||a.listener===n)--this._eventsCount===0?this._events=Object.create(null):(delete r[t],r.removeListener&&this.emit("removeListener",t,a.listener||n));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===n||a[o].listener===n){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():dy(a,i),a.length===1&&(r[t]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",t,s||n)}return this};ve.prototype.off=ve.prototype.removeListener;
ve.prototype.removeAllListeners=function(t){var n,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[t]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(n=a[t],typeof n=="function")this.removeListener(t,n);else if(n!==void 0)for(r=n.length-1;r>=0;r--)this.removeListener(t,n[r]);return this};function Vc(e,t,n){var a=e._events;if(a===void 0)return[];var r=a[t];return r===void 0?[]:typeof r=="function"?n?[r.listener||
r]:[r]:n?hy(r):Kc(r,r.length)}ve.prototype.listeners=function(t){return Vc(this,t,!0)};ve.prototype.rawListeners=function(t){return Vc(this,t,!1)};ve.listenerCount=function(e,t){return typeof e.listenerCount=="function"?e.listenerCount(t):qc.call(e,t)};ve.prototype.listenerCount=qc;function qc(e){var t=this._events;if(t!==void 0){var n=t[e];if(typeof n=="function")return 1;if(n!==void 0)return n.length}return 0}ve.prototype.eventNames=function(){return this._eventsCount>0?zr(this._events):[]};function Kc(e,t){for(var n=new Array(t),a=0;a<t;++a)n[a]=e[a];return n}function dy(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function hy(e){for(var t=new Array(e.length),n=0;n<t.length;++n)t[n]=e[n].listener||e[n];return t}function fy(e,t){return new Promise(function(n,a){function r(o){e.removeListener(
t,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),n([].slice.call(arguments))}Xc(e,t,i,{once:!0}),t!=="error"&&gy(e,r,{once:!0})})}function gy(e,t,n){typeof e.on=="function"&&Xc(e,"error",t,n)}function Xc(e,t,n,a){if(typeof e.on=="function")a.once?e.once(t,n):e.on(t,n);else if(typeof e.addEventListener=="function")e.addEventListener(t,function r(i){a.once&&e.removeEventListener(t,r),n(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var Sn=Fe((Bk,Iu)=>{Iu.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var Qs=Fe(Vi=>{function d1(e){return typeof e!="number"||isNaN(e)?1:e}function h1(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},n.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},n.fromEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i),n}function ef(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){
return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},n.fromEntry=function(o,s){return r(s)},n.fromPartialEntry=n.fromEntry,n.fromMinimalEntry=n.fromEntry):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},n.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},n.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},n.fromMinimalEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i,n.fromMinimalEntry=i),n}Vi.createNodeValueGetter=
h1;Vi.createEdgeValueGetter=ef;Vi.createEdgeWeightGetter=function(e){return ef(e,d1)}});var of=Fe((nw,rf)=>{var Le=0,ke=1,he=2,fe=3,Ut=4,Ht=5,pe=6,tf=7,qi=8,nf=9,f1=0,g1=1,p1=2,Ie=0,ct=1,We=2,Dn=3,nn=4,_e=5,je=6,Et=7,At=8,af=3,xt=10,m1=3,Oe=9,el=10;rf.exports=function(t,n,a){var r,i,o,s,l,c,u,d,f,p,g=n.length,m=a.length,y=t.adjustSizes,v=t.barnesHutTheta*t.barnesHutTheta,b,x,T,S,k,_,E,w=[];for(o=0;o<g;o+=xt)n[o+Ut]=n[o+he],n[o+Ht]=n[o+fe],n[o+he]=0,n[o+fe]=0;if(t.outboundAttractionDistribution){for(b=0,o=0;o<g;o+=xt)b+=n[o+pe];b/=g/xt}if(t.barnesHutOptimize){var C=1/0,P=-1/0,A=1/0,D=-1/0,R,I,O;for(o=0;o<g;o+=xt)C=Math.min(C,n[o+Le]),P=Math.max(P,n[o+Le]),A=Math.min(A,n[o+ke]),D=Math.max(D,n[o+ke]);var F=P-C,z=D-A;for(F>z?(A-=(F-z)/2,D=A+F):(C-=(z-F)/2,P=C+z),w[0+Ie]=-1,w[0+ct]=(C+P)/2,w[0+We]=(A+D)/2,w[0+Dn]=Math.max(P-C,D-A),w[0+nn]=-1,w[0+_e]=-1,w[0+je]=0,w[0+Et]=0,w[0+At]=
0,r=1,o=0;o<g;o+=xt)for(i=0,O=af;;)if(w[i+_e]>=0){n[o+Le]<w[i+ct]?n[o+ke]<w[i+We]?R=w[i+_e]:R=w[i+_e]+Oe:n[o+ke]<w[i+We]?R=w[i+_e]+Oe*2:R=w[i+_e]+Oe*3,w[i+Et]=(w[i+Et]*w[i+je]+n[o+Le]*n[o+pe])/(w[i+je]+n[o+pe]),w[i+At]=(w[i+At]*w[i+je]+n[o+ke]*n[o+pe])/(w[i+je]+n[o+pe]),w[i+je]+=n[o+pe],i=R;continue}else if(w[i+Ie]<0){w[i+Ie]=o;break}else{if(w[i+_e]=r*Oe,d=w[i+Dn]/2,f=w[i+_e],w[f+Ie]=-1,w[f+ct]=w[i+ct]-d,w[f+We]=w[i+We]-d,w[f+Dn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+je]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]-d,w[f+We]=w[i+We]+d,w[f+Dn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+je]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]+d,w[f+We]=w[i+We]-d,w[f+Dn]=d,w[f+nn]=f+Oe,w[f+_e]=-1,w[f+je]=0,w[f+Et]=0,w[f+At]=0,f+=Oe,w[f+Ie]=-1,w[f+ct]=w[i+ct]+d,w[f+We]=w[i+We]+d,w[f+Dn]=d,w[f+nn]=w[i+nn],
w[f+_e]=-1,w[f+je]=0,w[f+Et]=0,w[f+At]=0,r+=4,n[w[i+Ie]+Le]<w[i+ct]?n[w[i+Ie]+ke]<w[i+We]?R=w[i+_e]:R=w[i+_e]+Oe:n[w[i+Ie]+ke]<w[i+We]?R=w[i+_e]+Oe*2:R=w[i+_e]+Oe*3,w[i+je]=n[w[i+Ie]+pe],w[i+Et]=n[w[i+Ie]+Le],w[i+At]=n[w[i+Ie]+ke],w[R+Ie]=w[i+Ie],w[i+Ie]=-1,n[o+Le]<w[i+ct]?n[o+ke]<w[i+We]?I=w[i+_e]:I=w[i+_e]+Oe:n[o+ke]<w[i+We]?I=w[i+_e]+Oe*2:I=w[i+_e]+Oe*3,R===I)if(O--){i=R;continue}else{O=af;break}w[I+Ie]=o;break}}if(t.barnesHutOptimize)for(x=t.scalingRatio,o=0;o<g;o+=xt)for(i=0;;)if(w[i+_e]>=0)if(_=Math.pow(n[o+Le]-w[i+Et],2)+Math.pow(n[o+ke]-w[i+At],2),p=w[i+Dn],4*p*p/_<v){if(T=n[o+Le]-w[i+Et],S=n[o+ke]-w[i+At],y===!0?_>0?(E=x*n[o+pe]*w[i+je]/_,n[o+he]+=T*E,n[o+fe]+=S*E):_<0&&(E=-x*n[o+pe]*w[i+je]/Math.sqrt(_),n[o+he]+=T*E,n[o+fe]+=S*E):_>0&&(E=x*n[o+pe]*w[i+je]/_,n[o+he]+=T*E,n[o+fe]+=
S*E),i=w[i+nn],i<0)break;continue}else{i=w[i+_e];continue}else{if(c=w[i+Ie],c>=0&&c!==o&&(T=n[o+Le]-n[c+Le],S=n[o+ke]-n[c+ke],_=T*T+S*S,y===!0?_>0?(E=x*n[o+pe]*n[c+pe]/_,n[o+he]+=T*E,n[o+fe]+=S*E):_<0&&(E=-x*n[o+pe]*n[c+pe]/Math.sqrt(_),n[o+he]+=T*E,n[o+fe]+=S*E):_>0&&(E=x*n[o+pe]*n[c+pe]/_,n[o+he]+=T*E,n[o+fe]+=S*E)),i=w[i+nn],i<0)break;continue}else for(x=t.scalingRatio,s=0;s<g;s+=xt)for(l=0;l<s;l+=xt)T=n[s+Le]-n[l+Le],S=n[s+ke]-n[l+ke],y===!0?(_=Math.sqrt(T*T+S*S)-n[s+qi]-n[l+qi],_>0?(E=x*n[s+pe]*n[l+pe]/_/_,n[s+he]+=T*E,n[s+fe]+=S*E,n[l+he]-=T*E,n[l+fe]-=S*E):_<0&&(E=100*x*n[s+pe]*n[l+pe],n[s+he]+=T*E,n[s+fe]+=S*E,n[l+he]-=T*E,n[l+fe]-=S*E)):(_=Math.sqrt(T*T+S*S),_>0&&(E=x*n[s+pe]*n[l+pe]/_/_,n[s+he]+=T*E,n[s+fe]+=S*E,n[l+he]-=T*E,n[l+fe]-=S*E));for(f=t.gravity/t.scalingRatio,x=t.scalingRatio,
o=0;o<g;o+=xt)E=0,T=n[o+Le],S=n[o+ke],_=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),t.strongGravityMode?_>0&&(E=x*n[o+pe]*f):_>0&&(E=x*n[o+pe]*f/_),n[o+he]-=T*E,n[o+fe]-=S*E;for(x=1*(t.outboundAttractionDistribution?b:1),u=0;u<m;u+=m1)s=a[u+f1],l=a[u+g1],d=a[u+p1],k=Math.pow(d,t.edgeWeightInfluence),T=n[s+Le]-n[l+Le],S=n[s+ke]-n[l+ke],y===!0?(_=Math.sqrt(T*T+S*S)-n[s+qi]-n[l+qi],t.linLogMode?t.outboundAttractionDistribution?_>0&&(E=-x*k*Math.log(1+_)/_/n[s+pe]):_>0&&(E=-x*k*Math.log(1+_)/_):t.outboundAttractionDistribution?_>0&&(E=-x*k/n[s+pe]):_>0&&(E=-x*k)):(_=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),t.linLogMode?t.outboundAttractionDistribution?_>0&&(E=-x*k*Math.log(1+_)/_/n[s+pe]):_>0&&(E=-x*k*Math.log(1+_)/_):t.outboundAttractionDistribution?(_=1,E=-x*k/n[s+pe]):(_=1,E=-x*k)),_>0&&(n[s+he]+=
T*E,n[s+fe]+=S*E,n[l+he]-=T*E,n[l+fe]-=S*E);var G,$,K,V,ae,J;if(y===!0)for(o=0;o<g;o+=xt)n[o+nf]!==1&&(G=Math.sqrt(Math.pow(n[o+he],2)+Math.pow(n[o+fe],2)),G>el&&(n[o+he]=n[o+he]*el/G,n[o+fe]=n[o+fe]*el/G),$=n[o+pe]*Math.sqrt((n[o+Ut]-n[o+he])*(n[o+Ut]-n[o+he])+(n[o+Ht]-n[o+fe])*(n[o+Ht]-n[o+fe])),K=Math.sqrt((n[o+Ut]+n[o+he])*(n[o+Ut]+n[o+he])+(n[o+Ht]+n[o+fe])*(n[o+Ht]+n[o+fe]))/2,V=.1*Math.log(1+K)/(1+Math.sqrt($)),ae=n[o+Le]+n[o+he]*(V/t.slowDown),n[o+Le]=ae,J=n[o+ke]+n[o+fe]*(V/t.slowDown),n[o+ke]=J);else for(o=0;o<g;o+=xt)n[o+nf]!==1&&($=n[o+pe]*Math.sqrt((n[o+Ut]-n[o+he])*(n[o+Ut]-n[o+he])+(n[o+Ht]-n[o+fe])*(n[o+Ht]-n[o+fe])),K=Math.sqrt((n[o+Ut]+n[o+he])*(n[o+Ut]+n[o+he])+(n[o+Ht]+n[o+fe])*(n[o+Ht]+n[o+fe]))/2,V=n[o+tf]*Math.log(1+K)/(1+Math.sqrt($)),n[o+tf]=Math.min(1,Math.sqrt(V*
(Math.pow(n[o+he],2)+Math.pow(n[o+fe],2))/(1+Math.sqrt($)))),ae=n[o+Le]+n[o+he]*(V/t.slowDown),n[o+Le]=ae,J=n[o+ke]+n[o+fe]*(V/t.slowDown),n[o+ke]=J);return{}}});var lf=Fe(an=>{var ar=10,sf=3;an.assign=function(e){e=e||{};var t=Array.prototype.slice.call(arguments).slice(1),n,a,r;for(n=0,r=t.length;n<r;n++)if(t[n])for(a in t[n])e[a]=t[n][a];return e};an.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&
e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};an.graphToByteArrays=function(e,t){var n=e.order,a=e.size,r={},i,o=new Float32Array(
n*ar),s=new Float32Array(a*sf);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=ar}),i=0,e.forEachEdge(function(l,c,u,d,f,p,g){var m=r[u],y=r[d],v=t(l,c,u,d,f,p,g);o[m+6]+=v,o[y+6]+=v,s[i]=m,s[i+1]=y,s[i+2]=v,i+=sf}),{nodes:o,edges:s}};an.assignLayoutChanges=function(e,t,n){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=t[a],i.y=t[a+1],a+=ar,n?n(r,i):i})};an.readGraphPositions=function(e,t){var n=0;e.forEachNode(function(a,r){t[n]=r.x,t[n+1]=r.y,n+=ar})};an.collectLayoutChanges=function(e,t,n){for(var a=e.nodes(),r={},i=0,o=0,s=t.length;i<s;i+=ar){if(n){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=t[i],l.y=t[i+1],l=n(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]=
{x:t[i],y:t[i+1]};o++}return r};an.createWorker=function(t){var n=window.URL||window.webkitURL,a=t.toString(),r=n.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return n.revokeObjectURL(r),i}});var uf=Fe((rw,cf)=>{cf.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var nl=Fe((iw,hf)=>{var y1=Sn(),v1=Qs().createEdgeWeightGetter,b1=of(),rr=lf(),x1=uf();function df(e,t,n){if(!y1(t))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof n=="number"&&(n={iterations:n});var a=n.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=v1("getEdgeWeight"in n?n.getEdgeWeight:"weight").fromEntry,i=typeof n.outputReducer=="function"?n.outputReducer:null,o=rr.assign({},x1,n.settings),s=rr.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=rr.graphToByteArrays(t,r),c;for(c=0;c<a;c++)b1(o,l.nodes,l.edges);
if(e){rr.assignLayoutChanges(t,l.nodes,i);return}return rr.collectLayoutChanges(t,l.nodes)}function S1(e){var t=typeof e=="number"?e:e.order;return{barnesHutOptimize:t>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(t)}}var tl=df.bind(null,!1);tl.assign=df.bind(null,!0);tl.inferSettings=S1;hf.exports=tl});var al=Fe((ow,gf)=>{function T1(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function ff(e,t){e=e||{};var n={};for(var a in t){var r=e[a],i=t[a];if(!T1(i)){n[a]=ff(r,i);continue}r===void 0?n[a]=i:n[a]=r}return n}gf.exports=ff});var mf=Fe((sw,pf)=>{var k1=Sn();pf.exports=function(t){if(!k1(t))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var n=t.type;return n!=="mixed"?n:t.directedSize===0&&t.undirectedSize===0||t.directedSize>0&&t.undirectedSize>0?"mixed":t.directedSize>0?"directed":"undirected"}});var rl=Fe((lw,yf)=>{function Ct(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Ct.prototype[Symbol.iterator]=function(){return this});Ct.of=function(){var e=arguments,t=e.length,n=0;return new Ct(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Ct.empty=function(){var e=new Ct(function(){return{done:!0}});return e};Ct.fromSequence=function(e){var t=0,n=e.length;return new Ct(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Ct.is=function(e){return e instanceof Ct?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};yf.exports=Ct});var Ki=Fe(Rt=>{var w1=Math.pow(2,8)-1,_1=Math.pow(2,16)-1,E1=Math.pow(2,32)-1,A1=Math.pow(2,7)-1,C1=Math.pow(2,15)-1,R1=Math.pow(2,31)-1;Rt.getPointerArray=function(e){var t=e-1;if(t<=w1)return Uint8Array;if(t<=_1)return Uint16Array;if(t<=E1)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};Rt.getSignedPointerArray=function(e){var t=e-1;return t<=A1?Int8Array:t<=C1?Int16Array:t<=R1?Int32Array:Float64Array};Rt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var L1={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};Rt.getMinimalRepresentation=
function(e,t){var n=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=t?t(e[s]):e[s],i=Rt.getNumberType(o),r=L1[i.name],r>a&&(a=r,n=i);return n};Rt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};Rt.concat=function(){var e=0,t,n,a;for(t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;var r=new arguments[0].constructor(e);for(t=0,n=0;t<a;t++)r.set(arguments[t],n),n+=arguments[t].length;return r};Rt.indices=function(e){for(var t=Rt.getPointerArray(e),n=new t(e),a=0;a<e;a++)n[a]=a;return n}});var bf=Fe((uw,vf)=>{var il=rl(),D1=Ki().getPointerArray;function Be(e,t){arguments.length<2&&(t=e,e=Array);var n=D1(t);this.size=0,this.length=t,this.dense=new n(t),this.sparse=new n(t),this.vals=new e(t)}Be.prototype.clear=function(){this.size=0};Be.prototype.has=function(e){var t=this.sparse[e];return t<this.size&&this.dense[t]===e};Be.prototype.get=function(e){var t=this.sparse[e];if(t<this.size&&this.dense[t]===e)return this.vals[t]};Be.prototype.set=function(e,t){var n=this.sparse[e];return n<this.size&&this.dense[n]===e?(this.vals[n]=t,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=t,this.size++,this)};Be.prototype.delete=function(e){var t=this.sparse[e];return t>=this.size||this.dense[t]!==e?!1:(t=this.dense[this.size-1],this.dense[this.sparse[e]]=t,this.
sparse[t]=this.sparse[e],this.size--,!0)};Be.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=0;n<this.size;n++)e.call(t,this.vals[n],this.dense[n])};Be.prototype.keys=function(){var e=this.size,t=this.dense,n=0;return new il(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Be.prototype.values=function(){var e=this.size,t=this.vals,n=0;return new il(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Be.prototype.entries=function(){var e=this.size,t=this.dense,n=this.vals,a=0;return new il(function(){if(a<e){var r=[t[a],n[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(Be.prototype[Symbol.iterator]=Be.prototype.entries);Be.prototype.inspect=function(){for(var e=new Map,t=0;t<this.size;t++)e.set(this.dense[t],this.vals[t]);
return Object.defineProperty(e,"constructor",{value:Be,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Be.prototype[Symbol.for("nodejs.util.inspect.custom")]=Be.prototype.inspect);vf.exports=Be});var Sf=Fe((dw,xf)=>{var M1=rl(),P1=Ki().getPointerArray;function et(e){var t=P1(e);this.start=0,this.size=0,this.capacity=e,this.dense=new t(e),this.sparse=new t(e)}et.prototype.clear=function(){this.start=0,this.size=0};et.prototype.has=function(e){if(this.size===0)return!1;var t=this.sparse[e],n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;return n&&this.dense[t]===e};et.prototype.enqueue=function(e){var t=this.sparse[e];if(this.size!==0){var n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;if(n&&this.dense[t]===e)return this}return t=(this.start+this.size)%this.capacity,this.dense[t]=e,this.sparse[e]=t,this.size++,this};et.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.
size--,this.start++,this.start===this.capacity&&(this.start=0);var t=this.dense[e];return this.sparse[t]=this.capacity,t}};et.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(t,this.dense[r],i,this),r++,i++,r===n&&(r=0)};et.prototype.values=function(){var e=this.dense,t=this.capacity,n=this.size,a=this.start,r=0;return new M1(function(){if(r>=n)return{done:!0};var i=e[a];return a++,r++,a===t&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(et.prototype[Symbol.iterator]=et.prototype.values);et.prototype.inspect=function(){var e=[];return this.forEach(function(t){e.push(t)}),Object.defineProperty(e,"constructor",{value:et,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(et.prototype[Symbol.for("nodejs.u\
til.inspect.custom")]=et.prototype.inspect);xf.exports=et});var _f=Fe((hw,wf)=>{function Tf(e){return function(t){return typeof t!="number"&&(t=t.length),Math.floor(e()*t)}}var kf=Tf(Math.random);kf.createRandomIndex=Tf;wf.exports=kf});var Lf=Fe(ol=>{var rn=Ki(),Ef=al(),Af=Qs().createEdgeWeightGetter,Cf=Symbol.for("nodejs.util.inspect.custom"),Rf={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Ee(e,t){t=Ef(t,Rf);var n=t.resolution,a=Af(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=rn.getPointerArray(r),o=rn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:rn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);
var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.undirectedDegreeWithoutSelfLoops(p),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.totalWeights[m]+=c*2,f.loops[m]=c*2;else{f.totalWeights[m]+=c,f.totalWeights[y]+=c;var T=--f.starts[m],S=--f.starts[y];f.neighborhood[T]=y,f.neighborhood[S]=m,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ee.prototype.isolate=function(e,t){var n=this.belongings[e];if(this.counts[n]===1)return n;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[n]-=t+r,this.totalWeights[a]+=t+r,this.belongings[e]=a,this.counts[n]--,
this.counts[a]++,a};Ee.prototype.move=function(e,t,n){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=t+r,this.totalWeights[n]+=t+r,this.belongings[e]=n;var i=this.counts[a]--===1;this.counts[n]++,i&&(this.unused[this.U++]=a)};Ee.prototype.computeNodeDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Ee.prototype.expensiveIsolate=function(e){var t=this.computeNodeDegree(e);return this.isolate(e,t)};Ee.prototype.expensiveMove=function(e,t){var n=this.computeNodeDegree(e);this.move(e,n,t)};Ee.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},
a++),this.belongings[i]=t[u];var g,m;if(this.keepDendrogram){for(g=this.dendrogram[this.level],m=new(rn.getPointerArray(a))(n),i=0;i<n;i++)m[i]=this.belongings[g[i]];this.dendrogram.push(m)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],f=e[u],p=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in p||(p[d]=0),p[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],p=f.adj,u=+u,this.totalWeights[u]=f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in p)this.neighborhood[c]=+d,this.weights[c]=p[d],r++,c++}return this.starts[a]=r,
this.E=r,this.U=0,this.level++,t};Ee.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.starts[n+1];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-Math.pow(this.totalWeights[n]/o,2)*this.resolution;return i};Ee.prototype.delta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-i*t*this.resolution/(2*r*r)};Ee.prototype.deltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-(i-t)*t*this.resolution/(2*r*r)};Ee.prototype.fastDelta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*i*this.resolution/
(2*r)};Ee.prototype.fastDeltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*(i-t)*this.resolution/(2*r)};Ee.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ee.prototype.project=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Ee.prototype.collect=function(e){arguments.length<1&&(e=this.level);var t={},n=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)t[this.nodes[a]]=n[a];return t};Ee.prototype.assign=function(e,t){arguments.length<2&&(t=this.level);var n=this.keepDendrogram?this.dendrogram[t]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)this.graph.
setNodeAttribute(this.nodes[a],e,n[a])};Ee.prototype[Cf]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ee,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","loops","belongings","totalWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function De(e,t){t=Ef(t,Rf);var n=t.resolution,a=Af(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=rn.getPointerArray(r),o=rn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:rn.getPointerArray(
e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(p){f.nodes[u]=p,l[p]=u,d+=e.outDegreeWithoutSelfLoops(p),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(p),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(p,g,m,y,v,b,x){if(c=a(p,g,m,y,v,b,x),m=l[m],y=l[y],f.M+=c,m===y)f.loops[m]+=c,f.totalInWeights[m]+=c,
f.totalOutWeights[m]+=c;else{f.totalOutWeights[m]+=c,f.totalInWeights[y]+=c;var T=--f.starts[m],S=--f.offsets[y];f.neighborhood[T]=y,f.neighborhood[S]=m,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}De.prototype.bounds=Ee.prototype.bounds;De.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};De.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};De.prototype.project=Ee.prototype.project;De.prototype.projectIn=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};De.prototype.projectOut=function(){var e=this,
t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),t};De.prototype.isolate=function(e,t,n){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=t+i,this.totalInWeights[r]+=t+i,this.totalOutWeights[a]-=n+i,this.totalOutWeights[r]+=n+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};De.prototype.move=function(e,t,n,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=t+i,this.totalInWeights[a]+=t+i,this.totalOutWeights[r]-=n+i,this.totalOutWeights[a]+=n+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};De.prototype.computeNodeInDegree=function(e){
var t,n,a,r=0;for(t=this.offsets[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};De.prototype.computeNodeOutDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.offsets[e];t<n;t++)a=this.weights[t],r+=a;return r};De.prototype.expensiveMove=function(e,t){var n=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,n,a,t)};De.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,f,p,g,m,y,v;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(rn.getPointerArray(a))(n),i=0;i<
n;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],p=this.offsets[i],f=e[u],y=f.inAdj,v=f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],g=o<p,m=g?v:y,u===d){g&&(f.internalWeights+=this.weights[o]);continue}d in m||(m[d]=0),m[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],y=f.inAdj,v=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],r++,c++;this.offsets[u]=c;for(d in y)this.neighborhood[c]=
+d,this.weights[c]=y[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};De.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.offsets[n];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-this.totalInWeights[n]*this.totalOutWeights[n]/Math.pow(o,2)*this.resolution;return i};De.prototype.delta=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*o+t*s)*this.resolution/(i*i)};De.prototype.deltaWithOwnCommunity=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=
l,a/i-(n*(o-t)+t*(s-n))*this.resolution/(i*i)};De.prototype.collect=Ee.prototype.collect;De.prototype.assign=Ee.prototype.assign;De.prototype[Cf]=function(){var e={};Object.defineProperty(e,"constructor",{value:De,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};ol.UndirectedLouvainIndex=Ee;ol.DirectedLouvainIndex=De});var zf=Fe((gw,Ff)=>{var I1=al(),N1=Sn(),F1=mf(),Df=bf(),Mf=Sf(),Pf=_f().createRandomIndex,If=Lf(),z1=If.UndirectedLouvainIndex,G1=If.DirectedLouvainIndex,Nf={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function Xi(e,t,n){var a=e.get(t);typeof a>"u"&&(a=0),a+=n,e.set(t,a)}var O1=1e-10;function Yi(e,t,n,a,r){return Math.abs(a-r)<O1?e===t?!1:n>e:a>r}function B1(e,t,n){var a=new z1(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Pf(n.rng),i=!0,o=!0,s,l,c=new Df(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,T,S,k,_,E,w,C=0,P=0,A=[],D,R;for(n.fastLocalMoves&&(u=new Mf(a.C));i;){if(x=a.C,i=!1,o=!0,n.fastLocalMoves){for(R=0,m=n.randomWalk?r(x):0,y=0;y<x;y++,m++)v=m%x,u.enqueue(v);for(;u.size!==0;){for(v=
u.dequeue(),P++,T=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],T+=p,Xi(c,l,p);for(_=a.fastDeltaWithOwnCommunity(v,T,c.get(s)||0,s),k=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,w=a.fastDelta(v,T,S,l),E=Yi(k,s,l,w,_),E&&(_=w,k=l));if(_<0){if(k=a.isolate(v,T),k===s)continue}else{if(k===s)continue;a.move(v,T,k)}for(i=!0,R++,d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],l=a.belongings[b],l!==k&&u.enqueue(b)}A.push(R)}else for(D=[],A.push(D);o;){for(o=!1,R=0,m=n.randomWalk?r(x):0,y=0;y<x;y++,m++){for(v=m%x,P++,T=0,c.clear(),s=a.belongings[v],d=a.starts[v],f=a.starts[v+1];d<f;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],T+=p,Xi(c,l,p);for(_=a.fastDeltaWithOwnCommunity(v,T,c.get(s)||0,s),
k=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,w=a.fastDelta(v,T,S,l),E=Yi(k,s,l,w,_),E&&(_=w,k=l));if(_<0){if(k=a.isolate(v,T),k===s)continue}else{if(k===s)continue;a.move(v,T,k)}o=!0,R++}D.push(R),i=o||i}i&&a.zoomOut()}var I={index:a,deltaComputations:C,nodesVisited:P,moves:A};return I}function W1(e,t,n){var a=new G1(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Pf(n.rng),i=!0,o=!0,s,l,c=new Df(Float64Array,a.C),u,d,f,p,g,m,y,v,b,x,T,S,k,_,E,w,C,P,A,D=0,R=0,I=[],O,F;for(n.fastLocalMoves&&(u=new Mf(a.C));i;){if(S=a.C,i=!1,o=!0,n.fastLocalMoves){for(F=0,v=n.randomWalk?r(S):0,b=0;b<S;b++,v++)x=v%S,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),R++,k=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,T=a.neighborhood[d],
m=a.weights[d],l=a.belongings[T],g?_+=m:k+=m,Xi(c,l,m);for(C=a.deltaWithOwnCommunity(x,k,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(x,k,_,E,l),P=Yi(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,k,_),w===s)continue}else{if(w===s)continue;a.move(x,k,_,w)}for(i=!0,F++,d=a.starts[x],f=a.starts[x+1];d<f;d++)T=a.neighborhood[d],l=a.belongings[T],l!==w&&u.enqueue(T)}I.push(F)}else for(O=[],I.push(O);o;){for(o=!1,F=0,v=n.randomWalk?r(S):0,b=0;b<S;b++,v++){for(x=v%S,R++,k=0,_=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],p=a.offsets[x];d<f;d++)g=d<p,T=a.neighborhood[d],m=a.weights[d],l=a.belongings[T],g?_+=m:k+=m,Xi(c,l,m);for(C=a.deltaWithOwnCommunity(x,k,_,c.get(s)||0,s),w=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(E=c.vals[y],D++,A=a.delta(
x,k,_,E,l),P=Yi(w,s,l,A,C),P&&(C=A,w=l));if(C<0){if(w=a.isolate(x,k,_),w===s)continue}else{if(w===s)continue;a.move(x,k,_,w)}o=!0,F++}O.push(F),i=o||i}i&&a.zoomOut()}var z={index:a,deltaComputations:D,nodesVisited:R,moves:I};return z}function sl(e,t,n,a){if(!N1(n))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=F1(n);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=I1(a,Nf);var i=0;if(n.size===0){if(e){n.forEachNode(function(d){n.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return n.forEachNode(function(d){o[d]=i++}),t?{communities:o,count:n.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?B1:W1,l=s(t,n,a),c=l.index;if(!t){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Zi=sl.bind(null,!1,!1);Zi.assign=sl.bind(null,!0,!1);Zi.detailed=sl.bind(null,!1,!0);Zi.defaults=Nf;Ff.exports=Zi});var Qc=qe(qt(),1);function py(){let e=arguments[0];for(let t=1,n=arguments.length;t<n;t++)if(arguments[t])for(let a in arguments[t])e[a]=arguments[t][a];return e}var Me=py;typeof Object.assign=="function"&&(Me=Object.assign);function it(e,t,n,a){let r=e._nodes.get(t),i=null;return r&&(a==="mixed"?i=r.out&&r.out[n]||r.undirected&&r.undirected[n]:a==="directed"?i=r.out&&r.out[n]:i=r.undirected&&r.undirected[n]),i}function Ne(e){return typeof e=="object"&&e!==null}function eu(e){let t;for(t in e)return!1;return!0}function rt(e,t,n){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:n})}function mt(e,t,n){let a={enumerable:!0,configurable:!0};typeof n=="function"?a.get=n:(a.value=n,a.writable=!1),Object.defineProperty(e,t,a)}function Yc(e){return!(!Ne(e)||e.attributes&&
!Array.isArray(e.attributes))}function my(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Ft(){let e=arguments,t=null,n=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(t===null){if(n++,n>=e.length)return{done:!0};t=e[n][Symbol.iterator]()}if(a=t.next(),a.done){t=null;continue}break}while(!0);return a}}}function Kn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Ra=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},q=class e extends Ra{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},j=class e extends Ra{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace==
"function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ee=class e extends Ra{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function tu(e,t){this.key=e,this.attributes=t,this.clear()}tu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function nu(e,t){this.key=e,this.attributes=t,this.clear()}nu.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function au(e,t){this.key=e,this.attributes=t,this.clear()}au.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Xn(e,t,n,a,r){
this.key=t,this.attributes=r,this.undirected=e,this.source=n,this.target=a}Xn.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let n=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&n===a)&&(this.target[t][n]=this)};Xn.prototype.attachMulti=function(){let e="out",t="in",n=this.source.key,a=this.target.key;this.undirected&&(e=t="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&n===a||(this.target[t][n]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[t][n]=this};Xn.prototype.detach=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),delete this.source[n][t],delete this.target[a][e]};Xn.prototype.detachMulti=function(){let e=this.source.
key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[n][t],delete this.target[a][e]):(this.next.previous=void 0,this.source[n][t]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var ru=0,iu=1,yy=2,ou=3;function zt(e,t,n,a,r,i,o){let s,l,c,u;if(a=""+a,n===ru){if(s=e._nodes.get(a),!s)throw new j(`Graph.${t}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(n===ou){if(r=""+r,l=e._edges.get(r),!l)throw new j(`Graph.${t}: could not find the "${r}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new j(`Graph.${t}: the "${a}" node is not attached to the "${r}" edg\
e (${d}, ${f}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`);n===iu?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function vy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return o.attributes[s]}}function by(e,t,n){e.prototype[t]=function(a,r){let[i]=zt(this,t,n,a,r);return i.attributes}}function xy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return o.attributes.hasOwnProperty(s)}}function Sy(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=zt(this,t,n,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Ty(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=zt(this,t,n,a,r,i,o);if(typeof c!="function")
throw new q(`Graph.${t}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function ky(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function wy(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(!Ne(s))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function _y(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(!Ne(s))throw new q(`Graph.${t}: provided attr\
ibutes are not a plain object.`);return Me(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Ey(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=zt(this,t,n,a,r,i);if(typeof s!="function")throw new q(`Graph.${t}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Ay=[{name:e=>`get${e}Attribute`,attacher:vy},{name:e=>`get${e}Attributes`,attacher:by},{name:e=>`has${e}Attribute`,attacher:xy},{name:e=>`set${e}Attribute`,attacher:Sy},{name:e=>`update${e}Attribute`,attacher:Ty},{name:e=>`remove${e}Attribute`,attacher:ky},{name:e=>`replace${e}Attributes`,attacher:wy},{name:e=>`merge${e}Attributes`,attacher:_y},{
name:e=>`update${e}Attributes`,attacher:Ey}];function Cy(e){Ay.forEach(function({name:t,attacher:n}){n(e,t("Node"),ru),n(e,t("Source"),iu),n(e,t("Target"),yy),n(e,t("Opposite"),ou)})}function Ry(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method wi\
th only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function Ly(e,t,n){e.prototype[t]=function(a){let r;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=it(this,i,o,n),!r)throw new j(`Graph.${t}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(n!==
"mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function Dy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find\
 an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function My(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+
r;if(r=arguments[2],i=arguments[3],o=it(this,s,l,n),!o)throw new j(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Py(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`G\
raph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=it(this,s,l,n),!o)throw new j(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${t}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.
attributes,name:r}),this}}function Iy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Ny(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this meth\
od with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!Ne(r))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Fy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one yo\
u want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!Ne(r))throw new q(`Graph.${t}: provided attributes are not a plain object.`);return Me(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function zy(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: ca\
nnot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=it(this,o,s,n),!i)throw new j(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${t}: provided updater is not a function.`);return i.
attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Gy=[{name:e=>`get${e}Attribute`,attacher:Ry},{name:e=>`get${e}Attributes`,attacher:Ly},{name:e=>`has${e}Attribute`,attacher:Dy},{name:e=>`set${e}Attribute`,attacher:My},{name:e=>`update${e}Attribute`,attacher:Py},{name:e=>`remove${e}Attribute`,attacher:Iy},{name:e=>`replace${e}Attributes`,attacher:Ny},{name:e=>`merge${e}Attributes`,attacher:Fy},{name:e=>`update${e}Attributes`,attacher:zy}];function Oy(e){Gy.forEach(function({name:t,attacher:n}){n(e,t("Edge"),"mixed"),n(e,t("DirectedEdge"),"directed"),n(e,t("UndirectedEdge"),"undirected")})}var By=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},
{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Wy(e,t,n,a){let r=!1;for(let i in t){if(i===a)continue;let o=t[i];if(r=n(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function $y(e,t,n,a){let r,i,o,s=!1;for(let l in t)if(l!==a){r=t[l];do{if(i=r.source,o=r.target,s=n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function $o(e,t){let n=Object.keys(e),a=n.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=n[i++];if(o===t){r=void 0;continue}r=e[o]}while(!r);
return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function Uy(e,t,n,a){let r=t[n];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function Hy(e,t,n,a){let r=t[n];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function Uo(e,t){let n=e[t];if(n.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!n)return{done:!0};let r={edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,
targetAttributes:n.target.attributes,undirected:n.undirected};return n=n.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected}})}}}function jy(e,t){if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let n=t==="undirected"?e.undirectedSize:e.directedSize,a=new Array(n),r=t==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function su(e,t,n,a){if(t.size===0)return;let r=n!=="mixed"&&n!==t.type,i=n==="undirected",o,s,l=!1,c=t._edges.values();for(;o=
c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:f,target:p}=s;if(l=a(u,d,f.key,p.key,f.attributes,p.attributes,s.undirected),e&&l)return u}}function Vy(e,t){if(e.size===0)return Kn();let n=t!=="mixed"&&t!==e.type,a=t==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(n&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function Ho(e,t,n,a,r,i){let o=t?$y:Wy,s;if(n!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||n!=="directed"&&(s=o(e,
r.undirected,i),e&&s))return s}function qy(e,t,n,a){let r=[];return Ho(!1,e,t,n,a,function(i){r.push(i)}),r}function Ky(e,t,n){let a=Kn();return e!=="undirected"&&(t!=="out"&&typeof n.in<"u"&&(a=Ft(a,$o(n.in))),t!=="in"&&typeof n.out<"u"&&(a=Ft(a,$o(n.out,t?void 0:n.key)))),e!=="directed"&&typeof n.undirected<"u"&&(a=Ft(a,$o(n.undirected))),a}function jo(e,t,n,a,r,i,o){let s=n?Hy:Uy,l;if(t!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||t!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function Xy(e,t,n,a,r){let i=[];return jo(!1,e,t,n,a,r,function(o){i.push(o)}),i}function Yy(e,t,n,a){let r=Kn();return e!=="undirected"&&(typeof n.in<"u"&&t!=="out"&&a in n.in&&(r=Ft(r,Uo(
n.in,a))),typeof n.out<"u"&&t!=="in"&&a in n.out&&(t||n.key!==a)&&(r=Ft(r,Uo(n.out,a)))),e!=="directed"&&typeof n.undirected<"u"&&a in n.undirected&&(r=Ft(r,Uo(n.undirected,a))),r}function Zy(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return jy(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new j(`Graph.${n}: could not find the "${i}" node in the graph.`);return qy(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new j(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new j(`Graph.${n}:  could not find the "${o}" target node in the gra\
ph.`);return Xy(a,this.multi,r,s,o)}throw new q(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Jy(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,su(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);return Ho(!1,this.multi,a==="mixed"?this.type:a,r,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new j(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new j(`Graph.${i}:  could not find the "${u}" targe\
t node in the graph.`);return jo(!1,a,this.multi,r,f,u,d)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(f);let p=0;c.push((g,m,y,v,b,x,T)=>{d[p++]=u(g,m,y,v,b,x,T)})}else d=[],c.push((f,p,g,m,y,v,b)=>{d.push(u(f,p,g,m,y,v,b))});return this[i].apply(this,c),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,p,g,m,y,v,b)=>{u(f,p,g,m,y,v,b)&&d.push(f)}),this[i].apply(this,c),d};let l="reduce"+n[0].toUpperCase()+
n.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let f=d;return c.push((p,g,m,y,v,b,x)=>{f=u(f,p,g,m,y,v,b,x)}),this[i].apply(this,c),f}}function Qy(e,t){let{name:n,type:a,direction:r}=t,i="find"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=
function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,su(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${l}" node in the graph.`);return Ho(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new j(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new j(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return jo(!0,a,this.multi,r,d,c,u)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[o]=function(){let l=Array.
prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>c(d,f,p,g,m,y,v)),!!this[i].apply(this,l)};let s="every"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,p,g,m,y,v)=>!c(d,f,p,g,m,y,v)),!this[i].apply(this,l)}}function ev(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Kn();if(!arguments.length)return Vy(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}: could not find the "${o}" node in the graph.`);return Ky(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${i}:  could not find the "${o}" so\
urce node in the graph.`);if(!this._nodes.has(s))throw new j(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Yy(a,r,l,s)}throw new q(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function tv(e){By.forEach(t=>{Zy(e,t),Jy(e,t),Qy(e,t),ev(e,t)})}var nv=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function jr(){this.A=null,this.B=null}jr.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};jr.prototype.has=function(e){
return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function Aa(e,t,n,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===n?l:s;if(t&&t.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function Vo(e,t,n,a,r){if(t!=="mixed"){if(t==="undirected")return Aa(e,null,a,a.undirected,r);if(typeof n=="string")return Aa(e,null,a,a[n],r)}let i=new jr,o;if(t!=="undirected"){if(n!=="out"){if(o=Aa(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(n!=="in"){if(o=Aa(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(t!=="directed"&&(o=Aa(e,i,a,a.undirected,r),e&&o))return o}function av(e,t,n){if(e!=="mixed"){if(e==="undirected")return Object.keys(n.undirected);if(typeof t=="string")return Object.keys(n[t])}let a=[];return Vo(!1,e,t,n,function(r){a.push(r)}),a}function Ca(e,t,n){
let a=Object.keys(n),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(n),{done:!0};let s=n[a[i++]],l=s.source,c=s.target;if(o=l===t?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function rv(e,t,n){if(e!=="mixed"){if(e==="undirected")return Ca(null,n,n.undirected);if(typeof t=="string")return Ca(null,n,n[t])}let a=Kn(),r=new jr;return e!=="undirected"&&(t!=="out"&&(a=Ft(a,Ca(r,n,n.in))),t!=="in"&&(a=Ft(a,Ca(r,n,n.out)))),e!=="directed"&&(a=Ft(a,Ca(r,n,n.undirected))),a}function iv(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new j(`Grap\
h.${n}: could not find the "${i}" node in the graph.`);return av(a==="mixed"?this.type:a,r,o)}}function ov(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${i}: could not find the "${c}" node in the graph.`);Vo(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(f,p)=>{d.push(u(f,p))}),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(f,p)=>{u(f,p)&&d.push(f)}),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new q(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[i](c,(p,g)=>{f=u(f,p,g)}),f}}function sv(e,t){let{name:n,type:a,direction:r}=t,i=n[0].toUpperCase()+n.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${o}: could not find the "${c}" node in the graph.`);return Vo(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(f,p)=>!u(f,p))}}function lv(e,t){let{name:n,type:a,direction:r}=t,i=n.
slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Kn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new j(`Graph.${i}: could not find the "${o}" node in the graph.`);return rv(a==="mixed"?this.type:a,r,s)}}function cv(e){nv.forEach(t=>{iv(e,t),ov(e,t),sv(e,t),lv(e,t)})}function Or(e,t,n,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,f,p;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&p)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(t&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),g=!0,p=r(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,
d.undirected),e&&p)return d;d=d.next}while(d)}}if(n&&!g&&(p=r(l.key,null,l.attributes,null,null,null,null),e&&p))return null}}function uv(e,t){let n={key:e};return eu(t.attributes)||(n.attributes=Me({},t.attributes)),n}function dv(e,t,n){let a={key:t,source:n.source.key,target:n.target.key};return eu(n.attributes)||(a.attributes=Me({},n.attributes)),e==="mixed"&&n.undirected&&(a.undirected=!0),a}function hv(e){if(!Ne(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function fv(e){
if(!Ne(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var gv=my(),pv=new Set(["directed","undirected","mixed"]),Zc=new Set(["domain","_events","_eventsCount","_maxListeners"]),mv=[{name:e=>`${e}Edge`,generateKey:!0},
{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],yv={allowSelfLoops:!0,multi:!1,type:"mixed"};function vv(e,t,n){if(n&&!Ne(n))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${n}"`);if(t=""+t,n=n||{},e._nodes.has(t))throw new ee(`Graph.addNode: the "${t}" node already exist in the graph.`);let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function Jc(e,t,n){let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function lu(e,t,n,a,r,i,o,s){if(!a&&e.type==="undir\
ected")throw new ee(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ne(s))throw new q(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new j(`Graph.${t}: source node "${i}" not found.`);if(!c)throw new j(`Graph.${t}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,
target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ee(`Graph.${t}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Xn(a,r,l,c,s);e._edges.set(r,d);let f=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function bv(e,t,n,a,r,i,o,s,l){if(!a&&
e.type==="undirected")throw new ee(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ne(s))throw new q(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to \
false.`);let u=e._nodes.get(i),d=e._nodes.get(o),f,p;if(!n&&(f=e._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==i))throw new ee(`Graph.${t}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);p=f}if(!p&&!e.multi&&u&&(p=a?u.undirected[o]:u.out[o]),p){let b=[p.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=p.attributes;p.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:p.key,attributes:p.attributes})}else Me(p.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:p.key,attributes:p.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let g={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=
""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);let m=!1,y=!1;u||(u=Jc(e,i,{}),m=!0,i===o&&(d=u,y=!0)),d||(d=Jc(e,o,{}),y=!0),f=new Xn(a,r,u,d,s),e._edges.set(r,f);let v=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,v&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,v&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,g.key=r,e.emit("edgeAdded",g),[r,!0,m,y]}function qn(e,t){e._edges.delete(t.key);let{source:n,target:a,attributes:r}=t,i=t.undirected,o=n===a;i?(n.undirectedDegree--,a.undirectedDegree--,o&&(n.undirectedLoops--,e._undirectedSelfLoopCount--)):(n.outDegree--,a.inDegree--,o&&(n.directedLoops--,e._directedSelfLoopCount--)),
e.multi?t.detachMulti():t.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:r,source:n.key,target:a.key,undirected:i})}var ge=class e extends Qc.EventEmitter{constructor(t){if(super(),t=Me({},yv,t),typeof t.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!pv.has(t.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let n=t.type==="mixed"?tu:t.type==="directed"?nu:au;rt(this,"NodeDataClass",n);let a="geid_"+gv()+"_",r=0,i=()=>{let o;do o=a+r++;while(this.
_edges.has(o));return o};rt(this,"_attributes",{}),rt(this,"_nodes",new Map),rt(this,"_edges",new Map),rt(this,"_directedSize",0),rt(this,"_undirectedSize",0),rt(this,"_directedSelfLoopCount",0),rt(this,"_undirectedSelfLoopCount",0),rt(this,"_edgeKeyGenerator",i),rt(this,"_options",t),Zc.forEach(o=>rt(this,o,this[o])),mt(this,"order",()=>this._nodes.size),mt(this,"size",()=>this._edges.size),mt(this,"directedSize",()=>this._directedSize),mt(this,"undirectedSize",()=>this._undirectedSize),mt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),mt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),mt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),mt(this,"multi",this._options.multi),mt(this,"type",this._options.type),mt(this,"allow\
SelfLoops",this._options.allowSelfLoops),mt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,n){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.out.hasOwnProperty(n):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,n){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(
a);return!!r&&r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.undirected.hasOwnProperty(n):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,n){if(arguments.length===1){let a=""+t;return this._edges.has(a)}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?typeof a.out<"u"&&a.out.hasOwnProperty(n)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(n):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,n){if(this.type==="un\
directed")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(t);if(!a)throw new j(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.directedEdge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||void 0;if(r)return r.key}undirectedEdge(t,n){if(this.type==="directed")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(t);if(!a)throw new j(`Graph.undire\
ctedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.undirectedEdge: could not find the "${n}" target node in the graph.`);let r=a.undirected&&a.undirected[n]||void 0;if(r)return r.key}edge(t,n){if(this.multi)throw new ee("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new j(`Graph.edge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||a.undirected&&a.undirected[n]||void 0;if(r)return r.key}areDirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(
`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in||n in a.out}areOutNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.out}areInNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in}areUndirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:n in a.undirected}areNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(
`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(n in a.in||n in a.out)||this.type!=="directed"&&n in a.undirected}areInboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.in||this.type!=="directed"&&n in a.undirected}areOutboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new j(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.out||this.type!=="directed"&&n in a.undirected}inDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type===
"undirected"?0:n.inDegree}outDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree}directedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree}undirectedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree}inboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="\
undirected"&&(a+=n.inDegree),a}outboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.outDegree),a}degree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.degree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree),a}inDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree-n.directedLoops}outDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)
throw new j(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree-n.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree-n.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree-n.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in \
the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree,r+=n.directedLoops),a-r}outboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.outDegree,r+=n.directedLoops),a-r}degreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree,r+=n.directedLoops*
2),a-r}source(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.source: could not find the "${t}" edge in the graph.`);return n.source.key}target(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.target: could not find the "${t}" edge in the graph.`);return n.target.key}extremities(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.extremities: could not find the "${t}" edge in the graph.`);return[n.source.key,n.target.key]}opposite(t,n){t=""+t,n=""+n;let a=this._edges.get(n);if(!a)throw new j(`Graph.opposite: could not find the "${n}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(t===r)return i;if(t===i)return r;throw new j(`Graph.opposite: the "${t}" node is not attached to the "${n}" edge (${r}, ${i}).`)}hasExtremity(t,n){t=""+t,n=""+n;let a=this.
_edges.get(t);if(!a)throw new j(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return a.source.key===n||a.target.key===n}isUndirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return n.undirected}isDirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!n.undirected}isSelfLoop(t){t=""+t;let n=this._edges.get(t);if(!n)throw new j(`Graph.isSelfLoop: could not find the "${t}" edge in the graph.`);return n.source===n.target}addNode(t,n){return vv(this,t,n).key}mergeNode(t,n){if(n&&!Ne(n))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${n}"`);t=""+t,n=n||{};let a=this._nodes.get(t);return a?
(n&&(Me(a.attributes,n),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:a.attributes,data:n})),[t,!1]):(a=new this.NodeDataClass(t,n),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:n}),[t,!0])}updateNode(t,n){if(n&&typeof n!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${n}"`);t=""+t;let a=this._nodes.get(t);if(a){if(n){let i=a.attributes;a.attributes=n(i),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:a.attributes})}return[t,!1]}let r=n?n({}):{};return a=new this.NodeDataClass(t,r),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:r}),[t,!0]}dropNode(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new j(`Graph.dropNode: could not find the "${t}" node in the graph.`);let a;if(this.
type!=="undirected"){for(let r in n.out){a=n.out[r];do qn(this,a),a=a.next;while(a)}for(let r in n.in){a=n.in[r];do qn(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in n.undirected){a=n.undirected[r];do qn(this,a),a=a.next;while(a)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:n.attributes})}dropEdge(t){let n;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(n=it(this,a,r,this.type),!n)throw new j(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(t=""+t,n=this._edges.get(t),!n)throw new j(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return qn(this,n),this}dropDirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge\
 by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,n=""+n;let a=it(this,t,n,"directed");if(!a)throw new j(`Graph.dropDirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return qn(this,a),this}dropUndirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropUndirectedEdge: cannot use a {source,target} combo when drop\
ping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=it(this,t,n,"undirected");if(!a)throw new j(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return qn(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let t=this._nodes.values(),n;for(;n=t.next(),n.done!==!0;)n.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,n){return this._attributes[t]=n,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,n){
if(typeof n!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[t];return this._attributes[t]=n(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!Ne(t))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!Ne(t))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return Me(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,
data:t}),this}updateAttributes(t){if(typeof t!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,n){if(typeof t!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(n&&!Yc(n))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=t(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:n||null})}updateEachEdgeAttributes(t,n){if(typeof t!="function")throw new q("Graph.updateEachEdgeAttributes: expec\
ting an updater function.");if(n&&!Yc(n))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:n||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");Or(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Or(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new q("Graph.forEachAssymetricA\
djacencyEntry: expecting a callback.");Or(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Or(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new q("Graph.forEachNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)}findNode(t){if(typeof t!="function")throw new q("Graph.findNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return r.key}mapNodes(t){if(typeof t!="function")throw new q("Graph.mapNode: expecting a callback.");let n=this._nodes.values(),a,r,i=new Array(this.
order),o=0;for(;a=n.next(),a.done!==!0;)r=a.value,i[o++]=t(r.key,r.attributes);return i}someNode(t){if(typeof t!="function")throw new q("Graph.someNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return!0;return!1}everyNode(t){if(typeof t!="function")throw new q("Graph.everyNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,!t(r.key,r.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new q("Graph.filterNodes: expecting a callback.");let n=this._nodes.values(),a,r,i=[];for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(t,n){if(typeof t!="function")throw new q("Graph.reduceNodes: expecting a call\
back.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=n,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=t(a,o.key,o.attributes);return a}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let n=t.next();if(n.done)return n;let a=n.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),n=0;this._nodes.forEach((r,i)=>{t[n++]=uv(i,r)});let a=new Array(this._edges.size);return n=0,this._edges.forEach((r,i)=>{a[n++]=dv(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.
allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:a}}import(t,n=!1){if(t instanceof e)return t.forEachNode((l,c)=>{n?this.mergeNode(l,c):this.addNode(l,c)}),t.forEachEdge((l,c,u,d,f,p,g)=>{n?g?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):g?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Ne(t))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!Ne(t.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");n?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let a,r,i,o,s;if(t.nodes){if(i=t.nodes,!Array.isArray(i))throw new q("Graph.import: invalid nodes. Expecting an array.");
for(a=0,r=i.length;a<r;a++){o=i[a],hv(o);let{key:l,attributes:c}=o;n?this.mergeNode(l,c):this.addNode(l,c)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=t.edges,!Array.isArray(i))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],fv(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,p;"key"in s?(p=n?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,p.call(this,s.key,c,u,d)):(p=n?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,p.call(this,c,u,d))}}return this}nullCopy(t){let n=new e(Me({},this._options,t));return n.replaceAttributes(Me({},this.getAttributes())),n}emptyCopy(t){let n=this.nullCopy(t);return this.
_nodes.forEach((a,r)=>{let i=Me({},a.attributes);a=new n.NodeDataClass(r,i),n._nodes.set(r,a)}),n}copy(t){if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new ee(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new ee("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new ee("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that do\
es not because this would mean losing information about the current graph.");let n=this.emptyCopy(t),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,lu(n,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Me({},i.attributes));return n}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let t={};this._nodes.forEach((i,o)=>{t[o]=i.attributes});let n={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,n[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Zc.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);
return r.attributes=this._attributes,r.nodes=t,r.edges=n,rt(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ge.prototype[Symbol.for("nodejs.util.inspect.custom")]=ge.prototype.inspect);mv.forEach(e=>{["add","merge","update"].forEach(t=>{let n=e.name(t),a=t==="add"?lu:bv;e.generateKey?ge.prototype[n]=function(r,i,o){return a(this,n,!0,(e.type||this.type)==="undirected",null,r,i,o,t==="update")}:ge.prototype[n]=function(r,i,o,s){return a(this,n,!1,(e.type||this.type)==="undirected",r,i,o,s,t==="update")}})});Cy(ge);Oy(ge);tv(ge);cv(ge);var Br=class extends ge{constructor(t){let n=Me({type:"directed"},t);if("multi"in n&&n.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="directed")throw new q('Directed\
Graph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Wr=class extends ge{constructor(t){let n=Me({type:"undirected"},t);if("multi"in n&&n.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},$r=class extends ge{constructor(t){let n=Me({multi:!0},t);if("multi"in n&&n.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(n)}},Ur=class extends ge{constructor(t){let n=Me({type:"directed",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simp\
le in given options!");if(n.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Hr=class extends ge{constructor(t){let n=Me({type:"undirected",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}};function Yn(e){e.from=function(t,n){let a=Me({},t.options,n),r=new e(a);return r.import(t),r}}Yn(ge);Yn(Br);Yn(Wr);Yn($r);Yn(Ur);Yn(Hr);ge.Graph=ge;ge.DirectedGraph=Br;ge.UndirectedGraph=Wr;ge.MultiGraph=$r;ge.MultiDirectedGraph=Ur;ge.MultiUndirectedGraph=Hr;ge.InvalidArgumentsGraphError=q;ge.NotFoundGraphError=
j;ge.UsageGraphError=ee;function qr(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Kr(e,t){if(e){if(typeof e=="string")return qr(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?qr(e,t):void 0}}function xv(e){if(Array.isArray(e))return e}function Sv(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=i.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw r}}
return s}}function Tv(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,t){return xv(e)||Sv(e,t)||Kr(e,t)||Tv()}function U(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=Kr(e))||t&&e&&typeof e.length=="number"){n&&(e=n);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function Ke(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Da(e,t,n){return e[0]=t,e[4]=typeof n=="number"?n:t,e}function qo(e,t){var n=Math.sin(t),a=Math.cos(t);return e[0]=a,e[1]=n,e[3]=-n,e[4]=a,e}function Ko(e,t,n){return e[6]=t,e[7]=n,e}function Gt(e,t){var n=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=t[0],f=t[1],p=t[2],g=t[3],m=t[4],y=t[5],v=t[6],b=t[7],x=t[8];return e[0]=d*n+f*i+p*l,e[1]=d*a+f*o+p*c,e[2]=d*r+f*s+p*u,e[3]=g*n+m*i+y*l,e[4]=g*a+m*o+y*c,e[5]=g*r+m*s+y*u,e[6]=v*n+b*i+x*l,e[7]=
v*a+b*o+x*c,e[8]=v*r+b*s+x*u,e}function Xr(e,t){var n=Math.cos(t),a=Math.sin(t);return{x:n*e.x+a*e.y,y:-a*e.x+n*e.y}}function yn(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=t.x,u=t.y;return{x:c*a+u*i+s*n,y:c*r+u*o+l*n}}function cu(e,t){var n=e.height/e.width,a=t.height/t.width;return n<1&&a>1||n>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/n,n))}function Ot(e,t,n,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=t.width,u=t.height,d=Ke(),f=Math.min(c,u)-2*a,p=cu(t,n);return r?(Gt(d,Ko(Ke(),s,l)),Gt(d,Da(Ke(),o)),Gt(d,qo(Ke(),i)),Gt(d,Da(Ke(),c/f/2/p,u/f/2/p))):(Gt(d,Da(Ke(),2*(f/c)*p,2*(f/u)*p)),Gt(d,qo(Ke(),-i)),Gt(d,Da(Ke(),1/o)),Gt(d,Ko(Ke(),-s,-l))),d}function Xo(e,t,n){var a=yn(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),
r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/n.width}function Yr(e,t,n,a,r){var i=Math.floor(t/r*a),o=Math.floor(e.drawingBufferHeight/r-n/r*a);return[i,o]}var Zn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"\
#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"\
#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",
wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},uu=new Int8Array(4),Vr=new Int32Array(uu.buffer,0,1),du=new Float32Array(uu.buffer,
0,1),kv=/^\s*rgba?\s*\(/,wv=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Ma(e){var t=0,n=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Zn)return Ma(Zn[i]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),n=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(kv.test(e)){var o=e.match(wv);o&&(t=+o[1],n=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:t,g:n,b:a,a:r}}function Pa(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=Ma(e),a=n.r,r=n.g,i=n.b,o=n.a;return t?[a/255*o,r/255*
o,i/255*o,o]:[a/255,r/255,i/255,o]}var Jn={};for(La in Zn)Jn[La]=Xe(Zn[La]),Jn[Zn[La]]=Jn[La];var La;function hu(e,t,n,a,r){return Vr[0]=a<<24|n<<16|t<<8|e,r&&(Vr[0]=Vr[0]&4278190079),du[0]}function Xe(e){if(e=e.toLowerCase(),typeof Jn[e]<"u")return Jn[e];var t=Ma(e),n=t.r,a=t.g,r=t.b,i=t.a;i=i*255|0;var o=hu(n,a,r,i,!0);return Jn[e]=o,o}function Bt(e,t){du[0]=Xe(e);var n=Vr[0];t&&(n=n|16777216);var a=n&255,r=n>>8&255,i=n>>16&255,o=n>>24&255;return[a,r,i,o]}function vn(e){var t=e>>>8&255,n=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|n<<8|t)>>>0}function Zr(e,t,n,a){return(n<<24|t<<16|e<<8|a)>>>0}function Yo(e,t,n,a,r,i){var o=Yr(e,n,a,r,i),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],
p=d[1],g=d[2],m=d[3];return[f,p,g,m]}function Zo(e){var t=Ma(e),n=t.r,a=t.g,r=t.b,i=t.a,o=(n/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function _v(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function pu(e){var t=_v(e,"string");return typeof t=="symbol"?t:t+""}function M(e,t,n){return(t=pu(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function fu(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function H(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?fu(Object(
n),!0).forEach(function(a){M(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):fu(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ie(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function gu(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,pu(a.key),a)}}function oe(e,t,n){return t&&gu(e.prototype,t),n&&gu(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function bn(e){return bn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},bn(e)}function mu(){try{var e=!Boolean.prototype.
valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(mu=function(){return!!e})()}function Ev(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Av(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ev(e)}function Se(e,t,n){return t=bn(t),Av(e,mu()?Reflect.construct(t,n||[],bn(e).constructor):t.apply(e,n))}function Jo(e,t){return Jo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Jo(e,t)}function Te(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{
value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Jo(e,t)}function Cv(e){if(Array.isArray(e))return qr(e)}function Rv(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Lv(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return Cv(e)||Rv(e)||Kr(e)||Lv()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},re(e)}function yt(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Kt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Ia(e){var t,n=WebGL2RenderingContext,a=n.UNSIGNED_BYTE,r=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!yt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Zo(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function Na(e,t){if(typeof e=="string"){var n=Pa(e).map(function(c){return c.toFixed(6)}),a=se(n,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Xt(e){var t=e?.color;if(t===void 0){var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}var a=Na(t,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function Fa(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function za(e){var t=e??{},n=t.segments,a=n===void 0?32:n,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Tu=qe(qt());function yu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function vu(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Ga={shapes:[Kt()],variables:{},layers:[Ia()],label:{},backdrop:{},labelAttachments:{}},Qn={paths:[Fa(),za()],extremities:[],variables:{},layers:[Xt()],defaultHead:"none",defaultTail:"none",label:{}},Jr=["nodes","topNodes"],Qr=["edges","topEdges"],ei=[].concat(Qr,Jr),bu={nodes:Ga,edges:Qn,depthLayers:Z(ei)};var Dv=function(t){return t},Mv=function(t){return t*t},Pv=function(t){return t*(2-t)},Iv=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},Nv=function(t){return t*t*t},Fv=function(t){return--t*t*t+1},zv=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},Gv=function(t){return t===0?0:Math.pow(2,10*(t-1))},Ov=function(t){return t===1?1:1-Math.pow(2,-10*t)},Bv=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},Qo={linear:Dv,quadraticIn:Mv,quadraticOut:Pv,quadraticInOut:Iv,cubicIn:Nv,cubicOut:Fv,cubicInOut:zv,exponentialIn:Gv,exponentialOut:Ov,exponentialInOut:Bv};function ti(e){return e?typeof e=="function"?e:Qo[e]:Qo.linear}function ts(e){return re(e)==="object"&&e!==null&&"attribute"in e}function ku(e){return typeof e=="function"}function wu(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function _u(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function Eu(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Wv={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},$v={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Uv={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Au(e){return H(H({},Wv),e)}function Cu(e){return H(H({},$v),e)}function ns(e){return H(H({},Uv),e)}var Hv={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"i\
sHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},jv={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var ai={nodes:H(H({},Hv),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:H(H({},jv),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Vv(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function qv(e){return"dict"in e}function ri(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(n){return t[n]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function Kv(e,t){var n=t[e.attribute];return n===void 0?e.defaultValue:n}function Xv(e,t,n){var a,r,i,o,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var p=ti(e.easing);f=p(f);
var g=(i=e.min)!==null&&i!==void 0?i:0,m=(o=e.max)!==null&&o!==void 0?o:1;return g+f*(m-g)}function Yv(e,t){var n=t[e.attribute];if(n===void 0)return e.defaultValue;var a=String(n);return a in e.dict?e.dict[a]:e.defaultValue}function Zv(e,t,n){return qv(e)?Yv(e,t):Vv(e)?Xv(e,t):Kv(e,t)}function Ru(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(n){return!!t[n]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function ni(e,t,n,a,r,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(wu(e)){var o=e.when(t,n,a,r)?e.then:e.else;return o===void 0?i:ni(o,t,n,a,r,i)}if(_u(e)){var s=ri(e.whenState,n)?e.then:e.else;return s===void 0?i:ni(s,t,n,a,r,i)}if(Eu(e)){var l=Ru(e.whenData,t)?e.then:
e.else;return l===void 0?i:ni(l,t,n,a,r,i)}if(ku(e)){var c=e(t,n,a,r);return c??i}if(ts(e)){var u=Zv(e,t);return u??i}return e}function vt(e){if(e==null)return"static";if(wu(e))return"graph-state";if(_u(e)){var t=vt(e.then),n=e.else!==void 0?vt(e.else):"static";return ot("item-state",ot(t,n))}if(Eu(e)){var a=vt(e.then),r=e.else!==void 0?vt(e.else):"static";return ot(a,r)}return ku(e)?"graph-state":(ts(e),"static")}function ot(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function as(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],n="static",a=null,r=null,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.
values(l);c<u.length;c++)for(var d=u[c],f=0,p=Object.values(d);f<p.length;f++){var g=p[f];n=ot(n,vt(g))}else if("matchState"in s&&"cases"in s){n=ot(n,"item-state");for(var m=s.cases,y=0,v=Object.values(m);y<v.length;y++)for(var b=v[y],x=0,T=Object.values(b);x<T.length;x++){var S=T[x];n=ot(n,vt(S))}}else if("when"in s&&"then"in s)n="graph-state";else if("whenState"in s){n=ot(n,"item-state");var k=s.then;if(k&&re(k)==="object")for(var _=0,E=Object.values(k);_<E.length;_++){var w=E[_];n=ot(n,vt(w))}var C=s.else;if(C&&re(C)==="object")for(var P=0,A=Object.values(C);P<A.length;P++){var D=A[P];n=ot(n,vt(D))}}else if("whenData"in s){var R=s.then;if(R&&re(R)==="object")for(var I=0,O=Object.values(R);I<O.length;I++){var F=O[I];n=ot(n,vt(F))}var z=s.else;if(z&&re(z)==="object")for(var G=0,$=Object.values(
z);G<$.length;G++){var K=$[G];n=ot(n,vt(K))}}else for(var V=0,ae=Object.entries(s);V<ae.length;V++){var J=se(ae[V],2),ne=J[0],pt=J[1];if(!is.has(ne)&&(n=ot(n,vt(pt)),(ne==="x"||ne==="y")&&ts(pt))){var He=pt.attribute;ne==="x"&&!a&&(a=He),ne==="y"&&!r&&(r=He)}}}}catch(Nt){i.e(Nt)}finally{i.f()}return{dependency:n,xAttribute:a,yAttribute:r}}var Wt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transpar\
ent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},rs={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},is=new Set(["when","whenState","whenData","then","else"]),xu=Object.keys(Wt),Jv=Object.values(Wt),Su=Object.keys(rs),Qv=Object.values(rs);function ea(e,t,n,a,r,i,o){for(var s in t){var l;if(!is.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=ni(t[s],n,a,r,i,c)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function Lu(e,t,n,a,r,i,o){var s=U(t),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in
c&&"cases"in c){var u,d=String((u=n[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&ea(e,f[d],n,a,r,i,o)}else if("matchState"in c&&"cases"in c){var p,g=String((p=a[c.matchState])!==null&&p!==void 0?p:""),m=c.cases;g in m&&ea(e,m[g],n,a,r,i,o)}else if("when"in c&&"then"in c){var y=c.when;if(!y(n,a,r,i))continue;ea(e,c.then,n,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!ri(c.whenState,a))continue;ea(e,c.then,n,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!Ru(c.whenData,n))continue;ea(e,c.then,n,a,r,i,o)}else ea(e,c,n,a,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function os(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=xu.length;l<c;l++)s[xu[l]]=Jv[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,p,g;return s.x=
(u=t.x)!==null&&u!==void 0?u:0,s.y=(d=t.y)!==null&&d!==void 0?d:0,o.size=(f=t.size)!==null&&f!==void 0?f:10,o.color=(p=t.color)!==null&&p!==void 0?p:"#666",o.label=(g=t.label)!==null&&g!==void 0?g:"",o}var m=Array.isArray(e)?e:[e];return Lu(s,m,t,n,a,r,Wt),o}function ss(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=Su.length;l<c;l++)s[Su[l]]=Qv[l];if(!e){var u,d,f;return o.size=(u=t.size)!==null&&u!==void 0?u:1,o.color=(d=t.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=t.label)!==null&&f!==void 0?f:"",o}var p=Array.isArray(e)?e:[e];return Lu(s,p,t,n,a,r,rs),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function eb(e,t,n){var a,r;if(e==null)return n;if(typeof e=="function")return(a=e(t))!==null&&a!==void 0?a:n;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(t),l=s?o.then:o.else;
return l===void 0?n:typeof l=="function"?(i=l(t))!==null&&i!==void 0?i:n:l??n}if(re(e)==="object"&&"whenState"in e){var c,u=e,d=ri(u.whenState,t),f=d?u.then:u.else;return f===void 0?n:typeof f=="function"?(c=f(t))!==null&&c!==void 0?c:n:f??n}return(r=e)!==null&&r!==void 0?r:n}function ls(e,t){var n={};if(!e)return n;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(t),l=s?o.then:o.else;l&&re(l)==="object"&&es(n,l,t)}else if("whenState"in o&&"then"in o){var c=ri(o.whenState,t),u=c?o.then:o.else;u&&re(u)==="object"&&es(n,u,t)}else es(n,o,t)}}catch(d){r.e(d)}finally{r.f()}return n}function es(e,t,n){for(var a=0,r=Object.entries(t);a<r.length;a++){var i=se(r[a],2),o=i[0],s=i[1];is.has(o)||(e[o]=eb(s,n))}}var ii=(function(e){
function t(){var n;return ie(this,t),n=Se(this,t),n.rawEmitter=n,n}return Te(t,e),oe(t)})(Tu.EventEmitter);var Du=bu;function cs(e,t){var n=t.size;if(n!==0){var a=e.length;e.length+=n;var r=0;t.forEach(function(i){e[a+r]=i,r++})}}function Mu(e){e=e||{};for(var t=0,n=arguments.length<=1?0:arguments.length-1;t<n;t++){var a=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];a&&Object.assign(e,a)}return e}function ta(e,t){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&t[n]!==e[n])return!0;return!1}function Pu(e,t){var n=e,a=t;for(var r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&n[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==n[i])return!1;return!0}function xn(e,t,n){n?e.add(t):e.delete(t)}var Nu=qe(Sn());var Fu={easing:"quadraticInOut",duration:150};function Yt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function us(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function oi(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function ds(e,t,n){var a=e[t];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(n<i.offset||n>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(n===i.offset)i.offset++,i.count--;else if(n===i.offset+i.count-1)i.count--;else{var o=n+1,s=i.offset+i.count-o;i.count=n-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function hs(e,t,n){if(!e[t]){e[t]=[{offset:n,count:1}];return}for(var a=e[t],r=a.length,i=0;i<a.length;i++)if(n<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===n,c=s&&n+1===s.offset;
l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:n,count:1})}function zu(e){if(!(0,Nu.default)(e))throw new Error("Sigma: invalid graph instance.")}function si(e){var t=se(e.x,2),n=t[0],a=t[1],r=se(e.y,2),i=r[0],o=r[1],s=Math.max(a-n,o-i),l=(a+n)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var li={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,
labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function ci(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,n=e.maxCameraRatio;if(typeof t=="number"&&typeof n=="number"&&n<t)throw new Error(
"Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Gu(e){return Mu({},li,e)}var tb=new Set(["italic","oblique"]),nb=new Set(["bold","bolder","lighter"]);function ui(e){for(var t="normal",n="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(tb.has(s))n=s,i=o+1;else if(nb.has(s)||/^\d{3}$/.test(s))t=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:t,style:n}}function na(e,t,n){var a=document.createElement(e);if(t)for(var r in t)a.style[r]=t[r];if(n)for(var i in n)a.setAttribute(i,n[i]);return a}function Oa(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var ju=qe(qt());function ab(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,n=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!n)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function mi(e){var t=0;return e.forEach(function(n){return t+=ab(n)}),t}function Vu(e,t,n){var a=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,r=t.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(r,n),t.compileShader(r);var i=t.getShaderParameter(r,t.COMPILE_STATUS);if(!i){var o=t.getShaderInfoLog(r);throw t.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(n))}return r}function vi(e,t){return Vu("VERTEX",e,t)}function bi(e,t){return Vu("FRAGMENT",e,t)}function xi(e,t){var n=e.createProgram();if(n===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=t.length;a<r;a++)e.attachShader(n,t[a]);e.linkProgram(n);var i=e.getProgramParameter(n,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error("loadProgram: error while linking the program: ".concat(o))}return n}function fs(e){var t=e.gl,n=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;t.deleteShader(r),t.deleteShader(i),t.deleteProgram(a),t.deleteBuffer(n)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var yi=new Map,qu=new Map,rb=0;function ys(e,t){var n,a=(n=e.variables)===null||n===void 0||(n=n[t.source||
t.name.replace(/^a_/,"")])===null||n===void 0?void 0:n.default,r=typeof a=="number"?a:typeof t.defaultValue=="number"?t.defaultValue:0;return le(r)}function Ha(e,t,n){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[t,n].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),Z(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function ib(e){var t,n=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(o){
var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(ys(e,o))}),i=[].concat(Z(a),Z(r));return i.length>0&&(n+="#"+i.join("#")),n}function Ku(e){var t=ib(e);if(!yi.has(t)){var n={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(n[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}yi.set(t,{shape:e,uniformValues:n,slug:t}),qu.set(t,rb++)}return t}function ra(e){var t;return(t=qu.get(e))!==null&&t!==void 0?t:-1}function Xu(e){var t=[],n=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(n.has("rotate2D")?l=l.replace(r,""):n.add("rotate2D")),t.push(l)}}}catch(c){i.e(c)}finally{i.f()}return t.join(`
`)}function Yu(){return Xu(Array.from(yi.values()).map(function(e){return e.shape}))}function Zu(e){var t=Array.from(yi.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var n=t.map(function(a,r){var i=se(a,2),o=i[0],s=i[1].shape,l=Ha(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):ys(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return length(uv) - size;
  }
}
`)}function Si(e){return Xu(e)}function ia(e){return Z(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function Ju(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var n=function(d){return Ha(d,"uv","size")},a=function(d){var f,p;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((p=d.inradiusFactor)!==null&&p!==void 0?p:1)};if(e.length===1){var r=e[0];return`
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
`)}var kn={right:0,left:1,above:2,below:3,over:4},wn=5,Ti=3,vs=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,oa=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,bs=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Qu=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,ed=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,td=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,nd=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,xs=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,ki=2,wt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(ki,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Qt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(ki,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),ad=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(ki,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),_n=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function rd(e,t){var n=function(o){return Ha(o,"uv","size")};if(e.length===1)return{code:Ou(n(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(t?t[o]:o,": return ").concat(n(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(n(e[0]),`;
  }
}
int g_shapeId;
`).concat(Ou("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function Ou(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function ob(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=bn(e))!==null;);return e}function gs(){return gs=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,n){var a=ob(e,t);if(a){var r=Object.getOwnPropertyDescriptor(a,t);return r.get?r.get.call(arguments.length<3?e:n):r.value}},gs.apply(null,arguments)}function Pe(e,t,n,a){var r=gs(bn(1&a?e.prototype:e),t,n);return 2&a&&typeof r=="function"?function(i){return r.apply(n,i)}:r}var sb=1024,lb=1.5,id=-1,ja=(function(){function e(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:sb;ie(this,e),M(this,"texture",null),M(this,"dirty",!1),M(this,"dirtyRangeStart",1/0),M(this,"dirtyRangeEnd",-1),M(this,"indexMap",new Map),M(this,"freeIndices",[]),M(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),
this.TEXELS_PER_ITEM=n,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(n){var a=n*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"createTexture",value:function(){var n=this.gl;this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.textureWidth,this.textureHeight,0,n.RGBA,n.FLOAT,this.data),n.texParameteri(
n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null)}},{key:"resize",value:function(n){if(!(n<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(n*lb)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(n){var a=this.indexMap.get(n);if(a!==void 0)return a;var r;return this.freeIndices.
length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(n,r),r}},{key:"free",value:function(n){var a=this.indexMap.get(n);if(a!==void 0){this.indexMap.delete(n),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(n){var a;return(a=this.indexMap.get(n))!==null&&a!==void 0?a:-1}},{key:"has",value:function(n){return this.indexMap.has(n)}},{key:"markDirty",value:function(n){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,n),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,n+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var n=this.gl,a=this.textureWidth;n.activeTexture(n.TEXTURE0),n.bindTexture(n.
TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),f=Math.min(i,u);if(d<f){var p=d-c,g=f-d,m=this.data.subarray(d*4,f*4);n.texSubImage2D(n.TEXTURE_2D,0,p,l,g,1,n.RGBA,n.FLOAT,m)}}n.bindTexture(n.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){
return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function st(e){
var t={},n={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in t||(t[u]=a,n[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:t,specs:n}}var wi=(function(e){function t(n,a,r){var i;return ie(this,t),i=Se(this,t,[n,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return Te(t,e),oe(t,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&
this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(ja);function _i(e,t,n){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=t.offsets[u];if(d!==void 0){var f=n?.get(i);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(p){s.e(p)}finally{s.f()}}return a}function Ei(e,t,n,a,r,i){n.fill(0);for(var o=0,s=e.length;o<s;o++){
var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,p=Bt(f),g=se(p,4),m=g[0],y=g[1],v=g[2],b=g[3];n[c]=m/255,n[c+1]=y/255,n[c+2]=v/255,n[c+3]=b/255}else if(l.size===1)n[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var T=0;T<l.size;T++){var S;n[c+T]=(S=x[T])!==null&&S!==void 0?S:0}}}}var di=["r","g","b","a"];function aa(e,t){var n=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(n);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,c=t.textureWidthUniform,u=t.textureSamplerUniform,
d=t.outputPrefix,f=d===void 0?"v_":d,p=[];p.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),p.push("");for(var g=0;g<r;g++)p.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(c,");")),p.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(g,", 0);"));p.push("");for(var m=[],y=function(){var T=b[v],S=a[T],k=n[T],_=Math.floor(k/4),E=k%4,w="".concat(s,"Texel").concat(_),C="".concat(s,"Texel").concat(_+1),P="".concat(s,"Fetched_").concat(T);if(S.size===1)p.push("  float ".concat(P," = ").concat(w,".").concat(di[E],";"));else if(S.size===4&&E===0)p.push("  vec4 ".concat(P," = ").concat(w,";"));else{var A=E+S.size;if(A<=4){var D="v\
ec".concat(S.size),R=di.slice(E,A).join("");p.push("  ".concat(D," ").concat(P," = ").concat(w,".").concat(R,";"))}else{var I=S.size===4?"vec4":"vec".concat(S.size),O=di.slice(E).map(function(G){return"".concat(w,".").concat(G)}),F=di.slice(0,A-4).map(function(G){return"".concat(C,".").concat(G)}),z=[].concat(Z(O),Z(F)).join(", ");p.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(z,");"))}}m.push("  ".concat(f).concat(T," = ").concat(P,";"))},v=0,b=o;v<b.length;v++)y();return{fetchCode:p.join(`
`),varyingAssignments:m.join(`
`)}}function Ss(e,t,n){if(!(!t||n.type==="sampler2D"))switch(n.type){case"float":e.uniform1f(t,n.value);break;case"int":case"bool":e.uniform1i(t,n.value);break;case"vec2":e.uniform2fv(t,n.value);break;case"vec3":e.uniform3fv(t,n.value);break;case"vec4":e.uniform4fv(t,n.value);break;case"mat3":e.uniformMatrix3fv(t,!1,n.value);break;case"mat4":e.uniformMatrix4fv(t,!1,n.value);break}}var cb=M(M(M(M(M(M(M(M({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function hi(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var en=(function(){function e(t,n,a){ie(this,e),M(this,"floats",new Float32Array),M(this,"ints",new Uint32Array),M(this,"constantArray",new Float32Array),M(this,"capacity",0),M(this,"verticesCount",0),M(this,"bufferGeneration",0),M(this,"uploadedGeneration",new Map),M(this,"constantBufferGeneration",0),M(this,"uploadedConstantGeneration",new Map),M(this,"renderOffset",0),M(this,"renderCount",-1),M(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),M(this,"shadersLogged",!1),M(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRI\
BUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=mi(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",t,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,hi(r.VERTEX_SHADER_SOURCE),hi(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=mi(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<
this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){fs(this.normalProgram),this.pickProgram&&fs(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(n,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=vi(a,r),c=bi(a,i),u=xi(a,[l,c]),d={};this.UNIFORMS.forEach(function(g){var m=a.getUniformLocation(
u,g);m&&(d[g]=m)});var f={};this.ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)});var p;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){f[g.name]=a.getAttribLocation(u,g.name)}),p=a.createBuffer(),p===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:n,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:p||{},uniformLocations:d,attributeLocations:f,isPicking:n==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(n){var a=this,r=0,i=n.gl,o=n.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,n.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!1)}),this.uploadedConstantGeneration.get(n.constantBuffer)!==this.constantBufferGeneration){
var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(n.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,n.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.
bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(n){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n)})}},{key:"bindAttribute",value:function(n,a,r,i){var o=cb[n.type];if(typeof o!=
"number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(n.type,'"'));var s=a.attributeLocations[n.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:mi(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,n.size,n.type,n.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return n.size*o}},{key:"unbindAttribute",value:function(n,a,r){var i=a.attributeLocations[n.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(n){n!==this.capacity&&(this.capacity=n,this.verticesCount=this.VERTICES*n,this.floats=new Float32Array(this.isInstanced?
this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(n,a){var r;Ss(a.gl,(r=a.uniformLocations[n.name])!==null&&r!==void 0?r:null,n)}},{key:"renderProgram",value:function(n,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(n,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(n,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=
!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:hi(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:hi(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(n,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&n.pickingFrameBuffer){var s=Math.ceil(n.width*n.pixelRatio/n.downSizingRatio),l=Math.ceil(n.height*n.pixelRatio/n.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,n.pickingFrameBuffer),
o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(n,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio)}}}},{key:"drawWebGL",value:function(n,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(n,0,this.VERTICES,o):i.drawArrays(n,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),tn=2,Va=7,od={below:0,above:1,left:2,right:3};function ub(){var e=`#version 300 es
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
`).concat(_n,`
`).concat(xs,`
`).concat(oa,`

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
`);return e}var db=`#version 300 es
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
`;function hb(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=ub(),d=db,f=(function(p){function g(){var m;ie(this,g);for(var y=arguments.length,v=new Array(y),b=0;b<y;b++)v[b]=arguments[b];return m=Se(this,g,[].concat(v)),M(m,"totalCount",0),M(m,"bufferCapacity",0),m}return Te(g,p),oe(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTex\
ture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(y,v){var b=this.floats,x=y*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,
b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(y,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,y.matrix),b.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,y.sizeRatio),b.uniform1f(x.u_correctionRatio,y.correctionRatio),b.uniform1f(x.u_cameraAngle,y.cameraAngle),b.uniform1f(x.u_pixelRatio,y.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),b.uniform1i(
x.u_atlasTexture,Va)}},{key:"reallocateAttachments",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(y,0,this.VERTICES,this.totalCount)}}])})(en);return M(f,"labelMargin",l),new f(e,t,n)}var Zt=5;function Ai(e,t){return[].concat(Z(t),Z(e.map(function(n){var a;return{attributes:(a=n.attributes)!==null&&a!==void 0?a:[]}})))}function sa(e,t){var n=st(Ai(e,t)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},i={},
o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=n.offsets[l],i[l]=n.specs[l]}}catch(c){o.e(c)}finally{o.f()}return H(H({},n),{},{offsets:r,specs:i})}function sd(e,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=t.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),o=Ai(e,t),s=new Set,l=o.flatMap(function(p){return p.attributes}).filter(function(p){var g=p.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(p){var g=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"out ".concat(m," v_").concat(g,";")}).join(`
`),c=aa(st(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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
`);return f}function ld(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=t.map(function(g,m){var y="layer_".concat(g.name),v=[].concat(Z(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),Z(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(m+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(y,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=t.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),c=new Set,u=Ai(e,t).flatMap(function(g){return g.attributes}).filter(function(g){var m=g.name.replace(/^a_/,"");return c.has(m)?!1:(c.add(m),!0)}).map(function(g){var m=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"in ".concat(y," v_").concat(m,";")}).join(`
`),d=Si(e),f=Ju(e,n),p=`#version 300 es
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
`);return p}function cd(e,t){var n=new Set;return n.add("u_matrix"),n.add("u_sizeRatio"),n.add("u_correctionRatio"),n.add("u_cameraAngle"),n.add("u_pickingPadding"),n.add("u_nodeDataTexture"),n.add("u_nodeDataTextureWidth"),n.add("u_layerAttributeTexture"),n.add("u_layerAttributeTextureWidth"),n.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),t.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),Array.from(n)}function ud(e){var t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,a=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:n,normalized:!0},{name:"a_opacity",size:1,type:a}]}function ps(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:sd(
t,n),fragmentShader:ld(t,n,a,i),uniforms:cd(t,n),attributes:ud()}}function dd(e,t,n){var a=sa(e,t),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(n," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function hd(e){var t,n,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=aa(sa(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),`;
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
`.concat(dd(a,r,"out"),`

`).concat(wt,`
`).concat(Qt,`
`).concat(_n,`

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

  `).concat(vs,`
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
`);return l}function fd(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=Si(t),i=ia(t).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(p){return Ha(p,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(o(t[0]),";");else{var l=t.map(function(f,p){var g=a?a[p]:p;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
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
`.concat(dd(t,n,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Qu,`
`).concat(ed,`
`).concat(td,`
`).concat(nd,`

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
`);return d}function gd(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],n=U(ia(e)),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.includes(r.name)||t.push(r.name)}}catch(i){n.e(i)}finally{n.f()}return t}function pd(e){return{vertexShader:hd(e),fragmentShader:fd(e),uniforms:gd(e.shapes)}}function md(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provide\
d in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,p=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:c,shapeGlobalIds:d},m=pd(g),y=(function(v){function b(){var x;ie(this,b);for(var T=arguments.length,S=new Array(T),k=0;k<T;k++)S[k]=arguments[k];return x=Se(this,b,[].concat(S)),M(x,"totalBackdropCount",0),M(x,"bufferCapacity",0),x}return Te(b,v),oe(b,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,S=T.FLOAT,k=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:m.vertexShader,FRAGMENT_SHADER_SOURCE:m.fragmentShader,METHOD:k,UNIFORMS:m.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positio\
nMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,S){var k=this.floats,_=this.STRIDE,E=T*_;k[E++]=S.nodeIndex,k[E++]=S.labelWidth,k[E++]=S.labelHeight,k[E++]=S.textHeight,k[E++]=kn[S.position],k[E++]=S.labelAngle,k[E++]=S.backdropColor[0],k[E++]=S.backdropColor[1],k[E++]=S.backdropColor[2],k[E++]=S.backdropColor[3],k[E++]=S.backdropShadowColor[0],k[E++]=
S.backdropShadowColor[1],k[E++]=S.backdropShadowColor[2],k[E++]=S.backdropShadowColor[3],k[E++]=S.backdropShadowBlur,k[E++]=S.backdropPadding,k[E++]=S.backdropBorderColor[0],k[E++]=S.backdropBorderColor[1],k[E++]=S.backdropBorderColor[2],k[E++]=S.backdropBorderColor[3],k[E++]=S.backdropBorderWidth,k[E++]=S.backdropCornerRadius,k[E++]=S.backdropLabelPadding,k[E++]=S.backdropArea,k[E++]=S.labelBoxOffset[0],k[E++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,S){var k=S.gl,_=S.uniformLocations;k.uniformMatrix3fv(_.u_matrix,!1,T.matrix),k.uniform1f(_.u_sizeRatio,T.sizeRatio),k.uniform1f(_.u_correctionRatio,T.correctionRatio),k.uniform1f(_.u_cameraAngle,T.cameraAngle),k.uniform2f(_.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),k.uniform1f(_.u_pixelRatio,T.pixelRatio),k.uniform1f(
_.u_labelMargin,b.labelMargin),k.uniform1f(_.u_zoomLabelSizeRatio,1/p(T.zoomRatio)),k.uniform1f(_.u_labelPixelSnapping,T.labelPixelSnapping),k.uniform1i(_.u_nodeDataTexture,T.nodeDataTextureUnit),k.uniform1i(_.u_nodeDataTextureWidth,T.nodeDataTextureWidth),k.uniform1i(_.u_nodeFrameTexture,T.nodeFrameTextureUnit),k.uniform1i(_.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var E=u();_.u_layerAttributeTexture&&E&&(E.bind(Zt),k.uniform1i(_.u_layerAttributeTexture,Zt),k.uniform1i(_.u_layerAttributeTextureWidth,E.getTextureWidth()),k.uniform1i(_.u_layerAttributeTexelsPerNode,E.getTexelsPerItem()));var w=U(ia(l)),C;try{for(w.s();!(C=w.n()).done;){var P=C.value;this.setTypedUniform(P,S)}}catch(A){w.e(A)}finally{w.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===
0}},{key:"drawWebGL",value:function(T,S){var k=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Pe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return M(y,"labelMargin",f),new y(e,t,n)}var Ts=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Se(this,t,[].concat(r)),M(n,"totalCharacterCount",0),M(n,"bufferCapacity",0),n}return Te(t,e),oe(t,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,
s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Pe(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);function fb(){var e=`#version 300 es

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
`).concat(_n,`
`).concat(xs,`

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

  `).concat(vs,`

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
`);return e}var gb=`#version 300 es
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
`;function pb(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=fb(),d=(function(f){function p(){var g;ie(this,p);for(var m=arguments.length,y=new Array(m),v=0;v<m;v++)y[v]=arguments[v];return g=Se(this,p,[].concat(y)),M(g,"totalCount",0),M(g,"bufferCapacity",0),g}return Te(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:gb,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_node\
DataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_padding",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(m,y){var v=this.floats,b=this.ints,x=m*this.STRIDE;v[x++]=y.nodeIndex,b[x++]=y.id,v[x++]=y.color,v[x++]=y.labelWidth,v[x++]=y.labelHeight,v[x++]=y.textHeight,v[x++]=y.positionMode,v[x++]=y.labelAngle,v[x++]=y.padding}},{key:"setUnifo\
rms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_labelMargin,p.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/c(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,m.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth)}},{key:"hasN\
othingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return M(d,"labelMargin",l),new d(e,t,n)}var kt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Ba=2,$a=1e20;function mb(e,t,n,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(n," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.
textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function yb(e,t,n,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(t),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,p=Math.ceil(c),g=Math.ceil(d),m=Math.max(0,Math.min(o-n,Math.ceil(d)+Math.ceil(f))),y=Math.min(o-n,p+Math.ceil(u)),v=m+2*n,b=y+2*n,x=Math.max(v*b,0),T=new Uint8ClampedArray(x),S={data:T,width:v,height:b,glyphWidth:m,glyphHeight:y,glyphTop:p,glyphLeft:g,glyphAdvance:l};if(m===0||y===0)return S;var k=e.gridInner,_=e.gridOuter;i.clearRect(n,n,m,y),i.fillText(t,n+g,n+p);var E=i.getImageData(n,n,m,y);_.fill($a,0,x),k.fill(0,
0,x);for(var w=0;w<y;w++)for(var C=0;C<m;C++){var P=E.data[4*(w*m+C)+3]/255;if(P!==0){var A=(w+n)*v+C+n;if(P===1)_[A]=0,k[A]=$a;else{var D=.5-P;_[A]=D>0?D*D:0,k[A]=D<0?D*D:0}}}Bu(_,0,0,v,b,v,e.f,e.v,e.z),Bu(k,n,n,m,y,v,e.f,e.v,e.z);for(var R=0;R<x;R++){var I=Math.sqrt(_[R])-Math.sqrt(k[R]);T[R]=Math.round(255-255*(I/a+r))}return S}function Bu(e,t,n,a,r,i,o,s,l){for(var c=t;c<t+a;c++)Wu(e,n*i+c,i,r,o,s,l);for(var u=n;u<n+r;u++)Wu(e,u*i+t,1,a,o,s,l)}function Wu(e,t,n,a,r,i,o){i[0]=0,o[0]=-$a,o[1]=$a,r[0]=e[t];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[t+s*n];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=$a}for(var f=0,p=0;f<a;f++){for(;o[p+1]<f;)p++;var g=i[p],m=f-g;e[t+f*n]=r[g]+m*m}}var Tn=(function(e){function t(){var n,a=arguments.length>0&&
arguments[0]!==void 0?arguments[0]:{};return ie(this,t),n=Se(this,t),M(n,"fonts",new Map),M(n,"textures",[]),M(n,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),M(n,"pendingGlyphs",[]),M(n,"debounceTimer",null),n.options=H(H({},kt),a),n.canvas=document.createElement("canvas"),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n.ctx=n.canvas.getContext("2d",{willReadFrequently:!0}),n.measureCanvas=document.createElement("canvas"),n.measureCtx=n.measureCanvas.getContext("2d"),n.textures.push(n.ctx.getImageData(0,0,1,1)),n}return Te(t,e),oe(t,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=mb(this.options.fontSize,
a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.
measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},
{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,p=this.fonts.get(d);if(!(!p||p.glyphs.has(f))){var g=String.fromCodePoint(f),m=yb(p.generator,g,i,o,s),y=m.width,v=m.height;this.cursor.x+y+Ba>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Ba,this.cursor.rowHeight=0),this.cursor.y+v+Ba>r&&(this.finalizeCurrentTexture(),this.cursor=
{x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=m.data,x=new Uint8ClampedArray(y*v*4),T=0;T<b.length;T++){var S=T*4;x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=b[T]}var k=new ImageData(x,y,v);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var _={charCode:f,width:m.glyphWidth,height:m.glyphHeight,bearingX:-m.glyphLeft-i,bearingY:m.glyphTop+i,advance:m.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:y,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};p.glyphs.set(f,_),this.cursor.x+=y+Ba,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"fina\
lizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+Ba),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(ju.EventEmitter);M(Tn,"ATLAS_UPDATED_EVENT","atlasUpdated");var vb=kt.fontSize;function yd(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(vb),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(wt,`
`).concat(Qt,`
`).concat(_n,`
`).concat(bs,`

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
`);return t}function vd(){var e=`#version 300 es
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
`;return e}function bd(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function xd(){return{vertexShader:yd(),fragmentShader:vd(),uniforms:bd()}}function Sd(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wn,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=xd(),d=(function(f){function p(g,m,y){var v,b,x,T;if(ie(this,p),T=Se(this,p,[g,m,y]),M(T,"atlasTexture",null),M(T,"atlasNeedsUpdate",!1),M(T,"labelGlyphCache",new Map),T.atlasFontSize=kt.fontSize*Oa(),T.atlasManager=new Tn({fontSize:T.atlasFontSize}),
T.gamma=.025,T.sdfBuffer=kt.cutoff,T.atlasTexture=g.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,T.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),T.atlasManager.on(Tn.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var S={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(
S),T}return Te(p,f),oe(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_charOffset",size:2,type:y},{name:"a_charSize",size:2,type:y},{name:"a_texCoords",size:4,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_verticalCenter",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_labelAngle",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,
-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(m,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(m);return}var v=y.text,b=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],T=[],S=0,k=0,_=0,E=U(v),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=C.codePointAt(0);if(P===void 0){x.push(void 0),T.push(S);continue}var A=this.atlasManager.getGlyph(P,b);x.push(A),T.push(S),A&&(S+=A.advance,k=Math.max(k,A.bearingY),_=Math.max(_,A.atlasHeight-A.bearingY))}}catch(D){E.e(D)}finally{E.f()}this.labelGlyphCache.set(m,{glyphs:x,xOffsets:T,totalWidth:S,totalHeight:k+_,verticalCenterOffset:(k-_)/2})}},{key:"processCharacter",value:function(m,y,v,b){var x=this.floats,T=this.STRIDE,S=m*T,k=this.labelGlyphCache.get(y.parentKey);if(!k||!k.glyphs[b]){for(var _=0;_<
T;_++)x[S+_]=0;return}var E=k.glyphs[b],w=k.xOffsets[b],C=y.size/this.atlasFontSize,P=Xe(y.color),A=S;x[A++]=y.nodeIndex,x[A++]=(w+E.bearingX)*C,x[A++]=-E.bearingY*C,x[A++]=E.atlasWidth*C,x[A++]=E.atlasHeight*C,x[A++]=E.atlasX,x[A++]=E.atlasY,x[A++]=E.atlasWidth,x[A++]=E.atlasHeight,x[A++]=P,x[A++]=y.margin,x[A++]=kn[y.position],x[A++]=k.totalWidth*C,x[A++]=y.size,x[A++]=k.verticalCenterOffset*C,x[A++]=k.totalHeight*C,x[A++]=y.labelAngle}},{key:"processLabel",value:function(m,y,v){return this.prepareLabelGlyphs(m,v),Pe(p,"processLabel",this,3)([m,y,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var m=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var v=y[0];m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,
v.width,v.height,0,m.RGBA,m.UNSIGNED_BYTE,v.data),m.bindTexture(m.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,
m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/p.zoomToLabelSizeRatioFunction(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping)}},{key:"renderProgram",value:function(m,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Pe(p,"renderProgram",this,3)([m,y])}},{key:"registerFont",value:function(m){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont(
{family:m,weight:y,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(m,y,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,T=0,S=0,k=U(m),_;try{for(k.s();!(_=k.n()).done;){var E=_.value,w=E.codePointAt(0);if(w!==void 0){var C=this.atlasManager.getGlyph(w,b);C&&(x+=C.advance,T=Math.max(T,C.bearingY),S=Math.max(S,C.atlasHeight-C.bearingY))}}}catch(A){k.e(A)}finally{k.f()}var P=y/this.atlasFontSize;return{width:x*P,height:y,textHeight:(T+S)*P}}},{key:"ensureGlyphsReady",value:function(m,y){var v=y||this.defaultFontKey,b=U(m),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;this.atlasManager.ensureGlyphs(T,v)}}catch(S){b.e(S)}finally{b.f()}this.
atlasManager.flush()}},{key:"kill",value:function(){var m=this.normalProgram.gl;this.atlasTexture&&(m.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(p,"kill",this,3)([])}}])})(Ts);return M(d,"labelMargin",l),M(d,"zoomToLabelSizeRatioFunction",c),new d(e,t,n)}var bb=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function xb(e,t,n){var a=Si(e),r=ia(e).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=rd(e,n),o=i.code,s=i.multiShape,l=sa(e,t),c=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),u=aa(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,p=`#version 300 es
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
`).concat(bs,`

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
`);return p}var ks=(function(){function e(t,n){ie(this,e),M(this,"uniformLocations",{});var a=n.shapes,r=n.layers,i=n.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=ia(a),this.hasAttributeData=Object.keys(sa(a,r).offsets).length>0,this.vertexShader=vi(t,xb(a,r,i)),this.fragmentShader=bi(t,bb),this.program=xi(t,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(v){return v.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=t.getUniformLocation(
this.program,c)}}catch(v){s.e(v)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var p=se(f.value,2),g=p[0],m=p[1],y=t.getAttribLocation(this.program,g);y>=0&&(t.enableVertexAttribArray(y),t.vertexAttribPointer(y,1,t.FLOAT,!1,u,m))}}catch(v){d.e(v)}finally{d.f()}t.bindVertexArray(null)}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,n.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(
l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Zt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Zt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Ss(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),
s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteBuffer(this.buffer),n.deleteVertexArray(this.vao)}}])})();M(ks,"FLOATS_PER_POINT",3);function ws(e,t,n,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(_,E){var w=Ku(_);E===0&&(d=w),c[_.name]=E,u[E]=ra(w)});var f=Z(a.layers),p=ps({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),g=Sd(e,null,n,{label:s}),m=md(e,null,n,{shapes:l,layers:f,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>
1?u:void 0}),y=pb(e,t,n,{label:s}),v=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?hb(e,null,n,{label:s}):null,b=new ks(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),x=Ai(l,f),T=st(x),S=(i=(function(_){function E(w,C,P){var A;ie(this,E),A=Se(this,E,[w,C,P]),M(A,"layerLifecycles",new Map),M(A,"layersNeedingRegeneration",new Set),M(A,"attrDescriptors",[]),A._pickingBuffer=C;var D=S.layerTextures.get(w);D||(D=new wi(w,T),S.layerTextures.set(w,D)),A.layerAttributeTexture=D;var R=S.textureRefCounts.get(w)||0;S.textureRefCounts.set(w,R+1),A.packedAttributeData=new Float32Array(T.floatsPerItem),f.forEach(function(O,F){if(O.lifecycle){var z={gl:w,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(K){return w.getUniformLocation(A.normalProgram.program,
K)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(F)},requestRefresh:function(){P.refresh()}},G=O.lifecycle(z);A.layerLifecycles.set(F,G)}}),A.layerLifecycles.forEach(function(O){var F;(F=O.init)===null||F===void 0||F.call(O)});var I=new Map;return A.layerLifecycles.forEach(function(O,F){O.getAttributeData&&I.set(F,O)}),A.attrDescriptors=_i(x,T,I),A}return Te(E,_),oe(E,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,P=C.FLOAT,A=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:A,UNIFORMS:p.uniforms,ATTRIBUTES:p.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;
if(this.layersNeedingRegeneration.size!==0){f=f.map(function(F,z){if(C.layersNeedingRegeneration.has(z)){var G=C.layerLifecycles.get(z);if(G!=null&&G.regenerate){var $=G.regenerate();return H(H({},$),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),p=ps({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,A=this.normalProgram,D=A.program,R=A.buffer,I=A.vertexShader,O=A.fragmentShader;P.deleteProgram(D),P.deleteBuffer(R),P.deleteShader(I),P.deleteShader(O),this.normalProgram=this.getProgramInfo("normal",P,p.vertexShader,p.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){
this.layerAttributeTexture.upload()}},{key:"process",value:function(C,P,A,D){var R=P*this.STRIDE;if(A.visibility==="hidden"){for(var I=R+this.STRIDE;R<I;R++)this.floats[R]=0;this.floats[P*this.STRIDE]=id;return}this.processVisibleItem(vn(C),R,A,D)}},{key:"processVisibleItem",value:function(C,P,A,D){var R,I=this.floats,O=this.ints;if(I[P++]=D,O[P++]=C,I[P++]=(R=A.opacity)!==null&&R!==void 0?R:1,T.floatsPerItem!==0){var F=this.packedAttributeData;Ei(this.attrDescriptors,A,F,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(D,F)}}},{key:"setUniforms",value:function(C,P){var A=this,D=P.gl,R=P.uniformLocations;R.u_matrix&&D.uniformMatrix3fv(R.u_matrix,!1,C.matrix),R.u_sizeRatio&&D.uniform1f(R.u_sizeRatio,C.sizeRatio),R.u_correctionRatio&&D.uniform1f(R.u_correctionRatio,
C.correctionRatio),R.u_pickingPadding&&D.uniform1f(R.u_pickingPadding,C.nodePickingPadding),R.u_cameraAngle&&D.uniform1f(R.u_cameraAngle,C.cameraAngle),R.u_nodeDataTexture&&D.uniform1i(R.u_nodeDataTexture,C.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&D.uniform1i(R.u_nodeDataTextureWidth,C.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Zt),D.uniform1i(R.u_layerAttributeTexture,Zt)),R.u_layerAttributeTextureWidth&&D.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&D.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})}),f.forEach(function(I){I.uniforms.forEach(function(O){
A.setTypedUniform(O,P)})})}},{key:"render",value:function(C,P,A){this.maybeRegenerateShaders(),Pe(E,"render",this,3)([C,P,A])}},{key:"renderProgram",value:function(C,P){var A=P.gl,D=P.program;A.useProgram(D),P===this.normalProgram&&this.layerLifecycles.forEach(function(R){var I;(I=R.beforeRender)===null||I===void 0||I.call(R)}),Pe(E,"renderProgram",this,3)([C,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var D;(D=A.kill)===null||D===void 0||D.call(A)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,P=(S.textureRefCounts.get(C)||1)-1;P<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(C),S.textureRefCounts.delete(C)):S.textureRefCounts.set(C,P),Pe(E,"kill",this,3)([])}}])})(en),M(i,"layerTextures",new WeakMap),M(i,"textureRefCounts",new WeakMap),
i),k=new S(e,null,n);return{nodeProgram:k,labelProgram:g,backdropProgram:m,labelBackgroundProgram:y,attachmentProgram:v,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Jt=6;function qa(e){var t=e.offsets,n=e.specs,a=e.floatsPerItem,r=Object.keys(t);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(p){var g=n[p].size===1?"float":"vec".concat(n[p].size);return"".concat(g," v_").concat(p,";")}),l=s.map(function(p){return"out ".concat(p)}).join(`
`),c=s.map(function(p){return"in ".concat(p)}).join(`
`),u=aa(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function Sb(e){return`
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
`)}function Tb(e){return`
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
`)}function Td(e){return`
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
`)}function _s(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function kb(e){return`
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
`)}function wb(e){return`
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
`)}function _b(e){return`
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
`)}function Eb(e){return`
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
`)}function fi(e,t){var n=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return n.test(e)}function kd(e,t){var n=[];return fi(t,"path_".concat(e,"_length"))||n.push(kb(e)),fi(t,"path_".concat(e,"_closest_t"))||n.push(wb(e)),fi(t,"path_".concat(e,"_distance"))||n.push(_b(e)),fi(t,"path_".concat(e,"_t_at_distance"))||n.push(Eb(e)),n.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(n.join(`
`)):""}function wd(e){var t,n,a,r=e.paths,i=e.layers,o=(t=e.extremities)!==null&&t!==void 0?t:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(n=e.defaultHead)!==null&&n!==void 0?n:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var _d=WebGL2RenderingContext,Ua=_d.FLOAT,$u=_d.UNSIGNED_BYTE;function Ab(e,t,n){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth",
"u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Es(e){var t=new Set,n=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t.has(i.name)||(t.add(i.name),n.push("// Path: ".concat(i.name)),n.push(i.glsl),n.push(Td(i.name)),n.push(kd(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return n.join(`

`)}function Cb(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push("// Extremity: ".concat(r.name)),t.push(r.glsl)}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}var Rb=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Lb(e,t){var n=t.queryName,a=t.pathFunc,r=t.returnType,i=t.params,o=t.args;if(e.length===1)return"".concat(r,"\
 ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function As(e){return Rb.map(function(t){return Lb(e,t)}).join(`

`)}function Db(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(n,a){return"    case ".concat(a,": return extremity_").concat(n.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Mb(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push(Sb(r.name)),t.push(Tb(r.name))}}catch(s){n.e(s)}finally{n.f()}if(e.length===1)t.push(`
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

`)}function Pb(e,t,n,a,r){var i=st([].concat(Z(e),Z(n))),o=qa(i),s=sa(a,r),l=Object.keys(s.offsets),c=function(_){var E=s.specs[_].size;return E===1?"float":"vec".concat(E)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=aa(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=aa(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),p=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
`),g=l.map(function(k){return"  g_".concat(k," = v_source_").concat(k,";")}).join(`
`),m=l.map(function(k){return"  g_".concat(k," = v_target_").concat(k,";")}).join(`
`),y=new Set,v=[],b=function(_){y.has(_.name)||(y.add(_.name),v.push("uniform ".concat(_.type," ").concat(_.name,";")))};e.forEach(function(k){return k.uniforms.forEach(b)}),t.forEach(function(k){return k.uniforms.forEach(b)});var x=t.map(function(k){return le(k.widthFactor)}).join(", "),T=Math.max.apply(Math,Z(e.map(function(k){return k.minBodyLengthRatio||0}))),S=`#version 300 es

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
`).concat(wt,`
`).concat(Qt,`

// Shape SDFs for node boundary clamping
`).concat(Yu(),`
`).concat(Zu(new Set(l)),`

// Path functions
`).concat(Es(e),`
`).concat(As(e),`
`).concat(Mb(e),`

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
`);return S}var gi=0,Uu=1,pi=2;function Ib(e,t,n){var a=[];n&&(a.push([gi,0,-1],[gi,0,1]),a.push([gi,1,-1],[gi,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([Uu,i,-1],[Uu,i,1])}return t&&(a.push([pi,0,-1],[pi,0,1]),a.push([pi,1,-1],[pi,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Ua},{name:"a_zoneT",size:1,type:Ua},{name:"a_side",size:1,type:Ua}],verticesPerEdge:a.length}}function Nb(e,t,n,a){var r=st([].concat(Z(e),Z(n))),i=qa(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};e.forEach(function(y){return y.uniforms.forEach(c)}),t.forEach(
function(y){return y.uniforms.forEach(c)}),n.forEach(function(y){return y.uniforms.forEach(c)});var u=a.map(function(y){var v=y.size===1?"float":"vec".concat(y.size);return"in ".concat(v," ").concat(y.name,";")}).join(`
`),d=t.map(function(y){return le(y.widthFactor)}).join(", "),f=Math.max.apply(Math,Z(e.map(function(y){return y.minBodyLengthRatio||0}))),p=n.some(function(y){return y.needsNodeColors}),g=e.some(function(y){return y.needsNodeSize}),m=`#version 300 es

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
`).concat(Es(e),`

// Path selector functions
`).concat(As(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(wt,`
`).concat(p?ad:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(_n,`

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
`);return m}function Fb(e,t,n,a){var r=st([].concat(Z(e),Z(n))),i=qa(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)});var u=t.map(function(v){var b;return le((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,T;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):le((x=(T=t[0])===null||T===void 0?void 0:T.baseRatio)!==null&&x!==void 0?x:.5)},f=t.some(function(v){return yt(v.length)?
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
`).concat(Es(e),`

// Path selector functions
`).concat(As(e),`

// All extremity functions
`).concat(Cb(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Db(t),`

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
`);return y}function zb(e,t,n){var a=yt(t.length)?!0:t.length>0,r=yt(n.length)?!0:n.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Ib(e.segments,a,r)}function ms(e){var t,n=wd(e),a=n.paths,r=n.extremities,i=n.layers,o=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=U(r),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=U(r),v;try{for(y.s();!(v=y.n()).done;){var b=v.value,x="".concat(f.name,":").concat(m.name,":").concat(b.name),T=zb(f,m,b);s.set(x,T.verticesPerEdge),l.set(x,T.data);var S=U(T.attributes),k;try{for(S.s();!(k=S.n()).done;){var _=k.value;c.has(_.name)||c.set(_.name,_)}}catch(J){S.e(J)}finally{S.f()}}}catch(J){
y.e(J)}finally{y.f()}}}catch(J){p.e(J)}finally{p.f()}}}catch(J){u.e(J)}finally{u.f()}var E=Array.from(c.values()),w={};E.forEach(function(J,ne){w[J.name]=ne});var C=0,P="",A=U(s),D;try{for(A.s();!(D=A.n()).done;){var R=se(D.value,2),I=R[0],O=R[1];O>C&&(C=O,P=I)}}catch(J){A.e(J)}finally{A.f()}var F=l.get(P)||[],z=P.split(":"),G=se(z,1),$=G[0],K=a.find(function(J){return J.name===$}),V=[];K!=null&&K.generateConstantData?V=K.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=F.map(function(J){var ne=new Array(E.length).fill(0);return V.forEach(function(pt,He){var Nt=w[pt.name];Nt!==void 0&&He<J.length&&(ne[Nt]=J[He])}),ne});return{vertexShader:Nb(a,r,i,E),fragmentShader:Fb(a,r,i,o),uniforms:Ab(a,r,i),attributes:Gb(),verticesPerEdge:C,constantData:ae,
constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Gb(e,t,n){return[{name:"a_edgeIndex",size:1,type:Ua},{name:"a_color",size:4,type:$u,normalized:!0},{name:"a_id",size:4,type:$u,normalized:!0},{name:"a_opacity",size:1,type:Ua}]}var Ob=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Ed=(function(){function e(t,n){ie(this,e),M(this,"uniformLocations",{});var a=n.paths,r=n.extremities,i=n.layers,o=n.nodeShapes,s=n.nodeLayers;this.gl=t,this.hasAttributeData=st([].concat(Z(a),Z(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(sa(o,s).offsets).length>0,this.vertexShader=vi(t,Pb(a,r,i,o,s)),this.fragmentShader=bi(t,Ob),this.program=xi(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(Z(a),Z(r));c<u.length;c++){var d=u[c],f=U(d.uniforms),p;try{for(f.s();!(p=f.n()).done;){var g=p.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(x){f.e(x)}finally{f.f()}}var m=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataText\
ure","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(x){return x.name}))),y=U(m),v;try{for(y.s();!(v=y.n()).done;){var b=v.value;this.uniformLocations[b]=t.getUniformLocation(this.program,b)}}catch(x){y.e(x)}finally{y.f()}this.vao=t.createVertexArray()}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,n.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,n.correctionRatio),l.u_cameraAngle&&s.uniform1f(
l.u_cameraAngle,n.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,n.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,n.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,n.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Jt),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Jt),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&
s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Zt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Zt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Ss(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.
fragmentShader),n.deleteVertexArray(this.vao)}}])})();function Wa(e,t,n,a,r,i){if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
  }
}`)}var Bb=`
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
`;function Wb(e,t){var n=le(e),a=le(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(n,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(n,") / (").concat(a," - ").concat(n,`);
  return 1.0;
}
`)}var $b=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Ub=`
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
`;function Ad(e){var t=e.paths,n=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=t.some(function(s){return s.hasSharpCorners}),i=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Td(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(kd(s.name,s.glsl),`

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
`).concat(_n,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Wa(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Wa(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Wa(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Wa(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Wa(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Bb,`
`).concat(Wb(n,a),`
`).concat($b,`
`).concat(Ub,`
`)}var Hb=kt.fontSize,jb=new Map,Cd=24,Hu=(Cd+1)*2;function Vb(e){var t=e.paths,n=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=n==="scaled",c=Xt(),u=st([].concat(Z(t),[c])),d=qa(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(Hb),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(r),`;
const int RIBBON_SEGMENTS = `).concat(Cd,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Ad({paths:t,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return f}var qb=`#version 300 es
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
`;function Rd(e,t,n,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Xt(),l=st([].concat(Z(i),[s])),c=_i([].concat(Z(i),[s]),l),u=Vb(r),d=(function(f){function p(g,m,y){var v;return ie(this,p),v=Se(this,p,[g,m,y]),M(v,"totalCount",0),M(v,"bufferCapacity",0),M(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new wi(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return Te(p,f),oe(p,[{key:"getDefinition",value:function(){for(var m=WebGL2RenderingContext,y=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP,x=[],T=0;T<Hu;T++)x.push([T]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeD\
ataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Hu,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:qb,METHOD:b,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_totalTextWidth",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_margin",size:1,type:y},{name:"a_padding",size:1,type:y},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:y}],CONSTANT_DATA:x}}},{key:"processEd\
geLabelBackground",value:function(m,y,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(y);var x=this.packedAttributeData;Ei(c,v.edgeAttributes,x,"",jb,0),this.edgeAttributeTexture.updateAllAttributes(y,x)}var T=this.floats,S=this.ints,k=m*this.STRIDE;T[k++]=v.edgeIndex,T[k++]=b,T[k++]=v.baseFontSize,T[k++]=v.totalTextWidth,T[k++]=v.positionMode,T[k++]=v.margin,T[k++]=v.padding,T[k++]=v.color,S[k++]=v.id}},{key:"setUniforms",value:function(m,y){var v=y.gl,b=y.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width,m.height),b.u_nodeDataTexture!==
void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,m.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,m.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,m.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,m.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(m.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Jt),v.uniform1i(
b.u_edgeAttributeTexture,Jt),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(m,y){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Pe(p,"renderProgram",this,3)([m,y])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(p,"kill",this,3)([])}},{key:"drawWebGL",value:function(m,y){var v=y.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||
10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(en);return new d(e,t,n)}function Ld(e){var t,n,a,r,i,o;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(n=e.tailLengthRatio)!==null&&n!==void 0?n:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Kb=kt.fontSize,Xb=17/64;function Yb(e){var t=e.paths,n=e.hasBorder,a=n===void 0?!1:n,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=i==="scaled",p=t.
some(function(b){return b.hasSharpCorners}),g=Xt(),m=st([].concat(Z(t),[g])),y=qa(m),v=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(Kb),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(Xb),`;  // Baseline to visual center ratio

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
`).concat(Ad({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`);return v}function Zb(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,n=t===void 0?!1:t,a=`#version 300 es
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
`);return a}function Jb(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];n==="scaled"&&a.push("u_zoomSizeRatio"),t&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){
r.e(u)}finally{r.f()}return a}function Dd(e){var t=e.hasBorder,n=t===void 0?!1:t,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:Yb(e),fragmentShader:Zb({hasBorder:n}),uniforms:Jb(e.paths,n,r)}}var Qb=new Map;function e0(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Md(e,t,n,a){var r=a.color,i=a.margin,o=a.textBorder,s=Ld(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,p=!!o,g=Dd({paths:l,hasBorder:p,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),m=(function(y){function v(b,x,T){var S;ie(this,v),S=Se(this,v,[b,x,T]),M(S,"atlasTexture",null),M(S,"atlasNeedsUpdate",!1),M(S,"refreshTimeout",null),M(S,"labelGlyphCache",new Map),
M(S,"edgeAttributeTexture",null);var k=Xt();if(S.attributeLayout=st([].concat(Z(l),[k])),S.attrDescriptors=_i([].concat(Z(l),[k]),S.attributeLayout),S.edgeAttributeTexture=new wi(b,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new Tn,S.gamma=.025,S.sdfBuffer=kt.cutoff,S.atlasTexture=b.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,S.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),S.atlasManager.on(Tn.ATLAS_UPDATED_EVENT,
function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var _={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(_),S}return Te(v,y),oe(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,T=x.FLOAT,S=x.UNSIGNED_BYTE,k=x.TRIANGLE_STRIP,_=new Set,E=[],w=U(l),C;try{for(w.s();!(C=w.n()).done;){var P=C.value,A=U(P.attributes),D;try{for(A.s();!(D=A.n()).done;){var R=D.value,I=R.name.startsWith("a_")?R.name:"a_".concat(R.name);_.has(I)||(_.add(I),E.push({name:I,size:R.size,type:R.type}))}}catch(O){A.e(O)}finally{A.f()}}}catch(O){w.e(O)}finally{w.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.
fragmentShader,METHOD:k,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:S,normalized:!0}].concat(Z(p?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),Z(E.filter(function(O){return!["a_curvature","curvature"].includes(O.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(x);return}var S=T.text,k=T.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,k);var _=[],
E=[],w=0,C=U(S),P;try{for(C.s();!(P=C.n()).done;){var A=P.value,D=A.codePointAt(0);if(D===void 0){_.push(void 0),E.push(w);continue}var R=this.atlasManager.getGlyph(D,k);_.push(R),E.push(w),R&&(w+=R.advance)}}catch(I){C.e(I)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:_,xOffsets:E,totalWidth:w})}},{key:"processCharacter",value:function(x,T,S,k){var _,E,w,C=this.floats,P=this.STRIDE,A=x*P,D=this.labelGlyphCache.get(T.parentKey);if(!D||!D.glyphs[k]){for(var R=0;R<P;R++)C[A+R]=0;return}var I=D.glyphs[k],O=D.xOffsets[k],F=v.labelColor,z=F&&re(F)==="object"&&"color"in F&&F.color?F.color:T.color,G=Xe(z),$=A;C[$++]=T.edgeIndex,C[$++]=(_=(E=this.edgeAttributeTexture)===null||E===void 0?void 0:E.getIndex(T.parentKey))!==null&&_!==void 0?_:0,C[$++]=T.size,C[$++]=O,C[$++]=I.advance,C[$++]=D.totalWidth,
C[$++]=e0(T.position),C[$++]=I.atlasWidth,C[$++]=I.atlasHeight,C[$++]=I.bearingX,C[$++]=-I.bearingY,C[$++]=I.atlasX,C[$++]=I.atlasY,C[$++]=I.atlasWidth,C[$++]=I.atlasHeight;var K=(w=v.labelMargin)!==null&&w!==void 0?w:T.margin;if(C[$++]=K,C[$++]=0,C[$++]=G,p&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",C[$++]=Xe(V)}var ae=new Set,J=U(l),ne;try{for(J.s();!(ne=J.n()).done;){var pt=ne.value,He=U(pt.attributes),Nt;try{for(He.s();!(Nt=He.n()).done;){var jn=Nt.value,wa=jn.name.startsWith("a_")?jn.name.slice(2):jn.name;if(wa!=="curvature"&&!ae.has(wa)){ae.add(wa);for(var _a=0;_a<jn.size;_a++)C[$++]=0}}}catch(Ea){He.e(Ea)}finally{He.f()}}}catch(Ea){J.e(Ea)}finally{J.f()}}},{key:"processEdgeLabel",value:function(x,T,S){if(this.prepareLabelGlyphs(x,S),this.edgeAttributeTexture&&
!S.hidden&&S.text){this.edgeAttributeTexture.allocate(x);var k=this.packedAttributeData;Ei(this.attrDescriptors,S.edgeAttributes,k,"",Qb,0),this.edgeAttributeTexture.updateAllAttributes(x,k)}return Pe(v,"processLabel",this,3)([x,T,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,T=this.atlasManager.getTextures();if(T.length!==0){var S=T[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,S.width,S.height,0,x.RGBA,x.UNSIGNED_BYTE,S.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,T){var S=T.gl,k=T.uniformLocations,_=this.atlasManager.getTextures(),E=_.length>0?[_[0].width,_[0].height]:[1,1];if(S.uniformMatrix3fv(k.u_matrix,!1,x.matrix),S.uniform1f(k.u_sizeRatio,
x.sizeRatio),S.uniform1f(k.u_correctionRatio,x.correctionRatio),S.uniform1f(k.u_pixelRatio,x.pixelRatio),S.uniform1f(k.u_cameraAngle,x.cameraAngle),S.uniform1f(k.u_sdfBufferPixels,kt.buffer),S.uniform2f(k.u_resolution,x.width,x.height),S.uniform2f(k.u_atlasSize,E[0],E[1]),S.uniform1f(k.u_gamma,this.gamma),S.uniform1f(k.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&S.uniform1i(k.u_nodeDataTexture,x.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==void 0&&S.uniform1i(k.u_nodeDataTextureWidth,x.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&S.uniform1i(k.u_edgeDataTexture,x.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&S.uniform1i(k.u_edgeDataTextureWidth,x.edgeDataTextureWidth),
k.u_edgeFrameTexture!==void 0&&S.uniform1i(k.u_edgeFrameTexture,x.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(k.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),p&&o&&k.u_borderWidth!==void 0){var w=o.width/kt.buffer*this.sdfBuffer;S.uniform1f(k.u_borderWidth,w)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Jt),S.uniform1i(k.u_edgeAttributeTexture,Jt),S.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/C(x.zoomRatio);S.uniform1f(k.u_zoomSizeRatio,P)}}},{key:"renderProgram",value:function(x,T){
this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Pe(v,"renderProgram",this,3)([x,T])}},{key:"registerFont",value:function(x){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:T,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,T){var S=T||this.defaultFontKey,k=U(x),_;try{for(k.s();!(_=k.n()).done;){var E=_.value;this.atlasManager.ensureGlyphs(E,S)}}catch(w){k.e(w)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,T){
var S=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,_=U(x),E;try{for(_.s();!(E=_.n()).done;){var w=E.value,C=w.codePointAt(0);if(C!==void 0){var P=this.atlasManager.getGlyph(C,S);P&&(k+=P.advance)}}}catch(A){_.e(A)}finally{_.f()}return k}},{key:"measureLabel",value:function(x,T,S){var k=this.measureLabelAtlasWidth(x,S),_=T/kt.fontSize;return{width:k*_,height:T,textHeight:T}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.
destroy(),this.labelGlyphCache.clear(),Pe(v,"kill",this,3)([])}}])})(Ts);return M(m,"labelColor",r),M(m,"labelMargin",i),new m(e,t,n)}function t0(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Cs(e,t,n,a,r,i,o){var s,l,c=wd(a),u=c.paths,d=c.layers,f=c.defaultHead,p=c.defaultTail,g=[t0()].concat(Z(c.extremities)),m={},y={};u.forEach(function(A,D){return m[A.name]=D}),g.forEach(function(A,D){return y[A.name]=D});var v=(s=y[f])!==null&&s!==void 0?s:0,b=(l=y[p])!==null&&l!==void 0?l:0,x=null,T=st([].concat(Z(u),Z(d))),S=(function(A){function D(R,I,O){var F;ie(this,D),x||(x=ms({paths:u,extremities:g,layers:d,antialias:r})),F=Se(this,D,[R,I,O]),M(F,"layerLifecycles",new Map),M(F,"needsShaderRegeneration",!1),M(F,"edgeAttributeTexture",null),M(F,"layout",T),M(F,"attrDescriptors",[]),M(F,"lifecycleIndexOffset",u.length),F._pickingBuffer=I,F.edgeAttributeTexture=new wi(R,F.layout),F.packedAttributeData=
new Float32Array(F.layout.floatsPerItem),d.forEach(function(G,$){if(G.lifecycle){var K={gl:R,renderer:{refresh:function(){return O.refresh()}},getUniformLocation:function(ae){return R.getUniformLocation(F.normalProgram.program,ae)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){O.refresh()}};F.layerLifecycles.set($,G.lifecycle(K))}}),F.layerLifecycles.forEach(function(G){var $;return($=G.init)===null||$===void 0?void 0:$.call(G)});var z=new Map;return F.layerLifecycles.forEach(function(G,$){G.getAttributeData&&z.set(u.length+$,G)}),F.attrDescriptors=_i([].concat(Z(u),Z(d)),F.layout,z),F}return Te(D,A),oe(D,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,O,F){var z=I,G=0,$=v,
K=b,V=O?z.selfLoopPath:F&&z.parallelPath?z.parallelPath:z.path;V&&m[V]!==void 0&&(G=m[V]),z.head&&z.head!=="none"&&y[z.head]!==void 0&&($=y[z.head]),z.tail&&z.tail!=="none"&&y[z.tail]!==void 0&&(K=y[z.tail]);var ae=g[$],J=g[K];return{pathId:G,headId:$,tailId:K,headLengthRatio:yt(ae.length)?0:ae.length,tailLengthRatio:yt(J.length)?0:J.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,O=I.TRIANGLE_STRIP,F=O,z=x;return{VERTICES:z.verticesPerEdge,VERTEX_SHADER_SOURCE:z.vertexShader,FRAGMENT_SHADER_SOURCE:z.fragmentShader,METHOD:F,UNIFORMS:z.uniforms,ATTRIBUTES:z.attributes,CONSTANT_ATTRIBUTES:z.constantAttributes,CONSTANT_DATA:z.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var O=d.
map(function(ae,J){var ne=I.layerLifecycles.get(J);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=ms({paths:u,extremities:g,layers:O,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,z=this.normalProgram,G=z.program,$=z.buffer,K=z.vertexShader,V=z.fragmentShader;F.deleteProgram(G),F.deleteBuffer($),F.deleteShader(K),F.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",F,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,O,F,z,G,$){var K=O*this.STRIDE;if(G.visibility==="hidden"||F.visibility==="hidden"||z.visibility==="hidden"){for(var V=K+this.STRIDE;K<V;K++)this.floats[K]=0;this.floats[O*this.STRIDE]=id;return}this.processVisibleItem(vn(I),K,F,z,G,$)}},{key:"processVisibleItem",value:function(I,O,F,z,G,$){
var K,V=this.floats,ae=this.ints;V[O++]=$,V[O++]=Xe(G.color),ae[O++]=I,V[O++]=(K=G.opacity)!==null&&K!==void 0?K:1;var J=this.packedAttributeData;Ei(this.attrDescriptors,G,J,G.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow($,J)}},{key:"setUniforms",value:function(I,O){var F=this,z=O.gl,G=O.uniformLocations;G.u_matrix&&z.uniformMatrix3fv(G.u_matrix,!1,I.matrix),G.u_sizeRatio&&z.uniform1f(G.u_sizeRatio,I.sizeRatio),G.u_correctionRatio&&z.uniform1f(G.u_correctionRatio,I.correctionRatio),G.u_zoomRatio&&z.uniform1f(G.u_zoomRatio,I.zoomRatio),G.u_pixelRatio&&z.uniform1f(G.u_pixelRatio,I.pixelRatio),G.u_cameraAngle&&z.uniform1f(G.u_cameraAngle,I.cameraAngle),G.u_feather&&z.uniform1f(G.u_feather,I.antiAliasingFeather),G.u_minEdgeThickness&&
z.uniform1f(G.u_minEdgeThickness,I.minEdgeThickness),G.u_pickingPadding&&z.uniform1f(G.u_pickingPadding,I.edgePickingPadding),G.u_nodeDataTexture&&z.uniform1i(G.u_nodeDataTexture,I.nodeDataTextureUnit),G.u_nodeDataTextureWidth&&z.uniform1i(G.u_nodeDataTextureWidth,I.nodeDataTextureWidth),G.u_edgeDataTexture&&z.uniform1i(G.u_edgeDataTexture,I.edgeDataTextureUnit),G.u_edgeDataTextureWidth&&z.uniform1i(G.u_edgeDataTextureWidth,I.edgeDataTextureWidth),G.u_edgeFrameTexture&&z.uniform1i(G.u_edgeFrameTexture,I.edgeFrameTextureUnit),G.u_edgeFrameTextureWidth&&z.uniform1i(G.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Jt),G.u_edgeAttributeTexture&&z.uniform1i(G.u_edgeAttributeTexture,Jt),G.u_edgeAttributeTextureWidth&&
z.uniform1i(G.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),G.u_edgeAttributeTexelsPerEdge&&z.uniform1i(G.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var $=new Set;u.forEach(function(K){K.uniforms.forEach(function(V){$.has(V.name)||($.add(V.name),F.setTypedUniform(V,O))})}),g.forEach(function(K){K.uniforms.forEach(function(V){$.has(V.name)||($.add(V.name),F.setTypedUniform(V,O))})}),d.forEach(function(K){K.uniforms.forEach(function(V){$.has(V.name)||($.add(V.name),F.setTypedUniform(V,O))})})}},{key:"render",value:function(I,O,F){this.maybeRegenerateShaders(),Pe(D,"render",this,3)([I,O,F])}},{key:"renderProgram",value:function(I,O){this.layerLifecycles.forEach(function(F){var z;return(z=F.beforeRender)===null||z===void 0?void 0:z.call(
F)}),Pe(D,"renderProgram",this,3)([I,O])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var O;return(O=I.kill)===null||O===void 0?void 0:O.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(D,"kill",this,3)([])}}])})(en),k=g[v],_=g[b],E=H({paths:u,headLengthRatio:yt(k.length)?0:k.length,tailLengthRatio:yt(_.length)?0:_.length},a.label),w=Ld(E),C=function(){return{labelProgram:Md(e,null,n,E),labelBackgroundProgram:Rd(e,t,n,{shaderConfig:w})}},P=new Ed(e,{paths:u,extremities:g,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new S(e,null,n),createLabelPrograms:C,framePass:P}}function n0(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function a0(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function r0(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function i0(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function o0(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function s0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function l0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function c0(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function u0(e){if(n0(e))return e;if(s0(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error(
"Invalid node shape specification: ".concat(JSON.stringify(e)))}function d0(e){if(a0(e))return e;if(yu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function h0(e){if(r0(e))return e;if(l0(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function f0(e){if(o0(e))return e;if(vu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function g0(e){if(i0(e))return e;if(c0(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid e\
dge extremity specification: ".concat(JSON.stringify(e)))}function Pd(e){var t,n,a=(t=e?.shapes)!==null&&t!==void 0?t:Ga.shapes,r=(n=e?.layers)!==null&&n!==void 0?n:Ga.layers,i=a.map(u0),o=r.map(d0);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function p0(e){var t,n,a,r=(t=e?.paths)!==null&&t!==void 0?t:Qn.paths,i=(n=e?.extremities)!==null&&n!==void 0?n:Qn.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:Qn.layers,s=r.map(h0),l=i.map(g0).filter(function(u){return u!==null}),c=o.map(f0);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,
layers:c}}function Id(e,t){var n={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(n,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(n,t||{}),n}function Nd(e,t,n,a,r){var i=Pd(a),o=i.shapes,s=i.layers,l=Id(o,a?.variables),c=ws(e,t,n,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return H(H({},c),{},{variables:l})}function Fd(e,t,n,a,r,i){var o=p0(a),s=o.paths,l=o.extremities,c=o.layers,u=Pd(i),d=u.shapes,f=u.layers,p=Id(s,a?.variables),g=Cs(e,t,n,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,f);return H(H({},g),{},{variables:p,paths:s})}var m0=2;function zd(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:m0,r=t.canvas,i=r.width,o=r.height,s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=[],p=U(e),g;try{for(p.s();!(g=p.n()).done;){var m=g.value,y=m.width+a,v=m.height+a;if(y>i||v>o||s+y>i&&l+c+v>o){f.push(m);continue}s+y>i&&(u=Math.max(u,s),s=0,l+=c,c=v),m.draw(t,s,l),d[m.key]={x:s,y:l,width:m.width,height:m.height},s+=y,c=Math.max(c,v)}}catch(b){p.e(b)}finally{p.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function Ye(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Ye=function(i,o,s,l){function c(u,d){Ye(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Ye(e,t,n,a)}function Ze(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return Ye(b,"_invoke",(function(x,T,S){var k,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(R,I){return k=R,_=0,E=e,A.n=I,o}};function D(R,I){for(_=R,E=I,t=0;!P&&w&&!O&&t<C.length;t++){var O,F=C[t],z=A.p,G=F[2];R>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=R<2&&z<F[1])?(_=
0,A.v=I,A.n=F[1]):z<G&&(O=R<3||F[0]>I||I>G)&&(F[4]=R,F[5]=I,A.n=G,_=0))}if(O||R>1)return o;throw P=!0,I}return function(R,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),_=I,E=O;(t=_<2?e:E)||!P;){k||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,k){if(_||(R="next"),t=k[R]){if(!(t=t.call(k,E)))throw TypeError("iterator result is not an object");if(!t.done)return t;E=t.value,_<2&&(_=0)}else _===1&&(t=k.return)&&t.call(k),_<2&&(E=TypeError("The iterator does not provide a '"+R+"' method"),_=1);k=e}else if((t=(P=A.n<0)?E:x.call(T,A))!==o)break}catch(F){k=e,_=1,E=F}finally{w=1}}return{value:t,done:P}}})(p,m,y),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(Ye(t={},a,function(){return this}),t),d=c.
prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,Ye(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,Ye(d,"constructor",c),Ye(c,"constructor",l),l.displayName="GeneratorFunction",Ye(c,r,"GeneratorFunction"),Ye(d),Ye(d,r,"Generator"),Ye(d,a,function(){return this}),Ye(d,"toString",function(){return"[object Generator]"}),(Ze=function(){return{w:i,m:f}})()}function Gd(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function ca(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Gd(i,a,r,o,s,"next",l)}function s(l){Gd(i,a,r,o,s,"throw",l)}o(void 0)})}}var Ci=new Map,Od=!1;function y0(e){
return new Promise(function(t,n){var a=new FileReader;a.onload=function(){return t(a.result)},a.onerror=n,a.readAsDataURL(e)})}function v0(e){if(!Ci.has(e)){var t=fetch(e).then(function(n){return n.blob()}).then(y0).catch(function(){return Ci.delete(e),null});Ci.set(e,t)}return Ci.get(e)}function b0(e){return Rs.apply(this,arguments)}function Rs(){return Rs=ca(Ze().m(function e(t){var n,a,r;return Ze().w(function(i){for(;;)switch(i.n){case 0:return n=document.createElement("div"),n.innerHTML=t,a=Array.from(n.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=ca(Ze().m(function s(l){var c;return Ze().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,v0(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute(
"src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,n.innerHTML)}},e)})),Rs.apply(this,arguments)}function Bd(e){return Ls.apply(this,arguments)}function Ls(){return Ls=ca(Ze().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return Ze().w(function(y){for(;;)switch(y.n){case 0:if(n=m.length>1&&m[1]!==void 0?m[1]:1,a=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){y.n=1;break}return y.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){
y.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),y.a(2,null);case 2:return d=Math.ceil(s*n),f=Math.ceil(l*n),p=new Blob([a],{type:"image/svg+xml"}),g=URL.createObjectURL(p),y.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=f,x.getContext("2d").drawImage(b,0,0,d,f),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){Od||(Od=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}
throw T}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},e)})),Ls.apply(this,arguments)}function x0(e,t){var n=document.createElement("div");n.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",n.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(n);var a=n.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(n),{width:Math.ceil(r),height:Math.ceil(i)}}function S0(e,t,n,a){return Ds.apply(this,arguments)}function Ds(){return Ds=ca(Ze().m(function e(t,n,a,r){var i,o,s,l,c,u,d,f,p=arguments;return Ze().w(function(g){for(;;)switch(g.n){case 0:return i=p.length>4&&p[4]!==void 0?p[4]:1,o=t instanceof HTMLElement?t.outerHTML:t,g.n=1,b0(o);case 1:return s=g.v,(a==null||r==
null)&&(l=x0(s,n),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=n?"<style>".concat(n,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,Bd(f,1))}},e)})),Ds.apply(this,arguments)}function T0(e){return Ms.apply(this,arguments)}function Ms(){return Ms=ca(Ze().m(function e(t){var n,a=arguments,r;return Ze().w(function(i){for(;;)switch(i.n){case 0:n=a.length>1&&a[1]!==void 0?a[1]:1,r=t.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,t.canvas);case 2:return i.
a(2,Bd(t.svg,n));case 3:return i.a(2,S0(t.html,t.css,t.width,t.height,n));case 4:return i.a(2)}},e)})),Ms.apply(this,arguments)}var la=2048,Wd=(function(){function e(t,n,a){ie(this,e),M(this,"cache",new Map),M(this,"pending",new Set),M(this,"atlas",{}),M(this,"glTexture",null),M(this,"dirty",!0),this.gl=t,this.renderers=n,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=la,this.packCanvas.height=la,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(n,a,r){var i=this,o="".concat(n,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=ca(Ze().m(function d(f){var p;return Ze().
w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),f){g.n=2;break}return g.a(2);case 2:return g.n=3,T0(f,c);case 3:if(p=g.v,!(!p||p.width===0||p.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:p,width:p.width,height:p.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var n=[];if(this.cache.forEach(function(c,u){n.push({key:u,width:c.width,height:c.height,draw:function(f,p,g){f.drawImage(c.image,p,g)}})}),n.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,la,la);var r=zd(n,this.packCtx,a),
i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(la,"x").concat(la," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Va),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(n){if(this.
glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(n,a){var r="".concat(n,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(n){var a="".concat(n,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.
packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Ps=(function(){function e(t){ie(this,e),M(this,"buckets",new Map),M(this,"keyDepth",new Map);var n=U(t),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){n.e(i)}finally{n.f()}}return oe(e,[{key:"has",value:function(n){return this.keyDepth.has(n)}},{key:"getBucket",value:function(n){return this.buckets.get(n)}},{key:"set",value:function(n,a){var r,i=this.keyDepth.get(n);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(n)),o.add(n),this.keyDepth.set(n,a)}}},
{key:"remove",value:function(n){var a=this.keyDepth.get(n);a!==void 0&&(this.buckets.get(a).delete(n),this.keyDepth.delete(n))}},{key:"clearAll",value:function(){var n=U(this.buckets.values()),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;r.clear()}}catch(i){n.e(i)}finally{n.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(n,a){var r=this.buckets.get(n);return!r||r.size===0?[]:Z(r).sort(function(i,o){return a(i)-a(o)})}}])})(),$d=(function(e){function t(n,a){return ie(this,t),Se(this,t,[n,2,a])}return Te(t,e),oe(t,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Bt(u),p=se(f,4),g=p[0],m=p[1],y=p[2],v=p[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+
2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=g*65536+m*256+y,this.data[b+7]=v/255,this.markDirty(d)}}])})(ja),k0=1024,w0=1.5,Is=(function(){function e(t,n){var a;if(ie(this,e),M(this,"texture",null),M(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=n.channels,this.capacity=this.roundUpToPowerOfTwo((a=n.initialCapacity)!==null&&a!==void 0?a:k0);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.
log2(Math.max(1,n))))}},{key:"computeDimensions",value:function(n){var a=Math.min(n,this.maxTextureSize),r=Math.ceil(n/a);return{width:a,height:r}}},{key:"create",value:function(){var n=this.gl,a=this.channels===1?n.R32F:n.RGBA32F,r=this.channels===1?n.RED:n.RGBA;if(this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.framebuffer=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.framebufferTexture2D(
n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(n){if(!(n<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(n*w0));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"\
bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var n=this.gl;this.texture&&(n.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(n.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Ud=(function(e){function t(n,a){return ie(this,t),Se(this,t,[n,2,a])}return Te(t,e),oe(t,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.
length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var p=f*this.TEXELS_PER_ITEM*4;this.data[p+0]=r,this.data[p+1]=i,this.data[p+2]=o,this.data[p+3]=0,this.data[p+4]=s,this.data[p+5]=l,this.data[p+6]=c,this.data[p+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(ja);var x2=qe(qt()),S2=qe(Sn());function _0(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Hd(e,t){if(e==null)return{};var n,a,r=_0(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}var E0=["factor"],A0=["factor"],jd=1.5,Ns={x:.5,y:.5,angle:0,ratio:1},Vd=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Se(this,t,[].concat(r)),M(n,"minRatio",null),M(n,"maxRatio",null),M(n,"enabled",!0),M(n,"enabledZooming",!0),M(n,"enabledPanning",!0),M(n,"enabledRotation",!0),M(n,"constrainState",null),M(n,"state",H({},Ns)),M(n,"previousState",H(
{},Ns)),M(n,"nextFrame",null),M(n,"currentAnimationFrom",null),M(n,"currentAnimationTo",null),M(n,"animationCallback",null),n}return Te(t,e),oe(t,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return H({},this.state)}},{key:"getPreviousState",value:function(){return H({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&
typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return Pu(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,H(H({},Fu),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==
null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?jd:r,o=Hd(a,E0);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?jd:r,o=Hd(a,A0);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Ns,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=ti(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var p=r.duration>0?(Date.now()-l)/r.duration:1;if(p>=1){o.nextFrame=null,o.setState(
u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(p);o.setState({x:c.x+(u.x-c.x)*g,y:c.y+(u.y-c.y)*g,angle:c.angle+(u.angle-c.angle)*g,ratio:c.ratio+(u.ratio-c.ratio)*g}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new t;return r.setState(a)}}])})(ii);function Je(e,t){var n=t.
getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function _t(e,t){var n=H(H({},Je(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e});return n}function En(e){var t="x"in e?e:H(H({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function C0(e,t){var n=_t(e,t);return n.delta=lh(e),n}var R0=2;function Di(e){for(var t=[],n=0,a=Math.min(e.length,R0);n<a;n++)t.push(e[n]);return t}function Ka(e,t,n){var a={touches:Di(e.touches).map(function(r){return Je(r,n)}),previousTouches:t.map(function(r){return Je(r,n)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=
!0},original:e};return a}function lh(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var ch=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t),r.container=n,r.renderer=a,r}return Te(t,e),oe(t)})(ii),L0=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],D0=L0.reduce(function(e,t){return H(H({},e),{},M({},t,li[t]))},{});function Xa(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var M0=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t,[n,a]),M(r,"enabled",!0),M(r,"draggedEven\
ts",0),M(r,"downStartTime",null),M(r,"lastMouseX",null),M(r,"lastMouseY",null),M(r,"isMouseDown",!1),M(r,"isMoving",!1),M(r,"isPanningStage",!1),M(r,"movingTimeout",null),M(r,"startCameraState",null),M(r,"clicks",0),M(r,"doubleClickTimeout",null),M(r,"isRightMouseDown",!1),M(r,"startRotationAngle",null),M(r,"startCameraAngle",null),M(r,"currentWheelDirection",0),M(r,"lastWheelAnimationId",0),M(r,"settings",D0),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),n.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),n.addEventListener("pointerdown",r.handleDown,{capture:!1}),n.addEventListener(
"wheel",r.handleWheel,{capture:!1,passive:!1}),n.addEventListener("pointerleave",r.handleLeave,{capture:!1}),n.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return Te(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;
if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",_t(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",_t(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=_t(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(
i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Je(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Xa(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Je(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Je(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit(
"mousedown",_t(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||Xa(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",_t(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Je(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==
s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&f&&r.renderer.refresh()},0),this.emit("mouseup",_t(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||Xa(a))){var i=_t(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=
window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Je(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,p=u.y-d.y,g=o.getState(),m=g.x+f,y=g.y+p;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:m,y}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var v=Je(a,this.container),b=v.x,x=v.y,T=this.container.offsetWidth/2,S=this.container.offsetHeight/2,k=Math.atan2(x-S,b-T),_=k-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+_}),a.preventDefault(),a.stopPropagation()}}}}},
{key:"handleLeave",value:function(a){Xa(a)||this.emit("mouseleave",_t(a,this.container))}},{key:"handleEnter",value:function(a){Xa(a)||this.emit("mouseenter",_t(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=C0(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=lh(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),f=l>0?1:-1,p=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&p-this.lastWheelTriggerTime<
this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Je(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=p}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(ch),P0=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],I0=P0.reduce(function(e,t){return H(H({},e),{},M({},t,li[t]))},{}),N0=(function(e){function t(n,a){var r;return ie(this,t),r=Se(this,t,[n,a]),M(r,"enabled",!0),M(r,"isMoving",!1),M(r,"hasMoved",!1),M(r,"isPanningStage",!1),M(r,"isZoomingSt\
age",!1),M(r,"touchMode",0),M(r,"startTouchesPositions",[]),M(r,"lastTouches",[]),M(r,"lastTap",null),M(r,"settings",I0),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),n.addEventListener("touchstart",r.handleStart,{capture:!1}),n.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return Te(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"\
getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Di(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(p){return Je(p,r.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.
y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",Ka(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();
r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Ka(a,this.lastTouches,this.container)),!a.touches.length){var s=Je(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Ka(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().
ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var p=Ka(a,this.lastTouches,this.container);this.emit("tap",p),this.lastTap={time:Date.now(),position:p.touches[0]||p.previousTouches[0]}}}this.lastTouches=Di(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Di(a.touches),s=o.map(function(V){return Je(V,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Ka(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(
function(V,ae){var J=r.startTouchesPositions[ae];return J&&(V.x!==J.x||V.y!==J.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var p=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=p.x,m=p.y,y=this.renderer.viewportToFramedGraph(s[0]),v=y.x,b=y.y;u.setState({x:d.x+g-v,y:d.y+m-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},T=s[0],S=T.x,k=T.y,_=s[1],E=_.x,w=_.y,C=Math.atan2(w-k,E-S)-this.
startTouchesAngle,P=Math.hypot(w-k,E-S)/this.startTouchesDistance,A=u.getBoundedRatio(d.ratio/P);x.ratio=A,x.angle=d.angle+C;var D=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(D.width,D.height)-2*f,O=I/D.width,F=I/D.height,z=A/I,G=S-I/2/O,$=k-I/2/F,K=Xr({x:G,y:$},x.angle);G=K.x,$=K.y,x.x=R.x-G*z,x.y=R.y+$*z,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(ch),F0=(function(){function e(t,n,a,r){ie(this,e),M(this,"pendingNode",null),M(this,"session",null),this.graph=t,this.viewportToGraph=n,this.setNodesState=a,this.emit=r}return oe(e,[{key:"start",value:function(n,a,r,i,o){var s=r(n),l=!1;if(this.emit("nodeDragStart",{node:n,allDraggedNodes:s,event:a,preventSigmaDefault:function(){
l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(p){u.e(p)}finally{u.f()}return this.session={node:n,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(n,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(n),d={x:u.x-s.x,y:u.y-s.y},f=U(i),p;try{for(f.s();!(p=f.n()).done;){var g=p.value,m=o.get(g);if(!(!m||!this.graph.hasNode(g))){var y={x:m.x+d.x,y:m.y+d.y};a?this.graph.mergeNodeAttributes(g,a(y,g)):(this.graph.setNodeAttribute(g,l,y.x),this.graph.setNodeAttribute(g,c,y.y))}}}catch(v){f.e(v)}finally{
f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var n=this.session,a=n.node,r=n.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(n){n===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===n?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(n)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==n}),this.session.startNodePositions.delete(n)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function qd(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var z0=(function(){function e(t,n){ie(this,e),M(this,"groups",new Map),
M(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=n}return oe(e,[{key:"getGroupKey",value:function(n){return qd(this.graph.source(n),this.graph.target(n))}},{key:"sortGroup",value:function(n,a){var r=this,i=a.split("\0")[0];n.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(n){var a=this.getGroupKey(n),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(n)||r.push(n),this.edgeToGroupKey.set(n,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(n){var a=this.edgeToGroupKey.get(n);if(a){this.edgeToGroupKey.delete(n);var r=this.groups.get(a);if(r){var i=r.indexOf(n);i!==-1&&r.splice(i,1),r.length===
0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(n){var a,r=this.edgeToGroupKey.get(n);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(n){return this.getGroup(n).filter(function(a){return a!==n})}},{key:"rebuild",value:function(){var n=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=qd(u,d),p=n.groups.get(f);p||(p=[],n.groups.set(f,p)),p.push(l),n.edgeToGroupKey.set(l,f)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Kd(e,t){
var n;if(e===!1||e==="extend"||e==="separate")return e;var a=e[t];return a!==void 0?a:(n=e.default)!==null&&n!==void 0?n:!1}function Xd(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function Yd(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var ze={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,n,a){return t.setNodeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.cursor},isHitValid:function(t,n){var a;return((a=t.nodeDataCache[n])===null||a===void 0?void 0:a.visibility)!=="hidden"}},
edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,n,a){return t.setEdgeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return Yd(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return Xd(t.settings.nodeLabelEvents)},setHover:function(t,n,a){return t.setNodeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=Kd(a.settings.nodeLabelEvents,n);return r===
!1?null:r==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return Yd(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return Xd(t.settings.edgeLabelEvents)},setHover:function(t,n,a){return t.setEdgeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=Kd(a.settings.edgeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"edge",key:t.key}:t}}},Rn=["node","edge","nodeLabel","edgeLabel"];function G0(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Cn(e,t,n){var a;return(a=e.idsByKind[t].get(n))!==null&&a!==void 0?a:0}function Ri(e,t){
var n=U(Rn),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(r===t||ze[r].parent===t){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){n.e(f)}finally{n.f()}var l=1,c=U(Rn),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===t)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Zd(e,t,n){var a=e.nextId++;return e.idsByKind[t].set(n,a),e.lookup[a]={kind:t,key:n},a}function Jd(e,t,n){for(var a=0,r=Mi(t);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(n);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(n))}}function O0(e,t){var n=U(Rn),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(ze[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.
s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){i.e(S)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(S){n.e(S)}finally{n.f()}e.nextId=1;var l=U(Rn),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(ze[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;p>=e.nextId&&(e.nextId=p+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var g=U(Rn),m;try{for(g.s();!(m=g.n()).done;){var y=m.value,v=ze[y];if(!(v.parent===null||!v.isEnabled(t))){var b=U(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;e.idsByKind[y].set(T,e.nextId),e.lookup[e.nextId]={kind:y,key:T},e.nextId++}}catch(S){b.e(S)}finally{b.f()}}}}catch(S){g.e(S)}finally{g.f()}}function B0(e,t){var n=U(Rn),a;try{for(n.s();!(a=n.n()).done;){
var r=a.value,i=e[r],o=t[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){n.e(f)}finally{n.f()}return!0}function Qd(e,t,n){ze[t.kind].setHover(e,t.key,n)}function W0(e,t){return ze[t.kind].getCursor(e,t.key)}function Ya(e,t){return"".concat(t).concat(ze[e].eventSuffix)}function Za(e,t){return H(H({},t),{},M({},ze[e.kind].payloadKey,e.key))}function $0(e,t,n){var a=ze[t.kind].resolveForVerb;return a?a(t,n,e):t}function U0(e,t){var n=ze[t.kind].isHitValid;return n?n(e,t.key):!0}function Mi(e){return Rn.filter(function(t){return t===e||ze[t].parent===e})}function uh(e,t,n){return t&&(t=$0(e,t,n)),t&&!U0(e,t)&&(t=null),t}function Fs(e,t,n){var a=n==="wheel"?
e.stateManager.hovered:e.getHitAtPosition(t);return uh(e,a,n)}function H0(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function dh(e,t,n){var a={event:n,preventSigmaDefault:function(){return n.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:uh(e,t,"enter"),o=e.stateManager,s=o.hovered;H0(s,i)||(s&&(Qd(e,s,!1),e.emit(Ya(s.kind,"leave"),Za(s,a))),o.setHovered(i),i&&(Qd(e,i,!0),e.emit(Ya(i.kind,"enter"),Za(i,a))),e.updateContainerCursor())}function j0(e,t,n,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(En(i))},a.handleMoveBody=function(i){var o=En(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,
d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=En(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),dh(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=En(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=En(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=Fs(e,l,
o);if(u){e.emit(Ya(u.kind,o),Za(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=En(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Fs(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Ya(l.kind,"down"),Za(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=En(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",H({node:l.node,allDraggedNodes:l.allNodes},s));var c=Fs(e,o,"up");if(c){e.emit(Ya(c.kind,"up"),Za(c,s));return}e.emit("upStage",s)},t.on("mousemove",a.handleMove),t.on(
"mousemovebody",a.handleMoveBody),t.on("click",a.handleClick),t.on("rightClick",a.handleRightClick),t.on("doubleClick",a.handleDoubleClick),t.on("wheel",a.handleWheel),t.on("mousedown",a.handleDown),t.on("mouseup",a.handleUp),t.on("mouseleave",a.handleLeave),t.on("mouseenter",a.handleEnter),n.on("touchdown",a.handleDown),n.on("touchdown",a.handleMove),n.on("touchup",a.handleUp),n.on("touchmove",a.handleMove),n.on("tap",a.handleClick),n.on("doubletap",a.handleDoubleClick),n.on("touchmove",a.handleMoveBody)}function V0(e,t){var n=e.graph,a=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:n.nodes()},skipIndexation:!s,schedule:!0})},
t.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:n.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(Z(o))},schedule:!0})},t.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{
edges:[r.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},n.on("nodeAdded",t.addNodeGraphUpdate),n.on("nodeDropped",t.dropNodeGraphUpdate),n.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),n.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),n.on("edgeAdded",t.addEdgeGraphUpdate),
n.on("edgeDropped",t.dropEdgeGraphUpdate),n.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),n.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),n.on("edgesCleared",t.clearEdgesGraphUpdate),n.on("cleared",t.clearGraphUpdate)}function q0(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edge\
sCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var K0={x:.5,y:.5,angle:0,ratio:1},X0=8,Y0=.001;function Z0(e){var t=e.coords,n=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(t);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",f=a.width,p=a.height,g=e.extent,m=0;m<X0;m++){for(var y=si(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=Ot(K0,a,v,r),x=eh(b,y({x:0,y:0}),f,p),T=eh(b,y({x:1,y:0}),f,p),S=Math.hypot(T.x-x.x,T.y-x.y)||1,k=1/0,_=-1/0,E=1/0,w=-1/0,C=0,P=c.length;C<P;C++){var A=c[C],D=n[A],R=D.size/u*(d?S:1),I=-R,O=R,F=-R,z=R;if(s){var G=l(D,R);G&&(G.minX<I&&(I=G.minX),G.maxX>O&&(O=G.maxX),G.minY<F&&(F=G.minY),G.maxY>z&&(z=G.maxY))}var $=t[A],
K=$.x,V=$.y;k=Math.min(k,K+I/S),_=Math.max(_,K+O/S),E=Math.min(E,V-z/S),w=Math.max(w,V-F/S)}var ae={x:[k,_],y:[E,w]},J=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(Math.abs(ae.x[0]-g.x[0]),Math.abs(ae.x[1]-g.x[1]),Math.abs(ae.y[0]-g.y[0]),Math.abs(ae.y[1]-g.y[1]));if(g=ae,ne/J<Y0)break}return g}function eh(e,t,n,a){var r=yn(e,t);return{x:(1+r.x)*n/2,y:(1-r.y)*a/2}}var J0=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Q0=1500,ex=`.sigma-gesture-hint {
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
}`;function th(e){var t,n,a=na("style");a.textContent=e,document.head.appendChild(a);var r=((t=(n=a.sheet)===null||n===void 0?void 0:n.cssRules.length)!==null&&t!==void 0?t:0)>0;return a.remove(),r}var An=null;function tx(){return An===null&&(An=ex,th("@scope {}")&&(An=`@scope {
`.concat(An,`
}`)),th("@layer sigma-gesture-hint {}")&&(An=`@layer sigma-gesture-hint {
`.concat(An,`
}`))),An}var nx=(function(){function e(t){ie(this,e),M(this,"hideTimeout",null),this.styleElement=na("style"),this.styleElement.textContent=tx(),t.appendChild(this.styleElement),this.element=na("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return oe(e,[{key:"show",value:function(n,a){var r=this,i=n==="touch"?a.sharedGestureTouchMessage:J0?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},Q0))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),
ax=(function(){function e(t){ie(this,e),M(this,"readBuffer",null),M(this,"fence",null),M(this,"result",new Uint8Array(4)),M(this,"generation",0),M(this,"readGeneration",0),M(this,"lastEvent",null),M(this,"active",!1),M(this,"dirty",!1),M(this,"rafId",null),M(this,"killed",!1),this.options=t}return oe(e,[{key:"pointerMoved",value:function(n){this.lastEvent=n,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var n=this.options,a=n.gl,
r=n.getFrameBuffer,i=n.getPixelRatio,o=n.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Yr(a,s.x,s.y,i(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(n){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(n)})}},{key:"poll",value:function(n){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(
this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(n);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(Zr(l,c,u,d),n)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var n=this.options.gl;this.fence&&
n.deleteSync(this.fence),this.fence=null,this.readBuffer&&n.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),nh=(function(){function e(t,n){ie(this,e),this.key=t,this.size=n}return oe(e,null,[{key:"compare",value:function(n,a){return n.size>a.size?-1:n.size<a.size||n.key>a.key?1:-1}}])})(),Li=(function(){function e(){ie(this,e),M(this,"width",0),M(this,"height",0),M(this,"cellSize",0),M(this,"columns",0),M(this,"rows",0),M(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(n,a){this.width=n.width,this.height=n.height,this.cellSize=a,this.columns=Math.ceil(n.width/a),this.rows=Math.ceil(n.height/a),this.cells={}}},{key:"getIndex",value:function(n){var a=Math.floor(n.x/this.cellSize),r=Math.floor(n.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(n,a,r){
var i=new nh(n,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var n in this.cells){var a=this.cells[n];a.sort(nh.compare)}}},{key:"getLabelsToDisplay",value:function(n,a,r){var i=this.cellSize*this.cellSize,o=i/n/n,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),p=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=f;g<=p;g++)for(var m=u;m<=d;m++){var y=g*this.columns+m,v=this.cells[y];if(v)for(var b=0;b<Math.min(l,v.length);b++)c.push(v[b].key)}else for(var x in this.cells)for(var T=this.cells[x],S=0;S<Math.min(l,T.length);S++)c.push(T[S].key);return c}}])})();function rx(e){var t=e.
graph,n=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);n&&o.add(n);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;t.hasNode(c)&&t.forEachEdge(c,function(p){i.add(p)})}}catch(p){s.e(p)}finally{s.f()}var u=U(r),d;try{var f=function(){var g=d.value;if(o.has(g))return 1;t.forEachEdge(g,function(m,y,v,b){var x=v===g?b:v;r.has(x)&&i.add(m)})};for(u.s();!(d=u.n()).done;)f()}catch(p){u.e(p)}finally{u.f()}return Array.from(i)}var ua=150,da=50,ix={both:0,node:1,label:2},ox={over:0,above:1,below:2,auto:3},ah=12,sx=3,lx=(function(){function e(t){ie(this,e),M(this,"labelGrid",new Li),M(this,"edgeAnchorGrid",new Li),M(this,"displayedNodeLabels",new Set),M(this,"displayedEdgeLabels",new Set),M(this,"edgeLabelCandidates",[]),M(this,"renderedNodeLabels",new Set),
M(this,"labelSizeCache",new Map),M(this,"framePassPoints",new Float32Array(0)),M(this,"labelsDirty",!0),this.internals=t}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Li,this.edgeAnchorGrid=new Li}},{key:"processWebGLLabels",value:function(n){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=n.length;u<d;u++){var f=n[u],p=s[f];if(!(p.visibility==="hidden"||!p.label)){var g=p.labelFont||l,
m=c.get(g);m?m.push(p.label):c.set(g,[p.label])}}var y=U(c),v;try{for(y.s();!(v=y.n()).done;){var b=se(v.value,2),x=b[0],T=b[1],S=ui(x),k=S.family,_=S.weight,E=S.style,w=i.registerFont(k,_,E);i.ensureGlyphsReady(T,w)}}catch(C){y.e(C)}finally{y.f()}}},{key:"measureNodeLabel",value:function(n){var a,r;if(!n.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=n.labelSize)!==null&&a!==void 0?a:14,c=n.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(n.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=ui(c),f=d.family,p=d.weight,g=d.style,m=o.registerFont(f,p,g),y=o.measureLabel(n.label,
l,m);return this.labelSizeCache.set(u,y),y}},{key:"nodeLabelBox",value:function(n,a){var r,i,o,s,l;if(n.visibility==="hidden"||n.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(n),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var p=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:wn,g=a+p,m=n.labelBackgroundColor?(o=n.labelBackgroundPadding)!==null&&o!==void 0?o:Ti:0,y=u/2,v=d/2,b=y+m,x=v+m,T=f/2,S=0,k=0;switch((s=n.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(g+y);break;case"above":k=-(g+T);break;case"below":k=g+T;break;case"over":break;default:S=g+y}var _=(l=n.labelAngle)!==null&&l!==void 0?l:0,E=Xr({x:S,y:k},_),w=E.x,C=E.y,P=Math.abs(Math.cos(
_)),A=Math.abs(Math.sin(_)),D=P*b+A*x,R=A*b+P*x;return{minX:w-D,maxX:w+D,minY:C-R,maxY:C+R}}},{key:"computeDisplayedNodeLabels",value:function(){var n=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-ua,y:-da}),s=this.internals.viewportToFramedGraph({x:r+ua,y:-da}),l=this.internals.viewportToFramedGraph({x:-ua,y:i+da}),c=this.internals.viewportToFramedGraph({x:r+ua,y:i+da}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),p=Math.max(o.y,s.y,l.y,c.y),g=Ot({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),m=function(G){var $=yn(g,G);return{x:(1+$.x)*r/2,y:(1-$.y)*i/2}},y=m({x:u,y:f}),v=m({x:d,y:f}),b=m({x:u,y:p}),
x=m({x:d,y:p}),T={x1:Math.min(y.x,v.x,b.x,x.x),y1:Math.min(y.y,v.y,b.y,x.y),x2:Math.max(y.x,v.x,b.x,x.x),y2:Math.max(y.y,v.y,b.y,x.y)},S=this.internals,k=S.settings,_=S.nodeDataCache,E=S.nodesWithForcedLabels,w=this.labelGrid.getLabelsToDisplay(n.ratio,k.labelDensity,T);cs(w,E);for(var C=0,P=w.length;C<P;C++){var A=w[C],D=_[A];if(!this.displayedNodeLabels.has(A)&&!(D.visibility==="hidden"||D.labelVisibility==="hidden")&&D.label&&!(D.x<u||D.x>d||D.y<f||D.y>p)){var R=this.internals.framedGraphToViewport(D),I=R.x,O=R.y,F=this.internals.scaleSize(D.size);!Yt(D)&&F<k.labelRenderedSizeThreshold||I<-ua-F||I>r+ua+F||O<-da-F||O>i+da+F||this.displayedNodeLabels.add(A)}}}},{key:"buildFramePassPoints",value:function(){var n=this.internals,a=n.nodeDataCache,r=n.nodeDataTexture;if(!r)return{data:this.framePassPoints,
count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,p=a[f];if(p){var g=r.getIndex(f);g<0||(o[s*3]=g,o[s*3+1]=(u=kn[p.labelPosition||Wt.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=p.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(m){l.e(m)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(n,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var p=i[f];a&&p.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(He){
u.e(He)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var g,m,y,v=0,b=0,x=c.length;b<x;b++){var T=i[c[b]];v+=T.label.length}o.reallocate(v);for(var S=14,k=(g=s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&g!==void 0?g:wn,_=Wt.labelPosition,E=(s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0||(y=y.font)===null||y===void 0?void 0:y.family)||"sans-serif",w=new Map,C=0,P=0,A=c.length;P<A;P++){var D,R,I,O,F=c[P],z=i[F],G=z.labelFont||E,$=w.get(G);if($===void 0){var K=ui(G),V=K.family,ae=K.weight,J=K.style;$=o.registerFont(V,ae,J),w.set(G,$)}var ne={text:z.label,x:z.x,y:z.y,size:(D=z.labelSize)!==null&&D!==void 0?D:S,color:z.labelColor,nodeSize:z.size,margin:k,position:(R=z.labelPosition)!==null&&R!==void 0?R:_,hidden:!1,
forceLabel:Yt(z),type:"default",zIndex:(I=z.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:F,fontKey:$,labelAngle:(O=z.labelAngle)!==null&&O!==void 0?O:0,nodeIndex:l.getIndex(F)},pt=o.processLabel(F,C,ne);C+=pt}o.invalidateBuffers()}o.render(n)}}},{key:"renderBackdrops",value:function(n,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],f=U(s),p;try{for(f.s();!(p=f.n()).done;){var g,m=p.value,y=o[m];if(!(!y||y.visibility==="hidden")&&!(a&&y.depth!==a)){var v=(g=u?.getIndex(m))!==null&&g!==void 0?g:-1;v<0||d.push({key:m,nodeIndex:v})}}}catch(mn){f.e(mn)}finally{f.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,T,S,k,_,E,w,C,P=d[b],A=P.key,D=P.nodeIndex,R=o[A],
I=this.displayedNodeLabels.has(A),O=I?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},F=O.textHeight,z=O.width,G=O.height,$=0,K=0;if(I&&R.labelAttachment&&l){var V=l.getEntry(A,R.labelAttachment);if(V){var ae=R.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var J=V.height/c;G+=J+tn,z=Math.max(z,V.width/c),K=ae==="below"?(J+tn)/2:-(J+tn)/2}else{var ne=V.width/c;z+=ne+tn,G=Math.max(G,V.height/c),$=ae==="right"?(ne+tn)/2:-(ne+tn)/2}}}var pt=R.backdropColor?Bt(R.backdropColor):[255,255,255,255],He=R.backdropShadowColor?Bt(R.backdropShadowColor):[0,0,0,128],Nt=pt.map(function(mn){return mn/255}),jn=He.map(function(mn){return mn/255}),wa=(x=R.backdropShadowBlur)!==null&&x!==void 0?x:12,_a=(T=R.backdropPadding)!==null&&T!==void 0?T:6,Ea=R.backdropBorderColor?Bt(R.backdropBorderColor):
[0,0,0,0],Ym=Ea.map(function(mn){return mn/255}),Zm=(S=R.backdropBorderWidth)!==null&&S!==void 0?S:0,Jm=(k=R.backdropCornerRadius)!==null&&k!==void 0?k:0,Oc=(_=R.backdropLabelPadding)!==null&&_!==void 0?_:-1,Qm=Oc<0?_a:Oc,ey=(E=ix[(w=R.backdropArea)!==null&&w!==void 0?w:"both"])!==null&&E!==void 0?E:0,ty={key:A,nodeIndex:D,label:R.label,labelWidth:z,labelHeight:G,textHeight:F,type:"default",position:R.labelPosition||Wt.labelPosition,labelAngle:(C=R.labelAngle)!==null&&C!==void 0?C:0,backdropColor:Nt,backdropShadowColor:jn,backdropShadowBlur:wa,backdropPadding:_a,backdropBorderColor:Ym,backdropBorderWidth:Zm,backdropCornerRadius:Jm,backdropLabelPadding:Qm,backdropArea:ey,labelBoxOffset:[$,K]};i.processBackdrop(b,ty)}i.invalidateBuffers(),i.render(n)}}},{key:"renderLabelBackgrounds",value:function(n,a){
var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=ze.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,p=o[f];!p||p.visibility==="hidden"||a&&p.labelDepth!==a||!l&&!p.labelBackgroundColor||c.push(f)}}catch(D){u.e(D)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var g=0;g<c.length;g++){var m,y,v,b,x=c[g],T=o[x],S=(m=s?.getIndex(x))!==null&&m!==void 0?m:-1;if(!(S<0)){var k=this.measureNodeLabel(T),_=k.width,E=k.height,w=k.textHeight,C=Cn(this.internals.pickingState,"nodeLabel",x)||Cn(this.internals.pickingState,"node",x),P=T.labelBackgroundColor?Xe(T.labelBackgroundColor):Xe("transparent"),A={nodeIndex:S,id:vn(C),color:P,labelWidth:_,labelHeight:E,textHeight:w,positionMode:(y=
kn[T.labelPosition||Wt.labelPosition])!==null&&y!==void 0?y:0,labelAngle:(v=T.labelAngle)!==null&&v!==void 0?v:0,padding:(b=T.labelBackgroundPadding)!==null&&b!==void 0?b:Ti};i.processLabelBackground(g,A)}}i.invalidateBuffers(),i.render(n)}}},{key:"cacheAttachments",value:function(n){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(n&&f.depth!==n)&&f.labelAttachment){var p=l.getNodeAttributes(d),g=this.measureNodeLabel(f),m=g.width,y=g.height,v={node:d,attributes:p,pixelRatio:i,labelWidth:m,labelHeight:y};r.renderAttachment(d,f.labelAttachment,v)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},
{key:"renderAttachments",value:function(n,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),p;try{for(f.s();!(p=f.n()).done;){var g,m,y,v,b=p.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var T=i.getEntry(b,x.labelAttachment);if(T){var S=(g=u?.getIndex(b))!==null&&g!==void 0?g:-1;if(!(S<0)){var k=this.measureNodeLabel(x),_=k.width,E=k.height,w=k.textHeight,C=(m=od[x.labelAttachmentPlacement||"below"])!==null&&m!==void 0?m:0;o.processAttachment(d,{nodeIndex:S,atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/c,attachHeight:T.height/
c,positionMode:(y=kn[x.labelPosition||Wt.labelPosition])!==null&&y!==void 0?y:0,attachmentPlacement:C,labelWidth:_,labelHeight:E,textHeight:w,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),d++}}}}}}catch(P){f.e(P)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(Va),o.invalidateBuffers(),o.render(n))}}},{key:"computeDisplayedEdgeLabels",value:function(){var n=this.internals,a=n.graph,r=n.stateManager,i=n.settings,o=n.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=rx({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});cs(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=
new Set}},{key:"filterEdgeLabelsForDepth",value:function(n){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=r.extremities(d),p=i[f[0]],g=i[f[1]],m=o[d];!m||!p||!g||m.visibility==="hidden"||m.labelVisibility==="hidden"||p.visibility==="hidden"||g.visibility==="hidden"||n&&m.labelDepth!==n||m.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(n,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),p=U(f),g;try{for(p.s();!(g=p.n()).done;){var m=g.value;this.displayedEdgeLabels.add(m)}}catch(ne){p.
e(ne)}finally{p.f()}if(f.length!==0){if(this.labelsDirty){var y,v,b=0,x=U(f),T;try{for(x.s();!(T=x.n()).done;){var S=T.value;b+=s[S].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var k=(y=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&y!==void 0?y:5,_="over",E=0,w=U(f),C;try{for(w.s();!(C=w.n()).done;){var P,A,D=C.value,R=i.extremities(D),I=R[0],O=R[1],F=o[I],z=o[O],G=s[D],$=u.getIndex(I),K=u.getIndex(O),V=d.getIndex(D),ae={text:G.label,x:(F.x+z.x)/2,y:(F.y+z.y)/2,size:ah,color:G.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(P=G.labelPosition)!==null&&P!==void 0?P:_,hidden:!1,forceLabel:Yt(G),type:"default",zIndex:(A=G.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:D,fontKey:"",labelAngle:0,sourceX:F.x,sourceY:F.
y,targetX:z.x,targetY:z.y,sourceSize:F.size,targetSize:z.size,sourceShape:F.shape||"circle",targetShape:z.shape||"circle",edgeSize:G.size,offset:0,edgeAttributes:G,sourceNodeIndex:$,targetNodeIndex:K,edgeIndex:V},J=c.processEdgeLabel(D,E,ae);E+=J}}catch(ne){w.e(ne)}finally{w.f()}c.invalidateBuffers()}c.render(n)}}}},{key:"renderEdgeLabelBackgrounds",value:function(n,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=ze.edgeLabel.writesPickingThisFrame(this.internals),p=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",m=this.filterEdgeLabelsForDepth(a),y=[],v=U(m),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!f&&
!c[x].labelBackgroundColor||y.push(x)}}catch(F){v.e(F)}finally{v.f()}if(y.length!==0){s.reallocate(y.length);for(var T=0;T<y.length;T++){var S,k,_,E=y[T],w=c[E],C=w.label,P=l.measureLabelAtlasWidth(C),A=(S=w.labelPosition)!==null&&S!==void 0?S:g,D=typeof A=="string"&&(k=ox[A])!==null&&k!==void 0?k:0,R=Cn(this.internals.pickingState,"edgeLabel",E)||Cn(this.internals.pickingState,"edge",E),I=w.labelBackgroundColor?Xe(w.labelBackgroundColor):Xe("transparent"),O={edgeIndex:d.getIndex(E),baseFontSize:ah,totalTextWidth:P,positionMode:D,margin:p,padding:(_=w.labelBackgroundPadding)!==null&&_!==void 0?_:sx,color:I,id:vn(R),edgeAttributes:w};s.processEdgeLabelBackground(T,E,O)}s.invalidateBuffers(),s.render(n)}}}}])})(),cx=(function(){function e(t,n,a,r){ie(this,e),M(this,"nodeStates",new Map),M(this,
"edgeStates",new Map),M(this,"hovered",null),M(this,"dirtyNodes",new Set),M(this,"dirtyEdges",new Set),M(this,"graphStateChanged",!1),M(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=n,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=ns(r)}return oe(e,[{key:"getNodeState",value:function(n){n=""+n;var a=this.nodeStates.get(n);return a||(a=Au(this.customNodeStateDefaults),this.nodeStates.set(n,a)),a}},{key:"getEdgeState",value:function(n){n=""+n;var a=this.edgeStates.get(n);return a||(a=Cu(this.customEdgeStateDefaults),this.edgeStates.set(n,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var n=new Set,a=U(this.nodeStates),r;try{for(a.
s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.isHighlighted&&n.add(o)}}catch(l){a.e(l)}finally{a.f()}return n}},{key:"setNodeState",value:function(n,a){n=""+n;var r=this.getNodeState(n);if(ta(r,a)){var i=H(H({},r),a);this.nodeStates.set(n,i),this.dirtyNodes.add(n),this.updateHoveredNodeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(n,a){n=""+n;var r=this.getEdgeState(n);if(ta(r,a)){var i=H(H({},r),a);this.edgeStates.set(n,i),this.dirtyEdges.add(n),this.updateHoveredEdgeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(n){if(ta(this.graphState,n)){var a=H(H({},this.graphState),n);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=
!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(ta(l,a)){var c=H(H({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(ta(l,a)){var c=H(H({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(n){var a=U(n),r;try{for(a.s();!(r=
a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(n){this.nodeStates.delete(n),this.dirtyNodes.delete(n),this.clearHoveredFor("node",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(n){this.edgeStates.delete(n),this.dirtyEdges.delete(n),this.clearHoveredFor("edge",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(n){var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(n){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},
{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Mi("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Mi("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=ns(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(n){this.hovered=n}},{key:"clearHoveredFor",value:function(n,a){this.hovered&&this.hovered.key===a&&Mi(n).includes(this.hovered.kind)&&(this.hovered=null)}},
{key:"clearHoveredForKinds",value:function(n){this.hovered&&n.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var n,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFrom\
Edges",value:function(){var n,a=((n=this.hovered)===null||n===void 0?void 0:n.kind)==="node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=se(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(
s,H(H({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===n&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===n&&(this.hovered=null)}}])})(),rh=1,ih=2,oh=3,sh=4,ux=(function(e){function t(n,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,
t),l=Se(this,t),M(l,"nodeReducer",null),M(l,"edgeReducer",null),M(l,"stageCanvas",null),M(l,"mouseLayer",null),M(l,"gestureHint",null),M(l,"extraElements",{}),M(l,"webGLContext",null),M(l,"pickingFrameBuffer",null),M(l,"pickingTexture",null),M(l,"pickingDepthBuffer",null),M(l,"activeListeners",{}),M(l,"nodeVariableEntries",[]),M(l,"edgeVariableEntries",[]),M(l,"edgePathsByName",new Map),M(l,"nodeProgramIndex",{}),M(l,"edgeProgramIndex",{}),M(l,"edgeTextureIndexCache",{}),M(l,"nodeGraphCoords",{}),M(l,"nodeExtent",{x:[0,1],y:[0,1]}),M(l,"matrix",Ke()),M(l,"invMatrix",Ke()),M(l,"correctionRatio",1),M(l,"frameId",0),M(l,"customBBox",null),M(l,"gpuTimerExt",void 0),M(l,"activeGpuTimerQuery",null),M(l,"pendingGpuTimerQueries",[]),M(l,"normalizationFunction",si({x:[0,1],y:[0,1]})),M(l,"graphToVi\
ewportRatio",1),M(l,"pickingState",G0()),M(l,"prevNodeVisibilities",{}),M(l,"width",0),M(l,"height",0),M(l,"autoRescaleFrozen",!1),M(l,"stylesDeclaration",null),M(l,"resolvedStageStyle",{}),M(l,"renderFrame",null),M(l,"contextLost",!1),M(l,"pendingProcess","full"),M(l,"needToRefreshState",!1),M(l,"checkEdgesEventsFrame",null),M(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),M(l,"depthLayers",Z(ei)),M(l,"customLayerPrograms",new Map),M(l,"nodeShapeSlug",null),M(l,"sdfAtlas",null),M(l,"depthRanges",{nodes:{},edges:{}}),M(l,"nodeBaseDepth",{}),M(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,p=f===void 0?{}:f,g=c.nodeReducer,m=c.edgeReducer,y=c.customNodeState,v=c.customEdgeState,b=c.customGraphState;l.stateManager=new cx(function(){return l.scheduleStateRefresh()},
y,v,b);var x=u??Du;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:ai.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:ai.edges,stage:d.stage}:ai,l.nodeReducer=g??null,l.edgeReducer=m??null;var T=as(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=as(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=ls(l.stylesDeclaration.stage,l.stateManager.graphState));var S=Gu(p);if(ci(S),S.enableNodeDrag){var k=T.xAttribute,_=T.yAttribute;if((!k||!_)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attri\
bute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(zu(n),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new z0(n,function(z,G){for(var $=0;$<z.length;$++){var K=l.stateManager.getEdgeState(z[$]);K.parallelIndex=$,K.parallelCount=G}});var E=new F0(n,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(z,G){return l.emit(z,G)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:Z(ei),!(d!=null&&d.nodes)&&!Jr.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".concat(Jr.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!Qr.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".
concat(Qr.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Ps(l.depthLayers),edges:new Ps(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=na("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var w=new $d(l.webGLContext),C=new Is(l.webGLContext,{channels:1}),P=new Ud(l.webGLContext),A=new Is(l.webGLContext,{channels:4}),D=l.webGLContext,R=new ax({gl:D,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.
pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(G,$){var K;return dh(l.internals,(K=l.pickingState.lookup[G])!==null&&K!==void 0?K:null,$)}}),I=l.initPrograms(x,S),O=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,F=null;return O&&Object.keys(O).length>0&&(F=new Wd(D,O,function(){return l.scheduleRender()})),l.internals=H(H({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:x,pixelRatio:Oa(),graph:n,stateManager:l.stateManager,dragManager:E,hoverResolver:R,nodeStyleAnalysis:T,pickingState:l.pickingState},I),{},{attachmentManager:F,nodeDataTexture:w,nodeFrameTexture:C,edgeDataTexture:P,edgeFrameTexture:A,getDimensions:function(){return l.
getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(G){return l.getHitAtPosition(G)},setNodeState:function(G,$){return l.setNodeState(G,$)},setEdgeState:function(G,$){return l.setEdgeState(G,$)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(G){return l.viewportToFramedGraph(G)},viewportToGraph:function(G){return l.viewportToGraph(G)},framedGraphToViewport:function(G){return l.framedGraphToViewport(G)},scaleSize:function(G){return l.scaleSize(G)},emit:function(G,$){return l.emit(G,$)}}),l.labelRenderer=new lx(l.internals),l.resize(),
l.initializeWebGLLabels(),l.camera=new Vd,l.bindCameraHandlers(),l.mouseCaptor=new M0(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new N0(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Te(t,e),oe(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Tn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(
a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},
{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),
this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Yo(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Zr.apply(void 0,Z(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return j0(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return V0({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.
bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){q0(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.
internals.nodeShapeMap[a.shape]]:ra(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=Z0({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(K,V){return a.labelRenderer.nodeLabelBox(K,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=
si(this.customBBox||this.nodeExtent);var f=new Vd,p=Ot(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",m=!1;Ri(this.pickingState,"node");for(var y=r.nodes(),v=0,b=y.length;v<b;v++){var x=y[v],T=this.internals.nodeDataCache[x],S=this.nodeGraphCoords[x];T.x=S.x,T.y=S.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[x]&&(m=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,T.size,this.framedGraphToViewport(T,{matrix:p})),g&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(
x,T.size,this.framedGraphToViewport(T,{matrix:p}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(y.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var _=this.internals.nodeDataCache,E=U(this.depthLayers),w;try{for(E.s();!(w=E.n()).done;){var C=w.value,P=this.itemBuckets.nodes.getSorted(C,function($){return _[$].zIndex});if(P.length!==0){this.depthRanges.nodes[C]=[{offset:k,count:P.length}];var A=U(P),D;try{for(A.s();!(D=A.n()).done;){var R=D.value;this.nodeBaseDepth[R]=C,Zd(this.pickingState,"node",R),this.addNodeToProgram(R,k++)}}catch($){A.e($)}finally{A.f()}}}}catch($){E.e($)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var I=0,O=y.length;I<O;I++)this.prevNodeVisibilities[y[I]]=this.internals.nodeDataCache[y[I]].
visibility;this.labelRenderer.processWebGLLabels(y);var F=U(this.customLayerPrograms.values()),z;try{for(F.s();!(z=F.n()).done;){var G=z.value.program;G.cacheData&&G.cacheData()}}catch($){F.e($)}finally{F.f()}return m}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;Ri(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(g){return o[g].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.edgeBaseDepth[p]=c,Zd(this.pickingState,"edge",p),this.addEdgeToProgram(
p,i++)}}catch(g){d.e(g)}finally{d.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(ds(this.depthRanges.nodes,r,o),hs(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(ds(this.depthRanges.edges,r,o),hs(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){
return a.cleanCameraState(i,r.cameraPanBoundaries&&re(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=H({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],p=se(c.y,2),g=p[0],m=p[1],y=[this.graphToViewport({x:d,y:g},{cameraState:a}),
this.graphToViewport({x:f,y:g},{cameraState:a}),this.graphToViewport({x:d,y:m},{cameraState:a}),this.graphToViewport({x:f,y:m},{cameraState:a})],v=1/0,b=-1/0,x=1/0,T=-1/0;y.forEach(function(R){var I=R.x,O=R.y;v=Math.min(v,I),b=Math.max(b,I),x=Math.min(x,O),T=Math.max(T,O)});var S=b-v,k=T-x,_=this.getDimensions(),E=_.width,w=_.height,C=0,P=0;if(S>=E?b<E-o?C=b-(E-o):v>o&&(C=v-o):b>E+o?C=b-(E+o):v<-o&&(C=v+o),k>=w?T<w-o?P=T-(w-o):x>o&&(P=x-o):T>w+o?P=T-(w+o):x<-o&&(P=x+o),C||P){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),D=this.viewportToFramedGraph({x:C,y:P},{cameraState:a});C=D.x-A.x,P=D.y-A.y,l.x+=C,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Ot(
a,r,i,o),this.invMatrix=Ot(a,r,i,o,!0),this.correctionRatio=Xo(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=H({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),O0(this.pickingState,this.internals),B0(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.
renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=
c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=ze.edge.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var p=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),m=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(p.bindFramebuffer(p.FRAMEBUFFER,
this.pickingFrameBuffer),p.viewport(0,0,g,m),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(oh),this.internals.edgeDataTexture.bind(sh),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(rh),this.internals.settings.renderLabels){
this.labelRenderer.computeDisplayedNodeLabels();var y=this.labelRenderer.buildFramePassPoints(),v=y.data,b=y.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(ih)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=U(this.customLayerPrograms.values()),T;try{for(x.s();!(T=x.n()).done;){var S=T.value.program;S.preRender&&S.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.blendFunc(p.ONE,p.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,_=U(this.depthLayers),E;try{for(_.s();!(E=_.n()).done;){var w=E.value,C=U(
this.customLayerPrograms.values()),P;try{for(C.s();!(P=C.n()).done;){var A=P.value;A.depth===w&&A.program.render(d)}}catch(ne){C.e(ne)}finally{C.f()}var D=this.depthRanges.edges[w];if(D&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=U(D),I;try{for(R.s();!(I=R.n()).done;){var O=I.value,F=O.offset,z=O.count;z>0&&this.edgeProgram.render(f,F,z)}}catch(ne){R.e(ne)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(ze.edgeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderEdgeLabels(d,w)),this.labelRenderer.cacheAttachments(w),this.labelRenderer.renderBackdrops(H(H({},d),{},{pickingFrameBuffer:null}),w);var G=this.depthRanges.nodes[w];if(G){var $=U(G),K;try{for($.s();!(K=
$.n()).done;){var V=K.value,ae=V.offset,J=V.count;J>0&&this.nodeProgram.render(d,ae,J)}}catch(ne){$.e(ne)}finally{$.f()}}k&&(this.labelRenderer.renderAttachments(H(H({},d),{},{pickingFrameBuffer:null}),w),this.labelRenderer.renderLabelBackgrounds(ze.nodeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),w),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,w))}}catch(ne){_.e(ne)}finally{_.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(p.bindFramebuffer(p.READ_FRAMEBUFFER,this.pickingFrameBuffer),p.bindFramebuffer(p.DRAW_FRAMEBUFFER,null),p.blitFramebuffer(0,0,g,m,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,p.COLOR_BUFFER_BIT,p.NEAREST)),this.internals.
settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=H({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=
this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,
r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<
l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],p=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:r[f])!==null&&c!==void 0?c:p.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(os(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.
nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},xn(this.internals.nodesWithForcedLabels,a,Yt(o)),xn(this.internals.nodesWithBackdrop,a,us(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){Jd(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.
delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,p=d.spread.compute(i.parallelIndex,i.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(p=-p),r[d.spread.variable]=p}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.
getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(ss(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,xn(this.internals.edgesWithForcedLabels,a,Yt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Jd(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.
delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges=
{},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Ri(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Ri(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.
apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(oi(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(Cn(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,f=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,p=this.edgeProgram.resolveEdgeIds(s,d,f),g=p.pathId,m=p.headId,y=p.tailId,v=p.headLengthRatio,b=p.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.
getIndex(c),s.size,v,b,g,m,y),this.edgeProgram.process(Cn(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,
labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:oh,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:ih,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:sh,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:rh,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error(
'Sigma: layer "'.concat(a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();
if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,
1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=Nd(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,p=s.framePass,g=s.shapeSlug,m=s.shapeNameToIndex,y=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=p,this.nodeVariableEntries=Object.entries(v),g&&(this.nodeShapeSlug=g);var b=Fd(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,
a?.nodes),x=b.edgeProgram,T=b.createLabelPrograms,S=b.framePass,k=b.variables,_=b.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=x,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(_.map(function(E){return[E.name,E]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:m??null,nodeGlobalShapeIds:y??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===
null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=na(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?
this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",H({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.
extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current lay\
ers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"\
setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNode\
DisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState(
{isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new nx(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&W0(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.
resolvedStageStyle=ls(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return H({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return H({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return H({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=
r,ci(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=H(H({},this.internals.settings),a),ci(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Oa(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.
settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.
emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){a.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;
this.refreshNodeState(u)&&(s=!0)}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){a.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var p=f.value;this.refreshEdgeState(p)&&(s=!0)}}catch(g){d.e(g)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,
d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var p;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?p=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:p=ra(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,p].concat(Z(oi(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var g=this.nodeProgramIndex[a];return g!==void 0&&(this.addNodeToProgram(a,g),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var m=this.internals.graph.getNodeAttributes(
a),y=this.stateManager.getNodeState(a),v=r.size,b=r.shape,x=r.depth,T=r.zIndex,S=r.labelAttachment,k=r.rotationAlignment,_=r.labelRotationAlignment,E=r.color;os(this.stylesDeclaration.nodes,m,y,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,m,y);var w=this.nodeGraphCoords[a],C=r.x!==w.x||r.y!==w.y;if(C&&(w.x=r.x,w.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),xn(this.internals.nodesWithForcedLabels,a,Yt(r)),xn(this.internals.nodesWithBackdrop,a,us(r)),C||r.size!==v||r.shape!==
b||r.rotationAlignment!==k||r.labelRotationAlignment!==_||r.color!==E){var P,A;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:A=ra(r.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[a,r.x,r.y,r.size,A].concat(Z(oi(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var D=this.nodeProgramIndex[a];return D!==void 0&&(this.addNodeToProgram(a,D),this.nodeProgram.invalidateBuffers()),r.zIndex!==T}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];
i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,f=r.zIndex,p=r.size,g=r.path,m=r.selfLoopPath,y=r.parallelPath,v=r.head,b=r.tail;ss(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),xn(this.internals.edgesWithForcedLabels,a,Yt(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var T=r.size!==p||r.path!==g||r.selfLoopPath!==m||r.parallelPath!==y||r.head!==v||r.tail!==b;if(T)
this.addEdgeToProgram(a,x),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),k=this.internals.graph.target(a),_=this.internals.nodeDataCache[S],E=this.internals.nodeDataCache[k],w=this.edgeTextureIndexCache[a];this.edgeProgram.process(Cn(this.pickingState,"edge",a),x,_,E,r,w),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(_){return r.addNode(_)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(_){return r.addEdge(_)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===
null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var p,g,m=""+u[d],y=(p=this.internals.nodeDataCache[m])===null||p===void 0?void 0:p.labelAttachment;if(this.updateNode(m),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[m])!==null&&g!==void 0&&g.labelAttachment||y)&&this.internals.attachmentManager.invalidateNode(m),i){var v=this.nodeProgramIndex[m];if(v===void 0)throw new Error('Sigma: node "'.concat(m,`" can't be repaint`));this.addNodeToProgram(m,v)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,T=b.length;x<T;x++){var S=""+b[x];if(this.updateEdge(S),i){var k=this.edgeProgramIndex[S];if(k===void 0)throw new Error('Sigma: edge "'.concat(
S,`" can't be repaint`));this.addEdgeToProgram(S,k)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh(H(H({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof d=="number"&&(r=Math.max(r,d));var p=r/o,g={x:this.width/2,y:this.
height/2},m=this.viewportToFramedGraph(a),y=this.viewportToFramedGraph(g);return{angle:s,x:(m.x-y.x)*(1-p)+l,y:(m.y-y.y)*(1-p)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ot(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=yn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.
y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ot(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=yn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.
framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],f=d.x,p=d.y;f<i&&(i=f),f>o&&(o=f),p<s&&(s=p),p>l&&(l=p)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},
{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.
kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(g){c.e(g)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=
null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var p in this.extraElements)this.extraElements[p].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?
arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(ii),hh=ux;var L2=qe(qt());function fh(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function mh(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=fh(n,0),i=fh(a,0),o=`
`.concat(oa,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function gh(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function yh(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=gh(n,0),i=gh(a,0),o=`
`.concat(oa,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function ph(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function vh(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=ph(n,0),i=ph(a,0),o=`
`.concat(oa,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var dx="pixels",hx="butt";function fx(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function gx(e){var t,n;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(t=e.tail)!==null&&t!==void 0?t:0,head:(n=e.head)!==null&&n!==void 0?n:0}}function bh(e){var t,n,a,r,i,o,s,l=e??{},c=(t=l.dashColor)!==null&&t!==void 0?t:{attribute:"color"},u=(n=l.gapColor)!==null&&n!==void 0?n:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,p=(s=l.cap)!==null&&s!==void 0?s:hx,g=fx(l.solidExtremities),m=gx(l.solidMargin),
y=Na(c,"dashColor"),v=[d.dashSize,d.gapSize,d.dashOffset].map(function(A){var D;return((D=A.mode)!==null&&D!==void 0?D:dx)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:v},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[g.tail?1:0,g.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[m.tail,m.head]}],x=Z(y.attributes),T=y.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var k=Na(u,"gapColor");S=k.glsl,x.push.apply(x,Z(k.attributes)),T=T||k.needsNodeColors}var _=!("value"in d.dashSize),E=!("value"in d.gapSize),w=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(A){if("value"in d[A])b.push({name:"u_".concat(A),type:"float",value:d[A].value});else{var D;x.push({name:"\
a_".concat(A),size:1,type:WebGL2RenderingContext.FLOAT,source:d[A].attribute}),b.push({name:"u_".concat(A),type:"float",value:(D=d[A].default)!==null&&D!==void 0?D:0})}});var C=function(D,R){return R?"(v_".concat(D," > 0.0 ? v_").concat(D," : u_").concat(D,")"):"u_".concat(D)},P=`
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
`);return{name:"dashed",glsl:P,uniforms:b,attributes:x,needsNodeColors:T}}function xh(e){var t=e??{},n=t.segments,a=n===void 0?16:n,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Pi(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(_s("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:p,cornerSkipGlsl:g,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function zs(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(_s("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function Sh(e){var t=e??{},n=t.lengthRatio,a=n===void 0?5:n,r=t.widthRatio,i=r===void 0?4:r,o=t.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var I2=qe(Sn());var z2=qe(qt());function Ii(e,t){return{type:"number",default:e,variable:t?.variable}}function Th(e,t){return{type:"color",default:e,variable:t?.variable}}function Ni(e,t){return{type:"string",default:e,variable:t?.variable}}function kh(e,t){return{type:"boolean",default:e,variable:t?.variable}}function Fi(e,t){return{type:{enum:e},default:t,variable:!1}}function wh(e,t){return{type:"array",items:e,minItems:t?.minItems}}function Gs(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function px(e){if(Array.isArray(e))return Gs(e)}function mx(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function yx(e,t){if(e){if(typeof e=="string")return Gs(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Gs(e,t):void 0}}function vx(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ha(e){return px(e)||mx(e)||yx(e)||vx()}function Gi(e){"@babel/helpers - typeof";return Gi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Gi(e)}function Os(e){return Gi(e)==="object"&&e!==null&&"attribute"in e}function _h(e){return typeof e=="string"}function zi(e){return Gi(e)==="object"&&e!==null&&"attribute"in e}function bx(e){var t=e.filter(function(y){return y.fill}).length,n=le(t||1),a=e.flatMap(function(y,v){if(y.fill)return[];var b=y.size,x=y.mode,T=x==="pixels",S;return zi(b)?S="v_borderSize_".concat(v+1):S=le(typeof b=="number"?b:0),T?[
"  float borderSize_".concat(v+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(v+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),r=e.flatMap(function(y,v){return y.fill?[]:["borderSize_".concat(v+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(y,v){return y.fill?["  float borderSize_".concat(v+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(y,v){return"  float boundary_".concat(v+1," = boundary_").concat(v," - borderSize_").concat(v+1,";")}).join(`
`),l=e.map(function(y,v){var b=y.color;return Os(b)?"  vec4 borderColor_".concat(v+1," = v_borderColor_").concat(v+1,";"):"  vec4 borderColor_".concat(v+1," = u_borderColor_").concat(v+1,";")}).join(`
`),c=e.map(function(y,v){return"  borderColor_".concat(v+1,`.a *= bias;
  if (borderSize_`).concat(v+1," <= 2.0 * context.aaWidth) { borderColor_").concat(v+1," = ").concat(v===0?"borderColor_1":"borderColor_".concat(v),"; }")}).join(`
`),u=e.map(function(y,v){return v===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(v,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(v+1,", borderColor_").concat(v,", (context.sdf - boundary_").concat(v,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(v+1,`) {
    color = borderColor_`).concat(v+1,`;
  } else `)}).join(""),d=[].concat(ha(e.flatMap(function(y,v){var b=y.color;return Os(b)?["vec4 v_borderColor_".concat(v+1)]:[]})),ha(e.flatMap(function(y,v){var b=y.size;return zi(b)?["float v_borderSize_".concat(v+1)]:[]}))),f=e.flatMap(function(y,v){var b=y.color;return _h(b)?["vec4 u_borderColor_".concat(v+1)]:[]}),p=[].concat(ha(d),ha(f)).join(", "),g=zi(e[0].size),m=`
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
`);return m}function Eh(e){var t,n=(t=e?.borders)!==null&&t!==void 0?t:[];if(n.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=n.flatMap(function(l,c){var u=l.color;return _h(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:Pa(u)}]:[]}),s=[].concat(ha(n.flatMap(function(l,c){var u=l.color;return Os(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),ha(n.flatMap(function(l,c){var u=l.size;return zi(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:bx(n)}}var $2={borders:wh({size:Ii(.1,{variable:!0}),color:Th("#000000",{variable:!0}),mode:Fi(["relative","pixels"],"relative"),fill:kh(!1)})};var Dh=qe(qt());function xx(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Sx(e,t){if(e==null)return{};var n,a,r=xx(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function Tx(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Mh(e){var t=Tx(e,"string");return typeof t=="symbol"?t:t+""}function $t(e,t,n){return(t=Mh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,
configurable:!0,writable:!0}):e[t]=n,e}function Ah(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function Ge(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ah(Object(n),!0).forEach(function(a){$t(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ah(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Bs(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function kx(e){if(Array.isArray(e))return Bs(e)}function wx(e){if(typeof Symbol<"u"&&
e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function _x(e,t){if(e){if(typeof e=="string")return Bs(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Bs(e,t):void 0}}function Ex(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function js(e){return kx(e)||wx(e)||_x(e)||Ex()}function Qe(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Qe=function(i,o,s,l){function c(u,d){Qe(i,u,function(f){return this._invoke(u,d,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Qe(e,t,n,a)}function Ln(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,m,y){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return Qe(b,"_invoke",(function(x,T,S){var k,_,E,w=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(R,I){return k=R,_=0,E=e,A.n=I,o}};function D(R,I){for(_=R,E=I,t=0;!P&&
w&&!O&&t<C.length;t++){var O,F=C[t],z=A.p,G=F[2];R>3?(O=G===I)&&(E=F[(_=F[4])?5:(_=3,3)],F[4]=F[5]=e):F[0]<=z&&((O=R<2&&z<F[1])?(_=0,A.v=I,A.n=F[1]):z<G&&(O=R<3||F[0]>I||I>G)&&(F[4]=R,F[5]=I,A.n=G,_=0))}if(O||R>1)return o;throw P=!0,I}return function(R,I,O){if(w>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),_=I,E=O;(t=_<2?e:E)||!P;){k||(_?_<3?(_>1&&(A.n=-1),D(_,E)):A.n=E:A.v=E);try{if(w=2,k){if(_||(R="next"),t=k[R]){if(!(t=t.call(k,E)))throw TypeError("iterator result is not an object");if(!t.done)return t;E=t.value,_<2&&(_=0)}else _===1&&(t=k.return)&&t.call(k),_<2&&(E=TypeError("The iterator does not provide a '"+R+"' method"),_=1);k=e}else if((t=(P=A.n<0)?E:x.call(T,A))!==o)break}catch(F){k=e,_=1,E=F}finally{w=1}}return{value:t,done:P}}})(p,m,y),!0),b}var o={};function s(){}
function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(Qe(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function f(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,Qe(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,Qe(d,"constructor",c),Qe(c,"constructor",l),l.displayName="GeneratorFunction",Qe(c,r,"GeneratorFunction"),Qe(d),Qe(d,r,"Generator"),Qe(d,a,function(){return this}),Qe(d,"toString",function(){return"[object Generator]"}),(Ln=function(){return{w:i,m:f}})()}function Bi(e){return Bi=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},Bi(e)}function Ph(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,
[],function(){}))}catch{}return(Ph=function(){return!!e})()}function Ax(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Cx(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ax(e)}function Rx(e,t,n){return t=Bi(t),Cx(e,Ph()?Reflect.construct(t,n||[],Bi(e).constructor):t.apply(e,n))}function Ws(e,t){return Ws=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Ws(e,t)}function Lx(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),
Object.defineProperty(e,"prototype",{writable:!1}),t&&Ws(e,t)}function Ih(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Ch(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Mh(a.key),a)}}function Nh(e,t,n){return t&&Ch(e.prototype,t),n&&Ch(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Rh(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function Vs(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Rh(i,a,r,o,s,"next",l)}function s(l){Rh(i,a,r,o,s,"throw",l)}o(void 0)})}}var qs={size:{mode:"max",value:512},objectFit:"\
cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},Dx=1;function $s(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),n&&i.setAttribute("crossOrigin",n),i.src=e})}function Mx(e){return Us.apply(this,arguments)}function Us(){return Us=Vs(Ln().m(function e(t){var n,a,r,i,o,s,l,c,u,d,f,p,g,m=arguments;return Ln().w(function(y){for(;;)switch(y.n){case 0:if(n=m.length>1&&m[1]!==void 0?m[1]:{},a=n.size,r=n.crossOrigin,r!=="use-credentials"){y.n=2;break}return y.n=1,fetch(t,{credentials:"include"});case 1:i=y.v,y.n=4;break;case 2:return y.n=3,fetch(t);case 3:i=y.
v;case 4:return y.n=5,i.text();case 5:if(o=y.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){y.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),p=URL.createObjectURL(f),g=$s(p),g.finally(function(){return URL.revokeObjectURL(p)}),y.a(2,g)}},e)})),Us.apply(this,arguments)}function Px(e){return Hs.apply(this,arguments)}function Hs(){return Hs=Vs(Ln().m(function e(t){var n,a,r,i,o,s,l=arguments;return Ln().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?
l[1]:{},r=a.size,i=a.crossOrigin,o=((n=t.split(/[#?]/)[0].split(".").pop())===null||n===void 0?void 0:n.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,Mx(t,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,$s(t,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,$s(t,{crossOrigin:i});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),Hs.apply(this,arguments)}function Ix(e,t,n){var a=n.objectFit,r=n.size,i=n.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=t.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function Nx(e,t,n){
for(var a=t.canvas,r=a.width,i=a.height,o=[],s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},f=0,p=e.length;f<p;f++){var g=e[f],m=g.key,y=g.image,v=g.sourceSize,b=g.sourceX,x=g.sourceY,T=g.destinationSize,S=T+Dx;l+S>i||s+S>r&&l+S+c>i||(s+S>r&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:m,image:y,sourceX:b,sourceY:x,sourceSize:v,destinationX:s,destinationY:l,destinationSize:T}),d[m]={x:s,y:l,size:T},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var k=u,_=l+c,E=0,w=o.length;E<w;E++){var C=o[E],P=C.image,A=C.sourceSize,D=C.sourceX,R=C.sourceY,I=C.destinationSize,O=C.destinationX,F=C.destinationY,z=I/A,G=Math.max(D,0),$=Math.max(R,0),K=Math.min(D+A,P.width)-G,V=Math.min(R+A,P.height)-$;t.drawImage(P,G,$,K,V,O+(G-D)*z,F+($-R)*z,K*z,V*z)}return{atlas:d,texture:t.getImageData(0,0,k,_),cursor:{x:s,y:l,rowHeight:c,
maxRowWidth:u}}}function Fx(e,t,n){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:Ge({},a),textures:js(r.slice(0,-1)),cursor:Ge({},i)},s=[];for(var l in t){var c,u=t[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(Ge({key:l},u))}}for(var f=function(){var g=Nx(s,n,o.cursor),m=g.atlas,y=g.texture,v=g.cursor;o.cursor=v;var b=[];s.forEach(function(x){m[x.key]?o.atlas[x.key]=Ge(Ge({},m[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(y),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},n.clearRect(0,0,n.canvas.width,n.canvas.height))};s.length;)f();return o}var zx=(function(){function e(){Ih(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}
return Nh(e,[{key:"getCorrectionOffset",value:function(n,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(n,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=i[u*a+d];c+=f,s+=f*d,l+=f*u}var p=s/c,g=l/c;return{x:p-a/2,y:g-a/2}}}])})(),Oi=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Ih(this,t),n=Rx(this,t),$t(n,"canvas",document.createElement("canvas")),$t(n,"ctx",n.canvas.getContext("2d",{willReadFrequently:!0})),$t(n,"corrector",new zx),$t(n,"imageStates",{}),$t(n,"textures",[n.ctx.getImageData(0,0,1,1)]),$t(n,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),
$t(n,"atlas",{}),n.options=Ge(Ge({},qs),a),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n}return Lx(t,e),Nh(t,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=Fx({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(t.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var n=Vs(Ln().m(function r(i){var o,s;return Ln().
w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,Px(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=Ge({status:"ready",image:s},Ix(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return n.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,
y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(Dh.EventEmitter);$t(Oi,"NEW_TEXTURE_EVENT","newTexture");var V2={name:Ni("image"),drawingMode:Fi(["image","color"],"image"),padding:Ii(0),colorAttribute:Ni("color"),imageAttribute:Ni("image")},Gx={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},q2=Ge(Ge({},qs),{},{drawingMode:"image",shapeFactory:Kt,backgroundLayerFactory:Ia,padding:0,colorAttribute:"color",imageAttribute:"image"}),Ox=["textureManager","textureManagerOptions"];function Bx(e){var t=6,n=6;if(e==="image")return t;for(var a=0,r=0;r<
e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return t+i*n}function Wx(e,t){var n=e.name,a=e.drawingMode,r=e.padding,i=le(1+2*r),o=Math.max(1,t),s="u_atlas_".concat(n),l="layer_".concat(n),c="v_texture_".concat(n),u="v_textureIndex_".concat(n),d="v_color_".concat(n),f=js(new Array(o)).map(function(y,v){return"if (index == ".concat(v,") texel = texture(").concat(s,"[").concat(v,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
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
`);return m}function Lh(e,t){var n=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,t),c=[],u=[{name:"texture_".concat(n),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(n),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(n),size:4,type:s,normalized:!0,source:r}),{name:n,uniforms:c,attributes:u,glsl:Wx(e,l)}}function Fh(e){var t=Ge(Ge({},Gx),e||{}),n=t.textureManager,a=t.textureManagerOptions,r=Sx(t,Ox),i=r,o=1,s=Lh(i,o),l=n??new Oi(Ge(Ge({},qs),a));return Ge(Ge({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,p=u.requestRefresh,g=[],m=[],y={},v=Bx(i.name),b=function(){for(;g.length<m.length;){var S=d.createTexture();S&&g.push(S)}for(var k=0;k<m.length;k++)
d.activeTexture(d.TEXTURE0+v+k),d.bindTexture(d.TEXTURE_2D,g[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,m[k]),d.generateMipmap(d.TEXTURE_2D)},x=function(S){var k=S.atlas,_=S.textures,E=_.length!==m.length;y=k,m=_,E&&(o=_.length||1,f()),b(),p()};return{init:function(){l.on(Oi.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),y=l.getAtlas(),m=l.getTextures(),b()},beforeRender:function(){for(var S=0;S<m.length;S++)d.activeTexture(d.TEXTURE0+v+S),d.bindTexture(d.TEXTURE_2D,g[S]);var k=u.getUniformLocation("u_atlas_".concat(i.name));k&&d.uniform1iv(k,js(new Array(m.length||1)).map(function(_,E){return v+E}))},regenerate:function(){return Lh(i,o)},getAttributeData:function(S,k){var _=S[i.imageAttribute];if(k==="__texture__"){var E=_?y[_]:void 0;if(E&&
typeof E.textureIndex=="number"){var w=m[E.textureIndex],C=w.width,P=w.height;return[E.x/C,E.y/P,E.size/C,E.size/P]}return[0,0,0,0]}if(k==="__textureIndex__"){var A;typeof _=="string"&&!y[_]&&l.registerImage(_);var D=_?y[_]:void 0;return(A=D?.textureIndex)!==null&&A!==void 0?A:0}return null},kill:function(){l.off(Oi.NEW_TEXTURE_EVENT,x);for(var S=0,k=g;S<k.length;S++){var _=k[S];d.deleteTexture(_)}g=[]}}}})}var $x=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],Oh=["ne","nw","se","sw"],zh=["alert","count","lock","text","icon"],Ux={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},Hx={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},jx=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,
Bh=/^[a-z0-9][a-z0-9_-]{0,40}$/,Wh=/^[a-z0-9][a-z0-9:_-]{0,80}$/,Vx=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,qx=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,we=e=>e&&typeof e=="object"&&!Array.isArray(e),Kx=/^(?:\/|\.\/|data:image\/)/i,Ja=e=>typeof e=="string"&&Kx.test(e)&&!/[\u0000-\u001f]/.test(e),Xx=e=>e?.startsWith("custom:")&&Bh.test(e.slice(7))?`custom/${e.slice(7)}`:Wh.test(e||"")?e.replace(/:/g,"-"):null;function Wi(e,t){if(!Wh.test(e||"")||!jx.test(t||""))return null;let n=Xx(e);if(!n)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(t)?t:`${t}.svg`;return`/explore/icons/${n}/${a}`}function $i(e,t){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Ja(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Ja(e)?{asset:e}:null;let n=e.
lastIndexOf("/"),a=n>0?e.slice(n+1):e;return n>0?{set:e.slice(0,n),name:a}:{set:t,name:a}}function Yx(e,t,n){if(!Bh.test(e))return n.push(`symbols.iconSets: bad set name ${e}`),null;if(!we(t))return n.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof t.license!="string"||!t.license.trim())return n.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof t.package=="string"?t.package.trim():null;if(a&&!Vx.test(a))return n.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof t.dir=="string"?t.dir.replace(/^\/+|\/+$/g,""):"";return r&&!qx.test(r)?(n.push(`symbols.iconSets.${e}: bad folder path`),null):{license:t.license.trim(),name:t.name||e,url:t.source||null,attribution:t.attribution||null,
custom:!a,package:a,dir:r,suffix:typeof t.suffix=="string"?t.suffix:""}}function $h(e,t,n){if(!we(e)||e.enabled===!1)return null;let a={...Ux};for(let[c,u]of Object.entries(we(e.iconSets)?e.iconSets:{})){let d=Yx(c,u,t);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||t.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=we(e.status)?e.status:{},o={...Hx};for(let[c,u]of Object.entries(we(i.colors)?i.colors:{})){let d=n(u);d?o[c]=d:t.push(`symbols.status.colors.${c}: invalid colour`)}let s=we(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:we(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,
defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:n(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:we(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:we(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:we(e.legend)?e.legend:{}}}function Uh(e,t,n){switch(e){case"frame":if($x.includes(t)||we(t)&&typeof t.path=="string"&&t.path.length<4e3)return t;n(`unknown frame ${JSON.stringify(t)}`);return;case"frameDash":if(["solid","dashed"].includes(t))return t;n("frameDash must be solid or dashed");return;case"status":if(typeof t=="string"||we(t)&&typeof t.property==
"string")return t;n("status must be a key or {property}");return;case"glyph":if(t===null||typeof t=="string"||we(t)&&typeof t.property=="string")return t;n("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(t===null||Ja(t)||we(t)&&typeof t.property=="string")return t;n("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(t))return t;n("imageFit must be cover or contain");return;case"sidc":if(typeof t=="string"||we(t)&&typeof t.property=="string")return t;n("sidc must be a code or {property}");return;case"corners":{if(!we(t)){n("corners must be an object");return}let a={};for(let[r,i]of Object.entries(t)){if(!Oh.includes(r)){n(`unknown corner ${r}`);continue}if(i===null){a[r]=null;
continue}if(!we(i)||!zh.includes(i.kind)){n(`corner ${r}: kind must be one of ${zh.join(", ")}`);continue}a[r]=i}return a}}return t}var lt=(e,t)=>t==="id"?e.id:e.properties?.[t],Gh=(e,t)=>(e||"{}").replace("{}",typeof t=="number"?Number.isInteger(t)?String(t):t.toFixed(1):String(t));function Qa(e,t,n,a){let r=typeof t.status=="string"?t.status:we(t.status)?lt(e,t.status.property):n.statusProperty?lt(e,n.statusProperty):null,i=r!=null&&n.statusColors[r]||a,o=t.glyph;if(we(o)){let p=lt(e,o.property);o=we(o.map)?o.map[String(p)]??o.default??null:p??null}let s=$i(o??t.icon??null,n.defaultSet),l=s&&(s.asset?Ja(s.asset):n.sets[s.set]&&Wi(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=t.image;we(c)&&(c=lt(e,c.property)),c=Ja(c)?c:null;let u=[];for(let p of Oh){let g=t.corners?.[p];if(!g)continue;
let m=null;if(g.kind==="count"){let v=Number(g.property?lt(e,g.property):g.value);if(!Number.isFinite(v))continue;m=v>99?"99+":String(Math.round(v))}if(g.kind==="text"){let v=g.property?lt(e,g.property):g.text;if(v==null||v==="")continue;m=String(v).slice(0,4)}if(g.when&&!(lt(e,g.when.property)===g.when.value||String(lt(e,g.when.property))===String(g.when.value)))continue;let y=g.kind==="icon"?$i(g.icon,n.defaultSet):null;u.push({corner:p,kind:g.kind,text:m,color:g.color||(g.kind==="alert"?"#E5484D":g.kind==="lock"?"#3B4252":"#1F2937"),icon:y&&n.sets[y.set]&&Wi(y.set,y.name)?`${y.set}/${y.name}`:null})}let d=t.sidc;we(d)?d=lt(e,d.property):d==null&&n.milsymbol&&(d=lt(e,n.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"compose\
d",frame:t.frame||"circle",fill:i,dash:t.frameDash==="dashed",glyph:l,glyphColor:n.glyphColor,image:c,imageFit:t.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:Hh(f)}}function Hh(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${Zx(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(t=>`${t.corner}:${t.kind}:${t.text??""}:${t.color}:${t.icon||""}`)].join("|")}function Zx(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function jh(e,t){if(!e)return 0;let n=0;return e.fields.uid&&t<=e.fields.uid.maxRatio&&(n=1),e.fields.quantity?.property&&t<=e.fields.quantity.maxRatio&&(n=2),n}function Vh(e,t,n,a){if(!n||a===0)
return t;let r=[t],i=n.fields.uid;if(i&&a>=1){let s=lt(e,i.property);s!=null&&s!==""&&String(s)!==t&&r.push(`[${Gh(i.format,s)}]`)}let o=n.fields.quantity;if(o?.property&&a>=2){let s=lt(e,o.property);s!=null&&s!==""&&r.push(Gh(o.format,s))}return r.join("  ")}function qh(e,t,n,a){let r=Qa(e,t,n,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:Hh({...i,corners:[]})}}var Kh=e=>{let t=/^#?([0-9a-f]{6})/i.exec(e||"");if(!t)return .5;let n=parseInt(t[1],16),a=[n>>16,n>>8&255,n&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},fa=new Map,Ks=new Map;function Xs(e){if(Ks.has(e))return Ks.get(e);let t=new Promise(n=>{let a=new Image;a.onload=()=>n(a),a.onerror=()=>n(null),a.src=e});return Ks.set(e,t),t}function Xh(e,t,n){let a=`${e}|${t}`;if(fa.has(a))return fa.get(a);let r=$i(e,n);if(r?.asset){let s=Xs(r.asset);return fa.set(a,s),s}let i=r&&Wi(r.set,r.name);if(!i)return fa.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=Xs(i);return fa.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,t).replace(
/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return fa.set(a,o),o}function Ui(e,t,n=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=n+r*2*Math.PI/e;r?a.lineTo(t*Math.cos(i),t*Math.sin(i)):a.moveTo(t*Math.cos(i),t*Math.sin(i))}return a.closePath(),a}function Jx(e,t){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-t,-t).scale(2*t/100)),a}let n=new Path2D;switch(e){case"square":{let a=t*.86;return n.rect(-a,-a,2*a,2*a),n}case"rectangle":return n.
rect(-t,-t*.66,2*t,t*1.32),n;case"diamond":return Ui(4,t*1.12);case"hexagon":return Ui(6,t,0);case"octagon":return Ui(8,t,Math.PI/8);case"triangle":return Ui(3,t*1.15);case"shield":return n.moveTo(-t*.85,-t*.85),n.lineTo(t*.85,-t*.85),n.lineTo(t*.85,t*.1),n.quadraticCurveTo(t*.8,t*.75,0,t),n.quadraticCurveTo(-t*.8,t*.75,-t*.85,t*.1),n.closePath(),n;case"quatrefoil":{let a=t*.48,r=t*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[f,p]=d(l-Math.PI/4),[g,m]=d(l+Math.PI/4),y=Math.atan2(p-u,f-c),v=Math.atan2(m-u,g-c);s===0&&n.moveTo(f,p),n.arc(c,u,r,y,v<y?v+2*Math.PI:v,!1)}return n.closePath(),n}default:return n.arc(0,0,t,0,2*Math.PI),n}}var Qx={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[
-1,1]},Hi=class{constructor({size:t=96,defaultSet:n="lucide",onReady:a=()=>{}}={}){this.size=t,this.defaultSet=n,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:t,defaultSet:n}){t&&t!==this.size&&(this.size=t,this.cache.clear()),n&&(this.defaultSet=n)}get(t){let n=this.cache.get(t.key);if(n)return n.ready?n:null;let a={ready:!1};return this.cache.set(t.key,a),this.compose(t).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(t.key)}).catch(r=>{console.warn("symbol",t.key,r)}),null}async compose(t){let n=this.size,a=document.createElement("canvas");a.width=a.height=n;let r=a.getContext("2d");t.kind==="milsymbol"?await this.drawMil(r,t.sidc,n):await this.drawComposed(r,t,n);let i=document.createElement("canvas");i.width=i.height=n;let o=i.getContext(
"2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(t,n,a){let r=a*.34,i=Math.max(2,a*.045);t.save(),t.translate(a/2,a/2);let o=Jx(n.frame,r);if(t.globalAlpha=n.dash?.7:1,t.fillStyle=n.fill,t.fill(o),t.globalAlpha=1,n.image){let s=await Xs(n.image);if(s){t.save(),t.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=n.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,p=u*d;t.drawImage(s,-f/2,-p/2,f,p),t.restore()}}if(t.lineWidth=i,t.strokeStyle=n.dash?"#FFFFFF":Kh(n.fill)>.45?"#111827":"#F4F6FA",t.lineJoin="round",n.dash&&t.setLineDash([a*.075,a*.05]),t.stroke(o),t.setLineDash([]),n.glyph){let s=n.glyphColor||(Kh(n.fill)>
.45?"#111827":"#FFFFFF"),l=await Xh(n.glyph,s,this.defaultSet);if(l){let c=r*1.05;t.drawImage(l,-c/2,-c/2,c,c)}}t.restore();for(let s of n.corners||[])await this.drawBadge(t,s,a)}async drawBadge(t,n,a){let[r,i]=Qx[n.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;t.beginPath(),t.arc(s,l,o,0,2*Math.PI),t.fillStyle=n.color,t.fill(),t.lineWidth=Math.max(1.5,a*.025),t.strokeStyle="#FFFFFF",t.stroke();let c=n.kind==="alert"?"!":n.text;c&&(t.fillStyle="#FFFFFF",t.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,s,l+o*.06));let u=n.kind==="lock"?"lucide/lock":n.kind==="icon"?n.icon:null;if(u){let d=await Xh(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;t.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(t,n,a){if(!this.ms){
let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(n,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);t.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var e1=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?qh:Qa,Ys=1,Yh=["circle","square","diamond","triangle","hexagon"],t1=new Set(["circle","square","diamond","triangle"]),Zh=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Jh=new Set(["color","width","dash","arrow","curvature","opacity","label"]),n1=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),a1=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),r1={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E\
3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},i1={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},er={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},
o1=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,s1=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,l1=e=>typeof e=="string"&&(o1.test(e)||s1.test(e)),tr=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function c1(e,t){let n=2166136261;for(let a=0;a<e.length;a++)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)%t}function Qh(e,{theme:t}={}){let n=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(b){n.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(n.push("style config must be an object"),a={}),a.version!==Ys&&n.push(`style config version ${a.version} is not ${Ys}; reading it as v${Ys}`);let r=t||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&n.push(`unknown theme ${a.theme}`),"light")),i=i1[r],o=r1[r],s={...er.nodeDefaults,
...bt(a.nodeDefaults)?a.nodeDefaults:{}},l={...er.linkDefaults,...bt(a.linkDefaults)?a.linkDefaults:{}};s.label={...er.nodeDefaults.label,...bt(s.label)?s.label:{}};let c=nr(a.background,r,n,"background")||i.background;Yh.includes(s.shape)||(n.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(bt(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:c1(b,o.length)),o[u.get(b)%o.length]),f=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!bt(x)||!bt(x.apply)){n.push(`rule ${x?.id??b}: needs when/apply`);continue}let T=Zs(x.when??{},n,x.id??b);if(!T)continue;let S=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),k=S==="link"?Jh:S==="node"?Zh:new Set([...Zh,...Jh]),_={};for(let[E,w]of Object.entries(x.apply)){
if(!k.has(E)){n.push(`rule ${x.id??b}: unknown channel ${E}`);continue}if(E==="color"||E==="borderColor"){let C=nr(w,r,n,`rule ${x.id??b} ${E}`);C&&(_[E]=C);continue}if(E==="shape"&&!Yh.includes(w)){n.push(`rule ${x.id??b}: unknown shape ${w}`);continue}if((E==="size"||E==="width")&&bt(w)){let C=u1(w,n,x.id??b);C&&(_[E]=C);continue}if((E==="size"||E==="width"||E==="opacity"||E==="borderWidth")&&typeof w!="number"){n.push(`rule ${x.id??b}: ${E} must be a number or scale`);continue}if(E==="dash"&&!["solid","dashed","dotted"].includes(w)){n.push(`rule ${x.id??b}: unknown dash ${w}`);continue}if(n1.has(E)){let C=Uh(E,w,P=>n.push(`rule ${x.id??b}: ${P}`));C!==void 0&&(_[E]=C);continue}_[E]=w}f.push({id:x.id??`rule-${b}`,kind:S,when:T,apply:_,raw:x})}let p=(b,x)=>{for(let T of f)if(!(T.kind&&T.kind!==
b.kind)&&T.when(b)){for(let[S,k]of Object.entries(T.apply))x[S]=typeof k=="function"?k(b,x[S]):S==="corners"?{...x.corners||{},...k}:k;x._rules.push(T.id)}return x},g=$h(a.symbols,n,b=>nr(b,r,null));function m(b){let x={color:nr(s.color,r,null)||d(b.type),size:tr(s.size,6),shape:s.shape,opacity:tr(s.opacity,1),borderColor:s.borderColor,borderWidth:tr(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return p(b,x),x.renderShape=t1.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),g&&(x.symbol=e1(b,x,g,x.color)),x}function y(b){let x={color:nr(l.color,r,null)||i.link,width:tr(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:tr(l.opacity,.8),label:typeof l.label=="string"?l.label:
null,_rules:[]};return p(b,x)}function v(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,T)=>T[1]-x[1]||x[0].localeCompare(T[0])).map(([x,T])=>{let S=m({kind:"node",type:x,properties:{}});return{type:x,count:T,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:r,symbols:g,colors:{...i,background:c},nodeStyle:m,linkStyle:y,legend:v,warnings:n,typeColor:d,settings:{...er.lod,...bt(a.lod)?a.lod:{},highlight:{...er.highlight,...bt(a.highlight)?a.highlight:{}}}}}var bt=e=>e&&typeof e=="object"&&!Array.isArray(e);function nr(e,t,n,a){return e==null?null:(bt(e)&&(e=e[t]??e.dark??e.light),l1(e)?e:(n?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function u1(e,t,n){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="str\
ing"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return t.push(`rule ${n}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?g=>Math.log10(Math.max(g,1e-9)):g=>g,f=d(s),p=d(l);return(g,m)=>{let y=Number(g.properties?.[a]);if(!Number.isFinite(y)||r==="log"&&y<=0)return m;let v=p===f?0:Math.max(0,Math.min(1,(d(y)-f)/(p-f)));return c+v*(u-c)}}function Zs(e,t,n){if(!bt(e))return t.push(`rule ${n}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"\
or":{if(!Array.isArray(i))return t.push(`rule ${n}: ${r} needs a list`),null;let o=i.map(s=>Zs(s,t,n));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=Zs(i,t,n);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!a1.has(o))return t.push(`rule ${n}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(
c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return t.push(`rule ${n}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var ji=class{constructor(t,{onNodeAdded:n=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=t,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:n,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(t,n=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of t.items)a.kind==="node"&&this.#t(a,n.get(a.id));for(let a of t.items)a.kind==="link"&&this.#e(a);this.deltaSeq=t.deltaCursor||0}applyDelta(t){if(t.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(t.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let n=globalThis.performance?.now?.()??Date.now();for(let a of t.upserts||[])a.kind===
"node"&&this.#t(a);for(let a of t.upserts||[])a.kind==="link"&&this.#e(a);for(let a of t.removes||[])this.#n(a);return this.deltaSeq=t.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(t.upserts?.length||0)+(t.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-n,{ok:!0}}addItems(t){for(let n of t)n.kind==="node"&&this.#t(n);for(let n of t)n.kind==="link"&&this.#e(n)}#t(t,n){let a=this.graph,r=a.hasNode(t.id);if(this.items.set(t.id,t),r)a.mergeNodeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);else{let i=n||(typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null);a.addNode(t.id,{item:t,type:t.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(t);let o=this.pendingLinks.get(t.id);if(o){this.pendingLinks.
delete(t.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(t){let n=this.graph;if(this.items.set(t.id,t),n.hasEdge(t.id)){let[a,r]=n.extremities(t.id);if(a===t.fromId&&r===t.toId){n.mergeEdgeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);return}n.dropEdge(t.id)}if(n.hasNode(t.fromId)&&n.hasNode(t.toId))n.addDirectedEdgeWithKey(t.id,t.fromId,t.toId,{item:t,type:t.type}),this.hooks.onItemChanged(t,!0);else for(let a of[t.fromId,t.toId])n.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(t.id))}#n(t){let n=this.graph,a=this.items.get(t);if(this.items.delete(t),n.hasNode(t)){for(let r of n.edges(t)){let i=this.items.get(r);if(n.dropEdge(r),i){let o=i.fromId===t?i.toId:i.fromId;for(let s of[t,o])this.pendingLinks.
has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(t).add(r)}}n.dropNode(t),this.hooks.onNodeRemoved(t)}else n.hasEdge(t)&&n.dropEdge(t);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(t)}};function Js(e,t){let n=new Set([t]),a=new Set;return e.hasNode(t)?(e.forEachEdge(t,(r,i,o,s)=>{a.add(r),n.add(o===t?s:o)}),{nodes:n,links:a}):{nodes:n,links:a}}var yS=qe(nl(),1),vS=qe(zf(),1);var Of=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",jt=10;function ir(e="auto",t="force"){return Of?t==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:t==="circular"?"slope":t==="hyperbolic"?"straight":"orthogonal"}function ll(e="auto",t="force"){if(t==="bundle")return!0;let n=ir(e,t);return n==="orthogonal"||n==="rounded"||t==="circular"||t==="hyperbolic"}function Qi(e,t,n){let a=t.x-e.x,r=t.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*n,y:e.y+r/i*n}}function on(e,t=0,n=null){if(n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.w)&&Number.isFinite(n.h))return n;let a=Math.max(0,t||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function Mn(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Pn(e,t){let n=Mn(e),a=t.x-n.x,r=t.y-n.y;return Math.
abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:n.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:n.y,side:a>=0?"e":"w"}}function eo(e,t=jt){return e.side==="n"?{x:e.x,y:e.y-t}:e.side==="s"?{x:e.x,y:e.y+t}:e.side==="w"?{x:e.x-t,y:e.y}:{x:e.x+t,y:e.y}}function sn(e){let t=[];for(let n of e){let a=t[t.length-1];if(a&&Math.hypot(a.x-n.x,a.y-n.y)<1e-6)continue;let r=t[t.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-n.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-n.y)<1e-6)){t[t.length-1]=n;continue}t.push(n)}return t}function Bf(e,t,n,a){return e.y+e.h+jt<=t.y?(e.y+e.h+t.y)/2:t.y+t.h+jt<=e.y?(t.y+t.h+e.y)/2:(n.y+a.y)/2}function Wf(e,t,n,a){return e.x+e.w+jt<=t.x?(e.x+e.w+t.x)/2:t.x+t.w+jt<=e.x?(t.x+t.w+e.x)/2:(n.x+a.x)/2}function $1(e,t,{sourceRadius:n=0,targetRadius:a=0,
layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=Qi(e,t,n),l=Qi(t,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",f=Math.abs(d?u:c),p=Math.min(f*o,f*.35);if(d){let m=u>=0?1:-1;return[s,{x:s.x,y:s.y+m*p},{x:l.x,y:l.y-m*p},l]}let g=c>=0?1:-1;return[s,{x:s.x+g*p,y:s.y},{x:l.x-g*p,y:l.y},l]}function U1(e,t,n){let a=Mn(e),r=Mn(t);if(n){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?t.y:t.y+t.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?t.x:t.x+t.w,y:r.y,side:i?"w":"e"}}}function H1(e,t,n={}){let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=n.orientation!=="left"&&n.orientation!=="right",{a:o,b:s}=U1(a,r,
i),l=eo(o),c=eo(s);if(i){let d=Bf(a,r,l,c);return sn([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=Wf(a,r,l,c);return sn([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function j1(e,t,n,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>$f(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(ut(t),ut(n)),l=Math.max(ut(t),ut(n)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(f=>({...f}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],y:u},!cl(d,a))return sn(d)}return null}function V1(e,t,n={}){if(n.layoutKind==="hierarchy"||n.layoutKind==="force"){let d=Math.abs((e.y??0)-(t.y??0))<=Math.abs((e.x??0)-(t.x??0))*.2,f=H1(e,t,{...n,orientation:d?
"right":n.orientation||"down"}),p=(n.obstacles||[]).filter(y=>y&&y!==n.sourceBox&&y!==n.targetBox);if(!p.length||!cl(f,p))return f;let g=on(e,n.sourceRadius||0,n.sourceBox),m=on(t,n.targetRadius||0,n.targetBox);return Math.abs(ut(g)-ut(m))<=Math.max(g.h,m.h)*.75?q1(g,m,p)||f:j1(f,g,m,p)||f}let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=Pn(a,Mn(r)),o=Pn(r,Mn(a)),s=eo(i),l=eo(o),c=i.side==="n"||i.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=Bf(a,r,s,l);return sn([i,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=Wf(a,r,s,l);return sn([i,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return sn(c?[i,s,{x:s.x,y:l.y},l,o]:[i,s,{x:l.x,y:s.y},l,o])}function ut(e){return e.y+e.h/2}function Gf(e){return e.x+e.w/2}function $f(e,t,n,a=3){let r=n.x-a,i=n.y-a,o=n.x+n.w+a,s=n.y+n.h+a;if(Math.abs(e.y-t.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,t.x);return Math.max(e.x,t.x)>r&&l<o}if(Math.abs(e.x-t.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,t.y);return Math.max(e.y,t.y)>i&&l<s}return!1}function cl(e,t){for(let n=1;n<e.length;n++)for(let a of t)if($f(e[n-1],e[n],a))return!0;return!1}function q1(e,t,n){let a=[e,t,...n.filter(c=>Math.abs(ut(c)-ut(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-jt-6,i+jt+6,r-jt-18,i+jt+18],s=null,l=1/0;for(let c of o){let u={x:Gf(e),y:c<ut(e)?e.y:e.y+e.h,side:c<ut(e)?"n":"s"},d={x:Gf(t),y:c<ut(t)?t.y:t.y+t.h,side:c<ut(t)?"n":"s"},f=sn([u,{x:u.x,y:c},{x:d.x,y:c},d]),p=n.filter(g=>cl(f,[g])).length;if(p<l&&(l=p,s=f),!p)return f}return s}function Ji(e,t,n){let a=(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y);return Math.abs(a)<1e-6?0:a>0?1:2}function ul(e,t,n,a){let r=Ji(e,t,n),i=Ji(e,t,a),o=Ji(n,a,e),s=Ji(n,a,t);if(!(r!==i&&o!==s))return null;let l=(e.x-t.x)*(n.y-a.y)-(e.y-t.y)*(n.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-n.x)*(n.y-a.y)-(e.y-n.y)*(n.x-a.x))/l,u=((e.x-n.x)*(e.y-t.y)-(e.y-n.y)*(e.x-t.x))/l,d={x:e.x+c*(t.x-e.x),y:e.y+c*(t.y-e.y)},f=3;return Math.hypot(d.x-e.x,d.y-e.y)<f||Math.hypot(d.x-t.x,d.y-t.y)<f||Math.hypot(d.x-n.x,d.y-n.y)<f||Math.hypot(d.x-a.x,d.y-a.y)<f?null:d}function K1(e,t,n,a){let r=Math.abs(e.y-t.y)<.8&&Math.abs(n.y-a.y)<.8&&Math.abs(e.y-n.y)<.8,i=Math.abs(e.x-t.x)<.8&&Math.abs(n.x-a.x)<.8&&Math.abs(e.x-n.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,t.x),Math.max(n.x,a.x))-Math.max(Math.min(e.x,t.x),Math.min(n.x,a.x))):Math.max(0,Math.min(Math.max(e.y,t.y),Math.max(n.y,a.y))-Math.
max(Math.min(e.y,t.y),Math.min(n.y,a.y)))}function X1(e,t){return e.source===t.source||e.source===t.target||e.target===t.source||e.target===t.target}function dl(e=[]){let t=0,n=0,a=0,r=0;for(let i=0;i<e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],f=s[c],p=l[u-1],g=l[u];if(K1(d,f,p,g)>6){X1(e[i],e[o])?r++:a++;continue}if(!ul(d,f,p,g))continue;t++;let v=Math.abs(Math.atan2(f.y-d.y,f.x-d.x)-Math.atan2(g.y-p.y,g.x-p.x))*180/Math.PI;Math.min(v%180,180-v%180)<75&&n++}}return{crossings:t,shallow:n,overlaps:a,sharedBuses:r}}function Uf(e=[],t=7){let n=e.map(()=>[]);if(!Of)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=ul(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let f=u?i:o,p=u?s:l,g=u?a:r,m=f[p-1],y=f[p],v=Math.min(Math.abs(c.x-m.x),Math.abs(y.x-c.x)),b=Math.max(2.5,Math.min(t,v-.75));v<3||n[g].push({seg:p,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:n[r],hops:n[r].length}))}function Hf(e=[]){return e.reduce((t,n)=>t+(n.jumps?.length||n.hops||0),0)}function Y1(e=[]){let t=[];for(let n=0;n<e.length;n++)for(let a=n+1;a<e.length;a++){let r=e[n].points||[],i=e[a].points||
[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=ul(r[o-1],r[o],i[s-1],i[s]);l&&t.push(l)}}return t}function jf(e=[],t=12){return Y1(e).map(n=>({x:n.x-t,y:n.y-t,w:t*2,h:t*2}))}function hl(e,t,n={}){let a=ir(n.routing,n.layoutKind);if(a==="orthogonal"||a==="rounded")return V1(e,t,n);if(a==="straight"){let r=Qi(e,t,n.sourceRadius||0),i=Qi(t,e,n.targetRadius||0);return[r,i]}return n.layoutKind==="circular"&&a==="slope"?Z1(e,t,n):$1(e,t,n)}function Z1(e,t,n={}){let a=on(e,n.sourceRadius||0,n.sourceBox),r=on(t,n.targetRadius||0,n.targetBox),i=Pn(a,Mn(r)),o=Pn(r,Mn(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,f=Math.min(90,d*.38),p={x:s-u/d*f,y:l+c/d*f},g={x:s+u/d*f,y:l-c/d*f},m=n.center||{x:(e.x+t.x)/2,y:(e.y+t.y)/2},y=Math.hypot(p.x-m.x,p.y-m.y)>=Math.
hypot(g.x-m.x,g.y-m.y)?p:g;return[i,y,o]}function Vf(e,t,n="down"){let a=ir(e,t),r=n!=="left"&&n!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&t==="hierarchy"?r?"slopeDown":"slopeSide":null}var J1=["right","above","below","left"],qf=["above2","below2"];var Kf=[.5,.38,.62,.26,.74,.18,.82,.12,.88],Xf=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],Qf=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function In(e,t){return Math.max(t,String(e||"").length*t*.72)}function Q1(e,t,n=2){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function eg(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function Yf(e){return e+2+4}function fl(e,t=e.fontSize||13,n=e.labelPosition||"right"){let a=In(e.label,t),r=t+2,i=e.r||6,o=3;if(n==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(n==="above"||n==="above2"){let s=e.y-i-o-r-(n==="above2"?Yf(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(n==="below"||n==="below2"){let s=e.y+i+o+(n==="below2"?Yf(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return n==="over"?tt(e,t):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function no(e){return String(e.name||e.label||"")}function ao(e){return e.type?String(e.type):""}function gl(e,t=e.fontSize||13){let n=ao(e);if(!n)return!1;let a=In(no(e),t);return In(n,Math.max(11,t-1))<=Math.max(a,52)}function tt(e,t=e.fontSize||13){let n=no(e),a=ao(e),r=Math.max(11,t-1),i=gl(
e,t),o=Math.max(34,In(n,t),i?In(a,r):0)+12,s=i?t+r+12:Math.max(24,t+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function eS(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]}function tS(e,t){let n=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);n.push(s),a+=s}let r=Math.max(0,Math.min(1,t))*(a||1);for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1){let s=e[o],l=e[o+1],c=n[o]?r/n[o]:0,u=l.x-s.x,d=l.y-s.y,f=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/f,ty:d/f}}r-=n[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function tg(e,t=e.fontSize||11,n=null){let a=In(e.label,t),r=t+2,i=n?n.x:(e.x1+e.x2)/2,o=n?n.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function nS(e){let t=[];for(let n=1;n<e.length;n++){
let a=e[n-1],r=e[n],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||t.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return t}function Zf(e,t,n,a,r,i){return{x:e.x+t*a-r/2,y:e.y+n*a-i/2,w:r,h:i}}function aS(e,t=e.fontSize||11){let n=In(e.label,t),a=t+2,r=eS(e),i=[],o=nS(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,f=c/u,p=-f,g=d;for(let m of Kf){let y={x:s.a.x+l*m,y:s.a.y+c*m};for(let v of Xf)i.push(Zf(y,p,g,v,n,a))}}if(!i.length)for(let s of Kf){let l=tS(r,s),c=-l.ty,u=l.tx;for(let d of Xf)i.push(Zf(l,c,u,d,n,a))}return i}function or(e,{wrong:t=Qf}={}){return t?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function to(e,t,n){for(let a of t)if(Q1(e,a,n))return!0;return!1}function Jf(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...qf]:[...J1,...qf]}function rS(e,t){if(t)return{...tt(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let n=e.r||6;return{x:e.x-n,y:e.y-n,w:n*2,h:n*2,owner:e.id}}function ng({nodes:e=[],edges:t=[],minFont:n=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=Qf}={}){if(l)return iS({nodes:e,edges:t,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let y of e)d.push(rS(y,o));for(let y of s)y&&Number.isFinite(y.x)&&d.push(y);let f=new Map,p=new Map,g=[...e].sort((y,v)=>(v.priority||0)-(y.priority||0)||String(y.id).localeCompare(String(v.id)));for(let y of g){let v=Math.max(n,
Number(y.fontSize)||13),b=c.has(y.id);if(o){let k=tt(y,v),_=!!(y.label||y.name);f.set(y.id,{show:_,fontSize:v,box:k,position:"over",block:k});continue}let x=d.filter(k=>k.owner!==y.id),T=null;for(let k of Jf(y)){let _=fl(y,v,k);if(!to(_,x,a)){T={position:k,box:_};break}}if(!T){let k=Jf(y)[0]||"right";T={position:k,box:fl(y,v,k)}}let S=!!y.label&&(b||!to(T.box,x,a));f.set(y.id,{show:S,fontSize:v,box:T.box,position:T.position}),S&&d.push(T.box)}if(o)for(let y of f.values())y.show&&d.push(y.box);let m=[...t].sort((y,v)=>String(y.label||"").length-String(v.label||"").length||Math.hypot(v.x2-v.x1,v.y2-v.y1)-Math.hypot(y.x2-y.x1,y.y2-y.y1)||String(y.id).localeCompare(String(v.id)));for(let y of m){let v=Math.max(n,Number(y.fontSize)||11),b=or(y),x=u.has(y.id),T=aS(y,v),S=T[0]||tg(y,v),k=!1;for(let w of T)
if(!to(w,d,a)){S=w,k=!0;break}let _=!to(S,s,a),E=!!y.label&&_&&(x||k);p.set(y.id,{show:E,fontSize:v,box:S,angle:b}),E&&d.push(S)}return{nodes:f,edges:p}}function iS({nodes:e=[],edges:t=[],blocks:n=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=n?tt(i,5):fl(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:n?"over":"right"})}for(let i of t)r.set(i.id,{show:!1,fontSize:5,box:tg(i,5),angle:or(i,{wrong:!0})});return{nodes:a,edges:r}}var ag=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",oS=.999;function sS(e){return{x:e.x,y:-e.y}}function lS(e,t){return{x:e.x*t.x-e.y*t.y,y:e.x*t.y+e.y*t.x}}function cS(e,t){let n=t.x*t.x+t.y*t.y;return n>1e-18?{x:(e.x*t.x+e.y*t.y)/n,y:(e.y*t.x-e.x*t.y)/n}:{x:0,y:0}}function sr(e,t=oS){let n=Math.hypot(e.x,e.y);if(!(n>=t))return{x:e.x,y:e.y};let a=t/(n||1);return{x:e.x*a,y:e.y*a}}function pl(e,t){let n={x:e.x-t.x,y:e.y-t.y},a=lS(sS(t),e);return cS(n,{x:1-a.x,y:-a.y})}function uS(e,t,n){let a=sr(t),r=sr(n),i=pl(e,a);return sr(pl(i,{x:-r.x,y:-r.y}))}function rg(e){let t=new Map;for(let[n,a]of e)t.set(n,{x:a.x,y:a.y});return t}function ig(e,t,{wrong:n=ag}={}){let a=e.get(t),r=rg(e);if(!a)return r;if(n){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,sr(pl(o,a)));return r}function og(e,t,n,{wrong:a=ag}={}){let r=e.get(t),i=rg(e);if(!r)return i;let o=sr(n);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,uS(l,r,o));return i}var dS=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";function hS(e=42){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function fS(e,t){let n=e.map(i=>i.id).sort(),a=new Map(n.map((i,o)=>[i,o])),r=n.map((i,o)=>new Set([o]));for(let i of t){let o=a.get(i.source),s=a.get(i.target);o==null||s==null||o===s||(r[o].add(s),r[s].add(o))}return{ids:n,sets:r}}function gS(e,t){let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let o of a)r.has(o)&&n++;let i=e.size+t.size-n;return i?1-n/i:0}function ug(e,t){let n=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a];return n}function sg(e){return Math.sqrt(ug(e,e))||1}function lg(e,t){let n=t.length,a=new Float64Array(n);for(let r=0;r<n;r++){let i=0,o=e[r];for(let s=0;s<
n;s++)i+=o[s]*t[s];a[r]=i}return a}function cg(e,t,n=80){let a=t.length,r=Float64Array.from(t),i=sg(r);for(let s=0;s<a;s++)r[s]/=i;for(let s=0;s<n;s++){let l=lg(e,r);i=sg(l);for(let c=0;c<a;c++)r[c]=l[c]/i}let o=lg(e,r);return{vector:r,value:ug(r,o)}}function pS(e,t){let n=e.length;if(n===0)return[];if(n===1)return[{x:0,y:0}];let a=Array.from({length:n},(b,x)=>Float64Array.from(e[x],T=>T*T)),r=new Float64Array(n),i=0;for(let b=0;b<n;b++){let x=0;for(let T=0;T<n;T++)x+=a[b][T];r[b]=x/n,i+=x}i/=n*n;let o=Array.from({length:n},(b,x)=>{let T=new Float64Array(n);for(let S=0;S<n;S++)T[S]=-.5*(a[x][S]-r[x]-r[S]+i);return T}),s=hS(t),l=()=>Float64Array.from({length:n},()=>s()-.5),c=cg(o,l()),u=Math.max(0,c.value);for(let b=0;b<n;b++)for(let x=0;x<n;x++)o[b][x]-=u*c.vector[b]*c.vector[x];let d=cg(o,
l()),f=Math.max(0,d.value),p=Math.sqrt(u),g=Math.sqrt(f),m=[];for(let b=0;b<n;b++)m.push({x:c.vector[b]*p,y:d.vector[b]*g});let y=m.findIndex(b=>Math.abs(b.x)>1e-12);if(y>=0&&m[y].x<0)for(let b of m)b.x=-b.x;let v=m.findIndex(b=>Math.abs(b.y)>1e-12);if(v>=0&&m[v].y<0)for(let b of m)b.y=-b.y;return m}function ml(e=[],t=[],{seed:n=1234,wrong:a=dS}={}){let r=new Map;if(!e.length)return r;let{ids:i,sets:o}=fS(e,t);if(a)return i.forEach(u=>{let d=2166136261;for(let f=0;f<u.length;f++)d^=u.charCodeAt(f),d=Math.imul(d,16777619);r.set(u,{x:(d>>>0)%1e3,y:(d>>>8)%1e3})}),r;let s=i.length,l=Array.from({length:s},()=>new Float64Array(s));for(let u=0;u<s;u++)for(let d=u+1;d<s;d++){let f=gS(o[u],o[d]);l[u][d]=f,l[d][u]=f}let c=pS(l,n);return i.forEach((u,d)=>r.set(u,c[d])),r}function mS(e){let t=tt({x:0,
y:0,label:e.label||e.id,name:e.label||e.id,type:e.type||"",fontSize:13},13);return{w:t.w,h:t.h}}function yl(e,t,n=new Set){let a=new Map(t.map(u=>[u.id,u])),r=new Map(t.map(u=>[u.id,mS(u)])),i=8,o=t.map(u=>u.id).filter(u=>e.has(u)&&!n.has(u)).sort((u,d)=>{let f=e.get(u),p=e.get(d);return f.y-p.y||f.x-p.x||u.localeCompare(d)}),s=[],l=(u,d)=>u.x<d.x+d.w+i&&u.x+u.w+i>d.x&&u.y<d.y+d.h+i&&u.y+u.h+i>d.y,c=(u,d)=>{let f=r.get(u);return{x:d.x-f.w/2,y:d.y-f.h/2,w:f.w,h:f.h}};for(let u of t.map(d=>d.id).sort())!n.has(u)||!e.has(u)||s.push(c(u,e.get(u)));for(let u of o){let d=e.get(u),f={x:d.x,y:d.y},p=f;if(s.some(g=>l(c(u,f),g))){let g=!1;for(let m=1;m<=80&&!g;m++){let y=m*14,v=Math.max(8,m*6);for(let b=0;b<v;b++){let x=2*Math.PI*b/v,T={x:f.x+Math.cos(x)*y,y:f.y+Math.sin(x)*y};if(!s.some(S=>l(c(u,T),
S))){p=T,g=!0;break}}}}e.set(u,p),s.push(c(u,p))}return e}function vl(e,t=180){let n=[...e.keys()];if(n.length<2)return e;let a=[];for(let l=0;l<n.length;l++){let c=e.get(n[l]),u=1/0;for(let d=0;d<n.length;d++){if(l===d)continue;let f=e.get(n[d]);u=Math.min(u,Math.hypot(c.x-f.x,c.y-f.y))}u>1e-6&&a.push(u)}a.sort((l,c)=>l-c);let r=a.length?a[Math.floor(a.length*.5)]:0,i=0;for(let l of n){let c=e.get(l);i=Math.max(i,Math.hypot(c.x,c.y))}let o=r>1e-6?t/r:i>1e-9?t*Math.sqrt(n.length)/i:1,s=new Map;for(let[l,c]of e)s.set(l,{x:c.x*o,y:c.y*o});return s}var dg=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var bl={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},Aw=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var hg=typeof process<"u"&&process.env?.EMBEDDING_VIEW_IMPL==="wrong";function fg({x0:e,x1:t,y0:n,y1:a,maxW:r,maxH:i,viewW:o,viewH:s,wrong:l=hg}={}){if(l)return 1;let c=Math.max(1,t-e+r+24),u=Math.max(1,a-n+i+24);return Math.min(1,(o-16)/c,(s-16)/u)}function gg(e,t,n,a=hg){let r=a?1:n;return{fontSize:Math.max(1,e*r),w:t.w*r,h:t.h*r}}var lr=typeof process<"u"&&process.env?.PROJECTION_IMPL==="wrong";function bS(e){let t=2166136261,n=String(e);for(let a=0;a<n.length;a++)t^=n.charCodeAt(a),t=Math.imul(t,16777619);return{x:(t>>>0)%1e3,y:(t>>>8)%1e3}}function xS(e=[],t=[],{seed:n=1234,wrong:a=lr}={}){if(a){let i=new Map;for(let o of e)i.set(o.id,bS(o.id));return i}let r=vl(ml(e,t,{seed:n}),24);return yl(r,e),r}function SS(e,t=[],n={}){let a=Math.max(1,n.viewW||320),r=Math.max(1,n.viewH||240),i=n.pad??28,o=[],s=1/0,l=-1/0,c=1/0,u=-1/0;for(let v of t){let b=e.get(v.id);b&&(s=Math.min(s,b.x),l=Math.max(l,b.x),c=Math.min(c,b.y),u=Math.max(u,b.y),o.push({id:v.id,label:v.label||v.id,type:v.type||"",color:v.color||"#1F5FD1",x:b.x,y:b.y}))}if(!o.length)return[];let d=Math.max(1e-6,l-s),f=Math.max(1e-6,u-c),p=Math.min((a-i*2)/d,(r-i*
2)/f),g=(s+l)/2,m=(c+u)/2,y=o.length>80?3.5:o.length>48?4.5:6;return o.map(v=>({...v,sx:a/2+(v.x-g)*p,sy:r/2-(v.y-m)*p,r:y}))}function TS(e=[],t=[],n=lr){let a=new Set(t);return e.map(r=>({...r,selected:n?!1:a.has(r.id)}))}function Sl(e=[],t,n,a=lr){if(a)return null;let r=null,i=1/0;for(let o of e){let s=Math.hypot(o.sx-t,o.sy-n),l=Math.max(10,(o.r||6)+5);s<=l&&s<i&&(r=o,i=s)}return r}function pg(e=[],t={},n=lr){if(n)return[];let a=Math.min(t.x0,t.x1),r=Math.max(t.x0,t.x1),i=Math.min(t.y0,t.y1),o=Math.max(t.y0,t.y1);return e.filter(s=>s.sx>=a&&s.sx<=r&&s.sy>=i&&s.sy<=o).map(s=>s.id)}function xl(e){return e>0&&e<=48}function kS(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y}function wS(e=[],{showAll:t=xl(e.length),hoveredId:n=null,viewW:a=320,viewH:r=240}={}){let i=[],o=[],s=[
...e].sort((l,c)=>Number(c.selected)-Number(l.selected)||(l.id===n?-1:c.id===n?1:0)||l.id.localeCompare(c.id));for(let l of s){let c=l.selected||l.id===n;if(!t&&!c)continue;let u=String(l.label||l.id),d=Math.min(140,Math.max(24,u.length*6.2)),f=14,p=[{x:l.sx+l.r+4,y:l.sy-f/2},{x:l.sx-l.r-4-d,y:l.sy-f/2},{x:l.sx-d/2,y:l.sy-l.r-4-f},{x:l.sx-d/2,y:l.sy+l.r+4},{x:l.sx+l.r+4,y:l.sy-f-2},{x:l.sx+l.r+4,y:l.sy+2},{x:l.sx-l.r-4-d,y:l.sy-f-2},{x:l.sx-l.r-4-d,y:l.sy+2},{x:l.sx+l.r+10,y:l.sy-f/2},{x:l.sx-l.r-10-d,y:l.sy-f/2}],g=null;for(let m of p){let y={...m,w:d,h:f};if(!(y.x<2||y.y<2||y.x+y.w>a-2||y.y+y.h>r-2)&&!(!c&&o.some(v=>kS(y,v)))){g=y;break}}!g&&c&&(g={x:Math.max(2,Math.min(a-d-2,l.sx+l.r+4)),y:Math.max(2,Math.min(r-f-2,l.sy-f/2)),w:d,h:f}),g&&(o.push(g),i.push({id:l.id,text:u,...g,selected:!!l.
selected,hovered:l.id===n}))}return i}function mg(e=[],t=[],n={},{seed:a=1234,selectedIds:r=[],hoveredId:i=null,wrong:o=lr}={}){let s=xS(e,t,{seed:a,wrong:o}),l=SS(s,e,n),c=TS(l,r,o),u=wS(c,{showAll:xl(c.length),hoveredId:i,viewW:n.viewW,viewH:n.viewH});return{coords:s,points:c,labels:u,showAllLabels:xl(c.length)}}var ln=e=>document.querySelector(e);function yg(e){let t=ln("#view-projection"),n=ln("#projection-canvas");if(t&&(t.onclick=()=>e.setProjectionOpen(!e.S.projectionOpen)),!n)return;let a=null,r=i=>{let o=n.getBoundingClientRect();return{x:i.clientX-o.left,y:i.clientY-o.top}};n.addEventListener("pointerdown",i=>{try{n.setPointerCapture(i.pointerId)}catch{}let o=r(i);a={x0:o.x,y0:o.y,x1:o.x,y1:o.y,additive:i.shiftKey||i.metaKey||i.ctrlKey,moved:!1}}),n.addEventListener("pointermove",i=>{let o=r(i);if(a){a.x1=o.x,a.y1=o.y,Math.hypot(a.x1-a.x0,a.y1-a.y0)>4&&(a.moved=!0),e.S.projectionBrush=a.moved?{...a}:null,e.renderProjectionView();return}let s=Sl(e.S.projectionModel?.points||[],o.x,o.y),l=s?.id||null;l!==e.S.projectionHover?(e.S.projectionHover=l,e.renderProjectionView()):vg(e,s)}),n.addEventListener(
"pointerup",i=>{if(!a)return;let o=a;if(a=null,e.S.projectionBrush=null,o.moved){let s=pg(e.S.projectionModel?.points||[],o);e.selectNodes(s,o.additive)}else{let s=Sl(e.S.projectionModel?.points||[],o.x0,o.y0);s?e.select(s.id,o.additive):o.additive||e.clearSelection()}e.renderProjectionView()}),n.addEventListener("pointerleave",()=>{a||e.S.projectionHover&&(e.S.projectionHover=null,e.renderProjectionView())}),window.addEventListener("resize",()=>{e.S.projectionOpen&&e.renderProjectionView()})}function Tl(e,t){e.S.projectionOpen=!!t;let n=ln("#projection-view");n&&(n.hidden=!e.S.projectionOpen),document.body.classList.toggle("projection-open",e.S.projectionOpen),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.projectionOpen&&Nn(e)}function vg(e,t){let n=ln("#projection-readout");if(!n)return;
if(t){n.textContent=`${t.label} \xB7 ${t.type}`;return}let a=[...e.S.selected][0],r=a?e.S.projectionModel?.points.find(i=>i.id===a):null;if(r){n.textContent=`${r.label} \xB7 ${r.type}`;return}n.textContent=e.S.projectionModel?.showAllLabels?"Click or brush points":"Hover or select to read a label"}function Nn(e){let t=ln("#projection-view"),n=ln("#projection-canvas"),a=ln("#projection-note");if(!t||!n||!e.S.projectionOpen)return;let r=ln("#projection-plot")||n.parentElement,i=Math.max(160,r?.clientWidth||320),o=Math.max(160,r?.clientHeight||280),s=e.visibleProjectionNodes(),l=e.visibleProjectionLinks(),c=mg(s,l,{viewW:i,viewH:o},{seed:e.S.layout.seed??1234,selectedIds:[...e.S.selected],hoveredId:e.S.projectionHover});e.S.projectionModel=c;let u=Math.max(1,window.devicePixelRatio||1);n.width=
Math.round(i*u),n.height=Math.round(o*u),n.style.width=`${i}px`,n.style.height=`${o}px`;let d=n.getContext("2d");d.setTransform(u,0,0,u,0,0);let f=e.S.style?.colors||{};d.fillStyle=f.background||"#F7F8FB",d.fillRect(0,0,i,o),d.strokeStyle=f.dim||"#E3E7EE",d.strokeRect(.5,.5,i-1,o-1);for(let m of c.points)d.beginPath(),d.arc(m.sx,m.sy,m.selected?m.r+1.5:m.r,0,Math.PI*2),d.fillStyle=m.color,d.fill(),d.lineWidth=m.selected?2.5:1,d.strokeStyle=m.selected?f.select||"#D97706":f.panel||"#FFFFFF",d.stroke();d.font="11px system-ui, sans-serif",d.textBaseline="middle";for(let m of c.labels)d.fillStyle=m.selected||m.hovered?f.select||"#92400E":f.text||"#111827",d.fillText(m.text,m.x,m.y+m.h/2);let p=e.S.projectionBrush;if(p){let m=Math.min(p.x0,p.x1),y=Math.min(p.y0,p.y1);d.strokeStyle=f.select||"#D9\
7706",d.fillStyle="rgba(217, 119, 6, 0.12)",d.setLineDash([5,4]),d.strokeRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.fillRect(m,y,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.setLineDash([])}if(a){let m=c.showAllLabels?"":" \xB7 labels on hover or selection";a.textContent=`${c.points.length} nodes \xB7 embedding scatter${m}`}let g=e.S.projectionHover?c.points.find(m=>m.id===e.S.projectionHover):null;vg(e,g)}var Iw=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function bg(e=[]){let t=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",n=new Map;if(t){for(let i of e)n.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return n}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((m,y)=>({x:m.x+(c?y.x2:y.x1),y:m.y+(c?y.y2:y.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},f={x:i.x2,y:i.y2},p=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:f.x+(u.x-f.x)*.72,y:f.y+(u.y-f.y)*.72},g={x:(d.x+f.x)/2+(p.x-(d.x+
f.x)/2)*.85,y:(d.y+f.y)/2+(p.y-(d.y+f.y)/2)*.85};n.set(i.id,[d,p,g,f])}return n}function cr(e,{view:t=null,present:n=!1}={}){return e==="map"?{run:!1,reason:"map"}:n?{run:!1,reason:"present"}:t?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Fn(e,t=["name","title","label"]){if(e.label)return e.label;for(let n of t){let a=e.properties?.[n];if(a!=null&&a!=="")return String(a)}return e.id}var kl=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",xg={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function Sg(e,t){return e?t==="label"||t==="name"?e.label??e.name??"":t==="type"?e.type??"":t==="id"?e.id??"":t.startsWith("properties.")?e.properties?.[t.slice(11)]??"":e.properties?.[t]??e[t]??"":""}function wl(e,t){return kl?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=Sg(t,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function Tg(e,t){return e?.templates?.[t]||null}function kg(e,t){return e?.edgeTemplates?.[t]||null}function wg(e,t,n){if(kl||!e||!t)return!0;if(e.filterType&&t.type!==e.filterType)return!1;if(e.filterProperty){
let a=String(Sg(t,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[n]||[]).includes(e.tagFilter))}function _g(e,t,n){let a={...e||{}},r=String(n||"").trim();if(!t||!r)return a;let i=new Set(a[t]||[]);return i.add(r),a[t]=[...i],a}function Eg(e=[]){if(kl)return[];let t=new Map;for(let n of e){let a=n?.type||"(none)";t.set(a,(t.get(a)||0)+1)}return[...t.entries()].sort((n,a)=>a[1]-n[1]||n[0].localeCompare(a[0]))}var ga=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Ag(e=[],t=[]){let n=new Set(t);return e.map(a=>({...a,selected:ga?!1:n.has(a.id)}))}function Cg({linkedView:e="",designerTree:t=!1}={}){let n=e==="tree"||t;return ga?{linked:n,designer:n}:{linked:n,designer:!1}}function Rg(e,t,n=[]){let a=e.get(t)||[];return ga?{alreadyShown:!1,children:n.length?[]:a}:n.includes(t)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function Lg(e=[],t=[]){if(ga)return[];let n=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of t){if(!n.has(i.source)||!n.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:n.get(i.target).label,type:n.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:n.get(i.source).
label,type:n.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function Dg(e=[],t=[]){let n=new Set(t),a=r=>ga?!1:n.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function Mg(e){if(!e||ga)return[];let t=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"l\
abel",value:e.label||""},...Object.entries(t).map(([n,a])=>({name:n,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var ro=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",_l=.62,El=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function Pg(e,t,n){return Number.isFinite(e)?n>t?(e-t)/(n-t):.5:0}function Ig(e,t,n){return ro?.2:e==null||!Number.isFinite(e)?_l:_l+(1-_l)*Pg(e,t,n)}function Ng(e,t,n){return ro||e==null||!Number.isFinite(e)?1.5:1.5+4*Pg(e,t,n)}function _S(e){return ro?El[0]:El[Math.abs(Number(e)||0)%El.length]}function ES(e){let t=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(t.length<=2)return t;let n=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-
2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function Al(e=[],t={},n=8){if(ro)return[];let a=new Map;for(let r of e){let i=t[r.id];i==null||!Number.isFinite(r.x)||!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(f=>{let p=(f.w||0)/2+n,g=(f.h||0)/2+n;return[{x:f.x-p,y:f.y-g},{x:f.x+p,y:f.y-g},{x:f.x+p,y:f.y+g},{x:f.x-p,y:f.y+g}]}),s=ES(o),l=Math.min(...o.map(f=>f.x)),c=Math.min(...o.map(f=>f.y)),u=Math.max(...o.map(f=>f.x)),d=Math.max(...o.map(f=>f.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:_S(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var pa=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,Cl=e=>Number.isFinite(e)&&e>=-90&&e<=90,Rl=e=>Number.isFinite(e)&&e>=-180&&e<=180,AS=["lat","latitude","y_lat"],CS=["lon","lng","long","longitude","x_lon"];function Fg(e){if(!e||typeof e!="object")return null;let t=1/0,n=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=pa(o[0]),l=pa(o[1]);Rl(s)&&Cl(l)&&(t=Math.min(t,s),a=Math.max(a,s),n=Math.min(n,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=Fg(o);s&&(t=Math.min(t,s[0]),n=Math.min(n,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return t===1/0?null:[t,n,a,r]}function Ll(e){let t=e?.properties||{},n=NaN,a=NaN;for(let o of AS)if(t[o]!=null){n=pa(t[o]);
break}for(let o of CS)if(t[o]!=null){a=pa(t[o]);break}if(Cl(n)&&Rl(a))return{lat:n,lon:a};let r=t.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=pa(r.coordinates[0]),s=pa(r.coordinates[1]);return Cl(s)&&Rl(o)?{lat:s,lon:o}:null}let i=Fg(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function Dl(e){let t=String(e??"").replace(/\s+/g," ").trim();return t?`Approximate location: ${t}`:""}var Vw=5*1024*1024;var Gg="External layers are disabled in settings",RS="UNTRUSTED external data",cn=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS\
 terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint",
"external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CI\
SA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*
1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"\
CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],t_=new Map(cn.map(e=>[e.id,e]));function LS(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function DS(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function MS(e){if(typeof e!="string"||!e.trim())return null;try{let t=new URL(e.trim());return t.protocol!=="http:"&&t.protocol!=="https:"?null:t.toString()}catch{return null}}function Ml(){return Object.fromEntries(cn.map(e=>[e.id,!1]))}function io(e,t){return t==null?(e||[]).slice():(e||[]).filter(n=>{let a=n?.time?Date.parse(n.time):NaN;return Number.isFinite(a)?a<=t:!0})}function zg(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;let n=Math.round(t/60);return n<60?`${n} min`:`${Math.round(n/60)} h`}function Og({on:e=!1,enabled:t=!0,fetchedAt:n=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(t===!1)return"disabled";if(!e)return"off";let s=typeof n=="number"?n:n?Date.parse(n):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${zg(l)}`:`fresh ${zg(l)}`}function PS(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:MS(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.
geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?Dl(e.matchedPlace):"",label:RS,actions:[],trust:"UNTRUSTED",origin:"external"}}function Bg(e,t){return{card:PS(e),selection:t,actions:[]}}function Wg(e,{toggled:t={},timeCut:n=null}={}){let a=[];for(let r of cn){if(!(r.geometry==="none"||r.placeMatch===!0)||!t[r.id])continue;let o=io(e?.[r.id]?.items||[],n).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=Dl(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{
sections:a,readOnly:!0,actions:[]}}function IS(e={}){return LS()||DS()?cn.map(t=>t.id):cn.filter(t=>e?.[t.id]===!0).map(t=>t.id)}async function $g({fetchImpl:e,toggled:t}={}){let n=IS(t);if(!n.length)return{fetched:!1,ids:n};let a=e||globalThis.fetch;for(let r of n)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:n}}var NS={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var FS="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Pl(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var un=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"st\
reamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"\
map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...cn.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,
marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"\
U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Il=new Map(un.map(e=>[e.id,e]));function zS(e,{streamGeo:t=!1,portsLoaded:n=!1}={}){return e.requires==="streamGeo"?!!t:e.requires==="portsDataset"?!!n:!0}function GS(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function OS(e){return[e.label,...e.keywords||[],e.source||"",NS[e.group]||""].join(" ").toLowerCase()}function BS(e){let t=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&t.push(`Attribution: ${e.attribution}`),`${t.map(n=>n.replace(/\.+$/,"")).join(". ")}.`}function jg(e){return{title:BS(e),search:OS(e),external:e.origin==="external",controlType:GS(e)}}function Nl(e,t){if(e?.origin==="external"&&e.kind==="toggle")return t?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!t?.[e.stateKey];case"choice":return e.id==="sg.grid"?(t?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function Vg(e,t,n={}){return un.filter(a=>a.group===e&&zS(a,n)&&Nl(a,t)).length}function qg(e,t={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?t.live?"live":null:
e.origin!=="external"?null:Og({on:t.on===!0,enabled:t.enabled!==!1,fetchedAt:t.fetchedAt??null,ttlMs:t.ttlMs??e.refreshMs??0,stale:!!t.stale,error:t.error||null,now:t.now??Date.now()})}function Fl({entry:e,on:t,count:n,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!t||n==null||!Number.isFinite(Number(n))?null:a?`${n} truncated`:String(n)}function Kg(e,t){return!e||!t?null:e.id==="sg.points"?t.points:e.id==="sg.links"?t.links:e.id==="sg.grid"?t.grid?.kind&&t.grid.kind!=="none"?t.cells:null:e.id==="sg.heat"?t.heatCells??null:e.id==="sg.cluster"?t.clusters??null:null}function WS(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:Ml()}}function oo(e,t){e.push(`map.layers: unknown layer ${t}`)}function Ug(e,t=[]){if(e==null)return null;let n=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!n)return t.push("map.layers ignored"),null;let a=[];for(let r of n){if(typeof r!="string"){oo(t,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=Il.get(s);if(!c||c.kind==="note"||c.kind==="action"){oo(t,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){oo(t,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):oo(t,s)}return a}function Hg(e,t){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=Ml(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let n of t){let a=n.indexOf("="),r=a===-1?n:
n.slice(0,a),i=a===-1?null:n.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function Xg(e){let t=[];e.points&&t.push("sg.points"),e.links&&t.push("sg.links"),e.cluster&&t.push("sg.cluster"),e.heat&&t.push("sg.heat"),e.ports&&t.push("ref.ports");for(let n of cn)e.osint?.[n.id]&&t.push(n.id);return t.push(`sg.grid=${e.grid?.kind||"none"}`),t.push(`ref.basemap=${e.basemap||"auto"}`),t.join(",")}function Yg(e,t={}){let n={mode:t.mode||"graph",camera:t.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.
links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:Xg(e).split(",").filter(Boolean)};return Pl()||(n.projection=e.projection==="globe"?"globe":"flat"),n}function zl(e){let t=e?.get?e.get("layers"):e?.layers,n=e?.get?e.get("proj"):e?.proj;return{hasLayers:t!=null,layers:t==null?void 0:String(t),proj:n==null||n===""?void 0:String(n)}}function Gl({saved:e=null,url:t={},webgl:n=!0,warnings:a=[]}={}){let r=WS(),i="flat";if(e&&typeof e=="object"){let o=Ug(e.layers,a);if(o&&Hg(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,
l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(t.hasLayers){let o=r.grid.resolution,s=Ug(t.layers,a)||[];Hg(r,s),r.grid={...r.grid,resolution:o}}return t.proj!=null&&t.proj!==""&&(t.proj==="flat"||t.proj==="globe"?i=t.proj:a.push(`proj ${t.proj} ignored`)),i==="globe"&&n===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),Pl()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function Zg(e,t){let n=new URL(e,"http://127.0.0.1");return n.searchParams.set("layers",Xg(t)),Pl()?n.searchParams.delete("proj"):n.
searchParams.set("proj",t.projection==="globe"?"globe":"flat"),n}function Jg({webgl:e,projection:t="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:FS,pressed:!1};let n=t==="globe";return{disabled:!1,projection:n?"globe":"flat",title:n?"Globe projection is on":"Show the map on a globe",pressed:n}}function Qg(e=globalThis.document){try{let t=e?.createElement?.("canvas");return t?.getContext?!!(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")):!1}catch{return!1}}var $S=[];async function ep({fetchImpl:e,toggled:t}={}){let n=await $g({fetchImpl:e,toggled:t});if(n.fetched)for(let a of n.ids)$S.push(`/api/explore/osint/${a}`);return n}var Ol=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),US="Article",Bl=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),HS="MENTIONS",i_=Object.freeze([...Ol,US]),o_=Object.freeze([...Bl,HS]),ur=10;var s_=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),l_=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var c_=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var jS=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,dr="__custom__";function fr(e){return!e||e.kind==="embed"?!0:jS.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ce(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function tp(e){let t=e?.activeName||e?.defaults?.chat,n=e?.view?.groups||[];for(let a of n){let r=(a.models||[]).find(i=>i.name===t);if(r)return r}return(e?.models||[]).find(a=>a.name===t)||e?.view?.active||null}function np(e,t){let n=t?.view?.groups||[],a=t?.activeName||t?.defaults?.chat||"",r=ce("option","Choose a model");r.value="",e.append(r);for(let i of n){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(fr(s))continue;let l=ce("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function ap(e){let t=e?.locality==="remote";return ce("span",t?"Remote":"Local",`mo\
del-pill ${t?"remote":"local"}`)}function rp(e,t){let n=ce("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>t.onExport?.(a.checked===!0),n.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),n}function so(e,t,n={}){e.replaceChildren();let a=ce("div",null,"model-strip");a.append(ce("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),np(r,t),r.onchange=()=>n.onSelect?.(r.value);let i=tp(t),o=ce("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>n.onOpen?.(),a.append(r,ap(i),o),e.append(a),i?.locality==="remote"&&
(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(rp(t,n)))}function VS(e,t,n){let a=e.value;e.replaceChildren();let r=[];for(let i of t||[]){if(i.tier!==n)continue;let o=ce("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function hr(e,t){e.hidden=t!==!0,e.disabled=t!==!0}function qS(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function KS(e,t){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let n=t||e.keyRef||"";return e.keyEnv&&n===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment o\
r the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function Wl(e,t,n={}){e.replaceChildren();let a=tp(t);e.append(ce("p","Choose your own LLM","muted"));let r=ce("div",null,"model-row");r.append(ce("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),np(i,t),i.onchange=()=>n.onSelect?.(i.value);let o=ce("button","Settings");o.type="button",o.setAttribute("aria-expanded",t?.settingsOpen?"true":"false"),o.onclick=()=>n.onToggleSettings?.(),r.append(i,ap(a),o),e.append(r),a&&e.append(ce("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(rp(t,n)));
let s=t?.ollamaLocal;s&&!s.reachable&&e.append(ce("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ce("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!fr(C));if(l.length){e.append(ce("p","Installed on this computer","model-group"));for(let C of l){let P=ce("div",null,"model-installed");P.append(ce("span",C.label||`Ollama / ${C.name}`));let A=ce("button","Use installed model");A.type="button",A.onclick=()=>n.onUseInstalled?.(C.name),P.append(document.createTextNode(" "),A),e.append(P)}}let c=ce("div",null,"model-settings");c.hidden=!t?.settingsOpen,c.append(ce("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria\
-label","Backup models");let d=t?.backupPolicy||"ask-first";for(let C of t?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let P=ce("option",C.label);P.value=C.id,C.id===d&&(P.selected=!0),u.append(P)}u.onchange=()=>n.onBackup?.(u.value),c.append(u),c.append(ce("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(t?.backupModels)?t.backupModels:[],p=document.createElement("select");p.multiple=!0,p.size=4,p.setAttribute("aria-label","Backup model list");for(let C of t?.models||[]){if(fr(C)||C.kind&&C.kind!=="chat")continue;let P=ce("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?
"Remote":"Local"}`);P.value=C.name,P.selected=f.includes(C.name),p.append(P)}p.onchange=()=>n.onBackupModels?.([...p.selectedOptions].map(C=>C.value)),c.append(p),c.append(ce("p","Connect model","model-group"));let g=document.createElement("select");g.setAttribute("aria-label","Model tier");for(let[C,P]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let A=ce("option",P);A.value=C,g.append(A)}let m=document.createElement("select");m.setAttribute("aria-label","Provider");let y=document.createElement("select");y.setAttribute("aria-label","Model choice");let v=document.createElement("input");v.type="text",v.placeholder="model id",v.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="ht\
tp://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let T=ce("p","","muted"),S="",k=C=>{if(y.replaceChildren(),qS(C)){hr(y,!1),hr(v,!0),v.value="",v.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let D of C.models){if(fr(D))continue;let R=ce("option",D.label||D.id);R.value=D.id,y.append(R)}let P=ce("option","Custom model id\u2026");P.value=dr,y.append(P);let A=C.models.find(D=>!fr(D));y.value=A?.id||dr,hr(y,!0),hr(v,y.value===dr),v.value=""},_=()=>{VS(m,t?.presets,g.value);let C=(t?.presets||[]).find(D=>D.id===m.value)||null,P=(C?.id||"")!==S;S=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=
C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),P&&k(C);let A=KS(C,x.value.trim());T.textContent=A.text,T.className=A.className};g.onchange=()=>{x.value="",_()},m.onchange=()=>{x.value="",_()},y.onchange=()=>{let C=y.value===dr;hr(v,C),C&&(v.value="",v.placeholder="model id")},x.oninput=()=>_(),_();let E=ce("button","Save connection");E.type="button",E.onclick=()=>{let C=(t?.presets||[]).find(D=>D.id===m.value),P=!y.disabled&&y.value===dr,A=y.disabled||y.hidden||P;n.onConnect?.({preset:m.value,model:A?v.value.trim():y.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:g.value})},c.append(g,m,y,v,b,x,T,E);let w=ce("button","Test");w.type="button",w.onclick=()=>n.onTest?.(a?.name),c.append(document.createTextNode(" "),w),e.append(c)}function ue(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function XS(e,t){return`${e}	${t}`}function Ul(e){return[...e].slice(0,ur).map(t=>{let[n,a]=t.split("	");return{layerId:n,itemId:a}})}function ip(e,{sections:t,picked:n,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=ue("div",null,"osint-extract-bar"),l=n.size,c=ue("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>ur,c.onclick=()=>i(Ul(n)),s.append(c),o){let u=ue("div",null,"osint-model-slot");so(u,o.state,o.handlers),s.append(u)}l>ur&&s.append(ue("span",`Select at most ${ur}`,"muted")),e.append(s);for(let u of t){e.append(ue("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let p of f){
let g=document.createElement("li"),m=XS(u.id,p.itemId),y=document.createElement("input");y.type="checkbox",y.checked=n.has(m),y.setAttribute("aria-label",`Select ${p.title||p.itemId}`),y.onchange=()=>a(m,y.checked),g.append(y,document.createTextNode(" "));let v=ue("button",p.title||p.itemId,"osint-title");if(v.type="button",v.onclick=()=>r(p.full||p),g.append(v),p.locationLabel&&g.append(document.createTextNode(" "),ue("span",p.locationLabel,"osint-approximate")),p.link){let b=document.createElement("a");b.href=p.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=p.link,g.append(document.createTextNode(" "),b)}d.append(g)}u.items.length>f.length&&d.append(ue("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function $l(e,t,n){let a=ue("label",null,"osint-field");
a.append(ue("span",e));let r=document.createElement("input");return r.type="text",r.value=t||"",r.oninput=()=>n(r.value),a.append(r),a}function YS(e,t,n){let a=ue("label",null,"osint-field");a.append(ue("span","Type"));let r=document.createElement("select"),i=e==="entity"?Ol:Bl;for(let o of i){let s=ue("option",o);s.value=o,o===t&&(s.selected=!0),r.append(s)}if(t&&!i.includes(t)){let o=ue("option",t);o.value=t,o.selected=!0,r.append(o)}return r.onchange=()=>n(r.value),a.append(r),a}function ZS(e,t){let n=ue("article",null,"osint-extract-row");n.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(n.append(ue("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.
itemId||""}`,"muted")),n.append(YS(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(n.append($l("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){n.append(ue("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(ue("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=ue("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},n.append(l)}}else n.append($l("From",e.from,l=>{a.from=l})),n.append($l("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&n.append(ue("p","Cross-article link","muted"));let r=ue("p",null,"osint-evidence");r.append(ue("span","Evidence: "),document.createTextNode(e.evidence?.
quote||"")),n.append(r),e.url&&n.append(ue("p",e.url,"muted"));let i=ue("div",null,"row"),o=ue("button","Reject");o.type="button",o.onclick=()=>t({decision:"reject",id:e.id});let s=ue("button","Accept");return s.type="button",s.onclick=()=>t({decision:"accept",id:e.id,patch:a}),i.append(o,s),n.append(i),n}function op(e,t,n){e.replaceChildren();let a=t?.pending||[];if(e.append(ue("h3","Article extraction")),e.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(ue("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(ue("h4",c));for(let d of u)e.append(ZS(d,n))}};s("Entities",r),s("Relationships",i),s("Cross-article relationsh\
ips",o);let l=ue("button","Accept all staged");l.type="button",l.onclick=()=>n({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var JS=new Set(["high","critical","warn","error"]),sp=[],lp=null;function Hl(e){sp=(Array.isArray(e)?e:[]).map(t=>({cell:t?.cell,distinctTypes:t?.distinctTypes,severity:t?.priority||t?.severity,layers:Array.isArray(t?.layerIds)?t.layerIds:t?.layers,includesExternalData:t?.includesExternalData===!0,externalLabel:t?.externalLabel||null,trust:t?.trust||null})).filter(t=>typeof t.cell=="string"&&t.cell),clearTimeout(lp),lp=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:sp})}).catch(()=>{})},1e3)}function Re(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function QS(e){let t=JS.has(e)?e:"";return Re("span",`alert-pill${t?` ${t}`:""}`,e||"alert")}function cp({$:e,toast:t,
ensureMap:n,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-note"),f=e("#alerts-health-summary"),p=e("#alert-rule-form"),g=[],m=[],y="Flow health has not been reported yet.",v=A=>String(A||"").split(",").map(D=>D.trim()).filter(Boolean);function b(A){if(!f)return;let D=g.filter(I=>I.type==="flow-health"&&!I.acked),R=D.slice(0,3).map(I=>`${I.severity||"alert"} ${I.check||I.condition||""}`.trim());f.textContent=`${y} ${D.length} unread flow-health alert${D.length===1?"":"s"}${R.length?`: ${R.join(", ")}`:""}.${A?` ${A}`:""}`}function x(){let A=g.filter(D=>!D.acked).length;l&&(l.textContent=String(A)),o.setAttribute("aria-label",`${A} unread alerts`)}function T(){
if(x(),b(),!!c){if(c.replaceChildren(),!g.length){c.append(Re("p","muted small","No alerts yet."));return}for(let A of g){let D=Re("article","alert-row"),R=Re("p","alert-actions");R.append(QS(A.severity)),R.append(Re("strong","",A.ruleName||"Alert")),A.acked&&R.append(Re("span","muted small","Acknowledged")),D.append(R),A.type==="h3-convergence"?(D.append(Re("p","",`H3 ${A.cell||""}`)),A.externalLabel&&D.append(Re("p","alert-untrusted",A.externalLabel)),A.trust&&D.append(Re("p","alert-untrusted",A.trust))):(D.append(Re("p","",[A.flowName||"flow",A.check||A.condition,A.transition].filter(Boolean).join(" \xB7 "))),A.detail&&D.append(Re("p","muted small",A.detail)));let I=Re("p","alert-actions");if(A.type==="h3-convergence"&&A.lat!=null&&A.lon!=null){let O=Re("button","","Show on map");O.type=
"button",O.onclick=()=>k(A),I.append(O)}if(!A.acked&&A.id){let O=Re("button","","Acknowledge");O.type="button",O.onclick=()=>E(A.id),I.append(O)}D.append(I),c.append(D)}}}function S(){if(u){if(u.replaceChildren(),!m.length){u.append(Re("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let A of m){let D=Re("article","alert-row");D.append(Re("p","",`${A.name} \xB7 ${A.type} \xB7 ${A.enabled===!1?"off":"on"}`)),A.webhookUrl&&D.append(Re("p","muted small",A.webhookUrl));let R=Re("p","alert-actions"),I=Re("button","",A.enabled===!1?"Enable":"Disable");I.type="button",I.onclick=()=>w(A);let O=Re("button","","Delete");O.type="button",O.onclick=()=>C(A.id),R.append(I,O),D.append(R),u.append(D)}}}async function k(A){try{await a("map"),await n(),r()?.
setCamera({center:[Number(A.lon),Number(A.lat)],zoom:5},!0),t(A.cell?`Showing ${A.cell}`:"Showing alert")}catch(D){t(D.message)}}async function _(){try{let A=await i("/api/alerts","GET");g=Array.isArray(A?.alerts)?A.alerts:[]}catch(A){g=[],b(A.message)}try{let A=await i("/api/alerts/rules","GET");m=Array.isArray(A?.rules)?A.rules:[],d&&(d.textContent=""),p&&(p.hidden=!1)}catch(A){m=[],d&&(d.textContent=A.message||"Alert rules are not available."),p&&(p.hidden=!0)}T(),S()}async function E(A){try{await i(`/api/alerts/${encodeURIComponent(A)}/ack`,"POST",{}),await _()}catch(D){t(D.message)}}async function w(A){try{await i(`/api/alerts/rules/${encodeURIComponent(A.id)}`,"POST",{enabled:A.enabled===!1}),await _()}catch(D){t(D.message)}}async function C(A){try{await i(`/api/alerts/rules/${encodeURIComponent(
A)}`,"DELETE"),await _()}catch(D){t(D.message)}}o.onclick=()=>{s.showModal?.(),_()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),p?.addEventListener("submit",async A=>{A.preventDefault();let D=e("#alert-type")?.value||"h3-convergence",R=e("#alert-bbox")?.value||"",I=R.trim()?R.split(",").map(F=>Number(F.trim())):null,O={name:e("#alert-name")?.value||"",type:D,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};D==="h3-convergence"?(O.minSeverity=e("#alert-severity")?.value||"high",O.minDistinctTypes=Number(e("#alert-types")?.value||3),O.layers=v(e("#alert-layers")?.value),I&&(O.bbox=I)):(O.flowName=e("#alert-flow")?.value||"",O.on=[...p.querySelectorAll('input[name="alert-on"]:checked')].map(F=>F.value));try{await i("/api/ale\
rts/rules","POST",O),p.reset(),t("Alert rule saved"),await _()}catch(F){t(F.message)}});let P=new EventSource("/api/events");P.addEventListener("alert",()=>{_()}),P.addEventListener("state",A=>{try{let D=JSON.parse(A.data),R=D?.health?.status||"unknown";y=`Flow ${D?.name||"current"} health ${R}.`,Array.isArray(D?.alerts?.recent)&&(g=D.alerts.recent),T()}catch{}}),_()}var fo={};sy(fo,{CATEGORICAL:()=>ma,SHORTCUTS:()=>mp,applySelection:()=>ya,bulk:()=>Ae,clearEncodings:()=>Jl,closeMenu:()=>uo,collapseBy:()=>co,detailsExtra:()=>nc,edgeMenu:()=>rc,encodeEdge:()=>ec,encodeNode:()=>Ql,expandStream:()=>nt,findPaths:()=>Gn,installCoreLoop:()=>Xl,isolatePaths:()=>pr,mapTo:()=>Zl,nodeMenu:()=>ac,nodesInPolygon:()=>Sp,onVisibilityChanged:()=>tc,pointInPolygon:()=>xp,rampColor:()=>Kl,renderEncLegend:()=>On,runAlgo:()=>Lt,scopePayload:()=>Vl,setTool:()=>dn,showPath:()=>Yl,stageMenu:()=>ic,updateBulkbar:()=>va,updateScopeBadge:()=>gr});var W=null,X=e=>document.querySelector(e),me=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),$e=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),ma=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],gp="#7d8590",pp="#4a505c",lo=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Kl(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let t=e*(lo.length-1),n=Math.min(lo.length-2,Math.floor(t)),a=t-n,r=lo[n].map((i,o)=>Math.round(i+(lo[n+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var mp=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selecti\
on"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],zn=()=>window.__explore?.scale;function Xl(e){W=e;let{S:t}=W;t.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,
paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},t.manualHidden=t.manualHidden||new Set,t.enc={size:null,color:null,edge:null,opacity:null,border:null},t.communityGroups=t.communityGroups!==!1,iT(),oT(),aT(),rT()}var yp=[],jl=!1;function up(){jl=!1;let e=yp.splice(0);e.length&&W.addItems(e)}async function nt(e,{hops:t=1,linkTypes:n=null,direction:a="both",maxNodes:r=Number(X("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=W;if(!e.length)return null;for(let m of e)for(let y of[...l.collapsed.keys()])(y===m||y.startsWith(m+"|")&&(!n||n.some(v=>y===`${m}|${v}`)))&&l.collapsed.delete(y);if(W.applyVisibility(),t>=2&&!s&&zn()&&!await zn().confirmCost({op:"neighborhood",seeds:e,hops:t,maxNodes:r},`Expanding ${e.
length===1?e[0]:e.length+" nodes"} by ${t} hops`))return null;let u=null;zn()&&W.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:t,maxNodes:r}).then(m=>{u=m.estNodes}).catch(()=>{});let d=()=>zn()?.progress("expand",u?Math.min(.99,g.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${g.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),p=c.order<=5e3?c.nodes():e.filter(m=>c.hasNode(m));l.core.streaming++,document.body.dataset.streaming="1";let g={seeds:e.length,hops:t,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let m=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:t,linkTypes:n,direction:a,maxNodes:r,chunkSize:i,
exclude:p,slowMs:o})});if(!m.ok)throw new Error((await m.json().catch(()=>({}))).error||m.statusText);let y=new TextDecoder,v="",b=c.order;for await(let x of m.body){v+=y.decode(x,{stream:!0});let T;for(;(T=v.indexOf(`
`))>=0;){let S=v.slice(0,T);if(v=v.slice(T+1),!S.trim())continue;let k=JSON.parse(S);if(k.type==="chunk")g.chunks++,g.nodes+=k.nodes.length,g.links+=k.links.length,d(),g.firstChunkMs==null&&(g.firstChunkMs=performance.now()-f),yp.push(...k.nodes,...k.links),jl||(jl=!0,requestAnimationFrame(up)),dp(g);else if(k.type==="end")g.truncated=k.stats.truncated,g.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return up(),g.ms=performance.now()-f,g.newNodes=c.order-b,l.core.last=g,dp(g),s||W.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${t} hop${t>1?"s":""}${n?` over ${n.join(", ")}`:""}: ${g.newNodes} new nodes in ${g.chunks} chunks${g.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),g}catch(m){return W.toast("Expand failed: "+m.message),null}finally{--l.core.
streaming===0&&delete document.body.dataset.streaming,gr(),zn()?.progress("expand",!1)}}function dp(e){W.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function gr(){let{S:e,graph:t}=W,n=X("#scope-badge");if(!n)return;let a=e.core.config?.counts?.nodes;n.hidden=e.core.scope!=="focus",n.textContent=e.core.scope==="focus"?`focus: ${t.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function co(e,t=null){let{S:n,graph:a}=W,r=W.renderer();n.undo.push({kind:"collapse",collapsed:new Map([...n.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{
if(t&&l.item.type!==t)return;let d=c===i?u:c;d!==i&&!n.pinned.has(d)&&!n.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,p)=>{if(c)return;let g=f===l?p:f;if(g===i){t&&d.item.type!==t&&(c=!0);return}g===l||o.has(g)||r.getNodeState(g).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}n.collapsed.set(t?`${i}|${t}`:i,o)}W.applyVisibility()}async function Gn(e,t,{maxHops:n=Number(X("#paths-hops")?.value)||4,mode:a=X("#paths-mode")?.value||"all",directed:r=!!X("#path-directed")?.checked,maxPaths:i=50}={}){let{S:o}=W;if(!e||!t){let l=[...o.selected];if(l.length!==2)return W.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,t]=l}let s=await W.api(`/api/explore/session/${o.sessionId}\
/paths`,{fromId:e,toId:t,maxHops:n,mode:a,directed:r,maxPaths:i});return o.core.paths=s.found?{...s,from:e,to:t,idx:-1}:null,s.found?(W.addItems(s.items),Yl(-1),W.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${i}`:""}`),X("#paths-isolate")?.checked&&pr(!0),s):(o.pathIds=null,vp(),W.applyHighlight(),W.toast(s.message||"No path"),s)}function Yl(e){let{S:t}=W,n=t.core.paths;if(!n)return;n.idx=e;let a=e<0?n.paths:[n.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(a.flatMap(o=>o.linkIds))];t.pathIds={nodeIds:r,linkIds:i},t.selected.clear(),t.core.isolate&&pr(!0),W.applyHighlight(),vp()}function pr(e){let{S:t}=W,n=t.core.paths;if(e&&n){let a=n.idx<0?n.paths:[n.paths[n.idx]];t.core.isolate=
new Set(a.flatMap(r=>r.nodeIds)),t.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else t.core.isolate=null,t.core.isolateLinks=null;X("#paths-isolate")&&(X("#paths-isolate").checked=!!t.core.isolate),W.applyVisibility()}function vp(){let e=X("#paths-list");if(!e)return;let t=W.S.core.paths;if(!t){e.innerHTML="";return}let n=a=>me(W.graph.hasNode(a)?W.label(a):a);e.innerHTML=`<div class="path-item ${t.idx<0?"on":""}" data-i="-1">All ${t.paths.length} path${t.paths.length>1?"s":""}${t.truncated?" (capped)":""}</div>`+t.paths.slice(0,50).map((a,r)=>`<div class="path-item ${t.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b> ${a.nodeIds.map(n).join(" \u2192 ")}</div>`).join("")}var eT={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolut\
ion",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],eigenvector:[["directed",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function hp(){let e=X("#algo").value,t=eT[e]||[];if(X("#algo-params").innerHTML=t.map(([n,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${n}" ${a?"checked":""}> ${n}</label>`:`<label class="small">${n} <input data-p="${n}" value="${me(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let n=[...W.S.selected],a=X('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&n[0]&&(a.value=n[0]);let r=X('#algo-params [data-p="target"]');r&&n[1]&&(r.value=n[1])}}function tT(){let e={};for(let t of document.querySelectorAll(
"#algo-params [data-p]")){let n=t.dataset.p;t.type==="checkbox"?e[n]=t.checked:t.value!==""&&(e[n]=/^-?\d+(\.\d+)?$/.test(t.value)?Number(t.value):t.value)}return e}function Vl(e){let{S:t,graph:n}=W,a=W.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...t.hiddenTypes],hiddenLinkTypes:[...t.hiddenEdgeTypes],where:t.where}:e==="visible"?{kind:"ids",ids:n.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...t.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...t.selected],hiddenLinkTypes:[...t.hiddenEdgeTypes]}:{kind:"all"}}async function Lt(e=X("#algo").value,{params:t=tT(),scopeKind:n=X("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=W;if(r&&zn()&&!await zn().confirmCost({op:"algo",algo:e,params:t,scope:Vl(n)},e))return null;i.core.pending++,document.body.
dataset.algoBusy="1";try{let o=Vl(n),s=performance.now(),l=await W.api("/api/explore/algo/run",{algo:e,params:t,scope:o});l.clientMs=performance.now()-s,l.scopeKind=n,l.request={algo:e,params:t,scopeKind:n},i.core.result=l,i.core.runs++,(e==="louvain"||e==="leiden")&&(i.communityResult=l,On()),nT(l),W.scheduleLabelPlan?.();for(let c of a||[])Zl(c,l);return l}catch(o){return W.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function nT(e){let t=X("#algo-result");if(!t)return;let n=`<p class="small"><b>${me(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${me(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":
""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${$e(e.average)} \xB7 transitivity ${$e(e.transitivity)} \xB7 density ${$e(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${me(i.id)}"><span>${me(W.graph.hasNode(i.id)?W.label(i.id):i.id)}</span><span class="muted">${$e(i.value)}</span></div>`).join("");t.innerHTML=n+a+r}function Zl(e,t=W.S.core.result){let{S:n}=W;if(!t)return W.toast("Run an algorithm first");if(t.level==="link"&&e!=="edge")return W.toast("This result is p\
er link: map it to edge width");if((e==="opacity"||e==="border")&&t.kind!=="numeric")return W.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(t.values)),r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:t.algo,runId:t.runId,kind:t.kind,level:t.level,values:a,min:r,max:i,request:t.request,count:t.count};if(t.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}n.enc[e]=o,n.core.sig[e]=bp(t.request.scopeKind),e==="edge"?W.graph.forEachEdge(W.restyleEdge):W.graph.forEachNode(W.restyleNode),W.renderer()?.refresh(),On(),W.scheduleLabelPlan?.(),document.body.dataset.enc=Object.entries(n.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Jl(){
let{S:e}=W;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=null,W.restyleAll(),On(),W.scheduleLabelPlan?.(),delete document.body.dataset.enc}var ql=(e,t)=>e.max>e.min?(t-e.min)/(e.max-e.min):.5;function Ql(e){let{S:t,graph:n}=W;if(!t.enc||!t.enc.size&&!t.enc.color&&!t.enc.opacity&&!t.enc.border)return;let a=n.getNodeAttributes(e),r={};if(t.enc.size){let i=t.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(ql(i,o)),r.encSize=o??null}if(t.enc.color){let i=t.enc.color,o=i.values.get(e),s=o==null?pp:i.kind==="categorical"?o<ma.length?ma[o]:gp:Kl(ql(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}if(t.enc.opacity){let i=t.enc.opacity,o=i.values.get(e);r.encOpacity=Ig(o,i.min,i.
max)}if(t.enc.border){let i=t.enc.border,o=i.values.get(e);r.encBorder=Ng(o,i.min,i.max)}n.mergeNodeAttributes(e,r)}function ec(e){let{S:t,graph:n}=W,a=t.enc?.edge;if(!a)return;let r;if(a.level==="link")r=a.values.get(e);else{let[i,o]=n.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}n.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:ql(a,r)),encWeight:r??null})}function On(){let{S:e}=W,t=X("#enc-legend");if(!t)return;let n=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,ma.length),o=r.slice(ma.length).reduce((s,l)=>s+l[1],0);n.push(`<div class="enc-h">Colour = ${me(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class\
="sw" style="background:${ma[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${gp}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else n.push(`<div class="enc-h">Colour = ${me(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Kl).join(",")})"></div><div class="enc-row small"><span>${$e(a.min)}</span><span>${$e(a.max)}</span></div>`);n.push(`<div class="enc-row small"><span class="sw" style="background:${pp}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;n.push(`<div class="enc-h">Size = ${me(a.algo)}</div><div class="enc-row small"><span>\u25CF ${$e(a.kind==="categorical"?1:a.min)}</span><span style="font-size:1\
8px">\u25CF</span><span>${$e(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;n.push(`<div class="enc-h">Edge width = ${me(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${$e(a.min)}</span><span>${$e(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;n.push(`<div class="enc-h">Opacity = ${me(a.algo)}</div><div class="enc-row small"><span>${$e(a.min)}</span><span>${$e(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;n.push(`<div class="enc-h">Border weight = ${me(a.algo)}</div><div class="enc-row small"><span>${$e(a.min)}</span><span>${$e(a.max)}</span></div>`)}e.communityResult&&e.communityGroups!==!1&&n.push(`<div class="enc-h">Groups = ${me(e.communityResult.
algo)} (${e.communityResult.count})</div>`),t.innerHTML=n.join(""),t.hidden=!n.length}function bp(e){let{S:t,graph:n}=W;if(e==="filter")return JSON.stringify([[...t.hiddenTypes].sort(),[...t.hiddenEdgeTypes].sort(),t.where]);if(e==="visible"){let a=W.renderer(),r=0,i=0;return n.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...t.hiddenEdgeTypes].sort()}`}return"static"}function tc(){let{S:e}=W;if(!e.core?.auto||!e.enc)return;let t=Object.entries(e.enc).filter(([n,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&bp(a.request.scopeKind)!==e.core.sig[n]);t.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let n=new Map;for(let[a,r]of t){let i=JSON.stringify(r.request);n.has(i)||n.set(i,{req:r.
request,chs:[]}),n.get(i).chs.push(a)}for(let{req:a,chs:r}of n.values())await Lt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});W.toast("Re-ran analysis for the new filter")},250))}function nc(e){let{S:t}=W,n=[];for(let[a,r]of Object.entries(t.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);n.push(`<tr><th>${me(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':$e(i)}</td></tr>`)}return n.length?`<table class="enc-values">${n.join("")}</table>`:""}function xp(e,t,n){if(W?.S.core.config?.uiWrong){let r=n.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=n.length-1;r<n.length;i=r++){let[o,s]=n[r],[l,c]=n[i];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(a=!a)}return a}function Sp(e){let{graph:t}=W,n=W.renderer(),a=[];return t.forEachNode(
r=>{if(n.getNodeState(r).isHidden)return;let i=n.getNodeDisplayData(r);if(!i)return;let o=n.framedGraphToViewport({x:i.x,y:i.y});xp(o.x,o.y,e)&&a.push(r)}),a}function ya(e,t="replace"){let{S:n}=W;t==="replace"?n.selected=new Set(e):t==="add"?e.forEach(a=>n.selected.add(a)):e.forEach(a=>n.selected.delete(a)),n.pathIds=null,W.applyHighlight(),va()}function dn(e){let{S:t}=W;t.core.tool=t.core.tool===e?null:e;let n=X("#lasso-layer");n.hidden=!t.core.tool,document.body.dataset.tool=t.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===t.core.tool);if(t.core.tool){let a=X("#canvas").getBoundingClientRect();n.width=a.width,n.height=a.height}}function aT(){let e=X("#lasso-layer"),t=e.getContext("2d"),n=null,a="replace";e.addEventListener("po\
interdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();n=[[r.clientX-i.left,r.clientY-i.top]],a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!n)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];W.S.core.tool==="box"?n=[n[0],o]:n.push(o),t.clearRect(0,0,e.width,e.height),t.strokeStyle=W.S.style.colors.select||"#4c9aff",t.fillStyle="rgba(76,154,255,0.12)",t.lineWidth=1.5,t.setLineDash([5,4]),t.beginPath(),(W.S.core.tool==="box"?fp(n[0],n[1]):n).forEach(([l,c],u)=>u?t.lineTo(l,c):t.moveTo(l,c)),t.closePath(),t.fill(),t.stroke()}),e.addEventListener("pointerup",()=>{if(!n)return;let r=W.S.core.tool==="box"?fp(n[0],n.at(-1)):n;if(n=null,t.clearRect(0,0,e.width,e.height),r.length>=3){let i=Sp(
r);ya(i,a),W.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}dn(null)})}var fp=(e,t)=>[[e[0],e[1]],[t[0],e[1]],[t[0],t[1]],[e[0],t[1]]],Ae={hide(e=[...W.S.selected]){let{S:t}=W;e.length&&(t.undo.push({kind:"hidden",hidden:new Set(t.manualHidden)}),e.forEach(n=>t.manualHidden.add(n)),t.selected.clear(),W.applyVisibility(),W.applyHighlight(),va(),W.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=W,t=e.manualHidden.size;e.manualHidden.clear(),W.applyVisibility(),W.toast(`Showing ${t} hidden node${t===1?"":"s"} again`)},pin(e=[...W.S.selected],t=null){let{S:n}=W,a=t??!e.every(r=>n.pinned.has(r));e.forEach(r=>W.pin(r,a)),W.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...W.S.selected]){let{S:t}=W;e.length&&(t.undo.push(
{kind:"neighborhood",neighborhood:t.neighborhood}),t.neighborhood={ids:e,depth:0},W.applyVisibility(),W.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=W;e.neighborhood=null,pr(!1),W.applyVisibility()},selectNeighbors(){let{S:e,graph:t}=W,n=W.renderer(),a=new Set;for(let r of e.selected)t.hasNode(r)&&t.forEachNeighbor(r,i=>{n.getNodeState(i).isHidden||a.add(i)});ya([...a],"add")},async analyze(e=[...W.S.selected]){if(e.length)return X("#algo-scope").value="selection",Lt(X("#algo").value,{scopeKind:"selection",channels:[X("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,t=[...W.S.selected]){if(!t.length||(e=e||prompt("Name for a view of the selection",`Selection of ${t.length}`),
!e))return null;let n=W.captureState();n.selection=t,n.filters={...n.filters,neighborhood:{ids:t,depth:0}},n.camera=null,n.fit="selection";let a=await W.api("/api/explore/views",{name:e,description:`Saved from a selection of ${t.length} nodes`,state:n});return await W.refreshViews?.(),W.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...W.S.selected]){if(!e.length)return;let t=Number(X("#q-hops").value)||1,n=X("#q-dir").value,a=[...X("#q-types").selectedOptions].map(r=>r.value);return nt(e,{hops:t,direction:n,linkTypes:a.length?a:null})}};function va(){let{S:e}=W,t=X("#bulkbar");if(!t)return;let n=[...e.selected].filter(o=>W.graph.hasNode(o)).length;t.hidden=n===0,X("#bulk-count").textContent=`${n} selected`,X("#bulk-paths").hidden=n!==2;let a=new Set;W.graph.forEachEdge((o,s)=>a.
add(s.item.type));let r=[...X("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");X("#q-types").dataset.types!==i&&(X("#q-types").dataset.types=i,X("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${me(o)}</option>`).join(""))}function rT(){document.addEventListener("pointerdown",e=>{W.S.core.menu&&!e.target.closest("#ctx-menu")&&uo()},!0),X("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),X("#ctx-menu").addEventListener("click",e=>{let t=e.target.closest("[data-act]");if(!t||t.classList.contains("dis"))return;let n=W.S.core.menu?.acts[t.dataset.act];uo(),n?.()})}function uo(){let e=X("#ctx-menu");e.hidden=!0,W.S.core.menu=null}function ho(e,t,n,a){let r=X("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)
return`<div class="mh">${me(d.head)}</div>`;let f=`a${o++}`;return i[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${me(d.key||"")}">${me(d.label)}${d.hint?`<span class="muted">${me(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${me(n)}</div>${s}`,r.hidden=!1;let l=X("main").getBoundingClientRect(),c=r.offsetWidth,u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(t,l.height-u-4)}px`,W.S.core.menu={acts:i,items:a},r}async function ac(e,t,n){let{S:a}=W;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,W.applyHighlight(),va());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>nt(r,{hops:1})},{label:"Expand 2 hops",key:"\
expand2",hint:"\u21E7E",run:()=>nt(r,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>co(r)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ae.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ae.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Ae.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ae.isolate(r)},...r.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>Gn(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Lt("shortest_path",{params:{source:e},scopeKind:X("#algo-scope").value==="selection"?"all":X("#algo-scope").value,channels:["color"]})},{label:"Similar nod\
es (Jaccard)",key:"similar",run:async()=>{let l=await Lt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await nt([e,...c].slice(0,21),{hops:0,quiet:!0}),ya(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ae.saveAsView()}],s=ho(t,n,i?`${r.length} nodes`:W.label(e),o);try{let l=await W.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>nt(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>co(r,d.type)}]);
o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),ho(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:W.label(e),o)}catch{}}function rc(e,t,n){let{graph:a,S:r}=W,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);ho(t,n,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>ya([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ae.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),W.applyVisibility()}},{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>nt([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{X("#details").innerHTML=`<h3>${me(i.item.type)}</h3><p class="muted">${me(e)}<br>${me(o)} \u2192 ${me(s)}<\
/p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${me(l)}</th><td>${me(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function ic(e,t){let{S:n}=W;ho(e,t,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>W.fitCamera(W.graph.filterNodes(a=>!W.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>W.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>dn("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>dn("box")},"-",{label:`Show hidden (${n.manualHidden.size})`,key:"unhide",disabled:!n.manualHidden.size,run:()=>Ae.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!n.neighborhood&&!n.core.isolate,run:()=>Ae.clearFilter()},{label:"\
Clear analysis colours / sizes",key:"clearenc",disabled:!n.enc.size&&!n.enc.color&&!n.enc.edge&&!n.enc.opacity&&!n.enc.border&&!n.communityResult,run:()=>Jl()},{label:"Relayout",key:"relayout",run:()=>W.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>X("#help-dialog").showModal()}])}function iT(){let e=W.S.core.config?.algorithms;X("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${me(r.title.split(" (")[0])}</option>`).join("")||X("#algo").innerHTML,X("#algo").onchange=hp,hp(),X("#algo-run").onclick=()=>Lt(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=X(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!W.S.core.result||W.S.core.result.algo!==X("#algo").value||W.
S.core.result.scopeKind!==X("#algo-scope").value)&&await Lt(),Zl(a)})}let t=X("#algo-groups");t&&(t.onchange=()=>{W.S.communityGroups=t.checked,On(),W.scheduleLabelPlan?.()}),X("#algo-clear").onclick=Jl,X("#algo-auto").onchange=a=>{W.S.core.auto=a.target.checked},X("#algo-result").onclick=a=>{let r=a.target.closest("[data-id]");r&&W.graph.hasNode(r.dataset.id)&&(W.select(r.dataset.id),W.focusNode(r.dataset.id))},X("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!W.S.enc.color)return;let i=Number(r.dataset.cat);ya([...W.S.enc.color.values].filter(([o,s])=>s===i&&W.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},X("#paths-find").onclick=()=>Gn(),X("#paths-isolate").onchange=a=>pr(a.target.checked),X("#paths-list").onclick=a=>{let r=a.target.closest("[data-\
i]");r&&Yl(Number(r.dataset.i))};for(let a of document.querySelectorAll("[data-tool]"))a.onclick=()=>dn(a.dataset.tool);let n={"bulk-expand":()=>nt([...W.S.selected],{hops:1}),"bulk-expand2":()=>nt([...W.S.selected],{hops:2}),"bulk-hide":()=>Ae.hide(),"bulk-pin":()=>Ae.pin(),"bulk-isolate":()=>Ae.isolate(),"bulk-paths":()=>Gn(),"bulk-analyze":()=>Ae.analyze(),"bulk-view":()=>Ae.saveAsView(),"bulk-query":()=>Ae.query(),"bulk-clear":()=>W.clearSelection(),"bulk-neighbours":()=>Ae.selectNeighbors()};for(let[a,r]of Object.entries(n))X("#"+a).onclick=r;X("#help-list").innerHTML=mp.map(([a,r])=>`<tr><th><kbd>${me(a)}</kbd></th><td>${me(r)}</td></tr>`).join("")}function oT(){document.addEventListener("keydown",e=>{let{S:t}=W;if(t.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||
e.metaKey)return;let n=[...t.selected].filter(i=>W.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?t.core.menu?(uo(),e.stopImmediatePropagation()):t.core.tool?(dn(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?n.length&&nt(n,{hops:e.shiftKey?2:1}):a==="c"?n.length&&co(n):a==="h"||a==="Delete"||a==="Backspace"?Ae.hide(n):a==="H"?Ae.unhideAll():a==="i"?Ae.isolate(n):a==="x"?Ae.clearFilter():a==="p"?n.length&&Ae.pin(n):a==="n"?Ae.selectNeighbors():a==="f"?W.fitCamera(n.length?n:W.graph.filterNodes(i=>!W.renderer().getNodeState(i).isHidden)):a==="l"?dn("lasso"):a==="b"?dn("box"):a==="g"?Gn():a==="a"?Lt(void 0,{ask:!0}):a==="?"?X("#help-dialog").open?X("#help-dialog").close():X("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var sT=qe(nl(),1);var x_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Tp(e){let t=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(t.length<3)return t;let n=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var T_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",kp={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},lT=e=>e<300?"low":e<2e3?"medium":"high";function wp(e,t,n){let a=t<500?400:t<3e3?200:t<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(t*Math.log2(t+2)+n):t*Math.log2(t+2)+n,o=i*(r?kp.layout_force*20*(e==="community"?.4:1):kp.layout_simple)/1e6;return{kind:e,nodes:t,links:n,ops:Math.round(i),estMs:o,level:lT(o)}}var Y=null,ye=e=>document.querySelector(e),mr=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),go=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Ce=e=>Number(e).toLocaleString();function Cp(e){Y=e;let{S:t}=Y,n=new URLSearchParams(location.search),a=Y.config||{};t.scale={mode:n.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:n.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(n.get("clusterZoom")||.6),autoAbove:Number(n.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:n.get("bundle")==="1",
paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=ye("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,ye("#lasso-layer")),t.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),cT(),Lp(),new ResizeObserver(()=>Vt()).observe(r),po}var po={refresh:dt,loadOverview:vr,toggleCluster:Pp,setMode:Rp,setBundle:vo,bundleNow:cc,progress:ht,confirmCost:pT,onVisibilityChanged:uc,onLayoutDone:bo,onStageClick:sc,nodeHiddenByCluster:dT,geometry:()=>Y.S.scale.geom,markDirty:mo,
updateBadge:ba,draw:Vt,rendererChanged:()=>Lp()};function cT(){let{S:e}=Y,t=ye("#cl-mode"),n=ye("#cl-by"),a=ye("#cl-zoom"),r=ye("#cl-meta"),i=ye("#bundle-on");t&&(t.value=e.scale.mode,t.onchange=s=>Rp(s.target.value)),n&&([...n.options].some(s=>s.value===e.scale.by)||n.add(new Option(e.scale.by,e.scale.by)),n.value=e.scale.by,n.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),vr()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Dp(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,Vt()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>vo(s.target.checked)),ye("#cl-expand-all")&&(ye("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||
[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);dt()}),ye("#cl-collapse-all")&&(ye("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);dt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(_p,150)};for(let s of["#algo","#algo-scope"])ye(s)?.addEventListener("change",o);setTimeout(_p,300)}async function _p(){let e=ye("#algo-cost");if(!(!e||!Y.S.core))try{let t=ye("#algo").value,n=Y.core.scopePayload(ye("#algo-scope").value),a=await Y.api("/api/explore/cost",{op:"algo",algo:t,scope:n});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Ce(a.nodes)} nodes / ${Ce(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,
e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Rp(e){let{S:t}=Y;t.scale.mode=e,localStorage.setItem("explore.clusters",e),ye("#cl-mode")&&(ye("#cl-mode").value=e),e!=="off"&&!t.scale.ov?vr():dt()}async function vr(){let{S:e}=Y;if(e.scale.mode==="off")return dt();let t=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,ht("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let n=performance.now(),a=await Y.api("/api/explore/clusters",{by:t,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-n,a.reqBy=t,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.
scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Y.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Ce(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(n){Y.toast("Cluster overview failed: "+n.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,ht("overview",!1)}dt()}var uT=()=>{let{S:e}=Y;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Y.graph.order>e.scale.autoAbove},Bn=e=>(Y.
S.scale.members.get(e)||[]).filter(t=>Y.graph.hasNode(t));function yr(e){let t=Y.S.scale;return t.active?t.collapsed.has(e)?!0:t.zoomedOut&&!t.expanded.has(e)?!(t.mode==="auto"&&Y.S.core?.scope==="focus"&&Bn(e).length):!1:!1}function dT(e){return Y.S.scale?.hidden.has(e)||!1}function dt(){let{S:e}=Y;e.scale.active=uT(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let t=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(yr(a.id))for(let r of Bn(a.id))t.add(r)}let n=t.size!==e.scale.hidden.size||[...t].some(a=>!e.scale.hidden.has(a));e.scale.hidden=t,hT()&&Y.renderer()?.refresh(),n?Y.applyVisibility():(ba(),Vt()),e.scale.bundle.dirty=!0,lc()}function hT(){let{S:e}=Y,t=Y.renderer();if(!t)return!1;if(!(e.scale.active&&e.core?.scope==="fo\
cus"))return e.scale.bbox?(t.setCustomBBox(null),e.scale.bbox=null,!0):!1;let n=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)n=Math.min(n,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Y.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(n=Math.min(n,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[n,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,t.setCustomBBox({x:[n,a],y:[r,i]}),!0)}function mo(){let e=Y.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function yo(){let{S:e,graph:t}=Y;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let n=new Map;for(let a of e.scale.ov?.clusters||[]){let r=Bn(a.id);if(!r.length){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,
l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let p=0;p<r.length;p+=1){let g=t.getNodeAttributes(r[p]);Number.isFinite(g.x)&&(i+=g.x,o+=g.y,s++,p%c===0&&l.push([g.x,g.y]))}if(!s){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,f=0;for(let[p,g]of l)f+=(p-u)**2+(g-d)**2;n.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Tp(l):l,loaded:r.length})}return e.scale.geom=n,n}var Ep=null;function Lp(){let e=Y.renderer();if(!e||e===Ep)return;Ep=e,e.on("afterRender",Vt),e.getCamera().on("updated",()=>Dp());let t=ye("#canvas");t.addEventListener("mousemove",n=>{let a=Y.S.scale;if(!a?.active){ye("#scale-tip").hidden=!0;return}let r=t.getBoundingClientRect(),i=Mp(n.clientX-r.left,n.clientY-r.top),o=ye("#scale-tip");if(!i){o.hidden=!0,t.style.cursor=
"";return}let s=a.cById.get(i.id);t.style.cursor="pointer",o.hidden=!1,o.style.left=`${n.clientX-r.left+14}px`,o.style.top=`${n.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${mr(c)} ${Ce(u)}`).join(" \xB7 ");o.innerHTML=`<b>${mr(s.label)}</b><br>${Ce(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>mr(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),t.addEventListener("mouseleave",()=>{ye("#scale-tip").hidden=!0})}function Dp(e=!1){let{S:t}=Y;if(!t.scale)return;let n=Y.renderer().getCamera().ratio,a=n>t.scale.zoomT;(a!==t.scale.zoomedOut||e)&&(t.scale.zoomedOut=a,t.scale.ov&&dt())}function sc(e){let{S:t}=Y;if(!t.scale?.active)return!1;let n=Mp(e.x,e.y);return n?(Pp(n.id),!0):!1}
function Mp(e,t){let n=Y.S.scale.drawn;for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,t-r.y)<=r.r+3)return r}for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&t>=r.label[1]&&t<=r.label[3])return r}return null}async function Pp(e){let{S:t,graph:n}=Y;if(yr(e)){if(t.scale.uiWrong)return dt();let a=t.scale.cById.get(e),r=yo().get(e);t.scale.expanded.add(e),t.scale.collapsed.delete(e),(!Bn(e).length||t.core?.scope==="focus"&&Bn(e).length<Math.min(a.count,2e3))&&await fT(a);let i=Bn(e),o=new Map;for(let s of i){let l=n.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),n.mergeNodeAttributes(s,{x:r.x,y:r.y}))}dt(),Y.animateTo(o,450),mo(),document.body.dataset.lastToggle=`expand:${e}`}else t.scale.
collapsed.add(e),t.scale.expanded.delete(e),dt(),document.body.dataset.lastToggle=`collapse:${e}`}async function fT(e){let{S:t,graph:n}=Y;ht("members",null,`Loading ${e.label}\u2026`);try{let a=await Y.api("/api/explore/clusters/members",{by:t.scale.ov.reqBy,seed:t.layout.seed??1,maxClusters:t.scale.maxClusters,cluster:e.id,max:2e3}),r=n.order<=5e3?n.nodes():[],i=await Y.api(`/api/explore/session/${t.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)t.scale.membership.set(c,e.id);t.scale.members.set(e.id,[...new Set([...t.scale.members.get(e.id)||[],...a.ids])]),Y.addItems([...i.nodes,...i.links]);let o=yo().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!n.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+
.5)/s);n.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),t.newNodes.delete(c)}),mo(),Y.toast(`${e.label}: loaded ${Ce(a.ids.length)} of ${Ce(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Y.toast("Loading cluster failed: "+a.message)}finally{ht("members",!1)}}function Vt(){let{S:e}=Y,t=e.scale?.canvas,n=Y.renderer();if(!t||!n)return;let a=ye("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(t.width!==Math.round(i*r)||t.height!==Math.round(o*r))&&(t.width=Math.round(i*r),t.height=Math.round(o*r),t.style.width=i+"px",t.style.height=o+"px");let s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;
let u={cameraState:n.getCamera().getState()},d=n.graphToViewport({x:0,y:0},u),f=n.graphToViewport({x:1,y:0},u),p=n.graphToViewport({x:0,y:1},u),g=[f.x-d.x,f.y-d.y,p.x-d.x,p.y-d.y,d.x,d.y],m=Math.hypot(g[0],g[1])||1,y=(w,C)=>[g[0]*w+g[2]*C+g[4],g[1]*w+g[3]*C+g[5]],v=e.style?.colors||{};if(l&&gT(s,g,r,m,v),!c)return;let b=yo(),x=e.scale.ov,T=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=v.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let w=0;for(let C of x.metaEdges){if(w++>4e3)break;let P=b.get(C.source),A=b.get(C.target);if(!P||!A||!(yr(C.source)||yr(C.target)))continue;let[D,R]=y(P.x,P.y),[I,O]=y(A.x,A.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(D,R),s.lineTo(I,O),s.stroke()}s.
globalAlpha=1}s.setTransform(r,0,0,r,0,0);let S=[],k=Math.max(1,...x.clusters.map(w=>w.count)),_=Math.max(.7,Math.min(2.2,Math.sqrt(1/n.getCamera().ratio)));x.clusters.forEach((w,C)=>{let P=b.get(w.id);if(!P)return;let A=go[C%go.length];if(yr(w.id)){let[D,R]=y(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(w.count/k))*_:Math.max(4,P.r*m);if(D<-I||R<-I||D>t.width/r+I||R>t.height/r+I)return;let O=T.size&&Bn(w.id).some(F=>T.has(F));s.beginPath(),s.arc(D,R,I,0,Math.PI*2),s.fillStyle=A,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=O?4:1.5,s.strokeStyle=O?v.select||"#ffd400":A,s.stroke(),e.scale.drawn.push({id:w.id,kind:"bubble",x:D,y:R,r:I}),S.push({x:D,y:R,rad:I,count:w.count,label:w.label,i:C,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,O],F)=>{let[z,G]=y(I,
O);F?s.lineTo(z,G):s.moveTo(z,G)}),s.closePath(),s.fillStyle=A,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=A,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let D=1/0,R=0;for(let[I,O]of P.hull){let[F,z]=y(I,O);z<D&&(D=z,R=F)}S.push({x:R,y:D-8,rad:0,count:w.count,label:w.label,i:C,kind:"hull",id:w.id})}}),s.textAlign="center",s.textBaseline="middle";let E=[];S.sort((w,C)=>C.count-w.count);for(let w of S){let C=Ce(w.count),P=w.label.length>28?w.label.slice(0,27)+"\u2026":w.label;if(w.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+w.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,w.x,w.y),w.rad<16)continue;s.font="12px system-ui, sans-serif";let A=s.measureText(P).width,D=[w.x-A/2-3,w.y+w.rad+3,w.x+A/2+3,w.y+w.rad+
19];if(E.some(R=>!(D[2]<R[0]||D[0]>R[2]||D[3]<R[1]||D[1]>R[3])))continue;E.push(D),s.fillStyle=v.text||"#e6e8ee",s.fillText(P,w.x,w.y+w.rad+11)}else{s.font="12px system-ui, sans-serif";let A=`${P} (${C})`,D=s.measureText(A).width,R=[w.x-D/2-4,w.y-9,w.x+D/2+4,w.y+9];if(E.some(I=>!(R[2]<I[0]||R[0]>I[2]||R[3]<I[1]||R[1]>I[3])))continue;E.push(R),s.fillStyle=v.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=go[w.i%go.length],s.fillText(A,w.x,w.y),e.scale.drawn.push({id:w.id,kind:"hull",label:R})}}}function gT(e,t,n,a,r){let i=Y.S.scale.bundle;i.path&&(e.setTransform(t[0]*n,t[1]*n,t[2]*n,t[3]*n,t[4]*n,t[5]*n),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=
.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(n,0,0,n,0,0))}var oc=null,Ap=null;function vo(e){let{S:t}=Y;if(t.scale.bundle.on=!!e,ye("#bundle-on")&&(ye("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){t.scale.bundle.paths=null,t.scale.bundle.path=null,Y.applyVisibility(),Vt();return}t.scale.bundle.dirty=!0,cc()}function lc(){let e=Y.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Ap),Ap=setTimeout(cc,350))}function cc(){let{S:e,graph:t}=Y,n=e.scale.bundle;if(!n.on)return;let a=Y.renderer();n.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=yo();for(let f of e.scale.ov.metaEdges){let p=d.get(f.source),g=d.get(f.target);if(p&&g&&r.push({id:f.id,x1:p.x,y1:p.y,x2:g.x,y2:g.y,w:f.count}),
r.length>=3e3)break}}else for(let d of n.eligible){if(!t.hasEdge(d))continue;let[f,p]=t.extremities(d);if(f===p)continue;let g=t.getNodeAttributes(f),m=t.getNodeAttributes(p);a.getNodeState(f).isHidden||a.getNodeState(p).isHidden||r.push({id:d,x1:g.x,y1:g.y,x2:m.x,y2:m.y})}let o=5e3,s=r.length,l=r.slice(0,o);oc||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++n.runId;n.running=!0,n.meta=i,ht("bundle",0,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();oc.onmessage=({data:d})=>{if(d.runId!==n.runId)return;if(d.type==="progress")return ht("bundle",d.progress,`Bundling ${Ce(l.length)} ${i?"cluster links":"links"}\u2026`);if(n.running=!1,ht("bundle",!1),d.type==="error"){Y.toast("Bundling failed: "+d.message);return}let f=new Map;for(let p=0;p<
d.ids.length;p++)f.set(d.ids[p],d.points.subarray(d.offsets[p],d.offsets[p+1]));n.paths=f,n.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},Ip(r.slice(o)),Y.setStatus("bundle",`${Ce(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Ce(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?Vt():Y.applyVisibility()},oc.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function Ip(e=[]){let t=Y.S.scale.bundle,n=new Path2D,a=new Path2D,r=Y.S.hlSets?.edges,i=!1;for(let[o,s]of t.paths){let l=r?.has(o)?(i=!0,a):n;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)n.moveTo(o.x1,o.y1),n.lineTo(o.x2,o.y2);t.path=n,t.hlPath=i?a:null}function uc(e){let{S:t}=Y;
if(!t.scale)return!1;let n=t.scale.bundle;if(n.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==n.key&&(n.key=a,n.dirty=!0),n.eligible=e,lc(),n.paths&&!n.meta&&Ip()}return ba(),Vt(),n.on&&!!n.paths&&!n.meta}function bo(){mo(),lc(),Vt()}async function ba(){let{S:e,graph:t}=Y,n=ye("#perf-badge");if(!n||!Y.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Y.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},ba()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=t.order,i=t.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;n.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Ce(r)}</b> / ${a?Ce(a.nodes):"?"} loaded (${o<
10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Ce(i)}</b> / ${a?Ce(a.links):"?"}${e.scale.active?` \xB7 overview ${Ce(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Ce(s)}`,Object.assign(n.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function ht(e,t,n){let{S:a}=Y,r=ye("#load-progress");if(!a.scale||!r)return;t===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:t,label:n??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector(
"span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function pT(e,t){let{S:n}=Y,a;try{a=await Y.api("/api/explore/cost",e)}catch{return!0}if(n.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||n.scale.skipConfirm)return!0;let i=ye("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return ye("#cost-text").innerHTML=a.op==="neighborhood"?`${mr(t)} would load about <b>${Ce(a.estNodes)}</b> nodes and <b>${Ce(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${mr(t)} on <b>${Ce(a.nodes)}</b> nodes / <b>${Ce(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,ye("#cost-basis").textContent=a.basis?`Es\
timate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Np(e,t,n){return wp(e,t,n)}function Fp(e,t){if(!e||!e.property||e.type&&e.type!==t.type)return!0;let n=t.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(n)===String(a);case"neq":return String(n)!==String(a);case"gt":return n!=null&&Number(n)>Number(a);case"gte":return n!=null&&Number(n)>=Number(a);case"lt":return n!=null&&Number(n)<Number(a);case"lte":return n!=null&&Number(n)<=Number(a);case"contains":return typeof n=="string"&&n.toLowerCase().includes(String(a).toLowerCase());case"exists":return n!=null&&n!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(n))}return!0}var L=e=>document.querySelector(e),de=async(e,t)=>{let n=await fetch(e,t===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error((await n.json().catch(()=>({}))).error||n.statusText);return n.json()},Ec=async(e,t,n)=>{let a=t==="GET"?{method:t}:{method:t,headers:{"content-type":"application/json"},body:JSON.stringify(n||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},be=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||be.get("theme")||"light",styleConfig:null,style:null,designer:{...xg,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...bl,...JSON.parse(localStorage.getItem("explore.la\
yout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hoveredEdge:null,projectionOpen:!1,projectionModel:null,projectionHover:null,projectionBrush:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(be.get("mode"))?be.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,
cluster:be.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:be.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},N=new ge({type:"directed",multi:!0,allowSelfLoops:!0}),ka=new ji(N,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function Qp(){let e=be.get("style"),t=e?null:localStorage.getItem("explore.style");h.styleConfig=t?JSON.parse(t):await de(e||"/explore/style-config.v1.json"),h.styleUrl=t?null:e||"/explore/style-conf\
ig.v1.json",Wn(h.styleConfig,!1)}function Wn(e,t=!0){h.style=Qh(e,{theme:h.theme}),h.style.symbols&&Pr.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),B&&!!h.style.symbols!==nm&&(B.kill(),B=null,Ac(),h.fieldLevel=0,xe(),gt()),h.styleConfig=e,t&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),L("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",L("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let n=h.style.colors;for(let[a,r]of Object.entries(n))document.documentElement.style.setProperty(`--${a}`,r);Pt(),B?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var em=(e,t)=>e.length>t?e.slice(0,t-1)+"\u2026":e;function at(e){if(!N.hasNode(e))return;let t=N.getNodeAttribute(e,"item"),n=h.style.nodeStyle(t),a=h.pinned.has(e),r=h.pm.enabled?h.pm.metrics[e]:null,i=r?.alert&&h.pm.alerts,o=r&&h.pm.size?n.size*Math.min(3,1+.35*Math.log2(1+r.degree)):n.size,s=[...n.badges||[],...i?["\u26A0"]:[]];t.type==="Entity"&&!n.symbol&&t.properties?.recordCount>1&&s.push(`\xD7${t.properties.recordCount}`);let l=n.symbol?Pr.get(n.symbol):null,c=wl(h.designer?.labelTemplate||"\
{label}",t)||Fn(t),u=em(c,n.labelMaxLength||28),d=Tg(h.designer,t.type),f=(h.style.symbols?Vh(t,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),p=d?.fontSize||n.fontSize||13,g=tt({x:0,y:0,label:f,name:f,type:t.type,fontSize:p},p);N.mergeNodeAttributes(e,{size:Math.max(l?o*1.45:o,Math.max(g.w,g.h)/2),color:d?.color||n.color,shape:d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:n.symbol&&!l?n.symbol.key:null,symId:n.symbol?n.symbol.key:null,label:f,nodeType:t.type||"",labelSize:p,borderColor:a?h.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":n.borderWidth>0&&n.borderColor?n.borderColor:n.color,opacity:0,labelShow:n.labelVisible,streamDegree:r?r.degree:null,streamAlert:i?r.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color||h.enc.opacity||
h.enc.border)&&Ql(e)}function yT(){return Vf(h.layout.routing||"auto",h.layout.kind,h.layout.orientation)}function vT(e,t){let n=t.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return em(Number.isFinite(a)&&a>1?`${n} \xD7${a}`:n,22)}function Mr(e){if(!N.hasEdge(e))return;let t=N.getEdgeAttribute(e,"item"),n=h.style.linkStyle(t),a=kg(h.designer,t.type);N.mergeEdgeAttributes(e,{size:n.width,color:a?.color||n.color,head:n.arrow==="to"||n.arrow==="both"?"arrow":"none",tail:n.arrow==="both"?"arrow":"none",dashed:n.dash==="dashed"||n.dash==="dotted",label:vT(t,n),path:yT(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),
h.enc?.edge&&ec(e)}function Pt(){h.style&&(N.forEachNode(at),N.forEachEdge(Mr),B?.refresh(),Fo(),Do(),h.map.dirty=!0)}function Ro(e,t){let n=e.name,a=t[0].toUpperCase()+t.slice(1),r=n==="step"?[["path_step_",`path_${t}_`],["STEP_",t==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${t}_`]]:[["path_stepCurved_",`path_${t}_`],["STEPC_",t==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${t}_`]],i=o=>r.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:t,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var bT=Ro(Pi({orientation:"vertical"}),"stepDown"),xT=Ro(Pi({orientation:"horizontal"}),"stepSide"),ST=Ro(zs({orientation:"vertical"}),"stepCu\
rvedDown"),TT=Ro(zs({orientation:"horizontal"}),"stepCurvedSide");function tm(e,t){let n=t?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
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
`,uniforms:[],attributes:[]}}var kT=tm("slopeDown",!0),wT=tm("slopeSide",!1),B=null,nm=!1,zp="rgba(0,0,0,0)",dc=null,hc=new Set,Pr=new Hi({onReady:e=>{hc.add(e),!dc&&(dc=requestAnimationFrame(()=>{dc=null;let t=new Set(hc);hc.clear(),N.forEachNode((n,a)=>{a.symKey&&t.has(a.symKey)&&at(n)}),B?.refresh(),Do(),h.presenting&&Pc(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),am=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function Ac(){let e=()=>h.style.colors,t=nm=!!h.style?.symbols,n=()=>ll(h.layout.routing||"auto",h.layout.kind),a=(i,o,s)=>n()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:i.color;B=new hh(N,L("#canvas"),{primitives:{nodes:{shapes:[Kt(),mh({cornerRadius:.15}),vh(),yh()],layers:[Eh({borders:[{size:2,color:{attribute:"borderCol\
or",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...t?[Fh({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[Fa(),za(),xh(),Pi(),bT,xT,ST,TT,kT,wT],extremities:[Sh()],layers:[bh({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,o)=>(i.size||6)*h.sizeScale*(h.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:
1),color:(i,o,s)=>i.symbol?zp:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,o,s)=>o.isSelected?e().select:i.symbol?zp:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...t?{image:(i,o,s)=>i.symbol?s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:Math.max(11,i.labelPlanSize||i.labelSize||14),labelColor:(i,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:i=>eg(i.labelPlanPosition||"right"),labelVisibility:(i,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHovered||o.isSelected||o.isHighlighted?
"topNodes":"nodes",backdropVisibility:(i,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,o)=>(i.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(i,o,s)=>i.dashed&&!o.isPath?"rgba(0,0,0,0)":a(i,o,s),head:(i,o)=>n()?"none":i.head||"none",tail:(i,o)=>n()?"none":i.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:i=>Math.max(11,i.labelPlanSize||i.labelSize||11),labelVisibility:(i,o)=>o.isHighlighted||o.isPath?"visible":i.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelB\
ackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:N.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),t&&B.getCamera().on("updated",i=>{let o=jh(h.style.symbols,i.ratio);o!==(h.fieldLevel||0)&&(h.fieldLevel=
o,N.forEachNode(at))});{let i=null;B.getCamera().on("updated",()=>{N.size<=5e3||N.size>5e4||(B.getSetting("enableEdgeEvents")&&B.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>B.setSetting("enableEdgeEvents",!0),250))})}B.getCamera().on("updated",Ve),B.on("enterNode",({node:i})=>{h.hovered=i,Up(i),Ve()}),B.on("leaveNode",()=>{h.hovered=null,Hp(),Ve()}),B.on("enterEdge",({edge:i})=>{h.hoveredEdge=i,Up(i),Ve()}),B.on("leaveEdge",()=>{h.hoveredEdge=null,Hp(),Ve()}),B.on("clickNode",({node:i,event:o})=>{It(i,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey),h.layout.kind==="hyperbolic"&&!h.hyperDragged&&Em(i),h.hyperDragged=!1}),B.on("doubleClickNode",({node:i,event:o})=>{o?.preventSigmaDefault?.(),To([i])}),B.on("clickStage",({event:i})=>{h.scale&&sc(i)||Un()});
let r=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let o=L("main").getBoundingClientRect();return[i.original.clientX-o.left,i.original.clientY-o.top]};B.on("rightClickNode",({node:i,event:o})=>{let[s,l]=r(o);ac(i,s,l)}),B.on("rightClickEdge",({edge:i,event:o})=>{let[s,l]=r(o);rc(i,s,l)}),B.on("rightClickStage",({event:i})=>{let[o,s]=r(i);ic(o,s)}),B.on("nodeDragStart",({node:i})=>{MT(i),h.layout.kind==="hyperbolic"&&(h.hyperDrag={id:i,start:km()})}),B.on("nodeDrag",({node:i})=>{h.layout.kind==="hyperbolic"&&h.hyperDrag?.id===i&&Vp(i),Ve()}),B.on("nodeDragEnd",({node:i,allDraggedNodes:o})=>{if(h.layout.kind==="hyperbolic")h.hyperDrag&&Vp(i),h.hyperDragged=!0,h.hyperDrag=null;else if(JT(o),L("#pin-on-drag").checked)for(let s of o)_r(s,!0);h.scale&&bo(),Ve()}),h.scale&&po.rendererChanged()}
function gt(){B.setNodesState(N.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),B.setEdgesState(N.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,t=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)N.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)N.hasEdge(a)&&(t.add(a),B.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!N.hasNode(a))continue;let r=Js(N,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>t.add(i))}e.size&&B.setNodesState([...e],{isHighlighted:!0}),t.size&&B.setEdgesState([...t],{isHighlighted:!0});let n=[...h.selected].filter(a=>N.hasNode(a));n.length&&B.setNodesState(n,{isSelected:!0}),h.hlSets={nodes:e,edges:t},h.map.hlDirty=!0,BT(),OT(),h.core&&va(),Ve()}function It(e,t=!1){t||h.selected.clear(),h.selected.has(e)&&t?h.selected.delete(e):h.selected.
add(e),h.pathIds=null,gt()}function rm(e,t=!1){t||h.selected.clear();for(let n of e)N.hasNode(n)&&h.selected.add(n);h.pathIds=null,gt()}function Un(){h.selected.clear(),h.pathIds=null,gt()}function im(){if(N.order>2e4)return te("Select all is capped at 20,000 visible nodes");h.selected=new Set(N.filterNodes(e=>!B.getNodeState(e).isHidden)),gt()}function Lo(e){let t=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(t)?null:t}function _T(e){let t=N.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(t.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let n=t.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?n:!n&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(n=>ET(n,t))||!wg(
h.designer,t,e)||h.nbSet&&!h.nbSet.has(e))return!0;for(let n of h.collapsed.values())if(n.has(e))return!0;if(h.timeCut!=null){let n=Lo(t);if(n!=null&&n>h.timeCut)return!0}return!1}var ET=Fp;function AT(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let t=new Set(e.ids.filter(a=>N.hasNode(a))),n=[...t];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of n)N.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;t.has(d)||(t.add(d),r.push(d))});n=r}h.nbSet=t}function xe(){AT();let e=[],t=[];N.forEachNode(r=>(_T(r)?e:t).push(r)),e.length&&B.setNodesState(e,{isHidden:!0}),t.length&&B.setNodesState(t,{isHidden:!1});let n=[],a=[];if(N.forEachEdge((r,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(Lo(l)??0)>h.timeCut||B.
getNodeState(o).isHidden||B.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(r)||!h.er.possible&&l.type==="POSSIBLY_SAME"?n:a).push(r)}),n.length&&B.setEdgesState(n,{isHidden:!0}),a.length&&B.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let r=new Map;for(let o of a){let[s,l]=N.extremities(o);r.set(s,1),r.set(l,1)}let i=N.filterNodes(o=>!B.getNodeState(o).isHidden&&!r.has(o)&&!h.selected.has(o));i.length&&B.setNodesState(i,{isHidden:!0})}for(let r of h.selected)B.getNodeState(r)?.isHidden&&!h.scale?.hidden.has(r)&&h.selected.delete(r);h.scale&&(h.scale.visCount=t.length-(h.hideIsolated,0),uc(a)&&B.setEdgesState(a,{isHidden:!0})),Do(),Rc(),h.map.dirty=!0,h.core&&(tc(),gr()),h.projectionOpen&&Nn(hn())}function om(e){h.undo.push({kind:"\
filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),xe()}var fc=null;function Do(){fc||(fc=requestAnimationFrame(()=>{fc=null;let e=new Map,t=new Set;N.forEachNode((a,r)=>{t.add(r.type),(!B?.getNodeState(a).isHidden||h.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(B?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)t.has(a)&&e.set(a,e.get(a)||0);let n=h.style.legend(new Map([...e].map(([a,r])=>[a,h.hiddenTypes.has(a)?1:r])));L("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",L("#legend").innerHTML=n.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${Q(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?
`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Q(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var Q=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),br=null;function CT(){return br||(br=new Worker("/explore/layout.worker.js",{type:"module"}),br.onmessage=LT,br)}var bc=0,xa=null,RT=0,sm=[];function LT({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==bc||!xa)return;if(!e.done&&xa.length>3e3){let n=performance.now();if(n-(h.lastStreamApply||0)<750)return;h.lastStreamApply=n}let t=new Map;if(xa.forEach((n,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(
i)&&N.hasNode(n)&&!h.pinned.has(n)&&t.set(n,{x:r,y:i})}),cm(t,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),Sa("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(ht("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:xa.length},setTimeout(()=>bo(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done){h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,xa=null,sm.splice(0).forEach(i=>i());let a=h.lastLayoutFull&&h.map.mode!=="map",r=h.layout.animate?(h.layout.durationMs||400)+40:20;setTimeout(()=>{a&&h.layout.kind==="hyperbolic"?_m():a&&h.layout.kind==="embedding"?ZT():a&&No(N.filterNodes(
i=>!B.getNodeState(i).isHidden),!1),h.routeScale=null,Fo()},r)}}function Ue({full:e=!1}={}){if(!cr(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let t=N.filterNodes(d=>!B.getNodeState(d).isHidden);if(!t.length)return;let n=new Set(t),a=!e&&h.layout.incremental,r=a?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||r==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=r==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=t.map(d=>{let f=N.getNodeAttributes(d),p=f.item,g={id:d,type:f.type,label:f.label,...i?{properties:p.properties}:
{}};if(r==="timeline"){let m=h.layout.timeProperty?p.properties?.[h.layout.timeProperty]:p.eventTime??p.properties?.date??p.properties?.time??p.updatedAt,y=typeof m=="number"?m<1e11?m*1e3:m:Date.parse(m);Number.isFinite(y)&&(g.time=y)}else if(r==="geo"){let m=Ll(p);m&&(g.geo={lat:m.lat,lon:m.lon})}else if(o){let m=o.get(d);m!=null&&(g.group=m)}return g});if(!a&&t.length>5e3){let d=Np(r,t.length,0);Sa("layout",`${r} on ${t.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];N.forEachEdge((d,f,p,g)=>{n.has(p)&&n.has(g)&&l.push([p,g])});let c={};for(let d of t){let f=N.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;h.lastLayoutFull=!a,xa=t,bc++,RT=performance.now(),CT().
postMessage({type:"run",runId:bc,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var gc=null;function lm(){if(!cr(h.map.mode).run){h.metrics.layoutDeferred=!0;return}gc||(gc=setTimeout(()=>{gc=null,Ue({full:!1})},120))}var Mt=null;function cm(e,t){if(!h.layout.animate||h.metrics.degraded||t<=0){for(let[a,r]of e)N.hasNode(a)&&N.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let n=new Map;for(let a of e.keys()){let r=N.getNodeAttributes(a);n.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.
isFinite(r.y)?r.y:e.get(a).y})}Mt={from:n,target:e,t0:performance.now(),d:t}}function DT(e){if(!Mt)return;let t=Math.min(1,(e-Mt.t0)/Mt.d),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(let[a,r]of Mt.target){if(!N.hasNode(a)||h.pinned.has(a))continue;let i=Mt.from.get(a);N.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*n,y:i.y+(r.y-i.y)*n,placed:!0})}t>=1&&(Mt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function MT(e){Mt&&Mt.target.delete(e)}function um(e){let t=[],n=[];N.forEachNode((p,g)=>{Number.isFinite(g.x)&&g.placed!==!1&&(t.push(g.x),n.push(g.y))});let a=t.length;t.sort((p,g)=>p-g),n.sort((p,g)=>p-g);let r=(p,g)=>p[Math.min(p.length-1,Math.floor(g*p.length))],i=r(t,.02),o=r(t,.98),s=r(n,.02),l=r(n,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;
for(let p of e){if(!N.hasNode(p))continue;let g=0,m=0,y=0;N.forEachNeighbor(p,(b,x)=>{Number.isFinite(x.x)&&x.placed!==!1&&(g+=x.x,m+=x.y,y++)});let v=Math.random()*Math.PI*2;y?N.mergeNodeAttributes(p,{x:g/y+Math.cos(v)*f,y:m/y+Math.sin(v)*f,placed:!0}):N.mergeNodeAttributes(p,{x:c+Math.cos(v)*(d+f*3),y:u+Math.sin(v)*(d+f*3),placed:!0})}}function _r(e,t){t?h.pinned.add(e):h.pinned.delete(e),at(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(n=>N.hasNode(n)).map(n=>[n,[N.getNodeAttribute(n,"x"),N.getNodeAttribute(n,"y")]]))))}var xr=null;async function PT({focus:e=h.core?.scope==="focus"}={}){h.scale&&ht("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let t=performance.now(),{sessionId:n,snapshot:a}=await de("/api\
/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&ht("snapshot",!1));h.metrics.fetchMs=performance.now()-t,h.sessionId=n,Cc(a),xr?.close(),xr=new EventSource(`/api/explore/session/${n}/events`),xr.addEventListener("delta",r=>h.queue.push(JSON.parse(r.data))),xr.onopen=()=>Sa("live","live"),xr.onerror=()=>Sa("live","reconnecting\u2026")}function Cc(e){let t=JSON.parse(localStorage.getItem("explore.pins")||"{}"),n=new Map(Object.entries(t).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&B,r=h.metrics.phases={t0:performance.now()};a&&(B.kill(),B=null),ka.loadSnapshot(e,n),r.store=performance.now()-r.t0,h.sizeScale=am(N.order),a&&Ac(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(t))N.hasNode(l)&&h.pinned.add(l);let i=N.filterNodes((l,c)=>!c.placed);
h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>N.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),Pt(),r.style=performance.now()-r.t0,xe(),r.visibility=performance.now()-r.t0,cr(h.map.mode,{view:be.get("view"),present:be.get("present")==="1"}).run?Ue({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,gm()}async function IT(){let e=await de(`/api/explore/session/${h.sessionId}/resync`,{});Cc(e),te("Resynced after a delta gap")}function NT(){if(!h.queue.length)return;let e=h.queue.splice(0),t=performance.now();for(let r of e){if(ka.applyDelta(r).resync){h.queue.length=0,IT();return}h.lag=r.lag||h.lag}let n=[...h.newNodes].filter(r=>N.hasNode(r)&&!N.getNodeAttribute(r,"p\
laced"));um(n);for(let r of h.dirtyStyle)N.hasNode(r)?at(r):N.hasEdge(r)&&Mr(r);for(let r of n)at(r);h.dirtyStyle.clear(),h.er.enabled&&sk(e),n.length?(xe(),lm()):Rc(),h.selected.size&&gt(),Ve();let a=performance.now()-t;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),gm()}function Mo(e){let t=e.trim().toLowerCase();if(!t)return[];let n=N.filterNodes((a,r)=>!B.getNodeState(a).isHidden&&[a,Fn(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(t)));return h.selected=new Set(n),h.pathIds=null,gt(),n.length&&So(n[0]),L("#search-info").textContent=n.length?`${n.length} in view`:'no match in view \u2014 try "graph"',n}function So(e){let t=B.getNodeDisplayData(e);t&&B.getCamera().
animate({x:t.x,y:t.y,ratio:Math.min(B.getCamera().ratio,.35)},{duration:500})}async function xc(e){let t=await de(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Er(t.items),L("#search-info").textContent=`${t.items.length} from graph${t.truncated?" (more\u2026)":""}`,setTimeout(()=>Mo(e),50)}function Er(e){ka.addItems(e);let t=[...h.newNodes].filter(n=>N.hasNode(n)&&!N.getNodeAttribute(n,"placed"));um(t),t.forEach(at),N.forEachEdge((n,a)=>{a.size==null&&Mr(n)}),xe(),t.length&&lm(),Ve()}var Tr=null;async function To(e,t=0){if(!t)return nt(e,{hops:1});for(let n of e)h.collapsed.has(n)&&h.collapsed.delete(n);xe();try{let n=await de(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(L("#expand-limit").value)||50,cursor:t});Er(n.items),Tr=n.truncated?{ids:e,cursor:n.
nextCursor}:null,L("#more").hidden=!Tr,te(`Expanded: ${n.items.filter(a=>a.kind==="node").length-e.length} neighbours${n.truncated?" (more available)":""}${n.warnings?.length?" \u2014 "+n.warnings.map(a=>a.message).join("; "):""}`)}catch(n){te("Expand failed: "+n.message)}}function dm(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([t,n])=>[t,new Set(n)]))});for(let t of e){let n=new Set;N.forEachNeighbor(t,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let r=!0;N.forEachNeighbor(a,i=>{i!==t&&!B.getNodeState(i).isHidden&&!n.has(i)&&(r=!1)}),r&&n.add(a)}),h.collapsed.set(t,n)}xe()}async function hm(){if(h.core)return Gn();let e=[...h.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let t=await de(`/api/explore/\
session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:L("#path-directed").checked});if(!t.found){h.pathIds=null,te(t.message||"No path");return}Er(t.items),h.pathIds={nodeIds:t.nodeIds,linkIds:t.linkIds},h.selected.clear(),gt(),te(`Path: ${t.linkIds.length} hops${t.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var kr=null,fm=null;function gm(){let e=1/0,t=-1/0;for(let n of ka.items.values()){let a=Lo(n);a!=null&&(a<e&&(e=a),a>t&&(t=a))}e!==1/0&&(kr=e,fm=t,h.live&&(L("#time").value=1e3,L("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,xe())))}function Sc(){let e=Number(L("#time").value);h.live=e>=1e3,L("#live").checked=h.live,h.timeCut=h.live||kr==null?null:kr+(fm-kr)*(e/1e3),L("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),
xe(),$m()}function ko(){let e=[];return N.forEachNode((t,n)=>{B.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e.sort((t,n)=>t.type.localeCompare(n.type)||t.label.localeCompare(n.label)||t.id.localeCompare(n.id))}function Ar(e){h.linkedView=e;let t=L("#linked-view");if(!t)return;if(!e){t.hidden=!0,t.innerHTML="";return}let n=Ag(ko(),[...h.selected]);t.hidden=!1,e==="table"?t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${n.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${Q(a.id)}"><td><button type="button" data-id="${Q(a.id)}">${Q(a.label)}</button></td><td>${Q(a.type)}</td></tr>`).join("")}</tbody></table>`:(t.innerHTML=vm(),bm(t));for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>It(a.dataset.
id)}function pm(){let e=[];return N.forEachEdge((t,n,a,r)=>{B.getEdgeState(t).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden||e.push({source:a,target:r,type:n.item?.type||n.edgeType||""})}),e}function mm(e,t){return h.treeOpen||(h.treeOpen=new Map),h.treeOpen.has(e)?h.treeOpen.get(e):t}function FT(){let e=new Map(ko().map(n=>[n.id,[]])),t=new Map(ko().map(n=>[n.id,n]));for(let n of pm())!e.has(n.source)||!e.has(n.target)||n.source===n.target||(e.get(n.source).push({id:n.target,label:t.get(n.target).label,type:t.get(n.target).type,rel:n.type||""}),e.get(n.target).push({id:n.source,label:t.get(n.source).label,type:t.get(n.source).type,rel:n.type||""}));for(let n of e.values())n.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function ym(e,t,n,a){
let r=Rg(n,e.id,t),i=`${Q(e.label)}${e.rel?` <span class="muted">${Q(e.rel)}</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(r.alreadyShown||!r.children.length)return`<li class="${o}"><button type="button" data-id="${Q(e.id)}">${i}</button></li>`;let s=`branch:${[...t,e.id].join("/")}`,l=mm(s,!1)||a.has(e.id),c=l?r.children.map(u=>ym(u,[...t,e.id],n,a)).join(""):"";return`<li class="${o}"><details data-tree="${Q(s)}"${l?" open":""}><summary><button type="button" data-id="${Q(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function vm(){let e=Dg(Lg(ko(),pm()),[...h.selected]),t=FT(),n=new Set(h.selected);return e.map(a=>{let r=`type:${a.type}`,i=mm(r,!0)||a.nodes.some(o=>n.has(o.id)||o.children.some(s=>n.has(
s.id)));return`<details data-tree="${Q(r)}"${i?" open":""}><summary>${Q(a.type)} (${a.nodes.length})</summary><ul>${a.nodes.map(o=>ym({...o,rel:""},[],t,n)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function Po(){let e=Cg({linkedView:"tree",designerTree:!0});e.linked&&Ar("tree");let t=L("#designer-side");!e.designer&&t&&!t.hidden&&L("#designer-side-title")?.textContent==="Tree"&&(t.hidden=!0,document.body.classList.remove("designer-open")),L("#linked-view")?.scrollIntoView({block:"nearest"})}function bm(e){for(let t of e.querySelectorAll("details[data-tree]"))t.addEventListener("toggle",()=>{if(h.treeOpen||(h.treeOpen=new Map),h.treeOpen.set(t.dataset.tree,t.open),t.open&&t.dataset.tree.startsWith("branch:")&&!t.querySelector(":scope > ul")){let n=t.
closest("#linked-view, #designer-side-body");if(h.linkedView==="tree")Ar("tree");else if(n){n.innerHTML=vm(),bm(n);for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>It(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function zT(){let e=[];return N.forEachNode((t,n)=>{B.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||"",color:n.color})}),e}function GT(){let e=[];return N.forEachEdge((t,n,a,r)=>{B.getEdgeState(t).isHidden||B.getNodeState(a).isHidden||B.getNodeState(r).isHidden||e.push({source:a,target:r})}),e}function hn(){return{S:h,graph:N,get renderer(){return B},select:It,selectNodes:rm,clearSelection:Un,visibleProjectionNodes:zT,visibleProjectionLinks:GT,renderProjectionView:()=>Nn(hn()),setProjectionOpen:e=>Tl(
hn(),e)}}function OT(){h.linkedView&&Ar(h.linkedView),h.projectionOpen&&Nn(hn());let e=L("#designer-side"),t=L("#designer-side-title")?.textContent;e&&!e.hidden&&t==="Table"&&kc("table"),e&&!e.hidden&&t==="Tree"&&Po()}function BT(){queueMicrotask(zm);let e=[...h.selected][0];if(!e||!N.hasNode(e)){L("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let t=N.getNodeAttribute(e,"item"),n=Mg({id:e,type:t.type,label:Fn(t),properties:t.properties});L("#details").innerHTML=`<h3>${Q(Fn(t))}</h3><p class="muted">${Q(t.type)} \xB7 v${t.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${n.map(a=>`<tr><th>${Q(a.name)}</th><td>${Q(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${t.sources.map(a=>Q(a.sourceId)).join(", ")}<br>degree ${N.degree(e)}</p>${h.core?nc(e):""}`}var Gp={};function Sa(e,t){Gp[e]=t,L("#status").textContent=Object.entries(Gp).map(([n,a])=>`${n}: ${a}`).join("  \xB7  ")}function Rc(){let e=N.filterNodes(n=>!B.getNodeState(n).isHidden).length;L("#counts").textContent=`${e.toLocaleString()} / ${N.order.toLocaleString()} nodes \xB7 ${N.size.toLocaleString()} links`;let t=e>(h.style?.settings.autoClusterAbove||15e3);L("#banner").hidden=!t,t&&(L("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Op;function te(e){let t=L(
"#toast");t.textContent=e,t.hidden=!1,clearTimeout(Op),Op=setTimeout(()=>t.hidden=!0,3500)}var Bp=performance.now(),pc=0,mc=0,Wp=performance.now(),$p=0;function xm(e){let t=e-Bp;if(Bp=e,h.metrics.frameMs.push(t),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),t>200?(h.metrics.degraded=!0,$p=e+2e3):e>$p&&(h.metrics.degraded=!1),pc+=t,mc++,e-Wp>500){h.metrics.fps=Math.round(1e3/(pc/mc)),pc=0,mc=0,Wp=e;let n=Object.entries(h.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");L("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${n?" \xB7 "+n:""}`}NT(),DT(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?pn():h.map.hlDirty&&Gm()),requestAnimationFrame(
xm)}function Sm(e){h.map.view&&(h.map.view.colors=_o[e]||_o.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,Tt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),Wn(h.styleConfig,!1),L("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Sr(){localStorage.setItem("explore.designer",JSON.stringify(h.designer))}function WT(){let e=new Set,t=new Set;return N.forEachNode((n,a)=>{a.item?.type&&e.add(a.item.type)}),N.forEachEdge((n,a)=>{a.item?.type&&t.add(a.item.type)}),{nodes:[...e].sort(),edges:[...t].sort()}}function Tc(){let e=WT(),t=L("#dz-node-type"),n=L("#dz-edge-type"),a=L("#dz-filter-type"),r=L("#dz-tag-filter");if(!t)return;t.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),n.innerHTML=
e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===h.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(h.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===h.designer.tagFilter?"selected":""}>${o}</option>`).join(""),L("#dz-label").value=h.designer.labelTemplate||"{label}",L("#dz-tooltip").value=h.designer.tooltipTemplate||"{label} \xB7 {type}"}function Up(e){let t=L("#designer-tip");if(!t||!e)return;let n=N.hasNode(e)?N.getNodeAttribute(e,"item"):N.hasEdge(e)?N.getEdgeAttribute(e,"item"):null,a=wl(h.designer.tooltipTemplate||"{label} \xB7 {type}",n);if(!a){t.hidden=!0;return}t.hidden=!1,t.textContent=a;let r=document.
querySelector("main").getBoundingClientRect(),i=N.hasNode(e)?B.getNodeDisplayData(e):null,o=i?B.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};t.style.left=`${Math.max(8,o.x+12)}px`,t.style.top=`${Math.max(8,o.y+12)}px`}function Hp(){let e=L("#designer-tip");e&&(e.hidden=!0)}function kc(e){let t=L("#designer-side"),n=L("#designer-side-body");if(!t||!n)return;document.body.classList.add("designer-open"),t.hidden=!1,L("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=N.filterNodes(r=>!B.getNodeState(r).isHidden);if(e==="table")n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${h.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${N.getNodeAttribute(r,"label")}</button></td><td>${N.
getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Po();return}else{let r=Eg(a.map(o=>N.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));n.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of n.querySelectorAll("button[data-id]"))r.onclick=()=>It(r.dataset.id);B?.resize?.(),Ve()}function $T(){if(!L("#designer-section"))return;Tc(),L("#dz-apply-template").onclick=()=>{let t=L("#dz-node-type").value;t&&(h.designer.templates[t]={shape:L("#dz-shape").value,fontSize:Number(L("#dz-font").value)||13,color:L("#dz-color").value});let n=L("#dz-edge-type").value;n&&(h.designer.edgeTemplates[n]={color:L(
"#dz-edge-color").value}),h.designer.labelTemplate=L("#dz-label").value||"{label}",h.designer.tooltipTemplate=L("#dz-tooltip").value||"{label} \xB7 {type}",Sr(),Pt(),xe()},L("#dz-filter-type").onchange=t=>{h.designer.filterType=t.target.value,Sr(),xe()};let e=()=>{h.designer.filterProperty=L("#dz-filter-prop").value.trim(),h.designer.filterValue=L("#dz-filter-value").value.trim(),Sr(),xe()};L("#dz-filter-prop").onchange=e,L("#dz-filter-value").onchange=e,L("#dz-search").oninput=t=>{let n=t.target.value.trim().toLowerCase();h.designer.filterProperty=n?"label":"",h.designer.filterValue=n,xe(),n&&Mo(n)},L("#dz-tag-add").onclick=()=>{for(let t of h.selected)h.designer.tags=_g(h.designer.tags,t,L("#dz-tag").value);Sr(),Tc(),xe()},L("#dz-tag-filter").onchange=t=>{h.designer.tagFilter=t.target.value,
Sr(),xe()},L("#dz-chart").onclick=()=>kc("chart"),L("#dz-tree").onclick=()=>Po(),L("#dz-table").onclick=()=>{let t=document.querySelector('#x-drawer .dtabs button[data-d="table"]');t?t.click():kc("table")}}function UT(){L("#layout-kind").innerHTML=dg.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),L("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,Dt(),Pt(),Ue({full:!0})},L("#relayout").onclick=()=>Ue({full:!0}),L("#view-tree").onclick=()=>{h.linkedView==="tree"?Ar(""):Po()},L("#view-table").onclick=()=>Ar(h.linkedView==="table"?"":"table"),yg(hn());for(let e of["incremental","animate"])L("#"+e).checked=!!h.layout[e],L("#"+e).onchange=t=>{h.layout[e]=t.target.checked,Dt()};L("#layout-seed").value=h.layout.
seed??1234,L("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,Dt(),Ue({full:!0}),h.projectionOpen&&Nn(hn())},L("#layout-time").value=h.layout.timeProperty||"",L("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,Dt(),h.layout.kind==="timeline"&&Ue({full:!0})},L("#layout-group").value=h.layout.groupBy||"",L("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,Dt(),h.layout.kind==="community"&&Ue({full:!0})},L("#spacing").value=h.layout.spacing,L("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),Dt()},L("#orientation").value=h.layout.orientation,L("#orientation").onchange=e=>{h.layout.orientation=e.target.value,Dt(),Pt(),h.layout.kind==="hierarchy"&&Ue({full:!0})},L("#edge-routing")&&(L("#edge-routing").value=
h.layout.routing||"auto",L("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,Dt(),Pt()}),L("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],Dt(),te(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Ue({full:!0})},L("#theme").onclick=()=>Sm(h.theme==="dark"?"light":"dark"),L("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?xc:Mo)(e.target.value),e.key==="Escape"&&(e.target.value="",Un())},L("#search-graph").onclick=()=>xc(L("#search").value),L("#pin").onclick=()=>{for(let e of h.selected)_r(e,!0);te(`Pinned ${h.selected.size}`)},L("#unpin").onclick=()=>{for(let e of h.selected)_r(e,!1)},L("#expand").onclick=()=>h.selected.size&&To([...h.selected]),L("#more").onclick=()=>Tr&&To(Tr.ids,Tr.cursor),
L("#collapse").onclick=()=>h.selected.size&&dm([...h.selected]),L("#path").onclick=hm,L("#undo").onclick=jp,L("#legend").onclick=e=>{let t=e.target.closest(".legend-item");t&&(e.preventDefault(),om(t.dataset.type))},L("#time").oninput=Sc,L("#live").onchange=e=>{h.live=e.target.checked,h.live&&(L("#time").value=1e3,Sc()),ft()},L("#style-edit").onclick=()=>{L("#style-dialog").showModal(),L("#style-json").value=JSON.stringify(h.styleConfig,null,2)},L("#style-apply").onclick=e=>{e.preventDefault();let t;try{t=JSON.parse(L("#style-json").value)}catch(n){L("#style-warnings").textContent="Not valid JSON: "+n.message;return}Wn(t)},L("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await Qp(),L("#style-json").value=JSON.stringify(h.styleConfig,null,2)},L(
"#style-download").onclick=e=>{e.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),t.download=`style-config.v${h.styleConfig.version}.json`,t.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&Un(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),im()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),jp()),e.key==="/"&&(e.preventDefault(),L("#search").focus()))})}function Dt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function jp(){let e=h.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Cm(),Dt(),Pt(),Ue({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,
xe()),e.kind==="collapse"&&(h.collapsed=e.collapsed,xe()),e.kind==="hidden"&&(h.manualHidden=e.hidden,xe()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,xe())}function Io({positions:e=!1}={}){let t=B.getCamera().getState(),n={version:1,layout:{...h.layout},positions:e?Object.fromEntries(N.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+N.getNodeAttribute(a,"x").toFixed(3),+N.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.request.scopeKind}])):null,style:h.
styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:t.x,y:t.y,ratio:t.ratio,angle:t.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(L("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:Yg(Go(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(n.presenter=h.currentView.state.presenter),n}function HT(e=15e3){return new Promise(t=>{let n=setTimeout(t,e);sm.push(()=>{clearTimeout(n),t()})})}var Tm=e=>new Promise(t=>setTimeout(t,e));function No(e,t=!0){B.refresh();let n=e.map(l=>B.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!n.length)return t?B.getCamera().reset({duration:400}):B.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});
let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of n)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return t?B.getCamera().animate(s,{duration:450}):B.getCamera().setState(s)}var yc=null;function jT(){let e=B.framedGraphToViewport({x:0,y:0}),t=B.framedGraphToViewport({x:1,y:0}),n=B.framedGraphToViewport({x:0,y:1});return{sx:t.x-e.x||1,sy:n.y-e.y||1}}function VT(e,t,n,a){let r=e.map(s=>B.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(r.length<2)return r;let i=Pn(t,r[1]||r[0]),o=Pn(n,r[r.length-2]||r[r.length-1]);if(r[0]={...r[0],x:i.x,y:i.y,side:i.side},r[r.length-1]={...r[r.length-1],x:o.x,y:o.y,side:o.side},r.length>2&&h.layout.kind!=="circular"){Math.abs(r[1].x-r[0].x)<Math.abs(
r[1].y-r[0].y)?r[1]={...r[1],x:r[0].x}:r[1]={...r[1],y:r[0].y};let s=r.length;Math.abs(r[s-2].x-r[s-1].x)<Math.abs(r[s-2].y-r[s-1].y)?r[s-2]={...r[s-2],x:r[s-1].x}:r[s-2]={...r[s-2],y:r[s-1].y}}return r}function Fo(){if(!B||!h.style||h.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],t=[],n=[],a=[];(h.layout.kind==="embedding"||!h.routeScale)&&(h.routeScale=jT());let r=h.routeScale,i=h.layout.kind==="embedding"?Lc():1;N.forEachNode((g,m)=>{if(B.getNodeState(g).isHidden)return;let y=B.getNodeDisplayData(g);if(!y)return;let v=B.framedGraphToViewport({x:y.x,y:y.y}),b=m.labelSize||13,x={id:g,x:v.x,y:v.y,r:y.size||m.size||6,label:m.label,name:m.label,type:m.nodeType||m.item?.type||"",fontSize:b,priority:(h.
selected.has(g)?1e3:0)+(h.hovered===g?800:0)+(m.size||6)};if(x.block=tt(x,x.fontSize),h.layout.kind==="embedding"){let k=gg(b,x.block,i);x.fontSize=k.fontSize,x.block={x:x.x-k.w/2,y:x.y-k.h/2,w:k.w,h:k.h}}e.push(x);let T=y.x*r.sx,S=y.y*r.sy;a.push({id:g,x:T,y:S,block:{x:T-x.block.w/2,y:S-x.block.h/2,w:x.block.w,h:x.block.h}})});let o=new Map(e.map(g=>[g.id,g])),s=new Map(a.map(g=>[g.id,g])),l=[];h.layout.kind==="bundle"&&N.forEachEdge((g,m,y,v)=>{if(B.getEdgeState(g).isHidden)return;let b=o.get(y),x=o.get(v);!b||!x||l.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,group:m.item?.type||m.edgeType||y})});let c=h.layout.kind==="bundle"?bg(l):null;N.forEachEdge((g,m,y,v)=>{if(B.getEdgeState(g).isHidden)return;let b=o.get(y),x=o.get(v),T=s.get(y),S=s.get(v);if(!b||!x||!T||!S)return;let k=c?.get(g);if(!k){
let E=hl({x:T.x,y:T.y},{x:S.x,y:S.y},{routing:h.layout.routing||"auto",layoutKind:h.layout.kind,orientation:h.layout.orientation,sourceRadius:Math.max(T.block.w,T.block.h)/2,targetRadius:Math.max(S.block.w,S.block.h)/2,sourceBox:T.block,targetBox:S.block,obstacles:a.map(w=>w.block),sourceId:y,targetId:v,edgeType:m.item?.type||m.edgeType||"",center:h.layout.kind==="circular"?{x:a.reduce((w,C)=>w+C.x,0)/Math.max(1,a.length),y:a.reduce((w,C)=>w+C.y,0)/Math.max(1,a.length)}:null});k=VT(E,b.block,x.block,r)}let _=B.getEdgeState(g);n.push({id:g,points:k,color:m.color,dashed:!!m.dashed,arrow:m.head==="arrow"||m.head==="both",width:(m.size||1)*(_.isHighlighted||_.isPath?2:1),highlight:!!(_.isHighlighted||_.isPath)}),m.label&&t.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,points:k,label:m.label,fontSize:m.
labelSize||11})});let u=[...h.selected,...h.hovered?[h.hovered]:[]],d=N.filterEdges((g,m,y,v)=>{let b=B.getEdgeState(g);return b.isHighlighted||b.isPath||g===h.hoveredEdge?!0:!!(h.hovered&&(y===h.hovered||v===h.hovered))}),f=n.map(g=>({...g,source:N.source(g.id),target:N.target(g.id)})),p=ng({nodes:e,edges:t,forceNodes:u,forceEdges:d,blocks:!0,avoid:jf(f,9)});if(h.layout.kind==="embedding"){let g=new Map(e.map(m=>[m.id,m]));for(let[m,y]of p.nodes){let v=g.get(m);v?.block&&(y.block=v.block,y.box=v.block,y.fontSize=v.fontSize)}}N.forEachNode(g=>{let m=p.nodes.get(g);N.hasNode(g)&&N.mergeNodeAttributes(g,{labelPlanShow:m?m.show:!1,labelPlanSize:m?.fontSize||11,labelPlanPosition:m?.position||"right"})}),N.forEachEdge(g=>{let m=p.edges.get(g);N.mergeEdgeAttributes(g,{labelPlanShow:m?m.show:!1,labelPlanSize:m?.
fontSize||11,labelPlanAngle:m?.angle??or({})})}),h.labelPlan={nodes:p.nodes.size,edgesShown:[...p.edges.values()].filter(g=>g.show).length,edges:p.edges.size,nodeShown:[...p.nodes.values()].filter(g=>g.show).length},h.labelPlanDetail=p,h.connectorPlan=Uf(f),QT(h.connectorPlan,e),h.crossingCounts={...dl(f),jumps:Hf(h.connectorPlan),labelsOnCrossings:ek(p,h.connectorPlan)},B.refresh(),YT(p,t,e,h.connectorPlan)}function qT(){let e=document.querySelector("#edge-label-layer");if(e)return e;let t=document.querySelector("main");return t?(e=document.createElement("canvas"),e.id="edge-label-layer",t.appendChild(e),e):null}function KT(e,t,n){if(!t||t.length<2)return;let a=t[t.length-1],r=t[t.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=n,e.beginPath(),e.moveTo(
a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function XT(e,t,n){let a=t.points;if(!a||a.length<2)return;let r=t.highlight?h.style?.colors?.hover||"#D97706":t.color||h.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,t.width||1.15),e.lineJoin="miter",e.lineCap="butt",t.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=t.jumps||[];if(h.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(h.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(n&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],
u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,f=Math.hypot(u.x-c.x,u.y-c.y)||1,p=Math.min(8,d/2,f/2),g={x:c.x-(c.x-l.x)/d*p,y:c.y-(c.y-l.y)/d*p},m={x:c.x+(u.x-c.x)/f*p,y:c.y+(u.y-c.y)/f*p};e.lineTo(g.x,g.y),e.quadraticCurveTo(c.x,c.y,m.x,m.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,f)=>Math.abs(d.x-s.x)-Math.abs(f.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let f=d.up!==!1;u>0?e.arc(d.x,d.y,d.radius,Math.PI,0,f):e.arc(d.x,d.y,d.radius,0,Math.PI,!f)}e.lineTo(l.x,l.y)}e.stroke(),t.arrow&&KT(e,a,r),e.restore()}function YT(e,t,n=[],a=[]){let r=qT();if(!r||!B)return;let i=document.querySelector("#canvas")||r.parentElement,o=i.
clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),h.map.mode==="map")return;if(h.layout.kind==="hyperbolic"&&B){let g=B.graphToViewport({x:0,y:0}),m=B.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(g.x,g.y,Math.hypot(m.x-g.x,m.y-g.y),0,Math.PI*2),c.strokeStyle=h.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(t.map(g=>[g.id,g])),d=new Map(n.map(g=>[g.id,g]));c.textAlign="center",c.textBaseline="middle";let f=h.style?.colors?.text||"#111827",p=h.style?.colors?.panel||"#FFFFFF";if(h.communityGroups!==!1&&h.communityResult?.
values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of Al(g,h.communityResult.values)){let y=m.hull?.length?m.hull:[{x:m.x,y:m.y},{x:m.x+m.w,y:m.y},{x:m.x+m.w,y:m.y+m.h},{x:m.x,y:m.y+m.h}];c.beginPath(),c.moveTo(y[0].x,y[0].y);for(let v=1;v<y.length;v++)c.lineTo(y[v].x,y[v].y);c.closePath(),c.fillStyle=m.colour+"33",c.strokeStyle=m.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(ll(h.layout.routing||"auto",h.layout.kind)){let g=ir(h.layout.routing||"auto",h.layout.kind)==="rounded";for(let m of a)XT(c,m,g)}if(h.enc?.size){let g=h.enc.size;for(let[m,y]of e.nodes){let v=y.block||y.box;if(!v||!N.hasNode(m))continue;let b=N.getNodeAttribute(m,"encSize");if(b==null)continue;let x=g.max>g.min?(b-g.min)/(g.max-g.min):.5,T=3+11*
Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=N.getNodeAttribute(m,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(v.x-T,v.y-T,v.w+T*2,v.h+T*2),c.restore()}}for(let[g,m]of e.nodes){let y=d.get(g);if(!y)continue;let v=m.block||m.box,b=N.hasNode(g)&&N.getNodeAttribute(g,"color")||"#64748B",x=h.selected.has(g),T=N.hasNode(g)?N.getNodeAttribute(g,"encOpacity"):null,S=N.hasNode(g)?N.getNodeAttribute(g,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(T)?T:1,c.fillStyle=p,c.strokeStyle=x?h.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,S||1.5):S||1.5,c.fillRect(v.x,v.y,v.w,v.h),c.strokeRect(v.x+.5,v.y+.5,v.w-1,v.h-1),c.restore(),!m.show)continue;let k=no(y),_=ao(y);c.save(),c.globalAlpha=Number.isFinite(T)?T:1,c.fillStyle=f,c.font=`${m.
fontSize}px system-ui, sans-serif`;let E=h.layout.kind==="embedding"?Lc():1;gl(y,h.layout.kind==="embedding"?13:m.fontSize)?(c.fillText(k,v.x+v.w/2,v.y+v.h/2-6*E),c.fillStyle=h.style?.colors?.muted||"#5B6475",c.font=`${h.layout.kind==="embedding"?Math.max(1,11*E):Math.max(11,m.fontSize-1)}px system-ui, sans-serif`,c.fillText(_,v.x+v.w/2,v.y+v.h/2+8*E)):c.fillText(k,v.x+v.w/2,v.y+v.h/2),c.restore()}if(h.communityGroups!==!1&&h.communityResult?.values){let g=[];for(let[m,y]of e.nodes){let v=y.block||y.box;v&&g.push({id:m,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let m of Al(g,h.communityResult.values)){let y=`${m.label} \xB7 ${m.count}`,v=m.hull?.length?m.hull.reduce((T,S)=>T+S.x,0)/m.hull.length:m.x+m.w/2,b=m.hull?.length?m.hull.reduce((T,S)=>T+S.y,0)/m.hull.length:m.y+m.h/2;c.font="bold 13\
px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(y).width;c.fillStyle=h.style?.colors?.panel||"#FFFFFF",c.fillRect(v-x/2-5,b-9,x+10,18),c.strokeStyle=m.colour,c.lineWidth=1.5,c.strokeRect(v-x/2-4.5,b-8.5,x+9,17),c.fillStyle=m.colour,c.fillText(y,v,b)}}for(let[g,m]of e.edges){if(!m.show)continue;let y=u.get(g);if(!y)continue;let v=m.angle??or(y),b=h.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(m.box.x+m.box.w/2,m.box.y+m.box.h/2),c.rotate(v),c.font=`${m.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-m.box.w/2-3,-m.box.h/2-2,m.box.w+6,m.box.h+4),c.fillStyle=f,c.fillText(y.label,0,0),c.restore()}}function km(){let e=new Map;return N.forEachNode((t,n)=>{Number.isFinite(n.x)&&Number.isFinite(n.y)&&e.set(t,{x:n.x,y:n.
y})}),e}function wm(e){for(let[t,n]of e)N.hasNode(t)&&N.mergeNodeAttributes(t,{x:n.x,y:n.y,placed:!0});B?.refresh(),_m(),Ve()}function Lc(){if(!B)return 1;let e=B.graphToViewport({x:0,y:0}),t=B.graphToViewport({x:100,y:0});return Math.abs(t.x-e.x)/100||1}function ZT(){if(!B)return;B.refresh();let e=N.filterNodes(m=>!B.getNodeState(m).isHidden);if(!e.length)return;let t=1/0,n=-1/0,a=1/0,r=-1/0,i=0,o=0;for(let m of e){let y=N.getNodeAttribute(m,"x"),v=N.getNodeAttribute(m,"y"),b=tt({x:0,y:0,label:N.getNodeAttribute(m,"label"),name:N.getNodeAttribute(m,"label"),type:N.getNodeAttribute(m,"nodeType")||"",fontSize:13},13);i=Math.max(i,b.w),o=Math.max(o,b.h),t=Math.min(t,y),n=Math.max(n,y),a=Math.min(a,v),r=Math.max(r,v)}let s=B.getContainer().querySelector("canvas")||B.getContainer(),l=Math.max(
1,s.clientWidth||s.width||900),c=Math.max(1,s.clientHeight||s.height||700),u=fg({x0:t,x1:n,y0:a,y1:r,maxW:i,maxH:o,viewW:l,viewH:c}),d=Lc(),f=B.getCamera().getState(),p=B.graphToViewport({x:(t+n)/2,y:(a+r)/2}),g=B.viewportToFramedGraph(p);B.getCamera().setState({x:g.x,y:g.y,ratio:Math.max(.02,f.ratio*d/u),angle:0})}function _m(){if(!B)return;B.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>B.viewportToFramedGraph(B.graphToViewport({x:i,y:o}))),t=1/0,n=-1/0,a=1/0,r=-1/0;for(let i of e)t=Math.min(t,i.x),n=Math.max(n,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);B.getCamera().setState({x:(t+n)/2,y:(a+r)/2,ratio:Math.max(.08,Math.max(n-t,r-a)*1.2),angle:0})}function Em(e){N.hasNode(e)&&wm(ig(km(),e))}function Vp(e){let t=h.hyperDrag?.start;if(!t?.has(e))return;let n={x:N.getNodeAttribute(
e,"x"),y:N.getNodeAttribute(e,"y")};wm(og(t,e,n))}function JT(e){if(!B||!e?.length)return;let t=B.framedGraphToViewport({x:0,y:0}),n=B.framedGraphToViewport({x:1,y:1}),a=n.x-t.x||1,r=n.y-t.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!N.hasNode(s))continue;let l=B.getNodeDisplayData(s);if(!l)continue;let c=B.framedGraphToViewport({x:l.x,y:l.y}),u=tt({id:s,x:c.x,y:c.y,label:N.getNodeAttribute(s,"label"),name:N.getNodeAttribute(s,"label"),type:N.getNodeAttribute(s,"nodeType")||"",fontSize:N.getNodeAttribute(s,"labelSize")||13},N.getNodeAttribute(s,"labelSize")||13),d=0,f=0;N.forEachNode(p=>{if(p===s||B.getNodeState(p).isHidden)return;let g=B.getNodeDisplayData(p);if(!g)return;let m=B.framedGraphToViewport({x:g.x,y:g.y}),y=tt({id:p,x:m.x,y:m.y,label:N.getNodeAttribute(p,"label"),name:N.
getNodeAttribute(p,"label"),type:N.getNodeAttribute(p,"nodeType")||"",fontSize:N.getNodeAttribute(p,"labelSize")||13},N.getNodeAttribute(p,"labelSize")||13),v=Math.min(u.x+u.w,y.x+y.w)-Math.max(u.x,y.x),b=Math.min(u.y+u.h,y.y+y.h)-Math.max(u.y,y.y);v<=2||b<=2||(v<b?d+=(c.x<m.x?-1:1)*(v+8):f+=(c.y<m.y?-1:1)*(b+8),o=!0)}),(d||f)&&N.mergeNodeAttributes(s,{x:N.getNodeAttribute(s,"x")+d/a,y:N.getNodeAttribute(s,"y")+f/r})}if(!o)break;B.refresh()}}function QT(e,t){for(let n of e)for(let a of n.jumps||[]){let r=i=>t.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}function ek(e,t){let n=t.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;let i=r.box;
n.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){if(!r.show)continue;let i=r.block||r.box;n.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function Ve(){yc||(yc=setTimeout(()=>{yc=null,Fo()},40))}async function Am(e,{animate:t=!0}={}){e=e||{};let n=e.theme&&e.theme!==h.theme;if(n&&(h.theme=e.theme,L("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await de(e.style.url);Wn(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(Wn(e.style.inline,!1),h.styleUrl=null):n&&Wn(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=
!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,L("#pm-size").checked=h.pm.size,L("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&N.forEachNode(at));for(let i of[...h.pinned])N.hasNode(i)&&(h.pinned.delete(i),at(i));for(let i of e.pinned||[])N.hasNode(i)&&(h.pinned.add(i),at(i));e.time&&(L("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Sc()),e.layout&&(h.layout={...bl,...e.layout},Cm()),h.selected=new Set((e.selection||[]).filter(i=>N.hasNode(i))),xe(),gt(),await uk(e.map,{animate:t});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[
i,o]of Object.entries(r))N.hasNode(i)&&N.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Mt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=HT();Ue({full:!0}),await i,h.layout.animate&&await Tm((h.layout.durationMs||400)+60)}B.refresh(),e.camera?t?await B.getCamera().animate(e.camera,{duration:450}):B.getCamera().setState(e.camera):await No(e.fit==="selection"&&h.selected.size?[...h.selected]:N.filterNodes(i=>!B.getNodeState(i).isHidden),t),Pt(),Do(),Rc(),h.core&&await tk(e.analysis)}async function tk(e){let t=h.enc.size||h.enc.color||h.enc.edge||h.enc.opacity||h.enc.border;h.enc={size:null,color:null,edge:null,opacity:null,border:null};let n=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);n.
has(i)||n.set(i,{x:r,chs:[]}),n.get(i).chs.push(a)}for(let{x:a,chs:r}of n.values())await Lt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});t&&!n.size&&(Pt(),On())}function Cm(){L("#layout-kind").value=h.layout.kind,L("#spacing").value=h.layout.spacing,L("#orientation").value=h.layout.orientation,L("#edge-routing")&&(L("#edge-routing").value=h.layout.routing||"auto"),L("#incremental").checked=!!h.layout.incremental,L("#animate").checked=!!h.layout.animate,L("#layout-seed").value=h.layout.seed??1234,L("#layout-time").value=h.layout.timeProperty||"",L("#layout-group").value=h.layout.groupBy||""}var Cr={list:[],presentations:[]};async function gn(){let e=await de("/api/explore/views");Cr.list=e.views,Cr.presentations=e.presentations;let t=L("#view-list"),n=h.currentView?.id;
return t.innerHTML=e.views.map(a=>`<option value="${Q(a.id)}" ${a.id===n?"selected":""} title="${Q(a.description||"")}">${Q(a.name)}</option>`).join(""),L("#views-empty").hidden=e.views.length>0,e}async function Rr(e,{animate:t=!0,updateUrl:n=!0}={}){let a=await de(`/api/explore/views/${encodeURIComponent(e)}`);if(await Am(a.state,{animate:t}),h.currentView=a,n&&!h.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return L("#view-list").value=a.id,L("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function Rm(e,{description:t="",positions:n=L("#view-positions").checked,id:a}={}){let r=await de("/api/explore/views",{id:a,name:e,description:t,state:Io({positions:n})});return h.currentView=r.view,await gn(),L("#\
view-current").textContent=r.view.name,te(`Saved view "${r.view.name}"`),r.view}async function Lm(e=h.currentView?.id){if(!e)return te("Load or save a view first");let t=await Dc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Io({positions:L("#view-positions").checked})});return h.currentView=t.view,te(`Updated "${t.view.name}"`),t.view}async function Dm(e,t){let n=await Dc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:t});return await gn(),h.currentView?.id===e&&(h.currentView=n.view,L("#view-current").textContent=t),n.view}async function Mm(e){await Dc("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,L("#view-current").textContent=""),await gn()}var Pm=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function Dc(e,t,n){
let a=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:n===void 0?void 0:JSON.stringify(n)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function nk(){let e=()=>L("#view-list").value||null;L("#view-list").ondblclick=()=>e()&&Rr(e()).catch(t=>te(t.message)),L("#view-load").onclick=()=>e()?Rr(e()).catch(t=>te(t.message)):te("Pick a view"),L("#view-save").onclick=async()=>{let t=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");t&&await Rm(t).catch(n=>te(n.message))},L("#view-update").onclick=()=>Lm().catch(t=>te(t.message)),L("#view-rename").onclick=async()=>{let t=e();if(!t)return;let n=prompt("New name",Cr.list.find(a=>a.id===t)?.name||"");n&&await Dm(t,n).catch(a=>te(a.message))},L("#view-dele\
te").onclick=async()=>{let t=e();t&&confirm(`Delete view "${Cr.list.find(n=>n.id===t)?.name}"?`)&&await Mm(t).catch(n=>te(n.message))},L("#view-link").onclick=async()=>{let t=e()||h.currentView?.id;if(!t)return te("Pick a view");let n=Pm(t);try{await navigator.clipboard.writeText(n),te("Link copied: "+n)}catch{prompt("Link to this view",n)}},L("#view-export").onclick=async()=>{let t=await de("/api/explore/views-export"),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n.download="explore-views.json",n.click()},L("#view-import").onclick=()=>L("#view-import-file").click(),L("#view-import-file").onchange=async t=>{let n=t.target.files[0];if(n){try{let a=await de("/api/explore/views-import",{bundle:JSON.parse(await n.text()),
mode:"merge"});await gn(),te(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){te("Import failed: "+a.message)}t.target.value=""}},L("#present").onclick=()=>h.presenting?wc():Mc(),document.addEventListener("keydown",t=>{if(!h.presenting||t.target.matches("input, textarea, select"))return;let n=t.key,a=!0;n==="ArrowRight"||n==="PageDown"||n===" "?_c(1):n==="ArrowLeft"||n==="PageUp"?_c(-1):n==="Home"?Lr(0):n==="End"?Lr((h.present?.viewIds.length||1)-1):n==="Escape"?wc():a=!1,a&&(t.preventDefault(),t.stopImmediatePropagation())},!0)}async function Mc(e=be.get("deck")){let t=await gn(),n=e&&t.presentations.find(r=>r.id===e)||t.presentations[0]||{id:"all",name:"All views",viewIds:t.views.map(r=>r.id)};h.presenting=!0,document.body.classList.add("presenting"),L("#present").
textContent="Exit presenter",h.present={deck:n,viewIds:n.viewIds,i:-1},B.setSetting?.("labelDensity",.35),B.resize?.(),B.refresh();let a=h.currentView?n.viewIds.indexOf(h.currentView.id):-1;n.viewIds.length?await Lr(a>=0?a:0):Pc(),document.body.dataset.presenting="1"}function wc(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,L("#present").textContent="Present",h.present=null,B.setSetting?.("labelDensity",.85),B.resize?.(),B.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var qp=Promise.resolve();function _c(e){if(!h.present)return;let t=h.present.viewIds.length;return Lr(Math.max(0,Math.min(t-1,h.present.i+e)))}function Lr(e){
return qp=qp.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await Rr(h.present.viewIds[e],{updateUrl:!1}).catch(t=>te(t.message)),Pc(),document.body.dataset.slide=String(e))})}function Pc(){let e=h.currentView,t=e?.state?.presenter||{};L("#present-title").textContent=t.title||e?.name||h.styleConfig?.legend?.title||"Explore",L("#present-caption").textContent=t.caption||e?.description||"",L("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",L("#present-legend").innerHTML=ak()}function ak(){let e=new Map;N.forEachNode((c,u)=>{B.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let t=h.style.legend(e),n=h.symbols?.legend?.(e)||null,a=(n?.types||t).map(c=>`<div \
class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Q(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;N.forEachEdge((c,u)=>{B.getEdgeState(c).isHidden||r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=rk().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Q(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(n?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Q(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${Q(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:
""}${o?`<h3>${Q(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Q(l)}</p>`:""}`}function rk(){let e=h.styleConfig||{},t=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:h.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let n=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=h.style.linkStyle({kind:"link",type:i,properties:{}});n.push({type:i,label:t[i]||i,color:o.color,dash:o.dash!=="solid"})}return n}h.symbols={img:e=>Pr.get(e)?.dataUrl||null,legend(e){let t=h.style.symbols;if(!t)return null;let n=h.style.legend(
e).map(r=>({...r,img:r.symbol?h.symbols.img(r.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:h.symbols.img(Qa({id:"",properties:{}},r.apply||{},t,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:n,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let t=new Set([e.defaultSet]);for(let n of h.styleConfig.rules||[]){let a=n.apply?.glyph;typeof a=="string"&&a.includes("/")&&t.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...t].filter(n=>e.sets[n]).map(n=>`${e.sets[n].name} (${e.sets[n].license})${e.sets[n].attribution?" \u2014 "+e.sets[n].attribution:""}`).join(", ")}};async function ik(){nk(),await gn().catch(t=>console.warn("views",t));let e=be.get("view");e&&await Rr(e,{animate:!1}).catch(t=>{te(`View "${e}": ${t.message}`),
h.metrics.layoutDeferred&&cr(h.map.mode).run&&Ue({full:!0})}),await Xm(),be.get("present")==="1"&&await Mc()}window.__explore={graph:N,store:ka,S:h,get renderer(){return B},core:fo,applyVisibility:xe,applyHighlight:gt,searchView:Mo,searchGraph:xc,expand:To,collapse:dm,toggleType:om,setTheme:Sm,runLayout:Ue,applyStyleConfig:Wn,select:It,selectNodes:rm,clearSelection:Un,neighborhood:Js,findPath:hm,pin:_r,focusHyperbolicNode:Em,setProjectionOpen:e=>Tl(hn(),e),renderProjectionView:()=>Nn(hn()),captureState:Io,applyViewState:Am,loadView:Rr,saveView:Rm,updateView:Lm,renameView:Dm,deleteView:Mm,refreshViews:gn,enterPresenter:Mc,exitPresenter:wc,stepSlide:_c,goSlide:Lr,viewUrl:Pm,views:Cr,fitCamera:No,get atlas(){return Pr}};async function Kp(){try{let e=[];N.forEachNode(i=>{e.length<2e4&&e.push(i)});
let t=await de("/api/explore/processor/metrics",{ids:e}),n=h.pm.metrics;h.pm.metrics=t.metrics,h.pm.polls++;let a=new Set([...Object.keys(n),...Object.keys(t.metrics)].filter(i=>JSON.stringify(n[i])!==JSON.stringify(t.metrics[i])));a.forEach(at),a.size&&B?.refresh();let r=t.stats?.job||{};L("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(t.metrics).length} nodes \xB7 ${t.alerts.length} alerts`}catch(e){L("#pm-status").textContent="processor: "+e.message}}async function ok(){if((await de("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,L("#stream-metrics").hidden=!1;for(let t of["size","alerts"])L("#pm-"+t).onchange=n=>{h.pm[t]=n.target.checked,N.forEachNode(at),B?.refresh()};await Kp(),setInterval(
Kp,Number(be.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var Im=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function Ic(){let e=new Map;N.forEachEdge((t,n,a,r)=>{n.item?.type==="RESOLVES_TO"&&e.set(a,r)}),h.er.recEntity=e,h.er.dirty=!1}function Nm(){for(let t of h.er.proj)N.hasEdge(t)&&N.dropEdge(t);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;N.forEachEdge((t,n,a,r)=>{let i=n.item;if(!i||Im.has(i.type)||n.projected)return;let o=h.er.recEntity.get(a)||(N.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(r)||(N.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[t,n]of e){if(!N.hasNode(n.ea)||!N.hasNode(n.eb))continue;
let a={id:t,kind:"link",type:n.type,fromId:n.ea,toId:n.eb,label:n.n>1?`${n.type} \xD7${n.n}`:n.type,properties:{projected:!0,records:n.n},sources:[],version:1};N.addEdgeWithKey(t,n.ea,n.eb,{item:a,projected:!0}),h.er.proj.add(t),Mr(t)}}function wo(e){h.er.view=e,h.er.dirty&&Ic(),Nm(),xe(),B?.refresh();let t=new URL(location.href);e==="all"?t.searchParams.delete("er"):t.searchParams.set("er",e),history.replaceState(null,"",t);for(let n of document.querySelectorAll("#er-view button"))n.classList.toggle("active",n.dataset.v===e);Fm()}var vc=null;function sk(e){e.some(t=>t.upserts?.some(n=>Im.has(n.type)||n.type==="Entity")||t.removes?.length)&&(h.er.dirty=!0,!vc&&(vc=setTimeout(()=>{vc=null,Ic(),h.er.view==="entities"&&Nm(),h.er.view!=="all"&&xe(),Fm()},300)))}function Fm(){let e=0,t=0,n=0;N.
forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&t++)}),N.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&n++}),L("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${t} with 2+ records) \xB7 ${n} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var xo=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function Xp(e,{values:t=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let n=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${Q(a.level||"")}"><th>${Q(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/n*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(
a.weight).toFixed(1)}</td></tr>
    ${t&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Q(a.a??"\u2205")} <span class="muted">vs</span> ${Q(a.b??"\u2205")}<br><span class="muted">${Q(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function zm(){if(!h.er.enabled)return;let e=++h.er.token,t=[...h.selected].filter(r=>N.hasNode(r)),n=document.createElement("div");n.id="er-panel",n.className="er-panel";let a=r=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),n.innerHTML=r,L("#details").append(n))};try{if(t.length===2){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(t[0])}&b=${encodeURIComponent(t[1])}`);return a(`<h3>Why: ${Q(c.decision)}</h3><p class="small">score <b>${xo(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<b\
r>${Q(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Q(c.engine||"")}</p>
        ${Xp(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(t.length!==1)return;let r=N.getNodeAttribute(t[0],"item");if(r.type!=="Entity"&&!h.er.recEntity.has(t[0]))return;let i=await de(`/api/explore/er/entity?id=${encodeURIComponent(t[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${Q(c.id)}"><td>${Q(c.dataSource)}</td><td>${Q(c.recordId)}</td><td>${Q(c.label)}</td><td class="num">${c.matchedWith?xo(c.score):"\u2013"}</td><td class="small">${Q(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${Q(c.entityId)}">${Q(c.label||c.entityId)}</a> ${xo(c.score)} <span class="muted small">${Q(c.matchKey||"")}</span></li>`).join(""),
l="";if(r.type!=="Entity"){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(t[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${Q(c.b||"\u2013")} at <b>${xo(c.score)}</b> ${Q(c.matchKey||"")}</p>${Xp(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Q(i.entity.id)}">${Q(i.entity.label)}</a> \xB7 ${Q(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(Q).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${Q(c.at.slice(11,19))} ${Q(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of n.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;N.hasNode(d)&&(It(d),So(d))};for(let c of n.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;N.hasNode(u)&&(h.er.view==="entities"&&wo("all"),It(u),So(u))}}catch(r){a(`<p class="muted small">entity resolution: ${Q(r.message)}</p>`)}}async function lk(){let e=await de("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,L("#er-section").hidden=!1;for(let t of document.querySelectorAll("#er-view button"))t.onclick=()=>wo(t.dataset.v);L("#er-possible").onchange=t=>{h.er.possible=t.target.checked,xe(),B?.refresh()},Ic(),wo(h.er.view)}}window.__explore.setErView=
wo;window.__explore.erDetails=zm;var _o={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Ir(e,t){let n=h.map.geo.get(e);if(n&&n.v===t.version&&n.it===t)return n.g;let a=Ll(t);return h.map.geo.set(e,{v:t.version,it:t,g:a}),a}function zo(){let e=[];return N.forEachNode((t,n)=>{if(B.getNodeState(t).isHidden)return;let a=Ir(t,n.item);a&&e.push({id:t,lat:a.lat,lon:a.lon})}),e}var Tt=0;function pn(){let e=performance.now();if(e-Tt<200)return;
Tt=e,h.map.dirty=!1;let t=[],n=new Map,a=Math.max(.45,am(N.order));N.forEachNode((i,o)=>{if(B.getNodeState(i).isHidden)return;let s=Ir(i,o.item);s&&(n.set(i,s),t.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];h.map.links&&N.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||B.getEdgeState(i).isHidden)return;let c=n.get(s),u=n.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(t,r),Gm(),Nc(),Dr()}function Gm(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,
links:e.edges,any:e.nodes.size>0||h.selected.size>0});let t=[...h.selected].join(`
`);if(t!==h.map.lastSel&&(h.map.lastSel=t,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let n=[...h.selected][0],a=N.hasNode(n)&&Ir(n,N.getNodeAttribute(n,"item")),r=h.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function Nc(){let e=h.map.view?.stats();e&&(L("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,ft())}function ck(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.
mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((t,n)=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>n(new Error("map stylesheet failed")),{once:!0})})}async function Nr(){return h.map.view?h.map.view:h.map.loading||=(async()=>{await ck(),h.map.config||=await de("/api/explore/geo/config");let e="/explore/map.js",{createMap:t}=await import(e),n=await t({container:L("#map"),config:h.map.config,basemap:be.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:_o[h.theme]||_o.dark,symbolUrl:a=>{let r=Pr.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?It(a,r):Un(),onCellSelect:(a,r,i)=>{r||h.selected.clear();for(let o of a)N.hasNode(o)&&h.selected.add(o);h.pathIds=null,
gt(),L("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",Fc();let r=L("#layers-notice");r&&(L("#layers-notice-text").textContent=a,r.hidden=!1,St())},onOsint:a=>Km(a),onConvergence:a=>kk(a)});return n.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},n.uiWrong=!!h.core?.config?.scaleUiWrong,n.setClustering(h.map.cluster),h.map.view=n,n.setPoints(h.map.points),h.map.basemap=n.basemap,L("#map-basemap").value=be.get("basemap")||h.map.config.basemap,n.setGrid(h.map.grid),h.map.dirty=!0,Tt=0,pn(),h.map.camera?n.setCamera(h.map.camera):n.fitTo(zo()),document.body.dataset.mapReady="1",$m(),n})().catch(e=>{throw h.map.loading=null,te("Map failed to load: "+e.message),e})}async function uk(e,{
animate:t=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let n=[],a=Gl({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:n});h.map.layerWarnings=n;let r=L("#map-basemap")?.value;Om(a),h.map.camera=e.camera||null,$n(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await Ta(e.mode),a.basemap&&a.basemap!==r&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),Tt=0,pn(),e.camera?h.map.view.setCamera(e.camera,t):h.map.view.fitTo(zo(),t),t&&await Tm(500),h.map.heat&&await Eo()):await Ta("graph"),ft()}async function Ta(e,{fit:t=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Ue({full:!0}),h.
scale&&dt();for(let n of document.querySelectorAll("#view-mode button"))n.classList.toggle("on",n.dataset.m===e);if(L("#map").hidden=e==="graph",L("#map-section").hidden=e==="graph",B?.resize?.(),B?.refresh(),e!=="graph"){let n=await Nr();n.resize(),h.map.dirty=!0,Tt=0,pn(),t&&n.fitTo(zo())}Fo()}function $n(e,t){h.map.grid={kind:e,resolution:t??h.map.grid.resolution};let n={h3:[0,10],mgrs:[0,4]}[e];n&&(h.map.grid.resolution=Math.max(n[0],Math.min(n[1],h.map.grid.resolution)),L("#map-res").min=n[0],L("#map-res").max=n[1]),L("#map-grid").value=e,L("#map-res").value=h.map.grid.resolution,L("#map-res").disabled=e==="none",L("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",L("#map-cell").textContent=
"",h.map.view?.setGrid(h.map.grid),h.map.heat&&Eo(),Nc()}async function Eo(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let t=(await de(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!t.available){L("#map-heat-status").textContent=t.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=t,h.map.view.setHeat({kind:"h3",resolution:t.resolution,counts:t.counts},!0),L("#map-heat-status").textContent=`Flink: ${Object.keys(t.counts).length} cells \xB7 ${t.events} events in the last ${t.windows} \xD7 ${Math.round(t.windowMs/1e3)} s windows (res ${t.resolution})`}catch(e){L("#map-heat-status").textContent="heat: "+e.message}}function dk(){for(let t of document.
querySelectorAll("#view-mode button"))t.onclick=()=>Ta(t.dataset.m,{fit:!h.map.view}).catch(()=>{});L("#map-grid").onchange=t=>{$n(t.target.value,t.target.value==="h3"?3:t.target.value==="mgrs"?0:void 0),St()},L("#map-res").oninput=t=>{$n(h.map.grid.kind,Number(t.target.value)),St()},L("#map-points").onchange=t=>{h.map.points=t.target.checked,h.map.view?.setPoints(h.map.points),St(),ft()},L("#map-cluster").checked=!!h.map.cluster,L("#map-cluster").onchange=t=>{h.map.cluster=t.target.checked,h.map.view?.setClustering(h.map.cluster),St(),ft()},L("#map-links").onchange=t=>{h.map.links=t.target.checked,h.map.dirty=!0,Tt=0,St(),ft()},L("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(t=>N.hasNode(t)&&Ir(t,N.getNodeAttribute(t,"item"))).filter(Boolean):zo(),!0),L("#m\
ap-basemap").onchange=async t=>{await Nr(),await h.map.view.setBasemap(t.target.value),h.map.basemap=t.target.value,h.map.dirty=!0,Tt=0,pn(),Nc(),St()},L("#map-heat").onchange=t=>{h.map.heat=t.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&$n("h3",h.map.config?.streamGeoResolution??4),Eo(),St(),ft()};let e=L("#map-ports");e&&(e.onchange=t=>{h.map.ports=t.target.checked,St(),ft()}),setInterval(()=>{h.map.heat&&Eo()},Number(be.get("heatEvery"))||2e3)}function Fr(){let e={};for(let t of un)t.origin==="external"&&t.kind==="toggle"&&(e[t.id]=!!document.getElementById(t.control)?.checked);return e}function Go(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:L("#map-basemap")?.value||h.map.basemap||
"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:Fr(),osintStatus:h.map.osintStatus}}function hk(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function Om(e){if(h.map.links=e.links!==!1,L("#map-links").checked=h.map.links,h.map.points=e.points!==!1,L("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,L("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,L("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,L("#map-ports")&&(L("#map-ports").checked=h.map.ports),e.osint)for(let[t,n]of Object.entries(e.osint)){let a=Il.get(t),r=a&&document.getElementById(a.control);r&&(r.checked=!!n)}e.
basemap&&L("#map-basemap")&&(L("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",Fc(),Wm()}function Fc(){let e=h.map.projection==="globe",t=L("#proj-flat"),n=L("#proj-globe");!t||!n||(t.setAttribute("aria-pressed",e?"false":"true"),n.setAttribute("aria-pressed",e?"true":"false"),t.classList.toggle("on",!e),n.classList.toggle("on",e))}function St(){if(h.presenting||!location?.href)return;let e=Zg(location.href,Go());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function ft(){let e=h.map.view?.stats(),t=Go(),n=hk();for(let a of un){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=jg(a);r.dataset.
search=u.search,r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=Nl(a,t),c=qg(a,{live:t.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?Fl({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):Fl({entry:a,on:l,count:Kg(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","p\
ublic-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${Vg(a,t,n)} on`)}}function Bm(e){let t=String(e||"").trim().toLowerCase();for(let n of document.querySelectorAll("#layers-panel .layer-row")){if(n.dataset.available==="0"){n.hidden=!0;continue}n.hidden=t?!(n.dataset.search||n.textContent||"").toLowerCase().includes(t):!1}for(let n of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${n.dataset.layerExtra}"]`);n.hidden=!a||a.hidden||a.dataset.available==="0"}for(let n of document.querySelectorAll("#layers-panel .layer-group")){let a=[...n.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");n.hidden=t?!a.some(r=>!r.hidden):!1}}function fk(){ft();
let e=L("#layers-search");e&&(e.oninput=()=>Bm(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let t=L("#proj-flat"),n=L("#proj-globe");t&&(t.onclick=()=>Jp("flat")),n&&(n.onclick=()=>Jp("globe"));let a=L("#layers-notice-dismiss");if(a&&(a.onclick=()=>{L("#layers-notice").hidden=!0}),n){let l=Jg({webgl:h.map.webgl!==!1,projection:h.map.projection});n.disabled=l.disabled,l.disabled&&(n.title=l.title)}for(let l of un){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{St(),Wm()})}let r=L("#convergence-toggle"),
i=L("#convergence-res"),o=L("#convergence-graph"),s=()=>{Tk().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var Yp=0;async function Wm(){let e=++Yp,t=L("#osint-disabled");if(h.map.externalEnabled===!1){t&&(t.hidden=!1),Dr();return}let n=Fr();for(let a of un)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!n[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Yp)return;if(i.freshness==="disabled"||i.error==="disabled"){h.map.externalEnabled=!1,t&&(t.hidden=!1,t.textContent=i.message||Gg);return}h.map.osintStatus[a.id]=i,h.map.view&&h.map.view.setOsint(a.id,io(i.items||[],h.timeCut))}catch(r){h.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}Oo(),ft(),Dr()}function $m(){
let e=Fr();for(let t of un){if(t.origin!=="external"||!e[t.id])continue;let n=h.map.osintStatus?.[t.id];n&&h.map.view&&h.map.view.setOsint(t.id,io(n.items||[],h.timeCut))}Oo(),Dr()}function gk(e,t){return(h.map.osintStatus?.[e]?.items||[]).find(n=>n.itemId===t)||null}function Oo(){let e=L("#osint-list");if(!e)return;let t=Wg(h.map.osintStatus,{toggled:Fr(),timeCut:h.timeCut});if(!t.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,ip(e,{sections:t.sections.map(n=>({...n,items:n.items.map(a=>({...a,full:gk(n.id,a.itemId)||{...a,layerId:n.id}}))})),picked:h.osintPick,onToggle:(n,a)=>{a?h.osintPick.add(n):h.osintPick.delete(n),Oo()},onOpen:n=>Km(n),onExtract:n=>jm(n),model:{state:Hn(),handlers:Ao}})}function Hn(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"\
ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function pk(){let e=Hn(),t=e.activeName;for(let n of e.view?.groups||[]){let a=(n.models||[]).find(r=>r.name===t);if(a)return a}return(e.models||[]).find(n=>n.name===t)||null}function fn(){let e=L("#osint-model-strip");e&&so(e,Hn(),Ao);let t=L("#models-panel");t&&L("#models-dialog")?.open&&Wl(t,Hn(),Ao),Oo()}async function mk(){try{let e=await Ec("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),fn()}catch{}}function Um(e){e&&(h.models.settingsOpen=!0);let t=L("#models-dialog"),n=L("#models-panel");n&&Wl(n,Hn(),Ao),t?.showModal?.()}
var Ao={onSelect:e=>{yk(e)},onExport:e=>{h.models.exportOptIn=e===!0,fn()},onOpen:()=>Um(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,fn()},onBackup:e=>{Zp(e,Hn().backupModels||[])},onBackupModels:e=>{Zp(Hn().backupPolicy||"ask-first",e)},onUseInstalled:e=>{Hm(e)},onConnect:e=>{vk(e)},onTest:e=>{bk(e)}};async function yk(e){if(h.models.exportOptIn=!1,!e){fn();return}if(e.startsWith("installed:")){await Hm(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await Ec("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(t){te(t.message)}fn()}async function Zp(e,t){try{h.models.catalog=await de("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:t||[]}),fn()}catch(n){te(n.message)}}
async function Hm(e){h.models.exportOptIn=!1;try{h.models.catalog=await de("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),fn()}catch(t){te(t.message)}}async function vk(e){try{h.models.catalog=await de("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),fn()}catch(t){te(t.message)}}async function bk(e){try{let t=await de("/api/explore/models/test",{name:e||h.models.activeName});te(t.message||(t.keyConfigured?"Key detected":"Checked"))}catch(t){te(t.message)}}async function jm(e){let t=e?.length?e:Ul(h.osintPick);
if(!t.length||t.length>10){te("Select 1 to 10 OSINT items");return}let n=pk();if(n?.locality==="remote"&&h.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:t,exportOptIn:n?.locality==="remote"&&h.models.exportOptIn===!0};n?.name&&!String(n.name).startsWith("installed:")&&(a.model=n.name);try{await de("/api/explore/osint/extract",a),await Vm(),te(`Staged ${t.length} OSINT item${t.length===1?"":"s"} for review`)}catch(r){te(r.message)}}async function Vm(){let e=L("#osint-extract-drawer");if(!e)return;let t=await de("/api/explore/osint/extracts");e.hidden=!1,op(e,t,async n=>{try{let a=await de("/api/explore/osint/extracts/review",n);n.decision==="accept"&&await xk(a),await Vm()}catch(a){te(a.message)}})}async function xk(e){
if(h.sessionId)try{Cc(await de(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(Tt=0,pn());let t=e?.entities?.length||0;te(t?`Accepted ${t} ${t===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function zc(){return!!L("#convergence-toggle")?.checked}function Sk(){if(!L("#convergence-graph")?.checked||!B?.getNodeState)return[];let e=[];return N.forEachNode((t,n)=>{if(B.getNodeState(t).isHidden)return;let a=Ir(t,n.item);if(!a)return;let r=Lo(n.item);e.push({itemId:t,title:Fn(n.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function Tk(){zc()&&!h.map.view&&await Nr(),Dr()}function Dr(){if(!zc()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=
null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),Co(),Hl([]);return}let t=h.map.view;if(!t?.evaluateConvergence)return;let n=Fr(),a=h.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(n))r[l]=a&&c===!0;let o=t.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:Sk(),includeGraph:!!L("#convergence-graph")?.checked,resolution:Number(L("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:kr}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.
convergenceDrawn=!0,Hl(o.flags),s!==h.map.convergenceSig&&(h.map.convergenceSig=s,t.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=null),Co(),Gc())}function Co(){let e=L("#convergence-list"),t=document.querySelector('[data-oncount="convergence"]'),n=zc(),a=n?h.map.convergence?.flags||[]:[];if(t&&(t.textContent=n?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!n){e.hidden=!0,qm();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority}\
 \xB7 score ${i.score} \xB7 ${i.cell}`,h.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=i.cell,Co(),Gc()},o.append(s),r.append(o)}e.append(r)}function qm(){let e=L("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function kk(e){h.map.convergenceCell=e,Co(),Gc()}function Gc(){let e=L("#convergence-card"),t=(h.map.convergence?.flags||[]).find(i=>i.cell===h.map.convergenceCell);if(!e||!t||!h.map.view?.describeConvergence){t||qm();return}let n=h.map.view.describeConvergence(t);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${n.cell}`;let r=document.createElement("p");if(r.textContent=`${n.priority} \xB7 score ${n.score}`,e.append(a,r),n.externalLabel){let i=document.createElement("p");i.
className="osint-untrusted",i.textContent=n.externalLabel,e.append(i)}if(n.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.trust,e.append(i)}for(let i of n.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function Km(e){let t=Bg(e,h.selected).card,n=L("#osint-card");if(!n)return;n.hidden=!1,n.replaceChildren();let a=document.createElement("strong");a.textContent=t.title;let r=document.createElement("p");r.textContent=
[t.provider,t.time,t.license,t.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=t.label,n.append(a,r,i),t.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=t.locationLabel,n.append(s)}if(t.link){let s=document.createElement("a");s.href=t.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=t.link,n.append(s)}let o=L("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>jm([{layerId:e.layerId,itemId:e.itemId}]))}async function Jp(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",Fc(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),St())}async function Xm(){if(!h.map.urlPending)return;h.map.urlPending=
!1;let e=zl(be);if(!e.hasLayers&&e.proj==null)return;let t=[],n=Gl({saved:Go(),url:e,webgl:h.map.webgl!==!1,warnings:t});be.get("res")!=null&&n.grid.kind!=="none"&&Number.isFinite(Number(be.get("res")))&&(n.grid.resolution=Number(be.get("res"))),h.map.layerWarnings=t;let a=L("#map-basemap")?.value;Om(n),$n(n.grid.kind,n.grid.resolution),h.map.view&&(n.basemap&&n.basemap!==a&&(await h.map.view.setBasemap(n.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(n.projection),h.map.dirty=!0,Tt=0,pn()),ft()}async function wk(){if(h.map.webgl=Qg(),dk(),fk(),ep().catch(()=>{}),h.map.config=await de("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(L("#map-heat-row").hidden=!1,L("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let t=L("#map-p\
orts-row");t&&(t.hidden=!1,t.dataset.available="1")}let e=zl(be);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let t=be.get("grid");t&&["h3","mgrs","none"].includes(t)?h.map.grid={kind:t,resolution:Number(be.get("res")??(t==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}$n(h.map.grid.kind,h.map.grid.resolution),be.get("view")||await Xm(),h.map.mode!=="graph"?await Ta(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",ft(),Bm(L("#layers-search")?.value||"")}window.__explore.setMapMode=Ta;window.__explore.setGrid=$n;window.__explore.ensureMap=Nr;window.__explore.mapSync=()=>{Tt=0,pn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){let t=de("/api/explore/core/config").catch(
()=>null);await Qp(),await new Promise(r=>requestAnimationFrame(r)),L("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",Ac(),UT(),$T();let n=await t;Xl({config:n,S:h,graph:N,store:ka,api:de,toast:te,setStatus:Sa,addItems:Er,applyVisibility:xe,applyHighlight:gt,restyleNode:at,restyleEdge:Mr,restyleAll:Pt,select:It,clearSelection:Un,selectAllVisible:im,pin:_r,fitCamera:No,focusNode:So,runLayout:Ue,captureState:Io,refreshViews:()=>gn(),renderer:()=>B,scheduleLabelPlan:Ve,label:r=>Fn(N.getNodeAttribute(r,"item"))}),Cp({config:n,S:h,graph:N,api:de,toast:te,setStatus:Sa,applyVisibility:xe,addItems:Er,animateTo:cm,renderer:()=>B,core:fo}),window.__explore.scale=po;let a=be.get("scope")||n?.scope||"auto";if(h.core.scope=a==="focus"||a==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?
"focus":"full",document.body.dataset.scope=h.core.scope,await PT(),h.core.scope==="focus"){let r=be.get("seeds")?.split(",").filter(Boolean)||[];r.length?await nt(r,{hops:Number(be.get("hops")||1),maxNodes:Number(be.get("max")||L("#expand-limit").value||500),quiet:!0}):te(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),gr()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||N.order>h.scale.autoAbove))&&await vr(),ba(),h.scale.bundle.on&&vo(!0),ok().catch(r=>console.warn("processor overlay",r)),lk().catch(r=>console.warn("entity resolution",r));for(let r of["nodeAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])N.on(r,Ve);requestAnimationFrame(
xm),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",Tc(),requestAnimationFrame(()=>{cp({$:L,toast:te,ensureMap:Nr,setMapMode:Ta,mapView:()=>h.map.view,send:Ec});let r=()=>Um(!1),i=L("#models-brain");i&&(i.onclick=r);let o=L("#models-layers");o&&(o.onclick=r);let s=L("#models-close");s&&(s.onclick=()=>L("#models-dialog")?.close?.()),mk()}),await wk().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await ik(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
