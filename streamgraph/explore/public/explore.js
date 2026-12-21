var px=Object.create;var hl=Object.defineProperty;var mx=Object.getOwnPropertyDescriptor;var yx=Object.getOwnPropertyNames;var vx=Object.getPrototypeOf,bx=Object.prototype.hasOwnProperty;var ge=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},xx=(e,t)=>{for(var n in t)hl(e,n,{get:t[n],enumerable:!0})},Sx=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of yx(t))!bx.call(e,r)&&r!==n&&hl(e,r,{get:()=>t[r],enumerable:!(a=mx(t,r))||a.enumerable});return e};var Pe=(e,t,n)=>(n=e!=null?px(vx(e)):{},Sx(t||!e||!e.__esModule?hl(n,"default",{value:e,enumerable:!0}):n,e));var un=ge((jC,fl)=>{"use strict";var ha=typeof Reflect=="object"?Reflect:null,oh=ha&&typeof ha.apply=="function"?ha.apply:function(t,n,a){return Function.prototype.apply.call(t,n,a)},Ii;ha&&typeof ha.ownKeys=="function"?Ii=ha.ownKeys:Object.getOwnPropertySymbols?Ii=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:Ii=function(t){return Object.getOwnPropertyNames(t)};function kx(e){console&&console.warn&&console.warn(e)}var lh=Number.isNaN||function(t){return t!==t};function Se(){Se.init.call(this)}fl.exports=Se;fl.exports.once=_x;Se.EventEmitter=Se;Se.prototype._events=void 0;Se.prototype._eventsCount=0;Se.prototype._maxListeners=void 0;var sh=10;function Pi(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Funct\
ion. Received type '+typeof e)}Object.defineProperty(Se,"defaultMaxListeners",{enumerable:!0,get:function(){return sh},set:function(e){if(typeof e!="number"||e<0||lh(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");sh=e}});Se.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};Se.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||lh(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function ch(e){return e._maxListeners===void 0?Se.defaultMaxListeners:e._maxListeners}
Se.prototype.getMaxListeners=function(){return ch(this)};Se.prototype.emit=function(t){for(var n=[],a=1;a<arguments.length;a++)n.push(arguments[a]);var r=t==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(n.length>0&&(o=n[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[t];if(l===void 0)return!1;if(typeof l=="function")oh(l,this,n);else for(var c=l.length,u=gh(l,c),a=0;a<c;++a)oh(u[a],this,n);return!0};function uh(e,t,n,a){var r,i,o;if(Pi(n),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",t,n.listener?n.listener:n),i=e._events),o=i[t]),o===void 0)o=i[t]=n,++e._eventsCount;else if(typeof o=="function"?
o=i[t]=a?[n,o]:[o,n]:a?o.unshift(n):o.push(n),r=ch(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=o.length,kx(s)}return e}Se.prototype.addListener=function(t,n){return uh(this,t,n,!1)};Se.prototype.on=Se.prototype.addListener;Se.prototype.prependListener=function(t,n){return uh(this,t,n,!0)};function wx(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function dh(e,t,n){var a={fired:!1,wrapFn:void 0,target:e,type:t,listener:n},r=wx.bind(a);return r.
listener=n,a.wrapFn=r,r}Se.prototype.once=function(t,n){return Pi(n),this.on(t,dh(this,t,n)),this};Se.prototype.prependOnceListener=function(t,n){return Pi(n),this.prependListener(t,dh(this,t,n)),this};Se.prototype.removeListener=function(t,n){var a,r,i,o,s;if(Pi(n),r=this._events,r===void 0)return this;if(a=r[t],a===void 0)return this;if(a===n||a.listener===n)--this._eventsCount===0?this._events=Object.create(null):(delete r[t],r.removeListener&&this.emit("removeListener",t,a.listener||n));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===n||a[o].listener===n){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():Tx(a,i),a.length===1&&(r[t]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",t,s||n)}return this};Se.prototype.off=Se.prototype.removeListener;
Se.prototype.removeAllListeners=function(t){var n,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[t]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(n=a[t],typeof n=="function")this.removeListener(t,n);else if(n!==void 0)for(r=n.length-1;r>=0;r--)this.removeListener(t,n[r]);return this};function hh(e,t,n){var a=e._events;if(a===void 0)return[];var r=a[t];return r===void 0?[]:typeof r=="function"?n?[r.listener||
r]:[r]:n?Ex(r):gh(r,r.length)}Se.prototype.listeners=function(t){return hh(this,t,!0)};Se.prototype.rawListeners=function(t){return hh(this,t,!1)};Se.listenerCount=function(e,t){return typeof e.listenerCount=="function"?e.listenerCount(t):fh.call(e,t)};Se.prototype.listenerCount=fh;function fh(e){var t=this._events;if(t!==void 0){var n=t[e];if(typeof n=="function")return 1;if(n!==void 0)return n.length}return 0}Se.prototype.eventNames=function(){return this._eventsCount>0?Ii(this._events):[]};function gh(e,t){for(var n=new Array(t),a=0;a<t;++a)n[a]=e[a];return n}function Tx(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function Ex(e){for(var t=new Array(e.length),n=0;n<t.length;++n)t[n]=e[n].listener||e[n];return t}function _x(e,t){return new Promise(function(n,a){function r(o){e.removeListener(
t,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),n([].slice.call(arguments))}ph(e,t,i,{once:!0}),t!=="error"&&Ax(e,r,{once:!0})})}function Ax(e,t,n){typeof e.on=="function"&&ph(e,"error",t,n)}function ph(e,t,n,a){if(typeof e.on=="function")a.once?e.once(t,n):e.on(t,n);else if(typeof e.addEventListener=="function")e.addEventListener(t,function r(i){a.once&&e.removeEventListener(t,r),n(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var At=ge((rR,ef)=>{ef.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var Or=ge(Uo=>{function TT(e){return typeof e!="number"||isNaN(e)?1:e}function ET(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},n.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},n.fromEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i),n}function Sp(e,t){var n={},a=function(o){return typeof o>"u"?t:o};typeof t=="function"&&(a=t);var r=function(o){return a(o[e])},i=function(){
return a(void 0)};return typeof e=="string"?(n.fromAttributes=r,n.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},n.fromEntry=function(o,s){return r(s)},n.fromPartialEntry=n.fromEntry,n.fromMinimalEntry=n.fromEntry):typeof e=="function"?(n.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},n.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},n.fromEntry=function(o,s,l,c,u,d,h){return a(e(o,s,l,c,u,d,h))},n.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},n.fromMinimalEntry=function(o,s){return a(e(o,s))}):(n.fromAttributes=i,n.fromGraph=i,n.fromEntry=i,n.fromMinimalEntry=i),n}Uo.createNodeValueGetter=
ET;Uo.createEdgeValueGetter=Sp;Uo.createEdgeWeightGetter=function(e){return Sp(e,TT)}});var _p=ge((xL,Ep)=>{var Ne=0,_e=1,pe=2,me=3,tn=4,nn=5,ve=6,kp=7,jo=8,wp=9,_T=0,AT=1,CT=2,Ge=0,vt=1,qe=2,Kn=3,bn=4,Ce=5,Je=6,zt=7,Ot=8,Tp=3,Rt=10,RT=3,He=9,Ec=10;Ep.exports=function(t,n,a){var r,i,o,s,l,c,u,d,h,p,g=n.length,y=a.length,m=t.adjustSizes,v=t.barnesHutTheta*t.barnesHutTheta,b,x,k,S,w,E,_,T=[];for(o=0;o<g;o+=Rt)n[o+tn]=n[o+pe],n[o+nn]=n[o+me],n[o+pe]=0,n[o+me]=0;if(t.outboundAttractionDistribution){for(b=0,o=0;o<g;o+=Rt)b+=n[o+ve];b/=g/Rt}if(t.barnesHutOptimize){var C=1/0,I=-1/0,A=1/0,M=-1/0,L,P,B;for(o=0;o<g;o+=Rt)C=Math.min(C,n[o+Ne]),I=Math.max(I,n[o+Ne]),A=Math.min(A,n[o+_e]),M=Math.max(M,n[o+_e]);var F=I-C,z=M-A;for(F>z?(A-=(F-z)/2,M=A+F):(C-=(z-F)/2,I=C+z),T[0+Ge]=-1,T[0+vt]=(C+I)/2,T[0+qe]=(A+M)/2,T[0+Kn]=Math.max(I-C,M-A),T[0+bn]=-1,T[0+Ce]=-1,T[0+Je]=0,T[0+zt]=0,T[0+Ot]=
0,r=1,o=0;o<g;o+=Rt)for(i=0,B=Tp;;)if(T[i+Ce]>=0){n[o+Ne]<T[i+vt]?n[o+_e]<T[i+qe]?L=T[i+Ce]:L=T[i+Ce]+He:n[o+_e]<T[i+qe]?L=T[i+Ce]+He*2:L=T[i+Ce]+He*3,T[i+zt]=(T[i+zt]*T[i+Je]+n[o+Ne]*n[o+ve])/(T[i+Je]+n[o+ve]),T[i+Ot]=(T[i+Ot]*T[i+Je]+n[o+_e]*n[o+ve])/(T[i+Je]+n[o+ve]),T[i+Je]+=n[o+ve],i=L;continue}else if(T[i+Ge]<0){T[i+Ge]=o;break}else{if(T[i+Ce]=r*He,d=T[i+Kn]/2,h=T[i+Ce],T[h+Ge]=-1,T[h+vt]=T[i+vt]-d,T[h+qe]=T[i+qe]-d,T[h+Kn]=d,T[h+bn]=h+He,T[h+Ce]=-1,T[h+Je]=0,T[h+zt]=0,T[h+Ot]=0,h+=He,T[h+Ge]=-1,T[h+vt]=T[i+vt]-d,T[h+qe]=T[i+qe]+d,T[h+Kn]=d,T[h+bn]=h+He,T[h+Ce]=-1,T[h+Je]=0,T[h+zt]=0,T[h+Ot]=0,h+=He,T[h+Ge]=-1,T[h+vt]=T[i+vt]+d,T[h+qe]=T[i+qe]-d,T[h+Kn]=d,T[h+bn]=h+He,T[h+Ce]=-1,T[h+Je]=0,T[h+zt]=0,T[h+Ot]=0,h+=He,T[h+Ge]=-1,T[h+vt]=T[i+vt]+d,T[h+qe]=T[i+qe]+d,T[h+Kn]=d,T[h+bn]=T[i+bn],
T[h+Ce]=-1,T[h+Je]=0,T[h+zt]=0,T[h+Ot]=0,r+=4,n[T[i+Ge]+Ne]<T[i+vt]?n[T[i+Ge]+_e]<T[i+qe]?L=T[i+Ce]:L=T[i+Ce]+He:n[T[i+Ge]+_e]<T[i+qe]?L=T[i+Ce]+He*2:L=T[i+Ce]+He*3,T[i+Je]=n[T[i+Ge]+ve],T[i+zt]=n[T[i+Ge]+Ne],T[i+Ot]=n[T[i+Ge]+_e],T[L+Ge]=T[i+Ge],T[i+Ge]=-1,n[o+Ne]<T[i+vt]?n[o+_e]<T[i+qe]?P=T[i+Ce]:P=T[i+Ce]+He:n[o+_e]<T[i+qe]?P=T[i+Ce]+He*2:P=T[i+Ce]+He*3,L===P)if(B--){i=L;continue}else{B=Tp;break}T[P+Ge]=o;break}}if(t.barnesHutOptimize)for(x=t.scalingRatio,o=0;o<g;o+=Rt)for(i=0;;)if(T[i+Ce]>=0)if(E=Math.pow(n[o+Ne]-T[i+zt],2)+Math.pow(n[o+_e]-T[i+Ot],2),p=T[i+Kn],4*p*p/E<v){if(k=n[o+Ne]-T[i+zt],S=n[o+_e]-T[i+Ot],m===!0?E>0?(_=x*n[o+ve]*T[i+Je]/E,n[o+pe]+=k*_,n[o+me]+=S*_):E<0&&(_=-x*n[o+ve]*T[i+Je]/Math.sqrt(E),n[o+pe]+=k*_,n[o+me]+=S*_):E>0&&(_=x*n[o+ve]*T[i+Je]/E,n[o+pe]+=k*_,n[o+me]+=
S*_),i=T[i+bn],i<0)break;continue}else{i=T[i+Ce];continue}else{if(c=T[i+Ge],c>=0&&c!==o&&(k=n[o+Ne]-n[c+Ne],S=n[o+_e]-n[c+_e],E=k*k+S*S,m===!0?E>0?(_=x*n[o+ve]*n[c+ve]/E,n[o+pe]+=k*_,n[o+me]+=S*_):E<0&&(_=-x*n[o+ve]*n[c+ve]/Math.sqrt(E),n[o+pe]+=k*_,n[o+me]+=S*_):E>0&&(_=x*n[o+ve]*n[c+ve]/E,n[o+pe]+=k*_,n[o+me]+=S*_)),i=T[i+bn],i<0)break;continue}else for(x=t.scalingRatio,s=0;s<g;s+=Rt)for(l=0;l<s;l+=Rt)k=n[s+Ne]-n[l+Ne],S=n[s+_e]-n[l+_e],m===!0?(E=Math.sqrt(k*k+S*S)-n[s+jo]-n[l+jo],E>0?(_=x*n[s+ve]*n[l+ve]/E/E,n[s+pe]+=k*_,n[s+me]+=S*_,n[l+pe]-=k*_,n[l+me]-=S*_):E<0&&(_=100*x*n[s+ve]*n[l+ve],n[s+pe]+=k*_,n[s+me]+=S*_,n[l+pe]-=k*_,n[l+me]-=S*_)):(E=Math.sqrt(k*k+S*S),E>0&&(_=x*n[s+ve]*n[l+ve]/E/E,n[s+pe]+=k*_,n[s+me]+=S*_,n[l+pe]-=k*_,n[l+me]-=S*_));for(h=t.gravity/t.scalingRatio,x=t.scalingRatio,
o=0;o<g;o+=Rt)_=0,k=n[o+Ne],S=n[o+_e],E=Math.sqrt(Math.pow(k,2)+Math.pow(S,2)),t.strongGravityMode?E>0&&(_=x*n[o+ve]*h):E>0&&(_=x*n[o+ve]*h/E),n[o+pe]-=k*_,n[o+me]-=S*_;for(x=1*(t.outboundAttractionDistribution?b:1),u=0;u<y;u+=RT)s=a[u+_T],l=a[u+AT],d=a[u+CT],w=Math.pow(d,t.edgeWeightInfluence),k=n[s+Ne]-n[l+Ne],S=n[s+_e]-n[l+_e],m===!0?(E=Math.sqrt(k*k+S*S)-n[s+jo]-n[l+jo],t.linLogMode?t.outboundAttractionDistribution?E>0&&(_=-x*w*Math.log(1+E)/E/n[s+ve]):E>0&&(_=-x*w*Math.log(1+E)/E):t.outboundAttractionDistribution?E>0&&(_=-x*w/n[s+ve]):E>0&&(_=-x*w)):(E=Math.sqrt(Math.pow(k,2)+Math.pow(S,2)),t.linLogMode?t.outboundAttractionDistribution?E>0&&(_=-x*w*Math.log(1+E)/E/n[s+ve]):E>0&&(_=-x*w*Math.log(1+E)/E):t.outboundAttractionDistribution?(E=1,_=-x*w/n[s+ve]):(E=1,_=-x*w)),E>0&&(n[s+pe]+=
k*_,n[s+me]+=S*_,n[l+pe]-=k*_,n[l+me]-=S*_);var O,W,X,q,ae,Q;if(m===!0)for(o=0;o<g;o+=Rt)n[o+wp]!==1&&(O=Math.sqrt(Math.pow(n[o+pe],2)+Math.pow(n[o+me],2)),O>Ec&&(n[o+pe]=n[o+pe]*Ec/O,n[o+me]=n[o+me]*Ec/O),W=n[o+ve]*Math.sqrt((n[o+tn]-n[o+pe])*(n[o+tn]-n[o+pe])+(n[o+nn]-n[o+me])*(n[o+nn]-n[o+me])),X=Math.sqrt((n[o+tn]+n[o+pe])*(n[o+tn]+n[o+pe])+(n[o+nn]+n[o+me])*(n[o+nn]+n[o+me]))/2,q=.1*Math.log(1+X)/(1+Math.sqrt(W)),ae=n[o+Ne]+n[o+pe]*(q/t.slowDown),n[o+Ne]=ae,Q=n[o+_e]+n[o+me]*(q/t.slowDown),n[o+_e]=Q);else for(o=0;o<g;o+=Rt)n[o+wp]!==1&&(W=n[o+ve]*Math.sqrt((n[o+tn]-n[o+pe])*(n[o+tn]-n[o+pe])+(n[o+nn]-n[o+me])*(n[o+nn]-n[o+me])),X=Math.sqrt((n[o+tn]+n[o+pe])*(n[o+tn]+n[o+pe])+(n[o+nn]+n[o+me])*(n[o+nn]+n[o+me]))/2,q=n[o+kp]*Math.log(1+X)/(1+Math.sqrt(W)),n[o+kp]=Math.min(1,Math.sqrt(q*
(Math.pow(n[o+pe],2)+Math.pow(n[o+me],2))/(1+Math.sqrt(W)))),ae=n[o+Ne]+n[o+pe]*(q/t.slowDown),n[o+Ne]=ae,Q=n[o+_e]+n[o+me]*(q/t.slowDown),n[o+_e]=Q);return{}}});var Cp=ge(xn=>{var Gr=10,Ap=3;xn.assign=function(e){e=e||{};var t=Array.prototype.slice.call(arguments).slice(1),n,a,r;for(n=0,r=t.length;n<r;n++)if(t[n])for(a in t[n])e[a]=t[n][a];return e};xn.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&
e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};xn.graphToByteArrays=function(e,t){var n=e.order,a=e.size,r={},i,o=new Float32Array(
n*Gr),s=new Float32Array(a*Ap);return i=0,e.forEachNode(function(l,c){r[l]=i,o[i]=c.x,o[i+1]=c.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=c.size||1,o[i+9]=c.fixed?1:0,i+=Gr}),i=0,e.forEachEdge(function(l,c,u,d,h,p,g){var y=r[u],m=r[d],v=t(l,c,u,d,h,p,g);o[y+6]+=v,o[m+6]+=v,s[i]=y,s[i+1]=m,s[i+2]=v,i+=Ap}),{nodes:o,edges:s}};xn.assignLayoutChanges=function(e,t,n){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=t[a],i.y=t[a+1],a+=Gr,n?n(r,i):i})};xn.readGraphPositions=function(e,t){var n=0;e.forEachNode(function(a,r){t[n]=r.x,t[n+1]=r.y,n+=Gr})};xn.collectLayoutChanges=function(e,t,n){for(var a=e.nodes(),r={},i=0,o=0,s=t.length;i<s;i+=Gr){if(n){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=t[i],l.y=t[i+1],l=n(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]=
{x:t[i],y:t[i+1]};o++}return r};xn.createWorker=function(t){var n=window.URL||window.webkitURL,a=t.toString(),r=n.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return n.revokeObjectURL(r),i}});var Lp=ge((kL,Rp)=>{Rp.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var Ac=ge((wL,Dp)=>{var LT=At(),MT=Or().createEdgeWeightGetter,DT=_p(),Br=Cp(),IT=Lp();function Mp(e,t,n){if(!LT(t))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof n=="number"&&(n={iterations:n});var a=n.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=MT("getEdgeWeight"in n?n.getEdgeWeight:"weight").fromEntry,i=typeof n.outputReducer=="function"?n.outputReducer:null,o=Br.assign({},IT,n.settings),s=Br.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Br.graphToByteArrays(t,r),c;for(c=0;c<a;c++)DT(o,l.nodes,l.edges);
if(e){Br.assignLayoutChanges(t,l.nodes,i);return}return Br.collectLayoutChanges(t,l.nodes)}function PT(e){var t=typeof e=="number"?e:e.order;return{barnesHutOptimize:t>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(t)}}var _c=Mp.bind(null,!1);_c.assign=Mp.bind(null,!0);_c.inferSettings=PT;Dp.exports=_c});var Ho=ge((TL,Pp)=>{function NT(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function Ip(e,t){e=e||{};var n={};for(var a in t){var r=e[a],i=t[a];if(!NT(i)){n[a]=Ip(r,i);continue}r===void 0?n[a]=i:n[a]=r}return n}Pp.exports=Ip});var Fp=ge((EL,Np)=>{var FT=At();Np.exports=function(t){if(!FT(t))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var n=t.type;return n!=="mixed"?n:t.directedSize===0&&t.undirectedSize===0||t.directedSize>0&&t.undirectedSize>0?"mixed":t.directedSize>0?"directed":"undirected"}});var Vo=ge((_L,zp)=>{function Gt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Gt.prototype[Symbol.iterator]=function(){return this});Gt.of=function(){var e=arguments,t=e.length,n=0;return new Gt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Gt.empty=function(){var e=new Gt(function(){return{done:!0}});return e};Gt.fromSequence=function(e){var t=0,n=e.length;return new Gt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Gt.is=function(e){return e instanceof Gt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};zp.exports=Gt});var Pa=ge(Bt=>{var zT=Math.pow(2,8)-1,OT=Math.pow(2,16)-1,GT=Math.pow(2,32)-1,BT=Math.pow(2,7)-1,$T=Math.pow(2,15)-1,WT=Math.pow(2,31)-1;Bt.getPointerArray=function(e){var t=e-1;if(t<=zT)return Uint8Array;if(t<=OT)return Uint16Array;if(t<=GT)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};Bt.getSignedPointerArray=function(e){var t=e-1;return t<=BT?Int8Array:t<=$T?Int16Array:t<=WT?Int32Array:Float64Array};Bt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var UT={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};Bt.getMinimalRepresentation=
function(e,t){var n=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=t?t(e[s]):e[s],i=Bt.getNumberType(o),r=UT[i.name],r>a&&(a=r,n=i);return n};Bt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};Bt.concat=function(){var e=0,t,n,a;for(t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;var r=new arguments[0].constructor(e);for(t=0,n=0;t<a;t++)r.set(arguments[t],n),n+=arguments[t].length;return r};Bt.indices=function(e){for(var t=Bt.getPointerArray(e),n=new t(e),a=0;a<e;a++)n[a]=a;return n}});var Gp=ge((CL,Op)=>{var Cc=Vo(),jT=Pa().getPointerArray;function Ve(e,t){arguments.length<2&&(t=e,e=Array);var n=jT(t);this.size=0,this.length=t,this.dense=new n(t),this.sparse=new n(t),this.vals=new e(t)}Ve.prototype.clear=function(){this.size=0};Ve.prototype.has=function(e){var t=this.sparse[e];return t<this.size&&this.dense[t]===e};Ve.prototype.get=function(e){var t=this.sparse[e];if(t<this.size&&this.dense[t]===e)return this.vals[t]};Ve.prototype.set=function(e,t){var n=this.sparse[e];return n<this.size&&this.dense[n]===e?(this.vals[n]=t,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=t,this.size++,this)};Ve.prototype.delete=function(e){var t=this.sparse[e];return t>=this.size||this.dense[t]!==e?!1:(t=this.dense[this.size-1],this.dense[this.sparse[e]]=t,this.
sparse[t]=this.sparse[e],this.size--,!0)};Ve.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=0;n<this.size;n++)e.call(t,this.vals[n],this.dense[n])};Ve.prototype.keys=function(){var e=this.size,t=this.dense,n=0;return new Cc(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Ve.prototype.values=function(){var e=this.size,t=this.vals,n=0;return new Cc(function(){if(n<e){var a=t[n];return n++,{value:a}}return{done:!0}})};Ve.prototype.entries=function(){var e=this.size,t=this.dense,n=this.vals,a=0;return new Cc(function(){if(a<e){var r=[t[a],n[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(Ve.prototype[Symbol.iterator]=Ve.prototype.entries);Ve.prototype.inspect=function(){for(var e=new Map,t=0;t<this.size;t++)e.set(this.dense[t],this.vals[t]);
return Object.defineProperty(e,"constructor",{value:Ve,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Ve.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ve.prototype.inspect);Op.exports=Ve});var $p=ge((RL,Bp)=>{var HT=Vo(),VT=Pa().getPointerArray;function ot(e){var t=VT(e);this.start=0,this.size=0,this.capacity=e,this.dense=new t(e),this.sparse=new t(e)}ot.prototype.clear=function(){this.start=0,this.size=0};ot.prototype.has=function(e){if(this.size===0)return!1;var t=this.sparse[e],n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;return n&&this.dense[t]===e};ot.prototype.enqueue=function(e){var t=this.sparse[e];if(this.size!==0){var n=t<this.capacity&&t>=this.start&&t<this.start+this.size||t<(this.start+this.size)%this.capacity;if(n&&this.dense[t]===e)return this}return t=(this.start+this.size)%this.capacity,this.dense[t]=e,this.sparse[e]=t,this.size++,this};ot.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.
size--,this.start++,this.start===this.capacity&&(this.start=0);var t=this.dense[e];return this.sparse[t]=this.capacity,t}};ot.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(t,this.dense[r],i,this),r++,i++,r===n&&(r=0)};ot.prototype.values=function(){var e=this.dense,t=this.capacity,n=this.size,a=this.start,r=0;return new HT(function(){if(r>=n)return{done:!0};var i=e[a];return a++,r++,a===t&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(ot.prototype[Symbol.iterator]=ot.prototype.values);ot.prototype.inspect=function(){var e=[];return this.forEach(function(t){e.push(t)}),Object.defineProperty(e,"constructor",{value:ot,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(ot.prototype[Symbol.for("nodejs.u\
til.inspect.custom")]=ot.prototype.inspect);Bp.exports=ot});var Hp=ge((LL,jp)=>{function Wp(e){return function(t){return typeof t!="number"&&(t=t.length),Math.floor(e()*t)}}var Up=Wp(Math.random);Up.createRandomIndex=Wp;jp.exports=Up});var Yp=ge(Rc=>{var Sn=Pa(),Vp=Ho(),qp=Or().createEdgeWeightGetter,Kp=Symbol.for("nodejs.util.inspect.custom"),Xp={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Re(e,t){t=Vp(t,Xp);var n=t.resolution,a=qp(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Sn.getPointerArray(r),o=Sn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Sn.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);
var l={},c,u=0,d=0,h=this;e.forEachNode(function(p){h.nodes[u]=p,l[p]=u,d+=e.undirectedDegreeWithoutSelfLoops(p),h.starts[u]=d,h.belongings[u]=u,h.counts[u]=1,u++}),e.forEachEdge(function(p,g,y,m,v,b,x){if(c=a(p,g,y,m,v,b,x),y=l[y],m=l[m],h.M+=c,y===m)h.totalWeights[y]+=c*2,h.loops[y]=c*2;else{h.totalWeights[y]+=c,h.totalWeights[m]+=c;var k=--h.starts[y],S=--h.starts[m];h.neighborhood[k]=m,h.neighborhood[S]=y,h.weights[k]=c,h.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Re.prototype.isolate=function(e,t){var n=this.belongings[e];if(this.counts[n]===1)return n;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[n]-=t+r,this.totalWeights[a]+=t+r,this.belongings[e]=a,this.counts[n]--,
this.counts[a]++,a};Re.prototype.move=function(e,t,n){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=t+r,this.totalWeights[n]+=t+r,this.belongings[e]=n;var i=this.counts[a]--===1;this.counts[n]++,i&&(this.unused[this.U++]=a)};Re.prototype.computeNodeDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Re.prototype.expensiveIsolate=function(e){var t=this.computeNodeDegree(e);return this.isolate(e,t)};Re.prototype.expensiveMove=function(e,t){var n=this.computeNodeDegree(e);this.move(e,n,t)};Re.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,h,p;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},
a++),this.belongings[i]=t[u];var g,y;if(this.keepDendrogram){for(g=this.dendrogram[this.level],y=new(Sn.getPointerArray(a))(n),i=0;i<n;i++)y[i]=this.belongings[g[i]];this.dendrogram.push(y)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],h=e[u],p=h.adj,h.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){h.internalWeights+=this.weights[o];continue}d in p||(p[d]=0),p[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){h=e[u],p=h.adj,u=+u,this.totalWeights[u]=h.totalWeights,this.loops[u]=h.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in p)this.neighborhood[c]=+d,this.weights[c]=p[d],r++,c++}return this.starts[a]=r,
this.E=r,this.U=0,this.level++,t};Re.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.starts[n+1];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-Math.pow(this.totalWeights[n]/o,2)*this.resolution;return i};Re.prototype.delta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-i*t*this.resolution/(2*r*r)};Re.prototype.deltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n/r-(i-t)*t*this.resolution/(2*r*r)};Re.prototype.fastDelta=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*i*this.resolution/
(2*r)};Re.prototype.fastDeltaWithOwnCommunity=function(e,t,n,a){var r=this.M,i=this.totalWeights[a];return t+=this.loops[e],n-t*(i-t)*this.resolution/(2*r)};Re.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Re.prototype.project=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Re.prototype.collect=function(e){arguments.length<1&&(e=this.level);var t={},n=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)t[this.nodes[a]]=n[a];return t};Re.prototype.assign=function(e,t){arguments.length<2&&(t=this.level);var n=this.keepDendrogram?this.dendrogram[t]:this.mapping,a,r;for(a=0,r=n.length;a<r;a++)this.graph.
setNodeAttribute(this.nodes[a],e,n[a])};Re.prototype[Kp]=function(){var e={};Object.defineProperty(e,"constructor",{value:Re,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","loops","belongings","totalWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function Fe(e,t){t=Vp(t,Xp);var n=t.resolution,a=qp(t.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Sn.getPointerArray(r),o=Sn.getPointerArray(e.order+1),s=t.getEdgeWeight?Float64Array:Sn.getPointerArray(
e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=n,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=t.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,h=this;e.forEachNode(function(p){h.nodes[u]=p,l[p]=u,d+=e.outDegreeWithoutSelfLoops(p),h.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(p),h.offsets[u]=d,h.belongings[u]=u,h.counts[u]=1,u++}),e.forEachEdge(function(p,g,y,m,v,b,x){if(c=a(p,g,y,m,v,b,x),y=l[y],m=l[m],h.M+=c,y===m)h.loops[y]+=c,h.totalInWeights[y]+=c,
h.totalOutWeights[y]+=c;else{h.totalOutWeights[y]+=c,h.totalInWeights[m]+=c;var k=--h.starts[y],S=--h.offsets[m];h.neighborhood[k]=m,h.neighborhood[S]=y,h.weights[k]=c,h.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Fe.prototype.bounds=Re.prototype.bounds;Fe.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};Fe.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};Fe.prototype.project=Re.prototype.project;Fe.prototype.projectIn=function(){var e=this,t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};Fe.prototype.projectOut=function(){var e=this,
t={};return e.nodes.slice(0,this.C).forEach(function(n,a){t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),t};Fe.prototype.isolate=function(e,t,n){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=t+i,this.totalInWeights[r]+=t+i,this.totalOutWeights[a]-=n+i,this.totalOutWeights[r]+=n+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};Fe.prototype.move=function(e,t,n,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=t+i,this.totalInWeights[a]+=t+i,this.totalOutWeights[r]-=n+i,this.totalOutWeights[a]+=n+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};Fe.prototype.computeNodeInDegree=function(e){
var t,n,a,r=0;for(t=this.offsets[e],n=this.starts[e+1];t<n;t++)a=this.weights[t],r+=a;return r};Fe.prototype.computeNodeOutDegree=function(e){var t,n,a,r=0;for(t=this.starts[e],n=this.offsets[e];t<n;t++)a=this.weights[t],r+=a;return r};Fe.prototype.expensiveMove=function(e,t){var n=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,n,a,t)};Fe.prototype.zoomOut=function(){var e=new Array(this.C-this.U),t={},n=this.nodes.length,a=0,r=0,i,o,s,l,c,u,d,h,p,g,y,m,v;for(i=0,s=this.C;i<s;i++)u=this.belongings[i],u in t||(t[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[i]=t[u];var b,x;if(this.keepDendrogram){for(b=this.dendrogram[this.level],x=new(Sn.getPointerArray(a))(n),i=0;i<
n;i++)x[i]=this.belongings[b[i]];this.dendrogram.push(x)}else for(i=0;i<n;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(u=this.belongings[i],p=this.offsets[i],h=e[u],m=h.inAdj,v=h.outAdj,h.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],g=o<p,y=g?v:m,u===d){g&&(h.internalWeights+=this.weights[o]);continue}d in y||(y[d]=0),y[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){h=e[u],m=h.inAdj,v=h.outAdj,u=+u,this.totalInWeights[u]=h.totalInWeights,this.totalOutWeights[u]=h.totalOutWeights,this.loops[u]=h.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],r++,c++;this.offsets[u]=c;for(d in m)this.neighborhood[c]=
+d,this.weights[c]=m[d],r++,c++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,t};Fe.prototype.modularity=function(){var e,t,n,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(n=0;n<this.C;n++)for(e=this.belongings[n],s[e]+=this.loops[n],a=this.starts[n],r=this.offsets[n];a<r;a++)t=this.belongings[this.neighborhood[a]],e===t&&(s[e]+=this.weights[a]);for(n=0;n<this.C;n++)i+=s[n]/o-this.totalInWeights[n]*this.totalOutWeights[n]/Math.pow(o,2)*this.resolution;return i};Fe.prototype.delta=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=l,a/i-(n*o+t*s)*this.resolution/(i*i)};Fe.prototype.deltaWithOwnCommunity=function(e,t,n,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return t+=l,n+=
l,a/i-(n*(o-t)+t*(s-n))*this.resolution/(i*i)};Fe.prototype.collect=Re.prototype.collect;Fe.prototype.assign=Re.prototype.assign;Fe.prototype[Kp]=function(){var e={};Object.defineProperty(e,"constructor",{value:Fe,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var t=["neighborhood","weights"],n=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return t.forEach(function(r){e[r]=a[r].slice(0,e.E)}),n.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};Rc.UndirectedLouvainIndex=Re;Rc.DirectedLouvainIndex=Fe});var Yo=ge((DL,nm)=>{var qT=Ho(),KT=At(),XT=Fp(),Zp=Gp(),Jp=$p(),Qp=Hp().createRandomIndex,em=Yp(),YT=em.UndirectedLouvainIndex,ZT=em.DirectedLouvainIndex,tm={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function qo(e,t,n){var a=e.get(t);typeof a>"u"&&(a=0),a+=n,e.set(t,a)}var JT=1e-10;function Ko(e,t,n,a,r){return Math.abs(a-r)<JT?e===t?!1:n>e:a>r}function QT(e,t,n){var a=new YT(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Qp(n.rng),i=!0,o=!0,s,l,c=new Zp(Float64Array,a.C),u,d,h,p,g,y,m,v,b,x,k,S,w,E,_,T,C=0,I=0,A=[],M,L;for(n.fastLocalMoves&&(u=new Jp(a.C));i;){if(x=a.C,i=!1,o=!0,n.fastLocalMoves){for(L=0,y=n.randomWalk?r(x):0,m=0;m<x;m++,y++)v=y%x,u.enqueue(v);for(;u.size!==0;){for(v=
u.dequeue(),I++,k=0,c.clear(),s=a.belongings[v],d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],k+=p,qo(c,l,p);for(E=a.fastDeltaWithOwnCommunity(v,k,c.get(s)||0,s),w=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,T=a.fastDelta(v,k,S,l),_=Ko(w,s,l,T,E),_&&(E=T,w=l));if(E<0){if(w=a.isolate(v,k),w===s)continue}else{if(w===s)continue;a.move(v,k,w)}for(i=!0,L++,d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],l=a.belongings[b],l!==w&&u.enqueue(b)}A.push(L)}else for(M=[],A.push(M);o;){for(o=!1,L=0,y=n.randomWalk?r(x):0,m=0;m<x;m++,y++){for(v=y%x,I++,k=0,c.clear(),s=a.belongings[v],d=a.starts[v],h=a.starts[v+1];d<h;d++)b=a.neighborhood[d],p=a.weights[d],l=a.belongings[b],k+=p,qo(c,l,p);for(E=a.fastDeltaWithOwnCommunity(v,k,c.get(s)||0,s),
w=s,g=0;g<c.size;g++)l=c.dense[g],l!==s&&(S=c.vals[g],C++,T=a.fastDelta(v,k,S,l),_=Ko(w,s,l,T,E),_&&(E=T,w=l));if(E<0){if(w=a.isolate(v,k),w===s)continue}else{if(w===s)continue;a.move(v,k,w)}o=!0,L++}M.push(L),i=o||i}i&&a.zoomOut()}var P={index:a,deltaComputations:C,nodesVisited:I,moves:A};return P}function e2(e,t,n){var a=new ZT(t,{getEdgeWeight:n.getEdgeWeight,keepDendrogram:e,resolution:n.resolution}),r=Qp(n.rng),i=!0,o=!0,s,l,c=new Zp(Float64Array,a.C),u,d,h,p,g,y,m,v,b,x,k,S,w,E,_,T,C,I,A,M=0,L=0,P=[],B,F;for(n.fastLocalMoves&&(u=new Jp(a.C));i;){if(S=a.C,i=!1,o=!0,n.fastLocalMoves){for(F=0,v=n.randomWalk?r(S):0,b=0;b<S;b++,v++)x=v%S,u.enqueue(x);for(;u.size!==0;){for(x=u.dequeue(),L++,w=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],h=a.starts[x+1],p=a.offsets[x];d<h;d++)g=d<p,k=a.neighborhood[d],
y=a.weights[d],l=a.belongings[k],g?E+=y:w+=y,qo(c,l,y);for(C=a.deltaWithOwnCommunity(x,w,E,c.get(s)||0,s),T=s,m=0;m<c.size;m++)l=c.dense[m],l!==s&&(_=c.vals[m],M++,A=a.delta(x,w,E,_,l),I=Ko(T,s,l,A,C),I&&(C=A,T=l));if(C<0){if(T=a.isolate(x,w,E),T===s)continue}else{if(T===s)continue;a.move(x,w,E,T)}for(i=!0,F++,d=a.starts[x],h=a.starts[x+1];d<h;d++)k=a.neighborhood[d],l=a.belongings[k],l!==T&&u.enqueue(k)}P.push(F)}else for(B=[],P.push(B);o;){for(o=!1,F=0,v=n.randomWalk?r(S):0,b=0;b<S;b++,v++){for(x=v%S,L++,w=0,E=0,c.clear(),s=a.belongings[x],d=a.starts[x],h=a.starts[x+1],p=a.offsets[x];d<h;d++)g=d<p,k=a.neighborhood[d],y=a.weights[d],l=a.belongings[k],g?E+=y:w+=y,qo(c,l,y);for(C=a.deltaWithOwnCommunity(x,w,E,c.get(s)||0,s),T=s,m=0;m<c.size;m++)l=c.dense[m],l!==s&&(_=c.vals[m],M++,A=a.delta(
x,w,E,_,l),I=Ko(T,s,l,A,C),I&&(C=A,T=l));if(C<0){if(T=a.isolate(x,w,E),T===s)continue}else{if(T===s)continue;a.move(x,w,E,T)}o=!0,F++}B.push(F),i=o||i}i&&a.zoomOut()}var z={index:a,deltaComputations:M,nodesVisited:L,moves:P};return z}function Lc(e,t,n,a){if(!KT(n))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=XT(n);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=qT(a,tm);var i=0;if(n.size===0){if(e){n.forEachNode(function(d){n.setNodeAttribute(d,a.nodeCommunityAttribute,i++)});return}var o={};return n.forEachNode(function(d){o[d]=i++}),t?{communities:o,count:n.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.
resolution}:o}var s=r==="undirected"?QT:e2,l=s(t,n,a),c=l.index;if(!t){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Xo=Lc.bind(null,!1,!1);Xo.assign=Lc.bind(null,!0,!1);Xo.detailed=Lc.bind(null,!1,!0);Xo.defaults=tm;nm.exports=Xo});var ty=ge(Yc=>{var ls=Pa(),K2=Or().createEdgeWeightGetter;function ey(e,t){return e==="outbound"||e==="inbound"?t.directedSize+t.undirectedSize*2:e==="in"||e==="out"||e==="directed"?t.directedSize:t.undirectedSize*2}function rn(e,t){t=t||"outbound";var n=e[t+"Neighbors"].bind(e),a=ey(t,e),r=ls.getPointerArray(a),i=ls.getPointerArray(e.order);this.graph=e,this.neighborhood=new i(a),this.starts=new r(e.order+1),this.nodes=e.nodes();var o={},s,l,c,u,d,h,p=0;for(s=0,l=e.order;s<l;s++)o[this.nodes[s]]=s;for(s=0,l=e.order;s<l;s++)for(d=this.nodes[s],h=n(d),this.starts[s]=p,c=0,u=h.length;c<u;c++)this.neighborhood[p++]=o[h[c]];this.starts[s]=p}rn.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};rn.prototype.project=function(){var e=this,t={};return e.nodes.forEach(function(n,a){
t[n]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),t};rn.prototype.collect=function(e){var t,n,a={};for(t=0,n=e.length;t<n;t++)a[this.nodes[t]]=e[t];return a};rn.prototype.assign=function(e,t){var n=0;this.graph.updateEachNodeAttributes(function(a,r){return r[e]=t[n++],r},{attributes:[e]})};Yc.NeighborhoodIndex=rn;function Kr(e,t,n){n=n||"outbound";var a=e[n+"Edges"].bind(e),r=ey(n,e),i=ls.getPointerArray(r),o=ls.getPointerArray(e.order),s=K2(t).fromMinimalEntry;this.graph=e,this.neighborhood=new o(r),this.weights=new Float64Array(r),this.outDegrees=new Float64Array(e.order),this.starts=new i(e.order+1),this.nodes=e.nodes();var l={},c,u,d,h,p,g,y,m,v,b=0;for(c=0,u=e.order;c<u;c++)l[this.nodes[c]]=c;for(c=0,u=e.order;c<u;c++)for(p=this.nodes[c],
y=a(p),this.starts[c]=b,d=0,h=y.length;d<h;d++)m=y[d],g=e.opposite(p,m),v=s(m,e.getEdgeAttributes(m)),this.neighborhood[b]=l[g],this.weights[b++]=v,this.outDegrees[c]+=v;this.starts[c]=b}Kr.prototype.bounds=rn.prototype.bounds;Kr.prototype.project=rn.prototype.project;Kr.prototype.collect=rn.prototype.collect;Kr.prototype.assign=rn.prototype.assign;Yc.WeightedNeighborhoodIndex=Kr});var iy=ge((nM,ry)=>{var X2=At(),Y2=Ho(),Z2=ty().WeightedNeighborhoodIndex,J2={nodePagerankAttribute:"pagerank",getEdgeWeight:"weight",alpha:.85,maxIterations:100,tolerance:1e-6};function ny(e,t,n){if(!X2(t))throw new Error("graphology-metrics/centrality/pagerank: the given graph is not a valid graphology instance.");n=Y2(n,J2);var a=n.alpha,r=n.maxIterations,i=n.tolerance,o=n.nodePagerankAttribute,s=t.order,l=1/s,c=new Z2(t,n.getEdgeWeight),u,d,h,p,g=new Float64Array(t.order),y=new Float64Array(c.weights.length),m=[];for(u=0;u<s;u++)for(g[u]=l,h=c.starts[u+1],p=c.outDegrees[u],p===0&&m.push(u),d=c.starts[u];d<h;d++)y[d]=c.weights[d]/p;for(var v=0,b=0,x,k,S,w=!1;v<r;){for(S=g,g=new Float64Array(t.order),x=0,u=0,h=m.length;u<h;u++)x+=S[m[u]];for(x*=a,u=0;u<s;u++){for(h=c.starts[u+1],d=c.starts[u];d<
h;d++)k=c.neighborhood[d],g[k]+=a*S[u]*y[d];g[u]+=x*l+(1-a)*l}for(b=0,u=0;u<s;u++)b+=Math.abs(g[u]-S[u]);if(b<s*i){w=!0;break}v++}if(!w)throw Error("graphology-metrics/centrality/pagerank: failed to converge.");if(e){c.assign(o,g);return}return c.collect(g)}var ay=ny.bind(null,!1);ay.assign=ny.bind(null,!0);ry.exports=ay});var sy=ge(oy=>{oy.copyNode=function(e,t,n){return n=Object.assign({},n),e.addNode(t,n)}});var ly=ge(Xr=>{Xr.addEdge=function(t,n,a,r,i,o){return n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};Xr.copyEdge=function(t,n,a,r,i,o){return o=Object.assign({},o),n?a==null?t.addUndirectedEdge(r,i,o):t.addUndirectedEdgeWithKey(a,r,i,o):a==null?t.addDirectedEdge(r,i,o):t.addDirectedEdgeWithKey(a,r,i,o)};Xr.mergeEdge=function(t,n,a,r,i,o){return n?a==null?t.mergeUndirectedEdge(r,i,o):t.mergeUndirectedEdgeWithKey(a,r,i,o):a==null?t.mergeDirectedEdge(r,i,o):t.mergeDirectedEdgeWithKey(a,r,i,o)};Xr.updateEdge=function(t,n,a,r,i,o){return n?a==null?t.updateUndirectedEdge(r,i,o):t.updateUndirectedEdgeWithKey(a,r,i,o):a==null?t.updateDirectedEdge(r,i,o):t.updateDirectedEdgeWithKey(a,r,i,o)}});var uy=ge((iM,cy)=>{function En(e){this.graph=e,this.stack=new Array(e.order),this.seen=new Set,this.size=0}En.prototype.hasAlreadySeenEverything=function(){return this.seen.size===this.graph.order};En.prototype.countUnseenNodes=function(){return this.graph.order-this.seen.size};En.prototype.forEachNodeYetUnseen=function(e){var t=this.seen,n=this.graph;n.someNode(function(a,r){if(t.size===n.order)return!0;if(t.has(a))return!1;var i=e(a,r);return!!i})};En.prototype.has=function(e){return this.seen.has(e)};En.prototype.push=function(e){var t=this.seen.size;return this.seen.add(e),t===this.seen.size?!1:(this.stack[this.size++]=e,!0)};En.prototype.pushWith=function(e,t){var n=this.seen.size;return this.seen.add(e),n===this.seen.size?!1:(this.stack[this.size++]=t,!0)};En.prototype.pop=function(){
if(this.size!==0)return this.stack[--this.size]};cy.exports=En});var fy=ge($t=>{var Yr=At(),Q2=sy().copyNode,eE=ly().copyEdge,cs=uy();function dy(e,t){if(!Yr(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new cs(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=[];n.push(r);for(var o;n.size!==0;)o=n.pop(),i.push(o),e.forEachNeighbor(o,a);t(i)})}}function hy(e,t){if(!Yr(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(e.order){var n=new cs(e),a=n.push.bind(n);n.forEachNodeYetUnseen(function(r){var i=0;n.push(r);for(var o;n.size!==0;)o=n.pop(),i++,e.forEachNeighbor(o,a);t(i)})}}function tE(e,t,n){if(!Yr(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return;var a=new cs(
e),r;function i(o,s,l,c,u,d,h){r===c&&(c=l),t(o,s,l,c,u,d,h)&&a.push(c)}a.forEachNodeYetUnseen(function(o){var s=0;for(a.push(o);a.size!==0;)r=a.pop(),s++,e.forEachEdge(r,i);n(s)})}function nE(e){var t=0;return hy(e,function(){t++}),t}function aE(e){var t=[];return dy(e,function(n){t.push(n)}),t}function Zc(e){if(!Yr(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];var t=new cs(e),n=t.push.bind(t),a=[],r;return t.forEachNodeYetUnseen(function(i){r=[],t.push(i);for(var o;t.size!==0;)o=t.pop(),r.push(o),e.forEachNeighbor(o,n);return r.length>a.length&&(a=r),a.length>t.countUnseenNodes()}),a}function rE(e){var t=Zc(e),n=e.nullCopy();return t.forEach(function(a){Q2(n,a,e.getNodeAttributes(a))}),e.forEachEdge(function(a,r,i,o,s,l,c){
n.hasNode(i)&&eE(n,c,a,i,o,r)}),n}function iE(e){var t=new Set(Zc(e));e.forEachNode(function(n){t.has(n)||e.dropNode(n)})}function oE(e){if(!Yr(e))throw new Error("graphology-components: the given graph is not a valid graphology instance.");if(!e.order)return[];if(e.type==="undirected")throw new Error("graphology-components: the given graph is undirected");var t=e.nodes(),n=[],a,r;if(!e.size){for(a=0,r=t.length;a<r;a++)n.push([t[a]]);return n}var i=1,o=[],s=[],l=new Map,c=new Set,u,d,h,p=function(g){var y,m=e.outboundNeighbors(g),v;l.set(g,i++),o.push(g),s.push(g);for(var b=0,x=m.length;b<x;b++)if(y=m[b],l.has(y)){if(v=l.get(y),!c.has(y))for(;l.get(o[o.length-1])>v;)o.pop()}else p(y);if(l.get(o[o.length-1])===l.get(g)){u=[];do d=s.pop(),u.push(d),c.add(d);while(d!==g);n.push(u),o.pop()}};for(a=
0,r=t.length;a<r;a++)h=t[a],c.has(h)||p(h);return n}$t.forEachConnectedComponent=dy;$t.forEachConnectedComponentOrder=hy;$t.forEachConnectedComponentOrderWithEdgeFilter=tE;$t.countConnectedComponents=nE;$t.connectedComponents=aE;$t.largestConnectedComponent=Zc;$t.largestConnectedComponentSubgraph=rE;$t.cropToLargestConnectedComponent=iE;$t.stronglyConnectedComponents=oE});var gy=ge(Jc=>{Jc.ARRAY_BUFFER_SUPPORT=typeof ArrayBuffer<"u";Jc.SYMBOL_SUPPORT=typeof Symbol<"u"});var us=ge((lM,my)=>{var py=gy(),sE=py.ARRAY_BUFFER_SUPPORT,lE=py.SYMBOL_SUPPORT;my.exports=function(t,n){var a,r,i,o,s;if(!t)throw new Error("obliterator/forEach: invalid iterable.");if(typeof n!="function")throw new Error("obliterator/forEach: expecting a callback.");if(Array.isArray(t)||sE&&ArrayBuffer.isView(t)||typeof t=="string"||t.toString()==="[object Arguments]"){for(i=0,o=t.length;i<o;i++)n(t[i],i);return}if(typeof t.forEach=="function"){t.forEach(n);return}if(lE&&Symbol.iterator in t&&typeof t.next!="function"&&(t=t[Symbol.iterator]()),typeof t.next=="function"){for(a=t,i=0;s=a.next(),s.done!==!0;)n(s.value,i),i++;return}for(r in t)t.hasOwnProperty(r)&&n(t[r],r)}});var by=ge((cM,vy)=>{var yy=Vo(),cE=us();function De(){this.clear()}De.prototype.clear=function(){this.items=[],this.offset=0,this.size=0};De.prototype.enqueue=function(e){return this.items.push(e),++this.size};De.prototype.dequeue=function(){if(this.size){var e=this.items[this.offset];return++this.offset*2>=this.items.length&&(this.items=this.items.slice(this.offset),this.offset=0),this.size--,e}};De.prototype.peek=function(){if(this.size)return this.items[this.offset]};De.prototype.forEach=function(e,t){t=arguments.length>1?t:this;for(var n=this.offset,a=0,r=this.items.length;n<r;n++,a++)e.call(t,this.items[n],a,this)};De.prototype.toArray=function(){return this.items.slice(this.offset)};De.prototype.values=function(){var e=this.items,t=this.offset;return new yy(function(){if(t>=e.length)
return{done:!0};var n=e[t];return t++,{value:n,done:!1}})};De.prototype.entries=function(){var e=this.items,t=this.offset,n=0;return new yy(function(){if(t>=e.length)return{done:!0};var a=e[t];return t++,{value:[n++,a],done:!1}})};typeof Symbol<"u"&&(De.prototype[Symbol.iterator]=De.prototype.values);De.prototype.toString=function(){return this.toArray().join(",")};De.prototype.toJSON=function(){return this.toArray()};De.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:De,enumerable:!1}),e};typeof Symbol<"u"&&(De.prototype[Symbol.for("nodejs.util.inspect.custom")]=De.prototype.inspect);De.from=function(e){var t=new De;return cE(e,function(n){t.enqueue(n)}),t};De.of=function(){return De.from(arguments)};vy.exports=De});var Sy=ge((uM,xy)=>{xy.exports=function(t,n){var a=n.length;if(a!==0){var r=t.length;t.length+=a;for(var i=0;i<a;i++)t[r+i]=n[i]}}});var eu=ge(za=>{var Qc=At(),uE=by(),dE=Sy();function hE(e,t,n){if(!Qc(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<3)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 3.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');if(!e.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" target node does not exist in the given graph.');if(t=""+t,n=""+n,t===n)return[t];var a=e.inboundNeighbors.bind(e),r=e.outboundNeighbors.bind(e),i={},o={};i[t]=null,o[n]=null;var s=[t],l=[n],c,u,d,h,p,g,y,m,v=!1;e:for(;s.length&&l.length;)if(s.length<=l.length){for(c=s,s=[],p=0,y=c.length;p<y;p++)for(u=c[p],d=r(u),g=0,m=d.length;g<m;g++)if(h=
d[g],h in i||(s.push(h),i[h]=u),h in o){v=!0;break e}}else for(c=l,l=[],p=0,y=c.length;p<y;p++)for(u=c[p],d=a(u),g=0,m=d.length;g<m;g++)if(h=d[g],h in o||(l.push(h),o[h]=u),h in i){v=!0;break e}if(!v)return null;for(var b=[];h;)b.unshift(h),h=i[h];for(h=o[b[b.length-1]];h;)b.push(h),h=o[h];return b.length?b:null}function fE(e,t){if(!Qc(e))throw new Error("graphology-shortest-path: invalid graphology instance.");if(arguments.length<2)throw new Error("graphology-shortest-path: invalid number of arguments. Expecting at least 2.");if(!e.hasNode(t))throw new Error('graphology-shortest-path: the "'+t+'" source node does not exist in the given graph.');t=""+t;var n={},a={},r,i,o,s,l,c;for(n[t]=!0,a[t]=[t];Object.keys(n).length;){r=n,n={};for(o in r)for(i=e.outboundNeighbors(o),l=0,c=i.length;l<c;l++)
s=i[l],a[s]||(a[s]=a[o].concat(s),n[s]=!0)}return a}function ky(e,t,n){if(!Qc(t))throw new Error("graphology-shortest-path: invalid graphology instance.");if(!t.hasNode(n))throw new Error('graphology-shortest-path: the "'+n+'" source node does not exist in the given graph.');n=""+n;var a=new Set,r={},i=0;r[n]=0;for(var o=[n],s,l,c;o.length!==0;){var u=[];for(s=0,l=o.length;s<l;s++)c=o[s],!a.has(c)&&(a.add(c),dE(u,t[e](c)),r[c]=i);i++,o=u}return r}var gE=ky.bind(null,"outboundNeighbors"),pE=ky.bind(null,"neighbors");function mE(e,t){t=""+t;var n=[],a={},r={},i=e.nodes(),o,s,l,c,u,d,h,p,g;for(d=0,p=i.length;d<p;d++)c=i[d],a[c]=[],r[c]=0;var y={};r[t]=1,y[t]=0;for(var m=uE.of(t);m.size;)for(c=m.dequeue(),n.push(c),o=y[c],s=r[c],l=e.outboundNeighbors(c),h=0,g=l.length;h<g;h++)u=l[h],u in y||(m.
enqueue(u),y[u]=o+1),y[u]===o+1&&(r[u]+=s,a[u].push(c));return[n,a,r]}za.bidirectional=hE;za.singleSource=fE;za.singleSourceLength=gE;za.undirectedSingleSourceLength=pE;za.brandes=mE});var wy=ge(Zr=>{var yE=function(e,t){return e<t?-1:e>t?1:0},vE=function(e,t){return e<t?1:e>t?-1:0};function bE(e){return function(t,n){return e(n,t)}}function xE(e){return e===2?function(t,n){return t[0]<n[0]?-1:t[0]>n[0]?1:t[1]<n[1]?-1:t[1]>n[1]?1:0}:function(t,n){for(var a=0;a<e;){if(t[a]<n[a])return-1;if(t[a]>n[a])return 1;a++}return 0}}Zr.DEFAULT_COMPARATOR=yE;Zr.DEFAULT_REVERSE_COMPARATOR=vE;Zr.reverseComparator=bE;Zr.createTupleComparator=xE});var _y=ge(Jr=>{var Ty=us(),Ey=Pa();function SE(e){return Array.isArray(e)||Ey.isTypedArray(e)}function tu(e){if(typeof e.length=="number")return e.length;if(typeof e.size=="number")return e.size}function kE(e){var t=tu(e),n=typeof t=="number"?new Array(t):[],a=0;return Ty(e,function(r){n[a++]=r}),n}function wE(e){var t=tu(e),n=typeof t=="number"?Ey.getPointerArray(t):Array,a=typeof t=="number"?new Array(t):[],r=typeof t=="number"?new n(t):[],i=0;return Ty(e,function(o){a[i]=o,r[i]=i++}),[a,r]}Jr.isArrayLike=SE;Jr.guessLength=tu;Jr.toArray=kE;Jr.toArrayWithIndices=wE});var My=ge((gM,Ly)=>{var ds=us(),Ay=wy(),Wt=_y(),fs=Ay.DEFAULT_COMPARATOR,nu=Ay.reverseComparator;function au(e,t,n,a){for(var r=t[a],i,o;a>n;){if(i=a-1>>1,o=t[i],e(r,o)<0){t[a]=o,a=i;continue}break}t[a]=r}function Qr(e,t,n){for(var a=t.length,r=n,i=t[n],o=2*n+1,s;o<a;)s=o+1,s<a&&e(t[o],t[s])>=0&&(o=s),t[n]=t[o],n=o,o=2*n+1;t[n]=i,au(e,t,r,n)}function Cy(e,t,n){t.push(n),au(e,t,0,t.length-1)}function ru(e,t){var n=t.pop();if(t.length!==0){var a=t[0];return t[0]=n,Qr(e,t,0),a}return n}function Oa(e,t,n){if(t.length===0)throw new Error("mnemonist/heap.replace: cannot pop an empty heap.");var a=t[0];return t[0]=n,Qr(e,t,0),a}function Ry(e,t,n){var a;return t.length!==0&&e(t[0],n)<0&&(a=t[0],t[0]=n,n=a,Qr(e,t,0)),n}function ea(e,t){for(var n=t.length,a=n>>1,r=a;--r>=0;)Qr(e,t,r)}function iu(e,t){
for(var n=t.length,a=0,r=new Array(n);a<n;)r[a++]=ru(e,t);return r}function TE(e,t,n){arguments.length===2&&(n=t,t=e,e=fs);var a=nu(e),r,i,o,s=1/0,l;if(t===1){if(Wt.isArrayLike(n)){for(r=0,i=n.length;r<i;r++)o=n[r],(s===1/0||e(o,s)<0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return ds(n,function(u){(s===1/0||e(u,s)<0)&&(s=u)}),[s]}if(Wt.isArrayLike(n)){if(t>=n.length)return n.slice().sort(e);for(l=n.slice(0,t),ea(a,l),r=t,i=n.length;r<i;r++)a(n[r],l[0])>0&&Oa(a,l,n[r]);return l.sort(e)}var c=Wt.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,ds(n,function(u){r<t?l[r]=u:(r===t&&ea(a,l),a(u,l[0])>0&&Oa(a,l,u)),r++}),l.length>r&&(l.length=r),l.sort(e)}function EE(e,t,n){arguments.length===2&&(n=t,t=e,e=fs);var a=nu(e),r,i,o,s=-1/0,l;if(t===1){if(Wt.isArrayLike(n)){for(r=0,i=
n.length;r<i;r++)o=n[r],(s===-1/0||e(o,s)>0)&&(s=o);return l=new n.constructor(1),l[0]=s,l}return ds(n,function(u){(s===-1/0||e(u,s)>0)&&(s=u)}),[s]}if(Wt.isArrayLike(n)){if(t>=n.length)return n.slice().sort(a);for(l=n.slice(0,t),ea(e,l),r=t,i=n.length;r<i;r++)e(n[r],l[0])>0&&Oa(e,l,n[r]);return l.sort(a)}var c=Wt.guessLength(n);return c!==null&&c<t&&(t=c),l=new Array(t),r=0,ds(n,function(u){r<t?l[r]=u:(r===t&&ea(e,l),e(u,l[0])>0&&Oa(e,l,u)),r++}),l.length>r&&(l.length=r),l.sort(a)}function be(e){if(this.clear(),this.comparator=e||fs,typeof this.comparator!="function")throw new Error("mnemonist/Heap.constructor: given comparator should be a function.")}be.prototype.clear=function(){this.items=[],this.size=0};be.prototype.push=function(e){return Cy(this.comparator,this.items,e),++this.size};
be.prototype.peek=function(){return this.items[0]};be.prototype.pop=function(){return this.size!==0&&this.size--,ru(this.comparator,this.items)};be.prototype.replace=function(e){return Oa(this.comparator,this.items,e)};be.prototype.pushpop=function(e){return Ry(this.comparator,this.items,e)};be.prototype.consume=function(){return this.size=0,iu(this.comparator,this.items)};be.prototype.toArray=function(){return iu(this.comparator,this.items.slice())};be.prototype.inspect=function(){var e=this.toArray();return Object.defineProperty(e,"constructor",{value:be,enumerable:!1}),e};typeof Symbol<"u"&&(be.prototype[Symbol.for("nodejs.util.inspect.custom")]=be.prototype.inspect);function hs(e){if(this.clear(),this.comparator=e||fs,typeof this.comparator!="function")throw new Error("mnemonist/MaxHea\
p.constructor: given comparator should be a function.");this.comparator=nu(this.comparator)}hs.prototype=be.prototype;be.from=function(e,t){var n=new be(t),a;return Wt.isArrayLike(e)?a=e.slice():a=Wt.toArray(e),ea(n.comparator,a),n.items=a,n.size=a.length,n};hs.from=function(e,t){var n=new hs(t),a;return Wt.isArrayLike(e)?a=e.slice():a=Wt.toArray(e),ea(n.comparator,a),n.items=a,n.size=a.length,n};be.siftUp=Qr;be.siftDown=au;be.push=Cy;be.pop=ru;be.replace=Oa;be.pushpop=Ry;be.heapify=ea;be.consume=iu;be.nsmallest=TE;be.nlargest=EE;be.MinHeap=be;be.MaxHeap=hs;Ly.exports=be});var Iy=ge(ps=>{var Dy=At(),su=Or().createEdgeWeightGetter,gs=My(),lu="weight";function ou(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:0}function _E(e,t){return e[0]>t[0]?1:e[0]<t[0]?-1:e[1]>t[1]?1:e[1]<t[1]?-1:e[2]>t[2]?1:e[2]<t[2]?-1:e[3]>t[3]?1:e[3]<t[3]?-1:0}function AE(e,t,n,a){if(t=""+t,n=""+n,!Dy(e))throw new Error("graphology-shortest-path/dijkstra: invalid graphology instance.");if(t&&!e.hasNode(t))throw new Error('graphology-shortest-path/dijkstra: the "'+t+'" source node does not exist in the given graph.');if(n&&!e.hasNode(n))throw new Error('graphology-shortest-path/dijkstra: the "'+n+'" target node does not exist in the given graph.');if(a=su(a||lu).fromMinimalEntry,t===n)return[0,[t]];var r=[{},{}],i=[{},{}],o=[new gs(ou),new gs(ou)],
s=[{},{}];i[0][t]=[t],i[1][n]=[n],s[0][t]=0,s[1][n]=0;var l=[],c=1/0,u=0,d=1,h,p,g,y,m,v,b,x,k;for(o[0].push([0,u++,t]),o[1].push([0,u++,n]);o[0].size&&o[1].size;)if(d=1-d,h=o[d].pop(),y=h[0],m=h[2],!(m in r[d])){if(r[d][m]=y,m in r[1-d])return[c,l];for(p=d===1?e.inboundEdges(m):e.outboundEdges(m),x=0,k=p.length;x<k;x++){if(b=p[x],v=e.opposite(m,b),g=r[d][m]+a(b,e.getEdgeAttributes(b)),v in r[d]&&g<r[d][v])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(v in s[d])||g<s[d][v])&&(s[d][v]=g,o[d].push([g,u++,v]),i[d][v]=i[d][m].concat(v),v in s[0]&&v in s[1]&&(y=s[0][v]+s[1][v],(l.length===0||c>y)&&(c=y,l=i[0][v].concat(i[1][v].slice(0,-1).reverse()))))}}return[1/0,null]}function CE(e,t,n,a,r,i){if(!Dy(e))throw new Error(
"graphology-shortest-path/dijkstra: invalid graphology instance.");if(r&&!e.hasNode(r))throw new Error('graphology-shortest-path/dijkstra: the "'+r+'" target node does not exist in the given graph.');n=su(n||lu).fromMinimalEntry;var o={},s={},l=new gs(ou),c=0,u,d,h,p,g,y,m,v,b,x,k;for(v=0,x=t.length;v<x;v++)p=t[v],s[p]=0,l.push([0,c++,p]),i&&(i[p]=[p]);for(;l.size;)if(d=l.pop(),m=d[0],p=d[2],!(p in o)){if(o[p]=m,p===r)break;for(u=e.outboundEdges(p),b=0,k=u.length;b<k;b++)if(y=u[b],g=e.opposite(p,y),h=n(y,e.getEdgeAttributes(y))+o[p],!(a&&h>a)){if(g in o&&h<o[g])throw Error("graphology-shortest-path/dijkstra: contradictory paths found. Do some of your edges have a negative weight?");(!(g in s)||h<s[g])&&(s[g]=h,l.push([h,c++,g]),i&&(i[g]=i[p].concat(g)))}}return o}function RE(e,t,n){var a={};
return CE(e,[t],n,0,null,a),a}function LE(e,t,n,a){return AE(e,t,n,a)[1]}function ME(e,t,n){t=""+t,n=su(n||lu).fromMinimalEntry;var a=[],r={},i={},o=e.nodes(),s,l,c,u,d,h,p,g,y,m;for(y=0,m=o.length;y<m;y++)h=o[y],r[h]=[],i[h]=0;var v={};i[t]=1;var b={};b[t]=0;var x=0,k=new gs(_E);for(k.push([0,x++,t,t]);k.size;)if(l=k.pop(),u=l[0],c=l[2],h=l[3],!(h in v))for(i[h]+=i[c],a.push(h),v[h]=u,s=e.outboundEdges(h),y=0,m=s.length;y<m;y++)g=s[y],p=e.opposite(h,g),d=u+n(g,e.getEdgeAttributes(g)),!(p in v)&&(!(p in b)||d<b[p])?(b[p]=d,k.push([d,x++,h,p]),i[p]=0,r[p]=[h]):d===b[p]&&(i[p]+=i[h],r[p].push(h));return[a,r,i]}ps.bidirectional=LE;ps.singleSource=RE;ps.brandes=ME});var bh=Pe(un(),1);function Cx(){let e=arguments[0];for(let t=1,n=arguments.length;t<n;t++)if(arguments[t])for(let a in arguments[t])e[a]=arguments[t][a];return e}var ze=Cx;typeof Object.assign=="function"&&(ze=Object.assign);function gt(e,t,n,a){let r=e._nodes.get(t),i=null;return r&&(a==="mixed"?i=r.out&&r.out[n]||r.undirected&&r.undirected[n]:a==="directed"?i=r.out&&r.out[n]:i=r.undirected&&r.undirected[n]),i}function $e(e){return typeof e=="object"&&e!==null}function xh(e){let t;for(t in e)return!1;return!0}function ft(e,t,n){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:n})}function Tt(e,t,n){let a={enumerable:!0,configurable:!0};typeof n=="function"?a.get=n:(a.value=n,a.writable=!1),Object.defineProperty(e,t,a)}function mh(e){return!(!$e(e)||e.attributes&&
!Array.isArray(e.attributes))}function Rx(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Kt(){let e=arguments,t=null,n=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(t===null){if(n++,n>=e.length)return{done:!0};t=e[n][Symbol.iterator]()}if(a=t.next(),a.done){t=null;continue}break}while(!0);return a}}}function ga(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var ur=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},K=class e extends ur{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},H=class e extends ur{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace==
"function"&&Error.captureStackTrace(this,e.prototype.constructor)}},ee=class e extends ur{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Sh(e,t){this.key=e,this.attributes=t,this.clear()}Sh.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function kh(e,t){this.key=e,this.attributes=t,this.clear()}kh.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function wh(e,t){this.key=e,this.attributes=t,this.clear()}wh.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function pa(e,t,n,a,r){
this.key=t,this.attributes=r,this.undirected=e,this.source=n,this.target=a}pa.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let n=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&n===a)&&(this.target[t][n]=this)};pa.prototype.attachMulti=function(){let e="out",t="in",n=this.source.key,a=this.target.key;this.undirected&&(e=t="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&n===a||(this.target[t][n]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[t][n]=this};pa.prototype.detach=function(){let e=this.source.key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),delete this.source[n][t],delete this.target[a][e]};pa.prototype.detachMulti=function(){let e=this.source.
key,t=this.target.key,n="out",a="in";this.undirected&&(n=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[n][t],delete this.target[a][e]):(this.next.previous=void 0,this.source[n][t]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Th=0,Eh=1,Lx=2,_h=3;function Xt(e,t,n,a,r,i,o){let s,l,c,u;if(a=""+a,n===Th){if(s=e._nodes.get(a),!s)throw new H(`Graph.${t}: could not find the "${a}" node in the graph.`);c=r,u=i}else if(n===_h){if(r=""+r,l=e._edges.get(r),!l)throw new H(`Graph.${t}: could not find the "${r}" edge in the graph.`);let d=l.source.key,h=l.target.key;if(a===d)s=l.target;else if(a===h)s=l.source;else throw new H(`Graph.${t}: the "${a}" node is not attached to the "${r}" edg\
e (${d}, ${h}).`);c=i,u=o}else{if(l=e._edges.get(a),!l)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`);n===Eh?s=l.source:s=l.target,c=r,u=i}return[s,c,u]}function Mx(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);return o.attributes[s]}}function Dx(e,t,n){e.prototype[t]=function(a,r){let[i]=Xt(this,t,n,a,r);return i.attributes}}function Ix(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);return o.attributes.hasOwnProperty(s)}}function Px(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=Xt(this,t,n,a,r,i,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Nx(e,t,n){e.prototype[t]=function(a,r,i,o){let[s,l,c]=Xt(this,t,n,a,r,i,o);if(typeof c!="function")
throw new K(`Graph.${t}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Fx(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function zx(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);if(!$e(s))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Ox(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);if(!$e(s))throw new K(`Graph.${t}: provided attr\
ibutes are not a plain object.`);return ze(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Gx(e,t,n){e.prototype[t]=function(a,r,i){let[o,s]=Xt(this,t,n,a,r,i);if(typeof s!="function")throw new K(`Graph.${t}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Bx=[{name:e=>`get${e}Attribute`,attacher:Mx},{name:e=>`get${e}Attributes`,attacher:Dx},{name:e=>`has${e}Attribute`,attacher:Ix},{name:e=>`set${e}Attribute`,attacher:Px},{name:e=>`update${e}Attribute`,attacher:Nx},{name:e=>`remove${e}Attribute`,attacher:Fx},{name:e=>`replace${e}Attributes`,attacher:zx},{name:e=>`merge${e}Attributes`,attacher:Ox},{
name:e=>`update${e}Attributes`,attacher:Gx}];function $x(e){Bx.forEach(function({name:t,attacher:n}){n(e,t("Node"),Th),n(e,t("Source"),Eh),n(e,t("Target"),Lx),n(e,t("Opposite"),_h)})}function Wx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method wi\
th only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function Ux(e,t,n){e.prototype[t]=function(a){let r;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=gt(this,i,o,n),!r)throw new H(`Graph.${t}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(n!==
"mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function jx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find\
 an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Hx(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+
r;if(r=arguments[2],i=arguments[3],o=gt(this,s,l,n),!o)throw new H(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Vx(e,t,n){e.prototype[t]=function(a,r,i){let o;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new ee(`G\
raph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=gt(this,s,l,n),!o)throw new H(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new K(`Graph.${t}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.
attributes,name:r}),this}}function qx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(
`Graph.${t}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Kx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this meth\
od with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!$e(r))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Xx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one yo\
u want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(!$e(r))throw new K(`Graph.${t}: provided attributes are not a plain object.`);return ze(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Yx(e,t,n){e.prototype[t]=function(a,r){let i;if(this.type!=="mixed"&&n!=="mixed"&&n!==this.type)throw new ee(`Graph.${t}: ca\
nnot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new ee(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=gt(this,o,s,n),!i)throw new H(`Graph.${t}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(n!=="mixed")throw new ee(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${t}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new K(`Graph.${t}: provided updater is not a function.`);return i.
attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Zx=[{name:e=>`get${e}Attribute`,attacher:Wx},{name:e=>`get${e}Attributes`,attacher:Ux},{name:e=>`has${e}Attribute`,attacher:jx},{name:e=>`set${e}Attribute`,attacher:Hx},{name:e=>`update${e}Attribute`,attacher:Vx},{name:e=>`remove${e}Attribute`,attacher:qx},{name:e=>`replace${e}Attributes`,attacher:Kx},{name:e=>`merge${e}Attributes`,attacher:Xx},{name:e=>`update${e}Attributes`,attacher:Yx}];function Jx(e){Zx.forEach(function({name:t,attacher:n}){n(e,t("Edge"),"mixed"),n(e,t("DirectedEdge"),"directed"),n(e,t("UndirectedEdge"),"undirected")})}var Qx=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},
{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function e1(e,t,n,a){let r=!1;for(let i in t){if(i===a)continue;let o=t[i];if(r=n(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function t1(e,t,n,a){let r,i,o,s=!1;for(let l in t)if(l!==a){r=t[l];do{if(i=r.source,o=r.target,s=n(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function gl(e,t){let n=Object.keys(e),a=n.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=n[i++];if(o===t){r=void 0;continue}r=e[o]}while(!r);
return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function n1(e,t,n,a){let r=t[n];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function a1(e,t,n,a){let r=t[n];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function pl(e,t){let n=e[t];if(n.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!n)return{done:!0};let r={edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,
targetAttributes:n.target.attributes,undirected:n.undirected};return n=n.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:n.key,attributes:n.attributes,source:n.source.key,target:n.target.key,sourceAttributes:n.source.attributes,targetAttributes:n.target.attributes,undirected:n.undirected}})}}}function r1(e,t){if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let n=t==="undirected"?e.undirectedSize:e.directedSize,a=new Array(n),r=t==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function Ah(e,t,n,a){if(t.size===0)return;let r=n!=="mixed"&&n!==t.type,i=n==="undirected",o,s,l=!1,c=t._edges.values();for(;o=
c.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:d,source:h,target:p}=s;if(l=a(u,d,h.key,p.key,h.attributes,p.attributes,s.undirected),e&&l)return u}}function i1(e,t){if(e.size===0)return ga();let n=t!=="mixed"&&t!==e.type,a=t==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(n&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function ml(e,t,n,a,r,i){let o=t?t1:e1,s;if(n!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||n!=="directed"&&(s=o(e,
r.undirected,i),e&&s))return s}function o1(e,t,n,a){let r=[];return ml(!1,e,t,n,a,function(i){r.push(i)}),r}function s1(e,t,n){let a=ga();return e!=="undirected"&&(t!=="out"&&typeof n.in<"u"&&(a=Kt(a,gl(n.in))),t!=="in"&&typeof n.out<"u"&&(a=Kt(a,gl(n.out,t?void 0:n.key)))),e!=="directed"&&typeof n.undirected<"u"&&(a=Kt(a,gl(n.undirected))),a}function yl(e,t,n,a,r,i,o){let s=n?a1:n1,l;if(t!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||t!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function l1(e,t,n,a,r){let i=[];return yl(!1,e,t,n,a,r,function(o){i.push(o)}),i}function c1(e,t,n,a){let r=ga();return e!=="undirected"&&(typeof n.in<"u"&&t!=="out"&&a in n.in&&(r=Kt(r,pl(
n.in,a))),typeof n.out<"u"&&t!=="in"&&a in n.out&&(t||n.key!==a)&&(r=Kt(r,pl(n.out,a)))),e!=="directed"&&typeof n.undirected<"u"&&a in n.undirected&&(r=Kt(r,pl(n.undirected,a))),r}function u1(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return r1(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new H(`Graph.${n}: could not find the "${i}" node in the graph.`);return o1(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new H(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new H(`Graph.${n}:  could not find the "${o}" target node in the gra\
ph.`);return l1(a,this.multi,r,s,o)}throw new K(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function d1(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,Ah(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let h=this._nodes.get(c);if(typeof h>"u")throw new H(`Graph.${i}: could not find the "${c}" node in the graph.`);return ml(!1,this.multi,a==="mixed"?this.type:a,r,h,d)}if(arguments.length===3){c=""+c,u=""+u;let h=this._nodes.get(c);if(!h)throw new H(`Graph.${i}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new H(`Graph.${i}:  could not find the "${u}" targe\
t node in the graph.`);return yl(!1,a,this.multi,r,h,u,d)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let h=0;a!=="directed"&&(h+=this.undirectedSize),a!=="undirected"&&(h+=this.directedSize),d=new Array(h);let p=0;c.push((g,y,m,v,b,x,k)=>{d[p++]=u(g,y,m,v,b,x,k)})}else d=[],c.push((h,p,g,y,m,v,b)=>{d.push(u(h,p,g,y,m,v,b))});return this[i].apply(this,c),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((h,p,g,y,m,v,b)=>{u(h,p,g,y,m,v,b)&&d.push(h)}),this[i].apply(this,c),d};let l="reduce"+n[0].toUpperCase()+
n.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new K(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new K(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let h=d;return c.push((p,g,y,m,v,b,x)=>{h=u(h,p,g,y,m,v,b,x)}),this[i].apply(this,c),h}}function h1(e,t){let{name:n,type:a,direction:r}=t,i="find"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=
function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,Ah(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new H(`Graph.${i}: could not find the "${l}" node in the graph.`);return ml(!0,this.multi,a==="mixed"?this.type:a,r,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new H(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new H(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return yl(!0,a,this.multi,r,d,c,u)}throw new K(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[o]=function(){let l=Array.
prototype.slice.call(arguments),c=l.pop();return l.push((d,h,p,g,y,m,v)=>c(d,h,p,g,y,m,v)),!!this[i].apply(this,l)};let s="every"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,h,p,g,y,m,v)=>!c(d,h,p,g,y,m,v)),!this[i].apply(this,l)}}function f1(e,t){let{name:n,type:a,direction:r}=t,i=n.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return ga();if(!arguments.length)return i1(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return s1(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}:  could not find the "${o}" so\
urce node in the graph.`);if(!this._nodes.has(s))throw new H(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return c1(a,r,l,s)}throw new K(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function g1(e){Qx.forEach(t=>{u1(e,t),d1(e,t),h1(e,t),f1(e,t)})}var p1=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function $i(){this.A=null,this.B=null}$i.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};$i.prototype.has=function(e){
return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function lr(e,t,n,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,c=s===n?l:s;if(t&&t.has(c.key))continue;let u=r(c.key,c.attributes);if(e&&u)return c.key}}function vl(e,t,n,a,r){if(t!=="mixed"){if(t==="undirected")return lr(e,null,a,a.undirected,r);if(typeof n=="string")return lr(e,null,a,a[n],r)}let i=new $i,o;if(t!=="undirected"){if(n!=="out"){if(o=lr(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(n!=="in"){if(o=lr(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(t!=="directed"&&(o=lr(e,i,a,a.undirected,r),e&&o))return o}function m1(e,t,n){if(e!=="mixed"){if(e==="undirected")return Object.keys(n.undirected);if(typeof t=="string")return Object.keys(n[t])}let a=[];return vl(!1,e,t,n,function(r){a.push(r)}),a}function cr(e,t,n){
let a=Object.keys(n),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(n),{done:!0};let s=n[a[i++]],l=s.source,c=s.target;if(o=l===t?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function y1(e,t,n){if(e!=="mixed"){if(e==="undirected")return cr(null,n,n.undirected);if(typeof t=="string")return cr(null,n,n[t])}let a=ga(),r=new $i;return e!=="undirected"&&(t!=="out"&&(a=Kt(a,cr(r,n,n.in))),t!=="in"&&(a=Kt(a,cr(r,n,n.out)))),e!=="directed"&&(a=Kt(a,cr(r,n,n.undirected))),a}function v1(e,t){let{name:n,type:a,direction:r}=t;e.prototype[n]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new H(`Grap\
h.${n}: could not find the "${i}" node in the graph.`);return m1(a==="mixed"?this.type:a,r,o)}}function b1(e,t){let{name:n,type:a,direction:r}=t,i="forEach"+n[0].toUpperCase()+n.slice(1,-1);e.prototype[i]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${i}: could not find the "${c}" node in the graph.`);vl(!1,a==="mixed"?this.type:a,r,d,u)};let o="map"+n[0].toUpperCase()+n.slice(1);e.prototype[o]=function(c,u){let d=[];return this[i](c,(h,p)=>{d.push(u(h,p))}),d};let s="filter"+n[0].toUpperCase()+n.slice(1);e.prototype[s]=function(c,u){let d=[];return this[i](c,(h,p)=>{u(h,p)&&d.push(h)}),d};let l="reduce"+n[0].toUpperCase()+n.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new K(
`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let h=d;return this[i](c,(p,g)=>{h=u(h,p,g)}),h}}function x1(e,t){let{name:n,type:a,direction:r}=t,i=n[0].toUpperCase()+n.slice(1,-1),o="find"+i;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${o}: could not find the "${c}" node in the graph.`);return vl(!0,a==="mixed"?this.type:a,r,d,u)};let s="some"+i;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+i;e.prototype[l]=function(c,u){return!this[o](c,(h,p)=>!u(h,p))}}function S1(e,t){let{name:n,type:a,direction:r}=t,i=n.
slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return ga();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return y1(a==="mixed"?this.type:a,r,s)}}function k1(e){p1.forEach(t=>{v1(e,t),b1(e,t),x1(e,t),S1(e,t)})}function Ni(e,t,n,a,r){let i=a._nodes.values(),o=a.type,s,l,c,u,d,h,p;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(h=d.target,g=!0,p=r(l.key,h.key,l.attributes,h.attributes,d.key,d.attributes,d.undirected),e&&p)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(t&&l.key>c)){d=u[c];do{if(h=d.target,h.key!==c&&(h=d.source),g=!0,p=r(l.key,h.key,l.attributes,h.attributes,d.key,d.attributes,
d.undirected),e&&p)return d;d=d.next}while(d)}}if(n&&!g&&(p=r(l.key,null,l.attributes,null,null,null,null),e&&p))return null}}function w1(e,t){let n={key:e};return xh(t.attributes)||(n.attributes=ze({},t.attributes)),n}function T1(e,t,n){let a={key:t,source:n.source.key,target:n.target.key};return xh(n.attributes)||(a.attributes=ze({},n.attributes)),e==="mixed"&&n.undirected&&(a.undirected=!0),a}function E1(e){if(!$e(e))throw new K('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new K("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!$e(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function _1(e){
if(!$e(e))throw new K('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new K("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new K("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!$e(e.attributes)||e.attributes===null))throw new K("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new K("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var A1=Rx(),C1=new Set(["directed","undirected","mixed"]),yh=new Set(["domain","_events","_eventsCount","_maxListeners"]),R1=[{name:e=>`${e}Edge`,generateKey:!0},
{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],L1={allowSelfLoops:!0,multi:!1,type:"mixed"};function M1(e,t,n){if(n&&!$e(n))throw new K(`Graph.addNode: invalid attributes. Expecting an object but got "${n}"`);if(t=""+t,n=n||{},e._nodes.has(t))throw new ee(`Graph.addNode: the "${t}" node already exist in the graph.`);let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function vh(e,t,n){let a=new e.NodeDataClass(t,n);return e._nodes.set(t,a),e.emit("nodeAdded",{key:t,attributes:n}),a}function Ch(e,t,n,a,r,i,o,s){if(!a&&e.type==="undir\
ected")throw new ee(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!$e(s))throw new K(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),c=e._nodes.get(o);if(!l)throw new H(`Graph.${t}: source node "${i}" not found.`);if(!c)throw new H(`Graph.${t}: target node "${o}" not found.`);let u={key:null,undirected:a,source:i,
target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new ee(`Graph.${t}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new pa(a,r,l,c,s);e._edges.set(r,d);let h=i===o;return a?(l.undirectedDegree++,c.undirectedDegree++,h&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,h&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=r,e.emit("edgeAdded",u),r}function D1(e,t,n,a,r,i,o,s,l){if(!a&&
e.type==="undirected")throw new ee(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new ee(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new K(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!$e(s))throw new K(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&i===o)throw new ee(`Graph.${t}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to \
false.`);let u=e._nodes.get(i),d=e._nodes.get(o),h,p;if(!n&&(h=e._edges.get(r),h)){if((h.source.key!==i||h.target.key!==o)&&(!a||h.source.key!==o||h.target.key!==i))throw new ee(`Graph.${t}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${h.source.key}", "${h.target.key}").`);p=h}if(!p&&!e.multi&&u&&(p=a?u.undirected[o]:u.out[o]),p){let b=[p.key,!1,!1,!1];if(l?!c:!s)return b;if(l){let x=p.attributes;p.attributes=c(x),e.emit("edgeAttributesUpdated",{type:"replace",key:p.key,attributes:p.attributes})}else ze(p.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:p.key,attributes:p.attributes,data:s});return b}s=s||{},l&&c&&(s=c(s));let g={key:null,undirected:a,source:i,target:o,attributes:s};if(n)r=e._edgeKeyGenerator();else if(r=
""+r,e._edges.has(r))throw new ee(`Graph.${t}: the "${r}" edge already exists in the graph.`);let y=!1,m=!1;u||(u=vh(e,i,{}),y=!0,i===o&&(d=u,m=!0)),d||(d=vh(e,o,{}),m=!0),h=new pa(a,r,u,d,s),e._edges.set(r,h);let v=i===o;return a?(u.undirectedDegree++,d.undirectedDegree++,v&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,v&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?h.attachMulti():h.attach(),a?e._undirectedSize++:e._directedSize++,g.key=r,e.emit("edgeAdded",g),[r,!0,y,m]}function fa(e,t){e._edges.delete(t.key);let{source:n,target:a,attributes:r}=t,i=t.undirected,o=n===a;i?(n.undirectedDegree--,a.undirectedDegree--,o&&(n.undirectedLoops--,e._undirectedSelfLoopCount--)):(n.outDegree--,a.inDegree--,o&&(n.directedLoops--,e._directedSelfLoopCount--)),
e.multi?t.detachMulti():t.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:r,source:n.key,target:a.key,undirected:i})}var ce=class e extends bh.EventEmitter{constructor(t){if(super(),t=ze({},L1,t),typeof t.multi!="boolean")throw new K(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!C1.has(t.type))throw new K(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new K(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let n=t.type==="mixed"?Sh:t.type==="directed"?kh:wh;ft(this,"NodeDataClass",n);let a="geid_"+A1()+"_",r=0,i=()=>{let o;do o=a+r++;while(this.
_edges.has(o));return o};ft(this,"_attributes",{}),ft(this,"_nodes",new Map),ft(this,"_edges",new Map),ft(this,"_directedSize",0),ft(this,"_undirectedSize",0),ft(this,"_directedSelfLoopCount",0),ft(this,"_undirectedSelfLoopCount",0),ft(this,"_edgeKeyGenerator",i),ft(this,"_options",t),yh.forEach(o=>ft(this,o,this[o])),Tt(this,"order",()=>this._nodes.size),Tt(this,"size",()=>this._edges.size),Tt(this,"directedSize",()=>this._directedSize),Tt(this,"undirectedSize",()=>this._undirectedSize),Tt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Tt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Tt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Tt(this,"multi",this._options.multi),Tt(this,"type",this._options.type),Tt(this,"allow\
SelfLoops",this._options.allowSelfLoops),Tt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,n){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.out.hasOwnProperty(n):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,n){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+t,r=this._edges.get(
a);return!!r&&r.undirected}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?a.undirected.hasOwnProperty(n):!1}throw new K(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,n){if(arguments.length===1){let a=""+t;return this._edges.has(a)}else if(arguments.length===2){t=""+t,n=""+n;let a=this._nodes.get(t);return a?typeof a.out<"u"&&a.out.hasOwnProperty(n)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(n):!1}throw new K(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,n){if(this.type==="un\
directed")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(t);if(!a)throw new H(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new H(`Graph.directedEdge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||void 0;if(r)return r.key}undirectedEdge(t,n){if(this.type==="directed")return;if(t=""+t,n=""+n,this.multi)throw new ee("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(t);if(!a)throw new H(`Graph.undire\
ctedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new H(`Graph.undirectedEdge: could not find the "${n}" target node in the graph.`);let r=a.undirected&&a.undirected[n]||void 0;if(r)return r.key}edge(t,n){if(this.multi)throw new ee("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(n))throw new H(`Graph.edge: could not find the "${n}" target node in the graph.`);let r=a.out&&a.out[n]||a.undirected&&a.undirected[n]||void 0;if(r)return r.key}areDirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(
`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in||n in a.out}areOutNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.out}areInNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:n in a.in}areUndirectedNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:n in a.undirected}areNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(
`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(n in a.in||n in a.out)||this.type!=="directed"&&n in a.undirected}areInboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.in||this.type!=="directed"&&n in a.undirected}areOutboundNeighbors(t,n){t=""+t,n=""+n;let a=this._nodes.get(t);if(!a)throw new H(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&n in a.out||this.type!=="directed"&&n in a.undirected}inDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type===
"undirected"?0:n.inDegree}outDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree}directedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree}undirectedDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree}inboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="\
undirected"&&(a+=n.inDegree),a}outboundDegree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.outDegree),a}degree(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.degree: could not find the "${t}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=n.undirectedDegree),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree),a}inDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree-n.directedLoops}outDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)
throw new H(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.outDegree-n.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:n.inDegree+n.outDegree-n.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:n.undirectedDegree-n.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in \
the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree,r+=n.directedLoops),a-r}outboundDegreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.outDegree,r+=n.directedLoops),a-r}degreeWithoutSelfLoops(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=n.undirectedDegree,r+=n.undirectedLoops*2),this.type!=="undirected"&&(a+=n.inDegree+n.outDegree,r+=n.directedLoops*
2),a-r}source(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.source: could not find the "${t}" edge in the graph.`);return n.source.key}target(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.target: could not find the "${t}" edge in the graph.`);return n.target.key}extremities(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.extremities: could not find the "${t}" edge in the graph.`);return[n.source.key,n.target.key]}opposite(t,n){t=""+t,n=""+n;let a=this._edges.get(n);if(!a)throw new H(`Graph.opposite: could not find the "${n}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(t===r)return i;if(t===i)return r;throw new H(`Graph.opposite: the "${t}" node is not attached to the "${n}" edge (${r}, ${i}).`)}hasExtremity(t,n){t=""+t,n=""+n;let a=this.
_edges.get(t);if(!a)throw new H(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return a.source.key===n||a.target.key===n}isUndirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return n.undirected}isDirected(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!n.undirected}isSelfLoop(t){t=""+t;let n=this._edges.get(t);if(!n)throw new H(`Graph.isSelfLoop: could not find the "${t}" edge in the graph.`);return n.source===n.target}addNode(t,n){return M1(this,t,n).key}mergeNode(t,n){if(n&&!$e(n))throw new K(`Graph.mergeNode: invalid attributes. Expecting an object but got "${n}"`);t=""+t,n=n||{};let a=this._nodes.get(t);return a?
(n&&(ze(a.attributes,n),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:a.attributes,data:n})),[t,!1]):(a=new this.NodeDataClass(t,n),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:n}),[t,!0])}updateNode(t,n){if(n&&typeof n!="function")throw new K(`Graph.updateNode: invalid updater function. Expecting a function but got "${n}"`);t=""+t;let a=this._nodes.get(t);if(a){if(n){let i=a.attributes;a.attributes=n(i),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:a.attributes})}return[t,!1]}let r=n?n({}):{};return a=new this.NodeDataClass(t,r),this._nodes.set(t,a),this.emit("nodeAdded",{key:t,attributes:r}),[t,!0]}dropNode(t){t=""+t;let n=this._nodes.get(t);if(!n)throw new H(`Graph.dropNode: could not find the "${t}" node in the graph.`);let a;if(this.
type!=="undirected"){for(let r in n.out){a=n.out[r];do fa(this,a),a=a.next;while(a)}for(let r in n.in){a=n.in[r];do fa(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in n.undirected){a=n.undirected[r];do fa(this,a),a=a.next;while(a)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:n.attributes})}dropEdge(t){let n;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(n=gt(this,a,r,this.type),!n)throw new H(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(t=""+t,n=this._edges.get(t),!n)throw new H(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return fa(this,n),this}dropDirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge\
 by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,n=""+n;let a=gt(this,t,n,"directed");if(!a)throw new H(`Graph.dropDirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return fa(this,a),this}dropUndirectedEdge(t,n){if(arguments.length<2)throw new ee("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new ee("Graph.dropUndirectedEdge: cannot use a {source,target} combo when drop\
ping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=gt(this,t,n,"undirected");if(!a)throw new H(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${n}" edge in the graph.`);return fa(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let t=this._nodes.values(),n;for(;n=t.next(),n.done!==!0;)n.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,n){return this._attributes[t]=n,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,n){
if(typeof n!="function")throw new K("Graph.updateAttribute: updater should be a function.");let a=this._attributes[t];return this._attributes[t]=n(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!$e(t))throw new K("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!$e(t))throw new K("Graph.mergeAttributes: provided attributes are not a plain object.");return ze(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,
data:t}),this}updateAttributes(t){if(typeof t!="function")throw new K("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,n){if(typeof t!="function")throw new K("Graph.updateEachNodeAttributes: expecting an updater function.");if(n&&!mh(n))throw new K("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=t(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:n||null})}updateEachEdgeAttributes(t,n){if(typeof t!="function")throw new K("Graph.updateEachEdgeAttributes: expec\
ting an updater function.");if(n&&!mh(n))throw new K("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=t(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:n||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new K("Graph.forEachAdjacencyEntry: expecting a callback.");Ni(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new K("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Ni(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new K("Graph.forEachAssymetricA\
djacencyEntry: expecting a callback.");Ni(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new K("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Ni(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new K("Graph.forEachNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)}findNode(t){if(typeof t!="function")throw new K("Graph.findNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return r.key}mapNodes(t){if(typeof t!="function")throw new K("Graph.mapNode: expecting a callback.");let n=this._nodes.values(),a,r,i=new Array(this.
order),o=0;for(;a=n.next(),a.done!==!0;)r=a.value,i[o++]=t(r.key,r.attributes);return i}someNode(t){if(typeof t!="function")throw new K("Graph.someNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,t(r.key,r.attributes))return!0;return!1}everyNode(t){if(typeof t!="function")throw new K("Graph.everyNode: expecting a callback.");let n=this._nodes.values(),a,r;for(;a=n.next(),a.done!==!0;)if(r=a.value,!t(r.key,r.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new K("Graph.filterNodes: expecting a callback.");let n=this._nodes.values(),a,r,i=[];for(;a=n.next(),a.done!==!0;)r=a.value,t(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(t,n){if(typeof t!="function")throw new K("Graph.reduceNodes: expecting a call\
back.");if(arguments.length<2)throw new K("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=n,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=t(a,o.key,o.attributes);return a}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let n=t.next();if(n.done)return n;let a=n.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),n=0;this._nodes.forEach((r,i)=>{t[n++]=w1(i,r)});let a=new Array(this._edges.size);return n=0,this._edges.forEach((r,i)=>{a[n++]=T1(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.
allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:a}}import(t,n=!1){if(t instanceof e)return t.forEachNode((l,c)=>{n?this.mergeNode(l,c):this.addNode(l,c)}),t.forEachEdge((l,c,u,d,h,p,g)=>{n?g?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):g?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!$e(t))throw new K("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!$e(t.attributes))throw new K("Graph.import: invalid attributes. Expecting a plain object.");n?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let a,r,i,o,s;if(t.nodes){if(i=t.nodes,!Array.isArray(i))throw new K("Graph.import: invalid nodes. Expecting an array.");
for(a=0,r=i.length;a<r;a++){o=i[a],E1(o);let{key:l,attributes:c}=o;n?this.mergeNode(l,c):this.addNode(l,c)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=t.edges,!Array.isArray(i))throw new K("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],_1(s);let{source:c,target:u,attributes:d,undirected:h=l}=s,p;"key"in s?(p=n?h?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:h?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,p.call(this,s.key,c,u,d)):(p=n?h?this.mergeUndirectedEdge:this.mergeDirectedEdge:h?this.addUndirectedEdge:this.addDirectedEdge,p.call(this,c,u,d))}}return this}nullCopy(t){let n=new e(ze({},this._options,t));return n.replaceAttributes(ze({},this.getAttributes())),n}emptyCopy(t){let n=this.nullCopy(t);return this.
_nodes.forEach((a,r)=>{let i=ze({},a.attributes);a=new n.NodeDataClass(r,i),n._nodes.set(r,a)}),n}copy(t){if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new ee(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new ee("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new ee("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that do\
es not because this would mean losing information about the current graph.");let n=this.emptyCopy(t),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,Ch(n,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,ze({},i.attributes));return n}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let t={};this._nodes.forEach((i,o)=>{t[o]=i.attributes});let n={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",c=i.source.key,u=i.target.key,d;i.undirected&&c>u&&(d=c,c=u,u=d);let h=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[h]>"u"?a[h]=0:a[h]++,l+=`${a[h]}. `):l+=`[${o}]: `,l+=h,n[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!yh.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);
return r.attributes=this._attributes,r.nodes=t,r.edges=n,ft(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ce.prototype[Symbol.for("nodejs.util.inspect.custom")]=ce.prototype.inspect);R1.forEach(e=>{["add","merge","update"].forEach(t=>{let n=e.name(t),a=t==="add"?Ch:D1;e.generateKey?ce.prototype[n]=function(r,i,o){return a(this,n,!0,(e.type||this.type)==="undirected",null,r,i,o,t==="update")}:ce.prototype[n]=function(r,i,o,s){return a(this,n,!1,(e.type||this.type)==="undirected",r,i,o,s,t==="update")}})});$x(ce);Jx(ce);g1(ce);k1(ce);var Fi=class extends ce{constructor(t){let n=ze({type:"directed"},t);if("multi"in n&&n.multi!==!1)throw new K("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="directed")throw new K('Directed\
Graph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},zi=class extends ce{constructor(t){let n=ze({type:"undirected"},t);if("multi"in n&&n.multi!==!1)throw new K("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(n.type!=="undirected")throw new K('UndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Oi=class extends ce{constructor(t){let n=ze({multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(n)}},Gi=class extends ce{constructor(t){let n=ze({type:"directed",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiDirectedGraph.from: inconsistent indication that the graph should be simp\
le in given options!");if(n.type!=="directed")throw new K('MultiDirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}},Bi=class extends ce{constructor(t){let n=ze({type:"undirected",multi:!0},t);if("multi"in n&&n.multi!==!0)throw new K("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(n.type!=="undirected")throw new K('MultiUndirectedGraph.from: inconsistent "'+n.type+'" type in given options!');super(n)}};function ma(e){e.from=function(t,n){let a=ze({},t.options,n),r=new e(a);return r.import(t),r}}ma(ce);ma(Fi);ma(zi);ma(Oi);ma(Gi);ma(Bi);ce.Graph=ce;ce.DirectedGraph=Fi;ce.UndirectedGraph=zi;ce.MultiGraph=Oi;ce.MultiDirectedGraph=Gi;ce.MultiUndirectedGraph=Bi;ce.InvalidArgumentsGraphError=K;ce.NotFoundGraphError=
H;ce.UsageGraphError=ee;function Ui(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function ji(e,t){if(e){if(typeof e=="string")return Ui(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ui(e,t):void 0}}function I1(e){if(Array.isArray(e))return e}function P1(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var a,r,i,o,s=[],l=!0,c=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;l=!1}else for(;!(l=(a=i.call(n)).done)&&(s.push(a.value),s.length!==t);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(c)throw r}}
return s}}function N1(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,t){return I1(e)||P1(e,t)||ji(e,t)||N1()}function U(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=ji(e))||t&&e&&typeof e.length=="number"){n&&(e=n);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var l=n.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw i}}}}function et(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function hr(e,t,n){return e[0]=t,e[4]=typeof n=="number"?n:t,e}function bl(e,t){var n=Math.sin(t),a=Math.cos(t);return e[0]=a,e[1]=n,e[3]=-n,e[4]=a,e}function xl(e,t,n){return e[6]=t,e[7]=n,e}function Yt(e,t){var n=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=t[0],h=t[1],p=t[2],g=t[3],y=t[4],m=t[5],v=t[6],b=t[7],x=t[8];return e[0]=d*n+h*i+p*l,e[1]=d*a+h*o+p*c,e[2]=d*r+h*s+p*u,e[3]=g*n+y*i+m*l,e[4]=g*a+y*o+m*c,e[5]=g*r+y*s+m*u,e[6]=v*n+b*i+x*l,e[7]=
v*a+b*o+x*c,e[8]=v*r+b*s+x*u,e}function Hi(e,t){var n=Math.cos(t),a=Math.sin(t);return{x:n*e.x+a*e.y,y:-a*e.x+n*e.y}}function Nn(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],c=t.x,u=t.y;return{x:c*a+u*i+s*n,y:c*r+u*o+l*n}}function Rh(e,t){var n=e.height/e.width,a=t.height/t.width;return n<1&&a>1||n>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/n,n))}function Zt(e,t,n,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,c=t.width,u=t.height,d=et(),h=Math.min(c,u)-2*a,p=Rh(t,n);return r?(Yt(d,xl(et(),s,l)),Yt(d,hr(et(),o)),Yt(d,bl(et(),i)),Yt(d,hr(et(),c/h/2/p,u/h/2/p))):(Yt(d,hr(et(),2*(h/c)*p,2*(h/u)*p)),Yt(d,bl(et(),-i)),Yt(d,hr(et(),1/o)),Yt(d,xl(et(),-s,-l))),d}function Sl(e,t,n){var a=Nn(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),
r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/n.width}function Vi(e,t,n,a,r){var i=Math.floor(t/r*a),o=Math.floor(e.drawingBufferHeight/r-n/r*a);return[i,o]}var ya={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"\
#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"\
#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",
wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Lh=new Int8Array(4),Wi=new Int32Array(Lh.buffer,0,1),Mh=new Float32Array(Lh.buffer,
0,1),F1=/^\s*rgba?\s*\(/,z1=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function fr(e){var t=0,n=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in ya)return fr(ya[i]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),n=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),n=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(F1.test(e)){var o=e.match(z1);o&&(t=+o[1],n=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:t,g:n,b:a,a:r}}function gr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=fr(e),a=n.r,r=n.g,i=n.b,o=n.a;return t?[a/255*o,r/255*
o,i/255*o,o]:[a/255,r/255,i/255,o]}var va={};for(dr in ya)va[dr]=tt(ya[dr]),va[ya[dr]]=va[dr];var dr;function Dh(e,t,n,a,r){return Wi[0]=a<<24|n<<16|t<<8|e,r&&(Wi[0]=Wi[0]&4278190079),Mh[0]}function tt(e){if(e=e.toLowerCase(),typeof va[e]<"u")return va[e];var t=fr(e),n=t.r,a=t.g,r=t.b,i=t.a;i=i*255|0;var o=Dh(n,a,r,i,!0);return va[e]=o,o}function Jt(e,t){Mh[0]=tt(e);var n=Wi[0];t&&(n=n|16777216);var a=n&255,r=n>>8&255,i=n>>16&255,o=n>>24&255;return[a,r,i,o]}function Fn(e){var t=e>>>8&255,n=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|n<<8|t)>>>0}function qi(e,t,n,a){return(n<<24|t<<16|e<<8|a)>>>0}function kl(e,t,n,a,r,i){var o=Vi(e,n,a,r,i),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),h=d[0],
p=d[1],g=d[2],y=d[3];return[h,p,g,y]}function wl(e){var t=fr(e),n=t.r,a=t.g,r=t.b,i=t.a,o=(n/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),c=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function O1(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Nh(e){var t=O1(e,"string");return typeof t=="symbol"?t:t+""}function D(e,t,n){return(t=Nh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ih(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function j(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ih(Object(
n),!0).forEach(function(a){D(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ih(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ie(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Ph(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Nh(a.key),a)}}function oe(e,t,n){return t&&Ph(e.prototype,t),n&&Ph(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function zn(e){return zn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},zn(e)}function Fh(){try{var e=!Boolean.prototype.
valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Fh=function(){return!!e})()}function G1(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function B1(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return G1(e)}function Te(e,t,n){return t=zn(t),B1(e,Fh()?Reflect.construct(t,n||[],zn(e).constructor):t.apply(e,n))}function Tl(e,t){return Tl=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Tl(e,t)}function Ee(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{
value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Tl(e,t)}function $1(e){if(Array.isArray(e))return Ui(e)}function W1(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function U1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(e){return $1(e)||W1(e)||ji(e)||U1()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},re(e)}function Et(e){return re(e)==="object"&&e!==null&&"attribute"in e}function dn(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function pr(e){var t,n=WebGL2RenderingContext,a=n.UNSIGNED_BYTE,r=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!Et(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(wl(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function mr(e,t){if(typeof e=="string"){var n=gr(e).map(function(c){return c.toFixed(6)}),a=se(n,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function hn(e){var t=e?.color;if(t===void 0){var n=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:n,uniforms:[],attributes:[]}}var a=mr(t,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function yr(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function vr(e){var t=e??{},n=t.segments,a=n===void 0?32:n,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Wh=Pe(un());function zh(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function Oh(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var br={shapes:[dn()],variables:{},layers:[pr()],label:{},backdrop:{},labelAttachments:{}},ba={paths:[yr(),vr()],extremities:[],variables:{},layers:[hn()],defaultHead:"none",defaultTail:"none",label:{}},Ki=["nodes","topNodes"],Xi=["edges","topEdges"],Yi=[].concat(Xi,Ki),Gh={nodes:br,edges:ba,depthLayers:J(Yi)};var j1=function(t){return t},H1=function(t){return t*t},V1=function(t){return t*(2-t)},q1=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},K1=function(t){return t*t*t},X1=function(t){return--t*t*t+1},Y1=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},Z1=function(t){return t===0?0:Math.pow(2,10*(t-1))},J1=function(t){return t===1?1:1-Math.pow(2,-10*t)},Q1=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},El={linear:j1,quadraticIn:H1,quadraticOut:V1,quadraticInOut:q1,cubicIn:K1,cubicOut:X1,cubicInOut:Y1,exponentialIn:Z1,exponentialOut:J1,exponentialInOut:Q1};function Zi(e){return e?typeof e=="function"?e:El[e]:El.linear}function Al(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Uh(e){return typeof e=="function"}function jh(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function Hh(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function Vh(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var eS={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},tS={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},nS={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function qh(e){return j(j({},eS),e)}function Kh(e){return j(j({},tS),e)}function Cl(e){return j(j({},nS),e)}var aS={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"i\
sHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},rS={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Qi={nodes:j(j({},aS),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:j(j({},rS),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function iS(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function oS(e){return"dict"in e}function eo(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(n){return t[n]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function sS(e,t){var n=t[e.attribute];return n===void 0?e.defaultValue:n}function lS(e,t,n){var a,r,i,o,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(r=e.maxValue)!==null&&r!==void 0?r:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var h=(l-c)/(u-c);h=Math.max(0,Math.min(1,h));var p=Zi(e.easing);h=p(h);
var g=(i=e.min)!==null&&i!==void 0?i:0,y=(o=e.max)!==null&&o!==void 0?o:1;return g+h*(y-g)}function cS(e,t){var n=t[e.attribute];if(n===void 0)return e.defaultValue;var a=String(n);return a in e.dict?e.dict[a]:e.defaultValue}function uS(e,t,n){return oS(e)?cS(e,t):iS(e)?lS(e,t):sS(e,t)}function Xh(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(n){return!!t[n]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(n){var a=se(n,2),r=a[0],i=a[1];return t[r]===i}):!1}function Ji(e,t,n,a,r,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(jh(e)){var o=e.when(t,n,a,r)?e.then:e.else;return o===void 0?i:Ji(o,t,n,a,r,i)}if(Hh(e)){var s=eo(e.whenState,n)?e.then:e.else;return s===void 0?i:Ji(s,t,n,a,r,i)}if(Vh(e)){var l=Xh(e.whenData,t)?e.then:
e.else;return l===void 0?i:Ji(l,t,n,a,r,i)}if(Uh(e)){var c=e(t,n,a,r);return c??i}if(Al(e)){var u=uS(e,t);return u??i}return e}function _t(e){if(e==null)return"static";if(jh(e))return"graph-state";if(Hh(e)){var t=_t(e.then),n=e.else!==void 0?_t(e.else):"static";return pt("item-state",pt(t,n))}if(Vh(e)){var a=_t(e.then),r=e.else!==void 0?_t(e.else):"static";return pt(a,r)}return Uh(e)?"graph-state":(Al(e),"static")}function pt(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function Rl(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],n="static",a=null,r=null,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.
values(l);c<u.length;c++)for(var d=u[c],h=0,p=Object.values(d);h<p.length;h++){var g=p[h];n=pt(n,_t(g))}else if("matchState"in s&&"cases"in s){n=pt(n,"item-state");for(var y=s.cases,m=0,v=Object.values(y);m<v.length;m++)for(var b=v[m],x=0,k=Object.values(b);x<k.length;x++){var S=k[x];n=pt(n,_t(S))}}else if("when"in s&&"then"in s)n="graph-state";else if("whenState"in s){n=pt(n,"item-state");var w=s.then;if(w&&re(w)==="object")for(var E=0,_=Object.values(w);E<_.length;E++){var T=_[E];n=pt(n,_t(T))}var C=s.else;if(C&&re(C)==="object")for(var I=0,A=Object.values(C);I<A.length;I++){var M=A[I];n=pt(n,_t(M))}}else if("whenData"in s){var L=s.then;if(L&&re(L)==="object")for(var P=0,B=Object.values(L);P<B.length;P++){var F=B[P];n=pt(n,_t(F))}var z=s.else;if(z&&re(z)==="object")for(var O=0,W=Object.values(
z);O<W.length;O++){var X=W[O];n=pt(n,_t(X))}}else for(var q=0,ae=Object.entries(s);q<ae.length;q++){var Q=se(ae[q],2),ne=Q[0],wt=Q[1];if(!Ml.has(ne)&&(n=pt(n,_t(wt)),(ne==="x"||ne==="y")&&Al(wt))){var Ze=wt.attribute;ne==="x"&&!a&&(a=Ze),ne==="y"&&!r&&(r=Ze)}}}}catch(qt){i.e(qt)}finally{i.f()}return{dependency:n,xAttribute:a,yAttribute:r}}var Qt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transpar\
ent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Ll={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Ml=new Set(["when","whenState","whenData","then","else"]),Bh=Object.keys(Qt),dS=Object.values(Qt),$h=Object.keys(Ll),hS=Object.values(Ll);function xa(e,t,n,a,r,i,o){for(var s in t){var l;if(!Ml.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Ji(t[s],n,a,r,i,c)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function Yh(e,t,n,a,r,i,o){var s=U(t),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in
c&&"cases"in c){var u,d=String((u=n[c.matchData])!==null&&u!==void 0?u:""),h=c.cases;d in h&&xa(e,h[d],n,a,r,i,o)}else if("matchState"in c&&"cases"in c){var p,g=String((p=a[c.matchState])!==null&&p!==void 0?p:""),y=c.cases;g in y&&xa(e,y[g],n,a,r,i,o)}else if("when"in c&&"then"in c){var m=c.when;if(!m(n,a,r,i))continue;xa(e,c.then,n,a,r,i,o)}else if("whenState"in c&&"then"in c){if(!eo(c.whenState,a))continue;xa(e,c.then,n,a,r,i,o)}else if("whenData"in c&&"then"in c){if(!Xh(c.whenData,n))continue;xa(e,c.then,n,a,r,i,o)}else xa(e,c,n,a,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Dl(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=Bh.length;l<c;l++)s[Bh[l]]=dS[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,h,p,g;return s.x=
(u=t.x)!==null&&u!==void 0?u:0,s.y=(d=t.y)!==null&&d!==void 0?d:0,o.size=(h=t.size)!==null&&h!==void 0?h:10,o.color=(p=t.color)!==null&&p!==void 0?p:"#666",o.label=(g=t.label)!==null&&g!==void 0?g:"",o}var y=Array.isArray(e)?e:[e];return Yh(s,y,t,n,a,r,Qt),o}function Il(e,t,n,a,r,i){for(var o=i||{},s=o,l=0,c=$h.length;l<c;l++)s[$h[l]]=hS[l];if(!e){var u,d,h;return o.size=(u=t.size)!==null&&u!==void 0?u:1,o.color=(d=t.color)!==null&&d!==void 0?d:"#ccc",o.label=(h=t.label)!==null&&h!==void 0?h:"",o}var p=Array.isArray(e)?e:[e];return Yh(s,p,t,n,a,r,Ll),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function fS(e,t,n){var a,r;if(e==null)return n;if(typeof e=="function")return(a=e(t))!==null&&a!==void 0?a:n;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(t),l=s?o.then:o.else;
return l===void 0?n:typeof l=="function"?(i=l(t))!==null&&i!==void 0?i:n:l??n}if(re(e)==="object"&&"whenState"in e){var c,u=e,d=eo(u.whenState,t),h=d?u.then:u.else;return h===void 0?n:typeof h=="function"?(c=h(t))!==null&&c!==void 0?c:n:h??n}return(r=e)!==null&&r!==void 0?r:n}function Pl(e,t){var n={};if(!e)return n;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(t),l=s?o.then:o.else;l&&re(l)==="object"&&_l(n,l,t)}else if("whenState"in o&&"then"in o){var c=eo(o.whenState,t),u=c?o.then:o.else;u&&re(u)==="object"&&_l(n,u,t)}else _l(n,o,t)}}catch(d){r.e(d)}finally{r.f()}return n}function _l(e,t,n){for(var a=0,r=Object.entries(t);a<r.length;a++){var i=se(r[a],2),o=i[0],s=i[1];Ml.has(o)||(e[o]=fS(s,n))}}var to=(function(e){
function t(){var n;return ie(this,t),n=Te(this,t),n.rawEmitter=n,n}return Ee(t,e),oe(t)})(Wh.EventEmitter);var Zh=Gh;function Nl(e,t){var n=t.size;if(n!==0){var a=e.length;e.length+=n;var r=0;t.forEach(function(i){e[a+r]=i,r++})}}function Jh(e){e=e||{};for(var t=0,n=arguments.length<=1?0:arguments.length-1;t<n;t++){var a=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];a&&Object.assign(e,a)}return e}function Sa(e,t){for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&t[n]!==e[n])return!0;return!1}function Qh(e,t){var n=e,a=t;for(var r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&n[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==n[i])return!1;return!0}function On(e,t,n){n?e.add(t):e.delete(t)}var tf=Pe(At());var nf={easing:"quadraticInOut",duration:150};function fn(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function Fl(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function no(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function zl(e,t,n){var a=e[t];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(n<i.offset||n>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(n===i.offset)i.offset++,i.count--;else if(n===i.offset+i.count-1)i.count--;else{var o=n+1,s=i.offset+i.count-o;i.count=n-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function Ol(e,t,n){if(!e[t]){e[t]=[{offset:n,count:1}];return}for(var a=e[t],r=a.length,i=0;i<a.length;i++)if(n<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===n,c=s&&n+1===s.offset;
l&&c?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(r,0,{offset:n,count:1})}function af(e){if(!(0,tf.default)(e))throw new Error("Sigma: invalid graph instance.")}function ao(e){var t=se(e.x,2),n=t[0],a=t[1],r=se(e.y,2),i=r[0],o=r[1],s=Math.max(a-n,o-i),l=(a+n)/2,c=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(h){return{x:.5+(h.x-l)/s,y:.5+(h.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var ro={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,
labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function io(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,n=e.maxCameraRatio;if(typeof t=="number"&&typeof n=="number"&&n<t)throw new Error(
"Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function rf(e){return Jh({},ro,e)}var gS=new Set(["italic","oblique"]),pS=new Set(["bold","bolder","lighter"]);function oo(e){for(var t="normal",n="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(gS.has(s))n=s,i=o+1;else if(pS.has(s)||/^\d{3}$/.test(s))t=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:t,style:n}}function ka(e,t,n){var a=document.createElement(e);if(t)for(var r in t)a.style[r]=t[r];if(n)for(var i in n)a.setAttribute(i,n[i]);return a}function xr(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var hf=Pe(un());function mS(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,n=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!n)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function fo(e){var t=0;return e.forEach(function(n){return t+=mS(n)}),t}function ff(e,t,n){var a=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,r=t.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(r,n),t.compileShader(r);var i=t.getShaderParameter(r,t.COMPILE_STATUS);if(!i){var o=t.getShaderInfoLog(r);throw t.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(n))}return r}function po(e,t){return ff("VERTEX",e,t)}function mo(e,t){return ff("FRAGMENT",e,t)}function yo(e,t){var n=e.createProgram();if(n===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=t.length;a<r;a++)e.attachShader(n,t[a]);e.linkProgram(n);var i=e.getProgramParameter(n,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error("loadProgram: error while linking the program: ".concat(o))}return n}function Gl(e){var t=e.gl,n=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;t.deleteShader(r),t.deleteShader(i),t.deleteProgram(a),t.deleteBuffer(n)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var go=new Map,gf=new Map,yS=0;function Ul(e,t){var n,a=(n=e.variables)===null||n===void 0||(n=n[t.source||
t.name.replace(/^a_/,"")])===null||n===void 0?void 0:n.default,r=typeof a=="number"?a:typeof t.defaultValue=="number"?t.defaultValue:0;return le(r)}function Er(e,t,n){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[t,n].concat(J(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),J(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function vS(e){var t,n=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(o){
var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Ul(e,o))}),i=[].concat(J(a),J(r));return i.length>0&&(n+="#"+i.join("#")),n}function pf(e){var t=vS(e);if(!go.has(t)){var n={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(n[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}go.set(t,{shape:e,uniformValues:n,slug:t}),gf.set(t,yS++)}return t}function Ta(e){var t;return(t=gf.get(e))!==null&&t!==void 0?t:-1}function mf(e){var t=[],n=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(n.has("rotate2D")?l=l.replace(r,""):n.add("rotate2D")),t.push(l)}}}catch(c){i.e(c)}finally{i.f()}return t.join(`
`)}function yf(){return mf(Array.from(go.values()).map(function(e){return e.shape}))}function vf(e){var t=Array.from(go.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var n=t.map(function(a,r){var i=se(a,2),o=i[0],s=i[1].shape,l=Er(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Ul(s,c)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(n,`
    default: return length(uv) - size;
  }
}
`)}function vo(e){return mf(e)}function Ea(e){return J(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function bf(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var n=function(d){return Er(d,"uv","size")},a=function(d){var h,p;return(h=d.inradiusFactorGLSL)!==null&&h!==void 0?h:le((p=d.inradiusFactor)!==null&&p!==void 0?p:1)};if(e.length===1){var r=e[0];return`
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
`)}var Bn={right:0,left:1,above:2,below:3,over:4},$n=5,bo=3,jl=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,_a=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Hl=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,xf=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Sf=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,kf=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,wf=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Vl=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,xo=2,Nt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xo,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),mn=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xo,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Tf=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(xo,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),Wn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Ef(e,t){var n=function(o){return Er(o,"uv","size")};if(e.length===1)return{code:of(n(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(t?t[o]:o,": return ").concat(n(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(n(e[0]),`;
  }
}
int g_shapeId;
`).concat(of("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function of(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function bS(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=zn(e))!==null;);return e}function Bl(){return Bl=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,n){var a=bS(e,t);if(a){var r=Object.getOwnPropertyDescriptor(a,t);return r.get?r.get.call(arguments.length<3?e:n):r.value}},Bl.apply(null,arguments)}function Oe(e,t,n,a){var r=Bl(zn(1&a?e.prototype:e),t,n);return 2&a&&typeof r=="function"?function(i){return r.apply(n,i)}:r}var xS=1024,SS=1.5,_f=-1,_r=(function(){function e(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:xS;ie(this,e),D(this,"texture",null),D(this,"dirty",!1),D(this,"dirtyRangeStart",1/0),D(this,"dirtyRangeEnd",-1),D(this,"indexMap",new Map),D(this,"freeIndices",[]),D(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),
this.TEXELS_PER_ITEM=n,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(n){var a=n*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,n))))}},{key:"createTexture",value:function(){var n=this.gl;this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.textureWidth,this.textureHeight,0,n.RGBA,n.FLOAT,this.data),n.texParameteri(
n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null)}},{key:"resize",value:function(n){if(!(n<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(n*SS)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(n){var a=this.indexMap.get(n);if(a!==void 0)return a;var r;return this.freeIndices.
length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(n,r),r}},{key:"free",value:function(n){var a=this.indexMap.get(n);if(a!==void 0){this.indexMap.delete(n),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(n){var a;return(a=this.indexMap.get(n))!==null&&a!==void 0?a:-1}},{key:"has",value:function(n){return this.indexMap.has(n)}},{key:"markDirty",value:function(n){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,n),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,n+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var n=this.gl,a=this.textureWidth;n.activeTexture(n.TEXTURE0),n.bindTexture(n.
TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(r,c),h=Math.min(i,u);if(d<h){var p=d-c,g=h-d,y=this.data.subarray(d*4,h*4);n.texSubImage2D(n.TEXTURE_2D,0,p,l,g,1,n.RGBA,n.FLOAT,y)}}n.bindTexture(n.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){
return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function mt(e){
var t={},n={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in t||(t[u]=a,n[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:t,specs:n}}var So=(function(e){function t(n,a,r){var i;return ie(this,t),i=Te(this,t,[n,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return Ee(t,e),oe(t,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&
this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(_r);function ko(e,t,n){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var d=t.offsets[u];if(d!==void 0){var h=n?.get(i);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(h!=null&&h.getAttributeData)})}}}}catch(p){s.e(p)}finally{s.f()}}return a}function wo(e,t,n,a,r,i){n.fill(0);for(var o=0,s=e.length;o<s;o++){
var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=r.get(l.sourceIndex-i);u=d.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var h=typeof u=="string"?u:l.defaultColor||a,p=Jt(h),g=se(p,4),y=g[0],m=g[1],v=g[2],b=g[3];n[c]=y/255,n[c+1]=m/255,n[c+2]=v/255,n[c+3]=b/255}else if(l.size===1)n[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var x=Array.isArray(u)?u:null;if(x)for(var k=0;k<l.size;k++){var S;n[c+k]=(S=x[k])!==null&&S!==void 0?S:0}}}}var so=["r","g","b","a"];function wa(e,t){var n=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(n);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,c=t.textureWidthUniform,u=t.textureSamplerUniform,
d=t.outputPrefix,h=d===void 0?"v_":d,p=[];p.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),p.push("");for(var g=0;g<r;g++)p.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(c,");")),p.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(g,", 0);"));p.push("");for(var y=[],m=function(){var k=b[v],S=a[k],w=n[k],E=Math.floor(w/4),_=w%4,T="".concat(s,"Texel").concat(E),C="".concat(s,"Texel").concat(E+1),I="".concat(s,"Fetched_").concat(k);if(S.size===1)p.push("  float ".concat(I," = ").concat(T,".").concat(so[_],";"));else if(S.size===4&&_===0)p.push("  vec4 ".concat(I," = ").concat(T,";"));else{var A=_+S.size;if(A<=4){var M="v\
ec".concat(S.size),L=so.slice(_,A).join("");p.push("  ".concat(M," ").concat(I," = ").concat(T,".").concat(L,";"))}else{var P=S.size===4?"vec4":"vec".concat(S.size),B=so.slice(_).map(function(O){return"".concat(T,".").concat(O)}),F=so.slice(0,A-4).map(function(O){return"".concat(C,".").concat(O)}),z=[].concat(J(B),J(F)).join(", ");p.push("  ".concat(P," ").concat(I," = ").concat(P,"(").concat(z,");"))}}y.push("  ".concat(h).concat(k," = ").concat(I,";"))},v=0,b=o;v<b.length;v++)m();return{fetchCode:p.join(`
`),varyingAssignments:y.join(`
`)}}function ql(e,t,n){if(!(!t||n.type==="sampler2D"))switch(n.type){case"float":e.uniform1f(t,n.value);break;case"int":case"bool":e.uniform1i(t,n.value);break;case"vec2":e.uniform2fv(t,n.value);break;case"vec3":e.uniform3fv(t,n.value);break;case"vec4":e.uniform4fv(t,n.value);break;case"mat3":e.uniformMatrix3fv(t,!1,n.value);break;case"mat4":e.uniformMatrix4fv(t,!1,n.value);break}}var kS=D(D(D(D(D(D(D(D({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function lo(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var yn=(function(){function e(t,n,a){ie(this,e),D(this,"floats",new Float32Array),D(this,"ints",new Uint32Array),D(this,"constantArray",new Float32Array),D(this,"capacity",0),D(this,"verticesCount",0),D(this,"bufferGeneration",0),D(this,"uploadedGeneration",new Map),D(this,"constantBufferGeneration",0),D(this,"uploadedConstantGeneration",new Map),D(this,"renderOffset",0),D(this,"renderCount",-1),D(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),D(this,"shadersLogged",!1),D(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRI\
BUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=fo(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",t,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,lo(r.VERTEX_SHADER_SOURCE),lo(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=fo(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<
this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){Gl(this.normalProgram),this.pickProgram&&Gl(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(n,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=po(a,r),c=mo(a,i),u=yo(a,[l,c]),d={};this.UNIFORMS.forEach(function(g){var y=a.getUniformLocation(
u,g);y&&(d[g]=y)});var h={};this.ATTRIBUTES.forEach(function(g){h[g.name]=a.getAttribLocation(u,g.name)});var p;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){h[g.name]=a.getAttribLocation(u,g.name)}),p=a.createBuffer(),p===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:n,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:p||{},uniformLocations:d,attributeLocations:h,isPicking:n==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(n){var a=this,r=0,i=n.gl,o=n.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,n.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!1)}),this.uploadedConstantGeneration.get(n.constantBuffer)!==this.constantBufferGeneration){
var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(n.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,n.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.
bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=a.bindAttribute(u,n,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(n){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,n)})}},{key:"bindAttribute",value:function(n,a,r,i){var o=kS[n.type];if(typeof o!=
"number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(n.type,'"'));var s=a.attributeLocations[n.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:fo(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,n.size,n.type,n.normalized||!1,c,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return n.size*o}},{key:"unbindAttribute",value:function(n,a,r){var i=a.attributeLocations[n.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(n){n!==this.capacity&&(this.capacity=n,this.verticesCount=this.VERTICES*n,this.floats=new Float32Array(this.isInstanced?
this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(n,a){var r;ql(a.gl,(r=a.uniformLocations[n.name])!==null&&r!==void 0?r:null,n)}},{key:"renderProgram",value:function(n,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(n,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(n,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=
!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:lo(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:lo(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(n,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&n.pickingFrameBuffer){var s=Math.ceil(n.width*n.pixelRatio/n.downSizingRatio),l=Math.ceil(n.height*n.pixelRatio/n.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,n.pickingFrameBuffer),
o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(n,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,n.width*n.pixelRatio,n.height*n.pixelRatio)}}}},{key:"drawWebGL",value:function(n,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(n,0,this.VERTICES,o):i.drawArrays(n,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),vn=2,Ar=7,Af={below:0,above:1,left:2,right:3};function wS(){var e=`#version 300 es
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

`.concat(Nt,`
`).concat(mn,`
`).concat(Wn,`
`).concat(Vl,`
`).concat(_a,`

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
  float gap = `).concat(vn.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var TS=`#version 300 es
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
`;function ES(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:$n,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=wS(),d=TS,h=(function(p){function g(){var y;ie(this,g);for(var m=arguments.length,v=new Array(m),b=0;b<m;b++)v[b]=arguments[b];return y=Te(this,g,[].concat(v)),D(y,"totalCount",0),D(y,"bufferCapacity",0),y}return Ee(g,p),oe(g,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,v=m.FLOAT,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTex\
ture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,v){var b=this.floats,x=m*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,
b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(m,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,m.matrix),b.uniform2f(x.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,m.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,m.sizeRatio),b.uniform1f(x.u_correctionRatio,m.correctionRatio),b.uniform1f(x.u_cameraAngle,m.cameraAngle),b.uniform1f(x.u_pixelRatio,m.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/c(m.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,m.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,m.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),b.uniform1i(
x.u_atlasTexture,Ar)}},{key:"reallocateAttachments",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),Oe(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])})(yn);return D(h,"labelMargin",l),new h(e,t,n)}var gn=5;function To(e,t){return[].concat(J(t),J(e.map(function(n){var a;return{attributes:(a=n.attributes)!==null&&a!==void 0?a:[]}})))}function Aa(e,t){var n=mt(To(e,t)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),r={},i={},
o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=n.offsets[l],i[l]=n.specs[l]}}catch(c){o.e(c)}finally{o.f()}return j(j({},n),{},{offsets:r,specs:i})}function Cf(e,t){var n=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=t.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||a.has(p.name)?!1:(a.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),o=To(e,t),s=new Set,l=o.flatMap(function(p){return p.attributes}).filter(function(p){var g=p.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(p){var g=p.name.replace(/^a_/,""),y=p.size===1?"float":"vec".concat(p.size);return"out ".concat(y," v_").concat(g,";")}).join(`
`),c=wa(mt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,h=`#version 300 es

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
`).concat(Nt,`
`).concat(mn,`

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
`);return h}function Rf(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=t.map(function(g,y){var m="layer_".concat(g.name),v=[].concat(J(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),J(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(m,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=t.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),c=new Set,u=To(e,t).flatMap(function(g){return g.attributes}).filter(function(g){var y=g.name.replace(/^a_/,"");return c.has(y)?!1:(c.add(y),!0)}).map(function(g){var y=g.name.replace(/^a_/,""),m=g.size===1?"float":"vec".concat(g.size);return"in ".concat(m," v_").concat(y,";")}).join(`
`),d=vo(e),h=bf(e,n),p=`#version 300 es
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
`);return p}function Lf(e,t){var n=new Set;return n.add("u_matrix"),n.add("u_sizeRatio"),n.add("u_correctionRatio"),n.add("u_cameraAngle"),n.add("u_pickingPadding"),n.add("u_nodeDataTexture"),n.add("u_nodeDataTextureWidth"),n.add("u_layerAttributeTexture"),n.add("u_layerAttributeTextureWidth"),n.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),t.forEach(function(a){a.uniforms.forEach(function(r){return n.add(r.name)})}),Array.from(n)}function Mf(e){var t=WebGL2RenderingContext,n=t.UNSIGNED_BYTE,a=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:n,normalized:!0},{name:"a_opacity",size:1,type:a}]}function $l(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:Cf(
t,n),fragmentShader:Rf(t,n,a,i),uniforms:Lf(t,n),attributes:Mf()}}function Df(e,t,n){var a=Aa(e,t),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(n," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function If(e){var t,n,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=wa(Aa(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(c,u){var d,h=i?i[u]:u;return"    case ".concat(h,": inradiusFactor = ").concat(le((d=c.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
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
`.concat(Df(a,r,"out"),`

`).concat(Nt,`
`).concat(mn,`
`).concat(Wn,`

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

  `).concat(jl,`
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
`);return l}function Pf(e){var t=e.shapes,n=e.layers,a=e.shapeGlobalIds,r=vo(t),i=Ea(t).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=function(p){return Er(p,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(o(t[0]),";");else{var l=t.map(function(h,p){var g=a?a[p]:p;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(h),"; break;")}).join(`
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
`.concat(Df(t,n,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(xf,`
`).concat(Sf,`
`).concat(kf,`
`).concat(wf,`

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
`);return d}function Nf(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],n=U(Ea(e)),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.includes(r.name)||t.push(r.name)}}catch(i){n.e(i)}finally{n.f()}return t}function Ff(e){return{vertexShader:If(e),fragmentShader:Pf(e),uniforms:Nf(e.shapes)}}function zf(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provide\
d in 'shapes'");var h=(r=s.margin)!==null&&r!==void 0?r:5,p=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:c,shapeGlobalIds:d},y=Ff(g),m=(function(v){function b(){var x;ie(this,b);for(var k=arguments.length,S=new Array(k),w=0;w<k;w++)S[w]=arguments[w];return x=Te(this,b,[].concat(S)),D(x,"totalBackdropCount",0),D(x,"bufferCapacity",0),x}return Ee(b,v),oe(b,[{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,S=k.FLOAT,w=k.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:w,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positio\
nMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(k,S){var w=this.floats,E=this.STRIDE,_=k*E;w[_++]=S.nodeIndex,w[_++]=S.labelWidth,w[_++]=S.labelHeight,w[_++]=S.textHeight,w[_++]=Bn[S.position],w[_++]=S.labelAngle,w[_++]=S.backdropColor[0],w[_++]=S.backdropColor[1],w[_++]=S.backdropColor[2],w[_++]=S.backdropColor[3],w[_++]=S.backdropShadowColor[0],w[_++]=
S.backdropShadowColor[1],w[_++]=S.backdropShadowColor[2],w[_++]=S.backdropShadowColor[3],w[_++]=S.backdropShadowBlur,w[_++]=S.backdropPadding,w[_++]=S.backdropBorderColor[0],w[_++]=S.backdropBorderColor[1],w[_++]=S.backdropBorderColor[2],w[_++]=S.backdropBorderColor[3],w[_++]=S.backdropBorderWidth,w[_++]=S.backdropCornerRadius,w[_++]=S.backdropLabelPadding,w[_++]=S.backdropArea,w[_++]=S.labelBoxOffset[0],w[_++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(k,S){var w=S.gl,E=S.uniformLocations;w.uniformMatrix3fv(E.u_matrix,!1,k.matrix),w.uniform1f(E.u_sizeRatio,k.sizeRatio),w.uniform1f(E.u_correctionRatio,k.correctionRatio),w.uniform1f(E.u_cameraAngle,k.cameraAngle),w.uniform2f(E.u_resolution,k.width*k.pixelRatio,k.height*k.pixelRatio),w.uniform1f(E.u_pixelRatio,k.pixelRatio),w.uniform1f(
E.u_labelMargin,b.labelMargin),w.uniform1f(E.u_zoomLabelSizeRatio,1/p(k.zoomRatio)),w.uniform1f(E.u_labelPixelSnapping,k.labelPixelSnapping),w.uniform1i(E.u_nodeDataTexture,k.nodeDataTextureUnit),w.uniform1i(E.u_nodeDataTextureWidth,k.nodeDataTextureWidth),w.uniform1i(E.u_nodeFrameTexture,k.nodeFrameTextureUnit),w.uniform1i(E.u_nodeFrameTextureWidth,k.nodeFrameTextureWidth);var _=u();E.u_layerAttributeTexture&&_&&(_.bind(gn),w.uniform1i(E.u_layerAttributeTexture,gn),w.uniform1i(E.u_layerAttributeTextureWidth,_.getTextureWidth()),w.uniform1i(E.u_layerAttributeTexelsPerNode,_.getTexelsPerItem()));var T=U(Ea(l)),C;try{for(T.s();!(C=T.n()).done;){var I=C.value;this.setTypedUniform(I,S)}}catch(A){T.e(A)}finally{T.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===
0}},{key:"drawWebGL",value:function(k,S){var w=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?w.drawArraysInstanced(k,0,this.VERTICES,this.totalBackdropCount):w.drawArrays(k,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(k){this.totalBackdropCount=k,k>this.bufferCapacity&&(this.bufferCapacity=Math.max(k,Math.ceil(this.bufferCapacity*1.5)||10),Oe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(yn);return D(m,"labelMargin",h),new m(e,t,n)}var Kl=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Te(this,t,[].concat(r)),D(n,"totalCharacterCount",0),D(n,"bufferCapacity",0),n}return Ee(t,e),oe(t,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,
s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(r+l,i,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Oe(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(yn);function _S(){var e=`#version 300 es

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

`.concat(Nt,`
`).concat(mn,`
`).concat(Wn,`
`).concat(Vl,`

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

  `).concat(jl,`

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
`);return e}var AS=`#version 300 es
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
`;function CS(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:$n,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=_S(),d=(function(h){function p(){var g;ie(this,p);for(var y=arguments.length,m=new Array(y),v=0;v<y;v++)m[v]=arguments[v];return g=Te(this,p,[].concat(m)),D(g,"totalCount",0),D(g,"bufferCapacity",0),g}return Ee(p,h),oe(p,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:AS,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_node\
DataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,m){var v=this.floats,b=this.ints,x=y*this.STRIDE;v[x++]=m.nodeIndex,b[x++]=m.id,v[x++]=m.color,v[x++]=m.labelWidth,v[x++]=m.labelHeight,v[x++]=m.textHeight,v[x++]=m.positionMode,v[x++]=m.labelAngle,v[x++]=m.padding}},{key:"setUnifo\
rms",value:function(y,m){var v=m.gl,b=m.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_labelMargin,p.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,y.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,y.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,y.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,y.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasN\
othingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,m){var v=m.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Oe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(yn);return D(d,"labelMargin",l),new d(e,t,n)}var Pt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Sr=2,wr=1e20;function RS(e,t,n,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(n," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.
textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function LS(e,t,n,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(t),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,h=s.actualBoundingBoxRight,p=Math.ceil(c),g=Math.ceil(d),y=Math.max(0,Math.min(o-n,Math.ceil(d)+Math.ceil(h))),m=Math.min(o-n,p+Math.ceil(u)),v=y+2*n,b=m+2*n,x=Math.max(v*b,0),k=new Uint8ClampedArray(x),S={data:k,width:v,height:b,glyphWidth:y,glyphHeight:m,glyphTop:p,glyphLeft:g,glyphAdvance:l};if(y===0||m===0)return S;var w=e.gridInner,E=e.gridOuter;i.clearRect(n,n,y,m),i.fillText(t,n+g,n+p);var _=i.getImageData(n,n,y,m);E.fill(wr,0,x),w.fill(0,
0,x);for(var T=0;T<m;T++)for(var C=0;C<y;C++){var I=_.data[4*(T*y+C)+3]/255;if(I!==0){var A=(T+n)*v+C+n;if(I===1)E[A]=0,w[A]=wr;else{var M=.5-I;E[A]=M>0?M*M:0,w[A]=M<0?M*M:0}}}sf(E,0,0,v,b,v,e.f,e.v,e.z),sf(w,n,n,y,m,v,e.f,e.v,e.z);for(var L=0;L<x;L++){var P=Math.sqrt(E[L])-Math.sqrt(w[L]);k[L]=Math.round(255-255*(P/a+r))}return S}function sf(e,t,n,a,r,i,o,s,l){for(var c=t;c<t+a;c++)lf(e,n*i+c,i,r,o,s,l);for(var u=n;u<n+r;u++)lf(e,u*i+t,1,a,o,s,l)}function lf(e,t,n,a,r,i,o){i[0]=0,o[0]=-wr,o[1]=wr,r[0]=e[t];for(var s=1,l=0,c=0;s<a;s++){r[s]=e[t+s*n];var u=s*s;do{var d=i[l];c=(r[s]-r[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,i[l]=s,o[l]=c,o[l+1]=wr}for(var h=0,p=0;h<a;h++){for(;o[p+1]<h;)p++;var g=i[p],y=h-g;e[t+h*n]=r[g]+y*y}}var Gn=(function(e){function t(){var n,a=arguments.length>0&&
arguments[0]!==void 0?arguments[0]:{};return ie(this,t),n=Te(this,t),D(n,"fonts",new Map),D(n,"textures",[]),D(n,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),D(n,"pendingGlyphs",[]),D(n,"debounceTimer",null),n.options=j(j({},Pt),a),n.canvas=document.createElement("canvas"),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n.ctx=n.canvas.getContext("2d",{willReadFrequently:!0}),n.measureCanvas=document.createElement("canvas"),n.measureCtx=n.measureCanvas.getContext("2d"),n.textures.push(n.ctx.getImageData(0,0,1,1)),n}return Ee(t,e),oe(t,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=RS(this.options.fontSize,
a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.
measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},
{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,h=u.charCode,p=this.fonts.get(d);if(!(!p||p.glyphs.has(h))){var g=String.fromCodePoint(h),y=LS(p.generator,g,i,o,s),m=y.width,v=y.height;this.cursor.x+m+Sr>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Sr,this.cursor.rowHeight=0),this.cursor.y+v+Sr>r&&(this.finalizeCurrentTexture(),this.cursor=
{x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=y.data,x=new Uint8ClampedArray(m*v*4),k=0;k<b.length;k++){var S=k*4;x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=b[k]}var w=new ImageData(x,m,v);this.ctx.putImageData(w,this.cursor.x,this.cursor.y);var E={charCode:h,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-i,bearingY:y.glyphTop+i,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};p.glyphs.set(h,E),this.cursor.x+=m+Sr,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(_){l.e(_)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"fina\
lizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+Sr),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(hf.EventEmitter);D(Gn,"ATLAS_UPDATED_EVENT","atlasUpdated");var MS=Pt.fontSize;function Of(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(MS),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Nt,`
`).concat(mn,`
`).concat(Wn,`
`).concat(Hl,`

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
`);return t}function Gf(){var e=`#version 300 es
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
`;return e}function Bf(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function $f(){return{vertexShader:Of(),fragmentShader:Gf(),uniforms:Bf()}}function Wf(e,t,n,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:$n,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=$f(),d=(function(h){function p(g,y,m){var v,b,x,k;if(ie(this,p),k=Te(this,p,[g,y,m]),D(k,"atlasTexture",null),D(k,"atlasNeedsUpdate",!1),D(k,"labelGlyphCache",new Map),k.atlasFontSize=Pt.fontSize*xr(),k.atlasManager=new Gn({fontSize:k.atlasFontSize}),
k.gamma=.025,k.sdfBuffer=Pt.cutoff,k.atlasTexture=g.createTexture(),!k.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,k.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),k.atlasManager.on(Gn.ATLAS_UPDATED_EVENT,function(){k.atlasNeedsUpdate=!0});var S={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return k.defaultFontKey=k.atlasManager.registerFont(
S),k}return Ee(p,h),oe(p,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:b,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,
-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(y);return}var v=m.text,b=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],k=[],S=0,w=0,E=0,_=U(v),T;try{for(_.s();!(T=_.n()).done;){var C=T.value,I=C.codePointAt(0);if(I===void 0){x.push(void 0),k.push(S);continue}var A=this.atlasManager.getGlyph(I,b);x.push(A),k.push(S),A&&(S+=A.advance,w=Math.max(w,A.bearingY),E=Math.max(E,A.atlasHeight-A.bearingY))}}catch(M){_.e(M)}finally{_.f()}this.labelGlyphCache.set(y,{glyphs:x,xOffsets:k,totalWidth:S,totalHeight:w+E,verticalCenterOffset:(w-E)/2})}},{key:"processCharacter",value:function(y,m,v,b){var x=this.floats,k=this.STRIDE,S=y*k,w=this.labelGlyphCache.get(m.parentKey);if(!w||!w.glyphs[b]){for(var E=0;E<
k;E++)x[S+E]=0;return}var _=w.glyphs[b],T=w.xOffsets[b],C=m.size/this.atlasFontSize,I=tt(m.color),A=S;x[A++]=m.nodeIndex,x[A++]=(T+_.bearingX)*C,x[A++]=-_.bearingY*C,x[A++]=_.atlasWidth*C,x[A++]=_.atlasHeight*C,x[A++]=_.atlasX,x[A++]=_.atlasY,x[A++]=_.atlasWidth,x[A++]=_.atlasHeight,x[A++]=I,x[A++]=m.margin,x[A++]=Bn[m.position],x[A++]=w.totalWidth*C,x[A++]=m.size,x[A++]=w.verticalCenterOffset*C,x[A++]=w.totalHeight*C,x[A++]=m.labelAngle}},{key:"processLabel",value:function(y,m,v){return this.prepareLabelGlyphs(y,v),Oe(p,"processLabel",this,3)([y,m,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,m=this.atlasManager.getTextures();if(m.length!==0){var v=m[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,
v.width,v.height,0,y.RGBA,y.UNSIGNED_BYTE,v.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,m){var v=m.gl,b=m.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,
y.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,y.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/p.zoomToLabelSizeRatioFunction(y.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,m){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Oe(p,"renderProgram",this,3)([y,m])}},{key:"registerFont",value:function(y){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont(
{family:y,weight:m,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,m,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,k=0,S=0,w=U(y),E;try{for(w.s();!(E=w.n()).done;){var _=E.value,T=_.codePointAt(0);if(T!==void 0){var C=this.atlasManager.getGlyph(T,b);C&&(x+=C.advance,k=Math.max(k,C.bearingY),S=Math.max(S,C.atlasHeight-C.bearingY))}}}catch(A){w.e(A)}finally{w.f()}var I=m/this.atlasFontSize;return{width:x*I,height:m,textHeight:(k+S)*I}}},{key:"ensureGlyphsReady",value:function(y,m){var v=m||this.defaultFontKey,b=U(y),x;try{for(b.s();!(x=b.n()).done;){var k=x.value;this.atlasManager.ensureGlyphs(k,v)}}catch(S){b.e(S)}finally{b.f()}this.
atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Oe(p,"kill",this,3)([])}}])})(Kl);return D(d,"labelMargin",l),D(d,"zoomToLabelSizeRatioFunction",c),new d(e,t,n)}var DS=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function IS(e,t,n){var a=vo(e),r=Ea(e).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=Ef(e,n),o=i.code,s=i.multiShape,l=Aa(e,t),c=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),u=wa(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,h=u.varyingAssignments,p=`#version 300 es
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

`).concat(Nt,`
`).concat(mn,`
`).concat(a,`
`).concat(o,`
`).concat(Hl,`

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
`);return p}var Xl=(function(){function e(t,n){ie(this,e),D(this,"uniformLocations",{});var a=n.shapes,r=n.layers,i=n.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=Ea(a),this.hasAttributeData=Object.keys(Aa(a,r).offsets).length>0,this.vertexShader=po(t,IS(a,r,i)),this.fragmentShader=mo(t,DS),this.program=yo(t,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(J(this.shapeUniforms.map(function(v){return v.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=t.getUniformLocation(
this.program,c)}}catch(v){s.e(v)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),h;try{for(d.s();!(h=d.n()).done;){var p=se(h.value,2),g=p[0],y=p[1],m=t.getAttribLocation(this.program,g);m>=0&&(t.enableVertexAttribArray(m),t.vertexAttribPointer(m,1,t.FLOAT,!1,u,y))}}catch(v){d.e(v)}finally{d.f()}t.bindVertexArray(null)}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,n.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(
l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(gn),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,gn),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;ql(s,this.uniformLocations[d.name],d)}}catch(h){c.e(h)}finally{c.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),
s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.fragmentShader),n.deleteBuffer(this.buffer),n.deleteVertexArray(this.vao)}}])})();D(Xl,"FLOATS_PER_POINT",3);function Yl(e,t,n,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(E,_){var T=pf(E);_===0&&(d=T),c[E.name]=_,u[_]=Ta(T)});var h=J(a.layers),p=$l({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),g=Wf(e,null,n,{label:s}),y=zf(e,null,n,{shapes:l,layers:h,getAttributeTexture:function(){return w.getAttributeTexture()},label:s,shapeGlobalIds:l.length>
1?u:void 0}),m=CS(e,t,n,{label:s}),v=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?ES(e,null,n,{label:s}):null,b=new Xl(e,{shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0}),x=To(l,h),k=mt(x),S=(i=(function(E){function _(T,C,I){var A;ie(this,_),A=Te(this,_,[T,C,I]),D(A,"layerLifecycles",new Map),D(A,"layersNeedingRegeneration",new Set),D(A,"attrDescriptors",[]),A._pickingBuffer=C;var M=S.layerTextures.get(T);M||(M=new So(T,k),S.layerTextures.set(T,M)),A.layerAttributeTexture=M;var L=S.textureRefCounts.get(T)||0;S.textureRefCounts.set(T,L+1),A.packedAttributeData=new Float32Array(k.floatsPerItem),h.forEach(function(B,F){if(B.lifecycle){var z={gl:T,renderer:{refresh:function(){return I.refresh()}},getUniformLocation:function(X){return T.getUniformLocation(A.normalProgram.program,
X)},requestShaderRegeneration:function(){A.layersNeedingRegeneration.add(F)},requestRefresh:function(){I.refresh()}},O=B.lifecycle(z);A.layerLifecycles.set(F,O)}}),A.layerLifecycles.forEach(function(B){var F;(F=B.init)===null||F===void 0||F.call(B)});var P=new Map;return A.layerLifecycles.forEach(function(B,F){B.getAttributeData&&P.set(F,B)}),A.attrDescriptors=ko(x,k,P),A}return Ee(_,E),oe(_,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,I=C.FLOAT,A=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:A,UNIFORMS:p.uniforms,ATTRIBUTES:p.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:I}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;
if(this.layersNeedingRegeneration.size!==0){h=h.map(function(F,z){if(C.layersNeedingRegeneration.has(z)){var O=C.layerLifecycles.get(z);if(O!=null&&O.regenerate){var W=O.regenerate();return j(j({},W),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),p=$l({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var I=this.normalProgram.gl,A=this.normalProgram,M=A.program,L=A.buffer,P=A.vertexShader,B=A.fragmentShader;I.deleteProgram(M),I.deleteBuffer(L),I.deleteShader(P),I.deleteShader(B),this.normalProgram=this.getProgramInfo("normal",I,p.vertexShader,p.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){
this.layerAttributeTexture.upload()}},{key:"process",value:function(C,I,A,M){var L=I*this.STRIDE;if(A.visibility==="hidden"){for(var P=L+this.STRIDE;L<P;L++)this.floats[L]=0;this.floats[I*this.STRIDE]=_f;return}this.processVisibleItem(Fn(C),L,A,M)}},{key:"processVisibleItem",value:function(C,I,A,M){var L,P=this.floats,B=this.ints;if(P[I++]=M,B[I++]=C,P[I++]=(L=A.opacity)!==null&&L!==void 0?L:1,k.floatsPerItem!==0){var F=this.packedAttributeData;wo(this.attrDescriptors,A,F,A.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(M,F)}}},{key:"setUniforms",value:function(C,I){var A=this,M=I.gl,L=I.uniformLocations;L.u_matrix&&M.uniformMatrix3fv(L.u_matrix,!1,C.matrix),L.u_sizeRatio&&M.uniform1f(L.u_sizeRatio,C.sizeRatio),L.u_correctionRatio&&M.uniform1f(L.u_correctionRatio,
C.correctionRatio),L.u_pickingPadding&&M.uniform1f(L.u_pickingPadding,C.nodePickingPadding),L.u_cameraAngle&&M.uniform1f(L.u_cameraAngle,C.cameraAngle),L.u_nodeDataTexture&&M.uniform1i(L.u_nodeDataTexture,C.nodeDataTextureUnit),L.u_nodeDataTextureWidth&&M.uniform1i(L.u_nodeDataTextureWidth,C.nodeDataTextureWidth),L.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(gn),M.uniform1i(L.u_layerAttributeTexture,gn)),L.u_layerAttributeTextureWidth&&M.uniform1i(L.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),L.u_layerAttributeTexelsPerNode&&M.uniform1i(L.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(P){P.uniforms.forEach(function(B){A.setTypedUniform(B,I)})}),h.forEach(function(P){P.uniforms.forEach(function(B){
A.setTypedUniform(B,I)})})}},{key:"render",value:function(C,I,A){this.maybeRegenerateShaders(),Oe(_,"render",this,3)([C,I,A])}},{key:"renderProgram",value:function(C,I){var A=I.gl,M=I.program;A.useProgram(M),I===this.normalProgram&&this.layerLifecycles.forEach(function(L){var P;(P=L.beforeRender)===null||P===void 0||P.call(L)}),Oe(_,"renderProgram",this,3)([C,I])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(A){var M;(M=A.kill)===null||M===void 0||M.call(A)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,I=(S.textureRefCounts.get(C)||1)-1;I<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(C),S.textureRefCounts.delete(C)):S.textureRefCounts.set(C,I),Oe(_,"kill",this,3)([])}}])})(yn),D(i,"layerTextures",new WeakMap),D(i,"textureRefCounts",new WeakMap),
i),w=new S(e,null,n);return{nodeProgram:w,labelProgram:g,backdropProgram:y,labelBackgroundProgram:m,attachmentProgram:v,framePass:b,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var pn=6;function Cr(e){var t=e.offsets,n=e.specs,a=e.floatsPerItem,r=Object.keys(t);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(p){var g=n[p].size===1?"float":"vec".concat(n[p].size);return"".concat(g," v_").concat(p,";")}),l=s.map(function(p){return"out ".concat(p)}).join(`
`),c=s.map(function(p){return"in ".concat(p)}).join(`
`),u=wa(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,h=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:h}}function PS(e){return`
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
`)}function NS(e){return`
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
`)}function Uf(e){return`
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
`)}function Zl(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function FS(e){return`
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
`)}function zS(e){return`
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
`)}function OS(e){return`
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
`)}function GS(e){return`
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
`)}function co(e,t){var n=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return n.test(e)}function jf(e,t){var n=[];return co(t,"path_".concat(e,"_length"))||n.push(FS(e)),co(t,"path_".concat(e,"_closest_t"))||n.push(zS(e)),co(t,"path_".concat(e,"_distance"))||n.push(OS(e)),co(t,"path_".concat(e,"_t_at_distance"))||n.push(GS(e)),n.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(n.join(`
`)):""}function Hf(e){var t,n,a,r=e.paths,i=e.layers,o=(t=e.extremities)!==null&&t!==void 0?t:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(n=e.defaultHead)!==null&&n!==void 0?n:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var Vf=WebGL2RenderingContext,Tr=Vf.FLOAT,cf=Vf.UNSIGNED_BYTE;function BS(e,t,n){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth",
"u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Jl(e){var t=new Set,n=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t.has(i.name)||(t.add(i.name),n.push("// Path: ".concat(i.name)),n.push(i.glsl),n.push(Uf(i.name)),n.push(jf(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return n.join(`

`)}function $S(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push("// Extremity: ".concat(r.name)),t.push(r.glsl)}}catch(i){n.e(i)}finally{n.f()}return t.join(`

`)}var WS=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function US(e,t){var n=t.queryName,a=t.pathFunc,r=t.returnType,i=t.params,o=t.args;if(e.length===1)return"".concat(r,"\
 ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Ql(e){return WS.map(function(t){return US(e,t)}).join(`

`)}function jS(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(n,a){return"    case ".concat(a,": return extremity_").concat(n.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function HS(e){var t=[],n=U(e),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;t.push(PS(r.name)),t.push(NS(r.name))}}catch(s){n.e(s)}finally{n.f()}if(e.length===1)t.push(`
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

`)}function VS(e,t,n,a,r){var i=mt([].concat(J(e),J(n))),o=Cr(i),s=Aa(a,r),l=Object.keys(s.offsets),c=function(E){var _=s.specs[E].size;return _===1?"float":"vec".concat(_)},u=l.map(function(w){return"".concat(c(w)," v_source_").concat(w,`;
`).concat(c(w)," v_target_").concat(w,";")}).join(`
`),d=wa(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),h=wa(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),p=l.map(function(w){return"".concat(c(w)," g_").concat(w,";")}).join(`
`),g=l.map(function(w){return"  g_".concat(w," = v_source_").concat(w,";")}).join(`
`),y=l.map(function(w){return"  g_".concat(w," = v_target_").concat(w,";")}).join(`
`),m=new Set,v=[],b=function(E){m.has(E.name)||(m.add(E.name),v.push("uniform ".concat(E.type," ").concat(E.name,";")))};e.forEach(function(w){return w.uniforms.forEach(b)}),t.forEach(function(w){return w.uniforms.forEach(b)});var x=t.map(function(w){return le(w.widthFactor)}).join(", "),k=Math.max.apply(Math,J(e.map(function(w){return w.minBodyLengthRatio||0}))),S=`#version 300 es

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
`).concat(Nt,`
`).concat(mn,`

// Shape SDFs for node boundary clamping
`).concat(yf(),`
`).concat(vf(new Set(l)),`

// Path functions
`).concat(Jl(e),`
`).concat(Ql(e),`
`).concat(HS(e),`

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
  float minBodyLengthRatio = `).concat(le(k),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(g,`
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
`);return S}var uo=0,uf=1,ho=2;function qS(e,t,n){var a=[];n&&(a.push([uo,0,-1],[uo,0,1]),a.push([uo,1,-1],[uo,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([uf,i,-1],[uf,i,1])}return t&&(a.push([ho,0,-1],[ho,0,1]),a.push([ho,1,-1],[ho,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Tr},{name:"a_zoneT",size:1,type:Tr},{name:"a_side",size:1,type:Tr}],verticesPerEdge:a.length}}function KS(e,t,n,a){var r=mt([].concat(J(e),J(n))),i=Cr(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(
function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)});var u=a.map(function(m){var v=m.size===1?"float":"vec".concat(m.size);return"in ".concat(v," ").concat(m.name,";")}).join(`
`),d=t.map(function(m){return le(m.widthFactor)}).join(", "),h=Math.max.apply(Math,J(e.map(function(m){return m.minBodyLengthRatio||0}))),p=n.some(function(m){return m.needsNodeColors}),g=e.some(function(m){return m.needsNodeSize}),y=`#version 300 es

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
`).concat(Jl(e),`

// Path selector functions
`).concat(Ql(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Nt,`
`).concat(p?Tf:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(Wn,`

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
  float minBodyLengthRatio = `).concat(le(h),`;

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
`);return y}function XS(e,t,n,a){var r=mt([].concat(J(e),J(n))),i=Cr(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)});var u=t.map(function(v){var b;return le((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),d=function(b){var x,k;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):le((x=(k=t[0])===null||k===void 0?void 0:k.baseRatio)!==null&&x!==void 0?x:.5)},h=t.some(function(v){return Et(v.length)?
!0:v.length>0}),p=n.some(function(v){return v.needsNodeColors}),g=e.some(function(v){return v.needsNodeSize}),y=n.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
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
`).concat(Jl(e),`

// Path selector functions
`).concat(Ql(e),`

// All extremity functions
`).concat($S(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(jS(t),`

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
`);return m}function YS(e,t,n){var a=Et(t.length)?!0:t.length>0,r=Et(n.length)?!0:n.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return qS(e.segments,a,r)}function Wl(e){var t,n=Hf(e),a=n.paths,r=n.extremities,i=n.layers,o=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var h=d.value,p=U(r),g;try{for(p.s();!(g=p.n()).done;){var y=g.value,m=U(r),v;try{for(m.s();!(v=m.n()).done;){var b=v.value,x="".concat(h.name,":").concat(y.name,":").concat(b.name),k=YS(h,y,b);s.set(x,k.verticesPerEdge),l.set(x,k.data);var S=U(k.attributes),w;try{for(S.s();!(w=S.n()).done;){var E=w.value;c.has(E.name)||c.set(E.name,E)}}catch(Q){S.e(Q)}finally{S.f()}}}catch(Q){
m.e(Q)}finally{m.f()}}}catch(Q){p.e(Q)}finally{p.f()}}}catch(Q){u.e(Q)}finally{u.f()}var _=Array.from(c.values()),T={};_.forEach(function(Q,ne){T[Q.name]=ne});var C=0,I="",A=U(s),M;try{for(A.s();!(M=A.n()).done;){var L=se(M.value,2),P=L[0],B=L[1];B>C&&(C=B,I=P)}}catch(Q){A.e(Q)}finally{A.f()}var F=l.get(I)||[],z=I.split(":"),O=se(z,1),W=O[0],X=a.find(function(Q){return Q.name===W}),q=[];X!=null&&X.generateConstantData?q=X.generateConstantData().attributes:q=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ae=F.map(function(Q){var ne=new Array(_.length).fill(0);return q.forEach(function(wt,Ze){var qt=T[wt.name];qt!==void 0&&Ze<Q.length&&(ne[qt]=Q[Ze])}),ne});return{vertexShader:KS(a,r,i,_),fragmentShader:XS(a,r,i,o),uniforms:BS(a,r,i),attributes:ZS(),verticesPerEdge:C,constantData:ae,
constantAttributes:_,vertexCountsPerCombination:s,constantDataPerCombination:l}}function ZS(e,t,n){return[{name:"a_edgeIndex",size:1,type:Tr},{name:"a_color",size:4,type:cf,normalized:!0},{name:"a_id",size:4,type:cf,normalized:!0},{name:"a_opacity",size:1,type:Tr}]}var JS=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,qf=(function(){function e(t,n){ie(this,e),D(this,"uniformLocations",{});var a=n.paths,r=n.extremities,i=n.layers,o=n.nodeShapes,s=n.nodeLayers;this.gl=t,this.hasAttributeData=mt([].concat(J(a),J(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Aa(o,s).offsets).length>0,this.vertexShader=po(t,VS(a,r,i,o,s)),this.fragmentShader=mo(t,JS),this.program=yo(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(J(a),J(r));c<u.length;c++){var d=u[c],h=U(d.uniforms),p;try{for(h.s();!(p=h.n()).done;){var g=p.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(x){h.e(x)}finally{h.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataText\
ure","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(J(this.customUniforms.map(function(x){return x.name}))),m=U(y),v;try{for(m.s();!(v=m.n()).done;){var b=v.value;this.uniformLocations[b]=t.getUniformLocation(this.program,b)}}catch(x){m.e(x)}finally{m.f()}this.vao=t.createVertexArray()}return oe(e,[{key:"run",value:function(n,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,n.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,n.correctionRatio),l.u_cameraAngle&&s.uniform1f(
l.u_cameraAngle,n.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,n.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,n.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,n.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(pn),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,pn),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&
s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(gn),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,gn),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;ql(s,this.uniformLocations[d.name],d)}}catch(h){c.e(h)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var n=this.gl;n.deleteProgram(this.program),n.deleteShader(this.vertexShader),n.deleteShader(this.
fragmentShader),n.deleteVertexArray(this.vao)}}])})();function kr(e,t,n,a,r,i){if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(n,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(n,"(").concat(i,`);
  }
}`)}var QS=`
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
`;function ek(e,t){var n=le(e),a=le(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(n,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(n,") / (").concat(a," - ").concat(n,`);
  return 1.0;
}
`)}var tk=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,nk=`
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
`;function Kf(e){var t=e.paths,n=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=t.some(function(s){return s.hasSharpCorners}),i=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Uf(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(jf(s.name,s.glsl),`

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

`.concat(Nt,`
`).concat(Wn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(kr(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(kr(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(kr(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(kr(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(kr(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(QS,`
`).concat(ek(n,a),`
`).concat(tk,`
`).concat(nk,`
`)}var ak=Pt.fontSize,rk=new Map,Xf=24,df=(Xf+1)*2;function ik(e){var t=e.paths,n=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=n==="scaled",c=hn(),u=mt([].concat(J(t),[c])),d=Cr(u),h=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(ak),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(r),`;
const int RIBBON_SEGMENTS = `).concat(Xf,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Kf({paths:t,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return h}var ok=`#version 300 es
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
`;function Yf(e,t,n,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=hn(),l=mt([].concat(J(i),[s])),c=ko([].concat(J(i),[s]),l),u=ik(r),d=(function(h){function p(g,y,m){var v;return ie(this,p),v=Te(this,p,[g,y,m]),D(v,"totalCount",0),D(v,"bufferCapacity",0),D(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new So(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return Ee(p,h),oe(p,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,m=y.FLOAT,v=y.UNSIGNED_BYTE,b=y.TRIANGLE_STRIP,x=[],k=0;k<df;k++)x.push([k]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeD\
ataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:df,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:ok,METHOD:b,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:x}}},{key:"processEd\
geLabelBackground",value:function(y,m,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(m);var x=this.packedAttributeData;wo(c,v.edgeAttributes,x,"",rk,0),this.edgeAttributeTexture.updateAllAttributes(m,x)}var k=this.floats,S=this.ints,w=y*this.STRIDE;k[w++]=v.edgeIndex,k[w++]=b,k[w++]=v.baseFontSize,k[w++]=v.totalTextWidth,k[w++]=v.positionMode,k[w++]=v.margin,k[w++]=v.padding,k[w++]=v.color,S[w++]=v.id}},{key:"setUniforms",value:function(y,m){var v=m.gl,b=m.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,y.matrix),v.uniform1f(b.u_sizeRatio,y.sizeRatio),v.uniform1f(b.u_correctionRatio,y.correctionRatio),v.uniform1f(b.u_pixelRatio,y.pixelRatio),v.uniform1f(b.u_cameraAngle,y.cameraAngle),v.uniform2f(b.u_resolution,y.width,y.height),b.u_nodeDataTexture!==
void 0&&v.uniform1i(b.u_nodeDataTexture,y.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,y.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,y.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,y.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,y.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(pn),v.uniform1i(
b.u_edgeAttributeTexture,pn),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,m){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Oe(p,"renderProgram",this,3)([y,m])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Oe(p,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,m){var v=m.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||
10),Oe(p,"reallocate",this,3)([this.bufferCapacity]))}}])})(yn);return new d(e,t,n)}function Zf(e){var t,n,a,r,i,o;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(n=e.tailLengthRatio)!==null&&n!==void 0?n:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var sk=Pt.fontSize,lk=17/64;function ck(e){var t=e.paths,n=e.hasBorder,a=n===void 0?!1:n,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,h=i==="scaled",p=t.
some(function(b){return b.hasSharpCorners}),g=hn(),y=mt([].concat(J(t),[g])),m=Cr(y),v=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(sk),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(lk),`;  // Baseline to visual center ratio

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
`).concat(Kf({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`);return v}function uk(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,n=t===void 0?!1:t,a=`#version 300 es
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
`);return a}function dk(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];n==="scaled"&&a.push("u_zoomSizeRatio"),t&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){
r.e(u)}finally{r.f()}return a}function Jf(e){var t=e.hasBorder,n=t===void 0?!1:t,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:ck(e),fragmentShader:uk({hasBorder:n}),uniforms:dk(e.paths,n,r)}}var hk=new Map;function fk(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Qf(e,t,n,a){var r=a.color,i=a.margin,o=a.textBorder,s=Zf(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,h=s.keepUpright,p=!!o,g=Jf({paths:l,hasBorder:p,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:h}),y=(function(m){function v(b,x,k){var S;ie(this,v),S=Te(this,v,[b,x,k]),D(S,"atlasTexture",null),D(S,"atlasNeedsUpdate",!1),D(S,"refreshTimeout",null),D(S,"labelGlyphCache",new Map),
D(S,"edgeAttributeTexture",null);var w=hn();if(S.attributeLayout=mt([].concat(J(l),[w])),S.attrDescriptors=ko([].concat(J(l),[w]),S.attributeLayout),S.edgeAttributeTexture=new So(b,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new Gn,S.gamma=.025,S.sdfBuffer=Pt.cutoff,S.atlasTexture=b.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,S.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),S.atlasManager.on(Gn.ATLAS_UPDATED_EVENT,
function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(E),S}return Ee(v,m),oe(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,k=x.FLOAT,S=x.UNSIGNED_BYTE,w=x.TRIANGLE_STRIP,E=new Set,_=[],T=U(l),C;try{for(T.s();!(C=T.n()).done;){var I=C.value,A=U(I.attributes),M;try{for(A.s();!(M=A.n()).done;){var L=M.value,P=L.name.startsWith("a_")?L.name:"a_".concat(L.name);E.has(P)||(E.add(P),_.push({name:P,size:L.size,type:L.type}))}}catch(B){A.e(B)}finally{A.f()}}}catch(B){T.e(B)}finally{T.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.
fragmentShader,METHOD:w,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:k},{name:"a_edgeAttrIndex",size:1,type:k},{name:"a_baseFontSize",size:1,type:k},{name:"a_charMetrics",size:4,type:k},{name:"a_charDims",size:4,type:k},{name:"a_texCoords",size:4,type:k},{name:"a_labelParams",size:2,type:k},{name:"a_color",size:4,type:S,normalized:!0}].concat(J(p?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),J(_.filter(function(B){return!["a_curvature","curvature"].includes(B.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:k}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,k){if(k.hidden||!k.text){this.labelGlyphCache.delete(x);return}var S=k.text,w=k.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,w);var E=[],
_=[],T=0,C=U(S),I;try{for(C.s();!(I=C.n()).done;){var A=I.value,M=A.codePointAt(0);if(M===void 0){E.push(void 0),_.push(T);continue}var L=this.atlasManager.getGlyph(M,w);E.push(L),_.push(T),L&&(T+=L.advance)}}catch(P){C.e(P)}finally{C.f()}this.labelGlyphCache.set(x,{glyphs:E,xOffsets:_,totalWidth:T})}},{key:"processCharacter",value:function(x,k,S,w){var E,_,T,C=this.floats,I=this.STRIDE,A=x*I,M=this.labelGlyphCache.get(k.parentKey);if(!M||!M.glyphs[w]){for(var L=0;L<I;L++)C[A+L]=0;return}var P=M.glyphs[w],B=M.xOffsets[w],F=v.labelColor,z=F&&re(F)==="object"&&"color"in F&&F.color?F.color:k.color,O=tt(z),W=A;C[W++]=k.edgeIndex,C[W++]=(E=(_=this.edgeAttributeTexture)===null||_===void 0?void 0:_.getIndex(k.parentKey))!==null&&E!==void 0?E:0,C[W++]=k.size,C[W++]=B,C[W++]=P.advance,C[W++]=M.totalWidth,
C[W++]=fk(k.position),C[W++]=P.atlasWidth,C[W++]=P.atlasHeight,C[W++]=P.bearingX,C[W++]=-P.bearingY,C[W++]=P.atlasX,C[W++]=P.atlasY,C[W++]=P.atlasWidth,C[W++]=P.atlasHeight;var X=(T=v.labelMargin)!==null&&T!==void 0?T:k.margin;if(C[W++]=X,C[W++]=0,C[W++]=O,p&&o){var q;typeof o.color=="string"?q=o.color:q=o.color.color||"#ffffff",C[W++]=tt(q)}var ae=new Set,Q=U(l),ne;try{for(Q.s();!(ne=Q.n()).done;){var wt=ne.value,Ze=U(wt.attributes),qt;try{for(Ze.s();!(qt=Ze.n()).done;){var da=qt.value,ir=da.name.startsWith("a_")?da.name.slice(2):da.name;if(ir!=="curvature"&&!ae.has(ir)){ae.add(ir);for(var or=0;or<da.size;or++)C[W++]=0}}}catch(sr){Ze.e(sr)}finally{Ze.f()}}}catch(sr){Q.e(sr)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(x,k,S){if(this.prepareLabelGlyphs(x,S),this.edgeAttributeTexture&&
!S.hidden&&S.text){this.edgeAttributeTexture.allocate(x);var w=this.packedAttributeData;wo(this.attrDescriptors,S.edgeAttributes,w,"",hk,0),this.edgeAttributeTexture.updateAllAttributes(x,w)}return Oe(v,"processLabel",this,3)([x,k,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,k=this.atlasManager.getTextures();if(k.length!==0){var S=k[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,S.width,S.height,0,x.RGBA,x.UNSIGNED_BYTE,S.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,k){var S=k.gl,w=k.uniformLocations,E=this.atlasManager.getTextures(),_=E.length>0?[E[0].width,E[0].height]:[1,1];if(S.uniformMatrix3fv(w.u_matrix,!1,x.matrix),S.uniform1f(w.u_sizeRatio,
x.sizeRatio),S.uniform1f(w.u_correctionRatio,x.correctionRatio),S.uniform1f(w.u_pixelRatio,x.pixelRatio),S.uniform1f(w.u_cameraAngle,x.cameraAngle),S.uniform1f(w.u_sdfBufferPixels,Pt.buffer),S.uniform2f(w.u_resolution,x.width,x.height),S.uniform2f(w.u_atlasSize,_[0],_[1]),S.uniform1f(w.u_gamma,this.gamma),S.uniform1f(w.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(w.u_atlas,0),w.u_nodeDataTexture!==void 0&&S.uniform1i(w.u_nodeDataTexture,x.nodeDataTextureUnit),w.u_nodeDataTextureWidth!==void 0&&S.uniform1i(w.u_nodeDataTextureWidth,x.nodeDataTextureWidth),w.u_edgeDataTexture!==void 0&&S.uniform1i(w.u_edgeDataTexture,x.edgeDataTextureUnit),w.u_edgeDataTextureWidth!==void 0&&S.uniform1i(w.u_edgeDataTextureWidth,x.edgeDataTextureWidth),
w.u_edgeFrameTexture!==void 0&&S.uniform1i(w.u_edgeFrameTexture,x.edgeFrameTextureUnit),w.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(w.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),p&&o&&w.u_borderWidth!==void 0){var T=o.width/Pt.buffer*this.sdfBuffer;S.uniform1f(w.u_borderWidth,T)}if(this.edgeAttributeTexture&&w.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(pn),S.uniform1i(w.u_edgeAttributeTexture,pn),S.uniform1i(w.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(w.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&w.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),I=1/C(x.zoomRatio);S.uniform1f(w.u_zoomSizeRatio,I)}}},{key:"renderProgram",value:function(x,k){
this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Oe(v,"renderProgram",this,3)([x,k])}},{key:"registerFont",value:function(x){var k=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:k,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,k){var S=k||this.defaultFontKey,w=U(x),E;try{for(w.s();!(E=w.n()).done;){var _=E.value;this.atlasManager.ensureGlyphs(_,S)}}catch(T){w.e(T)}finally{w.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,k){
var S=k||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var w=0,E=U(x),_;try{for(E.s();!(_=E.n()).done;){var T=_.value,C=T.codePointAt(0);if(C!==void 0){var I=this.atlasManager.getGlyph(C,S);I&&(w+=I.advance)}}}catch(A){E.e(A)}finally{E.f()}return w}},{key:"measureLabel",value:function(x,k,S){var w=this.measureLabelAtlasWidth(x,S),E=k/Pt.fontSize;return{width:w*E,height:k,textHeight:k}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.
destroy(),this.labelGlyphCache.clear(),Oe(v,"kill",this,3)([])}}])})(Kl);return D(y,"labelColor",r),D(y,"labelMargin",i),new y(e,t,n)}function gk(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function ec(e,t,n,a,r,i,o){var s,l,c=Hf(a),u=c.paths,d=c.layers,h=c.defaultHead,p=c.defaultTail,g=[gk()].concat(J(c.extremities)),y={},m={};u.forEach(function(A,M){return y[A.name]=M}),g.forEach(function(A,M){return m[A.name]=M});var v=(s=m[h])!==null&&s!==void 0?s:0,b=(l=m[p])!==null&&l!==void 0?l:0,x=null,k=mt([].concat(J(u),J(d))),S=(function(A){function M(L,P,B){var F;ie(this,M),x||(x=Wl({paths:u,extremities:g,layers:d,antialias:r})),F=Te(this,M,[L,P,B]),D(F,"layerLifecycles",new Map),D(F,"needsShaderRegeneration",!1),D(F,"edgeAttributeTexture",null),D(F,"layout",k),D(F,"attrDescriptors",[]),D(F,"lifecycleIndexOffset",u.length),F._pickingBuffer=P,F.edgeAttributeTexture=new So(L,F.layout),F.packedAttributeData=
new Float32Array(F.layout.floatsPerItem),d.forEach(function(O,W){if(O.lifecycle){var X={gl:L,renderer:{refresh:function(){return B.refresh()}},getUniformLocation:function(ae){return L.getUniformLocation(F.normalProgram.program,ae)},requestShaderRegeneration:function(){F.needsShaderRegeneration=!0},requestRefresh:function(){B.refresh()}};F.layerLifecycles.set(W,O.lifecycle(X))}}),F.layerLifecycles.forEach(function(O){var W;return(W=O.init)===null||W===void 0?void 0:W.call(O)});var z=new Map;return F.layerLifecycles.forEach(function(O,W){O.getAttributeData&&z.set(u.length+W,O)}),F.attrDescriptors=ko([].concat(J(u),J(d)),F.layout,z),F}return Ee(M,A),oe(M,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(P,B,F){var z=P,O=0,W=v,
X=b,q=B?z.selfLoopPath:F&&z.parallelPath?z.parallelPath:z.path;q&&y[q]!==void 0&&(O=y[q]),z.head&&z.head!=="none"&&m[z.head]!==void 0&&(W=m[z.head]),z.tail&&z.tail!=="none"&&m[z.tail]!==void 0&&(X=m[z.tail]);var ae=g[W],Q=g[X];return{pathId:O,headId:W,tailId:X,headLengthRatio:Et(ae.length)?0:ae.length,tailLengthRatio:Et(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var P=WebGL2RenderingContext,B=P.TRIANGLE_STRIP,F=B,z=x;return{VERTICES:z.verticesPerEdge,VERTEX_SHADER_SOURCE:z.vertexShader,FRAGMENT_SHADER_SOURCE:z.fragmentShader,METHOD:F,UNIFORMS:z.uniforms,ATTRIBUTES:z.attributes,CONSTANT_ATTRIBUTES:z.constantAttributes,CONSTANT_DATA:z.constantData}}},{key:"maybeRegenerateShaders",value:function(){var P=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var B=d.
map(function(ae,Q){var ne=P.layerLifecycles.get(Q);return ne!=null&&ne.regenerate?ne.regenerate():ae});x=Wl({paths:u,extremities:g,layers:B,antialias:this.renderer.getSetting("antialiasEdges")});var F=this.normalProgram.gl,z=this.normalProgram,O=z.program,W=z.buffer,X=z.vertexShader,q=z.fragmentShader;F.deleteProgram(O),F.deleteBuffer(W),F.deleteShader(X),F.deleteShader(q),this.normalProgram=this.getProgramInfo("normal",F,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(P,B,F,z,O,W){var X=B*this.STRIDE;if(O.visibility==="hidden"||F.visibility==="hidden"||z.visibility==="hidden"){for(var q=X+this.STRIDE;X<q;X++)this.floats[X]=0;this.floats[B*this.STRIDE]=_f;return}this.processVisibleItem(Fn(P),X,F,z,O,W)}},{key:"processVisibleItem",value:function(P,B,F,z,O,W){
var X,q=this.floats,ae=this.ints;q[B++]=W,q[B++]=tt(O.color),ae[B++]=P,q[B++]=(X=O.opacity)!==null&&X!==void 0?X:1;var Q=this.packedAttributeData;wo(this.attrDescriptors,O,Q,O.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,Q)}},{key:"setUniforms",value:function(P,B){var F=this,z=B.gl,O=B.uniformLocations;O.u_matrix&&z.uniformMatrix3fv(O.u_matrix,!1,P.matrix),O.u_sizeRatio&&z.uniform1f(O.u_sizeRatio,P.sizeRatio),O.u_correctionRatio&&z.uniform1f(O.u_correctionRatio,P.correctionRatio),O.u_zoomRatio&&z.uniform1f(O.u_zoomRatio,P.zoomRatio),O.u_pixelRatio&&z.uniform1f(O.u_pixelRatio,P.pixelRatio),O.u_cameraAngle&&z.uniform1f(O.u_cameraAngle,P.cameraAngle),O.u_feather&&z.uniform1f(O.u_feather,P.antiAliasingFeather),O.u_minEdgeThickness&&
z.uniform1f(O.u_minEdgeThickness,P.minEdgeThickness),O.u_pickingPadding&&z.uniform1f(O.u_pickingPadding,P.edgePickingPadding),O.u_nodeDataTexture&&z.uniform1i(O.u_nodeDataTexture,P.nodeDataTextureUnit),O.u_nodeDataTextureWidth&&z.uniform1i(O.u_nodeDataTextureWidth,P.nodeDataTextureWidth),O.u_edgeDataTexture&&z.uniform1i(O.u_edgeDataTexture,P.edgeDataTextureUnit),O.u_edgeDataTextureWidth&&z.uniform1i(O.u_edgeDataTextureWidth,P.edgeDataTextureWidth),O.u_edgeFrameTexture&&z.uniform1i(O.u_edgeFrameTexture,P.edgeFrameTextureUnit),O.u_edgeFrameTextureWidth&&z.uniform1i(O.u_edgeFrameTextureWidth,P.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(pn),O.u_edgeAttributeTexture&&z.uniform1i(O.u_edgeAttributeTexture,pn),O.u_edgeAttributeTextureWidth&&
z.uniform1i(O.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),O.u_edgeAttributeTexelsPerEdge&&z.uniform1i(O.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var W=new Set;u.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,B))})}),g.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,B))})}),d.forEach(function(X){X.uniforms.forEach(function(q){W.has(q.name)||(W.add(q.name),F.setTypedUniform(q,B))})})}},{key:"render",value:function(P,B,F){this.maybeRegenerateShaders(),Oe(M,"render",this,3)([P,B,F])}},{key:"renderProgram",value:function(P,B){this.layerLifecycles.forEach(function(F){var z;return(z=F.beforeRender)===null||z===void 0?void 0:z.call(
F)}),Oe(M,"renderProgram",this,3)([P,B])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(P){var B;return(B=P.kill)===null||B===void 0?void 0:B.call(P)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Oe(M,"kill",this,3)([])}}])})(yn),w=g[v],E=g[b],_=j({paths:u,headLengthRatio:Et(w.length)?0:w.length,tailLengthRatio:Et(E.length)?0:E.length},a.label),T=Zf(_),C=function(){return{labelProgram:Qf(e,null,n,_),labelBackgroundProgram:Yf(e,t,n,{shaderConfig:T})}},I=new qf(e,{paths:u,extremities:g,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new S(e,null,n),createLabelPrograms:C,framePass:I}}function pk(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function mk(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function yk(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function vk(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function bk(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function xk(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Sk(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function kk(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function wk(e){if(pk(e))return e;if(xk(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error(
"Invalid node shape specification: ".concat(JSON.stringify(e)))}function Tk(e){if(mk(e))return e;if(zh(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function Ek(e){if(yk(e))return e;if(Sk(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function _k(e){if(bk(e))return e;if(Oh(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function Ak(e){if(vk(e))return e;if(kk(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid e\
dge extremity specification: ".concat(JSON.stringify(e)))}function eg(e){var t,n,a=(t=e?.shapes)!==null&&t!==void 0?t:br.shapes,r=(n=e?.layers)!==null&&n!==void 0?n:br.layers,i=a.map(wk),o=r.map(Tk);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function Ck(e){var t,n,a,r=(t=e?.paths)!==null&&t!==void 0?t:ba.paths,i=(n=e?.extremities)!==null&&n!==void 0?n:ba.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:ba.layers,s=r.map(Ek),l=i.map(Ak).filter(function(u){return u!==null}),c=o.map(_k);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,
layers:c}}function tg(e,t){var n={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(n,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(n,t||{}),n}function ng(e,t,n,a,r){var i=eg(a),o=i.shapes,s=i.layers,l=tg(o,a?.variables),c=Yl(e,t,n,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return j(j({},c),{},{variables:l})}function ag(e,t,n,a,r,i){var o=Ck(a),s=o.paths,l=o.extremities,c=o.layers,u=eg(i),d=u.shapes,h=u.layers,p=tg(s,a?.variables),g=ec(e,t,n,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,d,h);return j(j({},g),{},{variables:p,paths:s})}var Rk=2;function rg(e,t,n){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Rk,r=t.canvas,i=r.width,o=r.height,s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},h=[],p=U(e),g;try{for(p.s();!(g=p.n()).done;){var y=g.value,m=y.width+a,v=y.height+a;if(m>i||v>o||s+m>i&&l+c+v>o){h.push(y);continue}s+m>i&&(u=Math.max(u,s),s=0,l+=c,c=v),y.draw(t,s,l),d[y.key]={x:s,y:l,width:y.width,height:y.height},s+=m,c=Math.max(c,v)}}catch(b){p.e(b)}finally{p.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:h}}function nt(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}nt=function(i,o,s,l){function c(u,d){nt(i,u,function(h){return this._invoke(u,d,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},nt(e,t,n,a)}function at(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,y,m){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return nt(b,"_invoke",(function(x,k,S){var w,E,_,T=0,C=S||[],I=!1,A={p:0,n:0,v:e,a:M,f:M.bind(e,4),d:function(L,P){return w=L,E=0,_=e,A.n=P,o}};function M(L,P){for(E=L,_=P,t=0;!I&&T&&!B&&t<C.length;t++){var B,F=C[t],z=A.p,O=F[2];L>3?(B=O===P)&&(_=F[(E=F[4])?5:(E=3,3)],F[4]=F[5]=e):F[0]<=z&&((B=L<2&&z<F[1])?(E=
0,A.v=P,A.n=F[1]):z<O&&(B=L<3||F[0]>P||P>O)&&(F[4]=L,F[5]=P,A.n=O,E=0))}if(B||L>1)return o;throw I=!0,P}return function(L,P,B){if(T>1)throw TypeError("Generator is already running");for(I&&P===1&&M(P,B),E=P,_=B;(t=E<2?e:_)||!I;){w||(E?E<3?(E>1&&(A.n=-1),M(E,_)):A.n=_:A.v=_);try{if(T=2,w){if(E||(L="next"),t=w[L]){if(!(t=t.call(w,_)))throw TypeError("iterator result is not an object");if(!t.done)return t;_=t.value,E<2&&(E=0)}else E===1&&(t=w.return)&&t.call(w),E<2&&(_=TypeError("The iterator does not provide a '"+L+"' method"),E=1);w=e}else if((t=(I=A.n<0)?_:x.call(k,A))!==o)break}catch(F){w=e,E=1,_=F}finally{T=1}}return{value:t,done:I}}})(p,y,m),!0),b}var o={};function s(){}function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(nt(t={},a,function(){return this}),t),d=c.
prototype=s.prototype=Object.create(u);function h(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,nt(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,nt(d,"constructor",c),nt(c,"constructor",l),l.displayName="GeneratorFunction",nt(c,r,"GeneratorFunction"),nt(d),nt(d,r,"Generator"),nt(d,a,function(){return this}),nt(d,"toString",function(){return"[object Generator]"}),(at=function(){return{w:i,m:h}})()}function ig(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function Ra(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){ig(i,a,r,o,s,"next",l)}function s(l){ig(i,a,r,o,s,"throw",l)}o(void 0)})}}var Eo=new Map,og=!1;function Lk(e){
return new Promise(function(t,n){var a=new FileReader;a.onload=function(){return t(a.result)},a.onerror=n,a.readAsDataURL(e)})}function Mk(e){if(!Eo.has(e)){var t=fetch(e).then(function(n){return n.blob()}).then(Lk).catch(function(){return Eo.delete(e),null});Eo.set(e,t)}return Eo.get(e)}function Dk(e){return tc.apply(this,arguments)}function tc(){return tc=Ra(at().m(function e(t){var n,a,r;return at().w(function(i){for(;;)switch(i.n){case 0:return n=document.createElement("div"),n.innerHTML=t,a=Array.from(n.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=Ra(at().m(function s(l){var c;return at().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,Mk(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute(
"src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,n.innerHTML)}},e)})),tc.apply(this,arguments)}function sg(e){return nc.apply(this,arguments)}function nc(){return nc=Ra(at().m(function e(t){var n,a,r,i,o,s,l,c,u,d,h,p,g,y=arguments;return at().w(function(m){for(;;)switch(m.n){case 0:if(n=y.length>1&&y[1]!==void 0?y[1]:1,a=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){
m.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),m.a(2,null);case 2:return d=Math.ceil(s*n),h=Math.ceil(l*n),p=new Blob([a],{type:"image/svg+xml"}),g=URL.createObjectURL(p),m.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=d,x.height=h,x.getContext("2d").drawImage(b,0,0,d,h),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(k){if(k instanceof DOMException&&k.name==="SecurityError"){og||(og=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}
throw k}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},e)})),nc.apply(this,arguments)}function Ik(e,t){var n=document.createElement("div");n.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",n.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(n);var a=n.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(n),{width:Math.ceil(r),height:Math.ceil(i)}}function Pk(e,t,n,a){return ac.apply(this,arguments)}function ac(){return ac=Ra(at().m(function e(t,n,a,r){var i,o,s,l,c,u,d,h,p=arguments;return at().w(function(g){for(;;)switch(g.n){case 0:return i=p.length>4&&p[4]!==void 0?p[4]:1,o=t instanceof HTMLElement?t.outerHTML:t,g.n=1,Dk(o);case 1:return s=g.v,(a==null||r==
null)&&(l=Ik(s,n),a=a??l.width,r=r??l.height),c=Math.ceil(a*i),u=Math.ceil(r*i),d=n?"<style>".concat(n,"</style>"):"",h='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,sg(h,1))}},e)})),ac.apply(this,arguments)}function Nk(e){return rc.apply(this,arguments)}function rc(){return rc=Ra(at().m(function e(t){var n,a=arguments,r;return at().w(function(i){for(;;)switch(i.n){case 0:n=a.length>1&&a[1]!==void 0?a[1]:1,r=t.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,t.canvas);case 2:return i.
a(2,sg(t.svg,n));case 3:return i.a(2,Pk(t.html,t.css,t.width,t.height,n));case 4:return i.a(2)}},e)})),rc.apply(this,arguments)}var Ca=2048,lg=(function(){function e(t,n,a){ie(this,e),D(this,"cache",new Map),D(this,"pending",new Set),D(this,"atlas",{}),D(this,"glTexture",null),D(this,"dirty",!0),this.gl=t,this.renderers=n,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=Ca,this.packCanvas.height=Ca,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(n,a,r){var i=this,o="".concat(n,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var c=r.pixelRatio;Promise.resolve(l).then((function(){var u=Ra(at().m(function d(h){var p;return at().
w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),h){g.n=2;break}return g.a(2);case 2:return g.n=3,Nk(h,c);case 3:if(p=g.v,!(!p||p.width===0||p.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:p,width:p.width,height:p.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var n=[];if(this.cache.forEach(function(c,u){n.push({key:u,width:c.width,height:c.height,draw:function(h,p,g){h.drawImage(c.image,p,g)}})}),n.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,Ca,Ca);var r=rg(n,this.packCtx,a),
i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(Ca,"x").concat(Ca," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Ar),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(n){if(this.
glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(n,a){var r="".concat(n,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(n){var a="".concat(n,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.
packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),ic=(function(){function e(t){ie(this,e),D(this,"buckets",new Map),D(this,"keyDepth",new Map);var n=U(t),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){n.e(i)}finally{n.f()}}return oe(e,[{key:"has",value:function(n){return this.keyDepth.has(n)}},{key:"getBucket",value:function(n){return this.buckets.get(n)}},{key:"set",value:function(n,a){var r,i=this.keyDepth.get(n);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(n)),o.add(n),this.keyDepth.set(n,a)}}},
{key:"remove",value:function(n){var a=this.keyDepth.get(n);a!==void 0&&(this.buckets.get(a).delete(n),this.keyDepth.delete(n))}},{key:"clearAll",value:function(){var n=U(this.buckets.values()),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;r.clear()}}catch(i){n.e(i)}finally{n.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(n,a){var r=this.buckets.get(n);return!r||r.size===0?[]:J(r).sort(function(i,o){return a(i)-a(o)})}}])})(),cg=(function(e){function t(n,a){return ie(this,t),Te(this,t,[n,2,a])}return Ee(t,e),oe(t,[{key:"updateNode",value:function(a,r,i,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var h=Jt(u),p=se(h,4),g=p[0],y=p[1],m=p[2],v=p[3],b=d*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+
2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=c,this.data[b+6]=g*65536+y*256+m,this.data[b+7]=v/255,this.markDirty(d)}}])})(_r),Fk=1024,zk=1.5,oc=(function(){function e(t,n){var a;if(ie(this,e),D(this,"texture",null),D(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=n.channels,this.capacity=this.roundUpToPowerOfTwo((a=n.initialCapacity)!==null&&a!==void 0?a:Fk);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(n){return Math.pow(2,Math.ceil(Math.
log2(Math.max(1,n))))}},{key:"computeDimensions",value:function(n){var a=Math.min(n,this.maxTextureSize),r=Math.ceil(n/a);return{width:a,height:r}}},{key:"create",value:function(){var n=this.gl,a=this.channels===1?n.R32F:n.RGBA32F,r=this.channels===1?n.RED:n.RGBA;if(this.texture=n.createTexture(),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texture),n.texImage2D(n.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.framebuffer=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.framebufferTexture2D(
n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.texture,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(n){if(!(n<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(n*zk));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,this.framebuffer),n.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"\
bind",value:function(n){var a=this.gl;a.activeTexture(a.TEXTURE0+n),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var n=this.gl;this.texture&&(n.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(n.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),ug=(function(e){function t(n,a){return ie(this,t),Te(this,t,[n,2,a])}return Ee(t,e),oe(t,[{key:"updateEdge",value:function(a,r,i,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.
length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,h=this.indexMap.get(a);if(h===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var p=h*this.TEXELS_PER_ITEM*4;this.data[p+0]=r,this.data[p+1]=i,this.data[p+2]=o,this.data[p+3]=0,this.data[p+4]=s,this.data[p+5]=l,this.data[p+6]=c,this.data[p+7]=(u&15)<<4|d&15,this.markDirty(h)}}])})(_r);var OR=Pe(un()),GR=Pe(At());function Ok(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function dg(e,t){if(e==null)return{};var n,a,r=Ok(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}var Gk=["factor"],Bk=["factor"],hg=1.5,sc={x:.5,y:.5,angle:0,ratio:1},fg=(function(e){function t(){var n;ie(this,t);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return n=Te(this,t,[].concat(r)),D(n,"minRatio",null),D(n,"maxRatio",null),D(n,"enabled",!0),D(n,"enabledZooming",!0),D(n,"enabledPanning",!0),D(n,"enabledRotation",!0),D(n,"constrainState",null),D(n,"state",j({},sc)),D(n,"previousState",j(
{},sc)),D(n,"nextFrame",null),D(n,"currentAnimationFrom",null),D(n,"currentAnimationTo",null),D(n,"animationCallback",null),n}return Ee(t,e),oe(t,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return j({},this.state)}},{key:"getPreviousState",value:function(){return j({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&
typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return Qh(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,j(j({},nf),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==
null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?hg:r,o=dg(a,Gk);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?hg:r,o=dg(a,Bk);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(sc,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=Zi(r.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var p=r.duration>0?(Date.now()-l)/r.duration:1;if(p>=1){o.nextFrame=null,o.setState(
u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(p);o.setState({x:c.x+(u.x-c.x)*g,y:c.y+(u.y-c.y)*g,angle:c.angle+(u.angle-c.angle)*g,ratio:c.ratio+(u.ratio-c.ratio)*g}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new t;return r.setState(a)}}])})(to);function rt(e,t){var n=t.
getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function Ft(e,t){var n=j(j({},rt(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0},original:e});return n}function Un(e){var t="x"in e?e:j(j({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function $k(e,t){var n=Ft(e,t);return n.delta=Rg(e),n}var Wk=2;function Co(e){for(var t=[],n=0,a=Math.min(e.length,Wk);n<a;n++)t.push(e[n]);return t}function Rr(e,t,n){var a={touches:Co(e.touches).map(function(r){return rt(r,n)}),previousTouches:t.map(function(r){return rt(r,n)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=
!0},original:e};return a}function Rg(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Lg=(function(e){function t(n,a){var r;return ie(this,t),r=Te(this,t),r.container=n,r.renderer=a,r}return Ee(t,e),oe(t)})(to),Uk=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],jk=Uk.reduce(function(e,t){return j(j({},e),{},D({},t,ro[t]))},{});function Lr(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var Hk=(function(e){function t(n,a){var r;return ie(this,t),r=Te(this,t,[n,a]),D(r,"enabled",!0),D(r,"draggedEven\
ts",0),D(r,"downStartTime",null),D(r,"lastMouseX",null),D(r,"lastMouseY",null),D(r,"isMouseDown",!1),D(r,"isMoving",!1),D(r,"isPanningStage",!1),D(r,"movingTimeout",null),D(r,"startCameraState",null),D(r,"clicks",0),D(r,"doubleClickTimeout",null),D(r,"isRightMouseDown",!1),D(r,"startRotationAngle",null),D(r,"startCameraAngle",null),D(r,"currentWheelDirection",0),D(r,"lastWheelAnimationId",0),D(r,"settings",jk),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),n.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),n.addEventListener("pointerdown",r.handleDown,{capture:!1}),n.addEventListener(
"wheel",r.handleWheel,{capture:!1,passive:!1}),n.addEventListener("pointerleave",r.handleLeave,{capture:!1}),n.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return Ee(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;
if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",Ft(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",Ft(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=Ft(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(
i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(rt(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Lr(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=rt(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=rt(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit(
"mousedown",Ft(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||Lr(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",Ft(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=rt(a,this.container),s=o.x,l=o.y,c=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==
s||this.lastMouseY!==l)&&i.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=r.draggedEvents>0;r.draggedEvents=0;var h=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");d&&h&&r.renderer.refresh()},0),this.emit("mouseup",Ft(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||Lr(a))){var i=Ft(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=
window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=rt(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),h=u.x-d.x,p=u.y-d.y,g=o.getState(),y=g.x+h,m=g.y+p;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:m}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var v=rt(a,this.container),b=v.x,x=v.y,k=this.container.offsetWidth/2,S=this.container.offsetHeight/2,w=Math.atan2(x-S,b-k),E=w-this.startRotationAngle,_=this.renderer.getCamera();_.setState({angle:this.startCameraAngle+E}),a.preventDefault(),a.stopPropagation()}}}}},
{key:"handleLeave",value:function(a){Lr(a)||this.emit("mouseleave",Ft(a,this.container))}},{key:"handleEnter",value:function(a){Lr(a)||this.emit("mouseenter",Ft(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=$k(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=Rg(a);if(l){a.preventDefault(),a.stopPropagation();var c=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(c*u),h=l>0?1:-1,p=Date.now();if(c!==d&&!(this.currentWheelDirection===h&&this.lastWheelTriggerTime&&p-this.lastWheelTriggerTime<
this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(rt(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=h,this.lastWheelTriggerTime=p}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Lg),Vk=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],qk=Vk.reduce(function(e,t){return j(j({},e),{},D({},t,ro[t]))},{}),Kk=(function(e){function t(n,a){var r;return ie(this,t),r=Te(this,t,[n,a]),D(r,"enabled",!0),D(r,"isMoving",!1),D(r,"hasMoved",!1),D(r,"isPanningStage",!1),D(r,"isZoomingSt\
age",!1),D(r,"touchMode",0),D(r,"startTouchesPositions",[]),D(r,"lastTouches",[]),D(r,"lastTap",null),D(r,"settings",qk),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),n.addEventListener("touchstart",r.handleStart,{capture:!1}),n.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return Ee(t,e),oe(t,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"\
getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Co(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(p){return rt(p,r.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.
y,u=o[1],d=u.x,h=u.y;this.startTouchesAngle=Math.atan2(h-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(h-c,2))}this.syncStageFlags(),this.emit("touchdown",Rr(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();
r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Rr(a,this.lastTouches,this.container)),!a.touches.length){var s=rt(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Rr(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),h=d.getBoundedRatio(d.getState().
ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,h),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var p=Rr(a,this.lastTouches,this.container);this.emit("tap",p),this.lastTap={time:Date.now(),position:p.touches[0]||p.previousTouches[0]}}}this.lastTouches=Co(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Co(a.touches),s=o.map(function(q){return rt(q,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Rr(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(
function(q,ae){var Q=r.startTouchesPositions[ae];return Q&&(q.x!==Q.x||q.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,h=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var p=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=p.x,y=p.y,m=this.renderer.viewportToFramedGraph(s[0]),v=m.x,b=m.y;u.setState({x:d.x+g-v,y:d.y+y-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},k=s[0],S=k.x,w=k.y,E=s[1],_=E.x,T=E.y,C=Math.atan2(T-w,_-S)-this.
startTouchesAngle,I=Math.hypot(T-w,_-S)/this.startTouchesDistance,A=u.getBoundedRatio(d.ratio/I);x.ratio=A,x.angle=d.angle+C;var M=this.getDimensions(),L=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),P=Math.min(M.width,M.height)-2*h,B=P/M.width,F=P/M.height,z=A/P,O=S-P/2/B,W=w-P/2/F,X=Hi({x:O,y:W},x.angle);O=X.x,W=X.y,x.x=L.x-O*z,x.y=L.y+W*z,u.setState(x);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Lg),Xk=(function(){function e(t,n,a,r){ie(this,e),D(this,"pendingNode",null),D(this,"session",null),this.graph=t,this.viewportToGraph=n,this.setNodesState=a,this.emit=r}return oe(e,[{key:"start",value:function(n,a,r,i,o){var s=r(n),l=!1;if(this.emit("nodeDragStart",{node:n,allDraggedNodes:s,event:a,preventSigmaDefault:function(){
l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;c.set(h,{x:this.graph.getNodeAttribute(h,i),y:this.graph.getNodeAttribute(h,o)})}}catch(p){u.e(p)}finally{u.f()}return this.session={node:n,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(n,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,c=r.yAttr,u=this.viewportToGraph(n),d={x:u.x-s.x,y:u.y-s.y},h=U(i),p;try{for(h.s();!(p=h.n()).done;){var g=p.value,y=o.get(g);if(!(!y||!this.graph.hasNode(g))){var m={x:y.x+d.x,y:y.y+d.y};a?this.graph.mergeNodeAttributes(g,a(m,g)):(this.graph.setNodeAttribute(g,l,m.x),this.graph.setNodeAttribute(g,c,m.y))}}}catch(v){h.e(v)}finally{
h.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var n=this.session,a=n.node,r=n.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(n){n===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===n?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(n)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==n}),this.session.startNodePositions.delete(n)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function gg(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var Yk=(function(){function e(t,n){ie(this,e),D(this,"groups",new Map),
D(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=n}return oe(e,[{key:"getGroupKey",value:function(n){return gg(this.graph.source(n),this.graph.target(n))}},{key:"sortGroup",value:function(n,a){var r=this,i=a.split("\0")[0];n.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,c=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(n){var a=this.getGroupKey(n),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(n)||r.push(n),this.edgeToGroupKey.set(n,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(n){var a=this.edgeToGroupKey.get(n);if(a){this.edgeToGroupKey.delete(n);var r=this.groups.get(a);if(r){var i=r.indexOf(n);i!==-1&&r.splice(i,1),r.length===
0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(n){var a,r=this.edgeToGroupKey.get(n);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(n){return this.getGroup(n).filter(function(a){return a!==n})}},{key:"rebuild",value:function(){var n=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var h=gg(u,d),p=n.groups.get(h);p||(p=[],n.groups.set(h,p)),p.push(l),n.edgeToGroupKey.set(l,h)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function pg(e,t){
var n;if(e===!1||e==="extend"||e==="separate")return e;var a=e[t];return a!==void 0?a:(n=e.default)!==null&&n!==void 0?n:!1}function mg(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function yg(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Ue={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,n,a){return t.setNodeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.cursor},isHitValid:function(t,n){var a;return((a=t.nodeDataCache[n])===null||a===void 0?void 0:a.visibility)!=="hidden"}},
edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,n,a){return t.setEdgeState(n,{isHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return yg(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return mg(t.settings.nodeLabelEvents)},setHover:function(t,n,a){return t.setNodeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.nodeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=pg(a.settings.nodeLabelEvents,n);return r===
!1?null:r==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return yg(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return mg(t.settings.edgeLabelEvents)},setHover:function(t,n,a){return t.setEdgeState(n,{isLabelHovered:a})},getCursor:function(t,n){var a;return(a=t.edgeDataCache[n])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(t,n,a){var r=pg(a.settings.edgeLabelEvents,n);return r===!1?null:r==="extend"?{kind:"edge",key:t.key}:t}}},Vn=["node","edge","nodeLabel","edgeLabel"];function Zk(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Hn(e,t,n){var a;return(a=e.idsByKind[t].get(n))!==null&&a!==void 0?a:0}function _o(e,t){
var n=U(Vn),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(r===t||Ue[r].parent===t){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(h){i.e(h)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(h){n.e(h)}finally{n.f()}var l=1,c=U(Vn),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===t)break;l+=e.idsByKind[d].size}}catch(h){c.e(h)}finally{c.f()}e.nextId=l}function vg(e,t,n){var a=e.nextId++;return e.idsByKind[t].set(n,a),e.lookup[a]={kind:t,key:n},a}function bg(e,t,n){for(var a=0,r=Ro(t);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(n);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(n))}}function Jk(e,t){var n=U(Vn),a;try{for(n.s();!(a=n.n()).done;){var r=a.value;if(Ue[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.
s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){i.e(S)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(S){n.e(S)}finally{n.f()}e.nextId=1;var l=U(Vn),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(Ue[u].parent===null){var d=U(e.idsByKind[u].values()),h;try{for(d.s();!(h=d.n()).done;){var p=h.value;p>=e.nextId&&(e.nextId=p+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var g=U(Vn),y;try{for(g.s();!(y=g.n()).done;){var m=y.value,v=Ue[m];if(!(v.parent===null||!v.isEnabled(t))){var b=U(e.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var k=x.value;e.idsByKind[m].set(k,e.nextId),e.lookup[e.nextId]={kind:m,key:k},e.nextId++}}catch(S){b.e(S)}finally{b.f()}}}}catch(S){g.e(S)}finally{g.f()}}function Qk(e,t){var n=U(Vn),a;try{for(n.s();!(a=n.n()).done;){
var r=a.value,i=e[r],o=t[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(h){s.e(h)}finally{s.f()}}}}catch(h){n.e(h)}finally{n.f()}return!0}function xg(e,t,n){Ue[t.kind].setHover(e,t.key,n)}function ew(e,t){return Ue[t.kind].getCursor(e,t.key)}function Mr(e,t){return"".concat(t).concat(Ue[e].eventSuffix)}function Dr(e,t){return j(j({},t),{},D({},Ue[e.kind].payloadKey,e.key))}function tw(e,t,n){var a=Ue[t.kind].resolveForVerb;return a?a(t,n,e):t}function nw(e,t){var n=Ue[t.kind].isHitValid;return n?n(e,t.key):!0}function Ro(e){return Vn.filter(function(t){return t===e||Ue[t].parent===e})}function Mg(e,t,n){return t&&(t=tw(e,t,n)),t&&!nw(e,t)&&(t=null),t}function lc(e,t,n){var a=n==="wheel"?
e.stateManager.hovered:e.getHitAtPosition(t);return Mg(e,a,n)}function aw(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function Dg(e,t,n){var a={event:n,preventSigmaDefault:function(){return n.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:Mg(e,t,"enter"),o=e.stateManager,s=o.hovered;aw(s,i)||(s&&(xg(e,s,!1),e.emit(Mr(s.kind,"leave"),Dr(s,a))),o.setHovered(i),i&&(xg(e,i,!0),e.emit(Mr(i.kind,"enter"),Dr(i,a))),e.updateContainerCursor())}function rw(e,t,n,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(Un(i))},a.handleMoveBody=function(i){var o=Un(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,
d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=Un(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Dg(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=Un(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=Un(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=lc(e,l,
o);if(u){e.emit(Mr(u.kind,o),Dr(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=Un(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=lc(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Mr(l.kind,"down"),Dr(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=Un(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",j({node:l.node,allDraggedNodes:l.allNodes},s));var c=lc(e,o,"up");if(c){e.emit(Mr(c.kind,"up"),Dr(c,s));return}e.emit("upStage",s)},t.on("mousemove",a.handleMove),t.on(
"mousemovebody",a.handleMoveBody),t.on("click",a.handleClick),t.on("rightClick",a.handleRightClick),t.on("doubleClick",a.handleDoubleClick),t.on("wheel",a.handleWheel),t.on("mousedown",a.handleDown),t.on("mouseup",a.handleUp),t.on("mouseleave",a.handleLeave),t.on("mouseenter",a.handleEnter),n.on("touchdown",a.handleDown),n.on("touchdown",a.handleMove),n.on("touchup",a.handleUp),n.on("touchmove",a.handleMove),n.on("tap",a.handleClick),n.on("doubletap",a.handleDoubleClick),n.on("touchmove",a.handleMoveBody)}function iw(e,t){var n=e.graph,a=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:n.nodes()},skipIndexation:!s,schedule:!0})},
t.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:n.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(J(o))},schedule:!0})},t.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{
edges:[r.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},n.on("nodeAdded",t.addNodeGraphUpdate),n.on("nodeDropped",t.dropNodeGraphUpdate),n.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),n.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),n.on("edgeAdded",t.addEdgeGraphUpdate),
n.on("edgeDropped",t.dropEdgeGraphUpdate),n.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),n.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),n.on("edgesCleared",t.clearEdgesGraphUpdate),n.on("cleared",t.clearGraphUpdate)}function ow(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edge\
sCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var sw={x:.5,y:.5,angle:0,ratio:1},lw=8,cw=.001;function uw(e){var t=e.coords,n=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(t);if(!c.length)return e.extent;for(var u=i(1)||1,d=o==="positions",h=a.width,p=a.height,g=e.extent,y=0;y<lw;y++){for(var m=ao(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=Zt(sw,a,v,r),x=Sg(b,m({x:0,y:0}),h,p),k=Sg(b,m({x:1,y:0}),h,p),S=Math.hypot(k.x-x.x,k.y-x.y)||1,w=1/0,E=-1/0,_=1/0,T=-1/0,C=0,I=c.length;C<I;C++){var A=c[C],M=n[A],L=M.size/u*(d?S:1),P=-L,B=L,F=-L,z=L;if(s){var O=l(M,L);O&&(O.minX<P&&(P=O.minX),O.maxX>B&&(B=O.maxX),O.minY<F&&(F=O.minY),O.maxY>z&&(z=O.maxY))}var W=t[A],
X=W.x,q=W.y;w=Math.min(w,X+P/S),E=Math.max(E,X+B/S),_=Math.min(_,q-z/S),T=Math.max(T,q-F/S)}var ae={x:[w,E],y:[_,T]},Q=Math.max(ae.x[1]-ae.x[0],ae.y[1]-ae.y[0])||1,ne=Math.max(Math.abs(ae.x[0]-g.x[0]),Math.abs(ae.x[1]-g.x[1]),Math.abs(ae.y[0]-g.y[0]),Math.abs(ae.y[1]-g.y[1]));if(g=ae,ne/Q<cw)break}return g}function Sg(e,t,n,a){var r=Nn(e,t);return{x:(1+r.x)*n/2,y:(1-r.y)*a/2}}var dw=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),hw=1500,fw=`.sigma-gesture-hint {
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
}`;function kg(e){var t,n,a=ka("style");a.textContent=e,document.head.appendChild(a);var r=((t=(n=a.sheet)===null||n===void 0?void 0:n.cssRules.length)!==null&&t!==void 0?t:0)>0;return a.remove(),r}var jn=null;function gw(){return jn===null&&(jn=fw,kg("@scope {}")&&(jn=`@scope {
`.concat(jn,`
}`)),kg("@layer sigma-gesture-hint {}")&&(jn=`@layer sigma-gesture-hint {
`.concat(jn,`
}`))),jn}var pw=(function(){function e(t){ie(this,e),D(this,"hideTimeout",null),this.styleElement=ka("style"),this.styleElement.textContent=gw(),t.appendChild(this.styleElement),this.element=ka("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return oe(e,[{key:"show",value:function(n,a){var r=this,i=n==="touch"?a.sharedGestureTouchMessage:dw?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},hw))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),
mw=(function(){function e(t){ie(this,e),D(this,"readBuffer",null),D(this,"fence",null),D(this,"result",new Uint8Array(4)),D(this,"generation",0),D(this,"readGeneration",0),D(this,"lastEvent",null),D(this,"active",!1),D(this,"dirty",!1),D(this,"rafId",null),D(this,"killed",!1),this.options=t}return oe(e,[{key:"pointerMoved",value:function(n){this.lastEvent=n,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var n=this.options,a=n.gl,
r=n.getFrameBuffer,i=n.getPixelRatio,o=n.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Vi(a,s.x,s.y,i(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(n){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(n)})}},{key:"poll",value:function(n){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(
this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(n);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&i(qi(l,c,u,d),n)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var n=this.options.gl;this.fence&&
n.deleteSync(this.fence),this.fence=null,this.readBuffer&&n.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),wg=(function(){function e(t,n){ie(this,e),this.key=t,this.size=n}return oe(e,null,[{key:"compare",value:function(n,a){return n.size>a.size?-1:n.size<a.size||n.key>a.key?1:-1}}])})(),Ao=(function(){function e(){ie(this,e),D(this,"width",0),D(this,"height",0),D(this,"cellSize",0),D(this,"columns",0),D(this,"rows",0),D(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(n,a){this.width=n.width,this.height=n.height,this.cellSize=a,this.columns=Math.ceil(n.width/a),this.rows=Math.ceil(n.height/a),this.cells={}}},{key:"getIndex",value:function(n){var a=Math.floor(n.x/this.cellSize),r=Math.floor(n.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(n,a,r){
var i=new wg(n,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var n in this.cells){var a=this.cells[n];a.sort(wg.compare)}}},{key:"getLabelsToDisplay",value:function(n,a,r){var i=this.cellSize*this.cellSize,o=i/n/n,s=o*a/i,l=Math.ceil(s),c=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),h=Math.max(0,Math.floor(r.y1/this.cellSize)),p=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=h;g<=p;g++)for(var y=u;y<=d;y++){var m=g*this.columns+y,v=this.cells[m];if(v)for(var b=0;b<Math.min(l,v.length);b++)c.push(v[b].key)}else for(var x in this.cells)for(var k=this.cells[x],S=0;S<Math.min(l,k.length);S++)c.push(k[S].key);return c}}])})();function yw(e){var t=e.
graph,n=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);n&&o.add(n);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;t.hasNode(c)&&t.forEachEdge(c,function(p){i.add(p)})}}catch(p){s.e(p)}finally{s.f()}var u=U(r),d;try{var h=function(){var g=d.value;if(o.has(g))return 1;t.forEachEdge(g,function(y,m,v,b){var x=v===g?b:v;r.has(x)&&i.add(y)})};for(u.s();!(d=u.n()).done;)h()}catch(p){u.e(p)}finally{u.f()}return Array.from(i)}var La=150,Ma=50,vw={both:0,node:1,label:2},bw={over:0,above:1,below:2,auto:3},Tg=12,xw=3,Sw=(function(){function e(t){ie(this,e),D(this,"labelGrid",new Ao),D(this,"edgeAnchorGrid",new Ao),D(this,"displayedNodeLabels",new Set),D(this,"displayedEdgeLabels",new Set),D(this,"edgeLabelCandidates",[]),D(this,"renderedNodeLabels",new Set),
D(this,"labelSizeCache",new Map),D(this,"framePassPoints",new Float32Array(0)),D(this,"labelsDirty",!0),this.internals=t}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ao,this.edgeAnchorGrid=new Ao}},{key:"processWebGLLabels",value:function(n){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=n.length;u<d;u++){var h=n[u],p=s[h];if(!(p.visibility==="hidden"||!p.label)){var g=p.labelFont||l,
y=c.get(g);y?y.push(p.label):c.set(g,[p.label])}}var m=U(c),v;try{for(m.s();!(v=m.n()).done;){var b=se(v.value,2),x=b[0],k=b[1],S=oo(x),w=S.family,E=S.weight,_=S.style,T=i.registerFont(w,E,_);i.ensureGlyphsReady(k,T)}}catch(C){m.e(C)}finally{m.f()}}},{key:"measureNodeLabel",value:function(n){var a,r;if(!n.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=n.labelSize)!==null&&a!==void 0?a:14,c=n.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(n.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=oo(c),h=d.family,p=d.weight,g=d.style,y=o.registerFont(h,p,g),m=o.measureLabel(n.label,
l,y);return this.labelSizeCache.set(u,m),m}},{key:"nodeLabelBox",value:function(n,a){var r,i,o,s,l;if(n.visibility==="hidden"||n.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(n),u=c.width,d=c.height,h=c.textHeight;if(!u)return null;var p=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:$n,g=a+p,y=n.labelBackgroundColor?(o=n.labelBackgroundPadding)!==null&&o!==void 0?o:bo:0,m=u/2,v=d/2,b=m+y,x=v+y,k=h/2,S=0,w=0;switch((s=n.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(g+m);break;case"above":w=-(g+k);break;case"below":w=g+k;break;case"over":break;default:S=g+m}var E=(l=n.labelAngle)!==null&&l!==void 0?l:0,_=Hi({x:S,y:w},E),T=_.x,C=_.y,I=Math.abs(Math.cos(
E)),A=Math.abs(Math.sin(E)),M=I*b+A*x,L=A*b+I*x;return{minX:T-M,maxX:T+M,minY:C-L,maxY:C+L}}},{key:"computeDisplayedNodeLabels",value:function(){var n=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-La,y:-Ma}),s=this.internals.viewportToFramedGraph({x:r+La,y:-Ma}),l=this.internals.viewportToFramedGraph({x:-La,y:i+Ma}),c=this.internals.viewportToFramedGraph({x:r+La,y:i+Ma}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),h=Math.min(o.y,s.y,l.y,c.y),p=Math.max(o.y,s.y,l.y,c.y),g=Zt({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(O){var W=Nn(g,O);return{x:(1+W.x)*r/2,y:(1-W.y)*i/2}},m=y({x:u,y:h}),v=y({x:d,y:h}),b=y({x:u,y:p}),
x=y({x:d,y:p}),k={x1:Math.min(m.x,v.x,b.x,x.x),y1:Math.min(m.y,v.y,b.y,x.y),x2:Math.max(m.x,v.x,b.x,x.x),y2:Math.max(m.y,v.y,b.y,x.y)},S=this.internals,w=S.settings,E=S.nodeDataCache,_=S.nodesWithForcedLabels,T=this.labelGrid.getLabelsToDisplay(n.ratio,w.labelDensity,k);Nl(T,_);for(var C=0,I=T.length;C<I;C++){var A=T[C],M=E[A];if(!this.displayedNodeLabels.has(A)&&!(M.visibility==="hidden"||M.labelVisibility==="hidden")&&M.label&&!(M.x<u||M.x>d||M.y<h||M.y>p)){var L=this.internals.framedGraphToViewport(M),P=L.x,B=L.y,F=this.internals.scaleSize(M.size);!fn(M)&&F<w.labelRenderedSizeThreshold||P<-La-F||P>r+La+F||B<-Ma-F||B>i+Ma+F||this.displayedNodeLabels.add(A)}}}},{key:"buildFramePassPoints",value:function(){var n=this.internals,a=n.nodeDataCache,r=n.nodeDataTexture;if(!r)return{data:this.framePassPoints,
count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,h=c.value,p=a[h];if(p){var g=r.getIndex(h);g<0||(o[s*3]=g,o[s*3+1]=(u=Bn[p.labelPosition||Qt.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=p.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(n,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var h=d.value;if(!this.renderedNodeLabels.has(h)){var p=i[h];a&&p.labelDepth!==a||(this.renderedNodeLabels.add(h),c.push(h))}}}catch(Ze){
u.e(Ze)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var g,y,m,v=0,b=0,x=c.length;b<x;b++){var k=i[c[b]];v+=k.label.length}o.reallocate(v);for(var S=14,w=(g=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&g!==void 0?g:$n,E=Qt.labelPosition,_=(s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",T=new Map,C=0,I=0,A=c.length;I<A;I++){var M,L,P,B,F=c[I],z=i[F],O=z.labelFont||_,W=T.get(O);if(W===void 0){var X=oo(O),q=X.family,ae=X.weight,Q=X.style;W=o.registerFont(q,ae,Q),T.set(O,W)}var ne={text:z.label,x:z.x,y:z.y,size:(M=z.labelSize)!==null&&M!==void 0?M:S,color:z.labelColor,nodeSize:z.size,margin:w,position:(L=z.labelPosition)!==null&&L!==void 0?L:E,hidden:!1,
forceLabel:fn(z),type:"default",zIndex:(P=z.zIndex)!==null&&P!==void 0?P:0,parentType:"node",parentKey:F,fontKey:W,labelAngle:(B=z.labelAngle)!==null&&B!==void 0?B:0,nodeIndex:l.getIndex(F)},wt=o.processLabel(F,C,ne);C+=wt}o.invalidateBuffers()}o.render(n)}}},{key:"renderBackdrops",value:function(n,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,c=r.pixelRatio,u=r.nodeDataTexture,d=[],h=U(s),p;try{for(h.s();!(p=h.n()).done;){var g,y=p.value,m=o[y];if(!(!m||m.visibility==="hidden")&&!(a&&m.depth!==a)){var v=(g=u?.getIndex(y))!==null&&g!==void 0?g:-1;v<0||d.push({key:y,nodeIndex:v})}}}catch(Pn){h.e(Pn)}finally{h.f()}if(d.length!==0){i.reallocate(d.length);for(var b=0;b<d.length;b++){var x,k,S,w,E,_,T,C,I=d[b],A=I.key,M=I.nodeIndex,L=o[A],
P=this.displayedNodeLabels.has(A),B=P?this.measureNodeLabel(L):{width:0,height:0,textHeight:0},F=B.textHeight,z=B.width,O=B.height,W=0,X=0;if(P&&L.labelAttachment&&l){var q=l.getEntry(A,L.labelAttachment);if(q){var ae=L.labelAttachmentPlacement||"below";if(ae==="below"||ae==="above"){var Q=q.height/c;O+=Q+vn,z=Math.max(z,q.width/c),X=ae==="below"?(Q+vn)/2:-(Q+vn)/2}else{var ne=q.width/c;z+=ne+vn,O=Math.max(O,q.height/c),W=ae==="right"?(ne+vn)/2:-(ne+vn)/2}}}var wt=L.backdropColor?Jt(L.backdropColor):[255,255,255,255],Ze=L.backdropShadowColor?Jt(L.backdropShadowColor):[0,0,0,128],qt=wt.map(function(Pn){return Pn/255}),da=Ze.map(function(Pn){return Pn/255}),ir=(x=L.backdropShadowBlur)!==null&&x!==void 0?x:12,or=(k=L.backdropPadding)!==null&&k!==void 0?k:6,sr=L.backdropBorderColor?Jt(L.backdropBorderColor):
[0,0,0,0],cx=sr.map(function(Pn){return Pn/255}),ux=(S=L.backdropBorderWidth)!==null&&S!==void 0?S:0,dx=(w=L.backdropCornerRadius)!==null&&w!==void 0?w:0,ih=(E=L.backdropLabelPadding)!==null&&E!==void 0?E:-1,hx=ih<0?or:ih,fx=(_=vw[(T=L.backdropArea)!==null&&T!==void 0?T:"both"])!==null&&_!==void 0?_:0,gx={key:A,nodeIndex:M,label:L.label,labelWidth:z,labelHeight:O,textHeight:F,type:"default",position:L.labelPosition||Qt.labelPosition,labelAngle:(C=L.labelAngle)!==null&&C!==void 0?C:0,backdropColor:qt,backdropShadowColor:da,backdropShadowBlur:ir,backdropPadding:or,backdropBorderColor:cx,backdropBorderWidth:ux,backdropCornerRadius:dx,backdropLabelPadding:hx,backdropArea:fx,labelBoxOffset:[W,X]};i.processBackdrop(b,gx)}i.invalidateBuffers(),i.render(n)}}},{key:"renderLabelBackgrounds",value:function(n,a){
var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=Ue.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var h=d.value,p=o[h];!p||p.visibility==="hidden"||a&&p.labelDepth!==a||!l&&!p.labelBackgroundColor||c.push(h)}}catch(M){u.e(M)}finally{u.f()}if(c.length!==0){i.reallocate(c.length);for(var g=0;g<c.length;g++){var y,m,v,b,x=c[g],k=o[x],S=(y=s?.getIndex(x))!==null&&y!==void 0?y:-1;if(!(S<0)){var w=this.measureNodeLabel(k),E=w.width,_=w.height,T=w.textHeight,C=Hn(this.internals.pickingState,"nodeLabel",x)||Hn(this.internals.pickingState,"node",x),I=k.labelBackgroundColor?tt(k.labelBackgroundColor):tt("transparent"),A={nodeIndex:S,id:Fn(C),color:I,labelWidth:E,labelHeight:_,textHeight:T,positionMode:(m=
Bn[k.labelPosition||Qt.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(v=k.labelAngle)!==null&&v!==void 0?v:0,padding:(b=k.labelBackgroundPadding)!==null&&b!==void 0?b:bo};i.processLabelBackground(g,A)}}i.invalidateBuffers(),i.render(n)}}},{key:"cacheAttachments",value:function(n){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var h=o[d];if(!(!h||h.visibility==="hidden")&&!(n&&h.depth!==n)&&h.labelAttachment){var p=l.getNodeAttributes(d),g=this.measureNodeLabel(h),y=g.width,m=g.height,v={node:d,attributes:p,pixelRatio:i,labelWidth:y,labelHeight:m};r.renderAttachment(d,h.labelAttachment,v)}}}}catch(b){c.e(b)}finally{c.f()}r.regenerateAtlas()}}},
{key:"renderAttachments",value:function(n,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,c=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var h=U(l),p;try{for(h.s();!(p=h.n()).done;){var g,y,m,v,b=p.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(a&&x.labelDepth!==a)&&x.labelAttachment){var k=i.getEntry(b,x.labelAttachment);if(k){var S=(g=u?.getIndex(b))!==null&&g!==void 0?g:-1;if(!(S<0)){var w=this.measureNodeLabel(x),E=w.width,_=w.height,T=w.textHeight,C=(y=Af[x.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(d,{nodeIndex:S,atlasX:k.x,atlasY:k.y,atlasW:k.width,atlasH:k.height,attachWidth:k.width/c,attachHeight:k.height/
c,positionMode:(m=Bn[x.labelPosition||Qt.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:C,labelWidth:E,labelHeight:_,textHeight:T,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),d++}}}}}}catch(I){h.e(I)}finally{h.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(Ar),o.invalidateBuffers(),o.render(n))}}},{key:"computeDisplayedEdgeLabels",value:function(){var n=this.internals,a=n.graph,r=n.stateManager,i=n.settings,o=n.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,c=r.hovered,u=yw({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});Nl(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=
new Set}},{key:"filterEdgeLabelsForDepth",value:function(n){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var h=r.extremities(d),p=i[h[0]],g=i[h[1]],y=o[d];!y||!p||!g||y.visibility==="hidden"||y.labelVisibility==="hidden"||p.visibility==="hidden"||g.visibility==="hidden"||n&&y.labelDepth!==n||y.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(n,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,c=r.edgeLabelProgram,u=r.nodeDataTexture,d=r.edgeDataTexture;if(c){var h=this.filterEdgeLabelsForDepth(a),p=U(h),g;try{for(p.s();!(g=p.n()).done;){var y=g.value;this.displayedEdgeLabels.add(y)}}catch(ne){p.
e(ne)}finally{p.f()}if(h.length!==0){if(this.labelsDirty){var m,v,b=0,x=U(h),k;try{for(x.s();!(k=x.n()).done;){var S=k.value;b+=s[S].label.length}}catch(ne){x.e(ne)}finally{x.f()}c.reallocate(b);var w=(m=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&m!==void 0?m:5,E="over",_=0,T=U(h),C;try{for(T.s();!(C=T.n()).done;){var I,A,M=C.value,L=i.extremities(M),P=L[0],B=L[1],F=o[P],z=o[B],O=s[M],W=u.getIndex(P),X=u.getIndex(B),q=d.getIndex(M),ae={text:O.label,x:(F.x+z.x)/2,y:(F.y+z.y)/2,size:Tg,color:O.labelColor,nodeSize:0,nodeIndex:-1,margin:w,position:(I=O.labelPosition)!==null&&I!==void 0?I:E,hidden:!1,forceLabel:fn(O),type:"default",zIndex:(A=O.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:M,fontKey:"",labelAngle:0,sourceX:F.x,sourceY:F.
y,targetX:z.x,targetY:z.y,sourceSize:F.size,targetSize:z.size,sourceShape:F.shape||"circle",targetShape:z.shape||"circle",edgeSize:O.size,offset:0,edgeAttributes:O,sourceNodeIndex:W,targetNodeIndex:X,edgeIndex:q},Q=c.processEdgeLabel(M,_,ae);_+=Q}}catch(ne){T.e(ne)}finally{T.f()}c.invalidateBuffers()}c.render(n)}}}},{key:"renderEdgeLabelBackgrounds",value:function(n,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var h=Ue.edgeLabel.writesPickingThisFrame(this.internals),p=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",y=this.filterEdgeLabelsForDepth(a),m=[],v=U(y),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!h&&
!c[x].labelBackgroundColor||m.push(x)}}catch(F){v.e(F)}finally{v.f()}if(m.length!==0){s.reallocate(m.length);for(var k=0;k<m.length;k++){var S,w,E,_=m[k],T=c[_],C=T.label,I=l.measureLabelAtlasWidth(C),A=(S=T.labelPosition)!==null&&S!==void 0?S:g,M=typeof A=="string"&&(w=bw[A])!==null&&w!==void 0?w:0,L=Hn(this.internals.pickingState,"edgeLabel",_)||Hn(this.internals.pickingState,"edge",_),P=T.labelBackgroundColor?tt(T.labelBackgroundColor):tt("transparent"),B={edgeIndex:d.getIndex(_),baseFontSize:Tg,totalTextWidth:I,positionMode:M,margin:p,padding:(E=T.labelBackgroundPadding)!==null&&E!==void 0?E:xw,color:P,id:Fn(L),edgeAttributes:T};s.processEdgeLabelBackground(k,_,B)}s.invalidateBuffers(),s.render(n)}}}}])})(),kw=(function(){function e(t,n,a,r){ie(this,e),D(this,"nodeStates",new Map),D(this,
"edgeStates",new Map),D(this,"hovered",null),D(this,"dirtyNodes",new Set),D(this,"dirtyEdges",new Set),D(this,"graphStateChanged",!1),D(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=n,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=Cl(r)}return oe(e,[{key:"getNodeState",value:function(n){n=""+n;var a=this.nodeStates.get(n);return a||(a=qh(this.customNodeStateDefaults),this.nodeStates.set(n,a)),a}},{key:"getEdgeState",value:function(n){n=""+n;var a=this.edgeStates.get(n);return a||(a=Kh(this.customEdgeStateDefaults),this.edgeStates.set(n,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var n=new Set,a=U(this.nodeStates),r;try{for(a.
s();!(r=a.n()).done;){var i=se(r.value,2),o=i[0],s=i[1];s.isHighlighted&&n.add(o)}}catch(l){a.e(l)}finally{a.f()}return n}},{key:"setNodeState",value:function(n,a){n=""+n;var r=this.getNodeState(n);if(Sa(r,a)){var i=j(j({},r),a);this.nodeStates.set(n,i),this.dirtyNodes.add(n),this.updateHoveredNodeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(n,a){n=""+n;var r=this.getEdgeState(n);if(Sa(r,a)){var i=j(j({},r),a);this.edgeStates.set(n,i),this.dirtyEdges.add(n),this.updateHoveredEdgeTracking(n,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(n){if(Sa(this.graphState,n)){var a=j(j({},this.graphState),n);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=
!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Sa(l,a)){var c=j(j({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(n,a){var r=!1,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Sa(l,a)){var c=j(j({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(n){var a=U(n),r;try{for(a.s();!(r=
a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(n){this.nodeStates.delete(n),this.dirtyNodes.delete(n),this.clearHoveredFor("node",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(n){this.edgeStates.delete(n),this.dirtyEdges.delete(n),this.clearHoveredFor("edge",n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(n){var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(n){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},
{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ro("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ro("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=Cl(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(n){this.hovered=n}},{key:"clearHoveredFor",value:function(n,a){this.hovered&&this.hovered.key===a&&Ro(n).includes(this.hovered.kind)&&(this.hovered=null)}},
{key:"clearHoveredForKinds",value:function(n){this.hovered&&n.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var n,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(r=!0),c.isDragged&&(i=!0),a&&r&&i)break}}catch(d){o.e(d)}finally{o.f()}!a&&((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFrom\
Edges",value:function(){var n,a=((n=this.hovered)===null||n===void 0?void 0:n.kind)==="node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=se(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=j(j({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(
s,j(j({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===n&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(n,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==n){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,j(j({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:n}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===n&&(this.hovered=null)}}])})(),Eg=1,_g=2,Ag=3,Cg=4,ww=(function(e){function t(n,a){var r,i,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,
t),l=Te(this,t),D(l,"nodeReducer",null),D(l,"edgeReducer",null),D(l,"stageCanvas",null),D(l,"mouseLayer",null),D(l,"gestureHint",null),D(l,"extraElements",{}),D(l,"webGLContext",null),D(l,"pickingFrameBuffer",null),D(l,"pickingTexture",null),D(l,"pickingDepthBuffer",null),D(l,"activeListeners",{}),D(l,"nodeVariableEntries",[]),D(l,"edgeVariableEntries",[]),D(l,"edgePathsByName",new Map),D(l,"nodeProgramIndex",{}),D(l,"edgeProgramIndex",{}),D(l,"edgeTextureIndexCache",{}),D(l,"nodeGraphCoords",{}),D(l,"nodeExtent",{x:[0,1],y:[0,1]}),D(l,"matrix",et()),D(l,"invMatrix",et()),D(l,"correctionRatio",1),D(l,"frameId",0),D(l,"customBBox",null),D(l,"gpuTimerExt",void 0),D(l,"activeGpuTimerQuery",null),D(l,"pendingGpuTimerQueries",[]),D(l,"normalizationFunction",ao({x:[0,1],y:[0,1]})),D(l,"graphToVi\
ewportRatio",1),D(l,"pickingState",Zk()),D(l,"prevNodeVisibilities",{}),D(l,"width",0),D(l,"height",0),D(l,"autoRescaleFrozen",!1),D(l,"stylesDeclaration",null),D(l,"resolvedStageStyle",{}),D(l,"renderFrame",null),D(l,"contextLost",!1),D(l,"pendingProcess","full"),D(l,"needToRefreshState",!1),D(l,"checkEdgesEventsFrame",null),D(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),D(l,"depthLayers",J(Yi)),D(l,"customLayerPrograms",new Map),D(l,"nodeShapeSlug",null),D(l,"sdfAtlas",null),D(l,"depthRanges",{nodes:{},edges:{}}),D(l,"nodeBaseDepth",{}),D(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,h=c.settings,p=h===void 0?{}:h,g=c.nodeReducer,y=c.edgeReducer,m=c.customNodeState,v=c.customEdgeState,b=c.customGraphState;l.stateManager=new kw(function(){return l.scheduleStateRefresh()},
m,v,b);var x=u??Zh;l.stylesDeclaration=d?{nodes:(r=d.nodes)!==null&&r!==void 0?r:Qi.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:Qi.edges,stage:d.stage}:Qi,l.nodeReducer=g??null,l.edgeReducer=y??null;var k=Rl(l.stylesDeclaration.nodes);l.nodeReducer&&(k.dependency="graph-state"),l.edgeStyleAnalysis=Rl(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Pl(l.stylesDeclaration.stage,l.stateManager.graphState));var S=rf(p);if(io(S),S.enableNodeDrag){var w=k.xAttribute,E=k.yAttribute;if((!w||!E)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attri\
bute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(af(n),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new Yk(n,function(z,O){for(var W=0;W<z.length;W++){var X=l.stateManager.getEdgeState(z[W]);X.parallelIndex=W,X.parallelCount=O}});var _=new Xk(n,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(z,O){return l.emit(z,O)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:J(Yi),!(d!=null&&d.nodes)&&!Ki.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".concat(Ki.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!Xi.every(function(z){return l.depthLayers.includes(z)}))throw new Error("Sigma: depthLayers must include ".
concat(Xi.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new ic(l.depthLayers),edges:new ic(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=ka("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var T=new cg(l.webGLContext),C=new oc(l.webGLContext,{channels:1}),I=new ug(l.webGLContext),A=new oc(l.webGLContext,{channels:4}),M=l.webGLContext,L=new mw({gl:M,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.
pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(O,W){var X;return Dg(l.internals,(X=l.pickingState.lookup[O])!==null&&X!==void 0?X:null,W)}}),P=l.initPrograms(x,S),B=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,F=null;return B&&Object.keys(B).length>0&&(F=new lg(M,B,function(){return l.scheduleRender()})),l.internals=j(j({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:x,pixelRatio:xr(),graph:n,stateManager:l.stateManager,dragManager:_,hoverResolver:L,nodeStyleAnalysis:k,pickingState:l.pickingState},P),{},{attachmentManager:F,nodeDataTexture:T,nodeFrameTexture:C,edgeDataTexture:I,edgeFrameTexture:A,getDimensions:function(){return l.
getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(O){return l.getHitAtPosition(O)},setNodeState:function(O,W){return l.setNodeState(O,W)},setEdgeState:function(O,W){return l.setEdgeState(O,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(O){return l.viewportToFramedGraph(O)},viewportToGraph:function(O){return l.viewportToGraph(O)},framedGraphToViewport:function(O){return l.framedGraphToViewport(O)},scaleSize:function(O){return l.scaleSize(O)},emit:function(O,W){return l.emit(O,W)}}),l.labelRenderer=new Sw(l.internals),l.resize(),
l.initializeWebGLLabels(),l.camera=new fg,l.bindCameraHandlers(),l.mouseCaptor=new Hk(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Kk(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Ee(t,e),oe(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Gn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(
a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},
{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),
this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=kl(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=qi.apply(void 0,J(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return rw(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return iw({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.
bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){ow(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.
internals.nodeShapeMap[a.shape]]:Ta(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=uw({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,q){return a.labelRenderer.nodeLabelBox(X,q)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=
ao(this.customBBox||this.nodeExtent);var h=new fg,p=Zt(h.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",y=!1;_o(this.pickingState,"node");for(var m=r.nodes(),v=0,b=m.length;v<b;v++){var x=m[v],k=this.internals.nodeDataCache[x],S=this.nodeGraphCoords[x];k.x=S.x,k.y=S.y,this.normalizationFunction.applyTo(k),k.visibility!==this.prevNodeVisibilities[x]&&(y=!0),typeof k.label=="string"&&k.visibility!=="hidden"&&k.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,k.size,this.framedGraphToViewport(k,{matrix:p})),g&&k.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(
x,k.size,this.framedGraphToViewport(k,{matrix:p}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var w=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var E=this.internals.nodeDataCache,_=U(this.depthLayers),T;try{for(_.s();!(T=_.n()).done;){var C=T.value,I=this.itemBuckets.nodes.getSorted(C,function(W){return E[W].zIndex});if(I.length!==0){this.depthRanges.nodes[C]=[{offset:w,count:I.length}];var A=U(I),M;try{for(A.s();!(M=A.n()).done;){var L=M.value;this.nodeBaseDepth[L]=C,vg(this.pickingState,"node",L),this.addNodeToProgram(L,w++)}}catch(W){A.e(W)}finally{A.f()}}}}catch(W){_.e(W)}finally{_.f()}this.nodeProgram.invalidateBuffers();for(var P=0,B=m.length;P<B;P++)this.prevNodeVisibilities[m[P]]=this.internals.nodeDataCache[m[P]].
visibility;this.labelRenderer.processWebGLLabels(m);var F=U(this.customLayerPrograms.values()),z;try{for(F.s();!(z=F.n()).done;){var O=z.value.program;O.cacheData&&O.cacheData()}}catch(W){F.e(W)}finally{F.f()}return y}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;_o(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(g){return o[g].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:i,count:u.length}];var d=U(u),h;try{for(d.s();!(h=d.n()).done;){var p=h.value;this.edgeBaseDepth[p]=c,vg(this.pickingState,"edge",p),this.addEdgeToProgram(
p,i++)}}catch(g){d.e(g)}finally{d.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(zl(this.depthRanges.nodes,r,o),Ol(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(zl(this.depthRanges.edges,r,o),Ol(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){
return a.cleanCameraState(i,r.cameraPanBoundaries&&re(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=j({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],h=u[1],p=se(c.y,2),g=p[0],y=p[1],m=[this.graphToViewport({x:d,y:g},{cameraState:a}),
this.graphToViewport({x:h,y:g},{cameraState:a}),this.graphToViewport({x:d,y},{cameraState:a}),this.graphToViewport({x:h,y},{cameraState:a})],v=1/0,b=-1/0,x=1/0,k=-1/0;m.forEach(function(L){var P=L.x,B=L.y;v=Math.min(v,P),b=Math.max(b,P),x=Math.min(x,B),k=Math.max(k,B)});var S=b-v,w=k-x,E=this.getDimensions(),_=E.width,T=E.height,C=0,I=0;if(S>=_?b<_-o?C=b-(_-o):v>o&&(C=v-o):b>_+o?C=b-(_+o):v<-o&&(C=v+o),w>=T?k<T-o?I=k-(T-o):x>o&&(I=x-o):k>T+o?I=k-(T+o):x<-o&&(I=x+o),C||I){var A=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),M=this.viewportToFramedGraph({x:C,y:I},{cameraState:a});C=M.x-A.x,I=M.y-A.y,l.x+=C,l.y+=I}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Zt(a,r,
i,o),this.invMatrix=Zt(a,r,i,o,!0),this.correctionRatio=Sl(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=j({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Jk(this.pickingState,this.internals),Qk(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),
this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=c}var u=this.
internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ne){return ne.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),h=Ue.edge.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var p=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(p.bindFramebuffer(p.FRAMEBUFFER,this.pickingFrameBuffer),
p.viewport(0,0,g,y),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Ag),this.internals.edgeDataTexture.bind(Cg),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Eg),this.internals.settings.renderLabels){this.labelRenderer.
computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),v=m.data,b=m.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(_g)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=U(this.customLayerPrograms.values()),k;try{for(x.s();!(k=x.n()).done;){var S=k.value.program;S.preRender&&S.preRender(d)}}catch(ne){x.e(ne)}finally{x.f()}p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),p.blendFunc(p.ONE,p.ONE_MINUS_SRC_ALPHA);var w=!this.internals.settings.hideLabelsOnMove||!o,E=U(this.depthLayers),_;try{for(E.s();!(_=E.n()).done;){var T=_.value,C=U(this.customLayerPrograms.
values()),I;try{for(C.s();!(I=C.n()).done;){var A=I.value;A.depth===T&&A.program.render(d)}}catch(ne){C.e(ne)}finally{C.f()}var M=this.depthRanges.edges[T];if(M&&(!this.internals.settings.hideEdgesOnMove||!o)){var L=U(M),P;try{for(L.s();!(P=L.n()).done;){var B=P.value,F=B.offset,z=B.count;z>0&&this.edgeProgram.render(h,F,z)}}catch(ne){L.e(ne)}finally{L.f()}}this.internals.settings.renderEdgeLabels&&w&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ue.edgeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderEdgeLabels(d,T)),this.labelRenderer.cacheAttachments(T),this.labelRenderer.renderBackdrops(j(j({},d),{},{pickingFrameBuffer:null}),T);var O=this.depthRanges.nodes[T];if(O){var W=U(O),X;try{for(W.s();!(X=W.n()).done;){var q=X.value,
ae=q.offset,Q=q.count;Q>0&&this.nodeProgram.render(d,ae,Q)}}catch(ne){W.e(ne)}finally{W.f()}}w&&(this.labelRenderer.renderAttachments(j(j({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderLabelBackgrounds(Ue.nodeLabel.writesPickingThisFrame(this.internals)?d:j(j({},d),{},{pickingFrameBuffer:null}),T),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,T))}}catch(ne){E.e(ne)}finally{E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(p.bindFramebuffer(p.READ_FRAMEBUFFER,this.pickingFrameBuffer),p.bindFramebuffer(p.DRAW_FRAMEBUFFER,null),p.blitFramebuffer(0,0,g,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,p.COLOR_BUFFER_BIT,p.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&
this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=j({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension(
"EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,r=this.gpuTimerExt;if(!r){
this.pendingGpuTimerQueries.forEach(function(d){var h=d.query;return a.deleteQuery(h)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!i){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=se(this.nodeVariableEntries[s],
2),h=d[0],p=d[1];o[h]=(c=(u=o[h])!==null&&u!==void 0?u:r[h])!==null&&c!==void 0?c:p.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(Dl(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.
internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},On(this.internals.nodesWithForcedLabels,a,fn(o)),On(this.internals.nodesWithBackdrop,a,Fl(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){bg(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.
delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],h=u[1];i[d]=(l=(c=i[d])!==null&&c!==void 0?c:r[d])!==null&&l!==void 0?l:h.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?r.selfLoopPath||r.path:r.parallelPath||r.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var h=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,p=d.spread.compute(i.parallelIndex,i.parallelCount,h);!c&&this.internals.graph.isDirected(a)&&s>l&&(p=-p),r[d.spread.variable]=p}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.getEdgeAttributes(a),i=this.stateManager.
getEdgeState(a),o={};if(Il(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=j(j({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,On(this.internals.edgesWithForcedLabels,a,fn(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),bg(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearN\
odeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},
this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),_o(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),_o(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.apply(i,[a,o.x,o.y,o.size,
this.getNodeShapeId(o)].concat(J(no(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(Hn(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,h=!d&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,p=this.edgeProgram.resolveEdgeIds(s,d,h),g=p.pathId,y=p.headId,m=p.tailId,v=p.headLengthRatio,b=p.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,
v,b,g,y,m),this.edgeProgram.process(Hn(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.
internals.settings.labelPickingPadding,nodeDataTextureUnit:Ag,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:_g,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Cg,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Eg,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error('Sigma: layer "'.concat(
a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();if(!r)throw new Error(
"Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(
a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=ng(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,h=s.attachmentProgram,p=s.framePass,g=s.shapeSlug,y=s.shapeNameToIndex,m=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=p,this.nodeVariableEntries=Object.entries(v),g&&(this.nodeShapeSlug=g);var b=ag(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,a?.nodes),x=b.edgeProgram,
k=b.createLabelPrograms,S=b.framePass,w=b.variables,E=b.paths;return this.createEdgeLabelPrograms=k,this.edgeProgram=x,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(w),this.edgePathsByName=new Map(E.map(function(_){return[_.name,_]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:h,nodeShapeMap:y??null,nodeGlobalShapeIds:m??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||
s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(h){c.e(h)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=ka(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(
i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",j({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.extraElements[a];if(!r)
throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.
join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){
return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){
var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},{key:"_\
setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new pw(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&ew(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Pl(
this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return j({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return j({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return j({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=r,io(this.internals.
settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=j(j({},this.internals.settings),a),io(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=xr(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)
this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(J(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.
bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){a.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(u)&&(s=!0)}}catch(g){
l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){a.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),h;try{for(d.s();!(h=d.n()).done;){var p=h.value;this.refreshEdgeState(p)&&(s=!0)}}catch(g){d.e(g)}finally{d.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,c=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===
null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var h=this.internals.nodeDataCache[a];this.internals.attachmentManager&&h.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var p;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&h.shape&&h.shape in this.internals.nodeShapeMap?p=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[h.shape]]:p=Ta(h.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,h.x,h.y,h.size,p].concat(J(no(h)),[h.color])),c&&h.depth!==c&&this.updateNodeDepthRanges(a,c,h.depth);var g=this.nodeProgramIndex[a];return g!==void 0&&(this.addNodeToProgram(a,g),this.nodeProgram.invalidateBuffers()),u!==void 0&&h.zIndex!==u}var y=this.internals.graph.getNodeAttributes(a),m=this.stateManager.getNodeState(
a),v=r.size,b=r.shape,x=r.depth,k=r.zIndex,S=r.labelAttachment,w=r.rotationAlignment,E=r.labelRotationAlignment,_=r.color;Dl(this.stylesDeclaration.nodes,y,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,y,m);var T=this.nodeGraphCoords[a],C=r.x!==T.x||r.y!==T.y;if(C&&(T.x=r.x,T.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),On(this.internals.nodesWithForcedLabels,a,fn(r)),On(this.internals.nodesWithBackdrop,a,Fl(r)),C||r.size!==v||r.shape!==b||r.rotationAlignment!==w||r.labelRotationAlignment!==
E||r.color!==_){var I,A;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?A=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:A=Ta(r.shape||"circle"),(I=this.internals.nodeDataTexture).updateNode.apply(I,[a,r.x,r.y,r.size,A].concat(J(no(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==x&&this.updateNodeDepthRanges(a,x,r.depth);var M=this.nodeProgramIndex[a];return M!==void 0&&(this.addNodeToProgram(a,M),this.nodeProgram.invalidateBuffers()),r.zIndex!==k}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);
var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=r.depth,h=r.zIndex,p=r.size,g=r.path,y=r.selfLoopPath,m=r.parallelPath,v=r.head,b=r.tail;Il(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,c),this.applyEdgeSpread(a,r,u),On(this.internals.edgesWithForcedLabels,a,fn(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==d&&this.updateEdgeDepthRanges(a,d,r.depth);var x=this.edgeProgramIndex[a];if(x!==void 0){var k=r.size!==p||r.path!==g||r.selfLoopPath!==y||r.parallelPath!==m||r.head!==v||r.tail!==b;if(k)this.addEdgeToProgram(a,x),this.edgeProgram.invalidateBuffers();else{
var S=this.internals.graph.source(a),w=this.internals.graph.target(a),E=this.internals.nodeDataCache[S],_=this.internals.nodeDataCache[w],T=this.edgeTextureIndexCache[a];this.edgeProgram.process(Hn(this.pickingState,"edge",a),x,E,_,r,T),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==h}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E){return r.addNode(E)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(E){return r.addEdge(E)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,h=u?.length||0;d<h;d++){var p,
g,y=""+u[d],m=(p=this.internals.nodeDataCache[y])===null||p===void 0?void 0:p.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[y])!==null&&g!==void 0&&g.labelAttachment||m)&&this.internals.attachmentManager.invalidateNode(y),i){var v=this.nodeProgramIndex[y];if(v===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,v)}}i&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],x=0,k=b.length;x<k;x++){var S=""+b[x];if(this.updateEdge(S),i){var w=this.edgeProgramIndex[S];if(w===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,w)}}i&&b.length>0&&
(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh(j(j({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,c=i.y,u=this.internals.settings,d=u.minCameraRatio,h=u.maxCameraRatio;typeof h=="number"&&(r=Math.min(r,h)),typeof d=="number"&&(r=Math.max(r,d));var p=r/o,g={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(a),m=this.viewportToFramedGraph(
g);return{angle:s,x:(y.x-m.x)*(1-p)+l,y:(y.y-m.y)*(1-p)+c,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Zt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=Nn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.
length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Zt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=Nn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFrame\
dGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=r.length;c<u;c++){var d=a[r[c]],h=d.x,p=d.y;h<i&&(i=h),h>o&&(o=h),p<s&&(s=p),p>l&&(l=p)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},
{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),
(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(g){c.e(g)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.
kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var h;(h=this.webGLContext.getExtension("WEBGL_lose_context"))===null||h===void 0||h.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var p in this.extraElements)this.extraElements[p].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(
r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(to),Ig=ww;var KR=Pe(un());function Pg(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function zg(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=Pg(n,0),i=Pg(a,0),o=`
`.concat(_a,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function Ng(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function Og(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=Ng(n,0),i=Ng(a,0),o=`
`.concat(_a,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function Fg(e,t){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,t)}function Gg(e){var t=e??{},n=t.cornerRadius,a=t.rotation,r=Fg(n,0),i=Fg(a,0),o=`
`.concat(_a,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var Tw="pixels",Ew="butt";function _w(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function Aw(e){var t,n;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(t=e.tail)!==null&&t!==void 0?t:0,head:(n=e.head)!==null&&n!==void 0?n:0}}function Bg(e){var t,n,a,r,i,o,s,l=e??{},c=(t=l.dashColor)!==null&&t!==void 0?t:{attribute:"color"},u=(n=l.gapColor)!==null&&n!==void 0?n:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},h=(o=l.align)!==null&&o!==void 0?o:.5,p=(s=l.cap)!==null&&s!==void 0?s:Ew,g=_w(l.solidExtremities),y=Aw(l.solidMargin),
m=mr(c,"dashColor"),v=[d.dashSize,d.gapSize,d.dashOffset].map(function(A){var M;return((M=A.mode)!==null&&M!==void 0?M:Tw)==="relative"?1:0}),b=[{name:"u_sizeMode",type:"vec3",value:v},{name:"u_align",type:"float",value:h},{name:"u_solidExtremities",type:"vec2",value:[g.tail?1:0,g.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],x=J(m.attributes),k=m.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var w=mr(u,"gapColor");S=w.glsl,x.push.apply(x,J(w.attributes)),k=k||w.needsNodeColors}var E=!("value"in d.dashSize),_=!("value"in d.gapSize),T=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(A){if("value"in d[A])b.push({name:"u_".concat(A),type:"float",value:d[A].value});else{var M;x.push({name:"\
a_".concat(A),size:1,type:WebGL2RenderingContext.FLOAT,source:d[A].attribute}),b.push({name:"u_".concat(A),type:"float",value:(M=d[A].default)!==null&&M!==void 0?M:0})}});var C=function(M,L){return L?"(v_".concat(M," > 0.0 ? v_").concat(M," : u_").concat(M,")"):"u_".concat(M)},I=`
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
  float gapSizeValue = `).concat(C("gapSize",_),`;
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
`);return{name:"dashed",glsl:I,uniforms:b,attributes:x,needsNodeColors:k}}function $g(e){var t=e??{},n=t.segments,a=n===void 0?16:n,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Lo(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var h=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Zl("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:h,analyticalTangentGlsl:p,cornerSkipGlsl:g,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function cc(e){var t=e??{},n=t.orientation,a=n===void 0?"automatic":n,r=t.rotateWithCamera,i=r===void 0?!1:r,o=t.offset,s=o===void 0?.5:o,l=t.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var h=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(Zl("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:h,uniforms:[],attributes:[]}}function Wg(e){var t=e??{},n=t.lengthRatio,a=n===void 0?5:n,r=t.widthRatio,i=r===void 0?4:r,o=t.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var JR=Pe(At());var tL=Pe(un());function Mo(e,t){return{type:"number",default:e,variable:t?.variable}}function Ug(e,t){return{type:"color",default:e,variable:t?.variable}}function Do(e,t){return{type:"string",default:e,variable:t?.variable}}function jg(e,t){return{type:"boolean",default:e,variable:t?.variable}}function Io(e,t){return{type:{enum:e},default:t,variable:!1}}function Hg(e,t){return{type:"array",items:e,minItems:t?.minItems}}function uc(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Cw(e){if(Array.isArray(e))return uc(e)}function Rw(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Lw(e,t){if(e){if(typeof e=="string")return uc(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?uc(e,t):void 0}}function Mw(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Da(e){return Cw(e)||Rw(e)||Lw(e)||Mw()}function No(e){"@babel/helpers - typeof";return No=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},No(e)}function dc(e){return No(e)==="object"&&e!==null&&"attribute"in e}function Vg(e){return typeof e=="string"}function Po(e){return No(e)==="object"&&e!==null&&"attribute"in e}function Dw(e){var t=e.filter(function(m){return m.fill}).length,n=le(t||1),a=e.flatMap(function(m,v){if(m.fill)return[];var b=m.size,x=m.mode,k=x==="pixels",S;return Po(b)?S="v_borderSize_".concat(v+1):S=le(typeof b=="number"?b:0),k?[
"  float borderSize_".concat(v+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(v+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),r=e.flatMap(function(m,v){return m.fill?[]:["borderSize_".concat(v+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(m,v){return m.fill?["  float borderSize_".concat(v+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(m,v){return"  float boundary_".concat(v+1," = boundary_").concat(v," - borderSize_").concat(v+1,";")}).join(`
`),l=e.map(function(m,v){var b=m.color;return dc(b)?"  vec4 borderColor_".concat(v+1," = v_borderColor_").concat(v+1,";"):"  vec4 borderColor_".concat(v+1," = u_borderColor_").concat(v+1,";")}).join(`
`),c=e.map(function(m,v){return"  borderColor_".concat(v+1,`.a *= bias;
  if (borderSize_`).concat(v+1," <= 2.0 * context.aaWidth) { borderColor_").concat(v+1," = ").concat(v===0?"borderColor_1":"borderColor_".concat(v),"; }")}).join(`
`),u=e.map(function(m,v){return v===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(v,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(v+1,", borderColor_").concat(v,", (context.sdf - boundary_").concat(v,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(v+1,`) {
    color = borderColor_`).concat(v+1,`;
  } else `)}).join(""),d=[].concat(Da(e.flatMap(function(m,v){var b=m.color;return dc(b)?["vec4 v_borderColor_".concat(v+1)]:[]})),Da(e.flatMap(function(m,v){var b=m.size;return Po(b)?["float v_borderSize_".concat(v+1)]:[]}))),h=e.flatMap(function(m,v){var b=m.color;return Vg(b)?["vec4 u_borderColor_".concat(v+1)]:[]}),p=[].concat(Da(d),Da(h)).join(", "),g=Po(e[0].size),y=`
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
`);return y}function qg(e){var t,n=(t=e?.borders)!==null&&t!==void 0?t:[];if(n.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=n.flatMap(function(l,c){var u=l.color;return Vg(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:gr(u)}]:[]}),s=[].concat(Da(n.flatMap(function(l,c){var u=l.color;return dc(u)?[{name:"borderColor_".concat(c+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),Da(n.flatMap(function(l,c){var u=l.size;return Po(u)?[{name:"borderSize_".concat(c+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:Dw(n)}}var oL={borders:Hg({size:Mo(.1,{variable:!0}),color:Ug("#000000",{variable:!0}),mode:Io(["relative","pixels"],"relative"),fill:jg(!1)})};var Jg=Pe(un());function Iw(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Pw(e,t){if(e==null)return{};var n,a,r=Iw(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)n=i[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function Nw(e,t){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Qg(e){var t=Nw(e,"string");return typeof t=="symbol"?t:t+""}function en(e,t,n){return(t=Qg(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,
configurable:!0,writable:!0}):e[t]=n,e}function Kg(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function je(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Kg(Object(n),!0).forEach(function(a){en(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Kg(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hc(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}function Fw(e){if(Array.isArray(e))return hc(e)}function zw(e){if(typeof Symbol<"u"&&
e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ow(e,t){if(e){if(typeof e=="string")return hc(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?hc(e,t):void 0}}function Gw(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function yc(e){return Fw(e)||zw(e)||Ow(e)||Gw()}function it(e,t,n,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}it=function(i,o,s,l){function c(u,d){it(i,u,function(h){return this._invoke(u,d,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(c("next",0),c("throw",1),c("return",2))},it(e,t,n,a)}function qn(){var e,t,n=typeof Symbol=="function"?Symbol:{},a=n.iterator||"@@iterator",r=n.toStringTag||"@@toStringTag";function i(p,g,y,m){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return it(b,"_invoke",(function(x,k,S){var w,E,_,T=0,C=S||[],I=!1,A={p:0,n:0,v:e,a:M,f:M.bind(e,4),d:function(L,P){return w=L,E=0,_=e,A.n=P,o}};function M(L,P){for(E=L,_=P,t=0;!I&&
T&&!B&&t<C.length;t++){var B,F=C[t],z=A.p,O=F[2];L>3?(B=O===P)&&(_=F[(E=F[4])?5:(E=3,3)],F[4]=F[5]=e):F[0]<=z&&((B=L<2&&z<F[1])?(E=0,A.v=P,A.n=F[1]):z<O&&(B=L<3||F[0]>P||P>O)&&(F[4]=L,F[5]=P,A.n=O,E=0))}if(B||L>1)return o;throw I=!0,P}return function(L,P,B){if(T>1)throw TypeError("Generator is already running");for(I&&P===1&&M(P,B),E=P,_=B;(t=E<2?e:_)||!I;){w||(E?E<3?(E>1&&(A.n=-1),M(E,_)):A.n=_:A.v=_);try{if(T=2,w){if(E||(L="next"),t=w[L]){if(!(t=t.call(w,_)))throw TypeError("iterator result is not an object");if(!t.done)return t;_=t.value,E<2&&(E=0)}else E===1&&(t=w.return)&&t.call(w),E<2&&(_=TypeError("The iterator does not provide a '"+L+"' method"),E=1);w=e}else if((t=(I=A.n<0)?_:x.call(k,A))!==o)break}catch(F){w=e,E=1,_=F}finally{T=1}}return{value:t,done:I}}})(p,y,m),!0),b}var o={};function s(){}
function l(){}function c(){}t=Object.getPrototypeOf;var u=[][a]?t(t([][a]())):(it(t={},a,function(){return this}),t),d=c.prototype=s.prototype=Object.create(u);function h(p){return Object.setPrototypeOf?Object.setPrototypeOf(p,c):(p.__proto__=c,it(p,r,"GeneratorFunction")),p.prototype=Object.create(d),p}return l.prototype=c,it(d,"constructor",c),it(c,"constructor",l),l.displayName="GeneratorFunction",it(c,r,"GeneratorFunction"),it(d),it(d,r,"Generator"),it(d,a,function(){return this}),it(d,"toString",function(){return"[object Generator]"}),(qn=function(){return{w:i,m:h}})()}function zo(e){return zo=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},zo(e)}function ep(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,
[],function(){}))}catch{}return(ep=function(){return!!e})()}function Bw(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function $w(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Bw(e)}function Ww(e,t,n){return t=zo(t),$w(e,ep()?Reflect.construct(t,n||[],zo(e).constructor):t.apply(e,n))}function fc(e,t){return fc=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},fc(e,t)}function Uw(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),
Object.defineProperty(e,"prototype",{writable:!1}),t&&fc(e,t)}function tp(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Xg(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Qg(a.key),a)}}function np(e,t,n){return t&&Xg(e.prototype,t),n&&Xg(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Yg(e,t,n,a,r,i,o){try{var s=e[i](o),l=s.value}catch(c){return void n(c)}s.done?t(l):Promise.resolve(l).then(a,r)}function vc(e){return function(){var t=this,n=arguments;return new Promise(function(a,r){var i=e.apply(t,n);function o(l){Yg(i,a,r,o,s,"next",l)}function s(l){Yg(i,a,r,o,s,"throw",l)}o(void 0)})}}var bc={size:{mode:"max",value:512},objectFit:"\
cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},jw=1;function gc(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),n&&i.setAttribute("crossOrigin",n),i.src=e})}function Hw(e){return pc.apply(this,arguments)}function pc(){return pc=vc(qn().m(function e(t){var n,a,r,i,o,s,l,c,u,d,h,p,g,y=arguments;return qn().w(function(m){for(;;)switch(m.n){case 0:if(n=y.length>1&&y[1]!==void 0?y[1]:{},a=n.size,r=n.crossOrigin,r!=="use-credentials"){m.n=2;break}return m.n=1,fetch(t,{credentials:"include"});case 1:i=m.v,m.n=4;break;case 2:return m.n=3,fetch(t);case 3:i=m.
v;case 4:return m.n=5,i.text();case 5:if(o=m.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){m.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),h=new Blob([d],{type:"image/svg+xml"}),p=URL.createObjectURL(h),g=gc(p),g.finally(function(){return URL.revokeObjectURL(p)}),m.a(2,g)}},e)})),pc.apply(this,arguments)}function Vw(e){return mc.apply(this,arguments)}function mc(){return mc=vc(qn().m(function e(t){var n,a,r,i,o,s,l=arguments;return qn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?
l[1]:{},r=a.size,i=a.crossOrigin,o=((n=t.split(/[#?]/)[0].split(".").pop())===null||n===void 0?void 0:n.trim().toLowerCase())==="svg",!(o&&r)){c.n=6;break}return c.p=1,c.n=2,Hw(t,{size:r,crossOrigin:i});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,gc(t,{crossOrigin:i});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,gc(t,{crossOrigin:i});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),mc.apply(this,arguments)}function qw(e,t,n){var a=n.objectFit,r=n.size,i=n.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(i){var u=t.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function Kw(e,t,n){
for(var a=t.canvas,r=a.width,i=a.height,o=[],s=n.x,l=n.y,c=n.rowHeight,u=n.maxRowWidth,d={},h=0,p=e.length;h<p;h++){var g=e[h],y=g.key,m=g.image,v=g.sourceSize,b=g.sourceX,x=g.sourceY,k=g.destinationSize,S=k+jw;l+S>i||s+S>r&&l+S+c>i||(s+S>r&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:y,image:m,sourceX:b,sourceY:x,sourceSize:v,destinationX:s,destinationY:l,destinationSize:k}),d[y]={x:s,y:l,size:k},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var w=u,E=l+c,_=0,T=o.length;_<T;_++){var C=o[_],I=C.image,A=C.sourceSize,M=C.sourceX,L=C.sourceY,P=C.destinationSize,B=C.destinationX,F=C.destinationY,z=P/A,O=Math.max(M,0),W=Math.max(L,0),X=Math.min(M+A,I.width)-O,q=Math.min(L+A,I.height)-W;t.drawImage(I,O,W,X,q,B+(O-M)*z,F+(W-L)*z,X*z,q*z)}return{atlas:d,texture:t.getImageData(0,0,w,E),cursor:{x:s,y:l,rowHeight:c,
maxRowWidth:u}}}function Xw(e,t,n){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:je({},a),textures:yc(r.slice(0,-1)),cursor:je({},i)},s=[];for(var l in t){var c,u=t[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(je({key:l},u))}}for(var h=function(){var g=Kw(s,n,o.cursor),y=g.atlas,m=g.texture,v=g.cursor;o.cursor=v;var b=[];s.forEach(function(x){y[x.key]?o.atlas[x.key]=je(je({},y[x.key]),{},{textureIndex:o.textures.length}):b.push(x)}),o.textures.push(m),s=b,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},n.clearRect(0,0,n.canvas.width,n.canvas.height))};s.length;)h();return o}var Yw=(function(){function e(){tp(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}
return np(e,[{key:"getCorrectionOffset",value:function(n,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(n,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var h=i[u*a+d];c+=h,s+=h*d,l+=h*u}var p=s/c,g=l/c;return{x:p-a/2,y:g-a/2}}}])})(),Fo=(function(e){function t(){var n,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return tp(this,t),n=Ww(this,t),en(n,"canvas",document.createElement("canvas")),en(n,"ctx",n.canvas.getContext("2d",{willReadFrequently:!0})),en(n,"corrector",new Yw),en(n,"imageStates",{}),en(n,"textures",[n.ctx.getImageData(0,0,1,1)]),en(n,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),
en(n,"atlas",{}),n.options=je(je({},bc),a),n.canvas.width=n.options.maxTextureSize,n.canvas.height=n.options.maxTextureSize,n}return Uw(t,e),np(t,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=Xw({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(t.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var n=vc(qn().m(function r(i){var o,s;return qn().
w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,Vw(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=je({status:"ready",image:s},qw(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return n.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,
y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(Jg.EventEmitter);en(Fo,"NEW_TEXTURE_EVENT","newTexture");var uL={name:Do("image"),drawingMode:Io(["image","color"],"image"),padding:Mo(0),colorAttribute:Do("color"),imageAttribute:Do("image")},Zw={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},dL=je(je({},bc),{},{drawingMode:"image",shapeFactory:dn,backgroundLayerFactory:pr,padding:0,colorAttribute:"color",imageAttribute:"image"}),Jw=["textureManager","textureManagerOptions"];function Qw(e){var t=6,n=6;if(e==="image")return t;for(var a=0,r=0;r<
e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return t+i*n}function eT(e,t){var n=e.name,a=e.drawingMode,r=e.padding,i=le(1+2*r),o=Math.max(1,t),s="u_atlas_".concat(n),l="layer_".concat(n),c="v_texture_".concat(n),u="v_textureIndex_".concat(n),d="v_color_".concat(n),h=yc(new Array(o)).map(function(m,v){return"if (index == ".concat(v,") texel = texture(").concat(s,"[").concat(v,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),p=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),g=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),y=`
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
    `).concat(h,`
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
`);return y}function Zg(e,t){var n=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,t),c=[],u=[{name:"texture_".concat(n),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(n),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(n),size:4,type:s,normalized:!0,source:r}),{name:n,uniforms:c,attributes:u,glsl:eT(e,l)}}function ap(e){var t=je(je({},Zw),e||{}),n=t.textureManager,a=t.textureManagerOptions,r=Pw(t,Jw),i=r,o=1,s=Zg(i,o),l=n??new Fo(je(je({},bc),a));return je(je({},s),{},{lifecycle:function(u){var d=u.gl,h=u.requestShaderRegeneration,p=u.requestRefresh,g=[],y=[],m={},v=Qw(i.name),b=function(){for(;g.length<y.length;){var S=d.createTexture();S&&g.push(S)}for(var w=0;w<y.length;w++)
d.activeTexture(d.TEXTURE0+v+w),d.bindTexture(d.TEXTURE_2D,g[w]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,y[w]),d.generateMipmap(d.TEXTURE_2D)},x=function(S){var w=S.atlas,E=S.textures,_=E.length!==y.length;m=w,y=E,_&&(o=E.length||1,h()),b(),p()};return{init:function(){l.on(Fo.NEW_TEXTURE_EVENT,x),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),m=l.getAtlas(),y=l.getTextures(),b()},beforeRender:function(){for(var S=0;S<y.length;S++)d.activeTexture(d.TEXTURE0+v+S),d.bindTexture(d.TEXTURE_2D,g[S]);var w=u.getUniformLocation("u_atlas_".concat(i.name));w&&d.uniform1iv(w,yc(new Array(y.length||1)).map(function(E,_){return v+_}))},regenerate:function(){return Zg(i,o)},getAttributeData:function(S,w){var E=S[i.imageAttribute];if(w==="__texture__"){var _=E?m[E]:void 0;if(_&&
typeof _.textureIndex=="number"){var T=y[_.textureIndex],C=T.width,I=T.height;return[_.x/C,_.y/I,_.size/C,_.size/I]}return[0,0,0,0]}if(w==="__textureIndex__"){var A;typeof E=="string"&&!m[E]&&l.registerImage(E);var M=E?m[E]:void 0;return(A=M?.textureIndex)!==null&&A!==void 0?A:0}return null},kill:function(){l.off(Fo.NEW_TEXTURE_EVENT,x);for(var S=0,w=g;S<w.length;S++){var E=w[S];d.deleteTexture(E)}g=[]}}}})}var tT=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],op=["ne","nw","se","sw"],rp=["alert","count","lock","text","icon"],nT={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},aT={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},rT=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,
sp=/^[a-z0-9][a-z0-9_-]{0,40}$/,lp=/^[a-z0-9][a-z0-9:_-]{0,80}$/,iT=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,oT=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,Ae=e=>e&&typeof e=="object"&&!Array.isArray(e),sT=/^(?:\/|\.\/|data:image\/)/i,Ir=e=>typeof e=="string"&&sT.test(e)&&!/[\u0000-\u001f]/.test(e),lT=e=>e?.startsWith("custom:")&&sp.test(e.slice(7))?`custom/${e.slice(7)}`:lp.test(e||"")?e.replace(/:/g,"-"):null;function Oo(e,t){if(!lp.test(e||"")||!rT.test(t||""))return null;let n=lT(e);if(!n)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(t)?t:`${t}.svg`;return`/explore/icons/${n}/${a}`}function Go(e,t){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Ir(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Ir(e)?{asset:e}:null;let n=e.
lastIndexOf("/"),a=n>0?e.slice(n+1):e;return n>0?{set:e.slice(0,n),name:a}:{set:t,name:a}}function cT(e,t,n){if(!sp.test(e))return n.push(`symbols.iconSets: bad set name ${e}`),null;if(!Ae(t))return n.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof t.license!="string"||!t.license.trim())return n.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof t.package=="string"?t.package.trim():null;if(a&&!iT.test(a))return n.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof t.dir=="string"?t.dir.replace(/^\/+|\/+$/g,""):"";return r&&!oT.test(r)?(n.push(`symbols.iconSets.${e}: bad folder path`),null):{license:t.license.trim(),name:t.name||e,url:t.source||null,attribution:t.attribution||null,
custom:!a,package:a,dir:r,suffix:typeof t.suffix=="string"?t.suffix:""}}function cp(e,t,n){if(!Ae(e)||e.enabled===!1)return null;let a={...nT};for(let[c,u]of Object.entries(Ae(e.iconSets)?e.iconSets:{})){let d=cT(c,u,t);d&&(a[d.custom?`custom:${c}`:c]=d)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||t.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=Ae(e.status)?e.status:{},o={...aT};for(let[c,u]of Object.entries(Ae(i.colors)?i.colors:{})){let d=n(u);d?o[c]=d:t.push(`symbols.status.colors.${c}: invalid colour`)}let s=Ae(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:Ae(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,
defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:n(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:Ae(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:Ae(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:Ae(e.legend)?e.legend:{}}}function up(e,t,n){switch(e){case"frame":if(tT.includes(t)||Ae(t)&&typeof t.path=="string"&&t.path.length<4e3)return t;n(`unknown frame ${JSON.stringify(t)}`);return;case"frameDash":if(["solid","dashed"].includes(t))return t;n("frameDash must be solid or dashed");return;case"status":if(typeof t=="string"||Ae(t)&&typeof t.property==
"string")return t;n("status must be a key or {property}");return;case"glyph":if(t===null||typeof t=="string"||Ae(t)&&typeof t.property=="string")return t;n("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(t===null||Ir(t)||Ae(t)&&typeof t.property=="string")return t;n("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(t))return t;n("imageFit must be cover or contain");return;case"sidc":if(typeof t=="string"||Ae(t)&&typeof t.property=="string")return t;n("sidc must be a code or {property}");return;case"corners":{if(!Ae(t)){n("corners must be an object");return}let a={};for(let[r,i]of Object.entries(t)){if(!op.includes(r)){n(`unknown corner ${r}`);continue}if(i===null){a[r]=null;
continue}if(!Ae(i)||!rp.includes(i.kind)){n(`corner ${r}: kind must be one of ${rp.join(", ")}`);continue}a[r]=i}return a}}return t}var yt=(e,t)=>t==="id"?e.id:e.properties?.[t],ip=(e,t)=>(e||"{}").replace("{}",typeof t=="number"?Number.isInteger(t)?String(t):t.toFixed(1):String(t));function Pr(e,t,n,a){let r=typeof t.status=="string"?t.status:Ae(t.status)?yt(e,t.status.property):n.statusProperty?yt(e,n.statusProperty):null,i=r!=null&&n.statusColors[r]||a,o=t.glyph;if(Ae(o)){let p=yt(e,o.property);o=Ae(o.map)?o.map[String(p)]??o.default??null:p??null}let s=Go(o??t.icon??null,n.defaultSet),l=s&&(s.asset?Ir(s.asset):n.sets[s.set]&&Oo(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=t.image;Ae(c)&&(c=yt(e,c.property)),c=Ir(c)?c:null;let u=[];for(let p of op){let g=t.corners?.[p];if(!g)continue;
let y=null;if(g.kind==="count"){let v=Number(g.property?yt(e,g.property):g.value);if(!Number.isFinite(v))continue;y=v>99?"99+":String(Math.round(v))}if(g.kind==="text"){let v=g.property?yt(e,g.property):g.text;if(v==null||v==="")continue;y=String(v).slice(0,4)}if(g.when&&!(yt(e,g.when.property)===g.when.value||String(yt(e,g.when.property))===String(g.when.value)))continue;let m=g.kind==="icon"?Go(g.icon,n.defaultSet):null;u.push({corner:p,kind:g.kind,text:y,color:g.color||(g.kind==="alert"?"#E5484D":g.kind==="lock"?"#3B4252":"#1F2937"),icon:m&&n.sets[m.set]&&Oo(m.set,m.name)?`${m.set}/${m.name}`:null})}let d=t.sidc;Ae(d)?d=yt(e,d.property):d==null&&n.milsymbol&&(d=yt(e,n.milsymbol.property));let h=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"compose\
d",frame:t.frame||"circle",fill:i,dash:t.frameDash==="dashed",glyph:l,glyphColor:n.glyphColor,image:c,imageFit:t.imageFit==="contain"?"contain":"cover",corners:u};return{...h,key:dp(h)}}function dp(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${uT(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(t=>`${t.corner}:${t.kind}:${t.text??""}:${t.color}:${t.icon||""}`)].join("|")}function uT(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function hp(e,t){if(!e)return 0;let n=0;return e.fields.uid&&t<=e.fields.uid.maxRatio&&(n=1),e.fields.quantity?.property&&t<=e.fields.quantity.maxRatio&&(n=2),n}function fp(e,t,n,a){if(!n||a===0)
return t;let r=[t],i=n.fields.uid;if(i&&a>=1){let s=yt(e,i.property);s!=null&&s!==""&&String(s)!==t&&r.push(`[${ip(i.format,s)}]`)}let o=n.fields.quantity;if(o?.property&&a>=2){let s=yt(e,o.property);s!=null&&s!==""&&r.push(ip(o.format,s))}return r.join("  ")}function gp(e,t,n,a){let r=Pr(e,t,n,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:dp({...i,corners:[]})}}var pp=e=>{let t=/^#?([0-9a-f]{6})/i.exec(e||"");if(!t)return .5;let n=parseInt(t[1],16),a=[n>>16,n>>8&255,n&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},Ia=new Map,xc=new Map;function Sc(e){if(xc.has(e))return xc.get(e);let t=new Promise(n=>{let a=new Image;a.onload=()=>n(a),a.onerror=()=>n(null),a.src=e});return xc.set(e,t),t}function mp(e,t,n){let a=`${e}|${t}`;if(Ia.has(a))return Ia.get(a);let r=Go(e,n);if(r?.asset){let s=Sc(r.asset);return Ia.set(a,s),s}let i=r&&Oo(r.set,r.name);if(!i)return Ia.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=Sc(i);return Ia.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,t).replace(
/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return Ia.set(a,o),o}function Bo(e,t,n=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=n+r*2*Math.PI/e;r?a.lineTo(t*Math.cos(i),t*Math.sin(i)):a.moveTo(t*Math.cos(i),t*Math.sin(i))}return a.closePath(),a}function dT(e,t){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-t,-t).scale(2*t/100)),a}let n=new Path2D;switch(e){case"square":{let a=t*.86;return n.rect(-a,-a,2*a,2*a),n}case"rectangle":return n.
rect(-t,-t*.66,2*t,t*1.32),n;case"diamond":return Bo(4,t*1.12);case"hexagon":return Bo(6,t,0);case"octagon":return Bo(8,t,Math.PI/8);case"triangle":return Bo(3,t*1.15);case"shield":return n.moveTo(-t*.85,-t*.85),n.lineTo(t*.85,-t*.85),n.lineTo(t*.85,t*.1),n.quadraticCurveTo(t*.8,t*.75,0,t),n.quadraticCurveTo(-t*.8,t*.75,-t*.85,t*.1),n.closePath(),n;case"quatrefoil":{let a=t*.48,r=t*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=b=>[o*Math.cos(b),o*Math.sin(b)],[h,p]=d(l-Math.PI/4),[g,y]=d(l+Math.PI/4),m=Math.atan2(p-u,h-c),v=Math.atan2(y-u,g-c);s===0&&n.moveTo(h,p),n.arc(c,u,r,m,v<m?v+2*Math.PI:v,!1)}return n.closePath(),n}default:return n.arc(0,0,t,0,2*Math.PI),n}}var hT={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[
-1,1]},$o=class{constructor({size:t=96,defaultSet:n="lucide",onReady:a=()=>{}}={}){this.size=t,this.defaultSet=n,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:t,defaultSet:n}){t&&t!==this.size&&(this.size=t,this.cache.clear()),n&&(this.defaultSet=n)}get(t){let n=this.cache.get(t.key);if(n)return n.ready?n:null;let a={ready:!1};return this.cache.set(t.key,a),this.compose(t).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(t.key)}).catch(r=>{console.warn("symbol",t.key,r)}),null}async compose(t){let n=this.size,a=document.createElement("canvas");a.width=a.height=n;let r=a.getContext("2d");t.kind==="milsymbol"?await this.drawMil(r,t.sidc,n):await this.drawComposed(r,t,n);let i=document.createElement("canvas");i.width=i.height=n;let o=i.getContext(
"2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(t,n,a){let r=a*.34,i=Math.max(2,a*.045);t.save(),t.translate(a/2,a/2);let o=dT(n.frame,r);if(t.globalAlpha=n.dash?.7:1,t.fillStyle=n.fill,t.fill(o),t.globalAlpha=1,n.image){let s=await Sc(n.image);if(s){t.save(),t.clip(o);let l=2*r,c=s.width||l,u=s.height||l,d=n.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),h=c*d,p=u*d;t.drawImage(s,-h/2,-p/2,h,p),t.restore()}}if(t.lineWidth=i,t.strokeStyle=n.dash?"#FFFFFF":pp(n.fill)>.45?"#111827":"#F4F6FA",t.lineJoin="round",n.dash&&t.setLineDash([a*.075,a*.05]),t.stroke(o),t.setLineDash([]),n.glyph){let s=n.glyphColor||(pp(n.fill)>
.45?"#111827":"#FFFFFF"),l=await mp(n.glyph,s,this.defaultSet);if(l){let c=r*1.05;t.drawImage(l,-c/2,-c/2,c,c)}}t.restore();for(let s of n.corners||[])await this.drawBadge(t,s,a)}async drawBadge(t,n,a){let[r,i]=hT[n.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;t.beginPath(),t.arc(s,l,o,0,2*Math.PI),t.fillStyle=n.color,t.fill(),t.lineWidth=Math.max(1.5,a*.025),t.strokeStyle="#FFFFFF",t.stroke();let c=n.kind==="alert"?"!":n.text;c&&(t.fillStyle="#FFFFFF",t.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,s,l+o*.06));let u=n.kind==="lock"?"lucide/lock":n.kind==="icon"?n.icon:null;if(u){let d=await mp(u,"#FFFFFF",this.defaultSet);if(d){let h=o*1.25;t.drawImage(d,s-h/2,l-h/2,h,h)}}}async drawMil(t,n,a){if(!this.ms){
let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let r=await this.ms,o=new r.Symbol(n,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);t.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var fT=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?gp:Pr,kc=1,yp=["circle","square","diamond","triangle","hexagon"],gT=new Set(["circle","square","diamond","triangle"]),vp=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),bp=new Set(["color","width","dash","arrow","curvature","opacity","label"]),pT=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),mT=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),yT={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E\
3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},vT={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Nr={version:1,theme:"light",nodeDefaults:{shape:"square",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},
bT=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xT=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,ST=e=>typeof e=="string"&&(bT.test(e)||xT.test(e)),Fr=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function kT(e,t){let n=2166136261;for(let a=0;a<e.length;a++)n^=e.charCodeAt(a),n=Math.imul(n,16777619);return(n>>>0)%t}function xp(e,{theme:t}={}){let n=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(b){n.push(`style config is not valid JSON: ${b.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(n.push("style config must be an object"),a={}),a.version!==kc&&n.push(`style config version ${a.version} is not ${kc}; reading it as v${kc}`);let r=t||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&n.push(`unknown theme ${a.theme}`),"light")),i=vT[r],o=yT[r],s={...Nr.nodeDefaults,
...Ct(a.nodeDefaults)?a.nodeDefaults:{}},l={...Nr.linkDefaults,...Ct(a.linkDefaults)?a.linkDefaults:{}};s.label={...Nr.nodeDefaults.label,...Ct(s.label)?s.label:{}};let c=zr(a.background,r,n,"background")||i.background;yp.includes(s.shape)||(n.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(Ct(a.typeOrder)?a.typeOrder:{})),d=b=>(u.has(b)||u.set(b,u.size<o.length?u.size:kT(b,o.length)),o[u.get(b)%o.length]),h=[];for(let[b,x]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!Ct(x)||!Ct(x.apply)){n.push(`rule ${x?.id??b}: needs when/apply`);continue}let k=wc(x.when??{},n,x.id??b);if(!k)continue;let S=x.when?.kind||(x.when?.fromType||x.when?.toType?"link":null),w=S==="link"?bp:S==="node"?vp:new Set([...vp,...bp]),E={};for(let[_,T]of Object.entries(x.apply)){
if(!w.has(_)){n.push(`rule ${x.id??b}: unknown channel ${_}`);continue}if(_==="color"||_==="borderColor"){let C=zr(T,r,n,`rule ${x.id??b} ${_}`);C&&(E[_]=C);continue}if(_==="shape"&&!yp.includes(T)){n.push(`rule ${x.id??b}: unknown shape ${T}`);continue}if((_==="size"||_==="width")&&Ct(T)){let C=wT(T,n,x.id??b);C&&(E[_]=C);continue}if((_==="size"||_==="width"||_==="opacity"||_==="borderWidth")&&typeof T!="number"){n.push(`rule ${x.id??b}: ${_} must be a number or scale`);continue}if(_==="dash"&&!["solid","dashed","dotted"].includes(T)){n.push(`rule ${x.id??b}: unknown dash ${T}`);continue}if(pT.has(_)){let C=up(_,T,I=>n.push(`rule ${x.id??b}: ${I}`));C!==void 0&&(E[_]=C);continue}E[_]=T}h.push({id:x.id??`rule-${b}`,kind:S,when:k,apply:E,raw:x})}let p=(b,x)=>{for(let k of h)if(!(k.kind&&k.kind!==
b.kind)&&k.when(b)){for(let[S,w]of Object.entries(k.apply))x[S]=typeof w=="function"?w(b,x[S]):S==="corners"?{...x.corners||{},...w}:w;x._rules.push(k.id)}return x},g=cp(a.symbols,n,b=>zr(b,r,null));function y(b){let x={color:zr(s.color,r,null)||d(b.type),size:Fr(s.size,6),shape:s.shape,opacity:Fr(s.opacity,1),borderColor:s.borderColor,borderWidth:Fr(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return p(b,x),x.renderShape=gT.has(x.shape)?x.shape:"circle",b.properties?.stub===!0&&(x.opacity=Math.min(x.opacity,.5)),g&&(x.symbol=fT(b,x,g,x.color)),x}function m(b){let x={color:zr(l.color,r,null)||i.link,width:Fr(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Fr(l.opacity,.8),label:typeof l.label=="string"?l.label:
null,_rules:[]};return p(b,x)}function v(b){return[...b.entries()].filter(([,x])=>x>0).sort((x,k)=>k[1]-x[1]||x[0].localeCompare(k[0])).map(([x,k])=>{let S=y({kind:"node",type:x,properties:{}});return{type:x,count:k,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:r,symbols:g,colors:{...i,background:c},nodeStyle:y,linkStyle:m,legend:v,warnings:n,typeColor:d,settings:{...Nr.lod,...Ct(a.lod)?a.lod:{},highlight:{...Nr.highlight,...Ct(a.highlight)?a.highlight:{}}}}}var Ct=e=>e&&typeof e=="object"&&!Array.isArray(e);function zr(e,t,n,a){return e==null?null:(Ct(e)&&(e=e[t]??e.dark??e.light),ST(e)?e:(n?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function wT(e,t,n){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="str\
ing"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return t.push(`rule ${n}: invalid scale`),null;let[s,l]=i.map(Number),[c,u]=o.map(Number),d=r==="log"?g=>Math.log10(Math.max(g,1e-9)):g=>g,h=d(s),p=d(l);return(g,y)=>{let m=Number(g.properties?.[a]);if(!Number.isFinite(m)||r==="log"&&m<=0)return y;let v=p===h?0:Math.max(0,Math.min(1,(d(m)-h)/(p-h)));return c+v*(u-c)}}function wc(e,t,n){if(!Ct(e))return t.push(`rule ${n}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"\
or":{if(!Array.isArray(i))return t.push(`rule ${n}: ${r} needs a list`),null;let o=i.map(s=>wc(s,t,n));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=wc(i,t,n);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!mT.has(o))return t.push(`rule ${n}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[i];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(
c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return t.push(`rule ${n}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var Wo=class{constructor(t,{onNodeAdded:n=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=t,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:n,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(t,n=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of t.items)a.kind==="node"&&this.#t(a,n.get(a.id));for(let a of t.items)a.kind==="link"&&this.#e(a);this.deltaSeq=t.deltaCursor||0}applyDelta(t){if(t.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(t.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let n=globalThis.performance?.now?.()??Date.now();for(let a of t.upserts||[])a.kind===
"node"&&this.#t(a);for(let a of t.upserts||[])a.kind==="link"&&this.#e(a);for(let a of t.removes||[])this.#n(a);return this.deltaSeq=t.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(t.upserts?.length||0)+(t.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-n,{ok:!0}}addItems(t){for(let n of t)n.kind==="node"&&this.#t(n);for(let n of t)n.kind==="link"&&this.#e(n)}#t(t,n){let a=this.graph,r=a.hasNode(t.id);if(this.items.set(t.id,t),r)a.mergeNodeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);else{let i=n||(typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null);a.addNode(t.id,{item:t,type:t.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(t);let o=this.pendingLinks.get(t.id);if(o){this.pendingLinks.
delete(t.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(t){let n=this.graph;if(this.items.set(t.id,t),n.hasEdge(t.id)){let[a,r]=n.extremities(t.id);if(a===t.fromId&&r===t.toId){n.mergeEdgeAttributes(t.id,{item:t,type:t.type}),this.hooks.onItemChanged(t,!1);return}n.dropEdge(t.id)}if(n.hasNode(t.fromId)&&n.hasNode(t.toId))n.addDirectedEdgeWithKey(t.id,t.fromId,t.toId,{item:t,type:t.type}),this.hooks.onItemChanged(t,!0);else for(let a of[t.fromId,t.toId])n.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(t.id))}#n(t){let n=this.graph,a=this.items.get(t);if(this.items.delete(t),n.hasNode(t)){for(let r of n.edges(t)){let i=this.items.get(r);if(n.dropEdge(r),i){let o=i.fromId===t?i.toId:i.fromId;for(let s of[t,o])this.pendingLinks.
has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(t).add(r)}}n.dropNode(t),this.hooks.onNodeRemoved(t)}else n.hasEdge(t)&&n.dropEdge(t);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(t)}};function Tc(e,t){let n=new Set([t]),a=new Set;return e.hasNode(t)?(e.forEachEdge(t,(r,i,o,s)=>{a.add(r),n.add(o===t?s:o)}),{nodes:n,links:a}):{nodes:n,links:a}}var L2=Pe(Ac(),1),M2=Pe(Yo(),1);var rm=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",an=10;function $r(e="auto",t="force"){return rm?t==="circular"?"orthogonal":"slope":e==="orthogonal"||e==="rounded"||e==="straight"||e==="slope"?e:t==="circular"?"slope":t==="hyperbolic"?"straight":"orthogonal"}function Mc(e="auto",t="force"){if(t==="bundle")return!0;let n=$r(e,t);return n==="orthogonal"||n==="rounded"||t==="circular"||t==="hyperbolic"}function Jo(e,t,n){let a=t.x-e.x,r=t.y-e.y,i=Math.hypot(a,r)||1;return{x:e.x+a/i*n,y:e.y+r/i*n}}function kn(e,t=0,n=null){if(n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.w)&&Number.isFinite(n.h))return n;let a=Math.max(0,t||0);return{x:e.x-a,y:e.y-a,w:a*2,h:a*2}}function Xn(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Yn(e,t){let n=Xn(e),a=t.x-n.x,r=t.y-n.y;return Math.
abs(r)*Math.max(e.w,1)>=Math.abs(a)*Math.max(e.h,1)?{x:n.x,y:r>=0?e.y+e.h:e.y,side:r>=0?"s":"n"}:{x:a>=0?e.x+e.w:e.x,y:n.y,side:a>=0?"e":"w"}}function Qo(e,t=an){return e.side==="n"?{x:e.x,y:e.y-t}:e.side==="s"?{x:e.x,y:e.y+t}:e.side==="w"?{x:e.x-t,y:e.y}:{x:e.x+t,y:e.y}}function wn(e){let t=[];for(let n of e){let a=t[t.length-1];if(a&&Math.hypot(a.x-n.x,a.y-n.y)<1e-6)continue;let r=t[t.length-2];if(r&&a&&(Math.abs(r.x-a.x)<1e-6&&Math.abs(a.x-n.x)<1e-6||Math.abs(r.y-a.y)<1e-6&&Math.abs(a.y-n.y)<1e-6)){t[t.length-1]=n;continue}t.push(n)}return t}function im(e,t,n,a){return e.y+e.h+an<=t.y?(e.y+e.h+t.y)/2:t.y+t.h+an<=e.y?(t.y+t.h+e.y)/2:(n.y+a.y)/2}function om(e,t,n,a){return e.x+e.w+an<=t.x?(e.x+e.w+t.x)/2:t.x+t.w+an<=e.x?(t.x+t.w+e.x)/2:(n.x+a.x)/2}function t2(e,t,{sourceRadius:n=0,targetRadius:a=0,
layoutKind:r="force",orientation:i="down",stub:o=.18}={}){let s=Jo(e,t,n),l=Jo(t,e,a),c=l.x-s.x,u=l.y-s.y;if(r!=="hierarchy"||Math.abs(c)<1e-6||Math.abs(u)<1e-6)return[s,l];let d=i!=="left"&&i!=="right",h=Math.abs(d?u:c),p=Math.min(h*o,h*.35);if(d){let y=u>=0?1:-1;return[s,{x:s.x,y:s.y+y*p},{x:l.x,y:l.y-y*p},l]}let g=c>=0?1:-1;return[s,{x:s.x+g*p,y:s.y},{x:l.x-g*p,y:l.y},l]}function n2(e,t,n){let a=Xn(e),r=Xn(t);if(n){let o=r.y>=a.y;return{a:{x:a.x,y:o?e.y+e.h:e.y,side:o?"s":"n"},b:{x:r.x,y:o?t.y:t.y+t.h,side:o?"n":"s"}}}let i=r.x>=a.x;return{a:{x:i?e.x+e.w:e.x,y:a.y,side:i?"e":"w"},b:{x:i?t.x:t.x+t.w,y:r.y,side:i?"w":"e"}}}function a2(e,t,n={}){let a=kn(e,n.sourceRadius||0,n.sourceBox),r=kn(t,n.targetRadius||0,n.targetBox),i=n.orientation!=="left"&&n.orientation!=="right",{a:o,b:s}=n2(a,r,
i),l=Qo(o),c=Qo(s);if(i){let d=im(a,r,l,c);return wn([o,l,{x:l.x,y:d},{x:c.x,y:d},c,s])}let u=om(a,r,l,c);return wn([o,l,{x:u,y:l.y},{x:u,y:c.y},c,s])}function r2(e,t,n,a){let r=[];for(let u=1;u<e.length;u++)Math.abs(e[u-1].y-e[u].y)<1e-6&&Math.abs(e[u-1].x-e[u].x)>1&&r.push(u);if(r.length!==1)return null;let i=r[0],o=a.filter(u=>sm(e[i-1],e[i],u));if(!o.length)return null;let s=Math.min(bt(t),bt(n)),l=Math.max(bt(t),bt(n)),c=[Math.min(...o.map(u=>u.y))-8,Math.max(...o.map(u=>u.y+u.h))+8].filter(u=>u>s+6&&u<l-6);for(let u of c){let d=e.map(h=>({...h}));if(d[i-1]={...d[i-1],y:u},d[i]={...d[i],y:u},!Dc(d,a))return wn(d)}return null}function i2(e,t,n={}){if(n.layoutKind==="hierarchy"||n.layoutKind==="force"){let d=Math.abs((e.y??0)-(t.y??0))<=Math.abs((e.x??0)-(t.x??0))*.2,h=a2(e,t,{...n,orientation:d?
"right":n.orientation||"down"}),p=(n.obstacles||[]).filter(m=>m&&m!==n.sourceBox&&m!==n.targetBox);if(!p.length||!Dc(h,p))return h;let g=kn(e,n.sourceRadius||0,n.sourceBox),y=kn(t,n.targetRadius||0,n.targetBox);return Math.abs(bt(g)-bt(y))<=Math.max(g.h,y.h)*.75?o2(g,y,p)||h:r2(h,g,y,p)||h}let a=kn(e,n.sourceRadius||0,n.sourceBox),r=kn(t,n.targetRadius||0,n.targetBox),i=Yn(a,Xn(r)),o=Yn(r,Xn(a)),s=Qo(i),l=Qo(o),c=i.side==="n"||i.side==="s",u=o.side==="n"||o.side==="s";if(c&&u){let d=im(a,r,s,l);return wn([i,s,{x:s.x,y:d},{x:l.x,y:d},l,o])}if(!c&&!u){let d=om(a,r,s,l);return wn([i,s,{x:d,y:s.y},{x:d,y:l.y},l,o])}return wn(c?[i,s,{x:s.x,y:l.y},l,o]:[i,s,{x:l.x,y:s.y},l,o])}function bt(e){return e.y+e.h/2}function am(e){return e.x+e.w/2}function sm(e,t,n,a=3){let r=n.x-a,i=n.y-a,o=n.x+n.w+a,s=n.y+n.h+a;if(Math.abs(e.y-t.y)<1e-6){if(e.y<=i||e.y>=s)return!1;let l=Math.min(e.x,t.x);return Math.max(e.x,t.x)>r&&l<o}if(Math.abs(e.x-t.x)<1e-6){if(e.x<=r||e.x>=o)return!1;let l=Math.min(e.y,t.y);return Math.max(e.y,t.y)>i&&l<s}return!1}function Dc(e,t){for(let n=1;n<e.length;n++)for(let a of t)if(sm(e[n-1],e[n],a))return!0;return!1}function o2(e,t,n){let a=[e,t,...n.filter(c=>Math.abs(bt(c)-bt(e))<=Math.max(e.h,c.h))],r=Math.min(...a.map(c=>c.y)),i=Math.max(...a.map(c=>c.y+c.h)),o=[r-an-6,i+an+6,r-an-18,i+an+18],s=null,l=1/0;for(let c of o){let u={x:am(e),y:c<bt(e)?e.y:e.y+e.h,side:c<bt(e)?"n":"s"},d={x:am(t),y:c<bt(t)?t.y:t.y+t.h,side:c<bt(t)?"n":"s"},h=wn([u,{x:u.x,y:c},{x:d.x,y:c},d]),p=n.filter(g=>Dc(h,[g])).length;if(p<l&&(l=p,s=h),!p)return h}return s}function Zo(e,t,n){let a=(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y);return Math.abs(a)<1e-6?0:a>0?1:2}function Ic(e,t,n,a){let r=Zo(e,t,n),i=Zo(e,t,a),o=Zo(n,a,e),s=Zo(n,a,t);if(!(r!==i&&o!==s))return null;let l=(e.x-t.x)*(n.y-a.y)-(e.y-t.y)*(n.x-a.x);if(Math.abs(l)<1e-9)return null;let c=((e.x-n.x)*(n.y-a.y)-(e.y-n.y)*(n.x-a.x))/l,u=((e.x-n.x)*(e.y-t.y)-(e.y-n.y)*(e.x-t.x))/l,d={x:e.x+c*(t.x-e.x),y:e.y+c*(t.y-e.y)},h=3;return Math.hypot(d.x-e.x,d.y-e.y)<h||Math.hypot(d.x-t.x,d.y-t.y)<h||Math.hypot(d.x-n.x,d.y-n.y)<h||Math.hypot(d.x-a.x,d.y-a.y)<h?null:d}function s2(e,t,n,a){let r=Math.abs(e.y-t.y)<.8&&Math.abs(n.y-a.y)<.8&&Math.abs(e.y-n.y)<.8,i=Math.abs(e.x-t.x)<.8&&Math.abs(n.x-a.x)<.8&&Math.abs(e.x-n.x)<.8;return!r&&!i?0:r?Math.max(0,Math.min(Math.max(e.x,t.x),Math.max(n.x,a.x))-Math.max(Math.min(e.x,t.x),Math.min(n.x,a.x))):Math.max(0,Math.min(Math.max(e.y,t.y),Math.max(n.y,a.y))-Math.
max(Math.min(e.y,t.y),Math.min(n.y,a.y)))}function l2(e,t){return e.source===t.source||e.source===t.target||e.target===t.source||e.target===t.target}function Pc(e=[]){let t=0,n=0,a=0,r=0;for(let i=0;i<e.length;i++)for(let o=i+1;o<e.length;o++){let s=e[i].points||[],l=e[o].points||[];for(let c=1;c<s.length;c++)for(let u=1;u<l.length;u++){let d=s[c-1],h=s[c],p=l[u-1],g=l[u];if(s2(d,h,p,g)>6){l2(e[i],e[o])?r++:a++;continue}if(!Ic(d,h,p,g))continue;t++;let v=Math.abs(Math.atan2(h.y-d.y,h.x-d.x)-Math.atan2(g.y-p.y,g.x-p.x))*180/Math.PI;Math.min(v%180,180-v%180)<75&&n++}}return{crossings:t,shallow:n,overlaps:a,sharedBuses:r}}function lm(e=[],t=7){let n=e.map(()=>[]);if(!rm)for(let a=0;a<e.length;a++)for(let r=a+1;r<e.length;r++){let i=e[a].points||[],o=e[r].points||[];for(let s=1;s<i.length;s++)for(let l=1;l<o.length;l++){let c=Ic(i[s-1],i[s],o[l-1],o[l]);if(!c)continue;let u=Math.abs(i[s-1].y-i[s].y)<1e-6,d=Math.abs(o[l-1].y-o[l].y)<1e-6;if(u===d)continue;let h=u?i:o,p=u?s:l,g=u?a:r,y=h[p-1],m=h[p],v=Math.min(Math.abs(c.x-y.x),Math.abs(m.x-c.x)),b=Math.max(2.5,Math.min(t,v-.75));v<3||n[g].push({seg:p,x:c.x,y:c.y,radius:b})}}return e.map((a,r)=>({...a,points:(a.points||[]).map(i=>({...i})),jumps:n[r],hops:n[r].length}))}function cm(e=[]){return e.reduce((t,n)=>t+(n.jumps?.length||n.hops||0),0)}function c2(e=[]){let t=[];for(let n=0;n<e.length;n++)for(let a=n+1;a<e.length;a++){let r=e[n].points||[],i=e[a].points||
[];for(let o=1;o<r.length;o++)for(let s=1;s<i.length;s++){let l=Ic(r[o-1],r[o],i[s-1],i[s]);l&&t.push(l)}}return t}function um(e=[],t=12){return c2(e).map(n=>({x:n.x-t,y:n.y-t,w:t*2,h:t*2}))}function Nc(e,t,n={}){let a=$r(n.routing,n.layoutKind);if(a==="orthogonal"||a==="rounded")return i2(e,t,n);if(a==="straight"){let r=Jo(e,t,n.sourceRadius||0),i=Jo(t,e,n.targetRadius||0);return[r,i]}return n.layoutKind==="circular"&&a==="slope"?u2(e,t,n):t2(e,t,n)}function u2(e,t,n={}){let a=kn(e,n.sourceRadius||0,n.sourceBox),r=kn(t,n.targetRadius||0,n.targetBox),i=Yn(a,Xn(r)),o=Yn(r,Xn(a)),s=(i.x+o.x)/2,l=(i.y+o.y)/2,c=o.x-i.x,u=o.y-i.y,d=Math.hypot(c,u)||1,h=Math.min(90,d*.38),p={x:s-u/d*h,y:l+c/d*h},g={x:s+u/d*h,y:l-c/d*h},y=n.center||{x:(e.x+t.x)/2,y:(e.y+t.y)/2},m=Math.hypot(p.x-y.x,p.y-y.y)>=Math.
hypot(g.x-y.x,g.y-y.y)?p:g;return[i,m,o]}function dm(e,t,n="down"){let a=$r(e,t),r=n!=="left"&&n!=="right";return a==="orthogonal"?r?"stepDown":"stepSide":a==="rounded"?r?"stepCurvedDown":"stepCurvedSide":a==="slope"&&t==="hierarchy"?r?"slopeDown":"slopeSide":null}var d2=["right","above","below","left"],hm=["above2","below2"];var fm=[.5,.38,.62,.26,.74,.18,.82,.12,.88],gm=[0,12,-12,20,-20,28,-28,36,-36,46,-46,56,-56,68,-68,80,-80],vm=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Zn(e,t){return Math.max(t,String(e||"").length*t*.72)}function h2(e,t,n=2){return e.x<t.x+t.w+n&&e.x+e.w+n>t.x&&e.y<t.y+t.h+n&&e.y+e.h+n>t.y}function bm(e){return e==="above2"?"above":e==="below2"?"below":e||"right"}function pm(e){return e+2+4}function Fc(e,t=e.fontSize||13,n=e.labelPosition||"right"){let a=Zn(e.label,t),r=t+2,i=e.r||6,o=3;if(n==="left")return{x:e.x-i-o-a,y:e.y-r/2,w:a,h:r};if(n==="above"||n==="above2"){let s=e.y-i-o-r-(n==="above2"?pm(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}if(n==="below"||n==="below2"){let s=e.y+i+o+(n==="below2"?pm(r):0);return{x:e.x-a/2,y:s,w:a,h:r}}return n==="over"?st(e,t):{x:e.x+i+o,y:e.y-r/2,w:a,h:r}}function ts(e){return String(e.name||e.label||"")}function ns(e){return e.type?String(e.type):""}function zc(e,t=e.fontSize||13){let n=ns(e);if(!n)return!1;let a=Zn(ts(e),t);return Zn(n,Math.max(11,t-1))<=Math.max(a,52)}function st(e,t=e.fontSize||13){let n=ts(e),a=ns(e),r=Math.max(11,t-1),i=zc(
e,t),o=Math.max(34,Zn(n,t),i?Zn(a,r):0)+12,s=i?t+r+12:Math.max(24,t+12);return{x:e.x-o/2,y:e.y-s/2,w:o,h:s}}function f2(e){return Array.isArray(e.points)&&e.points.length>=2?e.points:[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]}function g2(e,t){let n=[],a=0;for(let o=1;o<e.length;o++){let s=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);n.push(s),a+=s}let r=Math.max(0,Math.min(1,t))*(a||1);for(let o=0;o<n.length;o++){if(r<=n[o]||o===n.length-1){let s=e[o],l=e[o+1],c=n[o]?r/n[o]:0,u=l.x-s.x,d=l.y-s.y,h=Math.hypot(u,d)||1;return{x:s.x+u*c,y:s.y+d*c,tx:u/h,ty:d/h}}r-=n[o]}let i=e[e.length-1];return{x:i.x,y:i.y,tx:1,ty:0}}function xm(e,t=e.fontSize||11,n=null){let a=Zn(e.label,t),r=t+2,i=n?n.x:(e.x1+e.x2)/2,o=n?n.y:(e.y1+e.y2)/2;return{x:i-a/2,y:o-r/2,w:a,h:r}}function p2(e){let t=[];for(let n=1;n<e.length;n++){
let a=e[n-1],r=e[n],i=Math.hypot(r.x-a.x,r.y-a.y);i<1e-6||t.push({a,b:r,len:i,horizontal:Math.abs(a.y-r.y)<1e-6})}return t}function mm(e,t,n,a,r,i){return{x:e.x+t*a-r/2,y:e.y+n*a-i/2,w:r,h:i}}function m2(e,t=e.fontSize||11){let n=Zn(e.label,t),a=t+2,r=f2(e),i=[],o=p2(r).sort((s,l)=>l.horizontal-s.horizontal||l.len-s.len);for(let s of o){let l=s.b.x-s.a.x,c=s.b.y-s.a.y,u=s.len||1,d=l/u,h=c/u,p=-h,g=d;for(let y of fm){let m={x:s.a.x+l*y,y:s.a.y+c*y};for(let v of gm)i.push(mm(m,p,g,v,n,a))}}if(!i.length)for(let s of fm){let l=g2(r,s),c=-l.ty,u=l.tx;for(let d of gm)i.push(mm(l,c,u,d,n,a))}return i}function Wr(e,{wrong:t=vm}={}){return t?Math.atan2((e?.y2??0)-(e?.y1??0),(e?.x2??1)-(e?.x1??0)):0}function es(e,t,n){for(let a of t)if(h2(e,a,n))return!0;return!1}function ym(e){return Array.isArray(e.positions)&&e.positions.length?e.positions:e.preferVertical?["above","below","right","left",...hm]:[...d2,...hm]}function y2(e,t){if(t)return{...st(e,Math.max(11,Number(e.fontSize)||13)),owner:e.id};let n=e.r||6;return{x:e.x-n,y:e.y-n,w:n*2,h:n*2,owner:e.id}}function Sm({nodes:e=[],edges:t=[],minFont:n=11,pad:a=2,forceNodes:r=[],forceEdges:i=[],blocks:o=!1,avoid:s=[],wrong:l=vm}={}){if(l)return v2({nodes:e,edges:t,blocks:o});let c=new Set(r),u=new Set(i),d=[];for(let m of e)d.push(y2(m,o));for(let m of s)m&&Number.isFinite(m.x)&&d.push(m);let h=new Map,p=new Map,g=[...e].sort((m,v)=>(v.priority||0)-(m.priority||0)||String(m.id).localeCompare(String(v.id)));for(let m of g){let v=Math.max(n,
Number(m.fontSize)||13),b=c.has(m.id);if(o){let w=st(m,v),E=!!(m.label||m.name);h.set(m.id,{show:E,fontSize:v,box:w,position:"over",block:w});continue}let x=d.filter(w=>w.owner!==m.id),k=null;for(let w of ym(m)){let E=Fc(m,v,w);if(!es(E,x,a)){k={position:w,box:E};break}}if(!k){let w=ym(m)[0]||"right";k={position:w,box:Fc(m,v,w)}}let S=!!m.label&&(b||!es(k.box,x,a));h.set(m.id,{show:S,fontSize:v,box:k.box,position:k.position}),S&&d.push(k.box)}if(o)for(let m of h.values())m.show&&d.push(m.box);let y=[...t].sort((m,v)=>String(m.label||"").length-String(v.label||"").length||Math.hypot(v.x2-v.x1,v.y2-v.y1)-Math.hypot(m.x2-m.x1,m.y2-m.y1)||String(m.id).localeCompare(String(v.id)));for(let m of y){let v=Math.max(n,Number(m.fontSize)||11),b=Wr(m),x=u.has(m.id),k=m2(m,v),S=k[0]||xm(m,v),w=!1;for(let T of k)
if(!es(T,d,a)){S=T,w=!0;break}let E=!es(S,s,a),_=!!m.label&&E&&(x||w);p.set(m.id,{show:_,fontSize:v,box:S,angle:b}),_&&d.push(S)}return{nodes:h,edges:p}}function v2({nodes:e=[],edges:t=[],blocks:n=!1}={}){let a=new Map,r=new Map;for(let i of e){let o=n?st(i,5):Fc(i,5,"right");a.set(i.id,{show:!!i.label||!!i.name,fontSize:5,box:o,position:n?"over":"right"})}for(let i of t)r.set(i.id,{show:!1,fontSize:5,box:xm(i,5),angle:Wr(i,{wrong:!0})});return{nodes:a,edges:r}}var km=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",b2=.999;function x2(e){return{x:e.x,y:-e.y}}function S2(e,t){return{x:e.x*t.x-e.y*t.y,y:e.x*t.y+e.y*t.x}}function k2(e,t){let n=t.x*t.x+t.y*t.y;return n>1e-18?{x:(e.x*t.x+e.y*t.y)/n,y:(e.y*t.x-e.x*t.y)/n}:{x:0,y:0}}function Ur(e,t=b2){let n=Math.hypot(e.x,e.y);if(!(n>=t))return{x:e.x,y:e.y};let a=t/(n||1);return{x:e.x*a,y:e.y*a}}function Oc(e,t){let n={x:e.x-t.x,y:e.y-t.y},a=S2(x2(t),e);return k2(n,{x:1-a.x,y:-a.y})}function w2(e,t,n){let a=Ur(t),r=Ur(n),i=Oc(e,a);return Ur(Oc(i,{x:-r.x,y:-r.y}))}function wm(e){let t=new Map;for(let[n,a]of e)t.set(n,{x:a.x,y:a.y});return t}function Tm(e,t,{wrong:n=km}={}){let a=e.get(t),r=wm(e);if(!a)return r;if(n){for(let[i,o]of r)r.set(i,{x:o.x-a.x,y:o.y-a.y});return r}for(let[i,o]of r)r.set(i,Ur(Oc(o,a)));return r}function Em(e,t,n,{wrong:a=km}={}){let r=e.get(t),i=wm(e);if(!r)return i;let o=Ur(n);if(a){let s=o.x-r.x,l=o.y-r.y;for(let[c,u]of i)i.set(c,{x:u.x+s,y:u.y+l});return i}for(let[s,l]of i)i.set(s,w2(l,r,o));return i}var T2=typeof process<"u"&&process.env?.EMBEDDING_IMPL==="wrong";function E2(e=42){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function _2(e,t){let n=e.map(i=>i.id).sort(),a=new Map(n.map((i,o)=>[i,o])),r=n.map((i,o)=>new Set([o]));for(let i of t){let o=a.get(i.source),s=a.get(i.target);o==null||s==null||o===s||(r[o].add(s),r[s].add(o))}return{ids:n,sets:r}}function A2(e,t){let n=0,[a,r]=e.size<t.size?[e,t]:[t,e];for(let o of a)r.has(o)&&n++;let i=e.size+t.size-n;return i?1-n/i:0}function Rm(e,t){let n=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a];return n}function _m(e){return Math.sqrt(Rm(e,e))||1}function Am(e,t){let n=t.length,a=new Float64Array(n);for(let r=0;r<n;r++){let i=0,o=e[r];for(let s=0;s<
n;s++)i+=o[s]*t[s];a[r]=i}return a}function Cm(e,t,n=80){let a=t.length,r=Float64Array.from(t),i=_m(r);for(let s=0;s<a;s++)r[s]/=i;for(let s=0;s<n;s++){let l=Am(e,r);i=_m(l);for(let c=0;c<a;c++)r[c]=l[c]/i}let o=Am(e,r);return{vector:r,value:Rm(r,o)}}function C2(e,t){let n=e.length;if(n===0)return[];if(n===1)return[{x:0,y:0}];let a=Array.from({length:n},(b,x)=>Float64Array.from(e[x],k=>k*k)),r=new Float64Array(n),i=0;for(let b=0;b<n;b++){let x=0;for(let k=0;k<n;k++)x+=a[b][k];r[b]=x/n,i+=x}i/=n*n;let o=Array.from({length:n},(b,x)=>{let k=new Float64Array(n);for(let S=0;S<n;S++)k[S]=-.5*(a[x][S]-r[x]-r[S]+i);return k}),s=E2(t),l=()=>Float64Array.from({length:n},()=>s()-.5),c=Cm(o,l()),u=Math.max(0,c.value);for(let b=0;b<n;b++)for(let x=0;x<n;x++)o[b][x]-=u*c.vector[b]*c.vector[x];let d=Cm(o,
l()),h=Math.max(0,d.value),p=Math.sqrt(u),g=Math.sqrt(h),y=[];for(let b=0;b<n;b++)y.push({x:c.vector[b]*p,y:d.vector[b]*g});let m=y.findIndex(b=>Math.abs(b.x)>1e-12);if(m>=0&&y[m].x<0)for(let b of y)b.x=-b.x;let v=y.findIndex(b=>Math.abs(b.y)>1e-12);if(v>=0&&y[v].y<0)for(let b of y)b.y=-b.y;return y}function Gc(e=[],t=[],{seed:n=1234,wrong:a=T2}={}){let r=new Map;if(!e.length)return r;let{ids:i,sets:o}=_2(e,t);if(a)return i.forEach(u=>{let d=2166136261;for(let h=0;h<u.length;h++)d^=u.charCodeAt(h),d=Math.imul(d,16777619);r.set(u,{x:(d>>>0)%1e3,y:(d>>>8)%1e3})}),r;let s=i.length,l=Array.from({length:s},()=>new Float64Array(s));for(let u=0;u<s;u++)for(let d=u+1;d<s;d++){let h=A2(o[u],o[d]);l[u][d]=h,l[d][u]=h}let c=C2(l,n);return i.forEach((u,d)=>r.set(u,c[d])),r}function R2(e){let t=st({x:0,
y:0,label:e.label||e.id,name:e.label||e.id,type:e.type||"",fontSize:13},13);return{w:t.w,h:t.h}}function Bc(e,t,n=new Set){let a=new Map(t.map(u=>[u.id,u])),r=new Map(t.map(u=>[u.id,R2(u)])),i=8,o=t.map(u=>u.id).filter(u=>e.has(u)&&!n.has(u)).sort((u,d)=>{let h=e.get(u),p=e.get(d);return h.y-p.y||h.x-p.x||u.localeCompare(d)}),s=[],l=(u,d)=>u.x<d.x+d.w+i&&u.x+u.w+i>d.x&&u.y<d.y+d.h+i&&u.y+u.h+i>d.y,c=(u,d)=>{let h=r.get(u);return{x:d.x-h.w/2,y:d.y-h.h/2,w:h.w,h:h.h}};for(let u of t.map(d=>d.id).sort())!n.has(u)||!e.has(u)||s.push(c(u,e.get(u)));for(let u of o){let d=e.get(u),h={x:d.x,y:d.y},p=h;if(s.some(g=>l(c(u,h),g))){let g=!1;for(let y=1;y<=80&&!g;y++){let m=y*14,v=Math.max(8,y*6);for(let b=0;b<v;b++){let x=2*Math.PI*b/v,k={x:h.x+Math.cos(x)*m,y:h.y+Math.sin(x)*m};if(!s.some(S=>l(c(u,k),
S))){p=k,g=!0;break}}}}e.set(u,p),s.push(c(u,p))}return e}function $c(e,t=180){let n=[...e.keys()];if(n.length<2)return e;let a=[];for(let l=0;l<n.length;l++){let c=e.get(n[l]),u=1/0;for(let d=0;d<n.length;d++){if(l===d)continue;let h=e.get(n[d]);u=Math.min(u,Math.hypot(c.x-h.x,c.y-h.y))}u>1e-6&&a.push(u)}a.sort((l,c)=>l-c);let r=a.length?a[Math.floor(a.length*.5)]:0,i=0;for(let l of n){let c=e.get(l);i=Math.max(i,Math.hypot(c.x,c.y))}let o=r>1e-6?t/r:i>1e-9?t*Math.sqrt(n.length)/i:1,s=new Map;for(let[l,c]of e)s.set(l,{x:c.x*o,y:c.y*o});return s}var Lm=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community","bundle","symmetric","hyperbolic","embedding"];var Wc={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},HL=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";var Mm=typeof process<"u"&&process.env?.EMBEDDING_VIEW_IMPL==="wrong";function Dm({x0:e,x1:t,y0:n,y1:a,maxW:r,maxH:i,viewW:o,viewH:s,wrong:l=Mm}={}){if(l)return 1;let c=Math.max(1,t-e+r+24),u=Math.max(1,a-n+i+24);return Math.min(1,(o-16)/c,(s-16)/u)}function Im(e,t,n,a=Mm){let r=a?1:n;return{fontSize:Math.max(1,e*r),w:t.w*r,h:t.h*r}}var jr=typeof process<"u"&&process.env?.PROJECTION_IMPL==="wrong";function D2(e){let t=2166136261,n=String(e);for(let a=0;a<n.length;a++)t^=n.charCodeAt(a),t=Math.imul(t,16777619);return{x:(t>>>0)%1e3,y:(t>>>8)%1e3}}function I2(e=[],t=[],{seed:n=1234,wrong:a=jr}={}){if(a){let i=new Map;for(let o of e)i.set(o.id,D2(o.id));return i}let r=$c(Gc(e,t,{seed:n}),24);return Bc(r,e),r}function P2(e,t=[],n={}){let a=Math.max(1,n.viewW||320),r=Math.max(1,n.viewH||240),i=n.pad??28,o=[],s=1/0,l=-1/0,c=1/0,u=-1/0;for(let v of t){let b=e.get(v.id);b&&(s=Math.min(s,b.x),l=Math.max(l,b.x),c=Math.min(c,b.y),u=Math.max(u,b.y),o.push({id:v.id,label:v.label||v.id,type:v.type||"",color:v.color||"#1F5FD1",x:b.x,y:b.y}))}if(!o.length)return[];let d=Math.max(1e-6,l-s),h=Math.max(1e-6,u-c),p=Math.min((a-i*2)/d,(r-i*
2)/h),g=(s+l)/2,y=(c+u)/2,m=o.length>80?3.5:o.length>48?4.5:6;return o.map(v=>({...v,sx:a/2+(v.x-g)*p,sy:r/2-(v.y-y)*p,r:m}))}function N2(e=[],t=[],n=jr){let a=new Set(t);return e.map(r=>({...r,selected:n?!1:a.has(r.id)}))}function jc(e=[],t,n,a=jr){if(a)return null;let r=null,i=1/0;for(let o of e){let s=Math.hypot(o.sx-t,o.sy-n),l=Math.max(10,(o.r||6)+5);s<=l&&s<i&&(r=o,i=s)}return r}function Pm(e=[],t={},n=jr){if(n)return[];let a=Math.min(t.x0,t.x1),r=Math.max(t.x0,t.x1),i=Math.min(t.y0,t.y1),o=Math.max(t.y0,t.y1);return e.filter(s=>s.sx>=a&&s.sx<=r&&s.sy>=i&&s.sy<=o).map(s=>s.id)}function Uc(e){return e>0&&e<=48}function F2(e,t){return e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y}function z2(e=[],{showAll:t=Uc(e.length),hoveredId:n=null,viewW:a=320,viewH:r=240}={}){let i=[],o=[],s=[
...e].sort((l,c)=>Number(c.selected)-Number(l.selected)||(l.id===n?-1:c.id===n?1:0)||l.id.localeCompare(c.id));for(let l of s){let c=l.selected||l.id===n;if(!t&&!c)continue;let u=String(l.label||l.id),d=Math.min(140,Math.max(24,u.length*6.2)),h=14,p=[{x:l.sx+l.r+4,y:l.sy-h/2},{x:l.sx-l.r-4-d,y:l.sy-h/2},{x:l.sx-d/2,y:l.sy-l.r-4-h},{x:l.sx-d/2,y:l.sy+l.r+4},{x:l.sx+l.r+4,y:l.sy-h-2},{x:l.sx+l.r+4,y:l.sy+2},{x:l.sx-l.r-4-d,y:l.sy-h-2},{x:l.sx-l.r-4-d,y:l.sy+2},{x:l.sx+l.r+10,y:l.sy-h/2},{x:l.sx-l.r-10-d,y:l.sy-h/2}],g=null;for(let y of p){let m={...y,w:d,h};if(!(m.x<2||m.y<2||m.x+m.w>a-2||m.y+m.h>r-2)&&!(!c&&o.some(v=>F2(m,v)))){g=m;break}}!g&&c&&(g={x:Math.max(2,Math.min(a-d-2,l.sx+l.r+4)),y:Math.max(2,Math.min(r-h-2,l.sy-h/2)),w:d,h}),g&&(o.push(g),i.push({id:l.id,text:u,...g,selected:!!l.
selected,hovered:l.id===n}))}return i}function Nm(e=[],t=[],n={},{seed:a=1234,selectedIds:r=[],hoveredId:i=null,wrong:o=jr}={}){let s=I2(e,t,{seed:a,wrong:o}),l=P2(s,e,n),c=N2(l,r,o),u=z2(c,{showAll:Uc(c.length),hoveredId:i,viewW:n.viewW,viewH:n.viewH});return{coords:s,points:c,labels:u,showAllLabels:Uc(c.length)}}var Tn=e=>document.querySelector(e);function Fm(e){let t=Tn("#view-projection"),n=Tn("#projection-canvas");if(t&&(t.onclick=()=>e.setProjectionOpen(!e.S.projectionOpen)),!n)return;let a=null,r=i=>{let o=n.getBoundingClientRect();return{x:i.clientX-o.left,y:i.clientY-o.top}};n.addEventListener("pointerdown",i=>{try{n.setPointerCapture(i.pointerId)}catch{}let o=r(i);a={x0:o.x,y0:o.y,x1:o.x,y1:o.y,additive:i.shiftKey||i.metaKey||i.ctrlKey,moved:!1}}),n.addEventListener("pointermove",i=>{let o=r(i);if(a){a.x1=o.x,a.y1=o.y,Math.hypot(a.x1-a.x0,a.y1-a.y0)>4&&(a.moved=!0),e.S.projectionBrush=a.moved?{...a}:null,e.renderProjectionView();return}let s=jc(e.S.projectionModel?.points||[],o.x,o.y),l=s?.id||null;l!==e.S.projectionHover?(e.S.projectionHover=l,e.renderProjectionView()):Om(e,s)}),n.addEventListener(
"pointerup",i=>{if(!a)return;let o=a;if(a=null,e.S.projectionBrush=null,o.moved){let s=Pm(e.S.projectionModel?.points||[],o);e.selectNodes(s,o.additive)}else{let s=jc(e.S.projectionModel?.points||[],o.x0,o.y0);s?e.select(s.id,o.additive):o.additive||e.clearSelection()}e.renderProjectionView()}),n.addEventListener("pointerleave",()=>{a||e.S.projectionHover&&(e.S.projectionHover=null,e.renderProjectionView())}),window.addEventListener("resize",()=>{e.S.projectionOpen&&e.renderProjectionView()})}function zm(e,t){e.S.projectionOpen=!!t;let n=Tn("#projection-view");n&&(n.hidden=!e.S.projectionOpen),document.body.classList.toggle("projection-open",e.S.projectionOpen),e.renderer?.resize?.(),e.renderer?.refresh?.(),e.S.projectionOpen&&Jn(e)}function Om(e,t){let n=Tn("#projection-readout");if(!n)return;
if(t){n.textContent=`${t.label} \xB7 ${t.type}`;return}let a=[...e.S.selected][0],r=a?e.S.projectionModel?.points.find(i=>i.id===a):null;if(r){n.textContent=`${r.label} \xB7 ${r.type}`;return}n.textContent=e.S.projectionModel?.showAllLabels?"Click or brush points":"Hover or select to read a label"}function Jn(e){let t=Tn("#projection-view"),n=Tn("#projection-canvas"),a=Tn("#projection-note");if(!t||!n||!e.S.projectionOpen)return;let r=Tn("#projection-plot")||n.parentElement,i=Math.max(160,r?.clientWidth||320),o=Math.max(160,r?.clientHeight||280),s=e.visibleProjectionNodes(),l=e.visibleProjectionLinks(),c=Nm(s,l,{viewW:i,viewH:o},{seed:e.S.layout.seed??1234,selectedIds:[...e.S.selected],hoveredId:e.S.projectionHover});e.S.projectionModel=c;let u=Math.max(1,window.devicePixelRatio||1);n.width=
Math.round(i*u),n.height=Math.round(o*u),n.style.width=`${i}px`,n.style.height=`${o}px`;let d=n.getContext("2d");d.setTransform(u,0,0,u,0,0);let h=e.S.style?.colors||{};d.fillStyle=h.background||"#F7F8FB",d.fillRect(0,0,i,o),d.strokeStyle=h.dim||"#E3E7EE",d.strokeRect(.5,.5,i-1,o-1);for(let y of c.points)d.beginPath(),d.arc(y.sx,y.sy,y.selected?y.r+1.5:y.r,0,Math.PI*2),d.fillStyle=y.color,d.fill(),d.lineWidth=y.selected?2.5:1,d.strokeStyle=y.selected?h.select||"#D97706":h.panel||"#FFFFFF",d.stroke();d.font="11px system-ui, sans-serif",d.textBaseline="middle";for(let y of c.labels)d.fillStyle=y.selected||y.hovered?h.select||"#92400E":h.text||"#111827",d.fillText(y.text,y.x,y.y+y.h/2);let p=e.S.projectionBrush;if(p){let y=Math.min(p.x0,p.x1),m=Math.min(p.y0,p.y1);d.strokeStyle=h.select||"#D9\
7706",d.fillStyle="rgba(217, 119, 6, 0.12)",d.setLineDash([5,4]),d.strokeRect(y,m,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.fillRect(y,m,Math.abs(p.x1-p.x0),Math.abs(p.y1-p.y0)),d.setLineDash([])}if(a){let y=c.showAllLabels?"":" \xB7 labels on hover or selection";a.textContent=`${c.points.length} nodes \xB7 embedding scatter${y}`}let g=e.S.projectionHover?c.points.find(y=>y.id===e.S.projectionHover):null;Om(e,g)}var as=typeof process<"u"&&process.env?.SUPERNODE_IMPL==="wrong",Bm="sn:",$m="me:";function lt(e){return String(e||"").startsWith(Bm)}function Hr(e){return String(e||"").startsWith($m)}function Qn(){return{groups:[],nextSeq:1}}function rs(e,t){if(!e)return null;let n=e instanceof Map?e.get(t):e[t];if(!n)return null;let a=Array.isArray(n)?Number(n[0]):Number(n.x),r=Array.isArray(n)?Number(n[1]):Number(n.y);return Number.isFinite(a)&&Number.isFinite(r)?{x:a,y:r}:null}function Hc(e){let t={};if(!e)return t;let n=e instanceof Map?e.entries():Object.entries(e);for(let[a,r]of n){let i=rs({[a]:r},a);i&&(t[a]=i)}return t}function O2(e=[],t={}){let n=0,a=0,r=0;for(let i of e){let o=rs(t,i);o&&(n+=o.x,a+=o.y,r+=1)}return r?{x:n/r,y:a/r}:{x:0,y:0}}function G2({members:e=[],nodesById:t={},community:n=null}={}){
let a=e.length;if(n!=null&&n!=="")return`${Number.isFinite(Number(n))?`Community ${Number(n)+1}`:String(n)} \xB7 ${a} nodes`;let r=e.map(s=>String(t[s]?.label||s)).filter(Boolean);if(!r.length)return`Group \xB7 ${a} nodes`;let i=r.slice(0,2).join(", "),o=r.length>2?` +${r.length-2}`:"";return`${i}${o} \xB7 ${a} nodes`}function Wm(e){return e?e instanceof Map?[...e.entries()]:Object.entries(e):[]}function Um(e,t,n=null){let a=n?new Set(n):null,r=String(t),i=[];for(let[o,s]of Wm(e))String(s)===r&&(a&&!a.has(o)||i.push(o));return i.sort()}function Vc(e,t=null){let n=t?new Set(t):null,a=new Map;for(let[r,i]of Wm(e)){if(n&&!n.has(r))continue;let o=String(i);a.has(o)||a.set(o,[]),a.get(o).push(r)}return[...a.entries()].map(([r,i])=>({id:r,members:i.sort(),count:i.length,label:Number.isFinite(Number(
r))?`Community ${Number(r)+1}`:`Community ${r}`})).sort((r,i)=>i.count-r.count||String(r.id).localeCompare(String(i.id)))}function B2(e=[],t=[]){let n=new Map(t.map(i=>[i.id,i])),a=[],r=new Set;for(let i of e){let o=n.get(i),s=o?o.members:[i];for(let l of s)lt(l)||r.has(l)||(r.add(l),a.push(l))}return a}function $2(e=[]){let t=new Map;for(let n of e)for(let a of n.members)t.set(a,n.id);return t}function jm(e){return{source:e.source??e.s??e.fromId,target:e.target??e.t??e.toId}}function W2(e=[],t=[],{wrong:n=as}={}){let a=$2(t),r=new Set(a.keys()),i=new Map,o=[],s=[];for(let c of e){if(Hr(c.id))continue;let{source:u,target:d}=jm(c);if(u==null||d==null)continue;let h=a.get(u)||u,p=a.get(d)||d,g=r.has(u),y=r.has(d);if(!g&&!y){s.push(c);continue}if(h===p){o.push(c);continue}let m=c.directed!==!1,
v=m?`${h}>${p}|d`:`${[h,p].sort().join("|")}|u`,b=i.get(v);if(!b){let k=m?[h,p]:[h,p].sort();b={id:`${$m}${v}`,source:k[0],target:k[1],directed:m,count:0,types:{},linkIds:[],meta:!0},i.set(v,b)}b.count+=1;let x=c.type||"";b.types[x]=(b.types[x]||0)+1,b.linkIds.push(c.id||`${u}>${d}`)}return{metaEdges:[...i.values()].map(c=>({...c,count:n?1:c.count,label:n||c.count<=1?c.count===1&&Object.keys(c.types)[0]||"":`\xD7${c.count}`})).sort((c,u)=>c.id.localeCompare(u.id)),kept:s,internal:o,hiddenMembers:r}}function Gm(e,t){let n={};for(let a of e){let r=rs(t,a);r&&(n[a]={x:r.x,y:r.y})}return n}function is(e,{nodes:t=[],links:n=[],positions:a={},wrong:r=as}={}){let i=e?.groups||[],o=new Set;for(let g of i)for(let y of g.members)o.add(y);let s=[];for(let g of t){if(o.has(g.id)||lt(g.id))continue;let y=rs(
a,g.id);s.push({...g,...y||{}})}for(let g of i)s.push({id:g.id,label:g.label,type:"Supernode",supernode:!0,count:g.count,members:[...g.members],community:g.community??null,x:g.x,y:g.y});let l=n.filter(g=>!Hr(g.id)),{metaEdges:c,kept:u,internal:d}=W2(l,i,{wrong:r}),h=[...u.filter(g=>{let{source:y,target:m}=jm(g);return!o.has(y)&&!o.has(m)}),...c],p={};for(let g of s)Number.isFinite(g.x)&&Number.isFinite(g.y)&&(p[g.id]={x:g.x,y:g.y});return{nodes:s,links:h,hiddenMembers:[...o],internal:d,metaEdges:c,positions:p}}function Hm(e,{ids:t=[],nodes:n=[],links:a=[],positions:r={},label:i=null,community:o=null,kind:s="selection",wrong:l=as}={}){let c=e||Qn(),u=B2(t,c.groups);if(u.length<2)return{ok:!1,reason:"need at least two nodes",state:c};let d=new Set(u),h=c.groups.filter(x=>!x.members.some(k=>d.
has(k))),p=Object.fromEntries(n.map(x=>[x.id,x])),g=c.nextSeq||1,y=O2(u,r),m={id:`${Bm}${g}`,members:u.slice().sort(),label:i||G2({members:u,nodesById:p,community:o}),community:o??null,kind:s,count:u.length,x:y.x,y:y.y,memberPositions:Gm(u,r),otherPositions:Gm([...n.map(x=>x.id),...h.map(x=>x.id)].filter(x=>!d.has(x)),r)},v={groups:[...h,m],nextSeq:g+1},b=Hc(r);b[m.id]={x:m.x,y:m.y};for(let x of u)delete b[x];return{ok:!0,state:v,group:m,positions:b,view:is(v,{nodes:n,links:a,positions:{...Hc(r),[m.id]:{x:m.x,y:m.y}},wrong:l})}}function Vm(e,t,{nodes:n=[],links:a=[],positions:r={},wrong:i=as}={}){let o=e||Qn(),s=o.groups.find(u=>u.id===t);if(!s)return{ok:!1,reason:"unknown supernode",state:o};let l=Hc(r);delete l[s.id];for(let[u,d]of Object.entries(s.memberPositions||{}))l[u]={x:d.x,y:d.y};
if(i)for(let u of Object.keys(l))s.members.includes(u)||(l[u]={x:l[u].x+25,y:l[u].y});let c={groups:o.groups.filter(u=>u.id!==t),nextSeq:o.nextSeq};return{ok:!0,state:c,group:s,positions:l,view:is(c,{nodes:n,links:a,positions:l,wrong:i})}}function qm(e=[],t,n=[]){let a=new Set(e),r=t?.groups||[],i=new Map(r.map(s=>[s.id,s])),o=[];for(let s of n)if(a.has(s))o.push(s);else{let l=i.get(s);l&&l.members.every(c=>a.has(c))&&o.push(s)}return o}var Na=e=>document.querySelector(e);function qc(e){let t=[];return e.graph.forEachNode((n,a)=>{lt(n)||a.item?.supernode||t.push({id:n,label:a.item?.label||a.label||n,type:a.item?.type||a.nodeType||""})}),t}function Kc(e){let t=[];return e.graph.forEachEdge((n,a,r,i)=>{if(Hr(n)||a.item?.meta)return;let o=a.item||{};t.push({id:n,source:r,target:i,type:o.type||a.edgeType||"",directed:o.directed!==!1})}),t}function Xc(e){let t={};return e.graph.forEachNode((n,a)=>{Number.isFinite(a.x)&&Number.isFinite(a.y)&&(t[n]={x:a.x,y:a.y})}),t}function U2(e){let t=e.renderer();return e.graph.filterNodes(n=>lt(n)?!t.getNodeState(n).isHidden:!t.getNodeState(n).isHidden||e.S.supernodeHidden?.has(n))}function j2(e){return{kind:"node",id:e.id,type:"Supernode",label:e.label,supernode:!0,version:1,sources:[],properties:{
count:e.count,members:e.members.join(", "),community:e.community}}}function H2(e){return{kind:"link",id:e.id,type:e.label||(e.count>1?`\xD7${e.count}`:"meta"),label:e.count>1?`\xD7${e.count}`:Object.keys(e.types)[0]||"link",fromId:e.source,toId:e.target,directed:e.directed,meta:!0,version:1,sources:[],properties:{count:e.count,types:e.types,links:e.linkIds}}}function Km(e){let t=[];e.graph.forEachEdge(n=>{(Hr(n)||e.graph.getEdgeAttribute(n,"item")?.meta)&&t.push(n)});for(let n of t)e.graph.hasEdge(n)&&e.graph.dropEdge(n)}function V2(e){let t=[];e.graph.forEachNode(n=>{lt(n)&&t.push(n)});for(let n of t)e.graph.hasNode(n)&&e.graph.dropNode(n)}function Xm(e){let{S:t,graph:n}=e,a=t.supernodes||Qn(),r=qc(e),i=Kc(e),o=Xc(e),s=is(a,{nodes:r,links:i,positions:o});t.supernodeHidden=new Set(s.hiddenMembers),
Km(e);let l=new Set(a.groups.map(c=>c.id));n.forEachNode(c=>{lt(c)&&!l.has(c)&&n.hasNode(c)&&n.dropNode(c)});for(let c of a.groups){let u=j2(c);n.hasNode(c.id)?n.mergeNodeAttributes(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}):n.addNode(c.id,{item:u,type:"Supernode",x:c.x,y:c.y,placed:!0}),e.restyleNode(c.id);let d=12+3.2*Math.sqrt(c.count);n.mergeNodeAttributes(c.id,{size:d,shape:"circle",label:`${c.label}`,color:e.S.style?.colors?.select||"#7C3AED"})}for(let c of s.metaEdges){if(!n.hasNode(c.source)||!n.hasNode(c.target))continue;let u=H2(c);n.addDirectedEdgeWithKey(c.id,c.source,c.target,{item:u,type:u.type}),e.restyleEdge(c.id),n.mergeEdgeAttributes(c.id,{size:Math.min(8,1.2+Math.log2(1+c.count)),label:u.label})}e.applyVisibility(),e.scheduleLabelPlan?.(),e.renderer()?.refresh?.(),
qr(e)}function Ym(e){let{S:t}=e;t.supernodes=Qn(),t.supernodeHidden=new Set,Km(e),V2(e)}function Fa(e,t=[...e.S.selected],{community:n=null,kind:a="selection",label:r=null}={}){let{S:i}=e;i.supernodes||(i.supernodes=Qn());let o=Hm(i.supernodes,{ids:t,nodes:qc(e),links:Kc(e),positions:Xc(e),community:n,kind:a,label:r});return o.ok?(i.supernodes=o.state,Xm(e),e.select(o.group.id),e.toast(`Grouped ${o.group.count} nodes into ${o.group.label}`),o.group):(e.toast(o.reason==="need at least two nodes"?"Select at least two nodes to group":o.reason),null)}function os(e,t){let{S:n,graph:a}=e;if(!n.supernodes)return null;let r=Vm(n.supernodes,t,{nodes:qc(e),links:Kc(e),positions:Xc(e)});if(!r.ok)return null;n.supernodes=r.state;for(let[i,o]of Object.entries(r.group.memberPositions||{}))a.hasNode(i)&&
a.mergeNodeAttributes(i,{x:o.x,y:o.y,placed:!0});return Xm(e),e.selectNodes(r.group.members),e.toast(`Expanded ${r.group.label}`),r.group}function ss(e){let t=[...e.S.selected].filter(n=>lt(n));if(!t.length){e.toast("Select a supernode to expand");return}for(let n of t)os(e,n)}async function q2(e){if(e.S.communityResult?.values)return e.S.communityResult.values;if(e.runAlgo){let t=await e.runAlgo("louvain",{scopeKind:"visible",channels:null,ask:!1});if(t?.values)return t.values}return null}async function Vr(e,t=null){let n=await q2(e);if(!n)return e.toast("Run Louvain or Leiden in Analyze to find communities"),null;let a=U2(e),r=[];for(let c of a)if(lt(c)){let u=e.S.supernodes?.groups.find(d=>d.id===c);u&&r.push(...u.members)}else r.push(c);let i=Vc(n,r);if(!i.length)return e.toast("No com\
munities on the visible drawing"),null;let o=t;if(o==null){let c=[...e.S.selected][0],u=lt(c)?e.S.supernodes?.groups.find(h=>h.id===c)?.members[0]:c,d=u==null?null:n instanceof Map?n.get(u):n[u];o=d??i[0].id}let s=Um(n,o,r),l=qm(s,e.S.supernodes,a.filter(c=>e.graph.hasNode(c)));return Fa(e,l,{community:o,kind:"community"})}function qr(e){let t=Na("#community-collapse-list");if(!t)return;let n=e.S.communityResult?.values;if(!n){t.innerHTML='<p class="muted small">Run Louvain or Leiden, then collapse a community into a supernode.</p>';return}let a=[];e.graph.forEachNode(i=>{if(lt(i)){let o=e.S.supernodes?.groups.find(s=>s.id===i);o&&a.push(...o.members)}else e.S.supernodeHidden?.has(i)||a.push(i)});let r=Vc(n,a);t.innerHTML=r.map(i=>`<div class="community-collapse-row"><span>${i.label} \xB7 ${i.
count}</span><button type="button" data-community="${i.id}">Collapse community</button></div>`).join("")||'<p class="muted small">No communities on the visible drawing.</p>';for(let i of t.querySelectorAll("button[data-community]"))i.onclick=()=>Vr(e,i.dataset.community)}function Zm(e,t){if(!lt(t)||!e.graph.hasNode(t))return!1;let n=e.S.supernodes?.groups.find(o=>o.id===t),a=e.graph.getNodeAttribute(t,"item"),r=n?.members||[],i=Na("#details");return i&&(i.innerHTML=`<h3>${a.label}</h3><p class="muted">Supernode \xB7 ${r.length} nodes</p>
    <p class="small">Double-click or use Expand supernode to put the members back where they were.</p>
    <ul class="small">${r.map(o=>`<li>${e.graph.hasNode(o)&&e.graph.getNodeAttribute(o,"item")?.label||o}</li>`).join("")}</ul>`),!0}function Jm(e){e.S.supernodes||(e.S.supernodes=Qn()),e.S.supernodeHidden||(e.S.supernodeHidden=new Set);let t=Na("#group-selection"),n=Na("#expand-supernode"),a=Na("#collapse-community"),r=Na("#bulk-group");t&&(t.onclick=()=>Fa(e)),n&&(n.onclick=()=>ss(e)),a&&(a.onclick=()=>Vr(e)),r&&(r.onclick=()=>Fa(e)),qr(e)}function Qm(e){return lt(e)}var DE=Pe(iy(),1),IE=Pe(Yo(),1),PE=Pe(fy(),1),NE=Pe(eu(),1),FE=Pe(eu(),1),zE=Pe(Iy(),1),OE={degree:{level:"node",kind:"numeric",title:"Degree",params:{}},pagerank:{level:"node",kind:"numeric",title:"PageRank",params:{alpha:.85,directed:!0}},betweenness:{level:"node",kind:"numeric",title:"Betweenness (exact up to exactMax nodes, sampled above)",params:{exactMax:2e3,samples:256,seed:1}},louvain:{level:"node",kind:"categorical",title:"Louvain communities",params:{resolution:1,seed:1}},leiden:{level:"node",kind:"categorical",title:"Leiden communities",params:{resolution:1,seed:1,iterations:2,theta:.01}},components:{level:"node",kind:"categorical",title:"Connected components",params:{}},shortest_path:{level:"node",kind:"numeric",title:"Shortest path / hop distance from a source",params:{source:null,
target:null,weightProperty:null}},jaccard:{level:"link",kind:"numeric",title:"Jaccard similarity (per link, or top-k similar to one node)",params:{node:null,k:20}},eigenvector:{level:"node",kind:"numeric",title:"Eigenvector centrality",params:{directed:!1,maxIterations:100,tolerance:1e-6}},closeness:{level:"node",kind:"numeric",title:"Closeness centrality",params:{directed:!1}},clustering:{level:"node",kind:"numeric",title:"Clustering coefficient",params:{directed:!1}}},yM=Object.keys(OE);function Ny(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function cu(e){let t=e.nodes,n=t.length,a=new Map(t.map((h,p)=>[h,p])),r=new Map;for(let h of e.links){let p=a.get(h.s),g=a.get(h.t);if(p===
void 0||g===void 0||p===g)continue;let y=Math.min(p,g),m=Math.max(p,g),v=y*n+m,b=Number.isFinite(h.w)?h.w:1;r.set(v,(r.get(v)||0)+b)}let i=new Int32Array(n);for(let h of r.keys())i[Math.floor(h/n)]++,i[h%n]++;let o=new Int32Array(n+1);for(let h=0;h<n;h++)o[h+1]=o[h]+i[h];let s=new Int32Array(o[n]),l=new Float64Array(o[n]),c=o.slice(0,n);for(let[h,p]of r){let g=Math.floor(h/n),y=h%n;s[c[g]]=y,l[c[g]++]=p,s[c[y]]=g,l[c[y]++]=p}let u=new Float64Array(n),d=0;for(let h=0;h<n;h++){let p=0;for(let g=o[h];g<o[h+1];g++)p+=l[g];u[h]=p,d+=p}return{n,ids:t,index:a,start:o,to:s,w:l,strength:u,m2:d}}function uu(e){let t=Object.fromEntries(e.nodes.map(a=>[a,0])),n=new Set(e.nodes);for(let a of e.links)!n.has(a.s)||!n.has(a.t)||(t[a.s]++,t[a.t]++);return{values:t}}function Fy(e,{exactMax:t=2e3,samples:n=256,seed:a=1}={}){let r=cu(e),i=r.n,o=new Float64Array(i),s,l=!1;if(i<=t||n>=i)s=Array.from({length:i},(m,v)=>v);else{l=!0;let m=Ny(a),v=Array.from({length:i},(b,x)=>x);for(let b=i-1;b>0;b--){let x=Math.floor(m()*(b+1));[v[b],v[x]]=[v[x],v[b]]}s=v.slice(0,n)}let c=new Float64Array(i),u=new Int32Array(i),d=new Float64Array(i),h=new Int32Array(i),p=new Int32Array(i);for(let m of s){u.fill(-1),c.fill(0),d.fill(0),u[m]=0,c[m]=1;let v=0,b=0,x=0;for(p[b++]=m;v<b;){let k=p[v++];h[x++]=k;for(let S=r.start[k];S<r.start[k+1];S++){let w=r.to[S];u[w]<0&&(u[w]=u[k]+1,p[b++]=w),u[w]===u[k]+1&&(c[w]+=c[k])}}for(let k=x-1;k>0;k--){let S=h[k];for(let w=r.start[S];w<r.start[S+1];w++){let E=r.to[w];u[E]===u[S]-1&&(d[E]+=c[E]/c[S]*(1+d[S]))}o[S]+=d[S]}}let g=i>2?1/((i-1)*
(i-2)):1;l&&(g*=i/s.length);let y={};for(let m=0;m<i;m++)y[r.ids[m]]=o[m]*g;return{values:y,approximate:l,samples:s.length,exactMax:t}}function GE(e,t,n=1,a=cu(e)){if(!a.m2)return 0;let r=new Map,i=new Map;for(let s=0;s<a.n;s++){let l=t[a.ids[s]];i.set(l,(i.get(l)||0)+a.strength[s]);for(let c=a.start[s];c<a.start[s+1];c++)t[a.ids[a.to[c]]]===l&&r.set(l,(r.get(l)||0)+a.w[c])}let o=0;for(let[s,l]of i)o+=(r.get(s)||0)/a.m2-n*(l/a.m2)**2;return o}var Py=(e,t)=>{let n=new Map,a=new Map;t.forEach((s,l)=>{n.set(s,(n.get(s)||0)+1),a.has(s)||a.set(s,l)});let r=[...n.keys()].sort((s,l)=>n.get(l)-n.get(s)||a.get(s)-a.get(l)),i=new Map(r.map((s,l)=>[s,l])),o={};return e.forEach((s,l)=>{o[s]=i.get(t[l])}),{values:o,count:r.length,sizes:r.map(s=>n.get(s))}};function ys(e,{resolution:t=1,seed:n=1,iterations:a=2,theta:r=.01,maxLevels:i=64}={}){let o=cu(e),s=o.n,l=Ny(n),c=t;if(!o.m2)return{...Py(e.nodes,e.nodes.map((g,y)=>y)),modularity:0};let u=o.m2,d=Int32Array.from({length:s},(p,g)=>g);for(let p=0;p<a;p++){let g=d.slice(),y={n:s,start:o.start,to:o.to,w:o.w,K:o.strength},m=d.slice(),v=Int32Array.from({length:s},(b,x)=>x);for(let b=0;b<i&&(m=$E(y,m,c,u,l),new Set(m).size!==y.n);b++){let k=WE(y,m,c,u,l,r);new Set(k).size===y.n&&(k=m);let{G:S,map:w}=UE(y,k),E=new Int32Array(S.n);for(let _=0;_<y.n;_++)E[w[_]]=m[_];for(let _=0;_<s;_++)v[_]=w[v[_]];y=S,m=E}for(let b=0;b<s;b++)d[b]=m[v[b]];if(d=Int32Array.from(ms(d)),p>0&&g.every((b,x)=>b===d[x]))break}let h=Py(e.nodes,[...d]);return{...h,modularity:GE(e,h.values,c,o),params:{resolution:t,seed:n,iterations:a,
theta:r}}}function ms(e){let t=new Map;return Array.from(e,n=>(t.has(n)||t.set(n,t.size),t.get(n)))}function BE(e,t){let n=Array.from({length:e},(a,r)=>r);for(let a=e-1;a>0;a--){let r=Math.floor(t()*(a+1));[n[a],n[r]]=[n[r],n[a]]}return n}function $E(e,t,n,a,r){let i=e.n,o=ms(t),s=new Float64Array(i+1),l=[];for(let m=0;m<i;m++)s[o[m]]+=e.K[m];let c=new Uint8Array(i+1);for(let m of o)c[m]=1;for(let m=i-1;m>=0;m--)c[m]||l.push(m);let u=new Int32Array(i+1);for(let m of o)u[m]++;let d=BE(i,r),h=new Uint8Array(i).fill(1),p=0,g=new Float64Array(i+1),y=[];for(;p<d.length;){let m=d[p++];h[m]=0;let v=o[m],b=e.K[m];for(let S=e.start[m];S<e.start[m+1];S++){let w=o[e.to[S]];g[w]===0&&y.push(w),g[w]+=e.w[S]}s[v]-=b,u[v]--;let x=v,k=g[v]-n*b*s[v]/a;for(let S of y){if(S===v)continue;let w=g[S]-n*b*s[S]/a;
w>k+1e-12&&(k=w,x=S)}k<-1e-12&&u[v]>0&&(x=l.length?l.pop():v);for(let S of y)g[S]=0;if(y.length=0,s[x]+=b,u[x]++,u[v]===0&&v!==x&&l.push(v),x!==v){o[m]=x;for(let S=e.start[m];S<e.start[m+1];S++){let w=e.to[S];o[w]!==x&&!h[w]&&(h[w]=1,d.push(w))}}}return Int32Array.from(ms(o))}function WE(e,t,n,a,r,i){let o=e.n,s=Int32Array.from({length:o},(y,m)=>m),l=Float64Array.from(e.K),c=new Int32Array(o).fill(1),u=new Float64Array(o),d=new Map;for(let y=0;y<o;y++)d.has(t[y])||d.set(t[y],[]),d.get(t[y]).push(y);let h=new Map;for(let[y,m]of d)h.set(y,m.reduce((v,b)=>v+e.K[b],0));for(let y=0;y<o;y++){let m=0;for(let v=e.start[y];v<e.start[y+1];v++){let b=e.to[v];b!==y&&t[b]===t[y]&&(m+=e.w[v])}u[y]=m}let p=new Float64Array(o),g=[];for(let[y,m]of d){if(m.length===1)continue;let v=h.get(y),b=m.filter(x=>u[x]>=
n*e.K[x]*(v-e.K[x])/a);for(let x=b.length-1;x>0;x--){let k=Math.floor(r()*(x+1));[b[x],b[k]]=[b[k],b[x]]}for(let x of b){if(c[s[x]]!==1)continue;for(let _=e.start[x];_<e.start[x+1];_++){let T=e.to[_];if(T===x||t[T]!==y)continue;let C=s[T];p[C]===0&&g.push(C),p[C]+=e.w[_]}let k=s[x],S=e.K[x],w=[[k,0]];for(let _ of g){if(_===k||u[_]<n*l[_]*(v-l[_])/a)continue;let T=p[_]-n*S*l[_]/a;T>=0&&w.push([_,T])}let E=k;if(w.length>1){let _=Math.max(...w.map(A=>A[1])),T=w.map(([,A])=>Math.exp((A-_)/i)),C=T.reduce((A,M)=>A+M,0),I=r()*C;for(let A=0;A<w.length;A++)if(I-=T[A],I<=0){E=w[A][0];break}I>0&&(E=w[w.length-1][0])}if(E!==k){let _=p[E];u[E]=u[E]+u[k]-2*_,l[E]+=S,c[E]++,c[k]=0,l[k]=0,s[x]=E}for(let _ of g)p[_]=0;g.length=0}}return Int32Array.from(ms(s))}function UE(e,t){let n=Math.max(-1,...t)+1,a=new Float64Array(
n),r=Array.from({length:n},()=>new Map);for(let l=0;l<e.n;l++){let c=t[l];a[c]+=e.K[l];for(let u=e.start[l];u<e.start[l+1];u++){let d=t[e.to[u]];d!==c&&r[c].set(d,(r[c].get(d)||0)+e.w[u])}}let i=new Int32Array(n+1);for(let l=0;l<n;l++)i[l+1]=i[l]+r[l].size;let o=new Int32Array(i[n]),s=new Float64Array(i[n]);for(let l=0;l<n;l++){let c=i[l];for(let[u,d]of r[l])o[c]=u,s[c++]=d}return{G:{n,start:i,to:o,w:s,K:a},map:t}}var jE=typeof process<"u"&&process.env?.INSIGHTS_IMPL==="wrong",hu=3.5,fu=3,Gy=.5,By=3,$y=3,HE="sn:";function Wy(e){return String(e||"").startsWith(HE)}function VE(e){return String(typeof e=="string"||typeof e=="number"?e:e?.id??"")}function qE(e){return{id:e?.id!=null?String(e.id):null,s:String(e?.s??e?.source??e?.fromId??""),t:String(e?.t??e?.target??e?.toId??"")}}function KE(e={}){let t=new Set((e.hiddenIds||[]).map(String)),n=[],a=new Set;for(let i of e.nodes||[]){let o=VE(i);!o||t.has(o)||a.has(o)||(a.add(o),n.push(o))}let r=[];for(let[i,o]of(e.links||[]).entries()){let{id:s,s:l,t:c}=qE(o);!l||!c||l===c||!a.has(l)||!a.has(c)||r.push({id:s||`e${i}`,s:l,t:c})}return{nodes:n,links:r}}function XE(e,t){return e<t?`${e}\0${t}`:`${t}\0${e}`}function YE(e){let t=new Map(e.nodes.map(n=>[n,[]]));
for(let n of e.links)t.get(n.s).push({to:n.t,id:n.id}),t.get(n.t).push({to:n.s,id:n.id});return t}function du(e,{dropNode:t=null,dropLink:n=null}={}){let a=t?new Set([t]):null,r=new Map;for(let s of e.nodes)a?.has(s)||r.set(s,[]);for(let s of e.links)n&&s.id===n||!r.has(s.s)||!r.has(s.t)||(r.get(s.s).push(s.t),r.get(s.t).push(s.s));let i=new Set,o=0;for(let s of r.keys()){if(i.has(s))continue;o+=1;let l=[s];for(i.add(s);l.length;){let c=l.pop();for(let u of r.get(c))i.has(u)||(i.add(u),l.push(u))}}return o}function gu(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function ZE(e,t){return gu(e.map(n=>Math.abs(n-t)))}function JE(e,t){return e.length?e.reduce((n,a)=>n+Math.abs(a-t),0)/e.length:0}function zy(e,t){let n=gu(
t),a=ZE(t,n);if(a>0)return{z:.6745*(e-n)/a,median:n,scale:a,method:"mad"};let r=JE(t,n);return r>0?{z:(e-n)/(1.253314*r),median:n,scale:r,method:"meanAD"}:{z:0,median:n,scale:0,method:"flat"}}function _n(e,t){return t?typeof t=="function"?t(e)||e:t[e]||e:e}function Ga(e){return Number.isFinite(e)?Math.abs(e)>=100||Number.isInteger(e)?String(Math.round(e*1e3)/1e3):e.toFixed(3).replace(/0+$/,"").replace(/\.$/,""):String(e)}function QE(e){let t=YE(e),n=new Map,a=new Map,r=0,i=new Set,o=new Set;function s(l,c){n.set(l,r),a.set(l,r),r+=1;let u=0;for(let{to:d,id:h}of t.get(l))h!==c&&(n.has(d)?a.set(l,Math.min(a.get(l),n.get(d))):(u+=1,s(d,h),a.set(l,Math.min(a.get(l),a.get(d))),a.get(d)>n.get(l)&&o.add(h),c!=null&&a.get(d)>=n.get(l)&&i.add(l)));c==null&&u>1&&i.add(l)}for(let l of e.nodes)n.has(l)||
s(l,null);return{articulation:i,bridgeIds:o}}function e_(e,t){let{articulation:n,bridgeIds:a}=QE(e),r=du(e),i=[...n].sort().map(s=>{let l=du(e,{dropNode:s}),c=_n(s,t),u=Wy(s)?" supernode":"";return{kind:"bridge-node",id:s,nodeIds:[s],linkIds:[],explanation:`Removing ${c}${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}),o=e.links.filter(s=>a.has(s.id)).map(s=>{let l=du(e,{dropLink:s.id}),c=_n(s.s,t),u=_n(s.t,t);return{kind:"bridge-link",id:s.id,nodeIds:[s.s,s.t],linkIds:[s.id],explanation:`Removing the link between ${c} and ${u} splits the visible graph into ${l} groups (was ${r}).`,componentsAfter:l}}).sort((s,l)=>s.id.localeCompare(l.id));return{nodes:i,links:o}}function t_(e,t){let n=e.nodes[0],a=n?[{kind:"bridge-node",id:n,nodeIds:[n],linkIds:[],explanation:`\
Wrong: ${_n(n,t)} is treated as a bridge.`,componentsAfter:0}]:[],r=e.links[0],i=r?[{kind:"bridge-link",id:r.id,nodeIds:[r.s,r.t],linkIds:[r.id],explanation:`Wrong: link ${r.id} is treated as a bridge.`,componentsAfter:0}]:[];return{nodes:a,links:i}}function n_(e,t){let n={nodes:e.nodes,links:e.links.map(l=>({...l,directed:!1}))},a=uu(n).values,r=Fy(n,{exactMax:4e3,samples:256,seed:1}).values,i=e.nodes.map(l=>a[l]||0),o=e.nodes.map(l=>r[l]||0),s=[];for(let l of e.nodes){let c=a[l]||0,u=r[l]||0,d=zy(c,i),h=zy(u,o),p=[];if(Math.abs(d.z)>=hu){let g=d.z>0?"above":"below";p.push(`degree ${Ga(c)} is ${Ga(Math.abs(d.z))} robust deviations ${g} the typical ${Ga(d.median)}`)}if(Math.abs(h.z)>=hu){let g=h.z>0?"above":"below";p.push(`betweenness ${Ga(u)} is ${Ga(Math.abs(h.z))} robust deviations ${g}\
 the typical ${Ga(h.median)}`)}p.length&&s.push({kind:"outlier",id:l,nodeIds:[l],linkIds:[],degree:c,betweenness:u,degreeZ:d.z,betweennessZ:h.z,score:Math.max(Math.abs(d.z),Math.abs(h.z)),explanation:`${_n(l,t)} is unusual: ${p.join("; ")}.`})}return s.sort((l,c)=>c.score-l.score||l.id.localeCompare(c.id))}function a_(e,t){let n={nodes:e.nodes,links:e.links},a=uu(n).values,r=e.nodes.map(s=>a[s]||0),i=gu(r),o=e.nodes.find(s=>(a[s]||0)===i)||e.nodes[0];return o?[{kind:"outlier",id:o,nodeIds:[o],linkIds:[],degree:a[o]||0,betweenness:0,degreeZ:0,betweennessZ:0,score:0,explanation:`Wrong: ${_n(o,t)} is flagged even though its degree is typical.`}]:[]}function Uy(e,t){let n=new Set(e),a=new Set,r=0;for(let s of t){if(!n.has(s.s)||!n.has(s.t)||s.s===s.t)continue;let l=XE(s.s,s.t);a.has(l)||(a.add(
l),r+=1)}let i=e.length,o=i>1?i*(i-1)/2:0;return{edges:r,possible:o,density:o?r/o:0}}function r_(e){let t=new Map(e.nodes.map(n=>[n,new Set]));for(let n of e.links)t.get(n.s).add(n.t),t.get(n.t).add(n.s);return t}function i_(e,t=$y){let n=r_(e),a=[],r=(i,o,s)=>{if(!o.size&&!s.size){i.length>=t&&a.push([...i].sort());return}let l=[...o,...s][0],c=n.get(l)||new Set;for(let u of[...o]){if(c.has(u))continue;let d=n.get(u)||new Set;r([...i,u],new Set([...o].filter(h=>d.has(h))),new Set([...s].filter(h=>d.has(h)))),o.delete(u),s.add(u)}};return r([],new Set(e.nodes),new Set),a}function Oy(e,t,n,a,r){let i=Uy(t,n.links),o=t.slice(0,2).map(s=>_n(s,a)).join(", ");return{kind:"cluster",id:e,source:r,nodeIds:t,linkIds:n.links.filter(s=>t.includes(s.s)&&t.includes(s.t)).map(s=>s.id),size:t.length,edges:i.
edges,density:i.density,explanation:`${t.length} nodes including ${o} share ${i.edges} of ${i.possible} possible internal links (density ${i.density.toFixed(2)}).`}}function o_(e,t){if(e.nodes.length<fu)return[];let n={nodes:e.nodes,links:e.links.map(s=>({...s,directed:!1}))},a=ys(n,{seed:1}).values,r=new Map;for(let s of e.nodes){let l=a[s];r.has(l)||r.set(l,[]),r.get(l).push(s)}let i=[],o=new Set;for(let[s,l]of r){if(l.sort(),l.length<fu)continue;let c=Uy(l,e.links);if(c.density<Gy||c.edges<By)continue;let u=l.join("\0");o.add(u),i.push(Oy(`cluster:leiden:${s}`,l,e,t,"leiden"))}return i_(e).forEach((s,l)=>{let c=s.join("\0");o.has(c)||(o.add(c),i.push(Oy(`cluster:clique:${l}`,s,e,t,"clique")))}),i.sort((s,l)=>l.size-s.size||l.density-s.density||s.id.localeCompare(l.id))}function s_(e,t){
if(e.nodes.length<2)return[];let n=e.nodes.slice(0,2);return[{kind:"cluster",id:"cluster:wrong",community:0,nodeIds:n,linkIds:[],size:n.length,edges:0,density:0,explanation:`Wrong: ${n.map(a=>_n(a,t)).join(" and ")} are treated as a dense cluster.`}]}function jy(e={},{labels:t=null,wrong:n=jE}={}){let a=KE(e),r=a.nodes.filter(Wy),i=n?t_(a,t):e_(a,t),o=n?a_(a,t):n_(a,t),s=n?s_(a,t):o_(a,t);return{graph:a,directed:!1,supernodes:r,rules:{connectivity:"undirected",outliers:`modified z-score |z| >= ${hu} on degree or betweenness (MAD, or mean absolute deviation when MAD is 0)`,clusters:`Leiden communities with at least ${fu} nodes, internal density >= ${Gy}, and at least ${By} internal links, plus maximal cliques of at least ${$y} nodes`,supernodes:"visible supernodes are analysed as single nod\
es; hidden members are left out"},bridges:i,outliers:o,clusters:s}}var Ba=e=>document.querySelector(e),ei=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function l_(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[];t.forEachNode(l=>{r.has(l)||a?.getNodeState(l)?.isHidden||i.push(l)});let o=new Set(i),s=[];return t.forEachEdge((l,c,u,d)=>{!o.has(u)||!o.has(d)||a?.getEdgeState(l)?.isHidden||s.push({id:l,s:u,t:d})}),{nodes:i,links:s}}function c_(e,t){if(!e)return null;let[n,a]=t.split("|");return n==="bridge-node"?e.bridges.nodes.find(r=>r.id===a)||null:n==="bridge-link"?e.bridges.links.find(r=>r.id===a)||null:n==="outlier"?e.outliers.find(r=>r.id===a)||null:n==="cluster"&&e.clusters.find(r=>r.id===a)||null}function vs(e,t,n,a){return t.length?`<div class="insight-h">${ei(e)}</div>`+t.map(r=>{let i=n(r);return`<div cla\
ss="insight-item" data-insight="${ei(i)}"><b>${ei(a(r))}</b><div class="muted">${ei(r.explanation)}</div></div>`}).join(""):`<p class="muted small">${ei(e)}: none on the visible graph.</p>`}function bs(e){let t=Ba("#insights-list");if(!t)return;let n=e.S.insights;if(!n){t.innerHTML='<p class="muted small">Find bridges, outliers, and dense clusters on the visible graph.</p>';return}let a=i=>e.label?.(i)||i;t.innerHTML=`<p class="muted small">${n.graph.nodes.length} visible nodes \xB7 undirected connectivity \xB7 supernodes count as one node</p>`+vs("Bridge nodes",n.bridges.nodes,i=>`bridge-node|${i.id}`,i=>a(i.id))+vs("Bridge links",n.bridges.links,i=>`bridge-link|${i.id}`,i=>`${a(i.nodeIds[0])} \u2014 ${a(i.nodeIds[1])}`)+vs("Outliers",n.outliers,i=>`outlier|${i.id}`,i=>a(i.id))+vs("Dense \
clusters",n.clusters,i=>`cluster|${i.id}`,i=>`${i.size} nodes`);let r=e.S.insightKey;r&&t.querySelector(`[data-insight="${CSS.escape(r)}"]`)?.classList.add("on")}function pu(e){let t=l_(e),n=jy(t,{labels:a=>e.label?.(a)||a});return e.S.insights=n,e.S.insightKey=null,e.S.insightIds=null,bs(e),e.toast?.(`${n.bridges.nodes.length+n.bridges.links.length} bridges, ${n.outliers.length} outliers, ${n.clusters.length} dense clusters`),n}function mu(e,t){let n=c_(e.S.insights,t);if(!n)return null;e.S.insightKey=t,e.S.insightIds={nodeIds:n.nodeIds.filter(i=>e.graph.hasNode(i)),linkIds:n.linkIds.filter(i=>e.graph.hasEdge(i))},e.S.pathIds=null,e.S.selected=new Set(e.S.insightIds.nodeIds),e.S.selectedLinks=new Set(e.S.insightIds.linkIds),e.applyHighlight();let a=e.S.insightIds.nodeIds;a.length===1&&e.graph.
hasNode(a[0])?e.fitCamera?.([a[0],...e.graph.neighbors(a[0])]):a.length>1&&e.fitCamera?.(a),bs(e);let r=Ba("#insights-detail");return r&&(r.textContent=n.explanation),n}function u_(e){e.S.insights=null,e.S.insightKey=null,e.S.insightIds=null;let t=Ba("#insights-detail");t&&(t.textContent=""),bs(e),e.applyHighlight()}function Hy(e){let t=Ba("#insights-run");t&&(t.onclick=()=>pu(e));let n=Ba("#insights-clear");n&&(n.onclick=()=>u_(e));let a=Ba("#insights-list");a&&(a.onclick=r=>{let i=r.target.closest("[data-insight]");i&&mu(e,i.dataset.insight)}),bs(e)}var xs=typeof process<"u"&&process.env?.TEMPORAL_IMPL==="wrong",$a=1e3,Vy=20,d_=400,yu=[.5,1,2,4];function Ky(e){if(e==null||e==="")return null;if(typeof e=="number"&&Number.isFinite(e))return e<1e11?e*1e3:e;let t=Date.parse(e);return Number.isNaN(t)?null:t}function h_(e){return e?Ky(e.eventTime||e.updatedAt):null}function vu(e){if(!e)return null;let t=h_(e);if(t!=null)return t;let n=e.properties||{};return Ky(n.date??n.time??n.ts??n.timestamp)}function ta(e){let t=Number(e);return!Number.isFinite(t)||t<=0?1:yu.includes(t)?t:Math.max(.25,Math.min(8,t))}function Xy(e,{step:t=Vy,speed:n=1}={}){let a=Number(e),r=Number.isFinite(a)?a:0;if(xs)return Math.max(0,Math.min($a,Math.round(Math.random()*$a)));let i=Math.max(1,Number(t)||Vy)*ta(n);return Math.min($a,r+i)}function bu(e){return Number(e)>=$a}function Yy(e=1){return Math.max(40,d_/ta(e))}function Zy(e){let t={};for(let n of e||[]){let a=n?.id;a!=null&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&(t[a]={x:n.x,y:n.y})}return t}function Jy(e,t){let n=[...t||[]];return xs?n.map((a,r)=>({...a,x:(Number.isFinite(a.x)?a.x:0)+80+r*3,y:(Number.isFinite(a.y)?a.y:0)-60-r*2})):n.map(a=>{let r=e?.[a.id];return r?{...a,x:r.x,y:r.y}:{...a}})}function qy(e){return`${e.kind==="link"?"link":"node"}:${e.type||"item"}`}function Qy(e,{width:t=640,height:n=280,pad:a=28,tMin:r=null,tMax:i=null,timeCut:o=null}={}){let s=[];for(let v of e||[]){let b=vu(v);b!=null&&s.push({id:v.id,kind:v.kind==="link"?"link":"node",type:v.type||"item",label:v.label||v.id,fromId:v.fromId||null,toId:v.toId||null,t:b})}s.sort((v,b)=>v.t-b.t||String(v.id).localeCompare(String(b.id)));let l=r,c=i;(l==null||c==null)&&(l=s.length?s[0].t:0,c=s.length?s[s.length-1].t:1),c<=l&&(c=l+1);let u=[],d=new Map;for(let v of s){let b=qy(v);d.has(b)||(d.set(b,u.length),u.push({key:b,kind:v.kind,type:v.type}))}let h=Math.max(1,t-a*2),p=Math.max(1,n-a*2),g=u.length?p/u.length:p,y=s.map(v=>{let b=d.get(qy(v)),x=xs?a:a+(v.t-l)/(c-l)*h,k=a+b*g+g/2;return{...v,lane:b,x,y:k,afterCut:o!=
null&&v.t>o}}),m=o==null?null:a+(Math.min(c,Math.max(l,o))-l)/(c-l)*h;return{tMin:l,tMax:c,width:t,height:n,pad:a,lanes:u,marks:y,playheadX:m,timeFields:["eventTime","updatedAt","properties.date","properties.time","properties.ts"]}}function ev(e,t,n,a=7){if(!e?.marks?.length)return null;let r=null,i=a;for(let o of e.marks){let s=Math.hypot(o.x-t,o.y-n);s<=i&&(r=o,i=s)}return r}function tv(e){let t=e||{};return xs?"history unavailable":`${t.added??0} added, ${t.removed??0} removed, ${t.changed??0} changed between the two times.`}function nv(e,t=600,n=36){let a=e?.buckets||[],r=e?.from??0,i=e?.to??r,o=e?.bucketMs||1,s=Math.max(1,...a.map(c=>c.count||0)),l=Math.max(1,i-r+o);return a.map(c=>({at:c.at,count:c.count,x:(c.at-r)/l*t,y:n-2-(n-4)*(c.count||0)/s,w:Math.max(2,t/Math.max(1,a.length)-1),
h:(n-4)*(c.count||0)/s}))}function xu(e){return new Date(e-new Date(e).getTimezoneOffset()*6e4).toISOString().slice(0,19)}var ye=e=>document.querySelector(e),ct=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ss=e=>new Date(e).toLocaleString();async function av(e){let t=await fetch(e),a=(t.headers.get("content-type")||"").includes("json")?await t.json():await t.text();if(!t.ok)throw new Error(a?.error||a||t.statusText);return a}function f_(e){let t=[];for(let n of e.store.items.values())t.push(n);return t}function rv(e){let t=[];return e.graph.forEachNode((n,a)=>t.push({id:n,x:a.x,y:a.y})),t}function g_(e){let t=Zy(rv(e));return e.S.heldPositions=t,t}function p_(e){let t=e.S.heldPositions||{},n=Jy(t,rv(e));for(let a of n)e.graph.hasNode(a.id)&&(!Number.isFinite(a.x)||!Number.isFinite(a.y)||e.graph.mergeNodeAttributes(a.id,{x:a.x,y:a.y,placed:!0}))}function Su(e){
g_(e),e.applyVisibility(),p_(e),e.renderer?.()?.refresh?.(),e.S.eventsOpen&&ks(e)}function iv(e){let t=ye("#time-play");t&&(t.textContent=e?"Pause":"Play",t.setAttribute("aria-pressed",e?"true":"false"))}function Wa(e){e.S.playbackTimer&&(clearTimeout(e.S.playbackTimer),e.S.playbackTimer=null),e.S.playbackPlaying=!1,iv(!1)}function ku(e){let t=ye("#time");if(!t)return Number($a);let n=ta(ye("#time-speed")?.value||e.S.playbackSpeed||1),a=Xy(t.value,{speed:n});return t.value=String(Math.round(a)),e.onTime(),bu(t.value)&&Wa(e),Number(t.value)}function ov(e){if(!e.S.playbackPlaying)return;let t=ta(ye("#time-speed")?.value||e.S.playbackSpeed||1);e.S.playbackTimer=setTimeout(()=>{e.S.playbackTimer=null,e.S.playbackPlaying&&(ku(e),e.S.playbackPlaying&&ov(e))},Yy(t))}function wu(e){let t=ye("#time");
t&&((bu(t.value)||e.S.live)&&(t.value="0",e.onTime()),e.S.playbackPlaying=!0,e.S.playbackSpeed=ta(ye("#time-speed")?.value||1),iv(!0),ov(e))}function m_(e){e.S.playbackPlaying?Wa(e):wu(e)}function sv(e,t){t!=="events"&&e.S.eventsOpen&&Ua(e,!1),t!=="history"&&e.S.historyOpen&&ja(e,!1),t!=="matrix"&&e.S.matrixOpen&&e.setMatrixOpen?.(!1),t!=="projection"&&e.S.projectionOpen&&e.setProjectionOpen?.(!1)}function Ua(e,t){e.S.eventsOpen=!!t;let n=ye("#events-view");n&&(n.hidden=!e.S.eventsOpen),document.body.classList.toggle("events-open",e.S.eventsOpen),e.S.eventsOpen&&(sv(e,"events"),ks(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}function ks(e){let t=ye("#events-canvas"),n=ye("#events-note");if(!t)return null;let a=ye("#events-plot"),r=Math.max(280,a?.clientWidth||520),i=Math.max(
180,a?.clientHeight||280);t.width=r,t.height=i;let o=Qy(f_(e),{width:r,height:i,tMin:e.timeMin?.()??null,tMax:e.timeMax?.()??null,timeCut:e.S.timeCut});e.S.eventPlot=o;let s=t.getContext("2d"),l=document.documentElement.dataset.theme==="dark";s.fillStyle=l?"#111827":"#F7F8FB",s.fillRect(0,0,r,i),s.strokeStyle=l?"#374151":"#E3E7EE",s.fillStyle=l?"#D1D5DB":"#5B6475",s.font="11px system-ui, sans-serif";let c=o.lanes.length?(i-o.pad*2)/o.lanes.length:i;for(let d=0;d<o.lanes.length;d++){let h=o.pad+(d+.5)*c;s.beginPath(),s.moveTo(o.pad,h),s.lineTo(r-o.pad,h),s.stroke(),c>=14&&s.fillText(`${o.lanes[d].kind} ${o.lanes[d].type}`,4,h-4)}if(s.fillStyle=l?"#9CA3AF":"#5B6475",o.tMin!=null){s.fillText(new Date(o.tMin).toLocaleString(),o.pad,i-8);let d=new Date(o.tMax).toLocaleString();s.fillText(d,Math.
max(o.pad,r-o.pad-s.measureText(d).width),i-8)}let u=e.S.bursts?.found?e.burstBands?.(o,e.S.bursts)||[]:[];for(let d of u)s.fillStyle=l?"rgba(217, 119, 6, 0.28)":"rgba(217, 119, 6, 0.22)",s.fillRect(d.x,o.pad-4,d.w,i-o.pad*2+8);for(let d of o.marks)s.globalAlpha=d.afterCut?.28:1,s.fillStyle=d.kind==="link"?"#C2410C":"#1F5FD1",d.kind==="link"?s.fillRect(d.x-1.5,d.y-7,3,14):(s.beginPath(),s.arc(d.x,d.y,4,0,Math.PI*2),s.fill());return s.globalAlpha=1,o.playheadX!=null&&(s.strokeStyle="#D97706",s.beginPath(),s.moveTo(o.playheadX,o.pad-6),s.lineTo(o.playheadX,i-o.pad+6),s.stroke()),n&&(n.textContent=o.marks.length?`${o.marks.length} timed items \xB7 lanes by kind and type \xB7 time from eventTime, else updatedAt, else date/time/ts`:"No items have eventTime, updatedAt, or a date/time/ts property\
."),o}function ja(e,t){e.S.historyOpen=!!t;let n=ye("#history-view");n&&(n.hidden=!e.S.historyOpen),document.body.classList.toggle("history-open",e.S.historyOpen),e.S.historyOpen&&(sv(e,"history"),y_(e)),e.renderer?.()?.resize?.(),e.renderer?.()?.refresh?.()}async function y_(e){let t=ye("#history-body");if(!t)return;t.innerHTML='<p class="muted">Loading history\u2026</p>';let n;try{n=await av("/api/explore/x/history/timeline")}catch(o){t.innerHTML=`<p class="muted">${ct(o.message)}</p>`;return}if(!n.events){t.innerHTML='<p class="muted">No history yet. Changes are recorded from now on.</p>';return}let a=600,r=nv(n,a,36);t.innerHTML=`<div class="drow"><svg width="${a}" height="36" aria-label="Changes over time">${r.map(o=>`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#9\
3b4f5"><title>${ct(Ss(o.at))}: ${o.count} changes</title></rect>`).join("")}</svg><span class="muted small">${n.events} changes recorded, ${ct(Ss(n.from))} \u2013 ${ct(Ss(n.to))}</span></div>
   <div class="drow"><label class="small">From <input type="datetime-local" step="1" id="h-from" value="${xu(Math.round((n.from+n.to)/2))}"></label><label class="small">To <input type="datetime-local" step="1" id="h-to" value="${xu(Date.now())}"></label>
   <button class="primary" id="h-go">Compare</button><button id="h-show" disabled title="Select the added and changed things that are on the graph">Select on graph</button><span id="h-sum" class="muted small" role="status"></span></div><div id="h-out"></div>`;let i=null;ye("#h-go").onclick=async()=>{let o=new Date(ye("#h-from").value).getTime(),s=new Date(ye("#h-to").value).getTime();try{i=await av(`/api/explore/x/history/compare?from=${o}&to=${s}`)}catch(u){ye("#h-sum").textContent=u.message;return}let l=tv(i.summary);ye("#h-sum").textContent=l,e.toast?.(l);let c=(u,d)=>`<li class="${d}" data-id="${ct(u.id)}">${ct(u.type)} <b>${ct(u.label)}</b></li>`;ye("#h-out").innerHTML=`<div class="dcols"><div><h2>Added (${i.summary.added})</h2><ul>${i.added.slice(0,300).map(u=>c(u,"diff-add")).join("")}\
</ul></div>
      <div><h2>Removed (${i.summary.removed})</h2><ul>${i.removed.slice(0,300).map(u=>c(u,"diff-del")).join("")}</ul></div>
      <div><h2>Changed (${i.summary.changed})</h2><ul>${i.changed.slice(0,300).map(u=>`<li class="diff-chg" data-id="${ct(u.after.id)}">${ct(u.after.type)} <b>${ct(u.after.label)}</b><br><span class="small">${u.fields.map(d=>`${ct(d)}: <span class="diff-del">${ct(u.before.properties?.[d]??"\u2014")}</span> \u2192 <span class="diff-add">${ct(u.after.properties?.[d]??"\u2014")}</span>`).join("<br>")}</span></li>`).join("")}</ul></div></div>`;for(let u of ye("#h-out").querySelectorAll("li[data-id]"))u.onclick=()=>{e.graph.hasNode(u.dataset.id)?(e.select(u.dataset.id),e.fitCamera?.([u.dataset.id])):e.toast?.("Not on the graph right now (removed, or not loaded).")};ye("#h-show").disabled=!1,e.S.historyCompare=i},ye("#h-show").onclick=()=>{if(!i)return;let o=[...i.added.map(s=>s.id),...i.changed.
map(s=>s.after.id)].filter(s=>e.graph.hasNode(s));e.selectNodes?.(o),e.toast?.(`${o.length} added or changed things selected.`)}}function lv(e){e.S.playbackPlaying=!1,e.S.playbackSpeed=1,e.S.eventsOpen=!1,e.S.historyOpen=!1,e.S.heldPositions={};let t=ye("#time-play");t&&(t.onclick=()=>m_(e));let n=ye("#time-speed");n&&([...n.options].length||(n.innerHTML=yu.map(o=>`<option value="${o}" ${o===1?"selected":""}>${o}\xD7</option>`).join("")),n.onchange=()=>{e.S.playbackSpeed=ta(n.value)});let a=ye("#time");a&&a.addEventListener("pointerdown",()=>Wa(e));let r=ye("#live");r&&r.addEventListener("change",()=>{r.checked&&Wa(e)}),ye("#view-events")&&(ye("#view-events").onclick=()=>Ua(e,!e.S.eventsOpen)),ye("#view-history")&&(ye("#view-history").onclick=()=>ja(e,!e.S.historyOpen));let i=ye("#events-c\
anvas");i&&i.addEventListener("click",o=>{let s=i.getBoundingClientRect(),l=ev(e.S.eventPlot,o.clientX-s.left,o.clientY-s.top);if(!l)return;l.kind==="link"&&e.graph.hasEdge(l.id)?e.selectLink?.(l.id):e.graph.hasNode(l.id)&&(e.select(l.id),e.fitCamera?.([l.id]));let c=ye("#events-readout");c&&(c.textContent=`${l.kind} ${l.label} \xB7 ${Ss(l.t)}`)})}var ws=typeof process<"u"&&process.env?.PATHS_IMPL==="wrong",Tu=e=>(Array.isArray(e)?e:e==null||e===""?[]:[e]).map(String).filter(Boolean),cv=e=>{let t=Tu(e);return t.length?new Set(t):null};function uv(e={}){let t=ws?null:cv(e.allowedLinkTypes??e.linkTypes),n=ws?null:cv(e.blockedLinkTypes),a=ws?[]:[...new Set(Tu(e.mustPass??e.mustPassNodes))],r=ws?[]:[...new Set(Tu(e.avoid??e.avoidNodes))];return{allowed:t,blocked:n,mustPass:a,avoid:r}}function Eu(e,{allowed:t,blocked:n}){let a=String(e?.type??"");return!(t&&!t.has(a)||n&&n.has(a))}var ni=typeof process<"u"&&process.env?.TEMPORAL_METRICS_IMPL==="wrong";var v_=1e3,dv="This dataset has no usable time spread: timed items share one clock, or the clocks differ by less than one second (typical of a single ingest batch). Temporal metrics need a real time range.",Au="No time-respecting path exists between these nodes. Links must be traversed in non-decreasing time order.",ti={windows:12,factor:2,minCount:3,text:"Split [tMin, tMax] into 12 equal windows. Activity is the count of visible nodes and links whose plot time falls in the window. Baseline is the median window count. A window is a burst when its count is at least 3 and at least twice max(baseline, 1)."},b_=6,x_=1,hv=.5,fv=.3;function ai(e){let t=Array.isArray(e?.nodes)?e.nodes:[],n=Array.isArray(e?.links)?e.links:[];return{nodes:t,links:n}}function Lt(e){return vu(e)}function Ha(e){let t=[];
for(let o of e||[]){let s=Lt(o);s!=null&&t.push(s)}if(!t.length)return{usable:!1,timed:0,distinct:0,min:null,max:null,message:(e||[]).length?dv:"No visible nodes or links are available for temporal metrics."};let n=t[0],a=t[0],r=new Set(t);for(let o of t)o<n&&(n=o),o>a&&(a=o);let i=r.size>=2&&a-n>=v_;return{usable:i,timed:t.length,distinct:r.size,min:n,max:a,message:i?null:dv}}function yv(e,t){let n=Lt(e);if(n!=null)return n;let a=t.get(e?.toId),r=t.get(e?.fromId);return Lt(a)??Lt(r)}function vv(e){return new Map((e||[]).map(t=>[String(t.id),t]))}function S_(e,t){return(e||[]).find(n=>String(n.id)===String(t))}function _u(e,t){return e.time-t.time||e.hops-t.hops||(e.node<t.node?-1:e.node>t.node?1:0)}var Ts=class{constructor(){this.a=[]}get size(){return this.a.length}push(t){let n=this.a;n.
push(t);let a=n.length-1;for(;a>0;){let r=a-1>>1;if(_u(n[r],t)<=0)break;n[a]=n[r],a=r}n[a]=t}pop(){let t=this.a;if(!t.length)return null;let n=t[0],a=t.pop();if(!t.length)return n;let r=0;for(;;){let i=r*2+1;if(i>=t.length||(i+1<t.length&&_u(t[i+1],t[i])<0&&i++,_u(a,t[i])<=0))break;t[r]=t[i],r=i}return t[r]=a,n}};function gv(e,t,n){let a=e.get(t);return a==null?n:n|1<<a}function bv(e,t,{directed:n,allowed:a,blocked:r,avoid:i,from:o,to:s}){let l=new Set((i||[]).filter(d=>d!==o&&d!==s)),c=new Map,u=(d,h,p,g)=>{c.has(d)||c.set(d,[]),c.get(d).push({id:h,linkId:p.id,time:g,type:p.type})};for(let d of e){if(!d||d.fromId===d.toId||!Eu(d,{allowed:a,blocked:r})||l.has(d.fromId)||l.has(d.toId))continue;let h=yv(d,t);if(h==null)continue;let p=!n||d.directed===!1;u(d.fromId,d.toId,d,h),p&&u(d.toId,d.fromId,
d,h)}for(let d of c.values())d.sort((h,p)=>h.time-p.time||(h.id<p.id?-1:h.id>p.id?1:0)||(h.linkId<p.linkId?-1:1));return{adj:c,banned:l}}function xv(e,t,n,a){return t.map((r,i)=>{let o=n.get(r),s=yv(o,a);return{linkId:r,fromId:e[i],toId:e[i+1],time:s}})}function Sv(e,t={}){let{nodes:n,links:a}=ai(e),r=String(t.from??""),i=String(t.to??""),o=Math.max(1,Math.min(8,Number(t.maxHops)||8)),s=!!t.directed,l=Ha([...n,...a]);if(!l.usable)return{found:!1,reason:"no-spread",message:l.message,path:null,spread:l};let c=vv(n),u=new Map(a.map(E=>[E.id,E])),{allowed:d,blocked:h,mustPass:p,avoid:g}=uv(t);if(ni)return k_(e,{from:r,to:i,maxHops:o,directed:s,allowed:d,blocked:h,mustPass:p,avoid:g,nodesById:c,linksById:u,spread:l});if(!c.has(r)||!c.has(i))return{found:!1,reason:"missing",message:"start or end is not on the visible graph",path:null,spread:l};if(r===i)return{found:!0,path:{nodeIds:[r],linkIds:[],hops:0,hopTimes:[],arrival:Lt(c.get(r)),departure:Lt(c.get(r))},spread:l};let{adj:y,banned:m}=bv(a,c,{directed:s,allowed:d,blocked:h,avoid:g,from:r,to:i}),
v=p.filter(E=>E!==r&&E!==i);if(v.some(E=>m.has(E)||g.includes(E)))return{found:!1,reason:"constraints",message:Au,path:null,spread:l};let b=new Map(v.map((E,_)=>[E,_])),x=v.length?(1<<v.length)-1:0,k=gv(b,r,0),S=new Ts,w=new Map;for(S.push({node:r,time:-1/0,hops:0,mask:k,nodeIds:[r],linkIds:[]}),w.set(`${r}|${k}`,-1/0);S.size;){let E=S.pop(),_=`${E.node}|${E.mask}`;if(w.get(_)!==E.time)continue;if(E.node===i&&E.mask===x){let C=xv(E.nodeIds,E.linkIds,u,c);return{found:!0,path:{nodeIds:E.nodeIds,linkIds:E.linkIds,hops:E.hops,hopTimes:C,departure:C[0]?.time??null,arrival:C.length?C[C.length-1].time:E.time},spread:l}}if(E.hops>=o)continue;let T=new Set(E.nodeIds);for(let C of y.get(E.node)||[]){if(m.has(C.id)&&C.id!==i||T.has(C.id)||C.time<E.time)continue;let I=E.hops+1,A=gv(b,C.id,E.mask),M=`${C.
id}|${A}`;w.has(M)&&w.get(M)<=C.time||(w.set(M,C.time),S.push({node:C.id,time:C.time,hops:I,mask:A,nodeIds:[...E.nodeIds,C.id],linkIds:[...E.linkIds,C.linkId]}))}}return{found:!1,reason:"none",message:Au,path:null,spread:l}}function k_(e,{from:t,to:n,maxHops:a,directed:r,allowed:i,blocked:o,avoid:s,nodesById:l,linksById:c,spread:u}){let{links:d}=ai(e),h=new Map,p=(m,v,b)=>{h.has(m)||h.set(m,[]),h.get(m).push({id:v,linkId:b.id})};for(let m of d)Eu(m,{allowed:i,blocked:o})&&(s.includes(m.fromId)||s.includes(m.toId)||(p(m.fromId,m.toId,m),(!r||m.directed===!1)&&p(m.toId,m.fromId,m)));let g=[{node:t,nodeIds:[t],linkIds:[]}],y=new Set([t]);for(;g.length;){let m=g.shift();if(m.node===n){let v=xv(m.nodeIds,m.linkIds,c,l);return{found:!0,path:{nodeIds:m.nodeIds,linkIds:m.linkIds,hops:m.linkIds.length,
hopTimes:v,departure:v[0]?.time??null,arrival:v.at(-1)?.time??null},spread:u}}if(!(m.linkIds.length>=a))for(let v of h.get(m.node)||[])y.has(v.id)||(y.add(v.id),g.push({node:v.id,nodeIds:[...m.nodeIds,v.id],linkIds:[...m.linkIds,v.linkId]}))}return{found:!1,reason:"none",message:Au,path:null,spread:u}}function w_(e,t,n){let a=new Map([[e,-1/0]]),r=new Ts;for(r.push({node:e,time:-1/0,hops:0});r.size;){let i=r.pop();if(a.get(i.node)===i.time&&!(i.hops>=n))for(let o of t.get(i.node)||[]){if(o.time<i.time)continue;let s=a.get(o.id);s!=null&&s<=o.time||(a.set(o.id,o.time),r.push({node:o.id,time:o.time,hops:i.hops+1}))}}return a}function kv(e,t={}){let{nodes:n,links:a}=ai(e),r=n.map(p=>String(p.id)),i=Ha([...n,...a]);if(!i.usable)return{found:!1,reason:"no-spread",message:i.message,values:{},spread:i,algo:"temporal_closeness"};if(ni)return{found:!0,values:Object.fromEntries(r.map(g=>[g,Lt(S_(n,g))||0])),spread:i,algo:"temporal_closeness",message:null};let o=!!t.directed,s=Math.max(1,Math.min(12,Number(t.maxHops)||8)),l=vv(n),{adj:c}=bv(a,l,{directed:o,allowed:null,blocked:null,avoid:[],from:null,
to:null}),u=r.length,d={},h=i.min;for(let p of r){let g=w_(p,c,s),y=1,m=0,v=Math.max(1,i.max-i.min);for(let b of r){if(b===p)continue;let x=g.get(b);if(x==null||x===-1/0)continue;let k=Math.max(1/v,(x-h)/v);m+=k,y++}d[p]=y>1&&u>1&&m>0?(y-1)/(u-1)*((y-1)/m):0}return{found:!0,values:d,spread:i,algo:"temporal_closeness",message:null,level:"node",kind:"numeric"}}function T_(e,t,n){let a=e.filter(o=>{let s=Lt(o);return s==null||s<=n}),r=new Set(a.map(o=>String(o.id))),i=t.filter(o=>{if(!r.has(String(o.fromId))||!r.has(String(o.toId)))return!1;let s=Lt(o);return s==null||s<=n});return{nodes:a.map(o=>String(o.id)),links:i.map(o=>({id:o.id,s:String(o.fromId),t:String(o.toId),directed:o.directed!==!1}))}}function E_(e){let t=new Map;for(let[n,a]of Object.entries(e||{})){let r=String(a);t.has(r)||t.
set(r,[]),t.get(r).push(n)}return[...t.entries()].map(([n,a])=>({id:n,members:a.sort()})).sort((n,a)=>a.members.length-n.members.length||n.id.localeCompare(a.id))}function pv(e,t){let n=new Set(e),a=new Set(t),r=0;for(let o of n)a.has(o)&&r++;let i=n.size+a.size-r;return i?r/i:0}function mv(e,t){if(!t.length)return 0;let n=new Set(t),a=0;for(let r of e)n.has(r)&&a++;return a/t.length}function __(e,t){let n=[],a=t.map(i=>({...i,sources:[]})),r=e.map(i=>({...i,targets:[]}));for(let i=0;i<e.length;i++)for(let o=0;o<t.length;o++){let s=mv(t[o].members,e[i].members),l=mv(e[i].members,t[o].members);(s>=fv||l>=fv||pv(e[i].members,t[o].members)>=hv)&&(r[i].targets.push(o),a[o].sources.push(i))}for(let i=0;i<r.length;i++){let o=r[i].targets;o.length?o.length>1&&n.push({kind:"split",from:[e[i].id],to:o.
map(s=>t[s].id),members:e[i].members}):n.push({kind:"disappear",from:[e[i].id],to:[],members:e[i].members})}for(let i=0;i<a.length;i++){let o=a[i].sources;if(!o.length)n.push({kind:"appear",from:[],to:[t[i].id],members:t[i].members});else if(o.length>1)n.push({kind:"merge",from:o.map(s=>e[s].id),to:[t[i].id],members:t[i].members});else if(r[o[0]].targets.length===1){let s=pv(e[o[0]].members,t[i].members);n.push({kind:(s>=hv,"persist"),from:[e[o[0]].id],to:[t[i].id],members:t[i].members,jaccard:s})}}return n}function wv(e,t={}){let{nodes:n,links:a}=ai(e),r=Ha([...n,...a]);if(!r.usable)return{found:!1,reason:"no-spread",message:r.message,windows:[],events:[],spread:r};let i=Math.max(2,Math.min(12,Number(t.windows)||b_)),o=Number(t.seed)||x_,s=r.max-r.min,l=[];for(let u=1;u<=i;u++){let d=r.min+
s*u/i,h=T_(n,a,d),p=ni?{values:Object.fromEntries(h.nodes.map(y=>[y,0])),count:h.nodes.length?1:0}:ys({nodes:h.nodes,links:h.links},{seed:o}),g=E_(p.values);l.push({index:u,cut:d,nodes:h.nodes.length,links:h.links.length,count:g.length,communities:g})}let c=[];for(let u=1;u<l.length;u++){let d=ni?l[u].communities.map(h=>({kind:"persist",from:[h.id],to:[h.id],members:h.members})):__(l[u-1].communities,l[u].communities);c.push({from:l[u-1].index,to:l[u].index,cut:l[u].cut,changes:d})}return{found:!0,windows:l,events:c,spread:r,seed:o,message:null}}function A_(e){if(!e.length)return 0;let t=[...e].sort((a,r)=>a-r),n=Math.floor(t.length/2);return t.length%2?t[n]:(t[n-1]+t[n])/2}function Tv(e,t={}){let{nodes:n,links:a}=ai(e),r=[...n,...a],i=Ha(r);if(!i.usable)return{found:!1,reason:"no-spread",
message:i.message,windows:[],bursts:[],items:[],spread:i,rule:ti};let o=Math.max(4,Math.min(24,Number(t.windows)||ti.windows)),l=(i.max-i.min)/o,c=Array.from({length:o},(p,g)=>({index:g,start:i.min+g*l,end:g===o-1?i.max:i.min+(g+1)*l,count:0,itemIds:[]}));for(let p of r){let g=Lt(p);if(g==null)continue;let y=Math.floor((g-i.min)/l);y>=o&&(y=o-1),y<0&&(y=0),c[y].count++,c[y].itemIds.push(p.id)}let u=A_(c.map(p=>p.count)),d=[];for(let p of c){let g=ti.factor*Math.max(u,1),y=ni?p.count>0:p.count>=ti.minCount&&p.count>=g;p.burst=y,p.baseline=u,p.threshold=g,y&&d.push(p)}let h=[...new Set(d.flatMap(p=>p.itemIds))];return{found:!0,windows:c,bursts:d,items:h,baseline:u,spread:i,rule:ti,message:d.length?null:"No burst windows: no time window is at least twice the median activity and at least 3 ite\
ms."}}var on=e=>document.querySelector(e),An=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ev=e=>e==null||!Number.isFinite(e)?"\u2014":new Date(e).toLocaleString();function C_(e){let{graph:t,S:n}=e,a=e.renderer?.(),r=new Set(n.supernodeHidden||[]),i=[],o=c=>{if(r.has(c)||n.manualHidden?.has(c))return;let u=e.store?.items?.get(c)||t.getNodeAttribute(c,"item")||{id:c};i.push({...u,id:c,kind:"node"})};t.forEachNode(c=>{a?.getNodeState(c)?.isHidden||o(c)}),i.length||t.forEachNode(c=>o(c));let s=new Set(i.map(c=>c.id)),l=[];return t.forEachEdge((c,u,d,h)=>{if(!s.has(d)||!s.has(h)||a?.getEdgeState(c)?.isHidden)return;let p=e.store?.items?.get(c)||u.item||t.getEdgeAttribute(c,"item")||{id:c,fromId:d,toId:h};l.push({...p,id:c,fromId:p.fromId||d,
toId:p.toId||h,kind:"link"})}),{nodes:i,links:l}}function Es(e){let t=C_(e),n=Ha([...t.nodes,...t.links]);return{graph:t,spread:n}}function Ut(e,t){let n=on(e);n&&(n.textContent=t||"")}function _s(e,t,n,a={}){let{graph:r,spread:i}=Es(e);if(!i.usable)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(i.message),Ut("#paths-temporal-note",i.message),{found:!1,message:i.message,paths:[],shortest:null,items:[]};let o=Sv(r,{from:t,to:n,maxHops:a.maxHops,directed:a.directed,linkTypes:a.linkTypes,blockedLinkTypes:a.blockedLinkTypes,mustPass:a.mustPass,avoid:a.avoid});if(!o.found)return e.S.core.paths=null,e.S.pathIds=null,e.applyHighlight?.(),e.toast?.(o.message),Ut("#paths-temporal-note",o.message),{found:!1,message:o.message,paths:[],shortest:null,items:[]};let s={nodeIds:o.
path.nodeIds,linkIds:o.path.linkIds,hops:o.path.hops,cost:o.path.hops,hopTimes:o.path.hopTimes,arrival:o.path.arrival,departure:o.path.departure},l=(s.hopTimes||[]).map((c,u)=>`${u+1}. ${Ev(c.time)}`).join(" \xB7 ");return Ut("#paths-temporal-note",l?`Hop times: ${l}`:"Time-respecting path"),{found:!0,temporal:!0,shortest:s,paths:[s],truncated:!1,items:[],message:null}}function As(e){let{graph:t,spread:n}=Es(e),a="visible";if(!n.usable){e.toast?.(n.message);let g=on("#algo-result");return g&&(g.innerHTML=`<p class="small">${An(n.message)}</p>`),Ut("#temporal-metrics-note",n.message),null}let r=performance.now(),o=kv(t,{directed:!1,maxHops:8}).values||{},s=Object.values(o),l=1/0,c=-1/0,u=0;for(let g of s)g<l&&(l=g),g>c&&(c=g),u+=g;let d=Object.entries(o).sort((g,y)=>y[1]-g[1]||g[0].localeCompare(
y[0])).slice(0,20).map(([g,y])=>({id:g,value:y})),h={runId:`temporal-closeness-${Date.now()}`,algo:"temporal_closeness",level:"node",kind:"numeric",params:{directed:!1},scope:{kind:"ids",nodes:t.nodes.length,links:t.links.length},values:o,stats:{count:s.length,min:s.length?l:null,max:s.length?c:null,mean:s.length?u/s.length:null,ms:performance.now()-r,nodes:t.nodes.length,links:t.links.length},top:d,scopeKind:a,request:{algo:"temporal_closeness",params:{},scopeKind:a},message:"Temporal closeness from earliest-arrival time-respecting paths on the visible graph."};e.S.core.result=h,e.S.core.runs++;let p=on("#algo-result");if(p){let g=`<p class="small"><b>temporal closeness</b> on ${t.nodes.length.toLocaleString()} visible nodes / ${t.links.length.toLocaleString()} links \xB7 earliest-arrival ti\
me-respecting paths</p>`,y=d.slice(0,8).map(m=>`<div class="top-item" data-id="${An(m.id)}"><span>${An(e.label?.(m.id)||m.id)}</span><span class="muted">${Number(m.value).toExponential(2)}</span></div>`).join("");p.innerHTML=g+y}return Ut("#temporal-metrics-note",h.message),h}function Cu(e,t){let n=on("#evolving-communities");if(!n)return;if(!t){n.innerHTML="";return}if(!t.found){n.innerHTML=`<p class="muted small">${An(t.message)}</p>`;return}let a=t.windows.map(s=>`<tr><td>${s.index}</td><td>${An(Ev(s.cut))}</td><td>${s.nodes}</td><td>${s.count}</td></tr>`).join(""),r=t.events.flatMap(s=>s.changes.map(l=>({step:s,ch:l}))),i=r.slice(0,40).map(({step:s,ch:l})=>`<tr><td>${s.from}\u2192${s.to}</td><td>${An(l.kind)}</td><td>${An((l.from||[]).join(","))} \u2192 ${An((l.to||[]).join(","))}</td>\
<td>${l.members?.length??0}</td></tr>`).join(""),o=r.length>40?`<p class="muted small">${r.length-40} more community changes not shown.</p>`:"";n.innerHTML=`<p class="muted small">Leiden seed ${t.seed} on ${t.windows.length} cumulative cuts of the visible graph.</p>
    <table class="small temporal-table"><thead><tr><th>Cut</th><th>Time</th><th>Nodes</th><th>Communities</th></tr></thead><tbody>${a}</tbody></table>
    <table class="small temporal-table"><thead><tr><th>Step</th><th>Change</th><th>Ids</th><th>Size</th></tr></thead><tbody>${i||'<tr><td colspan="4">No community changes.</td></tr>'}</tbody></table>${o}`}function Ru(e){let{graph:t,spread:n}=Es(e);if(!n.usable)return e.S.evolving={found:!1,message:n.message},Cu(e,e.S.evolving),e.toast?.(n.message),e.S.evolving;let a=wv(t,{seed:1,windows:6});e.S.evolving=a,Cu(e,a);let r={};for(let i of a.events)for(let o of i.changes)r[o.kind]=(r[o.kind]||0)+1;return e.toast?.(`Communities across ${a.windows.length} cuts: ${r.persist||0} persist, ${r.split||0} split, ${r.merge||0} merge, ${r.appear||0} appear, ${r.disappear||0} disappear`),a}function Lu(e){let{graph:t,spread:n}=Es(e);if(!n.usable)return e.S.bursts={found:!1,message:n.message,bursts:[],items:[]},
e.S.insightIds=null,e.applyHighlight?.(),Ut("#events-burst-note",n.message),e.toast?.(n.message),e.renderEventPlot?.(),e.S.bursts;let a=Tv(t);e.S.bursts=a;let r=a.items.filter(s=>e.graph.hasNode(s)),i=a.items.filter(s=>e.graph.hasEdge(s));e.S.insightIds=a.bursts.length?{nodeIds:r,linkIds:i}:null,e.S.pathIds=null,e.applyHighlight?.();let o=a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} \xB7 ${a.rule.text}`:a.message||a.rule.text;return Ut("#events-burst-note",o),e.toast?.(a.bursts.length?`${a.bursts.length} burst window${a.bursts.length>1?"s":""} highlighted`:o),e.renderEventPlot?.(),a}function _v(e,t){if(!e||!t?.bursts?.length)return[];let{tMin:n,tMax:a,pad:r,width:i}=e;if(n==null||a==null||a<=n)return[];let o=Math.max(1,i-r*2);return t.bursts.map(s=>({x:r+(s.start-
n)/(a-n)*o,w:Math.max(2,(s.end-s.start)/(a-n)*o),start:s.start,end:s.end,count:s.count}))}function R_(){let e=on("#algo");if(e&&![...e.options].some(t=>t.value==="temporal_closeness")){let t=document.createElement("option");t.value="temporal_closeness",t.dataset.kind="numeric",t.dataset.level="node",t.textContent="Temporal closeness",e.appendChild(t)}}function Av(e){e.S.evolving=null,e.S.bursts=null,R_();let t=on("#paths-mode");if(t&&![...t.options].some(i=>i.value==="temporal")){let i=document.createElement("option");i.value="temporal",i.textContent="time-respecting",t.appendChild(i)}let n=on("#evolving-run");n&&(n.onclick=()=>Ru(e));let a=on("#events-bursts");a&&(a.onclick=()=>Lu(e));let r=on("#temporal-clear");r&&(r.onclick=()=>{e.S.evolving=null,e.S.bursts=null,e.S.insightIds=null,Cu(e,
null),Ut("#temporal-metrics-note",""),Ut("#events-burst-note",""),Ut("#paths-temporal-note",""),e.applyHighlight?.(),e.renderEventPlot?.()})}var IM=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Cv(e=[]){let t=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",n=new Map;if(t){for(let i of e)n.set(i.id,[{x:i.x1,y:i.y1},{x:i.x2,y:i.y2}]);return n}let a=new Map,r=new Map;for(let i of e){let o=`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`,s=`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`;a.has(o)||a.set(o,[]),r.has(s)||r.set(s,[]),a.get(o).push(i),r.get(s).push(i)}for(let i of e){let o=a.get(`${i.x1.toFixed(1)},${i.y1.toFixed(1)}`)||[i],s=r.get(`${i.x2.toFixed(1)},${i.y2.toFixed(1)}`)||[i],l=o.length>=s.length?o:s,c=o.length>=s.length,u=l.reduce((y,m)=>({x:y.x+(c?m.x2:m.x1),y:y.y+(c?m.y2:m.y1)}),{x:0,y:0});u.x/=l.length,u.y/=l.length;let d={x:i.x1,y:i.y1},h={x:i.x2,y:i.y2},p=c?{x:d.x+(u.x-d.x)*.72,y:d.y+(u.y-d.y)*.72}:{x:h.x+(u.x-h.x)*.72,y:h.y+(u.y-h.y)*.72},g={x:(d.x+h.x)/2+(p.x-(d.x+
h.x)/2)*.85,y:(d.y+h.y)/2+(p.y-(d.y+h.y)/2)*.85};n.set(i.id,[d,p,g,h])}return n}function ri(e,{view:t=null,present:n=!1}={}){return e==="map"?{run:!1,reason:"map"}:n?{run:!1,reason:"present"}:t?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function sn(e,t=["name","title","label"]){if(e.label)return e.label;for(let n of t){let a=e.properties?.[n];if(a!=null&&a!=="")return String(a)}return e.id}var Mu=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong",Rv={templates:{},edgeTemplates:{},labelTemplate:"{label}",tooltipTemplate:"{label} \xB7 {type}",filterType:"",filterProperty:"",filterValue:"",tagFilter:"",tags:{}};function Lv(e,t){return e?t==="label"||t==="name"?e.label??e.name??"":t==="type"?e.type??"":t==="id"?e.id??"":t.startsWith("properties.")?e.properties?.[t.slice(11)]??"":e.properties?.[t]??e[t]??"":""}function Du(e,t){return Mu?"":String(e||"{label}").replace(/\{([a-zA-Z0-9_.]+)\}/g,(a,r)=>{let i=Lv(t,r);return i==null?"":String(i)}).replace(/\s+/g," ").trim()}function Mv(e,t){return e?.templates?.[t]||null}function Dv(e,t){return e?.edgeTemplates?.[t]||null}function Iv(e,t,n){if(Mu||!e||!t)return!0;if(e.filterType&&t.type!==e.filterType)return!1;if(e.filterProperty){
let a=String(Lv(t,e.filterProperty)??"").toLowerCase(),r=String(e.filterValue||"").toLowerCase();if(r&&!a.includes(r))return!1}return!(e.tagFilter&&!(e.tags?.[n]||[]).includes(e.tagFilter))}function Pv(e,t,n){let a={...e||{}},r=String(n||"").trim();if(!t||!r)return a;let i=new Set(a[t]||[]);return i.add(r),a[t]=[...i],a}function Nv(e=[]){if(Mu)return[];let t=new Map;for(let n of e){let a=n?.type||"(none)";t.set(a,(t.get(a)||0)+1)}return[...t.entries()].sort((n,a)=>a[1]-n[1]||n[0].localeCompare(a[0]))}var Va=typeof process<"u"&&process.env?.LAYOUT_IMPL==="wrong";function Fv(e=[],t=[]){let n=new Set(t);return e.map(a=>({...a,selected:Va?!1:n.has(a.id)}))}function zv({linkedView:e="",designerTree:t=!1}={}){let n=e==="tree"||t;return Va?{linked:n,designer:n}:{linked:n,designer:!1}}function Ov(e,t,n=[]){let a=e.get(t)||[];return Va?{alreadyShown:!1,children:n.length?[]:a}:n.includes(t)?{alreadyShown:!0,children:[]}:{alreadyShown:!1,children:a}}function Gv(e=[],t=[]){if(Va)return[];let n=new Map(e.map(i=>[i.id,i])),a=new Map(e.map(i=>[i.id,[]]));for(let i of t){if(!n.has(i.source)||!n.has(i.target)||i.source===i.target)continue;let o=i.type||"";a.get(i.source).push({id:i.target,label:n.get(i.target).label,type:n.get(i.target).type,rel:o}),a.get(i.target).push({id:i.source,label:n.get(i.source).
label,type:n.get(i.source).type,rel:o})}for(let i of a.values())i.sort((o,s)=>o.label.localeCompare(s.label)||o.id.localeCompare(s.id)||o.rel.localeCompare(s.rel));let r=new Map;for(let i of[...e].sort((o,s)=>o.type.localeCompare(s.type)||o.label.localeCompare(s.label)||o.id.localeCompare(s.id)))r.has(i.type)||r.set(i.type,[]),r.get(i.type).push({...i,children:a.get(i.id)});return[...r.entries()].map(([i,o])=>({type:i,nodes:o}))}function Bv(e=[],t=[]){let n=new Set(t),a=r=>Va?!1:n.has(r);return e.map(r=>({...r,nodes:r.nodes.map(i=>({...i,selected:a(i.id),children:(i.children||[]).map(o=>({...o,selected:a(o.id)}))}))}))}function Iu(e){if(!e||Va)return[];let t=e.properties&&typeof e.properties=="object"?e.properties:{};return[{name:"id",value:e.id||""},{name:"type",value:e.type||""},{name:"l\
abel",value:e.label||""},...Object.entries(t).map(([n,a])=>({name:n,value:typeof a=="object"?JSON.stringify(a):String(a??"")}))]}var $v=Pe(Yo(),1),Nu=typeof process<"u"&&process.env?.MATRIX_IMPL==="wrong";function L_(e=1){let t=Number(e)>>>0||1;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Fu=["default","community","degree","type"],Pu=(e,t)=>String(e.label||e.id).localeCompare(String(t.label||t.id))||String(e.id).localeCompare(String(t.id));function zu(e=[]){return e.some(t=>t&&t.directed!==!1)}function M_(e=[],t=[]){let n=Object.fromEntries(e.map(a=>[a.id,0]));for(let a of t)!(a.source in n)||!(a.target in n)||(n[a.source]+=1,a.target!==a.source&&(n[a.target]+=1));return n}function Ou(e=[],t=[],n=1){let a=new ce({type:"undirected"});for(let r of e)a.addNode(r.id);for(let r of t)r.source===r.target||!a.hasNode(r.source)||!a.hasNode(
r.target)||a.hasEdge(r.source,r.target)||a.addEdge(r.source,r.target);return a.size?(0,$v.default)(a,{rng:L_(n)}):Object.fromEntries(e.map(r=>[r.id,0]))}function Wv(e=[],t=[],n="default",{communities:a=null,seed:r=1}={}){let i=e.map(l=>({...l}));if(Nu||!Fu.includes(n)||n==="default")return i;let o=M_(i,t);if(n==="degree")return i.sort((l,c)=>o[c.id]-o[l.id]||Pu(l,c));if(n==="type")return i.sort((l,c)=>String(l.type||"").localeCompare(String(c.type||""))||Pu(l,c));let s=a||Ou(i,t,r);return i.sort((l,c)=>{let u=s[l.id]??Number.POSITIVE_INFINITY,d=s[c.id]??Number.POSITIVE_INFINITY;return u-d||o[c.id]-o[l.id]||Pu(l,c)})}function D_(){return{links:[],directedOut:!1,directedIn:!1,undirected:!1,loop:!1}}function I_(e){return e.links.length?e.loop?"loop":e.undirected||e.directedOut&&e.directedIn?"\
both":e.directedOut?"out":e.directedIn?"in":"both":""}function Uv(e=[],t=[],{directed:n=zu(t)}={}){let a=e.map(s=>s.id),r=new Map(a.map((s,l)=>[s,l])),i=a.length,o=Array.from({length:i},()=>Array.from({length:i},D_));for(let s of t){let l=r.get(s.source),c=r.get(s.target);if(l==null||c==null)continue;let u=n&&s.directed!==!1,d={id:s.id,source:s.source,target:s.target,type:s.type||"",directed:u};if(l===c){o[l][c].links.push(d),o[l][c].loop=!0,u?o[l][c].directedOut=!0:o[l][c].undirected=!0;continue}o[l][c].links.push(d),u?o[l][c].directedOut=!0:(o[l][c].undirected=!0,o[c][l].links.push(d),o[c][l].undirected=!0)}if(n)for(let s=0;s<i;s++)for(let l=0;l<i;l++)s!==l&&o[l][s].directedOut&&(o[s][l].directedIn=!0);return{directed:n,order:a,nodes:e,index:r,cells:o,markAt(s,l){return I_(o[s][l])}}}function jv(e,t=[],n=[]){
let a=new Set(t),r=new Set(n),i=e.order.length,o=Array(i).fill(!1),s=Array(i).fill(!1),l=Array.from({length:i},()=>Array(i).fill(!1));if(Nu)return{rows:o,cols:s,cells:l};for(let c=0;c<i;c++)a.has(e.order[c])&&(o[c]=!0,s[c]=!0);for(let c=0;c<i;c++)for(let u=0;u<i;u++){let d=e.cells[c][u];if(!d.links.length)continue;let h=d.links.some(g=>r.has(g.id)),p=a.has(e.order[c])||a.has(e.order[u]);(h||p)&&(l[c][u]=!0)}return{rows:o,cols:s,cells:l}}function Hv(e,t){if(Nu||!e||!t)return{kind:"none",nodeIds:[],linkIds:[]};if(t.kind==="row"||t.kind==="column"){let n=e.order[t.kind==="row"?t.row:t.col];return n?{kind:"node",nodeIds:[n],linkIds:[]}:{kind:"none",nodeIds:[],linkIds:[]}}if(t.kind==="cell"){let n=e.cells[t.row]?.[t.col];if(!n)return{kind:"none",nodeIds:[],linkIds:[]};if(n.links.length)return{kind:"\
link",nodeIds:[],linkIds:n.links.map(o=>o.id)};let a=e.order[t.row],r=e.order[t.col];return{kind:"node",nodeIds:a===r?[a]:[a,r].filter(Boolean),linkIds:[]}}return{kind:"none",nodeIds:[],linkIds:[]}}function Gu(e){return e>0&&e<=48}var Cs=typeof process<"u"&&process.env?.ENCODING_IMPL==="wrong",Bu=.62,$u=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"];function Vv(e,t,n){return Number.isFinite(e)?n>t?(e-t)/(n-t):.5:0}function qv(e,t,n){return Cs?.2:e==null||!Number.isFinite(e)?Bu:Bu+(1-Bu)*Vv(e,t,n)}function Kv(e,t,n){return Cs||e==null||!Number.isFinite(e)?1.5:1.5+4*Vv(e,t,n)}function P_(e){return Cs?$u[0]:$u[Math.abs(Number(e)||0)%$u.length]}function N_(e){let t=[...e].sort((i,o)=>i.x-o.x||i.y-o.y);if(t.length<=2)return t;let n=(i,o,s)=>(o.x-i.x)*(s.y-i.y)-(o.y-i.y)*(s.x-i.x),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-
2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return a.pop(),r.pop(),a.concat(r)}function Wu(e=[],t={},n=8){if(Cs)return[];let a=new Map;for(let r of e){let i=t[r.id];i==null||!Number.isFinite(r.x)||!Number.isFinite(r.y)||(a.has(i)||a.set(i,[]),a.get(i).push(r))}return[...a.entries()].sort((r,i)=>r[0]-i[0]).map(([r,i])=>{let o=i.flatMap(h=>{let p=(h.w||0)/2+n,g=(h.h||0)/2+n;return[{x:h.x-p,y:h.y-g},{x:h.x+p,y:h.y-g},{x:h.x+p,y:h.y+g},{x:h.x-p,y:h.y+g}]}),s=N_(o),l=Math.min(...o.map(h=>h.x)),c=Math.min(...o.map(h=>h.y)),u=Math.max(...o.map(h=>h.x)),d=Math.max(...o.map(h=>h.y));return{id:r,label:`Community ${Number(r)+1}`,count:i.length,colour:P_(r),hull:s,x:l,y:c,w:u-l,h:d-c}})}var qa=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,Uu=e=>Number.isFinite(e)&&e>=-90&&e<=90,ju=e=>Number.isFinite(e)&&e>=-180&&e<=180,F_=["lat","latitude","y_lat"],z_=["lon","lng","long","longitude","x_lon"];function Xv(e){if(!e||typeof e!="object")return null;let t=1/0,n=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=qa(o[0]),l=qa(o[1]);ju(s)&&Uu(l)&&(t=Math.min(t,s),a=Math.max(a,s),n=Math.min(n,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=Xv(o);s&&(t=Math.min(t,s[0]),n=Math.min(n,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return t===1/0?null:[t,n,a,r]}function Hu(e){let t=e?.properties||{},n=NaN,a=NaN;for(let o of F_)if(t[o]!=null){n=qa(t[o]);
break}for(let o of z_)if(t[o]!=null){a=qa(t[o]);break}if(Uu(n)&&ju(a))return{lat:n,lon:a};let r=t.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=qa(r.coordinates[0]),s=qa(r.coordinates[1]);return Uu(s)&&ju(o)?{lat:s,lon:o}:null}let i=Xv(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}function Vu(e){let t=String(e??"").replace(/\s+/g," ").trim();return t?`Approximate location: ${t}`:""}var qM=5*1024*1024;var Zv="External layers are disabled in settings",O_="UNTRUSTED external data",Cn=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS\
 terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint",
"external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CI\
SA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*
1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"\
CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],nD=new Map(Cn.map(e=>[e.id,e]));function G_(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function B_(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function $_(e){if(typeof e!="string"||!e.trim())return null;try{let t=new URL(e.trim());return t.protocol!=="http:"&&t.protocol!=="https:"?null:t.toString()}catch{return null}}function qu(){return Object.fromEntries(Cn.map(e=>[e.id,!1]))}function Rs(e,t){return t==null?(e||[]).slice():(e||[]).filter(n=>{let a=n?.time?Date.parse(n.time):NaN;return Number.isFinite(a)?a<=t:!0})}function Yv(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;let n=Math.round(t/60);return n<60?`${n} min`:`${Math.round(n/60)} h`}function Jv({on:e=!1,enabled:t=!0,fetchedAt:n=null,ttlMs:a=0,stale:r=!1,error:i=null,now:o=Date.now()}={}){if(t===!1)return"disabled";if(!e)return"off";let s=typeof n=="number"?n:n?Date.parse(n):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return r||i||l>2*a?`stale ${Yv(l)}`:`fresh ${Yv(l)}`}function W_(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:$_(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.
geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?Vu(e.matchedPlace):"",label:O_,actions:[],trust:"UNTRUSTED",origin:"external"}}function Qv(e,t){return{card:W_(e),selection:t,actions:[]}}function eb(e,{toggled:t={},timeCut:n=null}={}){let a=[];for(let r of Cn){if(!(r.geometry==="none"||r.placeMatch===!0)||!t[r.id])continue;let o=Rs(e?.[r.id]?.items||[],n).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=Vu(s.matchedPlace)),l});a.push({id:r.id,label:r.label,items:o})}return{
sections:a,readOnly:!0,actions:[]}}function U_(e={}){return G_()||B_()?Cn.map(t=>t.id):Cn.filter(t=>e?.[t.id]===!0).map(t=>t.id)}async function tb({fetchImpl:e,toggled:t}={}){let n=U_(t);if(!n.length)return{fetched:!1,ids:n};let a=e||globalThis.fetch;for(let r of n)try{typeof a=="function"&&await a(`/api/explore/osint/${r}`,{method:"GET"})}catch{}return{fetched:!0,ids:n}}var j_={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var H_="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Ku(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var Rn=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"st\
reamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"\
map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...Cn.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,
marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"\
U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Xu=new Map(Rn.map(e=>[e.id,e]));function V_(e,{streamGeo:t=!1,portsLoaded:n=!1}={}){return e.requires==="streamGeo"?!!t:e.requires==="portsDataset"?!!n:!0}function q_(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function K_(e){return[e.label,...e.keywords||[],e.source||"",j_[e.group]||""].join(" ").toLowerCase()}function X_(e){let t=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&t.push(`Attribution: ${e.attribution}`),`${t.map(n=>n.replace(/\.+$/,"")).join(". ")}.`}function rb(e){return{title:X_(e),search:K_(e),external:e.origin==="external",controlType:q_(e)}}function Yu(e,t){if(e?.origin==="external"&&e.kind==="toggle")return t?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!t?.[e.stateKey];case"choice":return e.id==="sg.grid"?(t?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function ib(e,t,n={}){return Rn.filter(a=>a.group===e&&V_(a,n)&&Yu(a,t)).length}function ob(e,t={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?t.live?"live":null:
e.origin!=="external"?null:Jv({on:t.on===!0,enabled:t.enabled!==!1,fetchedAt:t.fetchedAt??null,ttlMs:t.ttlMs??e.refreshMs??0,stale:!!t.stale,error:t.error||null,now:t.now??Date.now()})}function Zu({entry:e,on:t,count:n,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!t||n==null||!Number.isFinite(Number(n))?null:a?`${n} truncated`:String(n)}function sb(e,t){return!e||!t?null:e.id==="sg.points"?t.points:e.id==="sg.links"?t.links:e.id==="sg.grid"?t.grid?.kind&&t.grid.kind!=="none"?t.cells:null:e.id==="sg.heat"?t.heatCells??null:e.id==="sg.cluster"?t.clusters??null:null}function Y_(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:qu()}}function Ls(e,t){e.push(`map.layers: unknown layer ${t}`)}function nb(e,t=[]){if(e==null)return null;let n=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!n)return t.push("map.layers ignored"),null;let a=[];for(let r of n){if(typeof r!="string"){Ls(t,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),c=Xu.get(s);if(!c||c.kind==="note"||c.kind==="action"){Ls(t,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){Ls(t,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):Ls(t,s)}return a}function ab(e,t){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=qu(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let n of t){let a=n.indexOf("="),r=a===-1?n:
n.slice(0,a),i=a===-1?null:n.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,r)&&(e.osint[r]=!0)}return e}function lb(e){let t=[];e.points&&t.push("sg.points"),e.links&&t.push("sg.links"),e.cluster&&t.push("sg.cluster"),e.heat&&t.push("sg.heat"),e.ports&&t.push("ref.ports");for(let n of Cn)e.osint?.[n.id]&&t.push(n.id);return t.push(`sg.grid=${e.grid?.kind||"none"}`),t.push(`ref.basemap=${e.basemap||"auto"}`),t.join(",")}function cb(e,t={}){let n={mode:t.mode||"graph",camera:t.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.
links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:lb(e).split(",").filter(Boolean)};return Ku()||(n.projection=e.projection==="globe"?"globe":"flat"),n}function Ju(e){let t=e?.get?e.get("layers"):e?.layers,n=e?.get?e.get("proj"):e?.proj;return{hasLayers:t!=null,layers:t==null?void 0:String(t),proj:n==null||n===""?void 0:String(n)}}function Qu({saved:e=null,url:t={},webgl:n=!0,warnings:a=[]}={}){let r=Y_(),i="flat";if(e&&typeof e=="object"){let o=nb(e.layers,a);if(o&&ab(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,
l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(t.hasLayers){let o=r.grid.resolution,s=nb(t.layers,a)||[];ab(r,s),r.grid={...r.grid,resolution:o}}return t.proj!=null&&t.proj!==""&&(t.proj==="flat"||t.proj==="globe"?i=t.proj:a.push(`proj ${t.proj} ignored`)),i==="globe"&&n===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),Ku()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function ub(e,t){let n=new URL(e,"http://127.0.0.1");return n.searchParams.set("layers",lb(t)),Ku()?n.searchParams.delete("proj"):n.
searchParams.set("proj",t.projection==="globe"?"globe":"flat"),n}function db({webgl:e,projection:t="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:H_,pressed:!1};let n=t==="globe";return{disabled:!1,projection:n?"globe":"flat",title:n?"Globe projection is on":"Show the map on a globe",pressed:n}}function hb(e=globalThis.document){try{let t=e?.createElement?.("canvas");return t?.getContext?!!(t.getContext("webgl2")||t.getContext("webgl")||t.getContext("experimental-webgl")):!1}catch{return!1}}var Z_=[];async function fb({fetchImpl:e,toggled:t}={}){let n=await tb({fetchImpl:e,toggled:t});if(n.fetched)for(let a of n.ids)Z_.push(`/api/explore/osint/${a}`);return n}var ed=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),J_="Article",td=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),Q_="MENTIONS",oD=Object.freeze([...ed,J_]),sD=Object.freeze([...td,Q_]),ii=10;var lD=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),cD=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var uD=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var eA=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,oi="__custom__";function li(e){return!e||e.kind==="embed"?!0:eA.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ue(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function gb(e){let t=e?.activeName||e?.defaults?.chat,n=e?.view?.groups||[];for(let a of n){let r=(a.models||[]).find(i=>i.name===t);if(r)return r}return(e?.models||[]).find(a=>a.name===t)||e?.view?.active||null}function pb(e,t){let n=t?.view?.groups||[],a=t?.activeName||t?.defaults?.chat||"",r=ue("option","Choose a model");r.value="",e.append(r);for(let i of n){let o=document.createElement("optgroup");o.label=i.label||i.id;for(let s of i.models||[]){if(li(s))continue;let l=ue("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function mb(e){let t=e?.locality==="remote";return ue("span",t?"Remote":"Local",`mo\
del-pill ${t?"remote":"local"}`)}function yb(e,t){let n=ue("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>t.onExport?.(a.checked===!0),n.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),n}function Ms(e,t,n={}){e.replaceChildren();let a=ue("div",null,"model-strip");a.append(ue("span","Model","muted"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),pb(r,t),r.onchange=()=>n.onSelect?.(r.value);let i=gb(t),o=ue("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>n.onOpen?.(),a.append(r,mb(i),o),e.append(a),i?.locality==="remote"&&
(e.append(ue("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(yb(t,n)))}function tA(e,t,n){let a=e.value;e.replaceChildren();let r=[];for(let i of t||[]){if(i.tier!==n)continue;let o=ue("option",i.label);o.value=i.id,e.append(o),r.push(i.id)}e.value=r.includes(a)?a:r[0]||""}function si(e,t){e.hidden=t!==!0,e.disabled=t!==!0}function nA(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function aA(e,t){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let n=t||e.keyRef||"";return e.keyEnv&&n===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment o\
r the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function nd(e,t,n={}){e.replaceChildren();let a=gb(t);e.append(ue("p","Choose your own LLM","muted"));let r=ue("div",null,"model-row");r.append(ue("span","Model"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),pb(i,t),i.onchange=()=>n.onSelect?.(i.value);let o=ue("button","Settings");o.type="button",o.setAttribute("aria-expanded",t?.settingsOpen?"true":"false"),o.onclick=()=>n.onToggleSettings?.(),r.append(i,mb(a),o),e.append(r),a&&e.append(ue("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ue("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(yb(t,n)));
let s=t?.ollamaLocal;s&&!s.reachable&&e.append(ue("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ue("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(C=>!C.saved&&!li(C));if(l.length){e.append(ue("p","Installed on this computer","model-group"));for(let C of l){let I=ue("div",null,"model-installed");I.append(ue("span",C.label||`Ollama / ${C.name}`));let A=ue("button","Use installed model");A.type="button",A.onclick=()=>n.onUseInstalled?.(C.name),I.append(document.createTextNode(" "),A),e.append(I)}}let c=ue("div",null,"model-settings");c.hidden=!t?.settingsOpen,c.append(ue("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria\
-label","Backup models");let d=t?.backupPolicy||"ask-first";for(let C of t?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let I=ue("option",C.label);I.value=C.id,C.id===d&&(I.selected=!0),u.append(I)}u.onchange=()=>n.onBackup?.(u.value),c.append(u),c.append(ue("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let h=Array.isArray(t?.backupModels)?t.backupModels:[],p=document.createElement("select");p.multiple=!0,p.size=4,p.setAttribute("aria-label","Backup model list");for(let C of t?.models||[]){if(li(C)||C.kind&&C.kind!=="chat")continue;let I=ue("option",`${C.label||C.name} \xB7 ${C.locality==="remote"?
"Remote":"Local"}`);I.value=C.name,I.selected=h.includes(C.name),p.append(I)}p.onchange=()=>n.onBackupModels?.([...p.selectedOptions].map(C=>C.value)),c.append(p),c.append(ue("p","Connect model","model-group"));let g=document.createElement("select");g.setAttribute("aria-label","Model tier");for(let[C,I]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let A=ue("option",I);A.value=C,g.append(A)}let y=document.createElement("select");y.setAttribute("aria-label","Provider");let m=document.createElement("select");m.setAttribute("aria-label","Model choice");let v=document.createElement("input");v.type="text",v.placeholder="model id",v.setAttribute("aria-label","Model id");let b=document.createElement("input");b.type="text",b.placeholder="ht\
tp://127.0.0.1:\u2026",b.setAttribute("aria-label","Base URL");let x=document.createElement("input");x.type="text",x.placeholder="env:VAR_NAME",x.setAttribute("aria-label","keyRef"),x.autocomplete="off";let k=ue("p","","muted"),S="",w=C=>{if(m.replaceChildren(),nA(C)){si(m,!1),si(v,!0),v.value="",v.placeholder=C?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let M of C.models){if(li(M))continue;let L=ue("option",M.label||M.id);L.value=M.id,m.append(L)}let I=ue("option","Custom model id\u2026");I.value=oi,m.append(I);let A=C.models.find(M=>!li(M));m.value=A?.id||oi,si(m,!0),si(v,m.value===oi),v.value=""},E=()=>{tA(y,t?.presets,g.value);let C=(t?.presets||[]).find(M=>M.id===y.value)||null,I=(C?.id||"")!==S;S=C?.id||"",b.hidden=!C?.customURL,C?.baseURL&&C.customURL&&(b.placeholder=
C.baseURL),C?.keyRef&&!x.value&&(x.value=C.keyRef),I&&w(C);let A=aA(C,x.value.trim());k.textContent=A.text,k.className=A.className};g.onchange=()=>{x.value="",E()},y.onchange=()=>{x.value="",E()},m.onchange=()=>{let C=m.value===oi;si(v,C),C&&(v.value="",v.placeholder="model id")},x.oninput=()=>E(),E();let _=ue("button","Save connection");_.type="button",_.onclick=()=>{let C=(t?.presets||[]).find(M=>M.id===y.value),I=!m.disabled&&m.value===oi,A=m.disabled||m.hidden||I;n.onConnect?.({preset:y.value,model:A?v.value.trim():m.value,baseURL:C?.customURL?b.value.trim():void 0,keyRef:x.value.trim(),tier:g.value})},c.append(g,y,m,v,b,x,k,_);let T=ue("button","Test");T.type="button",T.onclick=()=>n.onTest?.(a?.name),c.append(document.createTextNode(" "),T),e.append(c)}function de(e,t,n){let a=document.createElement(e);return n&&(a.className=n),t!=null&&(a.textContent=t),a}function rA(e,t){return`${e}	${t}`}function rd(e){return[...e].slice(0,ii).map(t=>{let[n,a]=t.split("	");return{layerId:n,itemId:a}})}function vb(e,{sections:t,picked:n,onToggle:a,onOpen:r,onExtract:i,model:o}){e.replaceChildren();let s=de("div",null,"osint-extract-bar"),l=n.size,c=de("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>ii,c.onclick=()=>i(rd(n)),s.append(c),o){let u=de("div",null,"osint-model-slot");Ms(u,o.state,o.handlers),s.append(u)}l>ii&&s.append(de("span",`Select at most ${ii}`,"muted")),e.append(s);for(let u of t){e.append(de("p",u.label));let d=document.createElement("ul"),h=u.items.slice(0,200);for(let p of h){
let g=document.createElement("li"),y=rA(u.id,p.itemId),m=document.createElement("input");m.type="checkbox",m.checked=n.has(y),m.setAttribute("aria-label",`Select ${p.title||p.itemId}`),m.onchange=()=>a(y,m.checked),g.append(m,document.createTextNode(" "));let v=de("button",p.title||p.itemId,"osint-title");if(v.type="button",v.onclick=()=>r(p.full||p),g.append(v),p.locationLabel&&g.append(document.createTextNode(" "),de("span",p.locationLabel,"osint-approximate")),p.link){let b=document.createElement("a");b.href=p.link,b.target="_blank",b.rel="noreferrer noopener",b.textContent=p.link,g.append(document.createTextNode(" "),b)}d.append(g)}u.items.length>h.length&&d.append(de("li",`Showing ${h.length} of ${u.items.length}`)),e.append(d)}}function ad(e,t,n){let a=de("label",null,"osint-field");
a.append(de("span",e));let r=document.createElement("input");return r.type="text",r.value=t||"",r.oninput=()=>n(r.value),a.append(r),a}function iA(e,t,n){let a=de("label",null,"osint-field");a.append(de("span","Type"));let r=document.createElement("select"),i=e==="entity"?ed:td;for(let o of i){let s=de("option",o);s.value=o,o===t&&(s.selected=!0),r.append(s)}if(t&&!i.includes(t)){let o=de("option",t);o.value=t,o.selected=!0,r.append(o)}return r.onchange=()=>n(r.value),a.append(r),a}function oA(e,t){let n=de("article",null,"osint-extract-row");n.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(n.append(de("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.
itemId||""}`,"muted")),n.append(iA(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(n.append(ad("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){n.append(de("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(de("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=de("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},n.append(l)}}else n.append(ad("From",e.from,l=>{a.from=l})),n.append(ad("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&n.append(de("p","Cross-article link","muted"));let r=de("p",null,"osint-evidence");r.append(de("span","Evidence: "),document.createTextNode(e.evidence?.
quote||"")),n.append(r),e.url&&n.append(de("p",e.url,"muted"));let i=de("div",null,"row"),o=de("button","Reject");o.type="button",o.onclick=()=>t({decision:"reject",id:e.id});let s=de("button","Accept");return s.type="button",s.onclick=()=>t({decision:"accept",id:e.id,patch:a}),i.append(o,s),n.append(i),n}function bb(e,t,n){e.replaceChildren();let a=t?.pending||[];if(e.append(de("h3","Article extraction")),e.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(de("p","No staged candidates.","muted"));return}let r=a.filter(c=>c.kind==="entity"),i=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(de("h4",c));for(let d of u)e.append(oA(d,n))}};s("Entities",r),s("Relationships",i),s("Cross-article relationsh\
ips",o);let l=de("button","Accept all staged");l.type="button",l.onclick=()=>n({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var sA=new Set(["high","critical","warn","error"]),xb=[],Sb=null;function id(e){xb=(Array.isArray(e)?e:[]).map(t=>({cell:t?.cell,distinctTypes:t?.distinctTypes,severity:t?.priority||t?.severity,layers:Array.isArray(t?.layerIds)?t.layerIds:t?.layers,includesExternalData:t?.includesExternalData===!0,externalLabel:t?.externalLabel||null,trust:t?.trust||null})).filter(t=>typeof t.cell=="string"&&t.cell),clearTimeout(Sb),Sb=setTimeout(()=>{fetch("/api/alerts/ingest",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cells:xb})}).catch(()=>{})},1e3)}function Ie(e,t,n){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function lA(e){let t=sA.has(e)?e:"";return Ie("span",`alert-pill${t?` ${t}`:""}`,e||"alert")}function kb({$:e,toast:t,
ensureMap:n,setMapMode:a,mapView:r,send:i}){let o=e("#alerts-badge"),s=e("#alerts-drawer");if(!o||!s||!i)return;let l=e("#alerts-count"),c=e("#alerts-list"),u=e("#alert-rules"),d=e("#alerts-rule-note"),h=e("#alerts-health-summary"),p=e("#alert-rule-form"),g=[],y=[],m="Flow health has not been reported yet.",v=A=>String(A||"").split(",").map(M=>M.trim()).filter(Boolean);function b(A){if(!h)return;let M=g.filter(P=>P.type==="flow-health"&&!P.acked),L=M.slice(0,3).map(P=>`${P.severity||"alert"} ${P.check||P.condition||""}`.trim());h.textContent=`${m} ${M.length} unread flow-health alert${M.length===1?"":"s"}${L.length?`: ${L.join(", ")}`:""}.${A?` ${A}`:""}`}function x(){let A=g.filter(M=>!M.acked).length;l&&(l.textContent=String(A)),o.setAttribute("aria-label",`${A} unread alerts`)}function k(){
if(x(),b(),!!c){if(c.replaceChildren(),!g.length){c.append(Ie("p","muted small","No alerts yet."));return}for(let A of g){let M=Ie("article","alert-row"),L=Ie("p","alert-actions");L.append(lA(A.severity)),L.append(Ie("strong","",A.ruleName||"Alert")),A.acked&&L.append(Ie("span","muted small","Acknowledged")),M.append(L),A.type==="h3-convergence"?(M.append(Ie("p","",`H3 ${A.cell||""}`)),A.externalLabel&&M.append(Ie("p","alert-untrusted",A.externalLabel)),A.trust&&M.append(Ie("p","alert-untrusted",A.trust))):(M.append(Ie("p","",[A.flowName||"flow",A.check||A.condition,A.transition].filter(Boolean).join(" \xB7 "))),A.detail&&M.append(Ie("p","muted small",A.detail)));let P=Ie("p","alert-actions");if(A.type==="h3-convergence"&&A.lat!=null&&A.lon!=null){let B=Ie("button","","Show on map");B.type=
"button",B.onclick=()=>w(A),P.append(B)}if(!A.acked&&A.id){let B=Ie("button","","Acknowledge");B.type="button",B.onclick=()=>_(A.id),P.append(B)}M.append(P),c.append(M)}}}function S(){if(u){if(u.replaceChildren(),!y.length){u.append(Ie("p","muted small","No alert rules yet. The scheduler stays off until one is created."));return}for(let A of y){let M=Ie("article","alert-row");M.append(Ie("p","",`${A.name} \xB7 ${A.type} \xB7 ${A.enabled===!1?"off":"on"}`)),A.webhookUrl&&M.append(Ie("p","muted small",A.webhookUrl));let L=Ie("p","alert-actions"),P=Ie("button","",A.enabled===!1?"Enable":"Disable");P.type="button",P.onclick=()=>T(A);let B=Ie("button","","Delete");B.type="button",B.onclick=()=>C(A.id),L.append(P,B),M.append(L),u.append(M)}}}async function w(A){try{await a("map"),await n(),r()?.
setCamera({center:[Number(A.lon),Number(A.lat)],zoom:5},!0),t(A.cell?`Showing ${A.cell}`:"Showing alert")}catch(M){t(M.message)}}async function E(){try{let A=await i("/api/alerts","GET");g=Array.isArray(A?.alerts)?A.alerts:[]}catch(A){g=[],b(A.message)}try{let A=await i("/api/alerts/rules","GET");y=Array.isArray(A?.rules)?A.rules:[],d&&(d.textContent=""),p&&(p.hidden=!1)}catch(A){y=[],d&&(d.textContent=A.message||"Alert rules are not available."),p&&(p.hidden=!0)}k(),S()}async function _(A){try{await i(`/api/alerts/${encodeURIComponent(A)}/ack`,"POST",{}),await E()}catch(M){t(M.message)}}async function T(A){try{await i(`/api/alerts/rules/${encodeURIComponent(A.id)}`,"POST",{enabled:A.enabled===!1}),await E()}catch(M){t(M.message)}}async function C(A){try{await i(`/api/alerts/rules/${encodeURIComponent(
A)}`,"DELETE"),await E()}catch(M){t(M.message)}}o.onclick=()=>{s.showModal?.(),E()},e("#alerts-close")?.addEventListener("click",()=>s.close?.()),p?.addEventListener("submit",async A=>{A.preventDefault();let M=e("#alert-type")?.value||"h3-convergence",L=e("#alert-bbox")?.value||"",P=L.trim()?L.split(",").map(F=>Number(F.trim())):null,B={name:e("#alert-name")?.value||"",type:M,cooldownSeconds:Number(e("#alert-cooldown")?.value||300),webhookUrl:e("#alert-webhook")?.value||""};M==="h3-convergence"?(B.minSeverity=e("#alert-severity")?.value||"high",B.minDistinctTypes=Number(e("#alert-types")?.value||3),B.layers=v(e("#alert-layers")?.value),P&&(B.bbox=P)):(B.flowName=e("#alert-flow")?.value||"",B.on=[...p.querySelectorAll('input[name="alert-on"]:checked')].map(F=>F.value));try{await i("/api/ale\
rts/rules","POST",B),p.reset(),t("Alert rule saved"),await E()}catch(F){t(F.message)}});let I=new EventSource("/api/events");I.addEventListener("alert",()=>{E()}),I.addEventListener("state",A=>{try{let M=JSON.parse(A.data),L=M?.health?.status||"unknown";m=`Flow ${M?.name||"current"} health ${L}.`,Array.isArray(M?.alerts?.recent)&&(g=M.alerts.recent),k()}catch{}}),E()}var Os={};xx(Os,{CATEGORICAL:()=>Ka,SHORTCUTS:()=>Lb,applySelection:()=>Ya,bulk:()=>Le,clearEncodings:()=>pd,closeMenu:()=>Ns,collapseBy:()=>Is,detailsExtra:()=>bd,edgeMenu:()=>Sd,encodeEdge:()=>yd,encodeNode:()=>md,expandStream:()=>ut,findPaths:()=>aa,installCoreLoop:()=>gd,isolatePaths:()=>Xa,mapTo:()=>Ps,nodeMenu:()=>xd,nodesInPolygon:()=>Pb,onVisibilityChanged:()=>vd,pointInPolygon:()=>Ib,rampColor:()=>fd,refreshPathControls:()=>zs,renderEncLegend:()=>ra,runAlgo:()=>Mt,scopePayload:()=>dd,setTool:()=>Ln,showPath:()=>ci,stageMenu:()=>kd,stepPath:()=>ud,updateBulkbar:()=>Za,updateScopeBadge:()=>ui});var $=null,V=e=>document.querySelector(e),he=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),We=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Ka=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],Cb="#7d8590",Rb="#4a505c",Ds=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function fd(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let t=e*(Ds.length-1),n=Math.min(Ds.length-2,Math.floor(t)),a=t-n,r=Ds[n].map((i,o)=>Math.round(i+(Ds[n+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var Lb=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selecti\
on"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],na=()=>window.__explore?.scale;function gd(e){$=e;let{S:t}=$;t.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,
paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},t.manualHidden=t.manualHidden||new Set,t.enc={size:null,color:null,edge:null,opacity:null,border:null},t.communityGroups=t.communityGroups!==!1,pA(),mA(),fA(),gA()}var Mb=[],od=!1;function wb(){od=!1;let e=Mb.splice(0);e.length&&$.addItems(e)}async function ut(e,{hops:t=1,linkTypes:n=null,direction:a="both",maxNodes:r=Number(V("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=$;if(!e.length)return null;for(let y of e)for(let m of[...l.collapsed.keys()])(m===y||m.startsWith(y+"|")&&(!n||n.some(v=>m===`${y}|${v}`)))&&l.collapsed.delete(m);if($.applyVisibility(),t>=2&&!s&&na()&&!await na().confirmCost({op:"neighborhood",seeds:e,hops:t,maxNodes:r},`Expanding ${e.
length===1?e[0]:e.length+" nodes"} by ${t} hops`))return null;let u=null;na()&&$.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:t,maxNodes:r}).then(y=>{u=y.estNodes}).catch(()=>{});let d=()=>na()?.progress("expand",u?Math.min(.99,g.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${g.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),h=performance.now(),p=c.order<=5e3?c.nodes():e.filter(y=>c.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let g={seeds:e.length,hops:t,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:t,linkTypes:n,direction:a,maxNodes:r,chunkSize:i,
exclude:p,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let m=new TextDecoder,v="",b=c.order;for await(let x of y.body){v+=m.decode(x,{stream:!0});let k;for(;(k=v.indexOf(`
`))>=0;){let S=v.slice(0,k);if(v=v.slice(k+1),!S.trim())continue;let w=JSON.parse(S);if(w.type==="chunk")g.chunks++,g.nodes+=w.nodes.length,g.links+=w.links.length,d(),g.firstChunkMs==null&&(g.firstChunkMs=performance.now()-h),Mb.push(...w.nodes,...w.links),od||(od=!0,requestAnimationFrame(wb)),Tb(g);else if(w.type==="end")g.truncated=w.stats.truncated,g.server=w.stats;else if(w.type==="error")throw new Error(w.error)}}return wb(),g.ms=performance.now()-h,g.newNodes=c.order-b,l.core.last=g,Tb(g),s||$.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${t} hop${t>1?"s":""}${n?` over ${n.join(", ")}`:""}: ${g.newNodes} new nodes in ${g.chunks} chunks${g.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),g}catch(y){return $.toast("Expand failed: "+y.message),null}finally{--l.core.
streaming===0&&delete document.body.dataset.streaming,ui(),na()?.progress("expand",!1)}}function Tb(e){$.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function ui(){let{S:e,graph:t}=$,n=V("#scope-badge");if(!n)return;let a=e.core.config?.counts?.nodes;n.hidden=e.core.scope!=="focus",n.textContent=e.core.scope==="focus"?`focus: ${t.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function Is(e,t=null){let{S:n,graph:a}=$,r=$.renderer();n.undo.push({kind:"collapse",collapsed:new Map([...n.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,c,u)=>{
if(t&&l.item.type!==t)return;let d=c===i?u:c;d!==i&&!n.pinned.has(d)&&!n.selected.has(d)&&!e.includes(d)&&!r.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,h,p)=>{if(c)return;let g=h===l?p:h;if(g===i){t&&d.item.type!==t&&(c=!0);return}g===l||o.has(g)||r.getNodeState(g).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}n.collapsed.set(t?`${i}|${t}`:i,o)}$.applyVisibility()}function sd(e){return e?[...e.selectedOptions].map(t=>t.value):[]}function ld(e){let t=String(e||"").split(/[,\n]+/).map(a=>a.trim()).filter(Boolean),n=[];for(let a of t){if($.graph.hasNode(a)){n.push(a);continue}let r=null;$.graph.forEachNode((i,o)=>{!r&&(i===a||o.item?.label===a||$.label(i)===a)&&(r=i)}),n.push(r||a)}return[...new Set(n)]}function Eb(e){if(!e)return;
let t=[...$.S.selected].filter(a=>$.graph.hasNode(a)),n=ld(e.value);e.value=[...new Set([...n,...t])].join(", ")}function zs(){let e=new Set,t=new Set;$.graph.forEachEdge((a,r)=>{r.item?.type&&e.add(r.item.type);for(let[i,o]of Object.entries(r.item?.properties||{}))typeof o=="number"&&Number.isFinite(o)&&t.add(i)});for(let a of["#paths-allow","#paths-block"]){let r=V(a);if(!r)continue;let i=sd(r),o=[...e].sort().join("");r.dataset.types!==o&&(r.dataset.types=o,r.innerHTML=[...e].sort().map(s=>`<option ${i.includes(s)?"selected":""}>${he(s)}</option>`).join(""))}let n=V("#paths-weight-list");n&&(n.innerHTML=[...t].sort().map(a=>`<option value="${he(a)}">`).join(""))}function cA({maxHops:e,mode:t,directed:n,maxPaths:a}={}){zs();let r=sd(V("#paths-allow")),i=sd(V("#paths-block")),o=(V("#path\
s-weight")?.value||"").trim();return{maxHops:e??(Number(V("#paths-hops")?.value)||4),mode:t??(V("#paths-mode")?.value||"all"),directed:n??!!V("#path-directed")?.checked,maxPaths:a??50,k:Number(V("#paths-k")?.value)||5,weightProperty:o||void 0,linkTypes:r.length?r:void 0,blockedLinkTypes:i.length?i:void 0,mustPass:ld(V("#paths-must")?.value),avoid:ld(V("#paths-avoid")?.value)}}async function aa(e,t,n={}){let{S:a}=$;if(!e||!t){let c=[...a.selected];if(c.length!==2)return $.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,t]=c}let r=cA(n);if(r.mode==="temporal"){let c=_s($,e,t,r);if(a.core.paths=c.found?{...c,from:e,to:t,idx:-1}:null,!c.found)return a.pathIds=null,cd(),$.applyHighlight(),$.toast(c.message||"No time-respecting path"),c;ci(-1);let u=c.shortest?.hops;
return $.toast(`Time-respecting path (${u} hop${u===1?"":"s"})`),V("#paths-isolate")?.checked&&Xa(!0),c}let i=await $.api(`/api/explore/session/${a.sessionId}/paths`,{fromId:e,toId:t,...r});if(a.core.paths=i.found?{...i,from:e,to:t,idx:-1}:null,!i.found)return a.pathIds=null,cd(),$.applyHighlight(),$.toast(i.message||"No path"),i;$.addItems(i.items),ci(-1);let o=i.shortest?.cost,s=i.shortest?.hops,l=i.weightProperty&&o!=null?`, cost ${We(o)}`:"";return $.toast(`${i.paths.length} path${i.paths.length>1?"s":""} (shortest ${s} hop${s>1?"s":""}${l})${i.truncated?`, capped at ${r.mode==="kshortest"?r.k:r.maxPaths}`:""}`),V("#paths-isolate")?.checked&&Xa(!0),i}function ci(e){let{S:t}=$,n=t.core.paths;if(!n)return;n.idx=e;let a=e<0?n.paths:[n.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(
a.flatMap(o=>o.linkIds))];t.pathIds={nodeIds:r,linkIds:i},t.selected.clear(),t.core.isolate&&Xa(!0),$.applyHighlight(),cd()}function Xa(e){let{S:t}=$,n=t.core.paths;if(e&&n){let a=n.idx<0?n.paths:[n.paths[n.idx]];t.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),t.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else t.core.isolate=null,t.core.isolateLinks=null;V("#paths-isolate")&&(V("#paths-isolate").checked=!!t.core.isolate),$.applyVisibility()}function cd(){let e=V("#paths-list");if(!e)return;let t=$.S.core.paths;if(!t){e.innerHTML="";return}let n=a=>he($.graph.hasNode(a)?$.label(a):a);e.innerHTML=`<div class="path-item ${t.idx<0?"on":""}" data-i="-1">All ${t.paths.length} path${t.paths.length>1?"s":""}${t.truncated?" (capped)":""}</div>`+t.paths.slice(0,50).map((a,r)=>{let i=(a.hopTimes||
[]).map(o=>o.time==null?"\u2014":new Date(o.time).toLocaleString()).join(" \xB7 ");return`<div class="path-item ${t.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b>${a.cost!=null&&a.cost!==a.hops?` \xB7 ${We(a.cost)}`:""} ${a.nodeIds.map(n).join(" \u2192 ")}${i?`<div class="muted">Hop times: ${he(i)}</div>`:""}</div>`}).join("")}function ud(e){let t=$.S.core.paths;if(!t?.paths?.length)return;let n=t.paths.length,a=t.idx<0?e>0?-1:0:t.idx;ci(((a+e)%n+n)%n)}var uA={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]],eigenvector:[["directed",!1]],closeness:[["directed",!1]],clustering:[["directed",!1]]};function _b(){
let e=V("#algo").value,t=uA[e]||[];if(V("#algo-params").innerHTML=t.map(([n,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${n}" ${a?"checked":""}> ${n}</label>`:`<label class="small">${n} <input data-p="${n}" value="${he(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let n=[...$.S.selected],a=V('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&n[0]&&(a.value=n[0]);let r=V('#algo-params [data-p="target"]');r&&n[1]&&(r.value=n[1])}}function dA(){let e={};for(let t of document.querySelectorAll("#algo-params [data-p]")){let n=t.dataset.p;t.type==="checkbox"?e[n]=t.checked:t.value!==""&&(e[n]=/^-?\d+(\.\d+)?$/.test(t.value)?Number(t.value):t.value)}return e}function dd(e){let{S:t,graph:n}=$,a=$.renderer();return e==="f\
ilter"?{kind:"filter",hiddenTypes:[...t.hiddenTypes],hiddenLinkTypes:[...t.hiddenEdgeTypes],where:t.where}:e==="visible"?{kind:"ids",ids:n.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...t.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...t.selected],hiddenLinkTypes:[...t.hiddenEdgeTypes]}:{kind:"all"}}async function Mt(e=V("#algo").value,{params:t=dA(),scopeKind:n=V("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=$;if(e==="temporal_closeness"){let o=As($);if(!o)return null;$.scheduleLabelPlan?.();for(let s of a||[])Ps(s,o);return o}if(r&&na()&&!await na().confirmCost({op:"algo",algo:e,params:t,scope:dd(n)},e))return null;i.core.pending++,document.body.dataset.algoBusy="1";try{let o=dd(n),s=performance.now(),l=await $.api("/api/explore/algo/run",{algo:e,params:t,
scope:o});l.clientMs=performance.now()-s,l.scopeKind=n,l.request={algo:e,params:t,scopeKind:n},i.core.result=l,i.core.runs++,(e==="louvain"||e==="leiden")&&(i.communityResult=l,ra(),$.renderCommunityList?.()),hA(l),$.scheduleLabelPlan?.();for(let c of a||[])Ps(c,l);return l}catch(o){return $.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function hA(e){let t=V("#algo-result");if(!t)return;let n=`<p class="small"><b>${he(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${he(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modulari\
ty ${e.modularity.toFixed(4)}</p>`:e.average!=null?`<p class="small">average clustering ${We(e.average)} \xB7 transitivity ${We(e.transitivity)} \xB7 density ${We(e.density)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${he(i.id)}"><span>${he($.graph.hasNode(i.id)?$.label(i.id):i.id)}</span><span class="muted">${We(i.value)}</span></div>`).join("");t.innerHTML=n+a+r}function Ps(e,t=$.S.core.result){let{S:n}=$;if(!t)return $.toast("Run an algorithm first");if(t.level==="link"&&e!=="edge")return $.toast("This result is per link: map it to edge width");if((e==="opacity"||e==="border")&&t.kind!=="numeric")
return $.toast("Opacity and border weight are for numeric results");let a=new Map(Object.entries(t.values)),r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:t.algo,runId:t.runId,kind:t.kind,level:t.level,values:a,min:r,max:i,request:t.request,count:t.count};if(t.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}n.enc[e]=o,n.core.sig[e]=Db(t.request.scopeKind),e==="edge"?$.graph.forEachEdge($.restyleEdge):$.graph.forEachNode($.restyleNode),$.renderer()?.refresh(),ra(),$.scheduleLabelPlan?.(),document.body.dataset.enc=Object.entries(n.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function pd(){let{S:e}=$;e.enc={size:null,color:null,edge:null,opacity:null,border:null},e.communityResult=
null,$.restyleAll(),ra(),$.scheduleLabelPlan?.(),delete document.body.dataset.enc}var hd=(e,t)=>e.max>e.min?(t-e.min)/(e.max-e.min):.5;function md(e){let{S:t,graph:n}=$;if(!t.enc||!t.enc.size&&!t.enc.color&&!t.enc.opacity&&!t.enc.border)return;let a=n.getNodeAttributes(e),r={};if(t.enc.size){let i=t.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(hd(i,o)),r.encSize=o??null}if(t.enc.color){let i=t.enc.color,o=i.values.get(e),s=o==null?Rb:i.kind==="categorical"?o<Ka.length?Ka[o]:Cb:fd(hd(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}if(t.enc.opacity){let i=t.enc.opacity,o=i.values.get(e);r.encOpacity=qv(o,i.min,i.max)}if(t.enc.border){let i=t.enc.border,o=i.values.get(e);r.encBorder=Kv(o,i.min,i.max)}n.mergeNodeAttributes(
e,r)}function yd(e){let{S:t,graph:n}=$,a=t.enc?.edge;if(!a)return;let r;if(a.level==="link")r=a.values.get(e);else{let[i,o]=n.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}n.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:hd(a,r)),encWeight:r??null})}function ra(){let{S:e}=$,t=V("#enc-legend");if(!t)return;let n=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,Ka.length),o=r.slice(Ka.length).reduce((s,l)=>s+l[1],0);n.push(`<div class="enc-h">Colour = ${he(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Ka[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+
(o?`<div class="enc-row"><span class="sw" style="background:${Cb}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else n.push(`<div class="enc-h">Colour = ${he(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(fd).join(",")})"></div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`);n.push(`<div class="enc-row small"><span class="sw" style="background:${Rb}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;n.push(`<div class="enc-h">Size = ${he(a.algo)}</div><div class="enc-row small"><span>\u25CF ${We(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${We(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</sp\
an></div>`)}if(e.enc.edge){let a=e.enc.edge;n.push(`<div class="enc-h">Edge width = ${he(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}if(e.enc.opacity){let a=e.enc.opacity;n.push(`<div class="enc-h">Opacity = ${he(a.algo)}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}if(e.enc.border){let a=e.enc.border;n.push(`<div class="enc-h">Border weight = ${he(a.algo)}</div><div class="enc-row small"><span>${We(a.min)}</span><span>${We(a.max)}</span></div>`)}e.communityResult&&e.communityGroups!==!1&&n.push(`<div class="enc-h">Groups = ${he(e.communityResult.algo)} (${e.communityResult.count})</div>`),t.innerHTML=n.join(""),t.hidden=!n.length}function Db(e){let{
S:t,graph:n}=$;if(e==="filter")return JSON.stringify([[...t.hiddenTypes].sort(),[...t.hiddenEdgeTypes].sort(),t.where]);if(e==="visible"){let a=$.renderer(),r=0,i=0;return n.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...t.hiddenEdgeTypes].sort()}`}return"static"}function vd(){let{S:e}=$;if(!e.core?.auto||!e.enc)return;let t=Object.entries(e.enc).filter(([n,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&Db(a.request.scopeKind)!==e.core.sig[n]);t.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let n=new Map;for(let[a,r]of t){let i=JSON.stringify(r.request);n.has(i)||n.set(i,{req:r.request,chs:[]}),n.get(i).chs.push(a)}for(let{req:a,chs:r}of n.values())await Mt(a.algo,{params:a.params,
scopeKind:a.scopeKind,channels:r});$.toast("Re-ran analysis for the new filter")},250))}function bd(e){let{S:t}=$,n=[];for(let[a,r]of Object.entries(t.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);n.push(`<tr><th>${he(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':We(i)}</td></tr>`)}return n.length?`<table class="enc-values">${n.join("")}</table>`:""}function Ib(e,t,n){if($?.S.core.config?.uiWrong){let r=n.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=n.length-1;r<n.length;i=r++){let[o,s]=n[r],[l,c]=n[i];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(a=!a)}return a}function Pb(e){let{graph:t}=$,n=$.renderer(),a=[];return t.forEachNode(r=>{if(n.getNodeState(r).isHidden)return;let i=n.getNodeDisplayData(r);if(!i)return;let o=n.framedGraphToViewport(
{x:i.x,y:i.y});Ib(o.x,o.y,e)&&a.push(r)}),a}function Ya(e,t="replace"){let{S:n}=$;t==="replace"?n.selected=new Set(e):t==="add"?e.forEach(a=>n.selected.add(a)):e.forEach(a=>n.selected.delete(a)),n.pathIds=null,n.insightIds=null,n.insightKey=null,$.applyHighlight(),Za()}function Ln(e){let{S:t}=$;t.core.tool=t.core.tool===e?null:e;let n=V("#lasso-layer");n.hidden=!t.core.tool,document.body.dataset.tool=t.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===t.core.tool);if(t.core.tool){let a=V("#canvas").getBoundingClientRect();n.width=a.width,n.height=a.height}}function fA(){let e=V("#lasso-layer"),t=e.getContext("2d"),n=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();
n=[[r.clientX-i.left,r.clientY-i.top]],a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!n)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];$.S.core.tool==="box"?n=[n[0],o]:n.push(o),t.clearRect(0,0,e.width,e.height),t.strokeStyle=$.S.style.colors.select||"#4c9aff",t.fillStyle="rgba(76,154,255,0.12)",t.lineWidth=1.5,t.setLineDash([5,4]),t.beginPath(),($.S.core.tool==="box"?Ab(n[0],n[1]):n).forEach(([l,c],u)=>u?t.lineTo(l,c):t.moveTo(l,c)),t.closePath(),t.fill(),t.stroke()}),e.addEventListener("pointerup",()=>{if(!n)return;let r=$.S.core.tool==="box"?Ab(n[0],n.at(-1)):n;if(n=null,t.clearRect(0,0,e.width,e.height),r.length>=3){let i=Pb(r);Ya(i,a),$.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":
"s"}`)}Ln(null)})}var Ab=(e,t)=>[[e[0],e[1]],[t[0],e[1]],[t[0],t[1]],[e[0],t[1]]],Le={hide(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"hidden",hidden:new Set(t.manualHidden)}),e.forEach(n=>t.manualHidden.add(n)),t.selected.clear(),$.applyVisibility(),$.applyHighlight(),Za(),$.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=$,t=e.manualHidden.size;e.manualHidden.clear(),$.applyVisibility(),$.toast(`Showing ${t} hidden node${t===1?"":"s"} again`)},pin(e=[...$.S.selected],t=null){let{S:n}=$,a=t??!e.every(r=>n.pinned.has(r));e.forEach(r=>$.pin(r,a)),$.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...$.S.selected]){let{S:t}=$;e.length&&(t.undo.push({kind:"neighborhood",neighborhood:t.neighborhood}),t.neighborhood={ids:e,depth:0},$.applyVisibility(),
$.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=$;e.neighborhood=null,Xa(!1),$.applyVisibility()},selectNeighbors(){let{S:e,graph:t}=$,n=$.renderer(),a=new Set;for(let r of e.selected)t.hasNode(r)&&t.forEachNeighbor(r,i=>{n.getNodeState(i).isHidden||a.add(i)});Ya([...a],"add")},async analyze(e=[...$.S.selected]){if(e.length)return V("#algo-scope").value="selection",Mt(V("#algo").value,{scopeKind:"selection",channels:[V("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,t=[...$.S.selected]){if(!t.length||(e=e||prompt("Name for a view of the selection",`Selection of ${t.length}`),!e))return null;let n=$.captureState();n.selection=t,n.filters={...n.filters,neighborhood:{ids:t,depth:0}},
n.camera=null,n.fit="selection";let a=await $.api("/api/explore/views",{name:e,description:`Saved from a selection of ${t.length} nodes`,state:n});return await $.refreshViews?.(),$.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...$.S.selected]){if(!e.length)return;let t=Number(V("#q-hops").value)||1,n=V("#q-dir").value,a=[...V("#q-types").selectedOptions].map(r=>r.value);return ut(e,{hops:t,direction:n,linkTypes:a.length?a:null})}};function Za(){let{S:e}=$,t=V("#bulkbar");if(!t)return;let n=[...e.selected].filter(o=>$.graph.hasNode(o)).length;t.hidden=n===0,V("#bulk-count").textContent=`${n} selected`,V("#bulk-paths").hidden=n!==2;let a=new Set;$.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...V("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");V("\
#q-types").dataset.types!==i&&(V("#q-types").dataset.types=i,V("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${he(o)}</option>`).join("")),zs()}function gA(){document.addEventListener("pointerdown",e=>{$.S.core.menu&&!e.target.closest("#ctx-menu")&&Ns()},!0),V("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),V("#ctx-menu").addEventListener("click",e=>{let t=e.target.closest("[data-act]");if(!t||t.classList.contains("dis"))return;let n=$.S.core.menu?.acts[t.dataset.act];Ns(),n?.()})}function Ns(){let e=V("#ctx-menu");e.hidden=!0,$.S.core.menu=null}function Fs(e,t,n,a){let r=V("#ctx-menu"),i={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${he(d.head)}</div>`;let h=`a${o++}`;return i[h]=d.run,`<div class="mi ${d.
disabled?"dis":""}" data-act="${h}" data-key="${he(d.key||"")}">${he(d.label)}${d.hint?`<span class="muted">${he(d.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${he(n)}</div>${s}`,r.hidden=!1;let l=V("main").getBoundingClientRect(),c=r.offsetWidth,u=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-c-4)}px`,r.style.top=`${Math.min(t,l.height-u-4)}px`,$.S.core.menu={acts:i,items:a},r}async function xd(e,t,n){let{S:a}=$;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,$.applyHighlight(),Za());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>ut(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>ut(r,{hops:2})},{head:"Expand by relationship"},{label:"loading\
\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>Is(r)},{label:"Group selection",key:"group",disabled:r.length<2&&!r.some(l=>String(l).startsWith("sn:")),run:()=>$.groupSelection?.()},{label:"Collapse community",key:"collapse-community",run:()=>$.collapseCommunity?.()},{label:"Expand supernode",key:"expand-supernode",disabled:!r.some(l=>String(l).startsWith("sn:")),run:()=>$.expandSelectedSupernodes?.()},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Le.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Le.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Le.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Le.isolate(r)},...r.length===2?[{label:"Find paths between",key:"\
paths",hint:"G",run:()=>aa(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Mt("shortest_path",{params:{source:e},scopeKind:V("#algo-scope").value==="selection"?"all":V("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await Mt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await ut([e,...c].slice(0,21),{hops:0,quiet:!0}),Ya(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Le.saveAsView()}],s=Fs(t,n,i?`${r.length} nodes`:$.label(e),o);try{let l=await $.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(
d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>ut(r,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>Is(r,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),Fs(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:$.label(e),o)}catch{}}function Sd(e,t,n){let{graph:a,S:r}=$,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);Fs(t,n,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>Ya([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Le.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),$.applyVisibility()}},
{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>ut([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{V("#details").innerHTML=`<h3>${he(i.item.type)}</h3><p class="muted">${he(e)}<br>${he(o)} \u2192 ${he(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,c])=>`<tr><th>${he(l)}</th><td>${he(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function kd(e,t){let{S:n}=$;Fs(e,t,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>$.fitCamera($.graph.filterNodes(a=>!$.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>$.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>Ln("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>Ln(
"box")},"-",{label:`Show hidden (${n.manualHidden.size})`,key:"unhide",disabled:!n.manualHidden.size,run:()=>Le.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!n.neighborhood&&!n.core.isolate,run:()=>Le.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!n.enc.size&&!n.enc.color&&!n.enc.edge&&!n.enc.opacity&&!n.enc.border&&!n.communityResult,run:()=>pd()},{label:"Relayout",key:"relayout",run:()=>$.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>V("#help-dialog").showModal()}])}function pA(){let e=$.S.core.config?.algorithms;V("#algo").innerHTML=Object.entries(e||{}).map(([a,r])=>`<option value="${a}" data-kind="${r.kind}" data-level="${r.level}">${he(r.title.split(" (")[0])}</option>`).join("")||V("#alg\
o").innerHTML,V("#algo")&&![...V("#algo").options].some(a=>a.value==="temporal_closeness")&&V("#algo").insertAdjacentHTML("beforeend",'<option value="temporal_closeness" data-kind="numeric" data-level="node">Temporal closeness</option>'),V("#algo").onchange=_b,_b(),V("#algo-run").onclick=()=>Mt(void 0,{ask:!0});for(let a of["size","color","edge","opacity","border"]){let r=V(`#algo-map-${a}`);r&&(r.onclick=async()=>{(!$.S.core.result||$.S.core.result.algo!==V("#algo").value||$.S.core.result.scopeKind!==V("#algo-scope").value)&&await Mt(),Ps(a)})}let t=V("#algo-groups");t&&(t.onchange=()=>{$.S.communityGroups=t.checked,ra(),$.scheduleLabelPlan?.()}),V("#algo-clear").onclick=()=>{pd(),$.renderCommunityList?.()},V("#algo-auto").onchange=a=>{$.S.core.auto=a.target.checked},V("#algo-result").onclick=
a=>{let r=a.target.closest("[data-id]");r&&$.graph.hasNode(r.dataset.id)&&($.select(r.dataset.id),$.focusNode(r.dataset.id))},V("#enc-legend").onclick=a=>{let r=a.target.closest("[data-cat]");if(!r||!$.S.enc.color)return;let i=Number(r.dataset.cat);Ya([...$.S.enc.color.values].filter(([o,s])=>s===i&&$.graph.hasNode(o)).map(([o])=>o),a.shiftKey?"add":"replace")},V("#paths-find").onclick=()=>aa(),V("#paths-isolate").onchange=a=>Xa(a.target.checked),V("#paths-list").onclick=a=>{let r=a.target.closest("[data-i]");r&&ci(Number(r.dataset.i))},V("#paths-prev")&&(V("#paths-prev").onclick=()=>ud(-1)),V("#paths-next")&&(V("#paths-next").onclick=()=>ud(1)),V("#paths-must-sel")&&(V("#paths-must-sel").onclick=()=>Eb(V("#paths-must"))),V("#paths-avoid-sel")&&(V("#paths-avoid-sel").onclick=()=>Eb(V("#pat\
hs-avoid"))),zs();for(let a of document.querySelectorAll("[data-tool]"))a.onclick=()=>Ln(a.dataset.tool);let n={"bulk-expand":()=>ut([...$.S.selected],{hops:1}),"bulk-expand2":()=>ut([...$.S.selected],{hops:2}),"bulk-hide":()=>Le.hide(),"bulk-pin":()=>Le.pin(),"bulk-isolate":()=>Le.isolate(),"bulk-paths":()=>aa(),"bulk-analyze":()=>Le.analyze(),"bulk-view":()=>Le.saveAsView(),"bulk-query":()=>Le.query(),"bulk-clear":()=>$.clearSelection(),"bulk-neighbours":()=>Le.selectNeighbors()};for(let[a,r]of Object.entries(n))V("#"+a).onclick=r;V("#help-list").innerHTML=Lb.map(([a,r])=>`<tr><th><kbd>${he(a)}</kbd></th><td>${he(r)}</td></tr>`).join("")}function mA(){document.addEventListener("keydown",e=>{let{S:t}=$;if(t.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;
let n=[...t.selected].filter(i=>$.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?t.core.menu?(Ns(),e.stopImmediatePropagation()):t.core.tool?(Ln(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?n.length&&ut(n,{hops:e.shiftKey?2:1}):a==="c"?n.length&&Is(n):a==="h"||a==="Delete"||a==="Backspace"?Le.hide(n):a==="H"?Le.unhideAll():a==="i"?Le.isolate(n):a==="x"?Le.clearFilter():a==="p"?n.length&&Le.pin(n):a==="n"?Le.selectNeighbors():a==="f"?$.fitCamera(n.length?n:$.graph.filterNodes(i=>!$.renderer().getNodeState(i).isHidden)):a==="l"?Ln("lasso"):a==="b"?Ln("box"):a==="g"?aa():a==="a"?Mt(void 0,{ask:!0}):a==="?"?V("#help-dialog").open?V("#help-dialog").close():V("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var yA=Pe(Ac(),1);var kD=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Nb(e){let t=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(t.length<3)return t;let n=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of t){for(;a.length>=2&&n(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=t.length-1;i>=0;i--){let o=t[i];for(;r.length>=2&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var TD=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",Fb={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,eigenvector:115,closeness:40,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},vA=e=>e<300?"low":e<2e3?"medium":"high";function zb(e,t,n){let a=t<500?400:t<3e3?200:t<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(t*Math.log2(t+2)+n):t*Math.log2(t+2)+n,o=i*(r?Fb.layout_force*20*(e==="community"?.4:1):Fb.layout_simple)/1e6;return{kind:e,nodes:t,links:n,ops:Math.round(i),estMs:o,level:vA(o)}}var Y=null,xe=e=>document.querySelector(e),di=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Gs=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Me=e=>Number(e).toLocaleString();function $b(e){Y=e;let{S:t}=Y,n=new URLSearchParams(location.search),a=Y.config||{};t.scale={mode:n.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:n.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(n.get("clusterZoom")||.6),autoAbove:Number(n.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:n.get("bundle")==="1",
paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=xe("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,xe("#lasso-layer")),t.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),bA(),Ub(),new ResizeObserver(()=>ln()).observe(r),Bs}var Bs={refresh:xt,loadOverview:fi,toggleCluster:Vb,setMode:Wb,setBundle:Us,bundleNow:_d,progress:St,confirmCost:EA,onVisibilityChanged:Ad,onLayoutDone:js,onStageClick:Td,nodeHiddenByCluster:SA,geometry:()=>Y.S.scale.geom,markDirty:$s,
updateBadge:Ja,draw:ln,rendererChanged:()=>Ub()};function bA(){let{S:e}=Y,t=xe("#cl-mode"),n=xe("#cl-by"),a=xe("#cl-zoom"),r=xe("#cl-meta"),i=xe("#bundle-on");t&&(t.value=e.scale.mode,t.onchange=s=>Wb(s.target.value)),n&&([...n.options].some(s=>s.value===e.scale.by)||n.add(new Option(e.scale.by,e.scale.by)),n.value=e.scale.by,n.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),fi()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),jb(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,ln()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Us(s.target.checked)),xe("#cl-expand-all")&&(xe("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||
[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);xt()}),xe("#cl-collapse-all")&&(xe("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);xt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(Ob,150)};for(let s of["#algo","#algo-scope"])xe(s)?.addEventListener("change",o);setTimeout(Ob,300)}async function Ob(){let e=xe("#algo-cost");if(!(!e||!Y.S.core))try{let t=xe("#algo").value,n=Y.core.scopePayload(xe("#algo-scope").value),a=await Y.api("/api/explore/cost",{op:"algo",algo:t,scope:n});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Me(a.nodes)} nodes / ${Me(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,
e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Wb(e){let{S:t}=Y;t.scale.mode=e,localStorage.setItem("explore.clusters",e),xe("#cl-mode")&&(xe("#cl-mode").value=e),e!=="off"&&!t.scale.ov?fi():xt()}async function fi(){let{S:e}=Y;if(e.scale.mode==="off")return xt();let t=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,St("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let n=performance.now(),a=await Y.api("/api/explore/clusters",{by:t,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-n,a.reqBy=t,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.
scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,Y.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Me(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(n){Y.toast("Cluster overview failed: "+n.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,St("overview",!1)}xt()}var xA=()=>{let{S:e}=Y;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||Y.graph.order>e.scale.autoAbove},ia=e=>(Y.
S.scale.members.get(e)||[]).filter(t=>Y.graph.hasNode(t));function hi(e){let t=Y.S.scale;return t.active?t.collapsed.has(e)?!0:t.zoomedOut&&!t.expanded.has(e)?!(t.mode==="auto"&&Y.S.core?.scope==="focus"&&ia(e).length):!1:!1}function SA(e){return Y.S.scale?.hidden.has(e)||!1}function xt(){let{S:e}=Y;e.scale.active=xA(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let t=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(hi(a.id))for(let r of ia(a.id))t.add(r)}let n=t.size!==e.scale.hidden.size||[...t].some(a=>!e.scale.hidden.has(a));e.scale.hidden=t,kA()&&Y.renderer()?.refresh(),n?Y.applyVisibility():(Ja(),ln()),e.scale.bundle.dirty=!0,Ed()}function kA(){let{S:e}=Y,t=Y.renderer();if(!t)return!1;if(!(e.scale.active&&e.core?.scope==="fo\
cus"))return e.scale.bbox?(t.setCustomBBox(null),e.scale.bbox=null,!0):!1;let n=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)n=Math.min(n,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);Y.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(n=Math.min(n,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[n,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,t.setCustomBBox({x:[n,a],y:[r,i]}),!0)}function $s(){let e=Y.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Ws(){let{S:e,graph:t}=Y;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let n=new Map;for(let a of e.scale.ov?.clusters||[]){let r=ia(a.id);if(!r.length){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,
l=[],c=Math.max(1,Math.floor(r.length/4e3));for(let p=0;p<r.length;p+=1){let g=t.getNodeAttributes(r[p]);Number.isFinite(g.x)&&(i+=g.x,o+=g.y,s++,p%c===0&&l.push([g.x,g.y]))}if(!s){n.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=i/s,d=o/s,h=0;for(let[p,g]of l)h+=(p-u)**2+(g-d)**2;n.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(h/l.length)*1.2,1e-9),hull:l.length>=3?Nb(l):l,loaded:r.length})}return e.scale.geom=n,n}var Gb=null;function Ub(){let e=Y.renderer();if(!e||e===Gb)return;Gb=e,e.on("afterRender",ln),e.getCamera().on("updated",()=>jb());let t=xe("#canvas");t.addEventListener("mousemove",n=>{let a=Y.S.scale;if(!a?.active){xe("#scale-tip").hidden=!0;return}let r=t.getBoundingClientRect(),i=Hb(n.clientX-r.left,n.clientY-r.top),o=xe("#scale-tip");if(!i){o.hidden=!0,t.style.cursor=
"";return}let s=a.cById.get(i.id);t.style.cursor="pointer",o.hidden=!1,o.style.left=`${n.clientX-r.left+14}px`,o.style.top=`${n.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${di(c)} ${Me(u)}`).join(" \xB7 ");o.innerHTML=`<b>${di(s.label)}</b><br>${Me(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>di(c.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),t.addEventListener("mouseleave",()=>{xe("#scale-tip").hidden=!0})}function jb(e=!1){let{S:t}=Y;if(!t.scale)return;let n=Y.renderer().getCamera().ratio,a=n>t.scale.zoomT;(a!==t.scale.zoomedOut||e)&&(t.scale.zoomedOut=a,t.scale.ov&&xt())}function Td(e){let{S:t}=Y;if(!t.scale?.active)return!1;let n=Hb(e.x,e.y);return n?(Vb(n.id),!0):!1}
function Hb(e,t){let n=Y.S.scale.drawn;for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,t-r.y)<=r.r+3)return r}for(let a=n.length-1;a>=0;a--){let r=n[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&t>=r.label[1]&&t<=r.label[3])return r}return null}async function Vb(e){let{S:t,graph:n}=Y;if(hi(e)){if(t.scale.uiWrong)return xt();let a=t.scale.cById.get(e),r=Ws().get(e);t.scale.expanded.add(e),t.scale.collapsed.delete(e),(!ia(e).length||t.core?.scope==="focus"&&ia(e).length<Math.min(a.count,2e3))&&await wA(a);let i=ia(e),o=new Map;for(let s of i){let l=n.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),n.mergeNodeAttributes(s,{x:r.x,y:r.y}))}xt(),Y.animateTo(o,450),$s(),document.body.dataset.lastToggle=`expand:${e}`}else t.scale.
collapsed.add(e),t.scale.expanded.delete(e),xt(),document.body.dataset.lastToggle=`collapse:${e}`}async function wA(e){let{S:t,graph:n}=Y;St("members",null,`Loading ${e.label}\u2026`);try{let a=await Y.api("/api/explore/clusters/members",{by:t.scale.ov.reqBy,seed:t.layout.seed??1,maxClusters:t.scale.maxClusters,cluster:e.id,max:2e3}),r=n.order<=5e3?n.nodes():[],i=await Y.api(`/api/explore/session/${t.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let c of a.ids)t.scale.membership.set(c,e.id);t.scale.members.set(e.id,[...new Set([...t.scale.members.get(e.id)||[],...a.ids])]),Y.addItems([...i.nodes,...i.links]);let o=Ws().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!n.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+
.5)/s);n.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),t.newNodes.delete(c)}),$s(),Y.toast(`${e.label}: loaded ${Me(a.ids.length)} of ${Me(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){Y.toast("Loading cluster failed: "+a.message)}finally{St("members",!1)}}function ln(){let{S:e}=Y,t=e.scale?.canvas,n=Y.renderer();if(!t||!n)return;let a=xe("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(t.width!==Math.round(i*r)||t.height!==Math.round(o*r))&&(t.width=Math.round(i*r),t.height=Math.round(o*r),t.style.width=i+"px",t.style.height=o+"px");let s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;
let u={cameraState:n.getCamera().getState()},d=n.graphToViewport({x:0,y:0},u),h=n.graphToViewport({x:1,y:0},u),p=n.graphToViewport({x:0,y:1},u),g=[h.x-d.x,h.y-d.y,p.x-d.x,p.y-d.y,d.x,d.y],y=Math.hypot(g[0],g[1])||1,m=(T,C)=>[g[0]*T+g[2]*C+g[4],g[1]*T+g[3]*C+g[5]],v=e.style?.colors||{};if(l&&TA(s,g,r,y,v),!c)return;let b=Ws(),x=e.scale.ov,k=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=v.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let T=0;for(let C of x.metaEdges){if(T++>4e3)break;let I=b.get(C.source),A=b.get(C.target);if(!I||!A||!(hi(C.source)||hi(C.target)))continue;let[M,L]=m(I.x,I.y),[P,B]=m(A.x,A.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+C.count)),s.beginPath(),s.moveTo(M,L),s.lineTo(P,B),s.stroke()}s.
globalAlpha=1}s.setTransform(r,0,0,r,0,0);let S=[],w=Math.max(1,...x.clusters.map(T=>T.count)),E=Math.max(.7,Math.min(2.2,Math.sqrt(1/n.getCamera().ratio)));x.clusters.forEach((T,C)=>{let I=b.get(T.id);if(!I)return;let A=Gs[C%Gs.length];if(hi(T.id)){let[M,L]=m(I.x,I.y),P=I.loaded?(7+35*Math.sqrt(T.count/w))*E:Math.max(4,I.r*y);if(M<-P||L<-P||M>t.width/r+P||L>t.height/r+P)return;let B=k.size&&ia(T.id).some(F=>k.has(F));s.beginPath(),s.arc(M,L,P,0,Math.PI*2),s.fillStyle=A,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=B?4:1.5,s.strokeStyle=B?v.select||"#ffd400":A,s.stroke(),e.scale.drawn.push({id:T.id,kind:"bubble",x:M,y:L,r:P}),S.push({x:M,y:L,rad:P,count:T.count,label:T.label,i:C,kind:"bubble"})}else if(I.hull&&I.hull.length>=3){s.beginPath(),I.hull.forEach(([P,B],F)=>{let[z,O]=m(P,
B);F?s.lineTo(z,O):s.moveTo(z,O)}),s.closePath(),s.fillStyle=A,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=A,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let M=1/0,L=0;for(let[P,B]of I.hull){let[F,z]=m(P,B);z<M&&(M=z,L=F)}S.push({x:L,y:M-8,rad:0,count:T.count,label:T.label,i:C,kind:"hull",id:T.id})}}),s.textAlign="center",s.textBaseline="middle";let _=[];S.sort((T,C)=>C.count-T.count);for(let T of S){let C=Me(T.count),I=T.label.length>28?T.label.slice(0,27)+"\u2026":T.label;if(T.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+T.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(C,T.x,T.y),T.rad<16)continue;s.font="12px system-ui, sans-serif";let A=s.measureText(I).width,M=[T.x-A/2-3,T.y+T.rad+3,T.x+A/2+3,T.y+T.rad+
19];if(_.some(L=>!(M[2]<L[0]||M[0]>L[2]||M[3]<L[1]||M[1]>L[3])))continue;_.push(M),s.fillStyle=v.text||"#e6e8ee",s.fillText(I,T.x,T.y+T.rad+11)}else{s.font="12px system-ui, sans-serif";let A=`${I} (${C})`,M=s.measureText(A).width,L=[T.x-M/2-4,T.y-9,T.x+M/2+4,T.y+9];if(_.some(P=>!(L[2]<P[0]||L[0]>P[2]||L[3]<P[1]||L[1]>P[3])))continue;_.push(L),s.fillStyle=v.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(L[0],L[1],L[2]-L[0],L[3]-L[1]),s.globalAlpha=1,s.fillStyle=Gs[T.i%Gs.length],s.fillText(A,T.x,T.y),e.scale.drawn.push({id:T.id,kind:"hull",label:L})}}}function TA(e,t,n,a,r){let i=Y.S.scale.bundle;i.path&&(e.setTransform(t[0]*n,t[1]*n,t[2]*n,t[3]*n,t[4]*n,t[5]*n),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=
.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(n,0,0,n,0,0))}var wd=null,Bb=null;function Us(e){let{S:t}=Y;if(t.scale.bundle.on=!!e,xe("#bundle-on")&&(xe("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){t.scale.bundle.paths=null,t.scale.bundle.path=null,Y.applyVisibility(),ln();return}t.scale.bundle.dirty=!0,_d()}function Ed(){let e=Y.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Bb),Bb=setTimeout(_d,350))}function _d(){let{S:e,graph:t}=Y,n=e.scale.bundle;if(!n.on)return;let a=Y.renderer();n.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=Ws();for(let h of e.scale.ov.metaEdges){let p=d.get(h.source),g=d.get(h.target);if(p&&g&&r.push({id:h.id,x1:p.x,y1:p.y,x2:g.x,y2:g.y,w:h.count}),
r.length>=3e3)break}}else for(let d of n.eligible){if(!t.hasEdge(d))continue;let[h,p]=t.extremities(d);if(h===p)continue;let g=t.getNodeAttributes(h),y=t.getNodeAttributes(p);a.getNodeState(h).isHidden||a.getNodeState(p).isHidden||r.push({id:d,x1:g.x,y1:g.y,x2:y.x,y2:y.y})}let o=5e3,s=r.length,l=r.slice(0,o);wd||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++n.runId;n.running=!0,n.meta=i,St("bundle",0,`Bundling ${Me(l.length)} ${i?"cluster links":"links"}\u2026`);let u=performance.now();wd.onmessage=({data:d})=>{if(d.runId!==n.runId)return;if(d.type==="progress")return St("bundle",d.progress,`Bundling ${Me(l.length)} ${i?"cluster links":"links"}\u2026`);if(n.running=!1,St("bundle",!1),d.type==="error"){Y.toast("Bundling failed: "+d.message);return}let h=new Map;for(let p=0;p<
d.ids.length;p++)h.set(d.ids[p],d.points.subarray(d.offsets[p],d.offsets[p+1]));n.paths=h,n.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:i},qb(r.slice(o)),Y.setStatus("bundle",`${Me(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Me(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?ln():Y.applyVisibility()},wd.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function qb(e=[]){let t=Y.S.scale.bundle,n=new Path2D,a=new Path2D,r=Y.S.hlSets?.edges,i=!1;for(let[o,s]of t.paths){let l=r?.has(o)?(i=!0,a):n;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)n.moveTo(o.x1,o.y1),n.lineTo(o.x2,o.y2);t.path=n,t.hlPath=i?a:null}function Ad(e){let{S:t}=Y;
if(!t.scale)return!1;let n=t.scale.bundle;if(n.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==n.key&&(n.key=a,n.dirty=!0),n.eligible=e,Ed(),n.paths&&!n.meta&&qb()}return Ja(),ln(),n.on&&!!n.paths&&!n.meta}function js(){$s(),Ed(),ln()}async function Ja(){let{S:e,graph:t}=Y,n=xe("#perf-badge");if(!n||!Y.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,Y.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},Ja()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=t.order,i=t.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;n.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Me(r)}</b> / ${a?Me(a.nodes):"?"} loaded (${o<
10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Me(i)}</b> / ${a?Me(a.links):"?"}${e.scale.active?` \xB7 overview ${Me(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Me(s)}`,Object.assign(n.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function St(e,t,n){let{S:a}=Y,r=xe("#load-progress");if(!a.scale||!r)return;t===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:t,label:n??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector(
"span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function EA(e,t){let{S:n}=Y,a;try{a=await Y.api("/api/explore/cost",e)}catch{return!0}if(n.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||n.scale.skipConfirm)return!0;let i=xe("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return xe("#cost-text").innerHTML=a.op==="neighborhood"?`${di(t)} would load about <b>${Me(a.estNodes)}</b> nodes and <b>${Me(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${di(t)} on <b>${Me(a.nodes)}</b> nodes / <b>${Me(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,xe("#cost-basis").textContent=a.basis?`Es\
timate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Kb(e,t,n){return zb(e,t,n)}function Xb(e,t){if(!e||!e.property||e.type&&e.type!==t.type)return!0;let n=t.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(n)===String(a);case"neq":return String(n)!==String(a);case"gt":return n!=null&&Number(n)>Number(a);case"gte":return n!=null&&Number(n)>=Number(a);case"lt":return n!=null&&Number(n)<Number(a);case"lte":return n!=null&&Number(n)<=Number(a);case"contains":return typeof n=="string"&&n.toLowerCase().includes(String(a).toLowerCase());case"exists":return n!=null&&n!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(n))}return!0}var R=e=>document.querySelector(e),fe=async(e,t)=>{let n=await fetch(e,t===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(!n.ok)throw new Error((await n.json().catch(()=>({}))).error||n.statusText);return n.json()},jd=async(e,t,n)=>{let a=t==="GET"?{method:t}:{method:t,headers:{"content-type":"application/json"},body:JSON.stringify(n||{})},r=await fetch(e,a),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(i.error||r.statusText);return i},ke=new URLSearchParams(location.search),f={sizeScale:1,theme:localStorage.getItem("explore.theme")||ke.get("theme")||"light",styleConfig:null,style:null,designer:{...Rv,...JSON.parse(localStorage.getItem("explore.designer")||"null")||{}},layout:{...Wc,...JSON.parse(localStorage.getItem("explore.la\
yout")||"{}")},pinned:new Set,selected:new Set,selectedLinks:new Set,hovered:null,hoveredEdge:null,matrixOpen:!1,matrixOrder:"default",matrixModel:null,matrixMarks:null,matrixLayout:null,projectionOpen:!1,projectionModel:null,projectionHover:null,projectionBrush:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,playbackPlaying:!1,playbackSpeed:1,playbackTimer:null,heldPositions:{},eventsOpen:!1,historyOpen:!1,eventPlot:null,historyCompare:null,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,
nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ke.get("mode"))?ke.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ke.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:ke.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},N=new ce({type:"directed",multi:!0,allowSelfLoops:!0}),ua=new Wo(N,{onNodeAdded:e=>{f.newNodes.add(e.id)},onItemChanged:e=>{f.dirtyStyle.add(
e.id)}});f.dirtyStyle=new Set;async function g0(){let e=ke.get("style"),t=e?null:localStorage.getItem("explore.style");f.styleConfig=t?JSON.parse(t):await fe(e||"/explore/style-config.v1.json"),f.styleUrl=t?null:e||"/explore/style-config.v1.json",oa(f.styleConfig,!1)}function oa(e,t=!0){f.style=xp(e,{theme:f.theme}),f.style.symbols&&_i.configure({size:f.style.symbols.size,defaultSet:f.style.symbols.defaultSet}),G&&!!f.style.symbols!==y0&&(G.kill(),G=null,Hd(),f.fieldLevel=0,we(),Ye()),f.styleConfig=e,t&&(localStorage.setItem("explore.style",JSON.stringify(e)),f.styleUrl=null),R("#style-warnings").textContent=f.style.warnings.length?f.style.warnings.join(`
`):"",R("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=f.theme;let n=f.style.colors;for(let[a,r]of Object.entries(n))document.documentElement.style.setProperty(`--${a}`,r);Vt(),G?.setSetting?.("labelDensity",f.style.settings?.labelDensity??.85)}var p0=(e,t)=>e.length>t?e.slice(0,t-1)+"\u2026":e;function Qe(e){if(!N.hasNode(e))return;let t=N.getNodeAttribute(e,"item"),n=f.style.nodeStyle(t),a=f.pinned.has(e),r=f.pm.enabled?f.pm.metrics[e]:null,i=r?.alert&&f.pm.alerts,o=r&&f.pm.size?n.size*Math.min(3,1+.35*Math.log2(1+r.degree)):n.size,s=[...n.badges||[],...i?["\u26A0"]:[]];t.type==="Entity"&&!n.symbol&&t.properties?.recordCount>1&&s.push(`\xD7${t.properties.recordCount}`);let l=n.symbol?_i.get(n.symbol):null,c=Du(f.designer?.labelTemplate||"\
{label}",t)||sn(t),u=p0(c,n.labelMaxLength||28),d=Mv(f.designer,t.type),h=(f.style.symbols?fp(t,u,f.style.symbols,f.fieldLevel||0):u)+(s.length?" "+s.join(""):""),p=d?.fontSize||n.fontSize||13,g=st({x:0,y:0,label:h,name:h,type:t.type,fontSize:p},p),y=t.supernode?12+3.2*Math.sqrt(t.properties?.count||1):0;N.mergeNodeAttributes(e,{size:Math.max(y,Math.max(l?o*1.45:o,Math.max(g.w,g.h)/2)),color:t.supernode?"#7C3AED":d?.color||n.color,shape:t.supernode?"circle":d?.shape||"square",image:null,imageDim:null,symbol:!1,symKey:n.symbol&&!l?n.symbol.key:null,symId:n.symbol?n.symbol.key:null,label:h,nodeType:t.type||"",labelSize:p,borderColor:a?f.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":n.borderWidth>0&&n.borderColor?n.borderColor:n.color,opacity:0,labelShow:n.labelVisible,streamDegree:r?
r.degree:null,streamAlert:i?r.alert.alertId:null}),!t.supernode&&f.enc&&(f.enc.size||f.enc.color||f.enc.opacity||f.enc.border)&&md(e)}function AA(){return dm(f.layout.routing||"auto",f.layout.kind,f.layout.orientation)}function CA(e,t){let n=t.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return p0(Number.isFinite(a)&&a>1?`${n} \xD7${a}`:n,22)}function ar(e){if(!N.hasEdge(e))return;let t=N.getEdgeAttribute(e,"item"),n=f.style.linkStyle(t),a=Dv(f.designer,t.type);N.mergeEdgeAttributes(e,{size:n.width,color:a?.color||n.color,head:n.arrow==="to"||n.arrow==="both"?"arrow":"none",tail:n.arrow==="both"?"arrow":"none",dashed:n.dash==="dashed"||n.dash==="dotted",label:CA(t,n),path:AA(),labelColor:f.style.
colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:f.style.colors.labelBg,labelBackgroundPadding:3}),f.enc?.edge&&yd(e)}function Vt(){f.style&&(N.forEachNode(Qe),N.forEachEdge(ar),G?.refresh(),ll(),al(),f.map.dirty=!0)}function tl(e,t){let n=e.name,a=t[0].toUpperCase()+t.slice(1),r=n==="step"?[["path_step_",`path_${t}_`],["STEP_",t==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${t}_`]]:[["path_stepCurved_",`path_${t}_`],["STEPC_",t==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${t}_`]],i=o=>r.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:t,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var RA=tl(Lo({orientation:"\
vertical"}),"stepDown"),LA=tl(Lo({orientation:"horizontal"}),"stepSide"),MA=tl(cc({orientation:"vertical"}),"stepCurvedDown"),DA=tl(cc({orientation:"horizontal"}),"stepCurvedSide");function m0(e,t){let n=t?"y":"x";return{name:e,segments:24,hasSharpCorners:!1,linearParameterization:!1,needsNodeSize:!1,glsl:`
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
`,uniforms:[],attributes:[]}}var IA=m0("slopeDown",!0),PA=m0("slopeSide",!1),G=null,y0=!1,Yb="rgba(0,0,0,0)",Cd=null,Rd=new Set,_i=new $o({onReady:e=>{Rd.add(e),!Cd&&(Cd=requestAnimationFrame(()=>{Cd=null;let t=new Set(Rd);Rd.clear(),N.forEachNode((n,a)=>{a.symKey&&t.has(a.symKey)&&Qe(n)}),G?.refresh(),al(),f.presenting&&Qd(),f.map.dirty=!0,f.map.view?.refreshSymbols()}))}}),v0=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function Hd(){let e=()=>f.style.colors,t=y0=!!f.style?.symbols,n=()=>Mc(f.layout.routing||"auto",f.layout.kind),a=(i,o,s)=>n()?"rgba(0,0,0,0)":o.isPath?e().hover:s.hasHighlighted&&!o.isHighlighted?e().dim:i.color;G=new Ig(N,R("#canvas"),{primitives:{nodes:{shapes:[dn(),zg({cornerRadius:.15}),Gg(),Og()],layers:[qg({borders:[{size:2,color:{attribute:"borderCol\
or",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...t?[ap({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:f.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[yr(),vr(),$g(),Lo(),RA,LA,MA,DA,IA,PA],extremities:[Wg()],layers:[Bg({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,o)=>(i.size||6)*f.sizeScale*(f.map.mode==="graph"?1:o.isHovered?1.35:o.isSelected?1.2:
1),color:(i,o,s)=>i.symbol?Yb:s.hasHighlighted&&!o.isHighlighted&&f.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,o,s)=>o.isSelected?e().select:i.symbol?Yb:s.hasHighlighted&&!o.isHighlighted&&f.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...t?{image:(i,o,s)=>i.symbol?s.hasHighlighted&&!o.isHighlighted&&f.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>f.presenting?20:Math.max(11,i.labelPlanSize||i.labelSize||14),labelColor:(i,o,s)=>s.hasHighlighted&&!o.isHighlighted?e().muted:e().text,labelPosition:i=>bm(i.labelPlanPosition||"right"),labelVisibility:(i,o)=>(o.isHidden,"hidden"),visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHovered||o.isSelected||o.isHighlighted?
"topNodes":"nodes",backdropVisibility:(i,o)=>o.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,o)=>(i.size||1)*(o.isHighlighted||o.isPath?2:1),color:a,gapColor:(i,o,s)=>i.dashed&&!o.isPath?"rgba(0,0,0,0)":a(i,o,s),head:(i,o)=>n()?"none":i.head||"none",tail:(i,o)=>n()?"none":i.tail||"none",parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:i=>Math.max(11,i.labelPlanSize||i.labelSize||11),labelVisibility:(i,o)=>o.isHighlighted||o.isPath?"visible":i.labelPlanShow===!1?"hidden":"visible",labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelB\
ackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,o)=>o.isHighlighted||o.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:N.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:f.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:f.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!1,edgeLabelAnchors:"allNodes",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),t&&G.getCamera().on("updated",i=>{let o=hp(f.style.symbols,i.ratio);o!==(f.fieldLevel||0)&&(f.fieldLevel=
o,N.forEachNode(Qe))});{let i=null;G.getCamera().on("updated",()=>{N.size<=5e3||N.size>5e4||(G.getSetting("enableEdgeEvents")&&G.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>G.setSetting("enableEdgeEvents",!0),250))})}G.getCamera().on("updated",Xe),G.on("enterNode",({node:i})=>{f.hovered=i,r0(i),Xe()}),G.on("leaveNode",()=>{f.hovered=null,i0(),Xe()}),G.on("enterEdge",({edge:i})=>{f.hoveredEdge=i,r0(i),Xe()}),G.on("leaveEdge",()=>{f.hoveredEdge=null,i0(),Xe()}),G.on("clickNode",({node:i,event:o})=>{ht(i,o?.original?.shiftKey||o?.original?.metaKey||o?.original?.ctrlKey),f.layout.kind==="hyperbolic"&&!f.hyperDragged&&G0(i),f.hyperDragged=!1}),G.on("doubleClickNode",({node:i,event:o})=>{o?.preventSigmaDefault?.(),Qm(i)?os(dt(),i):qs([i])}),G.on("clickStage",({event:i})=>{
f.scale&&Td(i)||la()});let r=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let o=R("main").getBoundingClientRect();return[i.original.clientX-o.left,i.original.clientY-o.top]};G.on("rightClickNode",({node:i,event:o})=>{let[s,l]=r(o);xd(i,s,l)}),G.on("rightClickEdge",({edge:i,event:o})=>{let[s,l]=r(o);Sd(i,s,l)}),G.on("rightClickStage",({event:i})=>{let[o,s]=r(i);kd(o,s)}),G.on("nodeDragStart",({node:i})=>{WA(i),f.layout.kind==="hyperbolic"&&(f.hyperDrag={id:i,start:F0()})}),G.on("nodeDrag",({node:i})=>{f.layout.kind==="hyperbolic"&&f.hyperDrag?.id===i&&s0(i),Xe()}),G.on("nodeDragEnd",({node:i,allDraggedNodes:o})=>{if(f.layout.kind==="hyperbolic")f.hyperDrag&&s0(i),f.hyperDragged=!0,f.hyperDrag=null;else if(mC(o),R("#pin-on-drag").checked)for(let s of o)bi(s,!0);f.scale&&js(),
Xe()}),f.scale&&Bs.rendererChanged()}function Ye(){G.setNodesState(N.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),G.setEdgesState(N.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,t=new Set;if(f.pathIds){for(let a of f.pathIds.nodeIds)N.hasNode(a)&&e.add(a);for(let a of f.pathIds.linkIds)N.hasEdge(a)&&(t.add(a),G.setEdgeState(a,{isPath:!0}))}if(f.insightIds){for(let a of f.insightIds.nodeIds)N.hasNode(a)&&e.add(a);for(let a of f.insightIds.linkIds)N.hasEdge(a)&&(t.add(a),G.setEdgeState(a,{isPath:!0}))}else{for(let a of f.selected){if(!N.hasNode(a))continue;let r=Tc(N,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>t.add(i))}if(f.selectedLinks){for(let a of f.selectedLinks)if(N.hasEdge(a)){t.add(a);let[r,i]=N.extremities(a);e.add(r),e.add(i),G.setEdgeState(a,{isPath:!0})}}}e.size&&
G.setNodesState([...e],{isHighlighted:!0}),t.size&&G.setEdgesState([...t],{isHighlighted:!0});let n=[...f.selected].filter(a=>N.hasNode(a));n.length&&G.setNodesState(n,{isSelected:!0}),f.hlSets={nodes:e,edges:t},f.map.hlDirty=!0,rC(),XA(),f.core&&Za(),Xe()}function Ai(){f.insightIds=null,f.insightKey=null}function ht(e,t=!1){t||(f.selected.clear(),f.selectedLinks.clear()),f.selected.has(e)&&t?f.selected.delete(e):f.selected.add(e),f.pathIds=null,Ai(),Ye()}function Vd(e,t=!1){let n=(Array.isArray(e)?e:[e]).filter(a=>N.hasEdge(a));t||(f.selected.clear(),f.selectedLinks.clear());for(let a of n)f.selectedLinks.has(a)&&t?f.selectedLinks.delete(a):f.selectedLinks.add(a);f.pathIds=null,Ai(),Ye()}function Ci(e,t=!1){t||(f.selected.clear(),f.selectedLinks.clear());for(let n of e)N.hasNode(n)&&f.selected.
add(n);f.pathIds=null,Ai(),Ye()}function la(){f.selected.clear(),f.selectedLinks.clear(),f.pathIds=null,Ai(),Ye()}function b0(){if(N.order>2e4)return te("Select all is capped at 20,000 visible nodes");f.selected=new Set(N.filterNodes(e=>!G.getNodeState(e).isHidden)),f.selectedLinks.clear(),Ai(),Ye()}function nl(e){let t=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(t)?null:t}function NA(e){let t=N.getNodeAttribute(e,"item");if(f.supernodeHidden?.has(e)||f.scale?.hidden.has(e)||f.hiddenTypes.has(t.type)||f.manualHidden?.has(e)||f.core?.isolate&&!f.core.isolate.has(e))return!0;if(f.er.view!=="all"){let n=t.type==="Entity"&&String(e).startsWith("er:");if(f.er.view==="records"?n:!n&&f.er.recEntity.has(e))return!0}if(f.where.length&&!f.where.every(n=>FA(n,t))||!Iv(f.designer,t,e)||f.
nbSet&&!f.nbSet.has(e))return!0;for(let n of f.collapsed.values())if(n.has(e))return!0;if(f.timeCut!=null){let n=nl(t);if(n!=null&&n>f.timeCut)return!0}return!1}var FA=Xb;function zA(){let e=f.neighborhood;if(!e){f.nbSet=null;return}let t=new Set(e.ids.filter(a=>N.hasNode(a))),n=[...t];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of n)N.forEachEdge(i,(o,s,l,c)=>{let u=s.item.type;if(f.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===i?c:l;t.has(d)||(t.add(d),r.push(d))});n=r}f.nbSet=t}function we(){zA();let e=[],t=[];N.forEachNode(r=>(NA(r)?e:t).push(r)),e.length&&G.setNodesState(e,{isHidden:!0}),t.length&&G.setNodesState(t,{isHidden:!1});let n=[],a=[];if(N.forEachEdge((r,i,o,s)=>{let l=i.item;(f.timeCut!=null&&(nl(l)??0)>f.timeCut||G.getNodeState(o).isHidden||
G.getNodeState(s).isHidden||f.hiddenEdgeTypes?.has(l.type)||f.core?.isolateLinks&&!f.core.isolateLinks.has(r)||!f.er.possible&&l.type==="POSSIBLY_SAME"?n:a).push(r)}),n.length&&G.setEdgesState(n,{isHidden:!0}),a.length&&G.setEdgesState(a,{isHidden:!1}),f.hideIsolated){let r=new Map;for(let o of a){let[s,l]=N.extremities(o);r.set(s,1),r.set(l,1)}let i=N.filterNodes(o=>!G.getNodeState(o).isHidden&&!r.has(o)&&!f.selected.has(o));i.length&&G.setNodesState(i,{isHidden:!0})}for(let r of f.selected)G.getNodeState(r)?.isHidden&&!f.scale?.hidden.has(r)&&f.selected.delete(r);f.scale&&(f.scale.visCount=t.length-(f.hideIsolated,0),Ad(a)&&G.setEdgesState(a,{isHidden:!0})),al(),Xd(),f.map.dirty=!0,f.core&&(vd(),ui()),f.matrixOpen&&Ri(),f.projectionOpen&&Jn(cn())}function x0(e){f.undo.push({kind:"filter",
hiddenTypes:new Set(f.hiddenTypes)}),f.hiddenTypes.has(e)?f.hiddenTypes.delete(e):f.hiddenTypes.add(e),we()}var Ld=null;function al(){Ld||(Ld=requestAnimationFrame(()=>{Ld=null;let e=new Map,t=new Set;N.forEachNode((a,r)=>{t.add(r.type),(!G?.getNodeState(a).isHidden||f.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(G?.getNodeState(a).isHidden?0:1))});for(let a of f.hiddenTypes)t.has(a)&&e.set(a,e.get(a)||0);let n=f.style.legend(new Map([...e].map(([a,r])=>[a,f.hiddenTypes.has(a)?1:r])));R("#legend-title").textContent=f.styleConfig?.legend?.title||"Types",R("#legend").innerHTML=n.map(a=>`<label class="legend-item ${f.hiddenTypes.has(a.type)?"off":""}" data-type="${Z(a.type)}"><input type="checkbox" ${f.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&f.symbols.img(a.symbol)?`<i\
mg class="lg-sym" src="${f.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${Z(a.type)}</span><span class="lc">${f.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var Z=e=>String(e).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),gi=null;function OA(){return gi||(gi=new Worker("/explore/layout.worker.js",{type:"module"}),gi.onmessage=BA,gi)}var zd=0,Qa=null,GA=0,S0=[];function BA({data:e}){if(e.type==="error")return te("Layout error: "+e.message);if(e.runId!==zd||!Qa)return;if(!e.done&&Qa.length>3e3){let n=performance.now();if(n-(f.lastStreamApply||0)<750)return;f.lastStreamApply=n}let t=new Map;if(Qa.forEach((n,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&
N.hasNode(n)&&!f.pinned.has(n)&&t.set(n,{x:r,y:i})}),w0(t,e.done?f.layout.durationMs:Math.min(f.layout.durationMs,180)),tr("layout",e.done?`${f.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${f.layout.kind} ${Math.round(e.progress*100)}%`),f.scale&&(St("layout",e.done?!1:e.progress,`Layout (${f.layout.kind})`),e.done&&(f.scale.lastLayout={kind:f.layout.kind,ms:e.ms,nodes:Qa.length},setTimeout(()=>js(),(f.layout.animate?f.layout.durationMs:0)+30))),e.done){f.metrics.lastLayoutMs=e.ms,f.metrics.layoutRuns++,f.metrics.layoutDone=!0,Qa=null,S0.splice(0).forEach(i=>i());let a=f.lastLayoutFull&&f.map.mode!=="map",r=f.layout.animate?(f.layout.durationMs||400)+40:20;setTimeout(()=>{a&&f.layout.kind==="hyperbolic"?O0():a&&f.layout.kind==="embedding"?pC():a&&rr(N.filterNodes(
i=>!G.getNodeState(i).isHidden),!1),f.routeScale=null,ll()},r)}}function Ke({full:e=!1}={}){if(!ri(f.map.mode).run){f.metrics.layoutSkipped++,f.metrics.layoutDeferred=!0;return}f.metrics.layoutDeferred=!1,f.metrics.layoutDone=!1;let t=N.filterNodes(d=>!G.getNodeState(d).isHidden);if(!t.length)return;let n=new Set(t),a=!e&&f.layout.incremental,r=a?"force":f.layout.kind,i=f.layout.levelProperty||f.layout.orderBy&&!["type","insertion"].includes(f.layout.orderBy)||r==="community"&&f.layout.groupBy&&f.layout.groupBy!=="louvain"&&f.layout.groupBy!=="encoding",o=r==="community"&&(f.layout.groupBy==="encoding"||!f.layout.groupBy)&&f.enc?.color?.kind==="categorical"?f.enc.color.values:null,s=t.map(d=>{let h=N.getNodeAttributes(d),p=h.item,g={id:d,type:h.type,label:h.label,...i?{properties:p.properties}:
{}};if(r==="timeline"){let y=f.layout.timeProperty?p.properties?.[f.layout.timeProperty]:p.eventTime??p.properties?.date??p.properties?.time??p.updatedAt,m=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(m)&&(g.time=m)}else if(r==="geo"){let y=Hu(p);y&&(g.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(d);y!=null&&(g.group=y)}return g});if(!a&&t.length>5e3){let d=Kb(r,t.length,0);tr("layout",`${r} on ${t.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];N.forEachEdge((d,h,p,g)=>{n.has(p)&&n.has(g)&&l.push([p,g])});let c={};for(let d of t){let h=N.getNodeAttributes(d);Number.isFinite(h.x)&&h.placed!==!1&&(c[d]=[h.x,h.y])}let u=a?"force":f.layout.kind;f.lastLayoutFull=!a,Qa=t,zd++,GA=performance.now(),OA().
postMessage({type:"run",runId:zd,nodes:s,links:l,options:{...f.layout,kind:u,incremental:a,groupBy:f.layout.groupBy==="encoding"?o?null:"louvain":f.layout.groupBy||(o?null:"louvain"),wrong:!!f.core?.config?.scaleUiWrong},prev:a||f.pinned.size?c:Object.fromEntries([...f.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...f.pinned],newIds:[...f.newNodes]}),f.newNodes.clear()}var Md=null;function k0(){if(!f.playbackPlaying){if(!ri(f.map.mode).run){f.metrics.layoutDeferred=!0;return}Md||(Md=setTimeout(()=>{Md=null,Ke({full:!1})},120))}}var Ht=null;function w0(e,t){if(!f.layout.animate||f.metrics.degraded||t<=0){for(let[a,r]of e)N.hasNode(a)&&N.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let n=new Map;for(let a of e.keys()){let r=N.getNodeAttributes(a);n.set(a,{x:Number.isFinite(r.x)?
r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}Ht={from:n,target:e,t0:performance.now(),d:t}}function $A(e){if(!Ht)return;let t=Math.min(1,(e-Ht.t0)/Ht.d),n=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(let[a,r]of Ht.target){if(!N.hasNode(a)||f.pinned.has(a))continue;let i=Ht.from.get(a);N.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*n,y:i.y+(r.y-i.y)*n,placed:!0})}t>=1&&(Ht=null),f.scale?.active&&(f.scale.geomDirty=!0)}function WA(e){Ht&&Ht.target.delete(e)}function T0(e){let t=[],n=[];N.forEachNode((p,g)=>{Number.isFinite(g.x)&&g.placed!==!1&&(t.push(g.x),n.push(g.y))});let a=t.length;t.sort((p,g)=>p-g),n.sort((p,g)=>p-g);let r=(p,g)=>p[Math.min(p.length-1,Math.floor(g*p.length))],i=r(t,.02),o=r(t,.98),s=r(n,.02),l=r(n,.98),c=a?(i+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-i,l-s)/2:50,h=a?Math.max(
1,d/Math.sqrt(a+1)):10;for(let p of e){if(!N.hasNode(p))continue;let g=0,y=0,m=0;N.forEachNeighbor(p,(b,x)=>{Number.isFinite(x.x)&&x.placed!==!1&&(g+=x.x,y+=x.y,m++)});let v=Math.random()*Math.PI*2;m?N.mergeNodeAttributes(p,{x:g/m+Math.cos(v)*h,y:y/m+Math.sin(v)*h,placed:!0}):N.mergeNodeAttributes(p,{x:c+Math.cos(v)*(d+h*3),y:u+Math.sin(v)*(d+h*3),placed:!0})}}function bi(e,t){t?f.pinned.add(e):f.pinned.delete(e),Qe(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...f.pinned].filter(n=>N.hasNode(n)).map(n=>[n,[N.getNodeAttribute(n,"x"),N.getNodeAttribute(n,"y")]]))))}var pi=null;async function UA({focus:e=f.core?.scope==="focus"}={}){f.scale&&St("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let t=performance.now(),{sessionId:n,snapshot:a}=await fe(
"/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>f.scale&&St("snapshot",!1));f.metrics.fetchMs=performance.now()-t,f.sessionId=n,qd(a),pi?.close(),pi=new EventSource(`/api/explore/session/${n}/events`),pi.addEventListener("delta",r=>f.queue.push(JSON.parse(r.data))),pi.onopen=()=>tr("live","live"),pi.onerror=()=>tr("live","reconnecting\u2026")}function qd(e){let t=JSON.parse(localStorage.getItem("explore.pins")||"{}"),n=new Map(Object.entries(t).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&G,r=f.metrics.phases={t0:performance.now()};a&&(G.kill(),G=null),ua.loadSnapshot(e,n),r.store=performance.now()-r.t0,Ym(dt()),f.sizeScale=v0(N.order),a&&Hd(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(t))N.hasNode(l)&&f.pinned.add(l);let i=N.filterNodes((l,c)=>!c.
placed);f.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,c)=>N.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),f.dirtyStyle.clear(),Vt(),r.style=performance.now()-r.t0,we(),r.visibility=performance.now()-r.t0,ri(f.map.mode,{view:ke.get("view"),present:ke.get("present")==="1"}).run?Ke({full:!0}):(f.metrics.layoutSkipped++,f.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,A0()}async function jA(){let e=await fe(`/api/explore/session/${f.sessionId}/resync`,{});qd(e),te("Resynced after a delta gap")}function HA(){if(!f.queue.length)return;let e=f.queue.splice(0),t=performance.now();for(let r of e){if(ua.applyDelta(r).resync){f.queue.length=0,jA();return}f.lag=r.lag||f.lag}let n=[...f.newNodes].filter(r=>N.hasNode(r)&&!N.getNodeAttribute(
r,"placed"));T0(n);for(let r of f.dirtyStyle)N.hasNode(r)?Qe(r):N.hasEdge(r)&&ar(r);for(let r of n)Qe(r);f.dirtyStyle.clear(),f.er.enabled&&EC(e),n.length?(we(),k0()):Xd(),f.selected.size&&Ye(),Xe();let a=performance.now()-t;f.metrics.deltaApplyMs.push(a),f.metrics.deltaApplyMs.length>200&&f.metrics.deltaApplyMs.shift(),A0()}function rl(e){let t=e.trim().toLowerCase();if(!t)return[];let n=N.filterNodes((a,r)=>!G.getNodeState(a).isHidden&&[a,sn(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(t)));return f.selected=new Set(n),f.selectedLinks.clear(),f.pathIds=null,Ye(),n.length&&Vs(n[0]),R("#search-info").textContent=n.length?`${n.length} in view`:'no match in view \u2014 try "graph"',n}function Vs(e){let t=G.getNodeDisplayData(
e);t&&G.getCamera().animate({x:t.x,y:t.y,ratio:Math.min(G.getCamera().ratio,.35)},{duration:500})}async function Od(e){let t=await fe(`/api/explore/session/${f.sessionId}/search`,{text:e,limit:200});xi(t.items),R("#search-info").textContent=`${t.items.length} from graph${t.truncated?" (more\u2026)":""}`,setTimeout(()=>rl(e),50)}function xi(e){ua.addItems(e);let t=[...f.newNodes].filter(n=>N.hasNode(n)&&!N.getNodeAttribute(n,"placed"));T0(t),t.forEach(Qe),N.forEachEdge((n,a)=>{a.size==null&&ar(n)}),we(),t.length&&k0(),Xe()}var yi=null;async function qs(e,t=0){if(!t)return ut(e,{hops:1});for(let n of e)f.collapsed.has(n)&&f.collapsed.delete(n);we();try{let n=await fe(`/api/explore/session/${f.sessionId}/expand`,{ids:e,limit:Number(R("#expand-limit").value)||50,cursor:t});xi(n.items),yi=n.truncated?
{ids:e,cursor:n.nextCursor}:null,R("#more").hidden=!yi,te(`Expanded: ${n.items.filter(a=>a.kind==="node").length-e.length} neighbours${n.truncated?" (more available)":""}${n.warnings?.length?" \u2014 "+n.warnings.map(a=>a.message).join("; "):""}`)}catch(n){te("Expand failed: "+n.message)}}function E0(e){f.undo.push({kind:"collapse",collapsed:new Map([...f.collapsed].map(([t,n])=>[t,new Set(n)]))});for(let t of e){let n=new Set;N.forEachNeighbor(t,a=>{if(f.pinned.has(a)||f.selected.has(a)||e.includes(a))return;let r=!0;N.forEachNeighbor(a,i=>{i!==t&&!G.getNodeState(i).isHidden&&!n.has(i)&&(r=!1)}),r&&n.add(a)}),f.collapsed.set(t,n)}we()}async function _0(){if(f.core)return aa();let e=[...f.selected];if(e.length!==2)return te("Select exactly two nodes (shift-click) for a path");let t=await fe(
`/api/explore/session/${f.sessionId}/path`,{fromId:e[0],toId:e[1],directed:R("#path-directed").checked});if(!t.found){f.pathIds=null,te(t.message||"No path");return}xi(t.items),f.pathIds={nodeIds:t.nodeIds,linkIds:t.linkIds},f.selected.clear(),Ye(),te(`Path: ${t.linkIds.length} hops${t.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var er=null,Kd=null;function A0(){let e=1/0,t=-1/0;for(let n of ua.items.values()){let a=nl(n);a!=null&&(a<e&&(e=a),a>t&&(t=a))}e!==1/0&&(er=e,Kd=t,f.live&&(R("#time").value=1e3,R("#time-label").textContent="live",f.timeCut!=null&&(f.timeCut=null,Su(Be()))))}function Ks(){let e=Number(R("#time").value);f.live=e>=1e3,R("#live").checked=f.live,f.timeCut=f.live||er==null?null:er+(Kd-er)*(e/1e3),R("#time-label").textContent=f.timeCut==null?"live":new Date(
f.timeCut).toLocaleTimeString(),Su(Be()),tx()}function Be(){return{S:f,graph:N,store:ua,renderer:()=>G,applyVisibility:we,onTime:Ks,select:ht,selectLink:Vd,selectNodes:Ci,fitCamera:rr,toast:te,setMatrixOpen:ol,setProjectionOpen:e=>cn().setProjectionOpen(e),timeMin:()=>er,timeMax:()=>Kd,applyHighlight:Ye,label:e=>sn(N.getNodeAttribute(e,"item")),burstBands:_v,renderEventPlot:()=>ks(Be())}}function Xs(){let e=[];return N.forEachNode((t,n)=>{G.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e.sort((t,n)=>t.type.localeCompare(n.type)||t.label.localeCompare(n.label)||t.id.localeCompare(n.id))}function Si(e){f.linkedView=e;let t=R("#linked-view");if(!t)return;if(!e){t.hidden=!0,t.innerHTML="";return}let n=Fv(Xs(),[...f.selected]);t.hidden=!1,e==="tab\
le"?t.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${n.map(a=>`<tr class="${a.selected?"selected":""}" data-id="${Z(a.id)}"><td><button type="button" data-id="${Z(a.id)}">${Z(a.label)}</button></td><td>${Z(a.type)}</td></tr>`).join("")}</tbody></table>`:(t.innerHTML=M0(),D0(t));for(let a of t.querySelectorAll("button[data-id]"))a.onclick=()=>ht(a.dataset.id)}function C0(){let e=[];return N.forEachEdge((t,n,a,r)=>{G.getEdgeState(t).isHidden||G.getNodeState(a).isHidden||G.getNodeState(r).isHidden||e.push({source:a,target:r,type:n.item?.type||n.edgeType||""})}),e}function R0(e,t){return f.treeOpen||(f.treeOpen=new Map),f.treeOpen.has(e)?f.treeOpen.get(e):t}function VA(){let e=new Map(Xs().map(n=>[n.id,[]])),t=new Map(Xs().map(n=>[n.id,n]));for(let n of C0())!e.has(
n.source)||!e.has(n.target)||n.source===n.target||(e.get(n.source).push({id:n.target,label:t.get(n.target).label,type:t.get(n.target).type,rel:n.type||""}),e.get(n.target).push({id:n.source,label:t.get(n.source).label,type:t.get(n.source).type,rel:n.type||""}));for(let n of e.values())n.sort((a,r)=>a.label.localeCompare(r.label)||a.id.localeCompare(r.id));return e}function L0(e,t,n,a){let r=Ov(n,e.id,t),i=`${Z(e.label)}${e.rel?` <span class="muted">${Z(e.rel)}</span>`:""}${r.alreadyShown?' <span class="muted">already shown</span>':""}`,o=a.has(e.id)?"selected":"";if(r.alreadyShown||!r.children.length)return`<li class="${o}"><button type="button" data-id="${Z(e.id)}">${i}</button></li>`;let s=`branch:${[...t,e.id].join("/")}`,l=R0(s,!1)||a.has(e.id),c=l?r.children.map(u=>L0(u,[...t,e.id],n,
a)).join(""):"";return`<li class="${o}"><details data-tree="${Z(s)}"${l?" open":""}><summary><button type="button" data-id="${Z(e.id)}">${i}</button></summary>${c?`<ul>${c}</ul>`:""}</details></li>`}function M0(){let e=Bv(Gv(Xs(),C0()),[...f.selected]),t=VA(),n=new Set(f.selected);return e.map(a=>{let r=`type:${a.type}`,i=R0(r,!0)||a.nodes.some(o=>n.has(o.id)||o.children.some(s=>n.has(s.id)));return`<details data-tree="${Z(r)}"${i?" open":""}><summary>${Z(a.type)} (${a.nodes.length})</summary><ul>${a.nodes.map(o=>L0({...o,rel:""},[],t,n)).join("")}</ul></details>`}).join("")||'<p class="muted small">Nothing visible.</p>'}function il(){let e=zv({linkedView:"tree",designerTree:!0});e.linked&&Si("tree");let t=R("#designer-side");!e.designer&&t&&!t.hidden&&R("#designer-side-title")?.textContent===
"Tree"&&(t.hidden=!0,document.body.classList.remove("designer-open")),R("#linked-view")?.scrollIntoView({block:"nearest"})}function D0(e){for(let t of e.querySelectorAll("details[data-tree]"))t.addEventListener("toggle",()=>{if(f.treeOpen||(f.treeOpen=new Map),f.treeOpen.set(t.dataset.tree,t.open),t.open&&t.dataset.tree.startsWith("branch:")&&!t.querySelector(":scope > ul")){let n=t.closest("#linked-view, #designer-side-body");if(f.linkedView==="tree")Si("tree");else if(n){n.innerHTML=M0(),D0(n);for(let a of n.querySelectorAll("button[data-id]"))a.onclick=()=>ht(a.dataset.id)}}});e.querySelector(".selected")?.scrollIntoView({block:"nearest"})}function qA(){let e=[];return N.forEachNode((t,n)=>{G.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||"",color:n.
color})}),e}function KA(){let e=[];return N.forEachEdge((t,n,a,r)=>{G.getEdgeState(t).isHidden||G.getNodeState(a).isHidden||G.getNodeState(r).isHidden||e.push({source:a,target:r})}),e}function dt(){return{S:f,graph:N,renderer:()=>G,restyleNode:Qe,restyleEdge:ar,applyVisibility:we,select:ht,selectNodes:Ci,toast:te,scheduleLabelPlan:Xe,runAlgo:(...e)=>Mt(...e)}}function Gd(){return{S:f,graph:N,renderer:()=>G,applyHighlight:Ye,fitCamera:rr,toast:te,label:e=>sn(N.getNodeAttribute(e,"item"))}}function cn(){return{S:f,graph:N,get renderer(){return G},select:ht,selectNodes:Ci,clearSelection:la,visibleProjectionNodes:qA,visibleProjectionLinks:KA,renderProjectionView:()=>Jn(cn()),setProjectionOpen:e=>{e&&f.matrixOpen&&ol(!1),e&&f.eventsOpen&&Ua(Be(),!1),e&&f.historyOpen&&ja(Be(),!1),zm(cn(),e)}}}function XA(){
f.linkedView&&Si(f.linkedView),f.matrixOpen&&Ri(),f.projectionOpen&&Jn(cn());let e=R("#designer-side"),t=R("#designer-side-title")?.textContent;e&&!e.hidden&&t==="Table"&&$d("table"),e&&!e.hidden&&t==="Tree"&&il()}function YA(){let e=[];return N.forEachEdge((t,n,a,r)=>{if(G.getEdgeState(t).isHidden||G.getNodeState(a).isHidden||G.getNodeState(r).isHidden)return;let i=n.item||{};e.push({id:t,source:a,target:r,type:i.type||n.edgeType||"",directed:i.directed!==!1})}),e}function ZA(){let e=[];return N.forEachNode((t,n)=>{G.getNodeState(t).isHidden||e.push({id:t,label:n.label||t,type:n.nodeType||n.item?.type||""})}),e}function JA(e,t){if(f.communityResult?.values){let n=f.communityResult.values,a={};for(let r of e){let i=n instanceof Map?n.get(r.id):n[r.id];i!=null&&(a[r.id]=i)}if(Object.keys(a).
length)return a}return Ou(e,t,f.layout.seed??1)}function ol(e){if(f.matrixOpen=!!e,f.matrixOpen&&f.projectionOpen){f.projectionOpen=!1;let n=R("#projection-view");n&&(n.hidden=!0),document.body.classList.remove("projection-open")}f.matrixOpen&&f.eventsOpen&&Ua(Be(),!1),f.matrixOpen&&f.historyOpen&&ja(Be(),!1);let t=R("#matrix-view");t&&(t.hidden=!f.matrixOpen),document.body.classList.toggle("matrix-open",f.matrixOpen),G?.resize?.(),G?.refresh(),f.matrixOpen&&Ri()}function Zb(e){let t=e.label||e.id;return t.length>16?`${t.slice(0,15)}\u2026`:t}function QA(e,t){let n=t?118:18,a=t?118:18,r=Math.max(1,e),i=R("#matrix-scroll"),o=Math.max(160,(i?.clientWidth||320)-4),s=t?10:4,l=Math.floor((o-n)/r),c=Math.max(s,Math.min(16,l));return{labelBand:n,topBand:a,cell:c,n:r,size:n+r*c,height:a+r*c,showLabels:t}}
function eC(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l,size:c,height:u,showLabels:d}=a;for(let h=0;h<l;h++){let p=o+h*s;n.rows[h]&&(e.fillStyle="#FEF3C7",e.fillRect(0,p,c,s)),d?(e.fillStyle=n.rows[h]?"#92400E":r.text||"#111827",e.fillText(Zb(t[h]),4,p+s/2)):n.rows[h]&&(e.fillStyle="#D97706",e.fillRect(0,p,4,s))}for(let h=0;h<l;h++){let p=i+h*s;n.cols[h]&&(e.fillStyle="rgba(254, 243, 199, 0.7)",e.fillRect(p,0,s,u)),d?(e.save(),e.translate(p+s/2,o-4),e.rotate(-Math.PI/2),e.fillStyle=n.cols[h]?"#92400E":r.text||"#111827",e.fillText(Zb(t[h]),0,0),e.restore()):n.cols[h]&&(e.fillStyle="#D97706",e.fillRect(p,0,s,4))}}function tC(e,t,n,a,r,i){let o=Math.max(1,Math.floor(i*.18));if(t==="out"&&n){e.beginPath(),e.moveTo(a+o,r+o),e.lineTo(a+i-o,r+i/2),e.lineTo(a+o,r+i-o),e.closePath(),e.fill();return}
e.fillRect(a+o,r+o,i-o*2,i-o*2)}function nC(e,t,n,a,r){let{labelBand:i,topBand:o,cell:s,n:l}=a;for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=i+u*s,h=o+c*s;e.strokeStyle=r.dim||"#E3E7EE",e.strokeRect(d+.5,h+.5,s-1,s-1);let p=t.markAt(c,u);p&&(e.fillStyle=n.cells[c][u]?"#D97706":r.select||"#1F5FD1",tC(e,p,t.directed,d,h,s))}}function Ri(){let e=R("#matrix-view"),t=R("#matrix-canvas"),n=R("#matrix-note"),a=R("#matrix-readout");if(!e||!t||!f.matrixOpen)return;let r=ZA(),i=YA(),o=zu(i),s=f.matrixOrder==="community"?JA(r,i):null,l=Wv(r,i,f.matrixOrder,{communities:s,seed:f.layout.seed??1}),c=Uv(l,i,{directed:o}),u=jv(c,[...f.selected],[...f.selectedLinks||[]]);f.matrixModel=c,f.matrixMarks=u;let d=QA(l.length,Gu(l.length)),h=Math.max(1,window.devicePixelRatio||1);t.width=Math.round(d.size*h),t.
height=Math.round(d.height*h),t.style.width=`${d.size}px`,t.style.height=`${d.height}px`;let p=t.getContext("2d");p.setTransform(h,0,0,h,0,0);let g=f.style?.colors||{};if(p.fillStyle=g.background||"#F7F8FB",p.fillRect(0,0,d.size,d.height),p.font="11px system-ui, sans-serif",p.textBaseline="middle",eC(p,l,u,d,g),nC(p,c,u,d,g),f.matrixLayout=d,n){let m=o?"directed: row \u2192 column":"undirected",v=d.showLabels?"":" \xB7 labels on hover or selection";n.textContent=`${l.length} nodes \xB7 ${i.length} links \xB7 ${m} \xB7 order ${f.matrixOrder}${v}`}if(a&&!a.dataset.hold){let m=[...f.selected][0],v=m?l.find(b=>b.id===m):null;v?a.textContent=`${v.label} \xB7 ${v.type}`:a.textContent=d.showLabels?"Click a row, column or cell":"Hover or select to read a label"}let y=l.findIndex(m=>f.selected.has(
m.id));if(y>=0){let m=R("#matrix-scroll");m&&(m.scrollTop=Math.max(0,d.topBand+y*d.cell-m.clientHeight/3))}}function Jb(e){let t=R("#matrix-canvas"),n=f.matrixLayout;if(!t||!n)return null;let a=t.getBoundingClientRect(),r=e.clientX-a.left,i=e.clientY-a.top,{labelBand:o,topBand:s,cell:l,n:c}=n;if(r<0||i<0)return null;let u=Math.floor((r-o)/l),d=Math.floor((i-s)/l);return i<s&&u>=0&&u<c?{kind:"column",col:u,row:-1}:r<o&&d>=0&&d<c?{kind:"row",row:d,col:-1}:d>=0&&u>=0&&d<c&&u<c?{kind:"cell",row:d,col:u}:null}function Dd(e){let t=f.matrixModel,n=R("#matrix-readout");if(!t||!n)return;if(!e){n.textContent=Gu(t.order.length)?"Click a row, column or cell":"Hover or select to read a label";return}let a=s=>t.nodes[s];if(e.kind==="row"||e.kind==="column"){let s=a(e.kind==="row"?e.row:e.col);n.textContent=
s?`${s.label} \xB7 ${s.type}`:"";return}let r=a(e.row),i=a(e.col),o=t.cells[e.row][e.col];o.links.length?n.textContent=`${r.label} \u2192 ${i.label} \xB7 ${o.links.map(s=>s.type||"link").join(", ")}`:n.textContent=`${r.label} \xB7 ${i.label}`}function aC(){let e=R("#matrix-canvas"),t=R("#matrix-order");R("#view-matrix")&&(R("#view-matrix").onclick=()=>ol(!f.matrixOpen)),t&&(t.onchange=n=>{f.matrixOrder=Fu.includes(n.target.value)?n.target.value:"default",Ri()}),e&&(e.addEventListener("mousemove",n=>Dd(Jb(n))),e.addEventListener("mouseleave",()=>Dd(null)),e.addEventListener("click",n=>{let a=Jb(n),r=Hv(f.matrixModel,a),i=n.shiftKey||n.metaKey||n.ctrlKey;r.kind==="link"?Vd(r.linkIds,i):r.nodeIds.length===1?ht(r.nodeIds[0],i):r.nodeIds.length&&Ci(r.nodeIds,i),Dd(a)}))}function rC(){if(queueMicrotask(
Y0),(!f.selected.size||![...f.selected][0]||!N.hasNode([...f.selected][0]))&&f.selectedLinks?.size){let a=[...f.selectedLinks][0];if(N.hasEdge(a)){let r=N.getEdgeAttribute(a,"item")||{},[i,o]=N.extremities(a);R("#details").innerHTML=`<h3>${Z(r.label||r.type||"Link")}</h3><p class="muted">${Z(r.type||"")} \xB7 ${Z(i)} \u2192 ${Z(o)}</p>
        <table>${Iu({id:a,type:r.type,label:r.label||r.type||"",properties:r.properties}).map(s=>`<tr><th>${Z(s.name)}</th><td>${Z(s.value)}</td></tr>`).join("")}</table>`;return}}let e=[...f.selected][0];if(!e||!N.hasNode(e)){R("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}if(Zm(dt(),e))return;let t=N.getNodeAttribute(e,"item"),n=Iu({id:e,type:t.type,label:sn(t),properties:t.properties});R("#details").innerHTML=`<h3>${Z(sn(t))}</h3><p class="muted">${Z(t.type)} \xB7 v${t.version}${f.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${n.map(a=>`<tr><th>${Z(a.name)}</th><td>${Z(a.value)}</td></tr>`).join("")}</table>
    <p class="muted small">sources: ${t.sources.map(a=>Z(a.sourceId)).join(", ")}<br>degree ${N.degree(e)}</p>${f.core?bd(e):""}`}var Qb={};function tr(e,t){Qb[e]=t,R("#status").textContent=Object.entries(Qb).map(([n,a])=>`${n}: ${a}`).join("  \xB7  ")}function Xd(){let e=N.filterNodes(n=>!G.getNodeState(n).isHidden).length;R("#counts").textContent=`${e.toLocaleString()} / ${N.order.toLocaleString()} nodes \xB7 ${N.size.toLocaleString()} links`;let t=e>(f.style?.settings.autoClusterAbove||15e3);R("#banner").hidden=!t,t&&(R("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${f.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var e0;function te(e){let t=R(
"#toast");t.textContent=e,t.hidden=!1,clearTimeout(e0),e0=setTimeout(()=>t.hidden=!0,3500)}var t0=performance.now(),Id=0,Pd=0,n0=performance.now(),a0=0;function I0(e){let t=e-t0;if(t0=e,f.metrics.frameMs.push(t),f.metrics.frameMs.length>600&&f.metrics.frameMs.shift(),t>200?(f.metrics.degraded=!0,a0=e+2e3):e>a0&&(f.metrics.degraded=!1),Id+=t,Pd++,e-n0>500){f.metrics.fps=Math.round(1e3/(Id/Pd)),Id=0,Pd=0,n0=e;let n=Object.entries(f.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");R("#perf").textContent=`${f.metrics.fps} fps${f.metrics.degraded?" (degraded)":""} \xB7 delta ${(f.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${n?" \xB7 "+n:""}`}HA(),$A(e),f.map.view&&f.map.mode!=="graph"&&(f.map.dirty?In():f.map.hlDirty&&Z0()),requestAnimationFrame(
I0)}function P0(e){f.map.view&&(f.map.view.colors=Zs[e]||Zs.dark,f.map.view.basemap==="offline"?f.map.view.setBasemap("offline").then(()=>{f.map.dirty=!0,It=0}):f.map.view.recomputeGrid()),f.theme=e,localStorage.setItem("explore.theme",e),oa(f.styleConfig,!1),R("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function mi(){localStorage.setItem("explore.designer",JSON.stringify(f.designer))}function iC(){let e=new Set,t=new Set;return N.forEachNode((n,a)=>{a.item?.type&&e.add(a.item.type)}),N.forEachEdge((n,a)=>{a.item?.type&&t.add(a.item.type)}),{nodes:[...e].sort(),edges:[...t].sort()}}function Bd(){let e=iC(),t=R("#dz-node-type"),n=R("#dz-edge-type"),a=R("#dz-filter-type"),r=R("#dz-tag-filter");if(!t)return;t.innerHTML=e.nodes.map(o=>`<option>${o}</option>`).join(""),n.innerHTML=
e.edges.map(o=>`<option>${o}</option>`).join(""),a.innerHTML='<option value="">All types</option>'+e.nodes.map(o=>`<option ${o===f.designer.filterType?"selected":""}>${o}</option>`).join("");let i=[...new Set(Object.values(f.designer.tags||{}).flat())].sort();r.innerHTML='<option value="">All tags</option>'+i.map(o=>`<option ${o===f.designer.tagFilter?"selected":""}>${o}</option>`).join(""),R("#dz-label").value=f.designer.labelTemplate||"{label}",R("#dz-tooltip").value=f.designer.tooltipTemplate||"{label} \xB7 {type}"}function r0(e){let t=R("#designer-tip");if(!t||!e)return;let n=N.hasNode(e)?N.getNodeAttribute(e,"item"):N.hasEdge(e)?N.getEdgeAttribute(e,"item"):null,a=Du(f.designer.tooltipTemplate||"{label} \xB7 {type}",n);if(!a){t.hidden=!0;return}t.hidden=!1,t.textContent=a;let r=document.
querySelector("main").getBoundingClientRect(),i=N.hasNode(e)?G.getNodeDisplayData(e):null,o=i?G.framedGraphToViewport({x:i.x,y:i.y}):{x:24,y:24};t.style.left=`${Math.max(8,o.x+12)}px`,t.style.top=`${Math.max(8,o.y+12)}px`}function i0(){let e=R("#designer-tip");e&&(e.hidden=!0)}function $d(e){let t=R("#designer-side"),n=R("#designer-side-body");if(!t||!n)return;document.body.classList.add("designer-open"),t.hidden=!1,R("#designer-side-title").textContent=e==="tree"?"Tree":e==="table"?"Table":"Chart";let a=N.filterNodes(r=>!G.getNodeState(r).isHidden);if(e==="table")n.innerHTML=`<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${a.map(r=>`<tr class="${f.selected.has(r)?"selected":""}"><td><button type="button" data-id="${r}">${N.getNodeAttribute(r,"label")}</button></td><td>${N.
getNodeAttribute(r,"nodeType")||""}</td></tr>`).join("")}</tbody></table>`;else if(e==="tree"){il();return}else{let r=Nv(a.map(o=>N.getNodeAttribute(o,"item"))),i=Math.max(1,...r.map(o=>o[1]));n.innerHTML=r.map(([o,s])=>`<div class="dz-bar"><span>${o}</span><i style="width:${Math.round(120*s/i)}px"></i><b>${s}</b></div>`).join("")||'<p class="muted small">Nothing visible.</p>'}for(let r of n.querySelectorAll("button[data-id]"))r.onclick=()=>ht(r.dataset.id);G?.resize?.(),Xe()}function oC(){if(!R("#designer-section"))return;Bd(),R("#dz-apply-template").onclick=()=>{let t=R("#dz-node-type").value;t&&(f.designer.templates[t]={shape:R("#dz-shape").value,fontSize:Number(R("#dz-font").value)||13,color:R("#dz-color").value});let n=R("#dz-edge-type").value;n&&(f.designer.edgeTemplates[n]={color:R(
"#dz-edge-color").value}),f.designer.labelTemplate=R("#dz-label").value||"{label}",f.designer.tooltipTemplate=R("#dz-tooltip").value||"{label} \xB7 {type}",mi(),Vt(),we()},R("#dz-filter-type").onchange=t=>{f.designer.filterType=t.target.value,mi(),we()};let e=()=>{f.designer.filterProperty=R("#dz-filter-prop").value.trim(),f.designer.filterValue=R("#dz-filter-value").value.trim(),mi(),we()};R("#dz-filter-prop").onchange=e,R("#dz-filter-value").onchange=e,R("#dz-search").oninput=t=>{let n=t.target.value.trim().toLowerCase();f.designer.filterProperty=n?"label":"",f.designer.filterValue=n,we(),n&&rl(n)},R("#dz-tag-add").onclick=()=>{for(let t of f.selected)f.designer.tags=Pv(f.designer.tags,t,R("#dz-tag").value);mi(),Bd(),we()},R("#dz-tag-filter").onchange=t=>{f.designer.tagFilter=t.target.value,
mi(),we()},R("#dz-chart").onclick=()=>$d("chart"),R("#dz-tree").onclick=()=>il(),R("#dz-table").onclick=()=>{let t=document.querySelector('#x-drawer .dtabs button[data-d="table"]');t?t.click():$d("table")}}function sC(){R("#layout-kind").innerHTML=Lm.map(e=>`<option ${e===f.layout.kind?"selected":""}>${e}</option>`).join(""),R("#layout-kind").onchange=e=>{f.undo.push({kind:"layout",layout:{...f.layout}}),f.layout.kind=e.target.value,jt(),Vt(),Ke({full:!0})},R("#relayout").onclick=()=>Ke({full:!0}),R("#view-tree").onclick=()=>{f.linkedView==="tree"?Si(""):il()},R("#view-table").onclick=()=>Si(f.linkedView==="table"?"":"table"),aC(),Fm(cn()),Jm(dt()),lv(Be()),Av(Be());for(let e of["incremental","animate"])R("#"+e).checked=!!f.layout[e],R("#"+e).onchange=t=>{f.layout[e]=t.target.checked,jt()};
R("#layout-seed").value=f.layout.seed??1234,R("#layout-seed").onchange=e=>{f.layout.seed=Number(e.target.value)||1,jt(),Ke({full:!0}),f.projectionOpen&&Jn(cn())},R("#layout-time").value=f.layout.timeProperty||"",R("#layout-time").onchange=e=>{f.layout.timeProperty=e.target.value.trim()||null,jt(),f.layout.kind==="timeline"&&Ke({full:!0})},R("#layout-group").value=f.layout.groupBy||"",R("#layout-group").onchange=e=>{f.layout.groupBy=e.target.value.trim()||null,jt(),f.layout.kind==="community"&&Ke({full:!0})},R("#spacing").value=f.layout.spacing,R("#spacing").oninput=e=>{f.layout.spacing=Number(e.target.value),jt()},R("#orientation").value=f.layout.orientation,R("#orientation").onchange=e=>{f.layout.orientation=e.target.value,jt(),Vt(),f.layout.kind==="hierarchy"&&Ke({full:!0})},R("#edge-rou\
ting")&&(R("#edge-routing").value=f.layout.routing||"auto",R("#edge-routing").onchange=e=>{f.layout.routing=e.target.value,jt(),Vt()}),R("#roots-from-selection").onclick=()=>{f.layout.roots=[...f.selected],jt(),te(`Roots: ${f.layout.roots.length?f.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(f.layout.kind)&&Ke({full:!0})},R("#theme").onclick=()=>P0(f.theme==="dark"?"light":"dark"),R("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Od:rl)(e.target.value),e.key==="Escape"&&(e.target.value="",la())},R("#search-graph").onclick=()=>Od(R("#search").value),R("#pin").onclick=()=>{for(let e of f.selected)bi(e,!0);te(`Pinned ${f.selected.size}`)},R("#unpin").onclick=()=>{for(let e of f.selected)bi(e,!1)},R("#expand").onclick=()=>f.selected.size&&qs([...f.selected]),R("#more").
onclick=()=>yi&&qs(yi.ids,yi.cursor),R("#collapse").onclick=()=>f.selected.size&&E0([...f.selected]),R("#path").onclick=_0,R("#undo").onclick=o0,R("#legend").onclick=e=>{let t=e.target.closest(".legend-item");t&&(e.preventDefault(),x0(t.dataset.type))},R("#time").oninput=Ks,R("#live").onchange=e=>{f.live=e.target.checked,f.live&&(R("#time").value=1e3,Ks()),kt()},R("#style-edit").onclick=()=>{R("#style-dialog").showModal(),R("#style-json").value=JSON.stringify(f.styleConfig,null,2)},R("#style-apply").onclick=e=>{e.preventDefault();let t;try{t=JSON.parse(R("#style-json").value)}catch(n){R("#style-warnings").textContent="Not valid JSON: "+n.message;return}oa(t)},R("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await g0(),R("#style-json").value=JSON.
stringify(f.styleConfig,null,2)},R("#style-download").onclick=e=>{e.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(f.styleConfig,null,2)],{type:"application/json"})),t.download=`style-config.v${f.styleConfig.version}.json`,t.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&la(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),b0()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),o0()),e.key==="/"&&(e.preventDefault(),R("#search").focus()))})}function jt(){localStorage.setItem("explore.layout",JSON.stringify(f.layout))}function o0(){let e=f.undo.pop();if(!e)return te("Nothing to undo");e.kind==="layout"&&(f.layout=e.layout,$0(),jt(),Vt(),Ke({full:!0})),e.kind==="f\
ilter"&&(f.hiddenTypes=e.hiddenTypes,we()),e.kind==="collapse"&&(f.collapsed=e.collapsed,we()),e.kind==="hidden"&&(f.manualHidden=e.hidden,we()),e.kind==="neighborhood"&&(f.neighborhood=e.neighborhood,we())}function sl({positions:e=!1}={}){let t=G.getCamera().getState(),n={version:1,layout:{...f.layout},positions:e?Object.fromEntries(N.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+N.getNodeAttribute(a,"x").toFixed(3),+N.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...f.hiddenTypes],hiddenLinkTypes:[...f.hiddenEdgeTypes],where:f.where,neighborhood:f.neighborhood,hideIsolated:f.hideIsolated,hiddenIds:[...f.manualHidden||[]]},analysis:f.enc?Object.fromEntries(Object.entries(f.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.
request.scopeKind}])):null,style:f.styleUrl?{url:f.styleUrl}:{inline:f.styleConfig},theme:f.theme,camera:{x:t.x,y:t.y,ratio:t.ratio,angle:t.angle||0},selection:[...f.selected],pinned:[...f.pinned],time:{live:f.live,cut:f.live?null:Number(R("#time").value)},processor:{size:f.pm.size,alerts:f.pm.alerts},map:cb(ul(),{mode:f.map.mode,camera:f.map.view?f.map.view.getCamera():f.map.camera||null})};return f.currentView?.state?.presenter&&(n.presenter=f.currentView.state.presenter),n}function lC(e=15e3){return new Promise(t=>{let n=setTimeout(t,e);S0.push(()=>{clearTimeout(n),t()})})}var N0=e=>new Promise(t=>setTimeout(t,e));function rr(e,t=!0){G.refresh();let n=e.map(l=>G.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!n.length)return t?G.getCamera().reset({duration:400}):G.getCamera().
setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of n)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.35,Math.max(r-a,o-i)*1.4)),angle:0};return t?G.getCamera().animate(s,{duration:450}):G.getCamera().setState(s)}var Nd=null;function cC(){let e=G.framedGraphToViewport({x:0,y:0}),t=G.framedGraphToViewport({x:1,y:0}),n=G.framedGraphToViewport({x:0,y:1});return{sx:t.x-e.x||1,sy:n.y-e.y||1}}function uC(e,t,n,a){let r=e.map(s=>G.framedGraphToViewport({x:s.x/a.sx,y:s.y/a.sy}));if(r.length<2)return r;let i=Yn(t,r[1]||r[0]),o=Yn(n,r[r.length-2]||r[r.length-1]);if(r[0]={...r[0],x:i.x,y:i.y,side:i.side},r[r.length-1]={...r[r.length-1],x:o.x,y:o.y,side:o.side},r.length>2&&f.layout.kind!=="cir\
cular"){Math.abs(r[1].x-r[0].x)<Math.abs(r[1].y-r[0].y)?r[1]={...r[1],x:r[0].x}:r[1]={...r[1],y:r[0].y};let s=r.length;Math.abs(r[s-2].x-r[s-1].x)<Math.abs(r[s-2].y-r[s-1].y)?r[s-2]={...r[s-2],x:r[s-1].x}:r[s-2]={...r[s-2],y:r[s-1].y}}return r}function ll(){if(!G||!f.style||f.map.mode==="map"){let g=document.querySelector("#edge-label-layer");g&&g.getContext("2d")?.clearRect(0,0,g.width,g.height);return}let e=[],t=[],n=[],a=[];(f.layout.kind==="embedding"||!f.routeScale)&&(f.routeScale=cC());let r=f.routeScale,i=f.layout.kind==="embedding"?Yd():1;N.forEachNode((g,y)=>{if(G.getNodeState(g).isHidden)return;let m=G.getNodeDisplayData(g);if(!m)return;let v=G.framedGraphToViewport({x:m.x,y:m.y}),b=y.labelSize||13,x={id:g,x:v.x,y:v.y,r:m.size||y.size||6,label:y.label,name:y.label,type:y.nodeType||
y.item?.type||"",fontSize:b,priority:(f.selected.has(g)||f.insightIds?.nodeIds?.includes(g)?1e3:0)+(f.hovered===g?800:0)+(y.size||6)};if(x.block=st(x,x.fontSize),f.layout.kind==="embedding"){let w=Im(b,x.block,i);x.fontSize=w.fontSize,x.block={x:x.x-w.w/2,y:x.y-w.h/2,w:w.w,h:w.h}}e.push(x);let k=m.x*r.sx,S=m.y*r.sy;a.push({id:g,x:k,y:S,block:{x:k-x.block.w/2,y:S-x.block.h/2,w:x.block.w,h:x.block.h}})});let o=new Map(e.map(g=>[g.id,g])),s=new Map(a.map(g=>[g.id,g])),l=[];f.layout.kind==="bundle"&&N.forEachEdge((g,y,m,v)=>{if(G.getEdgeState(g).isHidden)return;let b=o.get(m),x=o.get(v);!b||!x||l.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,group:y.item?.type||y.edgeType||m})});let c=f.layout.kind==="bundle"?Cv(l):null;N.forEachEdge((g,y,m,v)=>{if(G.getEdgeState(g).isHidden)return;let b=o.get(m),x=o.
get(v),k=s.get(m),S=s.get(v);if(!b||!x||!k||!S)return;let w=c?.get(g);if(!w){let _=Nc({x:k.x,y:k.y},{x:S.x,y:S.y},{routing:f.layout.routing||"auto",layoutKind:f.layout.kind,orientation:f.layout.orientation,sourceRadius:Math.max(k.block.w,k.block.h)/2,targetRadius:Math.max(S.block.w,S.block.h)/2,sourceBox:k.block,targetBox:S.block,obstacles:a.map(T=>T.block),sourceId:m,targetId:v,edgeType:y.item?.type||y.edgeType||"",center:f.layout.kind==="circular"?{x:a.reduce((T,C)=>T+C.x,0)/Math.max(1,a.length),y:a.reduce((T,C)=>T+C.y,0)/Math.max(1,a.length)}:null});w=uC(_,b.block,x.block,r)}let E=G.getEdgeState(g);n.push({id:g,points:w,color:y.color,dashed:!!y.dashed,arrow:y.head==="arrow"||y.head==="both",width:(y.size||1)*(E.isHighlighted||E.isPath?2:1),highlight:!!(E.isHighlighted||E.isPath)}),y.label&&
t.push({id:g,x1:b.x,y1:b.y,x2:x.x,y2:x.y,points:w,label:y.label,fontSize:y.labelSize||11})});let u=[...f.selected,...f.insightIds?.nodeIds||[],...f.hovered?[f.hovered]:[]],d=N.filterEdges((g,y,m,v)=>{let b=G.getEdgeState(g);return b.isHighlighted||b.isPath||g===f.hoveredEdge?!0:!!(f.hovered&&(m===f.hovered||v===f.hovered))}),h=n.map(g=>({...g,source:N.source(g.id),target:N.target(g.id)})),p=Sm({nodes:e,edges:t,forceNodes:u,forceEdges:d,blocks:!0,avoid:um(h,9)});if(f.layout.kind==="embedding"){let g=new Map(e.map(y=>[y.id,y]));for(let[y,m]of p.nodes){let v=g.get(y);v?.block&&(m.block=v.block,m.box=v.block,m.fontSize=v.fontSize)}}N.forEachNode(g=>{let y=p.nodes.get(g);N.hasNode(g)&&N.mergeNodeAttributes(g,{labelPlanShow:y?y.show:!1,labelPlanSize:y?.fontSize||11,labelPlanPosition:y?.position||
"right"})}),N.forEachEdge(g=>{let y=p.edges.get(g);N.mergeEdgeAttributes(g,{labelPlanShow:y?y.show:!1,labelPlanSize:y?.fontSize||11,labelPlanAngle:y?.angle??Wr({})})}),f.labelPlan={nodes:p.nodes.size,edgesShown:[...p.edges.values()].filter(g=>g.show).length,edges:p.edges.size,nodeShown:[...p.nodes.values()].filter(g=>g.show).length},f.labelPlanDetail=p,f.connectorPlan=lm(h),yC(f.connectorPlan,e),f.crossingCounts={...Pc(h),jumps:cm(f.connectorPlan),labelsOnCrossings:vC(p,f.connectorPlan)},G.refresh(),gC(p,t,e,f.connectorPlan)}function dC(){let e=document.querySelector("#edge-label-layer");if(e)return e;let t=document.querySelector("main");return t?(e=document.createElement("canvas"),e.id="edge-label-layer",t.appendChild(e),e):null}function hC(e,t,n){if(!t||t.length<2)return;let a=t[t.length-
1],r=t[t.length-2],i=a.x-r.x,o=a.y-r.y,s=Math.hypot(i,o)||1,l=i/s,c=o/s,u=-c,d=l;e.fillStyle=n,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(a.x-l*8+u*3.5,a.y-c*8+d*3.5),e.lineTo(a.x-l*8-u*3.5,a.y-c*8-d*3.5),e.closePath(),e.fill()}function fC(e,t,n){let a=t.points;if(!a||a.length<2)return;let r=t.highlight?f.style?.colors?.hover||"#D97706":t.color||f.style?.colors?.link||"#7A869B";e.save(),e.strokeStyle=r,e.lineWidth=Math.max(1.15,t.width||1.15),e.lineJoin="miter",e.lineCap="butt",t.dashed&&e.setLineDash([7,5]),e.beginPath(),e.moveTo(a[0].x,a[0].y);let i=t.jumps||[];if(f.layout.kind==="bundle"&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s],c=a[s+1];e.quadraticCurveTo(l.x,l.y,(l.x+c.x)/2,(l.y+c.y)/2)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else if(f.layout.kind==="circular"&&a.length===3)e.
quadraticCurveTo(a[1].x,a[1].y,a[2].x,a[2].y);else if(n&&a.length>2){for(let s=1;s<a.length-1;s++){let l=a[s-1],c=a[s],u=a[s+1],d=Math.hypot(c.x-l.x,c.y-l.y)||1,h=Math.hypot(u.x-c.x,u.y-c.y)||1,p=Math.min(8,d/2,h/2),g={x:c.x-(c.x-l.x)/d*p,y:c.y-(c.y-l.y)/d*p},y={x:c.x+(u.x-c.x)/h*p,y:c.y+(u.y-c.y)/h*p};e.lineTo(g.x,g.y),e.quadraticCurveTo(c.x,c.y,y.x,y.y)}let o=a[a.length-1];e.lineTo(o.x,o.y)}else for(let o=1;o<a.length;o++){let s=a[o-1],l=a[o],c=i.filter(d=>d.seg===o).sort((d,h)=>Math.abs(d.x-s.x)-Math.abs(h.x-s.x));if(!c.length||Math.abs(s.y-l.y)>1e-6){e.lineTo(l.x,l.y);continue}let u=l.x>=s.x?1:-1;for(let d of c){e.lineTo(d.x-u*d.radius,d.y);let h=d.up!==!1;u>0?e.arc(d.x,d.y,d.radius,Math.PI,0,h):e.arc(d.x,d.y,d.radius,0,Math.PI,!h)}e.lineTo(l.x,l.y)}e.stroke(),t.arrow&&hC(e,a,r),e.restore()}
function gC(e,t,n=[],a=[]){let r=dC();if(!r||!G)return;let i=document.querySelector("#canvas")||r.parentElement,o=i.clientWidth,s=i.clientHeight,l=window.devicePixelRatio||1;(r.width!==Math.round(o*l)||r.height!==Math.round(s*l))&&(r.width=Math.round(o*l),r.height=Math.round(s*l),r.style.width=o+"px",r.style.height=s+"px");let c=r.getContext("2d");if(c.setTransform(l,0,0,l,0,0),c.clearRect(0,0,o,s),f.map.mode==="map")return;if(f.layout.kind==="hyperbolic"&&G){let g=G.graphToViewport({x:0,y:0}),y=G.graphToViewport({x:1,y:0});c.save(),c.beginPath(),c.arc(g.x,g.y,Math.hypot(y.x-g.x,y.y-g.y),0,Math.PI*2),c.strokeStyle=f.style?.colors?.muted||"#94A3B8",c.lineWidth=1.25,c.stroke(),c.restore()}let u=new Map(t.map(g=>[g.id,g])),d=new Map(n.map(g=>[g.id,g]));c.textAlign="center",c.textBaseline="mid\
dle";let h=f.style?.colors?.text||"#111827",p=f.style?.colors?.panel||"#FFFFFF";if(f.communityGroups!==!1&&f.communityResult?.values){let g=[];for(let[y,m]of e.nodes){let v=m.block||m.box;v&&g.push({id:y,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let y of Wu(g,f.communityResult.values)){let m=y.hull?.length?y.hull:[{x:y.x,y:y.y},{x:y.x+y.w,y:y.y},{x:y.x+y.w,y:y.y+y.h},{x:y.x,y:y.y+y.h}];c.beginPath(),c.moveTo(m[0].x,m[0].y);for(let v=1;v<m.length;v++)c.lineTo(m[v].x,m[v].y);c.closePath(),c.fillStyle=y.colour+"33",c.strokeStyle=y.colour,c.lineWidth=2,c.fill(),c.stroke()}}if(Mc(f.layout.routing||"auto",f.layout.kind)){let g=$r(f.layout.routing||"auto",f.layout.kind)==="rounded";for(let y of a)fC(c,y,g)}if(f.enc?.size){let g=f.enc.size;for(let[y,m]of e.nodes){let v=m.block||m.box;if(!v||!N.hasNode(
y))continue;let b=N.getNodeAttribute(y,"encSize");if(b==null)continue;let x=g.max>g.min?(b-g.min)/(g.max-g.min):.5,k=3+11*Math.max(0,Math.min(1,x));c.save(),c.strokeStyle=N.getNodeAttribute(y,"color")||"#64748B",c.lineWidth=1.25+1.75*Math.max(0,Math.min(1,x)),c.strokeRect(v.x-k,v.y-k,v.w+k*2,v.h+k*2),c.restore()}}for(let[g,y]of e.nodes){let m=d.get(g);if(!m)continue;let v=y.block||y.box,b=N.hasNode(g)&&N.getNodeAttribute(g,"color")||"#64748B",x=f.selected.has(g),k=N.hasNode(g)?N.getNodeAttribute(g,"encOpacity"):null,S=N.hasNode(g)?N.getNodeAttribute(g,"encBorder"):null;if(c.save(),c.globalAlpha=Number.isFinite(k)?k:1,c.fillStyle=p,c.strokeStyle=x?f.style?.colors?.select||"#D97706":b,c.lineWidth=x?Math.max(2.5,S||1.5):S||1.5,c.fillRect(v.x,v.y,v.w,v.h),c.strokeRect(v.x+.5,v.y+.5,v.w-1,v.h-1),
c.restore(),!y.show)continue;let w=ts(m),E=ns(m);c.save(),c.globalAlpha=Number.isFinite(k)?k:1,c.fillStyle=h,c.font=`${y.fontSize}px system-ui, sans-serif`;let _=f.layout.kind==="embedding"?Yd():1;zc(m,f.layout.kind==="embedding"?13:y.fontSize)?(c.fillText(w,v.x+v.w/2,v.y+v.h/2-6*_),c.fillStyle=f.style?.colors?.muted||"#5B6475",c.font=`${f.layout.kind==="embedding"?Math.max(1,11*_):Math.max(11,y.fontSize-1)}px system-ui, sans-serif`,c.fillText(E,v.x+v.w/2,v.y+v.h/2+8*_)):c.fillText(w,v.x+v.w/2,v.y+v.h/2),c.restore()}if(f.communityGroups!==!1&&f.communityResult?.values){let g=[];for(let[y,m]of e.nodes){let v=m.block||m.box;v&&g.push({id:y,x:v.x+v.w/2,y:v.y+v.h/2,w:v.w,h:v.h})}for(let y of Wu(g,f.communityResult.values)){let m=`${y.label} \xB7 ${y.count}`,v=y.hull?.length?y.hull.reduce((k,S)=>k+
S.x,0)/y.hull.length:y.x+y.w/2,b=y.hull?.length?y.hull.reduce((k,S)=>k+S.y,0)/y.hull.length:y.y+y.h/2;c.font="bold 13px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle";let x=c.measureText(m).width;c.fillStyle=f.style?.colors?.panel||"#FFFFFF",c.fillRect(v-x/2-5,b-9,x+10,18),c.strokeStyle=y.colour,c.lineWidth=1.5,c.strokeRect(v-x/2-4.5,b-8.5,x+9,17),c.fillStyle=y.colour,c.fillText(m,v,b)}}for(let[g,y]of e.edges){if(!y.show)continue;let m=u.get(g);if(!m)continue;let v=y.angle??Wr(m),b=f.style?.colors?.labelBg||"rgba(255,255,255,0.88)";c.save(),c.translate(y.box.x+y.box.w/2,y.box.y+y.box.h/2),c.rotate(v),c.font=`${y.fontSize}px system-ui, sans-serif`,c.fillStyle=b,c.fillRect(-y.box.w/2-3,-y.box.h/2-2,y.box.w+6,y.box.h+4),c.fillStyle=h,c.fillText(m.label,0,0),c.restore()}}function F0(){
let e=new Map;return N.forEachNode((t,n)=>{Number.isFinite(n.x)&&Number.isFinite(n.y)&&e.set(t,{x:n.x,y:n.y})}),e}function z0(e){for(let[t,n]of e)N.hasNode(t)&&N.mergeNodeAttributes(t,{x:n.x,y:n.y,placed:!0});G?.refresh(),O0(),Xe()}function Yd(){if(!G)return 1;let e=G.graphToViewport({x:0,y:0}),t=G.graphToViewport({x:100,y:0});return Math.abs(t.x-e.x)/100||1}function pC(){if(!G)return;G.refresh();let e=N.filterNodes(y=>!G.getNodeState(y).isHidden);if(!e.length)return;let t=1/0,n=-1/0,a=1/0,r=-1/0,i=0,o=0;for(let y of e){let m=N.getNodeAttribute(y,"x"),v=N.getNodeAttribute(y,"y"),b=st({x:0,y:0,label:N.getNodeAttribute(y,"label"),name:N.getNodeAttribute(y,"label"),type:N.getNodeAttribute(y,"nodeType")||"",fontSize:13},13);i=Math.max(i,b.w),o=Math.max(o,b.h),t=Math.min(t,m),n=Math.max(n,m),a=
Math.min(a,v),r=Math.max(r,v)}let s=G.getContainer().querySelector("canvas")||G.getContainer(),l=Math.max(1,s.clientWidth||s.width||900),c=Math.max(1,s.clientHeight||s.height||700),u=Dm({x0:t,x1:n,y0:a,y1:r,maxW:i,maxH:o,viewW:l,viewH:c}),d=Yd(),h=G.getCamera().getState(),p=G.graphToViewport({x:(t+n)/2,y:(a+r)/2}),g=G.viewportToFramedGraph(p);G.getCamera().setState({x:g.x,y:g.y,ratio:Math.max(.02,h.ratio*d/u),angle:0})}function O0(){if(!G)return;G.refresh();let e=[[1.08,0],[-1.08,0],[0,1.08],[0,-1.08]].map(([i,o])=>G.viewportToFramedGraph(G.graphToViewport({x:i,y:o}))),t=1/0,n=-1/0,a=1/0,r=-1/0;for(let i of e)t=Math.min(t,i.x),n=Math.max(n,i.x),a=Math.min(a,i.y),r=Math.max(r,i.y);G.getCamera().setState({x:(t+n)/2,y:(a+r)/2,ratio:Math.max(.08,Math.max(n-t,r-a)*1.2),angle:0})}function G0(e){
N.hasNode(e)&&z0(Tm(F0(),e))}function s0(e){let t=f.hyperDrag?.start;if(!t?.has(e))return;let n={x:N.getNodeAttribute(e,"x"),y:N.getNodeAttribute(e,"y")};z0(Em(t,e,n))}function mC(e){if(!G||!e?.length)return;let t=G.framedGraphToViewport({x:0,y:0}),n=G.framedGraphToViewport({x:1,y:1}),a=n.x-t.x||1,r=n.y-t.y||1;for(let i=0;i<8;i++){let o=!1;for(let s of e){if(!N.hasNode(s))continue;let l=G.getNodeDisplayData(s);if(!l)continue;let c=G.framedGraphToViewport({x:l.x,y:l.y}),u=st({id:s,x:c.x,y:c.y,label:N.getNodeAttribute(s,"label"),name:N.getNodeAttribute(s,"label"),type:N.getNodeAttribute(s,"nodeType")||"",fontSize:N.getNodeAttribute(s,"labelSize")||13},N.getNodeAttribute(s,"labelSize")||13),d=0,h=0;N.forEachNode(p=>{if(p===s||G.getNodeState(p).isHidden)return;let g=G.getNodeDisplayData(p);if(!g)
return;let y=G.framedGraphToViewport({x:g.x,y:g.y}),m=st({id:p,x:y.x,y:y.y,label:N.getNodeAttribute(p,"label"),name:N.getNodeAttribute(p,"label"),type:N.getNodeAttribute(p,"nodeType")||"",fontSize:N.getNodeAttribute(p,"labelSize")||13},N.getNodeAttribute(p,"labelSize")||13),v=Math.min(u.x+u.w,m.x+m.w)-Math.max(u.x,m.x),b=Math.min(u.y+u.h,m.y+m.h)-Math.max(u.y,m.y);v<=2||b<=2||(v<b?d+=(c.x<y.x?-1:1)*(v+8):h+=(c.y<y.y?-1:1)*(b+8),o=!0)}),(d||h)&&N.mergeNodeAttributes(s,{x:N.getNodeAttribute(s,"x")+d/a,y:N.getNodeAttribute(s,"y")+h/r})}if(!o)break;G.refresh()}}function yC(e,t){for(let n of e)for(let a of n.jumps||[]){let r=i=>t.some(o=>{let s=o.block;if(!s)return!1;let l=i?a.y-a.radius:a.y,c=i?a.y:a.y+a.radius;return a.x+a.radius>s.x&&a.x-a.radius<s.x+s.w&&c>s.y&&l<s.y+s.h});a.up=!r(!0)||r(!1)}}
function vC(e,t){let n=t.flatMap(r=>r.jumps||[]),a=0;for(let r of e.edges.values()){if(!r.show)continue;let i=r.box;n.some(o=>i.x<o.x+o.radius&&i.x+i.w>o.x-o.radius&&i.y<o.y+o.radius&&i.y+i.h>o.y-o.radius)&&a++}for(let r of e.nodes.values()){if(!r.show)continue;let i=r.block||r.box;n.some(o=>o.x>i.x&&o.x<i.x+i.w&&o.y>i.y&&o.y<i.y+i.h)&&a++}return a}function Xe(){Nd||(Nd=setTimeout(()=>{Nd=null,ll()},40))}async function B0(e,{animate:t=!0}={}){e=e||{};let n=e.theme&&e.theme!==f.theme;if(n&&(f.theme=e.theme,R("#theme").textContent=f.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await fe(e.style.url);oa(i,!1),f.styleUrl=e.style.url}else e.style?.inline?(oa(e.style.inline,!1),f.styleUrl=null):n&&oa(f.styleConfig,!1);let a=e.filters||{};f.hiddenTypes=new Set(a.hiddenTypes||[]),
f.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),f.where=a.where||[],f.neighborhood=a.neighborhood||null,f.hideIsolated=!!a.hideIsolated,f.collapsed.clear(),f.pathIds=null,f.manualHidden&&(f.manualHidden=new Set(a.hiddenIds||[])),f.core&&(f.core.isolate=null,f.core.isolateLinks=null),e.processor&&(f.pm.size=e.processor.size!==!1,f.pm.alerts=e.processor.alerts!==!1,R("#pm-size").checked=f.pm.size,R("#pm-alerts").checked=f.pm.alerts,f.pm.enabled&&N.forEachNode(Qe));for(let i of[...f.pinned])N.hasNode(i)&&(f.pinned.delete(i),Qe(i));for(let i of e.pinned||[])N.hasNode(i)&&(f.pinned.add(i),Qe(i));e.time&&(R("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Ks()),e.layout&&(f.layout={...Wc,...e.layout},$0()),f.selected=new Set((e.selection||[]).filter(i=>N.hasNode(i))),
f.selectedLinks.clear(),we(),Ye(),await CC(e.map,{animate:t});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))N.hasNode(i)&&N.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Ht=null,f.metrics.layoutDeferred=!1,f.metrics.layoutDone=!0}else{let i=lC();Ke({full:!0}),await i,f.layout.animate&&await N0((f.layout.durationMs||400)+60)}G.refresh(),e.camera?t?await G.getCamera().animate(e.camera,{duration:450}):G.getCamera().setState(e.camera):await rr(e.fit==="selection"&&f.selected.size?[...f.selected]:N.filterNodes(i=>!G.getNodeState(i).isHidden),t),Vt(),al(),Xd(),f.core&&await bC(e.analysis)}async function bC(e){let t=f.enc.size||f.enc.color||f.enc.edge||f.enc.opacity||f.enc.border;f.enc={size:null,color:null,edge:null,opacity:null,border:null};
let n=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);n.has(i)||n.set(i,{x:r,chs:[]}),n.get(i).chs.push(a)}for(let{x:a,chs:r}of n.values())await Mt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});t&&!n.size&&(Vt(),ra())}function $0(){R("#layout-kind").value=f.layout.kind,R("#spacing").value=f.layout.spacing,R("#orientation").value=f.layout.orientation,R("#edge-routing")&&(R("#edge-routing").value=f.layout.routing||"auto"),R("#incremental").checked=!!f.layout.incremental,R("#animate").checked=!!f.layout.animate,R("#layout-seed").value=f.layout.seed??1234,R("#layout-time").value=f.layout.timeProperty||"",R("#layout-group").value=f.layout.groupBy||""}var ki={list:[],presentations:[]};async function Dn(){
let e=await fe("/api/explore/views");ki.list=e.views,ki.presentations=e.presentations;let t=R("#view-list"),n=f.currentView?.id;return t.innerHTML=e.views.map(a=>`<option value="${Z(a.id)}" ${a.id===n?"selected":""} title="${Z(a.description||"")}">${Z(a.name)}</option>`).join(""),R("#views-empty").hidden=e.views.length>0,e}async function wi(e,{animate:t=!0,updateUrl:n=!0}={}){let a=await fe(`/api/explore/views/${encodeURIComponent(e)}`);if(await B0(a.state,{animate:t}),f.currentView=a,n&&!f.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return R("#view-list").value=a.id,R("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function W0(e,{description:t="",positions:n=R("#view-positions").checked,id:a}={}){let r=await fe(
"/api/explore/views",{id:a,name:e,description:t,state:sl({positions:n})});return f.currentView=r.view,await Dn(),R("#view-current").textContent=r.view.name,te(`Saved view "${r.view.name}"`),r.view}async function U0(e=f.currentView?.id){if(!e)return te("Load or save a view first");let t=await Zd("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:sl({positions:R("#view-positions").checked})});return f.currentView=t.view,te(`Updated "${t.view.name}"`),t.view}async function j0(e,t){let n=await Zd("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:t});return await Dn(),f.currentView?.id===e&&(f.currentView=n.view,R("#view-current").textContent=t),n.view}async function H0(e){await Zd("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),f.currentView?.id===e&&(f.currentView=null,
R("#view-current").textContent=""),await Dn()}var V0=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function Zd(e,t,n){let a=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:n===void 0?void 0:JSON.stringify(n)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function xC(){let e=()=>R("#view-list").value||null;R("#view-list").ondblclick=()=>e()&&wi(e()).catch(t=>te(t.message)),R("#view-load").onclick=()=>e()?wi(e()).catch(t=>te(t.message)):te("Pick a view"),R("#view-save").onclick=async()=>{let t=prompt("Name for this view",f.currentView?`${f.currentView.name} (copy)`:"");t&&await W0(t).catch(n=>te(n.message))},R("#view-update").onclick=()=>U0().catch(t=>te(t.message)),R("#view-rename").onclick=async()=>{
let t=e();if(!t)return;let n=prompt("New name",ki.list.find(a=>a.id===t)?.name||"");n&&await j0(t,n).catch(a=>te(a.message))},R("#view-delete").onclick=async()=>{let t=e();t&&confirm(`Delete view "${ki.list.find(n=>n.id===t)?.name}"?`)&&await H0(t).catch(n=>te(n.message))},R("#view-link").onclick=async()=>{let t=e()||f.currentView?.id;if(!t)return te("Pick a view");let n=V0(t);try{await navigator.clipboard.writeText(n),te("Link copied: "+n)}catch{prompt("Link to this view",n)}},R("#view-export").onclick=async()=>{let t=await fe("/api/explore/views-export"),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n.download="explore-views.json",n.click()},R("#view-import").onclick=()=>R("#view-import-file").click(),R("#view-imp\
ort-file").onchange=async t=>{let n=t.target.files[0];if(n){try{let a=await fe("/api/explore/views-import",{bundle:JSON.parse(await n.text()),mode:"merge"});await Dn(),te(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){te("Import failed: "+a.message)}t.target.value=""}},R("#present").onclick=()=>f.presenting?Wd():Jd(),document.addEventListener("keydown",t=>{if(!f.presenting||t.target.matches("input, textarea, select"))return;let n=t.key,a=!0;n==="ArrowRight"||n==="PageDown"||n===" "?Ud(1):n==="ArrowLeft"||n==="PageUp"?Ud(-1):n==="Home"?Ti(0):n==="End"?Ti((f.present?.viewIds.length||1)-1):n==="Escape"?Wd():a=!1,a&&(t.preventDefault(),t.stopImmediatePropagation())},!0)}async function Jd(e=ke.get("deck")){let t=await Dn(),n=e&&t.presentations.find(r=>r.id===e)||t.presentations[0]||
{id:"all",name:"All views",viewIds:t.views.map(r=>r.id)};f.presenting=!0,document.body.classList.add("presenting"),R("#present").textContent="Exit presenter",f.present={deck:n,viewIds:n.viewIds,i:-1},G.setSetting?.("labelDensity",.35),G.resize?.(),G.refresh();let a=f.currentView?n.viewIds.indexOf(f.currentView.id):-1;n.viewIds.length?await Ti(a>=0?a:0):Qd(),document.body.dataset.presenting="1"}function Wd(){if(f.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,R("#present").textContent="Present",f.present=null,G.setSetting?.("labelDensity",.85),G.resize?.(),G.refresh(),f.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",f.currentView.id),history.replaceState(null,"",e)}}var l0=Promise.resolve();
function Ud(e){if(!f.present)return;let t=f.present.viewIds.length;return Ti(Math.max(0,Math.min(t-1,f.present.i+e)))}function Ti(e){return l0=l0.then(async()=>{!f.present||e===f.present.i||!f.present.viewIds[e]||(f.present.i=e,await wi(f.present.viewIds[e],{updateUrl:!1}).catch(t=>te(t.message)),Qd(),document.body.dataset.slide=String(e))})}function Qd(){let e=f.currentView,t=e?.state?.presenter||{};R("#present-title").textContent=t.title||e?.name||f.styleConfig?.legend?.title||"Explore",R("#present-caption").textContent=t.caption||e?.description||"",R("#present-count").textContent=f.present?`${f.present.i+1} / ${f.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",R("#present-legend").innerHTML=SC()}function SC(){let e=new Map;N.forEachNode((c,u)=>{G.getNodeState(c).
isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let t=f.style.legend(e),n=f.symbols?.legend?.(e)||null,a=(n?.types||t).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${Z(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),r=new Map;N.forEachEdge((c,u)=>{G.getEdgeState(c).isHidden||r.set(u.item.type,(r.get(u.item.type)||0)+1)});let o=kC().filter(c=>r.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${Z(c.label)}</span><span class="pl-c">${r.get(c.type).toLocaleString()}</span></div>`).join(""),s=(n?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${Z(
c.label)}</span></div>`).join(""),l=f.symbols?.credits?.()||"";return`${a?`<h3>${Z(f.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${Z(f.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${Z(l)}</p>`:""}`}function kC(){let e=f.styleConfig||{},t=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:f.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let n=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=f.style.linkStyle({kind:"link",type:i,properties:{}});n.push({type:i,label:t[i]||i,color:o.color,dash:o.dash!==
"solid"})}return n}f.symbols={img:e=>_i.get(e)?.dataUrl||null,legend(e){let t=f.style.symbols;if(!t)return null;let n=f.style.legend(e).map(r=>({...r,img:r.symbol?f.symbols.img(r.symbol):null})),a=(f.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:f.symbols.img(Pr({id:"",properties:{}},r.apply||{},t,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:n,modifiers:a}},credits(){let e=f.style.symbols;if(!e)return"";let t=new Set([e.defaultSet]);for(let n of f.styleConfig.rules||[]){let a=n.apply?.glyph;typeof a=="string"&&a.includes("/")&&t.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...t].filter(n=>e.sets[n]).map(n=>`${e.sets[n].name} (${e.sets[n].license})${e.sets[n].attribution?" \u2014 "+e.sets[n].attribution:""}`).join(", ")}};async function wC(){xC(),await Dn().
catch(t=>console.warn("views",t));let e=ke.get("view");e&&await wi(e,{animate:!1}).catch(t=>{te(`View "${e}": ${t.message}`),f.metrics.layoutDeferred&&ri(f.map.mode).run&&Ke({full:!0})}),await lx(),ke.get("present")==="1"&&await Jd()}window.__explore={graph:N,store:ua,S:f,get renderer(){return G},core:Os,applyVisibility:we,applyHighlight:Ye,searchView:rl,searchGraph:Od,expand:qs,collapse:E0,toggleType:x0,setTheme:P0,runLayout:Ke,applyStyleConfig:oa,select:ht,selectLink:Vd,selectNodes:Ci,clearSelection:la,neighborhood:Tc,findPath:_0,pin:bi,focusHyperbolicNode:G0,setMatrixOpen:ol,renderMatrixView:Ri,setProjectionOpen:e=>cn().setProjectionOpen(e),renderProjectionView:()=>Jn(cn()),groupSelection:e=>Fa(dt(),e),expandSupernode:e=>os(dt(),e),expandSelectedSupernodes:()=>ss(dt()),collapseCommunity:e=>Vr(
dt(),e),renderCommunityList:()=>qr(dt()),findInsights:()=>pu(Gd()),selectInsight:e=>mu(Gd(),e),startPlayback:()=>wu(Be()),stopPlayback:()=>Wa(Be()),stepPlayback:()=>ku(Be()),setEventsOpen:e=>Ua(Be(),e),setHistoryOpen:e=>ja(Be(),e),findTemporalPath:(e,t,n)=>_s(Be(),e,t,n),runTemporalCloseness:()=>As(Be()),runEvolvingCommunities:()=>Ru(Be()),runBursts:()=>Lu(Be()),captureState:sl,applyViewState:B0,loadView:wi,saveView:W0,updateView:U0,renameView:j0,deleteView:H0,refreshViews:Dn,enterPresenter:Jd,exitPresenter:Wd,stepSlide:Ud,goSlide:Ti,viewUrl:V0,views:ki,fitCamera:rr,get atlas(){return _i}};async function c0(){try{let e=[];N.forEachNode(i=>{e.length<2e4&&e.push(i)});let t=await fe("/api/explore/processor/metrics",{ids:e}),n=f.pm.metrics;f.pm.metrics=t.metrics,f.pm.polls++;let a=new Set([...Object.
keys(n),...Object.keys(t.metrics)].filter(i=>JSON.stringify(n[i])!==JSON.stringify(t.metrics[i])));a.forEach(Qe),a.size&&G?.refresh();let r=t.stats?.job||{};R("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(t.metrics).length} nodes \xB7 ${t.alerts.length} alerts`}catch(e){R("#pm-status").textContent="processor: "+e.message}}async function TC(){if((await fe("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){f.pm.enabled=!0,R("#stream-metrics").hidden=!1;for(let t of["size","alerts"])R("#pm-"+t).onchange=n=>{f.pm[t]=n.target.checked,N.forEachNode(Qe),G?.refresh()};await c0(),setInterval(c0,Number(ke.get("pmEvery"))||2e3)}}window.__explore.pm=f.pm;var q0=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function eh(){let e=new Map;
N.forEachEdge((t,n,a,r)=>{n.item?.type==="RESOLVES_TO"&&e.set(a,r)}),f.er.recEntity=e,f.er.dirty=!1}function K0(){for(let t of f.er.proj)N.hasEdge(t)&&N.dropEdge(t);if(f.er.proj.clear(),f.er.view!=="entities")return;let e=new Map;N.forEachEdge((t,n,a,r)=>{let i=n.item;if(!i||q0.has(i.type)||n.projected)return;let o=f.er.recEntity.get(a)||(N.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=f.er.recEntity.get(r)||(N.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[t,n]of e){if(!N.hasNode(n.ea)||!N.hasNode(n.eb))continue;let a={id:t,kind:"link",type:n.type,fromId:n.ea,toId:n.eb,label:n.n>1?`${n.type} \xD7${n.n}`:n.type,properties:{projected:!0,records:n.
n},sources:[],version:1};N.addEdgeWithKey(t,n.ea,n.eb,{item:a,projected:!0}),f.er.proj.add(t),ar(t)}}function Ys(e){f.er.view=e,f.er.dirty&&eh(),K0(),we(),G?.refresh();let t=new URL(location.href);e==="all"?t.searchParams.delete("er"):t.searchParams.set("er",e),history.replaceState(null,"",t);for(let n of document.querySelectorAll("#er-view button"))n.classList.toggle("active",n.dataset.v===e);X0()}var Fd=null;function EC(e){e.some(t=>t.upserts?.some(n=>q0.has(n.type)||n.type==="Entity")||t.removes?.length)&&(f.er.dirty=!0,!Fd&&(Fd=setTimeout(()=>{Fd=null,eh(),f.er.view==="entities"&&K0(),f.er.view!=="all"&&we(),X0()},300)))}function X0(){let e=0,t=0,n=0;N.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&t++)}),N.forEachEdge((a,r)=>{r.item?.type==="POSSIB\
LY_SAME"&&n++}),R("#er-status").textContent=`${f.er.recEntity.size} records \u2192 ${e} entities (${t} with 2+ records) \xB7 ${n} possible matches${f.er.engine?" \xB7 "+f.er.engine:""}`}var Hs=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function u0(e,{values:t=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let n=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${Z(a.level||"")}"><th>${Z(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/n*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${t&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${Z(a.a??"\u2205")} <span class="muted">vs</span> ${Z(a.b??"\u2205")}<br><span class="muted">${Z(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Y0(){if(!f.er.enabled)return;let e=++f.er.token,t=[...f.selected].filter(r=>N.hasNode(r)),n=document.createElement("div");n.id="er-panel",n.className="er-panel";let a=r=>{e===f.er.token&&(document.querySelector("#er-panel")?.remove(),n.innerHTML=r,R("#details").append(n))};try{if(t.length===2){let c=await fe(`/api/explore/er/why?a=${encodeURIComponent(t[0])}&b=${encodeURIComponent(t[1])}`);return a(`<h3>Why: ${Z(c.decision)}</h3><p class="small">score <b>${Hs(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<b\
r>${Z(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${Z(c.engine||"")}</p>
        ${u0(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(t.length!==1)return;let r=N.getNodeAttribute(t[0],"item");if(r.type!=="Entity"&&!f.er.recEntity.has(t[0]))return;let i=await fe(`/api/explore/er/entity?id=${encodeURIComponent(t[0])}`),o=i.records.map(c=>`<tr class="er-rec" data-id="${Z(c.id)}"><td>${Z(c.dataSource)}</td><td>${Z(c.recordId)}</td><td>${Z(c.label)}</td><td class="num">${c.matchedWith?Hs(c.score):"\u2013"}</td><td class="small">${Z(c.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(c=>`<li><a href="#" data-goto="${Z(c.entityId)}">${Z(c.label||c.entityId)}</a> ${Hs(c.score)} <span class="muted small">${Z(c.matchKey||"")}</span></li>`).join(""),
l="";if(r.type!=="Entity"){let c=await fe(`/api/explore/er/why?a=${encodeURIComponent(t[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${Z(c.b||"\u2013")} at <b>${Hs(c.score)}</b> ${Z(c.matchKey||"")}</p>${u0(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${Z(i.entity.id)}">${Z(i.entity.label)}</a> \xB7 ${Z(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(Z).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(c=>`<li>${Z(c.at.slice(11,19))} ${Z(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of n.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;N.hasNode(d)&&(ht(d),Vs(d))};for(let c of n.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;N.hasNode(u)&&(f.er.view==="entities"&&Ys("all"),ht(u),Vs(u))}}catch(r){a(`<p class="muted small">entity resolution: ${Z(r.message)}</p>`)}}async function _C(){let e=await fe("/api/explore/er/stats").catch(()=>null);if(e?.enabled){f.er.enabled=!0,f.er.engine=e.engine,R("#er-section").hidden=!1;for(let t of document.querySelectorAll("#er-view button"))t.onclick=()=>Ys(t.dataset.v);R("#er-possible").onchange=t=>{f.er.possible=t.target.checked,we(),G?.refresh()},eh(),Ys(f.er.view)}}window.__explore.setErView=
Ys;window.__explore.erDetails=Y0;var Zs={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Li(e,t){let n=f.map.geo.get(e);if(n&&n.v===t.version&&n.it===t)return n.g;let a=Hu(t);return f.map.geo.set(e,{v:t.version,it:t,g:a}),a}function cl(){let e=[];return N.forEachNode((t,n)=>{if(G.getNodeState(t).isHidden)return;let a=Li(t,n.item);a&&e.push({id:t,lat:a.lat,lon:a.lon})}),e}var It=0;function In(){let e=performance.now();if(e-It<200)return;
It=e,f.map.dirty=!1;let t=[],n=new Map,a=Math.max(.45,v0(N.order));N.forEachNode((i,o)=>{if(G.getNodeState(i).isHidden)return;let s=Li(i,o.item);s&&(n.set(i,s),t.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];f.map.links&&N.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||G.getEdgeState(i).isHidden)return;let c=n.get(s),u=n.get(l);c&&u&&s!==l&&r.push({id:i,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),f.map.view.showLinks=f.map.links,f.map.view.setData(t,r),Z0(),th(),Ei()}function Z0(){if(f.map.hlDirty=!1,!f.map.view)return;let e=f.hlSets||{nodes:new Set,edges:new Set};f.map.view.setHighlight({selected:new Set(f.selected),nodes:e.nodes,
links:e.edges,any:e.nodes.size>0||f.selected.size>0});let t=[...f.selected].join(`
`);if(t!==f.map.lastSel&&(f.map.lastSel=t,f.selected.size===1&&performance.now()>(f.map.noRevealUntil||0))){let n=[...f.selected][0],a=N.hasNode(n)&&Li(n,N.getNodeAttribute(n,"item")),r=f.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function th(){let e=f.map.view?.stats();e&&(R("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,kt())}function AC(){let e=document.querySelector("link[data-map-css]");return e||(e=document.createElement("link"),e.rel="stylesheet",e.href="/explore/vendor/maplibre/maplibre-gl.css",e.dataset.
mapCss="1",document.head.append(e)),e.sheet?Promise.resolve():new Promise((t,n)=>{e.addEventListener("load",()=>t(),{once:!0}),e.addEventListener("error",()=>n(new Error("map stylesheet failed")),{once:!0})})}async function Mi(){return f.map.view?f.map.view:f.map.loading||=(async()=>{await AC(),f.map.config||=await fe("/api/explore/geo/config");let e="/explore/map.js",{createMap:t}=await import(e),n=await t({container:R("#map"),config:f.map.config,basemap:ke.get("basemap")||f.map.basemap||f.map.config.basemap,projection:f.map.projection,webgl:f.map.webgl!==!1,colors:Zs[f.theme]||Zs.dark,symbolUrl:a=>{let r=_i.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?ht(a,r):la(),onCellSelect:(a,r,i)=>{r||f.selected.clear();for(let o of a)N.hasNode(o)&&f.selected.add(o);f.pathIds=null,
Ye(),R("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{f.map.projection="flat",nh();let r=R("#layers-notice");r&&(R("#layers-notice-text").textContent=a,r.hidden=!1,Dt())},onOsint:a=>sx(a),onConvergence:a=>$C(a)});return n.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},n.uiWrong=!!f.core?.config?.scaleUiWrong,n.setClustering(f.map.cluster),f.map.view=n,n.setPoints(f.map.points),f.map.basemap=n.basemap,R("#map-basemap").value=ke.get("basemap")||f.map.config.basemap,n.setGrid(f.map.grid),f.map.dirty=!0,It=0,In(),f.map.camera?n.setCamera(f.map.camera):n.fitTo(cl()),document.body.dataset.mapReady="1",tx(),n})().catch(e=>{throw f.map.loading=null,te("Map failed to load: "+e.message),e})}async function CC(e,{
animate:t=!1}={}){e=e||{mode:"graph"},f.map.noRevealUntil=performance.now()+2e3;let n=[],a=Qu({saved:e,url:{},webgl:f.map.webgl!==!1,warnings:n});f.map.layerWarnings=n;let r=R("#map-basemap")?.value;J0(a),f.map.camera=e.camera||null,sa(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await nr(e.mode),a.basemap&&a.basemap!==r&&(await f.map.view.setBasemap(a.basemap),f.map.basemap=f.map.view.basemap),f.map.view.setProjectionMode(f.map.projection),It=0,In(),e.camera?f.map.view.setCamera(e.camera,t):f.map.view.fitTo(cl(),t),t&&await N0(500),f.map.heat&&await Js()):await nr("graph"),kt()}async function nr(e,{fit:t=!1}={}){["graph","map","split"].includes(e)||(e="graph"),f.map.mode=e,document.body.dataset.mode=e,e!=="map"&&f.metrics.layoutDeferred&&!f.metrics.layoutDone&&Ke({full:!0}),f.
scale&&xt();for(let n of document.querySelectorAll("#view-mode button"))n.classList.toggle("on",n.dataset.m===e);if(R("#map").hidden=e==="graph",R("#map-section").hidden=e==="graph",G?.resize?.(),G?.refresh(),e!=="graph"){let n=await Mi();n.resize(),f.map.dirty=!0,It=0,In(),t&&n.fitTo(cl())}ll()}function sa(e,t){f.map.grid={kind:e,resolution:t??f.map.grid.resolution};let n={h3:[0,10],mgrs:[0,4]}[e];n&&(f.map.grid.resolution=Math.max(n[0],Math.min(n[1],f.map.grid.resolution)),R("#map-res").min=n[0],R("#map-res").max=n[1]),R("#map-grid").value=e,R("#map-res").value=f.map.grid.resolution,R("#map-res").disabled=e==="none",R("#map-res-label").textContent=e==="h3"?`res ${f.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][f.map.grid.resolution]:"",R("#map-cell").textContent=
"",f.map.view?.setGrid(f.map.grid),f.map.heat&&Js(),th()}async function Js(){if(!f.map.heat||!f.map.view||f.map.grid.kind!=="h3"){f.map.view?.setHeat(null,!1);return}try{let t=(await fe(`/api/explore/geo/grid?kind=h3&res=${f.map.config.streamGeoResolution??f.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!t.available){R("#map-heat-status").textContent=t.reason||"no stream heat",f.map.view.setHeat(null,!1);return}f.map.heatData=t,f.map.view.setHeat({kind:"h3",resolution:t.resolution,counts:t.counts},!0),R("#map-heat-status").textContent=`Flink: ${Object.keys(t.counts).length} cells \xB7 ${t.events} events in the last ${t.windows} \xD7 ${Math.round(t.windowMs/1e3)} s windows (res ${t.resolution})`}catch(e){R("#map-heat-status").textContent="heat: "+e.message}}function RC(){for(let t of document.
querySelectorAll("#view-mode button"))t.onclick=()=>nr(t.dataset.m,{fit:!f.map.view}).catch(()=>{});R("#map-grid").onchange=t=>{sa(t.target.value,t.target.value==="h3"?3:t.target.value==="mgrs"?0:void 0),Dt()},R("#map-res").oninput=t=>{sa(f.map.grid.kind,Number(t.target.value)),Dt()},R("#map-points").onchange=t=>{f.map.points=t.target.checked,f.map.view?.setPoints(f.map.points),Dt(),kt()},R("#map-cluster").checked=!!f.map.cluster,R("#map-cluster").onchange=t=>{f.map.cluster=t.target.checked,f.map.view?.setClustering(f.map.cluster),Dt(),kt()},R("#map-links").onchange=t=>{f.map.links=t.target.checked,f.map.dirty=!0,It=0,Dt(),kt()},R("#map-fit").onclick=()=>f.map.view?.fitTo(f.selected.size?[...f.selected].map(t=>N.hasNode(t)&&Li(t,N.getNodeAttribute(t,"item"))).filter(Boolean):cl(),!0),R("#m\
ap-basemap").onchange=async t=>{await Mi(),await f.map.view.setBasemap(t.target.value),f.map.basemap=t.target.value,f.map.dirty=!0,It=0,In(),th(),Dt()},R("#map-heat").onchange=t=>{f.map.heat=t.target.checked,f.map.heat&&f.map.grid.kind!=="h3"&&sa("h3",f.map.config?.streamGeoResolution??4),Js(),Dt(),kt()};let e=R("#map-ports");e&&(e.onchange=t=>{f.map.ports=t.target.checked,Dt(),kt()}),setInterval(()=>{f.map.heat&&Js()},Number(ke.get("heatEvery"))||2e3)}function Di(){let e={};for(let t of Rn)t.origin==="external"&&t.kind==="toggle"&&(e[t.id]=!!document.getElementById(t.control)?.checked);return e}function ul(){return{points:f.map.points!==!1,links:f.map.links!==!1,cluster:!!f.map.cluster,heat:!!f.map.heat,ports:!!f.map.ports,grid:{...f.map.grid},basemap:R("#map-basemap")?.value||f.map.basemap||
"auto",projection:f.map.projection==="globe"?"globe":"flat",live:!!f.live,externalEnabled:f.map.externalEnabled!==!1,osint:Di(),osintStatus:f.map.osintStatus}}function LC(){return{streamGeo:!!f.map.config?.streamGeo,portsLoaded:!!f.map.config?.portsDataset}}function J0(e){if(f.map.links=e.links!==!1,R("#map-links").checked=f.map.links,f.map.points=e.points!==!1,R("#map-points").checked=f.map.points,f.map.view?.setPoints(f.map.points),f.map.heat=!!e.heat,R("#map-heat").checked=f.map.heat,f.map.cluster=!!e.cluster,R("#map-cluster").checked=f.map.cluster,f.map.view?.setClustering(f.map.cluster),f.map.ports=!!e.ports,R("#map-ports")&&(R("#map-ports").checked=f.map.ports),e.osint)for(let[t,n]of Object.entries(e.osint)){let a=Xu.get(t),r=a&&document.getElementById(a.control);r&&(r.checked=!!n)}e.
basemap&&R("#map-basemap")&&(R("#map-basemap").value=e.basemap,f.map.basemap=e.basemap),f.map.projection=e.projection==="globe"?"globe":"flat",nh(),ex()}function nh(){let e=f.map.projection==="globe",t=R("#proj-flat"),n=R("#proj-globe");!t||!n||(t.setAttribute("aria-pressed",e?"false":"true"),n.setAttribute("aria-pressed",e?"true":"false"),t.classList.toggle("on",!e),n.classList.toggle("on",e))}function Dt(){if(f.presenting||!location?.href)return;let e=ub(location.href,ul());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function kt(){let e=f.map.view?.stats(),t=ul(),n=LC();for(let a of Rn){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let u=rb(a);r.dataset.
search=u.search,r.title=u.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?f.map.osintStatus?.[a.id]:null,l=Yu(a,t),c=ob(a,{live:t.live,on:l,enabled:f.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=c||"",i.hidden=!c),r&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(r.title=`${r.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?Zu({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):Zu({entry:a,on:l,count:sb(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","p\
ublic-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${ib(a,t,n)} on`)}}function Q0(e){let t=String(e||"").trim().toLowerCase();for(let n of document.querySelectorAll("#layers-panel .layer-row")){if(n.dataset.available==="0"){n.hidden=!0;continue}n.hidden=t?!(n.dataset.search||n.textContent||"").toLowerCase().includes(t):!1}for(let n of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${n.dataset.layerExtra}"]`);n.hidden=!a||a.hidden||a.dataset.available==="0"}for(let n of document.querySelectorAll("#layers-panel .layer-group")){let a=[...n.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");n.hidden=t?!a.some(r=>!r.hidden):!1}}function MC(){kt();
let e=R("#layers-search");e&&(e.oninput=()=>Q0(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let t=R("#proj-flat"),n=R("#proj-globe");t&&(t.onclick=()=>f0("flat")),n&&(n.onclick=()=>f0("globe"));let a=R("#layers-notice-dismiss");if(a&&(a.onclick=()=>{R("#layers-notice").hidden=!0}),n){let l=db({webgl:f.map.webgl!==!1,projection:f.map.projection});n.disabled=l.disabled,l.disabled&&(n.title=l.title)}for(let l of Rn){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{Dt(),ex()})}let r=R("#convergence-toggle"),
i=R("#convergence-res"),o=R("#convergence-graph"),s=()=>{BC().catch(()=>{})};r&&(r.onchange=s),i&&(i.onchange=s),o&&(o.onchange=s)}var d0=0;async function ex(){let e=++d0,t=R("#osint-disabled");if(f.map.externalEnabled===!1){t&&(t.hidden=!1),Ei();return}let n=Di();for(let a of Rn)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!n[a.id]){f.map.view?.setOsint(a.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==d0)return;if(i.freshness==="disabled"||i.error==="disabled"){f.map.externalEnabled=!1,t&&(t.hidden=!1,t.textContent=i.message||Zv);return}f.map.osintStatus[a.id]=i,f.map.view&&f.map.view.setOsint(a.id,Rs(i.items||[],f.timeCut))}catch(r){f.map.osintStatus[a.id]={freshness:"error",error:r.message,count:0,items:[],stale:!1}}}dl(),kt(),Ei()}function tx(){
let e=Di();for(let t of Rn){if(t.origin!=="external"||!e[t.id])continue;let n=f.map.osintStatus?.[t.id];n&&f.map.view&&f.map.view.setOsint(t.id,Rs(n.items||[],f.timeCut))}dl(),Ei()}function DC(e,t){return(f.map.osintStatus?.[e]?.items||[]).find(n=>n.itemId===t)||null}function dl(){let e=R("#osint-list");if(!e)return;let t=eb(f.map.osintStatus,{toggled:Di(),timeCut:f.timeCut});if(!t.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,vb(e,{sections:t.sections.map(n=>({...n,items:n.items.map(a=>({...a,full:DC(n.id,a.itemId)||{...a,layerId:n.id}}))})),picked:f.osintPick,onToggle:(n,a)=>{a?f.osintPick.add(n):f.osintPick.delete(n),dl()},onOpen:n=>sx(n),onExtract:n=>rx(n),model:{state:ca(),handlers:Qs}})}function ca(){let e=f.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"\
ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:f.models.activeName||e.defaults?.chat||null,exportOptIn:f.models.exportOptIn===!0,settingsOpen:f.models.settingsOpen===!0}}function IC(){let e=ca(),t=e.activeName;for(let n of e.view?.groups||[]){let a=(n.models||[]).find(r=>r.name===t);if(a)return a}return(e.models||[]).find(n=>n.name===t)||null}function Mn(){let e=R("#osint-model-strip");e&&Ms(e,ca(),Qs);let t=R("#models-panel");t&&R("#models-dialog")?.open&&nd(t,ca(),Qs),dl()}async function PC(){try{let e=await jd("/api/explore/models","GET",null);f.models.catalog=e,f.models.activeName||(f.models.activeName=e.defaults?.chat||null),Mn()}catch{}}function nx(e){e&&(f.models.settingsOpen=!0);let t=R("#models-dialog"),n=R("#models-panel");n&&nd(n,ca(),Qs),t?.showModal?.()}
var Qs={onSelect:e=>{NC(e)},onExport:e=>{f.models.exportOptIn=e===!0,Mn()},onOpen:()=>nx(!0),onToggleSettings:()=>{f.models.settingsOpen=!f.models.settingsOpen,Mn()},onBackup:e=>{h0(e,ca().backupModels||[])},onBackupModels:e=>{h0(ca().backupPolicy||"ask-first",e)},onUseInstalled:e=>{ax(e)},onConnect:e=>{FC(e)},onTest:e=>{zC(e)}};async function NC(e){if(f.models.exportOptIn=!1,!e){Mn();return}if(e.startsWith("installed:")){await ax(e.slice(10));return}f.models.activeName=e;try{f.models.catalog=await jd("/api/explore/models/default","PUT",{chat:e}),f.models.activeName=f.models.catalog.defaults?.chat||e}catch(t){te(t.message)}Mn()}async function h0(e,t){try{f.models.catalog=await fe("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:t||[]}),Mn()}catch(n){te(n.message)}}
async function ax(e){f.models.exportOptIn=!1;try{f.models.catalog=await fe("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),f.models.activeName=f.models.catalog.defaults?.chat||null,te(`Using Ollama / ${e}`),Mn()}catch(t){te(t.message)}}async function FC(e){try{f.models.catalog=await fe("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),f.models.activeName=f.models.catalog.defaults?.chat||f.models.activeName,f.models.exportOptIn=!1,te("Model saved. A key stays in the environment or the secret store."),Mn()}catch(t){te(t.message)}}async function zC(e){try{let t=await fe("/api/explore/models/test",{name:e||f.models.activeName});te(t.message||(t.keyConfigured?"Key detected":"Checked"))}catch(t){te(t.message)}}async function rx(e){let t=e?.length?e:rd(f.osintPick);
if(!t.length||t.length>10){te("Select 1 to 10 OSINT items");return}let n=IC();if(n?.locality==="remote"&&f.models.exportOptIn!==!0){te("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:t,exportOptIn:n?.locality==="remote"&&f.models.exportOptIn===!0};n?.name&&!String(n.name).startsWith("installed:")&&(a.model=n.name);try{await fe("/api/explore/osint/extract",a),await ix(),te(`Staged ${t.length} OSINT item${t.length===1?"":"s"} for review`)}catch(r){te(r.message)}}async function ix(){let e=R("#osint-extract-drawer");if(!e)return;let t=await fe("/api/explore/osint/extracts");e.hidden=!1,bb(e,t,async n=>{try{let a=await fe("/api/explore/osint/extracts/review",n);n.decision==="accept"&&await OC(a),await ix()}catch(a){te(a.message)}})}async function OC(e){
if(f.sessionId)try{qd(await fe(`/api/explore/session/${f.sessionId}/resync`,{}))}catch{}f.map.view&&(It=0,In());let t=e?.entities?.length||0;te(t?`Accepted ${t} ${t===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function ah(){return!!R("#convergence-toggle")?.checked}function GC(){if(!R("#convergence-graph")?.checked||!G?.getNodeState)return[];let e=[];return N.forEachNode((t,n)=>{if(G.getNodeState(t).isHidden)return;let a=Li(t,n.item);if(!a)return;let r=nl(n.item);e.push({itemId:t,title:sn(n.item),time:r==null?null:new Date(r).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function BC(){ah()&&!f.map.view&&await Mi(),Ei()}function Ei(){if(!ah()){if(!f.map.convergenceDrawn&&!f.map.convergenceCell)return;f.map.convergence={flags:[],ran:!1},f.map.convergenceCell=
null,f.map.convergenceSig=null,f.map.convergenceDrawn&&(f.map.view?.setConvergence([]),f.map.convergenceDrawn=!1),el(),id([]);return}let t=f.map.view;if(!t?.evaluateConvergence)return;let n=Di(),a=f.map.externalEnabled!==!1,r={},i={};for(let[l,c]of Object.entries(f.map.osintStatus||{}))i[l]=c?.items||[];for(let[l,c]of Object.entries(n))r[l]=a&&c===!0;let o=t.evaluateConvergence({on:!0,byLayer:i,enabled:r,graphNodes:GC(),includeGraph:!!R("#convergence-graph")?.checked,resolution:Number(R("#convergence-res")?.value),now:Date.now(),timeCut:f.timeCut,sliderStart:f.timeCut==null?null:er}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");f.map.convergence=o,f.map.
convergenceDrawn=!0,id(o.flags),s!==f.map.convergenceSig&&(f.map.convergenceSig=s,t.setConvergence(o.flags),f.map.convergenceCell&&!o.flags.some(l=>l.cell===f.map.convergenceCell)&&(f.map.convergenceCell=null),el(),rh())}function el(){let e=R("#convergence-list"),t=document.querySelector('[data-oncount="convergence"]'),n=ah(),a=n?f.map.convergence?.flags||[]:[];if(t&&(t.textContent=n?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!n){e.hidden=!0,ox();return}if(e.hidden=!1,!a.length){let i=document.createElement("p");i.className="muted",i.textContent="No flagged cells",e.append(i);return}let r=document.createElement("ul");for(let i of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${i.priority}\
 \xB7 score ${i.score} \xB7 ${i.cell}`,f.map.convergenceCell===i.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{f.map.convergenceCell=i.cell,el(),rh()},o.append(s),r.append(o)}e.append(r)}function ox(){let e=R("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function $C(e){f.map.convergenceCell=e,el(),rh()}function rh(){let e=R("#convergence-card"),t=(f.map.convergence?.flags||[]).find(i=>i.cell===f.map.convergenceCell);if(!e||!t||!f.map.view?.describeConvergence){t||ox();return}let n=f.map.view.describeConvergence(t);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${n.cell}`;let r=document.createElement("p");if(r.textContent=`${n.priority} \xB7 score ${n.score}`,e.append(a,r),n.externalLabel){let i=document.createElement("p");i.
className="osint-untrusted",i.textContent=n.externalLabel,e.append(i)}if(n.trust){let i=document.createElement("p");i.className="osint-untrusted",i.textContent=n.trust,e.append(i)}for(let i of n.groups||[]){let o=document.createElement("p");o.textContent=i.label,e.append(o);let s=document.createElement("ul");for(let l of i.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function sx(e){let t=Qv(e,f.selected).card,n=R("#osint-card");if(!n)return;n.hidden=!1,n.replaceChildren();let a=document.createElement("strong");a.textContent=t.title;let r=document.createElement("p");r.textContent=
[t.provider,t.time,t.license,t.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=t.label,n.append(a,r,i),t.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=t.locationLabel,n.append(s)}if(t.link){let s=document.createElement("a");s.href=t.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=t.link,n.append(s)}let o=R("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>rx([{layerId:e.layerId,itemId:e.itemId}]))}async function f0(e){e==="globe"&&f.map.webgl===!1||(f.map.projection=e==="globe"?"globe":"flat",nh(),f.map.view&&f.map.view.setProjectionMode(f.map.projection),Dt())}async function lx(){if(!f.map.urlPending)return;f.map.urlPending=
!1;let e=Ju(ke);if(!e.hasLayers&&e.proj==null)return;let t=[],n=Qu({saved:ul(),url:e,webgl:f.map.webgl!==!1,warnings:t});ke.get("res")!=null&&n.grid.kind!=="none"&&Number.isFinite(Number(ke.get("res")))&&(n.grid.resolution=Number(ke.get("res"))),f.map.layerWarnings=t;let a=R("#map-basemap")?.value;J0(n),sa(n.grid.kind,n.grid.resolution),f.map.view&&(n.basemap&&n.basemap!==a&&(await f.map.view.setBasemap(n.basemap),f.map.basemap=f.map.view.basemap),f.map.view.setProjectionMode(n.projection),f.map.dirty=!0,It=0,In()),kt()}async function WC(){if(f.map.webgl=hb(),RC(),MC(),fb().catch(()=>{}),f.map.config=await fe("/api/explore/geo/config").catch(()=>null),f.map.config?.streamGeo&&(R("#map-heat-row").hidden=!1,R("#map-heat-row").dataset.available="1"),f.map.config?.portsDataset){let t=R("#map-p\
orts-row");t&&(t.hidden=!1,t.dataset.available="1")}let e=Ju(ke);if(f.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let t=ke.get("grid");t&&["h3","mgrs","none"].includes(t)?f.map.grid={kind:t,resolution:Number(ke.get("res")??(t==="mgrs"?0:3))}:f.map.config?.defaultGrid&&f.map.mode!=="graph"&&(f.map.grid={...f.map.config.defaultGrid})}sa(f.map.grid.kind,f.map.grid.resolution),ke.get("view")||await lx(),f.map.mode!=="graph"?await nr(f.map.mode,{fit:!0}):document.body.dataset.mode="graph",kt(),Q0(R("#layers-search")?.value||"")}window.__explore.setMapMode=nr;window.__explore.setGrid=sa;window.__explore.ensureMap=Mi;window.__explore.mapSync=()=>{It=0,In()};Object.defineProperty(window.__explore,"mapView",{get:()=>f.map.view});(async function(){let t=fe("/api/explore/core/config").catch(
()=>null);await g0(),await new Promise(r=>requestAnimationFrame(r)),R("#theme").textContent=f.theme==="dark"?"\u2600 Light":"\u263E Dark",Hd(),sC(),oC(),Hy(Gd());let n=await t;gd({config:n,S:f,graph:N,store:ua,api:fe,toast:te,setStatus:tr,addItems:xi,applyVisibility:we,applyHighlight:Ye,restyleNode:Qe,restyleEdge:ar,restyleAll:Vt,select:ht,clearSelection:la,selectAllVisible:b0,pin:bi,fitCamera:rr,focusNode:Vs,runLayout:Ke,captureState:sl,refreshViews:()=>Dn(),renderer:()=>G,scheduleLabelPlan:Xe,label:r=>sn(N.getNodeAttribute(r,"item")),renderCommunityList:()=>qr(dt()),groupSelection:()=>Fa(dt()),collapseCommunity:r=>Vr(dt(),r),expandSelectedSupernodes:()=>ss(dt())}),$b({config:n,S:f,graph:N,api:fe,toast:te,setStatus:tr,applyVisibility:we,addItems:xi,animateTo:w0,renderer:()=>G,core:Os}),window.
__explore.scale=Bs;let a=ke.get("scope")||n?.scope||"auto";if(f.core.scope=a==="focus"||a==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=f.core.scope,await UA(),f.core.scope==="focus"){let r=ke.get("seeds")?.split(",").filter(Boolean)||[];r.length?await ut(r,{hops:Number(ke.get("hops")||1),maxNodes:Number(ke.get("max")||R("#expand-limit").value||500),quiet:!0}):te(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),ui()}(f.scale.mode==="on"||f.scale.mode==="auto"&&(f.core.scope==="focus"||N.order>f.scale.autoAbove))&&await fi(),Ja(),f.scale.bundle.on&&Us(!0),TC().catch(r=>console.warn("processor overlay",r)),_C().catch(r=>console.warn("entity resolution",r));for(let r of["no\
deAdded","nodeDropped","edgeAdded","edgeDropped","nodeAttributesUpdated","edgeAttributesUpdated","cleared"])N.on(r,Xe);requestAnimationFrame(I0),requestAnimationFrame(()=>requestAnimationFrame(()=>{f.metrics.firstFrameAt=performance.now()})),f.metrics.readyAt=performance.now(),document.body.dataset.ready="1",Bd(),requestAnimationFrame(()=>{kb({$:R,toast:te,ensureMap:Mi,setMapMode:nr,mapView:()=>f.map.view,send:jd});let r=()=>nx(!1),i=R("#models-brain");i&&(i.onclick=r);let o=R("#models-layers");o&&(o.onclick=r);let s=R("#models-close");s&&(s.onclick=()=>R("#models-dialog")?.close?.()),PC()}),await WC().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await wC(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),te("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
