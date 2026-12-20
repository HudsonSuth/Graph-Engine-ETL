var pm=Object.create;var Io=Object.defineProperty;var mm=Object.getOwnPropertyDescriptor;var ym=Object.getOwnPropertyNames;var vm=Object.getPrototypeOf,bm=Object.prototype.hasOwnProperty;var Fe=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},xm=(e,n)=>{for(var t in n)Io(e,t,{get:n[t],enumerable:!0})},Sm=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of ym(n))!bm.call(e,i)&&i!==t&&Io(e,i,{get:()=>n[i],enumerable:!(a=mm(n,i))||a.enumerable});return e};var je=(e,n,t)=>(t=e!=null?pm(vm(e)):{},Sm(n||!e||!e.__esModule?Io(t,"default",{value:e,enumerable:!0}):t,e));var Vt=Fe((yT,No)=>{"use strict";var Wn=typeof Reflect=="object"?Reflect:null,kc=Wn&&typeof Wn.apply=="function"?Wn.apply:function(n,t,a){return Function.prototype.apply.call(n,t,a)},Mi;Wn&&typeof Wn.ownKeys=="function"?Mi=Wn.ownKeys:Object.getOwnPropertySymbols?Mi=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:Mi=function(n){return Object.getOwnPropertyNames(n)};function Tm(e){console&&console.warn&&console.warn(e)}var wc=Number.isNaN||function(n){return n!==n};function ye(){ye.init.call(this)}No.exports=ye;No.exports.once=Em;ye.EventEmitter=ye;ye.prototype._events=void 0;ye.prototype._eventsCount=0;ye.prototype._maxListeners=void 0;var _c=10;function Pi(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(ye,"defaultMaxListeners",{enumerable:!0,get:function(){return _c},set:function(e){if(typeof e!="number"||e<0||wc(e))throw new RangeError('The value\
 of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");_c=e}});ye.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ye.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||wc(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function Ec(e){return e._maxListeners===void 0?ye.defaultMaxListeners:e._maxListeners}ye.prototype.getMaxListeners=function(){return Ec(this)};ye.prototype.emit=function(n){for(var t=[],a=1;a<arguments.length;a++)t.push(arguments[a]);var i=n==="error",r=this._events;if(r!==void 0)i=i&&r.error===void 0;else if(!i)return!1;if(i){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=r[n];if(l===
void 0)return!1;if(typeof l=="function")kc(l,this,t);else for(var c=l.length,u=Dc(l,c),a=0;a<c;++a)kc(u[a],this,t);return!0};function Ac(e,n,t,a){var i,r,o;if(Pi(t),r=e._events,r===void 0?(r=e._events=Object.create(null),e._eventsCount=0):(r.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),r=e._events),o=r[n]),o===void 0)o=r[n]=t,++e._eventsCount;else if(typeof o=="function"?o=r[n]=a?[t,o]:[o,t]:a?o.unshift(t):o.push(t),i=Ec(e),i>0&&o.length>i&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,Tm(s)}return e}ye.prototype.addListener=function(n,t){return Ac(this,n,t,!1)};ye.prototype.on=ye.prototype.addListener;ye.prototype.prependListener=function(n,t){return Ac(this,n,t,!0)};function km(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.
fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Cc(e,n,t){var a={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},i=km.bind(a);return i.listener=t,a.wrapFn=i,i}ye.prototype.once=function(n,t){return Pi(t),this.on(n,Cc(this,n,t)),this};ye.prototype.prependOnceListener=function(n,t){return Pi(t),this.prependListener(n,Cc(this,n,t)),this};ye.prototype.removeListener=function(n,t){var a,i,r,o,s;if(Pi(t),i=this._events,i===void 0)return this;if(a=i[n],a===void 0)return this;if(a===t||a.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete i[n],i.removeListener&&this.emit("removeListener",n,a.listener||t));else if(typeof a!="function"){for(r=-1,o=a.length-1;o>=0;o--)if(a[o]===t||a[o].listener===t){s=a[o].listener,r=o;break}if(r<0)return this;r===0?a.shift():_m(a,r),a.length===1&&(i[n]=a[0]),i.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};ye.prototype.off=ye.prototype.removeListener;
ye.prototype.removeAllListeners=function(n){var t,a,i;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[n]),this;if(arguments.length===0){var r=Object.keys(a),o;for(i=0;i<r.length;++i)o=r[i],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=a[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(i=t.length-1;i>=0;i--)this.removeListener(n,t[i]);return this};function Rc(e,n,t){var a=e._events;if(a===void 0)return[];var i=a[n];return i===void 0?[]:typeof i=="function"?t?[i.listener||i]:[i]:t?wm(i):Dc(i,i.length)}ye.prototype.listeners=function(n){return Rc(this,n,!0)};ye.prototype.rawListeners=function(n){return Rc(this,n,!1)};ye.listenerCount=function(e,n){return typeof e.listenerCount==
"function"?e.listenerCount(n):Lc.call(e,n)};ye.prototype.listenerCount=Lc;function Lc(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ye.prototype.eventNames=function(){return this._eventsCount>0?Mi(this._events):[]};function Dc(e,n){for(var t=new Array(n),a=0;a<n;++a)t[a]=e[a];return t}function _m(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function wm(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function Em(e,n){return new Promise(function(t,a){function i(o){e.removeListener(n,r),a(o)}function r(){typeof e.removeListener=="function"&&e.removeListener("error",i),t([].slice.call(arguments))}Mc(e,n,r,{once:!0}),n!=="error"&&Am(e,i,{once:!0})})}function Am(e,n,t){typeof e.on=="function"&&Mc(e,"error",n,t)}function Mc(e,n,t,a){if(typeof e.on=="function")a.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function i(r){a.once&&e.removeEventListener(
n,i),t(r)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var bn=Fe((DT,yu)=>{yu.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var qs=Fe(Wr=>{function _x(e){return typeof e!="number"||isNaN(e)?1:e}function wx(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return i(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r),t}function zh(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return i(s)},t.fromPartialEntry=t.fromEntry,
t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},t.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},t.fromMinimalEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r,t.fromMinimalEntry=r),t}Wr.createNodeValueGetter=wx;Wr.createEdgeValueGetter=zh;Wr.createEdgeWeightGetter=function(e){return zh(e,_x)}});var Uh=Fe((qk,Wh)=>{var Le=0,ke=1,he=2,fe=3,Wt=4,Ut=5,pe=6,Gh=7,Ur=8,Oh=9,Ex=0,Ax=1,Cx=2,Ie=0,ot=1,We=2,Rn=3,tn=4,we=5,He=6,_t=7,wt=8,Bh=3,yt=10,Rx=3,Oe=9,Ks=10;Wh.exports=function(n,t,a){var i,r,o,s,l,c,u,d,f,g,p=t.length,v=a.length,y=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,b,x,T,S,k,E,w,_=[];for(o=0;o<p;o+=yt)t[o+Wt]=t[o+he],t[o+Ut]=t[o+fe],t[o+he]=0,t[o+fe]=0;if(n.outboundAttractionDistribution){for(b=0,o=0;o<p;o+=yt)b+=t[o+pe];b/=p/yt}if(n.barnesHutOptimize){var C=1/0,P=-1/0,A=1/0,D=-1/0,R,I,O;for(o=0;o<p;o+=yt)C=Math.min(C,t[o+Le]),P=Math.max(P,t[o+Le]),A=Math.min(A,t[o+ke]),D=Math.max(D,t[o+ke]);var N=P-C,F=D-A;for(N>F?(A-=(N-F)/2,D=A+N):(C-=(F-N)/2,P=C+F),_[0+Ie]=-1,_[0+ot]=(C+P)/2,_[0+We]=(A+D)/2,_[0+Rn]=Math.max(P-C,D-A),_[0+tn]=-1,_[0+we]=-1,_[0+He]=0,_[0+_t]=0,_[0+wt]=0,i=1,o=0;o<p;o+=yt)for(r=0,O=Bh;;)if(_[r+we]>=0){t[o+Le]<_[r+ot]?t[o+ke]<_[r+We]?R=_[r+we]:R=_[r+we]+Oe:t[o+ke]<_[r+We]?R=_[r+we]+Oe*2:R=_[r+we]+Oe*3,_[r+_t]=(_[r+_t]*_[r+He]+t[o+Le]*t[o+pe])/(_[r+He]+
t[o+pe]),_[r+wt]=(_[r+wt]*_[r+He]+t[o+ke]*t[o+pe])/(_[r+He]+t[o+pe]),_[r+He]+=t[o+pe],r=R;continue}else if(_[r+Ie]<0){_[r+Ie]=o;break}else{if(_[r+we]=i*Oe,d=_[r+Rn]/2,f=_[r+we],_[f+Ie]=-1,_[f+ot]=_[r+ot]-d,_[f+We]=_[r+We]-d,_[f+Rn]=d,_[f+tn]=f+Oe,_[f+we]=-1,_[f+He]=0,_[f+_t]=0,_[f+wt]=0,f+=Oe,_[f+Ie]=-1,_[f+ot]=_[r+ot]-d,_[f+We]=_[r+We]+d,_[f+Rn]=d,_[f+tn]=f+Oe,_[f+we]=-1,_[f+He]=0,_[f+_t]=0,_[f+wt]=0,f+=Oe,_[f+Ie]=-1,_[f+ot]=_[r+ot]+d,_[f+We]=_[r+We]-d,_[f+Rn]=d,_[f+tn]=f+Oe,_[f+we]=-1,_[f+He]=0,_[f+_t]=0,_[f+wt]=0,f+=Oe,_[f+Ie]=-1,_[f+ot]=_[r+ot]+d,_[f+We]=_[r+We]+d,_[f+Rn]=d,_[f+tn]=_[r+tn],_[f+we]=-1,_[f+He]=0,_[f+_t]=0,_[f+wt]=0,i+=4,t[_[r+Ie]+Le]<_[r+ot]?t[_[r+Ie]+ke]<_[r+We]?R=_[r+we]:R=_[r+we]+Oe:t[_[r+Ie]+ke]<_[r+We]?R=_[r+we]+Oe*2:R=_[r+we]+Oe*3,_[r+He]=t[_[r+Ie]+pe],_[r+_t]=t[_[r+Ie]+Le],_[r+wt]=t[_[r+Ie]+ke],_[R+Ie]=_[r+Ie],_[r+Ie]=-1,t[o+Le]<_[r+ot]?t[o+ke]<_[r+We]?I=_[r+we]:I=_[r+we]+Oe:t[o+ke]<_[r+We]?I=_[r+we]+Oe*2:I=_[r+we]+Oe*3,R===I)if(O--){r=R;continue}else{O=Bh;break}
_[I+Ie]=o;break}}if(n.barnesHutOptimize)for(x=n.scalingRatio,o=0;o<p;o+=yt)for(r=0;;)if(_[r+we]>=0)if(E=Math.pow(t[o+Le]-_[r+_t],2)+Math.pow(t[o+ke]-_[r+wt],2),g=_[r+Rn],4*g*g/E<m){if(T=t[o+Le]-_[r+_t],S=t[o+ke]-_[r+wt],y===!0?E>0?(w=x*t[o+pe]*_[r+He]/E,t[o+he]+=T*w,t[o+fe]+=S*w):E<0&&(w=-x*t[o+pe]*_[r+He]/Math.sqrt(E),t[o+he]+=T*w,t[o+fe]+=S*w):E>0&&(w=x*t[o+pe]*_[r+He]/E,t[o+he]+=T*w,t[o+fe]+=S*w),r=_[r+tn],r<0)break;continue}else{r=_[r+we];continue}else{if(c=_[r+Ie],c>=0&&c!==o&&(T=t[o+Le]-t[c+Le],S=t[o+ke]-t[c+ke],E=T*T+S*S,y===!0?E>0?(w=x*t[o+pe]*t[c+pe]/E,t[o+he]+=T*w,t[o+fe]+=S*w):E<0&&(w=-x*t[o+pe]*t[c+pe]/Math.sqrt(E),t[o+he]+=T*w,t[o+fe]+=S*w):E>0&&(w=x*t[o+pe]*t[c+pe]/E,t[o+he]+=T*w,t[o+fe]+=S*w)),r=_[r+tn],r<0)break;continue}else for(x=n.scalingRatio,s=0;s<p;s+=yt)for(l=0;l<s;l+=yt)T=t[s+Le]-t[l+Le],S=t[s+ke]-t[l+ke],y===!0?(E=Math.sqrt(T*T+S*S)-t[s+Ur]-t[l+Ur],E>0?(w=x*t[s+pe]*t[l+pe]/E/E,t[s+he]+=T*w,t[s+fe]+=S*w,t[l+he]-=T*w,t[l+fe]-=S*w):E<0&&(w=100*x*t[s+pe]*t[l+pe],t[s+
he]+=T*w,t[s+fe]+=S*w,t[l+he]-=T*w,t[l+fe]-=S*w)):(E=Math.sqrt(T*T+S*S),E>0&&(w=x*t[s+pe]*t[l+pe]/E/E,t[s+he]+=T*w,t[s+fe]+=S*w,t[l+he]-=T*w,t[l+fe]-=S*w));for(f=n.gravity/n.scalingRatio,x=n.scalingRatio,o=0;o<p;o+=yt)w=0,T=t[o+Le],S=t[o+ke],E=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),n.strongGravityMode?E>0&&(w=x*t[o+pe]*f):E>0&&(w=x*t[o+pe]*f/E),t[o+he]-=T*w,t[o+fe]-=S*w;for(x=1*(n.outboundAttractionDistribution?b:1),u=0;u<v;u+=Rx)s=a[u+Ex],l=a[u+Ax],d=a[u+Cx],k=Math.pow(d,n.edgeWeightInfluence),T=t[s+Le]-t[l+Le],S=t[s+ke]-t[l+ke],y===!0?(E=Math.sqrt(T*T+S*S)-t[s+Ur]-t[l+Ur],n.linLogMode?n.outboundAttractionDistribution?E>0&&(w=-x*k*Math.log(1+E)/E/t[s+pe]):E>0&&(w=-x*k*Math.log(1+E)/E):n.outboundAttractionDistribution?E>0&&(w=-x*k/t[s+pe]):E>0&&(w=-x*k)):(E=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),n.linLogMode?n.outboundAttractionDistribution?E>0&&(w=-x*k*Math.log(1+E)/E/t[s+pe]):E>0&&(w=-x*k*Math.log(1+E)/E):n.outboundAttractionDistribution?(E=1,w=-x*k/t[s+pe]):(E=1,w=-x*k)),E>0&&(t[s+he]+=
T*w,t[s+fe]+=S*w,t[l+he]-=T*w,t[l+fe]-=S*w);var z,U,K,V,ae,J;if(y===!0)for(o=0;o<p;o+=yt)t[o+Oh]!==1&&(z=Math.sqrt(Math.pow(t[o+he],2)+Math.pow(t[o+fe],2)),z>Ks&&(t[o+he]=t[o+he]*Ks/z,t[o+fe]=t[o+fe]*Ks/z),U=t[o+pe]*Math.sqrt((t[o+Wt]-t[o+he])*(t[o+Wt]-t[o+he])+(t[o+Ut]-t[o+fe])*(t[o+Ut]-t[o+fe])),K=Math.sqrt((t[o+Wt]+t[o+he])*(t[o+Wt]+t[o+he])+(t[o+Ut]+t[o+fe])*(t[o+Ut]+t[o+fe]))/2,V=.1*Math.log(1+K)/(1+Math.sqrt(U)),ae=t[o+Le]+t[o+he]*(V/n.slowDown),t[o+Le]=ae,J=t[o+ke]+t[o+fe]*(V/n.slowDown),t[o+ke]=J);else for(o=0;o<p;o+=yt)t[o+Oh]!==1&&(U=t[o+pe]*Math.sqrt((t[o+Wt]-t[o+he])*(t[o+Wt]-t[o+he])+(t[o+Ut]-t[o+fe])*(t[o+Ut]-t[o+fe])),K=Math.sqrt((t[o+Wt]+t[o+he])*(t[o+Wt]+t[o+he])+(t[o+Ut]+t[o+fe])*(t[o+Ut]+t[o+fe]))/2,V=t[o+Gh]*Math.log(1+K)/(1+Math.sqrt(U)),t[o+Gh]=Math.min(1,Math.sqrt(V*(Math.pow(t[o+he],2)+Math.pow(t[o+fe],2))/(1+Math.sqrt(U)))),ae=t[o+Le]+t[o+he]*(V/n.slowDown),t[o+Le]=ae,J=t[o+ke]+t[o+fe]*(V/n.slowDown),t[o+ke]=J);return{}}});var Hh=Fe(nn=>{var Qa=10,$h=3;nn.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,a,i;for(t=0,i=n.length;t<i;t++)if(n[t])for(a in n[t])e[a]=n[t][a];return e};nn.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a \
boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};nn.graphToByteArrays=function(e,n){var t=e.order,a=e.size,i={},r,o=new Float32Array(t*Qa),s=new Float32Array(a*$h);return r=0,e.forEachNode(function(l,c){i[l]=r,o[r]=c.x,o[r+1]=c.y,o[r+2]=0,o[r+3]=0,o[r+4]=0,o[r+5]=0,o[r+6]=1,o[r+7]=1,o[r+8]=c.size||1,o[r+9]=c.fixed?1:0,r+=Qa}),r=0,e.forEachEdge(function(l,c,u,d,f,g,p){var v=i[u],y=i[d],m=n(l,c,u,d,f,g,p);o[v+6]+=m,o[y+6]+=m,s[r]=v,s[r+1]=y,s[r+2]=m,r+=$h}),{nodes:o,edges:s}};nn.assignLayoutChanges=function(e,n,t){
var a=0;e.updateEachNodeAttributes(function(i,r){return r.x=n[a],r.y=n[a+1],a+=Qa,t?t(i,r):r})};nn.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(a,i){n[t]=i.x,n[t+1]=i.y,t+=Qa})};nn.collectLayoutChanges=function(e,n,t){for(var a=e.nodes(),i={},r=0,o=0,s=n.length;r<s;r+=Qa){if(t){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=n[r],l.y=n[r+1],l=t(a[o],l),i[a[o]]={x:l.x,y:l.y}}else i[a[o]]={x:n[r],y:n[r+1]};o++}return i};nn.createWorker=function(n){var t=window.URL||window.webkitURL,a=n.toString(),i=t.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),r=new Worker(i);return t.revokeObjectURL(i),r}});var Vh=Fe((Xk,jh)=>{jh.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var Ys=Fe((Yk,Kh)=>{var Lx=bn(),Dx=qs().createEdgeWeightGetter,Mx=Uh(),ei=Hh(),Px=Vh();function qh(e,n,t){if(!Lx(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var a=t.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var i=Dx("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,r=typeof t.outputReducer=="function"?t.outputReducer:null,o=ei.assign({},Px,t.settings),s=ei.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=ei.graphToByteArrays(n,i),c;for(c=0;c<a;c++)Mx(o,l.nodes,l.edges);if(e){ei.assignLayoutChanges(n,l.nodes,r);return}return ei.collectLayoutChanges(n,l.nodes)}function Ix(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,
scalingRatio:10,slowDown:1+Math.log(n)}}var Xs=qh.bind(null,!1);Xs.assign=qh.bind(null,!0);Xs.inferSettings=Ix;Kh.exports=Xs});var Zs=Fe((Zk,Yh)=>{function Nx(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function Xh(e,n){e=e||{};var t={};for(var a in n){var i=e[a],r=n[a];if(!Nx(r)){t[a]=Xh(i,r);continue}i===void 0?t[a]=r:t[a]=i}return t}Yh.exports=Xh});var Jh=Fe((Jk,Zh)=>{var Fx=bn();Zh.exports=function(n){if(!Fx(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var Js=Fe((Qk,Qh)=>{function Et(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Et.prototype[Symbol.iterator]=function(){return this});Et.of=function(){var e=arguments,n=e.length,t=0;return new Et(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Et.empty=function(){var e=new Et(function(){return{done:!0}});return e};Et.fromSequence=function(e){var n=0,t=e.length;return new Et(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Et.is=function(e){return e instanceof Et?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};Qh.exports=Et});var $r=Fe(At=>{var zx=Math.pow(2,8)-1,Gx=Math.pow(2,16)-1,Ox=Math.pow(2,32)-1,Bx=Math.pow(2,7)-1,Wx=Math.pow(2,15)-1,Ux=Math.pow(2,31)-1;At.getPointerArray=function(e){var n=e-1;if(n<=zx)return Uint8Array;if(n<=Gx)return Uint16Array;if(n<=Ox)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};At.getSignedPointerArray=function(e){var n=e-1;return n<=Bx?Int8Array:n<=Wx?Int16Array:n<=Ux?Int32Array:Float64Array};At.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var $x={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};At.getMinimalRepresentation=function(e,n){var t=null,a=0,i,r,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],r=At.getNumberType(o),i=$x[r.name],i>a&&(a=i,t=r);return t};At.isTypedArray=function(e){return typeof ArrayBuffer<
"u"&&ArrayBuffer.isView(e)};At.concat=function(){var e=0,n,t,a;for(n=0,a=arguments.length;n<a;n++)e+=arguments[n].length;var i=new arguments[0].constructor(e);for(n=0,t=0;n<a;n++)i.set(arguments[n],t),t+=arguments[n].length;return i};At.indices=function(e){for(var n=At.getPointerArray(e),t=new n(e),a=0;a<e;a++)t[a]=a;return t}});var tf=Fe((t_,ef)=>{var Qs=Js(),Hx=$r().getPointerArray;function Be(e,n){arguments.length<2&&(n=e,e=Array);var t=Hx(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}Be.prototype.clear=function(){this.size=0};Be.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};Be.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};Be.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};Be.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.sparse[n]=this.sparse[e],this.size--,!0)};Be.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};Be.prototype.keys=function(){
var e=this.size,n=this.dense,t=0;return new Qs(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Be.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new Qs(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Be.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,a=0;return new Qs(function(){if(a<e){var i=[n[a],t[a]];return a++,{value:i}}return{done:!0}})};typeof Symbol<"u"&&(Be.prototype[Symbol.iterator]=Be.prototype.entries);Be.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);return Object.defineProperty(e,"constructor",{value:Be,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Be.prototype[Symbol.for("nodejs.util.inspect.custom")]=Be.prototype.inspect);ef.exports=Be});var af=Fe((n_,nf)=>{var jx=Js(),Vx=$r().getPointerArray;function Je(e){var n=Vx(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}Je.prototype.clear=function(){this.start=0,this.size=0};Je.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};Je.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};Je.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};Je.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.
capacity,a=this.size,i=this.start,r=0;r<a;)e.call(n,this.dense[i],r,this),i++,r++,i===t&&(i=0)};Je.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,a=this.start,i=0;return new jx(function(){if(i>=t)return{done:!0};var r=e[a];return a++,i++,a===n&&(a=0),{value:r,done:!1}})};typeof Symbol<"u"&&(Je.prototype[Symbol.iterator]=Je.prototype.values);Je.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:Je,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(Je.prototype[Symbol.for("nodejs.util.inspect.custom")]=Je.prototype.inspect);nf.exports=Je});var lf=Fe((a_,sf)=>{function rf(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var of=rf(Math.random);of.createRandomIndex=rf;sf.exports=of});var ff=Fe(el=>{var an=$r(),cf=Zs(),uf=qs().createEdgeWeightGetter,df=Symbol.for("nodejs.util.inspect.custom"),hf={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Ee(e,n){n=cf(n,hf);var t=n.resolution,a=uf(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=an.getPointerArray(i),o=an.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:an.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,v,y,m,b,x){
if(c=a(g,p,v,y,m,b,x),v=l[v],y=l[y],f.M+=c,v===y)f.totalWeights[v]+=c*2,f.loops[v]=c*2;else{f.totalWeights[v]+=c,f.totalWeights[y]+=c;var T=--f.starts[v],S=--f.starts[y];f.neighborhood[T]=y,f.neighborhood[S]=v,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ee.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var a=this.unused[--this.U],i=this.loops[e];return this.totalWeights[t]-=n+i,this.totalWeights[a]+=n+i,this.belongings[e]=a,this.counts[t]--,this.counts[a]++,a};Ee.prototype.move=function(e,n,t){var a=this.belongings[e],i=this.loops[e];this.totalWeights[a]-=n+i,this.totalWeights[t]+=n+i,this.belongings[e]=t;var r=this.counts[a]--===1;this.counts[t]++,r&&(this.unused[this.U++]=a)};Ee.prototype.computeNodeDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};Ee.prototype.expensiveIsolate=
function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};Ee.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};Ee.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var p,v;if(this.keepDendrogram){for(p=this.dendrogram[this.level],v=new(an.getPointerArray(a))(t),r=0;r<t;r++)v[r]=this.belongings[p[r]];this.dendrogram.push(v)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],f=e[u],g=f.adj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],g=f.adj,u=+u,this.totalWeights[u]=
f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in g)this.neighborhood[c]=+d,this.weights[c]=g[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};Ee.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.starts[t+1];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return r};Ee.prototype.delta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-r*n*this.resolution/(2*i*i)};Ee.prototype.deltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-(r-n)*n*this.resolution/(2*i*i)};Ee.prototype.fastDelta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*r*this.resolution/(2*i)};Ee.
prototype.fastDeltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*(r-n)*this.resolution/(2*i)};Ee.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ee.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};Ee.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)n[this.nodes[a]]=t[a];return n};Ee.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)this.graph.setNodeAttribute(this.nodes[a],e,t[a])};Ee.prototype[df]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ee,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,
e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function De(e,n){n=cf(n,hf);var t=n.resolution,a=uf(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=an.getPointerArray(i),o=an.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:an.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.offsets=new r(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=
new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.outDegreeWithoutSelfLoops(g),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(g),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,v,y,m,b,x){if(c=a(g,p,v,y,m,b,x),v=l[v],y=l[y],f.M+=c,v===y)f.loops[v]+=c,f.totalInWeights[v]+=c,f.totalOutWeights[v]+=c;else{f.totalOutWeights[v]+=c,f.totalInWeights[y]+=c;var T=--f.starts[v],S=--f.offsets[y];f.neighborhood[T]=y,f.neighborhood[S]=v,f.weights[T]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}De.prototype.bounds=Ee.prototype.bounds;De.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};De.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};De.prototype.project=Ee.prototype.project;De.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.
C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};De.prototype.projectOut=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(i){return e.nodes[i]})}),n};De.prototype.isolate=function(e,n,t){var a=this.belongings[e];if(this.counts[a]===1)return a;var i=this.unused[--this.U],r=this.loops[e];return this.totalInWeights[a]-=n+r,this.totalInWeights[i]+=n+r,this.totalOutWeights[a]-=t+r,this.totalOutWeights[i]+=t+r,this.belongings[e]=i,this.counts[a]--,this.counts[i]++,i};De.prototype.move=function(e,n,t,a){var i=this.belongings[e],r=this.loops[e];this.totalInWeights[i]-=n+r,this.totalInWeights[a]+=n+r,this.totalOutWeights[i]-=t+r,this.totalOutWeights[a]+=t+r,this.belongings[e]=a;var o=this.counts[i]--===1;this.counts[a]++,o&&(this.unused[this.U++]=i)};De.prototype.computeNodeInDegree=function(e){var n,t,a,i=0;
for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};De.prototype.computeNodeOutDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)a=this.weights[n],i+=a;return i};De.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,t,a,n)};De.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g,p,v,y,m;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(an.getPointerArray(a))(t),r=0;r<t;r++)x[r]=this.belongings[b[r]];this.dendrogram.push(x)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],g=this.offsets[r],f=e[u],y=f.inAdj,m=
f.outAdj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],p=o<g,v=p?m:y,u===d){p&&(f.internalWeights+=this.weights[o]);continue}d in v||(v[d]=0),v[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],y=f.inAdj,m=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in m)this.neighborhood[c]=+d,this.weights[c]=m[d],i++,c++;this.offsets[u]=c;for(d in y)this.neighborhood[c]=+d,this.weights[c]=y[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};De.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.offsets[t];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-this.totalInWeights[t]*
this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return r};De.prototype.delta=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*o+n*s)*this.resolution/(r*r)};De.prototype.deltaWithOwnCommunity=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*(o-n)+n*(s-t))*this.resolution/(r*r)};De.prototype.collect=Ee.prototype.collect;De.prototype.assign=Ee.prototype.assign;De.prototype[df]=function(){var e={};Object.defineProperty(e,"constructor",{value:De,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.
slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};el.UndirectedLouvainIndex=Ee;el.DirectedLouvainIndex=De});var xf=Fe((r_,bf)=>{var qx=Zs(),Kx=bn(),Xx=Jh(),gf=tf(),pf=af(),mf=lf().createRandomIndex,yf=ff(),Yx=yf.UndirectedLouvainIndex,Zx=yf.DirectedLouvainIndex,vf={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function Hr(e,n,t){var a=e.get(n);typeof a>"u"&&(a=0),a+=t,e.set(n,a)}var Jx=1e-10;function jr(e,n,t,a,i){return Math.abs(a-i)<Jx?e===n?!1:t>e:a>i}function Qx(e,n,t){var a=new Yx(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),i=mf(t.rng),r=!0,o=!0,s,l,c=new gf(Float64Array,a.C),u,d,f,g,p,v,y,m,b,x,T,S,k,E,w,_,C=0,P=0,A=[],D,R;for(t.fastLocalMoves&&(u=new pf(a.C));r;){if(x=a.C,r=!1,o=!0,t.fastLocalMoves){for(R=0,v=t.randomWalk?i(x):0,y=0;y<x;y++,v++)m=v%x,u.enqueue(m);for(;u.size!==0;){for(m=u.dequeue(),P++,T=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],T+=g,Hr(c,l,g);for(E=a.fastDeltaWithOwnCommunity(m,T,c.get(
s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],C++,_=a.fastDelta(m,T,S,l),w=jr(k,s,l,_,E),w&&(E=_,k=l));if(E<0){if(k=a.isolate(m,T),k===s)continue}else{if(k===s)continue;a.move(m,T,k)}for(r=!0,R++,d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],l=a.belongings[b],l!==k&&u.enqueue(b)}A.push(R)}else for(D=[],A.push(D);o;){for(o=!1,R=0,v=t.randomWalk?i(x):0,y=0;y<x;y++,v++){for(m=v%x,P++,T=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],T+=g,Hr(c,l,g);for(E=a.fastDeltaWithOwnCommunity(m,T,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],C++,_=a.fastDelta(m,T,S,l),w=jr(k,s,l,_,E),w&&(E=_,k=l));if(E<0){if(k=a.isolate(m,T),k===s)continue}else{if(k===s)continue;a.move(m,T,k)}o=!0,R++}D.push(R),r=o||r}r&&a.zoomOut()}var I={index:a,deltaComputations:C,nodesVisited:P,moves:A};return I}function e1(e,n,t){var a=new Zx(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),
i=mf(t.rng),r=!0,o=!0,s,l,c=new gf(Float64Array,a.C),u,d,f,g,p,v,y,m,b,x,T,S,k,E,w,_,C,P,A,D=0,R=0,I=[],O,N;for(t.fastLocalMoves&&(u=new pf(a.C));r;){if(S=a.C,r=!1,o=!0,t.fastLocalMoves){for(N=0,m=t.randomWalk?i(S):0,b=0;b<S;b++,m++)x=m%S,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),R++,k=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],g=a.offsets[x];d<f;d++)p=d<g,T=a.neighborhood[d],v=a.weights[d],l=a.belongings[T],p?E+=v:k+=v,Hr(c,l,v);for(C=a.deltaWithOwnCommunity(x,k,E,c.get(s)||0,s),_=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(w=c.vals[y],D++,A=a.delta(x,k,E,w,l),P=jr(_,s,l,A,C),P&&(C=A,_=l));if(C<0){if(_=a.isolate(x,k,E),_===s)continue}else{if(_===s)continue;a.move(x,k,E,_)}for(r=!0,N++,d=a.starts[x],f=a.starts[x+1];d<f;d++)T=a.neighborhood[d],l=a.belongings[T],l!==_&&u.enqueue(T)}I.push(N)}else for(O=[],I.push(O);o;){for(o=!1,N=0,m=t.randomWalk?i(S):0,b=0;b<S;b++,m++){for(x=m%S,R++,k=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],f=a.starts[x+1],g=a.offsets[x];d<
f;d++)p=d<g,T=a.neighborhood[d],v=a.weights[d],l=a.belongings[T],p?E+=v:k+=v,Hr(c,l,v);for(C=a.deltaWithOwnCommunity(x,k,E,c.get(s)||0,s),_=s,y=0;y<c.size;y++)l=c.dense[y],l!==s&&(w=c.vals[y],D++,A=a.delta(x,k,E,w,l),P=jr(_,s,l,A,C),P&&(C=A,_=l));if(C<0){if(_=a.isolate(x,k,E),_===s)continue}else{if(_===s)continue;a.move(x,k,E,_)}o=!0,N++}O.push(N),r=o||r}r&&a.zoomOut()}var F={index:a,deltaComputations:D,nodesVisited:R,moves:I};return F}function tl(e,n,t,a){if(!Kx(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var i=Xx(t);if(i==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=qx(a,vf);var r=0;if(t.size===0){if(e){t.forEachNode(function(d){t.setNodeAttribute(d,a.nodeCommunityAttribute,r++)});return}var o={};return t.forEachNode(function(d){o[d]=r++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=i==="undirected"?Qx:e1,l=s(n,t,a),c=l.index;if(!n){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Vr=tl.bind(null,!1,!1);Vr.assign=tl.bind(null,!0,!1);Vr.detailed=tl.bind(null,!1,!0);Vr.defaults=vf;bf.exports=Vr});var Fc=je(Vt(),1);function Cm(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let a in arguments[n])e[a]=arguments[n][a];return e}var Me=Cm;typeof Object.assign=="function"&&(Me=Object.assign);function nt(e,n,t,a){let i=e._nodes.get(n),r=null;return i&&(a==="mixed"?r=i.out&&i.out[t]||i.undirected&&i.undirected[t]:a==="directed"?r=i.out&&i.out[t]:r=i.undirected&&i.undirected[t]),r}function Ne(e){return typeof e=="object"&&e!==null}function zc(e){let n;for(n in e)return!1;return!0}function tt(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function ft(e,n,t){let a={enumerable:!0,configurable:!0};typeof t=="function"?a.get=t:(a.value=t,a.writable=!1),Object.defineProperty(e,n,a)}function Pc(e){return!(!Ne(e)||e.attributes&&!Array.isArray(e.attributes))}function Rm(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function It(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{
if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(a=n.next(),a.done){n=null;continue}break}while(!0);return a}}}function $n(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var wa=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class e extends wa{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},j=class e extends wa{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ee=class e extends wa{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Gc(e,n){this.key=e,this.attributes=n,this.clear()}Gc.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=
0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Oc(e,n){this.key=e,this.attributes=n,this.clear()}Oc.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Bc(e,n){this.key=e,this.attributes=n,this.clear()}Bc.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Hn(e,n,t,a,i){this.key=n,this.attributes=i,this.undirected=e,this.source=t,this.target=a}Hn.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&t===a)&&(this.target[n][t]=this)};Hn.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,a=this.target.key;this.undirected&&(e=n="undirected");let i=this.source[e],r=i[a];if(typeof r>"u"){i[a]=this,this.undirected&&t===a||(this.target[n][t]=this);return}r.previous=this,this.next=r,i[a]=this,this.target[n][t]=this};Hn.prototype.
detach=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),delete this.source[t][n],delete this.target[a][e]};Hn.prototype.detachMulti=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[a][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Wc=0,Uc=1,Lm=2,$c=3;function Nt(e,n,t,a,i,r,o){let s,l,c,u;if(a=""+a,t===Wc){if(s=e._nodes.get(a),!s)throw new j(`Graph.${n}: could not find the "${a}" node in the graph.`);c=i,u=r}else if(t===$c){if(i=""+i,l=e._edges.get(i),!l)throw new j(`Graph.${n}: could not find the "${i}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new j(`Graph.${n}: the "${a}" node is not attached to \
the "${i}" edge (${d}, ${f}).`);c=r,u=o}else{if(l=e._edges.get(a),!l)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`);t===Uc?s=l.source:s=l.target,c=i,u=r}return[s,c,u]}function Dm(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);return o.attributes[s]}}function Mm(e,n,t){e.prototype[n]=function(a,i){let[r]=Nt(this,n,t,a,i);return r.attributes}}function Pm(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);return o.attributes.hasOwnProperty(s)}}function Im(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Nt(this,n,t,a,i,r,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Nm(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Nt(this,n,t,a,i,r,o);if(typeof c!="function")throw new q(`Graph.${n}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),
this}}function Fm(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function zm(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);if(!Ne(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Gm(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);if(!Ne(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return Me(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Om(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Nt(this,n,t,a,i,r);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",
{key:o.key,type:"update",attributes:o.attributes}),this}}var Bm=[{name:e=>`get${e}Attribute`,attacher:Dm},{name:e=>`get${e}Attributes`,attacher:Mm},{name:e=>`has${e}Attribute`,attacher:Pm},{name:e=>`set${e}Attribute`,attacher:Im},{name:e=>`update${e}Attribute`,attacher:Nm},{name:e=>`remove${e}Attribute`,attacher:Fm},{name:e=>`replace${e}Attributes`,attacher:zm},{name:e=>`merge${e}Attributes`,attacher:Gm},{name:e=>`update${e}Attributes`,attacher:Om}];function Wm(e){Bm.forEach(function({name:n,attacher:t}){t(e,n("Node"),Wc),t(e,n("Source"),Uc),t(e,n("Target"),Lm),t(e,n("Opposite"),$c)})}function Um(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+
a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes[i]}}function $m(e,n,t){e.prototype[n]=function(a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let r=""+a,o=""+arguments[1];if(i=nt(this,r,o,t),!i)throw new j(`Graph.${n}: could not find an edge for the given path ("${r}" - "${o}").`)}else{if(t!==
"mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes}}function Hm(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this\
 key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes.hasOwnProperty(i)}}function jm(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=nt(this,s,l,t),!o)throw new j(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${n}: could not f\
ind the "${a}" edge in the graph.`)}return o.attributes[i]=r,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function Vm(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=nt(this,s,l,t),!o)throw new j(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new j(`Graph.${n}: could not find the "${a}" edge in \
the graph.`)}if(typeof r!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[i]=r(o.attributes[i]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function qm(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(
`Graph.${n}: could not find the "${a}" edge in the graph.`)}return delete r.attributes[i],this.emit("edgeAttributesUpdated",{key:r.key,type:"remove",attributes:r.attributes,name:i}),this}}function Km(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(`Graph.${n}: could not find the \
"${a}" edge in the graph.`)}if(!Ne(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return r.attributes=i,this.emit("edgeAttributesUpdated",{key:r.key,type:"replace",attributes:r.attributes}),this}}function Xm(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new j(
`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Ne(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return Me(r.attributes,i),this.emit("edgeAttributesUpdated",{key:r.key,type:"merge",attributes:r.attributes,data:i}),this}}function Ym(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new ee(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=nt(this,o,s,t),!r)throw new j(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new ee(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=
""+a,r=this._edges.get(a),!r)throw new j(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return r.attributes=i(r.attributes),this.emit("edgeAttributesUpdated",{key:r.key,type:"update",attributes:r.attributes}),this}}var Zm=[{name:e=>`get${e}Attribute`,attacher:Um},{name:e=>`get${e}Attributes`,attacher:$m},{name:e=>`has${e}Attribute`,attacher:Hm},{name:e=>`set${e}Attribute`,attacher:jm},{name:e=>`update${e}Attribute`,attacher:Vm},{name:e=>`remove${e}Attribute`,attacher:qm},{name:e=>`replace${e}Attributes`,attacher:Km},{name:e=>`merge${e}Attributes`,attacher:Xm},{name:e=>`update${e}Attributes`,attacher:Ym}];function Jm(e){Zm.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var Qm=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{
name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function ey(e,n,t,a){let i=!1;for(let r in n){if(r===a)continue;let o=n[r];if(i=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&i)return o.key}}function ty(e,n,t,a){let i,r,o,s=!1;for(let l in n)if(l!==a){i=n[l];do{if(r=i.source,o=i.target,s=t(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected),e&&s)return i.key;i=i.next}while(i!==void 0)}}function Fo(e,n){let t=Object.keys(e),a=t.length,i,r=0;return{[Symbol.iterator](){return this},next(){do if(i)i=i.next;else{if(r>=a)return{done:!0};let o=t[r++];if(o===n){i=void 0;continue}i=e[o]}while(!i);return{done:!1,value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected}}}}}
function ny(e,n,t,a){let i=n[t];if(!i)return;let r=i.source,o=i.target;if(a(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected)&&e)return i.key}function ay(e,n,t,a){let i=n[t];if(!i)return;let r=!1;do{if(r=a(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),e&&r)return i.key;i=i.next}while(i!==void 0)}function zo(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let i={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:i}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function iy(e,n){
if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,a=new Array(t),i=n==="undirected",r=e._edges.values(),o=0,s,l;for(;s=r.next(),s.done!==!0;)l=s.value,l.undirected===i&&(a[o++]=l.key);return a}function Hc(e,n,t,a){if(n.size===0)return;let i=t!=="mixed"&&t!==n.type,r=t==="undirected",o,s,l=!1,c=n._edges.values();for(;o=c.next(),o.done!==!0;){if(s=o.value,i&&s.undirected!==r)continue;let{key:u,attributes:d,source:f,target:g}=s;if(l=a(u,d,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return u}}function ry(e,n){if(e.size===0)return $n();let t=n!=="mixed"&&n!==e.type,a=n==="undirected",i=e._edges.values();return{[Symbol.iterator](){return this},next(){let r,o;for(;;){if(r=i.next(),r.done)return r;if(o=r.value,!(t&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,
undirected:o.undirected},done:!1}}}}function Go(e,n,t,a,i,r){let o=n?ty:ey,s;if(t!=="undirected"&&(a!=="out"&&(s=o(e,i.in,r),e&&s)||a!=="in"&&(s=o(e,i.out,r,a?void 0:i.key),e&&s))||t!=="directed"&&(s=o(e,i.undirected,r),e&&s))return s}function oy(e,n,t,a){let i=[];return Go(!1,e,n,t,a,function(r){i.push(r)}),i}function sy(e,n,t){let a=$n();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(a=It(a,Fo(t.in))),n!=="in"&&typeof t.out<"u"&&(a=It(a,Fo(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(a=It(a,Fo(t.undirected))),a}function Oo(e,n,t,a,i,r,o){let s=t?ay:ny,l;if(n!=="undirected"&&(typeof i.in<"u"&&a!=="out"&&(l=s(e,i.in,r,o),e&&l)||typeof i.out<"u"&&a!=="in"&&(a||i.key!==r)&&(l=s(e,i.out,r,o),e&&l))||n!=="directed"&&typeof i.undirected<"u"&&(l=s(e,i.undirected,r,o),e&&l))return l}function ly(e,n,t,a,i){let r=[];return Oo(!1,e,n,t,a,i,function(o){r.push(o)}),r}function cy(e,n,t,a){let i=$n();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&a in t.in&&(i=It(
i,zo(t.in,a))),typeof t.out<"u"&&n!=="in"&&a in t.out&&(n||t.key!==a)&&(i=It(i,zo(t.out,a)))),e!=="directed"&&typeof t.undirected<"u"&&a in t.undirected&&(i=It(i,zo(t.undirected,a))),i}function uy(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return iy(this,a);if(arguments.length===1){r=""+r;let s=this._nodes.get(r);if(typeof s>"u")throw new j(`Graph.${t}: could not find the "${r}" node in the graph.`);return oy(this.multi,a==="mixed"?this.type:a,i,s)}if(arguments.length===2){r=""+r,o=""+o;let s=this._nodes.get(r);if(!s)throw new j(`Graph.${t}:  could not find the "${r}" source node in the graph.`);if(!this._nodes.has(o))throw new j(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return ly(a,this.multi,i,s,o)}throw new q(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function dy(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+
t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,Hc(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new j(`Graph.${r}: could not find the "${c}" node in the graph.`);return Go(!1,this.multi,a==="mixed"?this.type:a,i,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new j(`Graph.${r}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new j(`Graph.${r}:  could not find the "${u}" target node in the graph.`);return Oo(!1,a,this.multi,i,f,u,d)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(
f);let g=0;c.push((p,v,y,m,b,x,T)=>{d[g++]=u(p,v,y,m,b,x,T)})}else d=[],c.push((f,g,p,v,y,m,b)=>{d.push(u(f,g,p,v,y,m,b))});return this[r].apply(this,c),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,g,p,v,y,m,b)=>{u(f,g,p,v,y,m,b)&&d.push(f)}),this[r].apply(this,c),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],
d=c[3],c=[c[0],c[1]]);let f=d;return c.push((g,p,v,y,m,b,x)=>{f=u(f,g,p,v,y,m,b,x)}),this[r].apply(this,c),f}}function hy(e,n){let{name:t,type:a,direction:i}=n,r="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,Hc(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new j(`Graph.${r}: could not find the "${l}" node in the graph.`);return Go(!0,this.multi,a==="mixed"?this.type:a,i,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new j(`Graph.${r}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new j(`Graph.${r}:  could not find the "${c}" target node in the graph.`);return Oo(!0,a,this.multi,i,d,c,u)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){
let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,v,y,m)=>c(d,f,g,p,v,y,m)),!!this[r].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,v,y,m)=>!c(d,f,g,p,v,y,m)),!this[r].apply(this,l)}}function fy(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return $n();if(!arguments.length)return ry(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${r}: could not find the "${o}" node in the graph.`);return sy(a,i,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new j(`Graph.${r}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new j(`Graph.${r}:  could not find the "${s}" target node in the graph.`);return cy(a,i,l,s)}throw new q(`Graph.${r}: too many argume\
nts (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function gy(e){Qm.forEach(n=>{uy(e,n),dy(e,n),hy(e,n),fy(e,n)})}var py=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Bi(){this.A=null,this.B=null}Bi.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};Bi.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function ka(e,n,t,a,i){for(let r in a){let o=a[r],s=o.source,l=o.target,c=s===t?l:s;if(n&&n.has(c.key))continue;let u=i(c.key,c.attributes);if(e&&u)return c.key}}function Bo(e,n,t,a,i){if(n!=="mixed"){if(n==="undirected")return ka(e,null,a,a.undirected,i);if(typeof t=="string")return ka(e,null,a,a[t],i)}let r=new Bi,o;if(n!==
"undirected"){if(t!=="out"){if(o=ka(e,null,a,a.in,i),e&&o)return o;r.wrap(a.in)}if(t!=="in"){if(o=ka(e,r,a,a.out,i),e&&o)return o;r.wrap(a.out)}}if(n!=="directed"&&(o=ka(e,r,a,a.undirected,i),e&&o))return o}function my(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let a=[];return Bo(!1,e,n,t,function(i){a.push(i)}),a}function _a(e,n,t){let a=Object.keys(t),i=a.length,r=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(r>=i)return e&&e.wrap(t),{done:!0};let s=t[a[r++]],l=s.source,c=s.target;if(o=l===n?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function yy(e,n,t){if(e!=="mixed"){if(e==="undirected")return _a(null,t,t.undirected);if(typeof n=="string")return _a(null,t,t[n])}let a=$n(),i=new Bi;return e!=="undirected"&&(n!=="out"&&(a=It(a,_a(i,t,t.in))),n!=="in"&&(a=It(a,_a(i,t,t.out)))),e!=="directed"&&(a=It(a,_a(i,t,t.undirected))),
a}function vy(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];r=""+r;let o=this._nodes.get(r);if(typeof o>"u")throw new j(`Graph.${t}: could not find the "${r}" node in the graph.`);return my(a==="mixed"?this.type:a,i,o)}}function by(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${r}: could not find the "${c}" node in the graph.`);Bo(!1,a==="mixed"?this.type:a,i,d,u)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(c,u){let d=[];return this[r](c,(f,g)=>{d.push(u(f,g))}),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(c,u){let d=[];return this[r](c,(f,g)=>{u(f,g)&&d.push(f)}),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new q(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[r](c,(g,p)=>{f=u(f,g,p)}),f}}function xy(e,n){let{name:t,type:a,direction:i}=n,r=t[0].toUpperCase()+t.slice(1,-1),o="find"+r;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new j(`Graph.${o}: could not find the "${c}" node in the graph.`);return Bo(!0,a==="mixed"?this.type:a,i,d,u)};let s="some"+r;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+r;e.prototype[l]=function(c,u){return!this[o](c,(f,g)=>!u(f,g))}}function Sy(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return $n();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new j(`Graph.${r}: could not fin\
d the "${o}" node in the graph.`);return yy(a==="mixed"?this.type:a,i,s)}}function Ty(e){py.forEach(n=>{vy(e,n),by(e,n),xy(e,n),Sy(e,n)})}function Ii(e,n,t,a,i){let r=a._nodes.values(),o=a.type,s,l,c,u,d,f,g;for(;s=r.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(n&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(t&&!p&&(g=i(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function ky(e,n){let t={key:e};return zc(n.attributes)||(t.attributes=Me({},n.attributes)),t}function _y(e,n,t){let a={key:n,source:t.source.key,target:t.target.key};return zc(t.attributes)||(a.attributes=Me({},t.attributes)),e==="mixed"&&t.undirected&&(a.undirected=
!0),a}function wy(e){if(!Ne(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function Ey(e){if(!Ne(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Ne(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid \
undirectedness information. Undirected should be boolean or omitted.")}var Ay=Rm(),Cy=new Set(["directed","undirected","mixed"]),Ic=new Set(["domain","_events","_eventsCount","_maxListeners"]),Ry=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],Ly={allowSelfLoops:!0,multi:!1,type:"mixed"};function Dy(e,n,t){if(t&&!Ne(t))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new ee(`Graph.addNode: the "${n}" node already exist in the graph.`);let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Nc(e,n,t){let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function jc(e,n,t,a,i,r,o,s){
if(!a&&e.type==="undirected")throw new ee(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ne(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(r=""+r,o=""+o,s=s||{},!e.allowSelfLoops&&r===o)throw new ee(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(r),c=e._nodes.get(o);if(!l)throw new j(`Graph.${n}: source node "${r}" not found.`);if(!c)throw new j(`Graph.${n}: target node "${o}" not found.`);let u={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new ee(`Graph.${n}: the "${i}" edge already exists in the graph.`);if(!e.multi&&(a?
typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ee(`Graph.${n}: an edge linking "${r}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Hn(a,i,l,c,s);e._edges.set(i,d);let f=r===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=i,e.emit("edgeAdded",u),i}function My(e,n,t,a,i,r,o,s,l){if(!a&&e.type==="undirected")throw new ee(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){
if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ne(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}r=""+r,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&r===o)throw new ee(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=e._nodes.get(r),d=e._nodes.get(o),f,g;if(!t&&(f=e._edges.get(i),f)){if((f.source.key!==r||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==r))throw new ee(`Graph.${n}: inconsistency detected when attempting to merge the "${i}" edge with "${r}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&u&&(g=a?u.undirected[o]:u.out[o]),g){let b=[g.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=g.attributes;g.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else Me(g.
attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let p={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new ee(`Graph.${n}: the "${i}" edge already exists in the graph.`);let v=!1,y=!1;u||(u=Nc(e,r,{}),v=!0,r===o&&(d=u,y=!0)),d||(d=Nc(e,o,{}),y=!0),f=new Hn(a,i,u,d,s),e._edges.set(i,f);let m=r===o;return a?(u.undirectedDegree++,d.undirectedDegree++,m&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,m&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,p.key=i,e.emit("edgeAdded",p),[i,!0,v,y]}function Un(e,n){e._edges.delete(n.key);let{source:t,target:a,attributes:i}=n,r=n.undirected,o=t===a;r?(t.undirectedDegree--,a.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,a.inDegree--,o&&(t.directedLoops--,
e._directedSelfLoopCount--)),e.multi?n.detachMulti():n.detach(),r?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:i,source:t.key,target:a.key,undirected:r})}var ge=class e extends Fc.EventEmitter{constructor(n){if(super(),n=Me({},Ly,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!Cy.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?Gc:n.type==="directed"?Oc:Bc;tt(this,"NodeDataClass",t);let a="geid_"+Ay()+"_",i=0,r=()=>{let o;do o=a+i++;while(this._edges.has(o));return o};tt(this,"_attributes",{}),tt(this,"_nodes",new Map),tt(this,"_edges",new Map),tt(this,"_directedSize",0),tt(this,"_undirectedSize",0),
tt(this,"_directedSelfLoopCount",0),tt(this,"_undirectedSelfLoopCount",0),tt(this,"_edgeKeyGenerator",r),tt(this,"_options",n),Ic.forEach(o=>tt(this,o,this[o])),ft(this,"order",()=>this._nodes.size),ft(this,"size",()=>this._edges.size),ft(this,"directedSize",()=>this._directedSize),ft(this,"undirectedSize",()=>this._undirectedSize),ft(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),ft(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),ft(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),ft(this,"multi",this._options.multi),ft(this,"type",this._options.type),ft(this,"allowSelfLoops",this._options.allowSelfLoops),ft(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+n,i=this._edges.
get(a);return!!i&&!i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.out.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+n,i=this._edges.get(a);return!!i&&i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let a=""+n;return this._edges.has(a)}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?typeof a.out<"u"&&a.out.hasOwnProperty(t)||typeof a.undirected<"u"&&a.undirected.
hasOwnProperty(t):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new ee("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(n);if(!a)throw new j(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||void 0;if(i)return i.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new ee("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.
get(n);if(!a)throw new j(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let i=a.undirected&&a.undirected[t]||void 0;if(i)return i.key}edge(n,t){if(this.multi)throw new ee("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new j(`Graph.edge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||a.undirected&&a.undirected[t]||void 0;if(i)return i.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in||t in a.out}areOutNeighbors(n,t){n=""+
n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.out}areInNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in a.undirected}areNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in a.in||t in a.out)||this.type!=="directed"&&t in a.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undir\
ected"&&t in a.in||this.type!=="directed"&&t in a.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new j(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.out||this.type!=="directed"&&t in a.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.
type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree),a}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.outDegree),a}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.degree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree),a}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){
n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree,i+=t.directedLoops),
a-i}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.outDegree,i+=t.directedLoops),a-i}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree,i+=t.directedLoops*2),a-i}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(
`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let a=this._edges.get(t);if(!a)throw new j(`Graph.opposite: could not find the "${t}" edge in the graph.`);let i=a.source.key,r=a.target.key;if(n===i)return r;if(n===r)return i;throw new j(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${i}, ${r}).`)}hasExtremity(n,t){n=""+n,t=""+t;let a=this._edges.get(n);if(!a)throw new j(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return a.source.key===t||a.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new j(`Graph.isSelfLoop: could not find the "${n}" \
edge in the graph.`);return t.source===t.target}addNode(n,t){return Dy(this,n,t).key}mergeNode(n,t){if(t&&!Ne(t))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let a=this._nodes.get(n);return a?(t&&(Me(a.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:a.attributes,data:t})),[n,!1]):(a=new this.NodeDataClass(n,t),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let a=this._nodes.get(n);if(a){if(t){let r=a.attributes;a.attributes=t(r),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:a.attributes})}return[n,!1]}let i=t?t({}):{};return a=new this.NodeDataClass(n,i),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:i}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new j(`Graph.dropNode: could no\
t find the "${n}" node in the graph.`);let a;if(this.type!=="undirected"){for(let i in t.out){a=t.out[i];do Un(this,a),a=a.next;while(a)}for(let i in t.in){a=t.in[i];do Un(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let i in t.undirected){a=t.undirected[i];do Un(this,a),a=a.next;while(a)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let a=""+arguments[0],i=""+arguments[1];if(t=nt(this,a,i,this.type),!t)throw new j(`Graph.dropEdge: could not find the "${a}" -> "${i}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new j(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return Un(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new ee("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropDirectedEdg\
e: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let a=nt(this,n,t,"directed");if(!a)throw new j(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Un(this,a),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new ee("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=nt(this,n,t,"undirected");if(!a)throw new j(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Un(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.
emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[n];return this._attributes[n]=t(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Ne(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("at\
tributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Ne(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return Me(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!Pc(t))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,r.attributes=n(r.key,r.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){
if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!Pc(t))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),i,r,o,s;for(;i=a.next(),i.done!==!0;)r=i.value,o=r.source,s=r.target,r.attributes=n(r.key,r.attributes,o.key,s.key,o.attributes,s.attributes,r.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");Ii(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Ii(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Ii(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="functio\
n")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Ii(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return i.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),a,i,r=new Array(this.order),o=0;for(;a=t.next(),a.done!==!0;)i=a.value,r[o++]=n(i.key,i.attributes);return r}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return!0;return!1}everyNode(n){if(typeof n!="functio\
n")throw new q("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,!n(i.key,i.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),a,i,r=[];for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)&&r.push(i.key);return r}reduceNodes(n,t){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=t,i=this._nodes.values(),r,o;for(;r=i.next(),r.done!==!0;)o=r.value,a=n(a,o.key,o.attributes);return a}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let a=t.value;return{value:{node:a.key,
attributes:a.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((i,r)=>{n[t++]=ky(r,i)});let a=new Array(this._edges.size);return t=0,this._edges.forEach((i,r)=>{a[t++]=_y(this.type,r,i)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:a}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,c)=>{t?this.mergeNode(l,c):this.addNode(l,c)}),n.forEachEdge((l,c,u,d,f,g,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):p?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Ne(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Ne(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let a,i,r,o,s;if(n.nodes){if(r=
n.nodes,!Array.isArray(r))throw new q("Graph.import: invalid nodes. Expecting an array.");for(a=0,i=r.length;a<i;a++){o=r[a],wy(o);let{key:l,attributes:c}=o;t?this.mergeNode(l,c):this.addNode(l,c)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),r=n.edges,!Array.isArray(r))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,i=r.length;a<i;a++){s=r[a],Ey(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,g;"key"in s?(g=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,c,u,d)):(g=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,c,u,d))}}return this}nullCopy(n){let t=new e(Me({},this._options,n));return t.replaceAttributes(Me({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this._nodes.forEach((a,i)=>{let r=Me({},a.attributes);a=new t.NodeDataClass(i,r),t._nodes.set(i,a)}),t}copy(n){
if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new ee(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new ee("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new ee("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),a=this._edges.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,jc(t,"copy",!1,r.undirected,r.key,r.source.key,r.target.key,Me({},r.attributes));return t}toJSON(){return this.export()}toString(){return"[\
object Graph]"}inspect(){let n={};this._nodes.forEach((r,o)=>{n[o]=r.attributes});let t={},a={};this._edges.forEach((r,o)=>{let s=r.undirected?"--":"->",l="",c=r.source.key,u=r.target.key,d;r.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,t[l]=r.attributes});let i={};for(let r in this)this.hasOwnProperty(r)&&!Ic.has(r)&&typeof this[r]!="function"&&typeof r!="symbol"&&(i[r]=this[r]);return i.attributes=this._attributes,i.nodes=n,i.edges=t,tt(i,"constructor",this.constructor),i}};typeof Symbol<"u"&&(ge.prototype[Symbol.for("nodejs.util.inspect.custom")]=ge.prototype.inspect);Ry.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),a=n==="add"?jc:My;e.generateKey?ge.prototype[t]=function(i,r,o){return a(this,t,!0,(e.type||this.type)==="undirected",null,i,r,o,n==="update")}:ge.prototype[t]=function(i,r,o,s){return a(this,t,!1,(e.type||this.type)==="undirected",i,r,o,s,n===
"update")}})});Wm(ge);Jm(ge);gy(ge);Ty(ge);var Ni=class extends ge{constructor(n){let t=Me({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Fi=class extends ge{constructor(n){let t=Me({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},zi=class extends ge{constructor(n){let t=Me({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},Gi=class extends ge{constructor(n){let t=Me({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)
throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Oi=class extends ge{constructor(n){let t=Me({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function jn(e){e.from=function(n,t){let a=Me({},n.options,t),i=new e(a);return i.import(n),i}}jn(ge);jn(Ni);jn(Fi);jn(zi);jn(Gi);jn(Oi);ge.Graph=ge;ge.DirectedGraph=Ni;ge.UndirectedGraph=Fi;ge.MultiGraph=zi;ge.MultiDirectedGraph=Gi;ge.MultiUndirectedGraph=Oi;ge.InvalidArgumentsGraphError=q;ge.NotFoundGraphError=j;ge.UsageGraphError=ee;function Ui(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function $i(e,n){if(e){if(typeof e=="string")return Ui(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Ui(e,n):void 0}}function Py(e){if(Array.isArray(e))return e}function Iy(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var a,i,r,o,s=[],l=!0,c=!1;try{if(r=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(a=r.call(t)).done)&&(s.push(a.value),s.length!==n);l=!0);}catch(u){c=!0,i=u}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return s}}function Ny(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,n){return Py(e)||Iy(e,n)||$i(e,n)||Ny()}function $(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=$i(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var a=0,i=function(){};return{s:i,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,r=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw r}}}}function Ve(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Aa(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function Wo(e,n){var t=Math.sin(n),a=Math.cos(n);return e[0]=a,e[1]=t,e[3]=-t,e[4]=a,e}function Uo(e,n,t){return e[6]=n,e[7]=t,e}function Ft(e,n){var t=e[0],a=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=n[0],f=n[1],g=n[2],p=n[3],v=n[4],y=n[5],m=n[6],b=n[7],x=n[8];return e[0]=d*t+f*r+g*l,e[1]=d*a+f*o+g*c,e[2]=d*i+f*s+g*u,e[3]=p*t+v*r+y*l,e[4]=p*a+v*o+y*c,e[5]=p*i+v*s+y*u,e[6]=m*t+b*r+x*l,e[7]=m*a+b*o+x*c,e[8]=m*i+b*s+x*u,e}function Hi(e,n){var t=Math.cos(n),a=Math.sin(n);return{x:t*e.x+a*e.y,y:-a*e.x+t*e.y}}function pn(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],
i=e[1],r=e[3],o=e[4],s=e[6],l=e[7],c=n.x,u=n.y;return{x:c*a+u*r+s*t,y:c*i+u*o+l*t}}function Vc(e,n){var t=e.height/e.width,a=n.height/n.width;return t<1&&a>1||t>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/t,t))}function zt(e,n,t,a,i){var r=e.angle,o=e.ratio,s=e.x,l=e.y,c=n.width,u=n.height,d=Ve(),f=Math.min(c,u)-2*a,g=Vc(n,t);return i?(Ft(d,Uo(Ve(),s,l)),Ft(d,Aa(Ve(),o)),Ft(d,Wo(Ve(),r)),Ft(d,Aa(Ve(),c/f/2/g,u/f/2/g))):(Ft(d,Aa(Ve(),2*(f/c)*g,2*(f/u)*g)),Ft(d,Wo(Ve(),-r)),Ft(d,Aa(Ve(),1/o)),Ft(d,Uo(Ve(),-s,-l))),d}function $o(e,n,t){var a=pn(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),i=a.x,r=a.y;return 1/Math.sqrt(Math.pow(i,2)+Math.pow(r,2))/t.width}function ji(e,n,t,a,i){var r=Math.floor(n/i*a),o=Math.floor(e.drawingBufferHeight/i-t/i*a);return[r,o]}var Vn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"\
#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"\
#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"\
#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},qc=new Int8Array(4),Wi=new Int32Array(qc.buffer,0,1),Kc=new Float32Array(qc.buffer,0,1),Fy=/^\s*rgba?\s*\(/,zy=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Ca(e){var n=0,t=0,a=0,i=1,r=e.toLowerCase();if(r==="transparent")return{r:0,g:0,b:0,
a:0};if(r in Vn)return Ca(Vn[r]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(i=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(Fy.test(e)){var o=e.match(zy);o&&(n=+o[1],t=+o[2],a=+o[3],o[4]&&(i=+o[4]))}return{r:n,g:t,b:a,a:i}}function Ra(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=Ca(e),a=t.r,i=t.g,r=t.b,o=t.a;return n?[a/255*o,i/255*o,r/255*o,o]:[a/255,i/255,r/255,o]}var qn={};for(Ea in Vn)qn[Ea]=qe(Vn[Ea]),qn[Vn[Ea]]=qn[Ea];var Ea;function Xc(e,n,t,a,i){return Wi[0]=a<<24|t<<16|n<<8|e,i&&(Wi[0]=Wi[0]&4278190079),Kc[0]}function qe(e){if(e=e.toLowerCase(),typeof qn[e]<"u")return qn[e];var n=Ca(e),t=n.r,a=n.g,i=n.b,r=n.a;r=r*255|0;var o=Xc(t,a,i,r,!0);return qn[e]=o,o}function Gt(e,n){Kc[0]=qe(e);var t=Wi[0];n&&(t=t|16777216);var a=t&
255,i=t>>8&255,r=t>>16&255,o=t>>24&255;return[a,i,r,o]}function mn(e){var n=e>>>8&255,t=e>>>16&255,a=e>>>24&255,i=e&255;return(i<<24|a<<16|t<<8|n)>>>0}function Vi(e,n,t,a){return(t<<24|n<<16|e<<8|a)>>>0}function Ho(e,n,t,a,i,r){var o=ji(e,t,a,i,r),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],g=d[1],p=d[2],v=d[3];return[f,g,p,v]}function jo(e){var n=Ca(e),t=n.r,a=n.g,i=n.b,r=n.a,o=(t/255).toFixed(6),s=(a/255).toFixed(6),l=(i/255).toFixed(6),c=r.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function Gy(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Jc(e){var n=Gy(e,"string");return typeof n=="symbol"?n:n+""}function M(e,n,t){return(n=Jc(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Yc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function H(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Yc(Object(t),!0).forEach(function(a){M(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Yc(Object(t)).forEach(function(a){Object.defineProperty(e,a,
Object.getOwnPropertyDescriptor(t,a))})}return e}function re(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function Zc(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Jc(a.key),a)}}function oe(e,n,t){return n&&Zc(e.prototype,n),t&&Zc(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function yn(e){return yn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},yn(e)}function Qc(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Qc=function(){return!!e})()}function Oy(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function By(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");
return Oy(e)}function Se(e,n,t){return n=yn(n),By(e,Qc()?Reflect.construct(n,t||[],yn(e).constructor):n.apply(e,t))}function Vo(e,n){return Vo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},Vo(e,n)}function Te(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&Vo(e,n)}function Wy(e){if(Array.isArray(e))return Ui(e)}function Uy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function $y(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return Wy(e)||Uy(e)||$i(e)||$y()}function ie(e){"@babel/helpers - typeof";return ie=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ie(e)}function gt(e){return ie(e)==="object"&&e!==null&&"attribute"in e}function qt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function La(e){var n,t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,i=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!gt(i)){var r=i,o=`
vec4 layer_fill() {
  return `.concat(jo(r),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=i.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function Da(e,n){if(typeof e=="string"){var t=Ra(e).map(function(c){return c.toFixed(6)}),a=se(t,4),i=a[0],r=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(i,", ").concat(r,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Kt(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var a=Da(n,"plainColor"),i=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:i,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function Ma(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function Pa(e){var n=e??{},t=n.segments,a=t===void 0?32:t,i=`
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
`;return{name:"loop",segments:a,glsl:i,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var ru=je(Vt());function eu(e){return ie(e)==="object"&&"glsl"in e&&!("attributes"in e)}function tu(e){return ie(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Ia={shapes:[qt()],variables:{},layers:[La()],label:{},backdrop:{},labelAttachments:{}},Kn={paths:[Ma(),Pa()],extremities:[],variables:{},layers:[Kt()],defaultHead:"none",defaultTail:"none",label:{}},qi=["nodes","topNodes"],Ki=["edges","topEdges"],Xi=[].concat(Ki,qi),nu={nodes:Ia,edges:Kn,depthLayers:Z(Xi)};var Hy=function(n){return n},jy=function(n){return n*n},Vy=function(n){return n*(2-n)},qy=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},Ky=function(n){return n*n*n},Xy=function(n){return--n*n*n+1},Yy=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},Zy=function(n){return n===0?0:Math.pow(2,10*(n-1))},Jy=function(n){return n===1?1:1-Math.pow(2,-10*n)},Qy=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},qo={linear:Hy,quadraticIn:jy,quadraticOut:Vy,quadraticInOut:qy,cubicIn:Ky,cubicOut:Xy,cubicInOut:Yy,exponentialIn:Zy,exponentialOut:Jy,exponentialInOut:Qy};function Yi(e){return e?typeof e=="function"?e:qo[e]:qo.linear}function Xo(e){return ie(e)==="object"&&e!==null&&"attribute"in e}function ou(e){return typeof e=="function"}function su(e){return ie(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function lu(e){return ie(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function cu(e){return ie(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var ev={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},tv={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},nv={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function uu(e){return H(H({},ev),e)}function du(e){return H(H({},tv),e)}function Yo(e){return H(H({},nv),e)}var av={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"\
hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},iv={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Ji={nodes:H(H({},av),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:H(H({},iv),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function rv(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function ov(e){return"dict"in e}function Qi(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):ie(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function sv(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function lv(e,n,t){var a,i,r,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(i=e.maxValue)!==null&&i!==void 0?i:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var g=Yi(e.easing);f=g(f);var p=(r=e.min)!==null&&r!==void 0?r:0,v=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(v-p)}function cv(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var a=String(t);return a in e.dict?
e.dict[a]:e.defaultValue}function uv(e,n,t){return ov(e)?cv(e,n):rv(e)?lv(e,n):sv(e,n)}function hu(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):ie(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function Zi(e,n,t,a,i,r){if(e==null)return r;if(ie(e)!=="object"&&typeof e!="function")return e;if(su(e)){var o=e.when(n,t,a,i)?e.then:e.else;return o===void 0?r:Zi(o,n,t,a,i,r)}if(lu(e)){var s=Qi(e.whenState,t)?e.then:e.else;return s===void 0?r:Zi(s,n,t,a,i,r)}if(cu(e)){var l=hu(e.whenData,n)?e.then:e.else;return l===void 0?r:Zi(l,n,t,a,i,r)}if(ou(e)){var c=e(n,t,a,i);return c??r}if(Xo(e)){var u=uv(e,n);return u??r}return e}function pt(e){if(e==null)return"static";if(su(e))return"graph-state";if(lu(e)){var n=pt(e.then),t=e.else!==void 0?pt(e.else):"static";return at("item-state",at(n,t))}if(cu(e)){var a=pt(e.then),i=e.else!==void 0?pt(e.else):"static";return at(a,i)}return ou(e)?"graph-sta\
te":(Xo(e),"static")}function at(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function Zo(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",a=null,i=null,r=$(n),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.values(l);c<u.length;c++)for(var d=u[c],f=0,g=Object.values(d);f<g.length;f++){var p=g[f];t=at(t,pt(p))}else if("matchState"in s&&"cases"in s){t=at(t,"item-state");for(var v=s.cases,y=0,m=Object.values(v);y<m.length;y++)for(var b=m[y],x=0,T=Object.values(b);x<T.length;x++){var S=T[x];t=at(t,pt(S))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=at(t,"item-state");var k=s.then;if(k&&ie(k)==="object")for(var E=0,w=Object.values(k);E<w.length;E++){var _=w[E];t=at(t,pt(_))}var C=s.else;if(C&&ie(C)==="object")for(var P=0,A=Object.values(C);P<A.length;P++){var D=A[P];
t=at(t,pt(D))}}else if("whenData"in s){var R=s.then;if(R&&ie(R)==="object")for(var I=0,O=Object.values(R);I<O.length;I++){var N=O[I];t=at(t,pt(N))}var F=s.else;if(F&&ie(F)==="object")for(var z=0,U=Object.values(F);z<U.length;z++){var K=U[z];t=at(t,pt(K))}}else for(var V=0,ae=Object.entries(s);V<ae.length;V++){var J=se(ae[V],2),ne=J[0],ht=J[1];if(!Qo.has(ne)&&(t=at(t,pt(ht)),(ne==="x"||ne==="y")&&Xo(ht))){var $e=ht.attribute;ne==="x"&&!a&&(a=$e),ne==="y"&&!i&&(i=$e)}}}}catch(Pt){r.e(Pt)}finally{r.f()}return{dependency:t,xAttribute:a,yAttribute:i}}var Ot={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"\
transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Jo={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Qo=new Set(["when","whenState","whenData","then","else"]),au=Object.keys(Ot),dv=Object.values(Ot),iu=Object.keys(Jo),hv=Object.values(Jo);function Xn(e,n,t,a,i,r,o){for(var s in n){var l;if(!Qo.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Zi(n[s],t,a,i,r,c)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function fu(e,n,t,a,i,r,o){var s=$(n),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in c&&"cases"in c){var u,d=String((u=t[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&Xn(e,f[d],t,a,i,r,o)}else if("matchState"in c&&"cases"in c){var g,p=String((g=a[c.matchState])!==
null&&g!==void 0?g:""),v=c.cases;p in v&&Xn(e,v[p],t,a,i,r,o)}else if("when"in c&&"then"in c){var y=c.when;if(!y(t,a,i,r))continue;Xn(e,c.then,t,a,i,r,o)}else if("whenState"in c&&"then"in c){if(!Qi(c.whenState,a))continue;Xn(e,c.then,t,a,i,r,o)}else if("whenData"in c&&"then"in c){if(!hu(c.whenData,t))continue;Xn(e,c.then,t,a,i,r,o)}else Xn(e,c,t,a,i,r,o)}}catch(m){s.e(m)}finally{s.f()}}function es(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=au.length;l<c;l++)s[au[l]]=dv[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,g,p;return s.x=(u=n.x)!==null&&u!==void 0?u:0,s.y=(d=n.y)!==null&&d!==void 0?d:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(p=n.label)!==null&&p!==void 0?p:"",o}var v=Array.isArray(e)?e:[e];return fu(s,v,n,t,a,i,Ot),o}function ts(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=iu.length;l<c;l++)s[iu[l]]=hv[l];if(!e){var u,d,f;return o.size=(u=n.size)!==null&&
u!==void 0?u:1,o.color=(d=n.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return fu(s,g,n,t,a,i,Jo),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function fv(e,n,t){var a,i;if(e==null)return t;if(typeof e=="function")return(a=e(n))!==null&&a!==void 0?a:t;if(ie(e)==="object"&&"when"in e){var r,o=e,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(r=l(n))!==null&&r!==void 0?r:t:l??t}if(ie(e)==="object"&&"whenState"in e){var c,u=e,d=Qi(u.whenState,n),f=d?u.then:u.else;return f===void 0?t:typeof f=="function"?(c=f(n))!==null&&c!==void 0?c:t:f??t}return(i=e)!==null&&i!==void 0?i:t}function ns(e,n){var t={};if(!e)return t;var a=Array.isArray(e)?e:[e],i=$(a),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&ie(l)==="object"&&Ko(t,l,n)}else if("whenState"in o&&"then"in o){var c=Qi(o.whenState,n),u=c?o.then:o.else;u&&ie(u)==="object"&&
Ko(t,u,n)}else Ko(t,o,n)}}catch(d){i.e(d)}finally{i.f()}return t}function Ko(e,n,t){for(var a=0,i=Object.entries(n);a<i.length;a++){var r=se(i[a],2),o=r[0],s=r[1];Qo.has(o)||(e[o]=fv(s,t))}}var er=(function(e){function n(){var t;return re(this,n),t=Se(this,n),t.rawEmitter=t,t}return Te(n,e),oe(n)})(ru.EventEmitter);var gu=nu;function as(e,n){var t=n.size;if(t!==0){var a=e.length;e.length+=t;var i=0;n.forEach(function(r){e[a+i]=r,i++})}}function pu(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var a=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];a&&Object.assign(e,a)}return e}function Yn(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function mu(e,n){var t=e,a=n;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==a[i])return!1;for(var r in a)if(Object.prototype.hasOwnProperty.call(a,r)&&a[r]!==t[r])return!1;return!0}function vn(e,n,t){t?e.add(n):e.delete(n)}var vu=je(bn());var bu={easing:"quadraticInOut",duration:150};function Xt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function is(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function tr(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function rs(e,n,t){var a=e[n];if(a)for(var i=0;i<a.length;i++){var r=a[i];if(!(t<r.offset||t>=r.offset+r.count)){if(r.count===1)a.splice(i,1);else if(t===r.offset)r.offset++,r.count--;else if(t===r.offset+r.count-1)r.count--;else{var o=t+1,s=r.offset+r.count-o;r.count=t-r.offset,a.splice(i+1,0,{offset:o,count:s})}return}}}function os(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var a=e[n],i=a.length,r=0;r<a.length;r++)if(t<a[r].offset){i=r;break}var o=i>0?a[i-1]:null,s=i<a.length?a[i]:null,l=o&&o.offset+o.count===t,c=s&&t+1===s.offset;l&&c?(o.count+=1+s.count,a.splice(i,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(i,0,{offset:t,count:1})}function xu(e){if(!(0,vu.default)(e))throw new Error("Sigma: invalid graph instance.")}
function nr(e){var n=se(e.x,2),t=n[0],a=n[1],i=se(e.y,2),r=i[0],o=i[1],s=Math.max(a-t,o-r),l=(a+t)/2,c=(o+r)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var ar={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,
gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function ir(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Su(e){return pu({},ar,e)}var gv=new Set(["italic","oblique"]),pv=new Set(["bold","bolder","lighter"]);function rr(e){for(var n="normal",t="normal",a=e.trim(),i=a.split(/\s+/),r=0,o=0;o<i.length;o++){var s=i[o].toLowerCase();if(gv.has(s))t=s,r=o+1;else if(pv.has(s)||/^\d{3}$/.test(s))n=s,r=o+1;else if(s==="normal")r=o+1;else break}var l=i.slice(r).join(" ");return{family:l||a,weight:n,style:t}}function Zn(e,n,t){var a=document.createElement(e);if(n)for(var i in n)a.style[i]=n[i];if(t)for(var r in t)a.setAttribute(r,t[r]);return a}function Na(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var Cu=je(Vt());function mv(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function dr(e){var n=0;return e.forEach(function(t){return n+=mv(t)}),n}function Ru(e,n,t){var a=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,i=n.createShader(a);if(i===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(i,t),n.compileShader(i);var r=n.getShaderParameter(i,n.COMPILE_STATUS);if(!r){var o=n.getShaderInfoLog(i);throw n.deleteShader(i),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return i}function fr(e,n){return Ru("VERTEX",e,n)}function gr(e,n){return Ru("FRAGMENT",e,n)}function pr(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var a,i;for(a=0,i=n.length;a<i;a++)e.attachShader(t,n[a]);e.linkProgram(t);var r=e.getProgramParameter(t,e.LINK_STATUS);if(!r){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function ss(e){var n=e.gl,t=e.buffer,a=e.program,i=e.vertexShader,r=e.fragmentShader;n.deleteShader(i),n.deleteShader(r),n.deleteProgram(a),n.deleteBuffer(t)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var hr=new Map,Lu=new Map,yv=0;function ds(e,n){var t,a=(t=e.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,i=typeof a=="number"?a:typeof n.defaultValue=="number"?n.defaultValue:0;return le(i)}function Ba(e,n,t){var a,i=arguments.length>3&&
arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},r=[n,t].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),Z(((a=e.attributes)!==null&&a!==void 0?a:[]).map(i)));return"sdf_".concat(e.name,"(").concat(r.join(", "),")")}function vv(e){var n,t=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),i=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(ds(e,o))}),r=[].concat(Z(a),Z(i));return r.length>0&&(t+="#"+r.join("#")),t}function Du(e){var n=vv(e);if(!hr.has(n)){var t={},a=$(e.uniforms),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.type==="float"&&r.value!==void 0&&(t[r.name]=r.value)}}catch(o){a.e(o)}finally{a.f()}hr.set(n,{shape:e,uniformValues:t,
slug:n}),Lu.set(n,yv++)}return n}function Qn(e){var n;return(n=Lu.get(e))!==null&&n!==void 0?n:-1}function Mu(e){var n=[],t=new Set,a=new Set,i=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,r=$(e),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;i.test(l)&&(t.has("rotate2D")?l=l.replace(i,""):t.add("rotate2D")),n.push(l)}}}catch(c){r.e(c)}finally{r.f()}return n.join(`
`)}function Pu(){return Mu(Array.from(hr.values()).map(function(e){return e.shape}))}function Iu(e){var n=Array.from(hr.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(a,i){var r=se(a,2),o=r[0],s=r[1].shape,l=Ba(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):ds(s,c)});return"    case ".concat(i,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function mr(e){return Mu(e)}function ea(e){return Z(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Nu(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(d){return Ba(d,"uv","size")},a=function(d){var f,g;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var i=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(i),`;
  context.inradiusFactor = `).concat(a(i),`;
}
`)}var r=e.map(function(u,d){return"    case ".concat(d,": // ").concat(u.name,`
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
`).concat(r,`
    default:
      context.sdf = `).concat(t(o),`;
      context.inradiusFactor = `).concat(a(o),`;
  }
}
`)}var Sn={right:0,left:1,above:2,below:3,over:4},Tn=5,yr=3,hs=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,ta=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,fs=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Fu=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,zu=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Gu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Ou=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,gs=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,vr=2,Tt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(vr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Jt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(vr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Bu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(vr,` + 1;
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
`;function Wu(e,n){var t=function(o){return Ba(o,"uv","size")};if(e.length===1)return{code:Tu(t(e[0])),multiShape:!1};var a=e.map(function(r,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(r),";")}).join(`
`),i=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(Tu("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:i,multiShape:!0}}function Tu(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function bv(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=yn(e))!==null;);return e}function ls(){return ls=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var a=bv(e,n);if(a){var i=Object.getOwnPropertyDescriptor(a,n);return i.get?i.get.call(arguments.length<3?e:t):i.value}},ls.apply(null,arguments)}function Pe(e,n,t,a){var i=ls(yn(1&a?e.prototype:e),n,t);return 2&a&&typeof i=="function"?function(r){return i.apply(t,r)}:i}var xv=1024,Sv=1.5,Uu=-1,Wa=(function(){function e(n,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:xv;re(this,e),M(this,"texture",null),M(this,"dirty",!1),M(this,"dirtyRangeStart",1/0),M(this,"dirtyRangeEnd",-1),M(this,"indexMap",new Map),M(this,"freeIndices",[]),M(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(a);var i=this.computeTextureDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.data=new Float32Array(
this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(t){var a=t*this.TEXELS_PER_ITEM,i=Math.min(a,this.maxTextureSize),r=Math.ceil(a/i);return{width:i,height:r}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(t*Sv)),i=this.gl,r=this.computeTextureDimensions(
a),o=new Float32Array(r.width*r.height*4);o.set(this.data),this.texture&&i.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=r.width,this.textureHeight=r.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var a=this.indexMap.get(t);if(a!==void 0)return a;var i;return this.freeIndices.length>0?i=this.freeIndices.pop():(i=this.nextIndex++,i>=this.capacity&&this.resize(i+1)),this.indexMap.set(t,i),i}},{key:"free",value:function(t){var a=this.indexMap.get(t);if(a!==void 0){this.indexMap.delete(t),this.freeIndices.push(a);for(var i=a*this.TEXELS_PER_ITEM*4,r=0;r<this.TEXELS_PER_ITEM*4;r++)this.data[i+r]=0;this.markDirty(a)}}},{key:"getIndex",value:function(t){var a;return(a=this.indexMap.get(t))!==null&&a!==void 0?a:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.
dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,a=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var i=this.dirtyRangeStart*this.TEXELS_PER_ITEM,r=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(i<r)for(var o=Math.floor(i/a),s=Math.floor((r-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(i,c),f=Math.min(r,u);if(d<f){var g=d-c,p=f-d,v=this.data.subarray(d*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,g,l,p,1,t.RGBA,t.FLOAT,v)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.
textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function it(e){var n={},t={},a=0,i=$(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=$(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in n||(n[u]=a,t[u]=c,a+=c.size)}}catch(d){
s.e(d)}finally{s.f()}}}catch(d){i.e(d)}finally{i.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:n,specs:t}}var br=(function(e){function n(t,a,i){var r;return re(this,n),r=Se(this,n,[t,a.texelsPerItem,i]),r.floatsPerItem=a.floatsPerItem,r}return Te(n,e),oe(n,[{key:"updateAllAttributes",value:function(a,i){var r=this.indexMap.get(a);r===void 0&&(r=this.allocate(a));for(var o=r*this.TEXELS_PER_ITEM*4,s=Math.min(i.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=i[l];this.markDirty(r)}},{key:"updateAllAttributesAtRow",value:function(a,i){a>=this.capacity&&this.resize(a+1);for(var r=a*this.TEXELS_PER_ITEM*4,o=Math.min(i.length,this.floatsPerItem),s=0;s<o;s++)this.data[r+s]=i[s];this.markDirty(a)}}])})(Wa);function xr(e,n,t){for(var a=[],i=new Set,r=0;r<e.length;r++){var o=e[r],s=$(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!i.has(u)){i.add(u);var d=n.offsets[u];if(d!==void 0){var f=t?.get(r);a.push({sourceKey:c.
source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:r,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function Sr(e,n,t,a,i,r){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=i.get(l.sourceIndex-r);u=d.getAttributeData(n,l.sourceKey),u===null&&(u=n[l.sourceKey])}else u=n[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,g=Gt(f),p=se(g,4),v=p[0],y=p[1],m=p[2],b=p[3];t[c]=v/255,t[c+1]=y/255,t[c+2]=m/255,t[c+3]=b/255}else if(l.size===1)t[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var T=0;T<l.size;T++){var S;t[c+T]=(S=x[T])!==null&&S!==void 0?S:0}}}}var or=["r","g","b","a"];function Jn(e,n){var t=e.offsets,a=e.specs,i=e.texelsPerItem,
r=e.floatsPerItem,o=Object.keys(t);if(o.length===0||r===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,c=n.textureWidthUniform,u=n.textureSamplerUniform,d=n.outputPrefix,f=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<i;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(c,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var v=[],y=function(){var T=b[m],S=a[T],k=t[T],E=Math.floor(k/4),w=k%4,_="".concat(s,"Texel").concat(E),C="".concat(s,"Texel").concat(E+1),P="".concat(s,"Fetched_").concat(T);if(S.size===1)g.push("  float ".concat(P," = ").concat(_,".").concat(or[w],";"));else if(S.size===4&&w===0)g.push("  vec4 ".concat(P," = ").concat(_,";"));else{var A=w+S.size;if(A<=4){var D="vec".concat(S.
size),R=or.slice(w,A).join("");g.push("  ".concat(D," ").concat(P," = ").concat(_,".").concat(R,";"))}else{var I=S.size===4?"vec4":"vec".concat(S.size),O=or.slice(w).map(function(z){return"".concat(_,".").concat(z)}),N=or.slice(0,A-4).map(function(z){return"".concat(C,".").concat(z)}),F=[].concat(Z(O),Z(N)).join(", ");g.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(F,");"))}}v.push("  ".concat(f).concat(T," = ").concat(P,";"))},m=0,b=o;m<b.length;m++)y();return{fetchCode:g.join(`
`),varyingAssignments:v.join(`
`)}}function ps(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var Tv=M(M(M(M(M(M(M(M({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function sr(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var Qt=(function(){function e(n,t,a){re(this,e),M(this,"floats",new Float32Array),M(this,"ints",new Uint32Array),M(this,"constantArray",new Float32Array),M(this,"capacity",0),M(this,"verticesCount",0),M(this,"bufferGeneration",0),M(this,"uploadedGeneration",new Map),M(this,"constantBufferGeneration",0),M(this,"uploadedConstantGeneration",new Map),M(this,"renderOffset",0),M(this,"renderCount",-1),M(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),M(this,"shadersLogged",!1),M(this,"pickProgram",null);var i=this.getDefinition();if(this.VERTICES=i.VERTICES,this.VERTEX_SHADER_SOURCE=i.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=i.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=i.UNIFORMS,this.ATTRIBUTES=i.ATTRIBUTES,this.METHOD=i.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in i?i.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in i?i.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in i,this.ATTRIBUTES_ITEMS_COUNT=dr(this.ATTRIBUTES),this.STRIDE=this.
VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",n,i.VERTEX_SHADER_SOURCE,i.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,sr(i.VERTEX_SHADER_SOURCE),sr(i.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var r=dr(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*r);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==r)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(r,")"));for(var l=0;l<s.length;l++)this.constantArray[o*r+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){ss(this.normalProgram),this.pickProgram&&ss(this.pickProgram)}},
{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,a,i,r,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=fr(a,i),c=gr(a,r),u=pr(a,[l,c]),d={};this.UNIFORMS.forEach(function(p){var v=a.getUniformLocation(u,p);v&&(d[p]=v)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(t){var a=this,i=0,r=t.gl,o=t.buffer;if(this.isInstanced){if(r.bindBuffer(r.ARRAY_BUFFER,
t.constantBuffer),i=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;r.bufferData(r.ARRAY_BUFFER,this.constantArray,r.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(r.bindBuffer(r.ARRAY_BUFFER,t.buffer),i=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(r.bindBuffer(
r.ARRAY_BUFFER,o),i=0,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}r.bindBuffer(r.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!1)}),this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!0)})):this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t)})}},{key:"bindAttribute",value:function(t,a,i,r){var o=Tv[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=a.attributeLocations[t.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?
(r?this.ATTRIBUTES_ITEMS_COUNT:dr(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,c,i),this.isInstanced&&r&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,a,i){var r=a.attributeLocations[t.name],o=a.gl;r!==-1&&(o.disableVertexAttribArray(r),this.isInstanced&&i&&o.vertexAttribDivisor(r,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,a){var i;ps(a.
gl,(i=a.uniformLocations[t.name])!==null&&i!==void 0?i:null,t)}},{key:"renderProgram",value:function(t,a){var i=a.gl,r=a.program,o=a.isPicking;o?i.disable(i.BLEND):i.enable(i.BLEND),i.useProgram(r),this.setUniforms(t,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(t,a,i){var r;if(!this.shadersLogged&&(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:sr(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:sr(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=i??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.
normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,a){var i,r=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?r.drawArraysInstanced(t,0,this.VERTICES,o):r.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),en=2,Ua=7,$u={below:0,above:1,left:2,right:3};function kv(){var e=`#version 300 es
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

`.concat(Tt,`
`).concat(Jt,`
`).concat(kn,`
`).concat(gs,`
`).concat(ta,`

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
  float gap = `).concat(en.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var _v=`#version 300 es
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
`;function wv(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:Tn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=kv(),d=_v,f=(function(g){function p(){var v;re(this,p);for(var y=arguments.length,m=new Array(y),b=0;b<y;b++)m[b]=arguments[b];return v=Se(this,p,[].concat(m)),M(v,"totalCount",0),M(v,"bufferCapacity",0),v}return Te(p,g),oe(p,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,
type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(y,m){var b=this.floats,x=y*this.STRIDE;b[x++]=m.nodeIndex,b[x++]=m.atlasX,b[x++]=m.atlasY,b[x++]=m.atlasW,b[x++]=m.atlasH,b[x++]=m.attachWidth,b[x++]=m.attachHeight,b[x++]=m.positionMode,b[x++]=m.attachmentPlacement,b[x++]=m.labelWidth,b[x++]=m.labelHeight,b[x++]=m.textHeight,b[x++]=m.labelAngle}},{key:"setUniforms",value:function(y,m){var b=m.gl,x=m.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,y.matrix),b.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,y.sizeRatio),b.uniform1f(x.u_correctionRatio,y.correctionRatio),b.uniform1f(x.u_cameraAngle,
y.cameraAngle),b.uniform1f(x.u_pixelRatio,y.pixelRatio),b.uniform1f(x.u_labelMargin,p.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),b.uniform1i(x.u_atlasTexture,Ua)}},{key:"reallocateAttachments",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,m){var b=m.gl;this.totalCount!==0&&b.drawArraysInstanced(y,0,this.VERTICES,this.totalCount)}}])})(Qt);return M(f,"labelMargin",l),new f(e,n,t)}var Yt=5;function Tr(e,n){return[].concat(Z(n),Z(e.map(function(t){var a;return{attributes:(a=t.attributes)!==null&&
a!==void 0?a:[]}})))}function na(e,n){var t=it(Tr(e,n)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),i={},r={},o=$(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;i[l]=t.offsets[l],r[l]=t.specs[l]}}catch(c){o.e(c)}finally{o.f()}return H(H({},t),{},{offsets:i,specs:r})}function Hu(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,i=e.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),r=n.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Tr(e,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),v=g.size===1?"float":"vec".concat(g.size);return"out ".concat(v," v_").concat(p,";")}).join(`
`),c=Jn(it(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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

`.concat(i,`
`).concat(r,`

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
`).concat(Tt,`
`).concat(Jt,`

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
`);return f}function ju(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,i=n.map(function(p,v){var y="layer_".concat(p.name),m=[].concat(Z(p.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),Z(p.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(v+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(y,"(").concat(m,"));")}).join(`

`),r=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=n.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),c=new Set,u=Tr(e,n).flatMap(function(p){return p.attributes}).filter(function(p){var v=p.name.replace(/^a_/,"");return c.has(v)?!1:(c.add(v),!0)}).map(function(p){var v=p.name.replace(/^a_/,""),y=p.size===1?"float":"vec".concat(p.size);return"in ".concat(y," v_").concat(v,";")}).join(`
`),d=mr(e),f=Nu(e,t),g=`#version 300 es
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
`).concat(n.map(function(p){return p.glsl}).join(`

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

`).concat(i,`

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
`);return g}function Vu(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),n.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),Array.from(t)}function qu(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,a=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:a}]}function cs(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=e.antialias,r=i===void 0?!0:i;return{vertexShader:Hu(n,t),fragmentShader:ju(n,t,a,r),uniforms:Vu(n,t),attributes:qu()}}function Ku(e,n,t){var a=na(e,n),i=a.specs;return Object.keys(i).map(function(r){return"flat ".concat(t," ").concat(i[r].size===
1?"float":"vec".concat(i[r].size)," v_").concat(r,";")}).join(`
`)}function Xu(e){var n,t,a=e.shapes,i=e.layers,r=e.shapeGlobalIds,o=Jn(na(a,i),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(c,u){var d,f=r?r[u]:u;return"    case ".concat(f,": inradiusFactor = ").concat(le((d=c.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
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
`.concat(Ku(a,i,"out"),`

`).concat(Tt,`
`).concat(Jt,`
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

  `).concat(hs,`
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
`);return l}function Yu(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=mr(n),r=ea(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return Ba(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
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
`.concat(Ku(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(r,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(i,`
`).concat(Fu,`
`).concat(zu,`
`).concat(Gu,`
`).concat(Ou,`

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
`);return d}function Zu(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=$(ea(e)),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.includes(i.name)||n.push(i.name)}}catch(r){t.e(r)}finally{t.f()}return n}function Ju(e){return{vertexShader:Xu(e),fragmentShader:Yu(e),uniforms:Zu(e.shapes)}}function Qu(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(i=s.margin)!==null&&i!==void 0?i:5,g=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},p={shapes:l,layers:c,shapeGlobalIds:d},v=Ju(p),y=(function(m){function b(){
var x;re(this,b);for(var T=arguments.length,S=new Array(T),k=0;k<T;k++)S[k]=arguments[k];return x=Se(this,b,[].concat(S)),M(x,"totalBackdropCount",0),M(x,"bufferCapacity",0),x}return Te(b,m),oe(b,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,S=T.FLOAT,k=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:k,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positionMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[
[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,S){var k=this.floats,E=this.STRIDE,w=T*E;k[w++]=S.nodeIndex,k[w++]=S.labelWidth,k[w++]=S.labelHeight,k[w++]=S.textHeight,k[w++]=Sn[S.position],k[w++]=S.labelAngle,k[w++]=S.backdropColor[0],k[w++]=S.backdropColor[1],k[w++]=S.backdropColor[2],k[w++]=S.backdropColor[3],k[w++]=S.backdropShadowColor[0],k[w++]=S.backdropShadowColor[1],k[w++]=S.backdropShadowColor[2],k[w++]=S.backdropShadowColor[3],k[w++]=S.backdropShadowBlur,k[w++]=S.backdropPadding,k[w++]=S.backdropBorderColor[0],k[w++]=S.backdropBorderColor[1],k[w++]=S.backdropBorderColor[2],k[w++]=S.backdropBorderColor[3],k[w++]=S.backdropBorderWidth,k[w++]=S.backdropCornerRadius,k[w++]=S.backdropLabelPadding,k[w++]=S.backdropArea,k[w++]=S.labelBoxOffset[0],k[w++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,S){var k=S.gl,E=S.uniformLocations;k.uniformMatrix3fv(E.u_matrix,!1,T.matrix),k.uniform1f(E.u_sizeRatio,T.sizeRatio),k.uniform1f(E.u_correctionRatio,
T.correctionRatio),k.uniform1f(E.u_cameraAngle,T.cameraAngle),k.uniform2f(E.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),k.uniform1f(E.u_pixelRatio,T.pixelRatio),k.uniform1f(E.u_labelMargin,b.labelMargin),k.uniform1f(E.u_zoomLabelSizeRatio,1/g(T.zoomRatio)),k.uniform1f(E.u_labelPixelSnapping,T.labelPixelSnapping),k.uniform1i(E.u_nodeDataTexture,T.nodeDataTextureUnit),k.uniform1i(E.u_nodeDataTextureWidth,T.nodeDataTextureWidth),k.uniform1i(E.u_nodeFrameTexture,T.nodeFrameTextureUnit),k.uniform1i(E.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var w=u();E.u_layerAttributeTexture&&w&&(w.bind(Yt),k.uniform1i(E.u_layerAttributeTexture,Yt),k.uniform1i(E.u_layerAttributeTextureWidth,w.getTextureWidth()),k.uniform1i(E.u_layerAttributeTexelsPerNode,w.getTexelsPerItem()));var _=$(ea(l)),C;try{for(_.s();!(C=_.n()).done;){var P=C.value;this.setTypedUniform(P,S)}}catch(A){_.e(A)}finally{_.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"dra\
wWebGL",value:function(T,S){var k=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Pe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(Qt);return M(y,"labelMargin",f),new y(e,n,t)}var ms=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=Se(this,n,[].concat(i)),M(t,"totalCharacterCount",0),M(t,"bufferCapacity",0),t}return Te(n,e),oe(n,[{key:"processLabel",value:function(a,i,r){if(r.hidden||!r.text)return 0;for(var o=r.text,s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(i+l,r,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,i){var r=i.gl;this.
totalCharacterCount!==0&&(this.isInstanced?r.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):r.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Pe(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(Qt);function Ev(){var e=`#version 300 es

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

`.concat(Tt,`
`).concat(Jt,`
`).concat(kn,`
`).concat(gs,`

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

  `).concat(hs,`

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
`);return e}var Av=`#version 300 es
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
`;function Cv(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:Tn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=Ev(),d=(function(f){function g(){var p;re(this,g);for(var v=arguments.length,y=new Array(v),m=0;m<v;m++)y[m]=arguments[m];return p=Se(this,g,[].concat(y)),M(p,"totalCount",0),M(p,"bufferCapacity",0),p}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Av,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},
{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_padding",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(v,y){var m=this.floats,b=this.ints,x=v*this.STRIDE;m[x++]=y.nodeIndex,b[x++]=y.id,m[x++]=y.color,m[x++]=y.labelWidth,m[x++]=y.labelHeight,m[x++]=y.textHeight,m[x++]=y.positionMode,m[x++]=y.labelAngle,m[x++]=y.padding}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_labelMargin,g.labelMargin),m.uniform1f(
b.u_zoomLabelSizeRatio,1/c(v.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),m.uniform1f(b.u_pickingPadding,v.labelPickingPadding),m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,y){var m=y.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Qt);return M(d,"labelMargin",l),new d(e,n,t)}var St={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Fa=2,Ga=1e20;function Rv(e,n,t,a,i){var r=e+i*4,o=document.
createElement("canvas");o.width=r,o.height=r;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:r,gridOuter:new Float64Array(r*r),gridInner:new Float64Array(r*r),f:new Float64Array(r),z:new Float64Array(r+1),v:new Uint16Array(r)}}function Lv(e,n,t,a,i){var r=e.ctx,o=e.canvasSize,s=r.measureText(n),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(c),p=Math.ceil(d),v=Math.max(0,Math.min(o-t,Math.ceil(d)+Math.ceil(f))),y=Math.min(o-t,g+Math.ceil(u)),m=v+2*t,b=y+2*t,x=Math.max(m*b,0),T=new Uint8ClampedArray(x),S={data:T,width:m,height:b,glyphWidth:v,glyphHeight:y,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(v===0||y===0)return S;var k=e.gridInner,E=e.gridOuter;r.clearRect(t,t,v,y),r.fillText(n,t+p,t+g);var w=r.getImageData(t,t,v,y);E.fill(Ga,0,x),k.fill(0,0,x);
for(var _=0;_<y;_++)for(var C=0;C<v;C++){var P=w.data[4*(_*v+C)+3]/255;if(P!==0){var A=(_+t)*m+C+t;if(P===1)E[A]=0,k[A]=Ga;else{var D=.5-P;E[A]=D>0?D*D:0,k[A]=D<0?D*D:0}}}ku(E,0,0,m,b,m,e.f,e.v,e.z),ku(k,t,t,v,y,m,e.f,e.v,e.z);for(var R=0;R<x;R++){var I=Math.sqrt(E[R])-Math.sqrt(k[R]);T[R]=Math.round(255-255*(I/a+i))}return S}function ku(e,n,t,a,i,r,o,s,l){for(var c=n;c<n+a;c++)_u(e,t*r+c,r,i,o,s,l);for(var u=t;u<t+i;u++)_u(e,u*r+n,1,a,o,s,l)}function _u(e,n,t,a,i,r,o){r[0]=0,o[0]=-Ga,o[1]=Ga,i[0]=e[n];for(var s=1,l=0,c=0;s<a;s++){i[s]=e[n+s*t];var u=s*s;do{var d=r[l];c=(i[s]-i[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,r[l]=s,o[l]=c,o[l+1]=Ga}for(var f=0,g=0;f<a;f++){for(;o[g+1]<f;)g++;var p=r[g],v=f-p;e[n+f*t]=i[p]+v*v}}var xn=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return re(this,n),t=Se(this,n),M(t,"fonts",new Map),M(t,"textures",[]),M(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),M(t,"pendingGlyphs",[]),M(t,"debounceTimer",null),
t.options=H(H({},St),a),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return Te(n,e),oe(n,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var i=this.getFontKey(a);if(this.fonts.has(i))return i;var r=Rv(this.options.fontSize,a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(i,{descriptor:a,generator:r,glyphs:new Map}),i}},{key:"ensureGlyphs",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered. Call registerFont() first.'));var o=!1,s=$(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(r.glyphs.has(u)||(this.pendingGlyphs.
push({fontKey:i,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered.'));var o=r.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,i){var r=this.fonts.get(i);if(r)return r.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,i=$(this.fonts.values()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;a+=o.glyphs.size}}catch(s){i.e(s)}finally{i.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),
this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,i=a.maxTextureSize,r=a.buffer,o=a.radius,s=a.cutoff,l=$(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),v=Lv(g.generator,p,r,o,s),y=v.width,m=v.height;this.cursor.x+y+Fa>i&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Fa,this.cursor.rowHeight=0),this.cursor.y+m+Fa>i&&(this.finalizeCurrentTexture(),this.cursor={
x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,i,i));for(var b=v.data,x=new Uint8ClampedArray(y*m*4),T=0;T<b.length;T++){var S=T*4;x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=b[T]}var k=new ImageData(x,y,m);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var E={charCode:f,width:v.glyphWidth,height:v.glyphHeight,bearingX:-v.glyphLeft-r,bearingY:v.glyphTop+r,advance:v.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:y,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,E),this.cursor.x+=y+Fa,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(w){l.e(w)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,i=this.cursor.y>0||this.cursor.rowHeight>0,r=Math.min(a,Math.max(this.cursor.x,i?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+
Fa),s=this.ctx.getImageData(0,0,r,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(Cu.EventEmitter);M(xn,"ATLAS_UPDATED_EVENT","atlasUpdated");var Dv=St.fontSize;function ed(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(Dv),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Tt,`
`).concat(Jt,`
`).concat(kn,`
`).concat(fs,`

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
`);return n}function td(){var e=`#version 300 es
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
`;return e}function nd(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function ad(){return{vertexShader:ed(),fragmentShader:td(),uniforms:nd()}}function id(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:Tn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=ad(),d=(function(f){function g(p,v,y){var m,b,x,T;if(re(this,g),T=Se(this,g,[p,v,y]),M(T,"atlasTexture",null),M(T,"atlasNeedsUpdate",!1),M(T,"labelGlyphCache",new Map),T.atlasFontSize=St.fontSize*Na(),T.atlasManager=new xn({fontSize:T.atlasFontSize}),T.gamma=.025,T.sdfBuffer=St.cutoff,T.atlasTexture=p.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,T.atlasTexture),
p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),T.atlasManager.on(xn.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var S={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(S),T}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_charOffset",size:2,type:y},{name:"a_charSize",size:2,type:y},{name:"a\
_texCoords",size:4,type:y},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_verticalCenter",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_labelAngle",size:1,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(v,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(v);return}var m=y.text,b=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b);var x=[],T=[],S=0,k=0,E=0,w=$(m),_;try{for(w.s();!(_=w.n()).done;){var C=_.value,P=C.codePointAt(0);if(P===void 0){x.push(void 0),T.push(S);continue}var A=this.atlasManager.getGlyph(P,b);x.push(A),T.push(S),A&&(S+=A.advance,k=Math.max(k,A.bearingY),E=Math.max(E,A.atlasHeight-A.bearingY))}}catch(D){w.e(D)}finally{w.f()}this.labelGlyphCache.set(v,{glyphs:x,xOffsets:T,totalWidth:S,
totalHeight:k+E,verticalCenterOffset:(k-E)/2})}},{key:"processCharacter",value:function(v,y,m,b){var x=this.floats,T=this.STRIDE,S=v*T,k=this.labelGlyphCache.get(y.parentKey);if(!k||!k.glyphs[b]){for(var E=0;E<T;E++)x[S+E]=0;return}var w=k.glyphs[b],_=k.xOffsets[b],C=y.size/this.atlasFontSize,P=qe(y.color),A=S;x[A++]=y.nodeIndex,x[A++]=(_+w.bearingX)*C,x[A++]=-w.bearingY*C,x[A++]=w.atlasWidth*C,x[A++]=w.atlasHeight*C,x[A++]=w.atlasX,x[A++]=w.atlasY,x[A++]=w.atlasWidth,x[A++]=w.atlasHeight,x[A++]=P,x[A++]=y.margin,x[A++]=Sn[y.position],x[A++]=k.totalWidth*C,x[A++]=y.size,x[A++]=k.verticalCenterOffset*C,x[A++]=k.totalHeight*C,x[A++]=y.labelAngle}},{key:"processLabel",value:function(v,y,m){return this.prepareLabelGlyphs(v,m),Pe(g,"processLabel",this,3)([v,y,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var v=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var m=y[0];v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.texImage2D(v.TEXTURE_2D,
0,v.RGBA,m.width,m.height,0,v.RGBA,v.UNSIGNED_BYTE,m.data),v.bindTexture(v.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?m.uniform2f(b.u_atlasSize,x[0].width,x[0].height):m.uniform2f(b.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),m.uniform1f(b.u_gamma,this.gamma),
m.uniform1f(b.u_sdfBuffer,this.sdfBuffer),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(v.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping)}},{key:"renderProgram",value:function(v,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Pe(g,"renderProgram",this,3)([v,y])}},{key:"registerFont",value:function(v){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:v,weight:y,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(v,y,m){var b=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,T=0,S=0,k=$(v),E;try{for(k.s();!(E=k.n()).done;){var w=E.value,_=w.codePointAt(0);if(_!==void 0){
var C=this.atlasManager.getGlyph(_,b);C&&(x+=C.advance,T=Math.max(T,C.bearingY),S=Math.max(S,C.atlasHeight-C.bearingY))}}}catch(A){k.e(A)}finally{k.f()}var P=y/this.atlasFontSize;return{width:x*P,height:y,textHeight:(T+S)*P}}},{key:"ensureGlyphsReady",value:function(v,y){var m=y||this.defaultFontKey,b=$(v),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;this.atlasManager.ensureGlyphs(T,m)}}catch(S){b.e(S)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var v=this.normalProgram.gl;this.atlasTexture&&(v.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(g,"kill",this,3)([])}}])})(ms);return M(d,"labelMargin",l),M(d,"zoomToLabelSizeRatioFunction",c),new d(e,n,t)}var Mv=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Pv(e,n,t){var a=mr(e),i=ea(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),r=Wu(e,t),o=r.code,s=r.multiShape,l=na(e,n),c=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=Jn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,g=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(i,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(c,`

`).concat(Tt,`
`).concat(Jt,`
`).concat(a,`
`).concat(o,`
`).concat(fs,`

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
`);return g}var ys=(function(){function e(n,t){re(this,e),M(this,"uniformLocations",{});var a=t.shapes,i=t.layers,r=t.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=ea(a),this.hasAttributeData=Object.keys(na(a,i).offsets).length>0,this.vertexShader=fr(n,Pv(a,i,r)),this.fragmentShader=gr(n,Mv),this.program=pr(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(m){return m.name}))),s=$(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=n.getUniformLocation(this.program,c)}}catch(m){s.e(m)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.
buffer);var d=$([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var g=se(f.value,2),p=g[0],v=g[1],y=n.getAttribLocation(this.program,p);y>=0&&(n.enableVertexAttribArray(y),n.vertexAttribPointer(y,1,n.FLOAT,!1,u,v))}}catch(m){d.e(m)}finally{d.f()}n.bindVertexArray(null)}return oe(e,[{key:"run",value:function(t,a,i,r,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,r.cameraAngle),s.uniform1i(l.u_nodeDataTexture,r.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,r.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,i.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,i.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Yt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Yt),l.u_layerAttributeTextureWidth&&
s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=$(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;ps(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}i.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();M(ys,"FLOATS_PER_POINT",3);function vs(e,n,t,a,i){var r,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(E,w){var _=Du(E);w===0&&(d=_),c[E.name]=w,u[w]=Qn(_)});var f=Z(a.layers),g=cs({shapes:l,layers:f,
shapeGlobalIds:l.length>1?u:void 0,antialias:i}),p=id(e,null,t,{label:s}),v=Qu(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?u:void 0}),y=Cv(e,n,t,{label:s}),m=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?wv(e,null,t,{label:s}):null,b=new ys(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),x=Tr(l,f),T=it(x),S=(r=(function(E){function w(_,C,P){var A;re(this,w),A=Se(this,w,[_,C,P]),M(A,"layerLifecycles",new Map),M(A,"layersNeedingRegeneration",new Set),M(A,"attrDescriptors",[]),A._pickingBuffer=C;var D=S.layerTextures.get(_);D||(D=new br(_,T),S.layerTextures.set(_,D)),A.layerAttributeTexture=D;var R=S.textureRefCounts.get(_)||0;S.textureRefCounts.set(_,R+1),A.packedAttributeData=new Float32Array(T.floatsPerItem),f.forEach(function(O,N){if(O.lifecycle){var F={gl:_,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(K){return _.getUniformLocation(A.normalProgram.
program,K)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(N)},requestRefresh:function(){P.refresh()}},z=O.lifecycle(F);A.layerLifecycles.set(N,z)}}),A.layerLifecycles.forEach(function(O){var N;(N=O.init)===null||N===void 0||N.call(O)});var I=new Map;return A.layerLifecycles.forEach(function(O,N){O.getAttributeData&&I.set(N,O)}),A.attrDescriptors=xr(x,T,I),A}return Te(w,E),oe(w,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,P=C.FLOAT,A=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:A,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(N,F){if(C.layersNeedingRegeneration.has(F)){var z=C.layerLifecycles.get(F);if(z!=null&&z.regenerate){var U=z.regenerate();return H(
H({},U),{},{lifecycle:N.lifecycle})}}return N}),this.layersNeedingRegeneration.clear(),g=cs({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,A=this.normalProgram,D=A.program,R=A.buffer,I=A.vertexShader,O=A.fragmentShader;P.deleteProgram(D),P.deleteBuffer(R),P.deleteShader(I),P.deleteShader(O),this.normalProgram=this.getProgramInfo("normal",P,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(C,P,A,D){var R=P*this.STRIDE;if(A.visibility==="hidden"){for(var I=R+this.STRIDE;R<I;R++)this.floats[R]=0;this.floats[P*this.STRIDE]=Uu;return}this.processVisibleItem(mn(C),R,A,D)}},{key:"processVisibleItem",value:function(C,P,A,D){var R,I=this.floats,O=this.ints;if(I[P++]=D,O[P++]=C,I[P++]=(R=A.opacity)!==null&&R!==void 0?
R:1,T.floatsPerItem!==0){var N=this.packedAttributeData;Sr(this.attrDescriptors,A,N,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(D,N)}}},{key:"setUniforms",value:function(C,P){var A=this,D=P.gl,R=P.uniformLocations;R.u_matrix&&D.uniformMatrix3fv(R.u_matrix,!1,C.matrix),R.u_sizeRatio&&D.uniform1f(R.u_sizeRatio,C.sizeRatio),R.u_correctionRatio&&D.uniform1f(R.u_correctionRatio,C.correctionRatio),R.u_pickingPadding&&D.uniform1f(R.u_pickingPadding,C.nodePickingPadding),R.u_cameraAngle&&D.uniform1f(R.u_cameraAngle,C.cameraAngle),R.u_nodeDataTexture&&D.uniform1i(R.u_nodeDataTexture,C.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&D.uniform1i(R.u_nodeDataTextureWidth,C.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Yt),D.uniform1i(R.u_layerAttributeTexture,Yt)),R.u_layerAttributeTextureWidth&&D.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&D.uniform1i(
R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})}),f.forEach(function(I){I.uniforms.forEach(function(O){A.setTypedUniform(O,P)})})}},{key:"render",value:function(C,P,A){this.maybeRegenerateShaders(),Pe(w,"render",this,3)([C,P,A])}},{key:"renderProgram",value:function(C,P){var A=P.gl,D=P.program;A.useProgram(D),P===this.normalProgram&&this.layerLifecycles.forEach(function(R){var I;(I=R.beforeRender)===null||I===void 0||I.call(R)}),Pe(w,"renderProgram",this,3)([C,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var D;(D=A.kill)===null||D===void 0||D.call(A)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,P=(S.textureRefCounts.get(C)||1)-1;P<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(C),S.textureRefCounts.delete(C)):S.textureRefCounts.set(C,P),Pe(w,"kill",this,3)([])}}])})(Qt),M(r,"layerTextures",new WeakMap),M(r,"textureRefCou\
nts",new WeakMap),r),k=new S(e,null,t);return{nodeProgram:k,labelProgram:p,backdropProgram:v,labelBackgroundProgram:y,attachmentProgram:m,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Zt=6;function $a(e){var n=e.offsets,t=e.specs,a=e.floatsPerItem,i=Object.keys(n);if(i.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var r=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=i.map(function(g){var p=t[g].size===1?"float":"vec".concat(t[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),c=s.map(function(g){return"in ".concat(g)}).join(`
`),u=Jn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:r,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function Iv(e){return`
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
`)}function Nv(e){return`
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
`)}function rd(e){return`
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
`)}function bs(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function Fv(e){return`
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
`)}function zv(e){return`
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
`)}function Gv(e){return`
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
`)}function Ov(e){return`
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
`)}function lr(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function od(e,n){var t=[];return lr(n,"path_".concat(e,"_length"))||t.push(Fv(e)),lr(n,"path_".concat(e,"_closest_t"))||t.push(zv(e)),lr(n,"path_".concat(e,"_distance"))||t.push(Gv(e)),lr(n,"path_".concat(e,"_t_at_distance"))||t.push(Ov(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function sd(e){var n,t,a,i=e.paths,r=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(i.length===0)throw new Error("At least one path is required in 'paths'");if(r.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:i,extremities:o,layers:r,path:i[0],layer:r[0],defaultHead:s,defaultTail:l}}var ld=WebGL2RenderingContext,Oa=ld.FLOAT,wu=ld.UNSIGNED_BYTE;function Bv(e,n,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),i=new Set(a);return e.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),n.forEach(
function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),t.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),Array.from(i)}function xs(e){var n=new Set,t=[],a=$(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;n.has(r.name)||(n.add(r.name),t.push("// Path: ".concat(r.name)),t.push(r.glsl),t.push(rd(r.name)),t.push(od(r.name,r.glsl)))}}catch(o){a.e(o)}finally{a.f()}return t.join(`

`)}function Wv(e){var n=[],t=$(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push("// Extremity: ".concat(i.name)),n.push(i.glsl)}}catch(r){t.e(r)}finally{t.f()}return n.join(`

`)}var Uv=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function $v(e,n){var t=n.queryName,a=n.pathFunc,i=n.returnType,r=n.params,o=n.args;if(e.length===1)return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Ss(e){return Uv.map(function(n){return $v(e,n)}).join(`

`)}function Hv(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,a){return"    case ".concat(a,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function jv(e){var n=[],t=$(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push(Iv(i.name)),n.push(Nv(i.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var r=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(r,`
    default: return findSourceClampT_`).concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return n.join(`

`)}function Vv(e,n,t,a,i){var r=it([].concat(Z(e),Z(t))),o=$a(r),s=na(a,i),l=Object.keys(s.offsets),c=function(E){var w=s.specs[E].size;return w===1?"float":"vec".concat(w)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=Jn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Jn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
`),p=l.map(function(k){return"  g_".concat(k," = v_source_").concat(k,";")}).join(`
`),v=l.map(function(k){return"  g_".concat(k," = v_target_").concat(k,";")}).join(`
`),y=new Set,m=[],b=function(E){y.has(E.name)||(y.add(E.name),m.push("uniform ".concat(E.type," ").concat(E.name,";")))};e.forEach(function(k){return k.uniforms.forEach(b)}),n.forEach(function(k){return k.uniforms.forEach(b)});var x=n.map(function(k){return le(k.widthFactor)}).join(", "),T=Math.max.apply(Math,Z(e.map(function(k){return k.minBodyLengthRatio||0}))),S=`#version 300 es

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Tt,`
`).concat(Jt,`

// Shape SDFs for node boundary clamping
`).concat(Pu(),`
`).concat(Iu(new Set(l)),`

// Path functions
`).concat(xs(e),`
`).concat(Ss(e),`
`).concat(jv(e),`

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
`);return S}var cr=0,Eu=1,ur=2;function qv(e,n,t){var a=[];t&&(a.push([cr,0,-1],[cr,0,1]),a.push([cr,1,-1],[cr,1,1]));for(var i=0;i<=e;i++){var r=i/e;a.push([Eu,r,-1],[Eu,r,1])}return n&&(a.push([ur,0,-1],[ur,0,1]),a.push([ur,1,-1],[ur,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Oa},{name:"a_zoneT",size:1,type:Oa},{name:"a_side",size:1,type:Oa}],verticesPerEdge:a.length}}function Kv(e,n,t,a){var i=it([].concat(Z(e),Z(t))),r=$a(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(y){return y.uniforms.forEach(c)}),n.forEach(function(y){return y.uniforms.forEach(c)}),t.forEach(function(y){return y.uniforms.forEach(c)});var u=a.map(function(y){var m=y.size===1?"float":"vec".concat(y.size);return"in ".concat(m," ").concat(
y.name,";")}).join(`
`),d=n.map(function(y){return le(y.widthFactor)}).join(", "),f=Math.max.apply(Math,Z(e.map(function(y){return y.minBodyLengthRatio||0}))),g=t.some(function(y){return y.needsNodeColors}),p=e.some(function(y){return y.needsNodeSize}),v=`#version 300 es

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
`).concat(r.uniformDeclarations,`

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
`).concat(r.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(d,`);

// All path functions
`).concat(xs(e),`

// Path selector functions
`).concat(Ss(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Tt,`
`).concat(g?Bu:"",`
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
`).concat(r.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(r.varyingAssignments,`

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
`);return v}function Xv(e,n,t,a){var i=it([].concat(Z(e),Z(t))),r=$a(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(function(m){return m.uniforms.forEach(c)});var u=n.map(function(m){var b;return le((b=m.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,T;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):le((x=(T=n[0])===null||T===void 0?void 0:T.baseRatio)!==null&&x!==void 0?x:.5)},f=n.some(function(m){return gt(m.length)?!0:m.length>0}),g=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),v=t.map(function(m,b){return"  // Layer ".concat(b+1,": ").concat(m.name,`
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
`).concat(r.fragmentVaryingDeclarations,`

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
`).concat(xs(e),`

// Path selector functions
`).concat(Ss(e),`

// All extremity functions
`).concat(Wv(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Hv(n),`

// Layer functions
`).concat(t.map(function(m){return m.glsl}).join(`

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
`);return y}function Yv(e,n,t){var a=gt(n.length)?!0:n.length>0,i=gt(t.length)?!0:t.length>0;if(e.generateConstantData){var r=e.generateConstantData();return{data:r.data,attributes:r.attributes,verticesPerEdge:r.verticesPerEdge}}return qv(e.segments,a,i)}function us(e){var n,t=sd(e),a=t.paths,i=t.extremities,r=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,c=new Map,u=$(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=$(i),p;try{for(g.s();!(p=g.n()).done;){var v=p.value,y=$(i),m;try{for(y.s();!(m=y.n()).done;){var b=m.value,x="".concat(f.name,":").concat(v.name,":").concat(b.name),T=Yv(f,v,b);s.set(x,T.verticesPerEdge),l.set(x,T.data);var S=$(T.attributes),k;try{for(S.s();!(k=S.n()).done;){var E=k.value;c.has(E.name)||c.set(E.name,E)}}catch(J){S.e(J)}finally{S.f()}}}catch(J){y.e(J)}finally{y.f()}}}catch(J){g.e(J)}finally{g.f()}}}catch(J){u.e(J)}finally{u.f()}var w=Array.from(c.values()),_={};w.forEach(function(J,ne){_[J.name]=ne});var C=0,P="",A=$(s),D;try{for(A.
s();!(D=A.n()).done;){var R=se(D.value,2),I=R[0],O=R[1];O>C&&(C=O,P=I)}}catch(J){A.e(J)}finally{A.f()}var N=l.get(P)||[],F=P.split(":"),z=se(F,1),U=z[0],K=a.find(function(J){return J.name===U}),V=[];K!=null&&K.generateConstantData?V=K.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=N.map(function(J){var ne=new Array(w.length).fill(0);return V.forEach(function(ht,$e){var Pt=_[ht.name];Pt!==void 0&&$e<J.length&&(ne[Pt]=J[$e])}),ne});return{vertexShader:Kv(a,i,r,w),fragmentShader:Xv(a,i,r,o),uniforms:Bv(a,i,r),attributes:Zv(),verticesPerEdge:C,constantData:ae,constantAttributes:w,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Zv(e,n,t){return[{name:"a_edgeIndex",size:1,type:Oa},{name:"a_color",size:4,type:wu,normalized:!0},{name:"a_id",size:4,type:wu,normalized:!0},{name:"a_opacity",size:1,type:Oa}]}var Jv=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,cd=(function(){function e(n,t){re(this,e),M(this,"uniformLocations",{});var a=t.paths,i=t.extremities,r=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=it([].concat(Z(a),Z(r))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(na(o,s).offsets).length>0,this.vertexShader=fr(n,Vv(a,i,r,o,s)),this.fragmentShader=gr(n,Jv),this.program=pr(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(Z(a),Z(i));c<u.length;c++){var d=u[c],f=$(d.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(x){f.e(x)}finally{f.f()}}var v=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerN\
ode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(x){return x.name}))),y=$(v),m;try{for(y.s();!(m=y.n()).done;){var b=m.value;this.uniformLocations[b]=n.getUniformLocation(this.program,b)}}catch(x){y.e(x)}finally{y.f()}this.vao=n.createVertexArray()}return oe(e,[{key:"run",value:function(t,a,i,r,o){if(i!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,
t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&r&&(r.bind(Zt),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Zt),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,r.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,r.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Yt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Yt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=$(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;ps(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.
drawArrays(s.POINTS,0,i),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function za(e,n,t,a,i,r){if(e.length===1)return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(r,");")}).join(`
`);return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
  }
}`)}var Qv=`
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
`;function eb(e,n){var t=le(e),a=le(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(t,") / (").concat(a," - ").concat(t,`);
  return 1.0;
}
`)}var tb=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,nb=`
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
`;function ud(e){var n=e.paths,t=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,i=n.some(function(s){return s.hasSharpCorners}),r=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||rd(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(od(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=i?`// Corner function selectors (only some paths have sharp corners)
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

`.concat(Tt,`
`).concat(kn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(r,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(za(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(za(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(za(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(za(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(za(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Qv,`
`).concat(eb(t,a),`
`).concat(tb,`
`).concat(nb,`
`)}var ab=St.fontSize,ib=new Map,dd=24,Au=(dd+1)*2;function rb(e){var n=e.paths,t=e.fontSizeMode,a=e.headLengthRatio,i=e.tailLengthRatio,r=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",c=Kt(),u=it([].concat(Z(n),[c])),d=$a(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(ab),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(i),`;
const int RIBBON_SEGMENTS = `).concat(dd,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ud({paths:n,minVisibilityThreshold:r,fullVisibilityThreshold:o}),`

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
`);return f}var ob=`#version 300 es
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
`;function hd(e,n,t,a){var i=a.shaderConfig,r=i.paths,o=i.fontSizeMode;if(r.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Kt(),l=it([].concat(Z(r),[s])),c=xr([].concat(Z(r),[s]),l),u=rb(i),d=(function(f){function g(p,v,y){var m;return re(this,g),m=Se(this,g,[p,v,y]),M(m,"totalCount",0),M(m,"bufferCapacity",0),M(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new br(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return Te(g,f),oe(g,[{key:"getDefinition",value:function(){for(var v=WebGL2RenderingContext,y=v.FLOAT,m=v.UNSIGNED_BYTE,b=v.TRIANGLE_STRIP,x=[],T=0;T<Au;T++)x.push([T]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeT\
exture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Au,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:ob,METHOD:b,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_totalTextWidth",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_margin",size:1,type:y},{name:"a_padding",size:1,type:y},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:y}],CONSTANT_DATA:x}}},{key:"processEdgeLabelBackground",value:function(v,y,m){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(y);var x=this.packedAttributeData;Sr(c,m.edgeAttributes,x,"",ib,0),this.edgeAttributeTexture.updateAllAttributes(y,x)}var T=this.floats,S=this.ints,k=v*this.STRIDE;T[k++]=m.edgeIndex,T[k++]=b,T[k++]=m.baseFontSize,T[k++]=m.totalTextWidth,T[k++]=m.positionMode,T[k++]=
m.margin,T[k++]=m.padding,T[k++]=m.color,S[k++]=m.id}},{key:"setUniforms",value:function(v,y){var m=y.gl,b=y.uniformLocations;if(m.uniformMatrix3fv(b.u_matrix,!1,v.matrix),m.uniform1f(b.u_sizeRatio,v.sizeRatio),m.uniform1f(b.u_correctionRatio,v.correctionRatio),m.uniform1f(b.u_pixelRatio,v.pixelRatio),m.uniform1f(b.u_cameraAngle,v.cameraAngle),m.uniform2f(b.u_resolution,v.width,v.height),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&m.uniform1i(b.u_edgeDataTexture,v.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&m.uniform1i(b.u_edgeDataTextureWidth,v.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&m.uniform1i(b.u_edgeFrameTexture,v.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(b.u_edgeFrameTextureWidth,v.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.
getSetting("zoomToSizeRatioFunction");m.uniform1f(b.u_zoomSizeRatio,1/x(v.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Zt),m.uniform1i(b.u_edgeAttributeTexture,Zt),m.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(v,y){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Pe(g,"renderProgram",this,3)([v,y])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(v,y){var m=y.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*
1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Qt);return new d(e,n,t)}function fd(e){var n,t,a,i,r,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(i=e.minVisibilityThreshold)!==null&&i!==void 0?i:.7,fullVisibilityThreshold:(r=e.fullVisibilityThreshold)!==null&&r!==void 0?r:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var sb=St.fontSize,lb=17/64;function cb(e){var n=e.paths,t=e.hasBorder,a=t===void 0?!1:t,i=e.fontSizeMode,r=i===void 0?"fixed":i,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=r==="scaled",g=n.some(function(b){return b.hasSharpCorners}),p=Kt(),v=it([].concat(Z(n),[p])),y=$a(v),m=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(sb),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(lb),`;  // Baseline to visual center ratio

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
`).concat(ud({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`);return m}function ub(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,a=`#version 300 es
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
`);return a}function db(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&a.push("u_zoomSizeRatio"),n&&a.push("u_borderWidth");var i=$(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=$(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){i.e(u)}finally{i.f()}return a}function gd(e){var n=e.hasBorder,t=n===void 0?!1:n,a=e.fontSizeMode,i=a===void 0?"fixed":a;return{vertexShader:cb(e),fragmentShader:ub({hasBorder:t}),uniforms:db(
e.paths,t,i)}}var hb=new Map;function fb(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function pd(e,n,t,a){var i=a.color,r=a.margin,o=a.textBorder,s=fd(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=gd({paths:l,hasBorder:g,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),v=(function(y){function m(b,x,T){var S;re(this,m),S=Se(this,m,[b,x,T]),M(S,"atlasTexture",null),M(S,"atlasNeedsUpdate",!1),M(S,"refreshTimeout",null),M(S,"labelGlyphCache",new Map),M(S,"edgeAttributeTexture",null);var k=Kt();if(S.attributeLayout=it([].concat(Z(l),[k])),S.attrDescriptors=xr([].concat(Z(l),[k]),S.attributeLayout),S.edgeAttributeTexture=new br(b,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new xn,S.gamma=.025,S.sdfBuffer=St.cutoff,S.atlasTexture=b.createTexture(),!S.atlasTexture)throw new Error(
"EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,S.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),S.atlasManager.on(xn.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(E),S}return Te(m,y),oe(m,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,T=x.FLOAT,S=x.UNSIGNED_BYTE,k=x.TRIANGLE_STRIP,E=new Set,w=[],_=$(l),C;try{for(_.s();!(C=_.n()).done;){var P=C.value,A=$(P.attributes),D;try{for(A.s();!(D=A.n()).done;){var R=D.value,I=R.name.startsWith("\
a_")?R.name:"a_".concat(R.name);E.has(I)||(E.add(I),w.push({name:I,size:R.size,type:R.type}))}}catch(O){A.e(O)}finally{A.f()}}}catch(O){_.e(O)}finally{_.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:k,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:S,normalized:!0}].concat(Z(g?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),Z(w.filter(function(O){return!["a_curvature","curvature"].includes(O.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(x);return}var S=T.text,k=T.fontKey||this.defaultFontKey;this.atlasManager.
ensureGlyphs(S,k);var E=[],w=[],_=0,C=$(S),P;try{for(C.s();!(P=C.n()).done;){var A=P.value,D=A.codePointAt(0);if(D===void 0){E.push(void 0),w.push(_);continue}var R=this.atlasManager.getGlyph(D,k);E.push(R),w.push(_),R&&(_+=R.advance)}}catch(I){C.e(I)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:E,xOffsets:w,totalWidth:_})}},{key:"processCharacter",value:function(x,T,S,k){var E,w,_,C=this.floats,P=this.STRIDE,A=x*P,D=this.labelGlyphCache.get(T.parentKey);if(!D||!D.glyphs[k]){for(var R=0;R<P;R++)C[A+R]=0;return}var I=D.glyphs[k],O=D.xOffsets[k],N=m.labelColor,F=N&&ie(N)==="object"&&"color"in N&&N.color?N.color:T.color,z=qe(F),U=A;C[U++]=T.edgeIndex,C[U++]=(E=(w=this.edgeAttributeTexture)===null||w===void 0?void 0:w.getIndex(T.parentKey))!==null&&E!==void 0?E:0,C[U++]=T.size,C[U++]=O,C[U++]=I.advance,C[U++]=D.totalWidth,C[U++]=fb(T.position),C[U++]=I.atlasWidth,C[U++]=I.atlasHeight,C[U++]=I.bearingX,C[U++]=-I.bearingY,C[U++]=I.atlasX,C[U++]=I.atlasY,C[U++]=I.atlasWidth,C[U++]=I.atlasHeight;
var K=(_=m.labelMargin)!==null&&_!==void 0?_:T.margin;if(C[U++]=K,C[U++]=0,C[U++]=z,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",C[U++]=qe(V)}var ae=new Set,J=$(l),ne;try{for(J.s();!(ne=J.n()).done;){var ht=ne.value,$e=$(ht.attributes),Pt;try{for($e.s();!(Pt=$e.n()).done;){var Bn=Pt.value,xa=Bn.name.startsWith("a_")?Bn.name.slice(2):Bn.name;if(xa!=="curvature"&&!ae.has(xa)){ae.add(xa);for(var Sa=0;Sa<Bn.size;Sa++)C[U++]=0}}}catch(Ta){$e.e(Ta)}finally{$e.f()}}}catch(Ta){J.e(Ta)}finally{J.f()}}},{key:"processEdgeLabel",value:function(x,T,S){if(this.prepareLabelGlyphs(x,S),this.edgeAttributeTexture&&!S.hidden&&S.text){this.edgeAttributeTexture.allocate(x);var k=this.packedAttributeData;Sr(this.attrDescriptors,S.edgeAttributes,k,"",hb,0),this.edgeAttributeTexture.updateAllAttributes(x,k)}return Pe(m,"processLabel",this,3)([x,T,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,T=this.atlasManager.getTextures();
if(T.length!==0){var S=T[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,S.width,S.height,0,x.RGBA,x.UNSIGNED_BYTE,S.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,T){var S=T.gl,k=T.uniformLocations,E=this.atlasManager.getTextures(),w=E.length>0?[E[0].width,E[0].height]:[1,1];if(S.uniformMatrix3fv(k.u_matrix,!1,x.matrix),S.uniform1f(k.u_sizeRatio,x.sizeRatio),S.uniform1f(k.u_correctionRatio,x.correctionRatio),S.uniform1f(k.u_pixelRatio,x.pixelRatio),S.uniform1f(k.u_cameraAngle,x.cameraAngle),S.uniform1f(k.u_sdfBufferPixels,St.buffer),S.uniform2f(k.u_resolution,x.width,x.height),S.uniform2f(k.u_atlasSize,w[0],w[1]),S.uniform1f(k.u_gamma,this.gamma),S.uniform1f(k.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&S.uniform1i(k.u_nodeDataTexture,x.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==
void 0&&S.uniform1i(k.u_nodeDataTextureWidth,x.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&S.uniform1i(k.u_edgeDataTexture,x.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&S.uniform1i(k.u_edgeDataTextureWidth,x.edgeDataTextureWidth),k.u_edgeFrameTexture!==void 0&&S.uniform1i(k.u_edgeFrameTexture,x.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(k.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),g&&o&&k.u_borderWidth!==void 0){var _=o.width/St.buffer*this.sdfBuffer;S.uniform1f(k.u_borderWidth,_)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Zt),S.uniform1i(k.u_edgeAttributeTexture,Zt),S.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/C(x.zoomRatio);S.uniform1f(k.u_zoomSizeRatio,
P)}}},{key:"renderProgram",value:function(x,T){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Pe(m,"renderProgram",this,3)([x,T])}},{key:"registerFont",value:function(x){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:T,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,T){var S=T||this.defaultFontKey,k=$(x),E;try{for(k.s();!(E=k.n()).done;){var w=E.value;this.atlasManager.ensureGlyphs(w,S)}}catch(_){k.e(_)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,T){var S=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,E=$(x),w;try{for(E.
s();!(w=E.n()).done;){var _=w.value,C=_.codePointAt(0);if(C!==void 0){var P=this.atlasManager.getGlyph(C,S);P&&(k+=P.advance)}}}catch(A){E.e(A)}finally{E.f()}return k}},{key:"measureLabel",value:function(x,T,S){var k=this.measureLabelAtlasWidth(x,S),E=T/St.fontSize;return{width:k*E,height:T,textHeight:T}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(m,"kill",this,3)([])}}])})(ms);return M(v,"labelColor",i),M(v,"labelMargin",r),new v(e,n,t)}function gb(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Ts(e,n,t,a,i,r,o){var s,l,c=sd(a),u=c.paths,d=c.layers,f=c.defaultHead,g=c.defaultTail,p=[gb()].concat(Z(c.extremities)),v={},y={};u.forEach(function(A,D){return v[A.name]=D}),p.forEach(function(A,D){return y[A.name]=D});var m=(s=y[f])!==null&&s!==void 0?s:0,b=(l=y[g])!==null&&l!==void 0?l:0,x=null,T=it([].concat(Z(u),Z(d))),S=(function(A){function D(R,I,O){var N;re(this,D),x||(x=us({paths:u,extremities:p,layers:d,antialias:i})),N=Se(this,D,[R,I,O]),M(N,"layerLifecycles",new Map),M(N,"needsShaderRegeneration",!1),M(N,"edgeAttributeTexture",null),M(N,"layout",T),M(N,"attrDescriptors",[]),M(N,"lifecycleIndexOffset",u.length),N._pickingBuffer=I,N.edgeAttributeTexture=new br(R,N.layout),N.packedAttributeData=new Float32Array(N.layout.floatsPerItem),d.forEach(function(z,U){if(z.lifecycle){var K={gl:R,renderer:{refresh:function(){return O.refresh()}},getUniformLocation:function(ae){return R.getUniformLocation(
N.normalProgram.program,ae)},requestShaderRegeneration:function(){N.needsShaderRegeneration=!0},requestRefresh:function(){O.refresh()}};N.layerLifecycles.set(U,z.lifecycle(K))}}),N.layerLifecycles.forEach(function(z){var U;return(U=z.init)===null||U===void 0?void 0:U.call(z)});var F=new Map;return N.layerLifecycles.forEach(function(z,U){z.getAttributeData&&F.set(u.length+U,z)}),N.attrDescriptors=xr([].concat(Z(u),Z(d)),N.layout,F),N}return Te(D,A),oe(D,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,O,N){var F=I,z=0,U=m,K=b,V=O?F.selfLoopPath:N&&F.parallelPath?F.parallelPath:F.path;V&&v[V]!==void 0&&(z=v[V]),F.head&&F.head!=="none"&&y[F.head]!==void 0&&(U=y[F.head]),F.tail&&F.tail!=="none"&&y[F.tail]!==void 0&&(K=y[F.tail]);var ae=p[U],J=p[K];return{pathId:z,headId:U,tailId:K,headLengthRatio:gt(ae.length)?0:ae.length,tailLengthRatio:gt(J.length)?0:J.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,
O=I.TRIANGLE_STRIP,N=O,F=x;return{VERTICES:F.verticesPerEdge,VERTEX_SHADER_SOURCE:F.vertexShader,FRAGMENT_SHADER_SOURCE:F.fragmentShader,METHOD:N,UNIFORMS:F.uniforms,ATTRIBUTES:F.attributes,CONSTANT_ATTRIBUTES:F.constantAttributes,CONSTANT_DATA:F.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var O=d.map(function(ae,J){var ne=I.layerLifecycles.get(J);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=us({paths:u,extremities:p,layers:O,antialias:this.renderer.getSetting("antialiasEdges")});var N=this.normalProgram.gl,F=this.normalProgram,z=F.program,U=F.buffer,K=F.vertexShader,V=F.fragmentShader;N.deleteProgram(z),N.deleteBuffer(U),N.deleteShader(K),N.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",N,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,O,N,F,z,U){var K=O*this.STRIDE;if(z.visibility==="hidden"||N.visibility==="hidden"||F.visibility===
"hidden"){for(var V=K+this.STRIDE;K<V;K++)this.floats[K]=0;this.floats[O*this.STRIDE]=Uu;return}this.processVisibleItem(mn(I),K,N,F,z,U)}},{key:"processVisibleItem",value:function(I,O,N,F,z,U){var K,V=this.floats,ae=this.ints;V[O++]=U,V[O++]=qe(z.color),ae[O++]=I,V[O++]=(K=z.opacity)!==null&&K!==void 0?K:1;var J=this.packedAttributeData;Sr(this.attrDescriptors,z,J,z.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(U,J)}},{key:"setUniforms",value:function(I,O){var N=this,F=O.gl,z=O.uniformLocations;z.u_matrix&&F.uniformMatrix3fv(z.u_matrix,!1,I.matrix),z.u_sizeRatio&&F.uniform1f(z.u_sizeRatio,I.sizeRatio),z.u_correctionRatio&&F.uniform1f(z.u_correctionRatio,I.correctionRatio),z.u_zoomRatio&&F.uniform1f(z.u_zoomRatio,I.zoomRatio),z.u_pixelRatio&&F.uniform1f(z.u_pixelRatio,I.pixelRatio),z.u_cameraAngle&&F.uniform1f(z.u_cameraAngle,I.cameraAngle),z.u_feather&&F.uniform1f(z.u_feather,I.antiAliasingFeather),z.u_minEdgeThickness&&F.uniform1f(
z.u_minEdgeThickness,I.minEdgeThickness),z.u_pickingPadding&&F.uniform1f(z.u_pickingPadding,I.edgePickingPadding),z.u_nodeDataTexture&&F.uniform1i(z.u_nodeDataTexture,I.nodeDataTextureUnit),z.u_nodeDataTextureWidth&&F.uniform1i(z.u_nodeDataTextureWidth,I.nodeDataTextureWidth),z.u_edgeDataTexture&&F.uniform1i(z.u_edgeDataTexture,I.edgeDataTextureUnit),z.u_edgeDataTextureWidth&&F.uniform1i(z.u_edgeDataTextureWidth,I.edgeDataTextureWidth),z.u_edgeFrameTexture&&F.uniform1i(z.u_edgeFrameTexture,I.edgeFrameTextureUnit),z.u_edgeFrameTextureWidth&&F.uniform1i(z.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Zt),z.u_edgeAttributeTexture&&F.uniform1i(z.u_edgeAttributeTexture,Zt),z.u_edgeAttributeTextureWidth&&F.uniform1i(z.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),z.u_edgeAttributeTexelsPerEdge&&F.uniform1i(z.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));
var U=new Set;u.forEach(function(K){K.uniforms.forEach(function(V){U.has(V.name)||(U.add(V.name),N.setTypedUniform(V,O))})}),p.forEach(function(K){K.uniforms.forEach(function(V){U.has(V.name)||(U.add(V.name),N.setTypedUniform(V,O))})}),d.forEach(function(K){K.uniforms.forEach(function(V){U.has(V.name)||(U.add(V.name),N.setTypedUniform(V,O))})})}},{key:"render",value:function(I,O,N){this.maybeRegenerateShaders(),Pe(D,"render",this,3)([I,O,N])}},{key:"renderProgram",value:function(I,O){this.layerLifecycles.forEach(function(N){var F;return(F=N.beforeRender)===null||F===void 0?void 0:F.call(N)}),Pe(D,"renderProgram",this,3)([I,O])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var O;return(O=I.kill)===null||O===void 0?void 0:O.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),
Pe(D,"kill",this,3)([])}}])})(Qt),k=p[m],E=p[b],w=H({paths:u,headLengthRatio:gt(k.length)?0:k.length,tailLengthRatio:gt(E.length)?0:E.length},a.label),_=fd(w),C=function(){return{labelProgram:pd(e,null,t,w),labelBackgroundProgram:hd(e,n,t,{shaderConfig:_})}},P=new cd(e,{paths:u,extremities:p,layers:d,nodeShapes:r,nodeLayers:o});return{edgeProgram:new S(e,null,t),createLabelPrograms:C,framePass:P}}function pb(e){return ie(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function mb(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function yb(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function vb(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function bb(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function xb(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Sb(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Tb(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function kb(e){if(pb(e))return e;if(xb(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function _b(e){if(mb(e))return e;if(eu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid nod\
e layer specification: ".concat(JSON.stringify(e)))}function wb(e){if(yb(e))return e;if(Sb(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function Eb(e){if(bb(e))return e;if(tu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function Ab(e){if(vb(e))return e;if(Tb(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function md(e){var n,t,a=(n=e?.shapes)!==null&&n!==void 0?n:Ia.shapes,i=(t=e?.layers)!==null&&t!==void 0?t:Ia.layers,r=a.map(kb),o=i.map(_b);if(r.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:r,layers:o}}function Cb(e){
var n,t,a,i=(n=e?.paths)!==null&&n!==void 0?n:Kn.paths,r=(t=e?.extremities)!==null&&t!==void 0?t:Kn.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:Kn.layers,s=i.map(wb),l=r.map(Ab).filter(function(u){return u!==null}),c=o.map(Eb);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:c}}function yd(e,n){var t={},a=$(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.variables&&Object.assign(t,r.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(t,n||{}),t}function vd(e,n,t,a,i){var r=md(a),o=r.shapes,s=r.layers,l=yd(o,a?.variables),c=vs(e,n,t,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},i);return H(H({},c),{},{variables:l})}function bd(e,n,t,a,i,r){var o=Cb(a),s=o.paths,l=o.extremities,c=o.layers,u=md(r),d=u.shapes,f=u.layers,g=yd(s,a?.variables),p=Ts(e,n,t,{paths:s,extremities:l,layers:c,
defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},i,d,f);return H(H({},p),{},{variables:g,paths:s})}var Rb=2;function xd(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Rb,i=n.canvas,r=i.width,o=i.height,s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=[],g=$(e),p;try{for(g.s();!(p=g.n()).done;){var v=p.value,y=v.width+a,m=v.height+a;if(y>r||m>o||s+y>r&&l+c+m>o){f.push(v);continue}s+y>r&&(u=Math.max(u,s),s=0,l+=c,c=m),v.draw(n,s,l),d[v.key]={x:s,y:l,width:v.width,height:v.height},s+=y,c=Math.max(c,m)}}catch(b){g.e(b)}finally{g.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function Ke(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}Ke=function(r,o,s,l){function c(u,d){Ke(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},Ke(e,n,t,a)}function Xe(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,v,y){var m=p&&p.prototype instanceof s?p:s,b=Object.create(m.prototype);return Ke(b,"_invoke",(function(x,T,S){var k,E,w,_=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(R,I){return k=R,E=0,w=e,A.n=I,o}};function D(R,I){for(E=R,w=I,n=0;!P&&_&&!O&&n<C.length;n++){var O,N=C[n],F=A.p,z=N[2];R>3?(O=z===I)&&(w=N[(E=N[4])?5:(E=3,3)],N[4]=N[5]=e):N[0]<=F&&((O=R<2&&F<N[1])?(E=0,A.v=I,A.n=N[1]):F<z&&(O=R<3||N[0]>I||I>z)&&(N[4]=R,N[5]=I,A.n=z,E=0))}if(O||R>1)return o;throw P=!0,I}return function(R,I,O){if(_>1)throw TypeError("Generator is already running");for(P&&I===1&&D(
I,O),E=I,w=O;(n=E<2?e:w)||!P;){k||(E?E<3?(E>1&&(A.n=-1),D(E,w)):A.n=w:A.v=w);try{if(_=2,k){if(E||(R="next"),n=k[R]){if(!(n=n.call(k,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,E<2&&(E=0)}else E===1&&(n=k.return)&&n.call(k),E<2&&(w=TypeError("The iterator does not provide a '"+R+"' method"),E=1);k=e}else if((n=(P=A.n<0)?w:x.call(T,A))!==o)break}catch(N){k=e,E=1,w=N}finally{_=1}}return{value:n,done:P}}})(g,v,y),!0),b}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Ke(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Ke(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Ke(d,"constructor",c),Ke(c,"constructor",l),l.displayName="GeneratorFunction",Ke(c,i,"GeneratorFunction"),Ke(d),Ke(d,i,"Generator"),Ke(d,a,function(){return this}),Ke(d,"toString",function(){
return"[object Generator]"}),(Xe=function(){return{w:r,m:f}})()}function Sd(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function ia(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){Sd(r,a,i,o,s,"next",l)}function s(l){Sd(r,a,i,o,s,"throw",l)}o(void 0)})}}var kr=new Map,Td=!1;function Lb(e){return new Promise(function(n,t){var a=new FileReader;a.onload=function(){return n(a.result)},a.onerror=t,a.readAsDataURL(e)})}function Db(e){if(!kr.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(Lb).catch(function(){return kr.delete(e),null});kr.set(e,n)}return kr.get(e)}function Mb(e){return ks.apply(this,arguments)}function ks(){return ks=ia(Xe().m(function e(n){var t,a,i;return Xe().w(function(r){for(;;)switch(r.n){case 0:return t=document.createElement("div"),t.innerHTML=n,a=Array.from(t.querySelectorAll("img[src]")),i=a.filter(function(o){return!o.getAttribute(
"src").startsWith("data:")}),r.n=1,Promise.all(i.map((function(){var o=ia(Xe().m(function s(l){var c;return Xe().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,Db(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute("src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return r.a(2,t.innerHTML)}},e)})),ks.apply(this,arguments)}function kd(e){return _s.apply(this,arguments)}function _s(){return _s=ia(Xe().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,v=arguments;return Xe().w(function(y){for(;;)switch(y.n){case 0:if(t=v.length>1&&v[1]!==void 0?v[1]:1,a=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,i=new DOMParser,r=i.parseFromString(a,"image/svg+xml"),o=r.querySelector("svg"),o){y.n=1;break}return y.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),
!(!(s>0)||!(l>0))){y.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),y.a(2,null);case 2:return d=Math.ceil(s*t),f=Math.ceil(l*t),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),y.a(2,new Promise(function(m){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=f,x.getContext("2d").drawImage(b,0,0,d,f),URL.revokeObjectURL(p);try{x.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){Td||(Td=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw T}m(x)},b.onerror=function(){URL.revokeObjectURL(p),m(null)},b.src=p}))}},e)})),_s.apply(this,arguments)}function Pb(e,n){var t=document.createElement("div");t.style.cssText=
"position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var a=t.getBoundingClientRect(),i=a.width,r=a.height;return document.body.removeChild(t),{width:Math.ceil(i),height:Math.ceil(r)}}function Ib(e,n,t,a){return ws.apply(this,arguments)}function ws(){return ws=ia(Xe().m(function e(n,t,a,i){var r,o,s,l,c,u,d,f,g=arguments;return Xe().w(function(p){for(;;)switch(p.n){case 0:return r=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,p.n=1,Mb(o);case 1:return s=p.v,(a==null||i==null)&&(l=Pb(s,t),a=a??l.width,i=i??l.height),c=Math.ceil(a*r),u=Math.ceil(i*r),d=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(i,'">')+'<foreignObject width="'.concat(a,'" height="').concat(i,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;pa\
dding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,kd(f,1))}},e)})),ws.apply(this,arguments)}function Nb(e){return Es.apply(this,arguments)}function Es(){return Es=ia(Xe().m(function e(n){var t,a=arguments,i;return Xe().w(function(r){for(;;)switch(r.n){case 0:t=a.length>1&&a[1]!==void 0?a[1]:1,i=n.type,r.n=i==="canvas"?1:i==="svg"?2:i==="html"?3:4;break;case 1:return r.a(2,n.canvas);case 2:return r.a(2,kd(n.svg,t));case 3:return r.a(2,Ib(n.html,n.css,n.width,n.height,t));case 4:return r.a(2)}},e)})),Es.apply(this,arguments)}var aa=2048,_d=(function(){function e(n,t,a){re(this,e),M(this,"cache",new Map),M(this,"pending",new Set),M(this,"atlas",{}),M(this,"glTexture",null),M(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=aa,this.packCanvas.height=aa,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(t,a,i){var r=this,o="".concat(t,"\
:").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(i);if(l){this.pending.add(o);var c=i.pixelRatio;Promise.resolve(l).then((function(){var u=ia(Xe().m(function d(f){var g;return Xe().w(function(p){for(;;)switch(p.n){case 0:if(r.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(r.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,Nb(f,c);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:r.cache.set(o,{image:g,width:g.width,height:g.height}),r.dirty=!0,r.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(c,u){t.push({key:u,width:c.width,height:c.height,draw:function(f,g,p){f.drawImage(c.image,g,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,aa,
aa);var i=xd(t,this.packCtx,a),r=i.atlas,o=i.remaining;this.atlas=r,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(aa,"x").concat(aa," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Ua),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,a){var i="".concat(t,":").concat(
a);return this.atlas[i]||null}},{key:"invalidateNode",value:function(t){var a="".concat(t,":"),i=$(this.cache.keys()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){i.e(u)}finally{i.f()}var s=$(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),As=(function(){function e(n){re(this,e),M(this,"buckets",new Map),M(this,"keyDepth",new Map);var t=$(n),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;this.buckets.set(i,new Set)}}catch(r){t.e(
r)}finally{t.f()}}return oe(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,a){var i,r=this.keyDepth.get(t);if(r!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));r!==void 0&&((i=this.buckets.get(r))===null||i===void 0||i.delete(t)),o.add(t),this.keyDepth.set(t,a)}}},{key:"remove",value:function(t){var a=this.keyDepth.get(t);a!==void 0&&(this.buckets.get(a).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=$(this.buckets.values()),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;i.clear()}}catch(r){t.e(r)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,a){var i=this.buckets.get(t);return!i||i.size===0?[]:Z(i).sort(function(r,o){return a(r)-a(o)})}}])})(),wd=(function(e){function n(t,a){return re(this,n),Se(this,n,[t,2,a])}return Te(n,e),oe(n,[{key:"updateNode",value:function(a,i,r,o,s,l,c,u){
var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Gt(u),g=se(f,4),p=g[0],v=g[1],y=g[2],m=g[3],b=d*2*4;this.data[b]=i,this.data[b+1]=r,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=p*65536+v*256+y,this.data[b+7]=m/255,this.markDirty(d)}}])})(Wa),Fb=1024,zb=1.5,Cs=(function(){function e(n,t){var a;if(re(this,e),M(this,"texture",null),M(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((a=t.initialCapacity)!==null&&a!==void 0?a:Fb);var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(
2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var a=Math.min(t,this.maxTextureSize),i=Math.ceil(t/a);return{width:a,height:i}}},{key:"create",value:function(){var t=this.gl,a=this.channels===1?t.R32F:t.RGBA32F,i=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,i,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer f\
or frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*zb));var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_b\
uffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Ed=(function(e){function n(t,a){return re(this,n),Se(this,n,[t,2,a])}return Te(n,e),oe(n,[{key:"updateEdge",value:function(a,i,r,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=i,this.data[g+1]=r,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=c,this.data[g+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(Wa);var dk=je(Vt()),hk=je(bn());function Gb(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function Ad(e,n){if(e==null)return{};var t,a,i=Gb(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}var Ob=["factor"],Bb=["factor"],Cd=1.5,Rs={x:.5,y:.5,angle:0,ratio:1},Rd=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=Se(this,n,[].concat(i)),M(t,"minRatio",null),M(t,"maxRatio",null),M(t,"enabled",!0),M(t,"enabledZooming",!0),M(t,"enabledPanning",!0),M(t,"enabledRotation",!0),M(t,"constrainState",null),M(t,"state",H({},Rs)),M(t,"previousState",H({},Rs)),M(t,"nextFrame",null),M(t,"currentAnimationFrom",null),M(t,"currentAnimationTo",null),M(t,"animationCallback",null),t}return Te(n,e),oe(n,[{key:"x",get:function(){return this.state.x}},{key:"\
y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return H({},this.state)}},{key:"getPreviousState",value:function(){return H({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var i=a;return typeof this.minRatio=="number"&&(i=Math.max(i,this.minRatio)),typeof this.maxRatio=="number"&&(i=Math.min(i,this.maxRatio)),i}},{key:"validateState",value:function(a){var i=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(i.x=a.x),this.enabledPanning&&typeof a.y=="number"&&(i.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(i.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(i.angle=a.angle),this.constrainState?this.constrainState(i):i}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var i=this.validateState(a);return mu(
this.state,i)?this:(this.previousState=this.state,this.state=i,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,i){var r=this;return this.enabled?new Promise(function(o){return r.runAnimation(a,H(H({},bu),i),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Cd:i,o=Ad(a,Ob);return this.animate({ratio:this.ratio/r},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Cd:i,o=Ad(a,Bb);return this.animate({ratio:this.ratio*r},o)}},{key:"reset",value:function(a){return this.animate(Rs,a)}},{key:"runAnimation",value:function(a,i,r){var o=this,
s=Yi(i.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=i.duration>0?(Date.now()-l)/i.duration:1;if(g>=1){o.nextFrame=null,o.setState(u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:c.x+(u.x-c.x)*p,y:c.y+(u.y-c.y)*p,angle:c.angle+(u.angle-c.angle)*p,ratio:c.ratio+(u.ratio-c.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=r,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var i=this.currentAnimationFrom,r=this.currentAnimationTo;!i||!r||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:i,to:r,completed:a}))}}],[{key:"from",value:function(a){var i=new n;return i.setState(a)}}])})(er);function Ye(e,n){
var t=n.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function kt(e,n){var t=H(H({},Ye(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function _n(e){var n="x"in e?e:H(H({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Wb(e,n){var t=kt(e,n);return t.delta=jd(e),t}var Ub=2;function Er(e){for(var n=[],t=0,a=Math.min(e.length,Ub);t<a;t++)n.push(e[t]);return n}function Ha(e,n,t){var a={touches:Er(e.touches).map(function(i){return Ye(i,t)}),previousTouches:n.map(function(i){return Ye(i,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e};return a}function jd(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract d\
elta from event.")}var Vd=(function(e){function n(t,a){var i;return re(this,n),i=Se(this,n),i.container=t,i.renderer=a,i}return Te(n,e),oe(n)})(er),$b=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Hb=$b.reduce(function(e,n){return H(H({},e),{},M({},n,ar[n]))},{});function ja(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var jb=(function(e){function n(t,a){var i;return re(this,n),i=Se(this,n,[t,a]),M(i,"enabled",!0),M(i,"draggedEvents",0),M(i,"downStartTime",null),M(i,"lastMouseX",null),M(i,"lastMouseY",null),M(i,"isMouseDown",!1),M(i,"isMoving",!1),M(i,"isPanningStage",!1),M(i,"movingTimeout",null),M(i,"startCameraState",null),M(i,"clicks",0),M(i,"doubleClickTimeout",null),M(i,"isRightMouseDown",!1),M(i,"startRotationAngle",null),M(i,"startCameraAngle",null),M(i,"currentWheelDirection",0),M(i,"la\
stWheelAnimationId",0),M(i,"settings",Hb),i.handleRightClick=i.handleRightClick.bind(i),i.handleDown=i.handleDown.bind(i),i.handleUp=i.handleUp.bind(i),i.handleMove=i.handleMove.bind(i),i.handleWheel=i.handleWheel.bind(i),i.handleLeave=i.handleLeave.bind(i),i.handleEnter=i.handleEnter.bind(i),t.addEventListener("contextmenu",i.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",i.handleDown,{capture:!1}),t.addEventListener("wheel",i.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",i.handleLeave,{capture:!1}),t.addEventListener("pointerenter",i.handleEnter,{capture:!1}),document.addEventListener("pointermove",i.handleMove,{capture:!1}),document.addEventListener("pointerup",i.handleUp,{capture:!1}),i}return Te(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("poin\
terleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var i=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){i.clicks=0,i.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",kt(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",kt(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var i=kt(a,this.container);if(this.emit("doubleClick",i),!i.sigmaDefaultPrevented){var r=this.
renderer.getCamera(),o=r.getBoundedRatio(r.getState().ratio/this.settings.doubleClickZoomingRatio);r.animate(this.renderer.getViewportZoomedState(Ye(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||ja(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var i=Ye(a,this.container),r=i.x,o=i.y;this.lastMouseX=r,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Ye(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",kt(a,this.container))}}},{key:"handleUp",value:function(a){var i=this;if(!(!this.enabled||ja(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.
isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",kt(a,this.container));return}var r=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Ye(a,this.container),s=o.x,l=o.y,c=r.getState(),u=r.getPreviousState();this.isMoving?r.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&r.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=i.draggedEvents>0;i.draggedEvents=0;var f=i.renderer.getSetting("hideEdgesOnMove")||i.renderer.getSetting("hideLabelsOnMove");d&&f&&i.renderer.refresh()},0),this.emit("mouseup",kt(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&
this.handleClick(a)}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||ja(a))){var r=kt(a,this.container);if(this.emit("mousemovebody",r),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",r),this.isMouseDown&&this.draggedEvents++,!r.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.movingTimeout=null,i.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Ye(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,g=u.y-d.y,p=o.getState(),v=p.x+f,y=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:v,y}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var m=Ye(a,this.container),
b=m.x,x=m.y,T=this.container.offsetWidth/2,S=this.container.offsetHeight/2,k=Math.atan2(x-S,b-T),E=k-this.startRotationAngle,w=this.renderer.getCamera();w.setState({angle:this.startCameraAngle+E}),a.preventDefault(),a.stopPropagation()}}}}},{key:"handleLeave",value:function(a){ja(a)||this.emit("mouseleave",kt(a,this.container))}},{key:"handleEnter",value:function(a){ja(a)||this.emit("mouseenter",kt(a,this.container))}},{key:"handleWheel",value:function(a){var i=this,r=this.renderer.getCamera();if(!(!this.enabled||!r.enabledZooming)){var o=Wb(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=jd(a);if(l){a.preventDefault(),a.stopPropagation();var c=r.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=r.getBoundedRatio(c*u),f=l>0?1:-1,g=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&
g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;r.animate(this.renderer.getViewportZoomedState(Ye(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){i.lastWheelAnimationId===p&&(i.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Vd),Vb=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],qb=Vb.reduce(function(e,n){return H(H({},e),{},M({},n,ar[n]))},{}),Kb=(function(e){function n(t,a){var i;return re(this,n),i=Se(this,n,[t,a]),M(i,"enabled",!0),M(i,"isMoving",!1),M(i,"hasMoved",!1),M(i,"isPanningStage",!1),M(i,"isZoomingStage",!1),M(i,"touchMode",0),M(i,"startTouchesPositions",[]),M(i,"lastTouches",[]),M(i,"lastTap",null),M(i,"settings",qb),i.handleStart=i.handleStart.bind(i),i.handleLeave=i.
handleLeave.bind(i),i.handleMove=i.handleMove.bind(i),t.addEventListener("touchstart",i.handleStart,{capture:!1}),t.addEventListener("touchcancel",i.handleLeave,{capture:!1}),document.addEventListener("touchend",i.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",i.handleMove,{capture:!1,passive:!1}),i}return Te(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var i=this.settings.gestureTarget;return i==="graph"?!0:i==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,i=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=
a,this.renderer._setPanning(a)),i!==this.isZoomingStage&&(this.isZoomingStage=i,this.renderer._setZooming(i))}},{key:"handleStart",value:function(a){var i=this;if(this.enabled){var r=Er(a.touches);if(this.touchMode=r.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=r.map(function(g){return Ye(g,i.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",Ha(a,this.lastTouches,this.container)),this.lastTouches=r,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&
(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var i=this.renderer.getCamera(),r=i.getState(),o=i.getPreviousState();i.animate({x:r.x+this.settings.inertiaRatio*(r.x-o.x),y:r.y+this.settings.inertiaRatio*(r.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Ha(a,this.lastTouches,this.container)),!a.touches.length){var s=Ye(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Ha(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(
d.getState().ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=Ha(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Er(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var r=this.doesCapture(a.touches.length);r&&a.preventDefault();var o=Er(a.touches),s=o.map(function(V){return Ye(V,i.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Ha(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,ae){var J=i.startTouchesPositions[ae];return J&&(V.x!==J.x||V.y!==J.y)})),!!this.hasMoved)){if(!r){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("t\
ouch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,v=g.y,y=this.renderer.viewportToFramedGraph(s[0]),m=y.x,b=y.y;u.setState({x:d.x+p-m,y:d.y+v-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},T=s[0],S=T.x,k=T.y,E=s[1],w=E.x,_=E.y,C=Math.atan2(_-k,w-S)-this.startTouchesAngle,P=Math.hypot(_-k,w-S)/this.startTouchesDistance,A=u.getBoundedRatio(d.ratio/P);x.ratio=A,x.angle=d.angle+C;var D=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(D.width,D.height)-2*f,O=I/D.width,N=I/D.height,F=A/I,z=S-I/2/O,U=k-I/2/N,K=Hi({x:z,y:U},x.angle);z=K.x,U=K.y,x.x=R.x-z*F,x.y=R.
y+U*F,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Vd),Xb=(function(){function e(n,t,a,i){re(this,e),M(this,"pendingNode",null),M(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=a,this.emit=i}return oe(e,[{key:"start",value:function(t,a,i,r,o){var s=i(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:a,preventSigmaDefault:function(){l=!0}}),l)return!1;var c=new Map,u=$(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,r),y:this.graph.getNodeAttribute(f,o)})}}catch(g){u.e(g)}finally{u.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:r,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,a){var i=this.session,r=i.allNodes,o=i.startNodePositions,s=i.startPosition,l=i.xAttr,c=i.yAttr,u=this.viewportToGraph(t),d={x:u.x-s.x,y:u.y-s.y},f=$(r),g;try{for(f.s();!(g=f.n()).done;){
var p=g.value,v=o.get(p);if(!(!v||!this.graph.hasNode(p))){var y={x:v.x+d.x,y:v.y+d.y};a?this.graph.mergeNodeAttributes(p,a(y,p)):(this.graph.setNodeAttribute(p,l,y.x),this.graph.setNodeAttribute(p,c,y.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,a=t.node,i=t.allNodes;return this.setNodesState(i,{isDragged:!1}),this.session=null,{node:a,allNodes:i}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Ld(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var Yb=(function(){function e(n,t){re(
this,e),M(this,"groups",new Map),M(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return oe(e,[{key:"getGroupKey",value:function(t){return Ld(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,a){var i=this,r=a.split("\0")[0];t.sort(function(o,s){var l=i.graph.source(o)===r||!i.graph.isDirected(o)?0:1,c=i.graph.source(s)===r||!i.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(t){var a=this.getGroupKey(t),i=this.groups.get(a);i||(i=[],this.groups.set(a,i)),i.includes(t)||i.push(t),this.edgeToGroupKey.set(t,a),i.length>1&&this.sortGroup(i,a),this.onGroupChanged(i,i.length)}},{key:"unregister",value:function(t){var a=this.edgeToGroupKey.get(t);if(a){this.edgeToGroupKey.delete(t);var i=this.groups.get(a);if(i){var r=i.indexOf(t);r!==-1&&i.splice(r,1),i.length===0?this.groups.delete(a):this.onGroupChanged(i,i.length)}}}},{key:"getGroup",value:function(t){var a,i=this.edgeToGroupKey.get(t);return i?(a=this.groups.get(i))!==
null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(a){return a!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Ld(u,d),g=t.groups.get(f);g||(g=[],t.groups.set(f,g)),g.push(l),t.edgeToGroupKey.set(l,f)});var a=$(this.groups),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Dd(e,n){var t;if(e===!1||e==="extend"||e==="separate")return e;var a=e[n];return a!==void 0?a:(t=e.default)!==null&&t!==void 0?t:!1}function Md(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function Pd(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.
values(e).includes("separate")}var ze={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,a){return n.setNodeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.cursor},isHitValid:function(n,t){var a;return((a=n.nodeDataCache[t])===null||a===void 0?void 0:a.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,a){return n.setEdgeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return Pd(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return Md(n.settings.nodeLabelEvents)},setHover:function(n,t,a){
return n.setNodeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=Dd(a.settings.nodeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return Pd(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return Md(n.settings.edgeLabelEvents)},setHover:function(n,t,a){return n.setEdgeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=Dd(a.settings.edgeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"edge",key:n.key}:n}}},An=["node","edge","nodeLabel","edgeLabel"];function Zb(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function En(e,n,t){var a;return(a=e.idsByKind[n].get(t))!==null&&
a!==void 0?a:0}function _r(e,n){var t=$(An),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(i===n||ze[i].parent===n){var r=$(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){r.e(f)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,c=$(An),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===n)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Id(e,n,t){var a=e.nextId++;return e.idsByKind[n].set(t,a),e.lookup[a]={kind:n,key:t},a}function Nd(e,n,t){for(var a=0,i=Ar(n);a<i.length;a++){var r=i[a],o=e.idsByKind[r].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[r].delete(t))}}function Jb(e,n){var t=$(An),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(ze[i].parent!==null){var r=$(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){r.e(S)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(S){t.e(S)}finally{t.f()}e.nextId=1;var l=$(An),c;
try{for(l.s();!(c=l.n()).done;){var u=c.value;if(ze[u].parent===null){var d=$(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var p=$(An),v;try{for(p.s();!(v=p.n()).done;){var y=v.value,m=ze[y];if(!(m.parent===null||!m.isEnabled(n))){var b=$(e.idsByKind[m.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var T=x.value;e.idsByKind[y].set(T,e.nextId),e.lookup[e.nextId]={kind:y,key:T},e.nextId++}}catch(S){b.e(S)}finally{b.f()}}}}catch(S){p.e(S)}finally{p.f()}}function Qb(e,n){var t=$(An),a;try{for(t.s();!(a=t.n()).done;){var i=a.value,r=e[i],o=n[i];if(r!==o){if(r.size!==o.size)return!1;var s=$(r),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Fd(e,n,t){ze[n.kind].setHover(e,n.key,t)}function e0(e,n){return ze[n.kind].getCursor(e,n.key)}function Va(e,n){
return"".concat(n).concat(ze[e].eventSuffix)}function qa(e,n){return H(H({},n),{},M({},ze[e.kind].payloadKey,e.key))}function t0(e,n,t){var a=ze[n.kind].resolveForVerb;return a?a(n,t,e):n}function n0(e,n){var t=ze[n.kind].isHitValid;return t?t(e,n.key):!0}function Ar(e){return An.filter(function(n){return n===e||ze[n].parent===e})}function qd(e,n,t){return n&&(n=t0(e,n,t)),n&&!n0(e,n)&&(n=null),n}function Ls(e,n,t){var a=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(n);return qd(e,a,t)}function a0(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function Kd(e,n,t){var a={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},i=e.dragManager.session,r=i?{kind:"node",key:i.node}:qd(e,n,"enter"),o=e.stateManager,s=o.hovered;a0(s,r)||(s&&(Fd(e,s,!1),e.emit(Va(s.kind,"leave"),qa(s,a))),o.setHovered(r),r&&(Fd(e,r,!0),e.emit(Va(r.kind,"enter"),qa(r,a))),e.updateContainerCursor())}function i0(e,n,t,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener(
"resize",a.handleResize),a.handleMove=function(r){e.hoverResolver.pointerMoved(_n(r))},a.handleMoveBody=function(r){var o=_n(r),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(r){var o=_n(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Kd(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(r){var o=_n(r);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var i=function(o){return function(s){var l=_n(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},
u=Ls(e,l,o);if(u){e.emit(Va(u.kind,o),qa(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=i("click"),a.handleRightClick=i("rightClick"),a.handleDoubleClick=i("doubleClick"),a.handleWheel=i("wheel"),a.handleDown=function(r){var o=_n(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Ls(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Va(l.kind,"down"),qa(l,s));return}e.emit("downStage",s)},a.handleUp=function(r){var o=_n(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",H({node:l.node,allDraggedNodes:l.allNodes},s));var c=Ls(e,o,"up");if(c){e.emit(Va(c.kind,"up"),qa(c,s));return}e.emit("upStage",s)},n.on("mousemove",a.handleMove),n.on("mousemovebody",a.handleMoveBody),n.on("click",a.handleClick),n.on("rightClick",a.handleRightClick),n.on("doubleClick",a.handleDoubleClick),n.on("wheel",a.handleWheel),n.on("mousedown",a.handleDown),
n.on("mouseup",a.handleUp),n.on("mouseleave",a.handleLeave),n.on("mouseenter",a.handleEnter),t.on("touchdown",a.handleDown),t.on("touchdown",a.handleMove),t.on("touchup",a.handleUp),t.on("touchmove",a.handleMove),t.on("tap",a.handleClick),t.on("doubletap",a.handleDoubleClick),t.on("touchmove",a.handleMoveBody)}function r0(e,n){var t=e.graph,a=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(i){e.refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(i){e.
refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(i){e.removeNode(i.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]),e.edgeGroups.register(r);var o=e.edgeGroups.getSiblings(r);e.refresh({partialGraph:{edges:[r].concat(Z(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(i){e.refresh({partialGraph:{edges:[i.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]);var o=e.edgeGroups.getSiblings(r);e.edgeGroups.unregister(r),e.removeEdge(r);var s=$(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",
n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function o0(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),
e.removeListener("edgesCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var s0={x:.5,y:.5,angle:0,ratio:1},l0=8,c0=.001;function u0(e){var n=e.coords,t=e.nodeData,a=e.dimensions,i=e.stagePadding,r=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(n);if(!c.length)return e.extent;for(var u=r(1)||1,d=o==="positions",f=a.width,g=a.height,p=e.extent,v=0;v<l0;v++){for(var y=nr(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},b=zt(s0,a,m,i),x=zd(b,y({x:0,y:0}),f,g),T=zd(b,y({x:1,y:0}),f,g),S=Math.hypot(T.x-x.x,T.y-x.y)||1,k=1/0,E=-1/0,w=1/0,_=-1/0,C=0,P=c.length;C<P;C++){var A=c[C],D=t[A],R=D.size/u*(d?S:1),I=-R,O=R,N=-R,F=R;if(s){var z=l(D,R);z&&(z.minX<I&&(I=z.minX),z.maxX>O&&(O=z.maxX),z.minY<N&&(N=z.minY),z.maxY>F&&(F=z.maxY))}var U=n[A],K=U.x,V=U.y;k=Math.min(k,K+I/S),E=Math.max(E,K+O/S),w=Math.min(w,V-F/S),_=Math.max(_,V-N/S)}var ae={x:[k,E],y:[w,_]},J=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(
Math.abs(ae.x[0]-p.x[0]),Math.abs(ae.x[1]-p.x[1]),Math.abs(ae.y[0]-p.y[0]),Math.abs(ae.y[1]-p.y[1]));if(p=ae,ne/J<c0)break}return p}function zd(e,n,t,a){var i=pn(e,n);return{x:(1+i.x)*t/2,y:(1-i.y)*a/2}}var d0=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),h0=1500,f0=`.sigma-gesture-hint {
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
}`;function Gd(e){var n,t,a=Zn("style");a.textContent=e,document.head.appendChild(a);var i=((n=(t=a.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return a.remove(),i}var wn=null;function g0(){return wn===null&&(wn=f0,Gd("@scope {}")&&(wn=`@scope {
`.concat(wn,`
}`)),Gd("@layer sigma-gesture-hint {}")&&(wn=`@layer sigma-gesture-hint {
`.concat(wn,`
}`))),wn}var p0=(function(){function e(n){re(this,e),M(this,"hideTimeout",null),this.styleElement=Zn("style"),this.styleElement.textContent=g0(),n.appendChild(this.styleElement),this.element=Zn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return oe(e,[{key:"show",value:function(t,a){var i=this,r=t==="touch"?a.sharedGestureTouchMessage:d0?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;r&&(this.element.textContent=r,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){i.hideTimeout=null,i.element.style.opacity="0"},h0))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),m0=(function(){function e(n){re(this,e),M(this,"readBuffer",null),M(this,"fence",null),M(this,"result",new Uint8Array(4)),M(this,"generation",0),M(this,"readGeneration",0),M(this,"lastE\
vent",null),M(this,"active",!1),M(this,"dirty",!1),M(this,"rafId",null),M(this,"killed",!1),this.options=n}return oe(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,a=t.gl,i=t.getFrameBuffer,r=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=ji(a,s.x,s.y,r(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,i()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,
0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(t)})}},{key:"poll",value:function(t){var a=this.options,i=a.gl,r=a.onIndex;if(!(this.killed||!this.fence)){var o=i.clientWaitSync(this.fence,0,0);if(o===i.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(i.deleteSync(this.fence),this.fence=null,o!==i.WAIT_FAILED&&this.readGeneration===this.generation){i.bindBuffer(i.PIXEL_PACK_BUFFER,this.readBuffer),i.getBufferSubData(i.PIXEL_PACK_BUFFER,0,this.result),i.bindBuffer(i.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&r(Vi(l,c,u,d),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),
this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Od=(function(){function e(n,t){re(this,e),this.key=n,this.size=t}return oe(e,null,[{key:"compare",value:function(t,a){return t.size>a.size?-1:t.size<a.size||t.key>a.key?1:-1}}])})(),wr=(function(){function e(){re(this,e),M(this,"width",0),M(this,"height",0),M(this,"cellSize",0),M(this,"columns",0),M(this,"rows",0),M(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(t,a){this.width=t.width,this.height=t.height,this.cellSize=a,this.columns=Math.ceil(t.width/a),this.rows=Math.ceil(t.height/a),this.cells={}}},{key:"getIndex",value:function(t){var a=Math.floor(t.x/this.cellSize),i=Math.floor(t.y/this.cellSize);return i*this.columns+a}},{key:"add",
value:function(t,a,i){var r=new Od(t,a),o=this.getIndex(i),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(r)}},{key:"organize",value:function(){for(var t in this.cells){var a=this.cells[t];a.sort(Od.compare)}}},{key:"getLabelsToDisplay",value:function(t,a,i){var r=this.cellSize*this.cellSize,o=r/t/t,s=o*a/r,l=Math.ceil(s),c=[];if(i)for(var u=Math.max(0,Math.floor(i.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(i.x2/this.cellSize)),f=Math.max(0,Math.floor(i.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(i.y2/this.cellSize)),p=f;p<=g;p++)for(var v=u;v<=d;v++){var y=p*this.columns+v,m=this.cells[y];if(m)for(var b=0;b<Math.min(l,m.length);b++)c.push(m[b].key)}else for(var x in this.cells)for(var T=this.cells[x],S=0;S<Math.min(l,T.length);S++)c.push(T[S].key);return c}}])})();function y0(e){var n=e.graph,t=e.hoveredNode,a=e.highlightedNodes,i=e.displayedNodeLabels,r=new Set,o=new Set(a);t&&o.add(t);var s=$(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;n.hasNode(c)&&n.
forEachEdge(c,function(g){r.add(g)})}}catch(g){s.e(g)}finally{s.f()}var u=$(i),d;try{var f=function(){var p=d.value;if(o.has(p))return 1;n.forEachEdge(p,function(v,y,m,b){var x=m===p?b:m;i.has(x)&&r.add(v)})};for(u.s();!(d=u.n()).done;)f()}catch(g){u.e(g)}finally{u.f()}return Array.from(r)}var ra=150,oa=50,v0={both:0,node:1,label:2},b0={over:0,above:1,below:2,auto:3},Bd=12,x0=3,S0=(function(){function e(n){re(this,e),M(this,"labelGrid",new wr),M(this,"edgeAnchorGrid",new wr),M(this,"displayedNodeLabels",new Set),M(this,"displayedEdgeLabels",new Set),M(this,"edgeLabelCandidates",[]),M(this,"renderedNodeLabels",new Set),M(this,"labelSizeCache",new Map),M(this,"framePassPoints",new Float32Array(0)),M(this,"labelsDirty",!0),this.internals=n}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){
this.labelGrid=new wr,this.edgeAnchorGrid=new wr}},{key:"processWebGLLabels",value:function(t){for(var a,i=this.internals,r=i.labelProgram,o=i.primitives,s=i.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=t.length;u<d;u++){var f=t[u],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,v=c.get(p);v?v.push(g.label):c.set(p,[g.label])}}var y=$(c),m;try{for(y.s();!(m=y.n()).done;){var b=se(m.value,2),x=b[0],T=b[1],S=rr(x),k=S.family,E=S.weight,w=S.style,_=r.registerFont(k,E,w);r.ensureGlyphsReady(T,_)}}catch(C){y.e(C)}finally{y.f()}}},{key:"measureNodeLabel",value:function(t){var a,i;if(!t.label)return{width:0,height:0,textHeight:0};var r=this.internals,o=r.labelProgram,s=r.primitives,l=(a=t.labelSize)!==null&&a!==void 0?a:14,c=t.labelFont||(s==null||(i=s.nodes)===null||i===void 0||(i=i.label)===null||i===void 0||(i=i.font)===null||i===void 0?void 0:i.family)||
"sans-serif",u="".concat(t.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=rr(c),f=d.family,g=d.weight,p=d.style,v=o.registerFont(f,g,p),y=o.measureLabel(t.label,l,v);return this.labelSizeCache.set(u,y),y}},{key:"nodeLabelBox",value:function(t,a){var i,r,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(t),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var g=(i=(r=this.internals.primitives)===null||r===void 0||(r=r.nodes)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:Tn,p=a+g,v=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:yr:0,y=u/2,m=d/2,b=y+v,x=m+v,T=f/2,S=0,k=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(p+y);break;case"above":k=-(p+T);break;case"below":k=p+T;break;case"over":break;default:S=p+y}var E=(l=t.labelAngle)!==null&&l!==void 0?l:0,w=Hi({x:S,y:k},E),_=w.x,C=w.y,
P=Math.abs(Math.cos(E)),A=Math.abs(Math.sin(E)),D=P*b+A*x,R=A*b+P*x;return{minX:_-D,maxX:_+D,minY:C-R,maxY:C+R}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),a=this.internals.getDimensions(),i=a.width,r=a.height,o=this.internals.viewportToFramedGraph({x:-ra,y:-oa}),s=this.internals.viewportToFramedGraph({x:i+ra,y:-oa}),l=this.internals.viewportToFramedGraph({x:-ra,y:r+oa}),c=this.internals.viewportToFramedGraph({x:i+ra,y:r+oa}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),g=Math.max(o.y,s.y,l.y,c.y),p=zt({x:.5,y:.5,ratio:1,angle:0},{width:i,height:r},this.internals.getGraphDimensions(),this.internals.getStagePadding()),v=function(z){var U=pn(p,z);return{x:(1+U.x)*i/2,y:(1-U.y)*r/2}},y=v({x:u,y:f}),m=v({x:d,y:f}),b=v({x:u,y:g}),x=v({x:d,y:g}),T={x1:Math.min(y.x,m.x,b.x,x.x),y1:Math.min(y.y,m.y,b.y,x.y),x2:Math.max(y.x,m.x,b.x,x.x),y2:Math.max(y.y,m.y,b.y,x.y)},S=this.internals,k=S.settings,E=S.nodeDataCache,
w=S.nodesWithForcedLabels,_=this.labelGrid.getLabelsToDisplay(t.ratio,k.labelDensity,T);as(_,w);for(var C=0,P=_.length;C<P;C++){var A=_[C],D=E[A];if(!this.displayedNodeLabels.has(A)&&!(D.visibility==="hidden"||D.labelVisibility==="hidden")&&D.label&&!(D.x<u||D.x>d||D.y<f||D.y>g)){var R=this.internals.framedGraphToViewport(D),I=R.x,O=R.y,N=this.internals.scaleSize(D.size);!Xt(D)&&N<k.labelRenderedSizeThreshold||I<-ra-N||I>i+ra+N||O<-oa-N||O>r+oa+N||this.displayedNodeLabels.add(A)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,a=t.nodeDataCache,i=t.nodeDataTexture;if(!i)return{data:this.framePassPoints,count:0};var r=this.displayedNodeLabels.size*3;this.framePassPoints.length<r&&(this.framePassPoints=new Float32Array(r));var o=this.framePassPoints,s=0,l=$(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,g=a[f];if(g){var p=i.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(u=Sn[g.labelPosition||Ot.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=g.
labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(v){l.e(v)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,a){var i=this.internals,r=i.nodeDataCache,o=i.labelProgram,s=i.primitives,l=i.nodeDataTexture,c=[],u=$(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var g=r[f];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch($e){u.e($e)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var p,v,y,m=0,b=0,x=c.length;b<x;b++){var T=r[c[b]];m+=T.label.length}o.reallocate(m);for(var S=14,k=(p=s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&p!==void 0?p:Tn,E=Ot.labelPosition,w=(s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0||(y=y.font)===null||y===void 0?void 0:y.family)||"sans-serif",_=new Map,C=0,P=0,A=c.length;P<A;P++){var D,R,I,O,N=c[P],F=r[N],z=F.labelFont||w,U=_.get(z);if(U===void 0){var K=rr(z),V=K.family,
ae=K.weight,J=K.style;U=o.registerFont(V,ae,J),_.set(z,U)}var ne={text:F.label,x:F.x,y:F.y,size:(D=F.labelSize)!==null&&D!==void 0?D:S,color:F.labelColor,nodeSize:F.size,margin:k,position:(R=F.labelPosition)!==null&&R!==void 0?R:E,hidden:!1,forceLabel:Xt(F),type:"default",zIndex:(I=F.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:N,fontKey:U,labelAngle:(O=F.labelAngle)!==null&&O!==void 0?O:0,nodeIndex:l.getIndex(N)},ht=o.processLabel(N,C,ne);C+=ht}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,a){var i=this.internals,r=i.backdropProgram,o=i.nodeDataCache,s=i.nodesWithBackdrop,l=i.attachmentManager,c=i.pixelRatio,u=i.nodeDataTexture,d=[],f=$(s),g;try{for(f.s();!(g=f.n()).done;){var p,v=g.value,y=o[v];if(!(!y||y.visibility==="hidden")&&!(a&&y.depth!==a)){var m=(p=u?.getIndex(v))!==null&&p!==void 0?p:-1;m<0||d.push({key:v,nodeIndex:m})}}}catch(gn){f.e(gn)}finally{f.f()}if(d.length!==0){r.reallocate(d.length);for(var b=0;b<d.length;b++){var x,T,S,k,
E,w,_,C,P=d[b],A=P.key,D=P.nodeIndex,R=o[A],I=this.displayedNodeLabels.has(A),O=I?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},N=O.textHeight,F=O.width,z=O.height,U=0,K=0;if(I&&R.labelAttachment&&l){var V=l.getEntry(A,R.labelAttachment);if(V){var ae=R.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var J=V.height/c;z+=J+en,F=Math.max(F,V.width/c),K=ae==="below"?(J+en)/2:-(J+en)/2}else{var ne=V.width/c;F+=ne+en,z=Math.max(z,V.height/c),U=ae==="right"?(ne+en)/2:-(ne+en)/2}}}var ht=R.backdropColor?Gt(R.backdropColor):[255,255,255,255],$e=R.backdropShadowColor?Gt(R.backdropShadowColor):[0,0,0,128],Pt=ht.map(function(gn){return gn/255}),Bn=$e.map(function(gn){return gn/255}),xa=(x=R.backdropShadowBlur)!==null&&x!==void 0?x:12,Sa=(T=R.backdropPadding)!==null&&T!==void 0?T:6,Ta=R.backdropBorderColor?Gt(R.backdropBorderColor):[0,0,0,0],cm=Ta.map(function(gn){return gn/255}),um=(S=R.backdropBorderWidth)!==null&&S!==void 0?S:0,dm=(k=R.backdropCornerRadius)!==null&&k!==
void 0?k:0,Tc=(E=R.backdropLabelPadding)!==null&&E!==void 0?E:-1,hm=Tc<0?Sa:Tc,fm=(w=v0[(_=R.backdropArea)!==null&&_!==void 0?_:"both"])!==null&&w!==void 0?w:0,gm={key:A,nodeIndex:D,label:R.label,labelWidth:F,labelHeight:z,textHeight:N,type:"default",position:R.labelPosition||Ot.labelPosition,labelAngle:(C=R.labelAngle)!==null&&C!==void 0?C:0,backdropColor:Pt,backdropShadowColor:Bn,backdropShadowBlur:xa,backdropPadding:Sa,backdropBorderColor:cm,backdropBorderWidth:um,backdropCornerRadius:dm,backdropLabelPadding:hm,backdropArea:fm,labelBoxOffset:[U,K]};r.processBackdrop(b,gm)}r.invalidateBuffers(),r.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,a){var i=this.internals,r=i.labelBackgroundProgram,o=i.nodeDataCache,s=i.nodeDataTexture,l=ze.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=$(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=o[f];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||c.push(f)}}catch(D){u.
e(D)}finally{u.f()}if(c.length!==0){r.reallocate(c.length);for(var p=0;p<c.length;p++){var v,y,m,b,x=c[p],T=o[x],S=(v=s?.getIndex(x))!==null&&v!==void 0?v:-1;if(!(S<0)){var k=this.measureNodeLabel(T),E=k.width,w=k.height,_=k.textHeight,C=En(this.internals.pickingState,"nodeLabel",x)||En(this.internals.pickingState,"node",x),P=T.labelBackgroundColor?qe(T.labelBackgroundColor):qe("transparent"),A={nodeIndex:S,id:mn(C),color:P,labelWidth:E,labelHeight:w,textHeight:_,positionMode:(y=Sn[T.labelPosition||Ot.labelPosition])!==null&&y!==void 0?y:0,labelAngle:(m=T.labelAngle)!==null&&m!==void 0?m:0,padding:(b=T.labelBackgroundPadding)!==null&&b!==void 0?b:yr};r.processLabelBackground(p,A)}}r.invalidateBuffers(),r.render(t)}}},{key:"cacheAttachments",value:function(t){var a=this.internals,i=a.attachmentManager,r=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(i){var c=$(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.
visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(f),v=p.width,y=p.height,m={node:d,attributes:g,pixelRatio:r,labelWidth:v,labelHeight:y};i.renderAttachment(d,f.labelAttachment,m)}}}}catch(b){c.e(b)}finally{c.f()}i.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,a){var i=this.internals,r=i.attachmentManager,o=i.attachmentProgram,s=i.nodeDataCache,l=i.nodesWithBackdrop,c=i.pixelRatio,u=i.nodeDataTexture;if(!(!r||!o)){var d=0;o.reallocateAttachments(l.size);var f=$(l),g;try{for(f.s();!(g=f.n()).done;){var p,v,y,m,b=g.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var T=r.getEntry(b,x.labelAttachment);if(T){var S=(p=u?.getIndex(b))!==null&&p!==void 0?p:-1;if(!(S<0)){var k=this.measureNodeLabel(x),E=k.width,w=k.height,_=k.textHeight,C=(v=$u[x.labelAttachmentPlacement||"below"])!==null&&v!==void 0?v:0;o.processAttachment(d,{nodeIndex:S,
atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/c,attachHeight:T.height/c,positionMode:(y=Sn[x.labelPosition||Ot.labelPosition])!==null&&y!==void 0?y:0,attachmentPlacement:C,labelWidth:E,labelHeight:w,textHeight:_,labelAngle:(m=x.labelAngle)!==null&&m!==void 0?m:0}),d++}}}}}}catch(P){f.e(P)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),r.bindTexture(Ua),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,a=t.graph,i=t.stateManager,r=t.settings,o=t.edgesWithForcedLabels,s=i.getHighlightedNodes(),l=r.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,r.labelDensity)):this.displayedNodeLabels,c=i.hovered,u=y0({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});as(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var a=this.internals,
i=a.graph,r=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=i.extremities(d),g=r[f[0]],p=r[f[1]],v=o[d];!v||!g||!p||v.visibility==="hidden"||v.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||t&&v.labelDepth!==t||v.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(t,a){var i=this.internals,r=i.graph,o=i.nodeDataCache,s=i.edgeDataCache,l=i.primitives,c=i.edgeLabelProgram,u=i.nodeDataTexture,d=i.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),g=$(f),p;try{for(g.s();!(p=g.n()).done;){var v=p.value;this.displayedEdgeLabels.add(v)}}catch(ne){g.e(ne)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var y,m,b=0,x=$(f),T;try{for(x.s();!(T=x.n()).done;){var S=T.value;b+=s[S].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var k=(y=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.
margin)!==null&&y!==void 0?y:5,E="over",w=0,_=$(f),C;try{for(_.s();!(C=_.n()).done;){var P,A,D=C.value,R=r.extremities(D),I=R[0],O=R[1],N=o[I],F=o[O],z=s[D],U=u.getIndex(I),K=u.getIndex(O),V=d.getIndex(D),ae={text:z.label,x:(N.x+F.x)/2,y:(N.y+F.y)/2,size:Bd,color:z.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(P=z.labelPosition)!==null&&P!==void 0?P:E,hidden:!1,forceLabel:Xt(z),type:"default",zIndex:(A=z.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:D,fontKey:"",labelAngle:0,sourceX:N.x,sourceY:N.y,targetX:F.x,targetY:F.y,sourceSize:N.size,targetSize:F.size,sourceShape:N.shape||"circle",targetShape:F.shape||"circle",edgeSize:z.size,offset:0,edgeAttributes:z,sourceNodeIndex:U,targetNodeIndex:K,edgeIndex:V},J=c.processEdgeLabel(D,w,ae);w+=J}}catch(ne){_.e(ne)}finally{_.f()}c.invalidateBuffers()}c.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,a){var i,r,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,
d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=ze.edgeLabel.writesPickingThisFrame(this.internals),g=(i=u==null||(r=u.edges)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:5,p="over",v=this.filterEdgeLabelsForDepth(a),y=[],m=$(v),b;try{for(m.s();!(b=m.n()).done;){var x=b.value;!f&&!c[x].labelBackgroundColor||y.push(x)}}catch(N){m.e(N)}finally{m.f()}if(y.length!==0){s.reallocate(y.length);for(var T=0;T<y.length;T++){var S,k,E,w=y[T],_=c[w],C=_.label,P=l.measureLabelAtlasWidth(C),A=(S=_.labelPosition)!==null&&S!==void 0?S:p,D=typeof A=="string"&&(k=b0[A])!==null&&k!==void 0?k:0,R=En(this.internals.pickingState,"edgeLabel",w)||En(this.internals.pickingState,"edge",w),I=_.labelBackgroundColor?qe(_.labelBackgroundColor):qe("transparent"),O={edgeIndex:d.getIndex(w),baseFontSize:Bd,totalTextWidth:P,positionMode:D,margin:g,padding:(E=_.labelBackgroundPadding)!==null&&E!==void 0?E:x0,color:I,id:mn(R),edgeAttributes:_};s.processEdgeLabelBackground(T,w,O)}s.
invalidateBuffers(),s.render(t)}}}}])})(),T0=(function(){function e(n,t,a,i){re(this,e),M(this,"nodeStates",new Map),M(this,"edgeStates",new Map),M(this,"hovered",null),M(this,"dirtyNodes",new Set),M(this,"dirtyEdges",new Set),M(this,"graphStateChanged",!1),M(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=i,this.graphState=Yo(i)}return oe(e,[{key:"getNodeState",value:function(t){t=""+t;var a=this.nodeStates.get(t);return a||(a=uu(this.customNodeStateDefaults),this.nodeStates.set(t,a)),a}},{key:"getEdgeState",value:function(t){t=""+t;var a=this.edgeStates.get(t);return a||(a=du(this.customEdgeStateDefaults),this.edgeStates.set(t,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,a=$(this.nodeStates),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.isHighlighted&&t.
add(o)}}catch(l){a.e(l)}finally{a.f()}return t}},{key:"setNodeState",value:function(t,a){t=""+t;var i=this.getNodeState(t);if(Yn(i,a)){var r=H(H({},i),a);this.nodeStates.set(t,r),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,a){t=""+t;var i=this.getEdgeState(t);if(Yn(i,a)){var r=H(H({},i),a);this.edgeStates.set(t,r),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(Yn(this.graphState,t)){var a=H(H({},this.graphState),t);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,a){var i=!1,r=$(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Yn(l,a)){var c=H(H({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(
s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,a){var i=!1,r=$(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Yn(l,a)){var c=H(H({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var a=$(t),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;this.dirtyNodes.add(r)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){
var a=$(this.nodeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeNode(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(t){var a=$(this.edgeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeEdge(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ar("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ar("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=Yo(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHovere\
dFor",value:function(t,a){this.hovered&&this.hovered.key===a&&Ar(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,a=!1,i=!1,r=!1,o=$(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(i=!0),c.isDragged&&(r=!0),a&&i&&r)break}}catch(d){o.e(d)}finally{o.f()}!a&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!r;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==i||this.graphState.isDragging!==r||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a,hasHighlighted:i,isDragging:r,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var t,a=((t=this.hovered)===null||t===void 0?void 0:t.kind)===
"node";if(!a){var i=$(this.edgeStates),r;try{for(i.s();!(r=i.n()).done;){var o=se(r.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){i.e(l)}finally{i.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=H(H({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)
if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,H(H({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),Wd=1,Ud=2,$d=3,Hd=4,k0=(function(e){function n(t,a){var i,r,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};re(this,n),l=Se(this,n),M(l,"nodeReducer",null),M(l,"edgeReducer",null),M(l,"stageCanvas",null),M(l,"mouseLayer",null),M(l,"gestureHint",null),M(l,"extraElements",{}),M(l,"webGLContext",null),M(l,"pickingFrameBuffer",null),M(l,"pickingTexture",null),M(l,"pickingDepthBuffer",null),M(l,"activeListeners",{}),M(l,"nodeVariableEntries",[]),M(l,"edgeVariableEntries",[]),M(l,"edgePathsByName",new Map),M(l,"nodeProgramIndex",{}),M(l,"edgeProgramIndex",{}),M(l,"edgeTextureIndexCache",{}),M(l,"nodeGr\
aphCoords",{}),M(l,"nodeExtent",{x:[0,1],y:[0,1]}),M(l,"matrix",Ve()),M(l,"invMatrix",Ve()),M(l,"correctionRatio",1),M(l,"frameId",0),M(l,"customBBox",null),M(l,"gpuTimerExt",void 0),M(l,"activeGpuTimerQuery",null),M(l,"pendingGpuTimerQueries",[]),M(l,"normalizationFunction",nr({x:[0,1],y:[0,1]})),M(l,"graphToViewportRatio",1),M(l,"pickingState",Zb()),M(l,"prevNodeVisibilities",{}),M(l,"width",0),M(l,"height",0),M(l,"autoRescaleFrozen",!1),M(l,"stylesDeclaration",null),M(l,"resolvedStageStyle",{}),M(l,"renderFrame",null),M(l,"contextLost",!1),M(l,"pendingProcess","full"),M(l,"needToRefreshState",!1),M(l,"checkEdgesEventsFrame",null),M(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),M(l,"depthLayers",Z(Xi)),M(l,"customLayerPrograms",new Map),M(l,"nodeShapeSlug",null),M(l,"sdfAtlas",null),M(l,"depthRanges",{nodes:{},edges:{}}),M(l,"nodeBaseDepth",{}),M(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,g=f===void 0?{}:f,p=c.nodeReducer,v=c.edgeReducer,
y=c.customNodeState,m=c.customEdgeState,b=c.customGraphState;l.stateManager=new T0(function(){return l.scheduleStateRefresh()},y,m,b);var x=u??gu;l.stylesDeclaration=d?{nodes:(i=d.nodes)!==null&&i!==void 0?i:Ji.nodes,edges:(r=d.edges)!==null&&r!==void 0?r:Ji.edges,stage:d.stage}:Ji,l.nodeReducer=p??null,l.edgeReducer=v??null;var T=Zo(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=Zo(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=ns(l.stylesDeclaration.stage,l.stateManager.graphState));var S=Su(g);if(ir(S),S.enableNodeDrag){var k=T.xAttribute,E=T.yAttribute;if((!k||!E)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(xu(t),
!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new Yb(t,function(F,z){for(var U=0;U<F.length;U++){var K=l.stateManager.getEdgeState(F[U]);K.parallelIndex=U,K.parallelCount=z}});var w=new Xb(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(F,z){return l.emit(F,z)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:Z(Xi),!(d!=null&&d.nodes)&&!qi.every(function(F){return l.depthLayers.includes(F)}))throw new Error("Sigma: depthLayers must include ".concat(qi.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!Ki.every(function(F){return l.depthLayers.includes(F)}))throw new Error("Sigma: depthLayers must include ".concat(Ki.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new As(l.depthLayers),edges:new As(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Zn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(
l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var _=new wd(l.webGLContext),C=new Cs(l.webGLContext,{channels:1}),P=new Ed(l.webGLContext),A=new Cs(l.webGLContext,{channels:4}),D=l.webGLContext,R=new m0({gl:D,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(z,U){var K;return Kd(l.internals,(K=l.pickingState.lookup[z])!==null&&K!==void 0?K:null,U)}}),I=l.initPrograms(x,S),O=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,N=null;return O&&Object.keys(O).length>0&&(N=new _d(D,O,function(){return l.scheduleRender()})),l.internals=H(H({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,
edgesWithForcedLabels:new Set,settings:S,primitives:x,pixelRatio:Na(),graph:t,stateManager:l.stateManager,dragManager:w,hoverResolver:R,nodeStyleAnalysis:T,pickingState:l.pickingState},I),{},{attachmentManager:N,nodeDataTexture:_,nodeFrameTexture:C,edgeDataTexture:P,edgeFrameTexture:A,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(z){return l.getHitAtPosition(z)},setNodeState:function(z,U){return l.setNodeState(z,U)},setEdgeState:function(z,U){return l.setEdgeState(z,U)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(z){return l.viewportToFramedGraph(z)},viewportToGraph:function(z){return l.viewportToGraph(z)},framedGraphToViewport:function(z){return l.framedGraphToViewport(z)},scaleSize:function(z){
return l.scaleSize(z)},emit:function(z,U){return l.emit(z,U)}}),l.labelRenderer=new S0(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Rd,l.bindCameraHandlers(),l.mouseCaptor=new jb(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Kb(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Te(n,e),oe(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new xn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var i=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),r=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.
pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,i,r,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,i,r),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(i){var r=i.from,o=i.to;r.ratio!==o.ratio&&a.stateManager.
setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var i;if(this.contextLost)return null;var r=this.webGLContext;r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer);var o=Ho(r,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Vi.apply(void 0,Z(o));return(i=this.pickingState.lookup[s])!==null&&i!==void 0?i:null}},{key:"\
bindEventHandlers",value:function(){return i0(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return r0({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(r){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(r)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){o0(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){
return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:Qn(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,i=this.internals.graph,r=this.internals.settings,o=this.getDimensions(),s=r.autoRescale,l=r.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=u0({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:r.zoomToSizeRatioFunction,itemSizesReference:r.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(K,V){return a.labelRenderer.nodeLabelBox(K,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=nr(this.customBBox||this.nodeExtent);
var f=new Rd,g=zt(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,r.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,r.labelGridCellSize);var p=r.renderEdgeLabels&&r.edgeLabelAnchors==="allNodes",v=!1;_r(this.pickingState,"node");for(var y=i.nodes(),m=0,b=y.length;m<b;m++){var x=y[m],T=this.internals.nodeDataCache[x],S=this.nodeGraphCoords[x];T.x=S.x,T.y=S.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[x]&&(v=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,T.size,this.framedGraphToViewport(T,{matrix:g})),p&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(x,T.size,this.framedGraphToViewport(T,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(y.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var E=this.
internals.nodeDataCache,w=$(this.depthLayers),_;try{for(w.s();!(_=w.n()).done;){var C=_.value,P=this.itemBuckets.nodes.getSorted(C,function(U){return E[U].zIndex});if(P.length!==0){this.depthRanges.nodes[C]=[{offset:k,count:P.length}];var A=$(P),D;try{for(A.s();!(D=A.n()).done;){var R=D.value;this.nodeBaseDepth[R]=C,Id(this.pickingState,"node",R),this.addNodeToProgram(R,k++)}}catch(U){A.e(U)}finally{A.f()}}}}catch(U){w.e(U)}finally{w.f()}this.nodeProgram.invalidateBuffers();for(var I=0,O=y.length;I<O;I++)this.prevNodeVisibilities[y[I]]=this.internals.nodeDataCache[y[I]].visibility;this.labelRenderer.processWebGLLabels(y);var N=$(this.customLayerPrograms.values()),F;try{for(N.s();!(F=N.n()).done;){var z=F.value.program;z.cacheData&&z.cacheData()}}catch(U){N.e(U)}finally{N.f()}return v}},{key:"processEdges",value:function(){var a=this.internals.graph,i=a.edges();this.edgeProgram.reallocate(i.length);var r=0;_r(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.
internals.edgeDataCache,s=$(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:r,count:u.length}];var d=$(u),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.edgeBaseDepth[g]=c,Id(this.pickingState,"edge",g),this.addEdgeToProgram(g,r++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,i,r){var o=this.nodeProgramIndex[a];o!==void 0&&(rs(this.depthRanges.nodes,i,o),os(this.depthRanges.nodes,r,o))}},{key:"updateEdgeDepthRanges",value:function(a,i,r){var o=this.edgeProgramIndex[a];o!==void 0&&(rs(this.depthRanges.edges,i,o),os(this.depthRanges.edges,r,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,i=this.internals.settings;return this.camera.minRatio=i.minCameraRatio,this.camera.maxRatio=i.maxCameraRatio,this.camera.enabledZooming=i.enableCameraZooming,
this.camera.enabledPanning=i.enableCameraPanning,this.camera.enabledRotation=i.enableCameraRotation,i.cameraPanBoundaries?this.camera.constrainState=function(r){return a.cleanCameraState(r,i.cameraPanBoundaries&&ie(i.cameraPanBoundaries)==="object"?i.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=i.gestureTarget==="graph"?"none":i.gestureTarget==="shared"?"pan-x pan-y":"auto",i.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=i.tolerance,o=r===void 0?0:r,s=i.boundaries,l=H({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],g=se(c.y,2),p=g[0],v=g[1],y=[this.graphToViewport({x:d,y:p},{cameraState:a}),this.graphToViewport({x:f,y:p},{cameraState:a}),
this.graphToViewport({x:d,y:v},{cameraState:a}),this.graphToViewport({x:f,y:v},{cameraState:a})],m=1/0,b=-1/0,x=1/0,T=-1/0;y.forEach(function(R){var I=R.x,O=R.y;m=Math.min(m,I),b=Math.max(b,I),x=Math.min(x,O),T=Math.max(T,O)});var S=b-m,k=T-x,E=this.getDimensions(),w=E.width,_=E.height,C=0,P=0;if(S>=w?b<w-o?C=b-(w-o):m>o&&(C=m-o):b>w+o?C=b-(w+o):m<-o&&(C=m+o),k>=_?T<_-o?P=T-(_-o):x>o&&(P=x-o):T>_+o?P=T-(_+o):x<-o&&(P=x+o),C||P){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),D=this.viewportToFramedGraph({x:C,y:P},{cameraState:a});C=D.x-A.x,P=D.y-A.y,l.x+=C,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),i=this.getDimensions(),r=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=zt(a,i,r,o),this.invMatrix=zt(a,i,r,o,!0),this.correctionRatio=$o(this.matrix,a,i),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===
null||a===void 0||a.clear();var i=H({},this.pickingState.idsByKind),r=this.processNodes();(this.pendingProcess==="full"||r)&&this.processEdges(),Jb(this.pickingState,this.internals),Qb(i,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var i=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return i();var r=this.mouseCaptor,
o=this.camera.isAnimating()||r.isMoving||r.draggedEvents||r.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=ze.edge.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.
pickingDownSizingRatio),v=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,v),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind($d),this.internals.edgeDataTexture.bind(Hd),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Wd),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();
var y=this.labelRenderer.buildFramePassPoints(),m=y.data,b=y.count;this.nodeFramePass.run(m,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(Ud)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=$(this.customLayerPrograms.values()),T;try{for(x.s();!(T=x.n()).done;){var S=T.value.program;S.preRender&&S.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,E=$(this.depthLayers),w;try{for(E.s();!(w=E.n()).done;){var _=w.value,C=$(this.customLayerPrograms.values()),P;try{for(C.s();!(P=C.n()).done;){var A=P.value;A.depth===_&&A.program.render(d)}}catch(ne){C.e(ne)}finally{C.f()}var D=this.depthRanges.edges[_];if(D&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=$(D),
I;try{for(R.s();!(I=R.n()).done;){var O=I.value,N=O.offset,F=O.count;F>0&&this.edgeProgram.render(f,N,F)}}catch(ne){R.e(ne)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(ze.edgeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderEdgeLabels(d,_)),this.labelRenderer.cacheAttachments(_),this.labelRenderer.renderBackdrops(H(H({},d),{},{pickingFrameBuffer:null}),_);var z=this.depthRanges.nodes[_];if(z){var U=$(z),K;try{for(U.s();!(K=U.n()).done;){var V=K.value,ae=V.offset,J=V.count;J>0&&this.nodeProgram.render(d,ae,J)}}catch(ne){U.e(ne)}finally{U.f()}}k&&(this.labelRenderer.renderAttachments(H(H({},d),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderLabelBackgrounds(ze.nodeLabel.writesPickingThisFrame(this.internals)?d:H(H({},d),{},{pickingFrameBuffer:null}),_),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,_))}}catch(ne){E.e(ne)}finally{
E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,v,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),i()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var i={},r=$(a),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;i[s.constructor.name]=H({},s.debugStats)}}catch(l){r.e(l)}finally{r.f()}console.log("[sigma] DEBUG_l\
ogRenderStats: frame #".concat(this.frameId)),console.table(i)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var i=this.webGLContext,r=i.createQuery();r&&(i.beginQuery(a.TIME_ELAPSED_EXT,r),this.activeGpuTimerQuery=r)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,i=this.gpuTimerExt;if(!i){this.
pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var r=a.getParameter(i.GPU_DISJOINT_EXT),o=[],s=$(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!r){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,i,r){var o=a;o.x===void 0&&(o.x=i.x),o.y===void 0&&(o.y=i.y),a.highlighted=r.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],g=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:i[f])!==null&&c!==void 0?c:g.default}}},{key:"addNode",value:function(a){var i=this.internals.graph.getNodeAttributes(a),r=this.
stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(es(this.stylesDeclaration.nodes,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,i,r),this.nodeReducer){var s=this.nodeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},vn(this.internals.nodesWithForcedLabels,a,Xt(o)),vn(this.internals.nodesWithBackdrop,a,is(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var i=this.internals.nodeDataCache[a];this.normalizationFunction.
applyTo(i)}},{key:"removeNode",value:function(a){Nd(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,i){for(var r=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];r[d]=(l=(c=r[d])!==null&&c!==void 0?c:i[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,i,r){var o;if(!(r.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?i.selfLoopPath||i.path:i.parallelPath||i.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=i.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(r.parallelIndex,
r.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),i[d.spread.variable]=g}}}},{key:"addEdge",value:function(a){var i=this.internals.graph.getEdgeAttributes(a),r=this.stateManager.getEdgeState(a),o={};if(ts(this.stylesDeclaration.edges,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,i),this.edgeReducer){var s=this.edgeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=H(H({},o),s)}this.applyEdgeSpread(a,o,r),this.internals.edgeDataCache[a]=o,vn(this.internals.edgesWithForcedLabels,a,Xt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Nd(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNo\
deIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.
nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),_r(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),_r(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,i){var r,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(r=this.internals.nodeDataTexture).updateNode.apply(r,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(tr(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(En(this.pickingState,"node",a),i,o,s),this.nodeProgramIndex[a]=i}},{key:"addEdgeToProgram",value:function(a,i){var r,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=
u;var d=l===c,f=!d&&((r=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&r!==void 0?r:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,f),p=g.pathId,v=g.headId,y=g.tailId,m=g.headLengthRatio,b=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,m,b,p,v,y),this.edgeProgram.process(En(this.pickingState,"edge",a),i,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=i}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.
internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:$d,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:Ud,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Hd,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Wd,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,i=a.stagePadding,r=a.autoRescale;return r&&i||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var i=this.extraElements[a];if(!i)throw new Error('Sigma: layer "'.concat(a,'" does \
not exist'));return i}},{key:"initWebGLContext",value:function(){var a=this,i=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=i,this.stageCanvas.addEventListener("webglcontextlost",function(r){a.webGLContext&&(r.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,i=a.createFramebuffer();if(!i)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,i);var r=a.createTexture();if(!r)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(
a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,r,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=i,this.pickingTexture=r,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,i){var r=this,o=this.webGLContext,s=vd(o,this.pickingFrameBuffer,r,
a?.nodes,i.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,v=s.shapeNameToIndex,y=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var b=bd(o,this.pickingFrameBuffer,r,a?.edges,i.antialiasEdges,a?.nodes),x=b.edgeProgram,T=b.createLabelPrograms,S=b.framePass,k=b.variables,E=b.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=x,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(E.map(function(w){return[w.name,w]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:v??null,nodeGlobalShapeIds:y??null}}},{key:"restoreWebGLContext",value:function(){var a,i,r,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),
(i=l.nodeFrameTexture)===null||i===void 0||i.restore(),(r=l.edgeDataTexture)===null||r===void 0||r.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=$(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,i){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=Zn(i,{position:"absolute"},{class:"sigma-".concat(a)});return r.style&&Object.assign(o.style,r.style),this.extraElements[a]=o,"beforeLayer"in r&&r.beforeLayer?this.getLayerElement(r.beforeLayer).before(o):"afterLayer"in r&&r.afterLayer?this.getLayerElement(
r.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",i)}},{key:"createWebGLContext",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=this.createCanvas(a,i);i.hidden&&r.remove();var o=r.getContext("webgl2",H({preserveDrawingBuffer:!1,antialias:!1,depth:!0},i));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var i=this.extraElements[a];if(!i)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return i.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)
throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,i,r){var o;if(!this.depthLayers.includes(i))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(i,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=r(this.webGLContext);return this.customLayerPrograms.set(a,{depth:i,factory:r,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var i=this.customLayerPrograms.get(a);return i&&(i.program.kill(),this.customLayerPrograms.delete(a),
this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(i){return a.hasNode(i)}),this.stateManager.pruneEdges(function(i){return a.hasEdge(i)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.
width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var i=this.internals.nodeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getEdgeDisplayData",value:function(a){var i=this.internals.edgeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,i){return this.stateManager.setNodeState(a,i),this}},{key:"setEdgeState",value:function(a,i){return this.stateManager.setEdgeState(a,i),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},
{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var i=this.internals.settings;i.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new p0(this.container),this.gestureHint.show(a,i))}},{key:"setNodesState",value:function(a,i){return this.stateManager.setNodesState(a,i),this}},{key:"setEdgesState",value:function(a,i){return this.stateManager.setEdgesState(a,i),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,i=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&e0(this.internals,a)||i}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=ns(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},
{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return H({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return H({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return H({},this.internals.primitives)}},{key:"setSetting",value:function(a,i){return this.internals.settings[a]=i,ir(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,i){return this.setSetting(a,i(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=H(H({},this.internals.settings),a),ir(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var i=this.
width,r=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Na(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&i===this.width&&r===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+
"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,i;this.stateManager.flushGraphStateFlags();var r=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(r)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=$(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(
u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=$(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(i=this.stylesDeclaration)!==null&&i!==void 0&&i.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var i=this.internals.nodeDataCache[a];if(!i||this.nodeReducer){var r,o,s,l,c=(r=this.internals.nodeDataCache[a])===null||r===void 0?void 0:r.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.
invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=Qn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,g].concat(Z(tr(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var v=this.internals.graph.getNodeAttributes(a),y=this.stateManager.getNodeState(a),m=i.size,b=i.shape,x=i.depth,T=i.zIndex,S=i.labelAttachment,k=i.rotationAlignment,E=i.labelRotationAlignment,w=i.color;es(this.stylesDeclaration.nodes,v,y,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateNode(i,v,y);var _=this.nodeGraphCoords[a],C=i.x!==_.x||i.y!==_.y;if(C&&(_.x=i.x,_.y=i.y),this.normalizationFunction.applyTo(i),this.internals.nodeShapeMap?(!i.
shape||!(i.shape in this.internals.nodeShapeMap))&&(i.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(i.shape=this.nodeShapeSlug),this.internals.attachmentManager&&i.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),vn(this.internals.nodesWithForcedLabels,a,Xt(i)),vn(this.internals.nodesWithBackdrop,a,is(i)),C||i.size!==m||i.shape!==b||i.rotationAlignment!==k||i.labelRotationAlignment!==E||i.color!==w){var P,A;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&i.shape&&i.shape in this.internals.nodeShapeMap?A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[i.shape]]:A=Qn(i.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[a,i.x,i.y,i.size,A].concat(Z(tr(i)),[i.color]))}this.itemBuckets.nodes.set(a,i.depth),i.depth!==x&&this.updateNodeDepthRanges(a,x,i.depth);var D=this.nodeProgramIndex[a];return D!==void 0&&(this.addNodeToProgram(a,D),this.nodeProgram.invalidateBuffers()),i.zIndex!==T}},{key:"\
refreshEdgeState",value:function(a){var i=this.internals.edgeDataCache[a];if(!i||this.edgeReducer){var r=i?.depth,o=i?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];r&&s.depth!==r&&this.updateEdgeDepthRanges(a,r,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=i.depth,f=i.zIndex,g=i.size,p=i.path,v=i.selfLoopPath,y=i.parallelPath,m=i.head,b=i.tail;ts(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateEdge(i,c),this.applyEdgeSpread(a,i,u),vn(this.internals.edgesWithForcedLabels,a,Xt(i)),this.itemBuckets.edges.set(a,i.depth),i.depth!==d&&this.updateEdgeDepthRanges(a,d,i.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var T=i.size!==g||i.path!==p||i.selfLoopPath!==v||i.parallelPath!==y||i.head!==m||i.tail!==b;if(T)this.addEdgeToProgram(
a,x),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),k=this.internals.graph.target(a),E=this.internals.nodeDataCache[S],w=this.internals.nodeDataCache[k],_=this.edgeTextureIndexCache[a];this.edgeProgram.process(En(this.pickingState,"edge",a),x,E,w,i,_),this.edgeProgram.invalidateBuffers()}}return i.zIndex!==f}},{key:"refresh",value:function(a){var i=this,r=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E){return i.addNode(E)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(E){return i.addEdge(E)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var g,p,v=""+u[d],y=(g=this.internals.nodeDataCache[v])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(v),this.internals.attachmentManager&&((p=
this.internals.nodeDataCache[v])!==null&&p!==void 0&&p.labelAttachment||y)&&this.internals.attachmentManager.invalidateNode(v),r){var m=this.nodeProgramIndex[v];if(m===void 0)throw new Error('Sigma: node "'.concat(v,`" can't be repaint`));this.addNodeToProgram(v,m)}}r&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,T=b.length;x<T;x++){var S=""+b[x];if(this.updateEdge(S),r){var k=this.edgeProgramIndex[S];if(k===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,k)}}r&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!r&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},
{key:"scheduleRefresh",value:function(a){return this.refresh(H(H({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,i){var r=this.camera.getState(),o=r.ratio,s=r.angle,l=r.x,c=r.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(i=Math.min(i,f)),typeof d=="number"&&(i=Math.max(i,d));var g=i/o,p={x:this.width/2,y:this.height/2},v=this.viewportToFramedGraph(a),y=this.viewportToFramedGraph(p);return{angle:s,x:(v.x-y.x)*(1-g)+l,y:(v.y-y.y)*(1-g)+c,ratio:i}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),i=this.viewportToFramedGraph({x:this.width,y:0}),r=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:i.x,y2:i.y,height:i.y-r.y}}},{key:"framedGraphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?zt(i.cameraState||this.camera.getState(),i.viewportDimensions||
this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding()):this.matrix),s=pn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?zt(i.cameraState||this.camera.getState(),i.viewportDimensions||this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding(),!0):this.invMatrix),s=pn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,i))}},{key:"graphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(
a),i)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},i={x:1,y:1},r=Math.sqrt(Math.pow(a.x-i.x,2)+Math.pow(a.y-i.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(i),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/r}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,i=Object.keys(a);if(!i.length)return{x:[0,1],y:[0,1]};for(var r=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=i.length;c<u;c++){var d=a[i[c]],f=d.x,g=d.y;f<r&&(r=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[r,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,i,r,o,s;this.emit("kill"),this.removeAllListeners(),
this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(i=this.internals.edgeLabelBackgroundProgram)===null||i===void 0||i.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(r=this.internals.attachmentProgram)===null||r===void 0||r.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=
null,this.internals.attachmentManager=null;var c=$(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(p){c.e(p)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements=
{}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(i)*(this.getSetting("itemSizesReference")==="positions"?i*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(er),Xd=k0;var Sk=je(Vt());function Yd(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function Qd(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=Yd(t,0),r=Yd(a,0),o=`
`.concat(ta,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}function Zd(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function eh(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=Zd(t,0),r=Zd(a,0),o=`
`.concat(ta,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:.5}}function Jd(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function th(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=Jd(t,0),r=Jd(a,0),o=`
`.concat(ta,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}var _0="pixels",w0="butt";function E0(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function A0(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function nh(e){var n,t,a,i,r,o,s,l=e??{},c=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},u=(t=l.gapColor)!==null&&t!==void 0?t:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(i=l.gapSize)!==null&&i!==void 0?i:{value:10,mode:"pixels"},dashOffset:(r=l.dashOffset)!==null&&r!==void 0?r:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:w0,p=E0(l.solidExtremities),v=A0(l.solidMargin),y=Da(c,"dashColor"),m=[d.dashSize,d.gapSize,d.dashOffset].map(function(A){var D;return((D=A.mode)!==null&&D!==void 0?D:_0)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_ali\
gn",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[v.tail,v.head]}],x=Z(y.attributes),T=y.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var k=Da(u,"gapColor");S=k.glsl,x.push.apply(x,Z(k.attributes)),T=T||k.needsNodeColors}var E=!("value"in d.dashSize),w=!("value"in d.gapSize),_=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(A){if("value"in d[A])b.push({name:"u_".concat(A),type:"float",value:d[A].value});else{var D;x.push({name:"a_".concat(A),size:1,type:WebGL2RenderingContext.FLOAT,source:d[A].attribute}),b.push({name:"u_".concat(A),type:"float",value:(D=d[A].default)!==null&&D!==void 0?D:0})}});var C=function(D,R){return R?"(v_".concat(D," > 0.0 ? v_").concat(D," : u_").concat(D,")"):"u_".concat(D)},P=`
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
`).concat(w?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(_?"// Varying: v_dashOffset for per-edge dash offset":"",`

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
  float dashSizeValue = `).concat(C("dashSize",E),`;
  float gapSizeValue = `).concat(C("gapSize",w),`;
  float dashOffsetValue = `).concat(C("dashOffset",_),`;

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
`);return{name:"dashed",glsl:P,uniforms:b,attributes:x,needsNodeColors:T}}function ah(e){var n=e??{},t=n.segments,a=t===void 0?16:t,i=`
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
`;return{name:"curved",segments:a,glsl:i,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Cr(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;

`).concat(bs("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function Ds(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(bs("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function ih(e){var n=e??{},t=n.lengthRatio,a=t===void 0?5:t,i=n.widthRatio,r=i===void 0?4:i,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:r,margin:s,uniforms:[],attributes:[]}}var wk=je(bn());var Ck=je(Vt());function Rr(e,n){return{type:"number",default:e,variable:n?.variable}}function rh(e,n){return{type:"color",default:e,variable:n?.variable}}function Lr(e,n){return{type:"string",default:e,variable:n?.variable}}function oh(e,n){return{type:"boolean",default:e,variable:n?.variable}}function Dr(e,n){return{type:{enum:e},default:n,variable:!1}}function sh(e,n){return{type:"array",items:e,minItems:n?.minItems}}function Ms(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function C0(e){if(Array.isArray(e))return Ms(e)}function R0(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function L0(e,n){if(e){if(typeof e=="string")return Ms(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Ms(e,n):void 0}}function D0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sa(e){return C0(e)||R0(e)||L0(e)||D0()}function Pr(e){"@babel/helpers - typeof";return Pr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},Pr(e)}function Ps(e){return Pr(e)==="object"&&e!==null&&"attribute"in e}function lh(e){return typeof e=="string"}function Mr(e){return Pr(e)==="object"&&e!==null&&"attribute"in e}function M0(e){var n=e.filter(function(y){return y.fill}).length,t=le(n||1),a=e.flatMap(function(y,m){if(y.fill)return[];var b=y.size,x=y.mode,T=x==="pixels",S;return Mr(b)?S="v_borderSize_".concat(m+1):S=le(typeof b=="number"?b:0),T?["  float borderSize_".concat(m+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),i=e.flatMap(function(y,m){return y.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),r=i||"0.0",o=e.flatMap(function(y,m){return y.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(y,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(y,m){var b=y.color;return Ps(b)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),c=e.map(function(y,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),u=e.map(function(y,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),d=[].concat(sa(e.flatMap(function(y,m){var b=y.color;return Ps(b)?["vec4 v_borderColor_".concat(m+1)]:[]})),sa(e.flatMap(function(y,m){var b=y.size;return Mr(b)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(y,m){var b=y.color;return lh(b)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat(sa(d),sa(f)).join(", "),p=Mr(e[0].size),v=`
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
  float fillBorderSize = (shapeDepth - (`).concat(r,")) / ").concat(t,`;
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
`);return v}function ch(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,i=a.UNSIGNED_BYTE,r=a.FLOAT,o=t.flatMap(function(l,c){var u=l.color;return lh(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:Ra(u)}]:[]}),s=[].concat(sa(t.flatMap(function(l,c){var u=l.color;return Ps(u)?[{name:"borderColor_".concat(c+1),size:4,type:i,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),sa(t.flatMap(function(l,c){var u=l.size;return Mr(u)?[{name:"borderSize_".concat(c+1),size:1,type:r,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:M0(t)}}var Pk={borders:sh({size:Rr(.1,{variable:!0}),color:rh("#000000",{variable:!0}),mode:Dr(["relative","pixels"],"relative"),fill:oh(!1)})};var gh=je(Vt());function P0(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function I0(e,n){if(e==null)return{};var t,a,i=P0(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}function N0(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function ph(e){var n=N0(e,"string");return typeof n=="symbol"?n:n+""}function Bt(e,n,t){return(n=ph(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function uh(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.
getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function Ge(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?uh(Object(t),!0).forEach(function(a){Bt(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):uh(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function Is(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function F0(e){if(Array.isArray(e))return Is(e)}function z0(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function G0(e,n){if(e){if(typeof e=="string")return Is(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Is(e,n):void 0}}function O0(){throw new TypeError(`Invalid \
attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Os(e){return F0(e)||z0(e)||G0(e)||O0()}function Ze(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}Ze=function(r,o,s,l){function c(u,d){Ze(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},Ze(e,n,t,a)}function Cn(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,v,y){var m=p&&p.prototype instanceof s?p:s,b=Object.create(m.prototype);return Ze(b,"_invoke",(function(x,T,S){var k,E,w,_=0,C=S||[],P=!1,A={p:0,n:0,v:e,a:D,f:D.bind(e,4),d:function(R,I){return k=R,E=0,w=e,A.n=I,o}};function D(R,I){for(E=R,w=I,n=0;!P&&_&&!O&&n<C.length;n++){var O,N=C[n],F=A.p,z=N[2];R>3?(O=z===I)&&(w=N[(E=N[4])?5:(E=3,3)],N[4]=N[5]=e):N[0]<=F&&((O=R<2&&F<N[1])?(E=0,A.v=I,A.n=N[1]):F<z&&(O=R<3||N[0]>I||I>z)&&(N[4]=R,N[5]=I,A.n=z,
E=0))}if(O||R>1)return o;throw P=!0,I}return function(R,I,O){if(_>1)throw TypeError("Generator is already running");for(P&&I===1&&D(I,O),E=I,w=O;(n=E<2?e:w)||!P;){k||(E?E<3?(E>1&&(A.n=-1),D(E,w)):A.n=w:A.v=w);try{if(_=2,k){if(E||(R="next"),n=k[R]){if(!(n=n.call(k,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,E<2&&(E=0)}else E===1&&(n=k.return)&&n.call(k),E<2&&(w=TypeError("The iterator does not provide a '"+R+"' method"),E=1);k=e}else if((n=(P=A.n<0)?w:x.call(T,A))!==o)break}catch(N){k=e,E=1,w=N}finally{_=1}}return{value:n,done:P}}})(g,v,y),!0),b}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Ze(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Ze(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Ze(d,"constructor",c),Ze(c,"constructor",l),l.displayName=
"GeneratorFunction",Ze(c,i,"GeneratorFunction"),Ze(d),Ze(d,i,"Generator"),Ze(d,a,function(){return this}),Ze(d,"toString",function(){return"[object Generator]"}),(Cn=function(){return{w:r,m:f}})()}function Nr(e){return Nr=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Nr(e)}function mh(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(mh=function(){return!!e})()}function B0(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function W0(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return B0(e)}function U0(e,n,t){return n=Nr(n),W0(e,mh()?Reflect.construct(n,t||[],Nr(e).constructor):n.apply(e,t))}function Ns(e,n){return Ns=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,
t},Ns(e,n)}function $0(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&Ns(e,n)}function yh(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function dh(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,ph(a.key),a)}}function vh(e,n,t){return n&&dh(e.prototype,n),t&&dh(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function hh(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function Bs(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){hh(r,a,i,o,s,"next",l)}function s(l){hh(r,a,i,o,s,"throw",l)}o(void 0)})}}var Ws={size:{
mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},H0=1;function Fs(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(a,i){var r=new Image;r.addEventListener("load",function(){a(r)},{once:!0}),r.addEventListener("error",function(o){i(o.error)},{once:!0}),t&&r.setAttribute("crossOrigin",t),r.src=e})}function j0(e){return zs.apply(this,arguments)}function zs(){return zs=Bs(Cn().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,v=arguments;return Cn().w(function(y){for(;;)switch(y.n){case 0:if(t=v.length>1&&v[1]!==void 0?v[1]:{},a=t.size,i=t.crossOrigin,i!=="use-credentials"){y.n=2;break}return y.n=1,fetch(n,{credentials:"include"});case 1:r=y.v,y.n=4;break;case 2:return y.n=3,fetch(n);case 3:r=y.v;case 4:return y.n=5,r.text();case 5:if(o=y.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("he\
ight"),!(!c||!u)){y.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=Fs(g),p.finally(function(){return URL.revokeObjectURL(g)}),y.a(2,p)}},e)})),zs.apply(this,arguments)}function V0(e){return Gs.apply(this,arguments)}function Gs(){return Gs=Bs(Cn().m(function e(n){var t,a,i,r,o,s,l=arguments;return Cn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?l[1]:{},i=a.size,r=a.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&i)){c.n=6;break}return c.p=1,c.n=2,j0(n,{size:i,crossOrigin:r});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,Fs(n,{crossOrigin:r});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,Fs(n,{crossOrigin:r});case 7:s=
c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),Gs.apply(this,arguments)}function q0(e,n,t){var a=t.objectFit,i=t.size,r=t.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=i.mode==="auto"?o:i.mode==="force"?i.value:Math.min(i.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(r){var u=n.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function K0(e,n,t){for(var a=n.canvas,i=a.width,r=a.height,o=[],s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=0,g=e.length;f<g;f++){var p=e[f],v=p.key,y=p.image,m=p.sourceSize,b=p.sourceX,x=p.sourceY,T=p.destinationSize,S=T+H0;l+S>r||s+S>i&&l+S+c>r||(s+S>i&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:v,image:y,sourceX:b,sourceY:x,sourceSize:m,destinationX:s,destinationY:l,destinationSize:T}),d[v]={x:s,y:l,size:T},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var k=u,E=l+c,w=0,_=o.length;w<_;w++){var C=o[w],P=C.image,A=C.sourceSize,D=C.sourceX,R=C.sourceY,I=C.destinationSize,O=C.
destinationX,N=C.destinationY,F=I/A,z=Math.max(D,0),U=Math.max(R,0),K=Math.min(D+A,P.width)-z,V=Math.min(R+A,P.height)-U;n.drawImage(P,z,U,K,V,O+(z-D)*F,N+(U-R)*F,K*F,V*F)}return{atlas:d,texture:n.getImageData(0,0,k,E),cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u}}}function X0(e,n,t){var a=e.atlas,i=e.textures,r=e.cursor,o={atlas:Ge({},a),textures:Os(i.slice(0,-1)),cursor:Ge({},r)},s=[];for(var l in n){var c,u=n[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(Ge({key:l},u))}}for(var f=function(){var p=K0(s,t,o.cursor),v=p.atlas,y=p.texture,m=p.cursor;o.cursor=m;var b=[];s.forEach(function(x){v[x.key]?o.atlas[x.key]=Ge(Ge({},v[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(y),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var Y0=(function(){function e(){yh(this,e),this.canvas=document.createElement("canvas"),this.context=
this.canvas.getContext("2d",{willReadFrequently:!0})}return vh(e,[{key:"getCorrectionOffset",value:function(t,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(t,0,0,a,a);for(var i=this.context.getImageData(0,0,a,a).data,r=new Uint8ClampedArray(i.length/4),o=0;o<i.length;o++)r[o]=i[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=r[u*a+d];c+=f,s+=f*d,l+=f*u}var g=s/c,p=l/c;return{x:g-a/2,y:p-a/2}}}])})(),Ir=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return yh(this,n),t=U0(this,n),Bt(t,"canvas",document.createElement("canvas")),Bt(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),Bt(t,"corrector",new Y0),Bt(t,"imageStates",{}),Bt(t,"textures",[t.ctx.getImageData(0,0,1,1)]),Bt(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),Bt(t,"atlas",{}),t.options=Ge(Ge({},Ws),a),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return $0(
n,e),vh(n,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=X0({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),i=a.atlas,r=a.textures,o=a.cursor;this.atlas=i,this.textures=r,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:i,textures:r})}},{key:"registerImage",value:(function(){var t=Bs(Cn().m(function i(r){var o,s;return Cn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[r]){l.n=1;break}return l.a(2);case 1:return this.imageStates[r]={status:"loading"},l.p=2,o=this.options.size,l.n=3,V0(r,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[r]=Ge({status:"ready",image:s},q0(
s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[r]={status:"error"};case 5:return l.a(2)}},i,this,[[2,4]])}));function a(i){return t.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(i){return i.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(gh.EventEmitter);Bt(Ir,"NEW_TEXTURE_EVENT","newTexture");var zk={name:Lr("image"),drawingMode:Dr(["image","color"],"image"),padding:Rr(0),colorAttribute:Lr("color"),imageAttribute:Lr("image")},Z0={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"\
image"},Gk=Ge(Ge({},Ws),{},{drawingMode:"image",shapeFactory:qt,backgroundLayerFactory:La,padding:0,colorAttribute:"color",imageAttribute:"image"}),J0=["textureManager","textureManagerOptions"];function Q0(e){var n=6,t=6;if(e==="image")return n;for(var a=0,i=0;i<e.length;i++)a=(a<<5)-a+e.charCodeAt(i);var r=1+Math.abs(a)%3;return n+r*t}function ex(e,n){var t=e.name,a=e.drawingMode,i=e.padding,r=le(1+2*i),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),c="v_texture_".concat(t),u="v_textureIndex_".concat(t),d="v_color_".concat(t),f=Os(new Array(o)).map(function(y,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),p=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),v=`
// Texture atlas uniform - declared here because generator doesn't support sampler2D arrays
uniform sampler2D `.concat(s,"[").concat(o,`];

vec4 `).concat(l,"(").concat(p,`) {
  const float bias = 255.0 / 254.0;
  const float paddingRatio = `).concat(r,`;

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
`);return v}function fh(e,n){var t=e.name,a=e.drawingMode,i=e.colorAttribute,r=WebGL2RenderingContext,o=r.FLOAT,s=r.UNSIGNED_BYTE,l=Math.max(1,n),c=[],u=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:i}),{name:t,uniforms:c,attributes:u,glsl:ex(e,l)}}function bh(e){var n=Ge(Ge({},Z0),e||{}),t=n.textureManager,a=n.textureManagerOptions,i=I0(n,J0),r=i,o=1,s=fh(r,o),l=t??new Ir(Ge(Ge({},Ws),a));return Ge(Ge({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,g=u.requestRefresh,p=[],v=[],y={},m=Q0(r.name),b=function(){for(;p.length<v.length;){var S=d.createTexture();S&&p.push(S)}for(var k=0;k<v.length;k++)d.activeTexture(d.TEXTURE0+m+k),d.bindTexture(d.TEXTURE_2D,p[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,v[k]),d.generateMipmap(d.TEXTURE_2D)},x=function(S){var k=S.atlas,E=S.
textures,w=E.length!==v.length;y=k,v=E,w&&(o=E.length||1,f()),b(),g()};return{init:function(){l.on(Ir.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),y=l.getAtlas(),v=l.getTextures(),b()},beforeRender:function(){for(var S=0;S<v.length;S++)d.activeTexture(d.TEXTURE0+m+S),d.bindTexture(d.TEXTURE_2D,p[S]);var k=u.getUniformLocation("u_atlas_".concat(r.name));k&&d.uniform1iv(k,Os(new Array(v.length||1)).map(function(E,w){return m+w}))},regenerate:function(){return fh(r,o)},getAttributeData:function(S,k){var E=S[r.imageAttribute];if(k==="__texture__"){var w=E?y[E]:void 0;if(w&&typeof w.textureIndex=="number"){var _=v[w.textureIndex],C=_.width,P=_.height;return[w.x/C,w.y/P,w.size/C,w.size/P]}return[0,0,0,0]}if(k==="__textureIndex__"){var A;typeof E=="string"&&!y[E]&&l.registerImage(E);var D=E?y[E]:void 0;return(A=D?.textureIndex)!==null&&A!==void 0?A:0}return null},kill:function(){l.off(Ir.NEW_TEXTURE_EVENT,x);for(var S=0,k=p;S<k.length;S++){var E=k[S];d.deleteTexture(
E)}p=[]}}}})}var tx=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],Th=["ne","nw","se","sw"],xh=["alert","count","lock","text","icon"],nx={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},ax={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},ix=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,kh=/^[a-z0-9][a-z0-9_-]{0,40}$/,_h=/^[a-z0-9][a-z0-9:_-]{0,80}$/,rx=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,ox=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,_e=e=>e&&typeof e==
"object"&&!Array.isArray(e),sx=/^(?:\/|\.\/|data:image\/)/i,Ka=e=>typeof e=="string"&&sx.test(e)&&!/[\u0000-\u001f]/.test(e),lx=e=>e?.startsWith("custom:")&&kh.test(e.slice(7))?`custom/${e.slice(7)}`:_h.test(e||"")?e.replace(/:/g,"-"):null;function Fr(e,n){if(!_h.test(e||"")||!ix.test(n||""))return null;let t=lx(e);if(!t)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${a}`}function zr(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Ka(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Ka(e)?{asset:e}:null;let t=e.lastIndexOf("/"),a=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:a}:{set:n,name:a}}function cx(e,n,t){if(!kh.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!_e(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and packag\
e icons (set ignored)`),null;let a=typeof n.package=="string"?n.package.trim():null;if(a&&!rx.test(a))return t.push(`symbols.iconSets.${e}: bad package name`),null;let i=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return i&&!ox.test(i)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,custom:!a,package:a,dir:i,suffix:typeof n.suffix=="string"?n.suffix:""}}function wh(e,n,t){if(!_e(e)||e.enabled===!1)return null;let a={...nx};for(let[c,u]of Object.entries(_e(e.iconSets)?e.iconSets:{})){let d=cx(c,u,n);d&&(a[d.custom?`custom:${c}`:c]=d)}let i=typeof e.iconSet=="string"?e.iconSet:"lucide";a[i]||n.push(`symbols.iconSet ${i} is not a known or licensed set; using lucide`);let r=_e(e.status)?e.status:{},o={...ax};for(let[c,u]of Object.entries(_e(r.colors)?r.colors:{})){let d=t(u);d?o[c]=d:n.push(`symbols.status.colors.${c}: invalid colour`)}let s=_e(e.fields)?e.fields:{},l=(c,u)=>c===
!1?null:_e(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,defaultSet:a[i]?i:"lucide",statusColors:o,statusProperty:typeof r.property=="string"?r.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:_e(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:_e(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:_e(e.legend)?e.legend:{}}}function Eh(e,n,t){switch(e){case"frame":if(tx.includes(n)||_e(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||_e(n)&&typeof n.property==
"string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||Ka(n)||_e(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!_e(n)){t("corners must be an object");return}let a={};for(let[i,r]of Object.entries(n)){if(!Th.includes(i)){t(`unknown corner ${i}`);continue}if(r===null){a[i]=null;continue}if(!_e(r)||!xh.includes(r.kind)){t(`corner ${i}: kind must be one of ${xh.join(", ")}`);continue}a[i]=r}return a}}return n}var rt=(e,n)=>n==="id"?e.id:e.properties?.[n],Sh=(e,n)=>(e||"{}").replace(
"{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function Xa(e,n,t,a){let i=typeof n.status=="string"?n.status:_e(n.status)?rt(e,n.status.property):t.statusProperty?rt(e,t.statusProperty):null,r=i!=null&&t.statusColors[i]||a,o=n.glyph;if(_e(o)){let g=rt(e,o.property);o=_e(o.map)?o.map[String(g)]??o.default??null:g??null}let s=zr(o??n.icon??null,t.defaultSet),l=s&&(s.asset?Ka(s.asset):t.sets[s.set]&&Fr(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=n.image;_e(c)&&(c=rt(e,c.property)),c=Ka(c)?c:null;let u=[];for(let g of Th){let p=n.corners?.[g];if(!p)continue;let v=null;if(p.kind==="count"){let m=Number(p.property?rt(e,p.property):p.value);if(!Number.isFinite(m))continue;v=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?rt(e,p.property):p.text;if(m==null||m==="")continue;v=String(m).slice(0,4)}if(p.when&&!(rt(e,p.when.property)===p.when.value||String(rt(e,p.when.property))===String(p.when.value)))continue;let y=p.kind==="icon"?zr(p.
icon,t.defaultSet):null;u.push({corner:g,kind:p.kind,text:v,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:y&&t.sets[y.set]&&Fr(y.set,y.name)?`${y.set}/${y.name}`:null})}let d=n.sidc;_e(d)?d=rt(e,d.property):d==null&&t.milsymbol&&(d=rt(e,t.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"composed",frame:n.frame||"circle",fill:r,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:c,imageFit:n.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:Ah(f)}}function Ah(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${ux(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function ux(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(
36)}function Ch(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function Rh(e,n,t,a){if(!t||a===0)return n;let i=[n],r=t.fields.uid;if(r&&a>=1){let s=rt(e,r.property);s!=null&&s!==""&&String(s)!==n&&i.push(`[${Sh(r.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&a>=2){let s=rt(e,o.property);s!=null&&s!==""&&i.push(Sh(o.format,s))}return i.join("  ")}function Lh(e,n,t,a){let i=Xa(e,n,t,a);if(i.kind!=="composed")return i;let r={...i,fill:a,dash:!1};return{...r,key:Ah({...r,corners:[]})}}var Dh=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),a=[t>>16,t>>8&255,t&255].map(i=>(i/=255,i<=.03928?i/12.92:((i+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},la=new Map,Us=new Map;function $s(e){if(Us.has(e))return Us.get(e);let n=new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e});return Us.set(e,n),n}function Mh(e,n,t){let a=`${e}|${n}`;if(la.has(a))return la.get(a);let i=zr(e,t);if(i?.asset){let s=$s(i.asset);return la.set(a,s),s}let r=i&&Fr(i.set,i.name);if(!r)return la.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(r)){let s=$s(r);return la.set(a,s),s}let o=fetch(r).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;
c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return la.set(a,o),o}function Gr(e,n,t=-Math.PI/2){let a=new Path2D;for(let i=0;i<e;i++){let r=t+i*2*Math.PI/e;i?a.lineTo(n*Math.cos(r),n*Math.sin(r)):a.moveTo(n*Math.cos(r),n*Math.sin(r))}return a.closePath(),a}function dx(e,n){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),a}let t=new Path2D;switch(e){case"square":{let a=n*.86;return t.rect(-a,-a,2*a,2*a),t}case"rectangle":return t.rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return Gr(4,n*1.12);case"hexagon":return Gr(6,n,0);case"octagon":return Gr(8,n,Math.PI/8);case"triangle":return Gr(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let a=n*.48,i=n*.55,r=Math.SQRT1_2,
o=a*r+Math.sqrt(i*i-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[f,g]=d(l-Math.PI/4),[p,v]=d(l+Math.PI/4),y=Math.atan2(g-u,f-c),m=Math.atan2(v-u,p-c);s===0&&t.moveTo(f,g),t.arc(c,u,i,y,m<y?m+2*Math.PI:m,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var hx={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},Or=class{constructor({size:n=96,defaultSet:t="lucide",onReady:a=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let a={ready:!1};return this.cache.set(n.key,a),this.compose(n).then(i=>{Object.assign(a,i,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(i=>{console.warn("symbol",n.key,i)}),null}async compose(n){let t=this.size,a=document.createElement("canvas");a.
width=a.height=t;let i=a.getContext("2d");n.kind==="milsymbol"?await this.drawMil(i,n.sidc,t):await this.drawComposed(i,n,t);let r=document.createElement("canvas");r.width=r.height=t;let o=r.getContext("2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(r),dataUrl:a.toDataURL("image/png")}}async drawComposed(n,t,a){let i=a*.34,r=Math.max(2,a*.045);n.save(),n.translate(a/2,a/2);let o=dx(t.frame,i);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await $s(t.image);if(s){n.save(),n.clip(o);let l=2*i,c=s.width||l,u=s.height||l,d=t.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,g=u*d;n.drawImage(s,-f/2,-g/2,f,g),n.restore()}}if(n.lineWidth=r,n.strokeStyle=t.dash?"#FFFFFF":Dh(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([a*.075,a*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(Dh(t.fill)>
.45?"#111827":"#FFFFFF"),l=await Mh(t.glyph,s,this.defaultSet);if(l){let c=i*1.05;n.drawImage(l,-c/2,-c/2,c,c)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,a)}async drawBadge(n,t,a){let[i,r]=hx[t.corner],o=a*.15,s=a/2+i*a*.34,l=a/2+r*a*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,a*.025),n.strokeStyle="#FFFFFF",n.stroke();let c=t.kind==="alert"?"!":t.text;c&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(c,s,l+o*.06));let u=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(u){let d=await Mh(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;n.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,a){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let i=await this.ms,o=new i.Symbol(t,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);n.drawImage(
o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var fx=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Lh:Xa,Hs=1,Ph=["circle","square","diamond","triangle","hexagon"],gx=new Set(["circle","square","diamond","triangle"]),Ih=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Nh=new Set(["color","width","dash","arrow","curvature","opacity","label"]),px=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),mx=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),yx={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},vx={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",
hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Ya={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},bx=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xx=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,Sx=e=>typeof e=="string"&&(bx.test(e)||xx.test(e)),Za=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function Tx(e,n){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%n}function Fh(e,{theme:n}={}){let t=[],a=e;if(typeof a=="string")try{
a=JSON.parse(a)}catch(b){t.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(t.push("style config must be an object"),a={}),a.version!==Hs&&t.push(`style config version ${a.version} is not ${Hs}; reading it as v${Hs}`);let i=n||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&t.push(`unknown theme ${a.theme}`),"light")),r=vx[i],o=yx[i],s={...Ya.nodeDefaults,...mt(a.nodeDefaults)?a.nodeDefaults:{}},l={...Ya.linkDefaults,...mt(a.linkDefaults)?a.linkDefaults:{}};s.label={...Ya.nodeDefaults.label,...mt(s.label)?s.label:{}};let c=Ja(a.background,i,t,"background")||r.background;Ph.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(mt(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:Tx(b,o.length)),o[u.get(b)%o.length]),f=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!mt(x)||!mt(x.apply)){t.push(`rule ${x?.id??b}: needs wh\
en/apply`);continue}let T=js(x.when??{},t,x.id??b);if(!T)continue;let S=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),k=S==="link"?Nh:S==="node"?Ih:new Set([...Ih,...Nh]),E={};for(let[w,_]of Object.entries(x.apply)){if(!k.has(w)){t.push(`rule ${x.id??b}: unknown channel ${w}`);continue}if(w==="color"||w==="borderColor"){let C=Ja(_,i,t,`rule ${x.id??b} ${w}`);C&&(E[w]=C);continue}if(w==="shape"&&!Ph.includes(_)){t.push(`rule ${x.id??b}: unknown shape ${_}`);continue}if((w==="size"||w==="width")&&mt(_)){let C=kx(_,t,x.id??b);C&&(E[w]=C);continue}if((w==="size"||w==="width"||w==="opacity"||w==="borderWidth")&&typeof _!="number"){t.push(`rule ${x.id??b}: ${w} must be a number or scale`);continue}if(w==="dash"&&!["solid","dashed","dotted"].includes(_)){t.push(`rule ${x.id??b}: unknown dash ${_}`);continue}if(px.has(w)){let C=Eh(w,_,P=>t.push(`rule ${x.id??b}: ${P}`));C!==void 0&&(E[w]=C);continue}E[w]=_}f.push({id:x.id??`rule-${b}`,kind:S,when:T,apply:E,raw:x})}let g=(b,x)=>{
for(let T of f)if(!(T.kind&&T.kind!==b.kind)&&T.when(b)){for(let[S,k]of Object.entries(T.apply))x[S]=typeof k=="function"?k(b,x[S]):S==="corners"?{...x.corners||{},...k}:k;x._rules.push(T.id)}return x},p=wh(a.symbols,t,b=>Ja(b,i,null));function v(b){let x={color:Ja(s.color,i,null)||d(b.type),size:Za(s.size,6),shape:s.shape,opacity:Za(s.opacity,1),borderColor:s.borderColor,borderWidth:Za(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(b,x),x.renderShape=gx.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),p&&(x.symbol=fx(b,x,p,x.color)),x}function y(b){let x={color:Ja(l.color,i,null)||r.link,width:Za(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Za(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(b,x)}function m(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,T)=>T[1]-x[1]||x[0].localeCompare(T[0])).map(([x,T])=>{let S=v({kind:"\
node",type:x,properties:{}});return{type:x,count:T,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:i,symbols:p,colors:{...r,background:c},nodeStyle:v,linkStyle:y,legend:m,warnings:t,typeColor:d,settings:{...Ya.lod,...mt(a.lod)?a.lod:{},highlight:{...Ya.highlight,...mt(a.highlight)?a.highlight:{}}}}}var mt=e=>e&&typeof e=="object"&&!Array.isArray(e);function Ja(e,n,t,a){return e==null?null:(mt(e)&&(e=e[n]??e.dark??e.light),Sx(e)?e:(t?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function kx(e,n,t){let{property:a,scale:i="linear",domain:r=[0,100],range:o=[4,20]}=e;if(typeof a!="string"||!Array.isArray(r)||!Array.isArray(o)||r.length!==2||o.length!==2||!["linear","log"].includes(i))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=r.map(Number),[c,u]=o.map(Number),d=i==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=d(s),g=d(l);return(p,v)=>{let y=Number(p.properties?.[a]);if(!Number.isFinite(y)||i==="log"&&y<=0)return v;let m=g===f?0:Math.
max(0,Math.min(1,(d(y)-f)/(g-f)));return c+m*(u-c)}}function js(e,n,t){if(!mt(e))return n.push(`rule ${t}: when must be an object`),null;let a=[];for(let[i,r]of Object.entries(e))switch(i){case"kind":a.push(o=>o.kind===r);break;case"type":a.push(Array.isArray(r)?o=>r.includes(o.type):o=>o.type===r);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(r)?r.includes(s.sourceId):s.sourceId===r));break;case"and":case"or":{if(!Array.isArray(r))return n.push(`rule ${t}: ${i} needs a list`),null;let o=r.map(s=>js(s,n,t));if(o.some(s=>!s))return null;a.push(i==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=js(r,n,t);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!mx.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[r];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(
s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${i} (rule ignored)`),null}return i=>a.every(r=>r(i))}var Br=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:a=()=>{},onItemChanged:i=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:a,onItemChanged:i},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of n.items)a.kind==="node"&&this.#t(a,t.get(a.id));for(let a of n.items)a.kind==="link"&&this.#e(a);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let a of n.upserts||[])a.kind==="node"&&this.#t(a);for(let a of n.upserts||[])a.kind==="link"&&this.#e(a);for(let a of n.removes||[])this.#n(a);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=
(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let a=this.graph,i=a.hasNode(n.id);if(this.items.set(n.id,n),i)a.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let r=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);a.addNode(n.id,{item:n,type:n.type,x:r?.x??NaN,y:r?.y??NaN,placed:!!r}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[a,i]=t.extremities(n.id);if(a===n.fromId&&i===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,
type:n.type}),this.hooks.onItemChanged(n,!0);else for(let a of[n.fromId,n.toId])t.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(n.id))}#n(n){let t=this.graph,a=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let i of t.edges(n)){let r=this.items.get(i);if(t.dropEdge(i),r){let o=r.fromId===n?r.toId:r.fromId;for(let s of[n,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(i)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(a?.kind==="link")for(let i of[a.fromId,a.toId])this.pendingLinks.get(i)?.delete(n)}};function Vs(e,n){let t=new Set([n]),a=new Set;return e.hasNode(n)?(e.forEachEdge(n,(i,r,o,s)=>{a.add(i),t.add(o===n?s:o)}),{nodes:t,links:a}):{nodes:t,links:a}}var b1=je(Ys(),1),x1=je(xf(),1);var Tf=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",$t=10;function ti(e="auto",n="force"){return Tf?n==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:n==="circular"?"slope":"orthogonal"}function nl(e="auto",n="force"){if(n==="bundle")return!0;let t=ti(e,n);return t==="orthogonal"||t==="rounded"||n==="circular"}function Kr(e,n,t){let a=n.x-e.x,i=n.y-e.y,r=Math.hypot(a,i)||1;return{x:e.x+a/r*t,y:e.y+i/r*t}}function rn(e,n=0,t=null){if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.w)&&Number.isFinite(t.h))return t;let a=Math.max(0,n||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function Ln(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Dn(e,n){let t=Ln(e),a=n.x-t.x,i=n.y-t.y;return Math.abs(i)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:t.x,y:i>=0?e.y+e.h:e.y,side:i>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:t.y,side:a>=0?"e":"w"}}function Xr(e,n=$t){return e.side==="n"?{x:e.x,y:e.y-n}:e.side==="s"?{x:e.x,y:e.y+n}:e.side==="w"?
{x:e.x-n,y:e.y}:{x:e.x+n,y:e.y}}function on(e){let n=[];for(let t of e){let a=n[n.length-1];if(a&&Math.hypot(a.x-t.x,a.y-t.y)<1e-6)continue;let i=n[n.length-2];if(i&&a&&(Math.abs(i.x-a.x)<1e-6&&Math.abs(a.x-t.x)<1e-6||Math.abs(i.y-a.y)<1e-6&&Math.abs(a.y-t.y)<1e-6)){n[n.length-1]=t;continue}n.push(t)}return n}function kf(e,n,t,a){return e.y+e.h+$t<=n.y?(e.y+e.h+n.y)/2:n.y+n.h+$t<=e.y?(n.y+n.h+e.y)/2:(t.y+a.y)/2}function _f(e,n,t,a){return e.x+e.w+$t<=n.x?(e.x+e.w+n.x)/2:n.x+n.w+$t<=e.x?(n.x+n.w+e.x)/2:(t.x+a.x)/2}function t1(e,n,{sourceRadius:t=0,targetRadius:a=0,layoutKind:i="force",orientation:r="down",stub:o=.18}={}){let s=Kr(e,n,t),l=Kr(n,e,a),c=l.x-s.x,u=l.y-s.y;if(i!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=r!=="left"&&r!=="right",f=Math.abs(d?u:c),g=Math.min(f*o,f*.35);if(d){let v=u>=0?1:-1;return[s,{x:s.x,y:s.y+v*g},{x:l.x,y:l.y-v*g},l]}let p=c>=0?1:-1;return[s,{x:s.x+p*g,y:s.y},{x:l.x-p*g,y:l.y},l]}function n1(e,n,t){let a=Ln(e),i=Ln(n);if(t){let o=i.
y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:i.x,y:o?n.y:n.y+n.h,side:o?"n":"s"}}}let r=i.x>=a.x;return{a:{x:r?e.x+e.w:e.x,y:a.y,side:r?"e":"w"},b:{x:r?n.x:n.x+n.w,y:i.y,side:r?"w":"e"}}}function a1(e,n,t={}){let a=rn(e,t.sourceRadius||0,t.sourceBox),i=rn(n,t.targetRadius||0,t.targetBox),r=t.orientation!=="left"&&t.orientation!=="right",{a:o,b:s}=n1(a,i,r),l=Xr(o),c=Xr(s);if(r){let d=kf(a,i,l,c);return on([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=_f(a,i,l,c);return on([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function i1(e,n,t,a){let i=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&i.push(u);if(i.length!==1)return null;let r=i[0],o=a.filter(u=>wf(e[r-1],e[r],u));if(!o.length)return null;let s=Math.min(st(n),st(t)),l=Math.max(st(n),st(t)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(f=>({...f}));if(d[r-1]={...d[r-1],y:u},d[r]={...d[r],y:u},!al(d,a))return on(d)}return null}
function r1(e,n,t={}){if(t.layoutKind==="hierarchy"||t.layoutKind==="force"){let d=Math.abs((e.y??0)-(n.y??0))<=Math.abs((e.x??0)-(n.x??0))*.2,f=a1(e,n,{...t,orientation:d?"right":t.orientation||"down"}),g=(t.obstacles||[]).filter(y=>y&&y!==t.sourceBox&&y!==t.targetBox);if(!g.length||!al(f,g))return f;let p=rn(e,t.sourceRadius||0,t.sourceBox),v=rn(n,t.targetRadius||0,t.targetBox);return Math.abs(st(p)-st(v))<=Math.max(p.h,v.h)*.75?o1(p,v,g)||f:i1(f,p,v,g)||f}let a=rn(e,t.sourceRadius||0,t.sourceBox),i=rn(n,t.targetRadius||0,t.targetBox),r=Dn(a,Ln(i)),o=Dn(i,Ln(a)),s=Xr(r),l=Xr(o),c=r.side==="n"||r.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=kf(a,i,s,l);return on([r,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=_f(a,i,s,l);return on([r,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return on(c?[r,s,{x:s.x,y:l.y},l,o]:[r,s,{x:l.x,y:s.y},l,o])}function st(e){return e.y+e.h/2}function Sf(e){return e.x+e.w/2}function wf(e,n,t,a=3){let i=t.x-a,r=t.y-a,o=t.x+t.w+a,s=t.y+t.h+a;if(Math.abs(e.y-n.y)<1e-6){if(e.y<=r||e.y>=s)return!1;let l=Math.min(e.x,n.x);return Math.max(e.x,n.x)>i&&l<o}if(Math.abs(e.x-n.x)<1e-6){if(e.x<=i||e.x>=o)return!1;let l=Math.min(e.y,n.y);return Math.max(e.y,n.y)>r&&l<s}return!1}function al(e,n){for(let t=1;t<e.length;t++)for(let a of n)if(wf(e[t-1],e[t],a))return!0;return!1}function o1(e,n,t){let a=[e,n,...t.filter(c=>Math.abs(st(c)-st(e))<=Math.max(e.h,c.h))],i=Math.min(...a.map(c=>c.y)),r=Math.max(...a.map(c=>c.y+c.h)),o=[i-$t-6,r+$t+6,i-$t-18,r+$t+18],s=null,l=1/0;for(let c of o){let u={x:Sf(e),y:c<st(e)?e.y:e.y+e.h,side:c<st(e)?"n":"s"},d={x:Sf(n),y:c<st(n)?n.y:n.y+n.h,side:c<st(n)?"n":"s"},f=on([u,{x:u.x,y:c},{x:d.x,y:c},d]),g=t.filter(p=>al(f,[p])).length;if(g<l&&(l=g,s=f),!g)return f}return s}function qr(e,n,t){let a=(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y);return Math.abs(a)<1e-6?0:a>0?1:2}function il(e,n,t,a){let i=qr(e,n,t),r=qr(e,n,a),o=qr(t,a,e),s=qr(t,a,n);if(!(i!==r&&o!==s))return null;let l=(e.x-n.x)*(t.y-a.y)-(e.y-n.y)*(t.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-t.x)*(t.y-a.y)-(e.y-t.y)*(t.x-a.x))/l,u=((e.x-t.x)*(e.y-n.y)-(e.y-t.y)*(e.x-n.x))/l,d={x:e.x+c*(n.x-e.x),y:e.y+c*(n.y-e.y)},f=3;return Math.hypot(d.x-e.x,d.y-e.y)<f||Math.hypot(d.x-n.x,d.y-n.y)<f||Math.hypot(d.x-t.x,d.y-t.y)<f||Math.hypot(d.x-a.x,d.y-a.y)<f?null:d}function s1(e,n,t,a){let i=Math.abs(e.y-n.y)<.8&&Math.abs(t.y-a.y)<.8&&Math.abs(e.y-t.y)<.8,r=Math.abs(e.x-n.x)<.8&&Math.abs(t.x-a.x)<.8&&Math.abs(e.x-t.x)<.8;return!i&&!r?0:i?Math.max(0,Math.min(Math.max(e.x,n.x),Math.max(t.x,a.x))-Math.max(Math.min(e.x,n.x),Math.min(t.x,a.x))):Math.max(0,Math.min(Math.max(e.y,n.y),Math.max(t.y,a.y))-Math.max(Math.min(e.y,n.y),Math.min(t.y,a.y)))}function l1(e,n){return e.source===n.source||e.source===n.target||e.target===n.source||e.target===n.target}function rl(e=[]){let n=0,t=0,a=0,i=0;for(let r=0;r<
e.length;r++)for(let o=r+1;o<e.length;o++){let s=e[r].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],f=s[c],g=l[u-1],p=l[u];if(s1(d,f,g,p)>6){l1(e[r],e[o])?i++:a++;continue}if(!il(d,f,g,p))continue;n++;let m=Math.abs(Math.atan2(f.y-d.y,f.x-d.x)-Math.atan2(p.y-g.y,p.x-g.x))*180/Math.PI;Math.min(m%180,180-m%180)<75&&t++}}return{crossings:n,shallow:t,overlaps:a,sharedBuses:i}}function Ef(e=[],n=7){let t=e.map(()=>[]);if(!Tf)for(let a=0;a<e.length;a++)for(let i=a+1;i<e.length;i++){let r=e[a].points||[],o=e[i].points||[];for(let s=1;s<r.length;s++)for(let l=1;l<o.length;l++){let c=il(r[s-1],r[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(r[s-1].y-r[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let f=u?r:o,g=u?s:l,p=u?a:i,v=f[g-1],y=f[g],m=Math.min(Math.abs(c.x-v.x),Math.abs(y.x-c.x)),b=Math.max(2.5,Math.min(n,m-.75));m<3||t[p].push({seg:g,x:c.x,y:c.y,radius:b})}}return e.map((a,i)=>({...a,points:(a.points||[]).map(r=>({...r})),jumps:t[i],hops:t[i].length}))}function Af(e=[]){return e.reduce((n,t)=>n+(t.jumps?.length||t.hops||0),0)}function c1(e=[]){let n=[];for(let t=0;t<e.length;t++)for(let a=t+1;a<e.length;a++){let i=e[t].points||[],r=e[a].points||[];for(let o=1;o<i.length;o++)for(let s=1;s<r.length;s++){let l=il(i[o-1],i[o],r[s-1],r[s]);l&&n.push(l)}}return n}function Cf(e=[],n=12){return c1(e).map(t=>({x:t.x-n,y:t.y-n,w:n*2,h:n*2}))}function ol(e,n,t={}){
let a=ti(t.routing,t.layoutKind);if(a==="orthogonal"||a==="rounded")return r1(e,n,t);if(a==="straight"){let i=Kr(e,n,t.sourceRadius||0),r=Kr(n,e,t.targetRadius||0);return[i,r]}return t.layoutKind==="circular"&&a==="slope"?u1(e,n,t):t1(e,n,t)}function u1(e,n,t={}){let a=rn(e,t.sourceRadius||0,t.sourceBox),i=rn(n,t.targetRadius||0,t.targetBox),r=Dn(a,Ln(i)),o=Dn(i,Ln(a)),s=(r.x+o.x)/2,l=(r.y+o.y)/2,c=o.x-r.x,u=o.y-r.y,d=Math.hypot(c,u)||1,f=Math.min(90,d*.38),g={x:s-u/d*f,y:l+c/d*f},p={x:s+u/d*f,y:l-c/d*f},v=t.center||{x:(e.x+n.x)/2,y:(e.y+n.y)/2},y=Math.hypot(g.x-v.x,g.y-v.y)>=Math.hypot(p.x-v.x,p.y-v.y)?g:p;return[r,y,o]}function Rf(e,n,t="down"){let a=ti(e,n),i=t!=="left"&&t!=="right";return a==="orthogonal"?i?"stepDown":"stepSide":a==="rounded"?i?"stepCurvedDown":"stepCurvedSide":a==="slope"&&n==="hierarchy"?i?"slopeDown":"slopeSide":null}var d1=["right","above","below","left"],Lf=["above2","below2"];var Df=[.5,.38,.62,.26,.74,.18,.82,.12,.88],Mf=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],Ff=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Mn(e,n){return Math.max(n,String(e||"").length*n*.72)}function h1(e,n,t=2){return e.x<n.x+n.w+t&&e.x+e.w+t>n.x&&e.y<n.y+n.h+t&&e.y+e.h+t>n.y}function zf(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function Pf(e){return e+2+4}function sl(e,n=e.fontSize||13,t=e.labelPosition||"right"){let a=Mn(e.label,n),i=n+2,r=e.r||6,o=3;if(t==="left")return{x:e.x-r-o-a,y:e.y-i/2,w:a,h:i};if(t==="above"||t==="above2"){let s=e.y-r-o-i-(t==="above2"?Pf(i):0);return{x:e.x-a/2,y:s,w:a,h:i}}if(t==="below"||t==="below2"){let s=e.y+r+o+(t==="below2"?Pf(i):0);return{x:e.x-a/2,y:s,w:a,h:i}}return t==="over"?Ct(e,n):{x:e.x+r+o,y:e.y-i/2,w:a,h:i}}function Zr(e){return String(e.name||e.label||"")}function Jr(e){return e.type?String(e.type):""}function ll(e,n=e.fontSize||13){let t=Jr(e);if(!t)return!1;let a=Mn(Zr(e),n);return Mn(t,Math.max(11,n-1))<=Math.max(a,52)}function Ct(e,n=e.fontSize||13){let t=Zr(e),a=Jr(e),i=Math.max(11,n-1),r=ll(e,n),o=Math.max(34,Mn(t,n),r?Mn(a,i):0)+12,s=r?n+i+12:Math.max(24,n+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function f1(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},
{x:e.x2,y:e.y2}]}function g1(e,n){let t=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);t.push(s),a+=s}let i=Math.max(0,Math.min(1,n))*(a||1);for(let o=0;o<t.length;o++){if(i<=t[o]||o===t.length-1){let s=e[o],l=e[o+1],c=t[o]?i/t[o]:0,u=l.x-s.x,d=l.y-s.y,f=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/f,ty:d/f}}i-=t[o]}let r=e[e.length-1];return{x:r.x,y:r.y,tx:1,ty:0}}function Gf(e,n=e.fontSize||11,t=null){let a=Mn(e.label,n),i=n+2,r=t?t.x:(e.x1+e.x2)/2,o=t?t.y:(e.y1+e.y2)/2;return{x:r-a/2,y:o-i/2,w:a,h:i}}function p1(e){let n=[];for(let t=1;t<e.length;t++){let a=e[t-1],i=e[t],r=Math.hypot(i.x-a.x,i.y-a.y);r<1e-6||n.push({a,b:i,len:r,horizontal:Math.abs(a.y-i.y)<1e-6})}return n}function If(e,n,t,a,i,r){return{x:e.x+n*a-i/2,y:e.y+t*a-r/2,w:i,h:r}}function m1(e,n=e.fontSize||11){let t=Mn(e.label,n),a=n+2,i=f1(e),r=[],o=p1(i).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,f=c/u,g=-f,
p=d;for(let v of Df){let y={x:s.a.x+l*v,y:s.a.y+c*v};for(let m of Mf)r.push(If(y,g,p,m,t,a))}}if(!r.length)for(let s of Df){let l=g1(i,s),c=-l.ty,u=l.tx;for(let d of Mf)r.push(If(l,c,u,d,t,a))}return r}function ni(e,{wrong:n=Ff}={}){return n?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function Yr(e,n,t){for(let a of n)if(h1(e,a,t))return!0;return!1}function Nf(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...Lf]:[...d1,...Lf]}function y1(e,n){if(n)return{...Ct(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let t=e.r||6;return{x:e.x-t,y:e.y-t,w:t*2,h:t*2,owner:e.id}}function Of({nodes:e=[],edges:n=[],minFont:t=11,pad:a=2,forceNodes:i=[],forceEdges:r=[],blocks:o=!1,avoid:s=[],wrong:l=Ff}={}){if(l)return v1({nodes:e,edges:n,blocks:o});let c=new Set(i),u=new Set(r),d=[];for(let y of e)d.push(y1(y,o));for(let y of s)y&&Number.isFinite(y.x)&&d.push(y);let f=new Map,g=new Map,p=[...e].sort((y,m)=>(m.priority||0)-(y.priority||0)||String(y.id).localeCompare(String(m.id)));for(let y of p){let m=Math.max(t,Number(y.fontSize)||13),b=c.has(y.id);if(o){let k=Ct(y,m),E=!!(y.label||y.name);f.set(y.id,{show:E,fontSize:m,box:k,position:"over",block:k});continue}let x=d.filter(k=>k.owner!==y.id),T=null;for(let k of Nf(
y)){let E=sl(y,m,k);if(!Yr(E,x,a)){T={position:k,box:E};break}}if(!T){let k=Nf(y)[0]||"right";T={position:k,box:sl(y,m,k)}}let S=!!y.label&&(b||!Yr(T.box,x,a));f.set(y.id,{show:S,fontSize:m,box:T.box,position:T.position}),S&&d.push(T.box)}if(o)for(let y of f.values())y.show&&d.push(y.box);let v=[...n].sort((y,m)=>String(y.label||"").length-String(m.label||"").length||Math.hypot(m.x2-m.x1,m.y2-m.y1)-Math.hypot(y.x2-y.x1,y.y2-y.y1)||String(y.id).localeCompare(String(m.id)));for(let y of v){let m=Math.max(t,Number(y.fontSize)||11),b=ni(y),x=u.has(y.id),T=m1(y,m),S=T[0]||Gf(y,m),k=!1;for(let _ of T)if(!Yr(_,d,a)){S=_,k=!0;break}let E=!Yr(S,s,a),w=!!y.label&&E&&(x||k);g.set(y.id,{show:w,fontSize:m,box:S,angle:b}),w&&d.push(S)}return{nodes:f,edges:g}}function v1({nodes:e=[],edges:n=[],blocks:t=!1}={}){let a=new Map,i=new Map;for(let r of e){let o=t?Ct(r,5):sl(r,5,"right");a.set(r.id,{show:!!r.label||!!r.name,fontSize:5,box:o,position:t?"over":"right"})}for(let r of n)i.set(r.id,{show:!1,fontSize:5,
box:Gf(r,5),angle:ni(r,{wrong:!0})});return{nodes:a,edges:i}}var Bf=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric"];var cl={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},h_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var g_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Wf(e=[]){let n=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",t=new Map;if(n){for(let r of e)t.set(r.id,[{x:r.x1,y:r.y1},{x:r.x2,y:r.y2}]);return t}let a=new Map,i=new Map;for(let r of e){let o=`${r.x1.toFixed(1)},${r.y1.toFixed(1)}`,s=`${r.x2.toFixed(1)},${r.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),i.has(s)||i.set(s,[]),a.get(o).push(r),i.get(s).push(r)}for(let r of e){let o=a.get(`${r.x1.toFixed(1)},${r.y1.toFixed(1)}`)||[r],s=i.get(`${r.x2.toFixed(1)},${r.y2.toFixed(1)}`)||[r],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((v,y)=>({x:v.x+(c?y.x2:y.x1),y:v.y+(c?y.y2:y.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:r.x1,y:r.y1},f={x:r.x2,y:r.y2},g=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:f.x+(u.x-f.x)*.72,y:f.y+(u.y-f.y)*.72},p={x:(d.x+f.x)/2+(g.x-(d.x+f.x)/2)*.85,y:(d.y+f.y)/2+(g.y-(d.y+f.y)/2)*.85};t.set(r.id,[d,g,p,f])}return t}function ai(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Pn(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let a=e.properties?.[t];if(a!=null&&a!=="")return String(a)}return e.id}var ul=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",Uf={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function $f(e,n){return e?n==="label"||n==="name"?e.label??e.name??"":n==="type"?e.type??"":n==="id"?e.id??"":n.startsWith("properties.")?e.properties?.[n.slice(11)]??"":e.properties?.[n]??e[n]??"":""}function dl(e,n){return ul?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,i)=>{let r=$f(n,i);return r==null?"":String(r)}).replace(/\s+/g," ").trim()}function Hf(e,n){return e?.templates?.[n]||null}function jf(e,n){return e?.edgeTemplates?.[n]||null}function Vf(e,n,t){if(ul||!e||!n)return!0;if(e.filterType&&n.type!==e.filterType)return!1;if(e.filterProperty){let a=String($f(n,e.filterProperty)??"").toLowerCase(),i=String(e.filterValue||"").toLowerCase();if(i&&!a.includes(i))return!1}return!(e.tagFilter&&!(e.tags?.[t]||[]).includes(e.tagFilter))}function qf(e,n,t){
let a={...e||{}},i=String(t||"").trim();if(!n||!i)return a;let r=new Set(a[n]||[]);return r.add(i),a[n]=[...r],a}function Kf(e=[]){if(ul)return[];let n=new Map;for(let t of e){let a=t?.type||"(none)";n.set(a,(n.get(a)||0)+1)}return[...n.entries()].sort((t,a)=>a[1]-t[1]||t[0].localeCompare(a[0]))}var ca=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Xf(e=[],n=[]){let t=new Set(n);return e.map(a=>({...a,selected:ca?!1:t.has(a.id)}))}function Yf({linkedView:e="",designerTree:n=!1}={}){let t=e==="tree"||n;return ca?{linked:t,designer:t}:{linked:t,designer:!1}}function Zf(e,n,t=[]){let a=e.get(n)||[];return ca?{alreadyShown:!1,children:t.length?[]:a}:t.includes(n)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function Jf(e=[],n=[]){if(ca)return[];let t=new Map(e.map(r=>[r.id,r])),a=new Map(e.map(r=>[r.id,[]]));for(let r of n){if(!t.has(r.source)||!t.has(r.target)||r.source===r.target)continue;let o=r.type||"";a.get(r.source).push({id:r.target,label:t.get(r.target).label,type:t.get(r.target).type,rel:o}),a.get(r.target).push({id:r.source,label:t.get(r.source).label,type:t.get(r.source).type,rel:o})}for(let r of a.values())r.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let i=new Map;for(let r of[...e].
sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))i.has(r.type)||i.set(r.type,[]),i.get(r.type).push({...r,children:a.get(r.id)});return[...i.entries()].map(([r,o])=>({type:r,nodes:o}))}function Qf(e=[],n=[]){let t=new Set(n),a=i=>ca?!1:t.has(i);return e.map(i=>({...i,nodes:i.nodes.map(r=>({...r,selected:a(r.id),children:(r.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function eg(e){if(!e||ca)return[];let n=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"label",value:e.label||""},...Object.entries(n).map(([t,a])=>({name:t,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var ua=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,hl=e=>Number.isFinite(e)&&e>=-90&&e<=90,fl=e=>Number.isFinite(e)&&e>=-180&&e<=180,S1=["lat","latitude","y_lat"],T1=["lon","lng","long","longitude","x_lon"];function tg(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,a=-1/0,i=-1/0,r=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=ua(o[0]),l=ua(o[1]);fl(s)&&hl(l)&&(n=Math.min(n,s),a=Math.max(a,s),t=Math.min(t,l),i=Math.max(i,l));return}o.forEach(r)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=tg(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),a=Math.max(a,s[2]),i=Math.max(i,s[3]))}else r(e.coordinates);return n===1/0?null:[n,t,a,i]}function gl(e){let n=e?.properties||{},t=NaN,a=NaN;for(let o of S1)if(n[o]!=null){t=ua(n[o]);break}for(let o of T1)if(n[o]!=null){a=ua(n[o]);break}if(hl(t)&&fl(a))return{lat:t,lon:a};let i=n.geometry??e?.geometry;if(typeof i=="string")try{i=JSON.parse(i)}catch{i=null}if(i&&i.type==="Point"&&
Array.isArray(i.coordinates)){let o=ua(i.coordinates[0]),s=ua(i.coordinates[1]);return hl(s)&&fl(o)?{lat:s,lon:o}:null}let r=tg(i);return r?{lat:(r[1]+r[3])/2,lon:(r[0]+r[2])/2,geometry:i}:null}function pl(e){let n=String(e??"").replace(/\s+/g," ").trim();return n?`Approximate location: ${n}`:""}var w_=5*1024*1024;var ag="External layers are disabled in settings",k1="UNTRUSTED external data",sn=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"P\
UBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","\
world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CISA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condi\
tion"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswa\
tch",label:"CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],I_=new Map(sn.map(e=>[e.id,e]));function _1(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function w1(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function E1(e){if(typeof e!="string"||!e.trim())return null;try{let n=new URL(e.trim());return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function ml(){return Object.fromEntries(sn.map(e=>[e.id,!1]))}function Qr(e,n){return n==null?(e||[]).slice():(e||[]).filter(t=>{let a=t?.time?Date.parse(t.time):NaN;return Number.isFinite(a)?a<=n:!0})}function ng(e){let n=Math.max(0,Math.round(e/1e3));if(n<60)return`${n} s`;let t=Math.round(n/60);return t<60?`${t} min`:`${Math.round(t/60)} h`}function ig({on:e=!1,enabled:n=!0,fetchedAt:t=null,ttlMs:a=0,stale:i=!1,error:r=null,now:o=Date.now()}={}){if(n===!1)return"disabled";if(!e)return"off";let s=typeof t=="number"?t:t?Date.parse(t):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return i||r||l>2*a?`stale ${ng(l)}`:`fresh ${ng(l)}`}function A1(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:E1(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?pl(e.matchedPlace):"",label:k1,actions:[],trust:"U\
NTRUSTED",origin:"external"}}function rg(e,n){return{card:A1(e),selection:n,actions:[]}}function og(e,{toggled:n={},timeCut:t=null}={}){let a=[];for(let i of sn){if(!(i.geometry==="none"||i.placeMatch===!0)||!n[i.id])continue;let o=Qr(e?.[i.id]?.items||[],t).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=pl(s.matchedPlace)),l});a.push({id:i.id,label:i.label,items:o})}return{sections:a,readOnly:!0,actions:[]}}function C1(e={}){return _1()||w1()?sn.map(n=>n.id):sn.filter(n=>e?.[n.id]===!0).map(n=>n.id)}async function sg({fetchImpl:e,toggled:n}={}){let t=C1(n);if(!t.length)return{fetched:!1,ids:t};let a=e||globalThis.fetch;for(let i of t)try{typeof a=="function"&&await a(`/api/explore/osint/${i}`,{method:"GET"})}catch{}return{fetched:!0,ids:t}}var R1={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var L1="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function yl(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var ln=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"\
StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"\
own"},...sn.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"\
ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],vl=new Map(ln.map(e=>[e.id,e]));function D1(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function M1(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function P1(e){return[e.label,...e.keywords||[],e.source||"",R1[e.group]||""].join(" ").toLowerCase()}function I1(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function ug(e){return{title:I1(e),search:P1(e),external:e.origin==="external",controlType:M1(e)}}function bl(e,n){if(e?.origin==="external"&&e.kind==="toggle")return n?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function dg(e,n,t={}){return ln.filter(a=>a.group===e&&D1(a,t)&&bl(a,n)).length}function hg(e,n={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?n.live?"live":null:e.origin!=="external"?null:ig({on:n.on===!0,enabled:n.enabled!==!1,fetchedAt:n.fetchedAt??null,ttlMs:n.ttlMs??e.refreshMs??0,stale:!!n.stale,error:n.error||null,now:n.now??Date.now()})}function xl({
entry:e,on:n,count:t,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:a?`${t} truncated`:String(t)}function fg(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function N1(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:ml()}}function eo(e,n){e.push(`map.layers: unknown layer ${n}`)}function lg(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let a=[];for(let i of t){if(typeof i!="string"){eo(n,String(i));continue}let r=i.trim();if(!r)continue;let o=r.indexOf("="),s=(o===-1?r:r.slice(0,o)).trim(),l=o===-1?null:r.slice(o+1).trim(),c=vl.get(s);if(!c||c.kind==="note"||c.kind==="action"){eo(n,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){eo(n,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):eo(n,s)}return a}function cg(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=ml(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let a=t.indexOf("="),i=a===-1?t:t.slice(0,a),r=a===-1?null:t.slice(a+1);i==="sg.points"?e.points=!0:i==="sg.links"?e.links=!0:i==="sg.cluster"?e.cluster=!0:i==="sg.heat"?e.heat=!0:i==="ref.ports"?e.ports=!0:i==="sg.grid"&&r?e.grid=
{...e.grid,kind:r}:i==="ref.basemap"&&r?e.basemap=r:Object.prototype.hasOwnProperty.call(e.osint,i)&&(e.osint[i]=!0)}return e}function gg(e){let n=[];e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports");for(let t of sn)e.osint?.[t.id]&&n.push(t.id);return n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function pg(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:gg(e).split(",").filter(Boolean)};return yl()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function Sl(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function Tl({saved:e=null,url:n={},
webgl:t=!0,warnings:a=[]}={}){let i=N1(),r="flat";if(e&&typeof e=="object"){let o=lg(e.layers,a);if(o&&cg(i,o),"points"in e&&(i.points=e.points!==!1),"links"in e&&(i.links=e.links!==!1),"cluster"in e&&(i.cluster=e.cluster===!0),"heat"in e&&(i.heat=e.heat===!0),"ports"in e&&(i.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:i.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:i.grid.resolution;i.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(i.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?r=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=i.grid.resolution,s=lg(n.layers,a)||[];cg(i,s),i.grid={...i.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?r=n.proj:a.push(`proj ${n.proj} ignored`)),r==="globe"&&t===!1&&(r="flat",a.push("proj=globe ignored because WebGL is unavai\
lable")),yl()&&(r="flat"),i.projection=r,{...i,projection:r,warnings:a}}function mg(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",gg(n)),yl()?t.searchParams.delete("proj"):t.searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function yg({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:L1,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function vg(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var F1=[];async function bg({fetchImpl:e,toggled:n}={}){let t=await sg({fetchImpl:e,toggled:n});if(t.fetched)for(let a of t.ids)F1.push(`/api/explore/osint/${a}`);return t}var kl=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),z1="Article",_l=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),G1="MENTIONS",G_=Object.freeze([...kl,z1]),O_=Object.freeze([..._l,G1]),ii=10;var B_=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),W_=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var U_=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var O1=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,ri="__custom__";function si(e){return!e||e.kind==="embed"?!0:O1.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ce(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function xg(e){let n=e?.activeName||e?.defaults?.chat,t=e?.view?.groups||[];for(let a of t){let i=(a.models||[]).find(r=>r.name===n);if(i)return i}return(e?.models||[]).find(a=>a.name===n)||e?.view?.active||null}function Sg(e,n){let t=n?.view?.groups||[],a=n?.activeName||n?.defaults?.chat||"",i=ce("option","Choose a model");i.value="",e.append(i);for(let r of t){let o=document.createElement("optgroup");o.label=r.label||r.id;for(let s of r.models||[]){if(si(s))continue;let l=ce("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function Tg(e){let n=e?.locality==="remote";return ce("span",n?"Remote":"Local",`model-pill ${n?"remote":"local"}`)}function kg(e,n){let t=ce("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-la\
bel","Allow sending cached article text to this remote model"),a.onchange=()=>n.onExport?.(a.checked===!0),t.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),t}function to(e,n,t={}){e.replaceChildren();let a=ce("div",null,"model-strip");a.append(ce("span","Model","muted"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),Sg(i,n),i.onchange=()=>t.onSelect?.(i.value);let r=xg(n),o=ce("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>t.onOpen?.(),a.append(i,Tg(r),o),e.append(a),r?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(kg(n,t)))}function B1(e,n,t){let a=e.value;e.replaceChildren();let i=[];for(let r of n||[]){if(r.tier!==t)continue;let o=ce("option",r.label);o.value=r.id,e.append(o),i.push(r.id)}e.value=i.includes(a)?a:i[0]||""}function oi(e,n){e.hidden=n!==!0,e.disabled=n!==!0}function W1(e){return!e||e.tier==="local"||e.customURL||
!(e.models||[]).length}function U1(e,n){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let t=n||e.keyRef||"";return e.keyEnv&&t===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment or the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function wl(e,n,t={}){e.replaceChildren();let a=xg(n);e.append(ce("p","Choose your own LLM","muted"));let i=ce("div",null,"model-row");i.append(ce("span","Model"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),Sg(r,n),r.onchange=()=>t.onSelect?.(r.value);let o=ce("button","Settings");o.type="button",o.setAttribute("aria-expanded",n?.settingsOpen?"true":"false"),o.onclick=()=>t.onToggleSettings?.(),
i.append(r,Tg(a),o),e.append(i),a&&e.append(ce("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(kg(n,t)));let s=n?.ollamaLocal;s&&!s.reachable&&e.append(ce("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ce("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!si(C));if(l.length){e.append(ce("p","Installed on this computer","model-group"));for(let C of l){let P=ce("div",null,"model-installed");P.append(ce("span",C.label||`Ollama / ${C.name}`));let A=ce("button","Use installed model");A.type="button",A.onclick=()=>t.onUseInstalled?.(C.name),P.append(document.createTextNode(" "),A),e.append(P)}}let c=ce("div",null,"model-settings");c.hidden=!n?.settingsOpen,c.append(ce("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria-label","Back\
up models");let d=n?.backupPolicy||"ask-first";for(let C of n?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let P=ce("option",C.label);P.value=C.id,C.id===d&&(P.selected=!0),u.append(P)}u.onchange=()=>t.onBackup?.(u.value),c.append(u),c.append(ce("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(n?.backupModels)?n.backupModels:[],g=document.createElement("select");g.multiple=!0,g.size=4,g.setAttribute("aria-label","Backup model list");for(let C of n?.models||[]){if(si(C)||C.kind&&C.kind!=="chat")continue;let P=ce("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?"Remote":"Local"}`);P.value=C.name,P.selected=f.includes(C.name),g.append(P)}g.onchange=()=>t.onBackupModels?.([...g.selectedOptions].map(C=>C.value)),c.append(g),c.append(ce("p","Connect model","model-group"));let p=document.
createElement("select");p.setAttribute("aria-label","Model tier");for(let[C,P]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let A=ce("option",P);A.value=C,p.append(A)}let v=document.createElement("select");v.setAttribute("aria-label","Provider");let y=document.createElement("select");y.setAttribute("aria-label","Model choice");let m=document.createElement("input");m.type="text",m.placeholder="model id",m.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="http://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let T=ce("p","","muted"),S="",k=C=>{if(y.replaceChildren(),W1(C)){oi(y,!1),oi(m,!0),m.value="",m.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let D of C.models){if(si(D))continue;let R=ce(
"option",D.label||D.id);R.value=D.id,y.append(R)}let P=ce("option","Custom model id\u2026");P.value=ri,y.append(P);let A=C.models.find(D=>!si(D));y.value=A?.id||ri,oi(y,!0),oi(m,y.value===ri),m.value=""},E=()=>{B1(v,n?.presets,p.value);let C=(n?.presets||[]).find(D=>D.id===v.value)||null,P=(C?.id||"")!==S;S=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),P&&k(C);let A=U1(C,x.value.trim());T.textContent=A.text,T.className=A.className};p.onchange=()=>{x.value="",E()},v.onchange=()=>{x.value="",E()},y.onchange=()=>{let C=y.value===ri;oi(m,C),C&&(m.value="",m.placeholder="model id")},x.oninput=()=>E(),E();let w=ce("button","Save connection");w.type="button",w.onclick=()=>{let C=(n?.presets||[]).find(D=>D.id===v.value),P=!y.disabled&&y.value===ri,A=y.disabled||y.hidden||P;t.onConnect?.({preset:v.value,model:A?m.value.trim():y.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:p.value})},c.append(
p,v,y,m,b,x,T,w);let _=ce("button","Test");_.type="button",_.onclick=()=>t.onTest?.(a?.name),c.append(document.createTextNode(" "),_),e.append(c)}function ue(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function $1(e,n){return`${e}	${n}`}function Al(e){return[...e].slice(0,ii).map(n=>{let[t,a]=n.split("	");return{layerId:t,itemId:a}})}function _g(e,{sections:n,picked:t,onToggle:a,onOpen:i,onExtract:r,model:o}){e.replaceChildren();let s=ue("div",null,"osint-extract-bar"),l=t.size,c=ue("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>ii,c.onclick=()=>r(Al(t)),s.append(c),o){let u=ue("div",null,"osint-model-slot");to(u,o.state,o.handlers),s.append(u)}l>ii&&s.append(ue("span",`Select at most ${ii}`,"muted")),e.append(s);for(let u of n){e.append(ue("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let g of f){let p=document.createElement("li"),v=$1(u.id,g.itemId),y=document.createElement("input");y.type="checkbox",y.checked=t.has(v),y.setAttribute("aria-label",`Select ${g.title||g.itemId}`),y.onchange=
()=>a(v,y.checked),p.append(y,document.createTextNode(" "));let m=ue("button",g.title||g.itemId,"osint-title");if(m.type="button",m.onclick=()=>i(g.full||g),p.append(m),g.locationLabel&&p.append(document.createTextNode(" "),ue("span",g.locationLabel,"osint-approximate")),g.link){let b=document.createElement("a");b.href=g.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=g.link,p.append(document.createTextNode(" "),b)}d.append(p)}u.items.length>f.length&&d.append(ue("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function El(e,n,t){let a=ue("label",null,"osint-field");a.append(ue("span",e));let i=document.createElement("input");return i.type="text",i.value=n||"",i.oninput=()=>t(i.value),a.append(i),a}function H1(e,n,t){let a=ue("label",null,"osint-field");a.append(ue("span","Type"));let i=document.createElement("select"),r=e==="entity"?kl:_l;for(let o of r){let s=ue("option",o);s.value=o,o===n&&(s.selected=!0),i.append(s)}if(n&&!r.includes(n)){let o=ue("opt\
ion",n);o.value=n,o.selected=!0,i.append(o)}return i.onchange=()=>t(i.value),a.append(i),a}function j1(e,n){let t=ue("article",null,"osint-extract-row");t.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(t.append(ue("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.itemId||""}`,"muted")),t.append(H1(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(t.append(El("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){t.append(ue("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(ue("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=ue("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},t.append(l)}}else t.append(El("From",e.from,l=>{a.from=l})),t.append(
El("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&t.append(ue("p","Cross-article link","muted"));let i=ue("p",null,"osint-evidence");i.append(ue("span","Evidence: "),document.createTextNode(e.evidence?.quote||"")),t.append(i),e.url&&t.append(ue("p",e.url,"muted"));let r=ue("div",null,"row"),o=ue("button","Reject");o.type="button",o.onclick=()=>n({decision:"reject",id:e.id});let s=ue("button","Accept");return s.type="button",s.onclick=()=>n({decision:"accept",id:e.id,patch:a}),r.append(o,s),t.append(r),t}function wg(e,n,t){e.replaceChildren();let a=n?.pending||[];if(e.append(ue("h3","Article extraction")),e.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(ue("p","No staged candidates.","muted"));return}let i=a.filter(c=>c.kind==="entity"),r=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(ue("h4",c));for(let d of u)e.append(j1(d,t))}};s("Entities",i),s("Relationships",r),s("Cross-article rela\
tionships",o);let l=ue("button","Accept all staged");l.type="button",l.onclick=()=>t({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var V1=new Set(["high","critical","warn","error"]),Eg=[],Ag=null;function Cl(e){Eg=(Array.isArray(e)?e:[]).map(n=>({cell:n?.cell,distinctTypes:n?.distinctTypes,severity:n?.priority||n?.severity,layers:Array.isArray(n?.layerIds)?n.layerIds:n?.layers,includesExternalData:n?.includesExternalData===!0,externalLabel:n?.externalLabel||null,trust:n?.trust||null})).filter(n=>typeof n.cell=="string"&&n.cell),clearTimeout(Ag),Ag=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:Eg})}).catch(()=>{})},1e3)}function Re(e,n,t){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function q1(e){let n=V1.has(e)?e:"";return Re("span",`alert-pill${n?` ${n}`:""}`,e||"alert")}function Cg({$:e,toast:n,ensureMap:t,setMapMode:a,mapView:i,send:r}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!r)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-no\
te"),f=e("#alerts-health-summary"),g=e("#alert-rule-form"),p=[],v=[],y="Flow health has not been reported yet.",m=A=>String(A||"").split(",").map(D=>D.trim()).filter(Boolean);function b(A){if(!f)return;let D=p.filter(I=>I.type==="flow-health"&&!I.acked),R=D.slice(0,3).map(I=>`${I.severity||"alert"} ${I.check||I.condition||""}`.trim());f.textContent=`${y} ${D.length} unread flow-health alert${D.length===1?"":"s"}${R.length?`: ${R.join(", ")}`:""}.${A?` ${A}`:""}`}function x(){let A=p.filter(D=>!D.acked).length;l&&(l.textContent=String(A)),o.setAttribute("aria-label",`${A} unread alerts`)}function T(){if(x(),b(),!!c){if(c.replaceChildren(),!p.length){c.append(Re("p","muted small","No alerts yet."));return}for(let A of p){let D=Re("article","alert-row"),R=Re("p","alert-actions");R.append(q1(A.severity)),R.append(Re("strong","",A.ruleName||"Alert")),A.acked&&R.append(Re("span","muted small","Acknowledged")),D.append(R),A.type==="h3-convergence"?(D.append(Re("p","",`H3 ${A.cell||""}`)),A.externalLabel&&
D.append(Re("p","alert-untrusted",A.externalLabel)),A.trust&&D.append(Re("p","alert-untrusted",A.trust))):(D.append(Re("p","",[A.flowName||"flow",A.check||A.condition,A.transition].filter(Boolean).join(" \xB7 "))),A.detail&&D.append(Re("p","muted small",A.detail)));let I=Re("p","alert-actions");if(A.type==="h3-convergence"&&A.lat!=null&&A.lon!=null){let O=Re("button","","Show on map");O.type="button",O.onclick=()=>k(A),I.append(O)}if(!A.acked&&A.id){let O=Re("button","","Acknowledge");O.type="button",O.onclick=()=>w(A.id),I.append(O)}D.append(I),c.append(D)}}}function S(){if(u){if(u.replaceChildren(),!v.length){u.append(Re("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let A of v){let D=Re("article","alert-row");D.append(Re("p","",`${A.name} \xB7 ${A.type} \xB7 ${A.enabled===!1?"off":"on"}`)),A.webhookUrl&&D.append(Re("p","muted small",A.webhookUrl));let R=Re("p","alert-actions"),I=Re("button","",A.enabled===!1?"Enable":"Disable");I.type=
"button",I.onclick=()=>_(A);let O=Re("button","","Delete");O.type="button",O.onclick=()=>C(A.id),R.append(I,O),D.append(R),u.append(D)}}}async function k(A){try{await a("map"),await t(),i()?.setCamera({center:[Number(A.lon),Number(A.lat)],zoom:5},!0),n(A.cell?`Showing ${A.cell}`:"Showing alert")}catch(D){n(D.message)}}async function E(){try{let A=await r("/api/alerts","GET");p=Array.isArray(A?.alerts)?A.alerts:[]}catch(A){p=[],b(A.message)}try{let A=await r("/api/alerts/rules","GET");v=Array.isArray(A?.rules)?A.rules:[],d&&(d.textContent=""),g&&(g.hidden=!1)}catch(A){v=[],d&&(d.textContent=A.message||"Alert rules are not available."),g&&(g.hidden=!0)}T(),S()}async function w(A){try{await r(`/api/alerts/${encodeURIComponent(A)}/ack`,"POST",{}),await E()}catch(D){n(D.message)}}async function _(A){try{await r(`/api/alerts/rules/${encodeURIComponent(A.id)}`,"POST",{enabled:A.enabled===!1}),await E()}catch(D){n(D.message)}}async function C(A){try{await r(`/api/alerts/rules/${encodeURIComponent(
A)}`,"DELETE"),await E()}catch(D){n(D.message)}}o.onclick=()=>{s.showModal?.(),E()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),g?.addEventListener("submit",async A=>{A.preventDefault();let D=e("#alert-type")?.value||"h3-convergence",R=e("#alert-bbox")?.value||"",I=R.trim()?R.split(",").map(N=>Number(N.trim())):null,O={name:e("#alert-name")?.value||"",type:D,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};D==="h3-convergence"?(O.minSeverity=e("#alert-severity")?.value||"high",O.minDistinctTypes=Number(e("#alert-types")?.value||3),O.layers=m(e("#alert-layers")?.value),I&&(O.bbox=I)):(O.flowName=e("#alert-flow")?.value||"",O.on=[...g.querySelectorAll('input[name="alert-on"]:checked')].map(N=>N.value));try{await r("/api/alerts/rules","POST",O),g.reset(),n("Alert rule saved"),await E()}catch(N){n(N.message)}});let P=new EventSource("/api/events");P.addEventListener("alert",()=>{E()}),P.addEventListener("state",A=>{try{let D=JSON.
parse(A.data),R=D?.health?.status||"unknown";y=`Flow ${D?.name||"current"} health ${R}.`,Array.isArray(D?.alerts?.recent)&&(p=D.alerts.recent),T()}catch{}}),E()}var oo={};xm(oo,{CATEGORICAL:()=>da,SHORTCUTS:()=>Ng,applySelection:()=>ha,bulk:()=>Ae,clearEncodings:()=>Fl,closeMenu:()=>io,collapseBy:()=>ao,detailsExtra:()=>Bl,edgeMenu:()=>Ul,encodeEdge:()=>Gl,encodeNode:()=>zl,expandStream:()=>Qe,findPaths:()=>Nn,installCoreLoop:()=>Pl,isolatePaths:()=>ci,mapTo:()=>Nl,nodeMenu:()=>Wl,nodesInPolygon:()=>Bg,onVisibilityChanged:()=>Ol,pointInPolygon:()=>Og,rampColor:()=>Ml,renderEncLegend:()=>ui,runAlgo:()=>Rt,scopePayload:()=>Ll,setTool:()=>un,showPath:()=>Il,stageMenu:()=>$l,updateBulkbar:()=>fa,updateScopeBadge:()=>li});var B=null,Y=e=>document.querySelector(e),be=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),cn=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),da=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],Pg="#7d8590",Ig="#4a505c",no=[[68,1,84],[59,82,139],[33,145,140],
[94,201,98],[253,231,37]];function Ml(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(no.length-1),t=Math.min(no.length-2,Math.floor(n)),a=n-t,i=no[t].map((r,o)=>Math.round(r+(no[t+1][o]-r)*a));return`rgb(${i[0]},${i[1]},${i[2]})`}var Ng=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["\
?","Show this list"]],In=()=>window.__explore?.scale;function Pl(e){B=e;let{S:n}=B;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null},Q1(),eS(),Z1(),J1()}var Fg=[],Rl=!1;function Rg(){Rl=!1;let e=Fg.splice(0);e.length&&B.addItems(e)}async function Qe(e,{hops:n=1,linkTypes:t=null,direction:a="both",maxNodes:i=Number(Y("#expand-limit")?.value)||500,chunkSize:r=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=B;if(!e.length)return null;for(let v of e)for(let y of[...l.collapsed.keys()])(y===v||y.startsWith(v+"|")&&(!t||t.some(m=>y===`${v}|${m}`)))&&l.collapsed.delete(y);if(B.applyVisibility(),n>=2&&!s&&In()&&!await In().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:i},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let u=null;In()&&B.api("/api/explore\
/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:i}).then(v=>{u=v.estNodes}).catch(()=>{});let d=()=>In()?.progress("expand",u?Math.min(.99,p.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),g=c.order<=5e3?c.nodes():e.filter(v=>c.hasNode(v));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let v=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:a,maxNodes:i,chunkSize:r,exclude:g,slowMs:o})});if(!v.ok)throw new Error((await v.json().catch(()=>({}))).error||v.statusText);let y=new TextDecoder,m="",b=c.order;for await(let x of v.body){m+=y.decode(x,{stream:!0});let T;for(;(T=m.indexOf(`
`))>=0;){let S=m.slice(0,T);if(m=m.slice(T+1),!S.trim())continue;let k=JSON.parse(S);if(k.type==="chunk")p.chunks++,p.nodes+=k.nodes.length,p.links+=k.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),Fg.push(...k.nodes,...k.links),Rl||(Rl=!0,requestAnimationFrame(Rg)),Lg(p);else if(k.type==="end")p.truncated=k.stats.truncated,p.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return Rg(),p.ms=performance.now()-f,p.newNodes=c.order-b,l.core.last=p,Lg(p),s||B.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${i}; raise "Expand limit")`:""}`),p}catch(v){return B.toast("Expand failed: "+v.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,li(),In()?.progress("expand",!1)}}function Lg(e){B.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=
null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function li(){let{S:e,graph:n}=B,t=Y("#scope-badge");if(!t)return;let a=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function ao(e,n=null){let{S:t,graph:a}=B,i=B.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([r,o])=>[r,new Set(o)]))});for(let r of e){if(!a.hasNode(r))continue;let o=new Set;a.forEachEdge(r,(s,l,c,u)=>{if(n&&l.item.type!==n)return;let d=c===r?u:c;d!==r&&!t.pinned.has(d)&&!t.selected.has(d)&&!e.includes(d)&&!i.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,g)=>{if(c)return;let p=f===l?g:f;if(p===r){n&&d.item.type!==n&&(c=!0);return}p===l||o.has(p)||i.getNodeState(p).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}t.collapsed.set(
n?`${r}|${n}`:r,o)}B.applyVisibility()}async function Nn(e,n,{maxHops:t=Number(Y("#paths-hops")?.value)||4,mode:a=Y("#paths-mode")?.value||"all",directed:i=!!Y("#path-directed")?.checked,maxPaths:r=50}={}){let{S:o}=B;if(!e||!n){let l=[...o.selected];if(l.length!==2)return B.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=l}let s=await B.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:n,maxHops:t,mode:a,directed:i,maxPaths:r});return o.core.paths=s.found?{...s,from:e,to:n,idx:-1}:null,s.found?(B.addItems(s.items),Il(-1),B.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${r}`:""}`),Y("#paths-isolate")?.checked&&ci(!0),s):(o.pathIds=null,zg(),B.applyHighlight(),B.toast(s.message||"No path"),s)}function Il(e){let{S:n}=B,t=n.core.paths;if(!t)return;t.idx=e;let a=e<0?t.paths:[t.paths[e]],i=[...new Set(a.flatMap(o=>o.nodeIds))],r=[...new Set(a.flatMap(
o=>o.linkIds))];n.pathIds={nodeIds:i,linkIds:r},n.selected.clear(),n.core.isolate&&ci(!0),B.applyHighlight(),zg()}function ci(e){let{S:n}=B,t=n.core.paths;if(e&&t){let a=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(a.flatMap(i=>i.nodeIds)),n.core.isolateLinks=new Set(a.flatMap(i=>i.linkIds))}else n.core.isolate=null,n.core.isolateLinks=null;Y("#paths-isolate")&&(Y("#paths-isolate").checked=!!n.core.isolate),B.applyVisibility()}function zg(){let e=Y("#paths-list");if(!e)return;let n=B.S.core.paths;if(!n){e.innerHTML="";return}let t=a=>be(B.graph.hasNode(a)?B.label(a):a);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((a,i)=>`<div class="path-item ${n.idx===i?"on":""}" data-i="${i}"><b>${a.hops}</b> ${a.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}var K1={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],
louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],eigenvector:[["directed",!1]],closeness:[["directed",!1]]};function Dg(){let e=Y("#algo").value,n=K1[e]||[];if(Y("#algo-params").innerHTML=n.map(([t,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${a?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${be(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...B.S.selected],a=Y('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&t[0]&&(a.value=t[0]);let i=Y('#algo-params [data-p="target"]');i&&t[1]&&(i.value=t[1])}}function X1(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function Ll(e){let{S:n,graph:t}=B,a=B.renderer();
return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(i=>!a.getNodeState(i).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function Rt(e=Y("#algo").value,{params:n=X1(),scopeKind:t=Y("#algo-scope").value,channels:a=null,ask:i=!1}={}){let{S:r}=B;if(i&&In()&&!await In().confirmCost({op:"algo",algo:e,params:n,scope:Ll(t)},e))return null;r.core.pending++,document.body.dataset.algoBusy="1";try{let o=Ll(t),s=performance.now(),l=await B.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},r.core.result=l,r.core.runs++,Y1(l);for(let c of a||[])Nl(c,l);return l}catch(o){return B.toast(`${e} failed: ${o.message}`),null}finally{--r.core.pending===0&&delete document.body.dataset.algoBusy}}function Y1(e){
let n=Y("#algo-result");if(!n)return;let t=`<p class="small"><b>${be(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${be(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",i=(e.top||[]).slice(0,8).map(r=>`<div class="top-item" data-id="${be(r.id)}"><span>${be(B.graph.hasNode(r.id)?B.label(r.id):r.id)}</span><span class="muted">${cn(r.value)}</span></div>`).join("");n.innerHTML=t+a+i}function Nl(e,n=B.S.core.result){let{S:t}=B;if(!n)return B.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return B.toast("This result is per link: map it to edge width");let a=new Map(
Object.entries(n.values)),i=1/0,r=-1/0;for(let s of a.values())s<i&&(i=s),s>r&&(r=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:a,min:i,max:r,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=Gg(n.request.scopeKind),e==="edge"?B.graph.forEachEdge(B.restyleEdge):B.graph.forEachNode(B.restyleNode),B.renderer()?.refresh(),ui(),document.body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Fl(){let{S:e}=B;e.enc={size:null,color:null,edge:null},B.restyleAll(),ui(),delete document.body.dataset.enc}var Dl=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function zl(e){let{S:n,graph:t}=B;if(!n.enc||!n.enc.size&&!n.enc.color)return;let a=t.getNodeAttributes(e),i={};if(n.enc.size){let r=n.enc.size,o=r.values.get(e);i.size=o==null?3:r.kind==="categorical"?4+14*Math.sqrt((r.sizes.get(
o)||1)/r.maxSize):4+16*Math.sqrt(Dl(r,o)),i.encSize=o??null}if(n.enc.color){let r=n.enc.color,o=r.values.get(e),s=o==null?Ig:r.kind==="categorical"?o<da.length?da[o]:Pg:Ml(Dl(r,o));i.color=s,i.encColor=s,a.symbol,i.borderColor=s}t.mergeNodeAttributes(e,i)}function Gl(e){let{S:n,graph:t}=B,a=n.enc?.edge;if(!a)return;let i;if(a.level==="link")i=a.values.get(e);else{let[r,o]=t.extremities(e),s=a.values.get(r),l=a.values.get(o);i=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:i==null?.4:.6+6*(a.kind==="categorical"?1:Dl(a,i)),encWeight:i??null})}function ui(){let{S:e}=B,n=Y("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let i=[...a.sizes].sort((s,l)=>s[0]-l[0]),r=i.slice(0,da.length),o=i.slice(da.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour = ${be(a.algo)} (${i.length} groups)</div>`+r.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${da[s]}"></span>#${s}<span class="m\
uted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${Pg}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${be(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Ml).join(",")})"></div><div class="enc-row small"><span>${cn(a.min)}</span><span>${cn(a.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${Ig}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;t.push(`<div class="enc-h">Size = ${be(a.algo)}</div><div class="enc-row small"><span>\u25CF ${cn(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${cn(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${be(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div \
class="enc-row small"><span>${cn(a.min)}</span><span>${cn(a.max)}</span></div>`)}n.innerHTML=t.join(""),n.hidden=!t.length}function Gg(e){let{S:n,graph:t}=B;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let a=B.renderer(),i=0,r=0;return t.forEachNode(o=>{if(!a.getNodeState(o).isHidden){r++;for(let s=0;s<o.length;s++)i=i*31+o.charCodeAt(s)|0}}),`${r}:${i}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function Ol(){let{S:e}=B;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&Gg(a.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let t=new Map;for(let[a,i]of n){let r=JSON.stringify(i.request);t.has(r)||t.set(r,{req:i.request,chs:[]}),t.get(r).chs.push(a)}for(let{req:a,chs:i}of t.values())await Rt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:i});B.toast("Re-ran ana\
lysis for the new filter")},250))}function Bl(e){let{S:n}=B,t=[];for(let[a,i]of Object.entries(n.enc||{}))if(i&&i.level==="node"){let r=i.values.get(e);t.push(`<tr><th>${be(i.algo)} (${a})</th><td>${r==null?'<span class="muted">not in scope</span>':cn(r)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function Og(e,n,t){if(B?.S.core.config?.uiWrong){let i=t.map(r=>r[0]);return e>=Math.min(...i)&&e<=Math.max(...i)}let a=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,s]=t[i],[l,c]=t[r];s>n!=c>n&&e<(l-o)*(n-s)/(c-s)+o&&(a=!a)}return a}function Bg(e){let{graph:n}=B,t=B.renderer(),a=[];return n.forEachNode(i=>{if(t.getNodeState(i).isHidden)return;let r=t.getNodeDisplayData(i);if(!r)return;let o=t.framedGraphToViewport({x:r.x,y:r.y});Og(o.x,o.y,e)&&a.push(i)}),a}function ha(e,n="replace"){let{S:t}=B;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(a=>t.selected.add(a)):e.forEach(a=>t.selected.delete(a)),t.pathIds=null,B.applyHighlight(),fa()}function un(e){
let{S:n}=B;n.core.tool=n.core.tool===e?null:e;let t=Y("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===n.core.tool);if(n.core.tool){let a=Y("#canvas").getBoundingClientRect();t.width=a.width,t.height=a.height}}function Z1(){let e=Y("#lasso-layer"),n=e.getContext("2d"),t=null,a="replace";e.addEventListener("pointerdown",i=>{i.preventDefault(),e.setPointerCapture(i.pointerId);let r=e.getBoundingClientRect();t=[[i.clientX-r.left,i.clientY-r.top]],a=i.altKey?"remove":i.shiftKey?"add":"replace"}),e.addEventListener("pointermove",i=>{if(!t)return;let r=e.getBoundingClientRect(),o=[i.clientX-r.left,i.clientY-r.top];B.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=B.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),(B.S.core.tool==="box"?Mg(t[0],t[1]):t).forEach(
([l,c],u)=>u?n.lineTo(l,c):n.moveTo(l,c)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{if(!t)return;let i=B.S.core.tool==="box"?Mg(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),i.length>=3){let r=Bg(i);ha(r,a),B.toast(`${a==="remove"?"Removed":"Selected"} ${r.length} node${r.length===1?"":"s"}`)}un(null)})}var Mg=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],Ae={hide(e=[...B.S.selected]){let{S:n}=B;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),B.applyVisibility(),B.applyHighlight(),fa(),B.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=B,n=e.manualHidden.size;e.manualHidden.clear(),B.applyVisibility(),B.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...B.S.selected],n=null){let{S:t}=B,a=n??!e.every(i=>t.pinned.has(i));e.forEach(i=>B.pin(i,a)),B.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...B.S.selected]){
let{S:n}=B;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},B.applyVisibility(),B.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=B;e.neighborhood=null,ci(!1),B.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=B,t=B.renderer(),a=new Set;for(let i of e.selected)n.hasNode(i)&&n.forEachNeighbor(i,r=>{t.getNodeState(r).isHidden||a.add(r)});ha([...a],"add")},async analyze(e=[...B.S.selected]){if(e.length)return Y("#algo-scope").value="selection",Rt(Y("#algo").value,{scopeKind:"selection",channels:[Y("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[...B.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=B.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let a=await B.api("/api/ex\
plore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await B.refreshViews?.(),B.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...B.S.selected]){if(!e.length)return;let n=Number(Y("#q-hops").value)||1,t=Y("#q-dir").value,a=[...Y("#q-types").selectedOptions].map(i=>i.value);return Qe(e,{hops:n,direction:t,linkTypes:a.length?a:null})}};function fa(){let{S:e}=B,n=Y("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>B.graph.hasNode(o)).length;n.hidden=t===0,Y("#bulk-count").textContent=`${t} selected`,Y("#bulk-paths").hidden=t!==2;let a=new Set;B.graph.forEachEdge((o,s)=>a.add(s.item.type));let i=[...Y("#q-types").selectedOptions].map(o=>o.value),r=[...a].sort().join("");Y("#q-types").dataset.types!==r&&(Y("#q-types").dataset.types=r,Y("#q-types").innerHTML=[...a].sort().map(o=>`<option ${i.includes(o)?"selected":""}>${be(o)}</option>`).join(""))}function J1(){document.addEventListener("pointerdown",e=>{B.S.core.menu&&!e.target.
closest("#ctx-menu")&&io()},!0),Y("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),Y("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=B.S.core.menu?.acts[n.dataset.act];io(),t?.()})}function io(){let e=Y("#ctx-menu");e.hidden=!0,B.S.core.menu=null}function ro(e,n,t,a){let i=Y("#ctx-menu"),r={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${be(d.head)}</div>`;let f=`a${o++}`;return r[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${be(d.key||"")}">${be(d.label)}${d.hint?`<span class="muted">${be(d.hint)}</span>`:""}</div>`}).join("");i.innerHTML=`<div class="mt">${be(t)}</div>${s}`,i.hidden=!1;let l=Y("main").getBoundingClientRect(),c=i.offsetWidth,u=i.offsetHeight;return i.style.left=`${Math.min(e,l.width-c-4)}px`,i.style.top=`${Math.min(n,l.height-u-4)}px`,B.S.core.menu={acts:r,items:a},i}async function Wl(e,n,t){let{S:a}=B;a.selected.has(
e)||(a.selected=new Set([e]),a.pathIds=null,B.applyHighlight(),fa());let i=[...a.selected],r=i.length>1,o=[{label:r?`Expand ${i.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>Qe(i,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>Qe(i,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>ao(i)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ae.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ae.pin(i)},{label:"Hide",key:"hide",hint:"H",run:()=>Ae.hide(i)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ae.isolate(i)},...i.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>Nn(i[0],i[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Rt("shortest_path",{params:{source:e},scopeKind:Y("#algo-scope").value==="selection"?"all":Y("#algo-scope").value,channels:[
"color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await Rt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await Qe([e,...c].slice(0,21),{hops:0,quiet:!0}),ha(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ae.saveAsView()}],s=ro(n,t,r?`${i.length} nodes`:B.label(e),o);try{let l=await B.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>Qe(i,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>ao(i,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),ro(parseFloat(s.style.left),parseFloat(s.style.top),r?`${i.length} nodes`:B.label(e),o)}catch{}}
function Ul(e,n,t){let{graph:a,S:i}=B,r=a.getEdgeAttributes(e),[o,s]=a.extremities(e);ro(n,t,`${r.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>ha([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ae.isolate([o,s])},{label:`Hide all ${r.item.type} links`,key:"hidetype",run:()=>{i.hiddenEdgeTypes.add(r.item.type),B.applyVisibility()}},{label:`Expand ends over ${r.item.type}`,key:"expandtype",run:()=>Qe([o,s],{hops:1,linkTypes:[r.item.type]})},{label:"Show properties",key:"props",run:()=>{Y("#details").innerHTML=`<h3>${be(r.item.type)}</h3><p class="muted">${be(e)}<br>${be(o)} \u2192 ${be(s)}</p><table>${Object.entries(r.item.properties||{}).map(([l,c])=>`<tr><th>${be(l)}</th><td>${be(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function $l(e,n){let{S:t}=B;ro(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>B.fitCamera(B.graph.filterNodes(a=>!B.renderer().getNodeState(a).isHidden))},{label:"Select all visibl\
e",key:"selectall",hint:"Ctrl+A",run:()=>B.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>un("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>un("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>Ae.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>Ae.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge,run:()=>Fl()},{label:"Relayout",key:"relayout",run:()=>B.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>Y("#help-dialog").showModal()}])}function Q1(){let e=B.S.core.config?.algorithms;Y("#algo").innerHTML=Object.entries(e||{}).map(([t,a])=>`<option value="${t}" data-kind="${a.kind}" data-level="${a.level}">${be(a.title.split(" (")[0])}</option>`).join("")||Y("#algo").innerHTML,Y("#algo").onchange=Dg,Dg(),Y("#algo-run").onclick=()=>Rt(void 0,
{ask:!0});for(let t of["size","color","edge"])Y(`#algo-map-${t}`).onclick=async()=>{(!B.S.core.result||B.S.core.result.algo!==Y("#algo").value||B.S.core.result.scopeKind!==Y("#algo-scope").value)&&await Rt(),Nl(t)};Y("#algo-clear").onclick=Fl,Y("#algo-auto").onchange=t=>{B.S.core.auto=t.target.checked},Y("#algo-result").onclick=t=>{let a=t.target.closest("[data-id]");a&&B.graph.hasNode(a.dataset.id)&&(B.select(a.dataset.id),B.focusNode(a.dataset.id))},Y("#enc-legend").onclick=t=>{let a=t.target.closest("[data-cat]");if(!a||!B.S.enc.color)return;let i=Number(a.dataset.cat);ha([...B.S.enc.color.values].filter(([r,o])=>o===i&&B.graph.hasNode(r)).map(([r])=>r),t.shiftKey?"add":"replace")},Y("#paths-find").onclick=()=>Nn(),Y("#paths-isolate").onchange=t=>ci(t.target.checked),Y("#paths-list").onclick=t=>{let a=t.target.closest("[data-i]");a&&Il(Number(a.dataset.i))};for(let t of document.querySelectorAll("[data-tool]"))t.onclick=()=>un(t.dataset.tool);let n={"bulk-expand":()=>Qe([...B.S.selected],
{hops:1}),"bulk-expand2":()=>Qe([...B.S.selected],{hops:2}),"bulk-hide":()=>Ae.hide(),"bulk-pin":()=>Ae.pin(),"bulk-isolate":()=>Ae.isolate(),"bulk-paths":()=>Nn(),"bulk-analyze":()=>Ae.analyze(),"bulk-view":()=>Ae.saveAsView(),"bulk-query":()=>Ae.query(),"bulk-clear":()=>B.clearSelection(),"bulk-neighbours":()=>Ae.selectNeighbors()};for(let[t,a]of Object.entries(n))Y("#"+t).onclick=a;Y("#help-list").innerHTML=Ng.map(([t,a])=>`<tr><th><kbd>${be(t)}</kbd></th><td>${be(a)}</td></tr>`).join("")}function eS(){document.addEventListener("keydown",e=>{let{S:n}=B;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(r=>B.graph.hasNode(r)),a=e.key,i=!0;a==="Escape"?n.core.menu?(io(),e.stopImmediatePropagation()):n.core.tool?(un(null),e.stopImmediatePropagation()):i=!1:a==="e"||a==="E"?t.length&&Qe(t,{hops:e.shiftKey?2:1}):a==="c"?t.length&&ao(t):a==="h"||a==="Delete"||a==="Backspace"?Ae.hide(t):a==="H"?Ae.unhideAll():a==="i"?Ae.isolate(
t):a==="x"?Ae.clearFilter():a==="p"?t.length&&Ae.pin(t):a==="n"?Ae.selectNeighbors():a==="f"?B.fitCamera(t.length?t:B.graph.filterNodes(r=>!B.renderer().getNodeState(r).isHidden)):a==="l"?un("lasso"):a==="b"?un("box"):a==="g"?Nn():a==="a"?Rt(void 0,{ask:!0}):a==="?"?Y("#help-dialog").open?Y("#help-dialog").close():Y("#help-dialog").showModal():i=!1,i&&e.preventDefault()},!0)}var tS=je(Ys(),1);var J_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Wg(e){let n=[...e].sort((r,o)=>r[0]-o[0]||r[1]-o[1]);if(n.length<3)return n;let t=(r,o,s)=>(o[0]-r[0])*(s[1]-r[1])-(o[1]-r[1])*(s[0]-r[0]),a=[];for(let r of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],r)<=0;)a.pop();a.push(r)}let i=[];for(let r=n.length-1;r>=0;r--){let o=n[r];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return i.pop(),a.pop(),a.concat(i)}var e2=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",Ug={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},nS=e=>e<300?"low":e<2e3?"medium":"high";function $g(e,n,t){let a=n<500?400:n<3e3?200:n<2e4?120:60,i=e==="force"||e==="community"||e==="structural",r=i?a*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=r*(i?Ug.layout_force*20*(e==="community"?.4:1):Ug.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(r),estMs:o,level:nS(o)}}var X=null,me=e=>document.querySelector(e),di=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),so=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Ce=e=>Number(e).toLocaleString();function qg(e){X=e;let{S:n}=X,t=new URLSearchParams(location.search),a=X.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let i=me("main"),r=document.createElement(
"canvas");r.id="scale-layer",i.insertBefore(r,me("#lasso-layer")),n.scale.canvas=r;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',i.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,i.appendChild(s),aS(),Xg(),new ResizeObserver(()=>Ht()).observe(i),lo}var lo={refresh:lt,loadOverview:fi,toggleCluster:Jg,setMode:Kg,setBundle:ho,bundleNow:ql,progress:ct,confirmCost:cS,onVisibilityChanged:Kl,onLayoutDone:fo,onStageClick:jl,nodeHiddenByCluster:rS,geometry:()=>X.S.scale.geom,markDirty:co,updateBadge:ga,draw:Ht,rendererChanged:()=>Xg()};function aS(){let{S:e}=X,n=me("#cl-mode"),t=me("#cl-by"),a=me("#cl-zoom"),i=me("#cl-meta"),r=me("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>Kg(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explo\
re.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),fi()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Yg(!0)}),i&&(i.checked=e.scale.metaOn,i.onchange=s=>{e.scale.metaOn=s.target.checked,Ht()}),r&&(r.checked=e.scale.bundle.on,r.onchange=s=>ho(s.target.checked)),me("#cl-expand-all")&&(me("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);lt()}),me("#cl-collapse-all")&&(me("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);lt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(Hg,150)};for(let s of["#algo","#algo-scope"])me(s)?.addEventListener("change",o);setTimeout(Hg,300)}async function Hg(){let e=me("#algo-cost");if(!(!e||!X.S.core))try{let n=me("#algo").value,t=X.core.scopePayload(me("#algo-scope").value),a=await X.api("/api/explore/cost",{op:"algo",algo:n,scope:t});
e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Ce(a.nodes)} nodes / ${Ce(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Kg(e){let{S:n}=X;n.scale.mode=e,localStorage.setItem("explore.clusters",e),me("#cl-mode")&&(me("#cl-mode").value=e),e!=="off"&&!n.scale.ov?fi():lt()}async function fi(){let{S:e}=X;if(e.scale.mode==="off")return lt();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,ct("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),a=await X.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-t,a.reqBy=n,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[
i,r]of e.scale.membership)e.scale.members.has(r)||e.scale.members.set(r,[]),e.scale.members.get(r).push(i);e.scale.cIndex=new Map(a.clusters.map((i,r)=>[i.id,r])),e.scale.cById=new Map(a.clusters.map(i=>[i.id,i])),e.scale.version++,e.scale.geomDirty=!0,X.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Ce(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(t){X.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,ct("overview",!1)}lt()}var iS=()=>{let{S:e}=X;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||X.graph.order>e.scale.autoAbove},Fn=e=>(X.S.scale.members.get(e)||[]).filter(n=>X.graph.hasNode(n));function hi(e){let n=X.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&X.S.core?.scope===
"focus"&&Fn(e).length):!1:!1}function rS(e){return X.S.scale?.hidden.has(e)||!1}function lt(){let{S:e}=X;e.scale.active=iS(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(hi(a.id))for(let i of Fn(a.id))n.add(i)}let t=n.size!==e.scale.hidden.size||[...n].some(a=>!e.scale.hidden.has(a));e.scale.hidden=n,oS()&&X.renderer()?.refresh(),t?X.applyVisibility():(ga(),Ht()),e.scale.bundle.dirty=!0,Vl()}function oS(){let{S:e}=X,n=X.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,a=-1/0,i=1/0,r=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),a=Math.max(a,s.x+s.r),i=Math.min(i,s.y-s.r),r=Math.max(r,s.y+s.r);X.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),a=Math.max(a,l.x),i=Math.min(i,l.y),r=Math.max(r,l.y))});let o=[t,a,i,r].map(s=>Math.round(s)).join(",");
return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,a],y:[i,r]}),!0)}function co(){let e=X.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function uo(){let{S:e,graph:n}=X;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let a of e.scale.ov?.clusters||[]){let i=Fn(a.id);if(!i.length){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let r=0,o=0,s=0,l=[],c=Math.max(1,Math.floor(i.length/4e3));for(let g=0;g<i.length;g+=1){let p=n.getNodeAttributes(i[g]);Number.isFinite(p.x)&&(r+=p.x,o+=p.y,s++,g%c===0&&l.push([p.x,p.y]))}if(!s){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=r/s,d=o/s,f=0;for(let[g,p]of l)f+=(g-u)**2+(p-d)**2;t.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Wg(l):l,loaded:i.length})}return e.scale.geom=t,t}var jg=null;function Xg(){let e=X.renderer();if(!e||e===jg)return;jg=e,e.on("afterRender",Ht),e.getCamera().on("updated",()=>Yg());let n=me("#canvas");n.addEventListener(
"mousemove",t=>{let a=X.S.scale;if(!a?.active){me("#scale-tip").hidden=!0;return}let i=n.getBoundingClientRect(),r=Zg(t.clientX-i.left,t.clientY-i.top),o=me("#scale-tip");if(!r){o.hidden=!0,n.style.cursor="";return}let s=a.cById.get(r.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-i.left+14}px`,o.style.top=`${t.clientY-i.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${di(c)} ${Ce(u)}`).join(" \xB7 ");o.innerHTML=`<b>${di(s.label)}</b><br>${Ce(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>di(c.label)).join(", ")}<br><span class="muted">${r.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{me("#scale-tip").hidden=!0})}function Yg(e=!1){let{S:n}=X;if(!n.scale)return;let t=X.renderer().getCamera().ratio,a=t>n.scale.zoomT;(a!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=a,n.scale.ov&&lt())}function jl(e){let{S:n}=X;if(!n.scale?.active)return!1;let t=Zg(e.x,e.y);return t?(Jg(t.id),!0):
!1}function Zg(e,n){let t=X.S.scale.drawn;for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="bubble"&&Math.hypot(e-i.x,n-i.y)<=i.r+3)return i}for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="hull"&&i.label&&e>=i.label[0]&&e<=i.label[2]&&n>=i.label[1]&&n<=i.label[3])return i}return null}async function Jg(e){let{S:n,graph:t}=X;if(hi(e)){if(n.scale.uiWrong)return lt();let a=n.scale.cById.get(e),i=uo().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!Fn(e).length||n.core?.scope==="focus"&&Fn(e).length<Math.min(a.count,2e3))&&await sS(a);let r=Fn(e),o=new Map;for(let s of r){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:i.x,y:i.y}))}lt(),X.animateTo(o,450),co(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.collapsed.add(e),n.scale.expanded.delete(e),lt(),document.body.dataset.lastToggle=`collapse:${e}`}async function sS(e){let{S:n,graph:t}=X;ct("members",null,`Loading ${e.label}\u2026`);try{let a=await X.
api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),i=t.order<=5e3?t.nodes():[],r=await X.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...i],exclude:i,hops:0,maxNodes:2e4});for(let c of a.ids)n.scale.membership.set(c,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...a.ids])]),X.addItems([...r.nodes,...r.links]);let o=uo().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!t.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+.5)/s);t.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),n.newNodes.delete(c)}),co(),X.toast(`${e.label}: loaded ${Ce(a.ids.length)} of ${Ce(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){X.toast("Loading cluster failed: "+a.message)}finally{ct("members",!1)}}function Ht(){let{S:e}=X,n=e.scale?.canvas,t=X.renderer();if(!n||!t)return;let a=me(
"main"),i=window.devicePixelRatio||1,r=a.clientWidth,o=a.clientHeight;(n.width!==Math.round(r*i)||n.height!==Math.round(o*i))&&(n.width=Math.round(r*i),n.height=Math.round(o*i),n.style.width=r+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;let u={cameraState:t.getCamera().getState()},d=t.graphToViewport({x:0,y:0},u),f=t.graphToViewport({x:1,y:0},u),g=t.graphToViewport({x:0,y:1},u),p=[f.x-d.x,f.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],v=Math.hypot(p[0],p[1])||1,y=(_,C)=>[p[0]*_+p[2]*C+p[4],p[1]*_+p[3]*C+p[5]],m=e.style?.colors||{};if(l&&lS(s,p,i,v,m),!c)return;let b=uo(),x=e.scale.ov,T=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(i,0,0,i,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let _=0;for(let C of x.metaEdges){if(_++>4e3)break;let P=b.get(C.source),A=b.get(
C.target);if(!P||!A||!(hi(C.source)||hi(C.target)))continue;let[D,R]=y(P.x,P.y),[I,O]=y(A.x,A.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(D,R),s.lineTo(I,O),s.stroke()}s.globalAlpha=1}s.setTransform(i,0,0,i,0,0);let S=[],k=Math.max(1,...x.clusters.map(_=>_.count)),E=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));x.clusters.forEach((_,C)=>{let P=b.get(_.id);if(!P)return;let A=so[C%so.length];if(hi(_.id)){let[D,R]=y(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(_.count/k))*E:Math.max(4,P.r*v);if(D<-I||R<-I||D>n.width/i+I||R>n.height/i+I)return;let O=T.size&&Fn(_.id).some(N=>T.has(N));s.beginPath(),s.arc(D,R,I,0,Math.PI*2),s.fillStyle=A,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=O?4:1.5,s.strokeStyle=O?m.select||"#ffd400":A,s.stroke(),e.scale.drawn.push({id:_.id,kind:"bubble",x:D,y:R,r:I}),S.push({x:D,y:R,rad:I,count:_.count,label:_.label,i:C,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,O],N)=>{let[F,z]=y(
I,O);N?s.lineTo(F,z):s.moveTo(F,z)}),s.closePath(),s.fillStyle=A,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=A,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let D=1/0,R=0;for(let[I,O]of P.hull){let[N,F]=y(I,O);F<D&&(D=F,R=N)}S.push({x:R,y:D-8,rad:0,count:_.count,label:_.label,i:C,kind:"hull",id:_.id})}}),s.textAlign="center",s.textBaseline="middle";let w=[];S.sort((_,C)=>C.count-_.count);for(let _ of S){let C=Ce(_.count),P=_.label.length>28?_.label.slice(0,27)+"\u2026":_.label;if(_.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+_.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,_.x,_.y),_.rad<16)continue;s.font="12px system-ui, sans-serif";let A=s.measureText(P).width,D=[_.x-A/2-3,_.y+_.rad+3,_.x+A/2+3,_.y+_.rad+19];if(w.some(R=>!(D[2]<R[0]||D[0]>R[2]||D[3]<R[1]||D[1]>R[3])))continue;w.push(D),s.fillStyle=m.text||"#e6e8ee",s.fillText(P,_.x,_.y+_.rad+11)}else{s.font="12px system-ui, sans-serif";let A=`${P} \
(${C})`,D=s.measureText(A).width,R=[_.x-D/2-4,_.y-9,_.x+D/2+4,_.y+9];if(w.some(I=>!(R[2]<I[0]||R[0]>I[2]||R[3]<I[1]||R[1]>I[3])))continue;w.push(R),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=so[_.i%so.length],s.fillText(A,_.x,_.y),e.scale.drawn.push({id:_.id,kind:"hull",label:R})}}}function lS(e,n,t,a,i){let r=X.S.scale.bundle;r.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(r.meta?1.6:1)/a,e.strokeStyle=i.muted||"#8b93a7",e.globalAlpha=r.meta?.55:.28,e.stroke(r.path),r.hlPath&&(e.globalAlpha=.95,e.strokeStyle=i.hover||"#ffd400",e.lineWidth=2/a,e.stroke(r.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var Hl=null,Vg=null;function ho(e){let{S:n}=X;if(n.scale.bundle.on=!!e,me("#bundle-on")&&(me("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,X.applyVisibility(),Ht();return}n.scale.bundle.dirty=!0,
ql()}function Vl(){let e=X.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Vg),Vg=setTimeout(ql,350))}function ql(){let{S:e,graph:n}=X,t=e.scale.bundle;if(!t.on)return;let a=X.renderer();t.dirty=!1;let i=[],r=!1;if(e.scale.active&&e.scale.zoomedOut){r=!0;let d=uo();for(let f of e.scale.ov.metaEdges){let g=d.get(f.source),p=d.get(f.target);if(g&&p&&i.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),i.length>=3e3)break}}else for(let d of t.eligible){if(!n.hasEdge(d))continue;let[f,g]=n.extremities(d);if(f===g)continue;let p=n.getNodeAttributes(f),v=n.getNodeAttributes(g);a.getNodeState(f).isHidden||a.getNodeState(g).isHidden||i.push({id:d,x1:p.x,y1:p.y,x2:v.x,y2:v.y})}let o=5e3,s=i.length,l=i.slice(0,o);Hl||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++t.runId;t.running=!0,t.meta=r,ct("bundle",0,`Bundling ${Ce(l.length)} ${r?"cluster links":"links"}\u2026`);let u=performance.now();Hl.onmessage=({data:d})=>{if(d.runId!==t.runId)return;if(d.type==="progress")return ct(
"bundle",d.progress,`Bundling ${Ce(l.length)} ${r?"cluster links":"links"}\u2026`);if(t.running=!1,ct("bundle",!1),d.type==="error"){X.toast("Bundling failed: "+d.message);return}let f=new Map;for(let g=0;g<d.ids.length;g++)f.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));t.paths=f,t.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:r},Qg(i.slice(o)),X.setStatus("bundle",`${Ce(d.stats.edges)} ${r?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Ce(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),r?Ht():X.applyVisibility()},Hl.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function Qg(e=[]){let n=X.S.scale.bundle,t=new Path2D,a=new Path2D,i=X.S.hlSets?.edges,r=!1;for(let[o,s]of n.paths){let l=i?.has(o)?(r=!0,a):t;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=r?a:null}function Kl(e){let{
S:n}=X;if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==t.key&&(t.key=a,t.dirty=!0),t.eligible=e,Vl(),t.paths&&!t.meta&&Qg()}return ga(),Ht(),t.on&&!!t.paths&&!t.meta}function fo(){co(),Vl(),Ht()}async function ga(){let{S:e,graph:n}=X,t=me("#perf-badge");if(!t||!X.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,X.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},ga()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,i=n.order,r=n.size,o=a?.nodes?Math.min(100,100*i/a.nodes):100,s=e.scale.visCount??i;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Ce(i)}</b> / ${a?Ce(a.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Ce(r)}</b> / ${a?Ce(a.links):"?"}${e.scale.active?` \xB7 overview ${Ce(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Ce(s)}`,Object.
assign(t.dataset,{loadedNodes:i,loadedLinks:r,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function ct(e,n,t){let{S:a}=X,i=me("#load-progress");if(!a.scale||!i)return;n===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:n,label:t??a.scale.progress.get(e)?.label??e,at:performance.now()});let r=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];i.hidden=!r,document.body.dataset.loading=r?[...a.scale.progress.keys()].join(","):"",r&&(i.classList.toggle("indet",r.frac==null),i.querySelector("i").style.width=r.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,r.frac))*100)}%`,i.querySelector("span").textContent=r.label+(r.frac!=null?` ${Math.round(r.frac*100)}%`:""))}async function cS(e,n){let{S:t}=X,a;try{a=await X.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||t.scale.skipConfirm)return!0;let r=me("#cost-dialog");if(!r)return!0;let o=a.
estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return me("#cost-text").innerHTML=a.op==="neighborhood"?`${di(n)} would load about <b>${Ce(a.estNodes)}</b> nodes and <b>${Ce(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${di(n)} on <b>${Ce(a.nodes)}</b> nodes / <b>${Ce(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,me("#cost-basis").textContent=a.basis?`Estimate from ${a.basis}.`:"",r.showModal(),document.body.dataset.costDialog="open",new Promise(s=>r.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(r.returnValue==="run")},{once:!0}))}function ep(e,n,t){return $g(e,n,t)}function tp(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(a);case"neq":return String(t)!==String(a);case"gt":return t!=null&&Number(t)>Number(a);case"gte":return t!=null&&Number(t)>=Number(a);case"lt":return t!=null&&Number(t)<Number(a);case"lte":return t!=null&&Number(t)<=Number(a);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(a).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(t))}return!0}var L=e=>document.querySelector(e),de=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},uc=async(e,n,t)=>{let a=n==="GET"?{method:n}:{method:n,headers:{"content-type":"application/json"},body:JSON.stringify(t||{})},i=await fetch(e,a),r=await i.json().catch(()=>({}));if(!i.ok)throw new Error(r.error||i.statusText);return r},ve=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||ve.get("theme")||"light",styleConfig:null,style:null,designer:{...Uf,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...cl,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hoveredEdge:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,
frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ve.get("mode"))?ve.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ve.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:ve.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},G=new ge({type:"directed",multi:!0,allowSelfLoops:!0}),ba=new Br(
G,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function yp(){let e=ve.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=n?JSON.parse(n):await de(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",zn(h.styleConfig,!1)}function zn(e,n=!0){h.style=Fh(e,{theme:h.theme}),h.style.symbols&&Ci.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),W&&!!h.style.symbols!==xp&&(W.kill(),W=null,dc(),h.fieldLevel=0,xe(),xt()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),L("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",L("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[a,i]of Object.entries(t))document.documentElement.style.setProperty(`--${a}`,i);Mt(),W?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var vp=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function et(e){if(!G.hasNode(e))return;let n=G.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),a=h.pinned.has(e),i=h.pm.enabled?h.pm.metrics[e]:null,r=i?.alert&&h.pm.alerts,o=i&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+i.degree)):t.size,s=[...t.badges||[],...r?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?Ci.get(t.symbol):null,c=dl(h.designer?.labelTemplate||"{label}",n)||Pn(n),u=vp(c,t.labelMaxLength||28),d=Hf(h.designer,n.type),f=(h.style.symbols?Rh(n,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),g=d?.fontSize||t.fontSize||13,p=Ct({x:0,
y:0,label:f,name:f,type:n.type,fontSize:g},g);G.mergeNodeAttributes(e,{size:Math.max(l?o*1.45:o,Math.max(p.w,p.h)/2),color:d?.color||t.color,shape:d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:f,nodeType:n.type||"",labelSize:g,borderColor:a?h.style.colors.hover:r?i.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:0,labelShow:t.labelVisible,streamDegree:i?i.degree:null,streamAlert:r?i.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color)&&zl(e)}function dS(){return Rf(h.layout.routing||"auto",h.layout.kind,h.layout.orientation)}function hS(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return vp(Number.isFinite(a)&&a>1?`${t} \xD7${a}`:t,22)}function Ai(e){if(!G.hasEdge(e))return;let n=G.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n),a=jf(
h.designer,n.type);G.mergeEdgeAttributes(e,{size:t.width,color:a?.color||t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:hS(n,t),path:dS(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Gl(e)}function Mt(){h.style&&(G.forEachNode(et),G.forEachEdge(Ai),W?.refresh(),Lo(),wo(),h.map.dirty=!0)}function ko(e,n){let t=e.name,a=n[0].toUpperCase()+n.slice(1),i=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${n}_`]],r=o=>i.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:n,glsl:r(e.glsl),analyticalTangentGlsl:r(e.analyticalTangentGlsl),cornerSkipGlsl:r(
e.cornerSkipGlsl)}}var fS=ko(Cr({orientation:"vertical"}),"stepDown"),gS=ko(Cr({orientation:"horizontal"}),"stepSide"),pS=ko(Ds({orientation:"vertical"}),"stepCurvedDown"),mS=ko(Ds({orientation:"horizontal"}),"stepCurvedSide");function bp(e,n){let t=n?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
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
`,uniforms:[],attributes:[]}}var yS=bp("slopeDown",!0),vS=bp("slopeSide",!1),W=null,xp=!1,np="rgba(0,0,0,0)",Xl=null,Yl=new Set,Ci=new Or({onReady:e=>{Yl.add(e),!Xl&&(Xl=requestAnimationFrame(()=>{Xl=null;let n=new Set(Yl);Yl.clear(),G.forEachNode((t,a)=>{a.symKey&&n.has(a.symKey)&&et(t)}),W?.refresh(),wo(),h.presenting&&mc(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),Sp=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function dc(){let e=()=>h.style.colors,n=xp=!!h.style?.symbols,t=()=>nl(h.layout.routing||"auto",h.layout.kind),a=(r,o,s)=>t()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:r.color;W=new Xd(G,L("#canvas"),{primitives:{nodes:{shapes:[qt(),Qd({cornerRadius:.15}),th(),eh()],layers:[ch({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[bh({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.
symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[Ma(),Pa(),ah(),Cr(),fS,gS,pS,mS,yS,vS],extremities:[ih()],layers:[nh({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(r,o)=>(r.size||6)*h.sizeScale*(h.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:1),color:(r,o,s)=>r.symbol?np:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:r.color,borderColor:(r,o,s)=>o.isSelected?e().select:r.symbol?np:s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:r.borderColor||r.color,...n?{image:(r,o,s)=>r.symbol?s.hasHighlighted&&!o.isHighlighted&&h.style.settings.highlight.dimOthers?r.imageDim:r.image:
null}:{},label:{attribute:"label"},labelSize:r=>h.presenting?20:Math.max(11,r.labelPlanSize||r.labelSize||14),labelColor:(r,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:r=>zf(r.labelPlanPosition||"right"),labelVisibility:(r,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,o)=>o.isHovered||o.isSelected||o.isHighlighted?"topNodes":"nodes",backdropVisibility:(r,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(r,o)=>(r.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(r,o,s)=>r.dashed&&!o.isPath?"rgba(0,0,0,0)":a(r,o,s),head:(r,o)=>t()?"none":r.head||"none",tail:(r,o)=>t()?"none":r.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:r=>Math.max(11,r.labelPlanSize||r.labelSize||11),labelVisibility:(r,o)=>o.
isHighlighted||o.isPath?"visible":r.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:G.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:r=>Math.sqrt(r),itemSizesReference:"screen",autoRescale:!0}}),n&&W.getCamera().on("updated",r=>{let o=Ch(h.style.symbols,r.ratio);o!==(h.fieldLevel||0)&&(h.fieldLevel=o,G.forEachNode(et))});
{let r=null;W.getCamera().on("updated",()=>{G.size<=5e3||G.size>5e4||(W.getSetting("enableEdgeEvents")&&W.setSetting("enableEdgeEvents",!1),clearTimeout(r),r=setTimeout(()=>W.setSetting("enableEdgeEvents",!0),250))})}W.getCamera().on("updated",ut),W.on("enterNode",({node:r})=>{h.hovered=r,lp(r),ut()}),W.on("leaveNode",()=>{h.hovered=null,cp(),ut()}),W.on("enterEdge",({edge:r})=>{h.hoveredEdge=r,lp(r),ut()}),W.on("leaveEdge",()=>{h.hoveredEdge=null,cp(),ut()}),W.on("clickNode",({node:r,event:o})=>jt(r,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey)),W.on("doubleClickNode",({node:r,event:o})=>{o?.preventSigmaDefault?.(),mo([r])}),W.on("clickStage",({event:r})=>{h.scale&&jl(r)||ma()});let i=r=>{r?.original?.preventDefault?.(),r?.preventSigmaDefault?.();let o=L("main").getBoundingClientRect();return[r.original.clientX-o.left,r.original.clientY-o.top]};W.on("rightClickNode",({node:r,event:o})=>{let[s,l]=i(o);Wl(r,s,l)}),W.on("rightClickEdge",({edge:r,event:o})=>{let[s,l]=i(
o);Ul(r,s,l)}),W.on("rightClickStage",({event:r})=>{let[o,s]=i(r);$l(o,s)}),W.on("nodeDragStart",({node:r})=>{ES(r)}),W.on("nodeDrag",()=>{ut()}),W.on("nodeDragEnd",({allDraggedNodes:r})=>{if($S(r),L("#pin-on-drag").checked)for(let o of r)xi(o,!0);h.scale&&fo(),ut()}),h.scale&&lo.rendererChanged()}function xt(){W.setNodesState(G.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),W.setEdgesState(G.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)G.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)G.hasEdge(a)&&(n.add(a),W.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!G.hasNode(a))continue;let i=Vs(G,a);i.nodes.forEach(r=>e.add(r)),i.links.forEach(r=>n.add(r))}e.size&&W.setNodesState([...e],{isHighlighted:!0}),n.size&&W.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(a=>G.hasNode(a));t.length&&W.setNodesState(t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,MS(),DS(),h.core&&fa(),
ut()}function jt(e,n=!1){n||h.selected.clear(),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,xt()}function ma(){h.selected.clear(),h.pathIds=null,xt()}function Tp(){if(G.order>2e4)return te("Select all is capped at 20,000 visible nodes");h.selected=new Set(G.filterNodes(e=>!W.getNodeState(e).isHidden)),xt()}function _o(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function bS(e){let n=G.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>xS(t,n))||!Vf(h.designer,n,e)||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=_o(n);if(t!=null&&t>h.timeCut)return!0}return!1}var xS=tp;function SS(){let e=h.
neighborhood;if(!e){h.nbSet=null;return}let n=new Set(e.ids.filter(a=>G.hasNode(a))),t=[...n];for(let a=0;a<(e.depth??1);a++){let i=[];for(let r of t)G.forEachEdge(r,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===r?c:l;n.has(d)||(n.add(d),i.push(d))});t=i}h.nbSet=n}function xe(){SS();let e=[],n=[];G.forEachNode(i=>(bS(i)?e:n).push(i)),e.length&&W.setNodesState(e,{isHidden:!0}),n.length&&W.setNodesState(n,{isHidden:!1});let t=[],a=[];if(G.forEachEdge((i,r,o,s)=>{let l=r.item;(h.timeCut!=null&&(_o(l)??0)>h.timeCut||W.getNodeState(o).isHidden||W.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(i)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:a).push(i)}),t.length&&W.setEdgesState(t,{isHidden:!0}),a.length&&W.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let i=new Map;for(let o of a){let[s,l]=G.extremities(o);i.set(s,1),i.set(l,1)}let r=G.filterNodes(o=>!W.getNodeState(
o).isHidden&&!i.has(o)&&!h.selected.has(o));r.length&&W.setNodesState(r,{isHidden:!0})}for(let i of h.selected)W.getNodeState(i)?.isHidden&&!h.scale?.hidden.has(i)&&h.selected.delete(i);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),Kl(a)&&W.setEdgesState(a,{isHidden:!0})),wo(),fc(),h.map.dirty=!0,h.core&&(Ol(),li())}function kp(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),xe()}var Zl=null;function wo(){Zl||(Zl=requestAnimationFrame(()=>{Zl=null;let e=new Map,n=new Set;G.forEachNode((a,i)=>{n.add(i.type),(!W?.getNodeState(a).isHidden||h.hiddenTypes.has(i.type))&&e.set(i.type,(e.get(i.type)||0)+(W?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)n.has(a)&&e.set(a,e.get(a)||0);let t=h.style.legend(new Map([...e].map(([a,i])=>[a,h.hiddenTypes.has(a)?1:i])));L("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",L("#legend").innerHTML=t.map(a=>`<label class="legend-item\
 ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${Q(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Q(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var Q=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),gi=null;function TS(){return gi||(gi=new Worker("/explore/layout.worker.js",{type:"module"}),gi.onmessage=_S,gi)}var ac=0,pa=null,kS=0,_p=[];function _S({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==ac||!pa)return;if(!e.done&&pa.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;if(pa.forEach((t,a)=>{let i=e.positions[2*a],r=e.positions[2*a+1];Number.isFinite(i)&&Number.isFinite(r)&&G.hasNode(t)&&!h.pinned.has(
t)&&n.set(t,{x:i,y:r})}),Ep(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),ya("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(ct("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:pa.length},setTimeout(()=>fo(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done){h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,pa=null,_p.splice(0).forEach(r=>r());let a=h.lastLayoutFull&&h.map.mode!=="map",i=h.layout.animate?(h.layout.durationMs||400)+40:20;setTimeout(()=>{a&&Ro(G.filterNodes(r=>!W.getNodeState(r).isHidden),!1),h.routeScale=null,Lo()},i)}}function Ue({full:e=!1}={}){if(!ai(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=G.filterNodes(d=>!W.getNodeState(d).isHidden);if(!n.length)return;
let t=new Set(n),a=!e&&h.layout.incremental,i=a?"force":h.layout.kind,r=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||i==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=i==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(d=>{let f=G.getNodeAttributes(d),g=f.item,p={id:d,type:f.type,...r?{properties:g.properties}:{}};if(i==="timeline"){let v=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,y=typeof v=="number"?v<1e11?v*1e3:v:Date.parse(v);Number.isFinite(y)&&(p.time=y)}else if(i==="geo"){let v=gl(g);v&&(p.geo={lat:v.lat,lon:v.lon})}else if(o){let v=o.get(d);v!=null&&(p.group=v)}return p});if(!a&&n.length>5e3){let d=ep(i,n.length,0);ya("layout",`${i} on ${n.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/
1e3).toFixed(1)+" s"}`)}let l=[];G.forEachEdge((d,f,g,p)=>{t.has(g)&&t.has(p)&&l.push([g,p])});let c={};for(let d of n){let f=G.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;h.lastLayoutFull=!a,pa=n,ac++,kS=performance.now(),TS().postMessage({type:"run",runId:ac,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var Jl=null;function wp(){if(!ai(h.map.mode).run){h.metrics.layoutDeferred=!0;return}Jl||(Jl=setTimeout(()=>{Jl=null,Ue({full:!1})},120))}var Dt=null;function Ep(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[a,i]of e)G.hasNode(a)&&G.mergeNodeAttributes(a,{x:i.x,y:i.y,placed:!0});return}let t=new Map;for(let a of e.keys()){
let i=G.getNodeAttributes(a);t.set(a,{x:Number.isFinite(i.x)?i.x:e.get(a).x,y:Number.isFinite(i.y)?i.y:e.get(a).y})}Dt={from:t,target:e,t0:performance.now(),d:n}}function wS(e){if(!Dt)return;let n=Math.min(1,(e-Dt.t0)/Dt.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[a,i]of Dt.target){if(!G.hasNode(a)||h.pinned.has(a))continue;let r=Dt.from.get(a);G.mergeNodeAttributes(a,{x:r.x+(i.x-r.x)*t,y:r.y+(i.y-r.y)*t,placed:!0})}n>=1&&(Dt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function ES(e){Dt&&Dt.target.delete(e)}function Ap(e){let n=[],t=[];G.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(n.push(p.x),t.push(p.y))});let a=n.length;n.sort((g,p)=>g-p),t.sort((g,p)=>g-p);let i=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],r=i(n,.02),o=i(n,.98),s=i(t,.02),l=i(t,.98),c=a?(r+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-r,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let g of e){if(!G.hasNode(g))continue;let p=0,v=0,y=0;G.forEachNeighbor(g,(b,x)=>{Number.isFinite(x.x)&&x.placed!==
!1&&(p+=x.x,v+=x.y,y++)});let m=Math.random()*Math.PI*2;y?G.mergeNodeAttributes(g,{x:p/y+Math.cos(m)*f,y:v/y+Math.sin(m)*f,placed:!0}):G.mergeNodeAttributes(g,{x:c+Math.cos(m)*(d+f*3),y:u+Math.sin(m)*(d+f*3),placed:!0})}}function xi(e,n){n?h.pinned.add(e):h.pinned.delete(e),et(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>G.hasNode(t)).map(t=>[t,[G.getNodeAttribute(t,"x"),G.getNodeAttribute(t,"y")]]))))}var pi=null;async function AS({focus:e=h.core?.scope==="focus"}={}){h.scale&&ct("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:a}=await de("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&ct("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,hc(a),pi?.close(),pi=new EventSource(`/api/explore/session/${t}/events`),pi.addEventListener("delta",i=>h.queue.push(JSON.parse(i.data))),pi.onopen=()=>ya("live","live"),pi.onerror=
()=>ya("live","reconnecting\u2026")}function hc(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&W,i=h.metrics.phases={t0:performance.now()};a&&(W.kill(),W=null),ba.loadSnapshot(e,t),i.store=performance.now()-i.t0,h.sizeScale=Sp(G.order),a&&dc(),i.renderer=performance.now()-i.t0;for(let l of Object.keys(n))G.hasNode(l)&&h.pinned.add(l);let r=G.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(r);let o=Math.ceil(Math.sqrt(r.length||1));r.forEach((l,c)=>G.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),Mt(),i.style=performance.now()-i.t0,xe(),i.visibility=performance.now()-i.t0,ai(h.map.mode,{view:ve.get("view"),present:ve.get("present")==="1"}).run?Ue({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),i.layoutPosted=performance.now()-i.t0,Dp()}async function CS(){let e=await de(`/api/explore/session/${h.sessionId}/resync`,{});hc(e),te(
"Resynced after a delta gap")}function RS(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let i of e){if(ba.applyDelta(i).resync){h.queue.length=0,CS();return}h.lag=i.lag||h.lag}let t=[...h.newNodes].filter(i=>G.hasNode(i)&&!G.getNodeAttribute(i,"placed"));Ap(t);for(let i of h.dirtyStyle)G.hasNode(i)?et(i):G.hasEdge(i)&&Ai(i);for(let i of t)et(i);h.dirtyStyle.clear(),h.er.enabled&&JS(e),t.length?(xe(),wp()):fc(),h.selected.size&&xt(),ut();let a=performance.now()-n;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),Dp()}function Eo(e){let n=e.trim().toLowerCase();if(!n)return[];let t=G.filterNodes((a,i)=>!W.getNodeState(a).isHidden&&[a,Pn(i.item),...Object.values(i.item.properties).filter(r=>typeof r!="object").map(String)].some(r=>r.toLowerCase().includes(n)));return h.selected=new Set(t),h.pathIds=null,xt(),t.length&&po(t[0]),L("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "g\
raph"',t}function po(e){let n=W.getNodeDisplayData(e);n&&W.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(W.getCamera().ratio,.35)},{duration:500})}async function ic(e){let n=await de(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Si(n.items),L("#search-info").textContent=`${n.items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>Eo(e),50)}function Si(e){ba.addItems(e);let n=[...h.newNodes].filter(t=>G.hasNode(t)&&!G.getNodeAttribute(t,"placed"));Ap(n),n.forEach(et),G.forEachEdge((t,a)=>{a.size==null&&Ai(t)}),xe(),n.length&&wp(),ut()}var yi=null;async function mo(e,n=0){if(!n)return Qe(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);xe();try{let t=await de(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(L("#expand-limit").value)||50,cursor:n});Si(t.items),yi=t.truncated?{ids:e,cursor:t.nextCursor}:null,L("#more").hidden=!yi,te(`Expanded: ${t.items.filter(a=>a.kind==="node").length-e.length} neighbours${t.truncated?
" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(a=>a.message).join("; "):""}`)}catch(t){te("Expand failed: "+t.message)}}function Cp(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;G.forEachNeighbor(n,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let i=!0;G.forEachNeighbor(a,r=>{r!==n&&!W.getNodeState(r).isHidden&&!t.has(r)&&(i=!1)}),i&&t.add(a)}),h.collapsed.set(n,t)}xe()}async function Rp(){if(h.core)return Nn();let e=[...h.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let n=await de(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:L("#path-directed").checked});if(!n.found){h.pathIds=null,te(n.message||"No path");return}Si(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),xt(),te(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}
var vi=null,Lp=null;function Dp(){let e=1/0,n=-1/0;for(let t of ba.items.values()){let a=_o(t);a!=null&&(a<e&&(e=a),a>n&&(n=a))}e!==1/0&&(vi=e,Lp=n,h.live&&(L("#time").value=1e3,L("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,xe())))}function rc(){let e=Number(L("#time").value);h.live=e>=1e3,L("#live").checked=h.live,h.timeCut=h.live||vi==null?null:vi+(Lp-vi)*(e/1e3),L("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),xe(),tm()}function yo(){let e=[];return G.forEachNode((n,t)=>{W.getNodeState(n).isHidden||e.push({id:n,label:t.label||n,type:t.nodeType||t.item?.type||""})}),e.sort((n,t)=>n.type.localeCompare(t.type)||n.label.localeCompare(t.label)||n.id.localeCompare(t.id))}function Ti(e){h.linkedView=e;let n=L("#linked-view");if(!n)return;if(!e){n.hidden=!0,n.innerHTML="";return}let t=Xf(yo(),[...h.selected]);n.hidden=!1,e==="table"?n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${t.map(a=>`<tr \
class="${a.selected?"selected":""}" data-id="${Q(a.id)}"><td><button type="button" data-id="${Q(a.id)}">${Q(a.label)}</button></td><td>${Q(a.type)}</td></tr>`).join("")}</tbody></table>`:(n.innerHTML=Np(),Fp(n));for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>jt(a.dataset.id)}function Mp(){let e=[];return G.forEachEdge((n,t,a,i)=>{W.getEdgeState(n).isHidden||W.getNodeState(a).isHidden||W.getNodeState(i).isHidden||e.push({source:a,target:i,type:t.item?.type||t.edgeType||""})}),e}function Pp(e,n){return h.treeOpen||(h.treeOpen=new Map),h.treeOpen.has(e)?h.treeOpen.get(e):n}function LS(){let e=new Map(yo().map(t=>[t.id,[]])),n=new Map(yo().map(t=>[t.id,t]));for(let t of Mp())!e.has(t.source)||!e.has(t.target)||t.source===t.target||(e.get(t.source).push({id:t.target,label:n.get(t.target).label,type:n.get(t.target).type,rel:t.type||""}),e.get(t.target).push({id:t.source,label:n.get(t.source).label,type:n.get(t.source).type,rel:t.type||""}));for(let t of e.values())t.sort((a,i)=>a.
label.localeCompare(i.label)||a.id.localeCompare(i.id));return e}function Ip(e,n,t,a){let i=Zf(t,e.id,n),r=`${Q(e.label)}${e.rel?` <span class="muted">${Q(e.rel)}</span>`:""}${i.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(i.alreadyShown||!i.children.length)return`<li class="${o}"><button type="button" data-id="${Q(e.id)}">${r}</button></li>`;let s=`branch:${[...n,e.id].join("/")}`,l=Pp(s,!1)||a.has(e.id),c=l?i.children.map(u=>Ip(u,[...n,e.id],t,a)).join(""):"";return`<li class="${o}"><details data-tree="${Q(s)}"${l?" open":""}><summary><button type="button" data-id="${Q(e.id)}">${r}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function Np(){let e=Qf(Jf(yo(),Mp()),[...h.selected]),n=LS(),t=new Set(h.selected);return e.map(a=>{let i=`type:${a.type}`,r=Pp(i,!0)||a.nodes.some(o=>t.has(o.id)||o.children.some(s=>t.has(s.id)));return`<details data-tree="${Q(i)}"${r?" open":""}><summary>${Q(a.type)} (${a.nodes.length})</summary><ul>${a.
nodes.map(o=>Ip({...o,rel:""},[],n,t)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function Ao(){let e=Yf({linkedView:"tree",designerTree:!0});e.linked&&Ti("tree");let n=L("#designer-side");!e.designer&&n&&!n.hidden&&L("#designer-side-title")?.textContent==="Tree"&&(n.hidden=!0,document.body.classList.remove("designer-open")),L("#linked-view")?.scrollIntoView({block:"nearest"})}function Fp(e){for(let n of e.querySelectorAll("details[data-tree]"))n.addEventListener("toggle",()=>{if(h.treeOpen||(h.treeOpen=new Map),h.treeOpen.set(n.dataset.tree,n.open),n.open&&n.dataset.tree.startsWith("branch:")&&!n.querySelector(":scope > ul")){let t=n.closest("#linked-view, #designer-side-body");if(h.linkedView==="tree")Ti("tree");else if(t){t.innerHTML=Np(),Fp(t);for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>jt(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function DS(){h.linkedView&&Ti(h.linkedView);let e=L(
"#designer-side"),n=L("#designer-side-title")?.textContent;e&&!e.hidden&&n==="Table"&&sc("table"),e&&!e.hidden&&n==="Tree"&&Ao()}function MS(){queueMicrotask(Yp);let e=[...h.selected][0];if(!e||!G.hasNode(e)){L("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let n=G.getNodeAttribute(e,"item"),t=eg({id:e,type:n.type,label:Pn(n),properties:n.properties});L("#details").innerHTML=`<h3>${Q(Pn(n))}</h3><p class="muted">${Q(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${t.map(a=>`<tr><th>${Q(a.name)}</th><td>${Q(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${n.sources.map(a=>Q(a.sourceId)).join(", ")}<br>degree ${G.degree(e)}</p>${h.core?Bl(e):""}`}var ap={};function ya(e,n){ap[e]=n,L("#status").textContent=Object.entries(ap).map(([t,a])=>`${t}: ${a}`).join("  \xB7  ")}function fc(){let e=G.filterNodes(t=>!W.getNodeState(t).isHidden).length;L("#counts").textContent=`${e.toLocaleString()} / ${G.order.toLocaleString()} nodes \xB7 ${G.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);L("#banner").hidden=!n,n&&(L("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var ip;function te(e){let n=L("#toast");n.textContent=e,n.hidden=!1,clearTimeout(ip),ip=setTimeout(()=>n.hidden=!0,3500)}var rp=performance.now(),Ql=0,ec=0,op=performance.now(),sp=0;function zp(e){let n=e-rp;if(rp=e,h.metrics.
frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,sp=e+2e3):e>sp&&(h.metrics.degraded=!1),Ql+=n,ec++,e-op>500){h.metrics.fps=Math.round(1e3/(Ql/ec)),Ql=0,ec=0,op=e;let t=Object.entries(h.lag).map(([a,i])=>`${a} ${i.status}${i.lagMs>1500?` ${Math.round(i.lagMs/1e3)}s`:""}`).join(", ");L("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}RS(),wS(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?fn():h.map.hlDirty&&Zp()),requestAnimationFrame(zp)}function Gp(e){h.map.view&&(h.map.view.colors=bo[e]||bo.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,bt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),zn(h.styleConfig,!1),L("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function mi(){localStorage.setItem("explore.designer",JSON.stringify(
h.designer))}function PS(){let e=new Set,n=new Set;return G.forEachNode((t,a)=>{a.item?.type&&e.add(a.item.type)}),G.forEachEdge((t,a)=>{a.item?.type&&n.add(a.item.type)}),{nodes:[...e].sort(),edges:[...n].sort()}}function oc(){let e=PS(),n=L("#dz-node-type"),t=L("#dz-edge-type"),a=L("#dz-filter-type"),i=L("#dz-tag-filter");if(!n)return;n.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),t.innerHTML=e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===h.designer.filterType?"selected":""}>${o}</option>`).join("");let r=[...new Set(Object.values(h.designer.tags||{}).flat())].sort();i.innerHTML='<option value="">All tags</option>'+r.map(o=>`<option ${o===h.designer.tagFilter?"selected":""}>${o}</option>`).join(""),L("#dz-label").value=h.designer.labelTemplate||"{label}",L("#dz-tooltip").value=h.designer.tooltipTemplate||"{label} \xB7 {type}"}function lp(e){let n=L("#designer-tip");if(!n||!e)return;let t=G.
hasNode(e)?G.getNodeAttribute(e,"item"):G.hasEdge(e)?G.getEdgeAttribute(e,"item"):null,a=dl(h.designer.tooltipTemplate||"{label} \xB7 {type}",t);if(!a){n.hidden=!0;return}n.hidden=!1,n.textContent=a;let i=document.querySelector("main").getBoundingClientRect(),r=G.hasNode(e)?W.getNodeDisplayData(e):null,o=r?W.framedGraphToViewport({x:r.x,y:r.y}):{x:24,y:24};n.style.left=`${Math.max(8,o.x+12)}px`,n.style.top=`${Math.max(8,o.y+12)}px`}function cp(){let e=L("#designer-tip");e&&(e.hidden=!0)}function sc(e){let n=L("#designer-side"),t=L("#designer-side-body");if(!n||!t)return;document.body.classList.add("designer-open"),n.hidden=!1,L("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=G.filterNodes(i=>!W.getNodeState(i).isHidden);if(e==="table")t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(i=>`<tr class="${h.selected.has(i)?"selected":""}"><td><button type="button" data-id="${i}">${G.getNodeAttribute(i,"label")}</butt\
on></td><td>${G.getNodeAttribute(i,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Ao();return}else{let i=Kf(a.map(o=>G.getNodeAttribute(o,"item"))),r=Math.max(1,...i.map(o=>o[1]));t.innerHTML=i.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/r)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let i of t.querySelectorAll("button[data-id]"))i.onclick=()=>jt(i.dataset.id);W?.resize?.(),ut()}function IS(){if(!L("#designer-section"))return;oc(),L("#dz-apply-template").onclick=()=>{let n=L("#dz-node-type").value;n&&(h.designer.templates[n]={shape:L("#dz-shape").value,fontSize:Number(L("#dz-font").value)||13,color:L("#dz-color").value});let t=L("#dz-edge-type").value;t&&(h.designer.edgeTemplates[t]={color:L("#dz-edge-color").value}),h.designer.labelTemplate=L("#dz-label").value||"{label}",h.designer.tooltipTemplate=L("#dz-tooltip").value||"{label} \xB7 {type}",mi(),Mt(),xe()},L("#dz-filte\
r-type").onchange=n=>{h.designer.filterType=n.target.value,mi(),xe()};let e=()=>{h.designer.filterProperty=L("#dz-filter-prop").value.trim(),h.designer.filterValue=L("#dz-filter-value").value.trim(),mi(),xe()};L("#dz-filter-prop").onchange=e,L("#dz-filter-value").onchange=e,L("#dz-search").oninput=n=>{let t=n.target.value.trim().toLowerCase();h.designer.filterProperty=t?"label":"",h.designer.filterValue=t,xe(),t&&Eo(t)},L("#dz-tag-add").onclick=()=>{for(let n of h.selected)h.designer.tags=qf(h.designer.tags,n,L("#dz-tag").value);mi(),oc(),xe()},L("#dz-tag-filter").onchange=n=>{h.designer.tagFilter=n.target.value,mi(),xe()},L("#dz-chart").onclick=()=>sc("chart"),L("#dz-tree").onclick=()=>Ao(),L("#dz-table").onclick=()=>{let n=document.querySelector('#x-drawer .dtabs button[data-d="table"]');n?n.click():sc("table")}}function NS(){L("#layout-kind").innerHTML=Bf.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),L("#layout-kind").onchange=e=>{h.undo.push({kind:"lay\
out",layout:{...h.layout}}),h.layout.kind=e.target.value,Lt(),Mt(),Ue({full:!0})},L("#relayout").onclick=()=>Ue({full:!0}),L("#view-tree").onclick=()=>{h.linkedView==="tree"?Ti(""):Ao()},L("#view-table").onclick=()=>Ti(h.linkedView==="table"?"":"table");for(let e of["incremental","animate"])L("#"+e).checked=!!h.layout[e],L("#"+e).onchange=n=>{h.layout[e]=n.target.checked,Lt()};L("#layout-seed").value=h.layout.seed??1234,L("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,Lt(),Ue({full:!0})},L("#layout-time").value=h.layout.timeProperty||"",L("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,Lt(),h.layout.kind==="timeline"&&Ue({full:!0})},L("#layout-group").value=h.layout.groupBy||"",L("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,Lt(),h.layout.kind==="community"&&Ue({full:!0})},L("#spacing").value=h.layout.spacing,L("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),Lt()},L("#orientation").value=h.
layout.orientation,L("#orientation").onchange=e=>{h.layout.orientation=e.target.value,Lt(),Mt(),h.layout.kind==="hierarchy"&&Ue({full:!0})},L("#edge-routing")&&(L("#edge-routing").value=h.layout.routing||"auto",L("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,Lt(),Mt()}),L("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],Lt(),te(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Ue({full:!0})},L("#theme").onclick=()=>Gp(h.theme==="dark"?"light":"dark"),L("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?ic:Eo)(e.target.value),e.key==="Escape"&&(e.target.value="",ma())},L("#search-graph").onclick=()=>ic(L("#search").value),L("#pin").onclick=()=>{for(let e of h.selected)xi(e,!0);te(`Pinned ${h.selected.size}`)},L("#unpin").onclick=()=>{for(let e of h.selected)xi(e,!1)},L("#expand").onclick=()=>h.selected.size&&mo([...h.selected]),L("#more").onclick=()=>yi&&mo(yi.ids,yi.cursor),L("#coll\
apse").onclick=()=>h.selected.size&&Cp([...h.selected]),L("#path").onclick=Rp,L("#undo").onclick=up,L("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),kp(n.dataset.type))},L("#time").oninput=rc,L("#live").onchange=e=>{h.live=e.target.checked,h.live&&(L("#time").value=1e3,rc()),dt()},L("#style-edit").onclick=()=>{L("#style-dialog").showModal(),L("#style-json").value=JSON.stringify(h.styleConfig,null,2)},L("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(L("#style-json").value)}catch(t){L("#style-warnings").textContent="Not valid JSON: "+t.message;return}zn(n)},L("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await yp(),L("#style-json").value=JSON.stringify(h.styleConfig,null,2)},L("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-co\
nfig.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&ma(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),Tp()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),up()),e.key==="/"&&(e.preventDefault(),L("#search").focus()))})}function Lt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function up(){let e=h.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Wp(),Lt(),Mt(),Ue({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,xe()),e.kind==="collapse"&&(h.collapsed=e.collapsed,xe()),e.kind==="hidden"&&(h.manualHidden=e.hidden,xe()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,xe())}function Co({positions:e=!1}={}){let n=W.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(G.filterNodes((a,i)=>Number.isFinite(i.x)).map(a=>[a,[+G.getNodeAttribute(a,"x").toFixed(3),+G.getNodeAttribute(
a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,i])=>[a,{algo:i.request.algo,params:i.request.params,scope:i.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(L("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:pg(Mo(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function FS(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);_p.push(()=>{clearTimeout(t),n()})})}var Op=e=>new Promise(n=>setTimeout(n,e));function Ro(e,n=!0){W.
refresh();let t=e.map(l=>W.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?W.getCamera().reset({duration:400}):W.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,i=-1/0,r=1/0,o=-1/0;for(let l of t)a=Math.min(a,l.x),i=Math.max(i,l.x),r=Math.min(r,l.y),o=Math.max(o,l.y);let s={x:(a+i)/2,y:(r+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(i-a,o-r)*1.4)),angle:0};return n?W.getCamera().animate(s,{duration:450}):W.getCamera().setState(s)}var tc=null;function zS(){let e=W.framedGraphToViewport({x:0,y:0}),n=W.framedGraphToViewport({x:1,y:0}),t=W.framedGraphToViewport({x:0,y:1});return{sx:n.x-e.x||1,sy:t.y-e.y||1}}function GS(e,n,t,a){let i=e.map(s=>W.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(i.length<2)return i;let r=Dn(n,i[1]||i[0]),o=Dn(t,i[i.length-2]||i[i.length-1]);if(i[0]={...i[0],x:r.x,y:r.y,side:r.side},i[i.length-1]={...i[i.length-1],x:o.x,y:o.y,side:o.side},i.length>2&&h.layout.kind!=="circular"){Math.abs(i[1].x-i[0].x)<Math.abs(i[1].
y-i[0].y)?i[1]={...i[1],x:i[0].x}:i[1]={...i[1],y:i[0].y};let s=i.length;Math.abs(i[s-2].x-i[s-1].x)<Math.abs(i[s-2].y-i[s-1].y)?i[s-2]={...i[s-2],x:i[s-1].x}:i[s-2]={...i[s-2],y:i[s-1].y}}return i}function Lo(){if(!W||!h.style||h.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],n=[],t=[],a=[];h.routeScale||(h.routeScale=zS());let i=h.routeScale;G.forEachNode((g,p)=>{if(W.getNodeState(g).isHidden)return;let v=W.getNodeDisplayData(g);if(!v)return;let y=W.framedGraphToViewport({x:v.x,y:v.y}),m={id:g,x:y.x,y:y.y,r:v.size||p.size||6,label:p.label,name:p.label,type:p.nodeType||p.item?.type||"",fontSize:p.labelSize||13,priority:(h.selected.has(g)?1e3:0)+(h.hovered===g?800:0)+(p.size||6)};m.block=Ct(m,m.fontSize),e.push(m);let b=v.x*i.sx,x=v.y*i.sy;a.push({id:g,x:b,y:x,block:{x:b-m.block.w/2,y:x-m.block.h/2,w:m.block.w,h:m.block.h}})});let r=new Map(e.map(g=>[g.id,g])),o=new Map(a.map(g=>[g.id,g])),s=[];
h.layout.kind==="bundle"&&G.forEachEdge((g,p,v,y)=>{if(W.getEdgeState(g).isHidden)return;let m=r.get(v),b=r.get(y);!m||!b||s.push({id:g,x1:m.x,y1:m.y,x2:b.x,y2:b.y,group:p.item?.type||p.edgeType||v})});let l=h.layout.kind==="bundle"?Wf(s):null;G.forEachEdge((g,p,v,y)=>{if(W.getEdgeState(g).isHidden)return;let m=r.get(v),b=r.get(y),x=o.get(v),T=o.get(y);if(!m||!b||!x||!T)return;let S=l?.get(g);if(!S){let E=ol({x:x.x,y:x.y},{x:T.x,y:T.y},{routing:h.layout.routing||"auto",layoutKind:h.layout.kind,orientation:h.layout.orientation,sourceRadius:Math.max(x.block.w,x.block.h)/2,targetRadius:Math.max(T.block.w,T.block.h)/2,sourceBox:x.block,targetBox:T.block,obstacles:a.map(w=>w.block),sourceId:v,targetId:y,edgeType:p.item?.type||p.edgeType||"",center:h.layout.kind==="circular"?{x:a.reduce((w,_)=>w+_.x,0)/Math.max(1,a.length),y:a.reduce((w,_)=>w+_.y,0)/Math.max(1,a.length)}:null});S=GS(E,m.block,b.block,i)}let k=W.getEdgeState(g);t.push({id:g,points:S,color:p.color,dashed:!!p.dashed,arrow:p.head===
"arrow"||p.head==="both",width:(p.size||1)*(k.isHighlighted||k.isPath?2:1),highlight:!!(k.isHighlighted||k.isPath)}),p.label&&n.push({id:g,x1:m.x,y1:m.y,x2:b.x,y2:b.y,points:S,label:p.label,fontSize:p.labelSize||11})});let c=[...h.selected,...h.hovered?[h.hovered]:[]],u=G.filterEdges((g,p,v,y)=>{let m=W.getEdgeState(g);return m.isHighlighted||m.isPath||g===h.hoveredEdge?!0:!!(h.hovered&&(v===h.hovered||y===h.hovered))}),d=t.map(g=>({...g,source:G.source(g.id),target:G.target(g.id)})),f=Of({nodes:e,edges:n,forceNodes:c,forceEdges:u,blocks:!0,avoid:Cf(d,9)});G.forEachNode(g=>{let p=f.nodes.get(g);G.hasNode(g)&&G.mergeNodeAttributes(g,{labelPlanShow:p?p.show:!1,labelPlanSize:p?.fontSize||11,labelPlanPosition:p?.position||"right"})}),G.forEachEdge(g=>{let p=f.edges.get(g);G.mergeEdgeAttributes(g,{labelPlanShow:p?p.show:!1,labelPlanSize:p?.fontSize||11,labelPlanAngle:p?.angle??ni({})})}),h.labelPlan={nodes:f.nodes.size,edgesShown:[...f.edges.values()].filter(g=>g.show).length,edges:f.edges.
size,nodeShown:[...f.nodes.values()].filter(g=>g.show).length},h.labelPlanDetail=f,h.connectorPlan=Ef(d),HS(h.connectorPlan,e),h.crossingCounts={...rl(d),jumps:Af(h.connectorPlan),labelsOnCrossings:jS(f,h.connectorPlan)},W.refresh(),US(f,n,e,h.connectorPlan)}function OS(){let e=document.querySelector("#edge-label-layer");if(e)return e;let n=document.querySelector("main");return n?(e=document.createElement("canvas"),e.id="edge-label-layer",n.appendChild(e),e):null}function BS(e,n,t){if(!n||n.length<2)return;let a=n[n.length-1],i=n[n.length-2],r=a.x-i.x,o=a.y-i.y,s=Math.hypot(r,o)||1,l=r/s,c=o/s,u=-c,d=l;e.fillStyle=t,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function WS(e,n,t){let a=n.points;if(!a||a.length<2)return;let i=n.highlight?h.style?.colors?.hover||"#D97706":n.color||h.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=i,e.lineWidth=Math.max(1.15,n.width||1.15),e.lineJoin="miter",e.lineCap=
"butt",n.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let r=n.jumps||[];if(h.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(h.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(t&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,f=Math.hypot(u.x-c.x,u.y-c.y)||1,g=Math.min(8,d/2,f/2),p={x:c.x-(c.x-l.x)/d*g,y:c.y-(c.y-l.y)/d*g},v={x:c.x+(u.x-c.x)/f*g,y:c.y+(u.y-c.y)/f*g};e.lineTo(p.x,p.y),e.quadraticCurveTo(c.x,c.y,v.x,v.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=r.filter(d=>d.seg===o).sort((d,f)=>Math.abs(d.x-s.x)-Math.abs(f.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let f=d.up!==!1;u>0?e.
arc(d.x,d.y,d.radius,Math.PI,0,f):e.arc(d.x,d.y,d.radius,0,Math.PI,!f)}e.lineTo(l.x,l.y)}e.stroke(),n.arrow&&BS(e,a,i),e.restore()}function US(e,n,t=[],a=[]){let i=OS();if(!i||!W)return;let r=document.querySelector("#canvas")||i.parentElement,o=r.clientWidth,s=r.clientHeight,l=window.devicePixelRatio||1;(i.width!==Math.round(o*l)||i.height!==Math.round(s*l))&&(i.width=Math.round(o*l),i.height=Math.round(s*l),i.style.width=o+"px",i.style.height=s+"px");let c=i.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),h.map.mode==="map")return;let u=new Map(n.map(p=>[p.id,p])),d=new Map(t.map(p=>[p.id,p]));c.textAlign="center",c.textBaseline="middle";let f=h.style?.colors?.text||"#111827",g=h.style?.colors?.panel||"#FFFFFF";if(nl(h.layout.routing||"auto",h.layout.kind)){let p=ti(h.layout.routing||"auto",h.layout.kind)==="rounded";for(let v of a)WS(c,v,p)}for(let[p,v]of e.nodes){let y=d.get(p);if(!y)continue;let m=v.block||v.box,b=G.hasNode(p)&&G.getNodeAttribute(p,"color")||"#\
64748B",x=h.selected.has(p);if(c.fillStyle=g,c.strokeStyle=x?h.style?.colors?.select||"#D97706":b,c.lineWidth=x?2.5:1.5,c.fillRect(m.x,m.y,m.w,m.h),c.strokeRect(m.x+.5,m.y+.5,m.w-1,m.h-1),!v.show)continue;let T=Zr(y),S=Jr(y);c.fillStyle=f,c.font=`${v.fontSize}px system-ui, sans-serif`,ll(y,v.fontSize)?(c.fillText(T,m.x+m.w/2,m.y+m.h/2-6),c.fillStyle=h.style?.colors?.muted||"#5B6475",c.font=`${Math.max(11,v.fontSize-1)}px system-ui, sans-serif`,c.fillText(S,m.x+m.w/2,m.y+m.h/2+8)):c.fillText(T,m.x+m.w/2,m.y+m.h/2)}for(let[p,v]of e.edges){if(!v.show)continue;let y=u.get(p);if(!y)continue;let m=v.angle??ni(y),b=h.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(v.box.x+v.box.w/2,v.box.y+v.box.h/2),c.rotate(m),c.font=`${v.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-v.box.w/2-3,-v.box.h/2-2,v.box.w+6,v.box.h+4),c.fillStyle=f,c.fillText(y.label,0,0),c.restore()}}function $S(e){if(!W||!e?.length)return;let n=W.framedGraphToViewport({x:0,y:0}),t=W.framedGraphToViewport(
{x:1,y:1}),a=t.x-n.x||1,i=t.y-n.y||1;for(let r=0;r<8;r++){let o=!1;for(let s of e){if(!G.hasNode(s))continue;let l=W.getNodeDisplayData(s);if(!l)continue;let c=W.framedGraphToViewport({x:l.x,y:l.y}),u=Ct({id:s,x:c.x,y:c.y,label:G.getNodeAttribute(s,"label"),name:G.getNodeAttribute(s,"label"),type:G.getNodeAttribute(s,"nodeType")||"",fontSize:G.getNodeAttribute(s,"labelSize")||13},G.getNodeAttribute(s,"labelSize")||13),d=0,f=0;G.forEachNode(g=>{if(g===s||W.getNodeState(g).isHidden)return;let p=W.getNodeDisplayData(g);if(!p)return;let v=W.framedGraphToViewport({x:p.x,y:p.y}),y=Ct({id:g,x:v.x,y:v.y,label:G.getNodeAttribute(g,"label"),name:G.getNodeAttribute(g,"label"),type:G.getNodeAttribute(g,"nodeType")||"",fontSize:G.getNodeAttribute(g,"labelSize")||13},G.getNodeAttribute(g,"labelSize")||13),m=Math.min(u.x+u.w,y.x+y.w)-Math.max(u.x,y.x),b=Math.min(u.y+u.h,y.y+y.h)-Math.max(u.y,y.y);m<=2||b<=2||(m<b?d+=(c.x<v.x?-1:1)*(m+8):f+=(c.y<v.y?-1:1)*(b+8),o=!0)}),(d||f)&&G.mergeNodeAttributes(s,
{x:G.getNodeAttribute(s,"x")+d/a,y:G.getNodeAttribute(s,"y")+f/i})}if(!o)break;W.refresh()}}function HS(e,n){for(let t of e)for(let a of t.jumps||[]){let i=r=>n.some(o=>{let s=o.block;if(!s)return!1;let l=r?a.y-a.radius:a.y,c=r?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!i(!0)||i(!1)}}function jS(e,n){let t=n.flatMap(i=>i.jumps||[]),a=0;for(let i of e.edges.values()){if(!i.show)continue;let r=i.box;t.some(o=>r.x<o.x+o.radius&&r.x+r.w>o.x-o.radius&&r.y<o.y+o.radius&&r.y+r.h>o.y-o.radius)&&a++}for(let i of e.nodes.values()){if(!i.show)continue;let r=i.block||i.box;t.some(o=>o.x>r.x&&o.x<r.x+r.w&&o.y>r.y&&o.y<r.y+r.h)&&a++}return a}function ut(){tc||(tc=setTimeout(()=>{tc=null,Lo()},40))}async function Bp(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,L("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let r=await de(e.style.url);zn(r,!1),h.styleUrl=e.style.url}else e.style?.
inline?(zn(e.style.inline,!1),h.styleUrl=null):t&&zn(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,L("#pm-size").checked=h.pm.size,L("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&G.forEachNode(et));for(let r of[...h.pinned])G.hasNode(r)&&(h.pinned.delete(r),et(r));for(let r of e.pinned||[])G.hasNode(r)&&(h.pinned.add(r),et(r));e.time&&(L("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),rc()),e.layout&&(h.layout={...cl,...e.layout},Wp()),h.selected=new Set((e.selection||[]).filter(r=>G.hasNode(r))),xe(),xt(),await tT(e.map,{animate:n});let i=e.positions&&Object.keys(
e.positions).length?e.positions:null;if(i){for(let[r,o]of Object.entries(i))G.hasNode(r)&&G.mergeNodeAttributes(r,{x:o[0],y:o[1],placed:!0});Dt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let r=FS();Ue({full:!0}),await r,h.layout.animate&&await Op((h.layout.durationMs||400)+60)}W.refresh(),e.camera?n?await W.getCamera().animate(e.camera,{duration:450}):W.getCamera().setState(e.camera):await Ro(e.fit==="selection"&&h.selected.size?[...h.selected]:G.filterNodes(r=>!W.getNodeState(r).isHidden),n),Mt(),wo(),fc(),h.core&&await VS(e.analysis)}async function VS(e){let n=h.enc.size||h.enc.color||h.enc.edge;h.enc={size:null,color:null,edge:null};let t=new Map;for(let[a,i]of Object.entries(e||{})){if(!i?.algo)continue;let r=JSON.stringify([i.algo,i.params||{},i.scope||"all"]);t.has(r)||t.set(r,{x:i,chs:[]}),t.get(r).chs.push(a)}for(let{x:a,chs:i}of t.values())await Rt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:i});n&&!t.size&&(Mt(),ui())}function Wp(){L("#lay\
out-kind").value=h.layout.kind,L("#spacing").value=h.layout.spacing,L("#orientation").value=h.layout.orientation,L("#edge-routing")&&(L("#edge-routing").value=h.layout.routing||"auto"),L("#incremental").checked=!!h.layout.incremental,L("#animate").checked=!!h.layout.animate,L("#layout-seed").value=h.layout.seed??1234,L("#layout-time").value=h.layout.timeProperty||"",L("#layout-group").value=h.layout.groupBy||""}var ki={list:[],presentations:[]};async function hn(){let e=await de("/api/explore/views");ki.list=e.views,ki.presentations=e.presentations;let n=L("#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(a=>`<option value="${Q(a.id)}" ${a.id===t?"selected":""} title="${Q(a.description||"")}">${Q(a.name)}</option>`).join(""),L("#views-empty").hidden=e.views.length>0,e}async function _i(e,{animate:n=!0,updateUrl:t=!0}={}){let a=await de(`/api/explore/views/${encodeURIComponent(e)}`);if(await Bp(a.state,{animate:n}),h.currentView=a,t&&!h.presenting){let i=new URL(location.
href);i.searchParams.set("view",a.id),history.replaceState(null,"",i)}return L("#view-list").value=a.id,L("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function Up(e,{description:n="",positions:t=L("#view-positions").checked,id:a}={}){let i=await de("/api/explore/views",{id:a,name:e,description:n,state:Co({positions:t})});return h.currentView=i.view,await hn(),L("#view-current").textContent=i.view.name,te(`Saved view "${i.view.name}"`),i.view}async function $p(e=h.currentView?.id){if(!e)return te("Load or save a view first");let n=await gc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Co({positions:L("#view-positions").checked})});return h.currentView=n.view,te(`Updated "${n.view.name}"`),n.view}async function Hp(e,n){let t=await gc("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await hn(),h.currentView?.id===e&&(h.currentView=t.view,L("#view-current").textContent=n),t.view}async function jp(e){await gc("DELETE",`/api/exp\
lore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,L("#view-current").textContent=""),await hn()}var Vp=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function gc(e,n,t){let a=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),i=await a.json().catch(()=>({}));if(!a.ok)throw new Error(i.error||a.statusText);return i}function qS(){let e=()=>L("#view-list").value||null;L("#view-list").ondblclick=()=>e()&&_i(e()).catch(n=>te(n.message)),L("#view-load").onclick=()=>e()?_i(e()).catch(n=>te(n.message)):te("Pick a view"),L("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await Up(n).catch(t=>te(t.message))},L("#view-update").onclick=()=>$p().catch(n=>te(n.message)),L("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",ki.list.find(a=>a.id===n)?.name||"");t&&await Hp(n,t).catch(a=>te(a.message))},
L("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${ki.list.find(t=>t.id===n)?.name}"?`)&&await jp(n).catch(t=>te(t.message))},L("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return te("Pick a view");let t=Vp(n);try{await navigator.clipboard.writeText(t),te("Link copied: "+t)}catch{prompt("Link to this view",t)}},L("#view-export").onclick=async()=>{let n=await de("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},L("#view-import").onclick=()=>L("#view-import-file").click(),L("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let a=await de("/api/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await hn(),te(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){te("Import failed: "+a.message)}n.target.value=""}},L("#present").onclick=()=>h.presenting?
lc():pc(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,a=!0;t==="ArrowRight"||t==="PageDown"||t===" "?cc(1):t==="ArrowLeft"||t==="PageUp"?cc(-1):t==="Home"?wi(0):t==="End"?wi((h.present?.viewIds.length||1)-1):t==="Escape"?lc():a=!1,a&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function pc(e=ve.get("deck")){let n=await hn(),t=e&&n.presentations.find(i=>i.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(i=>i.id)};h.presenting=!0,document.body.classList.add("presenting"),L("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},W.setSetting?.("labelDensity",.35),W.resize?.(),W.refresh();let a=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await wi(a>=0?a:0):mc(),document.body.dataset.presenting="1"}function lc(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,L("#pr\
esent").textContent="Present",h.present=null,W.setSetting?.("labelDensity",.85),W.resize?.(),W.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var dp=Promise.resolve();function cc(e){if(!h.present)return;let n=h.present.viewIds.length;return wi(Math.max(0,Math.min(n-1,h.present.i+e)))}function wi(e){return dp=dp.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await _i(h.present.viewIds[e],{updateUrl:!1}).catch(n=>te(n.message)),mc(),document.body.dataset.slide=String(e))})}function mc(){let e=h.currentView,n=e?.state?.presenter||{};L("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",L("#present-caption").textContent=n.caption||e?.description||"",L("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",L("#present-legend").
innerHTML=KS()}function KS(){let e=new Map;G.forEachNode((c,u)=>{W.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let n=h.style.legend(e),t=h.symbols?.legend?.(e)||null,a=(t?.types||n).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Q(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),i=new Map;G.forEachEdge((c,u)=>{W.getEdgeState(c).isHidden||i.set(u.item.type,(i.get(u.item.type)||0)+1)});let o=XS().filter(c=>i.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Q(c.label)}</span><span class="pl-c">${i.get(c.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Q(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${Q(h.styleConfig?.legend?.title||
"Types")}</h3>${a}`:""}${o?`<h3>${Q(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Q(l)}</p>`:""}`}function XS(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(i=>({type:i.type,label:i.label||i.type,color:h.style.linkStyle({kind:"link",type:i.type,properties:{}}).color,dash:!1}));let t=[],a=new Set;for(let i of e.rules||[]){let r=i.when?.type;if(i.when?.kind!=="link"||typeof r!="string"||a.has(r)||!i.apply?.color)continue;a.add(r);let o=h.style.linkStyle({kind:"link",type:r,properties:{}});t.push({type:r,label:n[r]||r,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>Ci.get(e)?.dataUrl||null,legend(e){let n=h.style.symbols;if(!n)return null;let t=h.style.legend(e).map(i=>({...i,img:i.symbol?h.symbols.img(i.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(i=>({label:i.label,img:h.symbols.img(Xa({id:"",properties:{}},i.apply||
{},n,i.fill||"#7A8599"))})).filter(i=>i.label);return{types:t,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let a=t.apply?.glyph;typeof a=="string"&&a.includes("/")&&n.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function YS(){qS(),await hn().catch(n=>console.warn("views",n));let e=ve.get("view");e&&await _i(e,{animate:!1}).catch(n=>{te(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&ai(h.map.mode).run&&Ue({full:!0})}),await lm(),ve.get("present")==="1"&&await pc()}window.__explore={graph:G,store:ba,S:h,get renderer(){return W},core:oo,applyVisibility:xe,applyHighlight:xt,searchView:Eo,searchGraph:ic,expand:mo,collapse:Cp,toggleType:kp,setTheme:Gp,runLayout:Ue,applyStyleConfig:zn,select:jt,clearSelection:ma,neighborhood:Vs,findPath:Rp,pin:xi,
captureState:Co,applyViewState:Bp,loadView:_i,saveView:Up,updateView:$p,renameView:Hp,deleteView:jp,refreshViews:hn,enterPresenter:pc,exitPresenter:lc,stepSlide:cc,goSlide:wi,viewUrl:Vp,views:ki,fitCamera:Ro,get atlas(){return Ci}};async function hp(){try{let e=[];G.forEachNode(r=>{e.length<2e4&&e.push(r)});let n=await de("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let a=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(r=>JSON.stringify(t[r])!==JSON.stringify(n.metrics[r])));a.forEach(et),a.size&&W?.refresh();let i=n.stats?.job||{};L("#pm-status").textContent=`Flink ${i.flinkVersion||""} \xB7 ${i.status||"?"} \xB7 ${i.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){L("#pm-status").textContent="processor: "+e.message}}async function ZS(){if((await de("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,L("#stream-metrics").hidden=!1;for(let n of["size",
"alerts"])L("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,G.forEachNode(et),W?.refresh()};await hp(),setInterval(hp,Number(ve.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var qp=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function yc(){let e=new Map;G.forEachEdge((n,t,a,i)=>{t.item?.type==="RESOLVES_TO"&&e.set(a,i)}),h.er.recEntity=e,h.er.dirty=!1}function Kp(){for(let n of h.er.proj)G.hasEdge(n)&&G.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;G.forEachEdge((n,t,a,i)=>{let r=t.item;if(!r||qp.has(r.type)||t.projected)return;let o=h.er.recEntity.get(a)||(G.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(i)||(G.getNodeAttribute(i,"item")?.type==="Entity"?i:null);if(!o||!s||o===s||o===a&&s===i)return;let l=`proj:${r.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:r.type,n:1})});for(let[n,t]of e){if(!G.hasNode(t.ea)||!G.hasNode(t.eb))continue;let a={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type}\
 \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};G.addEdgeWithKey(n,t.ea,t.eb,{item:a,projected:!0}),h.er.proj.add(n),Ai(n)}}function vo(e){h.er.view=e,h.er.dirty&&yc(),Kp(),xe(),W?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);Xp()}var nc=null;function JS(e){e.some(n=>n.upserts?.some(t=>qp.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!nc&&(nc=setTimeout(()=>{nc=null,yc(),h.er.view==="entities"&&Kp(),h.er.view!=="all"&&xe(),Xp()},300)))}function Xp(){let e=0,n=0,t=0;G.forEachNode((a,i)=>{i.item?.type==="Entity"&&(e++,i.item.properties?.recordCount>1&&n++)}),G.forEachEdge((a,i)=>{i.item?.type==="POSSIBLY_SAME"&&t++}),L("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matche\
s${h.er.engine?" \xB7 "+h.er.engine:""}`}var go=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function fp(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${Q(a.level||"")}"><th>${Q(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/t*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${n&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Q(a.a??"\u2205")} <span class="muted">vs</span> ${Q(a.b??"\u2205")}<br><span class="muted">${Q(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Yp(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(i=>G.hasNode(i)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let a=i=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=i,L("#details").append(t))};try{if(n.length===2){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return a(`<h3>Why: ${Q(c.decision)}</h3><p class="small">score <b>${go(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<br>${Q(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Q(c.engine||"")}</p>
        ${fp(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let i=G.getNodeAttribute(n[0],"item");if(i.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let r=await de(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=r.records.map(c=>`<tr class="er-rec" data-id="${Q(c.id)}"><td>${Q(c.dataSource)}</td><td>${Q(c.recordId)}</td><td>${Q(c.label)}</td><td class="num">${c.matchedWith?go(c.score):"\u2013"}</td><td class="small">${Q(c.matchKey||"")}</td></tr>`).join(""),s=r.possible.map(c=>`<li><a href="#" data-goto="${Q(c.entityId)}">${Q(c.label||c.entityId)}</a> ${go(c.score)} <span class="muted small">${Q(c.matchKey||"")}</span></li>`).join(""),l="";if(i.type!=="Entity"){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched wi\
th ${Q(c.b||"\u2013")} at <b>${go(c.score)}</b> ${Q(c.matchKey||"")}</p>${fp(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Q(r.entity.id)}">${Q(r.entity.label)}</a> \xB7 ${Q(r.entity.entityType)} \xB7 <b>${r.entity.recordCount}</b> record${r.entity.recordCount===1?"":"s"} from ${r.entity.dataSources.map(Q).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${r.history?.length?`<h4>History</h4><ul class="small">${r.history.map(c=>`<li>${Q(c.at.slice(11,19))} ${Q(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of t.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;G.hasNode(d)&&(jt(d),po(d))};for(let c of t.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;G.hasNode(u)&&(h.er.view==="entities"&&vo("all"),jt(u),po(u))}}catch(i){a(`<p class="muted small">entity resolution: ${Q(i.message)}</p>`)}}async function QS(){let e=await de("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,L("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>vo(n.dataset.v);L("#er-possible").onchange=n=>{h.er.possible=n.target.checked,xe(),W?.refresh()},yc(),vo(h.er.view)}}window.__explore.setErView=vo;window.__explore.erDetails=Yp;var bo={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"\
rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Ri(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let a=gl(n);return h.map.geo.set(e,{v:n.version,it:n,g:a}),a}function Do(){let e=[];return G.forEachNode((n,t)=>{if(W.getNodeState(n).isHidden)return;let a=Ri(n,t.item);a&&e.push({id:n,lat:a.lat,lon:a.lon})}),e}var bt=0;function fn(){let e=performance.now();if(e-bt<200)return;bt=e,h.map.dirty=!1;let n=[],t=new Map,a=Math.max(.45,Sp(G.order));G.forEachNode((r,o)=>{if(W.getNodeState(r).isHidden)return;let s=Ri(r,o.item);s&&(t.set(r,s),n.push({id:r,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||r}))});let i=[];h.map.links&&G.forEachEdge((r,o,s,l)=>{if(i.length>=3e4||W.getEdgeState(
r).isHidden)return;let c=t.get(s),u=t.get(l);c&&u&&s!==l&&i.push({id:r,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,i),Zp(),vc(),Ei()}function Zp(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],a=G.hasNode(t)&&Ri(t,G.getNodeAttribute(t,"item")),i=h.map.view.map;a&&i&&!i.getBounds().contains([a.lon,a.lat])&&i.easeTo({center:[a.lon,a.lat],duration:600})}}function vc(){let e=h.map.view?.stats();e&&(L("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,dt())}function eT(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((n,t)=>{e.addEventListener("load",()=>n(),{once:!0}),e.addEventListener("error",()=>t(new Error("map stylesheet failed")),
{once:!0})})}async function Li(){return h.map.view?h.map.view:h.map.loading||=(async()=>{await eT(),h.map.config||=await de("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:L("#map"),config:h.map.config,basemap:ve.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:bo[h.theme]||bo.dark,symbolUrl:a=>{let i=Ci.cache.get(a);return i?.ready?i.dataUrl:null},onSelect:(a,i)=>a?jt(a,i):ma(),onCellSelect:(a,i,r)=>{i||h.selected.clear();for(let o of a)G.hasNode(o)&&h.selected.add(o);h.pathIds=null,xt(),L("#map-cell").textContent=`${r.kind.toUpperCase()} ${r.cell}: ${r.count} node${r.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",bc();let i=L("#layers-notice");i&&(L("#layers-notice-text").textContent=a,i.hidden=!1,vt())},onOsint:a=>sm(a),onConvergence:a=>gT(a)});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,
t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,L("#map-basemap").value=ve.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,bt=0,fn(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(Do()),document.body.dataset.mapReady="1",tm(),t})().catch(e=>{throw h.map.loading=null,te("Map failed to load: "+e.message),e})}async function tT(e,{animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],a=Tl({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let i=L("#map-basemap")?.value;Jp(a),h.map.camera=e.camera||null,Gn(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await va(e.mode),a.basemap&&a.basemap!==i&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),bt=0,fn(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(Do(),n),n&&await Op(500),h.map.heat&&await xo()):await va("graph"),dt()}async function va(e,{
fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Ue({full:!0}),h.scale&&lt();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(L("#map").hidden=e==="graph",L("#map-section").hidden=e==="graph",W?.resize?.(),W?.refresh(),e!=="graph"){let t=await Li();t.resize(),h.map.dirty=!0,bt=0,fn(),n&&t.fitTo(Do())}Lo()}function Gn(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),L("#map-res").min=t[0],L("#map-res").max=t[1]),L("#map-grid").value=e,L("#map-res").value=h.map.grid.resolution,L("#map-res").disabled=e==="none",L("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",L("#map-cell").textContent="",h.map.view?.setGrid(
h.map.grid),h.map.heat&&xo(),vc()}async function xo(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await de(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){L("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),L("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){L("#map-heat-status").textContent="heat: "+e.message}}function nT(){for(let n of document.querySelectorAll("#view-mode button"))n.onclick=()=>va(n.dataset.m,{fit:!h.map.view}).catch(()=>{});L("#map-grid").onchange=n=>{Gn(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),vt()},L(
"#map-res").oninput=n=>{Gn(h.map.grid.kind,Number(n.target.value)),vt()},L("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),vt(),dt()},L("#map-cluster").checked=!!h.map.cluster,L("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),vt(),dt()},L("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,bt=0,vt(),dt()},L("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>G.hasNode(n)&&Ri(n,G.getNodeAttribute(n,"item"))).filter(Boolean):Do(),!0),L("#map-basemap").onchange=async n=>{await Li(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,bt=0,fn(),vc(),vt()},L("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&Gn("h3",h.map.config?.streamGeoResolution??4),xo(),vt(),dt()};let e=L("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,vt(),dt()}),setInterval(()=>{h.map.heat&&
xo()},Number(ve.get("heatEvery"))||2e3)}function Di(){let e={};for(let n of ln)n.origin==="external"&&n.kind==="toggle"&&(e[n.id]=!!document.getElementById(n.control)?.checked);return e}function Mo(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:L("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:Di(),osintStatus:h.map.osintStatus}}function aT(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function Jp(e){if(h.map.links=e.links!==!1,L("#map-links").checked=h.map.links,h.map.points=e.points!==!1,L("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,L("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,L("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.
ports,L("#map-ports")&&(L("#map-ports").checked=h.map.ports),e.osint)for(let[n,t]of Object.entries(e.osint)){let a=vl.get(n),i=a&&document.getElementById(a.control);i&&(i.checked=!!t)}e.basemap&&L("#map-basemap")&&(L("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",bc(),em()}function bc(){let e=h.map.projection==="globe",n=L("#proj-flat"),t=L("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function vt(){if(h.presenting||!location?.href)return;let e=mg(location.href,Mo());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function dt(){let e=h.map.view?.stats(),n=Mo(),t=aT();for(let a of ln){let i=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(i&&i.dataset.available!=="0"){let u=ug(a);i.dataset.search=u.search,
i.title=u.title}let r=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=bl(a,n),c=hg(a,{live:n.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(r&&(r.textContent=c||"",r.hidden=!c),i&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(i.title=`${i.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?xl({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):xl({entry:a,on:l,count:fg(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","public-osint","reference"]){let i=document.querySelector(`[data-oncount="${a}"]`);i&&(i.textContent=`${dg(a,n,t)} on`)}}function Qp(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#\
layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!a||a.hidden||a.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let a=[...t.querySelectorAll(".layer-row")].filter(i=>i.dataset.available!=="0");t.hidden=n?!a.some(i=>!i.hidden):!1}}function iT(){dt();let e=L("#layers-search");e&&(e.oninput=()=>Qp(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let n=L("#proj-flat"),t=L("#proj-globe");n&&(n.onclick=()=>mp("flat")),t&&(t.onclick=()=>mp("glob\
e"));let a=L("#layers-notice-dismiss");if(a&&(a.onclick=()=>{L("#layers-notice").hidden=!0}),t){let l=yg({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=l.disabled,l.disabled&&(t.title=l.title)}for(let l of ln){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{vt(),em()})}let i=L("#convergence-toggle"),r=L("#convergence-res"),o=L("#convergence-graph"),s=()=>{fT().catch(()=>{})};i&&(i.onchange=s),r&&(r.onchange=s),o&&(o.onchange=s)}var gp=0;async function em(){let e=++gp,n=L("#osint-disabled");if(h.map.externalEnabled===!1){n&&(n.hidden=!1),Ei();return}let t=Di();for(let a of ln)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!t[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let r=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==gp)return;if(r.freshness==="disabled"||r.error==="disabled"){h.map.externalEnabled=!1,n&&(n.hidden=!1,n.textContent=r.message||ag);return}h.map.osintStatus[a.id]=
r,h.map.view&&h.map.view.setOsint(a.id,Qr(r.items||[],h.timeCut))}catch(i){h.map.osintStatus[a.id]={freshness:"error",error:i.message,count:0,items:[],stale:!1}}}Po(),dt(),Ei()}function tm(){let e=Di();for(let n of ln){if(n.origin!=="external"||!e[n.id])continue;let t=h.map.osintStatus?.[n.id];t&&h.map.view&&h.map.view.setOsint(n.id,Qr(t.items||[],h.timeCut))}Po(),Ei()}function rT(e,n){return(h.map.osintStatus?.[e]?.items||[]).find(t=>t.itemId===n)||null}function Po(){let e=L("#osint-list");if(!e)return;let n=og(h.map.osintStatus,{toggled:Di(),timeCut:h.timeCut});if(!n.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,_g(e,{sections:n.sections.map(t=>({...t,items:t.items.map(a=>({...a,full:rT(t.id,a.itemId)||{...a,layerId:t.id}}))})),picked:h.osintPick,onToggle:(t,a)=>{a?h.osintPick.add(t):h.osintPick.delete(t),Po()},onOpen:t=>sm(t),onExtract:t=>im(t),model:{state:On(),handlers:So}})}function On(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"a\
sk-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function oT(){let e=On(),n=e.activeName;for(let t of e.view?.groups||[]){let a=(t.models||[]).find(i=>i.name===n);if(a)return a}return(e.models||[]).find(t=>t.name===n)||null}function dn(){let e=L("#osint-model-strip");e&&to(e,On(),So);let n=L("#models-panel");n&&L("#models-dialog")?.open&&wl(n,On(),So),Po()}async function sT(){try{let e=await uc("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),dn()}catch{}}function nm(e){e&&(h.models.settingsOpen=!0);let n=L("#models-dialog"),t=L("#models-panel");t&&wl(t,On(),So),n?.showModal?.()}var So={onSelect:e=>{lT(e)},onExport:e=>{h.models.exportOptIn=e===!0,dn()},onOpen:()=>nm(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,dn()},onBackup:e=>{pp(e,On().backupModels||
[])},onBackupModels:e=>{pp(On().backupPolicy||"ask-first",e)},onUseInstalled:e=>{am(e)},onConnect:e=>{cT(e)},onTest:e=>{uT(e)}};async function lT(e){if(h.models.exportOptIn=!1,!e){dn();return}if(e.startsWith("installed:")){await am(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await uc("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(n){te(n.message)}dn()}async function pp(e,n){try{h.models.catalog=await de("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:n||[]}),dn()}catch(t){te(t.message)}}async function am(e){h.models.exportOptIn=!1;try{h.models.catalog=await de("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),dn()}catch(n){te(n.message)}}async function cT(e){try{h.models.catalog=await de("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.
catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),dn()}catch(n){te(n.message)}}async function uT(e){try{let n=await de("/api/explore/models/test",{name:e||h.models.activeName});te(n.message||(n.keyConfigured?"Key detected":"Checked"))}catch(n){te(n.message)}}async function im(e){let n=e?.length?e:Al(h.osintPick);if(!n.length||n.length>10){te("Select 1 to 10 OSINT items");return}let t=oT();if(t?.locality==="remote"&&h.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:n,exportOptIn:t?.locality==="remote"&&h.models.exportOptIn===!0};t?.name&&!String(t.name).startsWith("installed:")&&(a.model=t.name);try{await de("/api/explore/osint/extract",a),await rm(),te(`Staged ${n.length} OSINT item${n.length===1?"":"s"} for review`)}catch(i){te(i.message)}}async function rm(){let e=L("#osint-extract-drawer");if(!e)return;let n=await de(
"/api/explore/osint/extracts");e.hidden=!1,wg(e,n,async t=>{try{let a=await de("/api/explore/osint/extracts/review",t);t.decision==="accept"&&await dT(a),await rm()}catch(a){te(a.message)}})}async function dT(e){if(h.sessionId)try{hc(await de(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(bt=0,fn());let n=e?.entities?.length||0;te(n?`Accepted ${n} ${n===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function xc(){return!!L("#convergence-toggle")?.checked}function hT(){if(!L("#convergence-graph")?.checked||!W?.getNodeState)return[];let e=[];return G.forEachNode((n,t)=>{if(W.getNodeState(n).isHidden)return;let a=Ri(n,t.item);if(!a)return;let i=_o(t.item);e.push({itemId:n,title:Pn(t.item),time:i==null?null:new Date(i).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function fT(){xc()&&!h.map.view&&await Li(),Ei()}function Ei(){if(!xc()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=
null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),To(),Cl([]);return}let n=h.map.view;if(!n?.evaluateConvergence)return;let t=Di(),a=h.map.externalEnabled!==!1,i={},r={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))r[l]=c?.items||[];for(let[l,c]of Object.entries(t))i[l]=a&&c===!0;let o=n.evaluateConvergence({on:!0,byLayer:r,enabled:i,graphNodes:hT(),includeGraph:!!L("#convergence-graph")?.checked,resolution:Number(L("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:vi}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.convergenceDrawn=!0,Cl(o.flags),s!==h.map.convergenceSig&&(h.map.convergenceSig=s,n.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=
null),To(),Sc())}function To(){let e=L("#convergence-list"),n=document.querySelector('[data-oncount="convergence"]'),t=xc(),a=t?h.map.convergence?.flags||[]:[];if(n&&(n.textContent=t?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!t){e.hidden=!0,om();return}if(e.hidden=!1,!a.length){let r=document.createElement("p");r.className="muted",r.textContent="No flagged cells",e.append(r);return}let i=document.createElement("ul");for(let r of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${r.priority} \xB7 score ${r.score} \xB7 ${r.cell}`,h.map.convergenceCell===r.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=r.cell,To(),Sc()},o.append(s),i.append(o)}e.append(i)}function om(){let e=L("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function gT(e){h.map.convergenceCell=e,To(),Sc()}function Sc(){let e=L("#convergence-card"),n=(h.map.convergence?.flags||
[]).find(r=>r.cell===h.map.convergenceCell);if(!e||!n||!h.map.view?.describeConvergence){n||om();return}let t=h.map.view.describeConvergence(n);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${t.cell}`;let i=document.createElement("p");if(i.textContent=`${t.priority} \xB7 score ${t.score}`,e.append(a,i),t.externalLabel){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.externalLabel,e.append(r)}if(t.trust){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.trust,e.append(r)}for(let r of t.groups||[]){let o=document.createElement("p");o.textContent=r.label,e.append(o);let s=document.createElement("ul");for(let l of r.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function sm(e){
let n=rg(e,h.selected).card,t=L("#osint-card");if(!t)return;t.hidden=!1,t.replaceChildren();let a=document.createElement("strong");a.textContent=n.title;let i=document.createElement("p");i.textContent=[n.provider,n.time,n.license,n.attribution].filter(Boolean).join(" \xB7 ");let r=document.createElement("p");if(r.className="osint-untrusted",r.textContent=n.label,t.append(a,i,r),n.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=n.locationLabel,t.append(s)}if(n.link){let s=document.createElement("a");s.href=n.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=n.link,t.append(s)}let o=L("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>im([{layerId:e.layerId,itemId:e.itemId}]))}async function mp(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",bc(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),vt())}async function lm(){if(!h.map.urlPending)return;h.map.urlPending=
!1;let e=Sl(ve);if(!e.hasLayers&&e.proj==null)return;let n=[],t=Tl({saved:Mo(),url:e,webgl:h.map.webgl!==!1,warnings:n});ve.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(ve.get("res")))&&(t.grid.resolution=Number(ve.get("res"))),h.map.layerWarnings=n;let a=L("#map-basemap")?.value;Jp(t),Gn(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==a&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,bt=0,fn()),dt()}async function pT(){if(h.map.webgl=vg(),nT(),iT(),bg().catch(()=>{}),h.map.config=await de("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(L("#map-heat-row").hidden=!1,L("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=L("#map-ports-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=Sl(ve);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=ve.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,
resolution:Number(ve.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}Gn(h.map.grid.kind,h.map.grid.resolution),ve.get("view")||await lm(),h.map.mode!=="graph"?await va(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",dt(),Qp(L("#layers-search")?.value||"")}window.__explore.setMapMode=va;window.__explore.setGrid=Gn;window.__explore.ensureMap=Li;window.__explore.mapSync=()=>{bt=0,fn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){let n=de("/api/explore/core/config").catch(()=>null);await yp(),await new Promise(i=>requestAnimationFrame(i)),L("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",dc(),NS(),IS();let t=await n;Pl({config:t,S:h,graph:G,store:ba,api:de,toast:te,setStatus:ya,addItems:Si,applyVisibility:xe,applyHighlight:xt,restyleNode:et,restyleEdge:Ai,restyleAll:Mt,select:jt,clearSelection:ma,selectAllVisible:Tp,pin:xi,fitCamera:Ro,focusNode:po,
runLayout:Ue,captureState:Co,refreshViews:()=>hn(),renderer:()=>W,label:i=>Pn(G.getNodeAttribute(i,"item"))}),qg({config:t,S:h,graph:G,api:de,toast:te,setStatus:ya,applyVisibility:xe,addItems:Si,animateTo:Ep,renderer:()=>W,core:oo}),window.__explore.scale=lo;let a=ve.get("scope")||t?.scope||"auto";if(h.core.scope=a==="focus"||a==="auto"&&t&&t.counts.nodes>t.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await AS(),h.core.scope==="focus"){let i=ve.get("seeds")?.split(",").filter(Boolean)||[];i.length?await Qe(i,{hops:Number(ve.get("hops")||1),maxNodes:Number(ve.get("max")||L("#expand-limit").value||500),quiet:!0}):te(`Large graph (${t?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),li()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||G.order>h.scale.autoAbove))&&await fi(),ga(),h.scale.bundle.on&&ho(!0),ZS().catch(i=>console.warn("processor overlay",i)),QS().catch(i=>console.warn(
"entity resolution",i));for(let i of["nodeAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])G.on(i,ut);requestAnimationFrame(zp),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",oc(),requestAnimationFrame(()=>{Cg({$:L,toast:te,ensureMap:Li,setMapMode:va,mapView:()=>h.map.view,send:uc});let i=()=>nm(!1),r=L("#models-brain");r&&(r.onclick=i);let o=L("#models-layers");o&&(o.onclick=i);let s=L("#models-close");s&&(s.onclick=()=>L("#models-dialog")?.close?.()),sT()}),await pT().catch(i=>console.warn("map",i)),document.body.dataset.mapInit="1",await YS(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
