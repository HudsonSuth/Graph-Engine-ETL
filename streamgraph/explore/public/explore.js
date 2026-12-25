var Nk=Object.create;var au=Object.defineProperty;var Fk=Object.getOwnPropertyDescriptor;var zk=Object.getOwnPropertyNames;var Ok=Object.getPrototypeOf,Gk=Object.prototype.hasOwnProperty;var Se=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},ru=(e,t)=>{for(var n in t)au(e,n,{get:t[n],enumerable:!0})},Bk=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of zk(t))!Gk.call(e,r)&&r!==n&&au(e,r,{get:()=>t[r],enumerable:!(a=Fk(t,r))||a.enumerable});return e};var He=(e,t,n)=>(n=e!=null?Nk(Ok(e)):{},Bk(t||!e||!e.__esModule?au(n,"default",{value:e,enumerable:!0}):n,e));var zn=Se((mN,iu)=>{"use strict";var Qa=typeof Reflect=="object"?Reflect:null,$g=Qa&&typeof Qa.apply=="function"?Qa.apply:function(t,n,a){return Function.prototype.apply.call(t,n,a)},Uo;Qa&&typeof Qa.ownKeys=="function"?Uo=Qa.ownKeys:Object.getOwnPropertySymbols?Uo=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:Uo=function(t){return Object.getOwnPropertyNames(t)};function $k(e){console&&console.warn&&console.warn(e)}var Wg=Number.isNaN||function(t){return t!==t};function Ce(){Ce.init.call(this)}iu.exports=Ce;iu.exports.once=jk;Ce.EventEmitter=Ce;Ce.prototype._events=void 0;Ce.prototype._eventsCount=0;Ce.prototype._maxListeners=void 0;var Ug=10;function Wo(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Funct\
ion. Received type '+typeof e)}Object.defineProperty(Ce,"defaultMaxListeners",{enumerable:!0,get:function(){return Ug},set:function(e){if(typeof e!="number"||e<0||Wg(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Ug=e}});Ce.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};Ce.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||Wg(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function Hg(e){return e._maxListeners===void 0?Ce.defaultMaxListeners:e._maxListeners}
Ce.prototype.getMaxListeners=function(){return Hg(this)};Ce.prototype.emit=function(t){for(var n=[],a=1;a<arguments.length;a++)n.push(arguments[a]);var r=t==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(n.length>0&&(o=n[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[t];if(l===void 0)return!1;if(typeof l=="function")$g(l,this,n);else for(var c=l.length,u=Xg(l,c),a=0;a<c;++a)$g(u[a],this,n);return!0};function jg(e,t,n,a){var r,i,o;if(Wo(n),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",t,n.listener?n.listener:n),i=e._events),o=i[t]),o===void 0)o=i[t]=n,++e._eventsCount;else if(typeof o=="function"?
o=i[t]=a?[n,o]:[o,n]:a?o.unshift(n):o.push(n),r=Hg(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=o.length,$k(s)}return e}Ce.prototype.addListener=function(t,n){return jg(this,t,n,!1)};Ce.prototype.on=Ce.prototype.addListener;Ce.prototype.prependListener=function(t,n){return jg(this,t,n,!0)};function Uk(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function qg(e,t,n){var a={fired:!1,wrapFn:void 0,target:e,type:t,listener:n},r=Uk.bind(a);return r.
listener=n,a.wrapFn=r,r}Ce.prototype.once=function(t,n){return Wo(n),this.on(t,qg(this,t,n)),this};Ce.prototype.prependOnceListener=function(t,n){return Wo(n),this.prependListener(t,qg(this,t,n)),this};Ce.prototype.removeListener=function(t,n){var a,r,i,o,s;if(Wo(n),r=this._events,r===void 0)return this;if(a=r[t],a===void 0)return this;if(a===n||a.listener===n)--this._eventsCount===0?this._events=Object.create(null):(delete r[t],r.removeListener&&this.emit("removeListener",t,a.listener||n));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===n||a[o].listener===n){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():Wk(a,i),a.length===1&&(r[t]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",t,s||n)}return this};Ce.prototype.off=Ce.prototype.removeListener;
Ce.prototype.removeAllListeners=function(t){var n,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[t]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(n=a[t],typeof n=="function")this.removeListener(t,n);else if(n!==void 0)for(r=n.length-1;r>=0;r--)this.removeListener(t,n[r]);return this};function Vg(e,t,n){var a=e._events;if(a===void 0)return[];var r=a[t];return r===void 0?[]:typeof r=="function"?n?[r.listener||
r]:[r]:n?Hk(r):Xg(r,r.length)}Ce.prototype.listeners=function(t){return Vg(this,t,!0)};Ce.prototype.rawListeners=function(t){return Vg(this,t,!1)};Ce.listenerCount=function(e,t){return typeof e.listenerCount=="function"?e.listenerCount(t):Kg.call(e,t)};Ce.prototype.listenerCount=Kg;function Kg(e){var t=this._events;if(t!==void 0){var n=t[e];if(typeof n=="function")return 1;if(n!==void 0)return n.length}return 0}Ce.prototype.eventNames=function(){return this._eventsCount>0?Uo(this._events):[]};function Xg(e,t){for(var n=new Array(t),a=0;a<t;++a)n[a]=e[a];return n}function Wk(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function Hk(e){for(var t=new Array(e.length),n=0;n<t.length;++n)t[n]=e[n].listener||e[n];return t}function jk(e,t){return new Promise(function(n,a){function r(o){e.removeListener(
t,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),n([].slice.call(arguments))}Yg(e,t,i,{once:!0}),t!=="error"&&qk(e,r,{once:!0})})}function qk(e,t,n){typeof e.on=="function"&&Yg(e,"error",t,n)}function Yg(e,t,n,a){if(typeof e.on=="function")a.once?e.once(t,n):e.on(t,n);else if(typeof e.addEventListener=="function")e.addEventListener(t,function r(i){a.once&&e.removeEventListener(t,r),n(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var jt=Se((LN,Np)=>{Np.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var Ri=Se(Zs=>{function WA(e){return typeof e!="number"||isNaN(e)?1:e}function HA(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},n.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},n.fromEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i),n}function tv(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){
return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},n.fromEntry=function(o,s){return r(s)},n.fromPartialEntry=n.fromEntry,n.fromMinimalEntry=n.fromEntry):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},n.fromEntry=function(o,s,l,c,u,d,h){return a(e(o,s,l,c,u,d,h))},n.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},n.fromMinimalEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i,n.fromMinimalEntry=i),n}Zs.createNodeValueGetter=
HA;Zs.createEdgeValueGetter=tv;Zs.createEdgeWeightGetter=function(e){return tv(e,WA)}});var ov=Se((q3,iv)=>{var je=0,Ne=1,we=2,ke=3,Tn=4,En=5,Ee=6,nv=7,Js=8,av=9,jA=0,qA=1,VA=2,Je=0,Pt=1,dt=2,Ma=3,qn=4,ze=5,pt=6,an=7,rn=8,rv=3,Vt=10,KA=3,st=9,yd=10;iv.exports=function(t,n,a){var r,i,o,s,l,c,u,d,h,g,p=n.length,y=a.length,m=t.adjustSizes,v=t.barnesHutTheta*t.barnesHutTheta,b,x,S,w,k,E,A,T=[];for(o=0;o<p;o+=Vt)n[o+Tn]=n[o+we],n[o+En]=n[o+ke],n[o+we]=0,n[o+ke]=0;if(t.outboundAttractionDistribution){for(b=0,o=0;o<p;o+=Vt)b+=n[o+Ee];b/=p/Vt}if(t.barnesHutOptimize){var C=1/0,M=-1/0,_=1/0,L=-1/0,R,I,F;for(o=0;o<p;o+=Vt)C=Math.min(C,n[o+je]),M=Math.max(M,n[o+je]),_=Math.min(_,n[o+Ne]),L=Math.max(L,n[o+Ne]);var O=M-C,G=L-_;for(O>G?(_-=(O-G)/2,L=_+O):(C-=(G-O)/2,M=C+G),T[0+Je]=-1,T[0+Pt]=(C+M)/2,T[0+dt]=(_+L)/2,T[0+Ma]=Math.max(M-C,L-_),T[0+qn]=-1,T[0+ze]=-1,T[0+pt]=0,T[0+an]=0,T[0+rn]=
0,r=1,o=0;o<p;o+=Vt)for(i=0,F=rv;;)if(T[i+ze]>=0){n[o+je]<T[i+Pt]?n[o+Ne]<T[i+dt]?R=T[i+ze]:R=T[i+ze]+st:n[o+Ne]<T[i+dt]?R=T[i+ze]+st*2:R=T[i+ze]+st*3,T[i+an]=(T[i+an]*T[i+pt]+n[o+je]*n[o+Ee])/(T[i+pt]+n[o+Ee]),T[i+rn]=(T[i+rn]*T[i+pt]+n[o+Ne]*n[o+Ee])/(T[i+pt]+n[o+Ee]),T[i+pt]+=n[o+Ee],i=R;continue}else if(T[i+Je]<0){T[i+Je]=o;break}else{if(T[i+ze]=r*st,d=T[i+Ma]/2,h=T[i+ze],T[h+Je]=-1,T[h+Pt]=T[i+Pt]-d,T[h+dt]=T[i+dt]-d,T[h+Ma]=d,T[h+qn]=h+st,T[h+ze]=-1,T[h+pt]=0,T[h+an]=0,T[h+rn]=0,h+=st,T[h+Je]=-1,T[h+Pt]=T[i+Pt]-d,T[h+dt]=T[i+dt]+d,T[h+Ma]=d,T[h+qn]=h+st,T[h+ze]=-1,T[h+pt]=0,T[h+an]=0,T[h+rn]=0,h+=st,T[h+Je]=-1,T[h+Pt]=T[i+Pt]+d,T[h+dt]=T[i+dt]-d,T[h+Ma]=d,T[h+qn]=h+st,T[h+ze]=-1,T[h+pt]=0,T[h+an]=0,T[h+rn]=0,h+=st,T[h+Je]=-1,T[h+Pt]=T[i+Pt]+d,T[h+dt]=T[i+dt]+d,T[h+Ma]=d,T[h+qn]=T[i+qn],
T[h+ze]=-1,T[h+pt]=0,T[h+an]=0,T[h+rn]=0,r+=4,n[T[i+Je]+je]<T[i+Pt]?n[T[i+Je]+Ne]<T[i+dt]?R=T[i+ze]:R=T[i+ze]+st:n[T[i+Je]+Ne]<T[i+dt]?R=T[i+ze]+st*2:R=T[i+ze]+st*3,T[i+pt]=n[T[i+Je]+Ee],T[i+an]=n[T[i+Je]+je],T[i+rn]=n[T[i+Je]+Ne],T[R+Je]=T[i+Je],T[i+Je]=-1,n[o+je]<T[i+Pt]?n[o+Ne]<T[i+dt]?I=T[i+ze]:I=T[i+ze]+st:n[o+Ne]<T[i+dt]?I=T[i+ze]+st*2:I=T[i+ze]+st*3,R===I)if(F--){i=R;continue}else{F=rv;break}T[I+Je]=o;break}}if(t.barnesHutOptimize)for(x=t.scalingRatio,o=0;o<p;o+=Vt)for(i=0;;)if(T[i+ze]>=0)if(E=Math.pow(n[o+je]-T[i+an],2)+Math.pow(n[o+Ne]-T[i+rn],2),g=T[i+Ma],4*g*g/E<v){if(S=n[o+je]-T[i+an],w=n[o+Ne]-T[i+rn],m===!0?E>0?(A=x*n[o+Ee]*T[i+pt]/E,n[o+we]+=S*A,n[o+ke]+=w*A):E<0&&(A=-x*n[o+Ee]*T[i+pt]/Math.sqrt(E),n[o+we]+=S*A,n[o+ke]+=w*A):E>0&&(A=x*n[o+Ee]*T[i+pt]/E,n[o+we]+=S*A,n[o+ke]+=
w*A),i=T[i+qn],i<0)break;continue}else{i=T[i+ze];continue}else{if(c=T[i+Je],c>=0&&c!==o&&(S=n[o+je]-n[c+je],w=n[o+Ne]-n[c+Ne],E=S*S+w*w,m===!0?E>0?(A=x*n[o+Ee]*n[c+Ee]/E,n[o+we]+=S*A,n[o+ke]+=w*A):E<0&&(A=-x*n[o+Ee]*n[c+Ee]/Math.sqrt(E),n[o+we]+=S*A,n[o+ke]+=w*A):E>0&&(A=x*n[o+Ee]*n[c+Ee]/E,n[o+we]+=S*A,n[o+ke]+=w*A)),i=T[i+qn],i<0)break;continue}else for(x=t.scalingRatio,s=0;s<p;s+=Vt)for(l=0;l<s;l+=Vt)S=n[s+je]-n[l+je],w=n[s+Ne]-n[l+Ne],m===!0?(E=Math.sqrt(S*S+w*w)-n[s+Js]-n[l+Js],E>0?(A=x*n[s+Ee]*n[l+Ee]/E/E,n[s+we]+=S*A,n[s+ke]+=w*A,n[l+we]-=S*A,n[l+ke]-=w*A):E<0&&(A=100*x*n[s+Ee]*n[l+Ee],n[s+we]+=S*A,n[s+ke]+=w*A,n[l+we]-=S*A,n[l+ke]-=w*A)):(E=Math.sqrt(S*S+w*w),E>0&&(A=x*n[s+Ee]*n[l+Ee]/E/E,n[s+we]+=S*A,n[s+ke]+=w*A,n[l+we]-=S*A,n[l+ke]-=w*A));for(h=t.gravity/t.scalingRatio,x=t.scalingRatio,
o=0;o<p;o+=Vt)A=0,S=n[o+je],w=n[o+Ne],E=Math.sqrt(Math.pow(S,2)+Math.pow(w,2)),t.strongGravityMode?E>0&&(A=x*n[o+Ee]*h):E>0&&(A=x*n[o+Ee]*h/E),n[o+we]-=S*A,n[o+ke]-=w*A;for(x=1*(t.outboundAttractionDistribution?b:1),u=0;u<y;u+=KA)s=a[u+jA],l=a[u+qA],d=a[u+VA],k=Math.pow(d,t.edgeWeightInfluence),S=n[s+je]-n[l+je],w=n[s+Ne]-n[l+Ne],m===!0?(E=Math.sqrt(S*S+w*w)-n[s+Js]-n[l+Js],t.linLogMode?t.outboundAttractionDistribution?E>0&&(A=-x*k*Math.log(1+E)/E/n[s+Ee]):E>0&&(A=-x*k*Math.log(1+E)/E):t.outboundAttractionDistribution?E>0&&(A=-x*k/n[s+Ee]):E>0&&(A=-x*k)):(E=Math.sqrt(Math.pow(S,2)+Math.pow(w,2)),t.linLogMode?t.outboundAttractionDistribution?E>0&&(A=-x*k*Math.log(1+E)/E/n[s+Ee]):E>0&&(A=-x*k*Math.log(1+E)/E):t.outboundAttractionDistribution?(E=1,A=-x*k/n[s+Ee]):(E=1,A=-x*k)),E>0&&(n[s+we]+=
S*A,n[s+ke]+=w*A,n[l+we]-=S*A,n[l+ke]-=w*A);var B,U,X,K,Z,J;if(m===!0)for(o=0;o<p;o+=Vt)n[o+av]!==1&&(B=Math.sqrt(Math.pow(n[o+we],2)+Math.pow(n[o+ke],2)),B>yd&&(n[o+we]=n[o+we]*yd/B,n[o+ke]=n[o+ke]*yd/B),U=n[o+Ee]*Math.sqrt((n[o+Tn]-n[o+we])*(n[o+Tn]-n[o+we])+(n[o+En]-n[o+ke])*(n[o+En]-n[o+ke])),X=Math.sqrt((n[o+Tn]+n[o+we])*(n[o+Tn]+n[o+we])+(n[o+En]+n[o+ke])*(n[o+En]+n[o+ke]))/2,K=.1*Math.log(1+X)/(1+Math.sqrt(U)),Z=n[o+je]+n[o+we]*(K/t.slowDown),n[o+je]=Z,J=n[o+Ne]+n[o+ke]*(K/t.slowDown),n[o+Ne]=J);else for(o=0;o<p;o+=Vt)n[o+av]!==1&&(U=n[o+Ee]*Math.sqrt((n[o+Tn]-n[o+we])*(n[o+Tn]-n[o+we])+(n[o+En]-n[o+ke])*(n[o+En]-n[o+ke])),X=Math.sqrt((n[o+Tn]+n[o+we])*(n[o+Tn]+n[o+we])+(n[o+En]+n[o+ke])*(n[o+En]+n[o+ke]))/2,K=n[o+nv]*Math.log(1+X)/(1+Math.sqrt(U)),n[o+nv]=Math.min(1,Math.sqrt(K*(Math.
pow(n[o+we],2)+Math.pow(n[o+ke],2))/(1+Math.sqrt(U)))),Z=n[o+je]+n[o+we]*(K/t.slowDown),n[o+je]=Z,J=n[o+Ne]+n[o+ke]*(K/t.slowDown),n[o+Ne]=J);return{}}});var lv=Se(Vn=>{var Di=10,sv=3;Vn.assign=function(e){e=e||{};var t=Array.prototype.slice.call(arguments).slice(1),n,a,r;for(n=0,r=t.length;n<r;n++)if(t[n])for(a in t[n])e[a]=t[n][a];return e};Vn.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&
e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};Vn.graphToByteArrays=function(e,t){var n=e.order,a=e.size,r={},i,o=new Float32Array(
n*Di),s=new Float32Array(a*sv);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=Di}),i=0,e.forEachEdge(function(l,c,u,d,h,g,p){var y=r[u],m=r[d],v=t(l,c,u,d,h,g,p);o[y+6]+=v,o[m+6]+=v,s[i]=y,s[i+1]=m,s[i+2]=v,i+=sv}),{nodes:o,edges:s}};Vn.assignLayoutChanges=function(e,t,n){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=t[a],i.y=t[a+1],a+=Di,n?n(r,i):i})};Vn.readGraphPositions=function(e,t){var n=0;e.forEachNode(function(a,r){t[n]=r.x,t[n+1]=r.y,n+=Di})};Vn.collectLayoutChanges=function(e,t,n){for(var a=e.nodes(),r={},i=0,o=0,s=t.length;i<s;i+=Di){if(n){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=t[i],l.y=t[i+1],l=n(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]=
{x:t[i],y:t[i+1]};o++}return r};Vn.createWorker=function(t){var n=window.URL||window.webkitURL,a=t.toString(),r=n.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return n.revokeObjectURL(r),i}});var uv=Se((K3,cv)=>{cv.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var bd=Se((X3,hv)=>{var XA=jt(),YA=Ri().createEdgeWeightGetter,ZA=ov(),Ii=lv(),JA=uv();function dv(e,t,n){if(!XA(t))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof n=="number"&&(n={iterations:n});var a=n.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=YA("getEdgeWeight"in n?n.getEdgeWeight:"weight").fromEntry,i=typeof n.outputReducer=="function"?n.outputReducer:null,o=Ii.assign({},JA,n.settings),s=Ii.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Ii.graphToByteArrays(t,r),c;for(c=0;c<a;c++)ZA(o,l.nodes,l.edges);
if(e){Ii.assignLayoutChanges(t,l.nodes,i);return}return Ii.collectLayoutChanges(t,l.nodes)}function QA(e){var t=typeof e=="number"?e:e.order;return{barnesHutOptimize:t>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(t)}}var vd=dv.bind(null,!1);vd.assign=dv.bind(null,!0);vd.inferSettings=QA;hv.exports=vd});var Qs=Se((Y3,gv)=>{function eC(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function fv(e,t){e=e||{};var n={};for(var a in t){var r=e[a],i=t[a];if(!eC(i)){n[a]=fv(r,i);continue}r===void 0?n[a]=i:n[a]=r}return n}gv.exports=fv});var mv=Se((Z3,pv)=>{var tC=jt();pv.exports=function(t){if(!tC(t))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var n=t.type;return n!=="mixed"?n:t.directedSize===0&&t.undirectedSize===0||t.directedSize>0&&t.undirectedSize>0?"mixed":t.directedSize>0?"directed":"undirected"}});var el=Se((J3,yv)=>{function on(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(on.prototype[Symbol.iterator]=function(){return this});on.of=function(){var e=arguments,t=e.length,n=0;return new on(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};on.empty=function(){var e=new on(function(){return{done:!0}});return e};on.fromSequence=function(e){var t=0,n=e.length;return new on(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};on.is=function(e){return e instanceof on?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};yv.exports=on});var Sr=Se(sn=>{var nC=Math.pow(2,8)-1,aC=Math.pow(2,16)-1,rC=Math.pow(2,32)-1,iC=Math.pow(2,7)-1,oC=Math.pow(2,15)-1,sC=Math.pow(2,31)-1;sn.getPointerArray=function(e){var t=e-1;if(t<=nC)return Uint8Array;if(t<=aC)return Uint16Array;if(t<=rC)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};sn.getSignedPointerArray=function(e){var t=e-1;return t<=iC?Int8Array:t<=oC?Int16Array:t<=sC?Int32Array:Float64Array};sn.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var lC={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};sn.getMinimalRepresentation=
function(e,t){var n=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=t?t(e[s]):e[s],i=sn.getNumberType(o),r=lC[i.name],r>a&&(a=r,n=i);return n};sn.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};sn.concat=function(){var e=0,t,n,a;for(t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;var r=new arguments[0].constructor(e);for(t=0,n=0;t<a;t++)r.set(arguments[t],n),n+=arguments[t].length;return r};sn.indices=function(e){for(var t=sn.getPointerArray(e),n=new t(e),a=0;a<e;a++)n[a]=a;return n}});var bv=Se((eF,vv)=>{var xd=el(),cC=Sr().getPointerArray;function lt(e,t){arguments.length<2&&(t=e,e=Array);var n=cC(t);this.size=0,this.length=t,this.dense=new n(t),this.sparse=new n(t),this.vals=new e(t)}lt.prototype.clear=function(){this.size=0};lt.prototype.has=function(e){var t=this.sparse[e];return t<this.size&&this.dense[t]===e};lt.prototype.get=function(e){var t=this.sparse[e];if(t<this.size&&this.dense[t]===e)return this.vals[t]};lt.prototype.set=function(e,t){var n=this.sparse[e];return n<this.size&&this.dense[n]===e?(this.vals[n]=t,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=t,this.size++,this)};lt.prototype.delete=function(e){var t=this.sparse[e];return t>=this.size||this.dense[t]!==e?!1:(t=this.dense[this.size-1],this.dense[this.sparse[e]]=t,this.
sparse[t]=this.sparse[e],this.size--,!0)};lt.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=0;n<this.size;n++)e.call(t,this.vals[n],this.dense[n])};lt.prototype.keys=function(){var e=this.size,t=this.dense,n=0;return new xd(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};lt.prototype.values=function(){var e=this.size,t=this.vals,n=0;return new xd(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};lt.prototype.entries=function(){var e=this.size,t=this.dense,n=this.vals,a=0;return new xd(function(){if(a<e){var r=[t[a],n[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(lt.prototype[Symbol.iterator]=lt.prototype.entries);lt.prototype.inspect=function(){for(var e=new Map,t=0;t<this.size;t++)e.set(this.dense[t],this.vals[t]);
return Object.defineProperty(e,"constructor",{value:lt,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(lt.prototype[Symbol.for("nodejs.util.inspect.custom")]=lt.prototype.inspect);vv.exports=lt});var Sv=Se((tF,xv)=>{var uC=el(),dC=Sr().getPointerArray;function _t(e){var t=dC(e);this.start=0,this.size=0,this.capacity=e,this.dense=new t(e),this.sparse=new t(e)}_t.prototype.clear=function(){this.start=0,this.size=0};_t.prototype.has=function(e){if(this.size===0)return!1;var t=this.sparse[e],n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;return n&&this.dense[t]===e};_t.prototype.enqueue=function(e){var t=this.sparse[e];if(this.size!==0){var n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;if(n&&this.dense[t]===e)return this}return t=(this.start+this.size)%this.capacity,this.dense[t]=e,this.sparse[e]=t,this.size++,this};_t.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.
size--,this.start++,this.start===this.capacity&&(this.start=0);var t=this.dense[e];return this.sparse[t]=this.capacity,t}};_t.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(t,this.dense[r],i,this),r++,i++,r===n&&(r=0)};_t.prototype.values=function(){var e=this.dense,t=this.capacity,n=this.size,a=this.start,r=0;return new uC(function(){if(r>=n)return{done:!0};var i=e[a];return a++,r++,a===t&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(_t.prototype[Symbol.iterator]=_t.prototype.values);_t.prototype.inspect=function(){var e=[];return this.forEach(function(t){e.push(t)}),Object.defineProperty(e,"constructor",{value:_t,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(_t.prototype[Symbol.for("nodejs.u\
til.inspect.custom")]=_t.prototype.inspect);xv.exports=_t});var Ev=Se((nF,Tv)=>{function wv(e){return function(t){return typeof t!="number"&&(t=t.length),Math.floor(e()*t)}}var kv=wv(Math.random);kv.createRandomIndex=wv;Tv.exports=kv});var Lv=Se(Sd=>{var Kn=Sr(),_v=Qs(),Av=Ri().createEdgeWeightGetter,Cv=Symbol.for("nodejs.util.inspect.custom"),Mv={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Oe(e,t){t=_v(t,Mv);var n=t.resolution,a=Av(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Kn.getPointerArray(r),o=Kn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Kn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);
var l={},c,u=0,d=0,h=this;e.forEachNode(function(g){h.nodes[u]=g,l[g]=u,d+=e.undirectedDegreeWithoutSelfLoops(g),h.starts[u]=d,h.belongings[u]=u,h.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,m,v,b,x){if(c=a(g,p,y,m,v,b,x),y=l[y],m=l[m],h.M+=c,y===m)h.totalWeights[y]+=c*2,h.loops[y]=c*2;else{h.totalWeights[y]+=c,h.totalWeights[m]+=c;var S=--h.starts[y],w=--h.starts[m];h.neighborhood[S]=m,h.neighborhood[w]=y,h.weights[S]=c,h.weights[w]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Oe.prototype.isolate=function(e,t){var n=this.belongings[e];if(this.counts[n]===1)return n;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[n]-=t+r,this.totalWeights[a]+=t+r,this.belongings[e]=a,this.counts[n]--,
this.counts[a]++,a};Oe.prototype.move=function(e,t,n){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=t+r,this.totalWeights[n]+=t+r,this.belongings[e]=n;var i=this.counts[a]--===1;this.counts[n]++,i&&(this.unused[this.U++]=a)};Oe.prototype.computeNodeDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Oe.prototype.expensiveIsolate=function(e){var t=this.computeNodeDegree(e);return this.isolate(e,t)};Oe.prototype.expensiveMove=function(e,t){var n=this.computeNodeDegree(e);this.move(e,n,t)};Oe.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,h,g;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},
a++),this.belongings[i]=t[u];var p,y;if(this.keepDendrogram){for(p=this.dendrogram[this.level],y=new(Kn.getPointerArray(a))(n),i=0;i<n;i++)y[i]=this.belongings[p[i]];this.dendrogram.push(y)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],h=e[u],g=h.adj,h.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){h.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){h=e[u],g=h.adj,u=+u,this.totalWeights[u]=h.totalWeights,this.loops[u]=h.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in g)this.neighborhood[c]=+d,this.weights[c]=g[d],r++,c++}return this.starts[a]=r,
this.E=r,this.U=0,this.level++,t};Oe.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.starts[n+1];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-Math.pow(this.totalWeights[n]/o,2)*this.resolution;return i};Oe.prototype.delta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-i*t*this.resolution/(2*r*r)};Oe.prototype.deltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-(i-t)*t*this.resolution/(2*r*r)};Oe.prototype.fastDelta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*i*this.resolution/
(2*r)};Oe.prototype.fastDeltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*(i-t)*this.resolution/(2*r)};Oe.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Oe.prototype.project=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Oe.prototype.collect=function(e){arguments.length<1&&(e=this.level);var t={},n=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)t[this.nodes[a]]=n[a];return t};Oe.prototype.assign=function(e,t){arguments.length<2&&(t=this.level);var n=this.keepDendrogram?this.dendrogram[t]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)this.graph.
setNodeAttribute(this.nodes[a],e,n[a])};Oe.prototype[Cv]=function(){var e={};Object.defineProperty(e,"constructor",{value:Oe,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","loops","belongings","totalWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function qe(e,t){t=_v(t,Mv);var n=t.resolution,a=Av(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Kn.getPointerArray(r),o=Kn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Kn.getPointerArray(
e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,h=this;e.forEachNode(function(g){h.nodes[u]=g,l[g]=u,d+=e.outDegreeWithoutSelfLoops(g),h.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(g),h.offsets[u]=d,h.belongings[u]=u,h.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,m,v,b,x){if(c=a(g,p,y,m,v,b,x),y=l[y],m=l[m],h.M+=c,y===m)h.loops[y]+=c,h.totalInWeights[y]+=c,
h.totalOutWeights[y]+=c;else{h.totalOutWeights[y]+=c,h.totalInWeights[m]+=c;var S=--h.starts[y],w=--h.offsets[m];h.neighborhood[S]=m,h.neighborhood[w]=y,h.weights[S]=c,h.weights[w]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}qe.prototype.bounds=Oe.prototype.bounds;qe.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};qe.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};qe.prototype.project=Oe.prototype.project;qe.prototype.projectIn=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};qe.prototype.projectOut=function(){var e=this,
t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),t};qe.prototype.isolate=function(e,t,n){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=t+i,this.totalInWeights[r]+=t+i,this.totalOutWeights[a]-=n+i,this.totalOutWeights[r]+=n+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};qe.prototype.move=function(e,t,n,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=t+i,this.totalInWeights[a]+=t+i,this.totalOutWeights[r]-=n+i,this.totalOutWeights[a]+=n+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};qe.prototype.computeNodeInDegree=function(e){
var t,n,a,r=0;for(t=this.offsets[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};qe.prototype.computeNodeOutDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.offsets[e];t<n;t++)a=this.weights[t],r+=a;return r};qe.prototype.expensiveMove=function(e,t){var n=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,n,a,t)};qe.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,h,g,p,y,m,v;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(Kn.getPointerArray(a))(n),i=0;i<
n;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],g=this.offsets[i],h=e[u],m=h.inAdj,v=h.outAdj,h.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],p=o<g,y=p?v:m,u===d){p&&(h.internalWeights+=this.weights[o]);continue}d in y||(y[d]=0),y[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){h=e[u],m=h.inAdj,v=h.outAdj,u=+u,this.totalInWeights[u]=h.totalInWeights,this.totalOutWeights[u]=h.totalOutWeights,this.loops[u]=h.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],r++,c++;this.offsets[u]=c;for(d in m)this.neighborhood[c]=
+d,this.weights[c]=m[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};qe.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.offsets[n];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-this.totalInWeights[n]*this.totalOutWeights[n]/Math.pow(o,2)*this.resolution;return i};qe.prototype.delta=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*o+t*s)*this.resolution/(i*i)};qe.prototype.deltaWithOwnCommunity=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=
l,a/i-(n*(o-t)+t*(s-n))*this.resolution/(i*i)};qe.prototype.collect=Oe.prototype.collect;qe.prototype.assign=Oe.prototype.assign;qe.prototype[Cv]=function(){var e={};Object.defineProperty(e,"constructor",{value:qe,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};Sd.UndirectedLouvainIndex=Oe;Sd.DirectedLouvainIndex=qe});var rl=Se((rF,Fv)=>{var hC=Qs(),fC=jt(),gC=mv(),Rv=bv(),Dv=Sv(),Iv=Ev().createRandomIndex,Pv=Lv(),pC=Pv.UndirectedLouvainIndex,mC=Pv.DirectedLouvainIndex,Nv={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function tl(e,t,n){var a=e.get(t);typeof a>"u"&&(a=0),a+=n,e.set(t,a)}var yC=1e-10;function nl(e,t,n,a,r){return Math.abs(a-r)<yC?e===t?!1:n>e:a>r}function vC(e,t,n){var a=new pC(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Iv(n.rng),i=!0,o=!0,s,l,c=new Rv(Float64Array,a.C),u,d,h,g,p,y,m,v,b,x,S,w,k,E,A,T,C=0,M=0,_=[],L,R;for(n.fastLocalMoves&&(u=new Dv(a.C));i;){if(x=a.C,i=!1,o=!0,n.fastLocalMoves){for(R=0,y=n.randomWalk?r(x):0,m=0;m<x;m++,y++)v=y%x,u.enqueue(v);for(;u.size!==0;){for(v=
u.dequeue(),M++,S=0,c.clear(),s=a.belongings[v],d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],S+=g,tl(c,l,g);for(E=a.fastDeltaWithOwnCommunity(v,S,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(w=c.vals[p],C++,T=a.fastDelta(v,S,w,l),A=nl(k,s,l,T,E),A&&(E=T,k=l));if(E<0){if(k=a.isolate(v,S),k===s)continue}else{if(k===s)continue;a.move(v,S,k)}for(i=!0,R++,d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],l=a.belongings[b],l!==k&&u.enqueue(b)}_.push(R)}else for(L=[],_.push(L);o;){for(o=!1,R=0,y=n.randomWalk?r(x):0,m=0;m<x;m++,y++){for(v=y%x,M++,S=0,c.clear(),s=a.belongings[v],d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],g=a.weights[d],l=a.belongings[b],S+=g,tl(c,l,g);for(E=a.fastDeltaWithOwnCommunity(v,S,c.get(s)||0,s),
k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(w=c.vals[p],C++,T=a.fastDelta(v,S,w,l),A=nl(k,s,l,T,E),A&&(E=T,k=l));if(E<0){if(k=a.isolate(v,S),k===s)continue}else{if(k===s)continue;a.move(v,S,k)}o=!0,R++}L.push(R),i=o||i}i&&a.zoomOut()}var I={index:a,deltaComputations:C,nodesVisited:M,moves:_};return I}function bC(e,t,n){var a=new mC(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Iv(n.rng),i=!0,o=!0,s,l,c=new Rv(Float64Array,a.C),u,d,h,g,p,y,m,v,b,x,S,w,k,E,A,T,C,M,_,L=0,R=0,I=[],F,O;for(n.fastLocalMoves&&(u=new Dv(a.C));i;){if(w=a.C,i=!1,o=!0,n.fastLocalMoves){for(O=0,v=n.randomWalk?r(w):0,b=0;b<w;b++,v++)x=v%w,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),R++,k=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],h=a.starts[x+1],g=a.offsets[x];d<h;d++)p=d<g,S=a.neighborhood[d],
y=a.weights[d],l=a.belongings[S],p?E+=y:k+=y,tl(c,l,y);for(C=a.deltaWithOwnCommunity(x,k,E,c.get(s)||0,s),T=s,m=0;m<c.size;m++)l=c.dense[m],l!==s&&(A=c.vals[m],L++,_=a.delta(x,k,E,A,l),M=nl(T,s,l,_,C),M&&(C=_,T=l));if(C<0){if(T=a.isolate(x,k,E),T===s)continue}else{if(T===s)continue;a.move(x,k,E,T)}for(i=!0,O++,d=a.starts[x],h=a.starts[x+1];d<h;d++)S=a.neighborhood[d],l=a.belongings[S],l!==T&&u.enqueue(S)}I.push(O)}else for(F=[],I.push(F);o;){for(o=!1,O=0,v=n.randomWalk?r(w):0,b=0;b<w;b++,v++){for(x=v%w,R++,k=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],h=a.starts[x+1],g=a.offsets[x];d<h;d++)p=d<g,S=a.neighborhood[d],y=a.weights[d],l=a.belongings[S],p?E+=y:k+=y,tl(c,l,y);for(C=a.deltaWithOwnCommunity(x,k,E,c.get(s)||0,s),T=s,m=0;m<c.size;m++)l=c.dense[m],l!==s&&(A=c.vals[m],L++,_=a.delta(
x,k,E,A,l),M=nl(T,s,l,_,C),M&&(C=_,T=l));if(C<0){if(T=a.isolate(x,k,E),T===s)continue}else{if(T===s)continue;a.move(x,k,E,T)}o=!0,O++}F.push(O),i=o||i}i&&a.zoomOut()}var G={index:a,deltaComputations:L,nodesVisited:R,moves:I};return G}function wd(e,t,n,a){if(!fC(n))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=gC(n);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=hC(a,Nv);var i=0;if(n.size===0){if(e){n.forEachNode(function(d){n.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return n.forEachNode(function(d){o[d]=i++}),t?{communities:o,count:n.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?vC:bC,l=s(t,n,a),c=l.index;if(!t){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var al=wd.bind(null,!1,!1);al.assign=wd.bind(null,!0,!1);al.detailed=wd.bind(null,!1,!0);al.defaults=Nv;Fv.exports=al});var N0=Se(mh=>{var Nl=Sr(),uL=Ri().createEdgeWeightGetter;function P0(e,t){return e==="outbound"||e==="inbound"?t.directedSize+t.undirectedSize*2:e==="in"||e==="out"||e==="directed"?t.directedSize:t.undirectedSize*2}function Ln(e,t){t=t||"outbound";var n=e[t+"Neighbors"].bind(e),a=P0(t,e),r=Nl.getPointerArray(a),i=Nl.getPointerArray(e.order);this.graph=e,this.neighborhood=new i(a),this.starts=new r(e.order+1),this.nodes=e.nodes();var o={},s,l,c,u,d,h,g=0;for(s=0,l=e.order;s<l;s++)o[this.nodes[s]]=s;for(s=0,l=e.order;s<l;s++)for(d=this.nodes[s],h=n(d),this.starts[s]=g,c=0,u=h.length;c<u;c++)this.neighborhood[g++]=o[h[c]];this.starts[s]=g}Ln.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ln.prototype.project=function(){var e=this,t={};return e.nodes.forEach(function(n,a){
t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Ln.prototype.collect=function(e){var t,n,a={};for(t=0,n=e.length;t<n;t++)a[this.nodes[t]]=e[t];return a};Ln.prototype.assign=function(e,t){var n=0;this.graph.updateEachNodeAttributes(function(a,r){return r[e]=t[n++],r},{attributes:[e]})};mh.NeighborhoodIndex=Ln;function ji(e,t,n){n=n||"outbound";var a=e[n+"Edges"].bind(e),r=P0(n,e),i=Nl.getPointerArray(r),o=Nl.getPointerArray(e.order),s=uL(t).fromMinimalEntry;this.graph=e,this.neighborhood=new o(r),this.weights=new Float64Array(r),this.outDegrees=new Float64Array(e.order),this.starts=new i(e.order+1),this.nodes=e.nodes();var l={},c,u,d,h,g,p,y,m,v,b=0;for(c=0,u=e.order;c<u;c++)l[this.nodes[c]]=c;for(c=0,u=e.order;c<u;c++)for(g=this.nodes[c],
y=a(g),this.starts[c]=b,d=0,h=y.length;d<h;d++)m=y[d],p=e.opposite(g,m),v=s(m,e.getEdgeAttributes(m)),this.neighborhood[b]=l[p],this.weights[b++]=v,this.outDegrees[c]+=v;this.starts[c]=b}ji.prototype.bounds=Ln.prototype.bounds;ji.prototype.project=Ln.prototype.project;ji.prototype.collect=Ln.prototype.collect;ji.prototype.assign=Ln.prototype.assign;mh.WeightedNeighborhoodIndex=ji});var G0=Se((n4,O0)=>{var dL=jt(),hL=Qs(),fL=N0().WeightedNeighborhoodIndex,gL={nodePagerankAttribute:"pagerank",getEdgeWeight:"weight",alpha:.85,maxIterations:100,tolerance:1e-6};function F0(e,t,n){if(!dL(t))throw new Error("graphology-metrics/centrality/pagerank: the given graph is not a valid graphology instance.");n=hL(n,gL);var a=n.alpha,r=n.maxIterations,i=n.tolerance,o=n.nodePagerankAttribute,s=t.order,l=1/s,c=new fL(t,n.getEdgeWeight),u,d,h,g,p=new Float64Array(t.order),y=new Float64Array(c.weights.length),m=[];for(u=0;u<s;u++)for(p[u]=l,h=c.starts[u+1],g=c.outDegrees[u],g===0&&m.push(u),d=c.starts[u];d<h;d++)y[d]=c.weights[d]/g;for(var v=0,b=0,x,S,w,k=!1;v<r;){for(w=p,p=new Float64Array(t.order),x=0,u=0,h=m.length;u<h;u++)x+=w[m[u]];for(x*=a,u=0;u<s;u++){for(h=c.starts[u+1],d=c.starts[u];d<
h;d++)S=c.neighborhood[d],p[S]+=a*w[u]*y[d];p[u]+=x*l+(1-a)*l}for(b=0,u=0;u<s;u++)b+=Math.abs(p[u]-w[u]);if(b<s*i){k=!0;break}v++}if(!k)throw Error("graphology-metrics/centrality/pagerank: failed to converge.");if(e){c.assign(o,p);return}return c.collect(p)}var z0=F0.bind(null,!1);z0.assign=F0.bind(null,!0);O0.exports=z0});var $0=Se(B0=>{B0.copyNode=function(e,t,n){return n=Object.assign({},n),e.addNode(t,n)}});var U0=Se(qi=>{qi.addEdge=function(t,n,a,r,i,o){return n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};qi.copyEdge=function(t,n,a,r,i,o){return o=Object.assign({},o),n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};qi.mergeEdge=function(t,n,a,r,i,o){return n?a==null?t.mergeUndirectedEdge(r,i,o):t.mergeUndirectedEdgeWithKey(a,r,i,o):a==null?t.mergeDirectedEdge(r,i,o):t.mergeDirectedEdgeWithKey(a,r,i,o)};qi.updateEdge=function(t,n,a,r,i,o){return n?a==null?t.updateUndirectedEdge(r,i,o):t.updateUndirectedEdgeWithKey(a,r,i,o):a==null?t.updateDirectedEdge(r,i,o):t.updateDirectedEdgeWithKey(a,r,i,o)}});var H0=Se((i4,W0)=>{function Qn(e){this.graph=e,this.stack=new Array(e.order),this.seen=new Set,this.size=0}Qn.prototype.hasAlreadySeenEverything=function(){return this.seen.size===this.graph.order};Qn.prototype.countUnseenNodes=function(){return this.graph.order-this.seen.size};Qn.prototype.forEachNodeYetUnseen=function(e){var t=this.seen,n=this.graph;n.someNode(function(a,r){if(t.size===n.order)return!0;if(t.has(a))return!1;var i=e(a,r);return!!i})};Qn.prototype.has=function(e){return this.seen.has(e)};Qn.prototype.push=function(e){var t=this.seen.size;return this.seen.add(e),t===this.seen.size?!1:(this.stack[this.size++]=e,!0)};Qn.prototype.pushWith=function(e,t){var n=this.seen.size;return this.seen.add(e),n===this.seen.size?!1:(this.stack[this.size++]=t,!0)};Qn.prototype.pop=function(){
if(this.size!==0)return this.stack[--this.size]};W0.exports=Qn});var V0=Se(dn=>{var Vi=jt(),pL=$0().copyNode,mL=U0().copyEdge,Fl=H0();function j0(e,t){if(!Vi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new Fl(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=[];n.push(r);for(var o;n.size!==0;)o=n.pop(),i.push(o),e.forEachNeighbor(o,a);t(i)})}}function q0(e,t){if(!Vi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new Fl(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=0;n.push(r);for(var o;n.size!==0;)o=n.pop(),i++,e.forEachNeighbor(o,a);t(i)})}}function yL(e,t,n){if(!Vi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return;var a=new Fl(
e),r;function i(o,s,l,c,u,d,h){r===c&&(c=l),t(o,s,l,c,u,d,h)&&a.push(c)}a.forEachNodeYetUnseen(function(o){var s=0;for(a.push(o);a.size!==0;)r=a.pop(),s++,e.forEachEdge(r,i);n(s)})}function vL(e){var t=0;return q0(e,function(){t++}),t}function bL(e){var t=[];return j0(e,function(n){t.push(n)}),t}function yh(e){if(!Vi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];var t=new Fl(e),n=t.push.bind(t),a=[],r;return t.forEachNodeYetUnseen(function(i){r=[],t.push(i);for(var o;t.size!==0;)o=t.pop(),r.push(o),e.forEachNeighbor(o,n);return r.length>a.length&&(a=r),a.length>t.countUnseenNodes()}),a}function xL(e){var t=yh(e),n=e.nullCopy();return t.forEach(function(a){pL(n,a,e.getNodeAttributes(a))}),e.forEachEdge(function(a,r,i,o,s,l,c){
n.hasNode(i)&&mL(n,c,a,i,o,r)}),n}function SL(e){var t=new Set(yh(e));e.forEachNode(function(n){t.has(n)||e.dropNode(n)})}function wL(e){if(!Vi(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];if(e.type==="undirected")throw new Error("graphology-components: the given graph is undirected");var t=e.nodes(),n=[],a,r;if(!e.size){for(a=0,r=t.length;a<r;a++)n.push([t[a]]);return n}var i=1,o=[],s=[],l=new Map,c=new Set,u,d,h,g=function(p){var y,m=e.outboundNeighbors(p),v;l.set(p,i++),o.push(p),s.push(p);for(var b=0,x=m.length;b<x;b++)if(y=m[b],l.has(y)){if(v=l.get(y),!c.has(y))for(;l.get(o[o.length-1])>v;)o.pop()}else g(y);if(l.get(o[o.length-1])===l.get(p)){u=[];do d=s.pop(),u.push(d),c.add(d);while(d!==p);n.push(u),o.pop()}};for(a=
0,r=t.length;a<r;a++)h=t[a],c.has(h)||g(h);return n}dn.forEachConnectedComponent=j0;dn.forEachConnectedComponentOrder=q0;dn.forEachConnectedComponentOrderWithEdgeFilter=yL;dn.countConnectedComponents=vL;dn.connectedComponents=bL;dn.largestConnectedComponent=yh;dn.largestConnectedComponentSubgraph=xL;dn.cropToLargestConnectedComponent=SL;dn.stronglyConnectedComponents=wL});var K0=Se(vh=>{vh.ARRAY_BUFFER_SUPPORT=typeof ArrayBuffer<"u";vh.SYMBOL_SUPPORT=typeof Symbol<"u"});var zl=Se((l4,Y0)=>{var X0=K0(),kL=X0.ARRAY_BUFFER_SUPPORT,TL=X0.SYMBOL_SUPPORT;Y0.exports=function(t,n){var a,r,i,o,s;if(!t)throw new Error("obliterator/forEach: invalid iterable.");if(typeof n!="function")throw new Error("obliterator/forEach: expecting a callback.");if(Array.isArray(t)||kL&&ArrayBuffer.isView(t)||typeof t=="string"||t.toString()==="[object Arguments]"){for(i=0,o=t.length;i<o;i++)n(t[i],i);return}if(typeof t.forEach=="function"){t.forEach(n);return}if(TL&&Symbol.iterator in t&&typeof t.next!="function"&&(t=t[Symbol.iterator]()),typeof t.next=="function"){for(a=t,i=0;s=a.next(),s.done!==!0;)n(s.value,i),i++;return}for(r in t)t.hasOwnProperty(r)&&n(t[r],r)}});var Q0=Se((c4,J0)=>{var Z0=el(),EL=zl();function $e(){this.clear()}$e.prototype.clear=function(){this.items=[],this.offset=0,this.size=0};$e.prototype.enqueue=function(e){return this.items.push(e),++this.size};$e.prototype.dequeue=function(){if(this.size){var e=this.items[this.offset];return++this.offset*2>=this.items.length&&(this.items=this.items.slice(this.offset),this.offset=0),this.size--,e}};$e.prototype.peek=function(){if(this.size)return this.items[this.offset]};$e.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.offset,a=0,r=this.items.length;n<r;n++,a++)e.call(t,this.items[n],a,this)};$e.prototype.toArray=function(){return this.items.slice(this.offset)};$e.prototype.values=function(){var e=this.items,t=this.offset;return new Z0(function(){if(t>=e.length)
return{done:!0};var n=e[t];return t++,{value:n,done:!1}})};$e.prototype.entries=function(){var e=this.items,t=this.offset,n=0;return new Z0(function(){if(t>=e.length)return{done:!0};var a=e[t];return t++,{value:[n++,a],done:!1}})};typeof Symbol<"u"&&($e.prototype[Symbol.iterator]=$e.prototype.values);$e.prototype.toString=function(){return this.toArray().join(",")};$e.prototype.toJSON=function(){return this.toArray()};$e.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:$e,enumerable:!1}),e};typeof Symbol<"u"&&($e.prototype[Symbol.for("nodejs.util.inspect.custom")]=$e.prototype.inspect);$e.from=function(e){var t=new $e;return EL(e,function(n){t.enqueue(n)}),t};$e.of=function(){return $e.from(arguments)};J0.exports=$e});var tx=Se((u4,ex)=>{ex.exports=function(t,n){var a=n.length;if(a!==0){var r=t.length;t.length+=a;for(var i=0;i<a;i++)t[r+i]=n[i]}}});var xh=Se(Lr=>{var bh=jt(),_L=Q0(),AL=tx();function CL(e,t,n){if(!bh(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<3)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 3.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');if(!e.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" target node does not exist in the given graph.');if(t=""+t,n=""+n,t===n)return[t];var a=e.inboundNeighbors.bind(e),r=e.outboundNeighbors.bind(e),i={},o={};i[t]=null,o[n]=null;var s=[t],l=[n],c,u,d,h,g,p,y,m,v=!1;e:for(;s.length&&l.length;)if(s.length<=l.length){for(c=s,s=[],g=0,y=c.length;g<y;g++)for(u=c[g],d=r(u),p=0,m=d.length;p<m;p++)if(h=
d[p],h in i||(s.push(h),i[h]=u),h in o){v=!0;break e}}else for(c=l,l=[],g=0,y=c.length;g<y;g++)for(u=c[g],d=a(u),p=0,m=d.length;p<m;p++)if(h=d[p],h in o||(l.push(h),o[h]=u),h in i){v=!0;break e}if(!v)return null;for(var b=[];h;)b.unshift(h),h=i[h];for(h=o[b[b.length-1]];h;)b.push(h),h=o[h];return b.length?b:null}function ML(e,t){if(!bh(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<2)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 2.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');t=""+t;var n={},a={},r,i,o,s,l,c;for(n[t]=!0,a[t]=[t];Object.keys(n).length;){r=n,n={};for(o in r)for(i=e.outboundNeighbors(o),l=0,c=i.length;l<c;l++)
s=i[l],a[s]||(a[s]=a[o].concat(s),n[s]=!0)}return a}function nx(e,t,n){if(!bh(t))throw new Error("graphology-shortest-path: invalid graphology instance.");if(!t.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" source node does not exist in the given graph.');n=""+n;var a=new Set,r={},i=0;r[n]=0;for(var o=[n],s,l,c;o.length!==0;){var u=[];for(s=0,l=o.length;s<l;s++)c=o[s],!a.has(c)&&(a.add(c),AL(u,t[e](c)),r[c]=i);i++,o=u}return r}var LL=nx.bind(null,"outboundNeighbors"),RL=nx.bind(null,"neighbors");function DL(e,t){t=""+t;var n=[],a={},r={},i=e.nodes(),o,s,l,c,u,d,h,g,p;for(d=0,g=i.length;d<g;d++)c=i[d],a[c]=[],r[c]=0;var y={};r[t]=1,y[t]=0;for(var m=_L.of(t);m.size;)for(c=m.dequeue(),n.push(c),o=y[c],s=r[c],l=e.outboundNeighbors(c),h=0,p=l.length;h<p;h++)u=l[h],u in y||(m.
enqueue(u),y[u]=o+1),y[u]===o+1&&(r[u]+=s,a[u].push(c));return[n,a,r]}Lr.bidirectional=CL;Lr.singleSource=ML;Lr.singleSourceLength=LL;Lr.undirectedSingleSourceLength=RL;Lr.brandes=DL});var ax=Se(Ki=>{var IL=function(e,t){return e<t?-1:e>t?1:0},PL=function(e,t){return e<t?1:e>t?-1:0};function NL(e){return function(t,n){return e(n,t)}}function FL(e){return e===2?function(t,n){return t[0]<n[0]?-1:t[0]>n[0]?1:t[1]<n[1]?-1:t[1]>n[1]?1:0}:function(t,n){for(var a=0;a<e;){if(t[a]<n[a])return-1;if(t[a]>n[a])return 1;a++}return 0}}Ki.DEFAULT_COMPARATOR=IL;Ki.DEFAULT_REVERSE_COMPARATOR=PL;Ki.reverseComparator=NL;Ki.createTupleComparator=FL});var ox=Se(Xi=>{var rx=zl(),ix=Sr();function zL(e){return Array.isArray(e)||ix.isTypedArray(e)}function Sh(e){if(typeof e.length=="number")return e.length;if(typeof e.size=="number")return e.size}function OL(e){var t=Sh(e),n=typeof t=="number"?new Array(t):[],a=0;return rx(e,function(r){n[a++]=r}),n}function GL(e){var t=Sh(e),n=typeof t=="number"?ix.getPointerArray(t):Array,a=typeof t=="number"?new Array(t):[],r=typeof t=="number"?new n(t):[],i=0;return rx(e,function(o){a[i]=o,r[i]=i++}),[a,r]}Xi.isArrayLike=zL;Xi.guessLength=Sh;Xi.toArray=OL;Xi.toArrayWithIndices=GL});var dx=Se((g4,ux)=>{var Ol=zl(),sx=ax(),hn=ox(),Bl=sx.DEFAULT_COMPARATOR,wh=sx.reverseComparator;function kh(e,t,n,a){for(var r=t[a],i,o;a>n;){if(i=a-1>>1,o=t[i],e(r,o)<0){t[a]=o,a=i;continue}break}t[a]=r}function Yi(e,t,n){for(var a=t.length,r=n,i=t[n],o=2*n+1,s;o<a;)s=o+1,s<a&&e(t[o],t[s])>=0&&(o=s),t[n]=t[o],n=o,o=2*n+1;t[n]=i,kh(e,t,r,n)}function lx(e,t,n){t.push(n),kh(e,t,0,t.length-1)}function Th(e,t){var n=t.pop();if(t.length!==0){var a=t[0];return t[0]=n,Yi(e,t,0),a}return n}function Rr(e,t,n){if(t.length===0)throw new Error("mnemonist/heap.replace: cannot pop an empty heap.");var a=t[0];return t[0]=n,Yi(e,t,0),a}function cx(e,t,n){var a;return t.length!==0&&e(t[0],n)<0&&(a=t[0],t[0]=n,n=a,Yi(e,t,0)),n}function Fa(e,t){for(var n=t.length,a=n>>1,r=a;--r>=0;)Yi(e,t,r)}function Eh(e,t){
for(var n=t.length,a=0,r=new Array(n);a<n;)r[a++]=Th(e,t);return r}function BL(e,t,n){arguments.length===2&&(n=t,t=e,e=Bl);var a=wh(e),r,i,o,s=1/0,l;if(t===1){if(hn.isArrayLike(n)){for(r=0,i=n.length;r<i;r++)o=n[r],(s===1/0||e(o,s)<0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return Ol(n,function(u){(s===1/0||e(u,s)<0)&&(s=u)}),[s]}if(hn.isArrayLike(n)){if(t>=n.length)return n.slice().sort(e);for(l=n.slice(0,t),Fa(a,l),r=t,i=n.length;r<i;r++)a(n[r],l[0])>0&&Rr(a,l,n[r]);return l.sort(e)}var c=hn.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,Ol(n,function(u){r<t?l[r]=u:(r===t&&Fa(a,l),a(u,l[0])>0&&Rr(a,l,u)),r++}),l.length>r&&(l.length=r),l.sort(e)}function $L(e,t,n){arguments.length===2&&(n=t,t=e,e=Bl);var a=wh(e),r,i,o,s=-1/0,l;if(t===1){if(hn.isArrayLike(n)){for(r=0,i=
n.length;r<i;r++)o=n[r],(s===-1/0||e(o,s)>0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return Ol(n,function(u){(s===-1/0||e(u,s)>0)&&(s=u)}),[s]}if(hn.isArrayLike(n)){if(t>=n.length)return n.slice().sort(a);for(l=n.slice(0,t),Fa(e,l),r=t,i=n.length;r<i;r++)e(n[r],l[0])>0&&Rr(e,l,n[r]);return l.sort(a)}var c=hn.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,Ol(n,function(u){r<t?l[r]=u:(r===t&&Fa(e,l),e(u,l[0])>0&&Rr(e,l,u)),r++}),l.length>r&&(l.length=r),l.sort(a)}function _e(e){if(this.clear(),this.comparator=e||Bl,typeof this.comparator!="function")throw new Error("mnemonist/Heap.constructor: given comparator should be a function.")}_e.prototype.clear=function(){this.items=[],this.size=0};_e.prototype.push=function(e){return lx(this.comparator,this.items,e),++this.size};
_e.prototype.peek=function(){return this.items[0]};_e.prototype.pop=function(){return this.size!==0&&this.size--,Th(this.comparator,this.items)};_e.prototype.replace=function(e){return Rr(this.comparator,this.items,e)};_e.prototype.pushpop=function(e){return cx(this.comparator,this.items,e)};_e.prototype.consume=function(){return this.size=0,Eh(this.comparator,this.items)};_e.prototype.toArray=function(){return Eh(this.comparator,this.items.slice())};_e.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:_e,enumerable:!1}),e};typeof Symbol<"u"&&(_e.prototype[Symbol.for("nodejs.util.inspect.custom")]=_e.prototype.inspect);function Gl(e){if(this.clear(),this.comparator=e||Bl,typeof this.comparator!="function")throw new Error("mnemonist/MaxHea\
p.constructor: given comparator should be a function.");this.comparator=wh(this.comparator)}Gl.prototype=_e.prototype;_e.from=function(e,t){var n=new _e(t),a;return hn.isArrayLike(e)?a=e.slice():a=hn.toArray(e),Fa(n.comparator,a),n.items=a,n.size=a.length,n};Gl.from=function(e,t){var n=new Gl(t),a;return hn.isArrayLike(e)?a=e.slice():a=hn.toArray(e),Fa(n.comparator,a),n.items=a,n.size=a.length,n};_e.siftUp=Yi;_e.siftDown=kh;_e.push=lx;_e.pop=Th;_e.replace=Rr;_e.pushpop=cx;_e.heapify=Fa;_e.consume=Eh;_e.nsmallest=BL;_e.nlargest=$L;_e.MinHeap=_e;_e.MaxHeap=Gl;ux.exports=_e});var fx=Se(Ul=>{var hx=jt(),Ah=Ri().createEdgeWeightGetter,$l=dx(),Ch="weight";function _h(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:0}function UL(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:e[3]>t[3]?1:e[3]<t[3]?-1:0}function WL(e,t,n,a){if(t=""+t,n=""+n,!hx(e))throw new Error("graphology-shortest-path/dijkstra: invalid graphology instance.");if(t&&!e.hasNode(t))throw new Error('graphology-shortest-path/dijkstra: the "'+t+'" source node does not exist in the given graph.');if(n&&!e.hasNode(n))throw new Error('graphology-shortest-path/dijkstra: the "'+n+'" target node does not exist in the given graph.');if(a=Ah(a||Ch).fromMinimalEntry,t===n)return[0,[t]];var r=[{},{}],i=[{},{}],o=[new $l(_h),new $l(_h)],
s=[{},{}];i[0][t]=[t],i[1][n]=[n],s[0][t]=0,s[1][n]=0;var l=[],c=1/0,u=0,d=1,h,g,p,y,m,v,b,x,S;for(o[0].push([0,u++,t]),o[1].push([0,u++,n]);o[0].size&&o[1].size;)if(d=1-d,h=o[d].pop(),y=h[0],m=h[2],!(m in r[d])){if(r[d][m]=y,m in r[1-d])return[c,l];for(g=d===1?e.inboundEdges(m):e.outboundEdges(m),x=0,S=g.length;x<S;x++){if(b=g[x],v=e.opposite(m,b),p=r[d][m]+a(b,e.getEdgeAttributes(b)),v in r[d]&&p<r[d][v])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(v in s[d])||p<s[d][v])&&(s[d][v]=p,o[d].push([p,u++,v]),i[d][v]=i[d][m].concat(v),v in s[0]&&v in s[1]&&(y=s[0][v]+s[1][v],(l.length===0||c>y)&&(c=y,l=i[0][v].concat(i[1][v].slice(0,-1).reverse()))))}}return[1/0,null]}function HL(e,t,n,a,r,i){if(!hx(e))throw new Error(
"graphology-shortest-path/dijkstra: invalid graphology instance.");if(r&&!e.hasNode(r))throw new Error('graphology-shortest-path/dijkstra: the "'+r+'" target node does not exist in the given graph.');n=Ah(n||Ch).fromMinimalEntry;var o={},s={},l=new $l(_h),c=0,u,d,h,g,p,y,m,v,b,x,S;for(v=0,x=t.length;v<x;v++)g=t[v],s[g]=0,l.push([0,c++,g]),i&&(i[g]=[g]);for(;l.size;)if(d=l.pop(),m=d[0],g=d[2],!(g in o)){if(o[g]=m,g===r)break;for(u=e.outboundEdges(g),b=0,S=u.length;b<S;b++)if(y=u[b],p=e.opposite(g,y),h=n(y,e.getEdgeAttributes(y))+o[g],!(a&&h>a)){if(p in o&&h<o[p])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(p in s)||h<s[p])&&(s[p]=h,l.push([h,c++,p]),i&&(i[p]=i[g].concat(p)))}}return o}function jL(e,t,n){var a={};
return HL(e,[t],n,0,null,a),a}function qL(e,t,n,a){return WL(e,t,n,a)[1]}function VL(e,t,n){t=""+t,n=Ah(n||Ch).fromMinimalEntry;var a=[],r={},i={},o=e.nodes(),s,l,c,u,d,h,g,p,y,m;for(y=0,m=o.length;y<m;y++)h=o[y],r[h]=[],i[h]=0;var v={};i[t]=1;var b={};b[t]=0;var x=0,S=new $l(UL);for(S.push([0,x++,t,t]);S.size;)if(l=S.pop(),u=l[0],c=l[2],h=l[3],!(h in v))for(i[h]+=i[c],a.push(h),v[h]=u,s=e.outboundEdges(h),y=0,m=s.length;y<m;y++)p=s[y],g=e.opposite(h,p),d=u+n(p,e.getEdgeAttributes(p)),!(g in v)&&(!(g in b)||d<b[g])?(b[g]=d,S.push([d,x++,h,g]),i[g]=0,r[g]=[h]):d===b[g]&&(i[g]+=i[h],r[g].push(h));return[a,r,i]}Ul.bidirectional=qL;Ul.singleSource=jL;Ul.brandes=VL});var ep=He(zn(),1);function Vk(){let e=arguments[0];for(let t=1,n=arguments.length;t<n;t++)if(arguments[t])for(let a in arguments[t])e[a]=arguments[t][a];return e}var Xe=Vk;typeof Object.assign=="function"&&(Xe=Object.assign);function Lt(e,t,n,a){let r=e._nodes.get(t),i=null;return r&&(a==="mixed"?i=r.out&&r.out[n]||r.undirected&&r.undirected[n]:a==="directed"?i=r.out&&r.out[n]:i=r.undirected&&r.undirected[n]),i}function at(e){return typeof e=="object"&&e!==null}function tp(e){let t;for(t in e)return!1;return!0}function Mt(e,t,n){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:n})}function Ut(e,t,n){let a={enumerable:!0,configurable:!0};typeof n=="function"?a.get=n:(a.value=n,a.writable=!1),Object.defineProperty(e,t,a)}function Zg(e){return!(!at(e)||e.attributes&&
!Array.isArray(e.attributes))}function Kk(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function yn(){let e=arguments,t=null,n=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(t===null){if(n++,n>=e.length)return{done:!0};t=e[n][Symbol.iterator]()}if(a=t.next(),a.done){t=null;continue}break}while(!0);return a}}}function tr(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var ai=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},Y=class e extends ai{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},V=class e extends ai{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace==
"function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ie=class e extends ai{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function np(e,t){this.key=e,this.attributes=t,this.clear()}np.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function ap(e,t){this.key=e,this.attributes=t,this.clear()}ap.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function rp(e,t){this.key=e,this.attributes=t,this.clear()}rp.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function nr(e,t,n,a,r){
this.key=t,this.attributes=r,this.undirected=e,this.source=n,this.target=a}nr.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let n=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&n===a)&&(this.target[t][n]=this)};nr.prototype.attachMulti=function(){let e="out",t="in",n=this.source.key,a=this.target.key;this.undirected&&(e=t="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&n===a||(this.target[t][n]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[t][n]=this};nr.prototype.detach=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),delete this.source[n][t],delete this.target[a][e]};nr.prototype.detachMulti=function(){let e=this.source.
key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[n][t],delete this.target[a][e]):(this.next.previous=void 0,this.source[n][t]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var ip=0,op=1,Xk=2,sp=3;function vn(e,t,n,a,r,i,o){let s,l,c,u;if(a=""+a,n===ip){if(s=e._nodes.get(a),!s)throw new V(`Graph.${t}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(n===sp){if(r=""+r,l=e._edges.get(r),!l)throw new V(`Graph.${t}: could not find the "${r}" edge in the graph.`);let d=l.source.key,h=l.target.key;if(a===d)s=l.target;else if(a===h)s=l.source;else throw new V(`Graph.${t}: the "${a}" node is not attached to the "${r}" edg\
e (${d}, ${h}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`);n===op?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function Yk(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);return o.attributes[s]}}function Zk(e,t,n){e.prototype[t]=function(a,r){let[i]=vn(this,t,n,a,r);return i.attributes}}function Jk(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);return o.attributes.hasOwnProperty(s)}}function Qk(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=vn(this,t,n,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function e2(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=vn(this,t,n,a,r,i,o);if(typeof c!="function")
throw new Y(`Graph.${t}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function t2(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function n2(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);if(!at(s))throw new Y(`Graph.${t}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function a2(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);if(!at(s))throw new Y(`Graph.${t}: provided attr\
ibutes are not a plain object.`);return Xe(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function r2(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=vn(this,t,n,a,r,i);if(typeof s!="function")throw new Y(`Graph.${t}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var i2=[{name:e=>`get${e}Attribute`,attacher:Yk},{name:e=>`get${e}Attributes`,attacher:Zk},{name:e=>`has${e}Attribute`,attacher:Jk},{name:e=>`set${e}Attribute`,attacher:Qk},{name:e=>`update${e}Attribute`,attacher:e2},{name:e=>`remove${e}Attribute`,attacher:t2},{name:e=>`replace${e}Attributes`,attacher:n2},{name:e=>`merge${e}Attributes`,attacher:a2},{
name:e=>`update${e}Attributes`,attacher:r2}];function o2(e){i2.forEach(function({name:t,attacher:n}){n(e,t("Node"),ip),n(e,t("Source"),op),n(e,t("Target"),Xk),n(e,t("Opposite"),sp)})}function s2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method wi\
th only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function l2(e,t,n){e.prototype[t]=function(a){let r;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=Lt(this,i,o,n),!r)throw new V(`Graph.${t}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(n!==
"mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function c2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find\
 an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function u2(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+
r;if(r=arguments[2],i=arguments[3],o=Lt(this,s,l,n),!o)throw new V(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function d2(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ie(`G\
raph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=Lt(this,s,l,n),!o)throw new V(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new Y(`Graph.${t}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.
attributes,name:r}),this}}function h2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function f2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this meth\
od with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!at(r))throw new Y(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function g2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one yo\
u want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!at(r))throw new Y(`Graph.${t}: provided attributes are not a plain object.`);return Xe(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function p2(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ie(`Graph.${t}: ca\
nnot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ie(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Lt(this,o,s,n),!i)throw new V(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ie(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new V(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new Y(`Graph.${t}: provided updater is not a function.`);return i.
attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var m2=[{name:e=>`get${e}Attribute`,attacher:s2},{name:e=>`get${e}Attributes`,attacher:l2},{name:e=>`has${e}Attribute`,attacher:c2},{name:e=>`set${e}Attribute`,attacher:u2},{name:e=>`update${e}Attribute`,attacher:d2},{name:e=>`remove${e}Attribute`,attacher:h2},{name:e=>`replace${e}Attributes`,attacher:f2},{name:e=>`merge${e}Attributes`,attacher:g2},{name:e=>`update${e}Attributes`,attacher:p2}];function y2(e){m2.forEach(function({name:t,attacher:n}){n(e,t("Edge"),"mixed"),n(e,t("DirectedEdge"),"directed"),n(e,t("UndirectedEdge"),"undirected")})}var v2=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},
{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function b2(e,t,n,a){let r=!1;for(let i in t){if(i===a)continue;let o=t[i];if(r=n(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function x2(e,t,n,a){let r,i,o,s=!1;for(let l in t)if(l!==a){r=t[l];do{if(i=r.source,o=r.target,s=n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function ou(e,t){let n=Object.keys(e),a=n.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=n[i++];if(o===t){r=void 0;continue}r=e[o]}while(!r);
return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function S2(e,t,n,a){let r=t[n];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function w2(e,t,n,a){let r=t[n];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function su(e,t){let n=e[t];if(n.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!n)return{done:!0};let r={edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,
targetAttributes:n.target.attributes,undirected:n.undirected};return n=n.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected}})}}}function k2(e,t){if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let n=t==="undirected"?e.undirectedSize:e.directedSize,a=new Array(n),r=t==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function lp(e,t,n,a){if(t.size===0)return;let r=n!=="mixed"&&n!==t.type,i=n==="undirected",o,s,l=!1,c=t._edges.values();for(;o=
c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:h,target:g}=s;if(l=a(u,d,h.key,g.key,h.attributes,g.attributes,s.undirected),e&&l)return u}}function T2(e,t){if(e.size===0)return tr();let n=t!=="mixed"&&t!==e.type,a=t==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(n&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function lu(e,t,n,a,r,i){let o=t?x2:b2,s;if(n!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||n!=="directed"&&(s=o(e,
r.undirected,i),e&&s))return s}function E2(e,t,n,a){let r=[];return lu(!1,e,t,n,a,function(i){r.push(i)}),r}function _2(e,t,n){let a=tr();return e!=="undirected"&&(t!=="out"&&typeof n.in<"u"&&(a=yn(a,ou(n.in))),t!=="in"&&typeof n.out<"u"&&(a=yn(a,ou(n.out,t?void 0:n.key)))),e!=="directed"&&typeof n.undirected<"u"&&(a=yn(a,ou(n.undirected))),a}function cu(e,t,n,a,r,i,o){let s=n?w2:S2,l;if(t!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||t!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function A2(e,t,n,a,r){let i=[];return cu(!1,e,t,n,a,r,function(o){i.push(o)}),i}function C2(e,t,n,a){let r=tr();return e!=="undirected"&&(typeof n.in<"u"&&t!=="out"&&a in n.in&&(r=yn(r,su(
n.in,a))),typeof n.out<"u"&&t!=="in"&&a in n.out&&(t||n.key!==a)&&(r=yn(r,su(n.out,a)))),e!=="directed"&&typeof n.undirected<"u"&&a in n.undirected&&(r=yn(r,su(n.undirected,a))),r}function M2(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return k2(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new V(`Graph.${n}: could not find the "${i}" node in the graph.`);return E2(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new V(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new V(`Graph.${n}:  could not find the "${o}" target node in the gra\
ph.`);return A2(a,this.multi,r,s,o)}throw new Y(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function L2(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,lp(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let h=this._nodes.get(c);if(typeof h>"u")throw new V(`Graph.${i}: could not find the "${c}" node in the graph.`);return lu(!1,this.multi,a==="mixed"?this.type:a,r,h,d)}if(arguments.length===3){c=""+c,u=""+u;let h=this._nodes.get(c);if(!h)throw new V(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new V(`Graph.${i}:  could not find the "${u}" targe\
t node in the graph.`);return cu(!1,a,this.multi,r,h,u,d)}throw new Y(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let h=0;a!=="directed"&&(h+=this.undirectedSize),a!=="undirected"&&(h+=this.directedSize),d=new Array(h);let g=0;c.push((p,y,m,v,b,x,S)=>{d[g++]=u(p,y,m,v,b,x,S)})}else d=[],c.push((h,g,p,y,m,v,b)=>{d.push(u(h,g,p,y,m,v,b))});return this[i].apply(this,c),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((h,g,p,y,m,v,b)=>{u(h,g,p,y,m,v,b)&&d.push(h)}),this[i].apply(this,c),d};let l="reduce"+n[0].toUpperCase()+
n.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new Y(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new Y(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let h=d;return c.push((g,p,y,m,v,b,x)=>{h=u(h,g,p,y,m,v,b,x)}),this[i].apply(this,c),h}}function R2(e,t){let{name:n,type:a,direction:r}=t,i="find"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=
function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,lp(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new V(`Graph.${i}: could not find the "${l}" node in the graph.`);return lu(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new V(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new V(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return cu(!0,a,this.multi,r,d,c,u)}throw new Y(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[o]=function(){let l=Array.
prototype.slice.call(arguments),c=l.pop();return l.push((d,h,g,p,y,m,v)=>c(d,h,g,p,y,m,v)),!!this[i].apply(this,l)};let s="every"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,h,g,p,y,m,v)=>!c(d,h,g,p,y,m,v)),!this[i].apply(this,l)}}function D2(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return tr();if(!arguments.length)return T2(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new V(`Graph.${i}: could not find the "${o}" node in the graph.`);return _2(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new V(`Graph.${i}:  could not find the "${o}" so\
urce node in the graph.`);if(!this._nodes.has(s))throw new V(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return C2(a,r,l,s)}throw new Y(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function I2(e){v2.forEach(t=>{M2(e,t),L2(e,t),R2(e,t),D2(e,t)})}var P2=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Yo(){this.A=null,this.B=null}Yo.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};Yo.prototype.has=function(e){
return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function ti(e,t,n,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===n?l:s;if(t&&t.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function uu(e,t,n,a,r){if(t!=="mixed"){if(t==="undirected")return ti(e,null,a,a.undirected,r);if(typeof n=="string")return ti(e,null,a,a[n],r)}let i=new Yo,o;if(t!=="undirected"){if(n!=="out"){if(o=ti(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(n!=="in"){if(o=ti(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(t!=="directed"&&(o=ti(e,i,a,a.undirected,r),e&&o))return o}function N2(e,t,n){if(e!=="mixed"){if(e==="undirected")return Object.keys(n.undirected);if(typeof t=="string")return Object.keys(n[t])}let a=[];return uu(!1,e,t,n,function(r){a.push(r)}),a}function ni(e,t,n){
let a=Object.keys(n),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(n),{done:!0};let s=n[a[i++]],l=s.source,c=s.target;if(o=l===t?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function F2(e,t,n){if(e!=="mixed"){if(e==="undirected")return ni(null,n,n.undirected);if(typeof t=="string")return ni(null,n,n[t])}let a=tr(),r=new Yo;return e!=="undirected"&&(t!=="out"&&(a=yn(a,ni(r,n,n.in))),t!=="in"&&(a=yn(a,ni(r,n,n.out)))),e!=="directed"&&(a=yn(a,ni(r,n,n.undirected))),a}function z2(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new V(`Grap\
h.${n}: could not find the "${i}" node in the graph.`);return N2(a==="mixed"?this.type:a,r,o)}}function O2(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new V(`Graph.${i}: could not find the "${c}" node in the graph.`);uu(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(h,g)=>{d.push(u(h,g))}),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(h,g)=>{u(h,g)&&d.push(h)}),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new Y(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let h=d;return this[i](c,(g,p)=>{h=u(h,g,p)}),h}}function G2(e,t){let{name:n,type:a,direction:r}=t,i=n[0].toUpperCase()+n.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new V(`Graph.${o}: could not find the "${c}" node in the graph.`);return uu(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(h,g)=>!u(h,g))}}function B2(e,t){let{name:n,type:a,direction:r}=t,i=n.
slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return tr();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new V(`Graph.${i}: could not find the "${o}" node in the graph.`);return F2(a==="mixed"?this.type:a,r,s)}}function $2(e){P2.forEach(t=>{z2(e,t),O2(e,t),G2(e,t),B2(e,t)})}function Ho(e,t,n,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,h,g;for(;s=i.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(h=d.target,p=!0,g=r(l.key,h.key,l.attributes,h.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(t&&l.key>c)){d=u[c];do{if(h=d.target,h.key!==c&&(h=d.source),p=!0,g=r(l.key,h.key,l.attributes,h.attributes,d.key,d.attributes,
d.undirected),e&&g)return d;d=d.next}while(d)}}if(n&&!p&&(g=r(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function U2(e,t){let n={key:e};return tp(t.attributes)||(n.attributes=Xe({},t.attributes)),n}function W2(e,t,n){let a={key:t,source:n.source.key,target:n.target.key};return tp(n.attributes)||(a.attributes=Xe({},n.attributes)),e==="mixed"&&n.undirected&&(a.undirected=!0),a}function H2(e){if(!at(e))throw new Y('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new Y("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!at(e.attributes)||e.attributes===null))throw new Y("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function j2(e){
if(!at(e))throw new Y('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new Y("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new Y("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!at(e.attributes)||e.attributes===null))throw new Y("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new Y("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var q2=Kk(),V2=new Set(["directed","undirected","mixed"]),Jg=new Set(["domain","_events","_eventsCount","_maxListeners"]),K2=[{name:e=>`${e}Edge`,generateKey:!0},
{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],X2={allowSelfLoops:!0,multi:!1,type:"mixed"};function Y2(e,t,n){if(n&&!at(n))throw new Y(`Graph.addNode: invalid attributes. Expecting an object but got "${n}"`);if(t=""+t,n=n||{},e._nodes.has(t))throw new ie(`Graph.addNode: the "${t}" node already exist in the graph.`);let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function Qg(e,t,n){let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function cp(e,t,n,a,r,i,o,s){if(!a&&e.type==="undir\
ected")throw new ie(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ie(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!at(s))throw new Y(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new ie(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new V(`Graph.${t}: source node "${i}" not found.`);if(!c)throw new V(`Graph.${t}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,
target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ie(`Graph.${t}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ie(`Graph.${t}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new nr(a,r,l,c,s);e._edges.set(r,d);let h=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,h&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,h&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function Z2(e,t,n,a,r,i,o,s,l){if(!a&&
e.type==="undirected")throw new ie(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ie(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new Y(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!at(s))throw new Y(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new ie(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to \
false.`);let u=e._nodes.get(i),d=e._nodes.get(o),h,g;if(!n&&(h=e._edges.get(r),h)){if((h.source.key!==i||h.target.key!==o)&&(!a||h.source.key!==o||h.target.key!==i))throw new ie(`Graph.${t}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${h.source.key}", "${h.target.key}").`);g=h}if(!g&&!e.multi&&u&&(g=a?u.undirected[o]:u.out[o]),g){let b=[g.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=g.attributes;g.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else Xe(g.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let p={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=
""+r,e._edges.has(r))throw new ie(`Graph.${t}: the "${r}" edge already exists in the graph.`);let y=!1,m=!1;u||(u=Qg(e,i,{}),y=!0,i===o&&(d=u,m=!0)),d||(d=Qg(e,o,{}),m=!0),h=new nr(a,r,u,d,s),e._edges.set(r,h);let v=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,v&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,v&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?h.attachMulti():h.attach(),a?e._undirectedSize++:e._directedSize++,p.key=r,e.emit("edgeAdded",p),[r,!0,y,m]}function er(e,t){e._edges.delete(t.key);let{source:n,target:a,attributes:r}=t,i=t.undirected,o=n===a;i?(n.undirectedDegree--,a.undirectedDegree--,o&&(n.undirectedLoops--,e._undirectedSelfLoopCount--)):(n.outDegree--,a.inDegree--,o&&(n.directedLoops--,e._directedSelfLoopCount--)),
e.multi?t.detachMulti():t.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:r,source:n.key,target:a.key,undirected:i})}var pe=class e extends ep.EventEmitter{constructor(t){if(super(),t=Xe({},X2,t),typeof t.multi!="boolean")throw new Y(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!V2.has(t.type))throw new Y(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new Y(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let n=t.type==="mixed"?np:t.type==="directed"?ap:rp;Mt(this,"NodeDataClass",n);let a="geid_"+q2()+"_",r=0,i=()=>{let o;do o=a+r++;while(this.
_edges.has(o));return o};Mt(this,"_attributes",{}),Mt(this,"_nodes",new Map),Mt(this,"_edges",new Map),Mt(this,"_directedSize",0),Mt(this,"_undirectedSize",0),Mt(this,"_directedSelfLoopCount",0),Mt(this,"_undirectedSelfLoopCount",0),Mt(this,"_edgeKeyGenerator",i),Mt(this,"_options",t),Jg.forEach(o=>Mt(this,o,this[o])),Ut(this,"order",()=>this._nodes.size),Ut(this,"size",()=>this._edges.size),Ut(this,"directedSize",()=>this._directedSize),Ut(this,"undirectedSize",()=>this._undirectedSize),Ut(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Ut(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Ut(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Ut(this,"multi",this._options.multi),Ut(this,"type",this._options.type),Ut(this,"allow\
SelfLoops",this._options.allowSelfLoops),Ut(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,n){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.out.hasOwnProperty(n):!1}throw new Y(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,n){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(
a);return!!r&&r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.undirected.hasOwnProperty(n):!1}throw new Y(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,n){if(arguments.length===1){let a=""+t;return this._edges.has(a)}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?typeof a.out<"u"&&a.out.hasOwnProperty(n)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(n):!1}throw new Y(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,n){if(this.type==="un\
directed")return;if(t=""+t,n=""+n,this.multi)throw new ie("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(t);if(!a)throw new V(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.directedEdge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||void 0;if(r)return r.key}undirectedEdge(t,n){if(this.type==="directed")return;if(t=""+t,n=""+n,this.multi)throw new ie("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(t);if(!a)throw new V(`Graph.undire\
ctedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.undirectedEdge: could not find the "${n}" target node in the graph.`);let r=a.undirected&&a.undirected[n]||void 0;if(r)return r.key}edge(t,n){if(this.multi)throw new ie("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new V(`Graph.edge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||a.undirected&&a.undirected[n]||void 0;if(r)return r.key}areDirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(
`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in||n in a.out}areOutNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.out}areInNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in}areUndirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:n in a.undirected}areNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(
`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(n in a.in||n in a.out)||this.type!=="directed"&&n in a.undirected}areInboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.in||this.type!=="directed"&&n in a.undirected}areOutboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new V(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.out||this.type!=="directed"&&n in a.undirected}inDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type===
"undirected"?0:n.inDegree}outDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree}directedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree}undirectedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree}inboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="\
undirected"&&(a+=n.inDegree),a}outboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.outDegree),a}degree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.degree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree),a}inDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree-n.directedLoops}outDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)
throw new V(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree-n.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree-n.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree-n.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in \
the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree,r+=n.directedLoops),a-r}outboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.outDegree,r+=n.directedLoops),a-r}degreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree,r+=n.directedLoops*
2),a-r}source(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.source: could not find the "${t}" edge in the graph.`);return n.source.key}target(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.target: could not find the "${t}" edge in the graph.`);return n.target.key}extremities(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.extremities: could not find the "${t}" edge in the graph.`);return[n.source.key,n.target.key]}opposite(t,n){t=""+t,n=""+n;let a=this._edges.get(n);if(!a)throw new V(`Graph.opposite: could not find the "${n}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(t===r)return i;if(t===i)return r;throw new V(`Graph.opposite: the "${t}" node is not attached to the "${n}" edge (${r}, ${i}).`)}hasExtremity(t,n){t=""+t,n=""+n;let a=this.
_edges.get(t);if(!a)throw new V(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return a.source.key===n||a.target.key===n}isUndirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return n.undirected}isDirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!n.undirected}isSelfLoop(t){t=""+t;let n=this._edges.get(t);if(!n)throw new V(`Graph.isSelfLoop: could not find the "${t}" edge in the graph.`);return n.source===n.target}addNode(t,n){return Y2(this,t,n).key}mergeNode(t,n){if(n&&!at(n))throw new Y(`Graph.mergeNode: invalid attributes. Expecting an object but got "${n}"`);t=""+t,n=n||{};let a=this._nodes.get(t);return a?
(n&&(Xe(a.attributes,n),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:a.attributes,data:n})),[t,!1]):(a=new this.NodeDataClass(t,n),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:n}),[t,!0])}updateNode(t,n){if(n&&typeof n!="function")throw new Y(`Graph.updateNode: invalid updater function. Expecting a function but got "${n}"`);t=""+t;let a=this._nodes.get(t);if(a){if(n){let i=a.attributes;a.attributes=n(i),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:a.attributes})}return[t,!1]}let r=n?n({}):{};return a=new this.NodeDataClass(t,r),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:r}),[t,!0]}dropNode(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new V(`Graph.dropNode: could not find the "${t}" node in the graph.`);let a;if(this.
type!=="undirected"){for(let r in n.out){a=n.out[r];do er(this,a),a=a.next;while(a)}for(let r in n.in){a=n.in[r];do er(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in n.undirected){a=n.undirected[r];do er(this,a),a=a.next;while(a)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:n.attributes})}dropEdge(t){let n;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(n=Lt(this,a,r,this.type),!n)throw new V(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(t=""+t,n=this._edges.get(t),!n)throw new V(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return er(this,n),this}dropDirectedEdge(t,n){if(arguments.length<2)throw new ie("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge\
 by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ie("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,n=""+n;let a=Lt(this,t,n,"directed");if(!a)throw new V(`Graph.dropDirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return er(this,a),this}dropUndirectedEdge(t,n){if(arguments.length<2)throw new ie("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ie("Graph.dropUndirectedEdge: cannot use a {source,target} combo when drop\
ping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=Lt(this,t,n,"undirected");if(!a)throw new V(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return er(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let t=this._nodes.values(),n;for(;n=t.next(),n.done!==!0;)n.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,n){return this._attributes[t]=n,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,n){
if(typeof n!="function")throw new Y("Graph.updateAttribute: updater should be a function.");let a=this._attributes[t];return this._attributes[t]=n(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!at(t))throw new Y("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!at(t))throw new Y("Graph.mergeAttributes: provided attributes are not a plain object.");return Xe(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,
data:t}),this}updateAttributes(t){if(typeof t!="function")throw new Y("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,n){if(typeof t!="function")throw new Y("Graph.updateEachNodeAttributes: expecting an updater function.");if(n&&!Zg(n))throw new Y("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=t(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:n||null})}updateEachEdgeAttributes(t,n){if(typeof t!="function")throw new Y("Graph.updateEachEdgeAttributes: expec\
ting an updater function.");if(n&&!Zg(n))throw new Y("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:n||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new Y("Graph.forEachAdjacencyEntry: expecting a callback.");Ho(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new Y("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Ho(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new Y("Graph.forEachAssymetricA\
djacencyEntry: expecting a callback.");Ho(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new Y("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Ho(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new Y("Graph.forEachNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)}findNode(t){if(typeof t!="function")throw new Y("Graph.findNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return r.key}mapNodes(t){if(typeof t!="function")throw new Y("Graph.mapNode: expecting a callback.");let n=this._nodes.values(),a,r,i=new Array(this.
order),o=0;for(;a=n.next(),a.done!==!0;)r=a.value,i[o++]=t(r.key,r.attributes);return i}someNode(t){if(typeof t!="function")throw new Y("Graph.someNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return!0;return!1}everyNode(t){if(typeof t!="function")throw new Y("Graph.everyNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,!t(r.key,r.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new Y("Graph.filterNodes: expecting a callback.");let n=this._nodes.values(),a,r,i=[];for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(t,n){if(typeof t!="function")throw new Y("Graph.reduceNodes: expecting a call\
back.");if(arguments.length<2)throw new Y("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=n,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=t(a,o.key,o.attributes);return a}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let n=t.next();if(n.done)return n;let a=n.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),n=0;this._nodes.forEach((r,i)=>{t[n++]=U2(i,r)});let a=new Array(this._edges.size);return n=0,this._edges.forEach((r,i)=>{a[n++]=W2(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.
allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:a}}import(t,n=!1){if(t instanceof e)return t.forEachNode((l,c)=>{n?this.mergeNode(l,c):this.addNode(l,c)}),t.forEachEdge((l,c,u,d,h,g,p)=>{n?p?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):p?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!at(t))throw new Y("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!at(t.attributes))throw new Y("Graph.import: invalid attributes. Expecting a plain object.");n?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let a,r,i,o,s;if(t.nodes){if(i=t.nodes,!Array.isArray(i))throw new Y("Graph.import: invalid nodes. Expecting an array.");
for(a=0,r=i.length;a<r;a++){o=i[a],H2(o);let{key:l,attributes:c}=o;n?this.mergeNode(l,c):this.addNode(l,c)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=t.edges,!Array.isArray(i))throw new Y("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],j2(s);let{source:c,target:u,attributes:d,undirected:h=l}=s,g;"key"in s?(g=n?h?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:h?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,c,u,d)):(g=n?h?this.mergeUndirectedEdge:this.mergeDirectedEdge:h?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,c,u,d))}}return this}nullCopy(t){let n=new e(Xe({},this._options,t));return n.replaceAttributes(Xe({},this.getAttributes())),n}emptyCopy(t){let n=this.nullCopy(t);return this.
_nodes.forEach((a,r)=>{let i=Xe({},a.attributes);a=new n.NodeDataClass(r,i),n._nodes.set(r,a)}),n}copy(t){if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new ie(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new ie("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new ie("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that do\
es not because this would mean losing information about the current graph.");let n=this.emptyCopy(t),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,cp(n,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Xe({},i.attributes));return n}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let t={};this._nodes.forEach((i,o)=>{t[o]=i.attributes});let n={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let h=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[h]>"u"?a[h]=0:a[h]++,l+=`${a[h]}. `):l+=`[${o}]: `,l+=h,n[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Jg.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);
return r.attributes=this._attributes,r.nodes=t,r.edges=n,Mt(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(pe.prototype[Symbol.for("nodejs.util.inspect.custom")]=pe.prototype.inspect);K2.forEach(e=>{["add","merge","update"].forEach(t=>{let n=e.name(t),a=t==="add"?cp:Z2;e.generateKey?pe.prototype[n]=function(r,i,o){return a(this,n,!0,(e.type||this.type)==="undirected",null,r,i,o,t==="update")}:pe.prototype[n]=function(r,i,o,s){return a(this,n,!1,(e.type||this.type)==="undirected",r,i,o,s,t==="update")}})});o2(pe);y2(pe);I2(pe);$2(pe);var jo=class extends pe{constructor(t){let n=Xe({type:"directed"},t);if("multi"in n&&n.multi!==!1)throw new Y("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="directed")throw new Y('Directed\
Graph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},qo=class extends pe{constructor(t){let n=Xe({type:"undirected"},t);if("multi"in n&&n.multi!==!1)throw new Y("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="undirected")throw new Y('UndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Vo=class extends pe{constructor(t){let n=Xe({multi:!0},t);if("multi"in n&&n.multi!==!0)throw new Y("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(n)}},Ko=class extends pe{constructor(t){let n=Xe({type:"directed",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new Y("MultiDirectedGraph.from: inconsistent indication that the graph should be simp\
le in given options!");if(n.type!=="directed")throw new Y('MultiDirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Xo=class extends pe{constructor(t){let n=Xe({type:"undirected",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new Y("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="undirected")throw new Y('MultiUndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}};function ar(e){e.from=function(t,n){let a=Xe({},t.options,n),r=new e(a);return r.import(t),r}}ar(pe);ar(jo);ar(qo);ar(Vo);ar(Ko);ar(Xo);pe.Graph=pe;pe.DirectedGraph=jo;pe.UndirectedGraph=qo;pe.MultiGraph=Vo;pe.MultiDirectedGraph=Ko;pe.MultiUndirectedGraph=Xo;pe.InvalidArgumentsGraphError=Y;pe.NotFoundGraphError=
V;pe.UsageGraphError=ie;function Jo(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Qo(e,t){if(e){if(typeof e=="string")return Jo(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Jo(e,t):void 0}}function J2(e){if(Array.isArray(e))return e}function Q2(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=i.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw r}}
return s}}function eT(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function he(e,t){return J2(e)||Q2(e,t)||Qo(e,t)||eT()}function W(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=Qo(e))||t&&e&&typeof e.length=="number"){n&&(e=n);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function xt(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function ii(e,t,n){return e[0]=t,e[4]=typeof n=="number"?n:t,e}function du(e,t){var n=Math.sin(t),a=Math.cos(t);return e[0]=a,e[1]=n,e[3]=-n,e[4]=a,e}function hu(e,t,n){return e[6]=t,e[7]=n,e}function bn(e,t){var n=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=t[0],h=t[1],g=t[2],p=t[3],y=t[4],m=t[5],v=t[6],b=t[7],x=t[8];return e[0]=d*n+h*i+g*l,e[1]=d*a+h*o+g*c,e[2]=d*r+h*s+g*u,e[3]=p*n+y*i+m*l,e[4]=p*a+y*o+m*c,e[5]=p*r+y*s+m*u,e[6]=v*n+b*i+x*l,e[7]=
v*a+b*o+x*c,e[8]=v*r+b*s+x*u,e}function es(e,t){var n=Math.cos(t),a=Math.sin(t);return{x:n*e.x+a*e.y,y:-a*e.x+n*e.y}}function ma(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=t.x,u=t.y;return{x:c*a+u*i+s*n,y:c*r+u*o+l*n}}function up(e,t){var n=e.height/e.width,a=t.height/t.width;return n<1&&a>1||n>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/n,n))}function xn(e,t,n,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=t.width,u=t.height,d=xt(),h=Math.min(c,u)-2*a,g=up(t,n);return r?(bn(d,hu(xt(),s,l)),bn(d,ii(xt(),o)),bn(d,du(xt(),i)),bn(d,ii(xt(),c/h/2/g,u/h/2/g))):(bn(d,ii(xt(),2*(h/c)*g,2*(h/u)*g)),bn(d,du(xt(),-i)),bn(d,ii(xt(),1/o)),bn(d,hu(xt(),-s,-l))),d}function fu(e,t,n){var a=ma(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),
r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/n.width}function ts(e,t,n,a,r){var i=Math.floor(t/r*a),o=Math.floor(e.drawingBufferHeight/r-n/r*a);return[i,o]}var rr={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"\
#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"\
#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",
wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},dp=new Int8Array(4),Zo=new Int32Array(dp.buffer,0,1),hp=new Float32Array(dp.buffer,
0,1),tT=/^\s*rgba?\s*\(/,nT=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function oi(e){var t=0,n=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in rr)return oi(rr[i]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),n=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(tT.test(e)){var o=e.match(nT);o&&(t=+o[1],n=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:t,g:n,b:a,a:r}}function si(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=oi(e),a=n.r,r=n.g,i=n.b,o=n.a;return t?[a/255*o,r/255*
o,i/255*o,o]:[a/255,r/255,i/255,o]}var ir={};for(ri in rr)ir[ri]=St(rr[ri]),ir[rr[ri]]=ir[ri];var ri;function fp(e,t,n,a,r){return Zo[0]=a<<24|n<<16|t<<8|e,r&&(Zo[0]=Zo[0]&4278190079),hp[0]}function St(e){if(e=e.toLowerCase(),typeof ir[e]<"u")return ir[e];var t=oi(e),n=t.r,a=t.g,r=t.b,i=t.a;i=i*255|0;var o=fp(n,a,r,i,!0);return ir[e]=o,o}function Sn(e,t){hp[0]=St(e);var n=Zo[0];t&&(n=n|16777216);var a=n&255,r=n>>8&255,i=n>>16&255,o=n>>24&255;return[a,r,i,o]}function ya(e){var t=e>>>8&255,n=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|n<<8|t)>>>0}function ns(e,t,n,a){return(n<<24|t<<16|e<<8|a)>>>0}function gu(e,t,n,a,r,i){var o=ts(e,n,a,r,i),s=he(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=he(u,4),h=d[0],
g=d[1],p=d[2],y=d[3];return[h,g,p,y]}function pu(e){var t=oi(e),n=t.r,a=t.g,r=t.b,i=t.a,o=(n/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function aT(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mp(e){var t=aT(e,"string");return typeof t=="symbol"?t:t+""}function N(e,t,n){return(t=mp(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gp(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function j(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gp(Object(
n),!0).forEach(function(a){N(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gp(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ce(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function pp(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,mp(a.key),a)}}function ue(e,t,n){return t&&pp(e.prototype,t),n&&pp(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function va(e){return va=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},va(e)}function yp(){try{var e=!Boolean.prototype.
valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(yp=function(){return!!e})()}function rT(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function iT(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return rT(e)}function Ie(e,t,n){return t=va(t),iT(e,yp()?Reflect.construct(t,n||[],va(e).constructor):t.apply(e,n))}function mu(e,t){return mu=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},mu(e,t)}function Pe(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{
value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&mu(e,t)}function oT(e){if(Array.isArray(e))return Jo(e)}function sT(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function lT(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ae(e){return oT(e)||sT(e)||Qo(e)||lT()}function le(e){"@babel/helpers - typeof";return le=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},le(e)}function Wt(e){return le(e)==="object"&&e!==null&&"attribute"in e}function On(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function li(e){var t,n=WebGL2RenderingContext,a=n.UNSIGNED_BYTE,r=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!Wt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(pu(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function ci(e,t){if(typeof e=="string"){var n=si(e).map(function(c){return c.toFixed(6)}),a=he(n,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Gn(e){var t=e?.color;if(t===void 0){var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}var a=ci(t,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function ui(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function di(e){var t=e??{},n=t.segments,a=n===void 0?32:n,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var kp=He(zn());function vp(e){return le(e)==="object"&&"glsl"in e&&!("attributes"in e)}function bp(e){return le(e)==="object"&&"glsl"in e&&!("attributes"in e)}var hi={shapes:[On()],variables:{},layers:[li()],label:{},backdrop:{},labelAttachments:{}},or={paths:[ui(),di()],extremities:[],variables:{},layers:[Gn()],defaultHead:"none",defaultTail:"none",label:{}},as=["nodes","topNodes"],rs=["edges","topEdges"],is=[].concat(rs,as),xp={nodes:hi,edges:or,depthLayers:ae(is)};var cT=function(t){return t},uT=function(t){return t*t},dT=function(t){return t*(2-t)},hT=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},fT=function(t){return t*t*t},gT=function(t){return--t*t*t+1},pT=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},mT=function(t){return t===0?0:Math.pow(2,10*(t-1))},yT=function(t){return t===1?1:1-Math.pow(2,-10*t)},vT=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},yu={linear:cT,quadraticIn:uT,quadraticOut:dT,quadraticInOut:hT,cubicIn:fT,cubicOut:gT,cubicInOut:pT,exponentialIn:mT,exponentialOut:yT,exponentialInOut:vT};function os(e){return e?typeof e=="function"?e:yu[e]:yu.linear}function bu(e){return le(e)==="object"&&e!==null&&"attribute"in e}function Tp(e){return typeof e=="function"}function Ep(e){return le(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function _p(e){return le(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function Ap(e){return le(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var bT={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},xT={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},ST={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Cp(e){return j(j({},bT),e)}function Mp(e){return j(j({},xT),e)}function xu(e){return j(j({},ST),e)}var wT={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"i\
sHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},kT={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var ls={nodes:j(j({},wT),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:j(j({},kT),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function TT(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function ET(e){return"dict"in e}function cs(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(n){return t[n]===!0}):le(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=he(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function _T(e,t){var n=t[e.attribute];return n===void 0?e.defaultValue:n}function AT(e,t,n){var a,r,i,o,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var h=(l-c)/(u-c);h=Math.max(0,Math.min(1,h));var g=os(e.easing);h=g(h);
var p=(i=e.min)!==null&&i!==void 0?i:0,y=(o=e.max)!==null&&o!==void 0?o:1;return p+h*(y-p)}function CT(e,t){var n=t[e.attribute];if(n===void 0)return e.defaultValue;var a=String(n);return a in e.dict?e.dict[a]:e.defaultValue}function MT(e,t,n){return ET(e)?CT(e,t):TT(e)?AT(e,t):_T(e,t)}function Lp(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(n){return!!t[n]}):le(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=he(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function ss(e,t,n,a,r,i){if(e==null)return i;if(le(e)!=="object"&&typeof e!="function")return e;if(Ep(e)){var o=e.when(t,n,a,r)?e.then:e.else;return o===void 0?i:ss(o,t,n,a,r,i)}if(_p(e)){var s=cs(e.whenState,n)?e.then:e.else;return s===void 0?i:ss(s,t,n,a,r,i)}if(Ap(e)){var l=Lp(e.whenData,t)?e.then:
e.else;return l===void 0?i:ss(l,t,n,a,r,i)}if(Tp(e)){var c=e(t,n,a,r);return c??i}if(bu(e)){var u=MT(e,t);return u??i}return e}function Ht(e){if(e==null)return"static";if(Ep(e))return"graph-state";if(_p(e)){var t=Ht(e.then),n=e.else!==void 0?Ht(e.else):"static";return Rt("item-state",Rt(t,n))}if(Ap(e)){var a=Ht(e.then),r=e.else!==void 0?Ht(e.else):"static";return Rt(a,r)}return Tp(e)?"graph-state":(bu(e),"static")}function Rt(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function Su(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],n="static",a=null,r=null,i=W(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.
values(l);c<u.length;c++)for(var d=u[c],h=0,g=Object.values(d);h<g.length;h++){var p=g[h];n=Rt(n,Ht(p))}else if("matchState"in s&&"cases"in s){n=Rt(n,"item-state");for(var y=s.cases,m=0,v=Object.values(y);m<v.length;m++)for(var b=v[m],x=0,S=Object.values(b);x<S.length;x++){var w=S[x];n=Rt(n,Ht(w))}}else if("when"in s&&"then"in s)n="graph-state";else if("whenState"in s){n=Rt(n,"item-state");var k=s.then;if(k&&le(k)==="object")for(var E=0,A=Object.values(k);E<A.length;E++){var T=A[E];n=Rt(n,Ht(T))}var C=s.else;if(C&&le(C)==="object")for(var M=0,_=Object.values(C);M<_.length;M++){var L=_[M];n=Rt(n,Ht(L))}}else if("whenData"in s){var R=s.then;if(R&&le(R)==="object")for(var I=0,F=Object.values(R);I<F.length;I++){var O=F[I];n=Rt(n,Ht(O))}var G=s.else;if(G&&le(G)==="object")for(var B=0,U=Object.values(
G);B<U.length;B++){var X=U[B];n=Rt(n,Ht(X))}}else for(var K=0,Z=Object.entries(s);K<Z.length;K++){var J=he(Z[K],2),ee=J[0],nt=J[1];if(!ku.has(ee)&&(n=Rt(n,Ht(nt)),(ee==="x"||ee==="y")&&bu(nt))){var Ze=nt.attribute;ee==="x"&&!a&&(a=Ze),ee==="y"&&!r&&(r=Ze)}}}}catch(ft){i.e(ft)}finally{i.f()}return{dependency:n,xAttribute:a,yAttribute:r}}var wn={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",
backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},wu={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},ku=new Set(["when","whenState","whenData","then","else"]),Sp=Object.keys(wn),LT=Object.values(wn),wp=Object.keys(wu),RT=Object.values(wu);function sr(e,t,n,a,r,i,o){for(var s in t){var l;if(!ku.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=ss(t[s],n,a,r,i,c)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function Rp(e,t,n,a,r,i,o){var s=W(t),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in c&&
"cases"in c){var u,d=String((u=n[c.matchData])!==null&&u!==void 0?u:""),h=c.cases;d in h&&sr(e,h[d],n,a,r,i,o)}else if("matchState"in c&&"cases"in c){var g,p=String((g=a[c.matchState])!==null&&g!==void 0?g:""),y=c.cases;p in y&&sr(e,y[p],n,a,r,i,o)}else if("when"in c&&"then"in c){var m=c.when;if(!m(n,a,r,i))continue;sr(e,c.then,n,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!cs(c.whenState,a))continue;sr(e,c.then,n,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!Lp(c.whenData,n))continue;sr(e,c.then,n,a,r,i,o)}else sr(e,c,n,a,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Tu(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=Sp.length;l<c;l++)s[Sp[l]]=LT[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,h,g,p;return s.x=(u=
t.x)!==null&&u!==void 0?u:0,s.y=(d=t.y)!==null&&d!==void 0?d:0,o.size=(h=t.size)!==null&&h!==void 0?h:10,o.color=(g=t.color)!==null&&g!==void 0?g:"#666",o.label=(p=t.label)!==null&&p!==void 0?p:"",o}var y=Array.isArray(e)?e:[e];return Rp(s,y,t,n,a,r,wn),o}function Eu(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=wp.length;l<c;l++)s[wp[l]]=RT[l];if(!e){var u,d,h;return o.size=(u=t.size)!==null&&u!==void 0?u:1,o.color=(d=t.color)!==null&&d!==void 0?d:"#ccc",o.label=(h=t.label)!==null&&h!==void 0?h:"",o}var g=Array.isArray(e)?e:[e];return Rp(s,g,t,n,a,r,wu),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function DT(e,t,n){var a,r;if(e==null)return n;if(typeof e=="function")return(a=e(t))!==null&&a!==void 0?a:n;if(le(e)==="object"&&"when"in e){var i,o=e,s=o.when(t),l=s?o.then:o.else;return l===
void 0?n:typeof l=="function"?(i=l(t))!==null&&i!==void 0?i:n:l??n}if(le(e)==="object"&&"whenState"in e){var c,u=e,d=cs(u.whenState,t),h=d?u.then:u.else;return h===void 0?n:typeof h=="function"?(c=h(t))!==null&&c!==void 0?c:n:h??n}return(r=e)!==null&&r!==void 0?r:n}function _u(e,t){var n={};if(!e)return n;var a=Array.isArray(e)?e:[e],r=W(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(t),l=s?o.then:o.else;l&&le(l)==="object"&&vu(n,l,t)}else if("whenState"in o&&"then"in o){var c=cs(o.whenState,t),u=c?o.then:o.else;u&&le(u)==="object"&&vu(n,u,t)}else vu(n,o,t)}}catch(d){r.e(d)}finally{r.f()}return n}function vu(e,t,n){for(var a=0,r=Object.entries(t);a<r.length;a++){var i=he(r[a],2),o=i[0],s=i[1];ku.has(o)||(e[o]=DT(s,n))}}var us=(function(e){function t(){
var n;return ce(this,t),n=Ie(this,t),n.rawEmitter=n,n}return Pe(t,e),ue(t)})(kp.EventEmitter);var Dp=xp;function Au(e,t){var n=t.size;if(n!==0){var a=e.length;e.length+=n;var r=0;t.forEach(function(i){e[a+r]=i,r++})}}function Ip(e){e=e||{};for(var t=0,n=arguments.length<=1?0:arguments.length-1;t<n;t++){var a=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];a&&Object.assign(e,a)}return e}function lr(e,t){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&t[n]!==e[n])return!0;return!1}function Pp(e,t){var n=e,a=t;for(var r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&n[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==n[i])return!1;return!0}function ba(e,t,n){n?e.add(t):e.delete(t)}var Fp=He(jt());var zp={easing:"quadraticInOut",duration:150};function Bn(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function Cu(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function ds(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function Mu(e,t,n){var a=e[t];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(n<i.offset||n>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(n===i.offset)i.offset++,i.count--;else if(n===i.offset+i.count-1)i.count--;else{var o=n+1,s=i.offset+i.count-o;i.count=n-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function Lu(e,t,n){if(!e[t]){e[t]=[{offset:n,count:1}];return}for(var a=e[t],r=a.length,i=0;i<a.length;i++)if(n<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===n,c=s&&n+1===s.offset;
l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:n,count:1})}function Op(e){if(!(0,Fp.default)(e))throw new Error("Sigma: invalid graph instance.")}function hs(e){var t=he(e.x,2),n=t[0],a=t[1],r=he(e.y,2),i=r[0],o=r[1],s=Math.max(a-n,o-i),l=(a+n)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(h){return{x:.5+(h.x-l)/s,y:.5+(h.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var fs={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,
labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function gs(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,n=e.maxCameraRatio;if(typeof t=="number"&&typeof n=="number"&&n<t)throw new Error(
"Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Gp(e){return Ip({},fs,e)}var IT=new Set(["italic","oblique"]),PT=new Set(["bold","bolder","lighter"]);function ps(e){for(var t="normal",n="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(IT.has(s))n=s,i=o+1;else if(PT.has(s)||/^\d{3}$/.test(s))t=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:t,style:n}}function cr(e,t,n){var a=document.createElement(e);if(t)for(var r in t)a.style[r]=t[r];if(n)for(var i in n)a.setAttribute(i,n[i]);return a}function fi(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var qp=He(zn());function NT(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,n=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!n)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function Ss(e){var t=0;return e.forEach(function(n){return t+=NT(n)}),t}function Vp(e,t,n){var a=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,r=t.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(r,n),t.compileShader(r);var i=t.getShaderParameter(r,t.COMPILE_STATUS);if(!i){var o=t.getShaderInfoLog(r);throw t.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(n))}return r}function ks(e,t){return Vp("VERTEX",e,t)}function Ts(e,t){return Vp("FRAGMENT",e,t)}function Es(e,t){var n=e.createProgram();if(n===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=t.length;a<r;a++)e.attachShader(n,t[a]);e.linkProgram(n);var i=e.getProgramParameter(n,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error("loadProgram: error while linking the program: ".concat(o))}return n}function Ru(e){var t=e.gl,n=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;t.deleteShader(r),t.deleteShader(i),t.deleteProgram(a),t.deleteBuffer(n)}function fe(e){return e%1===0?e.toFixed(1):e.toString()}var ws=new Map,Kp=new Map,FT=0;function Nu(e,t){var n,a=(n=e.variables)===null||n===void 0||(n=n[t.source||
t.name.replace(/^a_/,"")])===null||n===void 0?void 0:n.default,r=typeof a=="number"?a:typeof t.defaultValue=="number"?t.defaultValue:0;return fe(r)}function vi(e,t,n){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[t,n].concat(ae(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return fe((s=o.value)!==null&&s!==void 0?s:0)})),ae(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function zT(e){var t,n=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(o){
var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Nu(e,o))}),i=[].concat(ae(a),ae(r));return i.length>0&&(n+="#"+i.join("#")),n}function Xp(e){var t=zT(e);if(!ws.has(t)){var n={},a=W(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(n[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}ws.set(t,{shape:e,uniformValues:n,slug:t}),Kp.set(t,FT++)}return t}function dr(e){var t;return(t=Kp.get(e))!==null&&t!==void 0?t:-1}function Yp(e){var t=[],n=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=W(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(n.has("rotate2D")?l=l.replace(r,""):n.add("rotate2D")),t.push(l)}}}catch(c){i.e(c)}finally{i.f()}return t.join(`
`)}function Zp(){return Yp(Array.from(ws.values()).map(function(e){return e.shape}))}function Jp(e){var t=Array.from(ws.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var n=t.map(function(a,r){var i=he(a,2),o=i[0],s=i[1].shape,l=vi(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Nu(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return length(uv) - size;
  }
}
`)}function _s(e){return Yp(e)}function hr(e){return ae(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function Qp(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var n=function(d){return vi(d,"uv","size")},a=function(d){var h,g;return(h=d.inradiusFactorGLSL)!==null&&h!==void 0?h:fe((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var r=e[0];return`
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
`)}var Sa={right:0,left:1,above:2,below:3,over:4},wa=5,As=3,Fu=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,fr=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,zu=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,em=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,tm=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,nm=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,am=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Ou=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Cs=2,tn=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Cs,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Wn=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Cs,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),rm=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Cs,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),ka=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function im(e,t){var n=function(o){return vi(o,"uv","size")};if(e.length===1)return{code:Bp(n(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(t?t[o]:o,": return ").concat(n(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(n(e[0]),`;
  }
}
int g_shapeId;
`).concat(Bp("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function Bp(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function OT(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=va(e))!==null;);return e}function Du(){return Du=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,n){var a=OT(e,t);if(a){var r=Object.getOwnPropertyDescriptor(a,t);return r.get?r.get.call(arguments.length<3?e:n):r.value}},Du.apply(null,arguments)}function Ye(e,t,n,a){var r=Du(va(1&a?e.prototype:e),t,n);return 2&a&&typeof r=="function"?function(i){return r.apply(n,i)}:r}var GT=1024,BT=1.5,om=-1,bi=(function(){function e(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:GT;ce(this,e),N(this,"texture",null),N(this,"dirty",!1),N(this,"dirtyRangeStart",1/0),N(this,"dirtyRangeEnd",-1),N(this,"indexMap",new Map),N(this,"freeIndices",[]),N(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),
this.TEXELS_PER_ITEM=n,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return ue(e,[{key:"computeTextureDimensions",value:function(n){var a=n*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"createTexture",value:function(){var n=this.gl;this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.textureWidth,this.textureHeight,0,n.RGBA,n.FLOAT,this.data),n.texParameteri(
n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null)}},{key:"resize",value:function(n){if(!(n<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(n*BT)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(n){var a=this.indexMap.get(n);if(a!==void 0)return a;var r;return this.freeIndices.
length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(n,r),r}},{key:"free",value:function(n){var a=this.indexMap.get(n);if(a!==void 0){this.indexMap.delete(n),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(n){var a;return(a=this.indexMap.get(n))!==null&&a!==void 0?a:-1}},{key:"has",value:function(n){return this.indexMap.has(n)}},{key:"markDirty",value:function(n){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,n),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,n+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var n=this.gl,a=this.textureWidth;n.activeTexture(n.TEXTURE0),n.bindTexture(n.
TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),h=Math.min(i,u);if(d<h){var g=d-c,p=h-d,y=this.data.subarray(d*4,h*4);n.texSubImage2D(n.TEXTURE_2D,0,g,l,p,1,n.RGBA,n.FLOAT,y)}}n.bindTexture(n.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){
return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function Dt(e){
var t={},n={},a=0,r=W(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=W(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in t||(t[u]=a,n[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:t,specs:n}}var Ms=(function(e){function t(n,a,r){var i;return ce(this,t),i=Ie(this,t,[n,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return Pe(t,e),ue(t,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&
this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(bi);function Ls(e,t,n){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=W(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=t.offsets[u];if(d!==void 0){var h=n?.get(i);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(h!=null&&h.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function Rs(e,t,n,a,r,i){n.fill(0);for(var o=0,s=e.length;o<s;o++){
var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var h=typeof u=="string"?u:l.defaultColor||a,g=Sn(h),p=he(g,4),y=p[0],m=p[1],v=p[2],b=p[3];n[c]=y/255,n[c+1]=m/255,n[c+2]=v/255,n[c+3]=b/255}else if(l.size===1)n[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var S=0;S<l.size;S++){var w;n[c+S]=(w=x[S])!==null&&w!==void 0?w:0}}}}var ms=["r","g","b","a"];function ur(e,t){var n=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(n);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,c=t.textureWidthUniform,u=t.textureSamplerUniform,
d=t.outputPrefix,h=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<r;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(c,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var y=[],m=function(){var S=b[v],w=a[S],k=n[S],E=Math.floor(k/4),A=k%4,T="".concat(s,"Texel").concat(E),C="".concat(s,"Texel").concat(E+1),M="".concat(s,"Fetched_").concat(S);if(w.size===1)g.push("  float ".concat(M," = ").concat(T,".").concat(ms[A],";"));else if(w.size===4&&A===0)g.push("  vec4 ".concat(M," = ").concat(T,";"));else{var _=A+w.size;if(_<=4){var L="v\
ec".concat(w.size),R=ms.slice(A,_).join("");g.push("  ".concat(L," ").concat(M," = ").concat(T,".").concat(R,";"))}else{var I=w.size===4?"vec4":"vec".concat(w.size),F=ms.slice(A).map(function(B){return"".concat(T,".").concat(B)}),O=ms.slice(0,_-4).map(function(B){return"".concat(C,".").concat(B)}),G=[].concat(ae(F),ae(O)).join(", ");g.push("  ".concat(I," ").concat(M," = ").concat(I,"(").concat(G,");"))}}y.push("  ".concat(h).concat(S," = ").concat(M,";"))},v=0,b=o;v<b.length;v++)m();return{fetchCode:g.join(`
`),varyingAssignments:y.join(`
`)}}function Gu(e,t,n){if(!(!t||n.type==="sampler2D"))switch(n.type){case"float":e.uniform1f(t,n.value);break;case"int":case"bool":e.uniform1i(t,n.value);break;case"vec2":e.uniform2fv(t,n.value);break;case"vec3":e.uniform3fv(t,n.value);break;case"vec4":e.uniform4fv(t,n.value);break;case"mat3":e.uniformMatrix3fv(t,!1,n.value);break;case"mat4":e.uniformMatrix4fv(t,!1,n.value);break}}var $T=N(N(N(N(N(N(N(N({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function ys(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var Hn=(function(){function e(t,n,a){ce(this,e),N(this,"floats",new Float32Array),N(this,"ints",new Uint32Array),N(this,"constantArray",new Float32Array),N(this,"capacity",0),N(this,"verticesCount",0),N(this,"bufferGeneration",0),N(this,"uploadedGeneration",new Map),N(this,"constantBufferGeneration",0),N(this,"uploadedConstantGeneration",new Map),N(this,"renderOffset",0),N(this,"renderCount",-1),N(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),N(this,"shadersLogged",!1),N(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRI\
BUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Ss(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",t,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,ys(r.VERTEX_SHADER_SOURCE),ys(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Ss(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<
this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return ue(e,[{key:"kill",value:function(){Ru(this.normalProgram),this.pickProgram&&Ru(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(n,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=ks(a,r),c=Ts(a,i),u=Es(a,[l,c]),d={};this.UNIFORMS.forEach(function(p){var y=a.getUniformLocation(
u,p);y&&(d[p]=y)});var h={};this.ATTRIBUTES.forEach(function(p){h[p.name]=a.getAttribLocation(u,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){h[p.name]=a.getAttribLocation(u,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:n,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:h,isPicking:n==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(n){var a=this,r=0,i=n.gl,o=n.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,n.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!1)}),this.uploadedConstantGeneration.get(n.constantBuffer)!==this.constantBufferGeneration){
var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(n.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,n.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.
bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(n){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n)})}},{key:"bindAttribute",value:function(n,a,r,i){var o=$T[n.type];if(typeof o!=
"number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(n.type,'"'));var s=a.attributeLocations[n.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Ss(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,n.size,n.type,n.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return n.size*o}},{key:"unbindAttribute",value:function(n,a,r){var i=a.attributeLocations[n.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(n){n!==this.capacity&&(this.capacity=n,this.verticesCount=this.VERTICES*n,this.floats=new Float32Array(this.isInstanced?
this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(n,a){var r;Gu(a.gl,(r=a.uniformLocations[n.name])!==null&&r!==void 0?r:null,n)}},{key:"renderProgram",value:function(n,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(n,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(n,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=
!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:ys(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:ys(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(n,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&n.pickingFrameBuffer){var s=Math.ceil(n.width*n.pixelRatio/n.downSizingRatio),l=Math.ceil(n.height*n.pixelRatio/n.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,n.pickingFrameBuffer),
o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(n,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio)}}}},{key:"drawWebGL",value:function(n,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(n,0,this.VERTICES,o):i.drawArrays(n,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),jn=2,xi=7,sm={below:0,above:1,left:2,right:3};function UT(){var e=`#version 300 es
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

`.concat(tn,`
`).concat(Wn,`
`).concat(ka,`
`).concat(Ou,`
`).concat(fr,`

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
  float gap = `).concat(jn.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var WT=`#version 300 es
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
`;function HT(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wa,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=UT(),d=WT,h=(function(g){function p(){var y;ce(this,p);for(var m=arguments.length,v=new Array(m),b=0;b<m;b++)v[b]=arguments[b];return y=Ie(this,p,[].concat(v)),N(y,"totalCount",0),N(y,"bufferCapacity",0),y}return Pe(p,g),ue(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,v=m.FLOAT,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTex\
ture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,v){var b=this.floats,x=m*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,
b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(m,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,m.matrix),b.uniform2f(x.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,m.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,m.sizeRatio),b.uniform1f(x.u_correctionRatio,m.correctionRatio),b.uniform1f(x.u_cameraAngle,m.cameraAngle),b.uniform1f(x.u_pixelRatio,m.pixelRatio),b.uniform1f(x.u_labelMargin,p.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(m.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,m.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,m.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),b.uniform1i(
x.u_atlasTexture,xi)}},{key:"reallocateAttachments",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),Ye(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])})(Hn);return N(h,"labelMargin",l),new h(e,t,n)}var $n=5;function Ds(e,t){return[].concat(ae(t),ae(e.map(function(n){var a;return{attributes:(a=n.attributes)!==null&&a!==void 0?a:[]}})))}function gr(e,t){var n=Dt(Ds(e,t)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},
i={},o=W(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=n.offsets[l],i[l]=n.specs[l]}}catch(c){o.e(c)}finally{o.f()}return j(j({},n),{},{offsets:r,specs:i})}function lm(e,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(g){return g.uniforms}).filter(function(g){return n.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=t.flatMap(function(g){return g.uniforms}).filter(function(g){return n.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Ds(e,t),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"out ".concat(y," v_").concat(p,";")}).join(`
`),c=ur(Dt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,h=`#version 300 es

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
`).concat(tn,`
`).concat(Wn,`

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
`);return h}function cm(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=t.map(function(p,y){var m="layer_".concat(p.name),v=[].concat(ae(p.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),ae(p.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(m,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=t.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),c=new Set,u=Ds(e,t).flatMap(function(p){return p.attributes}).filter(function(p){var y=p.name.replace(/^a_/,"");return c.has(y)?!1:(c.add(y),!0)}).map(function(p){var y=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"in ".concat(m," v_").concat(y,";")}).join(`
`),d=_s(e),h=Qp(e,n),g=`#version 300 es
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
`).concat(h,`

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
`);return g}function um(e,t){var n=new Set;return n.add("u_matrix"),n.add("u_sizeRatio"),n.add("u_correctionRatio"),n.add("u_cameraAngle"),n.add("u_pickingPadding"),n.add("u_nodeDataTexture"),n.add("u_nodeDataTextureWidth"),n.add("u_layerAttributeTexture"),n.add("u_layerAttributeTextureWidth"),n.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),t.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),Array.from(n)}function dm(e){var t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,a=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:n,normalized:!0},{name:"a_opacity",size:1,type:a}]}function Iu(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:lm(
t,n),fragmentShader:cm(t,n,a,i),uniforms:um(t,n),attributes:dm()}}function hm(e,t,n){var a=gr(e,t),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(n," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function fm(e){var t,n,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=ur(gr(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(fe((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(fe((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(c,u){var d,h=i?i[u]:u;return"    case ".concat(h,": inradiusFactor = ").concat(fe((d=c.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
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
`.concat(hm(a,r,"out"),`

`).concat(tn,`
`).concat(Wn,`
`).concat(ka,`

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

  `).concat(Fu,`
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
`);return l}function gm(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=_s(t),i=hr(t).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=function(g){return vi(g,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(o(t[0]),";");else{var l=t.map(function(h,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(h),"; break;")}).join(`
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
`.concat(hm(t,n,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(em,`
`).concat(tm,`
`).concat(nm,`
`).concat(am,`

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
`);return d}function pm(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],n=W(hr(e)),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.includes(r.name)||t.push(r.name)}}catch(i){n.e(i)}finally{n.f()}return t}function mm(e){return{vertexShader:fm(e),fragmentShader:gm(e),uniforms:pm(e.shapes)}}function ym(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provide\
d in 'shapes'");var h=(r=s.margin)!==null&&r!==void 0?r:5,g=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},p={shapes:l,layers:c,shapeGlobalIds:d},y=mm(p),m=(function(v){function b(){var x;ce(this,b);for(var S=arguments.length,w=new Array(S),k=0;k<S;k++)w[k]=arguments[k];return x=Ie(this,b,[].concat(w)),N(x,"totalBackdropCount",0),N(x,"bufferCapacity",0),x}return Pe(b,v),ue(b,[{key:"getDefinition",value:function(){var S=WebGL2RenderingContext,w=S.FLOAT,k=S.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:k,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:w},{name:"a_labelWidth",size:1,type:w},{name:"a_labelHeight",size:1,type:w},{name:"a_textHeight",size:1,type:w},{name:"a_positio\
nMode",size:1,type:w},{name:"a_labelAngle",size:1,type:w},{name:"a_backdropColor",size:4,type:w},{name:"a_backdropShadowColor",size:4,type:w},{name:"a_backdropShadowBlur",size:1,type:w},{name:"a_backdropPadding",size:1,type:w},{name:"a_backdropBorderColor",size:4,type:w},{name:"a_backdropExtra",size:4,type:w},{name:"a_labelBoxOffset",size:2,type:w}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:w}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(S,w){var k=this.floats,E=this.STRIDE,A=S*E;k[A++]=w.nodeIndex,k[A++]=w.labelWidth,k[A++]=w.labelHeight,k[A++]=w.textHeight,k[A++]=Sa[w.position],k[A++]=w.labelAngle,k[A++]=w.backdropColor[0],k[A++]=w.backdropColor[1],k[A++]=w.backdropColor[2],k[A++]=w.backdropColor[3],k[A++]=w.backdropShadowColor[0],k[A++]=
w.backdropShadowColor[1],k[A++]=w.backdropShadowColor[2],k[A++]=w.backdropShadowColor[3],k[A++]=w.backdropShadowBlur,k[A++]=w.backdropPadding,k[A++]=w.backdropBorderColor[0],k[A++]=w.backdropBorderColor[1],k[A++]=w.backdropBorderColor[2],k[A++]=w.backdropBorderColor[3],k[A++]=w.backdropBorderWidth,k[A++]=w.backdropCornerRadius,k[A++]=w.backdropLabelPadding,k[A++]=w.backdropArea,k[A++]=w.labelBoxOffset[0],k[A++]=w.labelBoxOffset[1]}},{key:"setUniforms",value:function(S,w){var k=w.gl,E=w.uniformLocations;k.uniformMatrix3fv(E.u_matrix,!1,S.matrix),k.uniform1f(E.u_sizeRatio,S.sizeRatio),k.uniform1f(E.u_correctionRatio,S.correctionRatio),k.uniform1f(E.u_cameraAngle,S.cameraAngle),k.uniform2f(E.u_resolution,S.width*S.pixelRatio,S.height*S.pixelRatio),k.uniform1f(E.u_pixelRatio,S.pixelRatio),k.uniform1f(
E.u_labelMargin,b.labelMargin),k.uniform1f(E.u_zoomLabelSizeRatio,1/g(S.zoomRatio)),k.uniform1f(E.u_labelPixelSnapping,S.labelPixelSnapping),k.uniform1i(E.u_nodeDataTexture,S.nodeDataTextureUnit),k.uniform1i(E.u_nodeDataTextureWidth,S.nodeDataTextureWidth),k.uniform1i(E.u_nodeFrameTexture,S.nodeFrameTextureUnit),k.uniform1i(E.u_nodeFrameTextureWidth,S.nodeFrameTextureWidth);var A=u();E.u_layerAttributeTexture&&A&&(A.bind($n),k.uniform1i(E.u_layerAttributeTexture,$n),k.uniform1i(E.u_layerAttributeTextureWidth,A.getTextureWidth()),k.uniform1i(E.u_layerAttributeTexelsPerNode,A.getTexelsPerItem()));var T=W(hr(l)),C;try{for(T.s();!(C=T.n()).done;){var M=C.value;this.setTypedUniform(M,w)}}catch(_){T.e(_)}finally{T.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===
0}},{key:"drawWebGL",value:function(S,w){var k=w.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(S,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(S,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(S){this.totalBackdropCount=S,S>this.bufferCapacity&&(this.bufferCapacity=Math.max(S,Math.ceil(this.bufferCapacity*1.5)||10),Ye(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(Hn);return N(m,"labelMargin",h),new m(e,t,n)}var Bu=(function(e){function t(){var n;ce(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Ie(this,t,[].concat(r)),N(n,"totalCharacterCount",0),N(n,"bufferCapacity",0),n}return Pe(t,e),ue(t,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,
s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Ye(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(Hn);function jT(){var e=`#version 300 es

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

`.concat(tn,`
`).concat(Wn,`
`).concat(ka,`
`).concat(Ou,`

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

  `).concat(Fu,`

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
`);return e}var qT=`#version 300 es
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
`;function VT(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wa,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=jT(),d=(function(h){function g(){var p;ce(this,g);for(var y=arguments.length,m=new Array(y),v=0;v<y;v++)m[v]=arguments[v];return p=Ie(this,g,[].concat(m)),N(p,"totalCount",0),N(p,"bufferCapacity",0),p}return Pe(g,h),ue(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:qT,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_node\
DataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,m){var v=this.floats,b=this.ints,x=y*this.STRIDE;v[x++]=m.nodeIndex,b[x++]=m.id,v[x++]=m.color,v[x++]=m.labelWidth,v[x++]=m.labelHeight,v[x++]=m.textHeight,v[x++]=m.positionMode,v[x++]=m.labelAngle,v[x++]=m.padding}},{key:"setUnifo\
rms",value:function(y,m){var v=m.gl,b=m.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_labelMargin,g.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,y.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,y.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,y.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,y.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasN\
othingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,m){var v=m.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Ye(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Hn);return N(d,"labelMargin",l),new d(e,t,n)}var en={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},gi=2,mi=1e20;function KT(e,t,n,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(n," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.
textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function XT(e,t,n,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(t),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,h=s.actualBoundingBoxRight,g=Math.ceil(c),p=Math.ceil(d),y=Math.max(0,Math.min(o-n,Math.ceil(d)+Math.ceil(h))),m=Math.min(o-n,g+Math.ceil(u)),v=y+2*n,b=m+2*n,x=Math.max(v*b,0),S=new Uint8ClampedArray(x),w={data:S,width:v,height:b,glyphWidth:y,glyphHeight:m,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(y===0||m===0)return w;var k=e.gridInner,E=e.gridOuter;i.clearRect(n,n,y,m),i.fillText(t,n+p,n+g);var A=i.getImageData(n,n,y,m);E.fill(mi,0,x),k.fill(0,
0,x);for(var T=0;T<m;T++)for(var C=0;C<y;C++){var M=A.data[4*(T*y+C)+3]/255;if(M!==0){var _=(T+n)*v+C+n;if(M===1)E[_]=0,k[_]=mi;else{var L=.5-M;E[_]=L>0?L*L:0,k[_]=L<0?L*L:0}}}$p(E,0,0,v,b,v,e.f,e.v,e.z),$p(k,n,n,y,m,v,e.f,e.v,e.z);for(var R=0;R<x;R++){var I=Math.sqrt(E[R])-Math.sqrt(k[R]);S[R]=Math.round(255-255*(I/a+r))}return w}function $p(e,t,n,a,r,i,o,s,l){for(var c=t;c<t+a;c++)Up(e,n*i+c,i,r,o,s,l);for(var u=n;u<n+r;u++)Up(e,u*i+t,1,a,o,s,l)}function Up(e,t,n,a,r,i,o){i[0]=0,o[0]=-mi,o[1]=mi,r[0]=e[t];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[t+s*n];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=mi}for(var h=0,g=0;h<a;h++){for(;o[g+1]<h;)g++;var p=i[g],y=h-p;e[t+h*n]=r[p]+y*y}}var xa=(function(e){function t(){var n,a=arguments.length>0&&
arguments[0]!==void 0?arguments[0]:{};return ce(this,t),n=Ie(this,t),N(n,"fonts",new Map),N(n,"textures",[]),N(n,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),N(n,"pendingGlyphs",[]),N(n,"debounceTimer",null),n.options=j(j({},en),a),n.canvas=document.createElement("canvas"),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n.ctx=n.canvas.getContext("2d",{willReadFrequently:!0}),n.measureCanvas=document.createElement("canvas"),n.measureCtx=n.measureCanvas.getContext("2d"),n.textures.push(n.ctx.getImageData(0,0,1,1)),n}return Pe(t,e),ue(t,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=KT(this.options.fontSize,
a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=W(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.
measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=W(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},
{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=W(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,h=u.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(h))){var p=String.fromCodePoint(h),y=XT(g.generator,p,i,o,s),m=y.width,v=y.height;this.cursor.x+m+gi>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+gi,this.cursor.rowHeight=0),this.cursor.y+v+gi>r&&(this.finalizeCurrentTexture(),this.cursor=
{x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=y.data,x=new Uint8ClampedArray(m*v*4),S=0;S<b.length;S++){var w=S*4;x[w]=255,x[w+1]=255,x[w+2]=255,x[w+3]=b[S]}var k=new ImageData(x,m,v);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var E={charCode:h,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-i,bearingY:y.glyphTop+i,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(h,E),this.cursor.x+=m+gi,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(A){l.e(A)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"fina\
lizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+gi),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(qp.EventEmitter);N(xa,"ATLAS_UPDATED_EVENT","atlasUpdated");var YT=en.fontSize;function vm(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(fe(YT),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(tn,`
`).concat(Wn,`
`).concat(ka,`
`).concat(zu,`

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
`);return t}function bm(){var e=`#version 300 es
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
`;return e}function xm(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Sm(){return{vertexShader:vm(),fragmentShader:bm(),uniforms:xm()}}function wm(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:wa,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=Sm(),d=(function(h){function g(p,y,m){var v,b,x,S;if(ce(this,g),S=Ie(this,g,[p,y,m]),N(S,"atlasTexture",null),N(S,"atlasNeedsUpdate",!1),N(S,"labelGlyphCache",new Map),S.atlasFontSize=en.fontSize*fi(),S.atlasManager=new xa({fontSize:S.atlasFontSize}),
S.gamma=.025,S.sdfBuffer=en.cutoff,S.atlasTexture=p.createTexture(),!S.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,S.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),S.atlasManager.on(xa.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0});var w={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return S.defaultFontKey=S.atlasManager.registerFont(
w),S}return Pe(g,h),ue(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,
-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(y);return}var v=m.text,b=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],S=[],w=0,k=0,E=0,A=W(v),T;try{for(A.s();!(T=A.n()).done;){var C=T.value,M=C.codePointAt(0);if(M===void 0){x.push(void 0),S.push(w);continue}var _=this.atlasManager.getGlyph(M,b);x.push(_),S.push(w),_&&(w+=_.advance,k=Math.max(k,_.bearingY),E=Math.max(E,_.atlasHeight-_.bearingY))}}catch(L){A.e(L)}finally{A.f()}this.labelGlyphCache.set(y,{glyphs:x,xOffsets:S,totalWidth:w,totalHeight:k+E,verticalCenterOffset:(k-E)/2})}},{key:"processCharacter",value:function(y,m,v,b){var x=this.floats,S=this.STRIDE,w=y*S,k=this.labelGlyphCache.get(m.parentKey);if(!k||!k.glyphs[b]){for(var E=0;E<
S;E++)x[w+E]=0;return}var A=k.glyphs[b],T=k.xOffsets[b],C=m.size/this.atlasFontSize,M=St(m.color),_=w;x[_++]=m.nodeIndex,x[_++]=(T+A.bearingX)*C,x[_++]=-A.bearingY*C,x[_++]=A.atlasWidth*C,x[_++]=A.atlasHeight*C,x[_++]=A.atlasX,x[_++]=A.atlasY,x[_++]=A.atlasWidth,x[_++]=A.atlasHeight,x[_++]=M,x[_++]=m.margin,x[_++]=Sa[m.position],x[_++]=k.totalWidth*C,x[_++]=m.size,x[_++]=k.verticalCenterOffset*C,x[_++]=k.totalHeight*C,x[_++]=m.labelAngle}},{key:"processLabel",value:function(y,m,v){return this.prepareLabelGlyphs(y,v),Ye(g,"processLabel",this,3)([y,m,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,m=this.atlasManager.getTextures();if(m.length!==0){var v=m[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,
v.width,v.height,0,y.RGBA,y.UNSIGNED_BYTE,v.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,m){var v=m.gl,b=m.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,
y.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,y.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(y.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,m){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Ye(g,"renderProgram",this,3)([y,m])}},{key:"registerFont",value:function(y){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont(
{family:y,weight:m,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,m,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,S=0,w=0,k=W(y),E;try{for(k.s();!(E=k.n()).done;){var A=E.value,T=A.codePointAt(0);if(T!==void 0){var C=this.atlasManager.getGlyph(T,b);C&&(x+=C.advance,S=Math.max(S,C.bearingY),w=Math.max(w,C.atlasHeight-C.bearingY))}}}catch(_){k.e(_)}finally{k.f()}var M=m/this.atlasFontSize;return{width:x*M,height:m,textHeight:(S+w)*M}}},{key:"ensureGlyphsReady",value:function(y,m){var v=m||this.defaultFontKey,b=W(y),x;try{for(b.s();!(x=b.n()).done;){var S=x.value;this.atlasManager.ensureGlyphs(S,v)}}catch(w){b.e(w)}finally{b.f()}this.
atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ye(g,"kill",this,3)([])}}])})(Bu);return N(d,"labelMargin",l),N(d,"zoomToLabelSizeRatioFunction",c),new d(e,t,n)}var ZT=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function JT(e,t,n){var a=_s(e),r=hr(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=im(e,n),o=i.code,s=i.multiShape,l=gr(e,t),c=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=ur(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,h=u.varyingAssignments,g=`#version 300 es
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

`).concat(tn,`
`).concat(Wn,`
`).concat(a,`
`).concat(o,`
`).concat(zu,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(d,`
`).concat(h,`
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
`);return g}var $u=(function(){function e(t,n){ce(this,e),N(this,"uniformLocations",{});var a=n.shapes,r=n.layers,i=n.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=hr(a),this.hasAttributeData=Object.keys(gr(a,r).offsets).length>0,this.vertexShader=ks(t,JT(a,r,i)),this.fragmentShader=Ts(t,ZT),this.program=Es(t,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(ae(this.shapeUniforms.map(function(v){return v.name}))),s=W(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=t.getUniformLocation(
this.program,c)}}catch(v){s.e(v)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer);var d=W([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),h;try{for(d.s();!(h=d.n()).done;){var g=he(h.value,2),p=g[0],y=g[1],m=t.getAttribLocation(this.program,p);m>=0&&(t.enableVertexAttribArray(m),t.vertexAttribPointer(m,1,t.FLOAT,!1,u,y))}}catch(v){d.e(v)}finally{d.f()}t.bindVertexArray(null)}return ue(e,[{key:"run",value:function(n,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,n.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(
l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind($n),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,$n),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=W(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Gu(s,this.uniformLocations[d.name],d)}}catch(h){c.e(h)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),
s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteBuffer(this.buffer),n.deleteVertexArray(this.vao)}}])})();N($u,"FLOATS_PER_POINT",3);function Uu(e,t,n,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(E,A){var T=Xp(E);A===0&&(d=T),c[E.name]=A,u[A]=dr(T)});var h=ae(a.layers),g=Iu({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),p=wm(e,null,n,{label:s}),y=ym(e,null,n,{shapes:l,layers:h,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>
1?u:void 0}),m=VT(e,t,n,{label:s}),v=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?HT(e,null,n,{label:s}):null,b=new $u(e,{shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0}),x=Ds(l,h),S=Dt(x),w=(i=(function(E){function A(T,C,M){var _;ce(this,A),_=Ie(this,A,[T,C,M]),N(_,"layerLifecycles",new Map),N(_,"layersNeedingRegeneration",new Set),N(_,"attrDescriptors",[]),_._pickingBuffer=C;var L=w.layerTextures.get(T);L||(L=new Ms(T,S),w.layerTextures.set(T,L)),_.layerAttributeTexture=L;var R=w.textureRefCounts.get(T)||0;w.textureRefCounts.set(T,R+1),_.packedAttributeData=new Float32Array(S.floatsPerItem),h.forEach(function(F,O){if(F.lifecycle){var G={gl:T,renderer:{refresh:function(){return M.refresh()}},getUniformLocation:function(X){return T.getUniformLocation(_.normalProgram.program,
X)},requestShaderRegeneration:function(){_.layersNeedingRegeneration.add(O)},requestRefresh:function(){M.refresh()}},B=F.lifecycle(G);_.layerLifecycles.set(O,B)}}),_.layerLifecycles.forEach(function(F){var O;(O=F.init)===null||O===void 0||O.call(F)});var I=new Map;return _.layerLifecycles.forEach(function(F,O){F.getAttributeData&&I.set(O,F)}),_.attrDescriptors=Ls(x,S,I),_}return Pe(A,E),ue(A,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,M=C.FLOAT,_=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:_,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:M}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;
if(this.layersNeedingRegeneration.size!==0){h=h.map(function(O,G){if(C.layersNeedingRegeneration.has(G)){var B=C.layerLifecycles.get(G);if(B!=null&&B.regenerate){var U=B.regenerate();return j(j({},U),{},{lifecycle:O.lifecycle})}}return O}),this.layersNeedingRegeneration.clear(),g=Iu({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var M=this.normalProgram.gl,_=this.normalProgram,L=_.program,R=_.buffer,I=_.vertexShader,F=_.fragmentShader;M.deleteProgram(L),M.deleteBuffer(R),M.deleteShader(I),M.deleteShader(F),this.normalProgram=this.getProgramInfo("normal",M,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){
this.layerAttributeTexture.upload()}},{key:"process",value:function(C,M,_,L){var R=M*this.STRIDE;if(_.visibility==="hidden"){for(var I=R+this.STRIDE;R<I;R++)this.floats[R]=0;this.floats[M*this.STRIDE]=om;return}this.processVisibleItem(ya(C),R,_,L)}},{key:"processVisibleItem",value:function(C,M,_,L){var R,I=this.floats,F=this.ints;if(I[M++]=L,F[M++]=C,I[M++]=(R=_.opacity)!==null&&R!==void 0?R:1,S.floatsPerItem!==0){var O=this.packedAttributeData;Rs(this.attrDescriptors,_,O,_.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(L,O)}}},{key:"setUniforms",value:function(C,M){var _=this,L=M.gl,R=M.uniformLocations;R.u_matrix&&L.uniformMatrix3fv(R.u_matrix,!1,C.matrix),R.u_sizeRatio&&L.uniform1f(R.u_sizeRatio,C.sizeRatio),R.u_correctionRatio&&L.uniform1f(R.u_correctionRatio,
C.correctionRatio),R.u_pickingPadding&&L.uniform1f(R.u_pickingPadding,C.nodePickingPadding),R.u_cameraAngle&&L.uniform1f(R.u_cameraAngle,C.cameraAngle),R.u_nodeDataTexture&&L.uniform1i(R.u_nodeDataTexture,C.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&L.uniform1i(R.u_nodeDataTextureWidth,C.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind($n),L.uniform1i(R.u_layerAttributeTexture,$n)),R.u_layerAttributeTextureWidth&&L.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&L.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(F){_.setTypedUniform(F,M)})}),h.forEach(function(I){I.uniforms.forEach(function(F){
_.setTypedUniform(F,M)})})}},{key:"render",value:function(C,M,_){this.maybeRegenerateShaders(),Ye(A,"render",this,3)([C,M,_])}},{key:"renderProgram",value:function(C,M){var _=M.gl,L=M.program;_.useProgram(L),M===this.normalProgram&&this.layerLifecycles.forEach(function(R){var I;(I=R.beforeRender)===null||I===void 0||I.call(R)}),Ye(A,"renderProgram",this,3)([C,M])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(_){var L;(L=_.kill)===null||L===void 0||L.call(_)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,M=(w.textureRefCounts.get(C)||1)-1;M<=0?(this.layerAttributeTexture.kill(),w.layerTextures.delete(C),w.textureRefCounts.delete(C)):w.textureRefCounts.set(C,M),Ye(A,"kill",this,3)([])}}])})(Hn),N(i,"layerTextures",new WeakMap),N(i,"textureRefCounts",new WeakMap),
i),k=new w(e,null,n);return{nodeProgram:k,labelProgram:p,backdropProgram:y,labelBackgroundProgram:m,attachmentProgram:v,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Un=6;function Si(e){var t=e.offsets,n=e.specs,a=e.floatsPerItem,r=Object.keys(t);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(g){var p=n[g].size===1?"float":"vec".concat(n[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),c=s.map(function(g){return"in ".concat(g)}).join(`
`),u=ur(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,h=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:h}}function QT(e){return`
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
`)}function eE(e){return`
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
`)}function km(e){return`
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
`)}function Wu(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function tE(e){return`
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
`)}function nE(e){return`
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
`)}function aE(e){return`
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
`)}function rE(e){return`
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
`)}function vs(e,t){var n=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return n.test(e)}function Tm(e,t){var n=[];return vs(t,"path_".concat(e,"_length"))||n.push(tE(e)),vs(t,"path_".concat(e,"_closest_t"))||n.push(nE(e)),vs(t,"path_".concat(e,"_distance"))||n.push(aE(e)),vs(t,"path_".concat(e,"_t_at_distance"))||n.push(rE(e)),n.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(n.join(`
`)):""}function Em(e){var t,n,a,r=e.paths,i=e.layers,o=(t=e.extremities)!==null&&t!==void 0?t:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(n=e.defaultHead)!==null&&n!==void 0?n:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var _m=WebGL2RenderingContext,yi=_m.FLOAT,Wp=_m.UNSIGNED_BYTE;function iE(e,t,n){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth",
"u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Hu(e){var t=new Set,n=[],a=W(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t.has(i.name)||(t.add(i.name),n.push("// Path: ".concat(i.name)),n.push(i.glsl),n.push(km(i.name)),n.push(Tm(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return n.join(`

`)}function oE(e){var t=[],n=W(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push("// Extremity: ".concat(r.name)),t.push(r.glsl)}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}var sE=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function lE(e,t){var n=t.queryName,a=t.pathFunc,r=t.returnType,i=t.params,o=t.args;if(e.length===1)return"".concat(r,"\
 ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function ju(e){return sE.map(function(t){return lE(e,t)}).join(`

`)}function cE(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(n,a){return"    case ".concat(a,": return extremity_").concat(n.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function uE(e){var t=[],n=W(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push(QT(r.name)),t.push(eE(r.name))}}catch(s){n.e(s)}finally{n.f()}if(e.length===1)t.push(`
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

`)}function dE(e,t,n,a,r){var i=Dt([].concat(ae(e),ae(n))),o=Si(i),s=gr(a,r),l=Object.keys(s.offsets),c=function(E){var A=s.specs[E].size;return A===1?"float":"vec".concat(A)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=ur(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),h=ur(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
`),p=l.map(function(k){return"  g_".concat(k," = v_source_").concat(k,";")}).join(`
`),y=l.map(function(k){return"  g_".concat(k," = v_target_").concat(k,";")}).join(`
`),m=new Set,v=[],b=function(E){m.has(E.name)||(m.add(E.name),v.push("uniform ".concat(E.type," ").concat(E.name,";")))};e.forEach(function(k){return k.uniforms.forEach(b)}),t.forEach(function(k){return k.uniforms.forEach(b)});var x=t.map(function(k){return fe(k.widthFactor)}).join(", "),S=Math.max.apply(Math,ae(e.map(function(k){return k.minBodyLengthRatio||0}))),w=`#version 300 es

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
`).concat(g,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(tn,`
`).concat(Wn,`

// Shape SDFs for node boundary clamping
`).concat(Zp(),`
`).concat(Jp(new Set(l)),`

// Path functions
`).concat(Hu(e),`
`).concat(ju(e),`
`).concat(uE(e),`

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
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`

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
  float minBodyLengthRatio = `).concat(fe(S),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(p,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(y,`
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
`).concat(y,`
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
`);return w}var bs=0,Hp=1,xs=2;function hE(e,t,n){var a=[];n&&(a.push([bs,0,-1],[bs,0,1]),a.push([bs,1,-1],[bs,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([Hp,i,-1],[Hp,i,1])}return t&&(a.push([xs,0,-1],[xs,0,1]),a.push([xs,1,-1],[xs,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:yi},{name:"a_zoneT",size:1,type:yi},{name:"a_side",size:1,type:yi}],verticesPerEdge:a.length}}function fE(e,t,n,a){var r=Dt([].concat(ae(e),ae(n))),i=Si(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(
function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)});var u=a.map(function(m){var v=m.size===1?"float":"vec".concat(m.size);return"in ".concat(v," ").concat(m.name,";")}).join(`
`),d=t.map(function(m){return fe(m.widthFactor)}).join(", "),h=Math.max.apply(Math,ae(e.map(function(m){return m.minBodyLengthRatio||0}))),g=n.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),y=`#version 300 es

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
`).concat(Hu(e),`

// Path selector functions
`).concat(ju(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(tn,`
`).concat(g?rm:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(ka,`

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
  float minBodyLengthRatio = `).concat(fe(h),`;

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
`);return y}function gE(e,t,n,a){var r=Dt([].concat(ae(e),ae(n))),i=Si(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)});var u=t.map(function(v){var b;return fe((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,S;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):fe((x=(S=t[0])===null||S===void 0?void 0:S.baseRatio)!==null&&x!==void 0?x:.5)},h=t.some(function(v){return Wt(v.length)?
!0:v.length>0}),g=n.some(function(v){return v.needsNodeColors}),p=e.some(function(v){return v.needsNodeSize}),y=n.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
  color = blendOver(color, layer_`).concat(v.name,"(context));")}).join(`

`),m=`#version 300 es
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
`).concat(Hu(e),`

// Path selector functions
`).concat(ju(e),`

// All extremity functions
`).concat(oE(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(cE(t),`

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

`).concat(h?`  // Base ratios, from baseRatioLookup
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

`).concat(y,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function pE(e,t,n){var a=Wt(t.length)?!0:t.length>0,r=Wt(n.length)?!0:n.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return hE(e.segments,a,r)}function Pu(e){var t,n=Em(e),a=n.paths,r=n.extremities,i=n.layers,o=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,c=new Map,u=W(a),d;try{for(u.s();!(d=u.n()).done;){var h=d.value,g=W(r),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,m=W(r),v;try{for(m.s();!(v=m.n()).done;){var b=v.value,x="".concat(h.name,":").concat(y.name,":").concat(b.name),S=pE(h,y,b);s.set(x,S.verticesPerEdge),l.set(x,S.data);var w=W(S.attributes),k;try{for(w.s();!(k=w.n()).done;){var E=k.value;c.has(E.name)||c.set(E.name,E)}}catch(J){w.e(J)}finally{w.f()}}}catch(J){
m.e(J)}finally{m.f()}}}catch(J){g.e(J)}finally{g.f()}}}catch(J){u.e(J)}finally{u.f()}var A=Array.from(c.values()),T={};A.forEach(function(J,ee){T[J.name]=ee});var C=0,M="",_=W(s),L;try{for(_.s();!(L=_.n()).done;){var R=he(L.value,2),I=R[0],F=R[1];F>C&&(C=F,M=I)}}catch(J){_.e(J)}finally{_.f()}var O=l.get(M)||[],G=M.split(":"),B=he(G,1),U=B[0],X=a.find(function(J){return J.name===U}),K=[];X!=null&&X.generateConstantData?K=X.generateConstantData().attributes:K=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var Z=O.map(function(J){var ee=new Array(A.length).fill(0);return K.forEach(function(nt,Ze){var ft=T[nt.name];ft!==void 0&&Ze<J.length&&(ee[ft]=J[Ze])}),ee});return{vertexShader:fE(a,r,i,A),fragmentShader:gE(a,r,i,o),uniforms:iE(a,r,i),attributes:mE(),verticesPerEdge:C,constantData:Z,constantAttributes:A,
vertexCountsPerCombination:s,constantDataPerCombination:l}}function mE(e,t,n){return[{name:"a_edgeIndex",size:1,type:yi},{name:"a_color",size:4,type:Wp,normalized:!0},{name:"a_id",size:4,type:Wp,normalized:!0},{name:"a_opacity",size:1,type:yi}]}var yE=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Am=(function(){function e(t,n){ce(this,e),N(this,"uniformLocations",{});var a=n.paths,r=n.extremities,i=n.layers,o=n.nodeShapes,s=n.nodeLayers;this.gl=t,this.hasAttributeData=Dt([].concat(ae(a),ae(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(gr(o,s).offsets).length>0,this.vertexShader=ks(t,dE(a,r,i,o,s)),this.fragmentShader=Ts(t,yE),this.program=Es(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(ae(a),ae(r));c<u.length;c++){var d=u[c],h=W(d.uniforms),g;try{for(h.s();!(g=h.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(x){h.e(x)}finally{h.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeData\
Texture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(ae(this.customUniforms.map(function(x){return x.name}))),m=W(y),v;try{for(m.s();!(v=m.n()).done;){var b=v.value;this.uniformLocations[b]=t.getUniformLocation(this.program,b)}}catch(x){m.e(x)}finally{m.f()}this.vao=t.createVertexArray()}return ue(e,[{key:"run",value:function(n,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,n.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,n.correctionRatio),l.u_cameraAngle&&s.uniform1f(
l.u_cameraAngle,n.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,n.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,n.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,n.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Un),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Un),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&
s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind($n),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,$n),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=W(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Gu(s,this.uniformLocations[d.name],d)}}catch(h){c.e(h)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.
fragmentShader),n.deleteVertexArray(this.vao)}}])})();function pi(e,t,n,a,r,i){if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
  }
}`)}var vE=`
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
`;function bE(e,t){var n=fe(e),a=fe(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(n,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(n,") / (").concat(a," - ").concat(n,`);
  return 1.0;
}
`)}var xE=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,SE=`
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
`;function Cm(e){var t=e.paths,n=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=t.some(function(s){return s.hasSharpCorners}),i=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||km(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Tm(s.name,s.glsl),`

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

`.concat(tn,`
`).concat(ka,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(pi(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(pi(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(pi(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(pi(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(pi(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(vE,`
`).concat(bE(n,a),`
`).concat(xE,`
`).concat(SE,`
`)}var wE=en.fontSize,kE=new Map,Mm=24,jp=(Mm+1)*2;function TE(e){var t=e.paths,n=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=n==="scaled",c=Gn(),u=Dt([].concat(ae(t),[c])),d=Si(u),h=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(fe(wE),`;
const float HEAD_RATIO = `).concat(fe(a),`;
const float TAIL_RATIO = `).concat(fe(r),`;
const int RIBBON_SEGMENTS = `).concat(Mm,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Cm({paths:t,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return h}var EE=`#version 300 es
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
`;function Lm(e,t,n,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Gn(),l=Dt([].concat(ae(i),[s])),c=Ls([].concat(ae(i),[s]),l),u=TE(r),d=(function(h){function g(p,y,m){var v;return ce(this,g),v=Ie(this,g,[p,y,m]),N(v,"totalCount",0),N(v,"bufferCapacity",0),N(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new Ms(p,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return Pe(g,h),ue(g,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP,x=[],S=0;S<jp;S++)x.push([S]);var w=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nod\
eDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&w.push("u_zoomSizeRatio"),l.floatsPerItem>0&&w.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:jp,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:EE,METHOD:b,UNIFORMS:w,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:x}}},{key:"process\
EdgeLabelBackground",value:function(y,m,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(m);var x=this.packedAttributeData;Rs(c,v.edgeAttributes,x,"",kE,0),this.edgeAttributeTexture.updateAllAttributes(m,x)}var S=this.floats,w=this.ints,k=y*this.STRIDE;S[k++]=v.edgeIndex,S[k++]=b,S[k++]=v.baseFontSize,S[k++]=v.totalTextWidth,S[k++]=v.positionMode,S[k++]=v.margin,S[k++]=v.padding,S[k++]=v.color,w[k++]=v.id}},{key:"setUniforms",value:function(y,m){var v=m.gl,b=m.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width,y.height),b.u_nodeDataTexture!==
void 0&&v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,y.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,y.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,y.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Un),v.uniform1i(
b.u_edgeAttributeTexture,Un),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,m){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Ye(g,"renderProgram",this,3)([y,m])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ye(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,m){var v=m.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||
10),Ye(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Hn);return new d(e,t,n)}function Rm(e){var t,n,a,r,i,o;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(n=e.tailLengthRatio)!==null&&n!==void 0?n:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var _E=en.fontSize,AE=17/64;function CE(e){var t=e.paths,n=e.hasBorder,a=n===void 0?!1:n,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,h=i==="scaled",g=t.
some(function(b){return b.hasSharpCorners}),p=Gn(),y=Dt([].concat(ae(t),[p])),m=Si(y),v=`#version 300 es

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
`).concat(h?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(m.uniformDeclarations,`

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
const float ATLAS_FONT_SIZE = `).concat(fe(_E),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(fe(AE),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(m.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Cm({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`).concat(m.fetchCode,`
`).concat(m.varyingAssignments,`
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
  `).concat(h?`// Scaled mode: font scales with zoom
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
  `).concat(h?`// Scaled mode: margin and text height scale with zoom (same factor as font)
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
    `.concat(h?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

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
  `).concat(h?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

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
  `).concat(h?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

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
`);return v}function ME(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,n=t===void 0?!1:t,a=`#version 300 es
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
`);return a}function LE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];n==="scaled"&&a.push("u_zoomSizeRatio"),t&&a.push("u_borderWidth");var r=W(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=W(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){
r.e(u)}finally{r.f()}return a}function Dm(e){var t=e.hasBorder,n=t===void 0?!1:t,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:CE(e),fragmentShader:ME({hasBorder:n}),uniforms:LE(e.paths,n,r)}}var RE=new Map;function DE(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Im(e,t,n,a){var r=a.color,i=a.margin,o=a.textBorder,s=Rm(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,h=s.keepUpright,g=!!o,p=Dm({paths:l,hasBorder:g,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:h}),y=(function(m){function v(b,x,S){var w;ce(this,v),w=Ie(this,v,[b,x,S]),N(w,"atlasTexture",null),N(w,"atlasNeedsUpdate",!1),N(w,"refreshTimeout",null),N(w,"labelGlyphCache",new Map),
N(w,"edgeAttributeTexture",null);var k=Gn();if(w.attributeLayout=Dt([].concat(ae(l),[k])),w.attrDescriptors=Ls([].concat(ae(l),[k]),w.attributeLayout),w.edgeAttributeTexture=new Ms(b,w.attributeLayout),w.packedAttributeData=new Float32Array(w.attributeLayout.floatsPerItem),w.atlasManager=new xa,w.gamma=.025,w.sdfBuffer=en.cutoff,w.atlasTexture=b.createTexture(),!w.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,w.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),w.atlasManager.on(xa.ATLAS_UPDATED_EVENT,
function(){w.atlasNeedsUpdate=!0,w.refreshTimeout!==null&&clearTimeout(w.refreshTimeout),w.refreshTimeout=setTimeout(function(){w.refreshTimeout=null,w.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return w.defaultFontKey=w.atlasManager.registerFont(E),w}return Pe(v,m),ue(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,S=x.FLOAT,w=x.UNSIGNED_BYTE,k=x.TRIANGLE_STRIP,E=new Set,A=[],T=W(l),C;try{for(T.s();!(C=T.n()).done;){var M=C.value,_=W(M.attributes),L;try{for(_.s();!(L=_.n()).done;){var R=L.value,I=R.name.startsWith("a_")?R.name:"a_".concat(R.name);E.has(I)||(E.add(I),A.push({name:I,size:R.size,type:R.type}))}}catch(F){_.e(F)}finally{_.f()}}}catch(F){T.e(F)}finally{T.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.
fragmentShader,METHOD:k,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:S},{name:"a_edgeAttrIndex",size:1,type:S},{name:"a_baseFontSize",size:1,type:S},{name:"a_charMetrics",size:4,type:S},{name:"a_charDims",size:4,type:S},{name:"a_texCoords",size:4,type:S},{name:"a_labelParams",size:2,type:S},{name:"a_color",size:4,type:w,normalized:!0}].concat(ae(g?[{name:"a_borderColor",size:4,type:w,normalized:!0}]:[]),ae(A.filter(function(F){return!["a_curvature","curvature"].includes(F.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,S){if(S.hidden||!S.text){this.labelGlyphCache.delete(x);return}var w=S.text,k=S.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(w,k);var E=[],
A=[],T=0,C=W(w),M;try{for(C.s();!(M=C.n()).done;){var _=M.value,L=_.codePointAt(0);if(L===void 0){E.push(void 0),A.push(T);continue}var R=this.atlasManager.getGlyph(L,k);E.push(R),A.push(T),R&&(T+=R.advance)}}catch(I){C.e(I)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:E,xOffsets:A,totalWidth:T})}},{key:"processCharacter",value:function(x,S,w,k){var E,A,T,C=this.floats,M=this.STRIDE,_=x*M,L=this.labelGlyphCache.get(S.parentKey);if(!L||!L.glyphs[k]){for(var R=0;R<M;R++)C[_+R]=0;return}var I=L.glyphs[k],F=L.xOffsets[k],O=v.labelColor,G=O&&le(O)==="object"&&"color"in O&&O.color?O.color:S.color,B=St(G),U=_;C[U++]=S.edgeIndex,C[U++]=(E=(A=this.edgeAttributeTexture)===null||A===void 0?void 0:A.getIndex(S.parentKey))!==null&&E!==void 0?E:0,C[U++]=S.size,C[U++]=F,C[U++]=I.advance,C[U++]=L.totalWidth,
C[U++]=DE(S.position),C[U++]=I.atlasWidth,C[U++]=I.atlasHeight,C[U++]=I.bearingX,C[U++]=-I.bearingY,C[U++]=I.atlasX,C[U++]=I.atlasY,C[U++]=I.atlasWidth,C[U++]=I.atlasHeight;var X=(T=v.labelMargin)!==null&&T!==void 0?T:S.margin;if(C[U++]=X,C[U++]=0,C[U++]=B,g&&o){var K;typeof o.color=="string"?K=o.color:K=o.color.color||"#ffffff",C[U++]=St(K)}var Z=new Set,J=W(l),ee;try{for(J.s();!(ee=J.n()).done;){var nt=ee.value,Ze=W(nt.attributes),ft;try{for(Ze.s();!(ft=Ze.n()).done;){var $t=ft.value,Fn=$t.name.startsWith("a_")?$t.name.slice(2):$t.name;if(Fn!=="curvature"&&!Z.has(Fn)){Z.add(Fn);for(var fa=0;fa<$t.size;fa++)C[U++]=0}}}catch(H){Ze.e(H)}finally{Ze.f()}}}catch(H){J.e(H)}finally{J.f()}}},{key:"processEdgeLabel",value:function(x,S,w){if(this.prepareLabelGlyphs(x,w),this.edgeAttributeTexture&&!w.
hidden&&w.text){this.edgeAttributeTexture.allocate(x);var k=this.packedAttributeData;Rs(this.attrDescriptors,w.edgeAttributes,k,"",RE,0),this.edgeAttributeTexture.updateAllAttributes(x,k)}return Ye(v,"processLabel",this,3)([x,S,w])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,S=this.atlasManager.getTextures();if(S.length!==0){var w=S[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,w.width,w.height,0,x.RGBA,x.UNSIGNED_BYTE,w.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,S){var w=S.gl,k=S.uniformLocations,E=this.atlasManager.getTextures(),A=E.length>0?[E[0].width,E[0].height]:[1,1];if(w.uniformMatrix3fv(k.u_matrix,!1,x.matrix),w.uniform1f(k.u_sizeRatio,
x.sizeRatio),w.uniform1f(k.u_correctionRatio,x.correctionRatio),w.uniform1f(k.u_pixelRatio,x.pixelRatio),w.uniform1f(k.u_cameraAngle,x.cameraAngle),w.uniform1f(k.u_sdfBufferPixels,en.buffer),w.uniform2f(k.u_resolution,x.width,x.height),w.uniform2f(k.u_atlasSize,A[0],A[1]),w.uniform1f(k.u_gamma,this.gamma),w.uniform1f(k.u_sdfBuffer,this.sdfBuffer),w.activeTexture(w.TEXTURE0),w.bindTexture(w.TEXTURE_2D,this.atlasTexture),w.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&w.uniform1i(k.u_nodeDataTexture,x.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==void 0&&w.uniform1i(k.u_nodeDataTextureWidth,x.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&w.uniform1i(k.u_edgeDataTexture,x.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&w.uniform1i(k.u_edgeDataTextureWidth,x.edgeDataTextureWidth),
k.u_edgeFrameTexture!==void 0&&w.uniform1i(k.u_edgeFrameTexture,x.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&w.uniform1i(k.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),g&&o&&k.u_borderWidth!==void 0){var T=o.width/en.buffer*this.sdfBuffer;w.uniform1f(k.u_borderWidth,T)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Un),w.uniform1i(k.u_edgeAttributeTexture,Un),w.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),w.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),M=1/C(x.zoomRatio);w.uniform1f(k.u_zoomSizeRatio,M)}}},{key:"renderProgram",value:function(x,S){
this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Ye(v,"renderProgram",this,3)([x,S])}},{key:"registerFont",value:function(x){var S=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",w=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:S,style:w})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,S){var w=S||this.defaultFontKey,k=W(x),E;try{for(k.s();!(E=k.n()).done;){var A=E.value;this.atlasManager.ensureGlyphs(A,w)}}catch(T){k.e(T)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,S){
var w=S||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,w),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,E=W(x),A;try{for(E.s();!(A=E.n()).done;){var T=A.value,C=T.codePointAt(0);if(C!==void 0){var M=this.atlasManager.getGlyph(C,w);M&&(k+=M.advance)}}}catch(_){E.e(_)}finally{E.f()}return k}},{key:"measureLabel",value:function(x,S,w){var k=this.measureLabelAtlasWidth(x,w),E=S/en.fontSize;return{width:k*E,height:S,textHeight:S}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.
destroy(),this.labelGlyphCache.clear(),Ye(v,"kill",this,3)([])}}])})(Bu);return N(y,"labelColor",r),N(y,"labelMargin",i),new y(e,t,n)}function IE(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function qu(e,t,n,a,r,i,o){var s,l,c=Em(a),u=c.paths,d=c.layers,h=c.defaultHead,g=c.defaultTail,p=[IE()].concat(ae(c.extremities)),y={},m={};u.forEach(function(_,L){return y[_.name]=L}),p.forEach(function(_,L){return m[_.name]=L});var v=(s=m[h])!==null&&s!==void 0?s:0,b=(l=m[g])!==null&&l!==void 0?l:0,x=null,S=Dt([].concat(ae(u),ae(d))),w=(function(_){function L(R,I,F){var O;ce(this,L),x||(x=Pu({paths:u,extremities:p,layers:d,antialias:r})),O=Ie(this,L,[R,I,F]),N(O,"layerLifecycles",new Map),N(O,"needsShaderRegeneration",!1),N(O,"edgeAttributeTexture",null),N(O,"layout",S),N(O,"attrDescriptors",[]),N(O,"lifecycleIndexOffset",u.length),O._pickingBuffer=I,O.edgeAttributeTexture=new Ms(R,O.layout),O.packedAttributeData=
new Float32Array(O.layout.floatsPerItem),d.forEach(function(B,U){if(B.lifecycle){var X={gl:R,renderer:{refresh:function(){return F.refresh()}},getUniformLocation:function(Z){return R.getUniformLocation(O.normalProgram.program,Z)},requestShaderRegeneration:function(){O.needsShaderRegeneration=!0},requestRefresh:function(){F.refresh()}};O.layerLifecycles.set(U,B.lifecycle(X))}}),O.layerLifecycles.forEach(function(B){var U;return(U=B.init)===null||U===void 0?void 0:U.call(B)});var G=new Map;return O.layerLifecycles.forEach(function(B,U){B.getAttributeData&&G.set(u.length+U,B)}),O.attrDescriptors=Ls([].concat(ae(u),ae(d)),O.layout,G),O}return Pe(L,_),ue(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,F,O){var G=I,B=0,U=v,
X=b,K=F?G.selfLoopPath:O&&G.parallelPath?G.parallelPath:G.path;K&&y[K]!==void 0&&(B=y[K]),G.head&&G.head!=="none"&&m[G.head]!==void 0&&(U=m[G.head]),G.tail&&G.tail!=="none"&&m[G.tail]!==void 0&&(X=m[G.tail]);var Z=p[U],J=p[X];return{pathId:B,headId:U,tailId:X,headLengthRatio:Wt(Z.length)?0:Z.length,tailLengthRatio:Wt(J.length)?0:J.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,F=I.TRIANGLE_STRIP,O=F,G=x;return{VERTICES:G.verticesPerEdge,VERTEX_SHADER_SOURCE:G.vertexShader,FRAGMENT_SHADER_SOURCE:G.fragmentShader,METHOD:O,UNIFORMS:G.uniforms,ATTRIBUTES:G.attributes,CONSTANT_ATTRIBUTES:G.constantAttributes,CONSTANT_DATA:G.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var F=d.
map(function(Z,J){var ee=I.layerLifecycles.get(J);return ee!=null&&ee.regenerate?ee.regenerate():Z});x=Pu({paths:u,extremities:p,layers:F,antialias:this.renderer.getSetting("antialiasEdges")});var O=this.normalProgram.gl,G=this.normalProgram,B=G.program,U=G.buffer,X=G.vertexShader,K=G.fragmentShader;O.deleteProgram(B),O.deleteBuffer(U),O.deleteShader(X),O.deleteShader(K),this.normalProgram=this.getProgramInfo("normal",O,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,F,O,G,B,U){var X=F*this.STRIDE;if(B.visibility==="hidden"||O.visibility==="hidden"||G.visibility==="hidden"){for(var K=X+this.STRIDE;X<K;X++)this.floats[X]=0;this.floats[F*this.STRIDE]=om;return}this.processVisibleItem(ya(I),X,O,G,B,U)}},{key:"processVisibleItem",value:function(I,F,O,G,B,U){
var X,K=this.floats,Z=this.ints;K[F++]=U,K[F++]=St(B.color),Z[F++]=I,K[F++]=(X=B.opacity)!==null&&X!==void 0?X:1;var J=this.packedAttributeData;Rs(this.attrDescriptors,B,J,B.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(U,J)}},{key:"setUniforms",value:function(I,F){var O=this,G=F.gl,B=F.uniformLocations;B.u_matrix&&G.uniformMatrix3fv(B.u_matrix,!1,I.matrix),B.u_sizeRatio&&G.uniform1f(B.u_sizeRatio,I.sizeRatio),B.u_correctionRatio&&G.uniform1f(B.u_correctionRatio,I.correctionRatio),B.u_zoomRatio&&G.uniform1f(B.u_zoomRatio,I.zoomRatio),B.u_pixelRatio&&G.uniform1f(B.u_pixelRatio,I.pixelRatio),B.u_cameraAngle&&G.uniform1f(B.u_cameraAngle,I.cameraAngle),B.u_feather&&G.uniform1f(B.u_feather,I.antiAliasingFeather),B.u_minEdgeThickness&&G.
uniform1f(B.u_minEdgeThickness,I.minEdgeThickness),B.u_pickingPadding&&G.uniform1f(B.u_pickingPadding,I.edgePickingPadding),B.u_nodeDataTexture&&G.uniform1i(B.u_nodeDataTexture,I.nodeDataTextureUnit),B.u_nodeDataTextureWidth&&G.uniform1i(B.u_nodeDataTextureWidth,I.nodeDataTextureWidth),B.u_edgeDataTexture&&G.uniform1i(B.u_edgeDataTexture,I.edgeDataTextureUnit),B.u_edgeDataTextureWidth&&G.uniform1i(B.u_edgeDataTextureWidth,I.edgeDataTextureWidth),B.u_edgeFrameTexture&&G.uniform1i(B.u_edgeFrameTexture,I.edgeFrameTextureUnit),B.u_edgeFrameTextureWidth&&G.uniform1i(B.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Un),B.u_edgeAttributeTexture&&G.uniform1i(B.u_edgeAttributeTexture,Un),B.u_edgeAttributeTextureWidth&&
G.uniform1i(B.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),B.u_edgeAttributeTexelsPerEdge&&G.uniform1i(B.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var U=new Set;u.forEach(function(X){X.uniforms.forEach(function(K){U.has(K.name)||(U.add(K.name),O.setTypedUniform(K,F))})}),p.forEach(function(X){X.uniforms.forEach(function(K){U.has(K.name)||(U.add(K.name),O.setTypedUniform(K,F))})}),d.forEach(function(X){X.uniforms.forEach(function(K){U.has(K.name)||(U.add(K.name),O.setTypedUniform(K,F))})})}},{key:"render",value:function(I,F,O){this.maybeRegenerateShaders(),Ye(L,"render",this,3)([I,F,O])}},{key:"renderProgram",value:function(I,F){this.layerLifecycles.forEach(function(O){var G;return(G=O.beforeRender)===null||G===void 0?void 0:G.call(
O)}),Ye(L,"renderProgram",this,3)([I,F])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var F;return(F=I.kill)===null||F===void 0?void 0:F.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ye(L,"kill",this,3)([])}}])})(Hn),k=p[v],E=p[b],A=j({paths:u,headLengthRatio:Wt(k.length)?0:k.length,tailLengthRatio:Wt(E.length)?0:E.length},a.label),T=Rm(A),C=function(){return{labelProgram:Im(e,null,n,A),labelBackgroundProgram:Lm(e,t,n,{shaderConfig:T})}},M=new Am(e,{paths:u,extremities:p,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new w(e,null,n),createLabelPrograms:C,framePass:M}}function PE(e){return le(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function NE(e){return le(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function FE(e){return le(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function zE(e){return le(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function OE(e){return le(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function GE(e){return le(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function BE(e){return le(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function $E(e){return le(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function UE(e){if(PE(e))return e;if(GE(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error(
"Invalid node shape specification: ".concat(JSON.stringify(e)))}function WE(e){if(NE(e))return e;if(vp(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function HE(e){if(FE(e))return e;if(BE(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function jE(e){if(OE(e))return e;if(bp(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function qE(e){if(zE(e))return e;if($E(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid e\
dge extremity specification: ".concat(JSON.stringify(e)))}function Pm(e){var t,n,a=(t=e?.shapes)!==null&&t!==void 0?t:hi.shapes,r=(n=e?.layers)!==null&&n!==void 0?n:hi.layers,i=a.map(UE),o=r.map(WE);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function VE(e){var t,n,a,r=(t=e?.paths)!==null&&t!==void 0?t:or.paths,i=(n=e?.extremities)!==null&&n!==void 0?n:or.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:or.layers,s=r.map(HE),l=i.map(qE).filter(function(u){return u!==null}),c=o.map(jE);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,
layers:c}}function Nm(e,t){var n={},a=W(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(n,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(n,t||{}),n}function Fm(e,t,n,a,r){var i=Pm(a),o=i.shapes,s=i.layers,l=Nm(o,a?.variables),c=Uu(e,t,n,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return j(j({},c),{},{variables:l})}function zm(e,t,n,a,r,i){var o=VE(a),s=o.paths,l=o.extremities,c=o.layers,u=Pm(i),d=u.shapes,h=u.layers,g=Nm(s,a?.variables),p=qu(e,t,n,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,h);return j(j({},p),{},{variables:g,paths:s})}var KE=2;function Om(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:KE,r=t.canvas,i=r.width,o=r.height,s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},h=[],g=W(e),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,m=y.width+a,v=y.height+a;if(m>i||v>o||s+m>i&&l+c+v>o){h.push(y);continue}s+m>i&&(u=Math.max(u,s),s=0,l+=c,c=v),y.draw(t,s,l),d[y.key]={x:s,y:l,width:y.width,height:y.height},s+=m,c=Math.max(c,v)}}catch(b){g.e(b)}finally{g.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:h}}function wt(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}wt=function(i,o,s,l){function c(u,d){wt(i,u,function(h){return this._invoke(u,d,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},wt(e,t,n,a)}function kt(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(g,p,y,m){var v=p&&p.prototype instanceof s?p:s,b=Object.create(v.prototype);return wt(b,"_invoke",(function(x,S,w){var k,E,A,T=0,C=w||[],M=!1,_={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,I){return k=R,E=0,A=e,_.n=I,o}};function L(R,I){for(E=R,A=I,t=0;!M&&T&&!F&&t<C.length;t++){var F,O=C[t],G=_.p,B=O[2];R>3?(F=B===I)&&(A=O[(E=O[4])?5:(E=3,3)],O[4]=O[5]=e):O[0]<=G&&((F=R<2&&G<O[1])?(E=
0,_.v=I,_.n=O[1]):G<B&&(F=R<3||O[0]>I||I>B)&&(O[4]=R,O[5]=I,_.n=B,E=0))}if(F||R>1)return o;throw M=!0,I}return function(R,I,F){if(T>1)throw TypeError("Generator is already running");for(M&&I===1&&L(I,F),E=I,A=F;(t=E<2?e:A)||!M;){k||(E?E<3?(E>1&&(_.n=-1),L(E,A)):_.n=A:_.v=A);try{if(T=2,k){if(E||(R="next"),t=k[R]){if(!(t=t.call(k,A)))throw TypeError("iterator result is not an object");if(!t.done)return t;A=t.value,E<2&&(E=0)}else E===1&&(t=k.return)&&t.call(k),E<2&&(A=TypeError("The iterator does not provide a '"+R+"' method"),E=1);k=e}else if((t=(M=_.n<0)?A:x.call(S,_))!==o)break}catch(O){k=e,E=1,A=O}finally{T=1}}return{value:t,done:M}}})(g,y,m),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(wt(t={},a,function(){return this}),t),d=c.
prototype=s.prototype=Object.create(u);function h(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,wt(g,r,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,wt(d,"constructor",c),wt(c,"constructor",l),l.displayName="GeneratorFunction",wt(c,r,"GeneratorFunction"),wt(d),wt(d,r,"Generator"),wt(d,a,function(){return this}),wt(d,"toString",function(){return"[object Generator]"}),(kt=function(){return{w:i,m:h}})()}function Gm(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function mr(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Gm(i,a,r,o,s,"next",l)}function s(l){Gm(i,a,r,o,s,"throw",l)}o(void 0)})}}var Is=new Map,Bm=!1;function XE(e){
return new Promise(function(t,n){var a=new FileReader;a.onload=function(){return t(a.result)},a.onerror=n,a.readAsDataURL(e)})}function YE(e){if(!Is.has(e)){var t=fetch(e).then(function(n){return n.blob()}).then(XE).catch(function(){return Is.delete(e),null});Is.set(e,t)}return Is.get(e)}function ZE(e){return Vu.apply(this,arguments)}function Vu(){return Vu=mr(kt().m(function e(t){var n,a,r;return kt().w(function(i){for(;;)switch(i.n){case 0:return n=document.createElement("div"),n.innerHTML=t,a=Array.from(n.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=mr(kt().m(function s(l){var c;return kt().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,YE(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute(
"src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,n.innerHTML)}},e)})),Vu.apply(this,arguments)}function $m(e){return Ku.apply(this,arguments)}function Ku(){return Ku=mr(kt().m(function e(t){var n,a,r,i,o,s,l,c,u,d,h,g,p,y=arguments;return kt().w(function(m){for(;;)switch(m.n){case 0:if(n=y.length>1&&y[1]!==void 0?y[1]:1,a=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){
m.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),m.a(2,null);case 2:return d=Math.ceil(s*n),h=Math.ceil(l*n),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),m.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=h,x.getContext("2d").drawImage(b,0,0,d,h),URL.revokeObjectURL(p);try{x.getContext("2d").getImageData(0,0,1,1)}catch(S){if(S instanceof DOMException&&S.name==="SecurityError"){Bm||(Bm=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}
throw S}v(x)},b.onerror=function(){URL.revokeObjectURL(p),v(null)},b.src=p}))}},e)})),Ku.apply(this,arguments)}function JE(e,t){var n=document.createElement("div");n.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",n.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(n);var a=n.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(n),{width:Math.ceil(r),height:Math.ceil(i)}}function QE(e,t,n,a){return Xu.apply(this,arguments)}function Xu(){return Xu=mr(kt().m(function e(t,n,a,r){var i,o,s,l,c,u,d,h,g=arguments;return kt().w(function(p){for(;;)switch(p.n){case 0:return i=g.length>4&&g[4]!==void 0?g[4]:1,o=t instanceof HTMLElement?t.outerHTML:t,p.n=1,ZE(o);case 1:return s=p.v,(a==null||r==
null)&&(l=JE(s,n),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=n?"<style>".concat(n,"</style>"):"",h='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,$m(h,1))}},e)})),Xu.apply(this,arguments)}function e_(e){return Yu.apply(this,arguments)}function Yu(){return Yu=mr(kt().m(function e(t){var n,a=arguments,r;return kt().w(function(i){for(;;)switch(i.n){case 0:n=a.length>1&&a[1]!==void 0?a[1]:1,r=t.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,t.canvas);case 2:return i.
a(2,$m(t.svg,n));case 3:return i.a(2,QE(t.html,t.css,t.width,t.height,n));case 4:return i.a(2)}},e)})),Yu.apply(this,arguments)}var pr=2048,Um=(function(){function e(t,n,a){ce(this,e),N(this,"cache",new Map),N(this,"pending",new Set),N(this,"atlas",{}),N(this,"glTexture",null),N(this,"dirty",!0),this.gl=t,this.renderers=n,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=pr,this.packCanvas.height=pr,this.packCtx=this.packCanvas.getContext("2d")}return ue(e,[{key:"renderAttachment",value:function(n,a,r){var i=this,o="".concat(n,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=mr(kt().m(function d(h){var g;return kt().
w(function(p){for(;;)switch(p.n){case 0:if(i.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(i.pending.delete(o),h){p.n=2;break}return p.a(2);case 2:return p.n=3,e_(h,c);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:i.cache.set(o,{image:g,width:g.width,height:g.height}),i.dirty=!0,i.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var n=[];if(this.cache.forEach(function(c,u){n.push({key:u,width:c.width,height:c.height,draw:function(h,g,p){h.drawImage(c.image,g,p)}})}),n.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,pr,pr);var r=Om(n,this.packCtx,a),
i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(pr,"x").concat(pr," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+xi),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(n){if(this.
glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(n,a){var r="".concat(n,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(n){var a="".concat(n,":"),r=W(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=W(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.
packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Zu=(function(){function e(t){ce(this,e),N(this,"buckets",new Map),N(this,"keyDepth",new Map);var n=W(t),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){n.e(i)}finally{n.f()}}return ue(e,[{key:"has",value:function(n){return this.keyDepth.has(n)}},{key:"getBucket",value:function(n){return this.buckets.get(n)}},{key:"set",value:function(n,a){var r,i=this.keyDepth.get(n);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(n)),o.add(n),this.keyDepth.set(n,a)}}},
{key:"remove",value:function(n){var a=this.keyDepth.get(n);a!==void 0&&(this.buckets.get(a).delete(n),this.keyDepth.delete(n))}},{key:"clearAll",value:function(){var n=W(this.buckets.values()),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;r.clear()}}catch(i){n.e(i)}finally{n.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(n,a){var r=this.buckets.get(n);return!r||r.size===0?[]:ae(r).sort(function(i,o){return a(i)-a(o)})}}])})(),Wm=(function(e){function t(n,a){return ce(this,t),Ie(this,t,[n,2,a])}return Pe(t,e),ue(t,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var h=Sn(u),g=he(h,4),p=g[0],y=g[1],m=g[2],v=g[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+
2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=p*65536+y*256+m,this.data[b+7]=v/255,this.markDirty(d)}}])})(bi),t_=1024,n_=1.5,Ju=(function(){function e(t,n){var a;if(ce(this,e),N(this,"texture",null),N(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=n.channels,this.capacity=this.roundUpToPowerOfTwo((a=n.initialCapacity)!==null&&a!==void 0?a:t_);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return ue(e,[{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.
log2(Math.max(1,n))))}},{key:"computeDimensions",value:function(n){var a=Math.min(n,this.maxTextureSize),r=Math.ceil(n/a);return{width:a,height:r}}},{key:"create",value:function(){var n=this.gl,a=this.channels===1?n.R32F:n.RGBA32F,r=this.channels===1?n.RED:n.RGBA;if(this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.framebuffer=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.framebufferTexture2D(
n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(n){if(!(n<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(n*n_));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"\
bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var n=this.gl;this.texture&&(n.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(n.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Hm=(function(e){function t(n,a){return ce(this,t),Ie(this,t,[n,2,a])}return Pe(t,e),ue(t,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.
length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,h=this.indexMap.get(a);if(h===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=h*this.TEXELS_PER_ITEM*4;this.data[g+0]=r,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=c,this.data[g+7]=(u&15)<<4|d&15,this.markDirty(h)}}])})(bi);var u3=He(zn()),d3=He(jt());function a_(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function jm(e,t){if(e==null)return{};var n,a,r=a_(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}var r_=["factor"],i_=["factor"],qm=1.5,Qu={x:.5,y:.5,angle:0,ratio:1},Vm=(function(e){function t(){var n;ce(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Ie(this,t,[].concat(r)),N(n,"minRatio",null),N(n,"maxRatio",null),N(n,"enabled",!0),N(n,"enabledZooming",!0),N(n,"enabledPanning",!0),N(n,"enabledRotation",!0),N(n,"constrainState",null),N(n,"state",j({},Qu)),N(n,"previousState",j(
{},Qu)),N(n,"nextFrame",null),N(n,"currentAnimationFrom",null),N(n,"currentAnimationTo",null),N(n,"animationCallback",null),n}return Pe(t,e),ue(t,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return j({},this.state)}},{key:"getPreviousState",value:function(){return j({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&
typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return Pp(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,j(j({},zp),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==
null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?qm:r,o=jm(a,r_);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?qm:r,o=jm(a,i_);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Qu,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=os(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=r.duration>0?(Date.now()-l)/r.duration:1;if(g>=1){o.nextFrame=null,o.setState(
u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:c.x+(u.x-c.x)*p,y:c.y+(u.y-c.y)*p,angle:c.angle+(u.angle-c.angle)*p,ratio:c.ratio+(u.ratio-c.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new t;return r.setState(a)}}])})(us);function Tt(e,t){var n=t.
getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function nn(e,t){var n=j(j({},Tt(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e});return n}function Ta(e){var t="x"in e?e:j(j({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function o_(e,t){var n=nn(e,t);return n.delta=cy(e),n}var s_=2;function Fs(e){for(var t=[],n=0,a=Math.min(e.length,s_);n<a;n++)t.push(e[n]);return t}function wi(e,t,n){var a={touches:Fs(e.touches).map(function(r){return Tt(r,n)}),previousTouches:t.map(function(r){return Tt(r,n)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=
!0},original:e};return a}function cy(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var uy=(function(e){function t(n,a){var r;return ce(this,t),r=Ie(this,t),r.container=n,r.renderer=a,r}return Pe(t,e),ue(t)})(us),l_=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],c_=l_.reduce(function(e,t){return j(j({},e),{},N({},t,fs[t]))},{});function ki(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var u_=(function(e){function t(n,a){var r;return ce(this,t),r=Ie(this,t,[n,a]),N(r,"enabled",!0),N(r,"draggedEven\
ts",0),N(r,"downStartTime",null),N(r,"lastMouseX",null),N(r,"lastMouseY",null),N(r,"isMouseDown",!1),N(r,"isMoving",!1),N(r,"isPanningStage",!1),N(r,"movingTimeout",null),N(r,"startCameraState",null),N(r,"clicks",0),N(r,"doubleClickTimeout",null),N(r,"isRightMouseDown",!1),N(r,"startRotationAngle",null),N(r,"startCameraAngle",null),N(r,"currentWheelDirection",0),N(r,"lastWheelAnimationId",0),N(r,"settings",c_),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),n.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),n.addEventListener("pointerdown",r.handleDown,{capture:!1}),n.addEventListener(
"wheel",r.handleWheel,{capture:!1,passive:!1}),n.addEventListener("pointerleave",r.handleLeave,{capture:!1}),n.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return Pe(t,e),ue(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;
if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",nn(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",nn(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=nn(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(
i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Tt(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||ki(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Tt(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Tt(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit(
"mousedown",nn(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||ki(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",nn(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Tt(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==
s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var h=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&h&&r.renderer.refresh()},0),this.emit("mouseup",nn(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||ki(a))){var i=nn(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=
window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Tt(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),h=u.x-d.x,g=u.y-d.y,p=o.getState(),y=p.x+h,m=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:m}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var v=Tt(a,this.container),b=v.x,x=v.y,S=this.container.offsetWidth/2,w=this.container.offsetHeight/2,k=Math.atan2(x-w,b-S),E=k-this.startRotationAngle,A=this.renderer.getCamera();A.setState({angle:this.startCameraAngle+E}),a.preventDefault(),a.stopPropagation()}}}}},
{key:"handleLeave",value:function(a){ki(a)||this.emit("mouseleave",nn(a,this.container))}},{key:"handleEnter",value:function(a){ki(a)||this.emit("mouseenter",nn(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=o_(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=cy(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),h=l>0?1:-1,g=Date.now();if(c!==d&&!(this.currentWheelDirection===h&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<
this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Tt(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===p&&(r.currentWheelDirection=0)}),this.currentWheelDirection=h,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(uy),d_=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],h_=d_.reduce(function(e,t){return j(j({},e),{},N({},t,fs[t]))},{}),f_=(function(e){function t(n,a){var r;return ce(this,t),r=Ie(this,t,[n,a]),N(r,"enabled",!0),N(r,"isMoving",!1),N(r,"hasMoved",!1),N(r,"isPanningStage",!1),N(r,"isZoomingSt\
age",!1),N(r,"touchMode",0),N(r,"startTouchesPositions",[]),N(r,"lastTouches",[]),N(r,"lastTap",null),N(r,"settings",h_),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),n.addEventListener("touchstart",r.handleStart,{capture:!1}),n.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return Pe(t,e),ue(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"\
getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Fs(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(g){return Tt(g,r.container)}),this.touchMode===2){var o=he(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.
y,u=o[1],d=u.x,h=u.y;this.startTouchesAngle=Math.atan2(h-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(h-c,2))}this.syncStageFlags(),this.emit("touchdown",wi(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();
r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",wi(a,this.lastTouches,this.container)),!a.touches.length){var s=Tt(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=wi(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),h=d.getBoundedRatio(d.getState().
ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,h),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=wi(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Fs(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Fs(a.touches),s=o.map(function(K){return Tt(K,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=wi(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(
function(K,Z){var J=r.startTouchesPositions[Z];return J&&(K.x!==J.x||K.y!==J.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,h=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,y=g.y,m=this.renderer.viewportToFramedGraph(s[0]),v=m.x,b=m.y;u.setState({x:d.x+p-v,y:d.y+y-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},S=s[0],w=S.x,k=S.y,E=s[1],A=E.x,T=E.y,C=Math.atan2(T-k,A-w)-this.
startTouchesAngle,M=Math.hypot(T-k,A-w)/this.startTouchesDistance,_=u.getBoundedRatio(d.ratio/M);x.ratio=_,x.angle=d.angle+C;var L=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(L.width,L.height)-2*h,F=I/L.width,O=I/L.height,G=_/I,B=w-I/2/F,U=k-I/2/O,X=es({x:B,y:U},x.angle);B=X.x,U=X.y,x.x=R.x-B*G,x.y=R.y+U*G,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(uy),g_=(function(){function e(t,n,a,r){ce(this,e),N(this,"pendingNode",null),N(this,"session",null),this.graph=t,this.viewportToGraph=n,this.setNodesState=a,this.emit=r}return ue(e,[{key:"start",value:function(n,a,r,i,o){var s=r(n),l=!1;if(this.emit("nodeDragStart",{node:n,allDraggedNodes:s,event:a,preventSigmaDefault:function(){
l=!0}}),l)return!1;var c=new Map,u=W(s),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;c.set(h,{x:this.graph.getNodeAttribute(h,i),y:this.graph.getNodeAttribute(h,o)})}}catch(g){u.e(g)}finally{u.f()}return this.session={node:n,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(n,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(n),d={x:u.x-s.x,y:u.y-s.y},h=W(i),g;try{for(h.s();!(g=h.n()).done;){var p=g.value,y=o.get(p);if(!(!y||!this.graph.hasNode(p))){var m={x:y.x+d.x,y:y.y+d.y};a?this.graph.mergeNodeAttributes(p,a(m,p)):(this.graph.setNodeAttribute(p,l,m.x),this.graph.setNodeAttribute(p,c,m.y))}}}catch(v){h.e(v)}finally{
h.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var n=this.session,a=n.node,r=n.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(n){n===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===n?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(n)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==n}),this.session.startNodePositions.delete(n)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Km(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var p_=(function(){function e(t,n){ce(this,e),N(this,"groups",new Map),
N(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=n}return ue(e,[{key:"getGroupKey",value:function(n){return Km(this.graph.source(n),this.graph.target(n))}},{key:"sortGroup",value:function(n,a){var r=this,i=a.split("\0")[0];n.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(n){var a=this.getGroupKey(n),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(n)||r.push(n),this.edgeToGroupKey.set(n,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(n){var a=this.edgeToGroupKey.get(n);if(a){this.edgeToGroupKey.delete(n);var r=this.groups.get(a);if(r){var i=r.indexOf(n);i!==-1&&r.splice(i,1),r.length===
0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(n){var a,r=this.edgeToGroupKey.get(n);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(n){return this.getGroup(n).filter(function(a){return a!==n})}},{key:"rebuild",value:function(){var n=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var h=Km(u,d),g=n.groups.get(h);g||(g=[],n.groups.set(h,g)),g.push(l),n.edgeToGroupKey.set(l,h)});var a=W(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=he(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Xm(e,t){
var n;if(e===!1||e==="extend"||e==="separate")return e;var a=e[t];return a!==void 0?a:(n=e.default)!==null&&n!==void 0?n:!1}function Ym(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function Zm(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var it={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,n,a){return t.setNodeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.cursor},isHitValid:function(t,n){var a;return((a=t.nodeDataCache[n])===null||a===void 0?void 0:a.visibility)!=="hidden"}},
edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,n,a){return t.setEdgeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return Zm(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return Ym(t.settings.nodeLabelEvents)},setHover:function(t,n,a){return t.setNodeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=Xm(a.settings.nodeLabelEvents,n);return r===
!1?null:r==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return Zm(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return Ym(t.settings.edgeLabelEvents)},setHover:function(t,n,a){return t.setEdgeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=Xm(a.settings.edgeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"edge",key:t.key}:t}}},Aa=["node","edge","nodeLabel","edgeLabel"];function m_(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function _a(e,t,n){var a;return(a=e.idsByKind[t].get(n))!==null&&a!==void 0?a:0}function Ps(e,t){
var n=W(Aa),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(r===t||it[r].parent===t){var i=W(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(h){i.e(h)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(h){n.e(h)}finally{n.f()}var l=1,c=W(Aa),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===t)break;l+=e.idsByKind[d].size}}catch(h){c.e(h)}finally{c.f()}e.nextId=l}function Jm(e,t,n){var a=e.nextId++;return e.idsByKind[t].set(n,a),e.lookup[a]={kind:t,key:n},a}function Qm(e,t,n){for(var a=0,r=zs(t);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(n);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(n))}}function y_(e,t){var n=W(Aa),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(it[r].parent!==null){var i=W(e.idsByKind[r].values()),o;try{for(i.
s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(w){i.e(w)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(w){n.e(w)}finally{n.f()}e.nextId=1;var l=W(Aa),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(it[u].parent===null){var d=W(e.idsByKind[u].values()),h;try{for(d.s();!(h=d.n()).done;){var g=h.value;g>=e.nextId&&(e.nextId=g+1)}}catch(w){d.e(w)}finally{d.f()}}}}catch(w){l.e(w)}finally{l.f()}var p=W(Aa),y;try{for(p.s();!(y=p.n()).done;){var m=y.value,v=it[m];if(!(v.parent===null||!v.isEnabled(t))){var b=W(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var S=x.value;e.idsByKind[m].set(S,e.nextId),e.lookup[e.nextId]={kind:m,key:S},e.nextId++}}catch(w){b.e(w)}finally{b.f()}}}}catch(w){p.e(w)}finally{p.f()}}function v_(e,t){var n=W(Aa),a;try{for(n.s();!(a=n.n()).done;){
var r=a.value,i=e[r],o=t[r];if(i!==o){if(i.size!==o.size)return!1;var s=W(i),l;try{for(s.s();!(l=s.n()).done;){var c=he(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(h){s.e(h)}finally{s.f()}}}}catch(h){n.e(h)}finally{n.f()}return!0}function ey(e,t,n){it[t.kind].setHover(e,t.key,n)}function b_(e,t){return it[t.kind].getCursor(e,t.key)}function Ti(e,t){return"".concat(t).concat(it[e].eventSuffix)}function Ei(e,t){return j(j({},t),{},N({},it[e.kind].payloadKey,e.key))}function x_(e,t,n){var a=it[t.kind].resolveForVerb;return a?a(t,n,e):t}function S_(e,t){var n=it[t.kind].isHitValid;return n?n(e,t.key):!0}function zs(e){return Aa.filter(function(t){return t===e||it[t].parent===e})}function dy(e,t,n){return t&&(t=x_(e,t,n)),t&&!S_(e,t)&&(t=null),t}function ed(e,t,n){var a=n==="wheel"?
e.stateManager.hovered:e.getHitAtPosition(t);return dy(e,a,n)}function w_(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function hy(e,t,n){var a={event:n,preventSigmaDefault:function(){return n.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:dy(e,t,"enter"),o=e.stateManager,s=o.hovered;w_(s,i)||(s&&(ey(e,s,!1),e.emit(Ti(s.kind,"leave"),Ei(s,a))),o.setHovered(i),i&&(ey(e,i,!0),e.emit(Ti(i.kind,"enter"),Ei(i,a))),e.updateContainerCursor())}function k_(e,t,n,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(Ta(i))},a.handleMoveBody=function(i){var o=Ta(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,
d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=Ta(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),hy(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=Ta(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=Ta(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=ed(e,l,
o);if(u){e.emit(Ti(u.kind,o),Ei(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=Ta(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=ed(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Ti(l.kind,"down"),Ei(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=Ta(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",j({node:l.node,allDraggedNodes:l.allNodes},s));var c=ed(e,o,"up");if(c){e.emit(Ti(c.kind,"up"),Ei(c,s));return}e.emit("upStage",s)},t.on("mousemove",a.handleMove),t.on(
"mousemovebody",a.handleMoveBody),t.on("click",a.handleClick),t.on("rightClick",a.handleRightClick),t.on("doubleClick",a.handleDoubleClick),t.on("wheel",a.handleWheel),t.on("mousedown",a.handleDown),t.on("mouseup",a.handleUp),t.on("mouseleave",a.handleLeave),t.on("mouseenter",a.handleEnter),n.on("touchdown",a.handleDown),n.on("touchdown",a.handleMove),n.on("touchup",a.handleUp),n.on("touchmove",a.handleMove),n.on("tap",a.handleClick),n.on("doubletap",a.handleDoubleClick),n.on("touchmove",a.handleMoveBody)}function T_(e,t){var n=e.graph,a=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:n.nodes()},skipIndexation:!s,schedule:!0})},
t.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:n.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(ae(o))},schedule:!0})},t.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{
edges:[r.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=W(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},n.on("nodeAdded",t.addNodeGraphUpdate),n.on("nodeDropped",t.dropNodeGraphUpdate),n.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),n.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),n.on("edgeAdded",t.addEdgeGraphUpdate),
n.on("edgeDropped",t.dropEdgeGraphUpdate),n.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),n.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),n.on("edgesCleared",t.clearEdgesGraphUpdate),n.on("cleared",t.clearGraphUpdate)}function E_(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edge\
sCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var __={x:.5,y:.5,angle:0,ratio:1},A_=8,C_=.001;function M_(e){var t=e.coords,n=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(t);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",h=a.width,g=a.height,p=e.extent,y=0;y<A_;y++){for(var m=hs(p),v={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},b=xn(__,a,v,r),x=ty(b,m({x:0,y:0}),h,g),S=ty(b,m({x:1,y:0}),h,g),w=Math.hypot(S.x-x.x,S.y-x.y)||1,k=1/0,E=-1/0,A=1/0,T=-1/0,C=0,M=c.length;C<M;C++){var _=c[C],L=n[_],R=L.size/u*(d?w:1),I=-R,F=R,O=-R,G=R;if(s){var B=l(L,R);B&&(B.minX<I&&(I=B.minX),B.maxX>F&&(F=B.maxX),B.minY<O&&(O=B.minY),B.maxY>G&&(G=B.maxY))}var U=t[_],
X=U.x,K=U.y;k=Math.min(k,X+I/w),E=Math.max(E,X+F/w),A=Math.min(A,K-G/w),T=Math.max(T,K-O/w)}var Z={x:[k,E],y:[A,T]},J=Math.max(Z.x[1]-Z.x[0],Z.y[1]-Z.y[0])||1,ee=Math.max(Math.abs(Z.x[0]-p.x[0]),Math.abs(Z.x[1]-p.x[1]),Math.abs(Z.y[0]-p.y[0]),Math.abs(Z.y[1]-p.y[1]));if(p=Z,ee/J<C_)break}return p}function ty(e,t,n,a){var r=ma(e,t);return{x:(1+r.x)*n/2,y:(1-r.y)*a/2}}var L_=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),R_=1500,D_=`.sigma-gesture-hint {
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
}`;function ny(e){var t,n,a=cr("style");a.textContent=e,document.head.appendChild(a);var r=((t=(n=a.sheet)===null||n===void 0?void 0:n.cssRules.length)!==null&&t!==void 0?t:0)>0;return a.remove(),r}var Ea=null;function I_(){return Ea===null&&(Ea=D_,ny("@scope {}")&&(Ea=`@scope {
`.concat(Ea,`
}`)),ny("@layer sigma-gesture-hint {}")&&(Ea=`@layer sigma-gesture-hint {
`.concat(Ea,`
}`))),Ea}var P_=(function(){function e(t){ce(this,e),N(this,"hideTimeout",null),this.styleElement=cr("style"),this.styleElement.textContent=I_(),t.appendChild(this.styleElement),this.element=cr("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return ue(e,[{key:"show",value:function(n,a){var r=this,i=n==="touch"?a.sharedGestureTouchMessage:L_?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},R_))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),
N_=(function(){function e(t){ce(this,e),N(this,"readBuffer",null),N(this,"fence",null),N(this,"result",new Uint8Array(4)),N(this,"generation",0),N(this,"readGeneration",0),N(this,"lastEvent",null),N(this,"active",!1),N(this,"dirty",!1),N(this,"rafId",null),N(this,"killed",!1),this.options=t}return ue(e,[{key:"pointerMoved",value:function(n){this.lastEvent=n,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var n=this.options,a=n.gl,
r=n.getFrameBuffer,i=n.getPixelRatio,o=n.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=ts(a,s.x,s.y,i(),o()),c=he(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(n){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(n)})}},{key:"poll",value:function(n){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(
this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(n);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=he(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(ns(l,c,u,d),n)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var n=this.options.gl;this.fence&&
n.deleteSync(this.fence),this.fence=null,this.readBuffer&&n.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),ay=(function(){function e(t,n){ce(this,e),this.key=t,this.size=n}return ue(e,null,[{key:"compare",value:function(n,a){return n.size>a.size?-1:n.size<a.size||n.key>a.key?1:-1}}])})(),Ns=(function(){function e(){ce(this,e),N(this,"width",0),N(this,"height",0),N(this,"cellSize",0),N(this,"columns",0),N(this,"rows",0),N(this,"cells",{})}return ue(e,[{key:"resizeAndClear",value:function(n,a){this.width=n.width,this.height=n.height,this.cellSize=a,this.columns=Math.ceil(n.width/a),this.rows=Math.ceil(n.height/a),this.cells={}}},{key:"getIndex",value:function(n){var a=Math.floor(n.x/this.cellSize),r=Math.floor(n.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(n,a,r){
var i=new ay(n,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var n in this.cells){var a=this.cells[n];a.sort(ay.compare)}}},{key:"getLabelsToDisplay",value:function(n,a,r){var i=this.cellSize*this.cellSize,o=i/n/n,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),h=Math.max(0,Math.floor(r.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),p=h;p<=g;p++)for(var y=u;y<=d;y++){var m=p*this.columns+y,v=this.cells[m];if(v)for(var b=0;b<Math.min(l,v.length);b++)c.push(v[b].key)}else for(var x in this.cells)for(var S=this.cells[x],w=0;w<Math.min(l,S.length);w++)c.push(S[w].key);return c}}])})();function F_(e){var t=e.
graph,n=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);n&&o.add(n);var s=W(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;t.hasNode(c)&&t.forEachEdge(c,function(g){i.add(g)})}}catch(g){s.e(g)}finally{s.f()}var u=W(r),d;try{var h=function(){var p=d.value;if(o.has(p))return 1;t.forEachEdge(p,function(y,m,v,b){var x=v===p?b:v;r.has(x)&&i.add(y)})};for(u.s();!(d=u.n()).done;)h()}catch(g){u.e(g)}finally{u.f()}return Array.from(i)}var yr=150,vr=50,z_={both:0,node:1,label:2},O_={over:0,above:1,below:2,auto:3},ry=12,G_=3,B_=(function(){function e(t){ce(this,e),N(this,"labelGrid",new Ns),N(this,"edgeAnchorGrid",new Ns),N(this,"displayedNodeLabels",new Set),N(this,"displayedEdgeLabels",new Set),N(this,"edgeLabelCandidates",[]),N(this,"renderedNodeLabels",new Set),
N(this,"labelSizeCache",new Map),N(this,"framePassPoints",new Float32Array(0)),N(this,"labelsDirty",!0),this.internals=t}return ue(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ns,this.edgeAnchorGrid=new Ns}},{key:"processWebGLLabels",value:function(n){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=n.length;u<d;u++){var h=n[u],g=s[h];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,
y=c.get(p);y?y.push(g.label):c.set(p,[g.label])}}var m=W(c),v;try{for(m.s();!(v=m.n()).done;){var b=he(v.value,2),x=b[0],S=b[1],w=ps(x),k=w.family,E=w.weight,A=w.style,T=i.registerFont(k,E,A);i.ensureGlyphsReady(S,T)}}catch(C){m.e(C)}finally{m.f()}}},{key:"measureNodeLabel",value:function(n){var a,r;if(!n.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=n.labelSize)!==null&&a!==void 0?a:14,c=n.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(n.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=ps(c),h=d.family,g=d.weight,p=d.style,y=o.registerFont(h,g,p),m=o.measureLabel(n.label,
l,y);return this.labelSizeCache.set(u,m),m}},{key:"nodeLabelBox",value:function(n,a){var r,i,o,s,l;if(n.visibility==="hidden"||n.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(n),u=c.width,d=c.height,h=c.textHeight;if(!u)return null;var g=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:wa,p=a+g,y=n.labelBackgroundColor?(o=n.labelBackgroundPadding)!==null&&o!==void 0?o:As:0,m=u/2,v=d/2,b=m+y,x=v+y,S=h/2,w=0,k=0;switch((s=n.labelPosition)!==null&&s!==void 0?s:"right"){case"left":w=-(p+m);break;case"above":k=-(p+S);break;case"below":k=p+S;break;case"over":break;default:w=p+m}var E=(l=n.labelAngle)!==null&&l!==void 0?l:0,A=es({x:w,y:k},E),T=A.x,C=A.y,M=Math.abs(Math.cos(
E)),_=Math.abs(Math.sin(E)),L=M*b+_*x,R=_*b+M*x;return{minX:T-L,maxX:T+L,minY:C-R,maxY:C+R}}},{key:"computeDisplayedNodeLabels",value:function(){var n=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-yr,y:-vr}),s=this.internals.viewportToFramedGraph({x:r+yr,y:-vr}),l=this.internals.viewportToFramedGraph({x:-yr,y:i+vr}),c=this.internals.viewportToFramedGraph({x:r+yr,y:i+vr}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),h=Math.min(o.y,s.y,l.y,c.y),g=Math.max(o.y,s.y,l.y,c.y),p=xn({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(B){var U=ma(p,B);return{x:(1+U.x)*r/2,y:(1-U.y)*i/2}},m=y({x:u,y:h}),v=y({x:d,y:h}),b=y({x:u,y:g}),
x=y({x:d,y:g}),S={x1:Math.min(m.x,v.x,b.x,x.x),y1:Math.min(m.y,v.y,b.y,x.y),x2:Math.max(m.x,v.x,b.x,x.x),y2:Math.max(m.y,v.y,b.y,x.y)},w=this.internals,k=w.settings,E=w.nodeDataCache,A=w.nodesWithForcedLabels,T=this.labelGrid.getLabelsToDisplay(n.ratio,k.labelDensity,S);Au(T,A);for(var C=0,M=T.length;C<M;C++){var _=T[C],L=E[_];if(!this.displayedNodeLabels.has(_)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<u||L.x>d||L.y<h||L.y>g)){var R=this.internals.framedGraphToViewport(L),I=R.x,F=R.y,O=this.internals.scaleSize(L.size);!Bn(L)&&O<k.labelRenderedSizeThreshold||I<-yr-O||I>r+yr+O||F<-vr-O||F>i+vr+O||this.displayedNodeLabels.add(_)}}}},{key:"buildFramePassPoints",value:function(){var n=this.internals,a=n.nodeDataCache,r=n.nodeDataTexture;if(!r)return{data:this.framePassPoints,
count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=W(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,h=c.value,g=a[h];if(g){var p=r.getIndex(h);p<0||(o[s*3]=p,o[s*3+1]=(u=Sa[g.labelPosition||wn.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=g.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(n,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=W(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;if(!this.renderedNodeLabels.has(h)){var g=i[h];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(h),c.push(h))}}}catch(Ze){
u.e(Ze)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var p,y,m,v=0,b=0,x=c.length;b<x;b++){var S=i[c[b]];v+=S.label.length}o.reallocate(v);for(var w=14,k=(p=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&p!==void 0?p:wa,E=wn.labelPosition,A=(s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",T=new Map,C=0,M=0,_=c.length;M<_;M++){var L,R,I,F,O=c[M],G=i[O],B=G.labelFont||A,U=T.get(B);if(U===void 0){var X=ps(B),K=X.family,Z=X.weight,J=X.style;U=o.registerFont(K,Z,J),T.set(B,U)}var ee={text:G.label,x:G.x,y:G.y,size:(L=G.labelSize)!==null&&L!==void 0?L:w,color:G.labelColor,nodeSize:G.size,margin:k,position:(R=G.labelPosition)!==null&&R!==void 0?R:E,hidden:!1,
forceLabel:Bn(G),type:"default",zIndex:(I=G.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:O,fontKey:U,labelAngle:(F=G.labelAngle)!==null&&F!==void 0?F:0,nodeIndex:l.getIndex(O)},nt=o.processLabel(O,C,ee);C+=nt}o.invalidateBuffers()}o.render(n)}}},{key:"renderBackdrops",value:function(n,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],h=W(s),g;try{for(h.s();!(g=h.n()).done;){var p,y=g.value,m=o[y];if(!(!m||m.visibility==="hidden")&&!(a&&m.depth!==a)){var v=(p=u?.getIndex(y))!==null&&p!==void 0?p:-1;v<0||d.push({key:y,nodeIndex:v})}}}catch(pa){h.e(pa)}finally{h.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,S,w,k,E,A,T,C,M=d[b],_=M.key,L=M.nodeIndex,R=o[_],
I=this.displayedNodeLabels.has(_),F=I?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},O=F.textHeight,G=F.width,B=F.height,U=0,X=0;if(I&&R.labelAttachment&&l){var K=l.getEntry(_,R.labelAttachment);if(K){var Z=R.labelAttachmentPlacement||"below";if(Z==="below"||Z==="above"){var J=K.height/c;B+=J+jn,G=Math.max(G,K.width/c),X=Z==="below"?(J+jn)/2:-(J+jn)/2}else{var ee=K.width/c;G+=ee+jn,B=Math.max(B,K.height/c),U=Z==="right"?(ee+jn)/2:-(ee+jn)/2}}}var nt=R.backdropColor?Sn(R.backdropColor):[255,255,255,255],Ze=R.backdropShadowColor?Sn(R.backdropShadowColor):[0,0,0,128],ft=nt.map(function(pa){return pa/255}),$t=Ze.map(function(pa){return pa/255}),Fn=(x=R.backdropShadowBlur)!==null&&x!==void 0?x:12,fa=(S=R.backdropPadding)!==null&&S!==void 0?S:6,H=R.backdropBorderColor?Sn(R.backdropBorderColor):
[0,0,0,0],se=H.map(function(pa){return pa/255}),re=(w=R.backdropBorderWidth)!==null&&w!==void 0?w:0,Le=(k=R.backdropCornerRadius)!==null&&k!==void 0?k:0,ge=(E=R.backdropLabelPadding)!==null&&E!==void 0?E:-1,Ke=ge<0?fa:ge,gt=(A=z_[(T=R.backdropArea)!==null&&T!==void 0?T:"both"])!==null&&A!==void 0?A:0,ga={key:_,nodeIndex:L,label:R.label,labelWidth:G,labelHeight:B,textHeight:O,type:"default",position:R.labelPosition||wn.labelPosition,labelAngle:(C=R.labelAngle)!==null&&C!==void 0?C:0,backdropColor:ft,backdropShadowColor:$t,backdropShadowBlur:Fn,backdropPadding:fa,backdropBorderColor:se,backdropBorderWidth:re,backdropCornerRadius:Le,backdropLabelPadding:Ke,backdropArea:gt,labelBoxOffset:[U,X]};i.processBackdrop(b,ga)}i.invalidateBuffers(),i.render(n)}}},{key:"renderLabelBackgrounds",value:function(n,a){
var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=it.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=W(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var h=d.value,g=o[h];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||c.push(h)}}catch(L){u.e(L)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var p=0;p<c.length;p++){var y,m,v,b,x=c[p],S=o[x],w=(y=s?.getIndex(x))!==null&&y!==void 0?y:-1;if(!(w<0)){var k=this.measureNodeLabel(S),E=k.width,A=k.height,T=k.textHeight,C=_a(this.internals.pickingState,"nodeLabel",x)||_a(this.internals.pickingState,"node",x),M=S.labelBackgroundColor?St(S.labelBackgroundColor):St("transparent"),_={nodeIndex:w,id:ya(C),color:M,labelWidth:E,labelHeight:A,textHeight:T,positionMode:(m=
Sa[S.labelPosition||wn.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(v=S.labelAngle)!==null&&v!==void 0?v:0,padding:(b=S.labelBackgroundPadding)!==null&&b!==void 0?b:As};i.processLabelBackground(p,_)}}i.invalidateBuffers(),i.render(n)}}},{key:"cacheAttachments",value:function(n){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=W(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var h=o[d];if(!(!h||h.visibility==="hidden")&&!(n&&h.depth!==n)&&h.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(h),y=p.width,m=p.height,v={node:d,attributes:g,pixelRatio:i,labelWidth:y,labelHeight:m};r.renderAttachment(d,h.labelAttachment,v)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},
{key:"renderAttachments",value:function(n,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var h=W(l),g;try{for(h.s();!(g=h.n()).done;){var p,y,m,v,b=g.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var S=i.getEntry(b,x.labelAttachment);if(S){var w=(p=u?.getIndex(b))!==null&&p!==void 0?p:-1;if(!(w<0)){var k=this.measureNodeLabel(x),E=k.width,A=k.height,T=k.textHeight,C=(y=sm[x.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(d,{nodeIndex:w,atlasX:S.x,atlasY:S.y,atlasW:S.width,atlasH:S.height,attachWidth:S.width/c,attachHeight:S.height/
c,positionMode:(m=Sa[x.labelPosition||wn.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:C,labelWidth:E,labelHeight:A,textHeight:T,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),d++}}}}}}catch(M){h.e(M)}finally{h.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(xi),o.invalidateBuffers(),o.render(n))}}},{key:"computeDisplayedEdgeLabels",value:function(){var n=this.internals,a=n.graph,r=n.stateManager,i=n.settings,o=n.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=F_({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});Au(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=
new Set}},{key:"filterEdgeLabelsForDepth",value:function(n){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var h=r.extremities(d),g=i[h[0]],p=i[h[1]],y=o[d];!y||!g||!p||y.visibility==="hidden"||y.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||n&&y.labelDepth!==n||y.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(n,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var h=this.filterEdgeLabelsForDepth(a),g=W(h),p;try{for(g.s();!(p=g.n()).done;){var y=p.value;this.displayedEdgeLabels.add(y)}}catch(ee){g.
e(ee)}finally{g.f()}if(h.length!==0){if(this.labelsDirty){var m,v,b=0,x=W(h),S;try{for(x.s();!(S=x.n()).done;){var w=S.value;b+=s[w].label.length}}catch(ee){x.e(ee)}finally{x.f()}c.reallocate(b);var k=(m=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&m!==void 0?m:5,E="over",A=0,T=W(h),C;try{for(T.s();!(C=T.n()).done;){var M,_,L=C.value,R=i.extremities(L),I=R[0],F=R[1],O=o[I],G=o[F],B=s[L],U=u.getIndex(I),X=u.getIndex(F),K=d.getIndex(L),Z={text:B.label,x:(O.x+G.x)/2,y:(O.y+G.y)/2,size:ry,color:B.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(M=B.labelPosition)!==null&&M!==void 0?M:E,hidden:!1,forceLabel:Bn(B),type:"default",zIndex:(_=B.zIndex)!==null&&_!==void 0?_:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:O.x,sourceY:O.
y,targetX:G.x,targetY:G.y,sourceSize:O.size,targetSize:G.size,sourceShape:O.shape||"circle",targetShape:G.shape||"circle",edgeSize:B.size,offset:0,edgeAttributes:B,sourceNodeIndex:U,targetNodeIndex:X,edgeIndex:K},J=c.processEdgeLabel(L,A,Z);A+=J}}catch(ee){T.e(ee)}finally{T.f()}c.invalidateBuffers()}c.render(n)}}}},{key:"renderEdgeLabelBackgrounds",value:function(n,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var h=it.edgeLabel.writesPickingThisFrame(this.internals),g=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,p="over",y=this.filterEdgeLabelsForDepth(a),m=[],v=W(y),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!h&&
!c[x].labelBackgroundColor||m.push(x)}}catch(O){v.e(O)}finally{v.f()}if(m.length!==0){s.reallocate(m.length);for(var S=0;S<m.length;S++){var w,k,E,A=m[S],T=c[A],C=T.label,M=l.measureLabelAtlasWidth(C),_=(w=T.labelPosition)!==null&&w!==void 0?w:p,L=typeof _=="string"&&(k=O_[_])!==null&&k!==void 0?k:0,R=_a(this.internals.pickingState,"edgeLabel",A)||_a(this.internals.pickingState,"edge",A),I=T.labelBackgroundColor?St(T.labelBackgroundColor):St("transparent"),F={edgeIndex:d.getIndex(A),baseFontSize:ry,totalTextWidth:M,positionMode:L,margin:g,padding:(E=T.labelBackgroundPadding)!==null&&E!==void 0?E:G_,color:I,id:ya(R),edgeAttributes:T};s.processEdgeLabelBackground(S,A,F)}s.invalidateBuffers(),s.render(n)}}}}])})(),$_=(function(){function e(t,n,a,r){ce(this,e),N(this,"nodeStates",new Map),N(this,
"edgeStates",new Map),N(this,"hovered",null),N(this,"dirtyNodes",new Set),N(this,"dirtyEdges",new Set),N(this,"graphStateChanged",!1),N(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=n,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=xu(r)}return ue(e,[{key:"getNodeState",value:function(n){n=""+n;var a=this.nodeStates.get(n);return a||(a=Cp(this.customNodeStateDefaults),this.nodeStates.set(n,a)),a}},{key:"getEdgeState",value:function(n){n=""+n;var a=this.edgeStates.get(n);return a||(a=Mp(this.customEdgeStateDefaults),this.edgeStates.set(n,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var n=new Set,a=W(this.nodeStates),r;try{for(a.
s();!(r=a.n()).done;){var i=he(r.value,2),o=i[0],s=i[1];s.isHighlighted&&n.add(o)}}catch(l){a.e(l)}finally{a.f()}return n}},{key:"setNodeState",value:function(n,a){n=""+n;var r=this.getNodeState(n);if(lr(r,a)){var i=j(j({},r),a);this.nodeStates.set(n,i),this.dirtyNodes.add(n),this.updateHoveredNodeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(n,a){n=""+n;var r=this.getEdgeState(n);if(lr(r,a)){var i=j(j({},r),a);this.edgeStates.set(n,i),this.dirtyEdges.add(n),this.updateHoveredEdgeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(n){if(lr(this.graphState,n)){var a=j(j({},this.graphState),n);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=
!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(n,a){var r=!1,i=W(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(lr(l,a)){var c=j(j({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(n,a){var r=!1,i=W(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(lr(l,a)){var c=j(j({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(n){var a=W(n),r;try{for(a.s();!(r=
a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(n){this.nodeStates.delete(n),this.dirtyNodes.delete(n),this.clearHoveredFor("node",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(n){this.edgeStates.delete(n),this.dirtyEdges.delete(n),this.clearHoveredFor("edge",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(n){var a=W(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(n){var a=W(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},
{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(zs("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(zs("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=xu(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(n){this.hovered=n}},{key:"clearHoveredFor",value:function(n,a){this.hovered&&this.hovered.key===a&&zs(n).includes(this.hovered.kind)&&(this.hovered=null)}},
{key:"clearHoveredForKinds",value:function(n){this.hovered&&n.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var n,a=!1,r=!1,i=!1,o=W(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=he(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFrom\
Edges",value:function(){var n,a=((n=this.hovered)===null||n===void 0?void 0:n.kind)==="node";if(!a){var r=W(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=he(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(
s,j(j({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===n&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,j(j({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===n&&(this.hovered=null)}}])})(),iy=1,oy=2,sy=3,ly=4,U_=(function(e){function t(n,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ce(this,
t),l=Ie(this,t),N(l,"nodeReducer",null),N(l,"edgeReducer",null),N(l,"stageCanvas",null),N(l,"mouseLayer",null),N(l,"gestureHint",null),N(l,"extraElements",{}),N(l,"webGLContext",null),N(l,"pickingFrameBuffer",null),N(l,"pickingTexture",null),N(l,"pickingDepthBuffer",null),N(l,"activeListeners",{}),N(l,"nodeVariableEntries",[]),N(l,"edgeVariableEntries",[]),N(l,"edgePathsByName",new Map),N(l,"nodeProgramIndex",{}),N(l,"edgeProgramIndex",{}),N(l,"edgeTextureIndexCache",{}),N(l,"nodeGraphCoords",{}),N(l,"nodeExtent",{x:[0,1],y:[0,1]}),N(l,"matrix",xt()),N(l,"invMatrix",xt()),N(l,"correctionRatio",1),N(l,"frameId",0),N(l,"customBBox",null),N(l,"gpuTimerExt",void 0),N(l,"activeGpuTimerQuery",null),N(l,"pendingGpuTimerQueries",[]),N(l,"normalizationFunction",hs({x:[0,1],y:[0,1]})),N(l,"graphToVi\
ewportRatio",1),N(l,"pickingState",m_()),N(l,"prevNodeVisibilities",{}),N(l,"width",0),N(l,"height",0),N(l,"autoRescaleFrozen",!1),N(l,"stylesDeclaration",null),N(l,"resolvedStageStyle",{}),N(l,"renderFrame",null),N(l,"contextLost",!1),N(l,"pendingProcess","full"),N(l,"needToRefreshState",!1),N(l,"checkEdgesEventsFrame",null),N(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),N(l,"depthLayers",ae(is)),N(l,"customLayerPrograms",new Map),N(l,"nodeShapeSlug",null),N(l,"sdfAtlas",null),N(l,"depthRanges",{nodes:{},edges:{}}),N(l,"nodeBaseDepth",{}),N(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,h=c.settings,g=h===void 0?{}:h,p=c.nodeReducer,y=c.edgeReducer,m=c.customNodeState,v=c.customEdgeState,b=c.customGraphState;l.stateManager=new $_(function(){return l.scheduleStateRefresh()},
m,v,b);var x=u??Dp;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:ls.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:ls.edges,stage:d.stage}:ls,l.nodeReducer=p??null,l.edgeReducer=y??null;var S=Su(l.stylesDeclaration.nodes);l.nodeReducer&&(S.dependency="graph-state"),l.edgeStyleAnalysis=Su(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=_u(l.stylesDeclaration.stage,l.stateManager.graphState));var w=Gp(g);if(gs(w),w.enableNodeDrag){var k=S.xAttribute,E=S.yAttribute;if((!k||!E)&&!w.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attri\
bute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Op(n),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new p_(n,function(G,B){for(var U=0;U<G.length;U++){var X=l.stateManager.getEdgeState(G[U]);X.parallelIndex=U,X.parallelCount=B}});var A=new g_(n,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(G,B){return l.emit(G,B)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:ae(is),!(d!=null&&d.nodes)&&!as.every(function(G){return l.depthLayers.includes(G)}))throw new Error("Sigma: depthLayers must include ".concat(as.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!rs.every(function(G){return l.depthLayers.includes(G)}))throw new Error("Sigma: depthLayers must include\
 ".concat(rs.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Zu(l.depthLayers),edges:new Zu(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=cr("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var T=new Wm(l.webGLContext),C=new Ju(l.webGLContext,{channels:1}),M=new Hm(l.webGLContext),_=new Ju(l.webGLContext,{channels:4}),L=l.webGLContext,R=new N_({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.
settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(B,U){var X;return hy(l.internals,(X=l.pickingState.lookup[B])!==null&&X!==void 0?X:null,U)}}),I=l.initPrograms(x,w),F=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,O=null;return F&&Object.keys(F).length>0&&(O=new Um(L,F,function(){return l.scheduleRender()})),l.internals=j(j({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:w,primitives:x,pixelRatio:fi(),graph:n,stateManager:l.stateManager,dragManager:A,hoverResolver:R,nodeStyleAnalysis:S,pickingState:l.pickingState},I),{},{attachmentManager:O,nodeDataTexture:T,nodeFrameTexture:C,edgeDataTexture:M,edgeFrameTexture:_,getDimensions:function(){
return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(B){return l.getHitAtPosition(B)},setNodeState:function(B,U){return l.setNodeState(B,U)},setEdgeState:function(B,U){return l.setEdgeState(B,U)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(B){return l.viewportToFramedGraph(B)},viewportToGraph:function(B){return l.viewportToGraph(B)},framedGraphToViewport:function(B){return l.framedGraphToViewport(B)},scaleSize:function(B){return l.scaleSize(B)},emit:function(B,U){return l.emit(B,U)}}),l.labelRenderer=new B_(l.internals),
l.resize(),l.initializeWebGLLabels(),l.camera=new Vm,l.bindCameraHandlers(),l.mouseCaptor=new u_(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new f_(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Pe(t,e),ue(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new xa,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);
a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,
null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.
cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=gu(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=ns.apply(void 0,ae(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return k_(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return T_({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),
addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){E_(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?
this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:dr(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=M_({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,K){return a.labelRenderer.nodeLabelBox(X,K)}})),s==="once"&&(this.autoRescaleFrozen=!0));
this.nodeExtent=c,this.normalizationFunction=hs(this.customBBox||this.nodeExtent);var h=new Vm,g=xn(h.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var p=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",y=!1;Ps(this.pickingState,"node");for(var m=r.nodes(),v=0,b=m.length;v<b;v++){var x=m[v],S=this.internals.nodeDataCache[x],w=this.nodeGraphCoords[x];S.x=w.x,S.y=w.y,this.normalizationFunction.applyTo(S),S.visibility!==this.prevNodeVisibilities[x]&&(y=!0),typeof S.label=="string"&&S.visibility!=="hidden"&&S.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,S.size,this.framedGraphToViewport(S,{matrix:g})),p&&S.visibility!==
"hidden"&&this.labelRenderer.edgeAnchorGrid.add(x,S.size,this.framedGraphToViewport(S,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var E=this.internals.nodeDataCache,A=W(this.depthLayers),T;try{for(A.s();!(T=A.n()).done;){var C=T.value,M=this.itemBuckets.nodes.getSorted(C,function(U){return E[U].zIndex});if(M.length!==0){this.depthRanges.nodes[C]=[{offset:k,count:M.length}];var _=W(M),L;try{for(_.s();!(L=_.n()).done;){var R=L.value;this.nodeBaseDepth[R]=C,Jm(this.pickingState,"node",R),this.addNodeToProgram(R,k++)}}catch(U){_.e(U)}finally{_.f()}}}}catch(U){A.e(U)}finally{A.f()}this.nodeProgram.invalidateBuffers();for(var I=0,F=m.length;I<F;I++)this.
prevNodeVisibilities[m[I]]=this.internals.nodeDataCache[m[I]].visibility;this.labelRenderer.processWebGLLabels(m);var O=W(this.customLayerPrograms.values()),G;try{for(O.s();!(G=O.n()).done;){var B=G.value.program;B.cacheData&&B.cacheData()}}catch(U){O.e(U)}finally{O.f()}return y}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;Ps(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=W(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=W(u),h;try{for(d.s();!(h=d.n()).done;){var g=h.value;this.edgeBaseDepth[g]=
c,Jm(this.pickingState,"edge",g),this.addEdgeToProgram(g,i++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(Mu(this.depthRanges.nodes,r,o),Lu(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(Mu(this.depthRanges.edges,r,o),Lu(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.
cameraPanBoundaries?this.camera.constrainState=function(i){return a.cleanCameraState(i,r.cameraPanBoundaries&&le(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=j({},a),c=s||this.nodeExtent,u=he(c.x,2),d=u[0],h=u[1],g=he(c.y,2),p=g[0],
y=g[1],m=[this.graphToViewport({x:d,y:p},{cameraState:a}),this.graphToViewport({x:h,y:p},{cameraState:a}),this.graphToViewport({x:d,y},{cameraState:a}),this.graphToViewport({x:h,y},{cameraState:a})],v=1/0,b=-1/0,x=1/0,S=-1/0;m.forEach(function(R){var I=R.x,F=R.y;v=Math.min(v,I),b=Math.max(b,I),x=Math.min(x,F),S=Math.max(S,F)});var w=b-v,k=S-x,E=this.getDimensions(),A=E.width,T=E.height,C=0,M=0;if(w>=A?b<A-o?C=b-(A-o):v>o&&(C=v-o):b>A+o?C=b-(A+o):v<-o&&(C=v+o),k>=T?S<T-o?M=S-(T-o):x>o&&(M=x-o):S>T+o?M=S-(T+o):x<-o&&(M=x+o),C||M){var _=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),L=this.viewportToFramedGraph({x:C,y:M},{cameraState:a});C=L.x-_.x,M=L.y-_.y,l.x+=C,l.y+=M}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),
o=this.getStagePadding();this.matrix=xn(a,r,i,o),this.invMatrix=xn(a,r,i,o,!0),this.correctionRatio=fu(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=j({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),y_(this.pickingState,this.internals),v_(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.
renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=
l,this.internals.edgeLabelBackgroundProgram=c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ee){return ee.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),h=it.edge.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);
if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,y),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(sy),this.internals.edgeDataTexture.bind(ly),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(iy),
this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),v=m.data,b=m.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(oy)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=W(this.customLayerPrograms.values()),S;try{for(x.s();!(S=x.n()).done;){var w=S.value.program;w.preRender&&w.preRender(d)}}catch(ee){x.e(ee)}finally{x.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,E=W(this.depthLayers),A;try{for(E.
s();!(A=E.n()).done;){var T=A.value,C=W(this.customLayerPrograms.values()),M;try{for(C.s();!(M=C.n()).done;){var _=M.value;_.depth===T&&_.program.render(d)}}catch(ee){C.e(ee)}finally{C.f()}var L=this.depthRanges.edges[T];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=W(L),I;try{for(R.s();!(I=R.n()).done;){var F=I.value,O=F.offset,G=F.count;G>0&&this.edgeProgram.render(h,O,G)}}catch(ee){R.e(ee)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(it.edgeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderEdgeLabels(d,T)),this.labelRenderer.cacheAttachments(T),this.labelRenderer.renderBackdrops(j(j({},d),{},{pickingFrameBuffer:null}),T);var B=this.depthRanges.nodes[T];
if(B){var U=W(B),X;try{for(U.s();!(X=U.n()).done;){var K=X.value,Z=K.offset,J=K.count;J>0&&this.nodeProgram.render(d,Z,J)}}catch(ee){U.e(ee)}finally{U.f()}}k&&(this.labelRenderer.renderAttachments(j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderLabelBackgrounds(it.nodeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,T))}}catch(ee){E.e(ee)}finally{E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,
g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=W(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=j({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===
void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.
length!==0){var a=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(d){var h=d.query;return a.deleteQuery(h)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=W(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,
l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=he(this.nodeVariableEntries[s],2),h=d[0],g=d[1];o[h]=(c=(u=o[h])!==null&&u!==void 0?u:r[h])!==null&&c!==void 0?c:g.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(Tu(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?
(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},ba(this.internals.nodesWithForcedLabels,a,Bn(o)),ba(this.internals.nodesWithBackdrop,a,Cu(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){Qm(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(
a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=he(this.edgeVariableEntries[o],2),d=u[0],h=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:h.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var h=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(i.parallelIndex,i.parallelCount,h);!c&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),r[d.spread.variable]=g}}}},{key:"addEdge",
value:function(a){var r=this.internals.graph.getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(Eu(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,ba(this.internals.edgesWithForcedLabels,a,Bn(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Qm(this.pickingState,"edge",a),this.stateManager.
removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.
itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Ps(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Ps(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(
a),(i=this.internals.nodeDataTexture).updateNode.apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(ae(ds(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(_a(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,h=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,h),p=g.pathId,y=g.headId,m=g.tailId,v=g.headLengthRatio,b=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.
nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,v,b,p,y,m),this.edgeProgram.process(_a(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,
edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:sy,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:oy,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:ly,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:iy,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.
mouseLayer;var r=this.extraElements[a];if(!r)throw new Error('Sigma: layer "'.concat(a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuff\
er",value:function(){var a=this.webGLContext,r=a.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.
RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=Fm(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,h=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,y=s.shapeNameToIndex,m=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(v),p&&(this.
nodeShapeSlug=p);var b=zm(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,a?.nodes),x=b.edgeProgram,S=b.createLabelPrograms,w=b.framePass,k=b.variables,E=b.paths;return this.createEdgeLabelPrograms=S,this.edgeProgram=x,this.edgeFramePass=w,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(E.map(function(A){return[A.name,A]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:h,nodeShapeMap:y??null,nodeGlobalShapeIds:m??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),
(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=W(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(h){c.e(h)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=cr(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?
this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",j({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")
throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at dept\
h "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.
container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.
nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(
a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new P_(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=
a&&b_(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=_u(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return j({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return j({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return j({},this.internals.primitives)}},
{key:"setSetting",value:function(a,r){return this.internals.settings[a]=r,gs(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=j(j({},this.internals.settings),a),gs(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=fi(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer sett\
ing to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(ae(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),
this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=W(this.
stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=W(this.stateManager.dirtyEdges),h;try{for(d.s();!(h=d.n()).done;){var g=h.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,
u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var h=this.internals.nodeDataCache[a];this.internals.attachmentManager&&h.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&h.shape&&h.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[h.shape]]:g=dr(h.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,h.x,h.y,h.size,g].concat(ae(ds(h)),[h.color])),c&&h.depth!==c&&this.updateNodeDepthRanges(a,c,h.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),
u!==void 0&&h.zIndex!==u}var y=this.internals.graph.getNodeAttributes(a),m=this.stateManager.getNodeState(a),v=r.size,b=r.shape,x=r.depth,S=r.zIndex,w=r.labelAttachment,k=r.rotationAlignment,E=r.labelRotationAlignment,A=r.color;Tu(this.stylesDeclaration.nodes,y,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,y,m);var T=this.nodeGraphCoords[a],C=r.x!==T.x||r.y!==T.y;if(C&&(T.x=r.x,T.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==w&&this.internals.attachmentManager.invalidateNode(a),ba(this.internals.nodesWithForcedLabels,a,Bn(
r)),ba(this.internals.nodesWithBackdrop,a,Cu(r)),C||r.size!==v||r.shape!==b||r.rotationAlignment!==k||r.labelRotationAlignment!==E||r.color!==A){var M,_;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?_=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:_=dr(r.shape||"circle"),(M=this.internals.nodeDataTexture).updateNode.apply(M,[a,r.x,r.y,r.size,_].concat(ae(ds(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var L=this.nodeProgramIndex[a];return L!==void 0&&(this.addNodeToProgram(a,L),this.nodeProgram.invalidateBuffers()),r.zIndex!==S}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.
depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,h=r.zIndex,g=r.size,p=r.path,y=r.selfLoopPath,m=r.parallelPath,v=r.head,b=r.tail;Eu(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),ba(this.internals.edgesWithForcedLabels,a,Bn(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var S=r.size!==g||r.path!==
p||r.selfLoopPath!==y||r.parallelPath!==m||r.head!==v||r.tail!==b;if(S)this.addEdgeToProgram(a,x),this.edgeProgram.invalidateBuffers();else{var w=this.internals.graph.source(a),k=this.internals.graph.target(a),E=this.internals.nodeDataCache[w],A=this.internals.nodeDataCache[k],T=this.edgeTextureIndexCache[a];this.edgeProgram.process(_a(this.pickingState,"edge",a),x,E,A,r,T),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==h}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E){return r.addNode(E)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(E){return r.addEdge(E)}),
this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,h=u?.length||0;d<h;d++){var g,p,y=""+u[d],m=(g=this.internals.nodeDataCache[y])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[y])!==null&&p!==void 0&&p.labelAttachment||m)&&this.internals.attachmentManager.invalidateNode(y),i){var v=this.nodeProgramIndex[y];if(v===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,v)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,S=b.length;x<S;x++){var w=""+b[x];if(this.updateEdge(w),i){var k=this.
edgeProgramIndex[w];if(k===void 0)throw new Error('Sigma: edge "'.concat(w,`" can't be repaint`));this.addEdgeToProgram(w,k)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh(j(j({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,h=u.maxCameraRatio;typeof h=="number"&&(r=Math.min(r,h)),
typeof d=="number"&&(r=Math.max(r,d));var g=r/o,p={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(a),m=this.viewportToFramedGraph(p);return{angle:s,x:(y.x-m.x)*(1-g)+l,y:(y.y-m.y)*(1-g)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?xn(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):
this.matrix),s=ma(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?xn(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=ma(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.
length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],h=d.x,g=d.y;h<i&&(i=h),h>o&&(o=h),g<s&&(s=g),g>l&&(l=g)}return{x:[i,
o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);
this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=W(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(p){c.e(p)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&
(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var h;(h=this.webGLContext.getExtension("WEBGL_lose_context"))===null||h===void 0||h.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==
void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(us),fy=U_;var x3=He(zn());function gy(e,t){return typeof e=="number"?e:(le(e)==="object"&&e!==null&&"attribute"in e,t)}function yy(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=gy(n,0),i=gy(a,0),o=`
`.concat(fr,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function py(e,t){return typeof e=="number"?e:(le(e)==="object"&&e!==null&&"attribute"in e,t)}function vy(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=py(n,0),i=py(a,0),o=`
`.concat(fr,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function my(e,t){return typeof e=="number"?e:(le(e)==="object"&&e!==null&&"attribute"in e,t)}function by(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=my(n,0),i=my(a,0),o=`
`.concat(fr,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var W_="pixels",H_="butt";function j_(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function q_(e){var t,n;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(t=e.tail)!==null&&t!==void 0?t:0,head:(n=e.head)!==null&&n!==void 0?n:0}}function xy(e){var t,n,a,r,i,o,s,l=e??{},c=(t=l.dashColor)!==null&&t!==void 0?t:{attribute:"color"},u=(n=l.gapColor)!==null&&n!==void 0?n:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},h=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:H_,p=j_(l.solidExtremities),y=q_(l.solidMargin),
m=ci(c,"dashColor"),v=[d.dashSize,d.gapSize,d.dashOffset].map(function(_){var L;return((L=_.mode)!==null&&L!==void 0?L:W_)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:v},{name:"u_align",type:"float",value:h},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],x=ae(m.attributes),S=m.needsNodeColors,w;if(typeof u=="number")w="vec4(dashColor.rgb, dashColor.a * ".concat(fe(u),")");else{var k=ci(u,"gapColor");w=k.glsl,x.push.apply(x,ae(k.attributes)),S=S||k.needsNodeColors}var E=!("value"in d.dashSize),A=!("value"in d.gapSize),T=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(_){if("value"in d[_])b.push({name:"u_".concat(_),type:"float",value:d[_].value});else{var L;x.push({
name:"a_".concat(_),size:1,type:WebGL2RenderingContext.FLOAT,source:d[_].attribute}),b.push({name:"u_".concat(_),type:"float",value:(L=d[_].default)!==null&&L!==void 0?L:0})}});var C=function(L,R){return R?"(v_".concat(L," > 0.0 ? v_").concat(L," : u_").concat(L,")"):"u_".concat(L)},M=`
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
`).concat(A?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(T?"// Varying: v_dashOffset for per-edge dash offset":"",`

vec4 layer_dashed(EdgeContext ctx) {
  // Dash color (straight alpha, matching v_color and blendOver)
  vec4 dashColor = `).concat(m.glsl,`;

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
  float gapSizeValue = `).concat(C("gapSize",A),`;
  float dashOffsetValue = `).concat(C("dashOffset",T),`;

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
  vec4 gapColor = `).concat(w,`;

  // Blend between gap and dash colors
  return mix(gapColor, dashColor, dashAlpha);
}
`);return{name:"dashed",glsl:M,uniforms:b,attributes:x,needsNodeColors:S}}function Sy(e){var t=e??{},n=t.segments,a=n===void 0?16:n,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Os(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var h=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(fe(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(fe(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Wu("step"),`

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
const float STEP_INNER_CORNER_SKIP_FACTOR = `.concat(fe(c),`;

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:h,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function td(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var h=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(fe(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(fe(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(fe(c),`;

`).concat(Wu("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:h,uniforms:[],attributes:[]}}function wy(e){var t=e??{},n=t.lengthRatio,a=n===void 0?5:n,r=t.widthRatio,i=r===void 0?4:r,o=t.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var T3=He(jt());var A3=He(zn());function Gs(e,t){return{type:"number",default:e,variable:t?.variable}}function ky(e,t){return{type:"color",default:e,variable:t?.variable}}function Bs(e,t){return{type:"string",default:e,variable:t?.variable}}function Ty(e,t){return{type:"boolean",default:e,variable:t?.variable}}function $s(e,t){return{type:{enum:e},default:t,variable:!1}}function Ey(e,t){return{type:"array",items:e,minItems:t?.minItems}}function nd(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function V_(e){if(Array.isArray(e))return nd(e)}function K_(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function X_(e,t){if(e){if(typeof e=="string")return nd(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?nd(e,t):void 0}}function Y_(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function br(e){return V_(e)||K_(e)||X_(e)||Y_()}function Ws(e){"@babel/helpers - typeof";return Ws=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ws(e)}function ad(e){return Ws(e)==="object"&&e!==null&&"attribute"in e}function _y(e){return typeof e=="string"}function Us(e){return Ws(e)==="object"&&e!==null&&"attribute"in e}function Z_(e){var t=e.filter(function(m){return m.fill}).length,n=fe(t||1),a=e.flatMap(function(m,v){if(m.fill)return[];var b=m.size,x=m.mode,S=x==="pixels",w;return Us(b)?w="v_borderSize_".concat(v+1):w=fe(typeof b=="number"?b:0),S?[
"  float borderSize_".concat(v+1," = ").concat(w," * context.pixelToUV;")]:["  float borderSize_".concat(v+1," = context.shapeHalfSize * ").concat(w,";")]}).join(`
`),r=e.flatMap(function(m,v){return m.fill?[]:["borderSize_".concat(v+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(m,v){return m.fill?["  float borderSize_".concat(v+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(m,v){return"  float boundary_".concat(v+1," = boundary_").concat(v," - borderSize_").concat(v+1,";")}).join(`
`),l=e.map(function(m,v){var b=m.color;return ad(b)?"  vec4 borderColor_".concat(v+1," = v_borderColor_").concat(v+1,";"):"  vec4 borderColor_".concat(v+1," = u_borderColor_").concat(v+1,";")}).join(`
`),c=e.map(function(m,v){return"  borderColor_".concat(v+1,`.a *= bias;
  if (borderSize_`).concat(v+1," <= 2.0 * context.aaWidth) { borderColor_").concat(v+1," = ").concat(v===0?"borderColor_1":"borderColor_".concat(v),"; }")}).join(`
`),u=e.map(function(m,v){return v===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(v,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(v+1,", borderColor_").concat(v,", (context.sdf - boundary_").concat(v,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(v+1,`) {
    color = borderColor_`).concat(v+1,`;
  } else `)}).join(""),d=[].concat(br(e.flatMap(function(m,v){var b=m.color;return ad(b)?["vec4 v_borderColor_".concat(v+1)]:[]})),br(e.flatMap(function(m,v){var b=m.size;return Us(b)?["float v_borderSize_".concat(v+1)]:[]}))),h=e.flatMap(function(m,v){var b=m.color;return _y(b)?["vec4 u_borderColor_".concat(v+1)]:[]}),g=[].concat(br(d),br(h)).join(", "),p=Us(e[0].size),y=`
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
`);return y}function Ay(e){var t,n=(t=e?.borders)!==null&&t!==void 0?t:[];if(n.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=n.flatMap(function(l,c){var u=l.color;return _y(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:si(u)}]:[]}),s=[].concat(br(n.flatMap(function(l,c){var u=l.color;return ad(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),br(n.flatMap(function(l,c){var u=l.size;return Us(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:Z_(n)}}var D3={borders:Ey({size:Gs(.1,{variable:!0}),color:ky("#000000",{variable:!0}),mode:$s(["relative","pixels"],"relative"),fill:Ty(!1)})};var Dy=He(zn());function J_(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Q_(e,t){if(e==null)return{};var n,a,r=J_(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function eA(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Iy(e){var t=eA(e,"string");return typeof t=="symbol"?t:t+""}function kn(e,t,n){return(t=Iy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,
configurable:!0,writable:!0}):e[t]=n,e}function Cy(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function ot(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Cy(Object(n),!0).forEach(function(a){kn(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Cy(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rd(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function tA(e){if(Array.isArray(e))return rd(e)}function nA(e){if(typeof Symbol<"u"&&
e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function aA(e,t){if(e){if(typeof e=="string")return rd(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?rd(e,t):void 0}}function rA(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function cd(e){return tA(e)||nA(e)||aA(e)||rA()}function Et(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Et=function(i,o,s,l){function c(u,d){Et(i,u,function(h){return this._invoke(u,d,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},Et(e,t,n,a)}function Ca(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(g,p,y,m){var v=p&&p.prototype instanceof s?p:s,b=Object.create(v.prototype);return Et(b,"_invoke",(function(x,S,w){var k,E,A,T=0,C=w||[],M=!1,_={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,I){return k=R,E=0,A=e,_.n=I,o}};function L(R,I){for(E=R,A=I,t=0;!M&&
T&&!F&&t<C.length;t++){var F,O=C[t],G=_.p,B=O[2];R>3?(F=B===I)&&(A=O[(E=O[4])?5:(E=3,3)],O[4]=O[5]=e):O[0]<=G&&((F=R<2&&G<O[1])?(E=0,_.v=I,_.n=O[1]):G<B&&(F=R<3||O[0]>I||I>B)&&(O[4]=R,O[5]=I,_.n=B,E=0))}if(F||R>1)return o;throw M=!0,I}return function(R,I,F){if(T>1)throw TypeError("Generator is already running");for(M&&I===1&&L(I,F),E=I,A=F;(t=E<2?e:A)||!M;){k||(E?E<3?(E>1&&(_.n=-1),L(E,A)):_.n=A:_.v=A);try{if(T=2,k){if(E||(R="next"),t=k[R]){if(!(t=t.call(k,A)))throw TypeError("iterator result is not an object");if(!t.done)return t;A=t.value,E<2&&(E=0)}else E===1&&(t=k.return)&&t.call(k),E<2&&(A=TypeError("The iterator does not provide a '"+R+"' method"),E=1);k=e}else if((t=(M=_.n<0)?A:x.call(S,_))!==o)break}catch(O){k=e,E=1,A=O}finally{T=1}}return{value:t,done:M}}})(g,y,m),!0),b}var o={};function s(){}
function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(Et(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function h(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Et(g,r,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Et(d,"constructor",c),Et(c,"constructor",l),l.displayName="GeneratorFunction",Et(c,r,"GeneratorFunction"),Et(d),Et(d,r,"Generator"),Et(d,a,function(){return this}),Et(d,"toString",function(){return"[object Generator]"}),(Ca=function(){return{w:i,m:h}})()}function js(e){return js=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},js(e)}function Py(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,
[],function(){}))}catch{}return(Py=function(){return!!e})()}function iA(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function oA(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return iA(e)}function sA(e,t,n){return t=js(t),oA(e,Py()?Reflect.construct(t,n||[],js(e).constructor):t.apply(e,n))}function id(e,t){return id=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},id(e,t)}function lA(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),
Object.defineProperty(e,"prototype",{writable:!1}),t&&id(e,t)}function Ny(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function My(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Iy(a.key),a)}}function Fy(e,t,n){return t&&My(e.prototype,t),n&&My(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Ly(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function ud(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Ly(i,a,r,o,s,"next",l)}function s(l){Ly(i,a,r,o,s,"throw",l)}o(void 0)})}}var dd={size:{mode:"max",value:512},objectFit:"\
cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},cA=1;function od(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),n&&i.setAttribute("crossOrigin",n),i.src=e})}function uA(e){return sd.apply(this,arguments)}function sd(){return sd=ud(Ca().m(function e(t){var n,a,r,i,o,s,l,c,u,d,h,g,p,y=arguments;return Ca().w(function(m){for(;;)switch(m.n){case 0:if(n=y.length>1&&y[1]!==void 0?y[1]:{},a=n.size,r=n.crossOrigin,r!=="use-credentials"){m.n=2;break}return m.n=1,fetch(t,{credentials:"include"});case 1:i=m.v,m.n=4;break;case 2:return m.n=3,fetch(t);case 3:i=m.
v;case 4:return m.n=5,i.text();case 5:if(o=m.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){m.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),h=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(h),p=od(g),p.finally(function(){return URL.revokeObjectURL(g)}),m.a(2,p)}},e)})),sd.apply(this,arguments)}function dA(e){return ld.apply(this,arguments)}function ld(){return ld=ud(Ca().m(function e(t){var n,a,r,i,o,s,l=arguments;return Ca().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?
l[1]:{},r=a.size,i=a.crossOrigin,o=((n=t.split(/[#?]/)[0].split(".").pop())===null||n===void 0?void 0:n.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,uA(t,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,od(t,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,od(t,{crossOrigin:i});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),ld.apply(this,arguments)}function hA(e,t,n){var a=n.objectFit,r=n.size,i=n.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=t.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function fA(e,t,n){
for(var a=t.canvas,r=a.width,i=a.height,o=[],s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},h=0,g=e.length;h<g;h++){var p=e[h],y=p.key,m=p.image,v=p.sourceSize,b=p.sourceX,x=p.sourceY,S=p.destinationSize,w=S+cA;l+w>i||s+w>r&&l+w+c>i||(s+w>r&&(u=Math.max(u,s),s=0,l+=c,c=w),o.push({key:y,image:m,sourceX:b,sourceY:x,sourceSize:v,destinationX:s,destinationY:l,destinationSize:S}),d[y]={x:s,y:l,size:S},s+=w,c=Math.max(c,w))}u=Math.max(u,s);for(var k=u,E=l+c,A=0,T=o.length;A<T;A++){var C=o[A],M=C.image,_=C.sourceSize,L=C.sourceX,R=C.sourceY,I=C.destinationSize,F=C.destinationX,O=C.destinationY,G=I/_,B=Math.max(L,0),U=Math.max(R,0),X=Math.min(L+_,M.width)-B,K=Math.min(R+_,M.height)-U;t.drawImage(M,B,U,X,K,F+(B-L)*G,O+(U-R)*G,X*G,K*G)}return{atlas:d,texture:t.getImageData(0,0,k,E),cursor:{x:s,y:l,rowHeight:c,
maxRowWidth:u}}}function gA(e,t,n){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:ot({},a),textures:cd(r.slice(0,-1)),cursor:ot({},i)},s=[];for(var l in t){var c,u=t[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(ot({key:l},u))}}for(var h=function(){var p=fA(s,n,o.cursor),y=p.atlas,m=p.texture,v=p.cursor;o.cursor=v;var b=[];s.forEach(function(x){y[x.key]?o.atlas[x.key]=ot(ot({},y[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(m),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},n.clearRect(0,0,n.canvas.width,n.canvas.height))};s.length;)h();return o}var pA=(function(){function e(){Ny(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}
return Fy(e,[{key:"getCorrectionOffset",value:function(n,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(n,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var h=i[u*a+d];c+=h,s+=h*d,l+=h*u}var g=s/c,p=l/c;return{x:g-a/2,y:p-a/2}}}])})(),Hs=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Ny(this,t),n=sA(this,t),kn(n,"canvas",document.createElement("canvas")),kn(n,"ctx",n.canvas.getContext("2d",{willReadFrequently:!0})),kn(n,"corrector",new pA),kn(n,"imageStates",{}),kn(n,"textures",[n.ctx.getImageData(0,0,1,1)]),kn(n,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),
kn(n,"atlas",{}),n.options=ot(ot({},dd),a),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n}return lA(t,e),Fy(t,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=gA({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(t.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var n=ud(Ca().m(function r(i){var o,s;return Ca().
w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,dA(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=ot({status:"ready",image:s},hA(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return n.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,
y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(Dy.EventEmitter);kn(Hs,"NEW_TEXTURE_EVENT","newTexture");var F3={name:Bs("image"),drawingMode:$s(["image","color"],"image"),padding:Gs(0),colorAttribute:Bs("color"),imageAttribute:Bs("image")},mA={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},z3=ot(ot({},dd),{},{drawingMode:"image",shapeFactory:On,backgroundLayerFactory:li,padding:0,colorAttribute:"color",imageAttribute:"image"}),yA=["textureManager","textureManagerOptions"];function vA(e){var t=6,n=6;if(e==="image")return t;for(var a=0,r=0;r<
e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return t+i*n}function bA(e,t){var n=e.name,a=e.drawingMode,r=e.padding,i=fe(1+2*r),o=Math.max(1,t),s="u_atlas_".concat(n),l="layer_".concat(n),c="v_texture_".concat(n),u="v_textureIndex_".concat(n),d="v_color_".concat(n),h=cd(new Array(o)).map(function(m,v){return"if (index == ".concat(v,") texel = texture(").concat(s,"[").concat(v,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),p=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),y=`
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
    `).concat(h,`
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
`);return y}function Ry(e,t){var n=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,t),c=[],u=[{name:"texture_".concat(n),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(n),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(n),size:4,type:s,normalized:!0,source:r}),{name:n,uniforms:c,attributes:u,glsl:bA(e,l)}}function zy(e){var t=ot(ot({},mA),e||{}),n=t.textureManager,a=t.textureManagerOptions,r=Q_(t,yA),i=r,o=1,s=Ry(i,o),l=n??new Hs(ot(ot({},dd),a));return ot(ot({},s),{},{lifecycle:function(u){var d=u.gl,h=u.requestShaderRegeneration,g=u.requestRefresh,p=[],y=[],m={},v=vA(i.name),b=function(){for(;p.length<y.length;){var w=d.createTexture();w&&p.push(w)}for(var k=0;k<y.length;k++)
d.activeTexture(d.TEXTURE0+v+k),d.bindTexture(d.TEXTURE_2D,p[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,y[k]),d.generateMipmap(d.TEXTURE_2D)},x=function(w){var k=w.atlas,E=w.textures,A=E.length!==y.length;m=k,y=E,A&&(o=E.length||1,h()),b(),g()};return{init:function(){l.on(Hs.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),m=l.getAtlas(),y=l.getTextures(),b()},beforeRender:function(){for(var w=0;w<y.length;w++)d.activeTexture(d.TEXTURE0+v+w),d.bindTexture(d.TEXTURE_2D,p[w]);var k=u.getUniformLocation("u_atlas_".concat(i.name));k&&d.uniform1iv(k,cd(new Array(y.length||1)).map(function(E,A){return v+A}))},regenerate:function(){return Ry(i,o)},getAttributeData:function(w,k){var E=w[i.imageAttribute];if(k==="__texture__"){var A=E?m[E]:void 0;if(A&&
typeof A.textureIndex=="number"){var T=y[A.textureIndex],C=T.width,M=T.height;return[A.x/C,A.y/M,A.size/C,A.size/M]}return[0,0,0,0]}if(k==="__textureIndex__"){var _;typeof E=="string"&&!m[E]&&l.registerImage(E);var L=E?m[E]:void 0;return(_=L?.textureIndex)!==null&&_!==void 0?_:0}return null},kill:function(){l.off(Hs.NEW_TEXTURE_EVENT,x);for(var w=0,k=p;w<k.length;w++){var E=k[w];d.deleteTexture(E)}p=[]}}}})}var xA=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],By=["ne","nw","se","sw"],Oy=["alert","count","lock","text","icon"],SA={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},wA={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},kA=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,
$y=/^[a-z0-9][a-z0-9_-]{0,40}$/,Uy=/^[a-z0-9][a-z0-9:_-]{0,80}$/,TA=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,EA=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,Fe=e=>e&&typeof e=="object"&&!Array.isArray(e),_A=/^(?:\/|\.\/|data:image\/)/i,_i=e=>typeof e=="string"&&_A.test(e)&&!/[\u0000-\u001f]/.test(e),AA=e=>e?.startsWith("custom:")&&$y.test(e.slice(7))?`custom/${e.slice(7)}`:Uy.test(e||"")?e.replace(/:/g,"-"):null;function qs(e,t){if(!Uy.test(e||"")||!kA.test(t||""))return null;let n=AA(e);if(!n)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(t)?t:`${t}.svg`;return`/explore/icons/${n}/${a}`}function Vs(e,t){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return _i(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return _i(e)?{asset:e}:null;let n=e.
lastIndexOf("/"),a=n>0?e.slice(n+1):e;return n>0?{set:e.slice(0,n),name:a}:{set:t,name:a}}function CA(e,t,n){if(!$y.test(e))return n.push(`symbols.iconSets: bad set name ${e}`),null;if(!Fe(t))return n.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof t.license!="string"||!t.license.trim())return n.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof t.package=="string"?t.package.trim():null;if(a&&!TA.test(a))return n.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof t.dir=="string"?t.dir.replace(/^\/+|\/+$/g,""):"";return r&&!EA.test(r)?(n.push(`symbols.iconSets.${e}: bad folder path`),null):{license:t.license.trim(),name:t.name||e,url:t.source||null,attribution:t.attribution||null,
custom:!a,package:a,dir:r,suffix:typeof t.suffix=="string"?t.suffix:""}}function Wy(e,t,n){if(!Fe(e)||e.enabled===!1)return null;let a={...SA};for(let[c,u]of Object.entries(Fe(e.iconSets)?e.iconSets:{})){let d=CA(c,u,t);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||t.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=Fe(e.status)?e.status:{},o={...wA};for(let[c,u]of Object.entries(Fe(i.colors)?i.colors:{})){let d=n(u);d?o[c]=d:t.push(`symbols.status.colors.${c}: invalid colour`)}let s=Fe(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:Fe(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,
defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:n(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:Fe(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:Fe(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:Fe(e.legend)?e.legend:{}}}function Hy(e,t,n){switch(e){case"frame":if(xA.includes(t)||Fe(t)&&typeof t.path=="string"&&t.path.length<4e3)return t;n(`unknown frame ${JSON.stringify(t)}`);return;case"frameDash":if(["solid","dashed"].includes(t))return t;n("frameDash must be solid or dashed");return;case"status":if(typeof t=="string"||Fe(t)&&typeof t.property==
"string")return t;n("status must be a key or {property}");return;case"glyph":if(t===null||typeof t=="string"||Fe(t)&&typeof t.property=="string")return t;n("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(t===null||_i(t)||Fe(t)&&typeof t.property=="string")return t;n("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(t))return t;n("imageFit must be cover or contain");return;case"sidc":if(typeof t=="string"||Fe(t)&&typeof t.property=="string")return t;n("sidc must be a code or {property}");return;case"corners":{if(!Fe(t)){n("corners must be an object");return}let a={};for(let[r,i]of Object.entries(t)){if(!By.includes(r)){n(`unknown corner ${r}`);continue}if(i===null){a[r]=null;
continue}if(!Fe(i)||!Oy.includes(i.kind)){n(`corner ${r}: kind must be one of ${Oy.join(", ")}`);continue}a[r]=i}return a}}return t}var It=(e,t)=>t==="id"?e.id:e.properties?.[t],Gy=(e,t)=>(e||"{}").replace("{}",typeof t=="number"?Number.isInteger(t)?String(t):t.toFixed(1):String(t));function Ai(e,t,n,a){let r=typeof t.status=="string"?t.status:Fe(t.status)?It(e,t.status.property):n.statusProperty?It(e,n.statusProperty):null,i=r!=null&&n.statusColors[r]||a,o=t.glyph;if(Fe(o)){let g=It(e,o.property);o=Fe(o.map)?o.map[String(g)]??o.default??null:g??null}let s=Vs(o??t.icon??null,n.defaultSet),l=s&&(s.asset?_i(s.asset):n.sets[s.set]&&qs(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=t.image;Fe(c)&&(c=It(e,c.property)),c=_i(c)?c:null;let u=[];for(let g of By){let p=t.corners?.[g];if(!p)continue;
let y=null;if(p.kind==="count"){let v=Number(p.property?It(e,p.property):p.value);if(!Number.isFinite(v))continue;y=v>99?"99+":String(Math.round(v))}if(p.kind==="text"){let v=p.property?It(e,p.property):p.text;if(v==null||v==="")continue;y=String(v).slice(0,4)}if(p.when&&!(It(e,p.when.property)===p.when.value||String(It(e,p.when.property))===String(p.when.value)))continue;let m=p.kind==="icon"?Vs(p.icon,n.defaultSet):null;u.push({corner:g,kind:p.kind,text:y,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:m&&n.sets[m.set]&&qs(m.set,m.name)?`${m.set}/${m.name}`:null})}let d=t.sidc;Fe(d)?d=It(e,d.property):d==null&&n.milsymbol&&(d=It(e,n.milsymbol.property));let h=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"compose\
d",frame:t.frame||"circle",fill:i,dash:t.frameDash==="dashed",glyph:l,glyphColor:n.glyphColor,image:c,imageFit:t.imageFit==="contain"?"contain":"cover",corners:u};return{...h,key:jy(h)}}function jy(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${MA(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(t=>`${t.corner}:${t.kind}:${t.text??""}:${t.color}:${t.icon||""}`)].join("|")}function MA(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function qy(e,t){if(!e)return 0;let n=0;return e.fields.uid&&t<=e.fields.uid.maxRatio&&(n=1),e.fields.quantity?.property&&t<=e.fields.quantity.maxRatio&&(n=2),n}function Vy(e,t,n,a){if(!n||a===0)
return t;let r=[t],i=n.fields.uid;if(i&&a>=1){let s=It(e,i.property);s!=null&&s!==""&&String(s)!==t&&r.push(`[${Gy(i.format,s)}]`)}let o=n.fields.quantity;if(o?.property&&a>=2){let s=It(e,o.property);s!=null&&s!==""&&r.push(Gy(o.format,s))}return r.join("  ")}function Ky(e,t,n,a){let r=Ai(e,t,n,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:jy({...i,corners:[]})}}var Xy=e=>{let t=/^#?([0-9a-f]{6})/i.exec(e||"");if(!t)return .5;let n=parseInt(t[1],16),a=[n>>16,n>>8&255,n&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},xr=new Map,hd=new Map;function fd(e){if(hd.has(e))return hd.get(e);let t=new Promise(n=>{let a=new Image;a.onload=()=>n(a),a.onerror=()=>n(null),a.src=e});return hd.set(e,t),t}function Yy(e,t,n){let a=`${e}|${t}`;if(xr.has(a))return xr.get(a);let r=Vs(e,n);if(r?.asset){let s=fd(r.asset);return xr.set(a,s),s}let i=r&&qs(r.set,r.name);if(!i)return xr.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=fd(i);return xr.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,t).replace(
/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return xr.set(a,o),o}function Ks(e,t,n=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=n+r*2*Math.PI/e;r?a.lineTo(t*Math.cos(i),t*Math.sin(i)):a.moveTo(t*Math.cos(i),t*Math.sin(i))}return a.closePath(),a}function LA(e,t){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-t,-t).scale(2*t/100)),a}let n=new Path2D;switch(e){case"square":{let a=t*.86;return n.rect(-a,-a,2*a,2*a),n}case"rectangle":return n.
rect(-t,-t*.66,2*t,t*1.32),n;case"diamond":return Ks(4,t*1.12);case"hexagon":return Ks(6,t,0);case"octagon":return Ks(8,t,Math.PI/8);case"triangle":return Ks(3,t*1.15);case"shield":return n.moveTo(-t*.85,-t*.85),n.lineTo(t*.85,-t*.85),n.lineTo(t*.85,t*.1),n.quadraticCurveTo(t*.8,t*.75,0,t),n.quadraticCurveTo(-t*.8,t*.75,-t*.85,t*.1),n.closePath(),n;case"quatrefoil":{let a=t*.48,r=t*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[h,g]=d(l-Math.PI/4),[p,y]=d(l+Math.PI/4),m=Math.atan2(g-u,h-c),v=Math.atan2(y-u,p-c);s===0&&n.moveTo(h,g),n.arc(c,u,r,m,v<m?v+2*Math.PI:v,!1)}return n.closePath(),n}default:return n.arc(0,0,t,0,2*Math.PI),n}}var RA={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[
-1,1]},Xs=class{constructor({size:t=96,defaultSet:n="lucide",onReady:a=()=>{}}={}){this.size=t,this.defaultSet=n,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:t,defaultSet:n}){t&&t!==this.size&&(this.size=t,this.cache.clear()),n&&(this.defaultSet=n)}get(t){let n=this.cache.get(t.key);if(n)return n.ready?n:null;let a={ready:!1};return this.cache.set(t.key,a),this.compose(t).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(t.key)}).catch(r=>{console.warn("symbol",t.key,r)}),null}async compose(t){let n=this.size,a=document.createElement("canvas");a.width=a.height=n;let r=a.getContext("2d");t.kind==="milsymbol"?await this.drawMil(r,t.sidc,n):await this.drawComposed(r,t,n);let i=document.createElement("canvas");i.width=i.height=n;let o=i.getContext(
"2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(t,n,a){let r=a*.34,i=Math.max(2,a*.045);t.save(),t.translate(a/2,a/2);let o=LA(n.frame,r);if(t.globalAlpha=n.dash?.7:1,t.fillStyle=n.fill,t.fill(o),t.globalAlpha=1,n.image){let s=await fd(n.image);if(s){t.save(),t.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=n.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),h=c*d,g=u*d;t.drawImage(s,-h/2,-g/2,h,g),t.restore()}}if(t.lineWidth=i,t.strokeStyle=n.dash?"#FFFFFF":Xy(n.fill)>.45?"#111827":"#F4F6FA",t.lineJoin="round",n.dash&&t.setLineDash([a*.075,a*.05]),t.stroke(o),t.setLineDash([]),n.glyph){let s=n.glyphColor||(Xy(n.fill)>
.45?"#111827":"#FFFFFF"),l=await Yy(n.glyph,s,this.defaultSet);if(l){let c=r*1.05;t.drawImage(l,-c/2,-c/2,c,c)}}t.restore();for(let s of n.corners||[])await this.drawBadge(t,s,a)}async drawBadge(t,n,a){let[r,i]=RA[n.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;t.beginPath(),t.arc(s,l,o,0,2*Math.PI),t.fillStyle=n.color,t.fill(),t.lineWidth=Math.max(1.5,a*.025),t.strokeStyle="#FFFFFF",t.stroke();let c=n.kind==="alert"?"!":n.text;c&&(t.fillStyle="#FFFFFF",t.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,s,l+o*.06));let u=n.kind==="lock"?"lucide/lock":n.kind==="icon"?n.icon:null;if(u){let d=await Yy(u,"#FFFFFF",this.defaultSet);if(d){let h=o*1.25;t.drawImage(d,s-h/2,l-h/2,h,h)}}}async drawMil(t,n,a){if(!this.ms){
let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(n,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);t.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var DA=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Ky:Ai,gd=1,Zy=["circle","square","diamond","triangle","hexagon"],IA=new Set(["circle","square","diamond","triangle"]),Jy=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Qy=new Set(["color","width","dash","arrow","curvature","opacity","label"]),PA=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),NA=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),FA={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E\
3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},zA={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Ci={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},
OA=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,GA=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,BA=e=>typeof e=="string"&&(OA.test(e)||GA.test(e)),Mi=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function $A(e,t){let n=2166136261;for(let a=0;a<e.length;a++)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)%t}function ev(e,{theme:t}={}){let n=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(b){n.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(n.push("style config must be an object"),a={}),a.version!==gd&&n.push(`style config version ${a.version} is not ${gd}; reading it as v${gd}`);let r=t||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&n.push(`unknown theme ${a.theme}`),"light")),i=zA[r],o=FA[r],s={...Ci.nodeDefaults,
...qt(a.nodeDefaults)?a.nodeDefaults:{}},l={...Ci.linkDefaults,...qt(a.linkDefaults)?a.linkDefaults:{}};s.label={...Ci.nodeDefaults.label,...qt(s.label)?s.label:{}};let c=Li(a.background,r,n,"background")||i.background;Zy.includes(s.shape)||(n.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(qt(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:$A(b,o.length)),o[u.get(b)%o.length]),h=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!qt(x)||!qt(x.apply)){n.push(`rule ${x?.id??b}: needs when/apply`);continue}let S=pd(x.when??{},n,x.id??b);if(!S)continue;let w=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),k=w==="link"?Qy:w==="node"?Jy:new Set([...Jy,...Qy]),E={};for(let[A,T]of Object.entries(x.apply)){
if(!k.has(A)){n.push(`rule ${x.id??b}: unknown channel ${A}`);continue}if(A==="color"||A==="borderColor"){let C=Li(T,r,n,`rule ${x.id??b} ${A}`);C&&(E[A]=C);continue}if(A==="shape"&&!Zy.includes(T)){n.push(`rule ${x.id??b}: unknown shape ${T}`);continue}if((A==="size"||A==="width")&&qt(T)){let C=UA(T,n,x.id??b);C&&(E[A]=C);continue}if((A==="size"||A==="width"||A==="opacity"||A==="borderWidth")&&typeof T!="number"){n.push(`rule ${x.id??b}: ${A} must be a number or scale`);continue}if(A==="dash"&&!["solid","dashed","dotted"].includes(T)){n.push(`rule ${x.id??b}: unknown dash ${T}`);continue}if(PA.has(A)){let C=Hy(A,T,M=>n.push(`rule ${x.id??b}: ${M}`));C!==void 0&&(E[A]=C);continue}E[A]=T}h.push({id:x.id??`rule-${b}`,kind:w,when:S,apply:E,raw:x})}let g=(b,x)=>{for(let S of h)if(!(S.kind&&S.kind!==
b.kind)&&S.when(b)){for(let[w,k]of Object.entries(S.apply))x[w]=typeof k=="function"?k(b,x[w]):w==="corners"?{...x.corners||{},...k}:k;x._rules.push(S.id)}return x},p=Wy(a.symbols,n,b=>Li(b,r,null));function y(b){let x={color:Li(s.color,r,null)||d(b.type),size:Mi(s.size,6),shape:s.shape,opacity:Mi(s.opacity,1),borderColor:s.borderColor,borderWidth:Mi(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(b,x),x.renderShape=IA.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),p&&(x.symbol=DA(b,x,p,x.color)),x}function m(b){let x={color:Li(l.color,r,null)||i.link,width:Mi(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Mi(l.opacity,.8),label:typeof l.label=="string"?l.label:
null,_rules:[]};return g(b,x)}function v(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,S)=>S[1]-x[1]||x[0].localeCompare(S[0])).map(([x,S])=>{let w=y({kind:"node",type:x,properties:{}});return{type:x,count:S,color:w.color,shape:w.shape,...w.symbol?{symbol:w.symbol}:{}}})}return{config:a,theme:r,symbols:p,colors:{...i,background:c},nodeStyle:y,linkStyle:m,legend:v,warnings:n,typeColor:d,settings:{...Ci.lod,...qt(a.lod)?a.lod:{},highlight:{...Ci.highlight,...qt(a.highlight)?a.highlight:{}}}}}var qt=e=>e&&typeof e=="object"&&!Array.isArray(e);function Li(e,t,n,a){return e==null?null:(qt(e)&&(e=e[t]??e.dark??e.light),BA(e)?e:(n?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function UA(e,t,n){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="str\
ing"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return t.push(`rule ${n}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,h=d(s),g=d(l);return(p,y)=>{let m=Number(p.properties?.[a]);if(!Number.isFinite(m)||r==="log"&&m<=0)return y;let v=g===h?0:Math.max(0,Math.min(1,(d(m)-h)/(g-h)));return c+v*(u-c)}}function pd(e,t,n){if(!qt(e))return t.push(`rule ${n}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"\
or":{if(!Array.isArray(i))return t.push(`rule ${n}: ${r} needs a list`),null;let o=i.map(s=>pd(s,t,n));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=pd(i,t,n);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!NA.has(o))return t.push(`rule ${n}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(
c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return t.push(`rule ${n}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var Ys=class{constructor(t,{onNodeAdded:n=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=t,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:n,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(t,n=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of t.items)a.kind==="node"&&this.#t(a,n.get(a.id));for(let a of t.items)a.kind==="link"&&this.#e(a);this.deltaSeq=t.deltaCursor||0}applyDelta(t){if(t.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(t.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let n=globalThis.performance?.now?.()??Date.now();for(let a of t.upserts||[])a.kind===
"node"&&this.#t(a);for(let a of t.upserts||[])a.kind==="link"&&this.#e(a);for(let a of t.removes||[])this.#n(a);return this.deltaSeq=t.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(t.upserts?.length||0)+(t.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-n,{ok:!0}}addItems(t){for(let n of t)n.kind==="node"&&this.#t(n);for(let n of t)n.kind==="link"&&this.#e(n)}#t(t,n){let a=this.graph,r=a.hasNode(t.id);if(this.items.set(t.id,t),r)a.mergeNodeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);else{let i=n||(typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null);a.addNode(t.id,{item:t,type:t.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(t);let o=this.pendingLinks.get(t.id);if(o){this.pendingLinks.
delete(t.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(t){let n=this.graph;if(this.items.set(t.id,t),n.hasEdge(t.id)){let[a,r]=n.extremities(t.id);if(a===t.fromId&&r===t.toId){n.mergeEdgeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);return}n.dropEdge(t.id)}if(n.hasNode(t.fromId)&&n.hasNode(t.toId))n.addDirectedEdgeWithKey(t.id,t.fromId,t.toId,{item:t,type:t.type}),this.hooks.onItemChanged(t,!0);else for(let a of[t.fromId,t.toId])n.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(t.id))}#n(t){let n=this.graph,a=this.items.get(t);if(this.items.delete(t),n.hasNode(t)){for(let r of n.edges(t)){let i=this.items.get(r);if(n.dropEdge(r),i){let o=i.fromId===t?i.toId:i.fromId;for(let s of[t,o])this.pendingLinks.
has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(t).add(r)}}n.dropNode(t),this.hooks.onNodeRemoved(t)}else n.hasEdge(t)&&n.dropEdge(t);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(t)}};function md(e,t){let n=new Set([t]),a=new Set;return e.hasNode(t)?(e.forEachEdge(t,(r,i,o,s)=>{a.add(r),n.add(o===t?s:o)}),{nodes:n,links:a}):{nodes:n,links:a}}var wM=He(bd(),1),kM=He(rl(),1);var Ov=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",_n=10;function ln(e="auto",t="force"){return Ov?t==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:t==="circular"?"slope":t==="hyperbolic"?"straight":"orthogonal"}function ll(e="auto",t="force"){if(t==="bundle")return!0;let n=ln(e,t);return n==="orthogonal"||n==="rounded"||t==="circular"||t==="hyperbolic"}function ol(e,t,n){let a=t.x-e.x,r=t.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*n,y:e.y+r/i*n}}function wr(e,t=0,n=null){if(n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.w)&&Number.isFinite(n.h))return n;let a=Math.max(0,t||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function La(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function An(e,t){let n=La(e),a=t.x-n.x,r=t.y-n.y;return Math.
abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:n.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:n.y,side:a>=0?"e":"w"}}function sl(e,t=_n){return e.side==="n"?{x:e.x,y:e.y-t}:e.side==="s"?{x:e.x,y:e.y+t}:e.side==="w"?{x:e.x-t,y:e.y}:{x:e.x+t,y:e.y}}function Xn(e){let t=[];for(let n of e){let a=t[t.length-1];if(a&&Math.hypot(a.x-n.x,a.y-n.y)<1e-6)continue;let r=t[t.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-n.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-n.y)<1e-6)){t[t.length-1]=n;continue}t.push(n)}return t}function Gv(e,t,n,a){return e.y+e.h+_n<=t.y?(e.y+e.h+t.y)/2:t.y+t.h+_n<=e.y?(t.y+t.h+e.y)/2:(n.y+a.y)/2}function Bv(e,t,n,a){return e.x+e.w+_n<=t.x?(e.x+e.w+t.x)/2:t.x+t.w+_n<=e.x?(t.x+t.w+e.x)/2:(n.x+a.x)/2}function xC(e,t,{sourceRadius:n=0,targetRadius:a=0,
layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=ol(e,t,n),l=ol(t,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",h=Math.abs(d?u:c),g=Math.min(h*o,h*.35);if(d){let y=u>=0?1:-1;return[s,{x:s.x,y:s.y+y*g},{x:l.x,y:l.y-y*g},l]}let p=c>=0?1:-1;return[s,{x:s.x+p*g,y:s.y},{x:l.x-p*g,y:l.y},l]}function SC(e,t,n){let a=La(e),r=La(t);if(n){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?t.y:t.y+t.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?t.x:t.x+t.w,y:r.y,side:i?"w":"e"}}}function wC(e,t,n={}){let a=wr(e,n.sourceRadius||0,n.sourceBox),r=wr(t,n.targetRadius||0,n.targetBox),i=n.orientation!=="left"&&n.orientation!=="right",{a:o,b:s}=SC(a,r,
i),l=sl(o),c=sl(s);if(i){let d=Gv(a,r,l,c);return Xn([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=Bv(a,r,l,c);return Xn([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function kC(e,t,n,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>$v(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(Nt(t),Nt(n)),l=Math.max(Nt(t),Nt(n)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(h=>({...h}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],y:u},!kd(d,a))return Xn(d)}return null}function TC(e,t=12){let n=e.x+e.w,a=e.y+e.h/2,r=Math.min(Math.max(6,e.h*.6),Math.max(0,e.h-2));return[{x:n,y:a-r/2,side:"e"},{x:n+t,y:a-r/2},{x:n+t,y:a+r/2},{x:n,
y:a+r/2,side:"e"}]}function EC(e,t,n={}){let a=wr(e,n.sourceRadius||0,n.sourceBox),r=wr(t,n.targetRadius||0,n.targetBox),i=!!(n.sourceBox&&n.targetBox&&n.sourceBox===n.targetBox),o=Math.abs((e.x??0)-(t.x??0))<1e-6&&Math.abs((e.y??0)-(t.y??0))<1e-6;if((i||o)&&a.w>0&&a.h>0)return TC(a);if(n.layoutKind==="hierarchy"||n.layoutKind==="force"){let g=Math.abs((e.y??0)-(t.y??0))<=Math.abs((e.x??0)-(t.x??0))*.2,p=wC(e,t,{...n,orientation:g?"right":n.orientation||"down"}),y=(n.obstacles||[]).filter(m=>m&&m!==n.sourceBox&&m!==n.targetBox);return!y.length||!kd(p,y)?p:Math.abs(Nt(a)-Nt(r))<=Math.max(a.h,r.h)*.75?_C(a,r,y)||p:kC(p,a,r,y)||p}let s=An(a,La(r)),l=An(r,La(a)),c=sl(s),u=sl(l),d=s.side==="n"||s.side==="s",h=l.side==="n"||l.side==="s";if(d&&h){let g=Gv(a,r,c,u);return Xn([s,c,{x:c.x,y:g},{x:u.
x,y:g},u,l])}if(!d&&!h){let g=Bv(a,r,c,u);return Xn([s,c,{x:g,y:c.y},{x:g,y:u.y},u,l])}return Xn(d?[s,c,{x:c.x,y:u.y},u,l]:[s,c,{x:u.x,y:c.y},u,l])}function Nt(e){return e.y+e.h/2}function zv(e){return e.x+e.w/2}function $v(e,t,n,a=3){let r=n.x-a,i=n.y-a,o=n.x+n.w+a,s=n.y+n.h+a;if(Math.abs(e.y-t.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,t.x);return Math.max(e.x,t.x)>r&&l<o}if(Math.abs(e.x-t.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,t.y);return Math.max(e.y,t.y)>i&&l<s}return!1}function kd(e,t){for(let n=1;n<e.length;n++)for(let a of t)if($v(e[n-1],e[n],a))return!0;return!1}function _C(e,t,n){let a=[e,t,...n.filter(c=>Math.abs(Nt(c)-Nt(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-_n-6,i+_n+6,r-_n-18,i+_n+18],s=null,l=1/0;for(let c of o){let u={x:zv(e),y:c<Nt(e)?e.y:e.y+e.h,side:c<Nt(e)?"n":"s"},d={x:zv(t),y:c<Nt(t)?t.y:t.y+t.h,side:c<Nt(t)?"n":"s"},h=Xn([u,{x:u.x,y:c},{x:d.x,y:c},d]),g=n.filter(p=>kd(h,[p])).length;if(g<l&&(l=g,s=h),!g)return h}return s}function il(e,t,n){let a=(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y);return Math.abs(a)<1e-6?0:a>0?1:2}function Td(e,t,n,a){let r=il(e,t,n),i=il(e,t,a),o=il(n,a,e),s=il(n,a,t);if(!(r!==i&&o!==s))return null;let l=(e.x-t.x)*(n.y-a.y)-(e.y-t.y)*(n.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-n.x)*(n.y-a.y)-(e.y-n.y)*(n.x-a.x))/l,u=((e.x-n.x)*(e.y-t.y)-(e.y-n.y)*(e.x-t.x))/l,d={x:e.x+c*(t.x-e.x),y:e.y+c*(t.y-e.y)},h=3;return Math.hypot(d.x-e.x,d.y-e.y)<h||Math.hypot(d.x-t.x,d.y-t.y)<h||Math.hypot(d.x-n.x,d.y-n.y)<h||Math.hypot(d.x-a.x,d.y-a.y)<h?null:d}function AC(e,t,n,a){let r=Math.abs(e.y-t.y)<.8&&Math.abs(n.y-a.y)<.8&&Math.abs(e.y-n.y)<.8,i=Math.abs(e.x-t.x)<.8&&Math.abs(n.x-a.x)<.8&&Math.abs(e.x-n.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,t.x),Math.max(n.x,a.x))-Math.max(Math.min(e.x,t.x),Math.min(n.x,a.x))):Math.max(0,Math.min(Math.max(e.y,t.y),Math.max(n.y,a.y))-Math.
max(Math.min(e.y,t.y),Math.min(n.y,a.y)))}function CC(e,t){return e.source===t.source||e.source===t.target||e.target===t.source||e.target===t.target}function Ed(e=[]){let t=0,n=0,a=0,r=0;for(let i=0;i<e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],h=s[c],g=l[u-1],p=l[u];if(AC(d,h,g,p)>6){CC(e[i],e[o])?r++:a++;continue}if(!Td(d,h,g,p))continue;t++;let v=Math.abs(Math.atan2(h.y-d.y,h.x-d.x)-Math.atan2(p.y-g.y,p.x-g.x))*180/Math.PI;Math.min(v%180,180-v%180)<75&&n++}}return{crossings:t,shallow:n,overlaps:a,sharedBuses:r}}function Uv(e=[],t=7){let n=e.map(()=>[]);if(!Ov)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=Td(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let h=u?i:o,g=u?s:l,p=u?a:r,y=h[g-1],m=h[g],v=Math.min(Math.abs(c.x-y.x),Math.abs(m.x-c.x)),b=Math.max(2.5,Math.min(t,v-.75));v<3||n[p].push({seg:g,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:n[r],hops:n[r].length}))}function Wv(e=[]){return e.reduce((t,n)=>t+(n.jumps?.length||n.hops||0),0)}function MC(e=[]){let t=[];for(let n=0;n<e.length;n++)for(let a=n+1;a<e.length;a++){let r=e[n].points||[],i=e[a].points||
[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=Td(r[o-1],r[o],i[s-1],i[s]);l&&t.push(l)}}return t}function Hv(e=[],t=12){return MC(e).map(n=>({x:n.x-t,y:n.y-t,w:t*2,h:t*2}))}function Cn(e,t,n={}){let a=ln(n.routing,n.layoutKind);if(a==="orthogonal"||a==="rounded")return EC(e,t,n);if(a==="straight"){let r=ol(e,t,n.sourceRadius||0),i=ol(t,e,n.targetRadius||0);return[r,i]}return n.layoutKind==="circular"&&a==="slope"?LC(e,t,n):xC(e,t,n)}function LC(e,t,n={}){let a=wr(e,n.sourceRadius||0,n.sourceBox),r=wr(t,n.targetRadius||0,n.targetBox),i=An(a,La(r)),o=An(r,La(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,h=Math.min(90,d*.38),g={x:s-u/d*h,y:l+c/d*h},p={x:s+u/d*h,y:l-c/d*h},y=n.center||{x:(e.x+t.x)/2,y:(e.y+t.y)/2},m=Math.hypot(g.x-y.x,g.y-y.y)>=Math.
hypot(p.x-y.x,p.y-y.y)?g:p;return[i,m,o]}function jv(e,t,n="down"){let a=ln(e,t),r=n!=="left"&&n!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&t==="hierarchy"?r?"slopeDown":"slopeSide":null}var RC=["right","above","below","left"],qv=["above2","below2"];var Vv=[.5,.38,.62,.26,.74,.18,.82,.12,.88],Kv=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],Jv=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Ra(e,t){return Math.max(t,String(e||"").length*t*.72)}function DC(e,t,n=2){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function Qv(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function Xv(e){return e+2+4}function _d(e,t=e.fontSize||13,n=e.labelPosition||"right"){let a=Ra(e.label,t),r=t+2,i=e.r||6,o=3;if(n==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(n==="above"||n==="above2"){let s=e.y-i-o-r-(n==="above2"?Xv(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(n==="below"||n==="below2"){let s=e.y+i+o+(n==="below2"?Xv(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return n==="over"?mt(e,t):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function ul(e){return String(e.name||e.label||"")}function dl(e){return e.type?String(e.type):""}function Ad(e,t=e.fontSize||13){let n=dl(e);if(!n)return!1;let a=Ra(ul(e),t);return Ra(n,Math.max(11,t-1))<=Math.max(a,52)}function mt(e,t=e.fontSize||13){let n=ul(e),a=dl(e),r=Math.max(11,t-1),i=Ad(
e,t),o=Math.max(34,Ra(n,t),i?Ra(a,r):0)+12,s=i?t+r+12:Math.max(24,t+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function IC(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]}function PC(e,t){let n=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);n.push(s),a+=s}let r=Math.max(0,Math.min(1,t))*(a||1);for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1){let s=e[o],l=e[o+1],c=n[o]?r/n[o]:0,u=l.x-s.x,d=l.y-s.y,h=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/h,ty:d/h}}r-=n[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function eb(e,t=e.fontSize||11,n=null){let a=Ra(e.label,t),r=t+2,i=n?n.x:(e.x1+e.x2)/2,o=n?n.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function NC(e){let t=[];for(let n=1;n<e.length;n++){
let a=e[n-1],r=e[n],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||t.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return t}function Yv(e,t,n,a,r,i){return{x:e.x+t*a-r/2,y:e.y+n*a-i/2,w:r,h:i}}function FC(e,t=e.fontSize||11){let n=Ra(e.label,t),a=t+2,r=IC(e),i=[],o=NC(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,h=c/u,g=-h,p=d;for(let y of Vv){let m={x:s.a.x+l*y,y:s.a.y+c*y};for(let v of Kv)i.push(Yv(m,g,p,v,n,a))}}if(!i.length)for(let s of Vv){let l=PC(r,s),c=-l.ty,u=l.tx;for(let d of Kv)i.push(Yv(l,c,u,d,n,a))}return i}function Pi(e,{wrong:t=Jv}={}){return t?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function cl(e,t,n){for(let a of t)if(DC(e,a,n))return!0;return!1}function Zv(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...qv]:[...RC,...qv]}function zC(e,t){if(t)return{...mt(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let n=e.r||6;return{x:e.x-n,y:e.y-n,w:n*2,h:n*2,owner:e.id}}function tb({nodes:e=[],edges:t=[],minFont:n=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=Jv}={}){if(l)return OC({nodes:e,edges:t,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let m of e)d.push(zC(m,o));for(let m of s)m&&Number.isFinite(m.x)&&d.push(m);let h=new Map,g=new Map,p=[...e].sort((m,v)=>(v.priority||0)-(m.priority||0)||String(m.id).localeCompare(String(v.id)));for(let m of p){let v=Math.max(n,
Number(m.fontSize)||13),b=c.has(m.id);if(o){let k=mt(m,v),E=!!(m.label||m.name);h.set(m.id,{show:E,fontSize:v,box:k,position:"over",block:k});continue}let x=d.filter(k=>k.owner!==m.id),S=null;for(let k of Zv(m)){let E=_d(m,v,k);if(!cl(E,x,a)){S={position:k,box:E};break}}if(!S){let k=Zv(m)[0]||"right";S={position:k,box:_d(m,v,k)}}let w=!!m.label&&(b||!cl(S.box,x,a));h.set(m.id,{show:w,fontSize:v,box:S.box,position:S.position}),w&&d.push(S.box)}if(o)for(let m of h.values())m.show&&d.push(m.box);let y=[...t].sort((m,v)=>String(m.label||"").length-String(v.label||"").length||Math.hypot(v.x2-v.x1,v.y2-v.y1)-Math.hypot(m.x2-m.x1,m.y2-m.y1)||String(m.id).localeCompare(String(v.id)));for(let m of y){let v=Math.max(n,Number(m.fontSize)||11),b=Pi(m),x=u.has(m.id),S=FC(m,v),w=S[0]||eb(m,v),k=!1;for(let T of S)
if(!cl(T,d,a)){w=T,k=!0;break}let E=!cl(w,s,a),A=!!m.label&&E&&(x||k);g.set(m.id,{show:A,fontSize:v,box:w,angle:b}),A&&d.push(w)}return{nodes:h,edges:g}}function OC({nodes:e=[],edges:t=[],blocks:n=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=n?mt(i,5):_d(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:n?"over":"right"})}for(let i of t)r.set(i.id,{show:!1,fontSize:5,box:eb(i,5),angle:Pi(i,{wrong:!0})});return{nodes:a,edges:r}}var nb=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",GC=.999;function BC(e){return{x:e.x,y:-e.y}}function $C(e,t){return{x:e.x*t.x-e.y*t.y,y:e.x*t.y+e.y*t.x}}function UC(e,t){let n=t.x*t.x+t.y*t.y;return n>1e-18?{x:(e.x*t.x+e.y*t.y)/n,y:(e.y*t.x-e.x*t.y)/n}:{x:0,y:0}}function Ni(e,t=GC){let n=Math.hypot(e.x,e.y);if(!(n>=t))return{x:e.x,y:e.y};let a=t/(n||1);return{x:e.x*a,y:e.y*a}}function Cd(e,t){let n={x:e.x-t.x,y:e.y-t.y},a=$C(BC(t),e);return UC(n,{x:1-a.x,y:-a.y})}function WC(e,t,n){let a=Ni(t),r=Ni(n),i=Cd(e,a);return Ni(Cd(i,{x:-r.x,y:-r.y}))}function ab(e){let t=new Map;for(let[n,a]of e)t.set(n,{x:a.x,y:a.y});return t}function rb(e,t,{wrong:n=nb}={}){let a=e.get(t),r=ab(e);if(!a)return r;if(n){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,Ni(Cd(o,a)));return r}function ib(e,t,n,{wrong:a=nb}={}){let r=e.get(t),i=ab(e);if(!r)return i;let o=Ni(n);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,WC(l,r,o));return i}var HC=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";function jC(e=42){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function qC(e,t){let n=e.map(i=>i.id).sort(),a=new Map(n.map((i,o)=>[i,o])),r=n.map((i,o)=>new Set([o]));for(let i of t){let o=a.get(i.source),s=a.get(i.target);o==null||s==null||o===s||(r[o].add(s),r[s].add(o))}return{ids:n,sets:r}}function VC(e,t){let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let o of a)r.has(o)&&n++;let i=e.size+t.size-n;return i?1-n/i:0}function cb(e,t){let n=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a];return n}function ob(e){return Math.sqrt(cb(e,e))||1}function sb(e,t){let n=t.length,a=new Float64Array(n);for(let r=0;r<n;r++){let i=0,o=e[r];for(let s=0;s<
n;s++)i+=o[s]*t[s];a[r]=i}return a}function lb(e,t,n=80){let a=t.length,r=Float64Array.from(t),i=ob(r);for(let s=0;s<a;s++)r[s]/=i;for(let s=0;s<n;s++){let l=sb(e,r);i=ob(l);for(let c=0;c<a;c++)r[c]=l[c]/i}let o=sb(e,r);return{vector:r,value:cb(r,o)}}function KC(e,t){let n=e.length;if(n===0)return[];if(n===1)return[{x:0,y:0}];let a=Array.from({length:n},(b,x)=>Float64Array.from(e[x],S=>S*S)),r=new Float64Array(n),i=0;for(let b=0;b<n;b++){let x=0;for(let S=0;S<n;S++)x+=a[b][S];r[b]=x/n,i+=x}i/=n*n;let o=Array.from({length:n},(b,x)=>{let S=new Float64Array(n);for(let w=0;w<n;w++)S[w]=-.5*(a[x][w]-r[x]-r[w]+i);return S}),s=jC(t),l=()=>Float64Array.from({length:n},()=>s()-.5),c=lb(o,l()),u=Math.max(0,c.value);for(let b=0;b<n;b++)for(let x=0;x<n;x++)o[b][x]-=u*c.vector[b]*c.vector[x];let d=lb(o,
l()),h=Math.max(0,d.value),g=Math.sqrt(u),p=Math.sqrt(h),y=[];for(let b=0;b<n;b++)y.push({x:c.vector[b]*g,y:d.vector[b]*p});let m=y.findIndex(b=>Math.abs(b.x)>1e-12);if(m>=0&&y[m].x<0)for(let b of y)b.x=-b.x;let v=y.findIndex(b=>Math.abs(b.y)>1e-12);if(v>=0&&y[v].y<0)for(let b of y)b.y=-b.y;return y}function Md(e=[],t=[],{seed:n=1234,wrong:a=HC}={}){let r=new Map;if(!e.length)return r;let{ids:i,sets:o}=qC(e,t);if(a)return i.forEach(u=>{let d=2166136261;for(let h=0;h<u.length;h++)d^=u.charCodeAt(h),d=Math.imul(d,16777619);r.set(u,{x:(d>>>0)%1e3,y:(d>>>8)%1e3})}),r;let s=i.length,l=Array.from({length:s},()=>new Float64Array(s));for(let u=0;u<s;u++)for(let d=u+1;d<s;d++){let h=VC(o[u],o[d]);l[u][d]=h,l[d][u]=h}let c=KC(l,n);return i.forEach((u,d)=>r.set(u,c[d])),r}function XC(e){let t=mt({x:0,
y:0,label:e.label||e.id,name:e.label||e.id,type:e.type||"",fontSize:13},13);return{w:t.w,h:t.h}}function Ld(e,t,n=new Set){let a=new Map(t.map(u=>[u.id,u])),r=new Map(t.map(u=>[u.id,XC(u)])),i=8,o=t.map(u=>u.id).filter(u=>e.has(u)&&!n.has(u)).sort((u,d)=>{let h=e.get(u),g=e.get(d);return h.y-g.y||h.x-g.x||u.localeCompare(d)}),s=[],l=(u,d)=>u.x<d.x+d.w+i&&u.x+u.w+i>d.x&&u.y<d.y+d.h+i&&u.y+u.h+i>d.y,c=(u,d)=>{let h=r.get(u);return{x:d.x-h.w/2,y:d.y-h.h/2,w:h.w,h:h.h}};for(let u of t.map(d=>d.id).sort())!n.has(u)||!e.has(u)||s.push(c(u,e.get(u)));for(let u of o){let d=e.get(u),h={x:d.x,y:d.y},g=h;if(s.some(p=>l(c(u,h),p))){let p=!1;for(let y=1;y<=80&&!p;y++){let m=y*14,v=Math.max(8,y*6);for(let b=0;b<v;b++){let x=2*Math.PI*b/v,S={x:h.x+Math.cos(x)*m,y:h.y+Math.sin(x)*m};if(!s.some(w=>l(c(u,S),
w))){g=S,p=!0;break}}}}e.set(u,g),s.push(c(u,g))}return e}function Rd(e,t=180){let n=[...e.keys()];if(n.length<2)return e;let a=[];for(let l=0;l<n.length;l++){let c=e.get(n[l]),u=1/0;for(let d=0;d<n.length;d++){if(l===d)continue;let h=e.get(n[d]);u=Math.min(u,Math.hypot(c.x-h.x,c.y-h.y))}u>1e-6&&a.push(u)}a.sort((l,c)=>l-c);let r=a.length?a[Math.floor(a.length*.5)]:0,i=0;for(let l of n){let c=e.get(l);i=Math.max(i,Math.hypot(c.x,c.y))}let o=r>1e-6?t/r:i>1e-9?t*Math.sqrt(n.length)/i:1,s=new Map;for(let[l,c]of e)s.set(l,{x:c.x*o,y:c.y*o});return s}var hl=typeof process<"u"&&process.env?.CONTAINER_NODES_IMPL==="wrong",YC=["parent","parentId","parent_id","groupId","group"],ZC={IN_CATEGORY:"target",IN:"target",PLACED:"source",has_subsidiary:"source",owns:"source",has_branch:"source",branch_of:"target"},Pd="cg:",Dd=[{stroke:"#2F5F8A",fill:"rgba(47,95,138,0.12)",dash:[],width:2.4,pad:20,header:18},{stroke:"#2A7A68",fill:"rgba(42,122,104,0.14)",dash:[8,4],width:1.9,pad:16,header:16},{stroke:"#8A5A2B",fill:"rgba(138,90,43,0.14)",dash:[3,3],width:1.6,pad:13,header:16},{stroke:"#6B4C9A",fill:"rgba(107,76,154,0.14)",dash:[2,3],width:1.4,pad:11,header:15}];function fl(e){return String(e||"").startsWith(Pd)}function JC(e){return`${Pd}continent:${e}`}function Nd(e){return e?.properties||e?.props||{}}function QC(e){return e?.type||""}function eM(e){return e?.label||Nd(e).name||e?.id||""}function ub(e){return{source:e.source??e.s??e.fromId??e.from,target:e.target??e.t??e.toId??e.to,type:e.type||""}}function tM(e,t){return t?t instanceof Set?t:new Set(t):new Set(e.map(n=>n.id))}function nM(e){let t=Nd(e);for(let n of YC){let a=t[n]??e[n];if(!(a==null||a===""))return String(a)}return null}function aM(e,t,n){let a=n,r=new Set;for(;a;){if(a===t||r.has(a))return!0;r.add(a),a=e.get(a)}return!1}function Fi(e,t,n,a){!t||!n||t===n||a.has(t)&&(e.has(t)||aM(e,t,n)||e.set(t,n))}function Fd(e=[],t=[],{allowedIds:n=null,wrong:a=hl}={}){let r=tM(e,n),i=e.filter(
c=>r.has(c.id)&&!c.supernode),o=new Map(i.map(c=>[c.id,c])),s=new Map,l=new Map;if(a){for(let c of t){let{source:u,target:d}=ub(c);!r.has(u)||!r.has(d)||Fi(s,d,u,r)}return db(i,s,l,o)}for(let c of i){let u=nM(c);if(!u)continue;if(o.has(u)){Fi(s,c.id,u,r);continue}if(e.some(h=>h.id===u))continue;let d=fl(u)?u:`${Pd}${u}`;l.set(d,{id:d,label:u.replace(/^cg:/,"").replace(/^continent:/,""),virtual:!0}),Fi(s,c.id,d,new Set([...r,d]))}for(let c of t){let{source:u,target:d,type:h}=ub(c),g=ZC[h];if(!g||!r.has(u)||!r.has(d))continue;Fi(s,g==="source"?d:u,g==="source"?u:d,r)}for(let c of i){if(s.has(c.id)||QC(c)!=="Country")continue;let u=Nd(c).continent;if(!u)continue;let d=JC(String(u));l.set(d,{id:d,label:String(u),virtual:!0}),Fi(s,c.id,d,new Set([...r,d]))}return db(i,s,l,o)}function db(e,t,n,a){
let r=new Map,i=(c,u)=>{r.has(c)||r.set(c,[]),r.get(c).push(u)};for(let[c,u]of t)i(u,c);for(let c of r.values())c.sort();let o=[],s=new Set([...r.keys()]);for(let c of s){let u=a.get(c),d=n.get(c);o.push({id:c,label:d?.label||eM(u)||c,virtual:!!d?.virtual,children:[...r.get(c)||[]]})}o.sort((c,u)=>c.id.localeCompare(u.id));let l=c=>{let u=0,d=t.get(c),h=new Set;for(;d&&!h.has(d);)h.add(d),u+=1,d=t.get(d);return u};for(let c of o)c.depth=l(c.id);return{parentOf:Object.fromEntries(t),childrenOf:Object.fromEntries([...r.entries()].map(([c,u])=>[c,u])),containers:o,groups:[...n.values()],nodes:e}}function kr(e,t){let n=[],a=r=>{for(let i of e?.childrenOf?.[r]||[])n.push(i),a(i)};return a(t),n}function zd(e,t){let n=[],a=e?.parentOf?.[t],r=new Set;for(;a&&!r.has(a);)r.add(a),n.push(a),a=e.parentOf[a];
return n}function hb(e,{wrong:t=hl}={}){return t?{...Dd[0],dash:[],pad:4,header:0}:Dd[Math.max(0,Math.min(Dd.length-1,e|0))]}function Id(e){if(!e)return null;if(Number.isFinite(e.x)&&Number.isFinite(e.w))return{x:e.x,y:e.y,w:e.w,h:e.h};if(Number.isFinite(e.x)&&Number.isFinite(e.y)){let t=e.w||e.width||24,n=e.h||e.height||16;return{x:e.x-t/2,y:e.y-n/2,w:t,h:n}}return null}function rM(e){let t=e.filter(Boolean);if(!t.length)return null;let n=Math.min(...t.map(o=>o.x)),a=Math.min(...t.map(o=>o.y)),r=Math.max(...t.map(o=>o.x+o.w)),i=Math.max(...t.map(o=>o.y+o.h));return{x:n,y:a,w:r-n,h:i-a}}function iM(e,t,n){return{x:e.x-t,y:e.y-t-n,w:e.w+t*2,h:e.h+t*2+n}}function Od(e,t={},{collapsed:n=new Set,wrong:a=hl}={}){let r=n instanceof Set?n:new Set(n||[]),i=[],o=new Map,s=u=>t[u]||t.get?.(u)||null,l=(u,d)=>{
if(o.has(u)||d.has(u))return o.get(u)||null;d.add(u);let h=e.containers.find(E=>E.id===u);if(!h)return null;let g=a?0:h.depth||0,p=hb(g,{wrong:a}),y=r.has(u),m=[],v=Id(s(u));v&&m.push(v);let b=e.childrenOf[u]||[],x=[];if(!y&&!a)for(let E of b){if((e.childrenOf[E]||[]).length){let T=l(E,d);T&&(x.push(T),m.push(T))}let A=Id(s(E));A&&m.push(A);for(let T of kr(e,E)){let C=Id(s(T));C&&m.push(C)}}else if(!y&&a)for(let E of b)(e.childrenOf[E]||[]).length&&l(E,d);let S=rM(m)||v;if(!S)return d.delete(u),null;let w=iM(S,p.pad,p.header),k={id:u,label:h.label,depth:g,collapsed:y,virtual:!!h.virtual,childCount:b.length,nestedIds:x.map(E=>E.id),...w,style:p};return o.set(u,k),i.push(k),d.delete(u),k},c=e.containers.filter(u=>!e.parentOf[u.id]);for(let u of c)l(u.id,new Set);for(let u of e.containers)l(u.
id,new Set);return i.sort((u,d)=>u.depth-d.depth||u.id.localeCompare(d.id)),i}function fb(e,t){return!!t&&e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h}function gb(e,t=new Set){let n=t instanceof Set?t:new Set(t||[]),a=new Set;for(let r of n)for(let i of kr(e,r))a.add(i);return a}function oM(e,t){if(!e)return null;let n=e instanceof Map?e.get(t):e[t];if(!n)return null;let a=Array.isArray(n)?Number(n[0]):Number(n.x),r=Array.isArray(n)?Number(n[1]):Number(n.y);return Number.isFinite(a)&&Number.isFinite(r)?{x:a,y:r}:null}function pb(e,t,n,a,r,{wrong:i=hl}={}){let o={},s=e instanceof Map?e.entries():Object.entries(e||{});for(let[c,u]of s){let d=oM({[c]:u},c);d&&(o[c]=d)}let l=i?[n]:[n,...kr(t,n)];for(let c of l)o[c]&&(o[c]={x:o[c].x+a,y:o[c].y+r});return o}var sM=typeof process<"u"&&process.env?.CONTAINER_ROUTING_IMPL==="wrong",oe=1e-6,lM=9,Tr=5,Ud=10,Wd=6,mb=28,gl=72,yb=96,cM=9e4,Yn=e=>!!e&&[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0,Re=e=>e.x+e.w,De=e=>e.y+e.h,vl=e=>e.x+e.w/2,bl=e=>e.y+e.h/2,zi=(e,t,n)=>n<t?(t+n)/2:Math.min(n,Math.max(t,e));function Er(e,t){return{x:e.x-t,y:e.y-t,w:e.w+t*2,h:e.h+t*2}}function pl(e){return e==="n"?{x:0,y:-1}:e==="s"?{x:0,y:1}:e==="w"?{x:-1,y:0}:{x:1,y:0}}function uM(e,t){return e.x>t.x+oe&&e.x<Re(t)-oe&&e.y>t.y+oe&&e.y<De(t)-oe}function dM(e,t,n){if(!e||!t||!Yn(n))return!1;let a=n.x,r=Re(n),i=n.y,o=De(n);if(Math.abs(e.y-t.y)<oe){if(!(e.y>i+oe&&e.y<o-oe))return!1;let s=Math.min(e.x,t.x);return Math.max(e.x,t.x)>a+oe&&s<r-oe}if(Math.abs(e.x-t.x)<oe){if(!(e.x>a+oe&&e.x<r-oe))return!1;let s=Math.min(
e.y,t.y);return Math.max(e.y,t.y)>i+oe&&s<o-oe}return!1}function xl(e,t){for(let n=1;n<e.length;n++)for(let a of t)if(dM(e[n-1],e[n],a))return!0;return!1}function vb(e,t){let n=t.x-vl(e),a=t.y-bl(e);return Math.abs(a)*Math.max(e.w,1)>=Math.abs(n)*Math.max(e.h,1)?a>=0?"s":"n":n>=0?"e":"w"}function hM(e){return{x:Math.min(14,e.w/4),y:Math.min(24,e.h/4)}}function Eb(e){return{x:Math.min(4,e.w/4),y:Math.min(3,e.h/4)}}function bb(e,t,n=.5){if(!Yn(e)||!t)return null;let a=t.x>=e.x-n&&t.x<=Re(e)+n,r=t.y>=e.y-n&&t.y<=De(e)+n;if(!a||!r)return null;let i=[["n",Math.abs(t.y-e.y)],["s",Math.abs(t.y-De(e))],["w",Math.abs(t.x-e.x)],["e",Math.abs(t.x-Re(e))]].sort((o,s)=>o[1]-s[1]);return i[0][1]<=n?i[0][0]:null}function Gd(e,t,n){let a=Math.min(14,e.w/4),r=Math.min(24,e.h/4);return t==="n"||t==="s"?{x:zi(
n.x,e.x+a,Re(e)-a),y:t==="n"?e.y:De(e),side:t}:{x:t==="w"?e.x:Re(e),y:zi(n.y,e.y+r,De(e)-r),side:t}}function _b(e,t,n,a){let r=e.length;if(!r)return[];if(r===1)return[zi(e[0],n,a)];let i=Math.max(0,a-n),o=t;if((r-1)*o>i&&(o=i/(r-1)),!(o>0))return e.map(()=>zi(e[0],n,a));let s=e.map((p,y)=>p-y*o),l=[],c=[];for(let p=0;p<r;p++){let y=s[p],m=1;for(;l.length&&l[l.length-1]>y/m;){let v=c.pop(),b=l.pop();y+=b*v,m+=v}l.push(y/m),c.push(m)}let u=[];for(let p=0;p<l.length;p++)for(let y=0;y<c[p];y++)u.push(l[p]);for(let p=0;p<r;p++)u[p]+=p*o;let d=u[0],h=u[r-1],g=0;return d<n?g=n-d:h>a&&(g=a-h),u.map(p=>zi(p+g,n,a))}function Ab(e=[],t=[],n=Ud){let a=new Map((t instanceof Map?[...t.values()]:t).filter(Yn).map(o=>[o.id,o])),r=new Map;e.forEach((o,s)=>{if(!(!o||o.direct||!Array.isArray(o.ports)))for(let l of o.
ports){let c=a.get(l.id);if(!c||!["n","s","e","w"].includes(l.side))continue;let u={pi:s,id:l.id,side:l.side,x:l.x,y:l.y};if(u.desired=l.side==="n"||l.side==="s"?l.x:l.y,!Number.isFinite(u.desired))continue;let d=`${l.id}\0${l.side}`;r.has(d)||r.set(d,{box:c,side:l.side,items:[]}),r.get(d).items.push(u)}});let i=e.map(()=>new Map);for(let o of r.values()){let{box:s,side:l,items:c}=o;if(c.length<2)continue;let u=l==="n"||l==="s";c.sort((y,m)=>y.desired-m.desired||y.pi-m.pi||(u?y.y-m.y:y.x-m.x));let d=hM(s),h=u?s.x+d.x:s.y+d.y,g=u?Re(s)-d.x:De(s)-d.y,p=_b(c.map(y=>y.desired),n,h,g);c.forEach((y,m)=>{let v=p[m];if(Math.abs(v-y.desired)<.01)return;let b=i[y.pi].get(y.id)||{x:y.x,y:y.y,side:l};u?b.x=v:b.y=v,i[y.pi].set(y.id,b)})}return i}function Cb(e=[],t=[],n=Wd){let a=new Map;e.forEach((i,o)=>{
if(!i||!i.nodePorts)return;let s=t[o]?.options||{};for(let l of["source","target"]){let c=i.nodePorts[l],u=l==="source"?s.sourceId:s.targetId,d=l==="source"?s.sourceBox:s.targetBox;if(u==null||!Yn(d)||!c||!["n","s","e","w"].includes(c.side))continue;let h={pi:o,end:l,side:c.side,x:c.x,y:c.y,box:d};if(h.desired=c.side==="n"||c.side==="s"?c.x:c.y,!Number.isFinite(h.desired))continue;let g=`${u}\0${c.side}`;a.has(g)||a.set(g,[]),a.get(g).push(h)}});let r=e.map(()=>({source:null,target:null}));for(let i of a.values()){if(i.length<2)continue;let o=i[0].box,s=i[0].side,l=s==="n"||s==="s";i.sort((g,p)=>g.desired-p.desired||g.pi-p.pi||(l?g.y-p.y:g.x-p.x)||(g.end<p.end?-1:1));let c=Eb(o),u=l?o.x+c.x:o.y+c.y,d=l?Re(o)-c.x:De(o)-c.y,h=_b(i.map(g=>g.desired),n,u,d);i.forEach((g,p)=>{let y=h[p];if(Math.
abs(y-g.desired)<.01)return;let m=r[g.pi][g.end]||{x:g.x,y:g.y,side:g.side};l?m.x=y:m.y=y,m.side=g.side,r[g.pi][g.end]=m})}return r}function Bd(e){let t=[];for(let n of e){let a=t[t.length-1];a&&Math.abs(a.x-n.x)<1e-6&&Math.abs(a.y-n.y)<1e-6||t.push({x:n.x,y:n.y})}return t}function fM(e,t){let n=i=>`${i.x.toFixed(3)},${i.y.toFixed(3)}`,a=Bd(e),r=!0;for(;r;){r=!1;let i=[];for(let o=0;o<a.length;o++){let s=a[o];if(o>0&&o<a.length-1&&!t.has(n(s))){let l=i[i.length-1],c=a[o+1],u=l&&Math.abs(l.y-s.y)<1e-6&&Math.abs(s.y-c.y)<1e-6,d=l&&Math.abs(l.x-s.x)<1e-6&&Math.abs(s.x-c.x)<1e-6;if(u||d){r=!0;continue}}i.push(s)}i.length!==a.length&&(a=i)}return a}function gM(e){let t=[];for(let n of e)for(t.push(n);t.length>=3;){let a=t[t.length-3],r=t[t.length-2],i=t[t.length-1];if(!(Math.abs(a.x-r.x)<1e-6&&
Math.abs(r.x-i.x)<1e-6||Math.abs(a.y-r.y)<1e-6&&Math.abs(r.y-i.y)<1e-6))break;t.splice(t.length-2,1)}return t}var $d=class{constructor(){this.score=[],this.value=[]}get size(){return this.score.length}push(t,n){let a=this.score,r=this.value,i=a.length;for(a.push(t),r.push(n);i>0;){let o=i-1>>1;if(a[o]<t||a[o]===t&&r[o]<=n)break;a[i]=a[o],r[i]=r[o],i=o}a[i]=t,r[i]=n}pop(){let t=this.score,n=this.value,a=t[0],r=n[0],i=t.pop(),o=n.pop();if(t.length){let s=0,l=t.length;for(;;){let c=s*2+1;if(c>=l||(c+1<l&&(t[c+1]<t[c]||t[c+1]===t[c]&&n[c+1]<n[c])&&c++,i<t[c]||i===t[c]&&o<=n[c]))break;t[s]=t[c],n[s]=n[c],s=c}t[s]=i,n[s]=o}return[a,r]}};function xb(e){let t=e.slice().sort((a,r)=>a-r),n=[];for(let a of t)(!n.length||a-n[n.length-1]>1e-4)&&n.push(a);return n}function ml(e,t){let n=0,a=e.length-1;for(;n<
a;){let r=n+a>>1;e[r]<t?n=r+1:a=r}return n>0&&Math.abs(e[n-1]-t)<Math.abs(e[n]-t)?n-1:n}function pM(e,t,n,a){let r=Math.min(e,t),i=Math.max(e,t);for(let o of a)if(n>o.y+oe&&n<De(o)-oe&&i>o.x+oe&&r<Re(o)-oe)return!0;return!1}function mM(e,t,n,a){let r=Math.min(e,t),i=Math.max(e,t);for(let o of a)if(n>o.x+oe&&n<Re(o)-oe&&i>o.y+oe&&r<De(o)-oe)return!0;return!1}function yM(e,t,n,a=null){if(Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6)return[{x:e.x,y:e.y}];let r=a?a.x+1:-1/0,i=a?Re(a)-1:1/0,o=a?a.y+1:-1/0,s=a?De(a)-1:1/0;if(a&&(e.x<r||e.x>i||e.y<o||e.y>s||t.x<r||t.x>i||t.y<o||t.y>s))return null;let l=L=>Math.min(i,Math.max(r,L)),c=L=>Math.min(s,Math.max(o,L)),u=[e.x,t.x],d=[e.y,t.y];for(let L of n)u.push(l(L.x),l(Re(L))),d.push(c(L.y),c(De(L)));let h=xb(u),g=xb(d),p=h.length,y=g.length;if(p*y>cM)return null;let m=ml(h,e.x),v=ml(g,e.y),b=ml(h,t.x),x=ml(g,t.y),S=p*y*3,w=new Float64Array(
S).fill(1/0),k=new Int32Array(S).fill(-1),E=new $d,A=(v*p+m)*3;w[A]=0,E.push(Math.abs(h[m]-t.x)+Math.abs(g[v]-t.y),A);let T=-1;for(;E.size;){let[L,R]=E.pop(),I=R%3,F=(R-I)/3,O=F%p,G=(F-O)/p,B=w[R];if(L>B+Math.abs(h[O]-t.x)+Math.abs(g[G]-t.y)+1e-9)continue;if(O===b&&G===x){T=R;break}let U=h[O],X=g[G];for(let K of[-1,1]){let Z=O+K;if(Z<0||Z>=p||pM(U,h[Z],X,n))continue;let J=I===2?B+Math.abs(h[Z]-U)+mb:B+Math.abs(h[Z]-U),ee=(G*p+Z)*3+1;J<w[ee]-1e-9&&(w[ee]=J,k[ee]=R,E.push(J+Math.abs(h[Z]-t.x)+Math.abs(X-t.y),ee))}for(let K of[-1,1]){let Z=G+K;if(Z<0||Z>=y||mM(X,g[Z],U,n))continue;let J=I===1?B+Math.abs(g[Z]-X)+mb:B+Math.abs(g[Z]-X),ee=(Z*p+O)*3+2;J<w[ee]-1e-9&&(w[ee]=J,k[ee]=R,E.push(J+Math.abs(U-t.x)+Math.abs(g[Z]-t.y),ee))}}if(T<0)return null;let C=[],M=T,_=0;for(;M>=0&&_++<S;){let L=M%3,R=(M-
L)/3,I=R%p,F=(R-I)/p;if(C.push({x:h[I],y:g[F]}),M===A)break;M=k[M]}return C.reverse(),gM(C)}function yl(e,t){return t.some(n=>uM(e,n))}function vM(e,t,n,a=null){let r={x:Math.min(e.x,t.x)-gl,y:Math.min(e.y,t.y)-gl,x2:Math.max(e.x,t.x)+gl,y2:Math.max(e.y,t.y)+gl},i=n.filter(l=>l.x<r.x2&&Re(l)>r.x&&l.y<r.y2&&De(l)>r.y);if(i.length>yb)return null;let o=yM(e,t,i,a);if(!o)return null;if(o.some(l=>l.x<r.x-oe||l.x>r.x2+oe||l.y<r.y-oe||l.y>r.y2+oe)){if(n.length>yb||xl(o,n))return null}else if(xl(o,i))return null;return o}function bM(e,t,n){let a={x:e.port.x,y:e.port.y},r={x:t.port.x,y:t.port.y},i=e.kind==="enter"?-1:1,o=t.kind==="exit"?-1:1,s={x:e.normal.x*i,y:e.normal.y*i},l={x:t.normal.x*o,y:t.normal.y*o},c=[];for(let m of n.boxes)n.allowed.has(m.id)||c.push(Er(m,Tr));for(let m of n.obstacles){if(m===
n.sourceBox||m===n.targetBox)continue;let v=Er(m,Tr);c.some(x=>v.x>=x.x-oe&&v.y>=x.y-oe&&Re(v)<=Re(x)+oe&&De(v)<=De(x)+oe)||c.push(v)}let u=lM;if(Math.abs(s.x+l.x)<oe&&Math.abs(s.y+l.y)<oe){if(Math.abs(s.y)<oe&&Math.abs(a.y-r.y)<.5){let m=(r.x-a.x)*s.x;m>0&&(u=Math.min(u,Math.max(.75,m/2-.1)))}else if(Math.abs(s.x)<oe&&Math.abs(a.x-r.x)<.5){let m=(r.y-a.y)*s.y;m>0&&(u=Math.min(u,Math.max(.75,m/2-.1)))}}let h=(m,v,b)=>({x:m.x+v.x*b,y:m.y+v.y*b}),g=h(a,s,u),p=h(r,l,u);for(let m=0;m<6&&(yl(g,c)||yl(p,c));m++)u*=.6,g=h(a,s,u),p=h(r,l,u);if(yl(g,c)||yl(p,c))return null;if(Math.abs(g.x-p.x)<1e-6&&Math.abs(g.y-p.y)<1e-6)return Bd([a,g,r]);let y=vM(g,p,c,n.bound||null);return y?Bd([a,...y,r]):null}var Sb=[10,14,6,4,20,28],xM=["e","w","s","n"];function wb(e,t,n,a,r){if(t==="e"){let s=Re(e),l=s+r;return[
{x:s,y:n,side:t},{x:l,y:n},{x:l,y:a},{x:s,y:a,side:t}]}if(t==="w"){let s=e.x,l=s-r;return[{x:s,y:n,side:t},{x:l,y:n},{x:l,y:a},{x:s,y:a,side:t}]}if(t==="s"){let s=De(e),l=s+r;return[{x:n,y:s,side:t},{x:n,y:l},{x:a,y:l},{x:a,y:s,side:t}]}let i=e.y,o=i-r;return[{x:n,y:i,side:t},{x:n,y:o},{x:a,y:o},{x:a,y:i,side:t}]}function kb(e,t,n){return n&&e.some(a=>a.x<n.x+1-oe||a.x>Re(n)-1+oe||a.y<n.y+1-oe||a.y>De(n)-1+oe)?!1:!xl(e,t)}function Tb(e){let t=e[0],n=e[e.length-1];return{points:e,exits:[],enters:[],ports:[],direct:!1,selfLoop:!0,nodePorts:{source:{x:t.x,y:t.y,side:t.side},target:{x:n.x,y:n.y,side:n.side}}}}function SM(e,t,n,a=null){if(a?.source&&a?.target&&a.source.side===a.target.side&&["n","s","e","w"].includes(a.source.side)){let i=a.source.side,o=c=>i==="n"||i==="s"?c.x:c.y,s=o(a.source),
l=o(a.target);if(Math.abs(s-l)>.5){for(let c of Sb){let u=wb(e,i,s,l,c);if(kb(u,t,n))return Tb(u)}return null}}let r=Eb(e);for(let i of Sb)for(let o of xM){let s=o==="e"||o==="w",l=Math.min(6,Math.max(1,(s?e.h-2*r.y:e.w-2*r.x)/2)),c=s?bl(e):vl(e),u=wb(e,o,c-l,c+l,i);if(kb(u,t,n))return Tb(u)}return null}function Oi(e,t,n={}){if(sM)return null;let a=ln(n.routing,n.layoutKind);if(a!=="orthogonal"&&a!=="rounded")return null;let{forest:r,sourceBox:i,targetBox:o,sourceId:s,targetId:l}=n;if(n.wrong||!r||!Yn(i)||!Yn(o)||s==null||l==null)return null;let c=(n.boxes instanceof Map?[...n.boxes.values()]:n.boxes||[]).filter(Yn);if(!c.length)return null;let u=(n.obstacles||[]).filter(Yn),d=n.portOverrides instanceof Map?n.portOverrides:null,h=H=>{let se=d?.get(H);return!se||!Number.isFinite(se.x)||!Number.
isFinite(se.y)||!["n","s","e","w"].includes(se.side)?null:se},g=new Map(c.map(H=>[H.id,H])),p=H=>{let se=[];g.has(H)&&se.push(H);for(let re of zd(r,H))g.has(re)&&!se.includes(re)&&se.push(re);return se.map(re=>g.get(re))},y=p(s),m=p(l),v=new Set(y.map(H=>H.id)),b=new Set(m.map(H=>H.id)),x=y.filter(H=>!b.has(H.id)),S=m.filter(H=>!v.has(H.id)).reverse(),w=new Set(y.filter(H=>b.has(H.id)).map(H=>H.id)),k=H=>{let se=n.nodePorts?.[H];return!se||!Number.isFinite(se.x)||!Number.isFinite(se.y)||!["n","s","e","w"].includes(se.side)?null:se},E=!!(k("source")||k("target"));if(s===l||i===o){let H=y.find(Le=>b.has(Le.id))||null,se=[];for(let Le of c)w.has(Le.id)||se.push(Er(Le,Tr));for(let Le of u){if(Le===i||Le===o)continue;let ge=Er(Le,Tr);se.some(Ke=>ge.x>=Ke.x-oe&&ge.y>=Ke.y-oe&&Re(ge)<=Re(Ke)+oe&&
De(ge)<=De(Ke)+oe)||se.push(ge)}return SM(i,se,H,{source:k("source"),target:k("target")})||null}if(!x.length&&!S.length){let H=Cn(e,t,n);if(!Array.isArray(H)||H.length<2)return null;let se=y.find(ge=>b.has(ge.id))||null,re=!se||H.every(ge=>ge.x>=se.x-oe&&ge.x<=Re(se)+oe&&ge.y>=se.y-oe&&ge.y<=De(se)+oe),Le=[];for(let ge of c)w.has(ge.id)||Le.push(Er(ge,Tr));for(let ge of u){if(ge===i||ge===o)continue;let Ke=Er(ge,Tr);Le.some(gt=>Ke.x>=gt.x-oe&&Ke.y>=gt.y-oe&&Re(Ke)<=Re(gt)+oe&&De(Ke)<=De(gt)+oe)||Le.push(Ke)}if(!E&&re&&!xl(H,Le)){let ge=bb(i,H[0]),Ke=bb(o,H[H.length-1]),gt=ge&&Ke?{source:{x:H[0].x,y:H[0].y,side:ge},target:{x:H[H.length-1].x,y:H[H.length-1].y,side:Ke}}:null;return{points:H,exits:[],enters:[],ports:[],nodePorts:gt,direct:!0}}}let A={x:vl(i),y:bl(i)},T={x:vl(o),y:bl(o)},C=A,M=x.
map(H=>{let se=h(H.id),re=se?{x:se.x,y:se.y,side:se.side}:Gd(H,vb(H,T),C);return C={x:re.x,y:re.y},{...re,box:H}}),_=M.length?{x:M[M.length-1].x,y:M[M.length-1].y}:A,L=S.map(H=>{let se=h(H.id);if(se)return _={x:se.x,y:se.y},{box:H,side:se.side};let re=Gd(H,vb(H,_),_);return _={x:re.x,y:re.y},{box:H,side:re.side}}),R=T,I=[];for(let H=L.length-1;H>=0;H--){let{box:se,side:re}=L[H],Le=h(se.id),ge=Le?{x:Le.x,y:Le.y,side:re}:Gd(se,re,R);R={x:ge.x,y:ge.y},I.push({...ge,box:se})}let F=I.reverse(),O=M[0],G=F[0],B=F[F.length-1],U=M[M.length-1],X=O||G||T,K=B||U||A,Z=(H,se,re)=>{if(re&&Number.isFinite(re.x)&&Number.isFinite(re.y)&&["n","s","e","w"].includes(re.side)){let Le=re.side==="n"||re.side==="s"?re.x:re.y,ge=re.side==="n"||re.side==="s"?re.side==="n"?H.y:De(H):re.side==="w"?H.x:Re(H),Ke=Math.abs(
(re.side==="n"||re.side==="s"?re.y:re.x)-ge)<.001,gt=Le>=(re.side==="n"||re.side==="s"?H.x:H.y)-.001&&Le<=(re.side==="n"||re.side==="s"?Re(H):De(H))+.001;if(Ke&&gt)return{x:re.x,y:re.y,side:re.side}}return An(H,se)},J=n.nodePorts||{},ee=Z(i,X,J.source),nt=Z(o,K,J.target),Ze=[{kind:"src",box:i,port:ee,normal:pl(ee.side)},...M.map(H=>({kind:"exit",box:H.box,port:H,normal:pl(H.side)})),...F.map(H=>({kind:"enter",box:H.box,port:H,normal:pl(H.side)})),{kind:"tgt",box:o,port:nt,normal:pl(nt.side)}],ft=y.map(H=>H.id),$t=[];for(let H=0;H<Ze.length-1;H++){let se=Ze[H],re=Ze[H+1],Le=ft.filter(ga=>re.kind==="enter"||re.kind==="tgt"?b.has(ga):!0),ge=new Set(Le),Ke=Le.length&&g.get(Le[0])||null,gt=bM(se,re,{allowed:ge,bound:Ke,boxes:c,obstacles:u,sourceBox:i,targetBox:o});if(!gt)return null;$t.length?$t.
push(...gt.slice(1)):$t.push(...gt),re.kind==="exit"?ft=ft.filter(ga=>ga!==re.box.id):re.kind==="enter"&&(ft=m.slice(m.indexOf(re.box)).map(ga=>ga.id))}let Fn=[...M,...F].map(H=>({id:H.box.id,x:H.x,y:H.y,side:H.side})),fa=new Set(Fn.map(H=>`${H.x.toFixed(3)},${H.y.toFixed(3)}`));return{points:fM($t,fa),exits:x.map(H=>H.id),enters:S.map(H=>H.id),ports:Fn,nodePorts:{source:{x:ee.x,y:ee.y,side:ee.side},target:{x:nt.x,y:nt.y,side:nt.side}},direct:!1}}var Sl=typeof process<"u"&&process.env?.NESTED_LAYOUT_IMPL==="wrong",Mb=["hierarchy","grid","force","circular"],Lb=["hierarchy","grid","force","circular"];function Rb(e,t,n={}){let{forest:a,boxes:r=[],sourceId:i,targetId:o,wrong:s=Sl}=n;if(s||!a||!i||!o)return Cn(e,t,n);let l=ln(n.routing,n.layoutKind);if(l==="orthogonal"||l==="rounded"){let c=Oi(e,t,{...n,boxes:r,wrong:s});if(c)return c.points}return Cn(e,t,n)}function Db(e=[],t={}){let n=e.map(({source:s,target:l,options:c={}})=>{let{forest:u,boxes:d=[],sourceId:h,targetId:g,wrong:p=Sl}=c;if(p||!u||!h||!g)return null;let y=ln(c.routing,c.layoutKind);return y!=="orthogonal"&&y!=="rounded"?null:Oi(s,l,{...c,boxes:d,wrong:p})}),a=t.boxes||e.find(s=>s.options?.boxes)?.options.boxes||[],r=Ab(n,a,t.portGap??Ud),i=n.map((s,l)=>{if(!s||!r[l]?.size)return s;let{source:c,target:u,options:d={}}=e[l];return Oi(c,u,{...d,boxes:d.boxes??a,wrong:d.wrong??Sl,portOverrides:r[l]})||s}),o=Cb(i,e,t.nodePortGap??
Wd);return e.map(({source:s,target:l,options:c={}},u)=>{let d=n[u];if(!d)return Cn(s,l,c);let h=i[u]||d,g=o[u];if(g&&(g.source||g.target)){let p=h.nodePorts||null,y=Oi(s,l,{...c,boxes:c.boxes??a,wrong:c.wrong??Sl,portOverrides:r[u],nodePorts:{source:g.source||p?.source||null,target:g.target||p?.target||null}});if(y)return y.points}return h.points})}function Ib(e,t,n=[]){return e?.obstacleRouting||t?n.map(a=>a.block):[]}var Pb=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var Hd={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1,nested:!1,nestedChild:"hierarchy",nestedContainer:"hierarchy"},IF=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var Nb=typeof process<"u"&&process.env?.EMBEDDING_VIEW_IMPL==="wrong";function Fb({x0:e,x1:t,y0:n,y1:a,maxW:r,maxH:i,viewW:o,viewH:s,wrong:l=Nb}={}){if(l)return 1;let c=Math.max(1,t-e+r+24),u=Math.max(1,a-n+i+24);return Math.min(1,(o-16)/c,(s-16)/u)}function zb(e,t,n,a=Nb){let r=a?1:n;return{fontSize:Math.max(1,e*r),w:t.w*r,h:t.h*r}}var Gi=typeof process<"u"&&process.env?.PROJECTION_IMPL==="wrong";function TM(e){let t=2166136261,n=String(e);for(let a=0;a<n.length;a++)t^=n.charCodeAt(a),t=Math.imul(t,16777619);return{x:(t>>>0)%1e3,y:(t>>>8)%1e3}}function EM(e=[],t=[],{seed:n=1234,wrong:a=Gi}={}){if(a){let i=new Map;for(let o of e)i.set(o.id,TM(o.id));return i}let r=Rd(Md(e,t,{seed:n}),24);return Ld(r,e),r}function _M(e,t=[],n={}){let a=Math.max(1,n.viewW||320),r=Math.max(1,n.viewH||240),i=n.pad??28,o=[],s=1/0,l=-1/0,c=1/0,u=-1/0;for(let v of t){let b=e.get(v.id);b&&(s=Math.min(s,b.x),l=Math.max(l,b.x),c=Math.min(c,b.y),u=Math.max(u,b.y),o.push({id:v.id,label:v.label||v.id,type:v.type||"",color:v.color||"#1F5FD1",x:b.x,y:b.y}))}if(!o.length)return[];let d=Math.max(1e-6,l-s),h=Math.max(1e-6,u-c),g=Math.min((a-i*2)/d,(r-i*
2)/h),p=(s+l)/2,y=(c+u)/2,m=o.length>80?3.5:o.length>48?4.5:6;return o.map(v=>({...v,sx:a/2+(v.x-p)*g,sy:r/2-(v.y-y)*g,r:m}))}function AM(e=[],t=[],n=Gi){let a=new Set(t);return e.map(r=>({...r,selected:n?!1:a.has(r.id)}))}function qd(e=[],t,n,a=Gi){if(a)return null;let r=null,i=1/0;for(let o of e){let s=Math.hypot(o.sx-t,o.sy-n),l=Math.max(10,(o.r||6)+5);s<=l&&s<i&&(r=o,i=s)}return r}function Ob(e=[],t={},n=Gi){if(n)return[];let a=Math.min(t.x0,t.x1),r=Math.max(t.x0,t.x1),i=Math.min(t.y0,t.y1),o=Math.max(t.y0,t.y1);return e.filter(s=>s.sx>=a&&s.sx<=r&&s.sy>=i&&s.sy<=o).map(s=>s.id)}function jd(e){return e>0&&e<=48}function CM(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y}function MM(e=[],{showAll:t=jd(e.length),hoveredId:n=null,viewW:a=320,viewH:r=240}={}){let i=[],o=[],s=[
...e].sort((l,c)=>Number(c.selected)-Number(l.selected)||(l.id===n?-1:c.id===n?1:0)||l.id.localeCompare(c.id));for(let l of s){let c=l.selected||l.id===n;if(!t&&!c)continue;let u=String(l.label||l.id),d=Math.min(140,Math.max(24,u.length*6.2)),h=14,g=[{x:l.sx+l.r+4,y:l.sy-h/2},{x:l.sx-l.r-4-d,y:l.sy-h/2},{x:l.sx-d/2,y:l.sy-l.r-4-h},{x:l.sx-d/2,y:l.sy+l.r+4},{x:l.sx+l.r+4,y:l.sy-h-2},{x:l.sx+l.r+4,y:l.sy+2},{x:l.sx-l.r-4-d,y:l.sy-h-2},{x:l.sx-l.r-4-d,y:l.sy+2},{x:l.sx+l.r+10,y:l.sy-h/2},{x:l.sx-l.r-10-d,y:l.sy-h/2}],p=null;for(let y of g){let m={...y,w:d,h};if(!(m.x<2||m.y<2||m.x+m.w>a-2||m.y+m.h>r-2)&&!(!c&&o.some(v=>CM(m,v)))){p=m;break}}!p&&c&&(p={x:Math.max(2,Math.min(a-d-2,l.sx+l.r+4)),y:Math.max(2,Math.min(r-h-2,l.sy-h/2)),w:d,h}),p&&(o.push(p),i.push({id:l.id,text:u,...p,selected:!!l.
selected,hovered:l.id===n}))}return i}function Gb(e=[],t=[],n={},{seed:a=1234,selectedIds:r=[],hoveredId:i=null,wrong:o=Gi}={}){let s=EM(e,t,{seed:a,wrong:o}),l=_M(s,e,n),c=AM(l,r,o),u=MM(c,{showAll:jd(c.length),hoveredId:i,viewW:n.viewW,viewH:n.viewH});return{coords:s,points:c,labels:u,showAllLabels:jd(c.length)}}var Zn=e=>document.querySelector(e);function Bb(e){let t=Zn("#view-projection"),n=Zn("#projection-canvas");if(t&&(t.onclick=()=>e.setProjectionOpen(!e.S.projectionOpen)),!n)return;let a=null,r=i=>{let o=n.getBoundingClientRect();return{x:i.clientX-o.left,y:i.clientY-o.top}};n.addEventListener("pointerdown",i=>{try{n.setPointerCapture(i.pointerId)}catch{}let o=r(i);a={x0:o.x,y0:o.y,x1:o.x,y1:o.y,additive:i.shiftKey||i.metaKey||i.ctrlKey,moved:!1}}),n.addEventListener("pointermove",i=>{let o=r(i);if(a){a.x1=o.x,a.y1=o.y,Math.hypot(a.x1-a.x0,a.y1-a.y0)>4&&(a.moved=!0),e.S.projectionBrush=a.moved?{...a}:null,e.renderProjectionView();return}let s=qd(e.S.projectionModel?.points||[],o.x,o.y),l=s?.id||null;l!==e.S.projectionHover?(e.S.projectionHover=l,e.renderProjectionView()):Ub(e,s)}),n.addEventListener(
"pointerup",i=>{if(!a)return;let o=a;if(a=null,e.S.projectionBrush=null,o.moved){let s=Ob(e.S.projectionModel?.points||[],o);e.selectNodes(s,o.additive)}else{let s=qd(e.S.projectionModel?.points||[],o.x0,o.y0);s?e.select(s.id,o.additive):o.additive||e.clearSelection()}e.renderProjectionView()}),n.addEventListener("pointerleave",()=>{a||e.S.projectionHover&&(e.S.projectionHover=null,e.renderProjectionView())}),window.addEventListener("resize",()=>{e.S.projectionOpen&&e.renderProjectionView()})}function $b(e,t){e.S.projectionOpen=!!t;let n=Zn("#projection-view");n&&(n.hidden=!e.S.projectionOpen),document.body.classList.toggle("projection-open",e.S.projectionOpen),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.projectionOpen&&Da(e)}function Ub(e,t){let n=Zn("#projection-readout");if(!n)return;
if(t){n.textContent=`${t.label} \xB7 ${t.type}`;return}let a=[...e.S.selected][0],r=a?e.S.projectionModel?.points.find(i=>i.id===a):null;if(r){n.textContent=`${r.label} \xB7 ${r.type}`;return}n.textContent=e.S.projectionModel?.showAllLabels?"Click or brush points":"Hover or select to read a label"}function Da(e){let t=Zn("#projection-view"),n=Zn("#projection-canvas"),a=Zn("#projection-note");if(!t||!n||!e.S.projectionOpen)return;let r=Zn("#projection-plot")||n.parentElement,i=Math.max(160,r?.clientWidth||320),o=Math.max(160,r?.clientHeight||280),s=e.visibleProjectionNodes(),l=e.visibleProjectionLinks(),c=Gb(s,l,{viewW:i,viewH:o},{seed:e.S.layout.seed??1234,selectedIds:[...e.S.selected],hoveredId:e.S.projectionHover});e.S.projectionModel=c;let u=Math.max(1,window.devicePixelRatio||1);n.width=
Math.round(i*u),n.height=Math.round(o*u),n.style.width=`${i}px`,n.style.height=`${o}px`;let d=n.getContext("2d");d.setTransform(u,0,0,u,0,0);let h=e.S.style?.colors||{};d.fillStyle=h.background||"#F7F8FB",d.fillRect(0,0,i,o),d.strokeStyle=h.dim||"#E3E7EE",d.strokeRect(.5,.5,i-1,o-1);for(let y of c.points)d.beginPath(),d.arc(y.sx,y.sy,y.selected?y.r+1.5:y.r,0,Math.PI*2),d.fillStyle=y.color,d.fill(),d.lineWidth=y.selected?2.5:1,d.strokeStyle=y.selected?h.select||"#D97706":h.panel||"#FFFFFF",d.stroke();d.font="11px system-ui, sans-serif",d.textBaseline="middle";for(let y of c.labels)d.fillStyle=y.selected||y.hovered?h.select||"#92400E":h.text||"#111827",d.fillText(y.text,y.x,y.y+y.h/2);let g=e.S.projectionBrush;if(g){let y=Math.min(g.x0,g.x1),m=Math.min(g.y0,g.y1);d.strokeStyle=h.select||"#D9\
7706",d.fillStyle="rgba(217, 119, 6, 0.12)",d.setLineDash([5,4]),d.strokeRect(y,m,Math.abs(g.x1-g.x0),Math.abs(g.y1-g.y0)),d.fillRect(y,m,Math.abs(g.x1-g.x0),Math.abs(g.y1-g.y0)),d.setLineDash([])}if(a){let y=c.showAllLabels?"":" \xB7 labels on hover or selection";a.textContent=`${c.points.length} nodes \xB7 embedding scatter${y}`}let p=e.S.projectionHover?c.points.find(y=>y.id===e.S.projectionHover):null;Ub(e,p)}var Wb=He(rl(),1),Kd=typeof process<"u"&&process.env?.MATRIX_IMPL==="wrong";function LM(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Xd=["default","community","degree","type"],Vd=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function Yd(e=[]){return e.some(t=>t&&t.directed!==!1)}function RM(e=[],t=[]){let n=Object.fromEntries(e.map(a=>[a.id,0]));for(let a of t)!(a.source in n)||!(a.target in n)||(n[a.source]+=1,a.target!==a.source&&(n[a.target]+=1));return n}function Ia(e=[],t=[],n=1){let a=new pe({type:"undirected"});for(let r of e)a.addNode(r.id);for(let r of t)r.source===r.target||!a.hasNode(r.source)||!a.hasNode(
r.target)||a.hasEdge(r.source,r.target)||a.addEdge(r.source,r.target);return a.size?(0,Wb.default)(a,{rng:LM(n)}):Object.fromEntries(e.map(r=>[r.id,0]))}function Hb(e=[],t=[],n="default",{communities:a=null,seed:r=1}={}){let i=e.map(l=>({...l}));if(Kd||!Xd.includes(n)||n==="default")return i;let o=RM(i,t);if(n==="degree")return i.sort((l,c)=>o[c.id]-o[l.id]||Vd(l,c));if(n==="type")return i.sort((l,c)=>String(l.type||"").localeCompare(String(c.type||""))||Vd(l,c));let s=a||Ia(i,t,r);return i.sort((l,c)=>{let u=s[l.id]??Number.POSITIVE_INFINITY,d=s[c.id]??Number.POSITIVE_INFINITY;return u-d||o[c.id]-o[l.id]||Vd(l,c)})}function DM(){return{links:[],directedOut:!1,directedIn:!1,undirected:!1,loop:!1}}function IM(e){return e.links.length?e.loop?"loop":e.undirected||e.directedOut&&e.directedIn?"\
both":e.directedOut?"out":e.directedIn?"in":"both":""}function jb(e=[],t=[],{directed:n=Yd(t)}={}){let a=e.map(s=>s.id),r=new Map(a.map((s,l)=>[s,l])),i=a.length,o=Array.from({length:i},()=>Array.from({length:i},DM));for(let s of t){let l=r.get(s.source),c=r.get(s.target);if(l==null||c==null)continue;let u=n&&s.directed!==!1,d={id:s.id,source:s.source,target:s.target,type:s.type||"",directed:u};if(l===c){o[l][c].links.push(d),o[l][c].loop=!0,u?o[l][c].directedOut=!0:o[l][c].undirected=!0;continue}o[l][c].links.push(d),u?o[l][c].directedOut=!0:(o[l][c].undirected=!0,o[c][l].links.push(d),o[c][l].undirected=!0)}if(n)for(let s=0;s<i;s++)for(let l=0;l<i;l++)s!==l&&o[l][s].directedOut&&(o[s][l].directedIn=!0);return{directed:n,order:a,nodes:e,index:r,cells:o,markAt(s,l){return IM(o[s][l])}}}function qb(e,t=[],n=[]){
let a=new Set(t),r=new Set(n),i=e.order.length,o=Array(i).fill(!1),s=Array(i).fill(!1),l=Array.from({length:i},()=>Array(i).fill(!1));if(Kd)return{rows:o,cols:s,cells:l};for(let c=0;c<i;c++)a.has(e.order[c])&&(o[c]=!0,s[c]=!0);for(let c=0;c<i;c++)for(let u=0;u<i;u++){let d=e.cells[c][u];if(!d.links.length)continue;let h=d.links.some(p=>r.has(p.id)),g=a.has(e.order[c])||a.has(e.order[u]);(h||g)&&(l[c][u]=!0)}return{rows:o,cols:s,cells:l}}function Vb(e,t){if(Kd||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="row"||t.kind==="column"){let n=e.order[t.kind==="row"?t.row:t.col];return n?{kind:"node",nodeIds:[n],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}if(t.kind==="cell"){let n=e.cells[t.row]?.[t.col];if(!n)return{kind:"none",nodeIds:[],linkIds:[]};if(n.links.length)return{kind:"\
link",nodeIds:[],linkIds:n.links.map(o=>o.id)};let a=e.order[t.row],r=e.order[t.col];return{kind:"node",nodeIds:a===r?[a]:[a,r].filter(Boolean),linkIds:[]}}return{kind:"none",nodeIds:[],linkIds:[]}}function Zd(e){return e>0&&e<=48}var cn=typeof process<"u"&&process.env?.FLOW_IMPL==="wrong",kl=["type","community","property"],Kb=["weight","qty","quantity","stock","count","value","amount","cost"],Xb=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function Jd(e){let t=Number(e);return Number.isFinite(t)?t:null}function Yb(e){return e?.properties&&typeof e.properties=="object"?e.properties:{}}function Qd(e=[]){let t=new Set;for(let n of e){let a=Yb(n);for(let[r,i]of Object.entries(a))Jd(i)!=null&&t.add(r);for(let r of Kb)Jd(n?.[r])!=null&&t.add(r)}return[...t].sort((n,a)=>n.localeCompare(a))}function eh(e=[],t="auto"){if(cn||t==="count"||t==="")return null;let n=Qd(e);if(t&&t!=="auto")return n.includes(t)?t:n[0]||null;for(let a of Kb)if(n.includes(a))return a;return n[0]||
null}function Tl(e,t){if(cn||!t)return 1;let n=Yb(e)[t]??e?.[t],a=Jd(n);return a!=null&&a>0?a:1}function wl(e,t="type",{communities:n=null,property:a=""}={}){if(cn)return"all";if(t==="community"){let r=n?.[e.id];return r==null?"none":String(r)}if(t==="property"){let r=e?.properties&&typeof e.properties=="object"?e.properties:{},i=a?r[a]??e?.[a]:null;return i==null||i===""?"(none)":String(i)}return String(e?.type||e?.kind||"(none)")}function Zb(e=[]){let t=new Set;for(let n of e){let a=n?.properties&&typeof n.properties=="object"?n.properties:{};for(let[r,i]of Object.entries(a))i!=null&&typeof i!="object"&&t.add(r)}return[...t].sort((n,a)=>n.localeCompare(a))}function PM(e,t){let n=0,a=[],r=new Set,i=new Map,o=new Map,s=[],l=c=>{i.set(c,n),o.set(c,n),n+=1,a.push(c),r.add(c);for(let u of t.get(
c)||[])i.has(u)?r.has(u)&&o.set(c,Math.min(o.get(c),i.get(u))):(l(u),o.set(c,Math.min(o.get(c),o.get(u))));if(o.get(c)===i.get(c)){let u=[],d;do d=a.pop(),r.delete(d),u.push(d);while(d!==c);s.push(u)}};for(let c of e)i.has(c)||l(c);return s}function NM(e,t){if(cn)return Object.fromEntries(e.map(d=>[d,0]));let n=new Map(e.map(d=>[d,[]]));for(let d of t)!n.has(d.from)||!n.has(d.to)||d.from===d.to||n.get(d.from).push(d.to);let a=PM(e,n),r=new Map;a.forEach((d,h)=>{for(let g of d)r.set(g,h)});let i=new Map(a.map((d,h)=>[h,new Set])),o=new Map(a.map((d,h)=>[h,0]));for(let d of t){let h=r.get(d.from),g=r.get(d.to);h==null||g==null||h===g||i.get(h).has(g)||(i.get(h).add(g),o.set(g,o.get(g)+1))}let s=new Map(a.map((d,h)=>[h,0])),l=[...o].filter(([,d])=>d===0).map(([d])=>d),c=new Set(l);for(;l.length;){
let d=l.shift();for(let h of i.get(d))s.set(h,Math.max(s.get(h),s.get(d)+1)),o.set(h,o.get(h)-1),o.get(h)===0&&!c.has(h)&&(c.add(h),l.push(h))}let u={};for(let d of e)u[d]=s.get(r.get(d))??0;return u}function FM(e,t,n,a,r){let i=(e+n)/2,o=1-r,s=o*o*o*e+3*o*o*r*i+3*o*r*r*i+r*r*r*n,l=o*o*o*t+3*o*o*r*t+3*o*r*r*a+r*r*r*a;return{x:s,y:l}}function zM(e,t,n){let a=1/0;for(let r=0;r<=24;r++){let i=e.sameLayer?OM(e,r/24):FM(e.x0,e.y0,e.x1,e.y1,r/24);a=Math.min(a,Math.hypot(i.x-t,i.y-n))}return a}function OM(e,t){let n=e.x0+e.arc,a=(e.y0+e.y1)/2,r=Math.max(8,e.arc),i=Math.max(6,Math.abs(e.y1-e.y0)/2+e.thickness/2),o=-Math.PI/2+t*Math.PI;return{x:n+Math.cos(o)*r*.15+r*.85,y:a+Math.sin(o)*i}}function Jb(e=[],t=[],{grouping:n="type",property:a="",weightProperty:r="auto",communities:i=null,seed:o=1}={}){
let s=kl.includes(n)?n:"type",l=s==="community"?i||Ia(e,t,o):null,c=eh(t,r),u=new Map,d=new Map;for(let T of e){let C=wl(T,s,{communities:l,property:a});u.has(C)||u.set(C,[]),u.get(C).push(T),d.set(T.id,T)}for(let T of u.values())T.sort(Xb);let h=[];for(let T of t)!d.has(T.source)||!d.has(T.target)||h.push({...T,weight:Tl(T,c)});let g=[],p=new Map;for(let T of h){let C=wl(d.get(T.source),s,{communities:l,property:a}),M=wl(d.get(T.target),s,{communities:l,property:a}),_=`${C}\0${M}`;p.set(_,(p.get(_)||0)+T.weight)}for(let[T,C]of p){let[M,_]=T.split("\0");g.push({from:M,to:_,weight:C})}let y=[...u.keys()],m=NM(y,g),v=y.map(T=>({id:T,label:s==="community"?`Community ${T}`:T,rank:m[T]??0,nodeIds:u.get(T).map(C=>C.id)})).sort((T,C)=>T.rank-C.rank||T.label.localeCompare(C.label));v.forEach((T,C)=>{
T.index=C});let b=new Map;for(let T of v)for(let C of T.nodeIds)b.set(C,T.index);let x=Object.fromEntries(e.map(T=>[T.id,0])),S=Object.fromEntries(e.map(T=>[T.id,0]));for(let T of h)S[T.source]+=T.weight,x[T.target]+=T.weight;let w=[],k=0,E=0,A=0;for(let T of h){if(cn&&(b.get(T.source)===b.get(T.target)||b.get(T.source)>b.get(T.target)))continue;let C=b.get(T.source),M=b.get(T.target),_=C===M,L=!_&&C>M;_?k+=1:L?E+=1:A+=1,w.push({id:T.id,source:T.source,target:T.target,type:T.type||"",weight:T.weight,fromCol:C,toCol:M,sameLayer:_,reverse:L,directed:T.directed!==!1})}return{grouping:s,property:a,weightProperty:c,weightLabel:c||"link count",columns:v,nodes:e.map(T=>({...T,group:wl(T,s,{communities:l,property:a}),column:b.get(T.id),value:Math.max(x[T.id]||0,S[T.id]||0,1),inWeight:x[T.id]||0,outWeight:S[T.
id]||0})),bands:w,links:h,stats:{nodes:e.length,links:h.length,columns:v.length,sameLayer:k,reverse:E,forward:A,totalWeight:h.reduce((T,C)=>T+C.weight,0)},note:GM(k,E)}}function GM(e,t){let n=[];return t&&n.push(`${t} reverse band${t===1?"":"s"} from cycles (drawn dashed)`),e&&n.push(`${e} same-layer link${e===1?"":"s"} drawn as side arcs`),n.length?`${n.join(". ")}. Cycles are condensed into strongly connected components before ranking so a loop cannot break the columns.`:"Layers ranked left to right by flow. Cycles are condensed before ranking."}function Qb(e,t={}){let n=Math.max(280,t.viewW||520),a=Math.max(180,t.viewH||320),r=72,i=28,o=16,s=e.columns||[],l=Math.max(1,s.length),c=16,u=n-r*2,d=l===1?0:(u-c)/(l-1),h=4,g=[],p=new Map;s.forEach((b,x)=>{let S=e.nodes.filter(T=>T.column===b.index).
sort(Xb),w=S.reduce((T,C)=>T+C.value,0)||1,k=Math.max(24,a-i-o-h*Math.max(0,S.length-1)),E=i,A=r+x*d;b.x=A,b.y=i,b.w=c,b.h=a-i-o;for(let T of S){let C=Math.max(6,T.value/w*k),M={id:T.id,label:T.label||T.id,type:T.type||"",group:T.group,column:b.index,x:A,y:E,w:c,h:C,value:T.value,color:T.color||"#1F5FD1"};g.push(M),p.set(T.id,M),E+=C+h}});let y=Math.max(1,...e.bands.map(b=>b.weight)),m=18,v=e.bands.map(b=>{let x=p.get(b.source),S=p.get(b.target),w=Math.max(1.5,b.weight/y*m);if(!x||!S)return{...b,thickness:w,x0:0,y0:0,x1:0,y1:0};if(b.sameLayer)return{...b,thickness:w,x0:x.x+x.w,y0:x.y+x.h/2,x1:S.x+S.w,y1:S.y+S.h/2,arc:18+w};let k=x.column<=S.column;return{...b,thickness:w,x0:k?x.x+x.w:x.x,y0:x.y+x.h/2,x1:k?S.x:S.x+S.w,y1:S.y+S.h/2}});return{viewW:n,viewH:a,columns:s,blocks:g,bands:v,blockById:p,
maxWeight:y}}function e0(e,t=[],n=[]){let a=new Set(t),r=new Set(n),i=(e?.blocks||[]).map(l=>({...l,selected:cn?!1:a.has(l.id)})),o=(e?.bands||[]).map(l=>({...l,selected:cn?!1:r.has(l.id)||a.has(l.source)||a.has(l.target)})),s=(e?.columns||[]).map(l=>({...l,selected:cn?!1:l.nodeIds.some(c=>a.has(c))}));return{blocks:i,bands:o,columns:s}}function t0(e,t){if(cn||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="block")return t.id?{kind:"node",nodeIds:[t.id],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="column"){let n=e.columns.find(a=>a.id===t.id||a.index===t.index);return n?{kind:"node",nodeIds:[...n.nodeIds],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}return t.kind==="band"?t.id?{kind:"link",nodeIds:[],linkIds:[t.id]}:{kind:"none",nodeIds:[],linkIds:[]}:{kind:"\
none",nodeIds:[],linkIds:[]}}function th(e,t,n){if(cn||!e)return null;for(let i of e.columns||[])if(t>=i.x-4&&t<=i.x+i.w+4&&n>=4&&n<=24)return{kind:"column",id:i.id,index:i.index};for(let i of e.blocks||[])if(t>=i.x&&t<=i.x+i.w&&n>=i.y&&n<=i.y+i.h)return{kind:"block",id:i.id};let a=null,r=1/0;for(let i of e.bands||[]){let o=zM(i,t,n);o<=i.thickness/2+3&&o<r&&(r=o,a={kind:"band",id:i.id})}return a}function nh(e){return e>0&&e<=48}var BM=typeof process<"u"&&process.env?.FLOW_IMPL==="wrong",a0="independent-cascade",El=1,$M=.45,ah=[.5,1,2,4],_l="Independent cascade from the selected nodes. Each newly reached node tries each unused neighbour once. Probability is link weight over the largest visible weight, or 0.45 when links have no weight property. The seed keeps a run repeatable.";function UM(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function rh(e){let t=Number(e);return ah.includes(t)?t:1}function ih(e=1){return Math.round(800/rh(e))}function WM(e,t){let n=new Set(e.map(r=>r.id)),a=new Map(e.map(r=>[r.id,[]]));for(let r of t)!n.has(r.source)||!n.has(r.target)||r.source===r.target||(a.get(r.source).push(
r),r.directed===!1&&a.get(r.target).push({...r,source:r.target,target:r.source}));return a}function r0(e=[],t=[],{seeds:n=[],seed:a=El,weightProperty:r="auto",maxSteps:i=32}={}){let o=new Set(e.map(b=>b.id)),s=[...new Set(n.map(String))].filter(b=>o.has(b)).sort(),l=eh(t,r),c=t.map(b=>Tl(b,l)),u=Math.max(1,...c,1),d=Object.fromEntries(e.map(b=>[b.id,null])),h=Object.fromEntries(e.map(b=>[b.id,0])),g=[];if(!s.length)return HM({seed:a,weightProp:l,message:"Select one or more nodes to start diffusion."});for(let b of s)d[b]=0,h[b]=1;if(g.push(s.length),BM)return n0({nodes:e,stepReached:d,probability:h,reachedPerStep:g,seed:a,weightProp:l,start:s});let p=WM(e,t),y=UM(a),m=[...s],v=0;for(;m.length&&v<i;){v+=1;let b=[],x=[];for(let k of m)for(let E of p.get(k)||[]){if(d[E.target]!=null)continue;
let A=Tl(E,l),T=l?Math.min(1,Math.max(.05,A/u)):$M;x.push({target:E.target,p:T,from:k,linkId:E.id})}x.sort((k,E)=>k.target.localeCompare(E.target)||k.from.localeCompare(E.from)||String(k.linkId).localeCompare(String(E.linkId)));let S=new Set;for(let k of x){if(d[k.target]!=null)continue;let E=`${k.from}\0${k.target}\0${k.linkId}`;if(S.has(E))continue;S.add(E);let A=y();h[k.target]=Math.max(h[k.target],k.p),A<=k.p&&(d[k.target]=v,b.push(k.target))}let w=[...new Set(b)].sort();if(!w.length)break;g.push(w.length),m=w}return n0({nodes:e,stepReached:d,probability:h,reachedPerStep:g,seed:a,weightProp:l,start:s})}function HM({seed:e,weightProp:t,message:n}){return{model:a0,seed:e,weightProperty:t,seeds:[],stepReached:{},probability:{},reachedPerStep:[],steps:0,totalReached:0,currentStep:0,message:n,
doc:_l}}function n0({nodes:e,stepReached:t,probability:n,reachedPerStep:a,seed:r,weightProp:i,start:o}){let s=e.filter(c=>t[c.id]!=null),l=a.length?a.length-1:0;return{model:a0,seed:r,weightProperty:i,seeds:o,stepReached:t,probability:n,reachedPerStep:a,steps:l,totalReached:s.length,currentStep:l,message:null,doc:_l}}function jM(e){let t=["#1F5FD1","#0F766E","#CA8A04","#C2410C","#7C3AED","#BE185D","#0369A1","#4D7C0F"];return e==null||e<0?null:t[e%t.length]}function i0(e,t=0){let n={};if(!e?.stepReached)return n;for(let[a,r]of Object.entries(e.stepReached))r==null||r>t||(n[a]=jM(r));return n}function o0(e,t=e?.currentStep??0){if(!e||e.message)return{steps:0,reachedPerStep:[],totalReached:0,currentStep:0,text:e?.message||"Diffusion has not been run."};let n=Math.max(0,Math.min(t,e.steps)),a=e.
reachedPerStep.slice(0,n+1),r=a.reduce((o,s)=>o+s,0),i=a.map((o,s)=>`${s}:${o}`).join(" \xB7 ");return{steps:e.steps,reachedPerStep:a,totalReached:r,currentStep:n,text:`Step ${n} of ${e.steps} \xB7 reached ${r} \xB7 per step ${i||"0"}`}}function Bi(e,t,n){return Math.max(0,Math.min(n,e+t))}var me=e=>document.querySelector(e);function c0(e){let t=[];return e.graph.forEachNode((n,a)=>{if(e.renderer?.getNodeState(n)?.isHidden)return;let r=a.item||{};t.push({id:n,label:a.label||r.label||n,type:a.nodeType||r.type||"",color:a.color||"#1F5FD1",properties:r.properties||{}})}),t}function u0(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{if(e.renderer?.getEdgeState(n)?.isHidden||e.renderer?.getNodeState(r)?.isHidden||e.renderer?.getNodeState(i)?.isHidden)return;let o=a.item||{};t.push({id:n,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1,properties:o.properties||{}})}),t}function s0(e,t,n,a){if(!e)return;let r=a?[`<option value="">${a}</option>`]:[];for(let i of t)r.push(`<option value="${l0(i)}">${l0(i)}</option>`);e.innerHTML=r.join(""),[...e.options].some(
i=>i.value===n)&&(e.value=n)}var l0=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function qM(e){e.S.matrixOpen&&e.setMatrixOpen?.(!1),e.S.projectionOpen&&e.setProjectionOpen?.(!1),e.S.eventsOpen&&e.setEventsOpen?.(!1),e.S.historyOpen&&e.setHistoryOpen?.(!1)}function _r(e,t){e.S.flowOpen=!!t;let n=me("#flow-view");n&&(n.hidden=!e.S.flowOpen),document.body.classList.toggle("flow-open",e.S.flowOpen),e.S.flowOpen&&qM(e),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.flowOpen&&Mn(e)}function VM(e,t,n){if(e.beginPath(),t.sameLayer){let a=t.x0+(t.arc||18),r=(t.y0+t.y1)/2,i=Math.max(6,Math.abs(t.y1-t.y0)/2+t.thickness/2);e.ellipse(a,r,Math.max(8,(t.arc||18)*.7),i,0,-Math.PI/2,Math.PI/2)}else{let a=(t.x0+t.x1)/2;e.moveTo(t.x0,t.y0),e.
bezierCurveTo(a,t.y0,a,t.y1,t.x1,t.y1)}e.strokeStyle=n?"#D97706":t.reverse?"rgba(124, 58, 237, 0.45)":"rgba(31, 95, 209, 0.38)",e.lineWidth=t.thickness,e.lineCap="butt",t.reverse&&e.setLineDash([5,4]),e.stroke(),e.setLineDash([])}function Mn(e){let t=me("#flow-view"),n=me("#flow-canvas"),a=me("#flow-note"),r=me("#flow-readout");if(!t||!n||!e.S.flowOpen)return;let i=me("#flow-plot")||n.parentElement,o=Math.max(240,i?.clientWidth||520),s=Math.max(180,i?.clientHeight||280),l=c0(e),c=u0(e),u=kl.includes(e.S.flowGrouping)?e.S.flowGrouping:"type",d=u==="community"?Ia(l,c,e.S.layout?.seed??1):null,h=Jb(l,c,{grouping:u,property:e.S.flowProperty||"",weightProperty:e.S.flowWeight||"auto",communities:d,seed:e.S.layout?.seed??1}),g=Qb(h,{viewW:o,viewH:s}),p=e0(g,[...e.S.selected],[...e.S.selectedLinks||
[]]);e.S.flowModel=h,e.S.flowLayout={...g,blocks:p.blocks,bands:p.bands,columns:p.columns};let y=me("#flow-grouping");y&&y.value!==u&&(y.value=u),s0(me("#flow-property"),Zb(l),e.S.flowProperty||"","property"),s0(me("#flow-weight"),["auto","count",...Qd(c)],e.S.flowWeight||"auto");let m=me("#flow-property-wrap");m&&(m.hidden=u!=="property");let v=Math.max(1,window.devicePixelRatio||1);n.width=Math.round(o*v),n.height=Math.round(s*v),n.style.width=`${o}px`,n.style.height=`${s}px`;let b=n.getContext("2d");b.setTransform(v,0,0,v,0,0);let x=e.S.style?.colors||{};b.fillStyle=x.background||"#F7F8FB",b.fillRect(0,0,o,s);for(let k of p.bands)VM(b,k,k.selected);for(let k of p.blocks)b.fillStyle=k.selected?"#D97706":k.color,b.fillRect(k.x,k.y,k.w,k.h),b.strokeStyle=k.selected?"#92400E":x.panel||"#FFF\
FFF",b.strokeRect(k.x+.5,k.y+.5,k.w-1,k.h-1);b.font="11px system-ui, sans-serif",b.textBaseline="middle";let S=nh(l.length),w=Math.max(0,p.columns.length-1);for(let k of p.columns){b.fillStyle=k.selected?"#92400E":x.text||"#111827";let E=k.label.length>11?`${k.label.slice(0,10)}\u2026`:k.label;b.fillText(E,Math.max(4,k.x-2),14)}for(let k of p.blocks){if(k.h<11)continue;let E=k.selected,A=k.column===0||k.column===w;if(!E&&!A&&!S||!E&&!A)continue;b.fillStyle=E?"#92400E":x.text||"#111827";let T=k.label.length>12?`${k.label.slice(0,11)}\u2026`:k.label;k.column===0?(b.textAlign="right",b.fillText(T,k.x-4,k.y+k.h/2),b.textAlign="left"):b.fillText(T,k.x+k.w+4,k.y+k.h/2)}if(a){let k=S?"":" \xB7 labels on hover or selection";a.textContent=`${h.stats.nodes} nodes \xB7 ${h.stats.links} links \xB7 ${h.
stats.columns} layers by ${u} \xB7 weight ${h.weightLabel}${k}. ${h.note}`}r&&!r.dataset.hold&&(r.textContent=S?"Click a block, band or layer name":"Hover or select to read a label"),Pa(e)}function oh(e,t){let n=me("#flow-readout"),a=e.S.flowLayout;if(!n||!a)return;if(!t){n.textContent=nh(a.blocks.length)?"Click a block, band or layer name":"Hover or select to read a label";return}if(t.kind==="block"){let i=a.blocks.find(o=>o.id===t.id);n.textContent=i?`${i.label} \xB7 ${i.type} \xB7 flow ${i.value}`:"";return}if(t.kind==="column"){let i=a.columns.find(o=>o.id===t.id);n.textContent=i?`${i.label} \xB7 ${i.nodeIds.length} nodes`:"";return}let r=a.bands.find(i=>i.id===t.id);r&&(n.textContent=`${r.source} \u2192 ${r.target} \xB7 ${r.type||"link"} \xB7 weight ${r.weight}${r.reverse?" \xB7 reverse":
""}${r.sameLayer?" \xB7 same layer":""}`)}function d0(e){let t={};e.graph.forEachNode((n,a)=>{t[n]={x:a.x,y:a.y}}),e.S.diffusionHeld=t}function h0(e){let t=e.S.diffusionHeld||{};for(let[n,a]of Object.entries(t))e.graph.hasNode(n)&&(!Number.isFinite(a.x)||!Number.isFinite(a.y)||e.graph.mergeNodeAttributes(n,{x:a.x,y:a.y}))}function $i(e){let t=e.S.diffusion,n=e.S.diffusionStep??0;e.S.diffusionColors=t?i0(t,n):null,d0(e),e.restyleAll?.(),h0(e),e.renderer?.refresh?.()}function Jn(e){e.S.diffusionTimer&&(clearTimeout(e.S.diffusionTimer),e.S.diffusionTimer=null),e.S.diffusionPlaying=!1;let t=me("#diffusion-play");t&&(t.textContent="Play",t.setAttribute("aria-pressed","false"))}function KM(e){Jn(e),e.S.diffusionPlaying=!0;let t=me("#diffusion-play");t&&(t.textContent="Pause",t.setAttribute("aria\
-pressed","true"));let n=()=>{if(!e.S.diffusionPlaying||!e.S.diffusion)return;let a=e.S.diffusion.steps;if(e.S.diffusionStep>=a){Jn(e);return}if(e.S.diffusionStep=Bi(e.S.diffusionStep,1,a),$i(e),Pa(e),e.S.diffusionStep>=a){Jn(e);return}e.S.diffusionTimer=setTimeout(n,ih(e.S.diffusionSpeed))};e.S.diffusionTimer=setTimeout(n,ih(e.S.diffusionSpeed))}function Al(e){let t=c0(e),n=u0(e),a=[...e.S.selected],r=Number(me("#diffusion-seed")?.value||e.S.diffusionSeed||El)||El;e.S.diffusionSeed=r;let i=r0(t,n,{seeds:a,seed:r,weightProperty:e.S.flowWeight||"auto"});return e.S.diffusion=i,e.S.diffusionStep=0,Jn(e),$i(e),Pa(e),i.message&&e.toast?.(i.message),i}function sh(e){Jn(e),e.S.diffusion=null,e.S.diffusionStep=0,e.S.diffusionColors=null,d0(e),e.restyleAll?.(),h0(e),e.renderer?.refresh?.(),Pa(e)}function f0(e,t){
e.S.diffusion&&(e.S.diffusionStep=Bi(0,t,e.S.diffusion.steps),$i(e),Pa(e))}function Pa(e){let t=me("#diffusion-summary"),n=me("#diffusion-doc");if(n&&(n.textContent=_l),!!t){if(!e.S.diffusion){t.textContent="Select nodes, then Start. Play steps the cascade. Positions stay put.";return}t.textContent=o0(e.S.diffusion,e.S.diffusionStep??0).text}}function g0(e){me("#view-flow")&&(me("#view-flow").onclick=()=>_r(e,!e.S.flowOpen));let t=me("#flow-grouping");t&&(t.onchange=o=>{e.S.flowGrouping=kl.includes(o.target.value)?o.target.value:"type",Mn(e)});let n=me("#flow-property");n&&(n.onchange=o=>{e.S.flowProperty=o.target.value,Mn(e)});let a=me("#flow-weight");a&&(a.onchange=o=>{e.S.flowWeight=o.target.value||"auto",Mn(e)});let r=me("#flow-canvas");r&&(r.addEventListener("mousemove",o=>{let s=r.getBoundingClientRect();
oh(e,th(e.S.flowLayout,o.clientX-s.left,o.clientY-s.top))}),r.addEventListener("mouseleave",()=>oh(e,null)),r.addEventListener("click",o=>{let s=r.getBoundingClientRect(),l=th(e.S.flowLayout,o.clientX-s.left,o.clientY-s.top),c=t0(e.S.flowModel,l),u=o.shiftKey||o.metaKey||o.ctrlKey;c.kind==="link"?e.selectLink(c.linkIds,u):c.nodeIds.length===1?e.select(c.nodeIds[0],u):c.nodeIds.length&&e.selectNodes(c.nodeIds,u),oh(e,l)})),me("#diffusion-start")&&(me("#diffusion-start").onclick=()=>Al(e)),me("#diffusion-reset")&&(me("#diffusion-reset").onclick=()=>sh(e)),me("#diffusion-play")&&(me("#diffusion-play").onclick=()=>{e.S.diffusion||Al(e),!(!e.S.diffusion||e.S.diffusion.message)&&(e.S.diffusionPlaying?Jn(e):KM(e))}),me("#diffusion-next")&&(me("#diffusion-next").onclick=()=>{e.S.diffusion&&(Jn(e),
e.S.diffusionStep=Bi(e.S.diffusionStep??0,1,e.S.diffusion.steps),$i(e),Pa(e))}),me("#diffusion-prev")&&(me("#diffusion-prev").onclick=()=>{e.S.diffusion&&(Jn(e),e.S.diffusionStep=Bi(e.S.diffusionStep??0,-1,e.S.diffusion.steps),$i(e),Pa(e))});let i=me("#diffusion-speed");i&&(i.innerHTML=ah.map(o=>`<option value="${o}" ${o===1?"selected":""}>${o}\xD7</option>`).join(""),i.onchange=()=>{e.S.diffusionSpeed=rh(i.value)}),window.addEventListener("resize",()=>{e.S.flowOpen&&Mn(e)})}var Cl=typeof process<"u"&&process.env?.SUPERNODE_IMPL==="wrong",m0="sn:",y0="me:";function At(e){return String(e||"").startsWith(m0)}function Ui(e){return String(e||"").startsWith(y0)}function Na(){return{groups:[],nextSeq:1}}function Ml(e,t){if(!e)return null;let n=e instanceof Map?e.get(t):e[t];if(!n)return null;let a=Array.isArray(n)?Number(n[0]):Number(n.x),r=Array.isArray(n)?Number(n[1]):Number(n.y);return Number.isFinite(a)&&Number.isFinite(r)?{x:a,y:r}:null}function lh(e){let t={};if(!e)return t;let n=e instanceof Map?e.entries():Object.entries(e);for(let[a,r]of n){let i=Ml({[a]:r},a);i&&(t[a]=i)}return t}function XM(e=[],t={}){let n=0,a=0,r=0;for(let i of e){let o=Ml(t,i);o&&(n+=o.x,a+=o.y,r+=1)}return r?{x:n/r,y:a/r}:{x:0,y:0}}function YM({members:e=[],nodesById:t={},community:n=null}={}){
let a=e.length;if(n!=null&&n!=="")return`${Number.isFinite(Number(n))?`Community ${Number(n)+1}`:String(n)} \xB7 ${a} nodes`;let r=e.map(s=>String(t[s]?.label||s)).filter(Boolean);if(!r.length)return`Group \xB7 ${a} nodes`;let i=r.slice(0,2).join(", "),o=r.length>2?` +${r.length-2}`:"";return`${i}${o} \xB7 ${a} nodes`}function v0(e){return e?e instanceof Map?[...e.entries()]:Object.entries(e):[]}function b0(e,t,n=null){let a=n?new Set(n):null,r=String(t),i=[];for(let[o,s]of v0(e))String(s)===r&&(a&&!a.has(o)||i.push(o));return i.sort()}function Wi(e,t=null){let n=t?new Set(t):null,a=new Map;for(let[r,i]of v0(e)){if(n&&!n.has(r))continue;let o=String(i);a.has(o)||a.set(o,[]),a.get(o).push(r)}return[...a.entries()].map(([r,i])=>({id:r,members:i.sort(),count:i.length,label:Number.isFinite(Number(
r))?`Community ${Number(r)+1}`:`Community ${r}`})).sort((r,i)=>i.count-r.count||String(r.id).localeCompare(String(i.id)))}function ZM(e=[],t=[]){let n=new Map(t.map(i=>[i.id,i])),a=[],r=new Set;for(let i of e){let o=n.get(i),s=o?o.members:[i];for(let l of s)At(l)||r.has(l)||(r.add(l),a.push(l))}return a}function JM(e=[]){let t=new Map;for(let n of e)for(let a of n.members)t.set(a,n.id);return t}function x0(e){return{source:e.source??e.s??e.fromId,target:e.target??e.t??e.toId}}function QM(e=[],t=[],{wrong:n=Cl}={}){let a=JM(t),r=new Set(a.keys()),i=new Map,o=[],s=[];for(let c of e){if(Ui(c.id))continue;let{source:u,target:d}=x0(c);if(u==null||d==null)continue;let h=a.get(u)||u,g=a.get(d)||d,p=r.has(u),y=r.has(d);if(!p&&!y){s.push(c);continue}if(h===g){o.push(c);continue}let m=c.directed!==!1,
v=m?`${h}>${g}|d`:`${[h,g].sort().join("|")}|u`,b=i.get(v);if(!b){let S=m?[h,g]:[h,g].sort();b={id:`${y0}${v}`,source:S[0],target:S[1],directed:m,count:0,types:{},linkIds:[],meta:!0},i.set(v,b)}b.count+=1;let x=c.type||"";b.types[x]=(b.types[x]||0)+1,b.linkIds.push(c.id||`${u}>${d}`)}return{metaEdges:[...i.values()].map(c=>({...c,count:n?1:c.count,label:n||c.count<=1?c.count===1&&Object.keys(c.types)[0]||"":`\xD7${c.count}`})).sort((c,u)=>c.id.localeCompare(u.id)),kept:s,internal:o,hiddenMembers:r}}function p0(e,t){let n={};for(let a of e){let r=Ml(t,a);r&&(n[a]={x:r.x,y:r.y})}return n}function Ll(e,{nodes:t=[],links:n=[],positions:a={},wrong:r=Cl}={}){let i=e?.groups||[],o=new Set;for(let p of i)for(let y of p.members)o.add(y);let s=[];for(let p of t){if(o.has(p.id)||At(p.id))continue;let y=Ml(
a,p.id);s.push({...p,...y||{}})}for(let p of i)s.push({id:p.id,label:p.label,type:"Supernode",supernode:!0,count:p.count,members:[...p.members],community:p.community??null,x:p.x,y:p.y});let l=n.filter(p=>!Ui(p.id)),{metaEdges:c,kept:u,internal:d}=QM(l,i,{wrong:r}),h=[...u.filter(p=>{let{source:y,target:m}=x0(p);return!o.has(y)&&!o.has(m)}),...c],g={};for(let p of s)Number.isFinite(p.x)&&Number.isFinite(p.y)&&(g[p.id]={x:p.x,y:p.y});return{nodes:s,links:h,hiddenMembers:[...o],internal:d,metaEdges:c,positions:g}}function S0(e,{ids:t=[],nodes:n=[],links:a=[],positions:r={},label:i=null,community:o=null,kind:s="selection",wrong:l=Cl}={}){let c=e||Na(),u=ZM(t,c.groups);if(u.length<2)return{ok:!1,reason:"need at least two nodes",state:c};let d=new Set(u),h=c.groups.filter(x=>!x.members.some(S=>d.
has(S))),g=Object.fromEntries(n.map(x=>[x.id,x])),p=c.nextSeq||1,y=XM(u,r),m={id:`${m0}${p}`,members:u.slice().sort(),label:i||YM({members:u,nodesById:g,community:o}),community:o??null,kind:s,count:u.length,x:y.x,y:y.y,memberPositions:p0(u,r),otherPositions:p0([...n.map(x=>x.id),...h.map(x=>x.id)].filter(x=>!d.has(x)),r)},v={groups:[...h,m],nextSeq:p+1},b=lh(r);b[m.id]={x:m.x,y:m.y};for(let x of u)delete b[x];return{ok:!0,state:v,group:m,positions:b,view:Ll(v,{nodes:n,links:a,positions:{...lh(r),[m.id]:{x:m.x,y:m.y}},wrong:l})}}function w0(e,t,{nodes:n=[],links:a=[],positions:r={},wrong:i=Cl}={}){let o=e||Na(),s=o.groups.find(u=>u.id===t);if(!s)return{ok:!1,reason:"unknown supernode",state:o};let l=lh(r);delete l[s.id];for(let[u,d]of Object.entries(s.memberPositions||{}))l[u]={x:d.x,y:d.y};
if(i)for(let u of Object.keys(l))s.members.includes(u)||(l[u]={x:l[u].x+25,y:l[u].y});let c={groups:o.groups.filter(u=>u.id!==t),nextSeq:o.nextSeq};return{ok:!0,state:c,group:s,positions:l,view:Ll(c,{nodes:n,links:a,positions:l,wrong:i})}}function k0(e=[],t,n=[]){let a=new Set(e),r=t?.groups||[],i=new Map(r.map(s=>[s.id,s])),o=[];for(let s of n)if(a.has(s))o.push(s);else{let l=i.get(s);l&&l.members.every(c=>a.has(c))&&o.push(s)}return o}var Ar=e=>document.querySelector(e);function ch(e){let t=[];return e.graph.forEachNode((n,a)=>{At(n)||a.item?.supernode||t.push({id:n,label:a.item?.label||a.label||n,type:a.item?.type||a.nodeType||""})}),t}function uh(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{if(Ui(n)||a.item?.meta)return;let o=a.item||{};t.push({id:n,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1})}),t}function dh(e){let t={};return e.graph.forEachNode((n,a)=>{Number.isFinite(a.x)&&Number.isFinite(a.y)&&(t[n]={x:a.x,y:a.y})}),t}function eL(e){let t=e.renderer();return e.graph.filterNodes(n=>At(n)?!t.getNodeState(n).isHidden:!t.getNodeState(n).isHidden||e.S.supernodeHidden?.has(n))}function tL(e){return{kind:"node",id:e.id,type:"Supernode",label:e.label,supernode:!0,version:1,sources:[],properties:{
count:e.count,members:e.members.join(", "),community:e.community}}}function nL(e){return{kind:"link",id:e.id,type:e.label||(e.count>1?`\xD7${e.count}`:"meta"),label:e.count>1?`\xD7${e.count}`:Object.keys(e.types)[0]||"link",fromId:e.source,toId:e.target,directed:e.directed,meta:!0,version:1,sources:[],properties:{count:e.count,types:e.types,links:e.linkIds}}}function T0(e){let t=[];e.graph.forEachEdge(n=>{(Ui(n)||e.graph.getEdgeAttribute(n,"item")?.meta)&&t.push(n)});for(let n of t)e.graph.hasEdge(n)&&e.graph.dropEdge(n)}function aL(e){let t=[];e.graph.forEachNode(n=>{At(n)&&t.push(n)});for(let n of t)e.graph.hasNode(n)&&e.graph.dropNode(n)}function E0(e){let{S:t,graph:n}=e,a=t.supernodes||Na(),r=ch(e),i=uh(e),o=dh(e),s=Ll(a,{nodes:r,links:i,positions:o});t.supernodeHidden=new Set(s.hiddenMembers),
T0(e);let l=new Set(a.groups.map(c=>c.id));n.forEachNode(c=>{At(c)&&!l.has(c)&&n.hasNode(c)&&n.dropNode(c)});for(let c of a.groups){let u=tL(c);n.hasNode(c.id)?n.mergeNodeAttributes(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}):n.addNode(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}),e.restyleNode(c.id);let d=12+3.2*Math.sqrt(c.count);n.mergeNodeAttributes(c.id,{size:d,shape:"circle",label:`${c.label}`,color:e.S.style?.colors?.select||"#7C3AED"})}for(let c of s.metaEdges){if(!n.hasNode(c.source)||!n.hasNode(c.target))continue;let u=nL(c);n.addDirectedEdgeWithKey(c.id,c.source,c.target,{item:u,type:u.type}),e.restyleEdge(c.id),n.mergeEdgeAttributes(c.id,{size:Math.min(8,1.2+Math.log2(1+c.count)),label:u.label})}e.applyVisibility(),e.scheduleLabelPlan?.(),e.renderer()?.refresh?.(),
Hi(e)}function _0(e){let{S:t}=e;t.supernodes=Na(),t.supernodeHidden=new Set,T0(e),aL(e)}function Cr(e,t=[...e.S.selected],{community:n=null,kind:a="selection",label:r=null}={}){let{S:i}=e;i.supernodes||(i.supernodes=Na());let o=S0(i.supernodes,{ids:t,nodes:ch(e),links:uh(e),positions:dh(e),community:n,kind:a,label:r});return o.ok?(i.supernodes=o.state,E0(e),e.select(o.group.id),e.toast(`Grouped ${o.group.count} nodes into ${o.group.label}`),o.group):(e.toast(o.reason==="need at least two nodes"?"Select at least two nodes to group":o.reason),null)}function Rl(e,t){let{S:n,graph:a}=e;if(!n.supernodes)return null;let r=w0(n.supernodes,t,{nodes:ch(e),links:uh(e),positions:dh(e)});if(!r.ok)return null;n.supernodes=r.state;for(let[i,o]of Object.entries(r.group.memberPositions||{}))a.hasNode(i)&&
a.mergeNodeAttributes(i,{x:o.x,y:o.y,placed:!0});return E0(e),e.selectNodes(r.group.members),e.toast(`Expanded ${r.group.label}`),r.group}function Dl(e){let t=[...e.S.selected].filter(n=>At(n));if(!t.length){e.toast("Select a supernode to expand");return}for(let n of t)Rl(e,n)}async function rL(e){if(e.S.communityResult?.values)return e.S.communityResult.values;if(e.runAlgo){let t=await e.runAlgo("louvain",{scopeKind:"visible",channels:null,ask:!1});if(t?.values)return t.values}return null}async function Mr(e,t=null){let n=await rL(e);if(!n)return e.toast("Run Louvain or Leiden in Analyze to find communities"),null;let a=eL(e),r=[];for(let c of a)if(At(c)){let u=e.S.supernodes?.groups.find(d=>d.id===c);u&&r.push(...u.members)}else r.push(c);let i=Wi(n,r);if(!i.length)return e.toast("No com\
munities on the visible drawing"),null;let o=t;if(o==null){let c=[...e.S.selected][0],u=At(c)?e.S.supernodes?.groups.find(h=>h.id===c)?.members[0]:c,d=u==null?null:n instanceof Map?n.get(u):n[u];o=d??i[0].id}let s=b0(n,o,r),l=k0(s,e.S.supernodes,a.filter(c=>e.graph.hasNode(c)));return Cr(e,l,{community:o,kind:"community"})}function Hi(e){let t=Ar("#community-collapse-list");if(!t)return;let n=e.S.communityResult?.values;if(!n){t.innerHTML='<p class="muted small">Run Louvain or Leiden, then collapse a community into a supernode.</p>';return}let a=[];e.graph.forEachNode(i=>{if(At(i)){let o=e.S.supernodes?.groups.find(s=>s.id===i);o&&a.push(...o.members)}else e.S.supernodeHidden?.has(i)||a.push(i)});let r=Wi(n,a);t.innerHTML=r.map(i=>`<div class="community-collapse-row"><span>${i.label} \xB7 ${i.
count}</span><button type="button" data-community="${i.id}">Collapse community</button></div>`).join("")||'<p class="muted small">No communities on the visible drawing.</p>';for(let i of t.querySelectorAll("button[data-community]"))i.onclick=()=>Mr(e,i.dataset.community)}function A0(e,t){if(!At(t)||!e.graph.hasNode(t))return!1;let n=e.S.supernodes?.groups.find(o=>o.id===t),a=e.graph.getNodeAttribute(t,"item"),r=n?.members||[],i=Ar("#details");return i&&(i.innerHTML=`<h3>${a.label}</h3><p class="muted">Supernode \xB7 ${r.length} nodes</p>
    <p class="small">Double-click or use Expand supernode to put the members back where they were.</p>
    <ul class="small">${r.map(o=>`<li>${e.graph.hasNode(o)&&e.graph.getNodeAttribute(o,"item")?.label||o}</li>`).join("")}</ul>`),!0}function C0(e){e.S.supernodes||(e.S.supernodes=Na()),e.S.supernodeHidden||(e.S.supernodeHidden=new Set);let t=Ar("#group-selection"),n=Ar("#expand-supernode"),a=Ar("#collapse-community"),r=Ar("#bulk-group");t&&(t.onclick=()=>Cr(e)),n&&(n.onclick=()=>Dl(e)),a&&(a.onclick=()=>Mr(e)),r&&(r.onclick=()=>Cr(e)),Hi(e)}function M0(e){return At(e)}var hh=e=>document.querySelector(e);function iL(e){let t=[];return e.graph.forEachNode((n,a)=>{let r=a.item||{};r.supernode||t.push({id:n,type:r.type||a.nodeType||"",label:r.label||a.label||n,properties:r.properties||{},parent:r.parent,parentId:r.parentId,groupId:r.groupId})}),t}function oL(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{let o=a.item||{};o.meta||t.push({id:n,source:r,target:i,type:o.type||a.edgeType||""})}),t}function sL(e){let t=[];return e.graph.forEachNode(n=>{e.S.supernodeHidden?.has(n)||t.push(n)}),t}function un(e){let{S:t}=e;t.containers||(t.containers={on:!0,collapsed:new Set}),t.containers.collapsed||(t.containers.collapsed=new Set);let n=sL(e),a=Fd(iL(e),oL(e),{allowedIds:n,wrong:!!t.containers.wrong});return t.containers.forest=a,t.containerHidden=t.containers.
on?gb(a,t.containers.collapsed):new Set,a}function fh(e,t){let n=e.S.containers?.forest;if(!e.S.containers?.on||!n)return[];let a={};for(let r of t)a[r.id]=r.block||r;return Od(n,a,{collapsed:e.S.containers.collapsed,wrong:!!e.S.containers.wrong})}function L0(e,t,{text:n="#111827",panel:a="#FFFFFF"}={}){for(let r of t){let i=r.style||{};e.save(),e.fillStyle=i.fill||"rgba(47,95,138,0.12)",e.strokeStyle=i.stroke||"#2F5F8A",e.lineWidth=i.width||2,i.dash?.length&&e.setLineDash(i.dash),e.beginPath(),e.rect(r.x,r.y,r.w,r.h),e.fill(),e.stroke(),e.setLineDash([]);let o=r.collapsed?`${r.label} \xB7 ${r.childCount} hidden`:`${r.label} \xB7 ${r.childCount}`;e.font="bold 12px system-ui, sans-serif",e.textAlign="left",e.textBaseline="middle";let s=e.measureText(o).width;e.fillStyle=a,e.fillRect(r.x+6,r.
y+3,s+10,14),e.fillStyle=i.stroke||n,e.fillText(o,r.x+11,r.y+10),e.restore()}}function gh(e,t){let n=e.filter(a=>fb(t,a));return n.sort((a,r)=>r.depth-a.depth||a.w*a.h-r.w*r.h),n[0]||null}function ph(e,t,n,a,{includeParent:r=!0}={}){let i=e.S.containers?.forest;if(!e.S.containers?.on||!i)return[];let o={};e.graph.forEachNode((u,d)=>{Number.isFinite(d.x)&&Number.isFinite(d.y)&&(o[u]={x:d.x,y:d.y})});let s=pb(o,i,t,n,a,{wrong:!!e.S.containers.wrong}),l=[],c=r?[t,...kr(i,t)]:kr(i,t);for(let u of c)!s[u]||!e.graph.hasNode(u)||(e.graph.mergeNodeAttributes(u,{x:s[u].x,y:s[u].y,placed:!0}),l.push(u));return l}function Il(e,t){return e.S.containers||un(e),!e.S.containers.forest?.containers.some(a=>a.id===t)&&!fl(t)?!1:(e.S.containers.collapsed.add(t),un(e),e.applyVisibility(),e.scheduleLabelPlan?.(),
e.S.layout?.nested&&e.runLayout?.({full:!0}),!0)}function Pl(e,t){return e.S.containers?.collapsed?(e.S.containers.collapsed.delete(t),un(e),e.applyVisibility(),e.scheduleLabelPlan?.(),e.S.layout?.nested&&e.runLayout?.({full:!0}),!0):!1}function R0(e,t){return e.S.containers?.collapsed?.has(t)?Pl(e,t):Il(e,t)}function lL(e,t,n){let a=e.renderer?.();if(!a)return{dx:0,dy:0};let r=a.viewportToFramedGraph(t),i=a.viewportToFramedGraph(n);return{dx:i.x-r.x,dy:i.y-r.y}}function cL(e){let t=document.querySelector("#canvas");if(!t||t.dataset.containerPointer==="1")return;t.dataset.containerPointer="1";let n=null;t.addEventListener("mousedown",a=>{if(a.button!==0||!e.S.containers?.on)return;let r=t.getBoundingClientRect(),i={x:a.clientX-r.left,y:a.clientY-r.top},o=e.S.containerBoxes||[],s=gh(o,i);if(!s)
return;let l=e.renderer?.();if(l&&e.graph.hasNode(s.id)){let c=l.getNodeDisplayData(s.id);if(c){let u=l.framedGraphToViewport({x:c.x,y:c.y});if(Math.hypot(u.x-i.x,u.y-i.y)<18)return}}n={id:s.id,point:i,moved:!1}}),window.addEventListener("mousemove",a=>{if(!n)return;let r=t.getBoundingClientRect(),i={x:a.clientX-r.left,y:a.clientY-r.top},{dx:o,dy:s}=lL(e,n.point,i);!o&&!s||(n.moved=!0,ph(e,n.id,o,s,{includeParent:e.graph.hasNode(n.id)}),n.point=i,e.scheduleLabelPlan?.(),e.renderer?.()?.refresh?.())}),window.addEventListener("mouseup",()=>{n?.moved&&e.scheduleLabelPlan?.(),n=null})}function D0(e){e.S.containers||(e.S.containers={on:!0,collapsed:new Set,wrong:!1}),cL(e);let t=hh("#containers-on");t&&(t.checked=e.S.containers.on!==!1,t.onchange=()=>{e.S.containers.on=t.checked,un(e),e.applyVisibility(),
e.scheduleLabelPlan?.()});let n=hh("#collapse-container"),a=hh("#expand-container");n&&(n.onclick=()=>{let r=[...e.S.selected][0];!r||!Il(e,r)?e.toast?.("Select a container parent to collapse"):e.toast?.("Collapsed container")}),a&&(a.onclick=()=>{let r=[...e.S.selected][0];!r||!Pl(e,r)?e.toast?.("Select a collapsed container to expand"):e.toast?.("Expanded container")})}function I0(e,t){let a=e.S.containers?.forest?.containers.find(i=>i.id===t);return a?`<p class="muted small">Container \xB7 ${e.S.containers.collapsed.has(t)?"collapsed":"expanded"} \xB7 ${a.children.length} visible children \xB7 depth ${a.depth}</p>`:""}var nR=He(G0(),1),aR=He(rl(),1),rR=He(V0(),1),iR=He(xh(),1),oR=He(xh(),1),sR=He(fx(),1);var Lh={};ru(Lh,{degreeProfiles:()=>gx,profileSimilarity:()=>Mh,structuralSim:()=>YL});var KL=e=>{let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)n.s===n.t||!t.has(n.s)||!t.has(n.t)||(t.get(n.s).add(n.t),t.get(n.t).add(n.s));return t};function gx(e){let t=KL(e),n=new Map(e.nodes.map(r=>[r,t.get(r).size])),a=new Map;for(let r of e.nodes){let i=new Map;for(let o of t.get(r)){let s=n.get(o)||0;i.set(s,(i.get(s)||0)+1)}a.set(r,{degree:n.get(r),hist:i})}return a}function XL(e,t){if(!e.size&&!t.size)return 1;if(!e.size||!t.size)return 0;let n=0,a=0,r=0;for(let[i,o]of e){a+=o*o;let s=t.get(i);s&&(n+=o*s)}for(let i of t.values())r+=i*i;return a&&r?n/Math.sqrt(a*r):0}function Mh(e,t){if(!e||!t)return 0;let n=XL(e.hist,t.hist),a=e.degree===0&&t.degree===0?1:Math.min(e.degree,t.degree)/
Math.max(e.degree,t.degree,1);return n*a}function YL(e,{node:t=null,k:n=20}={}){let a=gx(e);if(t!=null){if(!a.has(t))throw Object.assign(new Error(`node ${t} is not in the scope`),{code:"bad_request"});let i=a.get(t),o={};for(let l of e.nodes)l!==t&&(o[l]=Mh(i,a.get(l)));let s=Object.entries(o).sort((l,c)=>c[1]-l[1]||(l[0]<c[0]?-1:1)).slice(0,Math.max(0,Number(n)||0));return{level:"node",values:Object.fromEntries(s),node:t,candidates:Math.max(0,e.nodes.length-1)}}let r={};for(let i of e.links)a.has(i.s)&&a.has(i.t)&&(r[i.id]=i.s===i.t?1:Mh(a.get(i.s),a.get(i.t)));return{level:"link",values:r}}var Rh={};ru(Rh,{degreeProfiles:()=>ZL,profileSimilarity:()=>JL,structuralSim:()=>QL});var mx=e=>{let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)n.s===n.t||!t.has(n.s)||!t.has(n.t)||(t.get(n.s).add(n.t),t.get(n.t).add(n.s));return t},px=(e,t)=>{if(!e.size&&!t.size)return 0;let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let i of a)r.has(i)&&n++;return n/(e.size+t.size-n)};function ZL(e){let t=mx(e);return new Map(e.nodes.map(n=>[n,{degree:t.get(n).size,hist:new Map}]))}function JL(){return 0}function QL(e,{node:t=null,k:n=20}={}){let a=mx(e);if(t!=null){if(!a.has(t))throw Object.assign(new Error(`node ${t} is not in the scope`),{code:"bad_request"});let i=a.get(t),o=new Set;for(let c of i)for(let u of a.get(c))u!==t&&o.add(u);let s={};for(let c of o)s[c]=px(i,a.get(c));let l=Object.
entries(s).sort((c,u)=>u[1]-c[1]||(c[0]<u[0]?-1:1)).slice(0,Math.max(0,Number(n)||0));return{level:"node",values:Object.fromEntries(l),node:t,candidates:o.size}}let r={};for(let i of e.links)a.has(i.s)&&a.has(i.t)&&(r[i.id]=i.s===i.t?1:px(a.get(i.s),a.get(i.t)));return{level:"link",values:r}}var eR=globalThis.process?.env?.STRUCTURAL_SIM_IMPL==="wrong"?"wrong":"correct",Dh=eR==="wrong"?Rh:Lh,m4=Dh.degreeProfiles,y4=Dh.profileSimilarity,tR=Dh.structuralSim;var lR={degree:{level:"node",kind:"numeric",title:"Degree",params:{}},pagerank:{level:"node",kind:"numeric",title:"PageRank",params:{alpha:.85,directed:!0}},betweenness:{level:"node",kind:"numeric",title:"Betweenness (exact up to exactMax nodes, sampled above)",params:{exactMax:2e3,samples:256,seed:1}},louvain:{level:"node",kind:"categorical",title:"Louvain communities",params:{resolution:1,seed:1}},leiden:{level:"node",kind:"categorical",title:"Leiden communities",params:{resolution:1,seed:1,iterations:2,theta:.01}},components:{level:"node",kind:"categorical",title:"Connected components",params:{}},shortest_path:{level:"node",kind:"numeric",title:"Shortest path / hop distance from a source",params:{source:null,target:null,weightProperty:null}},jaccard:{level:"link",kind:"numeric",title:"J\
accard similarity (per link, or top-k similar to one node)",params:{node:null,k:20}},structural_sim:{level:"link",kind:"numeric",title:"Role similarity (neighbourhood degree profiles, or top-k similar to one node)",params:{node:null,k:20}},eigenvector:{level:"node",kind:"numeric",title:"Eigenvector centrality",params:{directed:!1,maxIterations:100,tolerance:1e-6}},closeness:{level:"node",kind:"numeric",title:"Closeness centrality",params:{directed:!1}},clustering:{level:"node",kind:"numeric",title:"Clustering coefficient",params:{directed:!1}}},S4=Object.keys(lR);function vx(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Ih(e){let t=e.nodes,n=t.length,a=new Map(t.map((h,g)=>[
h,g])),r=new Map;for(let h of e.links){let g=a.get(h.s),p=a.get(h.t);if(g===void 0||p===void 0||g===p)continue;let y=Math.min(g,p),m=Math.max(g,p),v=y*n+m,b=Number.isFinite(h.w)?h.w:1;r.set(v,(r.get(v)||0)+b)}let i=new Int32Array(n);for(let h of r.keys())i[Math.floor(h/n)]++,i[h%n]++;let o=new Int32Array(n+1);for(let h=0;h<n;h++)o[h+1]=o[h]+i[h];let s=new Int32Array(o[n]),l=new Float64Array(o[n]),c=o.slice(0,n);for(let[h,g]of r){let p=Math.floor(h/n),y=h%n;s[c[p]]=y,l[c[p]++]=g,s[c[y]]=p,l[c[y]++]=g}let u=new Float64Array(n),d=0;for(let h=0;h<n;h++){let g=0;for(let p=o[h];p<o[h+1];p++)g+=l[p];u[h]=g,d+=g}return{n,ids:t,index:a,start:o,to:s,w:l,strength:u,m2:d}}function Ph(e){let t=Object.fromEntries(e.nodes.map(a=>[a,0])),n=new Set(e.nodes);for(let a of e.links)!n.has(a.s)||!n.has(a.t)||(t[a.s]++,t[a.t]++);return{values:t}}function bx(e,{exactMax:t=2e3,samples:n=256,seed:a=1}={}){let r=Ih(e),i=r.n,o=new Float64Array(i),s,l=!1;if(i<=t||n>=i)s=Array.from({length:i},(m,v)=>v);else{l=!0;let m=vx(a),v=Array.from({length:i},(b,x)=>x);for(let b=i-1;b>0;b--){let x=Math.floor(m()*(b+1));[v[b],v[x]]=[v[x],v[b]]}s=v.slice(0,n)}let c=new Float64Array(i),u=new Int32Array(i),d=new Float64Array(i),h=new Int32Array(i),g=new Int32Array(i);for(let m of s){u.fill(-1),c.fill(0),d.fill(0),u[m]=0,c[m]=1;let v=0,b=0,x=0;for(g[b++]=m;v<b;){let S=g[v++];h[x++]=S;for(let w=r.start[S];w<r.start[S+1];w++){let k=r.to[w];u[k]<0&&(u[k]=u[S]+1,g[b++]=k),u[k]===u[S]+1&&(c[k]+=c[S])}}for(let S=x-1;S>0;S--){let w=h[S];for(let k=r.start[w];k<r.start[w+1];k++){let E=r.to[k];u[E]===u[w]-1&&(d[E]+=c[E]/c[w]*(1+d[w]))}o[w]+=d[w]}}let p=i>2?1/((i-1)*
(i-2)):1;l&&(p*=i/s.length);let y={};for(let m=0;m<i;m++)y[r.ids[m]]=o[m]*p;return{values:y,approximate:l,samples:s.length,exactMax:t}}function cR(e,t,n=1,a=Ih(e)){if(!a.m2)return 0;let r=new Map,i=new Map;for(let s=0;s<a.n;s++){let l=t[a.ids[s]];i.set(l,(i.get(l)||0)+a.strength[s]);for(let c=a.start[s];c<a.start[s+1];c++)t[a.ids[a.to[c]]]===l&&r.set(l,(r.get(l)||0)+a.w[c])}let o=0;for(let[s,l]of i)o+=(r.get(s)||0)/a.m2-n*(l/a.m2)**2;return o}var yx=(e,t)=>{let n=new Map,a=new Map;t.forEach((s,l)=>{n.set(s,(n.get(s)||0)+1),a.has(s)||a.set(s,l)});let r=[...n.keys()].sort((s,l)=>n.get(l)-n.get(s)||a.get(s)-a.get(l)),i=new Map(r.map((s,l)=>[s,l])),o={};return e.forEach((s,l)=>{o[s]=i.get(t[l])}),{values:o,count:r.length,sizes:r.map(s=>n.get(s))}};function Hl(e,{resolution:t=1,seed:n=1,iterations:a=2,theta:r=.01,maxLevels:i=64}={}){let o=Ih(e),s=o.n,l=vx(n),c=t;if(!o.m2)return{...yx(e.nodes,e.nodes.map((p,y)=>y)),modularity:0};let u=o.m2,d=Int32Array.from({length:s},(g,p)=>p);for(let g=0;g<a;g++){let p=d.slice(),y={n:s,start:o.start,to:o.to,w:o.w,K:o.strength},m=d.slice(),v=Int32Array.from({length:s},(b,x)=>x);for(let b=0;b<i&&(m=dR(y,m,c,u,l),new Set(m).size!==y.n);b++){let S=hR(y,m,c,u,l,r);new Set(S).size===y.n&&(S=m);let{G:w,map:k}=fR(y,S),E=new Int32Array(w.n);for(let A=0;A<y.n;A++)E[k[A]]=m[A];for(let A=0;A<s;A++)v[A]=k[v[A]];y=w,m=E}for(let b=0;b<s;b++)d[b]=m[v[b]];if(d=Int32Array.from(Wl(d)),g>0&&p.every((b,x)=>b===d[x]))break}let h=yx(e.nodes,[...d]);return{...h,modularity:cR(e,h.values,c,o),params:{resolution:t,seed:n,iterations:a,
theta:r}}}function Wl(e){let t=new Map;return Array.from(e,n=>(t.has(n)||t.set(n,t.size),t.get(n)))}function uR(e,t){let n=Array.from({length:e},(a,r)=>r);for(let a=e-1;a>0;a--){let r=Math.floor(t()*(a+1));[n[a],n[r]]=[n[r],n[a]]}return n}function dR(e,t,n,a,r){let i=e.n,o=Wl(t),s=new Float64Array(i+1),l=[];for(let m=0;m<i;m++)s[o[m]]+=e.K[m];let c=new Uint8Array(i+1);for(let m of o)c[m]=1;for(let m=i-1;m>=0;m--)c[m]||l.push(m);let u=new Int32Array(i+1);for(let m of o)u[m]++;let d=uR(i,r),h=new Uint8Array(i).fill(1),g=0,p=new Float64Array(i+1),y=[];for(;g<d.length;){let m=d[g++];h[m]=0;let v=o[m],b=e.K[m];for(let w=e.start[m];w<e.start[m+1];w++){let k=o[e.to[w]];p[k]===0&&y.push(k),p[k]+=e.w[w]}s[v]-=b,u[v]--;let x=v,S=p[v]-n*b*s[v]/a;for(let w of y){if(w===v)continue;let k=p[w]-n*b*s[w]/a;
k>S+1e-12&&(S=k,x=w)}S<-1e-12&&u[v]>0&&(x=l.length?l.pop():v);for(let w of y)p[w]=0;if(y.length=0,s[x]+=b,u[x]++,u[v]===0&&v!==x&&l.push(v),x!==v){o[m]=x;for(let w=e.start[m];w<e.start[m+1];w++){let k=e.to[w];o[k]!==x&&!h[k]&&(h[k]=1,d.push(k))}}}return Int32Array.from(Wl(o))}function hR(e,t,n,a,r,i){let o=e.n,s=Int32Array.from({length:o},(y,m)=>m),l=Float64Array.from(e.K),c=new Int32Array(o).fill(1),u=new Float64Array(o),d=new Map;for(let y=0;y<o;y++)d.has(t[y])||d.set(t[y],[]),d.get(t[y]).push(y);let h=new Map;for(let[y,m]of d)h.set(y,m.reduce((v,b)=>v+e.K[b],0));for(let y=0;y<o;y++){let m=0;for(let v=e.start[y];v<e.start[y+1];v++){let b=e.to[v];b!==y&&t[b]===t[y]&&(m+=e.w[v])}u[y]=m}let g=new Float64Array(o),p=[];for(let[y,m]of d){if(m.length===1)continue;let v=h.get(y),b=m.filter(x=>u[x]>=
n*e.K[x]*(v-e.K[x])/a);for(let x=b.length-1;x>0;x--){let S=Math.floor(r()*(x+1));[b[x],b[S]]=[b[S],b[x]]}for(let x of b){if(c[s[x]]!==1)continue;for(let A=e.start[x];A<e.start[x+1];A++){let T=e.to[A];if(T===x||t[T]!==y)continue;let C=s[T];g[C]===0&&p.push(C),g[C]+=e.w[A]}let S=s[x],w=e.K[x],k=[[S,0]];for(let A of p){if(A===S||u[A]<n*l[A]*(v-l[A])/a)continue;let T=g[A]-n*w*l[A]/a;T>=0&&k.push([A,T])}let E=S;if(k.length>1){let A=Math.max(...k.map(_=>_[1])),T=k.map(([,_])=>Math.exp((_-A)/i)),C=T.reduce((_,L)=>_+L,0),M=r()*C;for(let _=0;_<k.length;_++)if(M-=T[_],M<=0){E=k[_][0];break}M>0&&(E=k[k.length-1][0])}if(E!==S){let A=g[E];u[E]=u[E]+u[S]-2*A,l[E]+=w,c[E]++,c[S]=0,l[S]=0,s[x]=E}for(let A of p)g[A]=0;p.length=0}}return Int32Array.from(Wl(s))}function fR(e,t){let n=Math.max(-1,...t)+1,a=new Float64Array(
n),r=Array.from({length:n},()=>new Map);for(let l=0;l<e.n;l++){let c=t[l];a[c]+=e.K[l];for(let u=e.start[l];u<e.start[l+1];u++){let d=t[e.to[u]];d!==c&&r[c].set(d,(r[c].get(d)||0)+e.w[u])}}let i=new Int32Array(n+1);for(let l=0;l<n;l++)i[l+1]=i[l]+r[l].size;let o=new Int32Array(i[n]),s=new Float64Array(i[n]);for(let l=0;l<n;l++){let c=i[l];for(let[u,d]of r[l])o[c]=u,s[c++]=d}return{G:{n,start:i,to:o,w:s,K:a},map:t}}var gR=typeof process<"u"&&process.env?.INSIGHTS_IMPL==="wrong",Fh=3.5,zh=3,wx=.5,kx=3,Tx=3,pR="sn:";function Ex(e){return String(e||"").startsWith(pR)}function mR(e){return String(typeof e=="string"||typeof e=="number"?e:e?.id??"")}function yR(e){return{id:e?.id!=null?String(e.id):null,s:String(e?.s??e?.source??e?.fromId??""),t:String(e?.t??e?.target??e?.toId??"")}}function vR(e={}){let t=new Set((e.hiddenIds||[]).map(String)),n=[],a=new Set;for(let i of e.nodes||[]){let o=mR(i);!o||t.has(o)||a.has(o)||(a.add(o),n.push(o))}let r=[];for(let[i,o]of(e.links||[]).entries()){let{id:s,s:l,t:c}=yR(o);!l||!c||l===c||!a.has(l)||!a.has(c)||r.push({id:s||`e${i}`,s:l,t:c})}return{nodes:n,links:r}}function bR(e,t){return e<t?`${e}\0${t}`:`${t}\0${e}`}function xR(e){let t=new Map(e.nodes.map(n=>[n,[]]));
for(let n of e.links)t.get(n.s).push({to:n.t,id:n.id}),t.get(n.t).push({to:n.s,id:n.id});return t}function Nh(e,{dropNode:t=null,dropLink:n=null}={}){let a=t?new Set([t]):null,r=new Map;for(let s of e.nodes)a?.has(s)||r.set(s,[]);for(let s of e.links)n&&s.id===n||!r.has(s.s)||!r.has(s.t)||(r.get(s.s).push(s.t),r.get(s.t).push(s.s));let i=new Set,o=0;for(let s of r.keys()){if(i.has(s))continue;o+=1;let l=[s];for(i.add(s);l.length;){let c=l.pop();for(let u of r.get(c))i.has(u)||(i.add(u),l.push(u))}}return o}function Oh(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function SR(e,t){return Oh(e.map(n=>Math.abs(n-t)))}function wR(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function xx(e,t){let n=Oh(
t),a=SR(t,n);if(a>0)return{z:.6745*(e-n)/a,median:n,scale:a,method:"mad"};let r=wR(t,n);return r>0?{z:(e-n)/(1.253314*r),median:n,scale:r,method:"meanAD"}:{z:0,median:n,scale:0,method:"flat"}}function ea(e,t){return t?typeof t=="function"?t(e)||e:t[e]||e:e}function Dr(e){return Number.isFinite(e)?Math.abs(e)>=100||Number.isInteger(e)?String(Math.round(e*1e3)/1e3):e.toFixed(3).replace(/0+$/,"").replace(/\.$/,""):String(e)}function kR(e){let t=xR(e),n=new Map,a=new Map,r=0,i=new Set,o=new Set;function s(l,c){n.set(l,r),a.set(l,r),r+=1;let u=0;for(let{to:d,id:h}of t.get(l))h!==c&&(n.has(d)?a.set(l,Math.min(a.get(l),n.get(d))):(u+=1,s(d,h),a.set(l,Math.min(a.get(l),a.get(d))),a.get(d)>n.get(l)&&o.add(h),c!=null&&a.get(d)>=n.get(l)&&i.add(l)));c==null&&u>1&&i.add(l)}for(let l of e.nodes)n.has(l)||
s(l,null);return{articulation:i,bridgeIds:o}}function TR(e,t){let{articulation:n,bridgeIds:a}=kR(e),r=Nh(e),i=[...n].sort().map(s=>{let l=Nh(e,{dropNode:s}),c=ea(s,t),u=Ex(s)?" supernode":"";return{kind:"bridge-node",id:s,nodeIds:[s],linkIds:[],explanation:`Removing ${c}${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}),o=e.links.filter(s=>a.has(s.id)).map(s=>{let l=Nh(e,{dropLink:s.id}),c=ea(s.s,t),u=ea(s.t,t);return{kind:"bridge-link",id:s.id,nodeIds:[s.s,s.t],linkIds:[s.id],explanation:`Removing the link between ${c} and ${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}).sort((s,l)=>s.id.localeCompare(l.id));return{nodes:i,links:o}}function ER(e,t){let n=e.nodes[0],a=n?[{kind:"bridge-node",id:n,nodeIds:[n],linkIds:[],explanation:`\
Wrong: ${ea(n,t)} is treated as a bridge.`,componentsAfter:0}]:[],r=e.links[0],i=r?[{kind:"bridge-link",id:r.id,nodeIds:[r.s,r.t],linkIds:[r.id],explanation:`Wrong: link ${r.id} is treated as a bridge.`,componentsAfter:0}]:[];return{nodes:a,links:i}}function _R(e,t){let n={nodes:e.nodes,links:e.links.map(l=>({...l,directed:!1}))},a=Ph(n).values,r=bx(n,{exactMax:4e3,samples:256,seed:1}).values,i=e.nodes.map(l=>a[l]||0),o=e.nodes.map(l=>r[l]||0),s=[];for(let l of e.nodes){let c=a[l]||0,u=r[l]||0,d=xx(c,i),h=xx(u,o),g=[];if(Math.abs(d.z)>=Fh){let p=d.z>0?"above":"below";g.push(`degree ${Dr(c)} is ${Dr(Math.abs(d.z))} robust deviations ${p} the typical ${Dr(d.median)}`)}if(Math.abs(h.z)>=Fh){let p=h.z>0?"above":"below";g.push(`betweenness ${Dr(u)} is ${Dr(Math.abs(h.z))} robust deviations ${p}\
 the typical ${Dr(h.median)}`)}g.length&&s.push({kind:"outlier",id:l,nodeIds:[l],linkIds:[],degree:c,betweenness:u,degreeZ:d.z,betweennessZ:h.z,score:Math.max(Math.abs(d.z),Math.abs(h.z)),explanation:`${ea(l,t)} is unusual: ${g.join("; ")}.`})}return s.sort((l,c)=>c.score-l.score||l.id.localeCompare(c.id))}function AR(e,t){let n={nodes:e.nodes,links:e.links},a=Ph(n).values,r=e.nodes.map(s=>a[s]||0),i=Oh(r),o=e.nodes.find(s=>(a[s]||0)===i)||e.nodes[0];return o?[{kind:"outlier",id:o,nodeIds:[o],linkIds:[],degree:a[o]||0,betweenness:0,degreeZ:0,betweennessZ:0,score:0,explanation:`Wrong: ${ea(o,t)} is flagged even though its degree is typical.`}]:[]}function _x(e,t){let n=new Set(e),a=new Set,r=0;for(let s of t){if(!n.has(s.s)||!n.has(s.t)||s.s===s.t)continue;let l=bR(s.s,s.t);a.has(l)||(a.add(
l),r+=1)}let i=e.length,o=i>1?i*(i-1)/2:0;return{edges:r,possible:o,density:o?r/o:0}}function CR(e){let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)t.get(n.s).add(n.t),t.get(n.t).add(n.s);return t}function MR(e,t=Tx){let n=CR(e),a=[],r=(i,o,s)=>{if(!o.size&&!s.size){i.length>=t&&a.push([...i].sort());return}let l=[...o,...s][0],c=n.get(l)||new Set;for(let u of[...o]){if(c.has(u))continue;let d=n.get(u)||new Set;r([...i,u],new Set([...o].filter(h=>d.has(h))),new Set([...s].filter(h=>d.has(h)))),o.delete(u),s.add(u)}};return r([],new Set(e.nodes),new Set),a}function Sx(e,t,n,a,r){let i=_x(t,n.links),o=t.slice(0,2).map(s=>ea(s,a)).join(", ");return{kind:"cluster",id:e,source:r,nodeIds:t,linkIds:n.links.filter(s=>t.includes(s.s)&&t.includes(s.t)).map(s=>s.id),size:t.length,edges:i.
edges,density:i.density,explanation:`${t.length} nodes including ${o} share ${i.edges} of ${i.possible} possible internal links (density ${i.density.toFixed(2)}).`}}function LR(e,t){if(e.nodes.length<zh)return[];let n={nodes:e.nodes,links:e.links.map(s=>({...s,directed:!1}))},a=Hl(n,{seed:1}).values,r=new Map;for(let s of e.nodes){let l=a[s];r.has(l)||r.set(l,[]),r.get(l).push(s)}let i=[],o=new Set;for(let[s,l]of r){if(l.sort(),l.length<zh)continue;let c=_x(l,e.links);if(c.density<wx||c.edges<kx)continue;let u=l.join("\0");o.add(u),i.push(Sx(`cluster:leiden:${s}`,l,e,t,"leiden"))}return MR(e).forEach((s,l)=>{let c=s.join("\0");o.has(c)||(o.add(c),i.push(Sx(`cluster:clique:${l}`,s,e,t,"clique")))}),i.sort((s,l)=>l.size-s.size||l.density-s.density||s.id.localeCompare(l.id))}function RR(e,t){
if(e.nodes.length<2)return[];let n=e.nodes.slice(0,2);return[{kind:"cluster",id:"cluster:wrong",community:0,nodeIds:n,linkIds:[],size:n.length,edges:0,density:0,explanation:`Wrong: ${n.map(a=>ea(a,t)).join(" and ")} are treated as a dense cluster.`}]}function Ax(e={},{labels:t=null,wrong:n=gR}={}){let a=vR(e),r=a.nodes.filter(Ex),i=n?ER(a,t):TR(a,t),o=n?AR(a,t):_R(a,t),s=n?RR(a,t):LR(a,t);return{graph:a,directed:!1,supernodes:r,rules:{connectivity:"undirected",outliers:`modified z-score |z| >= ${Fh} on degree or betweenness (MAD, or mean absolute deviation when MAD is 0)`,clusters:`Leiden communities with at least ${zh} nodes, internal density >= ${wx}, and at least ${kx} internal links, plus maximal cliques of at least ${Tx} nodes`,supernodes:"visible supernodes are analysed as single nod\
es; hidden members are left out"},bridges:i,outliers:o,clusters:s}}var Ir=e=>document.querySelector(e),Zi=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function DR(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];t.forEachNode(l=>{r.has(l)||a?.getNodeState(l)?.isHidden||i.push(l)});let o=new Set(i),s=[];return t.forEachEdge((l,c,u,d)=>{!o.has(u)||!o.has(d)||a?.getEdgeState(l)?.isHidden||s.push({id:l,s:u,t:d})}),{nodes:i,links:s}}function IR(e,t){if(!e)return null;let[n,a]=t.split("|");return n==="bridge-node"?e.bridges.nodes.find(r=>r.id===a)||null:n==="bridge-link"?e.bridges.links.find(r=>r.id===a)||null:n==="outlier"?e.outliers.find(r=>r.id===a)||null:n==="cluster"&&e.clusters.find(r=>r.id===a)||null}function jl(e,t,n,a){return t.length?`<div class="insight-h">${Zi(e)}</div>`+t.map(r=>{let i=n(r);return`<div cla\
ss="insight-item" data-insight="${Zi(i)}"><b>${Zi(a(r))}</b><div class="muted">${Zi(r.explanation)}</div></div>`}).join(""):`<p class="muted small">${Zi(e)}: none on the visible graph.</p>`}function ql(e){let t=Ir("#insights-list");if(!t)return;let n=e.S.insights;if(!n){t.innerHTML='<p class="muted small">Find bridges, outliers, and dense clusters on the visible graph.</p>';return}let a=i=>e.label?.(i)||i;t.innerHTML=`<p class="muted small">${n.graph.nodes.length} visible nodes \xB7 undirected connectivity \xB7 supernodes count as one node</p>`+jl("Bridge nodes",n.bridges.nodes,i=>`bridge-node|${i.id}`,i=>a(i.id))+jl("Bridge links",n.bridges.links,i=>`bridge-link|${i.id}`,i=>`${a(i.nodeIds[0])} \u2014 ${a(i.nodeIds[1])}`)+jl("Outliers",n.outliers,i=>`outlier|${i.id}`,i=>a(i.id))+jl("Dense \
clusters",n.clusters,i=>`cluster|${i.id}`,i=>`${i.size} nodes`);let r=e.S.insightKey;r&&t.querySelector(`[data-insight="${CSS.escape(r)}"]`)?.classList.add("on")}function Gh(e){let t=DR(e),n=Ax(t,{labels:a=>e.label?.(a)||a});return e.S.insights=n,e.S.insightKey=null,e.S.insightIds=null,ql(e),e.toast?.(`${n.bridges.nodes.length+n.bridges.links.length} bridges, ${n.outliers.length} outliers, ${n.clusters.length} dense clusters`),n}function Bh(e,t){let n=IR(e.S.insights,t);if(!n)return null;e.S.insightKey=t,e.S.insightIds={nodeIds:n.nodeIds.filter(i=>e.graph.hasNode(i)),linkIds:n.linkIds.filter(i=>e.graph.hasEdge(i))},e.S.pathIds=null,e.S.motifIds=null,e.S.motifKey=null,e.S.selected=new Set(e.S.insightIds.nodeIds),e.S.selectedLinks=new Set(e.S.insightIds.linkIds),e.applyHighlight();let a=e.S.
insightIds.nodeIds;a.length===1&&e.graph.hasNode(a[0])?e.fitCamera?.([a[0],...e.graph.neighbors(a[0])]):a.length>1&&e.fitCamera?.(a),ql(e);let r=Ir("#insights-detail");return r&&(r.textContent=n.explanation),n}function PR(e){e.S.insights=null,e.S.insightKey=null,e.S.insightIds=null;let t=Ir("#insights-detail");t&&(t.textContent=""),ql(e),e.applyHighlight()}function Cx(e){let t=Ir("#insights-run");t&&(t.onclick=()=>Gh(e));let n=Ir("#insights-clear");n&&(n.onclick=()=>PR(e));let a=Ir("#insights-list");a&&(a.onclick=r=>{let i=r.target.closest("[data-insight]");i&&Bh(e,i.dataset.insight)}),ql(e)}var Pr=e=>document.querySelector(e);function NR(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];return t.forEachNode(o=>{r.has(o)||a?.getNodeState(o)?.isHidden||i.push(o)}),i}function Ji(e,{bad:t=!1}={}){let n=Pr("#ask-answer"),a=Pr("#ask-banner");if(n&&(n.textContent=e||"",n.classList.toggle("bad",!!t)),a){a.hidden=!e;let r=String(e||"").split(/(?<=\.)\s/)[0]||e||"";a.textContent=r.length>180?`${r.slice(0,177)}\u2026`:r,a.title=e||"",a.classList.toggle("bad",!!t)}}function FR(e,t){let n=(t.nodeIds||t.ids||[]).filter(r=>e.graph.hasNode(r)),a=(t.linkIds||[]).filter(r=>e.graph.hasEdge(r));if(e.S.insightIds=n.length||a.length?{nodeIds:n,linkIds:a}:null,e.S.insightKey=n.length||a.length?"ask":null,e.S.motifIds=null,e.S.motifKey=null,e.S.pathIds=null,e.S.selected=new Set(
n),e.S.selectedLinks=new Set(a),t.values&&t.encode==="size-color"&&e.mapTo){let r=t.values;e.mapTo("size",{algo:t.metric||"ask",kind:"numeric",level:"node",values:r,request:{scopeKind:"visible"}}),e.mapTo("color",{algo:t.metric||"ask",kind:"numeric",level:"node",values:r,request:{scopeKind:"visible"}})}else e.clearEncodings?.();e.applyHighlight(),n.length===1?e.fitCamera?.([n[0],...e.graph.neighbors(n[0])]):n.length>1&&e.fitCamera?.(n)}async function Vl(e,t){let n=String(t||"").trim();if(!n)return Ji("Type a question first.",{bad:!0}),null;let a=NR(e),r=await e.send("/api/explore/nl-ask",{question:n,ids:a}),i=(r.ids||r.nodeIds||[]).filter(o=>!e.graph.hasNode(o));if(i.length&&e.addItems&&r.items?.length)e.addItems(r.items);else if(i.length&&e.searchGraph)for(let o of i.slice(0,20)){let s=o;
try{await e.searchGraph(s)}catch{}}return Ji(r.answer||"No answer.",{bad:r.understood===!1||r.missing}),FR(e,r),r}function zR(e){let t=Pr("#ask");t&&(t.value=""),Ji(""),e.S.insightIds=null,e.S.insightKey=null,e.clearEncodings?.(),e.applyHighlight()}function Mx(e){let t=Pr("#ask"),n=Pr("#ask-run");if(!t||!n)return;n.onclick=()=>Vl(e,t.value).catch(r=>Ji(r.message,{bad:!0})),t.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),Vl(e,t.value).catch(i=>Ji(i.message,{bad:!0})))};let a=Pr("#ask-clear");a&&(a.onclick=()=>zR(e))}var za=e=>document.querySelector(e),Uh=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Wh=null,Ix=null,Kl=null,Hh=null;function Lx(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];return t.forEachNode(o=>{if(!r.has(o)){if(n.scale?.hidden?.has(o)){i.push(o);return}a?.getNodeState(o)?.isHidden||i.push(o)}}),i.sort(),i}function Rx(e){return e.join("\0")}function Dx(e,t,{hidden:n=!1}={}){let a=za("#layout-reco");if(a){if(n||!t){a.hidden=!0,a.innerHTML="";return}a.hidden=!1,a.innerHTML=`<p class="small"><b>Suggested layout: ${Uh(t.layout)}</b></p>
    <p class="small" id="layout-reco-reason">${Uh(t.reason)}</p>
    <div class="row"><button type="button" id="layout-reco-apply">Apply</button><button type="button" id="layout-reco-ignore">Ignore</button></div>`,za("#layout-reco-apply").onclick=()=>jh(e,t).catch(r=>e.toast?.(r.message)),za("#layout-reco-ignore").onclick=()=>OR()}}function OR(){Wh=Ix;let e=za("#layout-reco");e&&(e.hidden=!0,e.innerHTML="")}async function jh(e,t=Hh){if(!t?.layout)return null;await e.applyRecommendation(t);let n=za("#layout-reco");return n&&!n.hidden&&(n.querySelector(".layout-reco-applied")||n.insertAdjacentHTML("beforeend",'<p class="muted small layout-reco-applied">Applied. Layout controls stay available.</p>')),t}async function Qi(e){let t=Lx(e),n=Rx(t);if(Ix=n,Wh&&Wh===n)return Dx(e,null,{hidden:!0}),null;if(Kl===n)return Hh;Kl=n;try{let a=await e.send("/api/explore\
/layout-recommend",{ids:t});return Rx(Lx(e))!==n||(Hh=a,Dx(e,a)),a}catch(a){let r=za("#layout-reco");return r&&(r.hidden=!1,r.innerHTML=`<p class="small bad">${Uh(a.message||"Could not suggest a layout.")}</p>`),null}finally{Kl===n&&(Kl=null)}}var $h=null;function Px(e){$h||($h=setTimeout(()=>{$h=null,Qi(e).catch(()=>{})},350))}function Nx(e){za("#layout-reco")&&Qi(e).catch(()=>{})}var GR=typeof process<"u"&&process.env?.MOTIFS_IMPL==="wrong",qh=3,Vh=4,BR=400,zx=8e3,$R=400,UR="sn:",Kh=[{id:"triangle",name:"Triangle",directed:!1,explanation:"Three nodes with a link between every pair (closed triple). Direction is ignored."},{id:"open-triad",name:"Open triad",directed:!1,explanation:"A node linked to two others that are not linked to each other. Direction is ignored."},{id:"star",name:"Star",directed:!1,explanation:"A centre linked to at least three leaves, with no links among those leaves. Direction is ignored."},{id:"hub",name:"Hub",directed:!1,explanation:"A node with undirected degree at least 4, shown with its neighbours. Direction is ignored."},{id:"square",name:"Square",directed:!1,explanation:"Four nodes joined in a 4-cycle. Chords are allowed. Direction is ign\
ored."},{id:"feed-forward",name:"Feed-forward loop",directed:!0,explanation:"A \u2192 B, B \u2192 C, and A \u2192 C: a shortcut over a two-step path. Link direction matters."},{id:"directed-cycle",name:"Directed 3-cycle",directed:!0,explanation:"A \u2192 B \u2192 C \u2192 A. Link direction matters."},{id:"chain",name:"Directed chain",directed:!0,explanation:"A \u2192 B \u2192 C with three distinct nodes. Link direction matters."}];function WR(e){return String(e||"").startsWith(UR)}function HR(e){return String(typeof e=="string"||typeof e=="number"?e:e?.id??"")}function jR(e){return{id:e?.id!=null?String(e.id):null,s:String(e?.s??e?.source??e?.fromId??""),t:String(e?.t??e?.target??e?.toId??""),directed:e?.directed!==!1}}function Ox(e,t){return e<t?`${e}\0${t}`:`${t}\0${e}`}function Xl(e,t){
return`${e}\0${t}`}function qR(e={}){let t=new Set((e.hiddenIds||[]).map(String)),n=[],a=new Set;for(let i of e.nodes||[]){let o=HR(i);!o||t.has(o)||a.has(o)||(a.add(o),n.push(o))}let r=[];for(let[i,o]of(e.links||[]).entries()){let{id:s,s:l,t:c,directed:u}=jR(o);!l||!c||l===c||!a.has(l)||!a.has(c)||r.push({id:s||`e${i}`,s:l,t:c,directed:u})}return{nodes:n,links:r}}function Fx(e,t,n){let a=e.get(t);a&&a.add(n)}function VR(e){let t=new Map(e.nodes.map(o=>[o,new Set])),n=new Map(e.nodes.map(o=>[o,new Set])),a=new Map(e.nodes.map(o=>[o,new Set])),r=new Map,i=new Map;for(let o of e.links){Fx(t,o.s,o.t),Fx(t,o.t,o.s);let s=Ox(o.s,o.t);if(r.has(s)||r.set(s,[]),r.get(s).push(o.id),o.directed){n.get(o.s).add(o.t),a.get(o.t).add(o.s);let l=Xl(o.s,o.t);i.has(l)||i.set(l,[]),i.get(l).push(o.id)}else{n.
get(o.s).add(o.t),n.get(o.t).add(o.s),a.get(o.s).add(o.t),a.get(o.t).add(o.s);for(let l of[Xl(o.s,o.t),Xl(o.t,o.s)])i.has(l)||i.set(l,[]),i.get(l).push(o.id)}}return{undirected:t,out:n,inn:a,pairLinks:r,arcLinks:i}}function KR(e,t){let n=new Set(t);return e.links.filter(a=>n.has(a.s)&&n.has(a.t)).map(a=>a.id)}function eo(e,t){let n=[];for(let a=0;a<t.length;a++)for(let r=a+1;r<t.length;r++){let i=e.pairLinks.get(Ox(t[a],t[r]));i&&n.push(...i)}return n}function Xh(e,t){let n=[],a=new Set;for(let[r,i]of t)for(let o of e.arcLinks.get(Xl(r,i))||[])a.has(o)||(a.add(o),n.push(o));return n}function Qe(e,t){return t?typeof t=="function"?t(e)||e:t[e]||e:e}function Yh(e,t){return e.map(n=>Qe(n,t)).join(", ")}function Rn(e,t,n,a,r,i={}){return{kind:e,id:t,nodeIds:n,linkIds:a,explanation:r,...i}}function Gx(e,{
directed:t=!1}={}){let n=e.length,a=null,r=t?[e]:[e,[...e].reverse()];for(let i of r)for(let o=0;o<n;o++){let l=[...i.slice(o),...i.slice(0,o)].join("\0");(a==null||l<a)&&(a=l)}return a.split("\0")}function ta(e,t){return Date.now()-e>t}function na(e,t,n,a,r){return e.length>=n?(a[r]=!0,!1):(e.push(t),!0)}function XR(e,t,n,a,r,i,o){let s=[],l=new Set,c=[...e.nodes].sort();for(let u of c){if(ta(i,o)){r.triangle=!0,r.time=!0;break}let d=[...t.undirected.get(u)||[]].filter(h=>h>u).sort();for(let h=0;h<d.length;h++){let g=d[h],p=t.undirected.get(g)||new Set;for(let y=h+1;y<d.length;y++){let m=d[y];if(!p.has(m))continue;let v=`${u}\0${g}\0${m}`;if(l.has(v))continue;l.add(v);let b=[u,g,m],x=Rn("triangle",`triangle:${v}`,b,eo(t,b),`${Yh(b,n)} form a triangle: each pair is linked.`);if(!na(s,x,a,r,
"triangle"))return s}}}return s}function YR(e,t,n,a,r,i,o){let s=[],l=[...e.nodes].sort();for(let c of l){if(ta(i,o)){r["open-triad"]=!0,r.time=!0;break}let u=[...t.undirected.get(c)||[]].sort();for(let d=0;d<u.length;d++){let h=u[d],g=t.undirected.get(h)||new Set;for(let p=d+1;p<u.length;p++){let y=u[p];if(g.has(y))continue;let m=[c,h,y],v=Rn("open-triad",`open-triad:${c}\0${h}\0${y}`,m,eo(t,m),`${Qe(c,n)} is linked to ${Qe(h,n)} and ${Qe(y,n)}, which are not linked to each other.`);if(!na(s,v,a,r,"open-triad"))return s}}}return s}function ZR(e,t){for(let n=0;n<t.length;n++){let a=e.undirected.get(t[n])||new Set;for(let r=n+1;r<t.length;r++)if(a.has(t[r]))return!1}return!0}function JR(e,t,n,a,r,i,o){let s=[],l=e.nodes.map(c=>({id:c,deg:(t.undirected.get(c)||new Set).size})).filter(c=>c.deg>=
qh).sort((c,u)=>u.deg-c.deg||c.id.localeCompare(u.id));for(let{id:c}of l){if(ta(i,o)){r.star=!0,r.time=!0;break}let u=[...t.undirected.get(c)||[]].sort();if(!ZR(t,u))continue;let d=[c,...u],h=Rn("star",`star:${c}`,d,eo(t,d),`${Qe(c,n)} is a star centre with ${u.length} leaves and no links among those leaves.`,{leaves:u.length});if(!na(s,h,a,r,"star"))return s}return s}function QR(e,t,n,a,r,i,o){let s=[],l=e.nodes.map(c=>({id:c,deg:(t.undirected.get(c)||new Set).size})).filter(c=>c.deg>=Vh).sort((c,u)=>u.deg-c.deg||c.id.localeCompare(u.id));for(let{id:c,deg:u}of l){if(ta(i,o)){r.hub=!0,r.time=!0;break}let d=[...t.undirected.get(c)||[]].sort(),h=[c,...d],g=Rn("hub",`hub:${c}`,h,eo(t,[c,...d]),`${Qe(c,n)} is a hub with undirected degree ${u}.`,{degree:u});if(!na(s,g,a,r,"hub"))return s}return s}
function eD(e,t,n,a,r,i,o){let s=[];if(e.nodes.length>zx)return r.square=!0,r.squareSkipped=!0,s;let l=new Set,c=[...e.nodes].sort();for(let u of c){if(ta(i,o)){r.square=!0,r.time=!0;break}let d=[...t.undirected.get(u)||[]].sort();for(let h=0;h<d.length;h++){let g=d[h],p=t.undirected.get(g)||new Set;for(let y=h+1;y<d.length;y++){let m=d[y],v=t.undirected.get(m)||new Set,b=p.size<v.size?p:v,x=b===p?v:p;for(let S of b){if(S===u||S===g||S===m||!x.has(S))continue;let w=Gx([g,u,m,S]),k=w.join("\0");if(l.has(k))continue;l.add(k);let E=Rn("square",`square:${k}`,w,eo(t,w),`${Yh(w,n)} form a 4-cycle.`);if(!na(s,E,a,r,"square"))return s}}}}return s}function tD(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(ta(i,o)){r["feed-forward"]=!0,r.time=!0;break}for(let u of[...t.out.get(
c)||[]].sort())if(u!==c)for(let d of t.out.get(u)||[]){if(d===c||d===u||!(t.out.get(c)||new Set).has(d))continue;let h=`${c}\0${u}\0${d}`;if(l.has(h))continue;l.add(h);let g=[c,u,d],p=Rn("feed-forward",`feed-forward:${h}`,g,Xh(t,[[c,u],[u,d],[c,d]]),`${Qe(c,n)} \u2192 ${Qe(u,n)} \u2192 ${Qe(d,n)}, with a shortcut ${Qe(c,n)} \u2192 ${Qe(d,n)}.`);if(!na(s,p,a,r,"feed-forward"))return s}}return s}function nD(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(ta(i,o)){r["directed-cycle"]=!0,r.time=!0;break}for(let u of t.out.get(c)||[])if(!(u<=c))for(let d of t.out.get(u)||[]){if(d===c||d===u||d<=c||!(t.out.get(d)||new Set).has(c))continue;let h=Gx([c,u,d],{directed:!0}),g=h.join("\0");if(l.has(g))continue;l.add(g);let p=Rn("directed-cycle",`directed-cycle:${g}`,h,Xh(t,[[h[0],
h[1]],[h[1],h[2]],[h[2],h[0]]]),`${Qe(h[0],n)} \u2192 ${Qe(h[1],n)} \u2192 ${Qe(h[2],n)} \u2192 ${Qe(h[0],n)}.`);if(!na(s,p,a,r,"directed-cycle"))return s}}return s}function aD(e,t,n,a,r,i,o){let s=[],l=new Set;for(let c of[...e.nodes].sort()){if(ta(i,o)){r.chain=!0,r.time=!0;break}for(let u of[...t.out.get(c)||[]].sort())if(u!==c)for(let d of[...t.out.get(u)||[]].sort()){if(d===c||d===u)continue;let h=`${c}\0${u}\0${d}`;if(l.has(h))continue;l.add(h);let g=[c,u,d],p=Rn("chain",`chain:${h}`,g,Xh(t,[[c,u],[u,d]]),`${Qe(c,n)} \u2192 ${Qe(u,n)} \u2192 ${Qe(d,n)}.`);if(!na(s,p,a,r,"chain"))return s}}return s}function rD(e,t){let n=new Map(e.nodes.map(i=>[i,new Set]));for(let i of e.links)n.get(i.s)?.add(i.t),n.get(i.t)?.add(i.s);let a=[];for(let i of e.nodes){let o=[...n.get(i)||[]];for(let s=0;s<
o.length;s++)for(let l=s+1;l<o.length;l++){let c=[o[s],i,o[l]].sort();a.push(Rn("triangle",`triangle:wrong:${c.join("\0")}:${a.length}`,c,KR(e,c),`Wrong: ${Yh(c,t)} counted as a triangle without requiring the closing link.`))}}let r=[];return{triangle:a,"open-triad":r,star:r,hub:r,square:r,"feed-forward":a.map((i,o)=>({...i,kind:"feed-forward",id:`feed-forward:wrong:${o}`})),"directed-cycle":r,chain:r}}function iD(e,t){let n={};for(let a of e.nodes)n[a]={triangle:0,"open-triad":0,star:0,hub:0,square:0,"feed-forward":0,"directed-cycle":0,chain:0};for(let a of Kh)for(let r of t[a.id]||[])for(let i of r.nodeIds)n[i]&&(n[i][a.id]+=1);return n}function oD(e,t){let n=[];for(let a of Kh){let r=(t[a.id]||[]).filter(i=>i.nodeIds.includes(e));r.length&&n.push({type:a.id,name:a.name,count:r.length,instanceIds:r.
map(i=>i.id)})}return n}function Bx(e={},{labels:t=null,wrong:n=GR,cap:a=BR,timeBudgetMs:r=$R}={}){let i=qR(e),o=i.nodes.filter(WR),s={},l=Date.now(),c=VR(i),u=n?rD(i,t):{triangle:XR(i,c,t,a,s,l,r),"open-triad":YR(i,c,t,a,s,l,r),star:JR(i,c,t,a,s,l,r),hub:QR(i,c,t,a,s,l,r),square:eD(i,c,t,a,s,l,r),"feed-forward":tD(i,c,t,a,s,l,r),"directed-cycle":nD(i,c,t,a,s,l,r),chain:aD(i,c,t,a,s,l,r)},d=Kh.map(h=>({...h,count:(u[h.id]||[]).length,truncated:!!s[h.id],instances:u[h.id]||[]}));return{graph:i,supernodes:o,types:d,byType:u,participation:iD(i,u),membershipOf:h=>oD(h,u),truncated:Object.keys(s).some(h=>s[h]),caps:{perType:a,timeBudgetMs:r,squaresSkippedAbove:zx,starMinLeaves:qh,hubMinDegree:Vh},flags:s,rules:{selfLinks:"ignored",parallelLinks:"collapsed for detection; every parallel link amon\
g the motif nodes is highlighted",undirected:"triangles, open triads, stars, hubs, and squares treat links as undirected",directed:"feed-forward loops, directed 3-cycles, and chains use link direction; undirected links count both ways",triangle:"three nodes with an undirected link between every pair",openTriad:"exactly two of the three undirected pairs are linked",star:`centre with at least ${qh} neighbours and no links among those neighbours`,hub:`undirected degree at least ${Vh}`,square:"four distinct nodes with undirected edges forming a cycle; chords allowed",feedForward:"directed arcs A\u2192B, B\u2192C, and A\u2192C",directedCycle:"directed arcs A\u2192B, B\u2192C, and C\u2192A",chain:"directed path A\u2192B\u2192C on three distinct nodes",supernodes:"visible supernodes are analysed \
as single nodes; hidden members are left out",cap:`at most ${a} instances per motif type; enumeration also stops after ${r} ms`},ms:Date.now()-l}}function $x(e,{typeId:t=null,instanceId:n=null,allOfType:a=!1}={}){if(!e)return{nodeIds:[],linkIds:[]};let r=[];if(n)for(let s of e.types){let l=s.instances.find(c=>c.id===n);if(l){r=[l];break}}else a&&t&&(r=e.byType[t]||[]);let i=new Set,o=new Set;for(let s of r){for(let l of s.nodeIds)i.add(l);for(let l of s.linkIds)o.add(l)}return{nodeIds:[...i],linkIds:[...o]}}function Ux(e,t="triangle"){let n={};if(!e?.participation)return n;for(let[a,r]of Object.entries(e.participation))n[a]=r[t]||0;return n}var ct=e=>document.querySelector(e),Nr=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Zh=60;function sD(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];t.forEachNode(l=>{r.has(l)||a?.getNodeState(l)?.isHidden||i.push(l)});let o=new Set(i),s=[];return t.forEachEdge((l,c,u,d)=>{if(!o.has(u)||!o.has(d)||a?.getEdgeState(l)?.isHidden)return;let h=c.item||{};s.push({id:l,s:u,t:d,directed:h.directed!==!1})}),{nodes:i,links:s}}function Hx(e,t){return e?.types.find(n=>n.id===t)||null}function lD(e,t){if(!e)return null;for(let n of e.types){let a=n.instances.find(r=>r.id===t);if(a)return a}return null}function cD(e){let t=e.S.motifs;if(!t)return[];let n=e.S.motifType;return n&&t.byType[n]?t.byType[n]:t.types.flatMap(a=>a.instances)}function jx(e,t,{key:n=null,
typeId:a=null,all:r=!1}={}){e.S.motifKey=n,e.S.motifType=a,e.S.motifAll=r,e.S.motifIds={nodeIds:t.nodeIds.filter(o=>e.graph.hasNode(o)),linkIds:t.linkIds.filter(o=>e.graph.hasEdge(o))},e.S.pathIds=null,e.S.insightIds=null,e.S.insightKey=null,e.S.selected=new Set(e.S.motifIds.nodeIds),e.S.selectedLinks=new Set(e.S.motifIds.linkIds),e.applyHighlight();let i=e.S.motifIds.nodeIds;i.length===1&&e.graph.hasNode(i[0])?e.fitCamera?.([i[0],...e.graph.neighbors(i[0])]):i.length>1&&e.fitCamera?.(i)}function to(e){let t=ct("#motifs-list");if(!t)return;let n=e.S.motifs;if(!n){t.innerHTML='<p class="muted small">Find triangles and other small repeated patterns on the visible graph.</p>';let s=ct("#motifs-selected");s&&(s.textContent="");return}let a=s=>e.label?.(s)||s,r=n.truncated?` \xB7 capped at ${n.
caps.perType} per type or ${n.caps.timeBudgetMs} ms`:"",i=`<p class="muted small">${n.graph.nodes.length} visible nodes \xB7 self-links ignored \xB7 parallel links collapsed${r}</p>`;for(let s of n.types){let l=s.truncated?"+":"";if(i+=`<div class="motif-h"><span>${Nr(s.name)} \xB7 ${s.count}${l}</span><button type="button" class="motif-all" data-motif-all="${Nr(s.id)}" title="Highlight every ${Nr(s.name)} instance">All</button></div>`,i+=`<p class="muted small">${Nr(s.explanation)}</p>`,!s.instances.length){i+='<p class="muted small">None on the visible graph.</p>';continue}let c=s.instances.slice(0,Zh);i+=c.map(u=>{let d=u.nodeIds.map(h=>a(h)).join(" \xB7 ");return`<div class="motif-item" data-motif="${Nr(u.id)}"><b>${Nr(d)}</b></div>`}).join(""),s.instances.length>Zh&&(i+=`<p class="mut\
ed small">Showing ${Zh} of ${s.instances.length}. Prev/Next steps through every stored instance.</p>`)}t.innerHTML=i;let o=e.S.motifKey;o&&t.querySelector(`[data-motif="${CSS.escape(o)}"]`)?.classList.add("on"),Jh(e)}function Jh(e){let t=ct("#motifs-selected");if(!t)return;let n=e.S.motifs,a=[...e.S.selected||[]];if(!n||a.length!==1){t.textContent="";return}let r=n.membershipOf(a[0]),i=e.label?.(a[0])||a[0];if(!r.length){t.textContent=`${i} is in none of the stored motifs.`;return}t.textContent=`${i}: `+r.map(o=>`${o.count} ${o.name}`).join(", ")}function Qh(e){let t=sD(e),n=Bx(t,{labels:r=>e.label?.(r)||r});e.S.motifs=n,e.S.motifKey=null,e.S.motifType=null,e.S.motifAll=!1,e.S.motifIds=null,to(e);let a=n.types.filter(r=>r.count).map(r=>`${r.count} ${r.name.toLowerCase()}`).join(", ");return e.
toast?.(a||"No motifs on the visible graph"),n}function Zl(e,t){let n=lD(e.S.motifs,t);if(!n)return null;jx(e,{nodeIds:n.nodeIds,linkIds:n.linkIds},{key:n.id,typeId:n.kind,all:!1}),to(e);let a=ct("#motifs-detail");return a&&(a.textContent=n.explanation),n}function ef(e,t){let n=Hx(e.S.motifs,t);if(!n)return null;let a=$x(e.S.motifs,{typeId:t,allOfType:!0});jx(e,a,{key:null,typeId:t,all:!0}),to(e);let r=ct("#motifs-detail");return r&&(r.textContent=n.count?`Highlighting all ${n.count} ${n.name.toLowerCase()} instance${n.count===1?"":"s"}.`:`No ${n.name.toLowerCase()} instances on the visible graph.`),n}function Yl(e,t){let n=cD(e);if(!n.length)return null;let a=n.findIndex(i=>i.id===e.S.motifKey),r=a<0?t>0?0:n.length-1:(a+t+n.length)%n.length;return Zl(e,n[r].id)}function uD(e){e.S.motifs=null,
e.S.motifKey=null,e.S.motifType=null,e.S.motifAll=!1,e.S.motifIds=null;let t=ct("#motifs-detail");t&&(t.textContent="");let n=ct("#motifs-selected");n&&(n.textContent=""),to(e),e.applyHighlight()}function Wx(e,t,n="triangle"){let a=e.S.motifs;if(!a)return e.toast?.("Find motifs first"),null;let r=Ux(a,n),i=Hx(a,n);return e.mapTo?.(t,{algo:`${i?.name||n} count`,runId:`motifs:${n}`,kind:"numeric",level:"node",values:r,request:{algo:`motifs:${n}`,scopeKind:"visible"}}),r}function qx(e){let t=ct("#motifs-run");t&&(t.onclick=()=>Qh(e));let n=ct("#motifs-clear");n&&(n.onclick=()=>uD(e));let a=ct("#motifs-prev");a&&(a.onclick=()=>Yl(e,-1));let r=ct("#motifs-next");r&&(r.onclick=()=>Yl(e,1));let i=ct("#motifs-map-size");i&&(i.onclick=()=>Wx(e,"size",ct("#motifs-map-type")?.value||"triangle"));let o=ct(
"#motifs-map-color");o&&(o.onclick=()=>Wx(e,"color",ct("#motifs-map-type")?.value||"triangle"));let s=ct("#motifs-list");s&&(s.onclick=l=>{let c=l.target.closest("[data-motif-all]");if(c){ef(e,c.dataset.motifAll);return}let u=l.target.closest("[data-motif]");u&&Zl(e,u.dataset.motif)}),to(e)}var Jl=typeof process<"u"&&process.env?.TEMPORAL_IMPL==="wrong",Fr=1e3,Vx=20,dD=400,tf=[.5,1,2,4];function Xx(e){if(e==null||e==="")return null;if(typeof e=="number"&&Number.isFinite(e))return e<1e11?e*1e3:e;let t=Date.parse(e);return Number.isNaN(t)?null:t}function hD(e){return e?Xx(e.eventTime||e.updatedAt):null}function nf(e){if(!e)return null;let t=hD(e);if(t!=null)return t;let n=e.properties||{};return Xx(n.date??n.time??n.ts??n.timestamp)}function Oa(e){let t=Number(e);return!Number.isFinite(t)||t<=0?1:tf.includes(t)?t:Math.max(.25,Math.min(8,t))}function Yx(e,{step:t=Vx,speed:n=1}={}){let a=Number(e),r=Number.isFinite(a)?a:0;if(Jl)return Math.max(0,Math.min(Fr,Math.round(Math.random()*Fr)));let i=Math.max(1,Number(t)||Vx)*Oa(n);return Math.min(Fr,r+i)}function af(e){return Number(e)>=Fr}function Zx(e=1){return Math.max(40,dD/Oa(e))}function Jx(e){let t={};for(let n of e||[]){let a=n?.id;a!=null&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&(t[a]={x:n.x,y:n.y})}return t}function Qx(e,t){let n=[...t||[]];return Jl?n.map((a,r)=>({...a,x:(Number.isFinite(a.x)?a.x:0)+80+r*3,y:(Number.isFinite(a.y)?a.y:0)-60-r*2})):n.map(a=>{let r=e?.[a.id];return r?{...a,x:r.x,y:r.y}:{...a}})}function Kx(e){return`${e.kind==="link"?"link":"node"}:${e.type||"item"}`}function e1(e,{width:t=640,height:n=280,pad:a=28,tMin:r=null,tMax:i=null,timeCut:o=null}={}){let s=[];for(let v of e||[]){let b=nf(v);b!=null&&s.push({id:v.id,kind:v.kind==="link"?"link":"node",type:v.type||"item",label:v.label||v.id,fromId:v.fromId||null,toId:v.toId||null,t:b})}s.sort((v,b)=>v.t-b.t||String(v.id).localeCompare(String(b.id)));let l=r,c=i;(l==null||c==null)&&(l=s.length?s[0].t:0,c=s.length?s[s.length-1].t:1),c<=l&&(c=l+1);let u=[],d=new Map;for(let v of s){let b=Kx(v);d.has(b)||(d.set(b,u.length),u.push({key:b,kind:v.kind,type:v.type}))}let h=Math.max(1,t-a*2),g=Math.max(1,n-a*2),p=u.length?g/u.length:g,y=s.map(v=>{let b=d.get(Kx(v)),x=Jl?a:a+(v.t-l)/(c-l)*h,S=a+b*p+p/2;return{...v,lane:b,x,y:S,afterCut:o!=
null&&v.t>o}}),m=o==null?null:a+(Math.min(c,Math.max(l,o))-l)/(c-l)*h;return{tMin:l,tMax:c,width:t,height:n,pad:a,lanes:u,marks:y,playheadX:m,timeFields:["eventTime","updatedAt","properties.date","properties.time","properties.ts"]}}function t1(e,t,n,a=7){if(!e?.marks?.length)return null;let r=null,i=a;for(let o of e.marks){let s=Math.hypot(o.x-t,o.y-n);s<=i&&(r=o,i=s)}return r}function n1(e){let t=e||{};return Jl?"history unavailable":`${t.added??0} added, ${t.removed??0} removed, ${t.changed??0} changed between the two times.`}function a1(e,t=600,n=36){let a=e?.buckets||[],r=e?.from??0,i=e?.to??r,o=e?.bucketMs||1,s=Math.max(1,...a.map(c=>c.count||0)),l=Math.max(1,i-r+o);return a.map(c=>({at:c.at,count:c.count,x:(c.at-r)/l*t,y:n-2-(n-4)*(c.count||0)/s,w:Math.max(2,t/Math.max(1,a.length)-1),
h:(n-4)*(c.count||0)/s}))}function rf(e){return new Date(e-new Date(e).getTimezoneOffset()*6e4).toISOString().slice(0,19)}var Te=e=>document.querySelector(e),Ct=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ql=e=>new Date(e).toLocaleString();async function r1(e){let t=await fetch(e),a=(t.headers.get("content-type")||"").includes("json")?await t.json():await t.text();if(!t.ok)throw new Error(a?.error||a||t.statusText);return a}function fD(e){let t=[];for(let n of e.store.items.values())t.push(n);return t}function i1(e){let t=[];return e.graph.forEachNode((n,a)=>t.push({id:n,x:a.x,y:a.y})),t}function gD(e){let t=Jx(i1(e));return e.S.heldPositions=t,t}function pD(e){let t=e.S.heldPositions||{},n=Qx(t,i1(e));for(let a of n)e.graph.hasNode(a.id)&&(!Number.isFinite(a.x)||!Number.isFinite(a.y)||e.graph.mergeNodeAttributes(a.id,{x:a.x,y:a.y,placed:!0}))}function of(e){
gD(e),e.applyVisibility(),pD(e),e.renderer?.()?.refresh?.(),e.S.eventsOpen&&ec(e)}function o1(e){let t=Te("#time-play");t&&(t.textContent=e?"Pause":"Play",t.setAttribute("aria-pressed",e?"true":"false"))}function zr(e){e.S.playbackTimer&&(clearTimeout(e.S.playbackTimer),e.S.playbackTimer=null),e.S.playbackPlaying=!1,o1(!1)}function sf(e){let t=Te("#time");if(!t)return Number(Fr);let n=Oa(Te("#time-speed")?.value||e.S.playbackSpeed||1),a=Yx(t.value,{speed:n});return t.value=String(Math.round(a)),e.onTime(),af(t.value)&&zr(e),Number(t.value)}function s1(e){if(!e.S.playbackPlaying)return;let t=Oa(Te("#time-speed")?.value||e.S.playbackSpeed||1);e.S.playbackTimer=setTimeout(()=>{e.S.playbackTimer=null,e.S.playbackPlaying&&(sf(e),e.S.playbackPlaying&&s1(e))},Zx(t))}function lf(e){let t=Te("#time");
t&&((af(t.value)||e.S.live)&&(t.value="0",e.onTime()),e.S.playbackPlaying=!0,e.S.playbackSpeed=Oa(Te("#time-speed")?.value||1),o1(!0),s1(e))}function mD(e){e.S.playbackPlaying?zr(e):lf(e)}function l1(e,t){t!=="events"&&e.S.eventsOpen&&Ga(e,!1),t!=="history"&&e.S.historyOpen&&Ba(e,!1),t!=="matrix"&&e.S.matrixOpen&&e.setMatrixOpen?.(!1),t!=="projection"&&e.S.projectionOpen&&e.setProjectionOpen?.(!1),t!=="flow"&&e.S.flowOpen&&e.setFlowOpen?.(!1)}function Ga(e,t){e.S.eventsOpen=!!t;let n=Te("#events-view");n&&(n.hidden=!e.S.eventsOpen),document.body.classList.toggle("events-open",e.S.eventsOpen),e.S.eventsOpen&&(l1(e,"events"),ec(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}function ec(e){let t=Te("#events-canvas"),n=Te("#events-note");if(!t)return null;let a=Te("#events-plot"),r=Math.
max(280,a?.clientWidth||520),i=Math.max(180,a?.clientHeight||280);t.width=r,t.height=i;let o=e1(fD(e),{width:r,height:i,tMin:e.timeMin?.()??null,tMax:e.timeMax?.()??null,timeCut:e.S.timeCut});e.S.eventPlot=o;let s=t.getContext("2d"),l=document.documentElement.dataset.theme==="dark";s.fillStyle=l?"#111827":"#F7F8FB",s.fillRect(0,0,r,i),s.strokeStyle=l?"#374151":"#E3E7EE",s.fillStyle=l?"#D1D5DB":"#5B6475",s.font="11px system-ui, sans-serif";let c=o.lanes.length?(i-o.pad*2)/o.lanes.length:i;for(let d=0;d<o.lanes.length;d++){let h=o.pad+(d+.5)*c;s.beginPath(),s.moveTo(o.pad,h),s.lineTo(r-o.pad,h),s.stroke(),c>=14&&s.fillText(`${o.lanes[d].kind} ${o.lanes[d].type}`,4,h-4)}if(s.fillStyle=l?"#9CA3AF":"#5B6475",o.tMin!=null){s.fillText(new Date(o.tMin).toLocaleString(),o.pad,i-8);let d=new Date(o.
tMax).toLocaleString();s.fillText(d,Math.max(o.pad,r-o.pad-s.measureText(d).width),i-8)}let u=e.S.bursts?.found?e.burstBands?.(o,e.S.bursts)||[]:[];for(let d of u)s.fillStyle=l?"rgba(217, 119, 6, 0.28)":"rgba(217, 119, 6, 0.22)",s.fillRect(d.x,o.pad-4,d.w,i-o.pad*2+8);for(let d of o.marks)s.globalAlpha=d.afterCut?.28:1,s.fillStyle=d.kind==="link"?"#C2410C":"#1F5FD1",d.kind==="link"?s.fillRect(d.x-1.5,d.y-7,3,14):(s.beginPath(),s.arc(d.x,d.y,4,0,Math.PI*2),s.fill());return s.globalAlpha=1,o.playheadX!=null&&(s.strokeStyle="#D97706",s.beginPath(),s.moveTo(o.playheadX,o.pad-6),s.lineTo(o.playheadX,i-o.pad+6),s.stroke()),n&&(n.textContent=o.marks.length?`${o.marks.length} timed items \xB7 lanes by kind and type \xB7 time from eventTime, else updatedAt, else date/time/ts`:"No items have eventTi\
me, updatedAt, or a date/time/ts property."),o}function Ba(e,t){e.S.historyOpen=!!t;let n=Te("#history-view");n&&(n.hidden=!e.S.historyOpen),document.body.classList.toggle("history-open",e.S.historyOpen),e.S.historyOpen&&(l1(e,"history"),yD(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}async function yD(e){let t=Te("#history-body");if(!t)return;t.innerHTML='<p class="muted">Loading history\u2026</p>';let n;try{n=await r1("/api/explore/x/history/timeline")}catch(o){t.innerHTML=`<p class="muted">${Ct(o.message)}</p>`;return}if(!n.events){t.innerHTML='<p class="muted">No history yet. Changes are recorded from now on.</p>';return}let a=600,r=a1(n,a,36);t.innerHTML=`<div class="drow"><svg width="${a}" height="36" aria-label="Changes over time">${r.map(o=>`<rect x="${o.x}" y="${o.y}\
" width="${o.w}" height="${o.h}" fill="#93b4f5"><title>${Ct(Ql(o.at))}: ${o.count} changes</title></rect>`).join("")}</svg><span class="muted small">${n.events} changes recorded, ${Ct(Ql(n.from))} \u2013 ${Ct(Ql(n.to))}</span></div>
   <div class="drow"><label class="small">From <input type="datetime-local" step="1" id="h-from" value="${rf(Math.round((n.from+n.to)/2))}"></label><label class="small">To <input type="datetime-local" step="1" id="h-to" value="${rf(Date.now())}"></label>
   <button class="primary" id="h-go">Compare</button><button id="h-show" disabled title="Select the added and changed things that are on the graph">Select on graph</button><span id="h-sum" class="muted small" role="status"></span></div><div id="h-out"></div>`;let i=null;Te("#h-go").onclick=async()=>{let o=new Date(Te("#h-from").value).getTime(),s=new Date(Te("#h-to").value).getTime();try{i=await r1(`/api/explore/x/history/compare?from=${o}&to=${s}`)}catch(u){Te("#h-sum").textContent=u.message;return}let l=n1(i.summary);Te("#h-sum").textContent=l,e.toast?.(l);let c=(u,d)=>`<li class="${d}" data-id="${Ct(u.id)}">${Ct(u.type)} <b>${Ct(u.label)}</b></li>`;Te("#h-out").innerHTML=`<div class="dcols"><div><h2>Added (${i.summary.added})</h2><ul>${i.added.slice(0,300).map(u=>c(u,"diff-add")).join("")}\
</ul></div>
      <div><h2>Removed (${i.summary.removed})</h2><ul>${i.removed.slice(0,300).map(u=>c(u,"diff-del")).join("")}</ul></div>
      <div><h2>Changed (${i.summary.changed})</h2><ul>${i.changed.slice(0,300).map(u=>`<li class="diff-chg" data-id="${Ct(u.after.id)}">${Ct(u.after.type)} <b>${Ct(u.after.label)}</b><br><span class="small">${u.fields.map(d=>`${Ct(d)}: <span class="diff-del">${Ct(u.before.properties?.[d]??"\u2014")}</span> \u2192 <span class="diff-add">${Ct(u.after.properties?.[d]??"\u2014")}</span>`).join("<br>")}</span></li>`).join("")}</ul></div></div>`;for(let u of Te("#h-out").querySelectorAll("li[data-id]"))u.onclick=()=>{e.graph.hasNode(u.dataset.id)?(e.select(u.dataset.id),e.fitCamera?.([u.dataset.id])):e.toast?.("Not on the graph right now (removed, or not loaded).")};Te("#h-show").disabled=!1,e.S.historyCompare=i},Te("#h-show").onclick=()=>{if(!i)return;let o=[...i.added.map(s=>s.id),...i.changed.
map(s=>s.after.id)].filter(s=>e.graph.hasNode(s));e.selectNodes?.(o),e.toast?.(`${o.length} added or changed things selected.`)}}function c1(e){e.S.playbackPlaying=!1,e.S.playbackSpeed=1,e.S.eventsOpen=!1,e.S.historyOpen=!1,e.S.heldPositions={};let t=Te("#time-play");t&&(t.onclick=()=>mD(e));let n=Te("#time-speed");n&&([...n.options].length||(n.innerHTML=tf.map(o=>`<option value="${o}" ${o===1?"selected":""}>${o}\xD7</option>`).join("")),n.onchange=()=>{e.S.playbackSpeed=Oa(n.value)});let a=Te("#time");a&&a.addEventListener("pointerdown",()=>zr(e));let r=Te("#live");r&&r.addEventListener("change",()=>{r.checked&&zr(e)}),Te("#view-events")&&(Te("#view-events").onclick=()=>Ga(e,!e.S.eventsOpen)),Te("#view-history")&&(Te("#view-history").onclick=()=>Ba(e,!e.S.historyOpen));let i=Te("#events-c\
anvas");i&&i.addEventListener("click",o=>{let s=i.getBoundingClientRect(),l=t1(e.S.eventPlot,o.clientX-s.left,o.clientY-s.top);if(!l)return;l.kind==="link"&&e.graph.hasEdge(l.id)?e.selectLink?.(l.id):e.graph.hasNode(l.id)&&(e.select(l.id),e.fitCamera?.([l.id]));let c=Te("#events-readout");c&&(c.textContent=`${l.kind} ${l.label} \xB7 ${Ql(l.t)}`)})}var tc=typeof process<"u"&&process.env?.PATHS_IMPL==="wrong",cf=e=>(Array.isArray(e)?e:e==null||e===""?[]:[e]).map(String).filter(Boolean),u1=e=>{let t=cf(e);return t.length?new Set(t):null};function d1(e={}){let t=tc?null:u1(e.allowedLinkTypes??e.linkTypes),n=tc?null:u1(e.blockedLinkTypes),a=tc?[]:[...new Set(cf(e.mustPass??e.mustPassNodes))],r=tc?[]:[...new Set(cf(e.avoid??e.avoidNodes))];return{allowed:t,blocked:n,mustPass:a,avoid:r}}function uf(e,{allowed:t,blocked:n}){let a=String(e?.type??"");return!(t&&!t.has(a)||n&&n.has(a))}var ao=typeof process<"u"&&process.env?.TEMPORAL_METRICS_IMPL==="wrong";var vD=1e3,h1="This dataset has no usable time spread: timed items share one clock, or the clocks differ by less than one second (typical of a single ingest batch). Temporal metrics need a real time range.",hf="No time-respecting path exists between these nodes. Links must be traversed in non-decreasing time order.",no={windows:12,factor:2,minCount:3,text:"Split [tMin, tMax] into 12 equal windows. Activity is the count of visible nodes and links whose plot time falls in the window. Baseline is the median window count. A window is a burst when its count is at least 3 and at least twice max(baseline, 1)."},bD=6,xD=1,f1=.5,g1=.3;function ro(e){let t=Array.isArray(e?.nodes)?e.nodes:[],n=Array.isArray(e?.links)?e.links:[];return{nodes:t,links:n}}function Kt(e){return nf(e)}function Or(e){let t=[];
for(let o of e||[]){let s=Kt(o);s!=null&&t.push(s)}if(!t.length)return{usable:!1,timed:0,distinct:0,min:null,max:null,message:(e||[]).length?h1:"No visible nodes or links are available for temporal metrics."};let n=t[0],a=t[0],r=new Set(t);for(let o of t)o<n&&(n=o),o>a&&(a=o);let i=r.size>=2&&a-n>=vD;return{usable:i,timed:t.length,distinct:r.size,min:n,max:a,message:i?null:h1}}function v1(e,t){let n=Kt(e);if(n!=null)return n;let a=t.get(e?.toId),r=t.get(e?.fromId);return Kt(a)??Kt(r)}function b1(e){return new Map((e||[]).map(t=>[String(t.id),t]))}function SD(e,t){return(e||[]).find(n=>String(n.id)===String(t))}function df(e,t){return e.time-t.time||e.hops-t.hops||(e.node<t.node?-1:e.node>t.node?1:0)}var nc=class{constructor(){this.a=[]}get size(){return this.a.length}push(t){let n=this.a;n.
push(t);let a=n.length-1;for(;a>0;){let r=a-1>>1;if(df(n[r],t)<=0)break;n[a]=n[r],a=r}n[a]=t}pop(){let t=this.a;if(!t.length)return null;let n=t[0],a=t.pop();if(!t.length)return n;let r=0;for(;;){let i=r*2+1;if(i>=t.length||(i+1<t.length&&df(t[i+1],t[i])<0&&i++,df(a,t[i])<=0))break;t[r]=t[i],r=i}return t[r]=a,n}};function p1(e,t,n){let a=e.get(t);return a==null?n:n|1<<a}function x1(e,t,{directed:n,allowed:a,blocked:r,avoid:i,from:o,to:s}){let l=new Set((i||[]).filter(d=>d!==o&&d!==s)),c=new Map,u=(d,h,g,p)=>{c.has(d)||c.set(d,[]),c.get(d).push({id:h,linkId:g.id,time:p,type:g.type})};for(let d of e){if(!d||d.fromId===d.toId||!uf(d,{allowed:a,blocked:r})||l.has(d.fromId)||l.has(d.toId))continue;let h=v1(d,t);if(h==null)continue;let g=!n||d.directed===!1;u(d.fromId,d.toId,d,h),g&&u(d.toId,d.fromId,
d,h)}for(let d of c.values())d.sort((h,g)=>h.time-g.time||(h.id<g.id?-1:h.id>g.id?1:0)||(h.linkId<g.linkId?-1:1));return{adj:c,banned:l}}function S1(e,t,n,a){return t.map((r,i)=>{let o=n.get(r),s=v1(o,a);return{linkId:r,fromId:e[i],toId:e[i+1],time:s}})}function w1(e,t={}){let{nodes:n,links:a}=ro(e),r=String(t.from??""),i=String(t.to??""),o=Math.max(1,Math.min(8,Number(t.maxHops)||8)),s=!!t.directed,l=Or([...n,...a]);if(!l.usable)return{found:!1,reason:"no-spread",message:l.message,path:null,spread:l};let c=b1(n),u=new Map(a.map(E=>[E.id,E])),{allowed:d,blocked:h,mustPass:g,avoid:p}=d1(t);if(ao)return wD(e,{from:r,to:i,maxHops:o,directed:s,allowed:d,blocked:h,mustPass:g,avoid:p,nodesById:c,linksById:u,spread:l});if(!c.has(r)||!c.has(i))return{found:!1,reason:"missing",message:"start or end is not on the visible graph",path:null,spread:l};if(r===i)return{found:!0,path:{nodeIds:[r],linkIds:[],hops:0,hopTimes:[],arrival:Kt(c.get(r)),departure:Kt(c.get(r))},spread:l};let{adj:y,banned:m}=x1(a,c,{directed:s,allowed:d,blocked:h,avoid:p,from:r,to:i}),
v=g.filter(E=>E!==r&&E!==i);if(v.some(E=>m.has(E)||p.includes(E)))return{found:!1,reason:"constraints",message:hf,path:null,spread:l};let b=new Map(v.map((E,A)=>[E,A])),x=v.length?(1<<v.length)-1:0,S=p1(b,r,0),w=new nc,k=new Map;for(w.push({node:r,time:-1/0,hops:0,mask:S,nodeIds:[r],linkIds:[]}),k.set(`${r}|${S}`,-1/0);w.size;){let E=w.pop(),A=`${E.node}|${E.mask}`;if(k.get(A)!==E.time)continue;if(E.node===i&&E.mask===x){let C=S1(E.nodeIds,E.linkIds,u,c);return{found:!0,path:{nodeIds:E.nodeIds,linkIds:E.linkIds,hops:E.hops,hopTimes:C,departure:C[0]?.time??null,arrival:C.length?C[C.length-1].time:E.time},spread:l}}if(E.hops>=o)continue;let T=new Set(E.nodeIds);for(let C of y.get(E.node)||[]){if(m.has(C.id)&&C.id!==i||T.has(C.id)||C.time<E.time)continue;let M=E.hops+1,_=p1(b,C.id,E.mask),L=`${C.
id}|${_}`;k.has(L)&&k.get(L)<=C.time||(k.set(L,C.time),w.push({node:C.id,time:C.time,hops:M,mask:_,nodeIds:[...E.nodeIds,C.id],linkIds:[...E.linkIds,C.linkId]}))}}return{found:!1,reason:"none",message:hf,path:null,spread:l}}function wD(e,{from:t,to:n,maxHops:a,directed:r,allowed:i,blocked:o,avoid:s,nodesById:l,linksById:c,spread:u}){let{links:d}=ro(e),h=new Map,g=(m,v,b)=>{h.has(m)||h.set(m,[]),h.get(m).push({id:v,linkId:b.id})};for(let m of d)uf(m,{allowed:i,blocked:o})&&(s.includes(m.fromId)||s.includes(m.toId)||(g(m.fromId,m.toId,m),(!r||m.directed===!1)&&g(m.toId,m.fromId,m)));let p=[{node:t,nodeIds:[t],linkIds:[]}],y=new Set([t]);for(;p.length;){let m=p.shift();if(m.node===n){let v=S1(m.nodeIds,m.linkIds,c,l);return{found:!0,path:{nodeIds:m.nodeIds,linkIds:m.linkIds,hops:m.linkIds.length,
hopTimes:v,departure:v[0]?.time??null,arrival:v.at(-1)?.time??null},spread:u}}if(!(m.linkIds.length>=a))for(let v of h.get(m.node)||[])y.has(v.id)||(y.add(v.id),p.push({node:v.id,nodeIds:[...m.nodeIds,v.id],linkIds:[...m.linkIds,v.linkId]}))}return{found:!1,reason:"none",message:hf,path:null,spread:u}}function kD(e,t,n){let a=new Map([[e,-1/0]]),r=new nc;for(r.push({node:e,time:-1/0,hops:0});r.size;){let i=r.pop();if(a.get(i.node)===i.time&&!(i.hops>=n))for(let o of t.get(i.node)||[]){if(o.time<i.time)continue;let s=a.get(o.id);s!=null&&s<=o.time||(a.set(o.id,o.time),r.push({node:o.id,time:o.time,hops:i.hops+1}))}}return a}function k1(e,t={}){let{nodes:n,links:a}=ro(e),r=n.map(g=>String(g.id)),i=Or([...n,...a]);if(!i.usable)return{found:!1,reason:"no-spread",message:i.message,values:{},spread:i,algo:"temporal_closeness"};if(ao)return{found:!0,values:Object.fromEntries(r.map(p=>[p,Kt(SD(n,p))||0])),spread:i,algo:"temporal_closeness",message:null};let o=!!t.directed,s=Math.max(1,Math.min(12,Number(t.maxHops)||8)),l=b1(n),{adj:c}=x1(a,l,{directed:o,allowed:null,blocked:null,avoid:[],from:null,
to:null}),u=r.length,d={},h=i.min;for(let g of r){let p=kD(g,c,s),y=1,m=0,v=Math.max(1,i.max-i.min);for(let b of r){if(b===g)continue;let x=p.get(b);if(x==null||x===-1/0)continue;let S=Math.max(1/v,(x-h)/v);m+=S,y++}d[g]=y>1&&u>1&&m>0?(y-1)/(u-1)*((y-1)/m):0}return{found:!0,values:d,spread:i,algo:"temporal_closeness",message:null,level:"node",kind:"numeric"}}function TD(e,t,n){let a=e.filter(o=>{let s=Kt(o);return s==null||s<=n}),r=new Set(a.map(o=>String(o.id))),i=t.filter(o=>{if(!r.has(String(o.fromId))||!r.has(String(o.toId)))return!1;let s=Kt(o);return s==null||s<=n});return{nodes:a.map(o=>String(o.id)),links:i.map(o=>({id:o.id,s:String(o.fromId),t:String(o.toId),directed:o.directed!==!1}))}}function ED(e){let t=new Map;for(let[n,a]of Object.entries(e||{})){let r=String(a);t.has(r)||t.
set(r,[]),t.get(r).push(n)}return[...t.entries()].map(([n,a])=>({id:n,members:a.sort()})).sort((n,a)=>a.members.length-n.members.length||n.id.localeCompare(a.id))}function m1(e,t){let n=new Set(e),a=new Set(t),r=0;for(let o of n)a.has(o)&&r++;let i=n.size+a.size-r;return i?r/i:0}function y1(e,t){if(!t.length)return 0;let n=new Set(t),a=0;for(let r of e)n.has(r)&&a++;return a/t.length}function _D(e,t){let n=[],a=t.map(i=>({...i,sources:[]})),r=e.map(i=>({...i,targets:[]}));for(let i=0;i<e.length;i++)for(let o=0;o<t.length;o++){let s=y1(t[o].members,e[i].members),l=y1(e[i].members,t[o].members);(s>=g1||l>=g1||m1(e[i].members,t[o].members)>=f1)&&(r[i].targets.push(o),a[o].sources.push(i))}for(let i=0;i<r.length;i++){let o=r[i].targets;o.length?o.length>1&&n.push({kind:"split",from:[e[i].id],to:o.
map(s=>t[s].id),members:e[i].members}):n.push({kind:"disappear",from:[e[i].id],to:[],members:e[i].members})}for(let i=0;i<a.length;i++){let o=a[i].sources;if(!o.length)n.push({kind:"appear",from:[],to:[t[i].id],members:t[i].members});else if(o.length>1)n.push({kind:"merge",from:o.map(s=>e[s].id),to:[t[i].id],members:t[i].members});else if(r[o[0]].targets.length===1){let s=m1(e[o[0]].members,t[i].members);n.push({kind:(s>=f1,"persist"),from:[e[o[0]].id],to:[t[i].id],members:t[i].members,jaccard:s})}}return n}function T1(e,t={}){let{nodes:n,links:a}=ro(e),r=Or([...n,...a]);if(!r.usable)return{found:!1,reason:"no-spread",message:r.message,windows:[],events:[],spread:r};let i=Math.max(2,Math.min(12,Number(t.windows)||bD)),o=Number(t.seed)||xD,s=r.max-r.min,l=[];for(let u=1;u<=i;u++){let d=r.min+
s*u/i,h=TD(n,a,d),g=ao?{values:Object.fromEntries(h.nodes.map(y=>[y,0])),count:h.nodes.length?1:0}:Hl({nodes:h.nodes,links:h.links},{seed:o}),p=ED(g.values);l.push({index:u,cut:d,nodes:h.nodes.length,links:h.links.length,count:p.length,communities:p})}let c=[];for(let u=1;u<l.length;u++){let d=ao?l[u].communities.map(h=>({kind:"persist",from:[h.id],to:[h.id],members:h.members})):_D(l[u-1].communities,l[u].communities);c.push({from:l[u-1].index,to:l[u].index,cut:l[u].cut,changes:d})}return{found:!0,windows:l,events:c,spread:r,seed:o,message:null}}function AD(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function E1(e,t={}){let{nodes:n,links:a}=ro(e),r=[...n,...a],i=Or(r);if(!i.usable)return{found:!1,reason:"no-spread",
message:i.message,windows:[],bursts:[],items:[],spread:i,rule:no};let o=Math.max(4,Math.min(24,Number(t.windows)||no.windows)),l=(i.max-i.min)/o,c=Array.from({length:o},(g,p)=>({index:p,start:i.min+p*l,end:p===o-1?i.max:i.min+(p+1)*l,count:0,itemIds:[]}));for(let g of r){let p=Kt(g);if(p==null)continue;let y=Math.floor((p-i.min)/l);y>=o&&(y=o-1),y<0&&(y=0),c[y].count++,c[y].itemIds.push(g.id)}let u=AD(c.map(g=>g.count)),d=[];for(let g of c){let p=no.factor*Math.max(u,1),y=ao?g.count>0:g.count>=no.minCount&&g.count>=p;g.burst=y,g.baseline=u,g.threshold=p,y&&d.push(g)}let h=[...new Set(d.flatMap(g=>g.itemIds))];return{found:!0,windows:c,bursts:d,items:h,baseline:u,spread:i,rule:no,message:d.length?null:"No burst windows: no time window is at least twice the median activity and at least 3 ite\
ms."}}var Dn=e=>document.querySelector(e),aa=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_1=e=>e==null||!Number.isFinite(e)?"\u2014":new Date(e).toLocaleString();function CD(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[],o=c=>{if(r.has(c)||n.manualHidden?.has(c))return;let u=e.store?.items?.get(c)||t.getNodeAttribute(c,"item")||{id:c};i.push({...u,id:c,kind:"node"})};t.forEachNode(c=>{a?.getNodeState(c)?.isHidden||o(c)}),i.length||t.forEachNode(c=>o(c));let s=new Set(i.map(c=>c.id)),l=[];return t.forEachEdge((c,u,d,h)=>{if(!s.has(d)||!s.has(h)||a?.getEdgeState(c)?.isHidden)return;let g=e.store?.items?.get(c)||u.item||t.getEdgeAttribute(c,"item")||{id:c,fromId:d,toId:h};l.push({...g,id:c,fromId:g.fromId||d,
toId:g.toId||h,kind:"link"})}),{nodes:i,links:l}}function ac(e){let t=CD(e),n=Or([...t.nodes,...t.links]);return{graph:t,spread:n}}function fn(e,t){let n=Dn(e);n&&(n.textContent=t||"")}function rc(e,t,n,a={}){let{graph:r,spread:i}=ac(e);if(!i.usable)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(i.message),fn("#paths-temporal-note",i.message),{found:!1,message:i.message,paths:[],shortest:null,items:[]};let o=w1(r,{from:t,to:n,maxHops:a.maxHops,directed:a.directed,linkTypes:a.linkTypes,blockedLinkTypes:a.blockedLinkTypes,mustPass:a.mustPass,avoid:a.avoid});if(!o.found)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(o.message),fn("#paths-temporal-note",o.message),{found:!1,message:o.message,paths:[],shortest:null,items:[]};let s={nodeIds:o.
path.nodeIds,linkIds:o.path.linkIds,hops:o.path.hops,cost:o.path.hops,hopTimes:o.path.hopTimes,arrival:o.path.arrival,departure:o.path.departure},l=(s.hopTimes||[]).map((c,u)=>`${u+1}. ${_1(c.time)}`).join(" \xB7 ");return fn("#paths-temporal-note",l?`Hop times: ${l}`:"Time-respecting path"),{found:!0,temporal:!0,shortest:s,paths:[s],truncated:!1,items:[],message:null}}function ic(e){let{graph:t,spread:n}=ac(e),a="visible";if(!n.usable){e.toast?.(n.message);let p=Dn("#algo-result");return p&&(p.innerHTML=`<p class="small">${aa(n.message)}</p>`),fn("#temporal-metrics-note",n.message),null}let r=performance.now(),o=k1(t,{directed:!1,maxHops:8}).values||{},s=Object.values(o),l=1/0,c=-1/0,u=0;for(let p of s)p<l&&(l=p),p>c&&(c=p),u+=p;let d=Object.entries(o).sort((p,y)=>y[1]-p[1]||p[0].localeCompare(
y[0])).slice(0,20).map(([p,y])=>({id:p,value:y})),h={runId:`temporal-closeness-${Date.now()}`,algo:"temporal_closeness",level:"node",kind:"numeric",params:{directed:!1},scope:{kind:"ids",nodes:t.nodes.length,links:t.links.length},values:o,stats:{count:s.length,min:s.length?l:null,max:s.length?c:null,mean:s.length?u/s.length:null,ms:performance.now()-r,nodes:t.nodes.length,links:t.links.length},top:d,scopeKind:a,request:{algo:"temporal_closeness",params:{},scopeKind:a},message:"Temporal closeness from earliest-arrival time-respecting paths on the visible graph."};e.S.core.result=h,e.S.core.runs++;let g=Dn("#algo-result");if(g){let p=`<p class="small"><b>temporal closeness</b> on ${t.nodes.length.toLocaleString()} visible nodes / ${t.links.length.toLocaleString()} links \xB7 earliest-arrival ti\
me-respecting paths</p>`,y=d.slice(0,8).map(m=>`<div class="top-item" data-id="${aa(m.id)}"><span>${aa(e.label?.(m.id)||m.id)}</span><span class="muted">${Number(m.value).toExponential(2)}</span></div>`).join("");g.innerHTML=p+y}return fn("#temporal-metrics-note",h.message),h}function ff(e,t){let n=Dn("#evolving-communities");if(!n)return;if(!t){n.innerHTML="";return}if(!t.found){n.innerHTML=`<p class="muted small">${aa(t.message)}</p>`;return}let a=t.windows.map(s=>`<tr><td>${s.index}</td><td>${aa(_1(s.cut))}</td><td>${s.nodes}</td><td>${s.count}</td></tr>`).join(""),r=t.events.flatMap(s=>s.changes.map(l=>({step:s,ch:l}))),i=r.slice(0,40).map(({step:s,ch:l})=>`<tr><td>${s.from}\u2192${s.to}</td><td>${aa(l.kind)}</td><td>${aa((l.from||[]).join(","))} \u2192 ${aa((l.to||[]).join(","))}</td>\
<td>${l.members?.length??0}</td></tr>`).join(""),o=r.length>40?`<p class="muted small">${r.length-40} more community changes not shown.</p>`:"";n.innerHTML=`<p class="muted small">Leiden seed ${t.seed} on ${t.windows.length} cumulative cuts of the visible graph.</p>
    <table class="small temporal-table"><thead><tr><th>Cut</th><th>Time</th><th>Nodes</th><th>Communities</th></tr></thead><tbody>${a}</tbody></table>
    <table class="small temporal-table"><thead><tr><th>Step</th><th>Change</th><th>Ids</th><th>Size</th></tr></thead><tbody>${i||'<tr><td colspan="4">No community changes.</td></tr>'}</tbody></table>${o}`}function gf(e){let{graph:t,spread:n}=ac(e);if(!n.usable)return e.S.evolving={found:!1,message:n.message},ff(e,e.S.evolving),e.toast?.(n.message),e.S.evolving;let a=T1(t,{seed:1,windows:6});e.S.evolving=a,ff(e,a);let r={};for(let i of a.events)for(let o of i.changes)r[o.kind]=(r[o.kind]||0)+1;return e.toast?.(`Communities across ${a.windows.length} cuts: ${r.persist||0} persist, ${r.split||0} split, ${r.merge||0} merge, ${r.appear||0} appear, ${r.disappear||0} disappear`),a}function pf(e){let{graph:t,spread:n}=ac(e);if(!n.usable)return e.S.bursts={found:!1,message:n.message,bursts:[],items:[]},
e.S.insightIds=null,e.S.motifIds=null,e.applyHighlight?.(),fn("#events-burst-note",n.message),e.toast?.(n.message),e.renderEventPlot?.(),e.S.bursts;let a=E1(t);e.S.bursts=a;let r=a.items.filter(s=>e.graph.hasNode(s)),i=a.items.filter(s=>e.graph.hasEdge(s));e.S.insightIds=a.bursts.length?{nodeIds:r,linkIds:i}:null,e.S.motifIds=null,e.S.pathIds=null,e.applyHighlight?.();let o=a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} \xB7 ${a.rule.text}`:a.message||a.rule.text;return fn("#events-burst-note",o),e.toast?.(a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} highlighted`:o),e.renderEventPlot?.(),a}function A1(e,t){if(!e||!t?.bursts?.length)return[];let{tMin:n,tMax:a,pad:r,width:i}=e;if(n==null||a==null||a<=n)return[];let o=Math.max(1,i-r*
2);return t.bursts.map(s=>({x:r+(s.start-n)/(a-n)*o,w:Math.max(2,(s.end-s.start)/(a-n)*o),start:s.start,end:s.end,count:s.count}))}function MD(){let e=Dn("#algo");if(e&&![...e.options].some(t=>t.value==="temporal_closeness")){let t=document.createElement("option");t.value="temporal_closeness",t.dataset.kind="numeric",t.dataset.level="node",t.textContent="Temporal closeness",e.appendChild(t)}}function C1(e){e.S.evolving=null,e.S.bursts=null,MD();let t=Dn("#paths-mode");if(t&&![...t.options].some(i=>i.value==="temporal")){let i=document.createElement("option");i.value="temporal",i.textContent="time-respecting",t.appendChild(i)}let n=Dn("#evolving-run");n&&(n.onclick=()=>gf(e));let a=Dn("#events-bursts");a&&(a.onclick=()=>pf(e));let r=Dn("#temporal-clear");r&&(r.onclick=()=>{e.S.evolving=null,
e.S.bursts=null,e.S.insightIds=null,ff(e,null),fn("#temporal-metrics-note",""),fn("#events-burst-note",""),fn("#paths-temporal-note",""),e.applyHighlight?.(),e.renderEventPlot?.()})}var U4=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function M1(e=[]){let t=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",n=new Map;if(t){for(let i of e)n.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return n}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((y,m)=>({x:y.x+(c?m.x2:m.x1),y:y.y+(c?m.y2:m.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},h={x:i.x2,y:i.y2},g=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:h.x+(u.x-h.x)*.72,y:h.y+(u.y-h.y)*.72},p={x:(d.x+h.x)/2+(g.x-(d.x+
h.x)/2)*.85,y:(d.y+h.y)/2+(g.y-(d.y+h.y)/2)*.85};n.set(i.id,[d,g,p,h])}return n}function io(e,{view:t=null,present:n=!1}={}){return e==="map"?{run:!1,reason:"map"}:n?{run:!1,reason:"present"}:t?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Xt(e,t=["name","title","label"]){if(e.label)return e.label;for(let n of t){let a=e.properties?.[n];if(a!=null&&a!=="")return String(a)}return e.id}var mf=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",L1={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function R1(e,t){return e?t==="label"||t==="name"?e.label??e.name??"":t==="type"?e.type??"":t==="id"?e.id??"":t.startsWith("properties.")?e.properties?.[t.slice(11)]??"":e.properties?.[t]??e[t]??"":""}function yf(e,t){return mf?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=R1(t,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function D1(e,t){return e?.templates?.[t]||null}function I1(e,t){return e?.edgeTemplates?.[t]||null}function P1(e,t,n){if(mf||!e||!t)return!0;if(e.filterType&&t.type!==e.filterType)return!1;if(e.filterProperty){
let a=String(R1(t,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[n]||[]).includes(e.tagFilter))}function N1(e,t,n){let a={...e||{}},r=String(n||"").trim();if(!t||!r)return a;let i=new Set(a[t]||[]);return i.add(r),a[t]=[...i],a}function F1(e=[]){if(mf)return[];let t=new Map;for(let n of e){let a=n?.type||"(none)";t.set(a,(t.get(a)||0)+1)}return[...t.entries()].sort((n,a)=>a[1]-n[1]||n[0].localeCompare(a[0]))}var Gr=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function z1(e=[],t=[]){let n=new Set(t);return e.map(a=>({...a,selected:Gr?!1:n.has(a.id)}))}function O1({linkedView:e="",designerTree:t=!1}={}){let n=e==="tree"||t;return Gr?{linked:n,designer:n}:{linked:n,designer:!1}}function G1(e,t,n=[]){let a=e.get(t)||[];return Gr?{alreadyShown:!1,children:n.length?[]:a}:n.includes(t)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function B1(e=[],t=[]){if(Gr)return[];let n=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of t){if(!n.has(i.source)||!n.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:n.get(i.target).label,type:n.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:n.get(i.source).
label,type:n.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function $1(e=[],t=[]){let n=new Set(t),a=r=>Gr?!1:n.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function vf(e){if(!e||Gr)return[];let t=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"l\
abel",value:e.label||""},...Object.entries(t).map(([n,a])=>({name:n,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var oc=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",bf=.62,xf=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function U1(e,t,n){return Number.isFinite(e)?n>t?(e-t)/(n-t):.5:0}function W1(e,t,n){return oc?.2:e==null||!Number.isFinite(e)?bf:bf+(1-bf)*U1(e,t,n)}function H1(e,t,n){return oc||e==null||!Number.isFinite(e)?1.5:1.5+4*U1(e,t,n)}function LD(e){return oc?xf[0]:xf[Math.abs(Number(e)||0)%xf.length]}function RD(e){let t=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(t.length<=2)return t;let n=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-
2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function Sf(e=[],t={},n=8){if(oc)return[];let a=new Map;for(let r of e){let i=t[r.id];i==null||!Number.isFinite(r.x)||!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(h=>{let g=(h.w||0)/2+n,p=(h.h||0)/2+n;return[{x:h.x-g,y:h.y-p},{x:h.x+g,y:h.y-p},{x:h.x+g,y:h.y+p},{x:h.x-g,y:h.y+p}]}),s=RD(o),l=Math.min(...o.map(h=>h.x)),c=Math.min(...o.map(h=>h.y)),u=Math.max(...o.map(h=>h.x)),d=Math.max(...o.map(h=>h.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:LD(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var Br=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,wf=e=>Number.isFinite(e)&&e>=-90&&e<=90,kf=e=>Number.isFinite(e)&&e>=-180&&e<=180,DD=["lat","latitude","y_lat"],ID=["lon","lng","long","longitude","x_lon"];function j1(e){if(!e||typeof e!="object")return null;let t=1/0,n=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=Br(o[0]),l=Br(o[1]);kf(s)&&wf(l)&&(t=Math.min(t,s),a=Math.max(a,s),n=Math.min(n,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=j1(o);s&&(t=Math.min(t,s[0]),n=Math.min(n,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return t===1/0?null:[t,n,a,r]}function Tf(e){let t=e?.properties||{},n=NaN,a=NaN;for(let o of DD)if(t[o]!=null){n=Br(t[o]);
break}for(let o of ID)if(t[o]!=null){a=Br(t[o]);break}if(wf(n)&&kf(a))return{lat:n,lon:a};let r=t.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=Br(r.coordinates[0]),s=Br(r.coordinates[1]);return wf(s)&&kf(o)?{lat:s,lon:o}:null}let i=j1(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function Ef(e){let t=String(e??"").replace(/\s+/g," ").trim();return t?`Approximate location: ${t}`:""}var e5=5*1024*1024;var V1="External layers are disabled in settings",PD="UNTRUSTED external data",ra=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS\
 terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint",
"external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CI\
SA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*
1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"\
CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],c5=new Map(ra.map(e=>[e.id,e]));function ND(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function FD(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function zD(e){if(typeof e!="string"||!e.trim())return null;try{let t=new URL(e.trim());return t.protocol!=="http:"&&t.protocol!=="https:"?null:t.toString()}catch{return null}}function _f(){return Object.fromEntries(ra.map(e=>[e.id,!1]))}function sc(e,t){return t==null?(e||[]).slice():(e||[]).filter(n=>{let a=n?.time?Date.parse(n.time):NaN;return Number.isFinite(a)?a<=t:!0})}function q1(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;let n=Math.round(t/60);return n<60?`${n} min`:`${Math.round(n/60)} h`}function K1({on:e=!1,enabled:t=!0,fetchedAt:n=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(t===!1)return"disabled";if(!e)return"off";let s=typeof n=="number"?n:n?Date.parse(n):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${q1(l)}`:`fresh ${q1(l)}`}function OD(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:zD(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.
geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?Ef(e.matchedPlace):"",label:PD,actions:[],trust:"UNTRUSTED",origin:"external"}}function X1(e,t){return{card:OD(e),selection:t,actions:[]}}function Y1(e,{toggled:t={},timeCut:n=null}={}){let a=[];for(let r of ra){if(!(r.geometry==="none"||r.placeMatch===!0)||!t[r.id])continue;let o=sc(e?.[r.id]?.items||[],n).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=Ef(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{
sections:a,readOnly:!0,actions:[]}}function GD(e={}){return ND()||FD()?ra.map(t=>t.id):ra.filter(t=>e?.[t.id]===!0).map(t=>t.id)}async function Z1({fetchImpl:e,toggled:t}={}){let n=GD(t);if(!n.length)return{fetched:!1,ids:n};let a=e||globalThis.fetch;for(let r of n)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:n}}var BD={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var $D="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Af(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var ia=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"st\
reamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"\
map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...ra.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,
marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"\
U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Cf=new Map(ia.map(e=>[e.id,e]));function UD(e,{streamGeo:t=!1,portsLoaded:n=!1}={}){return e.requires==="streamGeo"?!!t:e.requires==="portsDataset"?!!n:!0}function WD(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function HD(e){return[e.label,...e.keywords||[],e.source||"",BD[e.group]||""].join(" ").toLowerCase()}function jD(e){let t=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&t.push(`Attribution: ${e.attribution}`),`${t.map(n=>n.replace(/\.+$/,"")).join(". ")}.`}function eS(e){return{title:jD(e),search:HD(e),external:e.origin==="external",controlType:WD(e)}}function Mf(e,t){if(e?.origin==="external"&&e.kind==="toggle")return t?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!t?.[e.stateKey];case"choice":return e.id==="sg.grid"?(t?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function tS(e,t,n={}){return ia.filter(a=>a.group===e&&UD(a,n)&&Mf(a,t)).length}function nS(e,t={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?t.live?"live":null:
e.origin!=="external"?null:K1({on:t.on===!0,enabled:t.enabled!==!1,fetchedAt:t.fetchedAt??null,ttlMs:t.ttlMs??e.refreshMs??0,stale:!!t.stale,error:t.error||null,now:t.now??Date.now()})}function Lf({entry:e,on:t,count:n,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!t||n==null||!Number.isFinite(Number(n))?null:a?`${n} truncated`:String(n)}function aS(e,t){return!e||!t?null:e.id==="sg.points"?t.points:e.id==="sg.links"?t.links:e.id==="sg.grid"?t.grid?.kind&&t.grid.kind!=="none"?t.cells:null:e.id==="sg.heat"?t.heatCells??null:e.id==="sg.cluster"?t.clusters??null:null}function qD(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:_f()}}function lc(e,t){e.push(`map.layers: unknown layer ${t}`)}function J1(e,t=[]){if(e==null)return null;let n=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!n)return t.push("map.layers ignored"),null;let a=[];for(let r of n){if(typeof r!="string"){lc(t,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=Cf.get(s);if(!c||c.kind==="note"||c.kind==="action"){lc(t,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){lc(t,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):lc(t,s)}return a}function Q1(e,t){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=_f(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let n of t){let a=n.indexOf("="),r=a===-1?n:
n.slice(0,a),i=a===-1?null:n.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function rS(e){let t=[];e.points&&t.push("sg.points"),e.links&&t.push("sg.links"),e.cluster&&t.push("sg.cluster"),e.heat&&t.push("sg.heat"),e.ports&&t.push("ref.ports");for(let n of ra)e.osint?.[n.id]&&t.push(n.id);return t.push(`sg.grid=${e.grid?.kind||"none"}`),t.push(`ref.basemap=${e.basemap||"auto"}`),t.join(",")}function iS(e,t={}){let n={mode:t.mode||"graph",camera:t.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.
links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:rS(e).split(",").filter(Boolean)};return Af()||(n.projection=e.projection==="globe"?"globe":"flat"),n}function Rf(e){let t=e?.get?e.get("layers"):e?.layers,n=e?.get?e.get("proj"):e?.proj;return{hasLayers:t!=null,layers:t==null?void 0:String(t),proj:n==null||n===""?void 0:String(n)}}function Df({saved:e=null,url:t={},webgl:n=!0,warnings:a=[]}={}){let r=qD(),i="flat";if(e&&typeof e=="object"){let o=J1(e.layers,a);if(o&&Q1(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,
l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(t.hasLayers){let o=r.grid.resolution,s=J1(t.layers,a)||[];Q1(r,s),r.grid={...r.grid,resolution:o}}return t.proj!=null&&t.proj!==""&&(t.proj==="flat"||t.proj==="globe"?i=t.proj:a.push(`proj ${t.proj} ignored`)),i==="globe"&&n===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),Af()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function oS(e,t){let n=new URL(e,"http://127.0.0.1");return n.searchParams.set("layers",rS(t)),Af()?n.searchParams.delete("proj"):n.
searchParams.set("proj",t.projection==="globe"?"globe":"flat"),n}function sS({webgl:e,projection:t="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:$D,pressed:!1};let n=t==="globe";return{disabled:!1,projection:n?"globe":"flat",title:n?"Globe projection is on":"Show the map on a globe",pressed:n}}function lS(e=globalThis.document){try{let t=e?.createElement?.("canvas");return t?.getContext?!!(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")):!1}catch{return!1}}var VD=[];async function cS({fetchImpl:e,toggled:t}={}){let n=await Z1({fetchImpl:e,toggled:t});if(n.fetched)for(let a of n.ids)VD.push(`/api/explore/osint/${a}`);return n}var If=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),KD="Article",Pf=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),XD="MENTIONS",f5=Object.freeze([...If,KD]),g5=Object.freeze([...Pf,XD]),oo=10;var p5=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),m5=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var y5=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var YD=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,so="__custom__";function co(e){return!e||e.kind==="embed"?!0:YD.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ye(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function uS(e){let t=e?.activeName||e?.defaults?.chat,n=e?.view?.groups||[];for(let a of n){let r=(a.models||[]).find(i=>i.name===t);if(r)return r}return(e?.models||[]).find(a=>a.name===t)||e?.view?.active||null}function dS(e,t){let n=t?.view?.groups||[],a=t?.activeName||t?.defaults?.chat||"",r=ye("option","Choose a model");r.value="",e.append(r);for(let i of n){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(co(s))continue;let l=ye("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function hS(e){let t=e?.locality==="remote";return ye("span",t?"Remote":"Local",`mo\
del-pill ${t?"remote":"local"}`)}function fS(e,t){let n=ye("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>t.onExport?.(a.checked===!0),n.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),n}function cc(e,t,n={}){e.replaceChildren();let a=ye("div",null,"model-strip");a.append(ye("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),dS(r,t),r.onchange=()=>n.onSelect?.(r.value);let i=uS(t),o=ye("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>n.onOpen?.(),a.append(r,hS(i),o),e.append(a),i?.locality==="remote"&&
(e.append(ye("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(fS(t,n)))}function ZD(e,t,n){let a=e.value;e.replaceChildren();let r=[];for(let i of t||[]){if(i.tier!==n)continue;let o=ye("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function lo(e,t){e.hidden=t!==!0,e.disabled=t!==!0}function JD(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function QD(e,t){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let n=t||e.keyRef||"";return e.keyEnv&&n===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment o\
r the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function Nf(e,t,n={}){e.replaceChildren();let a=uS(t);e.append(ye("p","Choose your own LLM","muted"));let r=ye("div",null,"model-row");r.append(ye("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),dS(i,t),i.onchange=()=>n.onSelect?.(i.value);let o=ye("button","Settings");o.type="button",o.setAttribute("aria-expanded",t?.settingsOpen?"true":"false"),o.onclick=()=>n.onToggleSettings?.(),r.append(i,hS(a),o),e.append(r),a&&e.append(ye("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ye("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(fS(t,n)));
let s=t?.ollamaLocal;s&&!s.reachable&&e.append(ye("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ye("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!co(C));if(l.length){e.append(ye("p","Installed on this computer","model-group"));for(let C of l){let M=ye("div",null,"model-installed");M.append(ye("span",C.label||`Ollama / ${C.name}`));let _=ye("button","Use installed model");_.type="button",_.onclick=()=>n.onUseInstalled?.(C.name),M.append(document.createTextNode(" "),_),e.append(M)}}let c=ye("div",null,"model-settings");c.hidden=!t?.settingsOpen,c.append(ye("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria\
-label","Backup models");let d=t?.backupPolicy||"ask-first";for(let C of t?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let M=ye("option",C.label);M.value=C.id,C.id===d&&(M.selected=!0),u.append(M)}u.onchange=()=>n.onBackup?.(u.value),c.append(u),c.append(ye("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let h=Array.isArray(t?.backupModels)?t.backupModels:[],g=document.createElement("select");g.multiple=!0,g.size=4,g.setAttribute("aria-label","Backup model list");for(let C of t?.models||[]){if(co(C)||C.kind&&C.kind!=="chat")continue;let M=ye("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?
"Remote":"Local"}`);M.value=C.name,M.selected=h.includes(C.name),g.append(M)}g.onchange=()=>n.onBackupModels?.([...g.selectedOptions].map(C=>C.value)),c.append(g),c.append(ye("p","Connect model","model-group"));let p=document.createElement("select");p.setAttribute("aria-label","Model tier");for(let[C,M]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let _=ye("option",M);_.value=C,p.append(_)}let y=document.createElement("select");y.setAttribute("aria-label","Provider");let m=document.createElement("select");m.setAttribute("aria-label","Model choice");let v=document.createElement("input");v.type="text",v.placeholder="model id",v.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="ht\
tp://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let S=ye("p","","muted"),w="",k=C=>{if(m.replaceChildren(),JD(C)){lo(m,!1),lo(v,!0),v.value="",v.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let L of C.models){if(co(L))continue;let R=ye("option",L.label||L.id);R.value=L.id,m.append(R)}let M=ye("option","Custom model id\u2026");M.value=so,m.append(M);let _=C.models.find(L=>!co(L));m.value=_?.id||so,lo(m,!0),lo(v,m.value===so),v.value=""},E=()=>{ZD(y,t?.presets,p.value);let C=(t?.presets||[]).find(L=>L.id===y.value)||null,M=(C?.id||"")!==w;w=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=
C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),M&&k(C);let _=QD(C,x.value.trim());S.textContent=_.text,S.className=_.className};p.onchange=()=>{x.value="",E()},y.onchange=()=>{x.value="",E()},m.onchange=()=>{let C=m.value===so;lo(v,C),C&&(v.value="",v.placeholder="model id")},x.oninput=()=>E(),E();let A=ye("button","Save connection");A.type="button",A.onclick=()=>{let C=(t?.presets||[]).find(L=>L.id===y.value),M=!m.disabled&&m.value===so,_=m.disabled||m.hidden||M;n.onConnect?.({preset:y.value,model:_?v.value.trim():m.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:p.value})},c.append(p,y,m,v,b,x,S,A);let T=ye("button","Test");T.type="button",T.onclick=()=>n.onTest?.(a?.name),c.append(document.createTextNode(" "),T),e.append(c)}function be(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function eI(e,t){return`${e}	${t}`}function zf(e){return[...e].slice(0,oo).map(t=>{let[n,a]=t.split("	");return{layerId:n,itemId:a}})}function gS(e,{sections:t,picked:n,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=be("div",null,"osint-extract-bar"),l=n.size,c=be("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>oo,c.onclick=()=>i(zf(n)),s.append(c),o){let u=be("div",null,"osint-model-slot");cc(u,o.state,o.handlers),s.append(u)}l>oo&&s.append(be("span",`Select at most ${oo}`,"muted")),e.append(s);for(let u of t){e.append(be("p",u.label));let d=document.createElement("ul"),h=u.items.slice(0,200);for(let g of h){
let p=document.createElement("li"),y=eI(u.id,g.itemId),m=document.createElement("input");m.type="checkbox",m.checked=n.has(y),m.setAttribute("aria-label",`Select ${g.title||g.itemId}`),m.onchange=()=>a(y,m.checked),p.append(m,document.createTextNode(" "));let v=be("button",g.title||g.itemId,"osint-title");if(v.type="button",v.onclick=()=>r(g.full||g),p.append(v),g.locationLabel&&p.append(document.createTextNode(" "),be("span",g.locationLabel,"osint-approximate")),g.link){let b=document.createElement("a");b.href=g.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=g.link,p.append(document.createTextNode(" "),b)}d.append(p)}u.items.length>h.length&&d.append(be("li",`Showing ${h.length} of ${u.items.length}`)),e.append(d)}}function Ff(e,t,n){let a=be("label",null,"osint-field");
a.append(be("span",e));let r=document.createElement("input");return r.type="text",r.value=t||"",r.oninput=()=>n(r.value),a.append(r),a}function tI(e,t,n){let a=be("label",null,"osint-field");a.append(be("span","Type"));let r=document.createElement("select"),i=e==="entity"?If:Pf;for(let o of i){let s=be("option",o);s.value=o,o===t&&(s.selected=!0),r.append(s)}if(t&&!i.includes(t)){let o=be("option",t);o.value=t,o.selected=!0,r.append(o)}return r.onchange=()=>n(r.value),a.append(r),a}function nI(e,t){let n=be("article",null,"osint-extract-row");n.append(be("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(n.append(be("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.
itemId||""}`,"muted")),n.append(tI(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(n.append(Ff("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){n.append(be("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(be("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=be("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},n.append(l)}}else n.append(Ff("From",e.from,l=>{a.from=l})),n.append(Ff("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&n.append(be("p","Cross-article link","muted"));let r=be("p",null,"osint-evidence");r.append(be("span","Evidence: "),document.createTextNode(e.evidence?.
quote||"")),n.append(r),e.url&&n.append(be("p",e.url,"muted"));let i=be("div",null,"row"),o=be("button","Reject");o.type="button",o.onclick=()=>t({decision:"reject",id:e.id});let s=be("button","Accept");return s.type="button",s.onclick=()=>t({decision:"accept",id:e.id,patch:a}),i.append(o,s),n.append(i),n}function pS(e,t,n){e.replaceChildren();let a=t?.pending||[];if(e.append(be("h3","Article extraction")),e.append(be("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(be("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(be("h4",c));for(let d of u)e.append(nI(d,n))}};s("Entities",r),s("Relationships",i),s("Cross-article relationsh\
ips",o);let l=be("button","Accept all staged");l.type="button",l.onclick=()=>n({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var aI=new Set(["high","critical","warn","error"]),mS=[],yS=null;function Of(e){mS=(Array.isArray(e)?e:[]).map(t=>({cell:t?.cell,distinctTypes:t?.distinctTypes,severity:t?.priority||t?.severity,layers:Array.isArray(t?.layerIds)?t.layerIds:t?.layers,includesExternalData:t?.includesExternalData===!0,externalLabel:t?.externalLabel||null,trust:t?.trust||null})).filter(t=>typeof t.cell=="string"&&t.cell),clearTimeout(yS),yS=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:mS})}).catch(()=>{})},1e3)}function Ue(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function rI(e){let t=aI.has(e)?e:"";return Ue("span",`alert-pill${t?` ${t}`:""}`,e||"alert")}function vS({$:e,toast:t,
ensureMap:n,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-note"),h=e("#alerts-health-summary"),g=e("#alert-rule-form"),p=[],y=[],m="Flow health has not been reported yet.",v=_=>String(_||"").split(",").map(L=>L.trim()).filter(Boolean);function b(_){if(!h)return;let L=p.filter(I=>I.type==="flow-health"&&!I.acked),R=L.slice(0,3).map(I=>`${I.severity||"alert"} ${I.check||I.condition||""}`.trim());h.textContent=`${m} ${L.length} unread flow-health alert${L.length===1?"":"s"}${R.length?`: ${R.join(", ")}`:""}.${_?` ${_}`:""}`}function x(){let _=p.filter(L=>!L.acked).length;l&&(l.textContent=String(_)),o.setAttribute("aria-label",`Alerts ${_} unread`)}function S(){
if(x(),b(),!!c){if(c.replaceChildren(),!p.length){c.append(Ue("p","muted small","No alerts yet."));return}for(let _ of p){let L=Ue("article","alert-row"),R=Ue("p","alert-actions");R.append(rI(_.severity)),R.append(Ue("strong","",_.ruleName||"Alert")),_.acked&&R.append(Ue("span","muted small","Acknowledged")),L.append(R),_.type==="h3-convergence"?(L.append(Ue("p","",`H3 ${_.cell||""}`)),_.externalLabel&&L.append(Ue("p","alert-untrusted",_.externalLabel)),_.trust&&L.append(Ue("p","alert-untrusted",_.trust))):(L.append(Ue("p","",[_.flowName||"flow",_.check||_.condition,_.transition].filter(Boolean).join(" \xB7 "))),_.detail&&L.append(Ue("p","muted small",_.detail)));let I=Ue("p","alert-actions");if(_.type==="h3-convergence"&&_.lat!=null&&_.lon!=null){let F=Ue("button","","Show on map");F.type=
"button",F.onclick=()=>k(_),I.append(F)}if(!_.acked&&_.id){let F=Ue("button","","Acknowledge");F.type="button",F.onclick=()=>A(_.id),I.append(F)}L.append(I),c.append(L)}}}function w(){if(u){if(u.replaceChildren(),!y.length){u.append(Ue("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let _ of y){let L=Ue("article","alert-row");L.append(Ue("p","",`${_.name} \xB7 ${_.type} \xB7 ${_.enabled===!1?"off":"on"}`)),_.webhookUrl&&L.append(Ue("p","muted small",_.webhookUrl));let R=Ue("p","alert-actions"),I=Ue("button","",_.enabled===!1?"Enable":"Disable");I.type="button",I.onclick=()=>T(_);let F=Ue("button","","Delete");F.type="button",F.onclick=()=>C(_.id),R.append(I,F),L.append(R),u.append(L)}}}async function k(_){try{await a("map"),await n(),r()?.
setCamera({center:[Number(_.lon),Number(_.lat)],zoom:5},!0),t(_.cell?`Showing ${_.cell}`:"Showing alert")}catch(L){t(L.message)}}async function E(){try{let _=await i("/api/alerts","GET");p=Array.isArray(_?.alerts)?_.alerts:[]}catch(_){p=[],b(_.message)}try{let _=await i("/api/alerts/rules","GET");y=Array.isArray(_?.rules)?_.rules:[],d&&(d.textContent=""),g&&(g.hidden=!1)}catch(_){y=[],d&&(d.textContent=_.message||"Alert rules are not available."),g&&(g.hidden=!0)}S(),w()}async function A(_){try{await i(`/api/alerts/${encodeURIComponent(_)}/ack`,"POST",{}),await E()}catch(L){t(L.message)}}async function T(_){try{await i(`/api/alerts/rules/${encodeURIComponent(_.id)}`,"POST",{enabled:_.enabled===!1}),await E()}catch(L){t(L.message)}}async function C(_){try{await i(`/api/alerts/rules/${encodeURIComponent(
_)}`,"DELETE"),await E()}catch(L){t(L.message)}}o.onclick=()=>{s.showModal?.(),E()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),g?.addEventListener("submit",async _=>{_.preventDefault();let L=e("#alert-type")?.value||"h3-convergence",R=e("#alert-bbox")?.value||"",I=R.trim()?R.split(",").map(O=>Number(O.trim())):null,F={name:e("#alert-name")?.value||"",type:L,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};L==="h3-convergence"?(F.minSeverity=e("#alert-severity")?.value||"high",F.minDistinctTypes=Number(e("#alert-types")?.value||3),F.layers=v(e("#alert-layers")?.value),I&&(F.bbox=I)):(F.flowName=e("#alert-flow")?.value||"",F.on=[...g.querySelectorAll('input[name="alert-on"]:checked')].map(O=>O.value));try{await i("/api/ale\
rts/rules","POST",F),g.reset(),t("Alert rule saved"),await E()}catch(O){t(O.message)}});let M=new EventSource("/api/events");M.addEventListener("alert",()=>{E()}),M.addEventListener("state",_=>{try{let L=JSON.parse(_.data),R=L?.health?.status||"unknown";m=`Flow ${L?.name||"current"} health ${R}.`,Array.isArray(L?.alerts?.recent)&&(p=L.alerts.recent),S()}catch{}}),E()}var mc={};ru(mc,{CATEGORICAL:()=>$r,SHORTCUTS:()=>CS,applySelection:()=>Wa,bulk:()=>Ge,clearEncodings:()=>fo,closeMenu:()=>fc,collapseBy:()=>dc,detailsExtra:()=>Yf,edgeMenu:()=>Jf,encodeEdge:()=>Kf,encodeNode:()=>Vf,expandStream:()=>yt,findPaths:()=>Ua,installCoreLoop:()=>qf,isolatePaths:()=>Ur,mapTo:()=>sa,nodeMenu:()=>Zf,nodesInPolygon:()=>DS,onVisibilityChanged:()=>Xf,pointInPolygon:()=>RS,rampColor:()=>jf,refreshPathControls:()=>pc,renderEncLegend:()=>la,runAlgo:()=>Ft,scopePayload:()=>hc,setTool:()=>oa,showPath:()=>uo,stageMenu:()=>Qf,stepPath:()=>Wf,updateBulkbar:()=>Wr,updateScopeBadge:()=>ho});var $=null,q=e=>document.querySelector(e),de=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),et=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),$r=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],_S="#7d8590",AS="#4a505c",uc=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function jf(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let t=e*(uc.length-1),n=Math.min(uc.length-2,Math.floor(t)),a=t-n,r=uc[n].map((i,o)=>Math.round(i+(uc[n+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var CS=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selecti\
on"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],$a=()=>window.__explore?.scale;function qf(e){$=e;let{S:t}=$;t.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,
paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},t.manualHidden=t.manualHidden||new Set,t.enc={size:null,color:null,edge:null,opacity:null,border:null},t.communityGroups=t.communityGroups!==!1,fI(),gI(),dI(),hI()}var MS=[],Gf=!1;function bS(){Gf=!1;let e=MS.splice(0);e.length&&$.addItems(e)}async function yt(e,{hops:t=1,linkTypes:n=null,direction:a="both",maxNodes:r=Number(q("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=$;if(!e.length)return null;for(let y of e)for(let m of[...l.collapsed.keys()])(m===y||m.startsWith(y+"|")&&(!n||n.some(v=>m===`${y}|${v}`)))&&l.collapsed.delete(m);if($.applyVisibility(),t>=2&&!s&&$a()&&!await $a().confirmCost({op:"neighborhood",seeds:e,hops:t,maxNodes:r},`Expanding ${e.
length===1?e[0]:e.length+" nodes"} by ${t} hops`))return null;let u=null;$a()&&$.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:t,maxNodes:r}).then(y=>{u=y.estNodes}).catch(()=>{});let d=()=>$a()?.progress("expand",u?Math.min(.99,p.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),h=performance.now(),g=c.order<=5e3?c.nodes():e.filter(y=>c.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:t,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:t,linkTypes:n,direction:a,maxNodes:r,chunkSize:i,
exclude:g,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let m=new TextDecoder,v="",b=c.order;for await(let x of y.body){v+=m.decode(x,{stream:!0});let S;for(;(S=v.indexOf(`
`))>=0;){let w=v.slice(0,S);if(v=v.slice(S+1),!w.trim())continue;let k=JSON.parse(w);if(k.type==="chunk")p.chunks++,p.nodes+=k.nodes.length,p.links+=k.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-h),MS.push(...k.nodes,...k.links),Gf||(Gf=!0,requestAnimationFrame(bS)),xS(p);else if(k.type==="end")p.truncated=k.stats.truncated,p.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return bS(),p.ms=performance.now()-h,p.newNodes=c.order-b,l.core.last=p,xS(p),s||$.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${t} hop${t>1?"s":""}${n?` over ${n.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),p}catch(y){return $.toast("Expand failed: "+y.message),null}finally{--l.core.
streaming===0&&delete document.body.dataset.streaming,ho(),$a()?.progress("expand",!1)}}function xS(e){$.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function ho(){let{S:e,graph:t}=$,n=q("#scope-badge");if(!n)return;let a=e.core.config?.counts?.nodes;n.hidden=e.core.scope!=="focus",n.textContent=e.core.scope==="focus"?`focus: ${t.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function dc(e,t=null){let{S:n,graph:a}=$,r=$.renderer();n.undo.push({kind:"collapse",collapsed:new Map([...n.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{
if(t&&l.item.type!==t)return;let d=c===i?u:c;d!==i&&!n.pinned.has(d)&&!n.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,h,g)=>{if(c)return;let p=h===l?g:h;if(p===i){t&&d.item.type!==t&&(c=!0);return}p===l||o.has(p)||r.getNodeState(p).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}n.collapsed.set(t?`${i}|${t}`:i,o)}$.applyVisibility()}function Bf(e){return e?[...e.selectedOptions].map(t=>t.value):[]}function $f(e){let t=String(e||"").split(/[,\n]+/).map(a=>a.trim()).filter(Boolean),n=[];for(let a of t){if($.graph.hasNode(a)){n.push(a);continue}let r=null;$.graph.forEachNode((i,o)=>{!r&&(i===a||o.item?.label===a||$.label(i)===a)&&(r=i)}),n.push(r||a)}return[...new Set(n)]}function SS(e){if(!e)return;
let t=[...$.S.selected].filter(a=>$.graph.hasNode(a)),n=$f(e.value);e.value=[...new Set([...n,...t])].join(", ")}function pc(){let e=new Set,t=new Set;$.graph.forEachEdge((a,r)=>{r.item?.type&&e.add(r.item.type);for(let[i,o]of Object.entries(r.item?.properties||{}))typeof o=="number"&&Number.isFinite(o)&&t.add(i)});for(let a of["#paths-allow","#paths-block"]){let r=q(a);if(!r)continue;let i=Bf(r),o=[...e].sort().join("");r.dataset.types!==o&&(r.dataset.types=o,r.innerHTML=[...e].sort().map(s=>`<option ${i.includes(s)?"selected":""}>${de(s)}</option>`).join(""))}let n=q("#paths-weight-list");n&&(n.innerHTML=[...t].sort().map(a=>`<option value="${de(a)}">`).join(""))}function iI({maxHops:e,mode:t,directed:n,maxPaths:a}={}){pc();let r=Bf(q("#paths-allow")),i=Bf(q("#paths-block")),o=(q("#path\
s-weight")?.value||"").trim();return{maxHops:e??(Number(q("#paths-hops")?.value)||4),mode:t??(q("#paths-mode")?.value||"all"),directed:n??!!q("#path-directed")?.checked,maxPaths:a??50,k:Number(q("#paths-k")?.value)||5,weightProperty:o||void 0,linkTypes:r.length?r:void 0,blockedLinkTypes:i.length?i:void 0,mustPass:$f(q("#paths-must")?.value),avoid:$f(q("#paths-avoid")?.value)}}async function Ua(e,t,n={}){let{S:a}=$;if(!e||!t){let c=[...a.selected];if(c.length!==2)return $.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,t]=c}let r=iI(n);if(r.mode==="temporal"){let c=rc($,e,t,r);if(a.core.paths=c.found?{...c,from:e,to:t,idx:-1}:null,!c.found)return a.pathIds=null,Uf(),$.applyHighlight(),$.toast(c.message||"No time-respecting path"),c;uo(-1);let u=c.shortest?.hops;
return $.toast(`Time-respecting path (${u} hop${u===1?"":"s"})`),q("#paths-isolate")?.checked&&Ur(!0),c}let i=await $.api(`/api/explore/session/${a.sessionId}/paths`,{fromId:e,toId:t,...r});if(a.core.paths=i.found?{...i,from:e,to:t,idx:-1}:null,!i.found)return a.pathIds=null,Uf(),$.applyHighlight(),$.toast(i.message||"No path"),i;$.addItems(i.items),uo(-1);let o=i.shortest?.cost,s=i.shortest?.hops,l=i.weightProperty&&o!=null?`, cost ${et(o)}`:"";return $.toast(`${i.paths.length} path${i.paths.length>1?"s":""} (shortest ${s} hop${s>1?"s":""}${l})${i.truncated?`, capped at ${r.mode==="kshortest"?r.k:r.maxPaths}`:""}`),q("#paths-isolate")?.checked&&Ur(!0),i}function uo(e){let{S:t}=$,n=t.core.paths;if(!n)return;n.idx=e;let a=e<0?n.paths:[n.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(
a.flatMap(o=>o.linkIds))];t.pathIds={nodeIds:r,linkIds:i},t.selected.clear(),t.motifIds=null,t.motifKey=null,t.core.isolate&&Ur(!0),$.applyHighlight(),Uf()}function Ur(e){let{S:t}=$,n=t.core.paths;if(e&&n){let a=n.idx<0?n.paths:[n.paths[n.idx]];t.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),t.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else t.core.isolate=null,t.core.isolateLinks=null;q("#paths-isolate")&&(q("#paths-isolate").checked=!!t.core.isolate),$.applyVisibility()}function Uf(){let e=q("#paths-list");if(!e)return;let t=$.S.core.paths;if(!t){e.innerHTML="";return}let n=a=>de($.graph.hasNode(a)?$.label(a):a);e.innerHTML=`<div class="path-item ${t.idx<0?"on":""}" data-i="-1">All ${t.paths.length} path${t.paths.length>1?"s":""}${t.truncated?" (capped)":""}</div>`+t.paths.slice(0,
50).map((a,r)=>{let i=(a.hopTimes||[]).map(o=>o.time==null?"\u2014":new Date(o.time).toLocaleString()).join(" \xB7 ");return`<div class="path-item ${t.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b>${a.cost!=null&&a.cost!==a.hops?` \xB7 ${et(a.cost)}`:""} ${a.nodeIds.map(n).join(" \u2192 ")}${i?`<div class="muted">Hop times: ${de(i)}</div>`:""}</div>`}).join("")}function Wf(e){let t=$.S.core.paths;if(!t?.paths?.length)return;let n=t.paths.length,a=t.idx<0?e>0?-1:0:t.idx;uo(((a+e)%n+n)%n)}var oI={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],structural_sim:[["node",""],["k",20]],eigenvector:[["directe\
d",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function wS(){let e=q("#algo").value,t=oI[e]||[];if(q("#algo-params").innerHTML=t.map(([n,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${n}" ${a?"checked":""}> ${n}</label>`:`<label class="small">${n} <input data-p="${n}" value="${de(a)}" size="8"></label>`).join(""),["shortest_path","jaccard","structural_sim"].includes(e)){let n=[...$.S.selected],a=q('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&n[0]&&(a.value=n[0]);let r=q('#algo-params [data-p="target"]');r&&n[1]&&(r.value=n[1])}}function sI(){let e={};for(let t of document.querySelectorAll("#algo-params [data-p]")){let n=t.dataset.p;t.type==="checkbox"?e[n]=t.checked:t.value!==""&&(e[n]=/^-?\d+(\.\d+)?$/.test(t.value)?
Number(t.value):t.value)}return e}function hc(e){let{S:t,graph:n}=$,a=$.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...t.hiddenTypes],hiddenLinkTypes:[...t.hiddenEdgeTypes],where:t.where}:e==="visible"?{kind:"ids",ids:n.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...t.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...t.selected],hiddenLinkTypes:[...t.hiddenEdgeTypes]}:{kind:"all"}}async function Ft(e=q("#algo").value,{params:t=sI(),scopeKind:n=q("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=$;if(e==="temporal_closeness"){let o=ic($);if(!o)return null;$.scheduleLabelPlan?.();for(let s of a||[])sa(s,o);return o}if(r&&$a()&&!await $a().confirmCost({op:"algo",algo:e,params:t,scope:hc(n)},e))return null;i.core.pending++,document.body.dataset.algoBusy=
"1";try{let o=hc(n),s=performance.now(),l=await $.api("/api/explore/algo/run",{algo:e,params:t,scope:o});l.clientMs=performance.now()-s,l.scopeKind=n,l.request={algo:e,params:t,scopeKind:n},i.core.result=l,i.core.runs++,i.core.compare=null,(e==="louvain"||e==="leiden")&&(i.communityResult=l,la(),$.renderCommunityList?.()),lI(l),$.scheduleLabelPlan?.();for(let c of a||[])sa(c,l);return l}catch(o){return $.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function lI(e){let t=q("#algo-result");if(!t)return;let n=`<p class="small"><b>${de(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${de(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:
""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${et(e.average)} \xB7 transitivity ${et(e.transitivity)} \xB7 density ${et(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:e.algo==="structural_sim"?'<p class="small">Role similarity from neighbourhood degree profiles. Jaccard stays available beside this ranking.</p>':"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${de(i.id)}"><span>${de($.graph.hasNode(i.id)?$.label(i.id):i.id)}</span><span class="muted">${et(i.value)}</span></div>`).join("");
t.innerHTML=n+a+r}function kS(e){return Object.entries(e||{}).sort((t,n)=>n[1]-t[1]||(t[0]<n[0]?-1:1)).slice(0,8).map(([t,n])=>`<div class="top-item" data-id="${de(t)}"><span class="muted">${et(n)}</span><span>${de($.graph.hasNode(t)?$.label(t):t)}</span></div>`).join("")||'<p class="muted small">none</p>'}function cI(e,t,n){let a=q("#algo-result");if(!a)return;let r=$.graph.hasNode(e)?$.label(e):e;a.innerHTML=`<p class="small"><b>Similar to ${de(r)}</b> \xB7 Jaccard next to role</p>
    <div class="sim-compare" id="sim-compare">
      <div><div class="sim-h">Jaccard (shared neighbours)</div>${kS(t.values)}</div>
      <div><div class="sim-h">Role (degree profiles)</div>${kS(n.values)}</div>
    </div>`}async function TS(e,t){let n=await Ft(e,{params:{node:t,k:20},scopeKind:"all",channels:["color"]});if(!n)return null;let a=Object.keys(n.values);return await yt([t,...a].slice(0,21),{hops:0,quiet:!0}),Wa(a,"replace"),n}async function uI(e){let{S:t}=$;t.core.pending++,document.body.dataset.algoBusy="1";try{let n=hc("all"),[a,r]=await Promise.all([$.api("/api/explore/algo/run",{algo:"jaccard",params:{node:e,k:20},scope:n}),$.api("/api/explore/algo/run",{algo:"structural_sim",params:{node:e,k:20},scope:n})]);a.scopeKind="all",a.request={algo:"jaccard",params:{node:e,k:20},scopeKind:"all"},r.scopeKind="all",r.request={algo:"structural_sim",params:{node:e,k:20},scopeKind:"all"},t.core.result=r,t.core.compare={node:e,jaccard:a,role:r},t.core.runs++,cI(e,a,r),sa("color",r),t.enc.color&&
(t.enc.color.values.set(e,1),t.enc.color.max<1&&(t.enc.color.max=1),$.graph.forEachNode($.restyleNode),$.renderer()?.refresh(),la());let i=[...new Set([...Object.keys(a.values),...Object.keys(r.values)])];return await yt([e,...i].slice(0,41),{hops:0,quiet:!0}),Wa([e,...i],"replace"),$.scheduleLabelPlan?.(),t.core.compare}catch(n){return $.toast(`compare failed: ${n.message}`),null}finally{--t.core.pending===0&&delete document.body.dataset.algoBusy}}function sa(e,t=$.S.core.result){let{S:n}=$;if(!t)return $.toast("Run an algorithm first");if(t.level==="link"&&e!=="edge")return $.toast("This result is per link: map it to edge width");if((e==="opacity"||e==="border")&&t.kind!=="numeric")return $.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(t.values)),
r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:t.algo,runId:t.runId,kind:t.kind,level:t.level,values:a,min:r,max:i,request:t.request,count:t.count};if(t.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}n.enc[e]=o,n.core.sig[e]=LS(t.request.scopeKind),e==="edge"?$.graph.forEachEdge($.restyleEdge):$.graph.forEachNode($.restyleNode),$.renderer()?.refresh(),la(),$.scheduleLabelPlan?.(),document.body.dataset.enc=Object.entries(n.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function fo(){let{S:e}=$;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=null,$.restyleAll(),la(),$.scheduleLabelPlan?.(),delete document.body.dataset.enc}var Hf=(e,t)=>e.
max>e.min?(t-e.min)/(e.max-e.min):.5;function Vf(e){let{S:t,graph:n}=$;if(!t.enc||!t.enc.size&&!t.enc.color&&!t.enc.opacity&&!t.enc.border)return;let a=n.getNodeAttributes(e),r={};if(t.enc.size){let i=t.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(Hf(i,o)),r.encSize=o??null}if(t.enc.color){let i=t.enc.color,o=i.values.get(e),s=o==null?AS:i.kind==="categorical"?o<$r.length?$r[o]:_S:jf(Hf(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}if(t.enc.opacity){let i=t.enc.opacity,o=i.values.get(e);r.encOpacity=W1(o,i.min,i.max)}if(t.enc.border){let i=t.enc.border,o=i.values.get(e);r.encBorder=H1(o,i.min,i.max)}n.mergeNodeAttributes(e,r)}function Kf(e){let{S:t,graph:n}=$,a=t.enc?.edge;if(!a)return;let r;if(a.level===
"link")r=a.values.get(e);else{let[i,o]=n.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}n.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:Hf(a,r)),encWeight:r??null})}function la(){let{S:e}=$,t=q("#enc-legend");if(!t)return;let n=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,$r.length),o=r.slice($r.length).reduce((s,l)=>s+l[1],0);n.push(`<div class="enc-h">Colour = ${de(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${$r[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${_S}"></span>other<span\
 class="muted">${o.toLocaleString()}</span></div>`:""))}else n.push(`<div class="enc-h">Colour = ${de(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(jf).join(",")})"></div><div class="enc-row small"><span>${et(a.min)}</span><span>${et(a.max)}</span></div>`);n.push(`<div class="enc-row small"><span class="sw" style="background:${AS}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;n.push(`<div class="enc-h">Size = ${de(a.algo)}</div><div class="enc-row small"><span>\u25CF ${et(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${et(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;n.push(`<div class="enc-h">Edge width = ${de(
a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${et(a.min)}</span><span>${et(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;n.push(`<div class="enc-h">Opacity = ${de(a.algo)}</div><div class="enc-row small"><span>${et(a.min)}</span><span>${et(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;n.push(`<div class="enc-h">Border weight = ${de(a.algo)}</div><div class="enc-row small"><span>${et(a.min)}</span><span>${et(a.max)}</span></div>`)}e.communityResult&&e.communityGroups!==!1&&n.push(`<div class="enc-h">Groups = ${de(e.communityResult.algo)} (${e.communityResult.count})</div>`),t.innerHTML=n.join(""),t.hidden=!n.length}function LS(e){let{S:t,graph:n}=$;if(e==="filter")return JSON.stringify([[...t.hiddenTypes].sort(),[...t.hiddenEdgeTypes].
sort(),t.where]);if(e==="visible"){let a=$.renderer(),r=0,i=0;return n.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...t.hiddenEdgeTypes].sort()}`}return"static"}function Xf(){let{S:e}=$;if(!e.core?.auto||!e.enc)return;let t=Object.entries(e.enc).filter(([n,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&LS(a.request.scopeKind)!==e.core.sig[n]);t.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let n=new Map;for(let[a,r]of t){let i=JSON.stringify(r.request);n.has(i)||n.set(i,{req:r.request,chs:[]}),n.get(i).chs.push(a)}for(let{req:a,chs:r}of n.values())await Ft(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});$.toast("Re-ran analysis for the new filter")},250))}function Yf(e){
let{S:t}=$,n=[];for(let[a,r]of Object.entries(t.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);n.push(`<tr><th>${de(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':et(i)}</td></tr>`)}return n.length?`<table class="enc-values">${n.join("")}</table>`:""}function RS(e,t,n){if($?.S.core.config?.uiWrong){let r=n.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=n.length-1;r<n.length;i=r++){let[o,s]=n[r],[l,c]=n[i];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(a=!a)}return a}function DS(e){let{graph:t}=$,n=$.renderer(),a=[];return t.forEachNode(r=>{if(n.getNodeState(r).isHidden)return;let i=n.getNodeDisplayData(r);if(!i)return;let o=n.framedGraphToViewport({x:i.x,y:i.y});RS(o.x,o.y,e)&&a.push(r)}),a}function Wa(e,t="replace"){let{S:n}=$;t==="\
replace"?n.selected=new Set(e):t==="add"?e.forEach(a=>n.selected.add(a)):e.forEach(a=>n.selected.delete(a)),n.pathIds=null,n.insightIds=null,n.insightKey=null,n.motifIds=null,n.motifKey=null,$.applyHighlight(),Wr()}function oa(e){let{S:t}=$;t.core.tool=t.core.tool===e?null:e;let n=q("#lasso-layer");n.hidden=!t.core.tool,document.body.dataset.tool=t.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===t.core.tool);if(t.core.tool){let a=q("#canvas").getBoundingClientRect();n.width=a.width,n.height=a.height}}function dI(){let e=q("#lasso-layer"),t=e.getContext("2d"),n=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();n=[[r.clientX-i.left,r.clientY-i.top]],
a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!n)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];$.S.core.tool==="box"?n=[n[0],o]:n.push(o),t.clearRect(0,0,e.width,e.height),t.strokeStyle=$.S.style.colors.select||"#4c9aff",t.fillStyle="rgba(76,154,255,0.12)",t.lineWidth=1.5,t.setLineDash([5,4]),t.beginPath(),($.S.core.tool==="box"?ES(n[0],n[1]):n).forEach(([l,c],u)=>u?t.lineTo(l,c):t.moveTo(l,c)),t.closePath(),t.fill(),t.stroke()}),e.addEventListener("pointerup",()=>{if(!n)return;let r=$.S.core.tool==="box"?ES(n[0],n.at(-1)):n;if(n=null,t.clearRect(0,0,e.width,e.height),r.length>=3){let i=DS(r);Wa(i,a),$.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}oa(null)})}var ES=(e,t)=>[[e[0],
e[1]],[t[0],e[1]],[t[0],t[1]],[e[0],t[1]]],Ge={hide(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"hidden",hidden:new Set(t.manualHidden)}),e.forEach(n=>t.manualHidden.add(n)),t.selected.clear(),$.applyVisibility(),$.applyHighlight(),Wr(),$.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=$,t=e.manualHidden.size;e.manualHidden.clear(),$.applyVisibility(),$.toast(`Showing ${t} hidden node${t===1?"":"s"} again`)},pin(e=[...$.S.selected],t=null){let{S:n}=$,a=t??!e.every(r=>n.pinned.has(r));e.forEach(r=>$.pin(r,a)),$.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"neighborhood",neighborhood:t.neighborhood}),t.neighborhood={ids:e,depth:0},$.applyVisibility(),$.toast(`Filter: only the ${e.
length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=$;e.neighborhood=null,Ur(!1),$.applyVisibility()},selectNeighbors(){let{S:e,graph:t}=$,n=$.renderer(),a=new Set;for(let r of e.selected)t.hasNode(r)&&t.forEachNeighbor(r,i=>{n.getNodeState(i).isHidden||a.add(i)});Wa([...a],"add")},async analyze(e=[...$.S.selected]){if(e.length)return q("#algo-scope").value="selection",Ft(q("#algo").value,{scopeKind:"selection",channels:[q("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,t=[...$.S.selected]){if(!t.length||(e=e||prompt("Name for a view of the selection",`Selection of ${t.length}`),!e))return null;let n=$.captureState();n.selection=t,n.filters={...n.filters,neighborhood:{ids:t,depth:0}},n.camera=null,n.fit="sel\
ection";let a=await $.api("/api/explore/views",{name:e,description:`Saved from a selection of ${t.length} nodes`,state:n});return await $.refreshViews?.(),$.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...$.S.selected]){if(!e.length)return;let t=Number(q("#q-hops").value)||1,n=q("#q-dir").value,a=[...q("#q-types").selectedOptions].map(r=>r.value);return yt(e,{hops:t,direction:n,linkTypes:a.length?a:null})}};function Wr(){let{S:e}=$,t=q("#bulkbar");if(!t)return;let n=[...e.selected].filter(o=>$.graph.hasNode(o)).length;t.hidden=n===0,q("#bulk-count").textContent=`${n} selected`,q("#bulk-paths").hidden=n!==2;let a=new Set;$.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...q("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");q("#q-types").dataset.types!==
i&&(q("#q-types").dataset.types=i,q("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${de(o)}</option>`).join("")),pc()}function hI(){document.addEventListener("pointerdown",e=>{$.S.core.menu&&!e.target.closest("#ctx-menu")&&fc()},!0),q("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),q("#ctx-menu").addEventListener("click",e=>{let t=e.target.closest("[data-act]");if(!t||t.classList.contains("dis"))return;let n=$.S.core.menu?.acts[t.dataset.act];fc(),n?.()})}function fc(){let e=q("#ctx-menu");e.hidden=!0,$.S.core.menu=null}function gc(e,t,n,a){let r=q("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${de(d.head)}</div>`;let h=`a${o++}`;return i[h]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-a\
ct="${h}" data-key="${de(d.key||"")}">${de(d.label)}${d.hint?`<span class="muted">${de(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${de(n)}</div>${s}`,r.hidden=!1;let l=q("main").getBoundingClientRect(),c=r.offsetWidth,u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(t,l.height-u-4)}px`,$.S.core.menu={acts:i,items:a},r}async function Zf(e,t,n){let{S:a}=$;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,a.motifIds=null,a.motifKey=null,$.applyHighlight(),Wr());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>yt(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>yt(r,{hops:2})},{head:"Expand by relationship"},{label:"l\
oading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>dc(r)},{label:"Group selection",key:"group",disabled:r.length<2&&!r.some(l=>String(l).startsWith("sn:")),run:()=>$.groupSelection?.()},{label:"Collapse community",key:"collapse-community",run:()=>$.collapseCommunity?.()},{label:"Expand supernode",key:"expand-supernode",disabled:!r.some(l=>String(l).startsWith("sn:")),run:()=>$.expandSelectedSupernodes?.()},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ge.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ge.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Ge.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ge.isolate(r)},...r.length===2?[{label:"Find paths between",
key:"paths",hint:"G",run:()=>Ua(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Ft("shortest_path",{params:{source:e},scopeKind:q("#algo-scope").value==="selection"?"all":q("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:()=>TS("jaccard",e)},{label:"Similar nodes (role)",key:"similar-role",run:()=>TS("structural_sim",e)},{label:"Compare Jaccard and role",key:"similar-compare",run:()=>uI(e)},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ge.saveAsView()}],s=gc(t,n,i?`${r.length} nodes`:$.label(e),o);try{let l=await $.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expan\
d ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>yt(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>dc(r,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),gc(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:$.label(e),o)}catch{}}function Jf(e,t,n){let{graph:a,S:r}=$,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);gc(t,n,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>Wa([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ge.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),$.applyVisibility()}},{label:`Expand e\
nds over ${i.item.type}`,key:"expandtype",run:()=>yt([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{q("#details").innerHTML=`<h3>${de(i.item.type)}</h3><p class="muted">${de(e)}<br>${de(o)} \u2192 ${de(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${de(l)}</th><td>${de(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function Qf(e,t){let{S:n}=$;gc(e,t,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>$.fitCamera($.graph.filterNodes(a=>!$.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>$.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>oa("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>oa("box")},"\
-",{label:`Show hidden (${n.manualHidden.size})`,key:"unhide",disabled:!n.manualHidden.size,run:()=>Ge.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!n.neighborhood&&!n.core.isolate,run:()=>Ge.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!n.enc.size&&!n.enc.color&&!n.enc.edge&&!n.enc.opacity&&!n.enc.border&&!n.communityResult,run:()=>fo()},{label:"Relayout",key:"relayout",run:()=>$.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>q("#help-dialog").showModal()}])}function fI(){let e=$.S.core.config?.algorithms;q("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${de(r.title.split(" (")[0])}</option>`).join("")||q("#algo").innerHTML,
q("#algo")&&![...q("#algo").options].some(a=>a.value==="temporal_closeness")&&q("#algo").insertAdjacentHTML("beforeend",'<option value="temporal_closeness" data-kind="numeric" data-level="node">Temporal closeness</option>'),q("#algo").onchange=wS,wS(),q("#algo-run").onclick=()=>Ft(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=q(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!$.S.core.result||$.S.core.result.algo!==q("#algo").value||$.S.core.result.scopeKind!==q("#algo-scope").value)&&await Ft(),sa(a)})}let t=q("#algo-groups");t&&(t.onchange=()=>{$.S.communityGroups=t.checked,la(),$.scheduleLabelPlan?.()}),q("#algo-clear").onclick=()=>{fo(),$.renderCommunityList?.()},q("#algo-auto").onchange=a=>{$.S.core.auto=a.target.checked},q("#algo-result").onclick=a=>{let r=a.
target.closest("[data-id]");r&&$.graph.hasNode(r.dataset.id)&&($.select(r.dataset.id),$.focusNode(r.dataset.id))},q("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!$.S.enc.color)return;let i=Number(r.dataset.cat);Wa([...$.S.enc.color.values].filter(([o,s])=>s===i&&$.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},q("#paths-find").onclick=()=>Ua(),q("#paths-isolate").onchange=a=>Ur(a.target.checked),q("#paths-list").onclick=a=>{let r=a.target.closest("[data-i]");r&&uo(Number(r.dataset.i))},q("#paths-prev")&&(q("#paths-prev").onclick=()=>Wf(-1)),q("#paths-next")&&(q("#paths-next").onclick=()=>Wf(1)),q("#paths-must-sel")&&(q("#paths-must-sel").onclick=()=>SS(q("#paths-must"))),q("#paths-avoid-sel")&&(q("#paths-avoid-sel").onclick=()=>SS(q("#paths-avoid"))),
pc();for(let a of document.querySelectorAll("[data-tool]"))a.onclick=()=>oa(a.dataset.tool);let n={"bulk-expand":()=>yt([...$.S.selected],{hops:1}),"bulk-expand2":()=>yt([...$.S.selected],{hops:2}),"bulk-hide":()=>Ge.hide(),"bulk-pin":()=>Ge.pin(),"bulk-isolate":()=>Ge.isolate(),"bulk-paths":()=>Ua(),"bulk-analyze":()=>Ge.analyze(),"bulk-view":()=>Ge.saveAsView(),"bulk-query":()=>Ge.query(),"bulk-clear":()=>$.clearSelection(),"bulk-neighbours":()=>Ge.selectNeighbors()};for(let[a,r]of Object.entries(n))q("#"+a).onclick=r;q("#help-list").innerHTML=CS.map(([a,r])=>`<tr><th><kbd>${de(a)}</kbd></th><td>${de(r)}</td></tr>`).join("")}function gI(){document.addEventListener("keydown",e=>{let{S:t}=$;if(t.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let n=[...t.
selected].filter(i=>$.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?t.core.menu?(fc(),e.stopImmediatePropagation()):t.core.tool?(oa(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?n.length&&yt(n,{hops:e.shiftKey?2:1}):a==="c"?n.length&&dc(n):a==="h"||a==="Delete"||a==="Backspace"?Ge.hide(n):a==="H"?Ge.unhideAll():a==="i"?Ge.isolate(n):a==="x"?Ge.clearFilter():a==="p"?n.length&&Ge.pin(n):a==="n"?Ge.selectNeighbors():a==="f"?$.fitCamera(n.length?n:$.graph.filterNodes(i=>!$.renderer().getNodeState(i).isHidden)):a==="l"?oa("lasso"):a==="b"?oa("box"):a==="g"?Ua():a==="a"?Ft(void 0,{ask:!0}):a==="?"?q("#help-dialog").open?q("#help-dialog").close():q("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var pI=He(bd(),1);var M5=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function IS(e){let t=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(t.length<3)return t;let n=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var R5=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",PS={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,structural_sim:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},mI=e=>e<300?"low":e<2e3?"medium":"high";function NS(e,t,n){let a=t<500?400:t<3e3?200:t<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(t*Math.log2(t+2)+n):t*Math.log2(t+2)+n,o=i*(r?PS.layout_force*20*(e==="community"?.4:1):PS.layout_simple)/1e6;return{kind:e,nodes:t,links:n,ops:Math.round(i),estMs:o,level:mI(o)}}var Q=null,Ae=e=>document.querySelector(e),go=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),yc=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Be=e=>Number(e).toLocaleString();function GS(e){Q=e;let{S:t}=Q,n=new URLSearchParams(location.search),a=Q.config||{};t.scale={mode:n.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:n.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(n.get("clusterZoom")||.6),autoAbove:Number(n.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:n.get("bundle")==="1",
paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=Ae("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,Ae("#lasso-layer")),t.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),yI(),$S(),new ResizeObserver(()=>In()).observe(r),vc}var vc={refresh:zt,loadOverview:mo,toggleCluster:HS,setMode:BS,setBundle:Sc,bundleNow:ag,progress:Ot,confirmCost:kI,onVisibilityChanged:rg,onLayoutDone:wc,onStageClick:tg,nodeHiddenByCluster:bI,geometry:()=>Q.S.scale.geom,markDirty:bc,
updateBadge:Hr,draw:In,rendererChanged:()=>$S()};function yI(){let{S:e}=Q,t=Ae("#cl-mode"),n=Ae("#cl-by"),a=Ae("#cl-zoom"),r=Ae("#cl-meta"),i=Ae("#bundle-on");t&&(t.value=e.scale.mode,t.onchange=s=>BS(s.target.value)),n&&([...n.options].some(s=>s.value===e.scale.by)||n.add(new Option(e.scale.by,e.scale.by)),n.value=e.scale.by,n.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),mo()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),US(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,In()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Sc(s.target.checked)),Ae("#cl-expand-all")&&(Ae("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||
[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);zt()}),Ae("#cl-collapse-all")&&(Ae("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);zt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(FS,150)};for(let s of["#algo","#algo-scope"])Ae(s)?.addEventListener("change",o);setTimeout(FS,300)}async function FS(){let e=Ae("#algo-cost");if(!(!e||!Q.S.core))try{let t=Ae("#algo").value,n=Q.core.scopePayload(Ae("#algo-scope").value),a=await Q.api("/api/explore/cost",{op:"algo",algo:t,scope:n});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Be(a.nodes)} nodes / ${Be(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,
e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function BS(e){let{S:t}=Q;t.scale.mode=e,localStorage.setItem("explore.clusters",e),Ae("#cl-mode")&&(Ae("#cl-mode").value=e),e!=="off"&&!t.scale.ov?mo():zt()}async function mo(){let{S:e}=Q;if(e.scale.mode==="off")return zt();let t=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,Ot("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let n=performance.now(),a=await Q.api("/api/explore/clusters",{by:t,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-n,a.reqBy=t,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.
scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Q.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Be(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(n){Q.toast("Cluster overview failed: "+n.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,Ot("overview",!1)}zt()}var vI=()=>{let{S:e}=Q;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Q.graph.order>e.scale.autoAbove},Ha=e=>(Q.
S.scale.members.get(e)||[]).filter(t=>Q.graph.hasNode(t));function po(e){let t=Q.S.scale;return t.active?t.collapsed.has(e)?!0:t.zoomedOut&&!t.expanded.has(e)?!(t.mode==="auto"&&Q.S.core?.scope==="focus"&&Ha(e).length):!1:!1}function bI(e){return Q.S.scale?.hidden.has(e)||!1}function zt(){let{S:e}=Q;e.scale.active=vI(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let t=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(po(a.id))for(let r of Ha(a.id))t.add(r)}let n=t.size!==e.scale.hidden.size||[...t].some(a=>!e.scale.hidden.has(a));e.scale.hidden=t,xI()&&Q.renderer()?.refresh(),n?Q.applyVisibility():(Hr(),In()),e.scale.bundle.dirty=!0,ng()}function xI(){let{S:e}=Q,t=Q.renderer();if(!t)return!1;if(!(e.scale.active&&e.core?.scope==="fo\
cus"))return e.scale.bbox?(t.setCustomBBox(null),e.scale.bbox=null,!0):!1;let n=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)n=Math.min(n,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Q.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(n=Math.min(n,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[n,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,t.setCustomBBox({x:[n,a],y:[r,i]}),!0)}function bc(){let e=Q.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function xc(){let{S:e,graph:t}=Q;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let n=new Map;for(let a of e.scale.ov?.clusters||[]){let r=Ha(a.id);if(!r.length){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,
l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let g=0;g<r.length;g+=1){let p=t.getNodeAttributes(r[g]);Number.isFinite(p.x)&&(i+=p.x,o+=p.y,s++,g%c===0&&l.push([p.x,p.y]))}if(!s){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,h=0;for(let[g,p]of l)h+=(g-u)**2+(p-d)**2;n.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(h/l.length)*1.2,1e-9),hull:l.length>=3?IS(l):l,loaded:r.length})}return e.scale.geom=n,n}var zS=null;function $S(){let e=Q.renderer();if(!e||e===zS)return;zS=e,e.on("afterRender",In),e.getCamera().on("updated",()=>US());let t=Ae("#canvas");t.addEventListener("mousemove",n=>{let a=Q.S.scale;if(!a?.active){Ae("#scale-tip").hidden=!0;return}let r=t.getBoundingClientRect(),i=WS(n.clientX-r.left,n.clientY-r.top),o=Ae("#scale-tip");if(!i){o.hidden=!0,t.style.cursor=
"";return}let s=a.cById.get(i.id);t.style.cursor="pointer",o.hidden=!1,o.style.left=`${n.clientX-r.left+14}px`,o.style.top=`${n.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${go(c)} ${Be(u)}`).join(" \xB7 ");o.innerHTML=`<b>${go(s.label)}</b><br>${Be(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>go(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),t.addEventListener("mouseleave",()=>{Ae("#scale-tip").hidden=!0})}function US(e=!1){let{S:t}=Q;if(!t.scale)return;let n=Q.renderer().getCamera().ratio,a=n>t.scale.zoomT;(a!==t.scale.zoomedOut||e)&&(t.scale.zoomedOut=a,t.scale.ov&&zt())}function tg(e){let{S:t}=Q;if(!t.scale?.active)return!1;let n=WS(e.x,e.y);return n?(HS(n.id),!0):!1}
function WS(e,t){let n=Q.S.scale.drawn;for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,t-r.y)<=r.r+3)return r}for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&t>=r.label[1]&&t<=r.label[3])return r}return null}async function HS(e){let{S:t,graph:n}=Q;if(po(e)){if(t.scale.uiWrong)return zt();let a=t.scale.cById.get(e),r=xc().get(e);t.scale.expanded.add(e),t.scale.collapsed.delete(e),(!Ha(e).length||t.core?.scope==="focus"&&Ha(e).length<Math.min(a.count,2e3))&&await SI(a);let i=Ha(e),o=new Map;for(let s of i){let l=n.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),n.mergeNodeAttributes(s,{x:r.x,y:r.y}))}zt(),Q.animateTo(o,450),bc(),document.body.dataset.lastToggle=`expand:${e}`}else t.scale.
collapsed.add(e),t.scale.expanded.delete(e),zt(),document.body.dataset.lastToggle=`collapse:${e}`}async function SI(e){let{S:t,graph:n}=Q;Ot("members",null,`Loading ${e.label}\u2026`);try{let a=await Q.api("/api/explore/clusters/members",{by:t.scale.ov.reqBy,seed:t.layout.seed??1,maxClusters:t.scale.maxClusters,cluster:e.id,max:2e3}),r=n.order<=5e3?n.nodes():[],i=await Q.api(`/api/explore/session/${t.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)t.scale.membership.set(c,e.id);t.scale.members.set(e.id,[...new Set([...t.scale.members.get(e.id)||[],...a.ids])]),Q.addItems([...i.nodes,...i.links]);let o=xc().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!n.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+
.5)/s);n.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),t.newNodes.delete(c)}),bc(),Q.toast(`${e.label}: loaded ${Be(a.ids.length)} of ${Be(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Q.toast("Loading cluster failed: "+a.message)}finally{Ot("members",!1)}}function In(){let{S:e}=Q,t=e.scale?.canvas,n=Q.renderer();if(!t||!n)return;let a=Ae("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(t.width!==Math.round(i*r)||t.height!==Math.round(o*r))&&(t.width=Math.round(i*r),t.height=Math.round(o*r),t.style.width=i+"px",t.style.height=o+"px");let s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;
let u={cameraState:n.getCamera().getState()},d=n.graphToViewport({x:0,y:0},u),h=n.graphToViewport({x:1,y:0},u),g=n.graphToViewport({x:0,y:1},u),p=[h.x-d.x,h.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],y=Math.hypot(p[0],p[1])||1,m=(T,C)=>[p[0]*T+p[2]*C+p[4],p[1]*T+p[3]*C+p[5]],v=e.style?.colors||{};if(l&&wI(s,p,r,y,v),!c)return;let b=xc(),x=e.scale.ov,S=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=v.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let T=0;for(let C of x.metaEdges){if(T++>4e3)break;let M=b.get(C.source),_=b.get(C.target);if(!M||!_||!(po(C.source)||po(C.target)))continue;let[L,R]=m(M.x,M.y),[I,F]=m(_.x,_.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(L,R),s.lineTo(I,F),s.stroke()}s.
globalAlpha=1}s.setTransform(r,0,0,r,0,0);let w=[],k=Math.max(1,...x.clusters.map(T=>T.count)),E=Math.max(.7,Math.min(2.2,Math.sqrt(1/n.getCamera().ratio)));x.clusters.forEach((T,C)=>{let M=b.get(T.id);if(!M)return;let _=yc[C%yc.length];if(po(T.id)){let[L,R]=m(M.x,M.y),I=M.loaded?(7+35*Math.sqrt(T.count/k))*E:Math.max(4,M.r*y);if(L<-I||R<-I||L>t.width/r+I||R>t.height/r+I)return;let F=S.size&&Ha(T.id).some(O=>S.has(O));s.beginPath(),s.arc(L,R,I,0,Math.PI*2),s.fillStyle=_,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=F?4:1.5,s.strokeStyle=F?v.select||"#ffd400":_,s.stroke(),e.scale.drawn.push({id:T.id,kind:"bubble",x:L,y:R,r:I}),w.push({x:L,y:R,rad:I,count:T.count,label:T.label,i:C,kind:"bubble"})}else if(M.hull&&M.hull.length>=3){s.beginPath(),M.hull.forEach(([I,F],O)=>{let[G,B]=m(I,
F);O?s.lineTo(G,B):s.moveTo(G,B)}),s.closePath(),s.fillStyle=_,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=_,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let L=1/0,R=0;for(let[I,F]of M.hull){let[O,G]=m(I,F);G<L&&(L=G,R=O)}w.push({x:R,y:L-8,rad:0,count:T.count,label:T.label,i:C,kind:"hull",id:T.id})}}),s.textAlign="center",s.textBaseline="middle";let A=[];w.sort((T,C)=>C.count-T.count);for(let T of w){let C=Be(T.count),M=T.label.length>28?T.label.slice(0,27)+"\u2026":T.label;if(T.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+T.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,T.x,T.y),T.rad<16)continue;s.font="12px system-ui, sans-serif";let _=s.measureText(M).width,L=[T.x-_/2-3,T.y+T.rad+3,T.x+_/2+3,T.y+T.rad+
19];if(A.some(R=>!(L[2]<R[0]||L[0]>R[2]||L[3]<R[1]||L[1]>R[3])))continue;A.push(L),s.fillStyle=v.text||"#e6e8ee",s.fillText(M,T.x,T.y+T.rad+11)}else{s.font="12px system-ui, sans-serif";let _=`${M} (${C})`,L=s.measureText(_).width,R=[T.x-L/2-4,T.y-9,T.x+L/2+4,T.y+9];if(A.some(I=>!(R[2]<I[0]||R[0]>I[2]||R[3]<I[1]||R[1]>I[3])))continue;A.push(R),s.fillStyle=v.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=yc[T.i%yc.length],s.fillText(_,T.x,T.y),e.scale.drawn.push({id:T.id,kind:"hull",label:R})}}}function wI(e,t,n,a,r){let i=Q.S.scale.bundle;i.path&&(e.setTransform(t[0]*n,t[1]*n,t[2]*n,t[3]*n,t[4]*n,t[5]*n),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=
.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(n,0,0,n,0,0))}var eg=null,OS=null;function Sc(e){let{S:t}=Q;if(t.scale.bundle.on=!!e,Ae("#bundle-on")&&(Ae("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){t.scale.bundle.paths=null,t.scale.bundle.path=null,Q.applyVisibility(),In();return}t.scale.bundle.dirty=!0,ag()}function ng(){let e=Q.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(OS),OS=setTimeout(ag,350))}function ag(){let{S:e,graph:t}=Q,n=e.scale.bundle;if(!n.on)return;let a=Q.renderer();n.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=xc();for(let h of e.scale.ov.metaEdges){let g=d.get(h.source),p=d.get(h.target);if(g&&p&&r.push({id:h.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:h.count}),
r.length>=3e3)break}}else for(let d of n.eligible){if(!t.hasEdge(d))continue;let[h,g]=t.extremities(d);if(h===g)continue;let p=t.getNodeAttributes(h),y=t.getNodeAttributes(g);a.getNodeState(h).isHidden||a.getNodeState(g).isHidden||r.push({id:d,x1:p.x,y1:p.y,x2:y.x,y2:y.y})}let o=5e3,s=r.length,l=r.slice(0,o);eg||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++n.runId;n.running=!0,n.meta=i,Ot("bundle",0,`Bundling ${Be(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();eg.onmessage=({data:d})=>{if(d.runId!==n.runId)return;if(d.type==="progress")return Ot("bundle",d.progress,`Bundling ${Be(l.length)} ${i?"cluster links":"links"}\u2026`);if(n.running=!1,Ot("bundle",!1),d.type==="error"){Q.toast("Bundling failed: "+d.message);return}let h=new Map;for(let g=0;g<
d.ids.length;g++)h.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));n.paths=h,n.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},jS(r.slice(o)),Q.setStatus("bundle",`${Be(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Be(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?In():Q.applyVisibility()},eg.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function jS(e=[]){let t=Q.S.scale.bundle,n=new Path2D,a=new Path2D,r=Q.S.hlSets?.edges,i=!1;for(let[o,s]of t.paths){let l=r?.has(o)?(i=!0,a):n;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)n.moveTo(o.x1,o.y1),n.lineTo(o.x2,o.y2);t.path=n,t.hlPath=i?a:null}function rg(e){let{S:t}=Q;
if(!t.scale)return!1;let n=t.scale.bundle;if(n.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==n.key&&(n.key=a,n.dirty=!0),n.eligible=e,ng(),n.paths&&!n.meta&&jS()}return Hr(),In(),n.on&&!!n.paths&&!n.meta}function wc(){bc(),ng(),In()}async function Hr(){let{S:e,graph:t}=Q,n=Ae("#perf-badge");if(!n||!Q.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Q.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},Hr()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=t.order,i=t.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;n.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Be(r)}</b> / ${a?Be(a.nodes):"?"} loaded (${o<
10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Be(i)}</b> / ${a?Be(a.links):"?"}${e.scale.active?` \xB7 overview ${Be(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Be(s)}`,Object.assign(n.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function Ot(e,t,n){let{S:a}=Q,r=Ae("#load-progress");if(!a.scale||!r)return;t===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:t,label:n??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector(
"span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function kI(e,t){let{S:n}=Q,a;try{a=await Q.api("/api/explore/cost",e)}catch{return!0}if(n.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||n.scale.skipConfirm)return!0;let i=Ae("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return Ae("#cost-text").innerHTML=a.op==="neighborhood"?`${go(t)} would load about <b>${Be(a.estNodes)}</b> nodes and <b>${Be(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${go(t)} on <b>${Be(a.nodes)}</b> nodes / <b>${Be(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,Ae("#cost-basis").textContent=a.basis?`Es\
timate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function qS(e,t,n){return NS(e,t,n)}function VS(e,t){if(!e||!e.property||e.type&&e.type!==t.type)return!0;let n=t.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(n)===String(a);case"neq":return String(n)!==String(a);case"gt":return n!=null&&Number(n)>Number(a);case"gte":return n!=null&&Number(n)>=Number(a);case"lt":return n!=null&&Number(n)<Number(a);case"lte":return n!=null&&Number(n)<=Number(a);case"contains":return typeof n=="string"&&n.toLowerCase().includes(String(a).toLowerCase());case"exists":return n!=null&&n!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(n))}return!0}var EI=`
struct U { a: vec4f, b: vec4f, c: vec4f, d: vec4f };
// a = (viewport w, h, camera x, camera y)   b = (cos, sin, px per framed unit, size factor)
// c = (norm dX, norm dY, 1 / norm ratio, ring px)   d = (dash px, gap px, min edge px, 0)
@group(0) @binding(0) var<uniform> u: U;
@group(0) @binding(1) var<storage, read> pos: array<vec2f>;
@group(0) @binding(2) var<storage, read> nstyle: array<vec4u>;
@group(0) @binding(3) var<storage, read> order: array<u32>;
@group(0) @binding(4) var<storage, read> edges: array<vec4u>;

fn toPx(p: vec2f) -> vec2f {
  let f = vec2f(0.5, 0.5) + (p - u.c.xy) * u.c.z;
  let d = f - u.a.zw;
  let r = vec2f(u.b.x * d.x - u.b.y * d.y, u.b.y * d.x + u.b.x * d.y) * u.b.z;
  return vec2f(u.a.x * 0.5 + r.x, u.a.y * 0.5 - r.y);
}
fn toClip(px: vec2f) -> vec4f { return vec4f(px.x / u.a.x * 2.0 - 1.0, 1.0 - px.y / u.a.y * 2.0, 0.0, 1.0); }
fn rgba(c: u32) -> vec4f { return vec4f(f32(c & 255u), f32((c >> 8u) & 255u), f32((c >> 16u) & 255u), f32((c >> 24u) & 255u)) / 255.0; }
// quad corner for vertex 0..5 (two triangles), computed rather than indexed from a const array
fn quad(vi: u32) -> vec2f { return vec2f(select(-1.0, 1.0, vi == 1u || vi == 2u || vi == 4u), select(-1.0, 1.0, vi == 2u || vi == 4u || vi == 5u)); }

struct NOut { @builtin(position) pos: vec4f, @location(0) local: vec2f, @location(1) @interpolate(flat) r: f32,
  @location(2) @interpolate(flat) fill: vec4f, @location(3) @interpolate(flat) ring: vec4f, @location(4) @interpolate(flat) shape: u32 };
@vertex fn vsNode(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> NOut {
  let n = order[ii];
  let st = nstyle[n];
  let r = max(bitcast<f32>(st.x) * u.b.w, 1.0);
  let corner = quad(vi);
  let ext = r + 1.5;
  let px = toPx(pos[n]) + corner * ext;
  var o: NOut;
  o.pos = toClip(px); o.local = corner * ext; o.r = r; o.fill = rgba(st.y); o.ring = rgba(st.z); o.shape = st.w & 3u;
  return o;
}
fn sdShape(p: vec2f, r: f32, shape: u32) -> f32 {
  if (shape == 1u) { // rounded square (sigma sdfSquare cornerRadius 0.15)
    let h = r * 0.86; let cr = 0.15 * h; let q = abs(p) - vec2f(h - cr);
    return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - cr;
  }
  if (shape == 2u) { return (abs(p.x) + abs(p.y) - r) * 0.70710678; } // diamond
  if (shape == 3u) { // equilateral triangle pointing up on screen (local y is down), circumradius r
    let k = 1.7320508; let h = r * 0.8660254;
    var q = vec2f(abs(p.x) - h, -p.y + h / k);
    if (q.x + k * q.y > 0.0) { q = vec2f(q.x - k * q.y, -k * q.x - q.y) / 2.0; }
    q.x = q.x - clamp(q.x, -2.0 * h, 0.0);
    return -length(q) * sign(q.y);
  }
  return length(p) - r; // circle
}
@fragment fn fsNode(i: NOut) -> @location(0) vec4f {
  let d = sdShape(i.local, i.r, i.shape);
  let a = clamp(0.5 - d, 0.0, 1.0);
  if (a <= 0.0) { discard; }
  let ringW = min(u.c.w, i.r * 0.5);
  let t = clamp(d + ringW + 0.5, 0.0, 1.0); // 0 inside the fill, 1 on the ring
  let col = mix(i.fill, i.ring, t);
  return vec4f(col.rgb * col.a * a, col.a * a); // premultiplied
}

struct EOut { @builtin(position) pos: vec4f, @location(0) across: f32, @location(1) along: f32,
  @location(2) @interpolate(flat) hw: f32, @location(3) @interpolate(flat) color: vec4f, @location(4) @interpolate(flat) dashed: u32 };
@vertex fn vsEdge(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> EOut {
  let e = edges[ii];
  let a = toPx(pos[e.x]); let b = toPx(pos[e.y]);
  let wRaw = bitcast<f32>(e.w);
  let w = max(abs(wRaw) * u.b.w, u.d.z);
  var dir = b - a; let len = length(dir);
  if (len > 1e-4) { dir = dir / len; } else { dir = vec2f(1.0, 0.0); }
  let nrm = vec2f(-dir.y, dir.x);
  let corner = quad(vi);
  let hw = w * 0.5 + 1.0;
  let t = corner.x * 0.5 + 0.5;
  let px = a + dir * (len * t) + nrm * (corner.y * hw);
  var o: EOut;
  o.pos = toClip(px); o.across = corner.y * hw; o.along = len * t; o.hw = w * 0.5; o.color = rgba(e.z);
  o.dashed = select(0u, 1u, wRaw < 0.0);
  return o;
}
@fragment fn fsEdge(i: EOut) -> @location(0) vec4f {
  // sub-pixel lines fade instead of aliasing
  var a = clamp(i.hw + 0.5 - abs(i.across), 0.0, 1.0) * min(1.0, i.hw * 2.0 + 0.25);
  if (i.dashed == 1u) { let period = u.d.x + u.d.y; if (i.along - floor(i.along / period) * period > u.d.x) { discard; } }
  if (a <= 0.0) { discard; }
  return vec4f(i.color.rgb * i.color.a * a, i.color.a * a);
}`,KS={},ja=null,og=new Set,gn=class extends Error{constructor(t,n){super(t),this.kind=n}};async function XS(e=null){return ja||(ja=(async()=>{if(!navigator.gpu)throw new gn("navigator.gpu is missing","unsupported");if(e||=await navigator.gpu.requestAdapter({powerPreference:"high-performance"}),!e)throw new gn("no WebGPU adapter","unsupported");let t=e.limits,n=1<<30,a=await e.requestDevice({requiredLimits:{maxStorageBufferBindingSize:Math.min(t.maxStorageBufferBindingSize,n),maxBufferSize:Math.min(t.maxBufferSize,n)}});KS.adapter=e,KS.gpu=navigator.gpu,a.__adapter=e;let r=e.info||{};return a.__info={vendor:r.vendor||"",architecture:r.architecture||"",description:r.description||"",device:r.device||"",isFallbackAdapter:!!(e.isFallbackAdapter??r.isFallbackAdapter)},a.lost.then(i=>{ja=null;for(let o of[
...og])o(i)}),a.addEventListener?.("uncapturederror",i=>console.warn("WebGPU error:",i.error?.message)),a})(),ja.catch(()=>{ja=null}),ja)}var YS=e=>(og.add(e),()=>og.delete(e)),ig={pos:8,nstyle:16,order:4,edges:16},ZS=2,kc=class{constructor(t,n,{readback:a=!1}={}){if(this.device=t,this.canvas=n,this.readback=a,a)this.ctx2d=n.getContext("2d"),this.format="rgba8unorm";else{if(this.ctx=n.getContext("webgpu"),!this.ctx)throw new gn('canvas.getContext("webgpu") returned null',"context");this.format=navigator.gpu.getPreferredCanvasFormat(),this.ctx.configure({device:t,format:this.format,alphaMode:"premultiplied"})}let r=t.createShaderModule({code:EI});this.module=r;let i={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",
operation:"add"}};this.layout=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},...[1,2,3,4].map(l=>({binding:l,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}))]});let o=t.createPipelineLayout({bindGroupLayouts:[this.layout]}),s=(l,c)=>t.createRenderPipeline({layout:o,vertex:{module:r,entryPoint:l},fragment:{module:r,entryPoint:c,targets:[{format:this.format,blend:i}]},primitive:{topology:"triangle-list"}});this.nodePipe=s("vsNode","fsNode"),this.edgePipe=s("vsEdge","fsEdge"),this.uniform=t.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bufs={},this.caps={},this.counts={nodes:0,order:0,edges:0};for(let l of Object.keys(ig))this.ensure(l,1024);this.bytes=0}ensure(t,n){
let a=Math.max(4,n);if(this.caps[t]>=a)return;let r=this.caps[t]||1024;for(;r<a;)r*=2;let i=r*ig[t],o=this.device.limits.maxStorageBufferBindingSize;if(i>o)throw new gn(`${t} buffer needs ${(i/1048576).toFixed(0)} MB, over the device limit of ${(o/1048576).toFixed(0)} MB`,"out-of-memory");this.device.pushErrorScope("out-of-memory");let s=this.device.createBuffer({size:i,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.oomCheck=this.device.popErrorScope().then(l=>{l&&(this.oom=l.message||"out of memory",this.onError?.(new gn(`GPU out of memory allocating ${t} (${(i/1048576).toFixed(0)} MB)`,"out-of-memory")))}),this.bufs[t]?.destroy(),this.bufs[t]=s,this.caps[t]=r,this.bindGroup=null}write(t,n,a){this.ensure(t,a),a&&this.device.queue.writeBuffer(this.bufs[t],0,n.buffer,n.byteOffset,
a*ig[t])}setNodes(t,n,a){this.write("pos",t,a),this.write("nstyle",n,a),this.counts.nodes=a}setPositions(t,n){this.write("pos",t,n)}setOrder(t,n){this.write("order",t,n),this.counts.order=n}setEdges(t,n){this.write("edges",t,n),this.counts.edges=n}resize(t,n){(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=Math.max(1,t),this.canvas.height=Math.max(1,n))}render(t,n){let a=this.device;this.inFlight=(this.inFlight||0)+1;let r=()=>{this.inFlight--,this.onIdle?.()};a.queue.writeBuffer(this.uniform,0,t.buffer,t.byteOffset,64),this.bindGroup||=a.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:this.uniform}},...["pos","nstyle","order","edges"].map((l,c)=>({binding:c+1,resource:{buffer:this.bufs[l]}}))]});let i=a.createCommandEncoder(),o=this.readback?this.
readbackTarget():this.ctx.getCurrentTexture(),s=i.beginRenderPass({colorAttachments:[{view:o.createView(),clearValue:{r:n[0]*n[3],g:n[1]*n[3],b:n[2]*n[3],a:n[3]},loadOp:"clear",storeOp:"store"}]});if(s.setBindGroup(0,this.bindGroup),this.counts.edges&&(s.setPipeline(this.edgePipe),s.draw(6,this.counts.edges)),this.counts.order&&(s.setPipeline(this.nodePipe),s.draw(6,this.counts.order)),s.end(),this.readback&&!this.rb.busy){let{w:l,h:c,stride:u}=this.rb;i.copyTextureToBuffer({texture:o},{buffer:this.rb.buf,bytesPerRow:u},[l,c]),a.queue.submit([i.finish()]),this.rb.busy=this.rb.buf.mapAsync(GPUMapMode.READ).then(()=>{let d=new Uint8Array(this.rb.buf.getMappedRange()),h=new ImageData(l,c);for(let g=0;g<c;g++)h.data.set(d.subarray(g*u,g*u+l*4),g*l*4);this.rb.buf.unmap(),this.ctx2d.putImageData(
h,0,0)}).catch(()=>{}).finally(()=>{this.rb.busy=null}),this.lastDone=this.rb.busy.then(()=>performance.now()),this.lastDone.then(r,r);return}a.queue.submit([i.finish()]),this.lastDone=a.queue.onSubmittedWorkDone().then(()=>performance.now()),this.lastDone.then(r,r)}readbackTarget(){let t=this.canvas.width,n=this.canvas.height;if(!this.rb||this.rb.w!==t||this.rb.h!==n){if(this.rb?.busy)return this.rb.tex;this.rb?.tex.destroy(),this.rb?.buf.destroy();let a=Math.ceil(t*4/256)*256;this.rb={w:t,h:n,stride:a,busy:null,tex:this.device.createTexture({size:[t,n],format:this.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),buf:this.device.createBuffer({size:a*n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}}return this.rb.tex}async done(){await this.device.queue.onSubmittedWorkDone(),
this.rb?.busy&&await this.rb.busy}destroy(){for(let t of Object.values(this.bufs))t.destroy();if(this.uniform.destroy(),this.rb){this.rb.tex.destroy();try{this.rb.buf.destroy()}catch{}}try{this.ctx?.unconfigure()}catch{}this.bufs={}}};function _I(e,t,n,a){let r=t/e,i=a/n;return r<1&&i>1||r>1&&i<1?1:Math.min(Math.max(i,1/i),Math.max(1/r,r))}function sg(e){let[t,n]=e.x,[a,r]=e.y,i=Math.max(n-t,r-a),o=(n+t)/2||0,s=(r+a)/2||0;return(!(i>0)||!Number.isFinite(i))&&(i=1),{dX:o,dY:s,ratio:i,graphW:n-t||1,graphH:r-a||1}}function JS(e,t,n,a,r=30){let i=Math.min(t,n)-2*r,o=_I(t,n,a.graphW,a.graphH),s=i*o/(e.ratio||1),l=-(e.angle||0);return{w:t,h:n,k:s,c:Math.cos(l),s:Math.sin(l),cx:e.x,cy:e.y,ratio:e.ratio||1,norm:a}}function Ec(e,t,n){let a=t-e.cx,r=n-e.cy,i=e.c*a-e.s*r,o=e.s*a+e.c*r;return{x:e.w/2+e.k*i,y:e.h/2-e.k*o}}function qa(e,t,n){let a=(t-e.w/2)/e.k,r=(e.h/2-n)/e.k;return{x:e.cx+e.c*a+e.s*r,y:e.cy-e.s*a+e.c*r}}var jr=(e,t,n)=>({x:.5+(t-e.dX)/e.ratio,y:.5+(n-e.dY)/e.ratio}),_c=(e,t,n)=>({x:e.dX+e.ratio*(t-.5),y:e.dY+e.ratio*
(n-.5)}),yo=e=>1/Math.sqrt(e||1),AI=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Tc=class{constructor(){this.x=.5,this.y=.5,this.ratio=1,this.angle=0,this.minRatio=null,this.maxRatio=null,this._l=new Map,this._anim=null,this.enabled=!0}on(t,n){return this._l.has(t)||this._l.set(t,new Set),this._l.get(t).add(n),this}off(t,n){return this._l.get(t)?.delete(n),this}removeListener(t,n){return this.off(t,n)}emit(t,n){for(let a of[...this._l.get(t)||[]])a(n)}getState(){return{x:this.x,y:this.y,ratio:this.ratio,angle:this.angle}}getBoundedRatio(t){return typeof this.minRatio=="number"&&(t=Math.max(t,this.minRatio)),typeof this.maxRatio=="number"&&(t=Math.min(t,this.maxRatio)),t}setState(t={}){if(!this.enabled)return this;let n=this.getState();return Number.isFinite(t.x)&&(this.x=t.x),Number.isFinite(t.y)&&
(this.y=t.y),Number.isFinite(t.ratio)&&t.ratio>0&&(this.ratio=this.getBoundedRatio(t.ratio)),Number.isFinite(t.angle)&&(this.angle=t.angle),(n.x!==this.x||n.y!==this.y||n.ratio!==this.ratio||n.angle!==this.angle)&&this.emit("updated",this.getState()),this}updateState(t){return this.setState(t(this.getState()))}isAnimating(){return!!this._anim}animate(t,n={},a){let r=typeof n=="object"&&n?n.duration??150:150;if(this._anim){cancelAnimationFrame(this._anim.raf);let l=this._anim.resolve;this._anim=null,l()}if(!r||typeof requestAnimationFrame!="function")return this.setState(t),a?.(),Promise.resolve();let i=this.getState(),o={...i,...t},s=performance.now();return new Promise(l=>{let c=()=>{let u=Math.min(1,(performance.now()-s)/r),d=AI(u);this.setState({x:i.x+(o.x-i.x)*d,y:i.y+(o.y-i.y)*d,ratio:i.
ratio*Math.pow(o.ratio/i.ratio,d),angle:i.angle+(o.angle-i.angle)*d}),u<1?this._anim.raf=requestAnimationFrame(c):(this._anim=null,a?.(),l())};this._anim={raf:requestAnimationFrame(c),resolve:l}})}reset(t){return this.animate({x:.5,y:.5,ratio:1,angle:0},t)}animatedZoom(t={}){let n=typeof t=="number"?t:t.factor||1.5;return this.animate({ratio:this.getBoundedRatio(this.ratio/n)},{duration:t.duration??250})}animatedUnzoom(t={}){let n=typeof t=="number"?t:t.factor||1.5;return this.animate({ratio:this.getBoundedRatio(this.ratio*n)},{duration:t.duration??250})}animatedReset(t){return this.reset(t)}};var Ac=new Map,Cc=null,Mc=(e,t,n,a)=>(e&255|(t&255)<<8|(n&255)<<16|(Math.round(a*255)&255)<<24)>>>0;function vo(e){if(e==null||e==="")return 0;let t=Ac.get(e);return t!==void 0||(t=QS(String(e).trim()),Ac.size>5e3&&Ac.clear(),Ac.set(e,t)),t}function QS(e){if(e[0]==="#"){let n=e.slice(1);if(n.length===3||n.length===4){let a=[...n].map(r=>parseInt(r+r,16));return Mc(a[0],a[1],a[2],n.length===4?a[3]/255:1)}if(n.length===6||n.length===8)return Mc(parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16),n.length===8?parseInt(n.slice(6,8),16)/255:1)}let t=e.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i);if(t){let n=t[4]==null?1:t[4].endsWith("%")?parseFloat(t[4])/100:parseFloat(t[4]);return Mc(+t[1],+t[2],+t[3],Math.max(0,Math.min(1,n)))}
if(e==="transparent")return 0;if(typeof document<"u"){Cc||=document.createElement("canvas").getContext("2d"),Cc.fillStyle="#000",Cc.fillStyle=e;let n=Cc.fillStyle;if(n!==e)return QS(n)}return Mc(102,102,102,1)}var ew=e=>[e&255,e>>>8&255,e>>>16&255,(e>>>24&255)/255],lg=(e,t)=>t>=1||t==null?e:(e&16777215|(Math.round((e>>>24&255)*Math.max(0,t))&255)<<24)>>>0;var Lc=class{build(t,n,a,r=a.length){let i=1/0,o=-1/0,s=1/0,l=-1/0;for(let x=0;x<r;x++){let S=a[x],w=t[S],k=n[S];w<i&&(i=w),w>o&&(o=w),k<s&&(s=k),k>l&&(l=k)}if(!r||!Number.isFinite(i))return this.count=0,this;let c=Math.max(o-i,1e-9),u=Math.max(l-s,1e-9),d=Math.max(1,Math.min(1<<22,Math.ceil(r/2))),h=Math.max(Math.sqrt(c*u/d),Math.max(c,u)/4096,1e-9),g=Math.max(1,Math.ceil(c/h)+1),p=Math.max(1,Math.ceil(u/h)+1),y=new Uint32Array(g*p+1),m=new Uint32Array(r);for(let x=0;x<r;x++){let S=a[x],w=Math.min(p-1,Math.floor((n[S]-s)/h))*g+Math.min(g-1,Math.floor((t[S]-i)/h));m[x]=w,y[w+1]++}for(let x=0;x<g*p;x++)y[x+1]+=y[x];let v=y.slice(0,g*p),b=new Uint32Array(r);for(let x=0;x<r;x++)b[v[m[x]]++]=a[x];return Object.assign(this,{x0:i,y0:s,cs:h,nx:g,ny:p,start:y,items:b,count:r,xs:t,ys:n}),this}query(t,n,a,r){
if(!this.count)return;let{x0:i,y0:o,cs:s,nx:l,ny:c,start:u,items:d}=this,h=Math.max(0,Math.floor((t-a-i)/s)),g=Math.min(l-1,Math.floor((t+a-i)/s)),p=Math.max(0,Math.floor((n-a-o)/s)),y=Math.min(c-1,Math.floor((n+a-o)/s));if(!(g<h||y<p))for(let m=p;m<=y;m++)for(let v=h;v<=g;v++){let b=m*l+v;for(let x=u[b];x<u[b+1];x++)r(d[x])}}};var MI={circle:0,square:1,diamond:2,triangle:3},ca=Object.freeze({isHidden:!1,isHighlighted:!1,isSelected:!1,isHovered:!1,isPath:!1,isDragged:!1}),LI={readback:!1,enableNodeDrag:!0,enableEdgeEvents:!0,labelDensity:.7,labelRenderedSizeThreshold:6,labelGridCellSize:110,labelBudget:80,labelFont:"system-ui, sans-serif",stagePadding:30,zoomingRatio:1.7,doubleClickZoomingRatio:2.2,dragTolerance:3,minEdgePx:.6},RI=new Set(["x","y","placed"]),bo=class{static async prepare(t){return XS(t)}constructor(t,n,{device:a,styles:r={},settings:i={},onFail:o=null}={}){if(!a)throw new gn("WebGPURenderer needs a device (await WebGPURenderer.prepare() first)","device");this.kind="webgpu",this.graph=t,this.container=n,this.styles=r,this.onFail=o,this.settings={...LI,...i},this.camera=new Tc,this.listeners=new Map,
this.nodeStates=new Map,this.edgeStates=new Map,this.customBBox=null,this.killed=!1,this.frameId=0,this.dirty={structure:!0,style:!0,pos:!0,labels:!0,pick:!0},this.stats={renders:0,cpuMs:[],last:0,uploads:0,uploadMs:0,lastUploadMs:0};let s=l=>{let c=document.createElement("canvas");return c.className=l,Object.assign(c.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),n.appendChild(c),c};this.canvas=s("sigma-webgpu gpu-canvas"),this.labelCanvas=s("sigma-mouse gpu-labels"),this.labelCanvas.style.touchAction="none",this.core=new kc(a,this.canvas,{readback:!!this.settings.readback}),this.core.onError=l=>this.fail(l),this.core.onIdle=()=>{this.pendingRender&&!this.killed&&(this.pendingRender=!1,this.scheduleRender())},this.unlost=YS(l=>this.fail(new gn(`WebGPU de\
vice lost${l?.reason?` (${l.reason})`:""}: ${l?.message||""}`,"device-lost"))),this.info=a.__info||{},this.grid=new Lc,this.u=new Float32Array(16),this.bindGraph(),this.bindPointer(),this.camera.on("updated",()=>{this.dirty.labels=!0,this.scheduleRender()}),this.resize(),this.process(),this.renderNow()}on(t,n){return this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(n),this}once(t,n){let a=r=>{this.off(t,a),n(r)};return this.on(t,a)}off(t,n){return this.listeners.get(t)?.delete(n),this}removeListener(t,n){return this.off(t,n)}removeAllListeners(t){return t?this.listeners.delete(t):this.listeners.clear(),this}emit(t,n){for(let a of[...this.listeners.get(t)||[]])try{a(n)}catch(r){console.error(r)}}fail(t){this.killed||this.failed||(this.failed=t,this.emit("fail",
t),this.onFail?.(t))}bindGraph(){let t=this.graph,n=this.dirty,a=()=>this.scheduleRender(),r=()=>{n.structure=!0,a()},i=l=>{let c=this.idx?.get(l.key);if(c!==void 0&&l.type==="merge"&&l.data&&Object.keys(l.data).every(u=>RI.has(u))){let u=l.attributes;this.pos[2*c]=u.x,this.pos[2*c+1]=u.y,n.pos=!0,n.pick=!0,n.labels=!0}else{if(c!==void 0&&l.attributes){let u=l.attributes;this.pos[2*c]=Number.isFinite(u.x)?u.x:0,this.pos[2*c+1]=Number.isFinite(u.y)?u.y:0}n.style=!0,n.pos=!0}a()},o=()=>{n.style=!0,a()},s=()=>{n.style=!0,n.pos=!0,n.readPos=!0,a()};this.graphHandlers={nodeAdded:r,nodeDropped:r,edgeAdded:r,edgeDropped:r,cleared:r,edgesCleared:r,nodeAttributesUpdated:i,edgeAttributesUpdated:o,eachNodeAttributesUpdated:s,eachEdgeAttributesUpdated:o};for(let[l,c]of Object.entries(this.graphHandlers))
t.on(l,c)}rebuildIndex(){let t=this.graph,n=t.order;this.nodeIds=new Array(n),this.idx=new Map;let a=0;t.forEachNode(s=>{this.nodeIds[a]=s,this.idx.set(s,a),a++});let r=Math.max(16,n);(!this.pos||this.pos.length<2*r)&&(this.pos=new Float32Array(2*r),this.nstyle=new Uint32Array(4*r),this.order=new Uint32Array(r),this.radius=new Float32Array(r),this.hidden=new Uint8Array(r),this.top=new Uint8Array(r));for(let s=0;s<n;s++){let l=t.getNodeAttributes(this.nodeIds[s]);this.pos[2*s]=Number.isFinite(l.x)?l.x:0,this.pos[2*s+1]=Number.isFinite(l.y)?l.y:0}let i=Math.max(16,t.size);(!this.edgeBuf||this.edgeBuf.length<4*i)&&(this.edgeBuf=new Uint32Array(4*i),this.edgeF=new Float32Array(this.edgeBuf.buffer),this.edgeIdsDrawn=new Array(i));let o=[];for(let s=0;s<n;s++)o.push(s);if(n>4e3){let s=new Float64Array(
n);for(let l=0;l<n;l++)s[l]=t.degree(this.nodeIds[l]);o.sort((l,c)=>s[c]-s[l]),o.length=4e3}else o.sort((s,l)=>t.degree(this.nodeIds[l])-t.degree(this.nodeIds[s]));this.labelOrder=o;for(let s of this.nodeStates.keys())t.hasNode(s)||this.nodeStates.delete(s);for(let s of this.edgeStates.keys())t.hasEdge(s)||this.edgeStates.delete(s)}getNodeState(t){return this.nodeStates.get(t)||ca}getEdgeState(t){return this.edgeStates.get(t)||ca}setNodeState(t,n){let a=this.nodeStates.get(t);return this.nodeStates.set(t,a?Object.assign(a,n):{...ca,...n}),this.dirty.style=!0,this.scheduleRender(),this}setNodesState(t,n){for(let a of t){let r=this.nodeStates.get(a);r?Object.assign(r,n):this.nodeStates.set(a,{...ca,...n})}return this.dirty.style=!0,this.scheduleRender(),this}setEdgeState(t,n){return this.setEdgesState(
[t],n)}setEdgesState(t,n){for(let a of t){let r=this.edgeStates.get(a);r?Object.assign(r,n):this.edgeStates.set(a,{...ca,...n})}return this.dirty.style=!0,this.scheduleRender(),this}getNodesState(){return this.nodeStates}getGraph(){return this.graph}getContainer(){return this.container}getCamera(){return this.camera}getSetting(t){return this.settings[t]}setSetting(t,n){return this.settings[t]=n,this.dirty.labels=!0,this.scheduleRender(),this}updateSetting(t,n){return this.setSetting(t,n(this.settings[t]))}getSettings(){return{...this.settings}}setCustomBBox(t){return this.customBBox=t?{x:[...t.x],y:[...t.y]}:null,this.dirty.pos=!0,this.scheduleRender(),this}getCustomBBox(){return this.customBBox}getBBox(){return this.extent}getDimensions(){return{width:this.width,height:this.height}}getStagePadding(){
return this.settings.stagePadding}process(){let t=this.dirty;if(t.structure&&(this.rebuildIndex(),t.structure=!1,t.style=!0,t.pos=!0,t.upload=!0,t.readPos=!1),t.readPos){let n=this.graph;for(let a=0;a<this.nodeIds.length;a++){let r=n.getNodeAttributes(this.nodeIds[a]);this.pos[2*a]=Number.isFinite(r.x)?r.x:0,this.pos[2*a+1]=Number.isFinite(r.y)?r.y:0}t.readPos=!1,t.pos=!0,t.pick=!0}return t.pos&&this.computeExtent(),t.style&&this.rebuildStyle(),this}computeExtent(){let t=this.nodeIds.length,n=this.pos,a=1/0,r=-1/0,i=1/0,o=-1/0;if(this.customBBox)[a,r]=this.customBBox.x,[i,o]=this.customBBox.y;else for(let s=0;s<t;s++){let l=n[2*s],c=n[2*s+1];l<a&&(a=l),l>r&&(r=l),c<i&&(i=c),c>o&&(o=c)}Number.isFinite(a)||(a=0,r=1,i=0,o=1),this.extent={x:[a,r],y:[i,o]},this.norm=sg(this.extent)}rebuildStyle(){
let t=this.graph,n=this.styles,a=this.nodeIds.length,r=!1;for(let v of this.nodeStates.values())if(v.isHighlighted){r=!0;break}let i=this.graphState={hasHighlighted:r,hasHovered:!!this.hoveredNode},o=this.nstyle,s=this.radius,l=this.hidden,c=this.top,u=0,d=[];for(let v=0;v<a;v++){let b=this.nodeIds[v],x=t.getNodeAttributes(b),S=this.nodeStates.get(b)||ca;if(S.isHidden||x.hidden){l[v]=1,c[v]=0;continue}l[v]=0;let w=n.nodeSize?n.nodeSize(x,S,i):x.size||10,k=n.nodeOpacity?n.nodeOpacity(x):x.opacity??1,E=lg(vo(n.nodeColor?n.nodeColor(x,S,i):x.color||"#666"),k),A=lg(vo(n.nodeBorder?n.nodeBorder(x,S,i):x.borderColor||x.color||"#666"),k),T=MI[n.nodeShape?n.nodeShape(x):x.shape]??0;s[v]=w,o[4*v]=II(w),o[4*v+1]=E,o[4*v+2]=A,o[4*v+3]=T;let C=S.isHovered||S.isSelected||S.isHighlighted;c[v]=C?1:0,C?d.
push(v):this.order[u++]=v}for(let v of d)this.order[u++]=v;this.orderCount=u;let h=this.edgeBuf,g=this.edgeF,p=this.edgeIdsDrawn,y=0,m=[];t.forEachEdge((v,b,x,S)=>{let w=this.edgeStates.get(v)||ca;if(w.isHidden||b.hidden)return;let k=this.idx.get(x),E=this.idx.get(S);if(!(k===void 0||E===void 0||l[k]||l[E])){if(w.isHighlighted||w.isPath){m.push([v,b,w,k,E]);return}this.writeEdge(h,g,p,y++,v,b,w,k,E,i)}});for(let[v,b,x,S,w]of m)this.writeEdge(h,g,p,y++,v,b,x,S,w,i);this.edgeCount=y,this.dirty.style=!1,this.dirty.upload=!0,this.dirty.labels=!0,this.dirty.pick=!0}writeEdge(t,n,a,r,i,o,s,l,c,u){let d=this.styles,h=d.edgeSize?d.edgeSize(o,s,u):o.size||1,g=d.edgeDashed?d.edgeDashed(o,s):!!o.dashed;t[4*r]=l,t[4*r+1]=c,t[4*r+2]=vo(d.edgeColor?d.edgeColor(o,s,u):o.color||"#ccc"),n[4*r+3]=g?-Math.max(
h,.001):Math.max(h,.001),a[r]=i}scheduleRender(){return this.killed||this.raf?this:(this.raf=requestAnimationFrame(()=>{this.raf=null,this.renderNow()}),this)}scheduleRefresh(){return this.dirty.style=!0,this.scheduleRender()}refresh(){return this.killed?this:(this.dirty.style=!0,this.dirty.readPos=!0,this.renderNow(),this)}render(){return this.renderNow()}transform(t=this.camera.getState()){return JS(t,this.width||1,this.height||1,this.norm||sg({x:[0,1],y:[0,1]}),this.settings.stagePadding)}renderNow(){if(this.killed||this.failed)return this;this.raf&&(cancelAnimationFrame(this.raf),this.raf=null);let t=performance.now();this.emit("beforeRender");try{if(this.process(),this.core.inFlight>=ZS)return this.pendingRender=!0,this.stats.skipped=(this.stats.skipped||0)+1,this;let r=this.dirty;if(r.
upload){let c=performance.now();this.core.setNodes(this.pos,this.nstyle,this.nodeIds.length),this.core.setOrder(this.order,this.orderCount),this.core.setEdges(this.edgeBuf,this.edgeCount),r.upload=!1,r.pos=!1,this.stats.uploads++,this.stats.lastUploadMs=performance.now()-c,this.stats.uploadMs+=this.stats.lastUploadMs}else r.pos&&(this.core.setPositions(this.pos,this.nodeIds.length),r.pos=!1);let i=this.transform(),o=this.u,s=this.camera;o[0]=this.width,o[1]=this.height,o[2]=s.x,o[3]=s.y,o[4]=i.c,o[5]=i.s,o[6]=i.k,o[7]=yo(s.ratio),o[8]=this.norm.dX,o[9]=this.norm.dY,o[10]=1/this.norm.ratio,o[11]=2,o[12]=7,o[13]=5,o[14]=this.settings.minEdgePx,o[15]=0;let l=ew(vo(this.styles.background?this.styles.background():"#ffffff"));this.core.render(o,[l[0]/255,l[1]/255,l[2]/255,l[3]]),r.labels&&(this.
drawLabels(i),r.labels=!1)}catch(r){return this.fail(r),this}this.frameId++;let n=performance.now()-t,a=this.stats;return a.renders++,a.cpuMs.push(n),a.cpuMs.length>120&&a.cpuMs.shift(),a.last=n,this.emit("afterRender"),this}resize(){let t=this.container.getBoundingClientRect(),n=window.devicePixelRatio||1,a=Math.max(1,Math.round(t.width||this.container.clientWidth||1)),r=Math.max(1,Math.round(t.height||this.container.clientHeight||1));return a===this.width&&r===this.height&&n===this.dpr?this:(this.width=a,this.height=r,this.dpr=n,this.core.resize(Math.round(a*n),Math.round(r*n)),this.labelCanvas.width=Math.round(a*n),this.labelCanvas.height=Math.round(r*n),this.dirty.labels=!0,this.scheduleRender(),this)}drawLabels(t){let n=this.graph,a=this.styles,r=this.labelCanvas,i=r.getContext("2d"),
o=this.dpr||1;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,r.width,r.height),i.setTransform(o,0,0,o,0,0),!this.nodeIds?.length)return;let s=this.graphState||{hasHighlighted:!1},l=yo(this.camera.ratio),c=this.width,u=this.height,d=a.labelSize?a.labelSize():14,h=`${d}px ${this.settings.labelFont}`;i.font=h,i.textBaseline="middle";let g=this.settings.labelGridCellSize,p=new Set,y=new Set,m=S=>{let w=jr(this.norm,this.pos[2*S],this.pos[2*S+1]);return Ec(t,w.x,w.y)},v=(S,w)=>{let k=this.nodeIds[S];if(y.has(k)||this.hidden[S])return!1;let E=n.getNodeAttributes(k),A=this.nodeStates.get(k)||ca,T=a.labelVisibility?a.labelVisibility(E,A,s):"auto";if(T==="hidden")return!1;let C=a.label?a.label(E):E.label;if(!C)return!1;let M=m(S),_=this.radius[S]*l;if(M.x<-200||M.y<-50||M.x>c+50||M.y>u+50)return!1;
if(!w&&T!=="visible"){if(_<this.settings.labelRenderedSizeThreshold)return!1;let I=`${Math.floor(M.x/g)}:${Math.floor(M.y/(g/3))}`;if(p.has(I))return!1;p.add(I)}let L=M.x+_+3,R=M.y;if(A.isHovered){let I=i.measureText(C).width;i.fillStyle=a.backdrop?a.backdrop():"rgba(255,255,255,0.9)",i.beginPath(),i.roundRect?.(L-4,R-d/2-4,I+8,d+8,5),i.fill()}return i.fillStyle=a.labelColor?a.labelColor(E,A,s):"#000",i.fillText(C,L,R),y.add(k),!0};this.hoveredNode!=null&&this.idx.has(this.hoveredNode)&&v(this.idx.get(this.hoveredNode),!0);let b=0;for(let[S,w]of this.nodeStates){if(b>=300)break;(w.isSelected||w.isHighlighted)&&this.idx.has(S)&&v(this.idx.get(S),!0)&&b++}let x=Math.round(this.settings.labelBudget*(this.settings.labelDensity??.7)/.7);for(let S of this.labelOrder){if(x<=0)break;v(S,!1)&&x--}}graphToFramedGraph(t){
return jr(this.norm,t.x,t.y)}framedGraphToGraph(t){return _c(this.norm,t.x,t.y)}framedGraphToViewport(t,n={}){return Ec(this.transform(n.cameraState||this.camera.getState()),t.x,t.y)}viewportToFramedGraph(t,n={}){return qa(this.transform(n.cameraState||this.camera.getState()),t.x,t.y)}graphToViewport(t,n={}){let a=jr(this.norm,t.x,t.y);return this.framedGraphToViewport(a,n)}viewportToGraph(t,n={}){let a=this.viewportToFramedGraph(t,n);return _c(this.norm,a.x,a.y)}getGraphToViewportRatio(){return this.transform().k/this.norm.ratio}getNodeDisplayData(t){let n=this.idx?.get(t);if(n===void 0)return;let a=jr(this.norm,this.pos[2*n],this.pos[2*n+1]);return{x:a.x,y:a.y,size:this.radius[n],color:this.styles.nodeColor?this.styles.nodeColor(this.graph.getNodeAttributes(t),this.getNodeState(t),this.graphState||
{}):this.graph.getNodeAttribute(t,"color"),hidden:!!this.hidden[n],label:this.graph.getNodeAttribute(t,"label")}}ensurePick(){if(!this.dirty.pick)return;let t=this.nodeIds.length,n=new Float32Array(t),a=new Float32Array(t);for(let r=0;r<t;r++)n[r]=this.pos[2*r],a[r]=this.pos[2*r+1];this.maxRadius=0;for(let r=0;r<this.orderCount;r++){let i=this.radius[this.order[r]];i>this.maxRadius&&(this.maxRadius=i)}this.grid.build(n,a,this.order,this.orderCount),this.dirty.pick=!1}getNodeAtPosition(t){if(!this.nodeIds?.length)return null;this.process(),this.ensurePick();let n=this.transform(),a=qa(n,t.x,t.y),r=_c(this.norm,a.x,a.y),i=n.k/this.norm.ratio,o=yo(this.camera.ratio),s=(this.maxRadius*o+2)/i,l=null,c=1/0;return this.grid.query(r.x,r.y,s,u=>{let d=(this.pos[2*u]-r.x)*i,h=(this.pos[2*u+1]-r.y)*i,
g=Math.hypot(d,h),p=this.radius[u]*o+1;if(g>p)return;let y=g-(this.top[u]?1e6:0)-u*1e-9;y<c&&(c=y,l=u)}),l==null?null:this.nodeIds[l]}getEdgeAtPosition(t){if(!this.edgeCount||this.edgeCount>3e5)return null;let n=this.transform(),a=yo(this.camera.ratio),r=null,i=1/0,o=s=>{let l=jr(this.norm,this.pos[2*s],this.pos[2*s+1]);return Ec(n,l.x,l.y)};for(let s=0;s<this.edgeCount;s++){let l=o(this.edgeBuf[4*s]),c=o(this.edgeBuf[4*s+1]),u=c.x-l.x,d=c.y-l.y,h=u*u+d*d,g=h?((t.x-l.x)*u+(t.y-l.y)*d)/h:0;g=Math.max(0,Math.min(1,g));let p=Math.hypot(t.x-l.x-g*u,t.y-l.y-g*d),y=Math.max(3,Math.abs(this.edgeF[4*s+3])*a/2+2);p<=y&&p<i&&(i=p,r=this.edgeIdsDrawn[s])}return r}bindPointer(){let t=this.labelCanvas,n=this.settings,a=u=>{let d=t.getBoundingClientRect();return{x:u.clientX-d.left,y:u.clientY-d.top}},r=(u,d)=>{
let h={x:d.x,y:d.y,original:u,sigmaDefaultPrevented:!1,preventSigmaDefault(){h.sigmaDefaultPrevented=!0}};return h},i=null,o=null,s=null,l=u=>{if(u!==this.hoveredNode){if(this.hoveredNode!=null){let d=this.hoveredNode;this.hoveredNode=null,this.graph.hasNode(d)&&this.setNodeState(d,{isHovered:!1}),this.emit("leaveNode",{node:d})}u!=null&&(this.hoveredNode=u,this.setNodeState(u,{isHovered:!0}),this.emit("enterNode",{node:u})),t.style.cursor=u!=null?"pointer":i?.panning?"grabbing":""}},c={pointerdown:u=>{if(u.button!==0)return;let d=a(u),h=this.getNodeAtPosition(d);i={p:d,start:d,node:h,cam:this.camera.getState(),moved:!1,panning:!h,dragging:!1,id:u.pointerId},t.setPointerCapture?.(u.pointerId),this.emit(h?"downNode":"downStage",{node:h,event:r(u,d)})},pointermove:u=>{let d=a(u);if(i){let h=Math.
hypot(d.x-i.start.x,d.y-i.start.y);if(!i.moved&&h<n.dragTolerance)return;if(i.moved=!0,i.node&&n.enableNodeDrag){i.dragging||(i.dragging=!0,this.setNodeState(i.node,{isDragged:!0}),this.emit("nodeDragStart",{node:i.node,event:r(u,d)}));let g=this.viewportToGraph(d);this.graph.mergeNodeAttributes(i.node,{x:g.x,y:g.y}),this.emit("nodeDrag",{node:i.node,event:r(u,d)})}else if(i.panning||!n.enableNodeDrag){let g=this.transform(i.cam),p=qa(g,i.start.x,i.start.y),y=qa(g,d.x,d.y);this.camera.setState({x:i.cam.x-(y.x-p.x),y:i.cam.y-(y.y-p.y)}),t.style.cursor="grabbing"}return}s=d,!o&&(o=requestAnimationFrame(()=>{o=null,!i&&s&&!this.killed&&l(this.getNodeAtPosition(s))}))},pointerup:u=>{if(!i)return;let d=i;i=null;let h=a(u);if(t.releasePointerCapture?.(d.id),t.style.cursor=this.hoveredNode!=null?
"pointer":"",d.dragging){this.setNodeState(d.node,{isDragged:!1}),this.emit("nodeDragEnd",{node:d.node,allDraggedNodes:[d.node],event:r(u,h)});return}d.moved||(d.node?this.emit("clickNode",{node:d.node,event:r(u,h)}):this.emit("clickStage",{event:r(u,h)}))},pointerleave:()=>{i||l(null),this.emit("leaveStage",{})},dblclick:u=>{let d=a(u),h=this.getNodeAtPosition(d),g=r(u,d);this.emit(h?"doubleClickNode":"doubleClickStage",{node:h,event:g}),g.sigmaDefaultPrevented||this.zoomAround(d,n.doubleClickZoomingRatio,250)},contextmenu:u=>{u.preventDefault();let d=a(u),h=this.getNodeAtPosition(d),g=r(u,d);if(h)return this.emit("rightClickNode",{node:h,event:g});let p=this.settings.enableEdgeEvents!==!1?this.getEdgeAtPosition(d):null;if(p)return this.emit("rightClickEdge",{edge:p,event:g});this.emit("r\
ightClickStage",{event:g})},wheel:u=>{u.preventDefault();let d=a(u),h=Math.pow(n.zoomingRatio,Math.max(-1,Math.min(1,-u.deltaY/(u.deltaMode===1?3:100))));this.zoomAround(d,h,0),this.emit("wheelStage",{event:r(u,d)})}};this.domHandlers=c;for(let[u,d]of Object.entries(c))t.addEventListener(u,d,u==="wheel"?{passive:!1}:void 0)}zoomAround(t,n,a=0){let r=this.camera,i=r.getState(),o=r.getBoundedRatio(i.ratio/n),s=qa(this.transform(i),t.x,t.y),l={...i,ratio:o},c=qa(this.transform(l),t.x,t.y),u={x:i.x+(s.x-c.x),y:i.y+(s.y-c.y),ratio:o};return a?r.animate(u,{duration:a}):r.setState(u)}kill(){if(!this.killed){this.killed=!0,this.raf&&cancelAnimationFrame(this.raf);for(let[t,n]of Object.entries(this.graphHandlers||{}))this.graph.removeListener(t,n);for(let[t,n]of Object.entries(this.domHandlers||{}))
this.labelCanvas.removeEventListener(t,n);this.unlost?.(),this.core.destroy(),this.canvas.remove(),this.labelCanvas.remove(),this.emit("kill"),this.listeners.clear()}}perf(){let t=[...this.stats.cpuMs].sort((n,a)=>n-a);return{renders:this.stats.renders,cpuMedianMs:t.length?t[Math.floor(t.length/2)]:0,lastUploadMs:this.stats.lastUploadMs,nodes:this.orderCount||0,edges:this.edgeCount||0,adapter:this.info}}},tw=new Float32Array(1),DI=new Uint32Array(tw.buffer);function II(e){return tw[0]=e,DI[0]}var nw=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)/4294967296};function aw(e,t,{seed:n=1}={}){let a=e.map(u=>typeof u=="string"?u:u.id).filter(Boolean),r=new Map(a.map((u,d)=>[u,d])),i=a.length,o=new Float32Array(i),s=new Float32Array(i),l=new Uint32Array(i);for(let u=0;u<i;u++){let d=typeof e[u]=="object"?e[u]:null;if(d&&Number.isFinite(d.x)&&Number.isFinite(d.y))o[u]=d.x,s[u]=d.y;else{let h=nw(a[u]+":"+n)*Math.PI*2,g=40+nw(a[u])*80;o[u]=Math.cos(h)*g,s[u]=Math.sin(h)*g}l[u]=d?.pinned?1:0}let c=[];for(let u of t||[]){let d=r.get(u.source??u[0]??u.fromId),h=r.get(u.target??u[1]??u.toId);d===void 0||h===void 0||d===h||c.push(d,h)}return{ids:a,x:o,y:s,pinned:l,edges:Uint32Array.from(c),n:i,e:c.length/2}}function Rc({n:e,spacing:t=5}={}){
let n=18+Math.max(0,10-t)*2;return{n:e,k:n,repulsion:1,attraction:1,dt:.08,cooling:Math.max(4,n*.8)}}function PI(e,t=Rc(e)){let{x:n,y:a,pinned:r,edges:i,n:o}=e,s=new Float32Array(o),l=new Float32Array(o),c=t.k,u=t.repulsion,d=t.attraction;for(let p=0;p<o;p++)if(!r[p])for(let y=0;y<o;y++){if(y===p)continue;let m=n[p]-n[y],v=a[p]-a[y],b=Math.hypot(m,v);b<.01&&(b=.01);let x=u*c*c/b;s[p]+=m/b*x,l[p]+=v/b*x}for(let p=0;p<i.length;p+=2){let y=i[p],m=i[p+1],v=n[m]-n[y],b=a[m]-a[y],x=Math.hypot(v,b);x<.01&&(x=.01);let S=d*x*x/c,w=v/x,k=b/x;r[y]||(s[y]+=w*S,l[y]+=k*S),r[m]||(s[m]-=w*S,l[m]-=k*S)}let h=t.cooling,g=t.dt;for(let p=0;p<o;p++){if(r[p])continue;let y=s[p],m=l[p],v=Math.hypot(y,m);v>h&&(y=y/v*h,m=m/v*h),n[p]+=y*g,a[p]+=m*g}return e}function xo(e,{iterations:t=40,spacing:n=5}={}){let a=Rc(
{n:e.n,spacing:n});for(let r=0;r<t;r++)a.cooling=Math.max(1.5,a.cooling*.96),PI(e,a);return e}function rw(e){let t=new Map;for(let n=0;n<e.n;n++)t.set(e.ids[n],{x:e.x[n],y:e.y[n]});return t}var FI=`
struct P { n: u32, e: u32, k: f32, repulsion: f32, attraction: f32, dt: f32, cooling: f32, _pad: f32 };
@group(0) @binding(0) var<uniform> p: P;
@group(0) @binding(1) var<storage, read> posIn: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> posOut: array<vec2f>;
@group(0) @binding(3) var<storage, read> edges: array<u32>;
@group(0) @binding(4) var<storage, read> pinned: array<u32>;

@compute @workgroup_size(64)
fn step(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= p.n) { return; }
  if (pinned[i] != 0u) { posOut[i] = posIn[i]; return; }
  var fx = 0.0; var fy = 0.0;
  let pi = posIn[i];
  for (var j = 0u; j < p.n; j++) {
    if (j == i) { continue; }
    let d = pi - posIn[j];
    var dist = length(d);
    if (dist < 0.01) { dist = 0.01; }
    let f = p.repulsion * p.k * p.k / dist;
    fx += (d.x / dist) * f; fy += (d.y / dist) * f;
  }
  for (var e = 0u; e < p.e; e++) {
    let a = edges[e * 2u]; let b = edges[e * 2u + 1u];
    if (a != i && b != i) { continue; }
    let other = select(b, a, a == i);
    let d = posIn[other] - pi; // toward the other end of the spring
    let dist = max(length(d), 0.01);
    let f = p.attraction * dist * dist / p.k;
    fx += (d.x / dist) * f; fy += (d.y / dist) * f;
  }
  var dx = fx; var dy = fy;
  let len = length(vec2f(dx, dy));
  if (len > p.cooling) { dx = dx / len * p.cooling; dy = dy / len * p.cooling; }
  posOut[i] = pi + vec2f(dx, dy) * p.dt;
}
`;function cg(e,t){return Math.ceil(e/t)*t}async function iw(e,t,{iterations:n=40,spacing:a=5}={}){if(!e||t.n>4e3)return xo(t,{iterations:n,spacing:a}),{backend:"cpu",iterations:n};let r=t.n,i=e.createShaderModule({code:FI}),o=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}]}),s=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[o]}),compute:{module:i,entryPoint:"step"}}),l=cg(r*8,16),c=cg(Math.max(8,t.edges.
length*4),16),u=cg(Math.max(4,r*4),16),d=(S,w)=>e.createBuffer({size:S,usage:w}),h=d(32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),g=d(l,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC),p=d(l,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC),y=d(c,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),m=d(u,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),v=new Float32Array(r*2);for(let S=0;S<r;S++)v[2*S]=t.x[S],v[2*S+1]=t.y[S];e.queue.writeBuffer(g,0,v),t.edges.length&&e.queue.writeBuffer(y,0,t.edges),e.queue.writeBuffer(m,0,t.pinned);let b=Rc({n:r,spacing:a}),x=Math.ceil(r/64);try{for(let E=0;E<n;E++){b.cooling=Math.max(1.5,b.cooling*.96);let A=new ArrayBuffer(32),T=new DataView(A);T.setUint32(0,r,!0),T.setUint32(4,t.e,!0),T.setFloat32(8,b.k,!0),
T.setFloat32(12,b.repulsion,!0),T.setFloat32(16,b.attraction,!0),T.setFloat32(20,b.dt,!0),T.setFloat32(24,b.cooling,!0),T.setFloat32(28,0,!0),e.queue.writeBuffer(h,0,A);let C=e.createBindGroup({layout:o,entries:[{binding:0,resource:{buffer:h}},{binding:1,resource:{buffer:g}},{binding:2,resource:{buffer:p}},{binding:3,resource:{buffer:y}},{binding:4,resource:{buffer:m}}]}),M=e.createCommandEncoder(),_=M.beginComputePass();_.setPipeline(s),_.setBindGroup(0,C),_.dispatchWorkgroups(x),_.end(),e.queue.submit([M.finish()]);let L=g;g=p,p=L}let S=e.createBuffer({size:l,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),w=e.createCommandEncoder();w.copyBufferToBuffer(g,0,S,0,l),e.queue.submit([w.finish()]),await S.mapAsync(GPUMapMode.READ);let k=new Float32Array(S.getMappedRange().slice(0));S.
unmap(),S.destroy();for(let E=0;E<r;E++)t.x[E]=k[2*E],t.y[E]=k[2*E+1];return{backend:"webgpu",iterations:n}}catch(S){return xo(t,{iterations:n,spacing:a}),{backend:"cpu",iterations:n,error:String(S?.message||S)}}finally{h.destroy(),g.destroy(),p.destroy(),y.destroy(),m.destroy()}}var sw=["auto","webgpu","webgl"],lw="explore.renderer",cw={webgpu:"WebGPU",webgl:"WebGL"};function qr(e){let t=String(e??"").trim().toLowerCase();return sw.includes(t)?t:"auto"}function ow({pref:e="auto",hasApi:t=!1,adapter:n=null,error:a=null}={}){if(e=qr(e),e==="webgl")return{renderer:"webgl",pref:e,fallback:!1,note:null};if(!!t&&!!n)return{renderer:"webgpu",pref:e,fallback:!1,note:null};let i=t?a?`WebGPU adapter request failed: ${a}`:"no WebGPU adapter is available":"this browser has no WebGPU (navigator.gpu is missing)";return{renderer:"webgl",pref:e,fallback:e==="webgpu",note:e==="webgpu"?`WebGPU unavailable (${i}); using WebGL.`:null}}async function zI(e=globalThis.navigator,{timeoutMs:t=4e3}={}){let n=e?.gpu;if(!n||typeof n.requestAdapter!="function")return{hasApi:!1,adapter:null,error:null};
try{return{hasApi:!0,adapter:await Promise.race([n.requestAdapter({powerPreference:"high-performance"}),new Promise((r,i)=>setTimeout(()=>i(new Error("timed out")),t))])||null,error:null}}catch(a){return{hasApi:!0,adapter:null,error:String(a?.message||a)}}}async function uw(e,t=globalThis.navigator,n){if(e=qr(e),e==="webgl")return{...ow({pref:e}),adapter:null};let a=await zI(t,n);return{...ow({pref:e,...a}),adapter:a.adapter}}function Ic(e,t){return{renderer:"webgl",pref:qr(e),fallback:!0,note:`WebGPU failed to start (${String(t?.message||t||"unknown error")}); using WebGL.`}}function dw(e=globalThis.localStorage,t=null){if(t!=null&&sw.includes(String(t).toLowerCase()))return qr(t);try{return qr(e?.getItem(lw))}catch{return"auto"}}function hw(e,t=globalThis.localStorage){let n=qr(e);try{t?.
setItem(lw,n)}catch{}return n}var ug=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function fw({nodeCount:e=0,edgeCount:t=0,cameraRatio:n=1,moving:a=!1,settings:r={}}={}){let i=ug(r.labelZoomThreshold,6),o=ug(r.hideEdgesOnMoveAbove,5e3),s=ug(r.autoClusterAbove,15e3),l=Math.max(0,e|0),c=Math.max(0,t|0),u=Number.isFinite(n)&&n>0?n:1,d=l>=800||c>=1200,h=u>1.5,g=d&&u>=Math.max(1.2,i/4),p=!!a&&c>o,y=d,m=p||d&&(h||c>2500);return{large:d,viewportCull:d,drawLabels:!g,drawConnectors:!p,obstacleRouting:!y,drawJumps:!m,simpleBlocks:!1,hideEdgesOnMoveAbove:o,labelZoomThreshold:i,autoClusterAbove:s}}function dg(e,{nodeCount:t=0,edgeCount:n=0,visibleNodes:a=t,visibleEdges:r=n,forcedLabels:i=0}={}){let o=e.viewportCull?Math.max(0,a):Math.max(0,t),s=e.drawConnectors?e.viewportCull?Math.max(0,r):Math.max(0,n):0,l=e.obstacleRouting?
o:0;return{nodesConsidered:o,edgesRouted:s,obstacleChecks:s*l,labelsPlanned:e.drawLabels?o:Math.min(o,Math.max(0,i)),jumps:e.drawJumps&&e.drawConnectors?s:0}}function hg(e,t,n,a=80){return e&&e.x>=-a&&e.y>=-a&&e.x<=t+a&&e.y<=n+a}function gw({nodeCount:e=0,edgeCount:t=0,cameraRatio:n=1,moving:a=!1,settings:r={}}={}){return{large:!1,viewportCull:!1,drawLabels:!0,drawConnectors:!0,obstacleRouting:!0,drawJumps:!0,simpleBlocks:!1,hideEdgesOnMoveAbove:r.hideEdgesOnMoveAbove??5e3,labelZoomThreshold:r.labelZoomThreshold??6,autoClusterAbove:r.autoClusterAbove??15e3,nodeCount:e,edgeCount:t,cameraRatio:n,moving:a}}var D=e=>document.querySelector(e),xe=async(e,t)=>{let n=await fetch(e,t===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error((await n.json().catch(()=>({}))).error||n.statusText);return n.json()},Io=async(e,t,n)=>{let a=t==="GET"?{method:t}:{method:t,headers:{"content-type":"application/json"},body:JSON.stringify(n||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},ve=new URLSearchParams(location.search),OI=ve.get("lodWrong")==="1"?gw:fw,f={sizeScale:1,theme:localStorage.getItem("explore.theme")||ve.get("theme")||"light",styleConfig:null,style:null,designer:{...L1,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...Hd,...JSON.parse(
localStorage.getItem("explore.layout")||"{}"),...ve.get("nested")==="1"?{nested:!0}:{}},pinned:new Set,selected:new Set,selectedLinks:new Set,hovered:null,hoveredEdge:null,matrixOpen:!1,matrixOrder:"default",matrixModel:null,matrixMarks:null,matrixLayout:null,projectionOpen:!1,projectionModel:null,projectionHover:null,projectionBrush:null,flowOpen:!1,flowGrouping:"type",flowProperty:"",flowWeight:"auto",flowModel:null,flowLayout:null,diffusion:null,diffusionStep:0,diffusionSeed:1,diffusionSpeed:1,diffusionPlaying:!1,diffusionTimer:null,diffusionColors:null,diffusionHeld:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,containers:{on:!0,collapsed:new Set,wrong:ve.get("containerWrong")==="1"},containerHidden:new Set,nestedWrong:ve.get("nestedWrong")==="1",playbackPlaying:!1,playbackSpeed:1,
playbackTimer:null,heldPositions:{},eventsOpen:!1,historyOpen:!1,eventPlot:null,historyCompare:null,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ve.get("mode"))?ve.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ve.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,
heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:ve.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},P=new pe({type:"directed",multi:!0,allowSelfLoops:!0}),Ja=new Ys(P,{onNodeAdded:e=>{f.newNodes.add(e.id)},onItemChanged:e=>{f.dirtyStyle.add(e.id)}});f.dirtyStyle=new Set;async function Fw(){let e=ve.get("style"),t=e?null:localStorage.getItem("explore.style");f.styleConfig=t?JSON.parse(t):await xe(e||"/explore/style-config.v1.json"),f.styleUrl=t?null:e||"/explore/style-config.v1.json",Va(f.styleConfig,!1)}function Va(e,t=!0){f.style=ev(e,{theme:f.theme}),f.style.symbols&&Po.configure({size:f.
style.symbols.size,defaultSet:f.style.symbols.defaultSet}),z&&!!f.style.symbols!==Gw&&(z.kill(),z=null,Vc(),f.fieldLevel=0,Me(),tt()),f.styleConfig=e,t&&(localStorage.setItem("explore.style",JSON.stringify(e)),f.styleUrl=null),D("#style-warnings").textContent=f.style.warnings.length?f.style.warnings.join(`
`):"",D("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=f.theme;let n=f.style.colors;for(let[a,r]of Object.entries(n))document.documentElement.style.setProperty(`--${a}`,r);Bt(),z?.setSetting?.("labelDensity",f.style.settings?.labelDensity??.85)}var zw=(e,t)=>e.length>t?e.slice(0,t-1)+"\u2026":e;function bt(e){if(!P.hasNode(e))return;let t=P.getNodeAttribute(e,"item"),n=f.style.nodeStyle(t),a=f.pinned.has(e),r=f.pm.enabled?f.pm.metrics[e]:null,i=r?.alert&&f.pm.alerts,o=r&&f.pm.size?n.size*Math.min(3,1+.35*Math.log2(1+r.degree)):n.size,s=[...n.badges||[],...i?["\u26A0"]:[]];t.type==="Entity"&&!n.symbol&&t.properties?.recordCount>1&&s.push(`\xD7${t.properties.recordCount}`);let l=n.symbol?Po.get(n.symbol):null,c=yf(f.designer?.labelTemplate||"\
{label}",t)||Xt(t),u=zw(c,n.labelMaxLength||28),d=D1(f.designer,t.type),h=(f.style.symbols?Vy(t,u,f.style.symbols,f.fieldLevel||0):u)+(s.length?" "+s.join(""):""),g=d?.fontSize||n.fontSize||13,p=mt({x:0,y:0,label:h,name:h,type:t.type,fontSize:g},g),y=t.supernode?12+3.2*Math.sqrt(t.properties?.count||1):0;P.mergeNodeAttributes(e,{size:Math.max(y,Math.max(l?o*1.45:o,Math.max(p.w,p.h)/2)),color:t.supernode?"#7C3AED":d?.color||n.color,shape:t.supernode?"circle":d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:n.symbol&&!l?n.symbol.key:null,symId:n.symbol?n.symbol.key:null,label:h,nodeType:t.type||"",labelSize:g,borderColor:a?f.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":n.borderWidth>0&&n.borderColor?n.borderColor:n.color,opacity:0,labelShow:n.labelVisible,streamDegree:r?
r.degree:null,streamAlert:i?r.alert.alertId:null}),!t.supernode&&f.enc&&(f.enc.size||f.enc.color||f.enc.opacity||f.enc.border)&&Vf(e),f.diffusionColors&&(f.diffusionColors[e]?P.mergeNodeAttributes(e,{color:f.diffusionColors[e],borderColor:f.diffusionColors[e]}):P.mergeNodeAttributes(e,{color:"#C5CAD3",borderColor:"#C5CAD3"}))}function GI(){return jv(f.layout.routing||"auto",f.layout.kind,f.layout.orientation)}function BI(e,t){let n=t.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return zw(Number.isFinite(a)&&a>1?`${n} \xD7${a}`:n,22)}function Jr(e){if(!P.hasEdge(e))return;let t=P.getEdgeAttribute(e,"item"),n=f.style.linkStyle(t),a=I1(f.designer,t.type);P.mergeEdgeAttributes(e,{size:n.width,color:a?.
color||n.color,head:n.arrow==="to"||n.arrow==="both"?"arrow":"none",tail:n.arrow==="both"?"arrow":"none",dashed:n.dash==="dashed"||n.dash==="dotted",label:BI(t,n),path:GI(),labelColor:f.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:f.style.colors.labelBg,labelBackgroundPadding:3}),f.enc?.edge&&Kf(e)}function Bt(){f.style&&(P.forEachNode(bt),P.forEachEdge(Jr),z?.refresh(),Oo(),Yc(),f.map.dirty=!0)}function jc(e,t){let n=e.name,a=t[0].toUpperCase()+t.slice(1),r=n==="step"?[["path_step_",`path_${t}_`],["STEP_",t==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${t}_`]]:[["path_stepCurved_",`path_${t}_`],["STEPC_",t==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${t}_`]],i=o=>r.
reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:t,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var $I=jc(Os({orientation:"vertical"}),"stepDown"),UI=jc(Os({orientation:"horizontal"}),"stepSide"),WI=jc(td({orientation:"vertical"}),"stepCurvedDown"),HI=jc(td({orientation:"horizontal"}),"stepCurvedSide");function Ow(e,t){let n=t?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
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
`,uniforms:[],attributes:[]}}var jI=Ow("slopeDown",!0),qI=Ow("slopeSide",!1),z=null,Gw=!1,pw="rgba(0,0,0,0)";f.rnd={pref:"auto",active:"webgl",note:null,device:null,adapter:null,drawMs:[],t0:0};f.lodMoving=!1;var Pn=()=>f.style.colors,mw=(e,t)=>t.hasHighlighted&&!e.isHighlighted&&f.style.settings.highlight.dimOthers,VI=()=>ll(f.layout.routing||"auto",f.layout.kind),KI={nodeSize:(e,t)=>(e.size||6)*f.sizeScale*(t.isHovered?1.35:t.isSelected?1.2:1),nodeColor:(e,t,n)=>mw(t,n)?Pn().dim:e.color,nodeBorder:(e,t,n)=>t.isSelected?Pn().select:mw(t,n)?Pn().dim:e.borderColor||e.color,nodeShape:e=>e.shape||"circle",nodeOpacity:e=>e.opacity??1,label:e=>e.label,labelSize:()=>f.presenting?20:14,labelColor:(e,t,n)=>n.hasHighlighted&&!t.isHighlighted?Pn().muted:Pn().text,labelVisibility:()=>"hidden",edgeSize:(e,t)=>(e.
size||1)*(t.isHighlighted||t.isPath?2:1),edgeColor:(e,t,n)=>VI()?"rgba(0,0,0,0)":t.isPath?Pn().hover:n.hasHighlighted&&!t.isHighlighted?Pn().dim:e.color,edgeDashed:(e,t)=>!!e.dashed&&!t.isPath,background:()=>Pn().background,backdrop:()=>Pn().panel};async function Bw(e=f.rnd.pref){f.rnd.pref=e;let t=await uw(e);if(f.rnd.note=t.note,f.rnd.active=t.renderer,t.renderer==="webgpu")try{f.rnd.device=await bo.prepare(t.adapter)}catch(n){let a=Ic(e,n);f.rnd.active=a.renderer,f.rnd.note=a.note,f.rnd.device=null}else f.rnd.device=null;return f.rnd.active}function XI(e){if(f.rnd.active!=="webgpu")return;let t=Ic(f.rnd.pref,e);f.rnd.note=t.note,f.rnd.device=null,console.warn(t.note),setTimeout(()=>$w("webgl"),0)}function $w(e){let t=z?.getCamera().getState();z&&(z.kill(),z=null),f.rnd.active=e,Vc(),Me(),
tt(),t&&z.getCamera().setState(t),z.refresh(),qc(!0)}async function Uw(e){e=hw(e);let t=await Bw(e);return $w(t),f.rnd}function qc(e=!1){let t=D("#renderer-status");if(!t)return;let n=f.metrics.fps,a=f.metrics.frameMs.slice(-30),r=a.length?a.reduce((s,l)=>s+l,0)/a.length:0,i=f.rnd.note?" (fallback)":"";t.textContent=`${cw[f.rnd.active]||f.rnd.active}${i} \xB7 ${n} fps \xB7 ${r.toFixed(1)} ms`,t.title=(f.rnd.note?f.rnd.note+`
`:"")+(f.rnd.active==="webgpu"&&z?.info?`Adapter: ${[z.info.vendor,z.info.architecture,z.info.description].filter(Boolean).join(" \xB7 ")||"unknown"}`:"sigma.js on WebGL"),t.classList.toggle("warn",!!f.rnd.note),document.body.dataset.renderer=f.rnd.active;let o=D("#renderer-kind");o&&o.value!==f.rnd.pref&&(o.value=f.rnd.pref),e&&f.rnd.note&&te(f.rnd.note)}function YI(){let e=D("#renderer-kind");e&&(e.value=f.rnd.pref,e.onchange=()=>Uw(e.value).catch(t=>te("Renderer: "+t.message)))}function ZI(){f.lodMoving=!0,clearTimeout(f.lodMoveTimer),f.lodMoveTimer=setTimeout(()=>{f.lodMoving=!1,rt()},220)}var fg=null,gg=new Set,Po=new Xs({onReady:e=>{gg.add(e),!fg&&(fg=requestAnimationFrame(()=>{fg=null;let t=new Set(gg);gg.clear(),P.forEachNode((n,a)=>{a.symKey&&t.has(a.symKey)&&bt(n)}),z?.refresh(),
Yc(),f.presenting&&Ng(),f.map.dirty=!0,f.map.view?.refreshSymbols()}))}}),Ww=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function Vc(){let e=()=>f.style.colors,t=Gw=!!f.style?.symbols,n=()=>ll(f.layout.routing||"auto",f.layout.kind),a=(r,i,o)=>n()?"rgba(0,0,0,0)":i.isPath?e().hover:o.hasHighlighted&&!i.isHighlighted?e().dim:r.color;if(f.rnd.active==="webgpu"&&f.rnd.device)try{z=new bo(P,D("#canvas"),{device:f.rnd.device,styles:KI,onFail:XI,settings:{readback:ve.get("gpuReadback")==="1",enableNodeDrag:!0,labelRenderedSizeThreshold:6,labelDensity:0,enableEdgeEvents:P.size<=3e5}})}catch(r){let i=Ic(f.rnd.pref,r);f.rnd.active="webgl",f.rnd.note=i.note,f.rnd.device=null,z=null,console.warn(i.note)}else f.rnd.active==="webgpu"&&(f.rnd.active="webgl");if(z){yw(t);return}z=new fy(P,
D("#canvas"),{primitives:{nodes:{shapes:[On(),yy({cornerRadius:.15}),by(),vy()],layers:[Ay({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...t?[zy({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:f.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[ui(),di(),Sy(),Os(),$I,UI,WI,HI,jI,qI],extremities:[wy()],layers:[xy({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{
attribute:"shape",defaultValue:"circle"},size:(r,i)=>(r.size||6)*f.sizeScale*(f.map.mode==="graph"?1:i.isHovered?1.35:i.isSelected?1.2:1),color:(r,i,o)=>r.symbol?pw:o.hasHighlighted&&!i.isHighlighted&&f.style.settings.highlight.dimOthers?e().dim:r.color,borderColor:(r,i,o)=>i.isSelected?e().select:r.symbol?pw:o.hasHighlighted&&!i.isHighlighted&&f.style.settings.highlight.dimOthers?e().dim:r.borderColor||r.color,...t?{image:(r,i,o)=>r.symbol?o.hasHighlighted&&!i.isHighlighted&&f.style.settings.highlight.dimOthers?r.imageDim:r.image:null}:{},label:{attribute:"label"},labelSize:r=>f.presenting?20:Math.max(11,r.labelPlanSize||r.labelSize||14),labelColor:(r,i,o)=>o.hasHighlighted&&!i.isHighlighted?e().muted:e().text,labelPosition:r=>Qv(r.labelPlanPosition||"right"),labelVisibility:(r,i)=>(i.isHidden,
"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,i)=>i.isHovered||i.isSelected||i.isHighlighted?"topNodes":"nodes",backdropVisibility:(r,i)=>i.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(r,i)=>(r.size||1)*(i.isHighlighted||i.isPath?2:1),color:a,gapColor:(r,i,o)=>r.dashed&&!i.isPath?"rgba(0,0,0,0)":a(r,i,o),head:(r,i)=>n()?"none":r.head||"none",tail:(r,i)=>n()?"none":r.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:r=>Math.max(11,r.labelPlanSize||r.labelSize||11),labelVisibility:(r,i)=>i.isHighlighted||i.isPath?"visible":r.labelPlanShow===
!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,i)=>i.isHighlighted||i.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:P.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:f.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:f.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:r=>Math.sqrt(r),itemSizesReference:"scre\
en",autoRescale:!0}}),yw(t)}function yw(e){e&&z.getCamera().on("updated",n=>{let a=qy(f.style.symbols,n.ratio);a!==(f.fieldLevel||0)&&(f.fieldLevel=a,P.forEachNode(bt))});{let n=null;z.getCamera().on("updated",()=>{P.size<=5e3||P.size>5e4||(z.getSetting?.("enableEdgeEvents")&&z.setSetting("enableEdgeEvents",!1),clearTimeout(n),n=setTimeout(()=>z.setSetting?.("enableEdgeEvents",!0),250))})}z.getCamera().on("updated",()=>{ZI(),rt()}),z.on("enterNode",({node:n})=>{f.hovered=n,Ew(n),rt()}),z.on("leaveNode",()=>{f.hovered=null,_w(),rt()}),z.on("enterEdge",({edge:n})=>{f.hoveredEdge=n,Ew(n),rt()}),z.on("leaveEdge",()=>{f.hoveredEdge=null,_w(),rt()}),z.on("clickNode",({node:n,event:a})=>{ut(n,a?.original?.shiftKey||a?.original?.metaKey||a?.original?.ctrlKey),f.layout.kind==="hyperbolic"&&!f.hyperDragged&&
dk(n),f.hyperDragged=!1}),z.on("doubleClickNode",({node:n,event:a})=>{a?.preventSigmaDefault?.(),M0(n)?Rl(vt(),n):zc([n])}),z.on("clickStage",({event:n})=>{f.scale&&tg(n)||yP(n)||Xa()});let t=n=>{n?.original?.preventDefault?.(),n?.preventSigmaDefault?.();let a=D("main").getBoundingClientRect();return[n.original.clientX-a.left,n.original.clientY-a.top]};z.on("rightClickNode",({node:n,event:a})=>{let[r,i]=t(a);Zf(n,r,i)}),z.on("rightClickEdge",({edge:n,event:a})=>{let[r,i]=t(a);Jf(n,r,i)}),z.on("rightClickStage",({event:n})=>{let[a,r]=t(n);Qf(a,r)}),z.on("nodeDragStart",({node:n})=>{iP(n),hP(n),f.layout.kind==="hyperbolic"&&(f.hyperDrag={id:n,start:lk()})}),z.on("nodeDrag",({node:n})=>{f.layout.kind==="hyperbolic"&&f.hyperDrag?.id===n?Mw(n):gP(n),rt()}),z.on("nodeDragEnd",({node:n,allDraggedNodes:a})=>{
if(f.layout.kind==="hyperbolic")f.hyperDrag&&Mw(n),f.hyperDragged=!0,f.hyperDrag=null;else{let r=pP(),i=r.length?r:a;if(r.length||$P(a),D("#pin-on-drag").checked)for(let o of i)_o(o,!0)}f.scale&&wc(),rt()}),z.on("beforeRender",()=>{f.rnd.t0=performance.now()}),z.on("afterRender",()=>{f.rnd.drawMs.push(performance.now()-f.rnd.t0),f.rnd.drawMs.length>120&&f.rnd.drawMs.shift()}),f.scale&&vc.rendererChanged(),qc()}function tt(){z.setNodesState(P.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),z.setEdgesState(P.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,t=new Set;if(f.pathIds){for(let a of f.pathIds.nodeIds)P.hasNode(a)&&e.add(a);for(let a of f.pathIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}if(f.motifIds){for(let a of f.motifIds.nodeIds)P.hasNode(a)&&e.add(a);
for(let a of f.motifIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}else if(f.insightIds){for(let a of f.insightIds.nodeIds)P.hasNode(a)&&e.add(a);for(let a of f.insightIds.linkIds)P.hasEdge(a)&&(t.add(a),z.setEdgeState(a,{isPath:!0}))}else{for(let a of f.selected){if(!P.hasNode(a))continue;let r=md(P,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>t.add(i))}if(f.selectedLinks){for(let a of f.selectedLinks)if(P.hasEdge(a)){t.add(a);let[r,i]=P.extremities(a);e.add(r),e.add(i),z.setEdgeState(a,{isPath:!0})}}}e.size&&z.setNodesState([...e],{isHighlighted:!0}),t.size&&z.setEdgesState([...t],{isHighlighted:!0});let n=[...f.selected].filter(a=>P.hasNode(a));n.length&&z.setNodesState(n,{isSelected:!0}),f.hlSets={nodes:e,edges:t},f.map.hlDirty=!0,CP(),bP(),f.core&&Wr(),Jh(Kr()),
rt()}function No(){f.insightIds=null,f.insightKey=null}function Qr(){f.motifIds=null,f.motifKey=null,f.motifAll=!1}function ut(e,t=!1){t||(f.selected.clear(),f.selectedLinks.clear()),f.selected.has(e)&&t?f.selected.delete(e):f.selected.add(e),f.pathIds=null,No(),Qr(),tt()}function Kc(e,t=!1){let n=(Array.isArray(e)?e:[e]).filter(a=>P.hasEdge(a));t||(f.selected.clear(),f.selectedLinks.clear());for(let a of n)f.selectedLinks.has(a)&&t?f.selectedLinks.delete(a):f.selectedLinks.add(a);f.pathIds=null,No(),Qr(),tt()}function ei(e,t=!1){t||(f.selected.clear(),f.selectedLinks.clear());for(let n of e)P.hasNode(n)&&f.selected.add(n);f.pathIds=null,No(),Qr(),tt()}function Xa(){f.selected.clear(),f.selectedLinks.clear(),f.pathIds=null,No(),Qr(),tt()}function Hw(){if(P.order>2e4)return te("Select all i\
s capped at 20,000 visible nodes");f.selected=new Set(P.filterNodes(e=>!z.getNodeState(e).isHidden)),f.selectedLinks.clear(),No(),Qr(),tt()}function Xc(e){let t=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(t)?null:t}function JI(e){let t=P.getNodeAttribute(e,"item");if(f.supernodeHidden?.has(e)||f.containerHidden?.has(e)||f.scale?.hidden.has(e)||f.hiddenTypes.has(t.type)||f.manualHidden?.has(e)||f.core?.isolate&&!f.core.isolate.has(e))return!0;if(f.er.view!=="all"){let n=t.type==="Entity"&&String(e).startsWith("er:");if(f.er.view==="records"?n:!n&&f.er.recEntity.has(e))return!0}if(f.where.length&&!f.where.every(n=>QI(n,t))||!P1(f.designer,t,e)||f.nbSet&&!f.nbSet.has(e))return!0;for(let n of f.collapsed.values())if(n.has(e))return!0;if(f.timeCut!=null){let n=Xc(t);if(n!=null&&n>f.
timeCut)return!0}return!1}var QI=VS;function eP(){let e=f.neighborhood;if(!e){f.nbSet=null;return}let t=new Set(e.ids.filter(a=>P.hasNode(a))),n=[...t];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of n)P.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(f.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;t.has(d)||(t.add(d),r.push(d))});n=r}f.nbSet=t}function Me(){un({S:f,graph:P,renderer:()=>z}),eP();let e=[],t=[];P.forEachNode(r=>(JI(r)?e:t).push(r)),e.length&&z.setNodesState(e,{isHidden:!0}),t.length&&z.setNodesState(t,{isHidden:!1});let n=[],a=[];if(P.forEachEdge((r,i,o,s)=>{let l=i.item;(f.timeCut!=null&&(Xc(l)??0)>f.timeCut||z.getNodeState(o).isHidden||z.getNodeState(s).isHidden||f.hiddenEdgeTypes?.has(l.type)||f.core?.isolateLinks&&!f.core.isolateLinks.
has(r)||!f.er.possible&&l.type==="POSSIBLY_SAME"?n:a).push(r)}),n.length&&z.setEdgesState(n,{isHidden:!0}),a.length&&z.setEdgesState(a,{isHidden:!1}),f.hideIsolated){let r=new Map;for(let o of a){let[s,l]=P.extremities(o);r.set(s,1),r.set(l,1)}let i=P.filterNodes(o=>!z.getNodeState(o).isHidden&&!r.has(o)&&!f.selected.has(o));i.length&&z.setNodesState(i,{isHidden:!0})}for(let r of f.selected)z.getNodeState(r)?.isHidden&&!f.scale?.hidden.has(r)&&f.selected.delete(r);f.scale&&(f.scale.visCount=t.length-(f.hideIsolated,0),rg(a)&&z.setEdgesState(a,{isHidden:!0})),Yc(),Lg(),f.map.dirty=!0,f.core&&(Xf(),ho()),f.matrixOpen&&zo(),f.projectionOpen&&Da(mn()),f.flowOpen&&Mn(Zt()),Px(Co())}function jw(e){f.undo.push({kind:"filter",hiddenTypes:new Set(f.hiddenTypes)}),f.hiddenTypes.has(e)?f.hiddenTypes.
delete(e):f.hiddenTypes.add(e),Me()}var pg=null;function Yc(){pg||(pg=requestAnimationFrame(()=>{pg=null;let e=new Map,t=new Set;P.forEachNode((a,r)=>{t.add(r.type),(!z?.getNodeState(a).isHidden||f.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(z?.getNodeState(a).isHidden?0:1))});for(let a of f.hiddenTypes)t.has(a)&&e.set(a,e.get(a)||0);let n=f.style.legend(new Map([...e].map(([a,r])=>[a,f.hiddenTypes.has(a)?1:r])));D("#legend-title").textContent=f.styleConfig?.legend?.title||"Types",D("#legend").innerHTML=n.map(a=>`<label class="legend-item ${f.hiddenTypes.has(a.type)?"off":""}" data-type="${ne(a.type)}"><input type="checkbox" ${f.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&f.symbols.img(a.symbol)?`<img class="lg-sym" src="${f.symbols.img(a.symbol)}" alt="">`:`<span clas\
s="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${ne(a.type)}</span><span class="lc">${f.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var ne=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),So=null;function tP(){return So||(So=new Worker("/explore/layout.worker.js",{type:"module"}),So.onmessage=aP,So)}var wg=0,Vr=null,nP=0,qw=[];function aP({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==wg||!Vr)return;if(!e.done&&Vr.length>3e3){let n=performance.now();if(n-(f.lastStreamApply||0)<750)return;f.lastStreamApply=n}let t=new Map;if(Vr.forEach((n,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&P.hasNode(n)&&!f.pinned.has(n)&&t.set(n,{x:r,y:i})}),Kw(t,e.done?f.
layout.durationMs:Math.min(f.layout.durationMs,180)),Ya("layout",e.done?`${f.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${f.layout.kind} ${Math.round(e.progress*100)}%`),f.scale&&(Ot("layout",e.done?!1:e.progress,`Layout (${f.layout.kind})`),e.done&&(f.scale.lastLayout={kind:f.layout.kind,ms:e.ms,nodes:Vr.length},setTimeout(()=>wc(),(f.layout.animate?f.layout.durationMs:0)+30))),e.done){f.metrics.lastLayoutMs=e.ms,f.metrics.layoutRuns++,f.metrics.layoutDone=!0,Vr=null,qw.splice(0).forEach(i=>i());let a=f.lastLayoutFull&&f.map.mode!=="map",r=f.layout.animate?(f.layout.durationMs||400)+40:20;setTimeout(()=>{a&&f.layout.kind==="hyperbolic"?uk():a&&f.layout.kind==="embedding"?BP():a&&f.layout.nested?IP(P.filterNodes(i=>!z.getNodeState(i).isHidden)):a&&Nn(P.filterNodes(
i=>!z.getNodeState(i).isHidden),!1),f.routeScale=null,Oo()},r)}}function We({full:e=!1}={}){if(!io(f.map.mode).run){f.metrics.layoutSkipped++,f.metrics.layoutDeferred=!0;return}f.metrics.layoutDeferred=!1,f.metrics.layoutDone=!1;let t=P.filterNodes(d=>!z.getNodeState(d).isHidden);if(!t.length)return;let n=new Set(t),a=!e&&f.layout.incremental,r=a?"force":f.layout.kind,i=f.layout.nested||f.layout.levelProperty||f.layout.orderBy&&!["type","insertion"].includes(f.layout.orderBy)||r==="community"&&f.layout.groupBy&&f.layout.groupBy!=="louvain"&&f.layout.groupBy!=="encoding",o=r==="community"&&(f.layout.groupBy==="encoding"||!f.layout.groupBy)&&f.enc?.color?.kind==="categorical"?f.enc.color.values:null,s=t.map(d=>{let h=P.getNodeAttributes(d),g=h.item,p={id:d,type:h.type,label:h.label,...i?{properties:g.
properties}:{}};if(r==="timeline"){let y=f.layout.timeProperty?g.properties?.[f.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,m=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(m)&&(p.time=m)}else if(r==="geo"){let y=Tf(g);y&&(p.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(d);y!=null&&(p.group=y)}return p});if(!a&&t.length>5e3){let d=qS(r,t.length,0);Ya("layout",`${r} on ${t.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];P.forEachEdge((d,h,g,p)=>{n.has(g)&&n.has(p)&&l.push([g,p,h.item?.type||h.edgeType||""])});let c={};for(let d of t){let h=P.getNodeAttributes(d);Number.isFinite(h.x)&&h.placed!==!1&&(c[d]=[h.x,h.y])}let u=a?"force":f.layout.kind;f.lastLayoutFull=
!a,Vr=t,wg++,nP=performance.now(),tP().postMessage({type:"run",runId:wg,nodes:s,links:l,options:{...f.layout,kind:u,incremental:f.layout.nested?!1:a,nested:!!f.layout.nested,nestedChild:f.layout.nestedChild||"hierarchy",nestedContainer:f.layout.nestedContainer||"hierarchy",groupBy:f.layout.groupBy==="encoding"?o?null:"louvain":f.layout.groupBy||(o?null:"louvain"),wrong:!!f.core?.config?.scaleUiWrong},prev:a||f.pinned.size?c:Object.fromEntries([...f.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...f.pinned],newIds:[...f.newNodes]}),f.newNodes.clear()}var mg=null;function Vw(){if(!f.playbackPlaying){if(!io(f.map.mode).run){f.metrics.layoutDeferred=!0;return}mg||(mg=setTimeout(()=>{mg=null,We({full:!!f.layout.nested})},120))}}var pn=null;function Kw(e,t){if(!f.layout.animate||f.metrics.degraded||
t<=0){for(let[a,r]of e)P.hasNode(a)&&P.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let n=new Map;for(let a of e.keys()){let r=P.getNodeAttributes(a);n.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}pn={from:n,target:e,t0:performance.now(),d:t}}function rP(e){if(!pn)return;let t=Math.min(1,(e-pn.t0)/pn.d),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(let[a,r]of pn.target){if(!P.hasNode(a)||f.pinned.has(a))continue;let i=pn.from.get(a);P.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*n,y:i.y+(r.y-i.y)*n,placed:!0})}t>=1&&(pn=null),f.scale?.active&&(f.scale.geomDirty=!0)}function iP(e){pn&&pn.target.delete(e)}function Xw(e){let t=[],n=[];P.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(t.push(p.x),n.push(p.y))});let a=t.length;t.sort((g,p)=>g-p),
n.sort((g,p)=>g-p);let r=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],i=r(t,.02),o=r(t,.98),s=r(n,.02),l=r(n,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,h=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let g of e){if(!P.hasNode(g))continue;let p=0,y=0,m=0;P.forEachNeighbor(g,(b,x)=>{Number.isFinite(x.x)&&x.placed!==!1&&(p+=x.x,y+=x.y,m++)});let v=Math.random()*Math.PI*2;m?P.mergeNodeAttributes(g,{x:p/m+Math.cos(v)*h,y:y/m+Math.sin(v)*h,placed:!0}):P.mergeNodeAttributes(g,{x:c+Math.cos(v)*(d+h*3),y:u+Math.sin(v)*(d+h*3),placed:!0})}}function _o(e,t){t?f.pinned.add(e):f.pinned.delete(e),bt(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...f.pinned].filter(n=>P.hasNode(n)).map(n=>[n,[P.getNodeAttribute(n,"x"),P.getNodeAttribute(n,"y")]]))))}var wo=null;
async function oP({focus:e=f.core?.scope==="focus"}={}){f.scale&&Ot("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let t=performance.now(),{sessionId:n,snapshot:a}=await xe("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>f.scale&&Ot("snapshot",!1));f.metrics.fetchMs=performance.now()-t,f.sessionId=n,Cg(a),wo?.close(),wo=new EventSource(`/api/explore/session/${n}/events`),wo.addEventListener("delta",r=>f.queue.push(JSON.parse(r.data))),wo.onopen=()=>Ya("live","live"),wo.onerror=()=>Ya("live","reconnecting\u2026")}function Cg(e){let t=JSON.parse(localStorage.getItem("explore.pins")||"{}"),n=new Map(Object.entries(t).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&z,r=f.metrics.phases={t0:performance.now()};a&&(z.kill(),z=null),Ja.
loadSnapshot(e,n),r.store=performance.now()-r.t0,_0(vt()),f.sizeScale=Ww(P.order),a&&Vc(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(t))P.hasNode(l)&&f.pinned.add(l);let i=P.filterNodes((l,c)=>!c.placed);f.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>P.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),f.dirtyStyle.clear(),Bt(),r.style=performance.now()-r.t0,Me(),r.visibility=performance.now()-r.t0,io(f.map.mode,{view:ve.get("view"),present:ve.get("present")==="1"}).run?We({full:!0}):(f.metrics.layoutSkipped++,f.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,Jw()}async function sP(){let e=await xe(`/api/explore/session/${f.sessionId}/resync`,{});Cg(e),te("Resynced after a delta gap")}function lP(){if(!f.queue.
length)return;let e=f.queue.splice(0),t=performance.now();for(let r of e){if(Ja.applyDelta(r).resync){f.queue.length=0,sP();return}f.lag=r.lag||f.lag}let n=[...f.newNodes].filter(r=>P.hasNode(r)&&!P.getNodeAttribute(r,"placed"));Xw(n);for(let r of f.dirtyStyle)P.hasNode(r)?bt(r):P.hasEdge(r)&&Jr(r);for(let r of n)bt(r);f.dirtyStyle.clear(),f.er.enabled&&ZP(e),n.length?(Me(),Vw()):Lg(),f.selected.size&&tt(),rt();let a=performance.now()-t;f.metrics.deltaApplyMs.push(a),f.metrics.deltaApplyMs.length>200&&f.metrics.deltaApplyMs.shift(),Jw()}function Zc(e){let t=e.trim().toLowerCase();if(!t)return[];let n=P.filterNodes((a,r)=>!z.getNodeState(a).isHidden&&[a,Xt(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(t)));return f.selected=
new Set(n),f.selectedLinks.clear(),f.pathIds=null,tt(),n.length&&Nc(n[0]),D("#search-info").textContent=n.length?`${n.length} in view`:'no match in view \u2014 try "graph"',n}function Nc(e){let t=z.getNodeDisplayData(e);t&&z.getCamera().animate({x:t.x,y:t.y,ratio:Math.min(z.getCamera().ratio,.35)},{duration:500})}async function Fc(e){let t=await xe(`/api/explore/session/${f.sessionId}/search`,{text:e,limit:200});Yr(t.items),D("#search-info").textContent=`${t.items.length} from graph${t.truncated?" (more\u2026)":""}`,setTimeout(()=>Zc(e),50)}function Yr(e){Ja.addItems(e);let t=[...f.newNodes].filter(n=>P.hasNode(n)&&!P.getNodeAttribute(n,"placed"));Xw(t),t.forEach(bt),P.forEachEdge((n,a)=>{a.size==null&&Jr(n)}),Me(),t.length&&Vw(),rt()}var To=null;async function zc(e,t=0){if(!t)return yt(e,
{hops:1});for(let n of e)f.collapsed.has(n)&&f.collapsed.delete(n);Me();try{let n=await xe(`/api/explore/session/${f.sessionId}/expand`,{ids:e,limit:Number(D("#expand-limit").value)||50,cursor:t});Yr(n.items),To=n.truncated?{ids:e,cursor:n.nextCursor}:null,D("#more").hidden=!To,te(`Expanded: ${n.items.filter(a=>a.kind==="node").length-e.length} neighbours${n.truncated?" (more available)":""}${n.warnings?.length?" \u2014 "+n.warnings.map(a=>a.message).join("; "):""}`)}catch(n){te("Expand failed: "+n.message)}}function Yw(e){f.undo.push({kind:"collapse",collapsed:new Map([...f.collapsed].map(([t,n])=>[t,new Set(n)]))});for(let t of e){let n=new Set;P.forEachNeighbor(t,a=>{if(f.pinned.has(a)||f.selected.has(a)||e.includes(a))return;let r=!0;P.forEachNeighbor(a,i=>{i!==t&&!z.getNodeState(i).isHidden&&
!n.has(i)&&(r=!1)}),r&&n.add(a)}),f.collapsed.set(t,n)}Me()}async function Zw(){if(f.core)return Ua();let e=[...f.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let t=await xe(`/api/explore/session/${f.sessionId}/path`,{fromId:e[0],toId:e[1],directed:D("#path-directed").checked});if(!t.found){f.pathIds=null,te(t.message||"No path");return}Yr(t.items),f.pathIds={nodeIds:t.nodeIds,linkIds:t.linkIds},f.selected.clear(),Qr(),tt(),te(`Path: ${t.linkIds.length} hops${t.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var Xr=null,Mg=null;function Jw(){let e=1/0,t=-1/0;for(let n of Ja.items.values()){let a=Xc(n);a!=null&&(a<e&&(e=a),a>t&&(t=a))}e!==1/0&&(Xr=e,Mg=t,f.live&&(D("#time").value=1e3,D("#time-label").textContent="live",f.timeCut!=null&&
(f.timeCut=null,of(Ve()))))}function Oc(){let e=Number(D("#time").value);f.live=e>=1e3,D("#live").checked=f.live,f.timeCut=f.live||Xr==null?null:Xr+(Mg-Xr)*(e/1e3),D("#time-label").textContent=f.timeCut==null?"live":new Date(f.timeCut).toLocaleTimeString(),of(Ve()),Ak()}function Ve(){return{S:f,graph:P,store:Ja,renderer:()=>z,applyVisibility:Me,onTime:Oc,select:ut,selectLink:Kc,selectNodes:ei,fitCamera:Nn,toast:te,setMatrixOpen:Fo,setProjectionOpen:e=>mn().setProjectionOpen(e),setFlowOpen:e=>_r(Zt(),e),timeMin:()=>Xr,timeMax:()=>Mg,applyHighlight:tt,label:e=>Xt(P.getNodeAttribute(e,"item")),burstBands:A1,renderEventPlot:()=>ec(Ve())}}function Gc(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e.sort((t,n)=>t.
type.localeCompare(n.type)||t.label.localeCompare(n.label)||t.id.localeCompare(n.id))}function Ao(e){f.linkedView=e;let t=D("#linked-view");if(!t)return;if(!e){t.hidden=!0,t.innerHTML="";return}let n=z1(Gc(),[...f.selected]);t.hidden=!1,e==="table"?t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${n.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${ne(a.id)}"><td><button type="button" data-id="${ne(a.id)}">${ne(a.label)}</button></td><td>${ne(a.type)}</td></tr>`).join("")}</tbody></table>`:(t.innerHTML=nk(),ak(t));for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>ut(a.dataset.id)}function Qw(){let e=[];return P.forEachEdge((t,n,a,r)=>{z.getEdgeState(t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden||e.push({source:a,target:r,
type:n.item?.type||n.edgeType||""})}),e}function ek(e,t){return f.treeOpen||(f.treeOpen=new Map),f.treeOpen.has(e)?f.treeOpen.get(e):t}function cP(){let e=new Map(Gc().map(n=>[n.id,[]])),t=new Map(Gc().map(n=>[n.id,n]));for(let n of Qw())!e.has(n.source)||!e.has(n.target)||n.source===n.target||(e.get(n.source).push({id:n.target,label:t.get(n.target).label,type:t.get(n.target).type,rel:n.type||""}),e.get(n.target).push({id:n.source,label:t.get(n.source).label,type:t.get(n.source).type,rel:n.type||""}));for(let n of e.values())n.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function tk(e,t,n,a){let r=G1(n,e.id,t),i=`${ne(e.label)}${e.rel?` <span class="muted">${ne(e.rel)}</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?
"selected":"";if(r.alreadyShown||!r.children.length)return`<li class="${o}"><button type="button" data-id="${ne(e.id)}">${i}</button></li>`;let s=`branch:${[...t,e.id].join("/")}`,l=ek(s,!1)||a.has(e.id),c=l?r.children.map(u=>tk(u,[...t,e.id],n,a)).join(""):"";return`<li class="${o}"><details data-tree="${ne(s)}"${l?" open":""}><summary><button type="button" data-id="${ne(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function nk(){let e=$1(B1(Gc(),Qw()),[...f.selected]),t=cP(),n=new Set(f.selected);return e.map(a=>{let r=`type:${a.type}`,i=ek(r,!0)||a.nodes.some(o=>n.has(o.id)||o.children.some(s=>n.has(s.id)));return`<details data-tree="${ne(r)}"${i?" open":""}><summary>${ne(a.type)} (${a.nodes.length})</summary><ul>${a.nodes.map(o=>tk({...o,rel:""},[],t,n)).join("")}\
</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function Jc(){let e=O1({linkedView:"tree",designerTree:!0});e.linked&&Ao("tree");let t=D("#designer-side");!e.designer&&t&&!t.hidden&&D("#designer-side-title")?.textContent==="Tree"&&(t.hidden=!0,document.body.classList.remove("designer-open")),D("#linked-view")?.scrollIntoView({block:"nearest"})}function ak(e){for(let t of e.querySelectorAll("details[data-tree]"))t.addEventListener("toggle",()=>{if(f.treeOpen||(f.treeOpen=new Map),f.treeOpen.set(t.dataset.tree,t.open),t.open&&t.dataset.tree.startsWith("branch:")&&!t.querySelector(":scope > ul")){let n=t.closest("#linked-view, #designer-side-body");if(f.linkedView==="tree")Ao("tree");else if(n){n.innerHTML=nk(),ak(n);for(let a of n.querySelectorAll("button[data-id]"))
a.onclick=()=>ut(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function uP(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||"",color:n.color})}),e}function dP(){let e=[];return P.forEachEdge((t,n,a,r)=>{z.getEdgeState(t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden||e.push({source:a,target:r})}),e}function vt(){return{S:f,graph:P,renderer:()=>z,restyleNode:bt,restyleEdge:Jr,applyVisibility:Me,select:ut,selectNodes:ei,toast:te,scheduleLabelPlan:rt,runAlgo:(...e)=>Ft(...e)}}function Jt(){return{S:f,graph:P,renderer:()=>z,applyVisibility:Me,select:ut,toast:te,scheduleLabelPlan:rt,runLayout:We}}function hP(e){if(!f.containers?.on||f.layout.kind==="hyperbolic"){
f.containerDrag=null;return}un(Jt());let t=f.containers.forest;if(!t?.childrenOf?.[e]?.length){f.containerDrag=null;return}f.containerDrag={id:e,x:P.getNodeAttribute(e,"x"),y:P.getNodeAttribute(e,"y"),members:[e,...t.childrenOf[e]?fP(t,e):[]]}}function fP(e,t){let n=[],a=r=>{for(let i of e.childrenOf[r]||[])n.push(i),a(i)};return a(t),n}function gP(e){let t=f.containerDrag;if(!t||t.id!==e||!P.hasNode(e))return;let n=P.getNodeAttribute(e,"x"),a=P.getNodeAttribute(e,"y"),r=n-t.x,i=a-t.y;!r&&!i||(ph(Jt(),e,r,i,{includeParent:!1}),P.mergeNodeAttributes(e,{x:n,y:a}),t.x=n,t.y=a)}function pP(){let e=f.containerDrag?.members||[];return f.containerDrag=null,e}function mP(e){let t=e?.original||e,n=document.querySelector("#canvas");if(!n||!t)return null;let a=n.getBoundingClientRect();return{x:t.clientX-
a.left,y:t.clientY-a.top}}function yP(e){if(!f.containers?.on||!f.containerBoxes?.length)return!1;let t=mP(e);if(!t)return!1;let n=gh(f.containerBoxes,t);return n?(t.y<=n.y+18&&R0(Jt(),n.id),P.hasNode(n.id)&&ut(n.id),!0):!1}function kg(){return{S:f,graph:P,renderer:()=>z,applyHighlight:tt,fitCamera:Nn,toast:te,label:e=>Xt(P.getNodeAttribute(e,"item"))}}function Kr(){return{S:f,graph:P,renderer:()=>z,applyHighlight:tt,fitCamera:Nn,toast:te,label:e=>Xt(P.getNodeAttribute(e,"item")),mapTo:(e,t)=>sa(e,t)}}function rk(){return{S:f,graph:P,renderer:()=>z,applyHighlight:tt,fitCamera:Nn,toast:te,addItems:Yr,searchGraph:Fc,send:(e,t)=>Io(e,"POST",t),mapTo:(e,t)=>sa(e,t),clearEncodings:()=>fo(),label:e=>Xt(P.getNodeAttribute(e,"item"))}}function Co(){return{S:f,graph:P,renderer:()=>z,toast:te,send:(e,t)=>Io(
e,"POST",t),applyRecommendation:e=>vP(e)}}async function vP(e){if(!e?.layout)return;f.undo.push({kind:"layout",layout:{...f.layout}}),f.layout.kind=e.layout,e.timeProperty&&(f.layout.timeProperty=e.timeProperty),e.groupBy&&(f.layout.groupBy=e.groupBy),e.layout==="hierarchy"&&!f.layout.orientation&&(f.layout.orientation="down"),ht(),Dg(),Bt(),await We({full:!0});let t=e.grouping?.kind;if(t==="hulls"||t==="supernodes"||e.layout==="community"){await Ft("leiden",{params:{resolution:1,seed:1},scopeKind:"visible",channels:["color"]}),f.communityGroups=!0;let n=D("#algo-groups");n&&(n.checked=!0)}if(t==="supernodes"&&f.communityResult?.values){let n=P.filterNodes(r=>!z.getNodeState(r).isHidden),a=Wi(f.communityResult.values,n);for(let r of a)Mr(vt(),r.id)}}function mn(){return{S:f,graph:P,get renderer(){
return z},select:ut,selectNodes:ei,clearSelection:Xa,visibleProjectionNodes:uP,visibleProjectionLinks:dP,renderProjectionView:()=>Da(mn()),setProjectionOpen:e=>{e&&f.matrixOpen&&Fo(!1),e&&f.flowOpen&&_r(Zt(),!1),e&&f.eventsOpen&&Ga(Ve(),!1),e&&f.historyOpen&&Ba(Ve(),!1),$b(mn(),e)}}}function Zt(){return{S:f,graph:P,get renderer(){return z},select:ut,selectLink:Kc,selectNodes:ei,restyleAll:Bt,toast:te,setMatrixOpen:Fo,setProjectionOpen:e=>mn().setProjectionOpen(e),setEventsOpen:e=>Ga(Ve(),e),setHistoryOpen:e=>Ba(Ve(),e)}}function bP(){f.linkedView&&Ao(f.linkedView),f.matrixOpen&&zo(),f.projectionOpen&&Da(mn()),f.flowOpen&&Mn(Zt());let e=D("#designer-side"),t=D("#designer-side-title")?.textContent;e&&!e.hidden&&t==="Table"&&Eg("table"),e&&!e.hidden&&t==="Tree"&&Jc()}function xP(){let e=[];return P.
forEachEdge((t,n,a,r)=>{if(z.getEdgeState(t).isHidden||z.getNodeState(a).isHidden||z.getNodeState(r).isHidden)return;let i=n.item||{};e.push({id:t,source:a,target:r,type:i.type||n.edgeType||"",directed:i.directed!==!1})}),e}function SP(){let e=[];return P.forEachNode((t,n)=>{z.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e}function wP(e,t){if(f.communityResult?.values){let n=f.communityResult.values,a={};for(let r of e){let i=n instanceof Map?n.get(r.id):n[r.id];i!=null&&(a[r.id]=i)}if(Object.keys(a).length)return a}return Ia(e,t,f.layout.seed??1)}function Fo(e){if(f.matrixOpen=!!e,f.matrixOpen&&f.projectionOpen){f.projectionOpen=!1;let n=D("#projection-view");n&&(n.hidden=!0),document.body.classList.remove("projection-open")}f.matrixOpen&&f.
eventsOpen&&Ga(Ve(),!1),f.matrixOpen&&f.historyOpen&&Ba(Ve(),!1),f.matrixOpen&&f.flowOpen&&_r(Zt(),!1);let t=D("#matrix-view");t&&(t.hidden=!f.matrixOpen),document.body.classList.toggle("matrix-open",f.matrixOpen),z?.resize?.(),z?.refresh(),f.matrixOpen&&zo()}function vw(e){let t=e.label||e.id;return t.length>16?`${t.slice(0,15)}\u2026`:t}function kP(e,t){let n=t?118:18,a=t?118:18,r=Math.max(1,e),i=D("#matrix-scroll"),o=Math.max(160,(i?.clientWidth||320)-4),s=t?10:4,l=Math.floor((o-n)/r),c=Math.max(s,Math.min(16,l));return{labelBand:n,topBand:a,cell:c,n:r,size:n+r*c,height:a+r*c,showLabels:t}}function TP(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l,size:c,height:u,showLabels:d}=a;for(let h=0;h<l;h++){let g=o+h*s;n.rows[h]&&(e.fillStyle="#FEF3C7",e.fillRect(0,g,c,s)),d?(e.fillStyle=n.rows[h]?
"#92400E":r.text||"#111827",e.fillText(vw(t[h]),4,g+s/2)):n.rows[h]&&(e.fillStyle="#D97706",e.fillRect(0,g,4,s))}for(let h=0;h<l;h++){let g=i+h*s;n.cols[h]&&(e.fillStyle="rgba(254, 243, 199, 0.7)",e.fillRect(g,0,s,u)),d?(e.save(),e.translate(g+s/2,o-4),e.rotate(-Math.PI/2),e.fillStyle=n.cols[h]?"#92400E":r.text||"#111827",e.fillText(vw(t[h]),0,0),e.restore()):n.cols[h]&&(e.fillStyle="#D97706",e.fillRect(g,0,s,4))}}function EP(e,t,n,a,r,i){let o=Math.max(1,Math.floor(i*.18));if(t==="out"&&n){e.beginPath(),e.moveTo(a+o,r+o),e.lineTo(a+i-o,r+i/2),e.lineTo(a+o,r+i-o),e.closePath(),e.fill();return}e.fillRect(a+o,r+o,i-o*2,i-o*2)}function _P(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l}=a;for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=i+u*s,h=o+c*s;e.strokeStyle=r.dim||"#E3E7EE",e.strokeRect(
d+.5,h+.5,s-1,s-1);let g=t.markAt(c,u);g&&(e.fillStyle=n.cells[c][u]?"#D97706":r.select||"#1F5FD1",EP(e,g,t.directed,d,h,s))}}function zo(){let e=D("#matrix-view"),t=D("#matrix-canvas"),n=D("#matrix-note"),a=D("#matrix-readout");if(!e||!t||!f.matrixOpen)return;let r=SP(),i=xP(),o=Yd(i),s=f.matrixOrder==="community"?wP(r,i):null,l=Hb(r,i,f.matrixOrder,{communities:s,seed:f.layout.seed??1}),c=jb(l,i,{directed:o}),u=qb(c,[...f.selected],[...f.selectedLinks||[]]);f.matrixModel=c,f.matrixMarks=u;let d=kP(l.length,Zd(l.length)),h=Math.max(1,window.devicePixelRatio||1);t.width=Math.round(d.size*h),t.height=Math.round(d.height*h),t.style.width=`${d.size}px`,t.style.height=`${d.height}px`;let g=t.getContext("2d");g.setTransform(h,0,0,h,0,0);let p=f.style?.colors||{};if(g.fillStyle=p.background||"#F\
7F8FB",g.fillRect(0,0,d.size,d.height),g.font="11px system-ui, sans-serif",g.textBaseline="middle",TP(g,l,u,d,p),_P(g,c,u,d,p),f.matrixLayout=d,n){let m=o?"directed: row \u2192 column":"undirected",v=d.showLabels?"":" \xB7 labels on hover or selection";n.textContent=`${l.length} nodes \xB7 ${i.length} links \xB7 ${m} \xB7 order ${f.matrixOrder}${v}`}if(a&&!a.dataset.hold){let m=[...f.selected][0],v=m?l.find(b=>b.id===m):null;v?a.textContent=`${v.label} \xB7 ${v.type}`:a.textContent=d.showLabels?"Click a row, column or cell":"Hover or select to read a label"}let y=l.findIndex(m=>f.selected.has(m.id));if(y>=0){let m=D("#matrix-scroll");m&&(m.scrollTop=Math.max(0,d.topBand+y*d.cell-m.clientHeight/3))}}function bw(e){let t=D("#matrix-canvas"),n=f.matrixLayout;if(!t||!n)return null;let a=t.getBoundingClientRect(),
r=e.clientX-a.left,i=e.clientY-a.top,{labelBand:o,topBand:s,cell:l,n:c}=n;if(r<0||i<0)return null;let u=Math.floor((r-o)/l),d=Math.floor((i-s)/l);return i<s&&u>=0&&u<c?{kind:"column",col:u,row:-1}:r<o&&d>=0&&d<c?{kind:"row",row:d,col:-1}:d>=0&&u>=0&&d<c&&u<c?{kind:"cell",row:d,col:u}:null}function yg(e){let t=f.matrixModel,n=D("#matrix-readout");if(!t||!n)return;if(!e){n.textContent=Zd(t.order.length)?"Click a row, column or cell":"Hover or select to read a label";return}let a=s=>t.nodes[s];if(e.kind==="row"||e.kind==="column"){let s=a(e.kind==="row"?e.row:e.col);n.textContent=s?`${s.label} \xB7 ${s.type}`:"";return}let r=a(e.row),i=a(e.col),o=t.cells[e.row][e.col];o.links.length?n.textContent=`${r.label} \u2192 ${i.label} \xB7 ${o.links.map(s=>s.type||"link").join(", ")}`:n.textContent=`${r.
label} \xB7 ${i.label}`}function AP(){let e=D("#matrix-canvas"),t=D("#matrix-order");D("#view-matrix")&&(D("#view-matrix").onclick=()=>Fo(!f.matrixOpen)),t&&(t.onchange=n=>{f.matrixOrder=Xd.includes(n.target.value)?n.target.value:"default",zo()}),e&&(e.addEventListener("mousemove",n=>yg(bw(n))),e.addEventListener("mouseleave",()=>yg(null)),e.addEventListener("click",n=>{let a=bw(n),r=Vb(f.matrixModel,a),i=n.shiftKey||n.metaKey||n.ctrlKey;r.kind==="link"?Kc(r.linkIds,i):r.nodeIds.length===1?ut(r.nodeIds[0],i):r.nodeIds.length&&ei(r.nodeIds,i),yg(a)}))}function CP(){if(queueMicrotask(wk),(!f.selected.size||![...f.selected][0]||!P.hasNode([...f.selected][0]))&&f.selectedLinks?.size){let a=[...f.selectedLinks][0];if(P.hasEdge(a)){let r=P.getEdgeAttribute(a,"item")||{},[i,o]=P.extremities(a);D(
"#details").innerHTML=`<h3>${ne(r.label||r.type||"Link")}</h3><p class="muted">${ne(r.type||"")} \xB7 ${ne(i)} \u2192 ${ne(o)}</p>
        <table>${vf({id:a,type:r.type,label:r.label||r.type||"",properties:r.properties}).map(s=>`<tr><th>${ne(s.name)}</th><td>${ne(s.value)}</td></tr>`).join("")}</table>`;return}}let e=[...f.selected][0];if(!e||!P.hasNode(e)){D("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}if(A0(vt(),e))return;let t=P.getNodeAttribute(e,"item"),n=vf({id:e,type:t.type,label:Xt(t),properties:t.properties});D("#details").innerHTML=`<h3>${ne(Xt(t))}</h3><p class="muted">${ne(t.type)} \xB7 v${t.version}${f.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${n.map(a=>`<tr><th>${ne(a.name)}</th><td>${ne(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${t.sources.map(a=>ne(a.sourceId)).join(", ")}<br>degree ${P.degree(e)}</p>${I0(Jt(),e)}${f.core?Yf(e):""}`}var xw={};function Ya(e,t){xw[e]=t,D("#status").textContent=Object.entries(xw).map(([n,a])=>`${n}: ${a}`).join("  \xB7  ")}function Lg(){let e=P.filterNodes(n=>!z.getNodeState(n).isHidden).length;D("#counts").textContent=`${e.toLocaleString()} / ${P.order.toLocaleString()} nodes \xB7 ${P.size.toLocaleString()} links`;let t=e>(f.style?.settings.autoClusterAbove||15e3);D("#banner").hidden=!t,t&&(D("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${f.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Sw;function te(e){
let t=D("#toast");t.textContent=e,t.hidden=!1,clearTimeout(Sw),Sw=setTimeout(()=>t.hidden=!0,3500)}var ww=performance.now(),vg=0,bg=0,kw=performance.now(),Tw=0;function ik(e){let t=e-ww;if(ww=e,f.metrics.frameMs.push(t),f.metrics.frameMs.length>600&&f.metrics.frameMs.shift(),t>200?(f.metrics.degraded=!0,Tw=e+2e3):e>Tw&&(f.metrics.degraded=!1),vg+=t,bg++,e-kw>500){f.metrics.fps=Math.round(1e3/(vg/bg)),vg=0,bg=0,kw=e;let n=Object.entries(f.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");D("#perf").textContent=`${f.metrics.fps} fps${f.metrics.degraded?" (degraded)":""} \xB7 delta ${(f.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${n?" \xB7 "+n:""}`,qc()}lP(),rP(e),f.map.view&&f.map.mode!=="graph"&&(f.map.dirty?ha():f.map.hlDirty&&kk()),requestAnimationFrame(
ik)}function ok(e){f.map.view&&(f.map.view.colors=$c[e]||$c.dark,f.map.view.basemap==="offline"?f.map.view.setBasemap("offline").then(()=>{f.map.dirty=!0,Qt=0}):f.map.view.recomputeGrid()),f.theme=e,localStorage.setItem("explore.theme",e),Va(f.styleConfig,!1),D("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function ko(){localStorage.setItem("explore.designer",JSON.stringify(f.designer))}function MP(){let e=new Set,t=new Set;return P.forEachNode((n,a)=>{a.item?.type&&e.add(a.item.type)}),P.forEachEdge((n,a)=>{a.item?.type&&t.add(a.item.type)}),{nodes:[...e].sort(),edges:[...t].sort()}}function Tg(){let e=MP(),t=D("#dz-node-type"),n=D("#dz-edge-type"),a=D("#dz-filter-type"),r=D("#dz-tag-filter");if(!t)return;t.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),n.innerHTML=
e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===f.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(f.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===f.designer.tagFilter?"selected":""}>${o}</option>`).join(""),D("#dz-label").value=f.designer.labelTemplate||"{label}",D("#dz-tooltip").value=f.designer.tooltipTemplate||"{label} \xB7 {type}"}function Ew(e){let t=D("#designer-tip");if(!t||!e)return;let n=P.hasNode(e)?P.getNodeAttribute(e,"item"):P.hasEdge(e)?P.getEdgeAttribute(e,"item"):null,a=yf(f.designer.tooltipTemplate||"{label} \xB7 {type}",n);if(!a){t.hidden=!0;return}t.hidden=!1,t.textContent=a;let r=document.
querySelector("main").getBoundingClientRect(),i=P.hasNode(e)?z.getNodeDisplayData(e):null,o=i?z.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};t.style.left=`${Math.max(8,o.x+12)}px`,t.style.top=`${Math.max(8,o.y+12)}px`}function _w(){let e=D("#designer-tip");e&&(e.hidden=!0)}function Eg(e){let t=D("#designer-side"),n=D("#designer-side-body");if(!t||!n)return;document.body.classList.add("designer-open"),t.hidden=!1,D("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=P.filterNodes(r=>!z.getNodeState(r).isHidden);if(e==="table")n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${f.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${P.getNodeAttribute(r,"label")}</button></td><td>${P.
getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){Jc();return}else{let r=F1(a.map(o=>P.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));n.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of n.querySelectorAll("button[data-id]"))r.onclick=()=>ut(r.dataset.id);z?.resize?.(),rt()}function LP(){if(!D("#designer-section"))return;Tg(),D("#dz-apply-template").onclick=()=>{let t=D("#dz-node-type").value;t&&(f.designer.templates[t]={shape:D("#dz-shape").value,fontSize:Number(D("#dz-font").value)||13,color:D("#dz-color").value});let n=D("#dz-edge-type").value;n&&(f.designer.edgeTemplates[n]={color:D(
"#dz-edge-color").value}),f.designer.labelTemplate=D("#dz-label").value||"{label}",f.designer.tooltipTemplate=D("#dz-tooltip").value||"{label} \xB7 {type}",ko(),Bt(),Me()},D("#dz-filter-type").onchange=t=>{f.designer.filterType=t.target.value,ko(),Me()};let e=()=>{f.designer.filterProperty=D("#dz-filter-prop").value.trim(),f.designer.filterValue=D("#dz-filter-value").value.trim(),ko(),Me()};D("#dz-filter-prop").onchange=e,D("#dz-filter-value").onchange=e,D("#dz-search").oninput=t=>{let n=t.target.value.trim().toLowerCase();f.designer.filterProperty=n?"label":"",f.designer.filterValue=n,Me(),n&&Zc(n)},D("#dz-tag-add").onclick=()=>{for(let t of f.selected)f.designer.tags=N1(f.designer.tags,t,D("#dz-tag").value);ko(),Tg(),Me()},D("#dz-tag-filter").onchange=t=>{f.designer.tagFilter=t.target.value,
ko(),Me()},D("#dz-chart").onclick=()=>Eg("chart"),D("#dz-tree").onclick=()=>Jc(),D("#dz-table").onclick=()=>{let t=document.querySelector('#x-drawer .dtabs button[data-d="table"]');t?t.click():Eg("table")}}function RP(){D("#layout-kind").innerHTML=Pb.map(e=>`<option ${e===f.layout.kind?"selected":""}>${e}</option>`).join(""),D("#nested-child")&&(D("#nested-child").innerHTML=Mb.map(e=>`<option ${e===(f.layout.nestedChild||"hierarchy")?"selected":""}>${e}</option>`).join("")),D("#nested-container")&&(D("#nested-container").innerHTML=Lb.map(e=>`<option ${e===(f.layout.nestedContainer||"hierarchy")?"selected":""}>${e}</option>`).join("")),D("#layout-kind").onchange=e=>{f.undo.push({kind:"layout",layout:{...f.layout}}),f.layout.kind=e.target.value,ht(),Bt(),We({full:!0})},D("#relayout").onclick=
()=>We({full:!0}),D("#view-tree").onclick=()=>{f.linkedView==="tree"?Ao(""):Jc()},D("#view-table").onclick=()=>Ao(f.linkedView==="table"?"":"table"),AP(),Bb(mn()),g0(Zt()),C0(vt()),D0(Jt()),c1(Ve()),C1(Ve());for(let e of["incremental","animate"])D("#"+e).checked=!!f.layout[e],D("#"+e).onchange=t=>{f.layout[e]=t.target.checked,ht()};D("#layout-seed").value=f.layout.seed??1234,D("#layout-seed").onchange=e=>{f.layout.seed=Number(e.target.value)||1,ht(),We({full:!0}),f.projectionOpen&&Da(mn())},D("#layout-time").value=f.layout.timeProperty||"",D("#layout-time").onchange=e=>{f.layout.timeProperty=e.target.value.trim()||null,ht(),f.layout.kind==="timeline"&&We({full:!0})},D("#layout-group").value=f.layout.groupBy||"",D("#layout-group").onchange=e=>{f.layout.groupBy=e.target.value.trim()||null,ht(),
f.layout.kind==="community"&&We({full:!0})},D("#spacing").value=f.layout.spacing,D("#spacing").oninput=e=>{f.layout.spacing=Number(e.target.value),ht()},D("#orientation").value=f.layout.orientation,D("#orientation").onchange=e=>{f.layout.orientation=e.target.value,ht(),Bt(),f.layout.kind==="hierarchy"&&We({full:!0})},D("#edge-routing")&&(D("#edge-routing").value=f.layout.routing||"auto",D("#edge-routing").onchange=e=>{f.layout.routing=e.target.value,ht(),Bt()}),D("#nested-layout")&&(D("#nested-layout").checked=!!f.layout.nested,D("#nested-layout").onchange=e=>{f.layout.nested=e.target.checked,ht(),We({full:!0})}),D("#nested-child")&&(D("#nested-child").onchange=e=>{f.layout.nestedChild=e.target.value,ht(),f.layout.nested&&We({full:!0})}),D("#nested-container")&&(D("#nested-container").onchange=
e=>{f.layout.nestedContainer=e.target.value,ht(),f.layout.nested&&We({full:!0})}),D("#roots-from-selection").onclick=()=>{f.layout.roots=[...f.selected],ht(),te(`Roots: ${f.layout.roots.length?f.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(f.layout.kind)&&We({full:!0})},D("#theme").onclick=()=>ok(f.theme==="dark"?"light":"dark"),D("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Fc:Zc)(e.target.value),e.key==="Escape"&&(e.target.value="",Xa())},D("#search-graph").onclick=()=>Fc(D("#search").value),D("#pin").onclick=()=>{for(let e of f.selected)_o(e,!0);te(`Pinned ${f.selected.size}`)},D("#unpin").onclick=()=>{for(let e of f.selected)_o(e,!1)},D("#expand").onclick=()=>f.selected.size&&zc([...f.selected]),D("#more").onclick=()=>To&&zc(To.ids,To.cursor),D("#collapse").
onclick=()=>f.selected.size&&Yw([...f.selected]),D("#path").onclick=Zw,D("#undo").onclick=Aw,D("#legend").onclick=e=>{let t=e.target.closest(".legend-item");t&&(e.preventDefault(),jw(t.dataset.type))},D("#time").oninput=Oc,D("#live").onchange=e=>{f.live=e.target.checked,f.live&&(D("#time").value=1e3,Oc()),Gt()},D("#style-edit").onclick=()=>{D("#style-dialog").showModal(),D("#style-json").value=JSON.stringify(f.styleConfig,null,2)},D("#style-apply").onclick=e=>{e.preventDefault();let t;try{t=JSON.parse(D("#style-json").value)}catch(n){D("#style-warnings").textContent="Not valid JSON: "+n.message;return}Va(t)},D("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await Fw(),D("#style-json").value=JSON.stringify(f.styleConfig,null,2)},D("#style-downlo\
ad").onclick=e=>{e.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(f.styleConfig,null,2)],{type:"application/json"})),t.download=`style-config.v${f.styleConfig.version}.json`,t.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&Xa(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),Hw()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),Aw()),e.key==="/"&&(e.preventDefault(),D("#search").focus()))})}function ht(){localStorage.setItem("explore.layout",JSON.stringify(f.layout))}function Aw(){let e=f.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(f.layout=e.layout,Dg(),ht(),Bt(),We({full:!0})),e.kind==="filter"&&(f.hiddenTypes=e.hiddenTypes,Me()),e.kind===
"collapse"&&(f.collapsed=e.collapsed,Me()),e.kind==="hidden"&&(f.manualHidden=e.hidden,Me()),e.kind==="neighborhood"&&(f.neighborhood=e.neighborhood,Me())}function Qc({positions:e=!1}={}){let t=z.getCamera().getState(),n={version:1,layout:{...f.layout},positions:e?Object.fromEntries(P.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+P.getNodeAttribute(a,"x").toFixed(3),+P.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...f.hiddenTypes],hiddenLinkTypes:[...f.hiddenEdgeTypes],where:f.where,neighborhood:f.neighborhood,hideIsolated:f.hideIsolated,hiddenIds:[...f.manualHidden||[]]},analysis:f.enc?Object.fromEntries(Object.entries(f.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.request.scopeKind}])):null,style:f.styleUrl?{url:f.
styleUrl}:{inline:f.styleConfig},theme:f.theme,camera:{x:t.x,y:t.y,ratio:t.ratio,angle:t.angle||0},selection:[...f.selected],pinned:[...f.pinned],time:{live:f.live,cut:f.live?null:Number(D("#time").value)},processor:{size:f.pm.size,alerts:f.pm.alerts},map:iS(tu(),{mode:f.map.mode,camera:f.map.view?f.map.view.getCamera():f.map.camera||null})};return f.currentView?.state?.presenter&&(n.presenter=f.currentView.state.presenter),n}function DP(e=15e3){return new Promise(t=>{let n=setTimeout(t,e);qw.push(()=>{clearTimeout(n),t()})})}var sk=e=>new Promise(t=>setTimeout(t,e));function Nn(e,t=!0){z.refresh();let n=e.map(l=>z.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!n.length)return t?z.getCamera().reset({duration:400}):z.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,
r=-1/0,i=1/0,o=-1/0;for(let l of n)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return t?z.getCamera().animate(s,{duration:450}):z.getCamera().setState(s)}function IP(e){Nn(e,!1);let t=z.getCamera().getState();t.ratio>1&&z.getCamera().setState({...t,ratio:1})}var xg=null;function PP(){let e=z.framedGraphToViewport({x:0,y:0}),t=z.framedGraphToViewport({x:1,y:0}),n=z.framedGraphToViewport({x:0,y:1});return{sx:t.x-e.x||1,sy:n.y-e.y||1}}function Cw(e,t,n=1.5){if(!e||!t)return null;let a=t.x>=e.x-n&&t.x<=e.x+e.w+n,r=t.y>=e.y-n&&t.y<=e.y+e.h+n;if(!a||!r)return null;let i=[["n",Math.abs(t.y-e.y)],["s",Math.abs(t.y-(e.y+e.h))],["w",Math.abs(t.x-e.x)],["e",Math.abs(t.x-(e.x+e.w))]],
[o,s]=i.sort((l,c)=>l[1]-c[1])[0];return s<=n?o:null}function NP(e,t,n,a,r=!1){let i=e.map(u=>z.framedGraphToViewport({x:u.x/a.sx,y:u.y/a.sy}));if(i.length<2)return i;let o=i[0],s=i[i.length-1],l=r?Cw(t,o):null;if(l)i[0]={...o,side:l};else{let u=An(t,i[1]||i[0]);i[0]={...o,x:u.x,y:u.y,side:u.side}}let c=r?Cw(n,s):null;if(c)i[i.length-1]={...s,side:c};else{let u=An(n,i[i.length-2]||i[i.length-1]);i[i.length-1]={...s,x:u.x,y:u.y,side:u.side}}if(i.length>2&&f.layout.kind!=="circular"){Math.abs(i[1].x-i[0].x)<Math.abs(i[1].y-i[0].y)?i[1]={...i[1],x:i[0].x}:i[1]={...i[1],y:i[0].y};let u=i.length;Math.abs(i[u-2].x-i[u-1].x)<Math.abs(i[u-2].y-i[u-1].y)?i[u-2]={...i[u-2],x:i[u-1].x}:i[u-2]={...i[u-2],y:i[u-1].y}}return i}function Oo(){if(!z||!f.style||f.map.mode==="map"){let M=document.querySelector(
"#edge-label-layer");M&&M.getContext("2d")?.clearRect(0,0,M.width,M.height);return}let e=[],t=[],n=[],a=[];(f.layout.kind==="embedding"||!f.routeScale)&&(f.routeScale=PP());let r=f.routeScale,i=f.layout.kind==="embedding"?Rg():1,o=document.querySelector("#canvas"),s=o?.clientWidth||1,l=o?.clientHeight||1,c=P.filterNodes(M=>!z.getNodeState(M).isHidden),u=0;P.forEachEdge((M,_,L,R)=>{!z.getEdgeState(M).isHidden&&!z.getNodeState(L).isHidden&&!z.getNodeState(R).isHidden&&u++});let d=OI({nodeCount:Math.max(c.length,P.order),edgeCount:Math.max(u,P.size),cameraRatio:z.getCamera().ratio,moving:!!f.lodMoving,settings:f.style.settings});f.lod=d,P.forEachNode((M,_)=>{if(z.getNodeState(M).isHidden)return;let L=z.getNodeDisplayData(M);if(!L)return;let R=z.framedGraphToViewport({x:L.x,y:L.y});if(d.viewportCull&&
!hg(R,s,l)&&!f.selected.has(M)&&f.hovered!==M)return;let I=_.labelSize||13,F={id:M,x:R.x,y:R.y,r:L.size||_.size||6,label:_.label,name:_.label,type:_.nodeType||_.item?.type||"",fontSize:I,priority:(f.selected.has(M)||f.insightIds?.nodeIds?.includes(M)||f.motifIds?.nodeIds?.includes(M)?1e3:0)+(f.hovered===M?800:0)+(_.size||6)};if(F.block=mt(F,F.fontSize),f.layout.kind==="embedding"){let B=zb(I,F.block,i);F.fontSize=B.fontSize,F.block={x:F.x-B.w/2,y:F.y-B.h/2,w:B.w,h:B.h}}e.push(F);let O=L.x*r.sx,G=L.y*r.sy;a.push({id:M,x:O,y:G,block:{x:O-F.block.w/2,y:G-F.block.h/2,w:F.block.w,h:F.block.h}})});let h=new Map(e.map(M=>[M.id,M])),g=new Map(a.map(M=>[M.id,M])),p=[];f.layout.kind==="bundle"&&P.forEachEdge((M,_,L,R)=>{if(z.getEdgeState(M).isHidden)return;let I=h.get(L),F=h.get(R);!I||!F||p.push({id:M,
x1:I.x,y1:I.y,x2:F.x,y2:F.y,group:_.item?.type||_.edgeType||L})});let y=f.layout.kind==="bundle"?M1(p):null,m=!!f.layout.nested&&!!f.containers?.on&&!f.nestedWrong,v=null,b=[];m&&(un(Jt()),v=f.containers.forest,b=fh(Jt(),a));let x=Ib(d,m,a),S=(M,_,L,R,I)=>{let F={routing:f.layout.routing||"auto",layoutKind:f.layout.kind,orientation:f.layout.orientation,sourceRadius:Math.max(R.block.w,R.block.h)/2,targetRadius:Math.max(I.block.w,I.block.h)/2,sourceBox:R.block,targetBox:I.block,obstacles:x,sourceId:_,targetId:L,edgeType:M.item?.type||M.edgeType||"",center:f.layout.kind==="circular"?{x:a.reduce((O,G)=>O+G.x,0)/Math.max(1,a.length),y:a.reduce((O,G)=>O+G.y,0)/Math.max(1,a.length)}:null};return m&&(F.forest=v,F.boxes=b),F},w=new Map;if(m){let M=[];P.forEachEdge((L,R,I,F)=>{if(!d.drawConnectors||
z.getEdgeState(L).isHidden||y?.get(L))return;let O=h.get(I),G=h.get(F),B=g.get(I),U=g.get(F);!O||!G||!B||!U||M.push({id:L,source:{x:B.x,y:B.y},target:{x:U.x,y:U.y},options:S(R,I,F,B,U)})});let _=Db(M,{boxes:b});M.forEach((L,R)=>w.set(L.id,_[R]))}P.forEachEdge((M,_,L,R)=>{if(!d.drawConnectors||z.getEdgeState(M).isHidden)return;let I=h.get(L),F=h.get(R),O=g.get(L),G=g.get(R);if(!I||!F||!O||!G)return;let B=y?.get(M);if(!B){let X=S(_,L,R,O,G),K=m?w.get(M):null,Z=K||(m?Rb({x:O.x,y:O.y},{x:G.x,y:G.y},X):Cn({x:O.x,y:O.y},{x:G.x,y:G.y},X));B=NP(Z,I.block,F.block,r,!!K||L===R)}let U=z.getEdgeState(M);n.push({id:M,points:B,color:_.color,dashed:!!_.dashed,arrow:_.head==="arrow"||_.head==="both",width:(_.size||1)*(U.isHighlighted||U.isPath?2:1),highlight:!!(U.isHighlighted||U.isPath)}),_.label&&t.push(
{id:M,x1:I.x,y1:I.y,x2:F.x,y2:F.y,points:B,label:_.label,fontSize:_.labelSize||11})});let k=[...f.selected,...f.insightIds?.nodeIds||[],...f.motifIds?.nodeIds||[],...f.hovered?[f.hovered]:[]],E=P.filterEdges((M,_,L,R)=>{let I=z.getEdgeState(M);return I.isHighlighted||I.isPath||M===f.hoveredEdge?!0:!!(f.hovered&&(L===f.hovered||R===f.hovered))}),A=n.map(M=>({...M,source:P.source(M.id),target:P.target(M.id)})),T=d.drawJumps?Hv(A,9):[],C=tb({nodes:e,edges:t,forceNodes:k,forceEdges:E,blocks:!0,avoid:T});if(f.layout.kind==="embedding"){let M=new Map(e.map(_=>[_.id,_]));for(let[_,L]of C.nodes){let R=M.get(_);R?.block&&(L.block=R.block,L.box=R.block,L.fontSize=R.fontSize)}}if(!d.drawLabels){for(let[M,_]of C.nodes)f.selected.has(M)||f.hovered===M||(_.show=!1);for(let M of C.edges.values())M.show=!1}
P.forEachNode(M=>{let _=C.nodes.get(M);P.hasNode(M)&&P.mergeNodeAttributes(M,{labelPlanShow:_?_.show:!1,labelPlanSize:_?.fontSize||11,labelPlanPosition:_?.position||"right"})}),P.forEachEdge(M=>{let _=C.edges.get(M);P.mergeEdgeAttributes(M,{labelPlanShow:_?_.show:!1,labelPlanSize:_?.fontSize||11,labelPlanAngle:_?.angle??Pi({})})}),f.labelPlan={nodes:C.nodes.size,edgesShown:[...C.edges.values()].filter(M=>M.show).length,edges:C.edges.size,nodeShown:[...C.nodes.values()].filter(M=>M.show).length},f.labelPlanDetail=C,f.connectorPlan=d.drawJumps?Uv(A):A.map(M=>({...M,jumps:[]})),d.drawJumps&&UP(f.connectorPlan,e),f.lodWork=dg(d,{nodeCount:c.length,edgeCount:u,visibleNodes:e.length,visibleEdges:n.length,forcedLabels:f.selected.size+(f.hovered?1:0)}),document.body.dataset.lod=d.large&&d.viewportCull?
"large":"full",f.crossingCounts=d.drawJumps?{...Ed(A),jumps:Wv(f.connectorPlan),labelsOnCrossings:WP(C,f.connectorPlan)}:{crossings:0,shallow:0,overlaps:0,sharedBuses:0,jumps:0,labelsOnCrossings:0,skipped:!0},z.refresh(),GP(C,t,e,f.connectorPlan)}function FP(){let e=document.querySelector("#edge-label-layer");if(e)return e;let t=document.querySelector("main");return t?(e=document.createElement("canvas"),e.id="edge-label-layer",t.appendChild(e),e):null}function zP(e,t,n){if(!t||t.length<2)return;let a=t[t.length-1],r=t[t.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=n,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function OP(e,t,n){let a=t.points;if(!a||a.length<2)return;
let r=t.highlight?f.style?.colors?.hover||"#D97706":t.color||f.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,t.width||1.15),e.lineJoin="miter",e.lineCap="butt",t.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=t.jumps||[];if(f.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(f.layout.kind==="circular"&&a.length===3)e.quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(n&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,h=Math.hypot(u.x-c.x,u.y-c.y)||1,g=Math.min(8,d/2,h/2),p={x:c.x-(c.x-l.x)/d*g,y:c.y-(c.y-l.y)/d*g},y={x:c.x+(u.x-c.x)/h*g,y:c.
y+(u.y-c.y)/h*g};e.lineTo(p.x,p.y),e.quadraticCurveTo(c.x,c.y,y.x,y.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,h)=>Math.abs(d.x-s.x)-Math.abs(h.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let h=d.up!==!1;u>0?e.arc(d.x,d.y,d.radius,Math.PI,0,h):e.arc(d.x,d.y,d.radius,0,Math.PI,!h)}e.lineTo(l.x,l.y)}e.stroke(),t.arrow&&zP(e,a,r),e.restore()}function GP(e,t,n=[],a=[]){let r=FP();if(!r||!z)return;let i=document.querySelector("#canvas")||r.parentElement,o=i.clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),
r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),f.map.mode==="map")return;if(f.layout.kind==="hyperbolic"&&z){let p=z.graphToViewport({x:0,y:0}),y=z.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(p.x,p.y,Math.hypot(y.x-p.x,y.y-p.y),0,Math.PI*2),c.strokeStyle=f.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(t.map(p=>[p.id,p])),d=new Map(n.map(p=>[p.id,p]));c.textAlign="center",c.textBaseline="middle";let h=f.style?.colors?.text||"#111827",g=f.style?.colors?.panel||"#FFFFFF";if(f.containers?.on){let p=Jt();un(p),f.containerBoxes=fh(p,n),L0(c,f.containerBoxes,{text:h,panel:g})}else f.containerBoxes=[];if(f.communityGroups!==!1&&f.communityResult?.values){let p=[];for(let[y,
m]of e.nodes){let v=m.block||m.box;v&&p.push({id:y,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let y of Sf(p,f.communityResult.values)){let m=y.hull?.length?y.hull:[{x:y.x,y:y.y},{x:y.x+y.w,y:y.y},{x:y.x+y.w,y:y.y+y.h},{x:y.x,y:y.y+y.h}];c.beginPath(),c.moveTo(m[0].x,m[0].y);for(let v=1;v<m.length;v++)c.lineTo(m[v].x,m[v].y);c.closePath(),c.fillStyle=y.colour+"33",c.strokeStyle=y.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(ll(f.layout.routing||"auto",f.layout.kind)&&f.lod?.drawConnectors!==!1){let p=ln(f.layout.routing||"auto",f.layout.kind)==="rounded";for(let y of a)OP(c,y,p)}if(f.enc?.size){let p=f.enc.size;for(let[y,m]of e.nodes){let v=m.block||m.box;if(!v||!P.hasNode(y))continue;let b=P.getNodeAttribute(y,"encSize");if(b==null)continue;let x=p.max>p.min?(b-p.min)/(p.max-p.min):.5,S=3+11*
Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=P.getNodeAttribute(y,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(v.x-S,v.y-S,v.w+S*2,v.h+S*2),c.restore()}}for(let[p,y]of e.nodes){let m=d.get(p);if(!m)continue;let v=y.block||y.box,b=P.hasNode(p)&&P.getNodeAttribute(p,"color")||"#64748B",x=f.selected.has(p),S=P.hasNode(p)?P.getNodeAttribute(p,"encOpacity"):null,w=P.hasNode(p)?P.getNodeAttribute(p,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(S)?S:1,c.fillStyle=g,c.strokeStyle=x?f.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,w||1.5):w||1.5,c.fillRect(v.x,v.y,v.w,v.h),c.strokeRect(v.x+.5,v.y+.5,v.w-1,v.h-1),c.restore(),!y.show)continue;let k=ul(m),E=dl(m);c.save(),c.globalAlpha=Number.isFinite(S)?S:1,c.fillStyle=h,c.font=`${y.
fontSize}px system-ui, sans-serif`;let A=f.layout.kind==="embedding"?Rg():1;Ad(m,f.layout.kind==="embedding"?13:y.fontSize)?(c.fillText(k,v.x+v.w/2,v.y+v.h/2-6*A),c.fillStyle=f.style?.colors?.muted||"#5B6475",c.font=`${f.layout.kind==="embedding"?Math.max(1,11*A):Math.max(11,y.fontSize-1)}px system-ui, sans-serif`,c.fillText(E,v.x+v.w/2,v.y+v.h/2+8*A)):c.fillText(k,v.x+v.w/2,v.y+v.h/2),c.restore()}if(f.communityGroups!==!1&&f.communityResult?.values){let p=[];for(let[y,m]of e.nodes){let v=m.block||m.box;v&&p.push({id:y,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let y of Sf(p,f.communityResult.values)){let m=`${y.label} \xB7 ${y.count}`,v=y.hull?.length?y.hull.reduce((S,w)=>S+w.x,0)/y.hull.length:y.x+y.w/2,b=y.hull?.length?y.hull.reduce((S,w)=>S+w.y,0)/y.hull.length:y.y+y.h/2;c.font="bold 13\
px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(m).width;c.fillStyle=f.style?.colors?.panel||"#FFFFFF",c.fillRect(v-x/2-5,b-9,x+10,18),c.strokeStyle=y.colour,c.lineWidth=1.5,c.strokeRect(v-x/2-4.5,b-8.5,x+9,17),c.fillStyle=y.colour,c.fillText(m,v,b)}}for(let[p,y]of e.edges){if(!y.show)continue;let m=u.get(p);if(!m)continue;let v=y.angle??Pi(m),b=f.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(y.box.x+y.box.w/2,y.box.y+y.box.h/2),c.rotate(v),c.font=`${y.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-y.box.w/2-3,-y.box.h/2-2,y.box.w+6,y.box.h+4),c.fillStyle=h,c.fillText(m.label,0,0),c.restore()}}function lk(){let e=new Map;return P.forEachNode((t,n)=>{Number.isFinite(n.x)&&Number.isFinite(n.y)&&e.set(t,{x:n.x,y:n.
y})}),e}function ck(e){for(let[t,n]of e)P.hasNode(t)&&P.mergeNodeAttributes(t,{x:n.x,y:n.y,placed:!0});z?.refresh(),uk(),rt()}function Rg(){if(!z)return 1;let e=z.graphToViewport({x:0,y:0}),t=z.graphToViewport({x:100,y:0});return Math.abs(t.x-e.x)/100||1}function BP(){if(!z)return;z.refresh();let e=P.filterNodes(y=>!z.getNodeState(y).isHidden);if(!e.length)return;let t=1/0,n=-1/0,a=1/0,r=-1/0,i=0,o=0;for(let y of e){let m=P.getNodeAttribute(y,"x"),v=P.getNodeAttribute(y,"y"),b=mt({x:0,y:0,label:P.getNodeAttribute(y,"label"),name:P.getNodeAttribute(y,"label"),type:P.getNodeAttribute(y,"nodeType")||"",fontSize:13},13);i=Math.max(i,b.w),o=Math.max(o,b.h),t=Math.min(t,m),n=Math.max(n,m),a=Math.min(a,v),r=Math.max(r,v)}let s=z.getContainer().querySelector("canvas")||z.getContainer(),l=Math.max(
1,s.clientWidth||s.width||900),c=Math.max(1,s.clientHeight||s.height||700),u=Fb({x0:t,x1:n,y0:a,y1:r,maxW:i,maxH:o,viewW:l,viewH:c}),d=Rg(),h=z.getCamera().getState(),g=z.graphToViewport({x:(t+n)/2,y:(a+r)/2}),p=z.viewportToFramedGraph(g);z.getCamera().setState({x:p.x,y:p.y,ratio:Math.max(.02,h.ratio*d/u),angle:0})}function uk(){if(!z)return;z.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>z.viewportToFramedGraph(z.graphToViewport({x:i,y:o}))),t=1/0,n=-1/0,a=1/0,r=-1/0;for(let i of e)t=Math.min(t,i.x),n=Math.max(n,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);z.getCamera().setState({x:(t+n)/2,y:(a+r)/2,ratio:Math.max(.08,Math.max(n-t,r-a)*1.2),angle:0})}function dk(e){P.hasNode(e)&&ck(rb(lk(),e))}function Mw(e){let t=f.hyperDrag?.start;if(!t?.has(e))return;let n={x:P.getNodeAttribute(
e,"x"),y:P.getNodeAttribute(e,"y")};ck(ib(t,e,n))}function $P(e){if(!z||!e?.length)return;let t=z.framedGraphToViewport({x:0,y:0}),n=z.framedGraphToViewport({x:1,y:1}),a=n.x-t.x||1,r=n.y-t.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!P.hasNode(s))continue;let l=z.getNodeDisplayData(s);if(!l)continue;let c=z.framedGraphToViewport({x:l.x,y:l.y}),u=mt({id:s,x:c.x,y:c.y,label:P.getNodeAttribute(s,"label"),name:P.getNodeAttribute(s,"label"),type:P.getNodeAttribute(s,"nodeType")||"",fontSize:P.getNodeAttribute(s,"labelSize")||13},P.getNodeAttribute(s,"labelSize")||13),d=0,h=0;P.forEachNode(g=>{if(g===s||z.getNodeState(g).isHidden)return;let p=z.getNodeDisplayData(g);if(!p)return;let y=z.framedGraphToViewport({x:p.x,y:p.y}),m=mt({id:g,x:y.x,y:y.y,label:P.getNodeAttribute(g,"label"),name:P.
getNodeAttribute(g,"label"),type:P.getNodeAttribute(g,"nodeType")||"",fontSize:P.getNodeAttribute(g,"labelSize")||13},P.getNodeAttribute(g,"labelSize")||13),v=Math.min(u.x+u.w,m.x+m.w)-Math.max(u.x,m.x),b=Math.min(u.y+u.h,m.y+m.h)-Math.max(u.y,m.y);v<=2||b<=2||(v<b?d+=(c.x<y.x?-1:1)*(v+8):h+=(c.y<y.y?-1:1)*(b+8),o=!0)}),(d||h)&&P.mergeNodeAttributes(s,{x:P.getNodeAttribute(s,"x")+d/a,y:P.getNodeAttribute(s,"y")+h/r})}if(!o)break;z.refresh()}}function UP(e,t){for(let n of e)for(let a of n.jumps||[]){let r=i=>t.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}function WP(e,t){let n=t.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;let i=r.box;
n.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){if(!r.show)continue;let i=r.block||r.box;n.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function rt(){xg||(xg=setTimeout(()=>{xg=null,Oo()},40))}async function hk(){let e=P.filterNodes(c=>!z.getNodeState(c).isHidden);if(!e.length)return{backend:"none",nodes:0};if(e.length>4e3)return te(`GPU layout experiment is capped at ${4e3.toLocaleString()} visible nodes`),{backend:"skipped",nodes:e.length};let t=new Set(e),n=e.map(c=>{let u=P.getNodeAttributes(c);return{id:c,x:u.x,y:u.y,pinned:f.pinned.has(c)}}),a=[];P.forEachEdge((c,u,d,h)=>{t.has(d)&&t.has(h)&&a.push({source:d,target:h})});let r=aw(n,a,{seed:f.layout.seed??1}),i=performance.now(),o;f.rnd.
device?o=await iw(f.rnd.device,r,{spacing:f.layout.spacing}):(xo(r,{spacing:f.layout.spacing}),o={backend:"cpu",iterations:40,note:"WebGPU is unavailable; the same experiment ran on the CPU."});let s=rw(r);for(let[c,u]of s)P.hasNode(c)&&!f.pinned.has(c)&&P.mergeNodeAttributes(c,{x:u.x,y:u.y,placed:!0});z.refresh(),f.routeScale=null,Oo(),f.gpuLayout={...o,nodes:r.n,edges:r.e,ms:performance.now()-i};let l=D("#gpu-layout-status");return l&&(l.textContent=`${f.gpuLayout.backend} \xB7 ${r.n} nodes \xB7 ${Math.round(f.gpuLayout.ms)} ms`),Ya("gpu-layout",`${f.gpuLayout.backend} ${Math.round(f.gpuLayout.ms)} ms`),f.gpuLayout}function HP(){let e=D("#gpu-layout-run");e&&(e.onclick=()=>hk().catch(t=>te("GPU layout: "+t.message)))}async function fk(e,{animate:t=!0}={}){e=e||{};let n=e.theme&&e.theme!==
f.theme;if(n&&(f.theme=e.theme,D("#theme").textContent=f.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await xe(e.style.url);Va(i,!1),f.styleUrl=e.style.url}else e.style?.inline?(Va(e.style.inline,!1),f.styleUrl=null):n&&Va(f.styleConfig,!1);let a=e.filters||{};f.hiddenTypes=new Set(a.hiddenTypes||[]),f.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),f.where=a.where||[],f.neighborhood=a.neighborhood||null,f.hideIsolated=!!a.hideIsolated,f.collapsed.clear(),f.pathIds=null,f.manualHidden&&(f.manualHidden=new Set(a.hiddenIds||[])),f.core&&(f.core.isolate=null,f.core.isolateLinks=null),e.processor&&(f.pm.size=e.processor.size!==!1,f.pm.alerts=e.processor.alerts!==!1,D("#pm-size").checked=f.pm.size,D("#pm-alerts").checked=f.pm.alerts,f.pm.enabled&&P.forEachNode(bt));for(let i of[
...f.pinned])P.hasNode(i)&&(f.pinned.delete(i),bt(i));for(let i of e.pinned||[])P.hasNode(i)&&(f.pinned.add(i),bt(i));e.time&&(D("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Oc()),e.layout&&(f.layout={...Hd,...e.layout},Dg()),f.selected=new Set((e.selection||[]).filter(i=>P.hasNode(i))),f.selectedLinks.clear(),Me(),tt(),await eN(e.map,{animate:t});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))P.hasNode(i)&&P.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});pn=null,f.metrics.layoutDeferred=!1,f.metrics.layoutDone=!0}else{let i=DP();We({full:!0}),await i,f.layout.animate&&await sk((f.layout.durationMs||400)+60)}z.refresh(),e.camera?t?await z.getCamera().animate(e.camera,{duration:450}):z.getCamera().
setState(e.camera):await Nn(e.fit==="selection"&&f.selected.size?[...f.selected]:P.filterNodes(i=>!z.getNodeState(i).isHidden),t),Bt(),Yc(),Lg(),f.core&&await jP(e.analysis)}async function jP(e){let t=f.enc.size||f.enc.color||f.enc.edge||f.enc.opacity||f.enc.border;f.enc={size:null,color:null,edge:null,opacity:null,border:null};let n=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);n.has(i)||n.set(i,{x:r,chs:[]}),n.get(i).chs.push(a)}for(let{x:a,chs:r}of n.values())await Ft(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});t&&!n.size&&(Bt(),la())}function Dg(){D("#layout-kind").value=f.layout.kind,D("#spacing").value=f.layout.spacing,D("#orientation").value=f.layout.orientation,D("#edge-routing")&&
(D("#edge-routing").value=f.layout.routing||"auto"),D("#nested-layout")&&(D("#nested-layout").checked=!!f.layout.nested),D("#nested-child")&&(D("#nested-child").value=f.layout.nestedChild||"hierarchy"),D("#nested-container")&&(D("#nested-container").value=f.layout.nestedContainer||"hierarchy"),D("#incremental").checked=!!f.layout.incremental,D("#animate").checked=!!f.layout.animate,D("#layout-seed").value=f.layout.seed??1234,D("#layout-time").value=f.layout.timeProperty||"",D("#layout-group").value=f.layout.groupBy||""}var Mo={list:[],presentations:[]};async function da(){let e=await xe("/api/explore/views");Mo.list=e.views,Mo.presentations=e.presentations;let t=D("#view-list"),n=f.currentView?.id;return t.innerHTML=e.views.map(a=>`<option value="${ne(a.id)}" ${a.id===n?"selected":""} titl\
e="${ne(a.description||"")}">${ne(a.name)}</option>`).join(""),D("#views-empty").hidden=e.views.length>0,e}async function Lo(e,{animate:t=!0,updateUrl:n=!0}={}){let a=await xe(`/api/explore/views/${encodeURIComponent(e)}`);if(await fk(a.state,{animate:t}),f.currentView=a,n&&!f.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return D("#view-list").value=a.id,D("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function gk(e,{description:t="",positions:n=D("#view-positions").checked,id:a}={}){let r=await xe("/api/explore/views",{id:a,name:e,description:t,state:Qc({positions:n})});return f.currentView=r.view,await da(),D("#view-current").textContent=r.view.name,te(`Saved view "${r.view.name}"`),r.view}async function pk(e=f.
currentView?.id){if(!e)return te("Load or save a view first");let t=await Ig("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Qc({positions:D("#view-positions").checked})});return f.currentView=t.view,te(`Updated "${t.view.name}"`),t.view}async function mk(e,t){let n=await Ig("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:t});return await da(),f.currentView?.id===e&&(f.currentView=n.view,D("#view-current").textContent=t),n.view}async function yk(e){await Ig("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),f.currentView?.id===e&&(f.currentView=null,D("#view-current").textContent=""),await da()}var vk=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function Ig(e,t,n){let a=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:n===
void 0?void 0:JSON.stringify(n)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function qP(){let e=()=>D("#view-list").value||null;D("#view-list").ondblclick=()=>e()&&Lo(e()).catch(t=>te(t.message)),D("#view-load").onclick=()=>e()?Lo(e()).catch(t=>te(t.message)):te("Pick a view"),D("#view-save").onclick=async()=>{let t=prompt("Name for this view",f.currentView?`${f.currentView.name} (copy)`:"");t&&await gk(t).catch(n=>te(n.message))},D("#view-update").onclick=()=>pk().catch(t=>te(t.message)),D("#view-rename").onclick=async()=>{let t=e();if(!t)return;let n=prompt("New name",Mo.list.find(a=>a.id===t)?.name||"");n&&await mk(t,n).catch(a=>te(a.message))},D("#view-delete").onclick=async()=>{let t=e();t&&confirm(`Delete view "${Mo.list.find(n=>n.id===
t)?.name}"?`)&&await yk(t).catch(n=>te(n.message))},D("#view-link").onclick=async()=>{let t=e()||f.currentView?.id;if(!t)return te("Pick a view");let n=vk(t);try{await navigator.clipboard.writeText(n),te("Link copied: "+n)}catch{prompt("Link to this view",n)}},D("#view-export").onclick=async()=>{let t=await xe("/api/explore/views-export"),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n.download="explore-views.json",n.click()},D("#view-import").onclick=()=>D("#view-import-file").click(),D("#view-import-file").onchange=async t=>{let n=t.target.files[0];if(n){try{let a=await xe("/api/explore/views-import",{bundle:JSON.parse(await n.text()),mode:"merge"});await da(),te(`Imported ${a.added.length} new, ${a.updated.length}\
 updated`)}catch(a){te("Import failed: "+a.message)}t.target.value=""}},D("#present").onclick=()=>f.presenting?_g():Pg(),document.addEventListener("keydown",t=>{if(!f.presenting||t.target.matches("input, textarea, select"))return;let n=t.key,a=!0;n==="ArrowRight"||n==="PageDown"||n===" "?Ag(1):n==="ArrowLeft"||n==="PageUp"?Ag(-1):n==="Home"?Ro(0):n==="End"?Ro((f.present?.viewIds.length||1)-1):n==="Escape"?_g():a=!1,a&&(t.preventDefault(),t.stopImmediatePropagation())},!0)}async function Pg(e=ve.get("deck")){let t=await da(),n=e&&t.presentations.find(r=>r.id===e)||t.presentations[0]||{id:"all",name:"All views",viewIds:t.views.map(r=>r.id)};f.presenting=!0,document.body.classList.add("presenting"),D("#present").textContent="Exit presenter",f.present={deck:n,viewIds:n.viewIds,i:-1},z.setSetting?.(
"labelDensity",.35),z.resize?.(),z.refresh();let a=f.currentView?n.viewIds.indexOf(f.currentView.id):-1;n.viewIds.length?await Ro(a>=0?a:0):Ng(),document.body.dataset.presenting="1"}function _g(){if(f.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,D("#present").textContent="Present",f.present=null,z.setSetting?.("labelDensity",.85),z.resize?.(),z.refresh(),f.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",f.currentView.id),history.replaceState(null,"",e)}}var Lw=Promise.resolve();function Ag(e){if(!f.present)return;let t=f.present.viewIds.length;return Ro(Math.max(0,Math.min(t-1,f.present.i+e)))}function Ro(e){return Lw=Lw.then(async()=>{!f.present||e===f.present.i||!f.present.viewIds[e]||
(f.present.i=e,await Lo(f.present.viewIds[e],{updateUrl:!1}).catch(t=>te(t.message)),Ng(),document.body.dataset.slide=String(e))})}function Ng(){let e=f.currentView,t=e?.state?.presenter||{};D("#present-title").textContent=t.title||e?.name||f.styleConfig?.legend?.title||"Explore",D("#present-caption").textContent=t.caption||e?.description||"",D("#present-count").textContent=f.present?`${f.present.i+1} / ${f.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",D("#present-legend").innerHTML=VP()}function VP(){let e=new Map;P.forEachNode((c,u)=>{z.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let t=f.style.legend(e),n=f.symbols?.legend?.(e)||null,a=(n?.types||t).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span clas\
s="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${ne(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;P.forEachEdge((c,u)=>{z.getEdgeState(c).isHidden||r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=KP().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${ne(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(n?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${ne(c.label)}</span></div>`).join(""),l=f.symbols?.credits?.()||"";return`${a?`<h3>${ne(f.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${ne(f.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:
""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${ne(l)}</p>`:""}`}function KP(){let e=f.styleConfig||{},t=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:f.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let n=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=f.style.linkStyle({kind:"link",type:i,properties:{}});n.push({type:i,label:t[i]||i,color:o.color,dash:o.dash!=="solid"})}return n}f.symbols={img:e=>Po.get(e)?.dataUrl||null,legend(e){let t=f.style.symbols;if(!t)return null;let n=f.style.legend(e).map(r=>({...r,img:r.symbol?f.symbols.img(r.symbol):null})),a=(f.styleConfig.
symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:f.symbols.img(Ai({id:"",properties:{}},r.apply||{},t,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:n,modifiers:a}},credits(){let e=f.style.symbols;if(!e)return"";let t=new Set([e.defaultSet]);for(let n of f.styleConfig.rules||[]){let a=n.apply?.glyph;typeof a=="string"&&a.includes("/")&&t.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...t].filter(n=>e.sets[n]).map(n=>`${e.sets[n].name} (${e.sets[n].license})${e.sets[n].attribution?" \u2014 "+e.sets[n].attribution:""}`).join(", ")}};async function XP(){qP(),await da().catch(t=>console.warn("views",t));let e=ve.get("view");e&&await Lo(e,{animate:!1}).catch(t=>{te(`View "${e}": ${t.message}`),f.metrics.layoutDeferred&&io(f.map.mode).run&&We({full:!0})}),await Pk(),ve.get(
"present")==="1"&&await Pg()}window.__explore={graph:P,store:Ja,S:f,get renderer(){return z},get rendererInfo(){return{pref:f.rnd.pref,active:f.rnd.active,note:f.rnd.note,adapter:z?.info||null}},switchRenderer:Uw,runGpuLayoutExperiment:hk,core:mc,applyVisibility:Me,applyHighlight:tt,searchView:Zc,searchGraph:Fc,expand:zc,collapse:Yw,toggleType:jw,setTheme:ok,runLayout:We,applyStyleConfig:Va,select:ut,selectLink:Kc,selectNodes:ei,clearSelection:Xa,neighborhood:md,findPath:Zw,pin:_o,focusHyperbolicNode:dk,setMatrixOpen:Fo,renderMatrixView:zo,setProjectionOpen:e=>mn().setProjectionOpen(e),renderProjectionView:()=>Da(mn()),setFlowOpen:e=>_r(Zt(),e),renderFlowView:()=>Mn(Zt()),startDiffusion:()=>Al(Zt()),resetDiffusion:()=>sh(Zt()),setDiffusionStep:e=>f0(Zt(),e),groupSelection:e=>Cr(vt(),e),expandSupernode:e=>Rl(
vt(),e),expandSelectedSupernodes:()=>Dl(vt()),collapseCommunity:e=>Mr(vt(),e),renderCommunityList:()=>Hi(vt()),refreshContainers:()=>un(Jt()),collapseContainer:e=>Il(Jt(),e),expandContainer:e=>Pl(Jt(),e),containerBoxes:()=>f.containerBoxes||[],containerForest:()=>f.containers?.forest||null,setNestedLayout:e=>{f.layout.nested=!!e,ht(),D("#nested-layout")&&(D("#nested-layout").checked=!!e),We({full:!0})},findInsights:()=>Gh(kg()),selectInsight:e=>Bh(kg(),e),findMotifs:()=>Qh(Kr()),selectMotif:e=>Zl(Kr(),e),ask:e=>Vl(rk(),e),refreshLayoutRecommend:()=>Qi(Co()),applyLayoutRecommend:e=>jh(Co(),e),highlightMotifType:e=>ef(Kr(),e),stepMotif:e=>Yl(Kr(),e),startPlayback:()=>lf(Ve()),stopPlayback:()=>zr(Ve()),stepPlayback:()=>sf(Ve()),setEventsOpen:e=>Ga(Ve(),e),setHistoryOpen:e=>Ba(Ve(),e),findTemporalPath:(e,t,n)=>rc(
Ve(),e,t,n),runTemporalCloseness:()=>ic(Ve()),runEvolvingCommunities:()=>gf(Ve()),runBursts:()=>pf(Ve()),captureState:Qc,applyViewState:fk,loadView:Lo,saveView:gk,updateView:pk,renameView:mk,deleteView:yk,refreshViews:da,enterPresenter:Pg,exitPresenter:_g,stepSlide:Ag,goSlide:Ro,viewUrl:vk,views:Mo,fitCamera:Nn,get atlas(){return Po}};async function Rw(){try{let e=[];P.forEachNode(i=>{e.length<2e4&&e.push(i)});let t=await xe("/api/explore/processor/metrics",{ids:e}),n=f.pm.metrics;f.pm.metrics=t.metrics,f.pm.polls++;let a=new Set([...Object.keys(n),...Object.keys(t.metrics)].filter(i=>JSON.stringify(n[i])!==JSON.stringify(t.metrics[i])));a.forEach(bt),a.size&&z?.refresh();let r=t.stats?.job||{};D("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||
""} \xB7 ${Object.keys(t.metrics).length} nodes \xB7 ${t.alerts.length} alerts`}catch(e){D("#pm-status").textContent="processor: "+e.message}}async function YP(){if((await xe("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){f.pm.enabled=!0,D("#stream-metrics").hidden=!1;for(let t of["size","alerts"])D("#pm-"+t).onchange=n=>{f.pm[t]=n.target.checked,P.forEachNode(bt),z?.refresh()};await Rw(),setInterval(Rw,Number(ve.get("pmEvery"))||2e3)}}window.__explore.pm=f.pm;var bk=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function Fg(){let e=new Map;P.forEachEdge((t,n,a,r)=>{n.item?.type==="RESOLVES_TO"&&e.set(a,r)}),f.er.recEntity=e,f.er.dirty=!1}function xk(){for(let t of f.er.proj)P.hasEdge(t)&&P.dropEdge(t);if(f.er.proj.clear(),f.er.view!=="entities")return;let e=new Map;P.forEachEdge(
(t,n,a,r)=>{let i=n.item;if(!i||bk.has(i.type)||n.projected)return;let o=f.er.recEntity.get(a)||(P.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=f.er.recEntity.get(r)||(P.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[t,n]of e){if(!P.hasNode(n.ea)||!P.hasNode(n.eb))continue;let a={id:t,kind:"link",type:n.type,fromId:n.ea,toId:n.eb,label:n.n>1?`${n.type} \xD7${n.n}`:n.type,properties:{projected:!0,records:n.n},sources:[],version:1};P.addEdgeWithKey(t,n.ea,n.eb,{item:a,projected:!0}),f.er.proj.add(t),Jr(t)}}function Bc(e){f.er.view=e,f.er.dirty&&Fg(),xk(),Me(),z?.refresh();let t=new URL(location.href);e==="all"?t.searchParams.delete("er"):t.searchParams.
set("er",e),history.replaceState(null,"",t);for(let n of document.querySelectorAll("#er-view button"))n.classList.toggle("active",n.dataset.v===e);Sk()}var Sg=null;function ZP(e){e.some(t=>t.upserts?.some(n=>bk.has(n.type)||n.type==="Entity")||t.removes?.length)&&(f.er.dirty=!0,!Sg&&(Sg=setTimeout(()=>{Sg=null,Fg(),f.er.view==="entities"&&xk(),f.er.view!=="all"&&Me(),Sk()},300)))}function Sk(){let e=0,t=0,n=0;P.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&t++)}),P.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&n++}),D("#er-status").textContent=`${f.er.recEntity.size} records \u2192 ${e} entities (${t} with 2+ records) \xB7 ${n} possible matches${f.er.engine?" \xB7 "+f.er.engine:""}`}var Pc=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function Dw(e,{
values:t=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let n=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${ne(a.level||"")}"><th>${ne(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/n*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${t&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${ne(a.a??"\u2205")} <span class="muted">vs</span> ${ne(a.b??"\u2205")}<br><span class="muted">${ne(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function wk(){if(!f.er.enabled)return;let e=++f.er.token,t=[...f.selected].filter(r=>P.hasNode(r)),n=document.createElement("div");n.id="er-panel",n.className="er-panel";let a=r=>{e===f.er.token&&(document.querySelector("#er-panel")?.remove(),n.innerHTML=r,D("#details").append(n))};try{if(t.length===2){let c=await xe(`/api/explore/er/why?a=${encodeURIComponent(t[0])}&b=${encodeURIComponent(t[1])}`);return a(`<h3>Why: ${ne(c.decision)}</h3><p class="small">score <b>${Pc(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}\
<br>${ne(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${ne(c.engine||"")}</p>
        ${Dw(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(t.length!==1)return;let r=P.getNodeAttribute(t[0],"item");if(r.type!=="Entity"&&!f.er.recEntity.has(t[0]))return;let i=await xe(`/api/explore/er/entity?id=${encodeURIComponent(t[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${ne(c.id)}"><td>${ne(c.dataSource)}</td><td>${ne(c.recordId)}</td><td>${ne(c.label)}</td><td class="num">${c.matchedWith?Pc(c.score):"\u2013"}</td><td class="small">${ne(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${ne(c.entityId)}">${ne(c.label||c.entityId)}</a> ${Pc(c.score)} <span class="muted small">${ne(c.matchKey||"")}</span></li>`).
join(""),l="";if(r.type!=="Entity"){let c=await xe(`/api/explore/er/why?a=${encodeURIComponent(t[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${ne(c.b||"\u2013")} at <b>${Pc(c.score)}</b> ${ne(c.matchKey||"")}</p>${Dw(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${ne(i.entity.id)}">${ne(i.entity.label)}</a> \xB7 ${ne(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(ne).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${ne(c.at.slice(11,19))} ${ne(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of n.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;P.hasNode(d)&&(ut(d),Nc(d))};for(let c of n.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;P.hasNode(u)&&(f.er.view==="entities"&&Bc("all"),ut(u),Nc(u))}}catch(r){a(`<p class="muted small">entity resolution: ${ne(r.message)}</p>`)}}async function JP(){let e=await xe("/api/explore/er/stats").catch(()=>null);if(e?.enabled){f.er.enabled=!0,f.er.engine=e.engine,D("#er-section").hidden=!1;for(let t of document.querySelectorAll("#er-view button"))t.onclick=()=>Bc(t.dataset.v);D("#er-possible").onchange=t=>{f.er.possible=t.target.checked,Me(),z?.refresh()},Fg(),Bc(f.er.view)}}window.__explore.setErView=
Bc;window.__explore.erDetails=wk;var $c={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Go(e,t){let n=f.map.geo.get(e);if(n&&n.v===t.version&&n.it===t)return n.g;let a=Tf(t);return f.map.geo.set(e,{v:t.version,it:t,g:a}),a}function eu(){let e=[];return P.forEachNode((t,n)=>{if(z.getNodeState(t).isHidden)return;let a=Go(t,n.item);a&&e.push({id:t,lat:a.lat,lon:a.lon})}),e}var Qt=0;function ha(){let e=performance.now();if(e-Qt<200)return;
Qt=e,f.map.dirty=!1;let t=[],n=new Map,a=Math.max(.45,Ww(P.order));P.forEachNode((i,o)=>{if(z.getNodeState(i).isHidden)return;let s=Go(i,o.item);s&&(n.set(i,s),t.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];f.map.links&&P.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||z.getEdgeState(i).isHidden)return;let c=n.get(s),u=n.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),f.map.view.showLinks=f.map.links,f.map.view.setData(t,r),kk(),zg(),Do()}function kk(){if(f.map.hlDirty=!1,!f.map.view)return;let e=f.hlSets||{nodes:new Set,edges:new Set};f.map.view.setHighlight({selected:new Set(f.selected),nodes:e.nodes,
links:e.edges,any:e.nodes.size>0||f.selected.size>0});let t=[...f.selected].join(`
`);if(t!==f.map.lastSel&&(f.map.lastSel=t,f.selected.size===1&&performance.now()>(f.map.noRevealUntil||0))){let n=[...f.selected][0],a=P.hasNode(n)&&Go(n,P.getNodeAttribute(n,"item")),r=f.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function zg(){let e=f.map.view?.stats();e&&(D("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,Gt())}function QP(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.
mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((t,n)=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>n(new Error("map stylesheet failed")),{once:!0})})}async function Bo(){return f.map.view?f.map.view:f.map.loading||=(async()=>{await QP(),f.map.config||=await xe("/api/explore/geo/config");let e="/explore/map.js",{createMap:t}=await import(e),n=await t({container:D("#map"),config:f.map.config,basemap:ve.get("basemap")||f.map.basemap||f.map.config.basemap,projection:f.map.projection,webgl:f.map.webgl!==!1,colors:$c[f.theme]||$c.dark,symbolUrl:a=>{let r=Po.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?ut(a,r):Xa(),onCellSelect:(a,r,i)=>{r||f.selected.clear();for(let o of a)P.hasNode(o)&&f.selected.add(o);f.pathIds=null,
tt(),D("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{f.map.projection="flat",Og();let r=D("#layers-notice");r&&(D("#layers-notice-text").textContent=a,r.hidden=!1,Yt())},onOsint:a=>Ik(a),onConvergence:a=>fN(a)});return n.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},n.uiWrong=!!f.core?.config?.scaleUiWrong,n.setClustering(f.map.cluster),f.map.view=n,n.setPoints(f.map.points),f.map.basemap=n.basemap,D("#map-basemap").value=ve.get("basemap")||f.map.config.basemap,n.setGrid(f.map.grid),f.map.dirty=!0,Qt=0,ha(),f.map.camera?n.setCamera(f.map.camera):n.fitTo(eu()),document.body.dataset.mapReady="1",Ak(),n})().catch(e=>{throw f.map.loading=null,te("Map failed to load: "+e.message),e})}async function eN(e,{
animate:t=!1}={}){e=e||{mode:"graph"},f.map.noRevealUntil=performance.now()+2e3;let n=[],a=Df({saved:e,url:{},webgl:f.map.webgl!==!1,warnings:n});f.map.layerWarnings=n;let r=D("#map-basemap")?.value;Tk(a),f.map.camera=e.camera||null,Ka(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await Zr(e.mode),a.basemap&&a.basemap!==r&&(await f.map.view.setBasemap(a.basemap),f.map.basemap=f.map.view.basemap),f.map.view.setProjectionMode(f.map.projection),Qt=0,ha(),e.camera?f.map.view.setCamera(e.camera,t):f.map.view.fitTo(eu(),t),t&&await sk(500),f.map.heat&&await Uc()):await Zr("graph"),Gt()}async function Zr(e,{fit:t=!1}={}){["graph","map","split"].includes(e)||(e="graph"),f.map.mode=e,document.body.dataset.mode=e,e!=="map"&&f.metrics.layoutDeferred&&!f.metrics.layoutDone&&We({full:!0}),f.
scale&&zt();for(let n of document.querySelectorAll("#view-mode button"))n.classList.toggle("on",n.dataset.m===e);if(D("#map").hidden=e==="graph",D("#map-section").hidden=e==="graph",z?.resize?.(),z?.refresh(),e!=="graph"){let n=await Bo();n.resize(),f.map.dirty=!0,Qt=0,ha(),t&&n.fitTo(eu())}Oo()}function Ka(e,t){f.map.grid={kind:e,resolution:t??f.map.grid.resolution};let n={h3:[0,10],mgrs:[0,4]}[e];n&&(f.map.grid.resolution=Math.max(n[0],Math.min(n[1],f.map.grid.resolution)),D("#map-res").min=n[0],D("#map-res").max=n[1]),D("#map-grid").value=e,D("#map-res").value=f.map.grid.resolution,D("#map-res").disabled=e==="none",D("#map-res-label").textContent=e==="h3"?`res ${f.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][f.map.grid.resolution]:"",D("#map-cell").textContent=
"",f.map.view?.setGrid(f.map.grid),f.map.heat&&Uc(),zg()}async function Uc(){if(!f.map.heat||!f.map.view||f.map.grid.kind!=="h3"){f.map.view?.setHeat(null,!1);return}try{let t=(await xe(`/api/explore/geo/grid?kind=h3&res=${f.map.config.streamGeoResolution??f.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!t.available){D("#map-heat-status").textContent=t.reason||"no stream heat",f.map.view.setHeat(null,!1);return}f.map.heatData=t,f.map.view.setHeat({kind:"h3",resolution:t.resolution,counts:t.counts},!0),D("#map-heat-status").textContent=`Flink: ${Object.keys(t.counts).length} cells \xB7 ${t.events} events in the last ${t.windows} \xD7 ${Math.round(t.windowMs/1e3)} s windows (res ${t.resolution})`}catch(e){D("#map-heat-status").textContent="heat: "+e.message}}function tN(){for(let t of document.
querySelectorAll("#view-mode button"))t.onclick=()=>Zr(t.dataset.m,{fit:!f.map.view}).catch(()=>{});D("#map-grid").onchange=t=>{Ka(t.target.value,t.target.value==="h3"?3:t.target.value==="mgrs"?0:void 0),Yt()},D("#map-res").oninput=t=>{Ka(f.map.grid.kind,Number(t.target.value)),Yt()},D("#map-points").onchange=t=>{f.map.points=t.target.checked,f.map.view?.setPoints(f.map.points),Yt(),Gt()},D("#map-cluster").checked=!!f.map.cluster,D("#map-cluster").onchange=t=>{f.map.cluster=t.target.checked,f.map.view?.setClustering(f.map.cluster),Yt(),Gt()},D("#map-links").onchange=t=>{f.map.links=t.target.checked,f.map.dirty=!0,Qt=0,Yt(),Gt()},D("#map-fit").onclick=()=>f.map.view?.fitTo(f.selected.size?[...f.selected].map(t=>P.hasNode(t)&&Go(t,P.getNodeAttribute(t,"item"))).filter(Boolean):eu(),!0),D("#m\
ap-basemap").onchange=async t=>{await Bo(),await f.map.view.setBasemap(t.target.value),f.map.basemap=t.target.value,f.map.dirty=!0,Qt=0,ha(),zg(),Yt()},D("#map-heat").onchange=t=>{f.map.heat=t.target.checked,f.map.heat&&f.map.grid.kind!=="h3"&&Ka("h3",f.map.config?.streamGeoResolution??4),Uc(),Yt(),Gt()};let e=D("#map-ports");e&&(e.onchange=t=>{f.map.ports=t.target.checked,Yt(),Gt()}),setInterval(()=>{f.map.heat&&Uc()},Number(ve.get("heatEvery"))||2e3)}function $o(){let e={};for(let t of ia)t.origin==="external"&&t.kind==="toggle"&&(e[t.id]=!!document.getElementById(t.control)?.checked);return e}function tu(){return{points:f.map.points!==!1,links:f.map.links!==!1,cluster:!!f.map.cluster,heat:!!f.map.heat,ports:!!f.map.ports,grid:{...f.map.grid},basemap:D("#map-basemap")?.value||f.map.basemap||
"auto",projection:f.map.projection==="globe"?"globe":"flat",live:!!f.live,externalEnabled:f.map.externalEnabled!==!1,osint:$o(),osintStatus:f.map.osintStatus}}function nN(){return{streamGeo:!!f.map.config?.streamGeo,portsLoaded:!!f.map.config?.portsDataset}}function Tk(e){if(f.map.links=e.links!==!1,D("#map-links").checked=f.map.links,f.map.points=e.points!==!1,D("#map-points").checked=f.map.points,f.map.view?.setPoints(f.map.points),f.map.heat=!!e.heat,D("#map-heat").checked=f.map.heat,f.map.cluster=!!e.cluster,D("#map-cluster").checked=f.map.cluster,f.map.view?.setClustering(f.map.cluster),f.map.ports=!!e.ports,D("#map-ports")&&(D("#map-ports").checked=f.map.ports),e.osint)for(let[t,n]of Object.entries(e.osint)){let a=Cf.get(t),r=a&&document.getElementById(a.control);r&&(r.checked=!!n)}e.
basemap&&D("#map-basemap")&&(D("#map-basemap").value=e.basemap,f.map.basemap=e.basemap),f.map.projection=e.projection==="globe"?"globe":"flat",Og(),_k()}function Og(){let e=f.map.projection==="globe",t=D("#proj-flat"),n=D("#proj-globe");!t||!n||(t.setAttribute("aria-pressed",e?"false":"true"),n.setAttribute("aria-pressed",e?"true":"false"),t.classList.toggle("on",!e),n.classList.toggle("on",e))}function Yt(){if(f.presenting||!location?.href)return;let e=oS(location.href,tu());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function Gt(){let e=f.map.view?.stats(),t=tu(),n=nN();for(let a of ia){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=eS(a);r.dataset.
search=u.search,r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?f.map.osintStatus?.[a.id]:null,l=Mf(a,t),c=nS(a,{live:t.live,on:l,enabled:f.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?Lf({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):Lf({entry:a,on:l,count:aS(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","p\
ublic-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${tS(a,t,n)} on`)}}function Ek(e){let t=String(e||"").trim().toLowerCase();for(let n of document.querySelectorAll("#layers-panel .layer-row")){if(n.dataset.available==="0"){n.hidden=!0;continue}n.hidden=t?!(n.dataset.search||n.textContent||"").toLowerCase().includes(t):!1}for(let n of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${n.dataset.layerExtra}"]`);n.hidden=!a||a.hidden||a.dataset.available==="0"}for(let n of document.querySelectorAll("#layers-panel .layer-group")){let a=[...n.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");n.hidden=t?!a.some(r=>!r.hidden):!1}}function aN(){Gt();
let e=D("#layers-search");e&&(e.oninput=()=>Ek(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let t=D("#proj-flat"),n=D("#proj-globe");t&&(t.onclick=()=>Nw("flat")),n&&(n.onclick=()=>Nw("globe"));let a=D("#layers-notice-dismiss");if(a&&(a.onclick=()=>{D("#layers-notice").hidden=!0}),n){let l=sS({webgl:f.map.webgl!==!1,projection:f.map.projection});n.disabled=l.disabled,l.disabled&&(n.title=l.title)}for(let l of ia){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{Yt(),_k()})}let r=D("#convergence-toggle"),
i=D("#convergence-res"),o=D("#convergence-graph"),s=()=>{hN().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var Iw=0;async function _k(){let e=++Iw,t=D("#osint-disabled");if(f.map.externalEnabled===!1){t&&(t.hidden=!1),Do();return}let n=$o();for(let a of ia)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!n[a.id]){f.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Iw)return;if(i.freshness==="disabled"||i.error==="disabled"){f.map.externalEnabled=!1,t&&(t.hidden=!1,t.textContent=i.message||V1);return}f.map.osintStatus[a.id]=i,f.map.view&&f.map.view.setOsint(a.id,sc(i.items||[],f.timeCut))}catch(r){f.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}nu(),Gt(),Do()}function Ak(){
let e=$o();for(let t of ia){if(t.origin!=="external"||!e[t.id])continue;let n=f.map.osintStatus?.[t.id];n&&f.map.view&&f.map.view.setOsint(t.id,sc(n.items||[],f.timeCut))}nu(),Do()}function rN(e,t){return(f.map.osintStatus?.[e]?.items||[]).find(n=>n.itemId===t)||null}function nu(){let e=D("#osint-list");if(!e)return;let t=Y1(f.map.osintStatus,{toggled:$o(),timeCut:f.timeCut});if(!t.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,gS(e,{sections:t.sections.map(n=>({...n,items:n.items.map(a=>({...a,full:rN(n.id,a.itemId)||{...a,layerId:n.id}}))})),picked:f.osintPick,onToggle:(n,a)=>{a?f.osintPick.add(n):f.osintPick.delete(n),nu()},onOpen:n=>Ik(n),onExtract:n=>Lk(n),model:{state:Za(),handlers:Wc}})}function Za(){let e=f.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"\
ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:f.models.activeName||e.defaults?.chat||null,exportOptIn:f.models.exportOptIn===!0,settingsOpen:f.models.settingsOpen===!0}}function iN(){let e=Za(),t=e.activeName;for(let n of e.view?.groups||[]){let a=(n.models||[]).find(r=>r.name===t);if(a)return a}return(e.models||[]).find(n=>n.name===t)||null}function ua(){let e=D("#osint-model-strip");e&&cc(e,Za(),Wc);let t=D("#models-panel");t&&D("#models-dialog")?.open&&Nf(t,Za(),Wc),nu()}async function oN(){try{let e=await Io("/api/explore/models","GET",null);f.models.catalog=e,f.models.activeName||(f.models.activeName=e.defaults?.chat||null),ua()}catch{}}function Ck(e){e&&(f.models.settingsOpen=!0);let t=D("#models-dialog"),n=D("#models-panel");n&&Nf(n,Za(),Wc),t?.showModal?.()}
var Wc={onSelect:e=>{sN(e)},onExport:e=>{f.models.exportOptIn=e===!0,ua()},onOpen:()=>Ck(!0),onToggleSettings:()=>{f.models.settingsOpen=!f.models.settingsOpen,ua()},onBackup:e=>{Pw(e,Za().backupModels||[])},onBackupModels:e=>{Pw(Za().backupPolicy||"ask-first",e)},onUseInstalled:e=>{Mk(e)},onConnect:e=>{lN(e)},onTest:e=>{cN(e)}};async function sN(e){if(f.models.exportOptIn=!1,!e){ua();return}if(e.startsWith("installed:")){await Mk(e.slice(10));return}f.models.activeName=e;try{f.models.catalog=await Io("/api/explore/models/default","PUT",{chat:e}),f.models.activeName=f.models.catalog.defaults?.chat||e}catch(t){te(t.message)}ua()}async function Pw(e,t){try{f.models.catalog=await xe("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:t||[]}),ua()}catch(n){te(n.message)}}
async function Mk(e){f.models.exportOptIn=!1;try{f.models.catalog=await xe("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),f.models.activeName=f.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),ua()}catch(t){te(t.message)}}async function lN(e){try{f.models.catalog=await xe("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),f.models.activeName=f.models.catalog.defaults?.chat||f.models.activeName,f.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),ua()}catch(t){te(t.message)}}async function cN(e){try{let t=await xe("/api/explore/models/test",{name:e||f.models.activeName});te(t.message||(t.keyConfigured?"Key detected":"Checked"))}catch(t){te(t.message)}}async function Lk(e){let t=e?.length?e:zf(f.osintPick);
if(!t.length||t.length>10){te("Select 1 to 10 OSINT items");return}let n=iN();if(n?.locality==="remote"&&f.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:t,exportOptIn:n?.locality==="remote"&&f.models.exportOptIn===!0};n?.name&&!String(n.name).startsWith("installed:")&&(a.model=n.name);try{await xe("/api/explore/osint/extract",a),await Rk(),te(`Staged ${t.length} OSINT item${t.length===1?"":"s"} for review`)}catch(r){te(r.message)}}async function Rk(){let e=D("#osint-extract-drawer");if(!e)return;let t=await xe("/api/explore/osint/extracts");e.hidden=!1,pS(e,t,async n=>{try{let a=await xe("/api/explore/osint/extracts/review",n);n.decision==="accept"&&await uN(a),await Rk()}catch(a){te(a.message)}})}async function uN(e){
if(f.sessionId)try{Cg(await xe(`/api/explore/session/${f.sessionId}/resync`,{}))}catch{}f.map.view&&(Qt=0,ha());let t=e?.entities?.length||0;te(t?`Accepted ${t} ${t===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function Gg(){return!!D("#convergence-toggle")?.checked}function dN(){if(!D("#convergence-graph")?.checked||!z?.getNodeState)return[];let e=[];return P.forEachNode((t,n)=>{if(z.getNodeState(t).isHidden)return;let a=Go(t,n.item);if(!a)return;let r=Xc(n.item);e.push({itemId:t,title:Xt(n.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function hN(){Gg()&&!f.map.view&&await Bo(),Do()}function Do(){if(!Gg()){if(!f.map.convergenceDrawn&&!f.map.convergenceCell)return;f.map.convergence={flags:[],ran:!1},f.map.convergenceCell=
null,f.map.convergenceSig=null,f.map.convergenceDrawn&&(f.map.view?.setConvergence([]),f.map.convergenceDrawn=!1),Hc(),Of([]);return}let t=f.map.view;if(!t?.evaluateConvergence)return;let n=$o(),a=f.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(f.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(n))r[l]=a&&c===!0;let o=t.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:dN(),includeGraph:!!D("#convergence-graph")?.checked,resolution:Number(D("#convergence-res")?.value),now:Date.now(),timeCut:f.timeCut,sliderStart:f.timeCut==null?null:Xr}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");f.map.convergence=o,f.map.
convergenceDrawn=!0,Of(o.flags),s!==f.map.convergenceSig&&(f.map.convergenceSig=s,t.setConvergence(o.flags),f.map.convergenceCell&&!o.flags.some(l=>l.cell===f.map.convergenceCell)&&(f.map.convergenceCell=null),Hc(),Bg())}function Hc(){let e=D("#convergence-list"),t=document.querySelector('[data-oncount="convergence"]'),n=Gg(),a=n?f.map.convergence?.flags||[]:[];if(t&&(t.textContent=n?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!n){e.hidden=!0,Dk();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority}\
 \xB7 score ${i.score} \xB7 ${i.cell}`,f.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{f.map.convergenceCell=i.cell,Hc(),Bg()},o.append(s),r.append(o)}e.append(r)}function Dk(){let e=D("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function fN(e){f.map.convergenceCell=e,Hc(),Bg()}function Bg(){let e=D("#convergence-card"),t=(f.map.convergence?.flags||[]).find(i=>i.cell===f.map.convergenceCell);if(!e||!t||!f.map.view?.describeConvergence){t||Dk();return}let n=f.map.view.describeConvergence(t);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${n.cell}`;let r=document.createElement("p");if(r.textContent=`${n.priority} \xB7 score ${n.score}`,e.append(a,r),n.externalLabel){let i=document.createElement("p");i.
className="osint-untrusted",i.textContent=n.externalLabel,e.append(i)}if(n.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.trust,e.append(i)}for(let i of n.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function Ik(e){let t=X1(e,f.selected).card,n=D("#osint-card");if(!n)return;n.hidden=!1,n.replaceChildren();let a=document.createElement("strong");a.textContent=t.title;let r=document.createElement("p");r.textContent=
[t.provider,t.time,t.license,t.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=t.label,n.append(a,r,i),t.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=t.locationLabel,n.append(s)}if(t.link){let s=document.createElement("a");s.href=t.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=t.link,n.append(s)}let o=D("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>Lk([{layerId:e.layerId,itemId:e.itemId}]))}async function Nw(e){e==="globe"&&f.map.webgl===!1||(f.map.projection=e==="globe"?"globe":"flat",Og(),f.map.view&&f.map.view.setProjectionMode(f.map.projection),Yt())}async function Pk(){if(!f.map.urlPending)return;f.map.urlPending=
!1;let e=Rf(ve);if(!e.hasLayers&&e.proj==null)return;let t=[],n=Df({saved:tu(),url:e,webgl:f.map.webgl!==!1,warnings:t});ve.get("res")!=null&&n.grid.kind!=="none"&&Number.isFinite(Number(ve.get("res")))&&(n.grid.resolution=Number(ve.get("res"))),f.map.layerWarnings=t;let a=D("#map-basemap")?.value;Tk(n),Ka(n.grid.kind,n.grid.resolution),f.map.view&&(n.basemap&&n.basemap!==a&&(await f.map.view.setBasemap(n.basemap),f.map.basemap=f.map.view.basemap),f.map.view.setProjectionMode(n.projection),f.map.dirty=!0,Qt=0,ha()),Gt()}async function gN(){if(f.map.webgl=lS(),tN(),aN(),cS().catch(()=>{}),f.map.config=await xe("/api/explore/geo/config").catch(()=>null),f.map.config?.streamGeo&&(D("#map-heat-row").hidden=!1,D("#map-heat-row").dataset.available="1"),f.map.config?.portsDataset){let t=D("#map-p\
orts-row");t&&(t.hidden=!1,t.dataset.available="1")}let e=Rf(ve);if(f.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let t=ve.get("grid");t&&["h3","mgrs","none"].includes(t)?f.map.grid={kind:t,resolution:Number(ve.get("res")??(t==="mgrs"?0:3))}:f.map.config?.defaultGrid&&f.map.mode!=="graph"&&(f.map.grid={...f.map.config.defaultGrid})}Ka(f.map.grid.kind,f.map.grid.resolution),ve.get("view")||await Pk(),f.map.mode!=="graph"?await Zr(f.map.mode,{fit:!0}):document.body.dataset.mode="graph",Gt(),Ek(D("#layers-search")?.value||"")}window.__explore.setMapMode=Zr;window.__explore.setGrid=Ka;window.__explore.ensureMap=Bo;window.__explore.mapSync=()=>{Qt=0,ha()};Object.defineProperty(window.__explore,"mapView",{get:()=>f.map.view});(async function(){let t=xe("/api/explore/core/config").catch(
()=>null);await Fw(),await new Promise(r=>requestAnimationFrame(r)),D("#theme").textContent=f.theme==="dark"?"\u2600 Light":"\u263E Dark",f.rnd.pref=dw(localStorage,ve.get("renderer")),await Bw(f.rnd.pref),Vc(),RP(),YI(),HP(),qc(),LP(),Cx(kg()),qx(Kr()),Mx(rk()),Nx(Co());let n=await t;qf({config:n,S:f,graph:P,store:Ja,api:xe,toast:te,setStatus:Ya,addItems:Yr,applyVisibility:Me,applyHighlight:tt,restyleNode:bt,restyleEdge:Jr,restyleAll:Bt,select:ut,clearSelection:Xa,selectAllVisible:Hw,pin:_o,fitCamera:Nn,focusNode:Nc,runLayout:We,captureState:Qc,refreshViews:()=>da(),renderer:()=>z,scheduleLabelPlan:rt,label:r=>Xt(P.getNodeAttribute(r,"item")),renderCommunityList:()=>Hi(vt()),groupSelection:()=>Cr(vt()),collapseCommunity:r=>Mr(vt(),r),expandSelectedSupernodes:()=>Dl(vt())}),GS({config:n,S:f,
graph:P,api:xe,toast:te,setStatus:Ya,applyVisibility:Me,addItems:Yr,animateTo:Kw,renderer:()=>z,core:mc}),window.__explore.scale=vc;let a=ve.get("scope")||n?.scope||"auto";if(f.core.scope=a==="focus"||a==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=f.core.scope,await oP(),f.core.scope==="focus"){let r=ve.get("seeds")?.split(",").filter(Boolean)||[];r.length?await yt(r,{hops:Number(ve.get("hops")||1),maxNodes:Number(ve.get("max")||D("#expand-limit").value||500),quiet:!0}):te(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),ho()}(f.scale.mode==="on"||f.scale.mode==="auto"&&(f.core.scope==="focus"||P.order>f.scale.autoAbove))&&await mo(),Hr(),f.scale.bundle.on&&Sc(!0),YP().
catch(r=>console.warn("processor overlay",r)),JP().catch(r=>console.warn("entity resolution",r));for(let r of["nodeAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])P.on(r,rt);requestAnimationFrame(ik),requestAnimationFrame(()=>requestAnimationFrame(()=>{f.metrics.firstFrameAt=performance.now()})),f.metrics.readyAt=performance.now(),document.body.dataset.ready="1",Qi(Co()).catch(()=>{}),Tg(),requestAnimationFrame(()=>{vS({$:D,toast:te,ensureMap:Bo,setMapMode:Zr,mapView:()=>f.map.view,send:Io});let r=()=>Ck(!1),i=D("#models-brain");i&&(i.onclick=r);let o=D("#models-layers");o&&(o.onclick=r);let s=D("#models-close");s&&(s.onclick=()=>D("#models-dialog")?.close?.()),oN()}),await gN().catch(r=>console.warn("map",r)),document.body.dataset.
mapInit="1",await XP(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
