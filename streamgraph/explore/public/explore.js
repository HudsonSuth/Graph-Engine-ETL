var Wg=Object.create;var ro=Object.defineProperty;var Ug=Object.getOwnPropertyDescriptor;var $g=Object.getOwnPropertyNames;var Hg=Object.getPrototypeOf,jg=Object.prototype.hasOwnProperty;var Ne=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Vg=(e,n)=>{for(var t in n)ro(e,t,{get:n[t],enumerable:!0})},qg=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of $g(n))!jg.call(e,i)&&i!==t&&ro(e,i,{get:()=>n[i],enumerable:!(a=Ug(n,i))||a.enumerable});return e};var He=(e,n,t)=>(t=e!=null?Wg(Hg(e)):{},qg(n||!e||!e.__esModule?ro(t,"default",{value:e,enumerable:!0}):t,e));var Ot=Ne((r1,oo)=>{"use strict";var Rn=typeof Reflect=="object"?Reflect:null,zl=Rn&&typeof Rn.apply=="function"?Rn.apply:function(n,t,a){return Function.prototype.apply.call(n,t,a)},gi;Rn&&typeof Rn.ownKeys=="function"?gi=Rn.ownKeys:Object.getOwnPropertySymbols?gi=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:gi=function(n){return Object.getOwnPropertyNames(n)};function Kg(e){console&&console.warn&&console.warn(e)}var Ol=Number.isNaN||function(n){return n!==n};function ve(){ve.init.call(this)}oo.exports=ve;oo.exports.once=Jg;ve.EventEmitter=ve;ve.prototype._events=void 0;ve.prototype._eventsCount=0;ve.prototype._maxListeners=void 0;var Gl=10;function pi(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(ve,"defaultMaxListeners",{enumerable:!0,get:function(){return Gl},set:function(e){if(typeof e!="number"||e<0||Ol(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Gl=e}});ve.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ve.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||Ol(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function Bl(e){return e._maxListeners===void 0?ve.defaultMaxListeners:e._maxListeners}ve.prototype.getMaxListeners=function(){return Bl(this)};ve.prototype.emit=function(n){for(var t=[],a=1;a<arguments.length;a++)t.push(arguments[a]);var i=n==="error",r=this._events;if(r!==void 0)i=i&&r.error===void 0;else if(!i)return!1;if(i){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=r[n];if(l===void 0)return!1;if(typeof l=="function")zl(l,this,t);else for(var c=l.length,u=jl(l,c),a=0;a<c;++a)zl(u[a],this,t);return!0};function Wl(e,n,t,a){var i,r,o;if(pi(t),r=e._events,r===void 0?(r=e._events=Object.create(null),e._eventsCount=0):(r.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),r=e._events),o=r[n]),o===void 0)o=r[n]=t,++e._eventsCount;else if(typeof o=="function"?o=r[n]=a?[t,o]:[o,t]:a?o.unshift(t):o.push(t),i=Bl(e),i>0&&o.length>i&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,Kg(s)}return e}ve.prototype.addListener=function(n,t){return Wl(this,n,t,!1)};ve.prototype.on=ve.prototype.addListener;ve.prototype.prependListener=function(n,t){return Wl(this,n,t,!0)};function Xg(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Ul(e,n,t){var a={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},i=Xg.bind(a);return i.listener=t,a.wrapFn=i,i}ve.prototype.once=function(n,t){return pi(t),this.on(n,Ul(this,n,t)),this};ve.prototype.prependOnceListener=function(n,t){return pi(t),this.prependListener(n,Ul(this,n,t)),this};ve.prototype.removeListener=function(n,t){var a,i,r,o,s;if(pi(t),i=this._events,i===void 0)return this;if(a=i[n],a===void 0)return this;if(a===t||a.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete i[n],i.removeListener&&this.emit("removeListener",n,a.listener||t));else if(typeof a!="function"){for(r=-1,o=a.length-1;o>=0;o--)if(a[o]===t||a[o].listener===t){s=a[o].listener,r=o;break}if(r<0)return this;r===0?a.shift():Yg(a,r),a.length===1&&(i[n]=a[0]),i.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};ve.prototype.off=ve.prototype.removeListener;ve.prototype.removeAllListeners=function(n){var t,a,i;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[n]),this;if(arguments.length===0){var r=Object.keys(a),o;for(i=0;i<r.length;++i)o=r[i],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=a[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(i=t.length-1;i>=0;i--)this.removeListener(n,t[i]);return this};function $l(e,n,t){var a=e._events;if(a===void 0)return[];var i=a[n];return i===void 0?[]:typeof i=="function"?t?[i.listener||i]:[i]:t?Zg(i):jl(i,i.length)}ve.prototype.listeners=function(n){return $l(this,n,!0)};ve.prototype.rawListeners=function(n){return $l(this,n,!1)};ve.listenerCount=function(e,n){return typeof e.listenerCount=="function"?e.listenerCount(n):Hl.call(e,n)};ve.prototype.listenerCount=Hl;function Hl(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ve.prototype.eventNames=function(){return this._eventsCount>0?gi(this._events):[]};function jl(e,n){for(var t=new Array(n),a=0;a<n;++a)t[a]=e[a];return t}function Yg(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function Zg(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function Jg(e,n){return new Promise(function(t,a){function i(o){e.removeListener(n,r),a(o)}function r(){typeof e.removeListener=="function"&&e.removeListener("error",i),t([].slice.call(arguments))}Vl(e,n,r,{once:!0}),n!=="error"&&Qg(e,i,{once:!0})})}function Qg(e,n,t){typeof e.on=="function"&&Vl(e,"error",n,t)}function Vl(e,n,t,a){if(typeof e.on=="function")a.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function i(r){a.once&&e.removeEventListener(n,i),t(r)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var dn=Ne((b1,Lc)=>{Lc.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var bs=Ne(_r=>{function Yb(e){return typeof e!="number"||isNaN(e)?1:e}function Zb(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return i(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r),t}function Zd(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return i(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},t.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},t.fromMinimalEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r,t.fromMinimalEntry=r),t}_r.createNodeValueGetter=Zb;_r.createEdgeValueGetter=Zd;_r.createEdgeWeightGetter=function(e){return Zd(e,Yb)}});var nh=Ne((NS,th)=>{var Ce=0,Te=1,he=2,fe=3,Ft=4,zt=5,pe=6,Jd=7,kr=8,Qd=9,Jb=0,Qb=1,e0=2,Ie=0,rt=1,Be=2,Sn=3,Kt=4,ke=5,$e=6,St=7,Tt=8,eh=3,gt=10,t0=3,Ge=9,xs=10;th.exports=function(n,t,a){var i,r,o,s,l,c,u,d,f,g,p=t.length,y=a.length,v=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,x,b,_,S,k,w,E,T=[];for(o=0;o<p;o+=gt)t[o+Ft]=t[o+he],t[o+zt]=t[o+fe],t[o+he]=0,t[o+fe]=0;if(n.outboundAttractionDistribution){for(x=0,o=0;o<p;o+=gt)x+=t[o+pe];x/=p/gt}if(n.barnesHutOptimize){var A=1/0,L=-1/0,C=1/0,P=-1/0,R,M,G;for(o=0;o<p;o+=gt)A=Math.min(A,t[o+Ce]),L=Math.max(L,t[o+Ce]),C=Math.min(C,t[o+Te]),P=Math.max(P,t[o+Te]);var z=L-A,N=P-C;for(z>N?(C-=(z-N)/2,P=C+z):(A-=(N-z)/2,L=A+N),T[0+Ie]=-1,T[0+rt]=(A+L)/2,T[0+Be]=(C+P)/2,T[0+Sn]=Math.max(L-A,P-C),T[0+Kt]=-1,T[0+ke]=-1,T[0+$e]=0,T[0+St]=0,T[0+Tt]=0,i=1,o=0;o<p;o+=gt)for(r=0,G=eh;;)if(T[r+ke]>=0){t[o+Ce]<T[r+rt]?t[o+Te]<T[r+Be]?R=T[r+ke]:R=T[r+ke]+Ge:t[o+Te]<T[r+Be]?R=T[r+ke]+Ge*2:R=T[r+ke]+Ge*3,T[r+St]=(T[r+St]*T[r+$e]+t[o+Ce]*t[o+pe])/(T[r+$e]+t[o+pe]),T[r+Tt]=(T[r+Tt]*T[r+$e]+t[o+Te]*t[o+pe])/(T[r+$e]+t[o+pe]),T[r+$e]+=t[o+pe],r=R;continue}else if(T[r+Ie]<0){T[r+Ie]=o;break}else{if(T[r+ke]=i*Ge,d=T[r+Sn]/2,f=T[r+ke],T[f+Ie]=-1,T[f+rt]=T[r+rt]-d,T[f+Be]=T[r+Be]-d,T[f+Sn]=d,T[f+Kt]=f+Ge,T[f+ke]=-1,T[f+$e]=0,T[f+St]=0,T[f+Tt]=0,f+=Ge,T[f+Ie]=-1,T[f+rt]=T[r+rt]-d,T[f+Be]=T[r+Be]+d,T[f+Sn]=d,T[f+Kt]=f+Ge,T[f+ke]=-1,T[f+$e]=0,T[f+St]=0,T[f+Tt]=0,f+=Ge,T[f+Ie]=-1,T[f+rt]=T[r+rt]+d,T[f+Be]=T[r+Be]-d,T[f+Sn]=d,T[f+Kt]=f+Ge,T[f+ke]=-1,T[f+$e]=0,T[f+St]=0,T[f+Tt]=0,f+=Ge,T[f+Ie]=-1,T[f+rt]=T[r+rt]+d,T[f+Be]=T[r+Be]+d,T[f+Sn]=d,T[f+Kt]=T[r+Kt],T[f+ke]=-1,T[f+$e]=0,T[f+St]=0,T[f+Tt]=0,i+=4,t[T[r+Ie]+Ce]<T[r+rt]?t[T[r+Ie]+Te]<T[r+Be]?R=T[r+ke]:R=T[r+ke]+Ge:t[T[r+Ie]+Te]<T[r+Be]?R=T[r+ke]+Ge*2:R=T[r+ke]+Ge*3,T[r+$e]=t[T[r+Ie]+pe],T[r+St]=t[T[r+Ie]+Ce],T[r+Tt]=t[T[r+Ie]+Te],T[R+Ie]=T[r+Ie],T[r+Ie]=-1,t[o+Ce]<T[r+rt]?t[o+Te]<T[r+Be]?M=T[r+ke]:M=T[r+ke]+Ge:t[o+Te]<T[r+Be]?M=T[r+ke]+Ge*2:M=T[r+ke]+Ge*3,R===M)if(G--){r=R;continue}else{G=eh;break}T[M+Ie]=o;break}}if(n.barnesHutOptimize)for(b=n.scalingRatio,o=0;o<p;o+=gt)for(r=0;;)if(T[r+ke]>=0)if(w=Math.pow(t[o+Ce]-T[r+St],2)+Math.pow(t[o+Te]-T[r+Tt],2),g=T[r+Sn],4*g*g/w<m){if(_=t[o+Ce]-T[r+St],S=t[o+Te]-T[r+Tt],v===!0?w>0?(E=b*t[o+pe]*T[r+$e]/w,t[o+he]+=_*E,t[o+fe]+=S*E):w<0&&(E=-b*t[o+pe]*T[r+$e]/Math.sqrt(w),t[o+he]+=_*E,t[o+fe]+=S*E):w>0&&(E=b*t[o+pe]*T[r+$e]/w,t[o+he]+=_*E,t[o+fe]+=S*E),r=T[r+Kt],r<0)break;continue}else{r=T[r+ke];continue}else{if(c=T[r+Ie],c>=0&&c!==o&&(_=t[o+Ce]-t[c+Ce],S=t[o+Te]-t[c+Te],w=_*_+S*S,v===!0?w>0?(E=b*t[o+pe]*t[c+pe]/w,t[o+he]+=_*E,t[o+fe]+=S*E):w<0&&(E=-b*t[o+pe]*t[c+pe]/Math.sqrt(w),t[o+he]+=_*E,t[o+fe]+=S*E):w>0&&(E=b*t[o+pe]*t[c+pe]/w,t[o+he]+=_*E,t[o+fe]+=S*E)),r=T[r+Kt],r<0)break;continue}else for(b=n.scalingRatio,s=0;s<p;s+=gt)for(l=0;l<s;l+=gt)_=t[s+Ce]-t[l+Ce],S=t[s+Te]-t[l+Te],v===!0?(w=Math.sqrt(_*_+S*S)-t[s+kr]-t[l+kr],w>0?(E=b*t[s+pe]*t[l+pe]/w/w,t[s+he]+=_*E,t[s+fe]+=S*E,t[l+he]-=_*E,t[l+fe]-=S*E):w<0&&(E=100*b*t[s+pe]*t[l+pe],t[s+he]+=_*E,t[s+fe]+=S*E,t[l+he]-=_*E,t[l+fe]-=S*E)):(w=Math.sqrt(_*_+S*S),w>0&&(E=b*t[s+pe]*t[l+pe]/w/w,t[s+he]+=_*E,t[s+fe]+=S*E,t[l+he]-=_*E,t[l+fe]-=S*E));for(f=n.gravity/n.scalingRatio,b=n.scalingRatio,o=0;o<p;o+=gt)E=0,_=t[o+Ce],S=t[o+Te],w=Math.sqrt(Math.pow(_,2)+Math.pow(S,2)),n.strongGravityMode?w>0&&(E=b*t[o+pe]*f):w>0&&(E=b*t[o+pe]*f/w),t[o+he]-=_*E,t[o+fe]-=S*E;for(b=1*(n.outboundAttractionDistribution?x:1),u=0;u<y;u+=t0)s=a[u+Jb],l=a[u+Qb],d=a[u+e0],k=Math.pow(d,n.edgeWeightInfluence),_=t[s+Ce]-t[l+Ce],S=t[s+Te]-t[l+Te],v===!0?(w=Math.sqrt(_*_+S*S)-t[s+kr]-t[l+kr],n.linLogMode?n.outboundAttractionDistribution?w>0&&(E=-b*k*Math.log(1+w)/w/t[s+pe]):w>0&&(E=-b*k*Math.log(1+w)/w):n.outboundAttractionDistribution?w>0&&(E=-b*k/t[s+pe]):w>0&&(E=-b*k)):(w=Math.sqrt(Math.pow(_,2)+Math.pow(S,2)),n.linLogMode?n.outboundAttractionDistribution?w>0&&(E=-b*k*Math.log(1+w)/w/t[s+pe]):w>0&&(E=-b*k*Math.log(1+w)/w):n.outboundAttractionDistribution?(w=1,E=-b*k/t[s+pe]):(w=1,E=-b*k)),w>0&&(t[s+he]+=_*E,t[s+fe]+=S*E,t[l+he]-=_*E,t[l+fe]-=S*E);var F,W,K,V,ne,J;if(v===!0)for(o=0;o<p;o+=gt)t[o+Qd]!==1&&(F=Math.sqrt(Math.pow(t[o+he],2)+Math.pow(t[o+fe],2)),F>xs&&(t[o+he]=t[o+he]*xs/F,t[o+fe]=t[o+fe]*xs/F),W=t[o+pe]*Math.sqrt((t[o+Ft]-t[o+he])*(t[o+Ft]-t[o+he])+(t[o+zt]-t[o+fe])*(t[o+zt]-t[o+fe])),K=Math.sqrt((t[o+Ft]+t[o+he])*(t[o+Ft]+t[o+he])+(t[o+zt]+t[o+fe])*(t[o+zt]+t[o+fe]))/2,V=.1*Math.log(1+K)/(1+Math.sqrt(W)),ne=t[o+Ce]+t[o+he]*(V/n.slowDown),t[o+Ce]=ne,J=t[o+Te]+t[o+fe]*(V/n.slowDown),t[o+Te]=J);else for(o=0;o<p;o+=gt)t[o+Qd]!==1&&(W=t[o+pe]*Math.sqrt((t[o+Ft]-t[o+he])*(t[o+Ft]-t[o+he])+(t[o+zt]-t[o+fe])*(t[o+zt]-t[o+fe])),K=Math.sqrt((t[o+Ft]+t[o+he])*(t[o+Ft]+t[o+he])+(t[o+zt]+t[o+fe])*(t[o+zt]+t[o+fe]))/2,V=t[o+Jd]*Math.log(1+K)/(1+Math.sqrt(W)),t[o+Jd]=Math.min(1,Math.sqrt(V*(Math.pow(t[o+he],2)+Math.pow(t[o+fe],2))/(1+Math.sqrt(W)))),ne=t[o+Ce]+t[o+he]*(V/n.slowDown),t[o+Ce]=ne,J=t[o+Te]+t[o+fe]*(V/n.slowDown),t[o+Te]=J);return{}}});var ih=Ne(Xt=>{var Wa=10,ah=3;Xt.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,a,i;for(t=0,i=n.length;t<i;t++)if(n[t])for(a in n[t])e[a]=n[t][a];return e};Xt.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};Xt.graphToByteArrays=function(e,n){var t=e.order,a=e.size,i={},r,o=new Float32Array(t*Wa),s=new Float32Array(a*ah);return r=0,e.forEachNode(function(l,c){i[l]=r,o[r]=c.x,o[r+1]=c.y,o[r+2]=0,o[r+3]=0,o[r+4]=0,o[r+5]=0,o[r+6]=1,o[r+7]=1,o[r+8]=c.size||1,o[r+9]=c.fixed?1:0,r+=Wa}),r=0,e.forEachEdge(function(l,c,u,d,f,g,p){var y=i[u],v=i[d],m=n(l,c,u,d,f,g,p);o[y+6]+=m,o[v+6]+=m,s[r]=y,s[r+1]=v,s[r+2]=m,r+=ah}),{nodes:o,edges:s}};Xt.assignLayoutChanges=function(e,n,t){var a=0;e.updateEachNodeAttributes(function(i,r){return r.x=n[a],r.y=n[a+1],a+=Wa,t?t(i,r):r})};Xt.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(a,i){n[t]=i.x,n[t+1]=i.y,t+=Wa})};Xt.collectLayoutChanges=function(e,n,t){for(var a=e.nodes(),i={},r=0,o=0,s=n.length;r<s;r+=Wa){if(t){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=n[r],l.y=n[r+1],l=t(a[o],l),i[a[o]]={x:l.x,y:l.y}}else i[a[o]]={x:n[r],y:n[r+1]};o++}return i};Xt.createWorker=function(n){var t=window.URL||window.webkitURL,a=n.toString(),i=t.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),r=new Worker(i);return t.revokeObjectURL(i),r}});var oh=Ne((zS,rh)=>{rh.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var Ts=Ne((GS,lh)=>{var n0=dn(),a0=bs().createEdgeWeightGetter,i0=nh(),Ua=ih(),r0=oh();function sh(e,n,t){if(!n0(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var a=t.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var i=a0("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,r=typeof t.outputReducer=="function"?t.outputReducer:null,o=Ua.assign({},r0,t.settings),s=Ua.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Ua.graphToByteArrays(n,i),c;for(c=0;c<a;c++)i0(o,l.nodes,l.edges);if(e){Ua.assignLayoutChanges(n,l.nodes,r);return}return Ua.collectLayoutChanges(n,l.nodes)}function o0(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var Ss=sh.bind(null,!1);Ss.assign=sh.bind(null,!0);Ss.inferSettings=o0;lh.exports=Ss});var _s=Ne((OS,uh)=>{function s0(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function ch(e,n){e=e||{};var t={};for(var a in n){var i=e[a],r=n[a];if(!s0(r)){t[a]=ch(i,r);continue}i===void 0?t[a]=r:t[a]=i}return t}uh.exports=ch});var hh=Ne((BS,dh)=>{var l0=dn();dh.exports=function(n){if(!l0(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var ks=Ne((WS,fh)=>{function _t(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(_t.prototype[Symbol.iterator]=function(){return this});_t.of=function(){var e=arguments,n=e.length,t=0;return new _t(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};_t.empty=function(){var e=new _t(function(){return{done:!0}});return e};_t.fromSequence=function(e){var n=0,t=e.length;return new _t(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};_t.is=function(e){return e instanceof _t?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};fh.exports=_t});var Er=Ne(kt=>{var c0=Math.pow(2,8)-1,u0=Math.pow(2,16)-1,d0=Math.pow(2,32)-1,h0=Math.pow(2,7)-1,f0=Math.pow(2,15)-1,g0=Math.pow(2,31)-1;kt.getPointerArray=function(e){var n=e-1;if(n<=c0)return Uint8Array;if(n<=u0)return Uint16Array;if(n<=d0)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};kt.getSignedPointerArray=function(e){var n=e-1;return n<=h0?Int8Array:n<=f0?Int16Array:n<=g0?Int32Array:Float64Array};kt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var p0={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};kt.getMinimalRepresentation=function(e,n){var t=null,a=0,i,r,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],r=kt.getNumberType(o),i=p0[r.name],i>a&&(a=i,t=r);return t};kt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};kt.concat=function(){var e=0,n,t,a;for(n=0,a=arguments.length;n<a;n++)e+=arguments[n].length;var i=new arguments[0].constructor(e);for(n=0,t=0;n<a;n++)i.set(arguments[n],t),t+=arguments[n].length;return i};kt.indices=function(e){for(var n=kt.getPointerArray(e),t=new n(e),a=0;a<e;a++)t[a]=a;return t}});var ph=Ne(($S,gh)=>{var Es=ks(),m0=Er().getPointerArray;function Oe(e,n){arguments.length<2&&(n=e,e=Array);var t=m0(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}Oe.prototype.clear=function(){this.size=0};Oe.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};Oe.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};Oe.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};Oe.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.sparse[n]=this.sparse[e],this.size--,!0)};Oe.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};Oe.prototype.keys=function(){var e=this.size,n=this.dense,t=0;return new Es(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Oe.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new Es(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Oe.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,a=0;return new Es(function(){if(a<e){var i=[n[a],t[a]];return a++,{value:i}}return{done:!0}})};typeof Symbol<"u"&&(Oe.prototype[Symbol.iterator]=Oe.prototype.entries);Oe.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);return Object.defineProperty(e,"constructor",{value:Oe,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Oe.prototype[Symbol.for("nodejs.util.inspect.custom")]=Oe.prototype.inspect);gh.exports=Oe});var vh=Ne((HS,mh)=>{var v0=ks(),y0=Er().getPointerArray;function Ze(e){var n=y0(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}Ze.prototype.clear=function(){this.start=0,this.size=0};Ze.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};Ze.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};Ze.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};Ze.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.capacity,a=this.size,i=this.start,r=0;r<a;)e.call(n,this.dense[i],r,this),i++,r++,i===t&&(i=0)};Ze.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,a=this.start,i=0;return new v0(function(){if(i>=t)return{done:!0};var r=e[a];return a++,i++,a===n&&(a=0),{value:r,done:!1}})};typeof Symbol<"u"&&(Ze.prototype[Symbol.iterator]=Ze.prototype.values);Ze.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:Ze,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(Ze.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ze.prototype.inspect);mh.exports=Ze});var Sh=Ne((jS,xh)=>{function yh(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var bh=yh(Math.random);bh.createRandomIndex=yh;xh.exports=bh});var wh=Ne(ws=>{var Yt=Er(),Th=_s(),_h=bs().createEdgeWeightGetter,kh=Symbol.for("nodejs.util.inspect.custom"),Eh={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Ee(e,n){n=Th(n,Eh);var t=n.resolution,a=_h(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=Yt.getPointerArray(i),o=Yt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Yt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(c=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=c,y===v)f.totalWeights[y]+=c*2,f.loops[y]=c*2;else{f.totalWeights[y]+=c,f.totalWeights[v]+=c;var _=--f.starts[y],S=--f.starts[v];f.neighborhood[_]=v,f.neighborhood[S]=y,f.weights[_]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ee.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var a=this.unused[--this.U],i=this.loops[e];return this.totalWeights[t]-=n+i,this.totalWeights[a]+=n+i,this.belongings[e]=a,this.counts[t]--,this.counts[a]++,a};Ee.prototype.move=function(e,n,t){var a=this.belongings[e],i=this.loops[e];this.totalWeights[a]-=n+i,this.totalWeights[t]+=n+i,this.belongings[e]=t;var r=this.counts[a]--===1;this.counts[t]++,r&&(this.unused[this.U++]=a)};Ee.prototype.computeNodeDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};Ee.prototype.expensiveIsolate=function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};Ee.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};Ee.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var p,y;if(this.keepDendrogram){for(p=this.dendrogram[this.level],y=new(Yt.getPointerArray(a))(t),r=0;r<t;r++)y[r]=this.belongings[p[r]];this.dendrogram.push(y)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],f=e[u],g=f.adj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],g=f.adj,u=+u,this.totalWeights[u]=f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in g)this.neighborhood[c]=+d,this.weights[c]=g[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};Ee.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.starts[t+1];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return r};Ee.prototype.delta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-r*n*this.resolution/(2*i*i)};Ee.prototype.deltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-(r-n)*n*this.resolution/(2*i*i)};Ee.prototype.fastDelta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*r*this.resolution/(2*i)};Ee.prototype.fastDeltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*(r-n)*this.resolution/(2*i)};Ee.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Ee.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};Ee.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)n[this.nodes[a]]=t[a];return n};Ee.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)this.graph.setNodeAttribute(this.nodes[a],e,t[a])};Ee.prototype[kh]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ee,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function Re(e,n){n=Th(n,Eh);var t=n.resolution,a=_h(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=Yt.getPointerArray(i),o=Yt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Yt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.offsets=new r(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.outDegreeWithoutSelfLoops(g),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(g),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(c=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=c,y===v)f.loops[y]+=c,f.totalInWeights[y]+=c,f.totalOutWeights[y]+=c;else{f.totalOutWeights[y]+=c,f.totalInWeights[v]+=c;var _=--f.starts[y],S=--f.offsets[v];f.neighborhood[_]=v,f.neighborhood[S]=y,f.weights[_]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Re.prototype.bounds=Ee.prototype.bounds;Re.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};Re.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};Re.prototype.project=Ee.prototype.project;Re.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};Re.prototype.projectOut=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(i){return e.nodes[i]})}),n};Re.prototype.isolate=function(e,n,t){var a=this.belongings[e];if(this.counts[a]===1)return a;var i=this.unused[--this.U],r=this.loops[e];return this.totalInWeights[a]-=n+r,this.totalInWeights[i]+=n+r,this.totalOutWeights[a]-=t+r,this.totalOutWeights[i]+=t+r,this.belongings[e]=i,this.counts[a]--,this.counts[i]++,i};Re.prototype.move=function(e,n,t,a){var i=this.belongings[e],r=this.loops[e];this.totalInWeights[i]-=n+r,this.totalInWeights[a]+=n+r,this.totalOutWeights[i]-=t+r,this.totalOutWeights[a]+=t+r,this.belongings[e]=a;var o=this.counts[i]--===1;this.counts[a]++,o&&(this.unused[this.U++]=i)};Re.prototype.computeNodeInDegree=function(e){var n,t,a,i=0;for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};Re.prototype.computeNodeOutDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)a=this.weights[n],i+=a;return i};Re.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,t,a,n)};Re.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g,p,y,v,m;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var x,b;if(this.keepDendrogram){for(x=this.dendrogram[this.level],b=new(Yt.getPointerArray(a))(t),r=0;r<t;r++)b[r]=this.belongings[x[r]];this.dendrogram.push(b)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],g=this.offsets[r],f=e[u],v=f.inAdj,m=f.outAdj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],p=o<g,y=p?m:v,u===d){p&&(f.internalWeights+=this.weights[o]);continue}d in y||(y[d]=0),y[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],v=f.inAdj,m=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in m)this.neighborhood[c]=+d,this.weights[c]=m[d],i++,c++;this.offsets[u]=c;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};Re.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.offsets[t];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-this.totalInWeights[t]*this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return r};Re.prototype.delta=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*o+n*s)*this.resolution/(r*r)};Re.prototype.deltaWithOwnCommunity=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*(o-n)+n*(s-t))*this.resolution/(r*r)};Re.prototype.collect=Ee.prototype.collect;Re.prototype.assign=Ee.prototype.assign;Re.prototype[kh]=function(){var e={};Object.defineProperty(e,"constructor",{value:Re,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};ws.UndirectedLouvainIndex=Ee;ws.DirectedLouvainIndex=Re});var Ih=Ne((qS,Ph)=>{var b0=_s(),x0=dn(),S0=hh(),Ah=ph(),Ch=vh(),Rh=Sh().createRandomIndex,Dh=wh(),T0=Dh.UndirectedLouvainIndex,_0=Dh.DirectedLouvainIndex,Lh={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function wr(e,n,t){var a=e.get(n);typeof a>"u"&&(a=0),a+=t,e.set(n,a)}var k0=1e-10;function Ar(e,n,t,a,i){return Math.abs(a-i)<k0?e===n?!1:t>e:a>i}function E0(e,n,t){var a=new T0(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),i=Rh(t.rng),r=!0,o=!0,s,l,c=new Ah(Float64Array,a.C),u,d,f,g,p,y,v,m,x,b,_,S,k,w,E,T,A=0,L=0,C=[],P,R;for(t.fastLocalMoves&&(u=new Ch(a.C));r;){if(b=a.C,r=!1,o=!0,t.fastLocalMoves){for(R=0,y=t.randomWalk?i(b):0,v=0;v<b;v++,y++)m=y%b,u.enqueue(m);for(;u.size!==0;){for(m=u.dequeue(),L++,_=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],g=a.weights[d],l=a.belongings[x],_+=g,wr(c,l,g);for(w=a.fastDeltaWithOwnCommunity(m,_,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],A++,T=a.fastDelta(m,_,S,l),E=Ar(k,s,l,T,w),E&&(w=T,k=l));if(w<0){if(k=a.isolate(m,_),k===s)continue}else{if(k===s)continue;a.move(m,_,k)}for(r=!0,R++,d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],l=a.belongings[x],l!==k&&u.enqueue(x)}C.push(R)}else for(P=[],C.push(P);o;){for(o=!1,R=0,y=t.randomWalk?i(b):0,v=0;v<b;v++,y++){for(m=y%b,L++,_=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],g=a.weights[d],l=a.belongings[x],_+=g,wr(c,l,g);for(w=a.fastDeltaWithOwnCommunity(m,_,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],A++,T=a.fastDelta(m,_,S,l),E=Ar(k,s,l,T,w),E&&(w=T,k=l));if(w<0){if(k=a.isolate(m,_),k===s)continue}else{if(k===s)continue;a.move(m,_,k)}o=!0,R++}P.push(R),r=o||r}r&&a.zoomOut()}var M={index:a,deltaComputations:A,nodesVisited:L,moves:C};return M}function w0(e,n,t){var a=new _0(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),i=Rh(t.rng),r=!0,o=!0,s,l,c=new Ah(Float64Array,a.C),u,d,f,g,p,y,v,m,x,b,_,S,k,w,E,T,A,L,C,P=0,R=0,M=[],G,z;for(t.fastLocalMoves&&(u=new Ch(a.C));r;){if(S=a.C,r=!1,o=!0,t.fastLocalMoves){for(z=0,m=t.randomWalk?i(S):0,x=0;x<S;x++,m++)b=m%S,u.enqueue(b);for(;u.size!==0;){for(b=u.dequeue(),R++,k=0,w=0,c.clear(),s=a.belongings[b],d=a.starts[b],f=a.starts[b+1],g=a.offsets[b];d<f;d++)p=d<g,_=a.neighborhood[d],y=a.weights[d],l=a.belongings[_],p?w+=y:k+=y,wr(c,l,y);for(A=a.deltaWithOwnCommunity(b,k,w,c.get(s)||0,s),T=s,v=0;v<c.size;v++)l=c.dense[v],l!==s&&(E=c.vals[v],P++,C=a.delta(b,k,w,E,l),L=Ar(T,s,l,C,A),L&&(A=C,T=l));if(A<0){if(T=a.isolate(b,k,w),T===s)continue}else{if(T===s)continue;a.move(b,k,w,T)}for(r=!0,z++,d=a.starts[b],f=a.starts[b+1];d<f;d++)_=a.neighborhood[d],l=a.belongings[_],l!==T&&u.enqueue(_)}M.push(z)}else for(G=[],M.push(G);o;){for(o=!1,z=0,m=t.randomWalk?i(S):0,x=0;x<S;x++,m++){for(b=m%S,R++,k=0,w=0,c.clear(),s=a.belongings[b],d=a.starts[b],f=a.starts[b+1],g=a.offsets[b];d<f;d++)p=d<g,_=a.neighborhood[d],y=a.weights[d],l=a.belongings[_],p?w+=y:k+=y,wr(c,l,y);for(A=a.deltaWithOwnCommunity(b,k,w,c.get(s)||0,s),T=s,v=0;v<c.size;v++)l=c.dense[v],l!==s&&(E=c.vals[v],P++,C=a.delta(b,k,w,E,l),L=Ar(T,s,l,C,A),L&&(A=C,T=l));if(A<0){if(T=a.isolate(b,k,w),T===s)continue}else{if(T===s)continue;a.move(b,k,w,T)}o=!0,z++}G.push(z),r=o||r}r&&a.zoomOut()}var N={index:a,deltaComputations:P,nodesVisited:R,moves:M};return N}function As(e,n,t,a){if(!x0(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var i=S0(t);if(i==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=b0(a,Lh);var r=0;if(t.size===0){if(e){t.forEachNode(function(d){t.setNodeAttribute(d,a.nodeCommunityAttribute,r++)});return}var o={};return t.forEachNode(function(d){o[d]=r++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.resolution}:o}var s=i==="undirected"?E0:w0,l=s(n,t,a),c=l.index;if(!n){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Cr=As.bind(null,!1,!1);Cr.assign=As.bind(null,!0,!1);Cr.detailed=As.bind(null,!1,!0);Cr.defaults=Lh;Ph.exports=Cr});var Yl=He(Ot(),1);function ep(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let a in arguments[n])e[a]=arguments[n][a];return e}var Le=ep;typeof Object.assign=="function"&&(Le=Object.assign);function tt(e,n,t,a){let i=e._nodes.get(n),r=null;return i&&(a==="mixed"?r=i.out&&i.out[t]||i.undirected&&i.undirected[t]:a==="directed"?r=i.out&&i.out[t]:r=i.undirected&&i.undirected[t]),r}function Me(e){return typeof e=="object"&&e!==null}function Zl(e){let n;for(n in e)return!1;return!0}function et(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function ut(e,n,t){let a={enumerable:!0,configurable:!0};typeof t=="function"?a.get=t:(a.value=t,a.writable=!1),Object.defineProperty(e,n,a)}function ql(e){return!(!Me(e)||e.attributes&&!Array.isArray(e.attributes))}function tp(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Rt(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(a=n.next(),a.done){n=null;continue}break}while(!0);return a}}}function Ln(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var fa=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class e extends fa{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},H=class e extends fa{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},Q=class e extends fa{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Jl(e,n){this.key=e,this.attributes=n,this.clear()}Jl.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Ql(e,n){this.key=e,this.attributes=n,this.clear()}Ql.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function ec(e,n){this.key=e,this.attributes=n,this.clear()}ec.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Pn(e,n,t,a,i){this.key=n,this.attributes=i,this.undirected=e,this.source=t,this.target=a}Pn.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&t===a)&&(this.target[n][t]=this)};Pn.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,a=this.target.key;this.undirected&&(e=n="undirected");let i=this.source[e],r=i[a];if(typeof r>"u"){i[a]=this,this.undirected&&t===a||(this.target[n][t]=this);return}r.previous=this,this.next=r,i[a]=this,this.target[n][t]=this};Pn.prototype.detach=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),delete this.source[t][n],delete this.target[a][e]};Pn.prototype.detachMulti=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[a][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var tc=0,nc=1,np=2,ac=3;function Dt(e,n,t,a,i,r,o){let s,l,c,u;if(a=""+a,t===tc){if(s=e._nodes.get(a),!s)throw new H(`Graph.${n}: could not find the "${a}" node in the graph.`);c=i,u=r}else if(t===ac){if(i=""+i,l=e._edges.get(i),!l)throw new H(`Graph.${n}: could not find the "${i}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new H(`Graph.${n}: the "${a}" node is not attached to the "${i}" edge (${d}, ${f}).`);c=r,u=o}else{if(l=e._edges.get(a),!l)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`);t===nc?s=l.source:s=l.target,c=i,u=r}return[s,c,u]}function ap(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);return o.attributes[s]}}function ip(e,n,t){e.prototype[n]=function(a,i){let[r]=Dt(this,n,t,a,i);return r.attributes}}function rp(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);return o.attributes.hasOwnProperty(s)}}function op(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Dt(this,n,t,a,i,r,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function sp(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Dt(this,n,t,a,i,r,o);if(typeof c!="function")throw new q(`Graph.${n}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function lp(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function cp(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);if(!Me(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function up(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);if(!Me(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return Le(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function dp(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Dt(this,n,t,a,i,r);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var hp=[{name:e=>`get${e}Attribute`,attacher:ap},{name:e=>`get${e}Attributes`,attacher:ip},{name:e=>`has${e}Attribute`,attacher:rp},{name:e=>`set${e}Attribute`,attacher:op},{name:e=>`update${e}Attribute`,attacher:sp},{name:e=>`remove${e}Attribute`,attacher:lp},{name:e=>`replace${e}Attributes`,attacher:cp},{name:e=>`merge${e}Attributes`,attacher:up},{name:e=>`update${e}Attributes`,attacher:dp}];function fp(e){hp.forEach(function({name:n,attacher:t}){t(e,n("Node"),tc),t(e,n("Source"),nc),t(e,n("Target"),np),t(e,n("Opposite"),ac)})}function gp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes[i]}}function pp(e,n,t){e.prototype[n]=function(a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let r=""+a,o=""+arguments[1];if(i=tt(this,r,o,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${r}" - "${o}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes}}function mp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes.hasOwnProperty(i)}}function vp(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=tt(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return o.attributes[i]=r,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function yp(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=tt(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[i]=r(o.attributes[i]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function bp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return delete r.attributes[i],this.emit("edgeAttributesUpdated",{key:r.key,type:"remove",attributes:r.attributes,name:i}),this}}function xp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Me(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return r.attributes=i,this.emit("edgeAttributesUpdated",{key:r.key,type:"replace",attributes:r.attributes}),this}}function Sp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Me(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return Le(r.attributes,i),this.emit("edgeAttributesUpdated",{key:r.key,type:"merge",attributes:r.attributes,data:i}),this}}function Tp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=tt(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return r.attributes=i(r.attributes),this.emit("edgeAttributesUpdated",{key:r.key,type:"update",attributes:r.attributes}),this}}var _p=[{name:e=>`get${e}Attribute`,attacher:gp},{name:e=>`get${e}Attributes`,attacher:pp},{name:e=>`has${e}Attribute`,attacher:mp},{name:e=>`set${e}Attribute`,attacher:vp},{name:e=>`update${e}Attribute`,attacher:yp},{name:e=>`remove${e}Attribute`,attacher:bp},{name:e=>`replace${e}Attributes`,attacher:xp},{name:e=>`merge${e}Attributes`,attacher:Sp},{name:e=>`update${e}Attributes`,attacher:Tp}];function kp(e){_p.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var Ep=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function wp(e,n,t,a){let i=!1;for(let r in n){if(r===a)continue;let o=n[r];if(i=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&i)return o.key}}function Ap(e,n,t,a){let i,r,o,s=!1;for(let l in n)if(l!==a){i=n[l];do{if(r=i.source,o=i.target,s=t(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected),e&&s)return i.key;i=i.next}while(i!==void 0)}}function so(e,n){let t=Object.keys(e),a=t.length,i,r=0;return{[Symbol.iterator](){return this},next(){do if(i)i=i.next;else{if(r>=a)return{done:!0};let o=t[r++];if(o===n){i=void 0;continue}i=e[o]}while(!i);return{done:!1,value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected}}}}}function Cp(e,n,t,a){let i=n[t];if(!i)return;let r=i.source,o=i.target;if(a(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected)&&e)return i.key}function Rp(e,n,t,a){let i=n[t];if(!i)return;let r=!1;do{if(r=a(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),e&&r)return i.key;i=i.next}while(i!==void 0)}function lo(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let i={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:i}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function Dp(e,n){if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,a=new Array(t),i=n==="undirected",r=e._edges.values(),o=0,s,l;for(;s=r.next(),s.done!==!0;)l=s.value,l.undirected===i&&(a[o++]=l.key);return a}function ic(e,n,t,a){if(n.size===0)return;let i=t!=="mixed"&&t!==n.type,r=t==="undirected",o,s,l=!1,c=n._edges.values();for(;o=c.next(),o.done!==!0;){if(s=o.value,i&&s.undirected!==r)continue;let{key:u,attributes:d,source:f,target:g}=s;if(l=a(u,d,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return u}}function Lp(e,n){if(e.size===0)return Ln();let t=n!=="mixed"&&n!==e.type,a=n==="undirected",i=e._edges.values();return{[Symbol.iterator](){return this},next(){let r,o;for(;;){if(r=i.next(),r.done)return r;if(o=r.value,!(t&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function co(e,n,t,a,i,r){let o=n?Ap:wp,s;if(t!=="undirected"&&(a!=="out"&&(s=o(e,i.in,r),e&&s)||a!=="in"&&(s=o(e,i.out,r,a?void 0:i.key),e&&s))||t!=="directed"&&(s=o(e,i.undirected,r),e&&s))return s}function Pp(e,n,t,a){let i=[];return co(!1,e,n,t,a,function(r){i.push(r)}),i}function Ip(e,n,t){let a=Ln();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(a=Rt(a,so(t.in))),n!=="in"&&typeof t.out<"u"&&(a=Rt(a,so(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(a=Rt(a,so(t.undirected))),a}function uo(e,n,t,a,i,r,o){let s=t?Rp:Cp,l;if(n!=="undirected"&&(typeof i.in<"u"&&a!=="out"&&(l=s(e,i.in,r,o),e&&l)||typeof i.out<"u"&&a!=="in"&&(a||i.key!==r)&&(l=s(e,i.out,r,o),e&&l))||n!=="directed"&&typeof i.undirected<"u"&&(l=s(e,i.undirected,r,o),e&&l))return l}function Mp(e,n,t,a,i){let r=[];return uo(!1,e,n,t,a,i,function(o){r.push(o)}),r}function Np(e,n,t,a){let i=Ln();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&a in t.in&&(i=Rt(i,lo(t.in,a))),typeof t.out<"u"&&n!=="in"&&a in t.out&&(n||t.key!==a)&&(i=Rt(i,lo(t.out,a)))),e!=="directed"&&typeof t.undirected<"u"&&a in t.undirected&&(i=Rt(i,lo(t.undirected,a))),i}function Fp(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return Dp(this,a);if(arguments.length===1){r=""+r;let s=this._nodes.get(r);if(typeof s>"u")throw new H(`Graph.${t}: could not find the "${r}" node in the graph.`);return Pp(this.multi,a==="mixed"?this.type:a,i,s)}if(arguments.length===2){r=""+r,o=""+o;let s=this._nodes.get(r);if(!s)throw new H(`Graph.${t}:  could not find the "${r}" source node in the graph.`);if(!this._nodes.has(o))throw new H(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return Mp(a,this.multi,i,s,o)}throw new q(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function zp(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,ic(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new H(`Graph.${r}: could not find the "${c}" node in the graph.`);return co(!1,this.multi,a==="mixed"?this.type:a,i,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new H(`Graph.${r}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new H(`Graph.${r}:  could not find the "${u}" target node in the graph.`);return uo(!1,a,this.multi,i,f,u,d)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(f);let g=0;c.push((p,y,v,m,x,b,_)=>{d[g++]=u(p,y,v,m,x,b,_)})}else d=[],c.push((f,g,p,y,v,m,x)=>{d.push(u(f,g,p,y,v,m,x))});return this[r].apply(this,c),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,g,p,y,v,m,x)=>{u(f,g,p,y,v,m,x)&&d.push(f)}),this[r].apply(this,c),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let f=d;return c.push((g,p,y,v,m,x,b)=>{f=u(f,g,p,y,v,m,x,b)}),this[r].apply(this,c),f}}function Gp(e,n){let{name:t,type:a,direction:i}=n,r="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,ic(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new H(`Graph.${r}: could not find the "${l}" node in the graph.`);return co(!0,this.multi,a==="mixed"?this.type:a,i,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new H(`Graph.${r}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new H(`Graph.${r}:  could not find the "${c}" target node in the graph.`);return uo(!0,a,this.multi,i,d,c,u)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,y,v,m)=>c(d,f,g,p,y,v,m)),!!this[r].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,y,v,m)=>!c(d,f,g,p,y,v,m)),!this[r].apply(this,l)}}function Op(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Ln();if(!arguments.length)return Lp(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${r}: could not find the "${o}" node in the graph.`);return Ip(a,i,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${r}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new H(`Graph.${r}:  could not find the "${s}" target node in the graph.`);return Np(a,i,l,s)}throw new q(`Graph.${r}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Bp(e){Ep.forEach(n=>{Fp(e,n),zp(e,n),Gp(e,n),Op(e,n)})}var Wp=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Ti(){this.A=null,this.B=null}Ti.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};Ti.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function da(e,n,t,a,i){for(let r in a){let o=a[r],s=o.source,l=o.target,c=s===t?l:s;if(n&&n.has(c.key))continue;let u=i(c.key,c.attributes);if(e&&u)return c.key}}function ho(e,n,t,a,i){if(n!=="mixed"){if(n==="undirected")return da(e,null,a,a.undirected,i);if(typeof t=="string")return da(e,null,a,a[t],i)}let r=new Ti,o;if(n!=="undirected"){if(t!=="out"){if(o=da(e,null,a,a.in,i),e&&o)return o;r.wrap(a.in)}if(t!=="in"){if(o=da(e,r,a,a.out,i),e&&o)return o;r.wrap(a.out)}}if(n!=="directed"&&(o=da(e,r,a,a.undirected,i),e&&o))return o}function Up(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let a=[];return ho(!1,e,n,t,function(i){a.push(i)}),a}function ha(e,n,t){let a=Object.keys(t),i=a.length,r=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(r>=i)return e&&e.wrap(t),{done:!0};let s=t[a[r++]],l=s.source,c=s.target;if(o=l===n?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function $p(e,n,t){if(e!=="mixed"){if(e==="undirected")return ha(null,t,t.undirected);if(typeof n=="string")return ha(null,t,t[n])}let a=Ln(),i=new Ti;return e!=="undirected"&&(n!=="out"&&(a=Rt(a,ha(i,t,t.in))),n!=="in"&&(a=Rt(a,ha(i,t,t.out)))),e!=="directed"&&(a=Rt(a,ha(i,t,t.undirected))),a}function Hp(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];r=""+r;let o=this._nodes.get(r);if(typeof o>"u")throw new H(`Graph.${t}: could not find the "${r}" node in the graph.`);return Up(a==="mixed"?this.type:a,i,o)}}function jp(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${r}: could not find the "${c}" node in the graph.`);ho(!1,a==="mixed"?this.type:a,i,d,u)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(c,u){let d=[];return this[r](c,(f,g)=>{d.push(u(f,g))}),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(c,u){let d=[];return this[r](c,(f,g)=>{u(f,g)&&d.push(f)}),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[r](c,(g,p)=>{f=u(f,g,p)}),f}}function Vp(e,n){let{name:t,type:a,direction:i}=n,r=t[0].toUpperCase()+t.slice(1,-1),o="find"+r;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${o}: could not find the "${c}" node in the graph.`);return ho(!0,a==="mixed"?this.type:a,i,d,u)};let s="some"+r;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+r;e.prototype[l]=function(c,u){return!this[o](c,(f,g)=>!u(f,g))}}function qp(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Ln();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new H(`Graph.${r}: could not find the "${o}" node in the graph.`);return $p(a==="mixed"?this.type:a,i,s)}}function Kp(e){Wp.forEach(n=>{Hp(e,n),jp(e,n),Vp(e,n),qp(e,n)})}function mi(e,n,t,a,i){let r=a._nodes.values(),o=a.type,s,l,c,u,d,f,g;for(;s=r.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(n&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(t&&!p&&(g=i(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function Xp(e,n){let t={key:e};return Zl(n.attributes)||(t.attributes=Le({},n.attributes)),t}function Yp(e,n,t){let a={key:n,source:t.source.key,target:t.target.key};return Zl(t.attributes)||(a.attributes=Le({},t.attributes)),e==="mixed"&&t.undirected&&(a.undirected=!0),a}function Zp(e){if(!Me(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Me(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function Jp(e){if(!Me(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Me(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Qp=tp(),em=new Set(["directed","undirected","mixed"]),Kl=new Set(["domain","_events","_eventsCount","_maxListeners"]),tm=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],nm={allowSelfLoops:!0,multi:!1,type:"mixed"};function am(e,n,t){if(t&&!Me(t))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new Q(`Graph.addNode: the "${n}" node already exist in the graph.`);let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Xl(e,n,t){let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function rc(e,n,t,a,i,r,o,s){if(!a&&e.type==="undirected")throw new Q(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new Q(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Me(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(r=""+r,o=""+o,s=s||{},!e.allowSelfLoops&&r===o)throw new Q(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(r),c=e._nodes.get(o);if(!l)throw new H(`Graph.${n}: source node "${r}" not found.`);if(!c)throw new H(`Graph.${n}: target node "${o}" not found.`);let u={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new Q(`Graph.${n}: the "${i}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new Q(`Graph.${n}: an edge linking "${r}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Pn(a,i,l,c,s);e._edges.set(i,d);let f=r===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=i,e.emit("edgeAdded",u),i}function im(e,n,t,a,i,r,o,s,l){if(!a&&e.type==="undirected")throw new Q(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new Q(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Me(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}r=""+r,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&r===o)throw new Q(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=e._nodes.get(r),d=e._nodes.get(o),f,g;if(!t&&(f=e._edges.get(i),f)){if((f.source.key!==r||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==r))throw new Q(`Graph.${n}: inconsistency detected when attempting to merge the "${i}" edge with "${r}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&u&&(g=a?u.undirected[o]:u.out[o]),g){let x=[g.key,!1,!1,!1];if(l?!c:!s)return x;if(l){let b=g.attributes;g.attributes=c(b),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else Le(g.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return x}s=s||{},l&&c&&(s=c(s));let p={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new Q(`Graph.${n}: the "${i}" edge already exists in the graph.`);let y=!1,v=!1;u||(u=Xl(e,r,{}),y=!0,r===o&&(d=u,v=!0)),d||(d=Xl(e,o,{}),v=!0),f=new Pn(a,i,u,d,s),e._edges.set(i,f);let m=r===o;return a?(u.undirectedDegree++,d.undirectedDegree++,m&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,m&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,p.key=i,e.emit("edgeAdded",p),[i,!0,y,v]}function Dn(e,n){e._edges.delete(n.key);let{source:t,target:a,attributes:i}=n,r=n.undirected,o=t===a;r?(t.undirectedDegree--,a.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,a.inDegree--,o&&(t.directedLoops--,e._directedSelfLoopCount--)),e.multi?n.detachMulti():n.detach(),r?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:i,source:t.key,target:a.key,undirected:r})}var ge=class e extends Yl.EventEmitter{constructor(n){if(super(),n=Le({},nm,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!em.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?Jl:n.type==="directed"?Ql:ec;et(this,"NodeDataClass",t);let a="geid_"+Qp()+"_",i=0,r=()=>{let o;do o=a+i++;while(this._edges.has(o));return o};et(this,"_attributes",{}),et(this,"_nodes",new Map),et(this,"_edges",new Map),et(this,"_directedSize",0),et(this,"_undirectedSize",0),et(this,"_directedSelfLoopCount",0),et(this,"_undirectedSelfLoopCount",0),et(this,"_edgeKeyGenerator",r),et(this,"_options",n),Kl.forEach(o=>et(this,o,this[o])),ut(this,"order",()=>this._nodes.size),ut(this,"size",()=>this._edges.size),ut(this,"directedSize",()=>this._directedSize),ut(this,"undirectedSize",()=>this._undirectedSize),ut(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),ut(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),ut(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),ut(this,"multi",this._options.multi),ut(this,"type",this._options.type),ut(this,"allowSelfLoops",this._options.allowSelfLoops),ut(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+n,i=this._edges.get(a);return!!i&&!i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.out.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+n,i=this._edges.get(a);return!!i&&i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let a=""+n;return this._edges.has(a)}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?typeof a.out<"u"&&a.out.hasOwnProperty(t)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new Q("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||void 0;if(i)return i.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new Q("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let i=a.undirected&&a.undirected[t]||void 0;if(i)return i.key}edge(n,t){if(this.multi)throw new Q("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.edge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||a.undirected&&a.undirected[t]||void 0;if(i)return i.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in||t in a.out}areOutNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.out}areInNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in a.undirected}areNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in a.in||t in a.out)||this.type!=="directed"&&t in a.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.in||this.type!=="directed"&&t in a.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.out||this.type!=="directed"&&t in a.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree),a}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.outDegree),a}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree),a}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree,i+=t.directedLoops),a-i}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.outDegree,i+=t.directedLoops),a-i}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree,i+=t.directedLoops*2),a-i}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let a=this._edges.get(t);if(!a)throw new H(`Graph.opposite: could not find the "${t}" edge in the graph.`);let i=a.source.key,r=a.target.key;if(n===i)return r;if(n===r)return i;throw new H(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${i}, ${r}).`)}hasExtremity(n,t){n=""+n,t=""+t;let a=this._edges.get(n);if(!a)throw new H(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return a.source.key===t||a.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return am(this,n,t).key}mergeNode(n,t){if(t&&!Me(t))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let a=this._nodes.get(n);return a?(t&&(Le(a.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:a.attributes,data:t})),[n,!1]):(a=new this.NodeDataClass(n,t),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let a=this._nodes.get(n);if(a){if(t){let r=a.attributes;a.attributes=t(r),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:a.attributes})}return[n,!1]}let i=t?t({}):{};return a=new this.NodeDataClass(n,i),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:i}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.dropNode: could not find the "${n}" node in the graph.`);let a;if(this.type!=="undirected"){for(let i in t.out){a=t.out[i];do Dn(this,a),a=a.next;while(a)}for(let i in t.in){a=t.in[i];do Dn(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let i in t.undirected){a=t.undirected[i];do Dn(this,a),a=a.next;while(a)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let a=""+arguments[0],i=""+arguments[1];if(t=tt(this,a,i,this.type),!t)throw new H(`Graph.dropEdge: could not find the "${a}" -> "${i}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new H(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return Dn(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new Q("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Q("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let a=tt(this,n,t,"directed");if(!a)throw new H(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Dn(this,a),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new Q("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Q("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=tt(this,n,t,"undirected");if(!a)throw new H(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return Dn(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[n];return this._attributes[n]=t(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Me(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Me(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return Le(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!ql(t))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,r.attributes=n(r.key,r.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!ql(t))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),i,r,o,s;for(;i=a.next(),i.done!==!0;)r=i.value,o=r.source,s=r.target,r.attributes=n(r.key,r.attributes,o.key,s.key,o.attributes,s.attributes,r.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");mi(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");mi(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");mi(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");mi(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return i.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),a,i,r=new Array(this.order),o=0;for(;a=t.next(),a.done!==!0;)i=a.value,r[o++]=n(i.key,i.attributes);return r}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new q("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,!n(i.key,i.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),a,i,r=[];for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)&&r.push(i.key);return r}reduceNodes(n,t){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=t,i=this._nodes.values(),r,o;for(;r=i.next(),r.done!==!0;)o=r.value,a=n(a,o.key,o.attributes);return a}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let a=t.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((i,r)=>{n[t++]=Xp(r,i)});let a=new Array(this._edges.size);return t=0,this._edges.forEach((i,r)=>{a[t++]=Yp(this.type,r,i)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:a}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,c)=>{t?this.mergeNode(l,c):this.addNode(l,c)}),n.forEachEdge((l,c,u,d,f,g,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):p?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Me(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Me(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let a,i,r,o,s;if(n.nodes){if(r=n.nodes,!Array.isArray(r))throw new q("Graph.import: invalid nodes. Expecting an array.");for(a=0,i=r.length;a<i;a++){o=r[a],Zp(o);let{key:l,attributes:c}=o;t?this.mergeNode(l,c):this.addNode(l,c)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),r=n.edges,!Array.isArray(r))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,i=r.length;a<i;a++){s=r[a],Jp(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,g;"key"in s?(g=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,c,u,d)):(g=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,c,u,d))}}return this}nullCopy(n){let t=new e(Le({},this._options,n));return t.replaceAttributes(Le({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this._nodes.forEach((a,i)=>{let r=Le({},a.attributes);a=new t.NodeDataClass(i,r),t._nodes.set(i,a)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new Q(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new Q("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new Q("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),a=this._edges.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,rc(t,"copy",!1,r.undirected,r.key,r.source.key,r.target.key,Le({},r.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((r,o)=>{n[o]=r.attributes});let t={},a={};this._edges.forEach((r,o)=>{let s=r.undirected?"--":"->",l="",c=r.source.key,u=r.target.key,d;r.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,t[l]=r.attributes});let i={};for(let r in this)this.hasOwnProperty(r)&&!Kl.has(r)&&typeof this[r]!="function"&&typeof r!="symbol"&&(i[r]=this[r]);return i.attributes=this._attributes,i.nodes=n,i.edges=t,et(i,"constructor",this.constructor),i}};typeof Symbol<"u"&&(ge.prototype[Symbol.for("nodejs.util.inspect.custom")]=ge.prototype.inspect);tm.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),a=n==="add"?rc:im;e.generateKey?ge.prototype[t]=function(i,r,o){return a(this,t,!0,(e.type||this.type)==="undirected",null,i,r,o,n==="update")}:ge.prototype[t]=function(i,r,o,s){return a(this,t,!1,(e.type||this.type)==="undirected",i,r,o,s,n==="update")}})});fp(ge);kp(ge);Bp(ge);Kp(ge);var vi=class extends ge{constructor(n){let t=Le({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},yi=class extends ge{constructor(n){let t=Le({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},bi=class extends ge{constructor(n){let t=Le({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},xi=class extends ge{constructor(n){let t=Le({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},Si=class extends ge{constructor(n){let t=Le({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function In(e){e.from=function(n,t){let a=Le({},n.options,t),i=new e(a);return i.import(n),i}}In(ge);In(vi);In(yi);In(bi);In(xi);In(Si);ge.Graph=ge;ge.DirectedGraph=vi;ge.UndirectedGraph=yi;ge.MultiGraph=bi;ge.MultiDirectedGraph=xi;ge.MultiUndirectedGraph=Si;ge.InvalidArgumentsGraphError=q;ge.NotFoundGraphError=H;ge.UsageGraphError=Q;function ki(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function Ei(e,n){if(e){if(typeof e=="string")return ki(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?ki(e,n):void 0}}function rm(e){if(Array.isArray(e))return e}function om(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var a,i,r,o,s=[],l=!0,c=!1;try{if(r=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(a=r.call(t)).done)&&(s.push(a.value),s.length!==n);l=!0);}catch(u){c=!0,i=u}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return s}}function sm(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,n){return rm(e)||om(e,n)||Ei(e,n)||sm()}function U(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=Ei(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var a=0,i=function(){};return{s:i,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,r=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw r}}}}function je(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function pa(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function fo(e,n){var t=Math.sin(n),a=Math.cos(n);return e[0]=a,e[1]=t,e[3]=-t,e[4]=a,e}function go(e,n,t){return e[6]=n,e[7]=t,e}function Lt(e,n){var t=e[0],a=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=n[0],f=n[1],g=n[2],p=n[3],y=n[4],v=n[5],m=n[6],x=n[7],b=n[8];return e[0]=d*t+f*r+g*l,e[1]=d*a+f*o+g*c,e[2]=d*i+f*s+g*u,e[3]=p*t+y*r+v*l,e[4]=p*a+y*o+v*c,e[5]=p*i+y*s+v*u,e[6]=m*t+x*r+b*l,e[7]=m*a+x*o+b*c,e[8]=m*i+x*s+b*u,e}function wi(e,n){var t=Math.cos(n),a=Math.sin(n);return{x:t*e.x+a*e.y,y:-a*e.x+t*e.y}}function sn(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],i=e[1],r=e[3],o=e[4],s=e[6],l=e[7],c=n.x,u=n.y;return{x:c*a+u*r+s*t,y:c*i+u*o+l*t}}function oc(e,n){var t=e.height/e.width,a=n.height/n.width;return t<1&&a>1||t>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/t,t))}function Pt(e,n,t,a,i){var r=e.angle,o=e.ratio,s=e.x,l=e.y,c=n.width,u=n.height,d=je(),f=Math.min(c,u)-2*a,g=oc(n,t);return i?(Lt(d,go(je(),s,l)),Lt(d,pa(je(),o)),Lt(d,fo(je(),r)),Lt(d,pa(je(),c/f/2/g,u/f/2/g))):(Lt(d,pa(je(),2*(f/c)*g,2*(f/u)*g)),Lt(d,fo(je(),-r)),Lt(d,pa(je(),1/o)),Lt(d,go(je(),-s,-l))),d}function po(e,n,t){var a=sn(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),i=a.x,r=a.y;return 1/Math.sqrt(Math.pow(i,2)+Math.pow(r,2))/t.width}function Ai(e,n,t,a,i){var r=Math.floor(n/i*a),o=Math.floor(e.drawingBufferHeight/i-t/i*a);return[r,o]}var Mn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},sc=new Int8Array(4),_i=new Int32Array(sc.buffer,0,1),lc=new Float32Array(sc.buffer,0,1),lm=/^\s*rgba?\s*\(/,cm=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function ma(e){var n=0,t=0,a=0,i=1,r=e.toLowerCase();if(r==="transparent")return{r:0,g:0,b:0,a:0};if(r in Mn)return ma(Mn[r]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(i=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(lm.test(e)){var o=e.match(cm);o&&(n=+o[1],t=+o[2],a=+o[3],o[4]&&(i=+o[4]))}return{r:n,g:t,b:a,a:i}}function va(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=ma(e),a=t.r,i=t.g,r=t.b,o=t.a;return n?[a/255*o,i/255*o,r/255*o,o]:[a/255,i/255,r/255,o]}var Nn={};for(ga in Mn)Nn[ga]=Ve(Mn[ga]),Nn[Mn[ga]]=Nn[ga];var ga;function cc(e,n,t,a,i){return _i[0]=a<<24|t<<16|n<<8|e,i&&(_i[0]=_i[0]&4278190079),lc[0]}function Ve(e){if(e=e.toLowerCase(),typeof Nn[e]<"u")return Nn[e];var n=ma(e),t=n.r,a=n.g,i=n.b,r=n.a;r=r*255|0;var o=cc(t,a,i,r,!0);return Nn[e]=o,o}function It(e,n){lc[0]=Ve(e);var t=_i[0];n&&(t=t|16777216);var a=t&255,i=t>>8&255,r=t>>16&255,o=t>>24&255;return[a,i,r,o]}function ln(e){var n=e>>>8&255,t=e>>>16&255,a=e>>>24&255,i=e&255;return(i<<24|a<<16|t<<8|n)>>>0}function Ci(e,n,t,a){return(t<<24|n<<16|e<<8|a)>>>0}function mo(e,n,t,a,i,r){var o=Ai(e,t,a,i,r),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],g=d[1],p=d[2],y=d[3];return[f,g,p,y]}function vo(e){var n=ma(e),t=n.r,a=n.g,i=n.b,r=n.a,o=(t/255).toFixed(6),s=(a/255).toFixed(6),l=(i/255).toFixed(6),c=r.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function um(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function hc(e){var n=um(e,"string");return typeof n=="symbol"?n:n+""}function D(e,n,t){return(n=hc(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function uc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function $(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?uc(Object(t),!0).forEach(function(a){D(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):uc(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function re(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function dc(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,hc(a.key),a)}}function oe(e,n,t){return n&&dc(e.prototype,n),t&&dc(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function cn(e){return cn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},cn(e)}function fc(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(fc=function(){return!!e})()}function dm(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function hm(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return dm(e)}function xe(e,n,t){return n=cn(n),hm(e,fc()?Reflect.construct(n,t||[],cn(e).constructor):n.apply(e,t))}function yo(e,n){return yo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},yo(e,n)}function Se(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&yo(e,n)}function fm(e){if(Array.isArray(e))return ki(e)}function gm(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function pm(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return fm(e)||gm(e)||Ei(e)||pm()}function ie(e){"@babel/helpers - typeof";return ie=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ie(e)}function dt(e){return ie(e)==="object"&&e!==null&&"attribute"in e}function Bt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function ya(e){var n,t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,i=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!dt(i)){var r=i,o=`
vec4 layer_fill() {
  return `.concat(vo(r),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=i.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function ba(e,n){if(typeof e=="string"){var t=va(e).map(function(c){return c.toFixed(6)}),a=se(t,4),i=a[0],r=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(i,", ").concat(r,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Wt(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var a=ba(n,"plainColor"),i=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:i,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function xa(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function Sa(e){var n=e??{},t=n.segments,a=t===void 0?32:t,i=`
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
`;return{name:"loop",segments:a,glsl:i,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var bc=He(Ot());function gc(e){return ie(e)==="object"&&"glsl"in e&&!("attributes"in e)}function pc(e){return ie(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Ta={shapes:[Bt()],variables:{},layers:[ya()],label:{},backdrop:{},labelAttachments:{}},Fn={paths:[xa(),Sa()],extremities:[],variables:{},layers:[Wt()],defaultHead:"none",defaultTail:"none",label:{}},Ri=["nodes","topNodes"],Di=["edges","topEdges"],Li=[].concat(Di,Ri),mc={nodes:Ta,edges:Fn,depthLayers:Z(Li)};var mm=function(n){return n},vm=function(n){return n*n},ym=function(n){return n*(2-n)},bm=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},xm=function(n){return n*n*n},Sm=function(n){return--n*n*n+1},Tm=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},_m=function(n){return n===0?0:Math.pow(2,10*(n-1))},km=function(n){return n===1?1:1-Math.pow(2,-10*n)},Em=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},bo={linear:mm,quadraticIn:vm,quadraticOut:ym,quadraticInOut:bm,cubicIn:xm,cubicOut:Sm,cubicInOut:Tm,exponentialIn:_m,exponentialOut:km,exponentialInOut:Em};function Pi(e){return e?typeof e=="function"?e:bo[e]:bo.linear}function So(e){return ie(e)==="object"&&e!==null&&"attribute"in e}function xc(e){return typeof e=="function"}function Sc(e){return ie(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function Tc(e){return ie(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function _c(e){return ie(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var wm={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Am={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Cm={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function kc(e){return $($({},wm),e)}function Ec(e){return $($({},Am),e)}function To(e){return $($({},Cm),e)}var Rm={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Dm={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Mi={nodes:$($({},Rm),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:$($({},Dm),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Lm(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function Pm(e){return"dict"in e}function Ni(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):ie(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function Im(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function Mm(e,n,t){var a,i,r,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(i=e.maxValue)!==null&&i!==void 0?i:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var g=Pi(e.easing);f=g(f);var p=(r=e.min)!==null&&r!==void 0?r:0,y=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(y-p)}function Nm(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var a=String(t);return a in e.dict?e.dict[a]:e.defaultValue}function Fm(e,n,t){return Pm(e)?Nm(e,n):Lm(e)?Mm(e,n):Im(e,n)}function wc(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):ie(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function Ii(e,n,t,a,i,r){if(e==null)return r;if(ie(e)!=="object"&&typeof e!="function")return e;if(Sc(e)){var o=e.when(n,t,a,i)?e.then:e.else;return o===void 0?r:Ii(o,n,t,a,i,r)}if(Tc(e)){var s=Ni(e.whenState,t)?e.then:e.else;return s===void 0?r:Ii(s,n,t,a,i,r)}if(_c(e)){var l=wc(e.whenData,n)?e.then:e.else;return l===void 0?r:Ii(l,n,t,a,i,r)}if(xc(e)){var c=e(n,t,a,i);return c??r}if(So(e)){var u=Fm(e,n);return u??r}return e}function ht(e){if(e==null)return"static";if(Sc(e))return"graph-state";if(Tc(e)){var n=ht(e.then),t=e.else!==void 0?ht(e.else):"static";return nt("item-state",nt(n,t))}if(_c(e)){var a=ht(e.then),i=e.else!==void 0?ht(e.else):"static";return nt(a,i)}return xc(e)?"graph-state":(So(e),"static")}function nt(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function _o(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",a=null,i=null,r=U(n),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.values(l);c<u.length;c++)for(var d=u[c],f=0,g=Object.values(d);f<g.length;f++){var p=g[f];t=nt(t,ht(p))}else if("matchState"in s&&"cases"in s){t=nt(t,"item-state");for(var y=s.cases,v=0,m=Object.values(y);v<m.length;v++)for(var x=m[v],b=0,_=Object.values(x);b<_.length;b++){var S=_[b];t=nt(t,ht(S))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=nt(t,"item-state");var k=s.then;if(k&&ie(k)==="object")for(var w=0,E=Object.values(k);w<E.length;w++){var T=E[w];t=nt(t,ht(T))}var A=s.else;if(A&&ie(A)==="object")for(var L=0,C=Object.values(A);L<C.length;L++){var P=C[L];t=nt(t,ht(P))}}else if("whenData"in s){var R=s.then;if(R&&ie(R)==="object")for(var M=0,G=Object.values(R);M<G.length;M++){var z=G[M];t=nt(t,ht(z))}var N=s.else;if(N&&ie(N)==="object")for(var F=0,W=Object.values(N);F<W.length;F++){var K=W[F];t=nt(t,ht(K))}}else for(var V=0,ne=Object.entries(s);V<ne.length;V++){var J=se(ne[V],2),te=J[0],ct=J[1];if(!Eo.has(te)&&(t=nt(t,ht(ct)),(te==="x"||te==="y")&&So(ct))){var Ue=ct.attribute;te==="x"&&!a&&(a=Ue),te==="y"&&!i&&(i=Ue)}}}}catch(Ct){r.e(Ct)}finally{r.f()}return{dependency:t,xAttribute:a,yAttribute:i}}var Mt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},ko={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Eo=new Set(["when","whenState","whenData","then","else"]),vc=Object.keys(Mt),zm=Object.values(Mt),yc=Object.keys(ko),Gm=Object.values(ko);function zn(e,n,t,a,i,r,o){for(var s in n){var l;if(!Eo.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Ii(n[s],t,a,i,r,c)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function Ac(e,n,t,a,i,r,o){var s=U(n),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in c&&"cases"in c){var u,d=String((u=t[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&zn(e,f[d],t,a,i,r,o)}else if("matchState"in c&&"cases"in c){var g,p=String((g=a[c.matchState])!==null&&g!==void 0?g:""),y=c.cases;p in y&&zn(e,y[p],t,a,i,r,o)}else if("when"in c&&"then"in c){var v=c.when;if(!v(t,a,i,r))continue;zn(e,c.then,t,a,i,r,o)}else if("whenState"in c&&"then"in c){if(!Ni(c.whenState,a))continue;zn(e,c.then,t,a,i,r,o)}else if("whenData"in c&&"then"in c){if(!wc(c.whenData,t))continue;zn(e,c.then,t,a,i,r,o)}else zn(e,c,t,a,i,r,o)}}catch(m){s.e(m)}finally{s.f()}}function wo(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=vc.length;l<c;l++)s[vc[l]]=zm[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,g,p;return s.x=(u=n.x)!==null&&u!==void 0?u:0,s.y=(d=n.y)!==null&&d!==void 0?d:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(p=n.label)!==null&&p!==void 0?p:"",o}var y=Array.isArray(e)?e:[e];return Ac(s,y,n,t,a,i,Mt),o}function Ao(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=yc.length;l<c;l++)s[yc[l]]=Gm[l];if(!e){var u,d,f;return o.size=(u=n.size)!==null&&u!==void 0?u:1,o.color=(d=n.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return Ac(s,g,n,t,a,i,ko),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function Om(e,n,t){var a,i;if(e==null)return t;if(typeof e=="function")return(a=e(n))!==null&&a!==void 0?a:t;if(ie(e)==="object"&&"when"in e){var r,o=e,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(r=l(n))!==null&&r!==void 0?r:t:l??t}if(ie(e)==="object"&&"whenState"in e){var c,u=e,d=Ni(u.whenState,n),f=d?u.then:u.else;return f===void 0?t:typeof f=="function"?(c=f(n))!==null&&c!==void 0?c:t:f??t}return(i=e)!==null&&i!==void 0?i:t}function Co(e,n){var t={};if(!e)return t;var a=Array.isArray(e)?e:[e],i=U(a),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&ie(l)==="object"&&xo(t,l,n)}else if("whenState"in o&&"then"in o){var c=Ni(o.whenState,n),u=c?o.then:o.else;u&&ie(u)==="object"&&xo(t,u,n)}else xo(t,o,n)}}catch(d){i.e(d)}finally{i.f()}return t}function xo(e,n,t){for(var a=0,i=Object.entries(n);a<i.length;a++){var r=se(i[a],2),o=r[0],s=r[1];Eo.has(o)||(e[o]=Om(s,t))}}var Fi=(function(e){function n(){var t;return re(this,n),t=xe(this,n),t.rawEmitter=t,t}return Se(n,e),oe(n)})(bc.EventEmitter);var Cc=mc;function Ro(e,n){var t=n.size;if(t!==0){var a=e.length;e.length+=t;var i=0;n.forEach(function(r){e[a+i]=r,i++})}}function Rc(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var a=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];a&&Object.assign(e,a)}return e}function Gn(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function Dc(e,n){var t=e,a=n;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==a[i])return!1;for(var r in a)if(Object.prototype.hasOwnProperty.call(a,r)&&a[r]!==t[r])return!1;return!0}function un(e,n,t){t?e.add(n):e.delete(n)}var Pc=He(dn());var Ic={easing:"quadraticInOut",duration:150};function Ut(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function Do(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function zi(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function Lo(e,n,t){var a=e[n];if(a)for(var i=0;i<a.length;i++){var r=a[i];if(!(t<r.offset||t>=r.offset+r.count)){if(r.count===1)a.splice(i,1);else if(t===r.offset)r.offset++,r.count--;else if(t===r.offset+r.count-1)r.count--;else{var o=t+1,s=r.offset+r.count-o;r.count=t-r.offset,a.splice(i+1,0,{offset:o,count:s})}return}}}function Po(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var a=e[n],i=a.length,r=0;r<a.length;r++)if(t<a[r].offset){i=r;break}var o=i>0?a[i-1]:null,s=i<a.length?a[i]:null,l=o&&o.offset+o.count===t,c=s&&t+1===s.offset;l&&c?(o.count+=1+s.count,a.splice(i,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(i,0,{offset:t,count:1})}function Mc(e){if(!(0,Pc.default)(e))throw new Error("Sigma: invalid graph instance.")}function Gi(e){var n=se(e.x,2),t=n[0],a=n[1],i=se(e.y,2),r=i[0],o=i[1],s=Math.max(a-t,o-r),l=(a+t)/2,c=(o+r)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var Oi={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Bi(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Nc(e){return Rc({},Oi,e)}var Bm=new Set(["italic","oblique"]),Wm=new Set(["bold","bolder","lighter"]);function Wi(e){for(var n="normal",t="normal",a=e.trim(),i=a.split(/\s+/),r=0,o=0;o<i.length;o++){var s=i[o].toLowerCase();if(Bm.has(s))t=s,r=o+1;else if(Wm.has(s)||/^\d{3}$/.test(s))n=s,r=o+1;else if(s==="normal")r=o+1;else break}var l=i.slice(r).join(" ");return{family:l||a,weight:n,style:t}}function On(e,n,t){var a=document.createElement(e);if(n)for(var i in n)a.style[i]=n[i];if(t)for(var r in t)a.setAttribute(r,t[r]);return a}function _a(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var Uc=He(Ot());function Um(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function qi(e){var n=0;return e.forEach(function(t){return n+=Um(t)}),n}function $c(e,n,t){var a=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,i=n.createShader(a);if(i===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(i,t),n.compileShader(i);var r=n.getShaderParameter(i,n.COMPILE_STATUS);if(!r){var o=n.getShaderInfoLog(i);throw n.deleteShader(i),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return i}function Xi(e,n){return $c("VERTEX",e,n)}function Yi(e,n){return $c("FRAGMENT",e,n)}function Zi(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var a,i;for(a=0,i=n.length;a<i;a++)e.attachShader(t,n[a]);e.linkProgram(t);var r=e.getProgramParameter(t,e.LINK_STATUS);if(!r){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function Io(e){var n=e.gl,t=e.buffer,a=e.program,i=e.vertexShader,r=e.fragmentShader;n.deleteShader(i),n.deleteShader(r),n.deleteProgram(a),n.deleteBuffer(t)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var Ki=new Map,Hc=new Map,$m=0;function zo(e,n){var t,a=(t=e.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,i=typeof a=="number"?a:typeof n.defaultValue=="number"?n.defaultValue:0;return le(i)}function Ca(e,n,t){var a,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},r=[n,t].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),Z(((a=e.attributes)!==null&&a!==void 0?a:[]).map(i)));return"sdf_".concat(e.name,"(").concat(r.join(", "),")")}function Hm(e){var n,t=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),i=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(zo(e,o))}),r=[].concat(Z(a),Z(i));return r.length>0&&(t+="#"+r.join("#")),t}function jc(e){var n=Hm(e);if(!Ki.has(n)){var t={},a=U(e.uniforms),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.type==="float"&&r.value!==void 0&&(t[r.name]=r.value)}}catch(o){a.e(o)}finally{a.f()}Ki.set(n,{shape:e,uniformValues:t,slug:n}),Hc.set(n,$m++)}return n}function Wn(e){var n;return(n=Hc.get(e))!==null&&n!==void 0?n:-1}function Vc(e){var n=[],t=new Set,a=new Set,i=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,r=U(e),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;i.test(l)&&(t.has("rotate2D")?l=l.replace(i,""):t.add("rotate2D")),n.push(l)}}}catch(c){r.e(c)}finally{r.f()}return n.join(`
`)}function qc(){return Vc(Array.from(Ki.values()).map(function(e){return e.shape}))}function Kc(e){var n=Array.from(Ki.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(a,i){var r=se(a,2),o=r[0],s=r[1].shape,l=Ca(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):zo(s,c)});return"    case ".concat(i,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Ji(e){return Vc(e)}function Un(e){return Z(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Xc(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(d){return Ca(d,"uv","size")},a=function(d){var f,g;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var i=e[0];return`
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
`)}var fn={right:0,left:1,above:2,below:3,over:4},gn=5,Qi=3,Go=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,$n=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Oo=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Yc=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Zc=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Jc=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Qc=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Bo=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,er=2,bt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(er,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),jt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(er,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),eu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(er,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),pn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function tu(e,n){var t=function(o){return Ca(o,"uv","size")};if(e.length===1)return{code:Fc(t(e[0])),multiShape:!1};var a=e.map(function(r,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(r),";")}).join(`
`),i=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(Fc("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:i,multiShape:!0}}function Fc(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function jm(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=cn(e))!==null;);return e}function Mo(){return Mo=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var a=jm(e,n);if(a){var i=Object.getOwnPropertyDescriptor(a,n);return i.get?i.get.call(arguments.length<3?e:t):i.value}},Mo.apply(null,arguments)}function Pe(e,n,t,a){var i=Mo(cn(1&a?e.prototype:e),n,t);return 2&a&&typeof i=="function"?function(r){return i.apply(t,r)}:i}var Vm=1024,qm=1.5,nu=-1,Ra=(function(){function e(n,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Vm;re(this,e),D(this,"texture",null),D(this,"dirty",!1),D(this,"dirtyRangeStart",1/0),D(this,"dirtyRangeEnd",-1),D(this,"indexMap",new Map),D(this,"freeIndices",[]),D(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(a);var i=this.computeTextureDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return oe(e,[{key:"computeTextureDimensions",value:function(t){var a=t*this.TEXELS_PER_ITEM,i=Math.min(a,this.maxTextureSize),r=Math.ceil(a/i);return{width:i,height:r}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(t*qm)),i=this.gl,r=this.computeTextureDimensions(a),o=new Float32Array(r.width*r.height*4);o.set(this.data),this.texture&&i.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=r.width,this.textureHeight=r.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var a=this.indexMap.get(t);if(a!==void 0)return a;var i;return this.freeIndices.length>0?i=this.freeIndices.pop():(i=this.nextIndex++,i>=this.capacity&&this.resize(i+1)),this.indexMap.set(t,i),i}},{key:"free",value:function(t){var a=this.indexMap.get(t);if(a!==void 0){this.indexMap.delete(t),this.freeIndices.push(a);for(var i=a*this.TEXELS_PER_ITEM*4,r=0;r<this.TEXELS_PER_ITEM*4;r++)this.data[i+r]=0;this.markDirty(a)}}},{key:"getIndex",value:function(t){var a;return(a=this.indexMap.get(t))!==null&&a!==void 0?a:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,a=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var i=this.dirtyRangeStart*this.TEXELS_PER_ITEM,r=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(i<r)for(var o=Math.floor(i/a),s=Math.floor((r-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(i,c),f=Math.min(r,u);if(d<f){var g=d-c,p=f-d,y=this.data.subarray(d*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,g,l,p,1,t.RGBA,t.FLOAT,y)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function at(e){var n={},t={},a=0,i=U(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in n||(n[u]=a,t[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){i.e(d)}finally{i.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:n,specs:t}}var tr=(function(e){function n(t,a,i){var r;return re(this,n),r=xe(this,n,[t,a.texelsPerItem,i]),r.floatsPerItem=a.floatsPerItem,r}return Se(n,e),oe(n,[{key:"updateAllAttributes",value:function(a,i){var r=this.indexMap.get(a);r===void 0&&(r=this.allocate(a));for(var o=r*this.TEXELS_PER_ITEM*4,s=Math.min(i.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=i[l];this.markDirty(r)}},{key:"updateAllAttributesAtRow",value:function(a,i){a>=this.capacity&&this.resize(a+1);for(var r=a*this.TEXELS_PER_ITEM*4,o=Math.min(i.length,this.floatsPerItem),s=0;s<o;s++)this.data[r+s]=i[s];this.markDirty(a)}}])})(Ra);function nr(e,n,t){for(var a=[],i=new Set,r=0;r<e.length;r++){var o=e[r],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!i.has(u)){i.add(u);var d=n.offsets[u];if(d!==void 0){var f=t?.get(r);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:r,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function ar(e,n,t,a,i,r){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=i.get(l.sourceIndex-r);u=d.getAttributeData(n,l.sourceKey),u===null&&(u=n[l.sourceKey])}else u=n[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,g=It(f),p=se(g,4),y=p[0],v=p[1],m=p[2],x=p[3];t[c]=y/255,t[c+1]=v/255,t[c+2]=m/255,t[c+3]=x/255}else if(l.size===1)t[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var b=Array.isArray(u)?u:null;if(b)for(var _=0;_<l.size;_++){var S;t[c+_]=(S=b[_])!==null&&S!==void 0?S:0}}}}var Ui=["r","g","b","a"];function Bn(e,n){var t=e.offsets,a=e.specs,i=e.texelsPerItem,r=e.floatsPerItem,o=Object.keys(t);if(o.length===0||r===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,c=n.textureWidthUniform,u=n.textureSamplerUniform,d=n.outputPrefix,f=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<i;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(c,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var y=[],v=function(){var _=x[m],S=a[_],k=t[_],w=Math.floor(k/4),E=k%4,T="".concat(s,"Texel").concat(w),A="".concat(s,"Texel").concat(w+1),L="".concat(s,"Fetched_").concat(_);if(S.size===1)g.push("  float ".concat(L," = ").concat(T,".").concat(Ui[E],";"));else if(S.size===4&&E===0)g.push("  vec4 ".concat(L," = ").concat(T,";"));else{var C=E+S.size;if(C<=4){var P="vec".concat(S.size),R=Ui.slice(E,C).join("");g.push("  ".concat(P," ").concat(L," = ").concat(T,".").concat(R,";"))}else{var M=S.size===4?"vec4":"vec".concat(S.size),G=Ui.slice(E).map(function(F){return"".concat(T,".").concat(F)}),z=Ui.slice(0,C-4).map(function(F){return"".concat(A,".").concat(F)}),N=[].concat(Z(G),Z(z)).join(", ");g.push("  ".concat(M," ").concat(L," = ").concat(M,"(").concat(N,");"))}}y.push("  ".concat(f).concat(_," = ").concat(L,";"))},m=0,x=o;m<x.length;m++)v();return{fetchCode:g.join(`
`),varyingAssignments:y.join(`
`)}}function Wo(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var Km=D(D(D(D(D(D(D(D({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function $i(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var Vt=(function(){function e(n,t,a){re(this,e),D(this,"floats",new Float32Array),D(this,"ints",new Uint32Array),D(this,"constantArray",new Float32Array),D(this,"capacity",0),D(this,"verticesCount",0),D(this,"bufferGeneration",0),D(this,"uploadedGeneration",new Map),D(this,"constantBufferGeneration",0),D(this,"uploadedConstantGeneration",new Map),D(this,"renderOffset",0),D(this,"renderCount",-1),D(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),D(this,"shadersLogged",!1),D(this,"pickProgram",null);var i=this.getDefinition();if(this.VERTICES=i.VERTICES,this.VERTEX_SHADER_SOURCE=i.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=i.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=i.UNIFORMS,this.ATTRIBUTES=i.ATTRIBUTES,this.METHOD=i.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in i?i.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in i?i.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in i,this.ATTRIBUTES_ITEMS_COUNT=qi(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",n,i.VERTEX_SHADER_SOURCE,i.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,$i(i.VERTEX_SHADER_SOURCE),$i(i.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var r=qi(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*r);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==r)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(r,")"));for(var l=0;l<s.length;l++)this.constantArray[o*r+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return oe(e,[{key:"kill",value:function(){Io(this.normalProgram),this.pickProgram&&Io(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,a,i,r,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Xi(a,i),c=Yi(a,r),u=Zi(a,[l,c]),d={};this.UNIFORMS.forEach(function(p){var y=a.getUniformLocation(u,p);y&&(d[p]=y)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(t){var a=this,i=0,r=t.gl,o=t.buffer;if(this.isInstanced){if(r.bindBuffer(r.ARRAY_BUFFER,t.constantBuffer),i=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;r.bufferData(r.ARRAY_BUFFER,this.constantArray,r.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(r.bindBuffer(r.ARRAY_BUFFER,t.buffer),i=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(r.bindBuffer(r.ARRAY_BUFFER,o),i=0,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}r.bindBuffer(r.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!1)}),this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!0)})):this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t)})}},{key:"bindAttribute",value:function(t,a,i,r){var o=Km[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=a.attributeLocations[t.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(r?this.ATTRIBUTES_ITEMS_COUNT:qi(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,c,i),this.isInstanced&&r&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,a,i){var r=a.attributeLocations[t.name],o=a.gl;r!==-1&&(o.disableVertexAttribArray(r),this.isInstanced&&i&&o.vertexAttribDivisor(r,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,a){var i;Wo(a.gl,(i=a.uniformLocations[t.name])!==null&&i!==void 0?i:null,t)}},{key:"renderProgram",value:function(t,a){var i=a.gl,r=a.program,o=a.isPicking;o?i.disable(i.BLEND):i.enable(i.BLEND),i.useProgram(r),this.setUniforms(t,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(t,a,i){var r;if(!this.shadersLogged&&(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:$i(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:$i(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=i??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,a){var i,r=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?r.drawArraysInstanced(t,0,this.VERTICES,o):r.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),qt=2,Da=7,au={below:0,above:1,left:2,right:3};function Xm(){var e=`#version 300 es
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

`.concat(bt,`
`).concat(jt,`
`).concat(pn,`
`).concat(Bo,`
`).concat($n,`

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
  float gap = `).concat(qt.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var Ym=`#version 300 es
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
`;function Zm(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:gn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=Xm(),d=Ym,f=(function(g){function p(){var y;re(this,p);for(var v=arguments.length,m=new Array(v),x=0;x<v;x++)m[x]=arguments[x];return y=xe(this,p,[].concat(m)),D(y,"totalCount",0),D(y,"bufferCapacity",0),y}return Se(p,g),oe(p,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,m=v.FLOAT,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:x,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(v,m){var x=this.floats,b=v*this.STRIDE;x[b++]=m.nodeIndex,x[b++]=m.atlasX,x[b++]=m.atlasY,x[b++]=m.atlasW,x[b++]=m.atlasH,x[b++]=m.attachWidth,x[b++]=m.attachHeight,x[b++]=m.positionMode,x[b++]=m.attachmentPlacement,x[b++]=m.labelWidth,x[b++]=m.labelHeight,x[b++]=m.textHeight,x[b++]=m.labelAngle}},{key:"setUniforms",value:function(v,m){var x=m.gl,b=m.uniformLocations;x.uniformMatrix3fv(b.u_matrix,!1,v.matrix),x.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),x.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),x.uniform1f(b.u_sizeRatio,v.sizeRatio),x.uniform1f(b.u_correctionRatio,v.correctionRatio),x.uniform1f(b.u_cameraAngle,v.cameraAngle),x.uniform1f(b.u_pixelRatio,v.pixelRatio),x.uniform1f(b.u_labelMargin,p.labelMargin),x.uniform1f(b.u_zoomLabelSizeRatio,1/c(v.zoomRatio)),x.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),x.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),x.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),x.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),x.uniform1i(b.u_atlasTexture,Da)}},{key:"reallocateAttachments",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Pe(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,m){var x=m.gl;this.totalCount!==0&&x.drawArraysInstanced(v,0,this.VERTICES,this.totalCount)}}])})(Vt);return D(f,"labelMargin",l),new f(e,n,t)}var $t=5;function ir(e,n){return[].concat(Z(n),Z(e.map(function(t){var a;return{attributes:(a=t.attributes)!==null&&a!==void 0?a:[]}})))}function Hn(e,n){var t=at(ir(e,n)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),i={},r={},o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;i[l]=t.offsets[l],r[l]=t.specs[l]}}catch(c){o.e(c)}finally{o.f()}return $($({},t),{},{offsets:i,specs:r})}function iu(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,i=e.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),r=n.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=ir(e,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"out ".concat(y," v_").concat(p,";")}).join(`
`),c=Bn(at(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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
`).concat(bt,`
`).concat(jt,`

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
`);return f}function ru(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,i=n.map(function(p,y){var v="layer_".concat(p.name),m=[].concat(Z(p.attributes.map(function(x){return"v_".concat(x.name.replace(/^a_/,""))})),Z(p.uniforms.map(function(x){return x.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(v,"(").concat(m,"));")}).join(`

`),r=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=n.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),c=new Set,u=ir(e,n).flatMap(function(p){return p.attributes}).filter(function(p){var y=p.name.replace(/^a_/,"");return c.has(y)?!1:(c.add(y),!0)}).map(function(p){var y=p.name.replace(/^a_/,""),v=p.size===1?"float":"vec".concat(p.size);return"in ".concat(v," v_").concat(y,";")}).join(`
`),d=Ji(e),f=Xc(e,t),g=`#version 300 es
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
`);return g}function ou(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),n.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),Array.from(t)}function su(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,a=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:a}]}function No(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=e.antialias,r=i===void 0?!0:i;return{vertexShader:iu(n,t),fragmentShader:ru(n,t,a,r),uniforms:ou(n,t),attributes:su()}}function lu(e,n,t){var a=Hn(e,n),i=a.specs;return Object.keys(i).map(function(r){return"flat ".concat(t," ").concat(i[r].size===1?"float":"vec".concat(i[r].size)," v_").concat(r,";")}).join(`
`)}function cu(e){var n,t,a=e.shapes,i=e.layers,r=e.shapeGlobalIds,o=Bn(Hn(a,i),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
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
`.concat(lu(a,i,"out"),`

`).concat(bt,`
`).concat(jt,`
`).concat(pn,`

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

  `).concat(Go,`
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
`);return l}function uu(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=Ji(n),r=Un(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return Ca(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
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
`.concat(lu(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(r,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(i,`
`).concat(Yc,`
`).concat(Zc,`
`).concat(Jc,`
`).concat(Qc,`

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
`);return d}function du(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(Un(e)),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.includes(i.name)||n.push(i.name)}}catch(r){t.e(r)}finally{t.f()}return n}function hu(e){return{vertexShader:cu(e),fragmentShader:uu(e),uniforms:du(e.shapes)}}function fu(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(i=s.margin)!==null&&i!==void 0?i:5,g=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},p={shapes:l,layers:c,shapeGlobalIds:d},y=hu(p),v=(function(m){function x(){var b;re(this,x);for(var _=arguments.length,S=new Array(_),k=0;k<_;k++)S[k]=arguments[k];return b=xe(this,x,[].concat(S)),D(b,"totalBackdropCount",0),D(b,"bufferCapacity",0),b}return Se(x,m),oe(x,[{key:"getDefinition",value:function(){var _=WebGL2RenderingContext,S=_.FLOAT,k=_.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:k,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positionMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(_,S){var k=this.floats,w=this.STRIDE,E=_*w;k[E++]=S.nodeIndex,k[E++]=S.labelWidth,k[E++]=S.labelHeight,k[E++]=S.textHeight,k[E++]=fn[S.position],k[E++]=S.labelAngle,k[E++]=S.backdropColor[0],k[E++]=S.backdropColor[1],k[E++]=S.backdropColor[2],k[E++]=S.backdropColor[3],k[E++]=S.backdropShadowColor[0],k[E++]=S.backdropShadowColor[1],k[E++]=S.backdropShadowColor[2],k[E++]=S.backdropShadowColor[3],k[E++]=S.backdropShadowBlur,k[E++]=S.backdropPadding,k[E++]=S.backdropBorderColor[0],k[E++]=S.backdropBorderColor[1],k[E++]=S.backdropBorderColor[2],k[E++]=S.backdropBorderColor[3],k[E++]=S.backdropBorderWidth,k[E++]=S.backdropCornerRadius,k[E++]=S.backdropLabelPadding,k[E++]=S.backdropArea,k[E++]=S.labelBoxOffset[0],k[E++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(_,S){var k=S.gl,w=S.uniformLocations;k.uniformMatrix3fv(w.u_matrix,!1,_.matrix),k.uniform1f(w.u_sizeRatio,_.sizeRatio),k.uniform1f(w.u_correctionRatio,_.correctionRatio),k.uniform1f(w.u_cameraAngle,_.cameraAngle),k.uniform2f(w.u_resolution,_.width*_.pixelRatio,_.height*_.pixelRatio),k.uniform1f(w.u_pixelRatio,_.pixelRatio),k.uniform1f(w.u_labelMargin,x.labelMargin),k.uniform1f(w.u_zoomLabelSizeRatio,1/g(_.zoomRatio)),k.uniform1f(w.u_labelPixelSnapping,_.labelPixelSnapping),k.uniform1i(w.u_nodeDataTexture,_.nodeDataTextureUnit),k.uniform1i(w.u_nodeDataTextureWidth,_.nodeDataTextureWidth),k.uniform1i(w.u_nodeFrameTexture,_.nodeFrameTextureUnit),k.uniform1i(w.u_nodeFrameTextureWidth,_.nodeFrameTextureWidth);var E=u();w.u_layerAttributeTexture&&E&&(E.bind($t),k.uniform1i(w.u_layerAttributeTexture,$t),k.uniform1i(w.u_layerAttributeTextureWidth,E.getTextureWidth()),k.uniform1i(w.u_layerAttributeTexelsPerNode,E.getTexelsPerItem()));var T=U(Un(l)),A;try{for(T.s();!(A=T.n()).done;){var L=A.value;this.setTypedUniform(L,S)}}catch(C){T.e(C)}finally{T.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(_,S){var k=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(_,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(_,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(_){this.totalBackdropCount=_,_>this.bufferCapacity&&(this.bufferCapacity=Math.max(_,Math.ceil(this.bufferCapacity*1.5)||10),Pe(x,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return D(v,"labelMargin",f),new v(e,n,t)}var Uo=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=xe(this,n,[].concat(i)),D(t,"totalCharacterCount",0),D(t,"bufferCapacity",0),t}return Se(n,e),oe(n,[{key:"processLabel",value:function(a,i,r){if(r.hidden||!r.text)return 0;for(var o=r.text,s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(i+l,r,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,i){var r=i.gl;this.totalCharacterCount!==0&&(this.isInstanced?r.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):r.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Pe(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);function Jm(){var e=`#version 300 es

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

`.concat(bt,`
`).concat(jt,`
`).concat(pn,`
`).concat(Bo,`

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

  `).concat(Go,`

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
`);return e}var Qm=`#version 300 es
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
`;function ev(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:gn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=Jm(),d=(function(f){function g(){var p;re(this,g);for(var y=arguments.length,v=new Array(y),m=0;m<y;m++)v[m]=arguments[m];return p=xe(this,g,[].concat(v)),D(p,"totalCount",0),D(p,"bufferCapacity",0),p}return Se(g,f),oe(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Qm,METHOD:x,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelAngle",size:1,type:v},{name:"a_padding",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,v){var m=this.floats,x=this.ints,b=y*this.STRIDE;m[b++]=v.nodeIndex,x[b++]=v.id,m[b++]=v.color,m[b++]=v.labelWidth,m[b++]=v.labelHeight,m[b++]=v.textHeight,m[b++]=v.positionMode,m[b++]=v.labelAngle,m[b++]=v.padding}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_labelMargin,g.labelMargin),m.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),m.uniform1f(x.u_pickingPadding,y.labelPickingPadding),m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return D(d,"labelMargin",l),new d(e,n,t)}var yt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},ka=2,wa=1e20;function tv(e,n,t,a,i){var r=e+i*4,o=document.createElement("canvas");o.width=r,o.height=r;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:r,gridOuter:new Float64Array(r*r),gridInner:new Float64Array(r*r),f:new Float64Array(r),z:new Float64Array(r+1),v:new Uint16Array(r)}}function nv(e,n,t,a,i){var r=e.ctx,o=e.canvasSize,s=r.measureText(n),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(c),p=Math.ceil(d),y=Math.max(0,Math.min(o-t,Math.ceil(d)+Math.ceil(f))),v=Math.min(o-t,g+Math.ceil(u)),m=y+2*t,x=v+2*t,b=Math.max(m*x,0),_=new Uint8ClampedArray(b),S={data:_,width:m,height:x,glyphWidth:y,glyphHeight:v,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(y===0||v===0)return S;var k=e.gridInner,w=e.gridOuter;r.clearRect(t,t,y,v),r.fillText(n,t+p,t+g);var E=r.getImageData(t,t,y,v);w.fill(wa,0,b),k.fill(0,0,b);for(var T=0;T<v;T++)for(var A=0;A<y;A++){var L=E.data[4*(T*y+A)+3]/255;if(L!==0){var C=(T+t)*m+A+t;if(L===1)w[C]=0,k[C]=wa;else{var P=.5-L;w[C]=P>0?P*P:0,k[C]=P<0?P*P:0}}}zc(w,0,0,m,x,m,e.f,e.v,e.z),zc(k,t,t,y,v,m,e.f,e.v,e.z);for(var R=0;R<b;R++){var M=Math.sqrt(w[R])-Math.sqrt(k[R]);_[R]=Math.round(255-255*(M/a+i))}return S}function zc(e,n,t,a,i,r,o,s,l){for(var c=n;c<n+a;c++)Gc(e,t*r+c,r,i,o,s,l);for(var u=t;u<t+i;u++)Gc(e,u*r+n,1,a,o,s,l)}function Gc(e,n,t,a,i,r,o){r[0]=0,o[0]=-wa,o[1]=wa,i[0]=e[n];for(var s=1,l=0,c=0;s<a;s++){i[s]=e[n+s*t];var u=s*s;do{var d=r[l];c=(i[s]-i[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,r[l]=s,o[l]=c,o[l+1]=wa}for(var f=0,g=0;f<a;f++){for(;o[g+1]<f;)g++;var p=r[g],y=f-p;e[n+f*t]=i[p]+y*y}}var hn=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return re(this,n),t=xe(this,n),D(t,"fonts",new Map),D(t,"textures",[]),D(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),D(t,"pendingGlyphs",[]),D(t,"debounceTimer",null),t.options=$($({},yt),a),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return Se(n,e),oe(n,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var i=this.getFontKey(a);if(this.fonts.has(i))return i;var r=tv(this.options.fontSize,a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(i,{descriptor:a,generator:r,glyphs:new Map}),i}},{key:"ensureGlyphs",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(r.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:i,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered.'));var o=r.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,i){var r=this.fonts.get(i);if(r)return r.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,i=U(this.fonts.values()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;a+=o.glyphs.size}}catch(s){i.e(s)}finally{i.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,i=a.maxTextureSize,r=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),y=nv(g.generator,p,r,o,s),v=y.width,m=y.height;this.cursor.x+v+ka>i&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+ka,this.cursor.rowHeight=0),this.cursor.y+m+ka>i&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,i,i));for(var x=y.data,b=new Uint8ClampedArray(v*m*4),_=0;_<x.length;_++){var S=_*4;b[S]=255,b[S+1]=255,b[S+2]=255,b[S+3]=x[_]}var k=new ImageData(b,v,m);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var w={charCode:f,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-r,bearingY:y.glyphTop+r,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:v,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,w),this.cursor.x+=v+ka,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,i=this.cursor.y>0||this.cursor.rowHeight>0,r=Math.min(a,Math.max(this.cursor.x,i?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+ka),s=this.ctx.getImageData(0,0,r,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(Uc.EventEmitter);D(hn,"ATLAS_UPDATED_EVENT","atlasUpdated");var av=yt.fontSize;function gu(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(av),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(bt,`
`).concat(jt,`
`).concat(pn,`
`).concat(Oo,`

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
`);return n}function pu(){var e=`#version 300 es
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
`;return e}function mu(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function vu(){return{vertexShader:gu(),fragmentShader:pu(),uniforms:mu()}}function yu(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:gn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=vu(),d=(function(f){function g(p,y,v){var m,x,b,_;if(re(this,g),_=xe(this,g,[p,y,v]),D(_,"atlasTexture",null),D(_,"atlasNeedsUpdate",!1),D(_,"labelGlyphCache",new Map),_.atlasFontSize=yt.fontSize*_a(),_.atlasManager=new hn({fontSize:_.atlasFontSize}),_.gamma=.025,_.sdfBuffer=yt.cutoff,_.atlasTexture=p.createTexture(),!_.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,_.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),_.atlasManager.on(hn.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0});var S={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((x=s.font)===null||x===void 0?void 0:x.weight)||"normal",style:((b=s.font)===null||b===void 0?void 0:b.style)||"normal"};return _.defaultFontKey=_.atlasManager.registerFont(S),_}return Se(g,f),oe(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:x,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_charOffset",size:2,type:v},{name:"a_charSize",size:2,type:v},{name:"a_texCoords",size:4,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_verticalCenter",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,v){if(v.hidden||!v.text){this.labelGlyphCache.delete(y);return}var m=v.text,x=v.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,x);var b=[],_=[],S=0,k=0,w=0,E=U(m),T;try{for(E.s();!(T=E.n()).done;){var A=T.value,L=A.codePointAt(0);if(L===void 0){b.push(void 0),_.push(S);continue}var C=this.atlasManager.getGlyph(L,x);b.push(C),_.push(S),C&&(S+=C.advance,k=Math.max(k,C.bearingY),w=Math.max(w,C.atlasHeight-C.bearingY))}}catch(P){E.e(P)}finally{E.f()}this.labelGlyphCache.set(y,{glyphs:b,xOffsets:_,totalWidth:S,totalHeight:k+w,verticalCenterOffset:(k-w)/2})}},{key:"processCharacter",value:function(y,v,m,x){var b=this.floats,_=this.STRIDE,S=y*_,k=this.labelGlyphCache.get(v.parentKey);if(!k||!k.glyphs[x]){for(var w=0;w<_;w++)b[S+w]=0;return}var E=k.glyphs[x],T=k.xOffsets[x],A=v.size/this.atlasFontSize,L=Ve(v.color),C=S;b[C++]=v.nodeIndex,b[C++]=(T+E.bearingX)*A,b[C++]=-E.bearingY*A,b[C++]=E.atlasWidth*A,b[C++]=E.atlasHeight*A,b[C++]=E.atlasX,b[C++]=E.atlasY,b[C++]=E.atlasWidth,b[C++]=E.atlasHeight,b[C++]=L,b[C++]=v.margin,b[C++]=fn[v.position],b[C++]=k.totalWidth*A,b[C++]=v.size,b[C++]=k.verticalCenterOffset*A,b[C++]=k.totalHeight*A,b[C++]=v.labelAngle}},{key:"processLabel",value:function(y,v,m){return this.prepareLabelGlyphs(y,m),Pe(g,"processLabel",this,3)([y,v,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,v=this.atlasManager.getTextures();if(v.length!==0){var m=v[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,m.width,m.height,0,y.RGBA,y.UNSIGNED_BYTE,m.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var b=this.atlasManager.getTextures();b.length>0?m.uniform2f(x.u_atlasSize,b[0].width,b[0].height):m.uniform2f(x.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(x.u_atlas,0),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),m.uniform1f(x.u_gamma,this.gamma),m.uniform1f(x.u_sdfBuffer,this.sdfBuffer),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,v){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Pe(g,"renderProgram",this,3)([y,v])}},{key:"registerFont",value:function(y){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:v,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,v,m){var x=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var b=0,_=0,S=0,k=U(y),w;try{for(k.s();!(w=k.n()).done;){var E=w.value,T=E.codePointAt(0);if(T!==void 0){var A=this.atlasManager.getGlyph(T,x);A&&(b+=A.advance,_=Math.max(_,A.bearingY),S=Math.max(S,A.atlasHeight-A.bearingY))}}}catch(C){k.e(C)}finally{k.f()}var L=v/this.atlasFontSize;return{width:b*L,height:v,textHeight:(_+S)*L}}},{key:"ensureGlyphsReady",value:function(y,v){var m=v||this.defaultFontKey,x=U(y),b;try{for(x.s();!(b=x.n()).done;){var _=b.value;this.atlasManager.ensureGlyphs(_,m)}}catch(S){x.e(S)}finally{x.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(g,"kill",this,3)([])}}])})(Uo);return D(d,"labelMargin",l),D(d,"zoomToLabelSizeRatioFunction",c),new d(e,n,t)}var iv=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function rv(e,n,t){var a=Ji(e),i=Un(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),r=tu(e,t),o=r.code,s=r.multiShape,l=Hn(e,n),c=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=Bn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,g=`#version 300 es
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

`).concat(bt,`
`).concat(jt,`
`).concat(a,`
`).concat(o,`
`).concat(Oo,`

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
`);return g}var $o=(function(){function e(n,t){re(this,e),D(this,"uniformLocations",{});var a=t.shapes,i=t.layers,r=t.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=Un(a),this.hasAttributeData=Object.keys(Hn(a,i).offsets).length>0,this.vertexShader=Xi(n,rv(a,i,r)),this.fragmentShader=Yi(n,iv),this.program=Zi(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(m){return m.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=n.getUniformLocation(this.program,c)}}catch(m){s.e(m)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var g=se(f.value,2),p=g[0],y=g[1],v=n.getAttribLocation(this.program,p);v>=0&&(n.enableVertexAttribArray(v),n.vertexAttribPointer(v,1,n.FLOAT,!1,u,y))}}catch(m){d.e(m)}finally{d.f()}n.bindVertexArray(null)}return oe(e,[{key:"run",value:function(t,a,i,r,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,r.cameraAngle),s.uniform1i(l.u_nodeDataTexture,r.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,r.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,i.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,i.getTextureHeight()),this.hasAttributeData&&o&&(o.bind($t),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,$t),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Wo(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}i.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();D($o,"FLOATS_PER_POINT",3);function Ho(e,n,t,a,i){var r,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(w,E){var T=jc(w);E===0&&(d=T),c[w.name]=E,u[E]=Wn(T)});var f=Z(a.layers),g=No({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:i}),p=yu(e,null,t,{label:s}),y=fu(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?u:void 0}),v=ev(e,n,t,{label:s}),m=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?Zm(e,null,t,{label:s}):null,x=new $o(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),b=ir(l,f),_=at(b),S=(r=(function(w){function E(T,A,L){var C;re(this,E),C=xe(this,E,[T,A,L]),D(C,"layerLifecycles",new Map),D(C,"layersNeedingRegeneration",new Set),D(C,"attrDescriptors",[]),C._pickingBuffer=A;var P=S.layerTextures.get(T);P||(P=new tr(T,_),S.layerTextures.set(T,P)),C.layerAttributeTexture=P;var R=S.textureRefCounts.get(T)||0;S.textureRefCounts.set(T,R+1),C.packedAttributeData=new Float32Array(_.floatsPerItem),f.forEach(function(G,z){if(G.lifecycle){var N={gl:T,renderer:{refresh:function(){return L.refresh()}},getUniformLocation:function(K){return T.getUniformLocation(C.normalProgram.program,K)},requestShaderRegeneration:function(){C.layersNeedingRegeneration.add(z)},requestRefresh:function(){L.refresh()}},F=G.lifecycle(N);C.layerLifecycles.set(z,F)}}),C.layerLifecycles.forEach(function(G){var z;(z=G.init)===null||z===void 0||z.call(G)});var M=new Map;return C.layerLifecycles.forEach(function(G,z){G.getAttributeData&&M.set(z,G)}),C.attrDescriptors=nr(b,_,M),C}return Se(E,w),oe(E,[{key:"getDefinition",value:function(){var A=WebGL2RenderingContext,L=A.FLOAT,C=A.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:C,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:L}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var A=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(z,N){if(A.layersNeedingRegeneration.has(N)){var F=A.layerLifecycles.get(N);if(F!=null&&F.regenerate){var W=F.regenerate();return $($({},W),{},{lifecycle:z.lifecycle})}}return z}),this.layersNeedingRegeneration.clear(),g=No({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var L=this.normalProgram.gl,C=this.normalProgram,P=C.program,R=C.buffer,M=C.vertexShader,G=C.fragmentShader;L.deleteProgram(P),L.deleteBuffer(R),L.deleteShader(M),L.deleteShader(G),this.normalProgram=this.getProgramInfo("normal",L,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(A,L,C,P){var R=L*this.STRIDE;if(C.visibility==="hidden"){for(var M=R+this.STRIDE;R<M;R++)this.floats[R]=0;this.floats[L*this.STRIDE]=nu;return}this.processVisibleItem(ln(A),R,C,P)}},{key:"processVisibleItem",value:function(A,L,C,P){var R,M=this.floats,G=this.ints;if(M[L++]=P,G[L++]=A,M[L++]=(R=C.opacity)!==null&&R!==void 0?R:1,_.floatsPerItem!==0){var z=this.packedAttributeData;ar(this.attrDescriptors,C,z,C.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(P,z)}}},{key:"setUniforms",value:function(A,L){var C=this,P=L.gl,R=L.uniformLocations;R.u_matrix&&P.uniformMatrix3fv(R.u_matrix,!1,A.matrix),R.u_sizeRatio&&P.uniform1f(R.u_sizeRatio,A.sizeRatio),R.u_correctionRatio&&P.uniform1f(R.u_correctionRatio,A.correctionRatio),R.u_pickingPadding&&P.uniform1f(R.u_pickingPadding,A.nodePickingPadding),R.u_cameraAngle&&P.uniform1f(R.u_cameraAngle,A.cameraAngle),R.u_nodeDataTexture&&P.uniform1i(R.u_nodeDataTexture,A.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&P.uniform1i(R.u_nodeDataTextureWidth,A.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind($t),P.uniform1i(R.u_layerAttributeTexture,$t)),R.u_layerAttributeTextureWidth&&P.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&P.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(M){M.uniforms.forEach(function(G){C.setTypedUniform(G,L)})}),f.forEach(function(M){M.uniforms.forEach(function(G){C.setTypedUniform(G,L)})})}},{key:"render",value:function(A,L,C){this.maybeRegenerateShaders(),Pe(E,"render",this,3)([A,L,C])}},{key:"renderProgram",value:function(A,L){var C=L.gl,P=L.program;C.useProgram(P),L===this.normalProgram&&this.layerLifecycles.forEach(function(R){var M;(M=R.beforeRender)===null||M===void 0||M.call(R)}),Pe(E,"renderProgram",this,3)([A,L])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(C){var P;(P=C.kill)===null||P===void 0||P.call(C)}),this.layerLifecycles.clear();var A=this.normalProgram.gl,L=(S.textureRefCounts.get(A)||1)-1;L<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(A),S.textureRefCounts.delete(A)):S.textureRefCounts.set(A,L),Pe(E,"kill",this,3)([])}}])})(Vt),D(r,"layerTextures",new WeakMap),D(r,"textureRefCounts",new WeakMap),r),k=new S(e,null,t);return{nodeProgram:k,labelProgram:p,backdropProgram:y,labelBackgroundProgram:v,attachmentProgram:m,framePass:x,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Ht=6;function La(e){var n=e.offsets,t=e.specs,a=e.floatsPerItem,i=Object.keys(n);if(i.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var r=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=i.map(function(g){var p=t[g].size===1?"float":"vec".concat(t[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),c=s.map(function(g){return"in ".concat(g)}).join(`
`),u=Bn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:r,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function ov(e){return`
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
`)}function sv(e){return`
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
`)}function bu(e){return`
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
`)}function jo(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function lv(e){return`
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
`)}function cv(e){return`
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
`)}function uv(e){return`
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
`)}function dv(e){return`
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
`)}function Hi(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function xu(e,n){var t=[];return Hi(n,"path_".concat(e,"_length"))||t.push(lv(e)),Hi(n,"path_".concat(e,"_closest_t"))||t.push(cv(e)),Hi(n,"path_".concat(e,"_distance"))||t.push(uv(e)),Hi(n,"path_".concat(e,"_t_at_distance"))||t.push(dv(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function Su(e){var n,t,a,i=e.paths,r=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(i.length===0)throw new Error("At least one path is required in 'paths'");if(r.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:i,extremities:o,layers:r,path:i[0],layer:r[0],defaultHead:s,defaultTail:l}}var Tu=WebGL2RenderingContext,Aa=Tu.FLOAT,Oc=Tu.UNSIGNED_BYTE;function hv(e,n,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),i=new Set(a);return e.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),n.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),t.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),Array.from(i)}function Vo(e){var n=new Set,t=[],a=U(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;n.has(r.name)||(n.add(r.name),t.push("// Path: ".concat(r.name)),t.push(r.glsl),t.push(bu(r.name)),t.push(xu(r.name,r.glsl)))}}catch(o){a.e(o)}finally{a.f()}return t.join(`

`)}function fv(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push("// Extremity: ".concat(i.name)),n.push(i.glsl)}}catch(r){t.e(r)}finally{t.f()}return n.join(`

`)}var gv=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function pv(e,n){var t=n.queryName,a=n.pathFunc,i=n.returnType,r=n.params,o=n.args;if(e.length===1)return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function qo(e){return gv.map(function(n){return pv(e,n)}).join(`

`)}function mv(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,a){return"    case ".concat(a,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function vv(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push(ov(i.name)),n.push(sv(i.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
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

`)}function yv(e,n,t,a,i){var r=at([].concat(Z(e),Z(t))),o=La(r),s=Hn(a,i),l=Object.keys(s.offsets),c=function(w){var E=s.specs[w].size;return E===1?"float":"vec".concat(E)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=Bn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Bn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
`),p=l.map(function(k){return"  g_".concat(k," = v_source_").concat(k,";")}).join(`
`),y=l.map(function(k){return"  g_".concat(k," = v_target_").concat(k,";")}).join(`
`),v=new Set,m=[],x=function(w){v.has(w.name)||(v.add(w.name),m.push("uniform ".concat(w.type," ").concat(w.name,";")))};e.forEach(function(k){return k.uniforms.forEach(x)}),n.forEach(function(k){return k.uniforms.forEach(x)});var b=n.map(function(k){return le(k.widthFactor)}).join(", "),_=Math.max.apply(Math,Z(e.map(function(k){return k.minBodyLengthRatio||0}))),S=`#version 300 es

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(b,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(bt,`
`).concat(jt,`

// Shape SDFs for node boundary clamping
`).concat(qc(),`
`).concat(Kc(new Set(l)),`

// Path functions
`).concat(Vo(e),`
`).concat(qo(e),`
`).concat(vv(e),`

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
  float minBodyLengthRatio = `).concat(le(_),`;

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
`);return S}var ji=0,Bc=1,Vi=2;function bv(e,n,t){var a=[];t&&(a.push([ji,0,-1],[ji,0,1]),a.push([ji,1,-1],[ji,1,1]));for(var i=0;i<=e;i++){var r=i/e;a.push([Bc,r,-1],[Bc,r,1])}return n&&(a.push([Vi,0,-1],[Vi,0,1]),a.push([Vi,1,-1],[Vi,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:Aa},{name:"a_zoneT",size:1,type:Aa},{name:"a_side",size:1,type:Aa}],verticesPerEdge:a.length}}function xv(e,n,t,a){var i=at([].concat(Z(e),Z(t))),r=La(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)});var u=a.map(function(v){var m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," ").concat(v.name,";")}).join(`
`),d=n.map(function(v){return le(v.widthFactor)}).join(", "),f=Math.max.apply(Math,Z(e.map(function(v){return v.minBodyLengthRatio||0}))),g=t.some(function(v){return v.needsNodeColors}),p=e.some(function(v){return v.needsNodeSize}),y=`#version 300 es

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
`).concat(Vo(e),`

// Path selector functions
`).concat(qo(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(bt,`
`).concat(g?eu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(pn,`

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
`);return y}function Sv(e,n,t,a){var i=at([].concat(Z(e),Z(t))),r=La(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(x){!o.has(x.name)&&!s.has(x.name)&&(s.add(x.name),l.push("uniform ".concat(x.type," ").concat(x.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(function(m){return m.uniforms.forEach(c)});var u=n.map(function(m){var x;return le((x=m.baseRatio)!==null&&x!==void 0?x:.5)}).join(", "),d=function(x){var b,_;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(x,"]"):le((b=(_=n[0])===null||_===void 0?void 0:_.baseRatio)!==null&&b!==void 0?b:.5)},f=n.some(function(m){return dt(m.length)?!0:m.length>0}),g=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),y=t.map(function(m,x){return"  // Layer ".concat(x+1,": ").concat(m.name,`
  color = blendOver(color, layer_`).concat(m.name,"(context));")}).join(`

`),v=`#version 300 es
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
`).concat(Vo(e),`

// Path selector functions
`).concat(qo(e),`

// All extremity functions
`).concat(fv(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(mv(n),`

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

`).concat(y,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return v}function Tv(e,n,t){var a=dt(n.length)?!0:n.length>0,i=dt(t.length)?!0:t.length>0;if(e.generateConstantData){var r=e.generateConstantData();return{data:r.data,attributes:r.attributes,verticesPerEdge:r.verticesPerEdge}}return bv(e.segments,a,i)}function Fo(e){var n,t=Su(e),a=t.paths,i=t.extremities,r=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=U(i),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=U(i),m;try{for(v.s();!(m=v.n()).done;){var x=m.value,b="".concat(f.name,":").concat(y.name,":").concat(x.name),_=Tv(f,y,x);s.set(b,_.verticesPerEdge),l.set(b,_.data);var S=U(_.attributes),k;try{for(S.s();!(k=S.n()).done;){var w=k.value;c.has(w.name)||c.set(w.name,w)}}catch(J){S.e(J)}finally{S.f()}}}catch(J){v.e(J)}finally{v.f()}}}catch(J){g.e(J)}finally{g.f()}}}catch(J){u.e(J)}finally{u.f()}var E=Array.from(c.values()),T={};E.forEach(function(J,te){T[J.name]=te});var A=0,L="",C=U(s),P;try{for(C.s();!(P=C.n()).done;){var R=se(P.value,2),M=R[0],G=R[1];G>A&&(A=G,L=M)}}catch(J){C.e(J)}finally{C.f()}var z=l.get(L)||[],N=L.split(":"),F=se(N,1),W=F[0],K=a.find(function(J){return J.name===W}),V=[];K!=null&&K.generateConstantData?V=K.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var ne=z.map(function(J){var te=new Array(E.length).fill(0);return V.forEach(function(ct,Ue){var Ct=T[ct.name];Ct!==void 0&&Ue<J.length&&(te[Ct]=J[Ue])}),te});return{vertexShader:xv(a,i,r,E),fragmentShader:Sv(a,i,r,o),uniforms:hv(a,i,r),attributes:_v(),verticesPerEdge:A,constantData:ne,constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function _v(e,n,t){return[{name:"a_edgeIndex",size:1,type:Aa},{name:"a_color",size:4,type:Oc,normalized:!0},{name:"a_id",size:4,type:Oc,normalized:!0},{name:"a_opacity",size:1,type:Aa}]}var kv=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,_u=(function(){function e(n,t){re(this,e),D(this,"uniformLocations",{});var a=t.paths,i=t.extremities,r=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=at([].concat(Z(a),Z(r))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Hn(o,s).offsets).length>0,this.vertexShader=Xi(n,yv(a,i,r,o,s)),this.fragmentShader=Yi(n,kv),this.program=Zi(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(Z(a),Z(i));c<u.length;c++){var d=u[c],f=U(d.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(b){f.e(b)}finally{f.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(b){return b.name}))),v=U(y),m;try{for(v.s();!(m=v.n()).done;){var x=m.value;this.uniformLocations[x]=n.getUniformLocation(this.program,x)}}catch(b){v.e(b)}finally{v.f()}this.vao=n.createVertexArray()}return oe(e,[{key:"run",value:function(t,a,i,r,o){if(i!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&r&&(r.bind(Ht),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Ht),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,r.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,r.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind($t),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,$t),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Wo(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,i),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function Ea(e,n,t,a,i,r){if(e.length===1)return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(r,");")}).join(`
`);return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
  }
}`)}var Ev=`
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
`;function wv(e,n){var t=le(e),a=le(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(t,") / (").concat(a," - ").concat(t,`);
  return 1.0;
}
`)}var Av=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Cv=`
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
`;function ku(e){var n=e.paths,t=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,i=n.some(function(s){return s.hasSharpCorners}),r=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||bu(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(xu(s.name,s.glsl),`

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

`.concat(bt,`
`).concat(pn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(r,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Ea(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ea(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ea(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ea(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Ea(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Ev,`
`).concat(wv(t,a),`
`).concat(Av,`
`).concat(Cv,`
`)}var Rv=yt.fontSize,Dv=new Map,Eu=24,Wc=(Eu+1)*2;function Lv(e){var n=e.paths,t=e.fontSizeMode,a=e.headLengthRatio,i=e.tailLengthRatio,r=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",c=Wt(),u=at([].concat(Z(n),[c])),d=La(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(Rv),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(i),`;
const int RIBBON_SEGMENTS = `).concat(Eu,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ku({paths:n,minVisibilityThreshold:r,fullVisibilityThreshold:o}),`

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
`);return f}var Pv=`#version 300 es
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
`;function wu(e,n,t,a){var i=a.shaderConfig,r=i.paths,o=i.fontSizeMode;if(r.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Wt(),l=at([].concat(Z(r),[s])),c=nr([].concat(Z(r),[s]),l),u=Lv(i),d=(function(f){function g(p,y,v){var m;return re(this,g),m=xe(this,g,[p,y,v]),D(m,"totalCount",0),D(m,"bufferCapacity",0),D(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new tr(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return Se(g,f),oe(g,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP,b=[],_=0;_<Wc;_++)b.push([_]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Wc,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Pv,METHOD:x,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:v},{name:"a_edgeAttrIndex",size:1,type:v},{name:"a_baseFontSize",size:1,type:v},{name:"a_totalTextWidth",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_margin",size:1,type:v},{name:"a_padding",size:1,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:v}],CONSTANT_DATA:b}}},{key:"processEdgeLabelBackground",value:function(y,v,m){var x=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){x=this.edgeAttributeTexture.allocate(v);var b=this.packedAttributeData;ar(c,m.edgeAttributes,b,"",Dv,0),this.edgeAttributeTexture.updateAllAttributes(v,b)}var _=this.floats,S=this.ints,k=y*this.STRIDE;_[k++]=m.edgeIndex,_[k++]=x,_[k++]=m.baseFontSize,_[k++]=m.totalTextWidth,_[k++]=m.positionMode,_[k++]=m.margin,_[k++]=m.padding,_[k++]=m.color,S[k++]=m.id}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;if(m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width,y.height),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),x.u_edgeDataTexture!==void 0&&m.uniform1i(x.u_edgeDataTexture,y.edgeDataTextureUnit),x.u_edgeDataTextureWidth!==void 0&&m.uniform1i(x.u_edgeDataTextureWidth,y.edgeDataTextureWidth),x.u_edgeFrameTexture!==void 0&&m.uniform1i(x.u_edgeFrameTexture,y.edgeFrameTextureUnit),x.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(x.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&x.u_zoomSizeRatio!==void 0){var b=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(x.u_zoomSizeRatio,1/b(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&x.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ht),m.uniform1i(x.u_edgeAttributeTexture,Ht),m.uniform1i(x.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(x.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,v){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Pe(g,"renderProgram",this,3)([y,v])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Pe(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return new d(e,n,t)}function Au(e){var n,t,a,i,r,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(i=e.minVisibilityThreshold)!==null&&i!==void 0?i:.7,fullVisibilityThreshold:(r=e.fullVisibilityThreshold)!==null&&r!==void 0?r:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Iv=yt.fontSize,Mv=17/64;function Nv(e){var n=e.paths,t=e.hasBorder,a=t===void 0?!1:t,i=e.fontSizeMode,r=i===void 0?"fixed":i,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=r==="scaled",g=n.some(function(x){return x.hasSharpCorners}),p=Wt(),y=at([].concat(Z(n),[p])),v=La(y),m=`#version 300 es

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
`).concat(v.uniformDeclarations,`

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
const float ATLAS_FONT_SIZE = `).concat(le(Iv),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(Mv),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(v.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(ku({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`).concat(v.fetchCode,`
`).concat(v.varyingAssignments,`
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
`);return m}function Fv(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,a=`#version 300 es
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
`);return a}function zv(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&a.push("u_zoomSizeRatio"),n&&a.push("u_borderWidth");var i=U(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){i.e(u)}finally{i.f()}return a}function Cu(e){var n=e.hasBorder,t=n===void 0?!1:n,a=e.fontSizeMode,i=a===void 0?"fixed":a;return{vertexShader:Nv(e),fragmentShader:Fv({hasBorder:t}),uniforms:zv(e.paths,t,i)}}var Gv=new Map;function Ov(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Ru(e,n,t,a){var i=a.color,r=a.margin,o=a.textBorder,s=Au(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=Cu({paths:l,hasBorder:g,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),y=(function(v){function m(x,b,_){var S;re(this,m),S=xe(this,m,[x,b,_]),D(S,"atlasTexture",null),D(S,"atlasNeedsUpdate",!1),D(S,"refreshTimeout",null),D(S,"labelGlyphCache",new Map),D(S,"edgeAttributeTexture",null);var k=Wt();if(S.attributeLayout=at([].concat(Z(l),[k])),S.attrDescriptors=nr([].concat(Z(l),[k]),S.attributeLayout),S.edgeAttributeTexture=new tr(x,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new hn,S.gamma=.025,S.sdfBuffer=yt.cutoff,S.atlasTexture=x.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");x.bindTexture(x.TEXTURE_2D,S.atlasTexture),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindTexture(x.TEXTURE_2D,null),S.atlasManager.on(hn.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var w={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(w),S}return Se(m,v),oe(m,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,_=b.FLOAT,S=b.UNSIGNED_BYTE,k=b.TRIANGLE_STRIP,w=new Set,E=[],T=U(l),A;try{for(T.s();!(A=T.n()).done;){var L=A.value,C=U(L.attributes),P;try{for(C.s();!(P=C.n()).done;){var R=P.value,M=R.name.startsWith("a_")?R.name:"a_".concat(R.name);w.has(M)||(w.add(M),E.push({name:M,size:R.size,type:R.type}))}}catch(G){C.e(G)}finally{C.f()}}}catch(G){T.e(G)}finally{T.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:k,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:_},{name:"a_edgeAttrIndex",size:1,type:_},{name:"a_baseFontSize",size:1,type:_},{name:"a_charMetrics",size:4,type:_},{name:"a_charDims",size:4,type:_},{name:"a_texCoords",size:4,type:_},{name:"a_labelParams",size:2,type:_},{name:"a_color",size:4,type:S,normalized:!0}].concat(Z(g?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),Z(E.filter(function(G){return!["a_curvature","curvature"].includes(G.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,_){if(_.hidden||!_.text){this.labelGlyphCache.delete(b);return}var S=_.text,k=_.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,k);var w=[],E=[],T=0,A=U(S),L;try{for(A.s();!(L=A.n()).done;){var C=L.value,P=C.codePointAt(0);if(P===void 0){w.push(void 0),E.push(T);continue}var R=this.atlasManager.getGlyph(P,k);w.push(R),E.push(T),R&&(T+=R.advance)}}catch(M){A.e(M)}finally{A.f()}this.labelGlyphCache.set(b,{glyphs:w,xOffsets:E,totalWidth:T})}},{key:"processCharacter",value:function(b,_,S,k){var w,E,T,A=this.floats,L=this.STRIDE,C=b*L,P=this.labelGlyphCache.get(_.parentKey);if(!P||!P.glyphs[k]){for(var R=0;R<L;R++)A[C+R]=0;return}var M=P.glyphs[k],G=P.xOffsets[k],z=m.labelColor,N=z&&ie(z)==="object"&&"color"in z&&z.color?z.color:_.color,F=Ve(N),W=C;A[W++]=_.edgeIndex,A[W++]=(w=(E=this.edgeAttributeTexture)===null||E===void 0?void 0:E.getIndex(_.parentKey))!==null&&w!==void 0?w:0,A[W++]=_.size,A[W++]=G,A[W++]=M.advance,A[W++]=P.totalWidth,A[W++]=Ov(_.position),A[W++]=M.atlasWidth,A[W++]=M.atlasHeight,A[W++]=M.bearingX,A[W++]=-M.bearingY,A[W++]=M.atlasX,A[W++]=M.atlasY,A[W++]=M.atlasWidth,A[W++]=M.atlasHeight;var K=(T=m.labelMargin)!==null&&T!==void 0?T:_.margin;if(A[W++]=K,A[W++]=0,A[W++]=F,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",A[W++]=Ve(V)}var ne=new Set,J=U(l),te;try{for(J.s();!(te=J.n()).done;){var ct=te.value,Ue=U(ct.attributes),Ct;try{for(Ue.s();!(Ct=Ue.n()).done;){var Cn=Ct.value,la=Cn.name.startsWith("a_")?Cn.name.slice(2):Cn.name;if(la!=="curvature"&&!ne.has(la)){ne.add(la);for(var ca=0;ca<Cn.size;ca++)A[W++]=0}}}catch(ua){Ue.e(ua)}finally{Ue.f()}}}catch(ua){J.e(ua)}finally{J.f()}}},{key:"processEdgeLabel",value:function(b,_,S){if(this.prepareLabelGlyphs(b,S),this.edgeAttributeTexture&&!S.hidden&&S.text){this.edgeAttributeTexture.allocate(b);var k=this.packedAttributeData;ar(this.attrDescriptors,S.edgeAttributes,k,"",Gv,0),this.edgeAttributeTexture.updateAllAttributes(b,k)}return Pe(m,"processLabel",this,3)([b,_,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,_=this.atlasManager.getTextures();if(_.length!==0){var S=_[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,S.width,S.height,0,b.RGBA,b.UNSIGNED_BYTE,S.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,_){var S=_.gl,k=_.uniformLocations,w=this.atlasManager.getTextures(),E=w.length>0?[w[0].width,w[0].height]:[1,1];if(S.uniformMatrix3fv(k.u_matrix,!1,b.matrix),S.uniform1f(k.u_sizeRatio,b.sizeRatio),S.uniform1f(k.u_correctionRatio,b.correctionRatio),S.uniform1f(k.u_pixelRatio,b.pixelRatio),S.uniform1f(k.u_cameraAngle,b.cameraAngle),S.uniform1f(k.u_sdfBufferPixels,yt.buffer),S.uniform2f(k.u_resolution,b.width,b.height),S.uniform2f(k.u_atlasSize,E[0],E[1]),S.uniform1f(k.u_gamma,this.gamma),S.uniform1f(k.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&S.uniform1i(k.u_nodeDataTexture,b.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==void 0&&S.uniform1i(k.u_nodeDataTextureWidth,b.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&S.uniform1i(k.u_edgeDataTexture,b.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&S.uniform1i(k.u_edgeDataTextureWidth,b.edgeDataTextureWidth),k.u_edgeFrameTexture!==void 0&&S.uniform1i(k.u_edgeFrameTexture,b.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(k.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),g&&o&&k.u_borderWidth!==void 0){var T=o.width/yt.buffer*this.sdfBuffer;S.uniform1f(k.u_borderWidth,T)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ht),S.uniform1i(k.u_edgeAttributeTexture,Ht),S.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var A=this.renderer.getSetting("zoomToSizeRatioFunction"),L=1/A(b.zoomRatio);S.uniform1f(k.u_zoomSizeRatio,L)}}},{key:"renderProgram",value:function(b,_){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Pe(m,"renderProgram",this,3)([b,_])}},{key:"registerFont",value:function(b){var _=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:_,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(b,_){var S=_||this.defaultFontKey,k=U(b),w;try{for(k.s();!(w=k.n()).done;){var E=w.value;this.atlasManager.ensureGlyphs(E,S)}}catch(T){k.e(T)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(b,_){var S=_||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,w=U(b),E;try{for(w.s();!(E=w.n()).done;){var T=E.value,A=T.codePointAt(0);if(A!==void 0){var L=this.atlasManager.getGlyph(A,S);L&&(k+=L.advance)}}}catch(C){w.e(C)}finally{w.f()}return k}},{key:"measureLabel",value:function(b,_,S){var k=this.measureLabelAtlasWidth(b,S),w=_/yt.fontSize;return{width:k*w,height:_,textHeight:_}}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Pe(m,"kill",this,3)([])}}])})(Uo);return D(y,"labelColor",i),D(y,"labelMargin",r),new y(e,n,t)}function Bv(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Ko(e,n,t,a,i,r,o){var s,l,c=Su(a),u=c.paths,d=c.layers,f=c.defaultHead,g=c.defaultTail,p=[Bv()].concat(Z(c.extremities)),y={},v={};u.forEach(function(C,P){return y[C.name]=P}),p.forEach(function(C,P){return v[C.name]=P});var m=(s=v[f])!==null&&s!==void 0?s:0,x=(l=v[g])!==null&&l!==void 0?l:0,b=null,_=at([].concat(Z(u),Z(d))),S=(function(C){function P(R,M,G){var z;re(this,P),b||(b=Fo({paths:u,extremities:p,layers:d,antialias:i})),z=xe(this,P,[R,M,G]),D(z,"layerLifecycles",new Map),D(z,"needsShaderRegeneration",!1),D(z,"edgeAttributeTexture",null),D(z,"layout",_),D(z,"attrDescriptors",[]),D(z,"lifecycleIndexOffset",u.length),z._pickingBuffer=M,z.edgeAttributeTexture=new tr(R,z.layout),z.packedAttributeData=new Float32Array(z.layout.floatsPerItem),d.forEach(function(F,W){if(F.lifecycle){var K={gl:R,renderer:{refresh:function(){return G.refresh()}},getUniformLocation:function(ne){return R.getUniformLocation(z.normalProgram.program,ne)},requestShaderRegeneration:function(){z.needsShaderRegeneration=!0},requestRefresh:function(){G.refresh()}};z.layerLifecycles.set(W,F.lifecycle(K))}}),z.layerLifecycles.forEach(function(F){var W;return(W=F.init)===null||W===void 0?void 0:W.call(F)});var N=new Map;return z.layerLifecycles.forEach(function(F,W){F.getAttributeData&&N.set(u.length+W,F)}),z.attrDescriptors=nr([].concat(Z(u),Z(d)),z.layout,N),z}return Se(P,C),oe(P,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(M,G,z){var N=M,F=0,W=m,K=x,V=G?N.selfLoopPath:z&&N.parallelPath?N.parallelPath:N.path;V&&y[V]!==void 0&&(F=y[V]),N.head&&N.head!=="none"&&v[N.head]!==void 0&&(W=v[N.head]),N.tail&&N.tail!=="none"&&v[N.tail]!==void 0&&(K=v[N.tail]);var ne=p[W],J=p[K];return{pathId:F,headId:W,tailId:K,headLengthRatio:dt(ne.length)?0:ne.length,tailLengthRatio:dt(J.length)?0:J.length}}},{key:"getDefinition",value:function(){var M=WebGL2RenderingContext,G=M.TRIANGLE_STRIP,z=G,N=b;return{VERTICES:N.verticesPerEdge,VERTEX_SHADER_SOURCE:N.vertexShader,FRAGMENT_SHADER_SOURCE:N.fragmentShader,METHOD:z,UNIFORMS:N.uniforms,ATTRIBUTES:N.attributes,CONSTANT_ATTRIBUTES:N.constantAttributes,CONSTANT_DATA:N.constantData}}},{key:"maybeRegenerateShaders",value:function(){var M=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var G=d.map(function(ne,J){var te=M.layerLifecycles.get(J);return te!=null&&te.regenerate?te.regenerate():ne});b=Fo({paths:u,extremities:p,layers:G,antialias:this.renderer.getSetting("antialiasEdges")});var z=this.normalProgram.gl,N=this.normalProgram,F=N.program,W=N.buffer,K=N.vertexShader,V=N.fragmentShader;z.deleteProgram(F),z.deleteBuffer(W),z.deleteShader(K),z.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",z,b.vertexShader,b.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(M,G,z,N,F,W){var K=G*this.STRIDE;if(F.visibility==="hidden"||z.visibility==="hidden"||N.visibility==="hidden"){for(var V=K+this.STRIDE;K<V;K++)this.floats[K]=0;this.floats[G*this.STRIDE]=nu;return}this.processVisibleItem(ln(M),K,z,N,F,W)}},{key:"processVisibleItem",value:function(M,G,z,N,F,W){var K,V=this.floats,ne=this.ints;V[G++]=W,V[G++]=Ve(F.color),ne[G++]=M,V[G++]=(K=F.opacity)!==null&&K!==void 0?K:1;var J=this.packedAttributeData;ar(this.attrDescriptors,F,J,F.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,J)}},{key:"setUniforms",value:function(M,G){var z=this,N=G.gl,F=G.uniformLocations;F.u_matrix&&N.uniformMatrix3fv(F.u_matrix,!1,M.matrix),F.u_sizeRatio&&N.uniform1f(F.u_sizeRatio,M.sizeRatio),F.u_correctionRatio&&N.uniform1f(F.u_correctionRatio,M.correctionRatio),F.u_zoomRatio&&N.uniform1f(F.u_zoomRatio,M.zoomRatio),F.u_pixelRatio&&N.uniform1f(F.u_pixelRatio,M.pixelRatio),F.u_cameraAngle&&N.uniform1f(F.u_cameraAngle,M.cameraAngle),F.u_feather&&N.uniform1f(F.u_feather,M.antiAliasingFeather),F.u_minEdgeThickness&&N.uniform1f(F.u_minEdgeThickness,M.minEdgeThickness),F.u_pickingPadding&&N.uniform1f(F.u_pickingPadding,M.edgePickingPadding),F.u_nodeDataTexture&&N.uniform1i(F.u_nodeDataTexture,M.nodeDataTextureUnit),F.u_nodeDataTextureWidth&&N.uniform1i(F.u_nodeDataTextureWidth,M.nodeDataTextureWidth),F.u_edgeDataTexture&&N.uniform1i(F.u_edgeDataTexture,M.edgeDataTextureUnit),F.u_edgeDataTextureWidth&&N.uniform1i(F.u_edgeDataTextureWidth,M.edgeDataTextureWidth),F.u_edgeFrameTexture&&N.uniform1i(F.u_edgeFrameTexture,M.edgeFrameTextureUnit),F.u_edgeFrameTextureWidth&&N.uniform1i(F.u_edgeFrameTextureWidth,M.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Ht),F.u_edgeAttributeTexture&&N.uniform1i(F.u_edgeAttributeTexture,Ht),F.u_edgeAttributeTextureWidth&&N.uniform1i(F.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),F.u_edgeAttributeTexelsPerEdge&&N.uniform1i(F.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var W=new Set;u.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})}),p.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})}),d.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})})}},{key:"render",value:function(M,G,z){this.maybeRegenerateShaders(),Pe(P,"render",this,3)([M,G,z])}},{key:"renderProgram",value:function(M,G){this.layerLifecycles.forEach(function(z){var N;return(N=z.beforeRender)===null||N===void 0?void 0:N.call(z)}),Pe(P,"renderProgram",this,3)([M,G])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(M){var G;return(G=M.kill)===null||G===void 0?void 0:G.call(M)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Pe(P,"kill",this,3)([])}}])})(Vt),k=p[m],w=p[x],E=$({paths:u,headLengthRatio:dt(k.length)?0:k.length,tailLengthRatio:dt(w.length)?0:w.length},a.label),T=Au(E),A=function(){return{labelProgram:Ru(e,null,t,E),labelBackgroundProgram:wu(e,n,t,{shaderConfig:T})}},L=new _u(e,{paths:u,extremities:p,layers:d,nodeShapes:r,nodeLayers:o});return{edgeProgram:new S(e,null,t),createLabelPrograms:A,framePass:L}}function Wv(e){return ie(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function Uv(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function $v(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function Hv(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function jv(e){return ie(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Vv(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function qv(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Kv(e){return ie(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Xv(e){if(Wv(e))return e;if(Vv(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function Yv(e){if(Uv(e))return e;if(gc(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function Zv(e){if($v(e))return e;if(qv(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function Jv(e){if(jv(e))return e;if(pc(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function Qv(e){if(Hv(e))return e;if(Kv(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function Du(e){var n,t,a=(n=e?.shapes)!==null&&n!==void 0?n:Ta.shapes,i=(t=e?.layers)!==null&&t!==void 0?t:Ta.layers,r=a.map(Xv),o=i.map(Yv);if(r.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:r,layers:o}}function ey(e){var n,t,a,i=(n=e?.paths)!==null&&n!==void 0?n:Fn.paths,r=(t=e?.extremities)!==null&&t!==void 0?t:Fn.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:Fn.layers,s=i.map(Zv),l=r.map(Qv).filter(function(u){return u!==null}),c=o.map(Jv);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:c}}function Lu(e,n){var t={},a=U(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.variables&&Object.assign(t,r.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(t,n||{}),t}function Pu(e,n,t,a,i){var r=Du(a),o=r.shapes,s=r.layers,l=Lu(o,a?.variables),c=Ho(e,n,t,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},i);return $($({},c),{},{variables:l})}function Iu(e,n,t,a,i,r){var o=ey(a),s=o.paths,l=o.extremities,c=o.layers,u=Du(r),d=u.shapes,f=u.layers,g=Lu(s,a?.variables),p=Ko(e,n,t,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},i,d,f);return $($({},p),{},{variables:g,paths:s})}var ty=2;function Mu(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:ty,i=n.canvas,r=i.width,o=i.height,s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=[],g=U(e),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=y.width+a,m=y.height+a;if(v>r||m>o||s+v>r&&l+c+m>o){f.push(y);continue}s+v>r&&(u=Math.max(u,s),s=0,l+=c,c=m),y.draw(n,s,l),d[y.key]={x:s,y:l,width:y.width,height:y.height},s+=v,c=Math.max(c,m)}}catch(x){g.e(x)}finally{g.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function qe(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}qe=function(r,o,s,l){function c(u,d){qe(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},qe(e,n,t,a)}function Ke(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return qe(x,"_invoke",(function(b,_,S){var k,w,E,T=0,A=S||[],L=!1,C={p:0,n:0,v:e,a:P,f:P.bind(e,4),d:function(R,M){return k=R,w=0,E=e,C.n=M,o}};function P(R,M){for(w=R,E=M,n=0;!L&&T&&!G&&n<A.length;n++){var G,z=A[n],N=C.p,F=z[2];R>3?(G=F===M)&&(E=z[(w=z[4])?5:(w=3,3)],z[4]=z[5]=e):z[0]<=N&&((G=R<2&&N<z[1])?(w=0,C.v=M,C.n=z[1]):N<F&&(G=R<3||z[0]>M||M>F)&&(z[4]=R,z[5]=M,C.n=F,w=0))}if(G||R>1)return o;throw L=!0,M}return function(R,M,G){if(T>1)throw TypeError("Generator is already running");for(L&&M===1&&P(M,G),w=M,E=G;(n=w<2?e:E)||!L;){k||(w?w<3?(w>1&&(C.n=-1),P(w,E)):C.n=E:C.v=E);try{if(T=2,k){if(w||(R="next"),n=k[R]){if(!(n=n.call(k,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,w<2&&(w=0)}else w===1&&(n=k.return)&&n.call(k),w<2&&(E=TypeError("The iterator does not provide a '"+R+"' method"),w=1);k=e}else if((n=(L=C.n<0)?E:b.call(_,C))!==o)break}catch(z){k=e,w=1,E=z}finally{T=1}}return{value:n,done:L}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(qe(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,qe(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,qe(d,"constructor",c),qe(c,"constructor",l),l.displayName="GeneratorFunction",qe(c,i,"GeneratorFunction"),qe(d),qe(d,i,"Generator"),qe(d,a,function(){return this}),qe(d,"toString",function(){return"[object Generator]"}),(Ke=function(){return{w:r,m:f}})()}function Nu(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function Vn(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){Nu(r,a,i,o,s,"next",l)}function s(l){Nu(r,a,i,o,s,"throw",l)}o(void 0)})}}var rr=new Map,Fu=!1;function ny(e){return new Promise(function(n,t){var a=new FileReader;a.onload=function(){return n(a.result)},a.onerror=t,a.readAsDataURL(e)})}function ay(e){if(!rr.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(ny).catch(function(){return rr.delete(e),null});rr.set(e,n)}return rr.get(e)}function iy(e){return Xo.apply(this,arguments)}function Xo(){return Xo=Vn(Ke().m(function e(n){var t,a,i;return Ke().w(function(r){for(;;)switch(r.n){case 0:return t=document.createElement("div"),t.innerHTML=n,a=Array.from(t.querySelectorAll("img[src]")),i=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),r.n=1,Promise.all(i.map((function(){var o=Vn(Ke().m(function s(l){var c;return Ke().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,ay(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute("src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return r.a(2,t.innerHTML)}},e)})),Xo.apply(this,arguments)}function zu(e){return Yo.apply(this,arguments)}function Yo(){return Yo=Vn(Ke().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,y=arguments;return Ke().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:1,a=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,i=new DOMParser,r=i.parseFromString(a,"image/svg+xml"),o=r.querySelector("svg"),o){v.n=1;break}return v.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){v.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),v.a(2,null);case 2:return d=Math.ceil(s*t),f=Math.ceil(l*t),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),v.a(2,new Promise(function(m){var x=new Image;x.onload=function(){var b=document.createElement("canvas");b.width=d,b.height=f,b.getContext("2d").drawImage(x,0,0,d,f),URL.revokeObjectURL(p);try{b.getContext("2d").getImageData(0,0,1,1)}catch(_){if(_ instanceof DOMException&&_.name==="SecurityError"){Fu||(Fu=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw _}m(b)},x.onerror=function(){URL.revokeObjectURL(p),m(null)},x.src=p}))}},e)})),Yo.apply(this,arguments)}function ry(e,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var a=t.getBoundingClientRect(),i=a.width,r=a.height;return document.body.removeChild(t),{width:Math.ceil(i),height:Math.ceil(r)}}function oy(e,n,t,a){return Zo.apply(this,arguments)}function Zo(){return Zo=Vn(Ke().m(function e(n,t,a,i){var r,o,s,l,c,u,d,f,g=arguments;return Ke().w(function(p){for(;;)switch(p.n){case 0:return r=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,p.n=1,iy(o);case 1:return s=p.v,(a==null||i==null)&&(l=ry(s,t),a=a??l.width,i=i??l.height),c=Math.ceil(a*r),u=Math.ceil(i*r),d=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(i,'">')+'<foreignObject width="'.concat(a,'" height="').concat(i,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,zu(f,1))}},e)})),Zo.apply(this,arguments)}function sy(e){return Jo.apply(this,arguments)}function Jo(){return Jo=Vn(Ke().m(function e(n){var t,a=arguments,i;return Ke().w(function(r){for(;;)switch(r.n){case 0:t=a.length>1&&a[1]!==void 0?a[1]:1,i=n.type,r.n=i==="canvas"?1:i==="svg"?2:i==="html"?3:4;break;case 1:return r.a(2,n.canvas);case 2:return r.a(2,zu(n.svg,t));case 3:return r.a(2,oy(n.html,n.css,n.width,n.height,t));case 4:return r.a(2)}},e)})),Jo.apply(this,arguments)}var jn=2048,Gu=(function(){function e(n,t,a){re(this,e),D(this,"cache",new Map),D(this,"pending",new Set),D(this,"atlas",{}),D(this,"glTexture",null),D(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=jn,this.packCanvas.height=jn,this.packCtx=this.packCanvas.getContext("2d")}return oe(e,[{key:"renderAttachment",value:function(t,a,i){var r=this,o="".concat(t,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(i);if(l){this.pending.add(o);var c=i.pixelRatio;Promise.resolve(l).then((function(){var u=Vn(Ke().m(function d(f){var g;return Ke().w(function(p){for(;;)switch(p.n){case 0:if(r.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(r.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,sy(f,c);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:r.cache.set(o,{image:g,width:g.width,height:g.height}),r.dirty=!0,r.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(c,u){t.push({key:u,width:c.width,height:c.height,draw:function(f,g,p){f.drawImage(c.image,g,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,jn,jn);var i=Mu(t,this.packCtx,a),r=i.atlas,o=i.remaining;this.atlas=r,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(jn,"x").concat(jn," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Da),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,a){var i="".concat(t,":").concat(a);return this.atlas[i]||null}},{key:"invalidateNode",value:function(t){var a="".concat(t,":"),i=U(this.cache.keys()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){i.e(u)}finally{i.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Qo=(function(){function e(n){re(this,e),D(this,"buckets",new Map),D(this,"keyDepth",new Map);var t=U(n),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;this.buckets.set(i,new Set)}}catch(r){t.e(r)}finally{t.f()}}return oe(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,a){var i,r=this.keyDepth.get(t);if(r!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));r!==void 0&&((i=this.buckets.get(r))===null||i===void 0||i.delete(t)),o.add(t),this.keyDepth.set(t,a)}}},{key:"remove",value:function(t){var a=this.keyDepth.get(t);a!==void 0&&(this.buckets.get(a).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;i.clear()}}catch(r){t.e(r)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,a){var i=this.buckets.get(t);return!i||i.size===0?[]:Z(i).sort(function(r,o){return a(r)-a(o)})}}])})(),Ou=(function(e){function n(t,a){return re(this,n),xe(this,n,[t,2,a])}return Se(n,e),oe(n,[{key:"updateNode",value:function(a,i,r,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=It(u),g=se(f,4),p=g[0],y=g[1],v=g[2],m=g[3],x=d*2*4;this.data[x]=i,this.data[x+1]=r,this.data[x+2]=o,this.data[x+3]=s,this.data[x+4]=l,this.data[x+5]=c,this.data[x+6]=p*65536+y*256+v,this.data[x+7]=m/255,this.markDirty(d)}}])})(Ra),ly=1024,cy=1.5,es=(function(){function e(n,t){var a;if(re(this,e),D(this,"texture",null),D(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((a=t.initialCapacity)!==null&&a!==void 0?a:ly);var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.create()}return oe(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var a=Math.min(t,this.maxTextureSize),i=Math.ceil(t/a);return{width:a,height:i}}},{key:"create",value:function(){var t=this.gl,a=this.channels===1?t.R32F:t.RGBA32F,i=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,i,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*cy));var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Bu=(function(e){function n(t,a){return re(this,n),xe(this,n,[t,2,a])}return Se(n,e),oe(n,[{key:"updateEdge",value:function(a,i,r,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=i,this.data[g+1]=r,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=c,this.data[g+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(Ra);var Q1=He(Ot()),eS=He(dn());function uy(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function Wu(e,n){if(e==null)return{};var t,a,i=uy(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}var dy=["factor"],hy=["factor"],Uu=1.5,ts={x:.5,y:.5,angle:0,ratio:1},$u=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=xe(this,n,[].concat(i)),D(t,"minRatio",null),D(t,"maxRatio",null),D(t,"enabled",!0),D(t,"enabledZooming",!0),D(t,"enabledPanning",!0),D(t,"enabledRotation",!0),D(t,"constrainState",null),D(t,"state",$({},ts)),D(t,"previousState",$({},ts)),D(t,"nextFrame",null),D(t,"currentAnimationFrom",null),D(t,"currentAnimationTo",null),D(t,"animationCallback",null),t}return Se(n,e),oe(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return $({},this.state)}},{key:"getPreviousState",value:function(){return $({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var i=a;return typeof this.minRatio=="number"&&(i=Math.max(i,this.minRatio)),typeof this.maxRatio=="number"&&(i=Math.min(i,this.maxRatio)),i}},{key:"validateState",value:function(a){var i=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(i.x=a.x),this.enabledPanning&&typeof a.y=="number"&&(i.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(i.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(i.angle=a.angle),this.constrainState?this.constrainState(i):i}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var i=this.validateState(a);return Dc(this.state,i)?this:(this.previousState=this.state,this.state=i,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,i){var r=this;return this.enabled?new Promise(function(o){return r.runAnimation(a,$($({},Ic),i),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Uu:i,o=Wu(a,dy);return this.animate({ratio:this.ratio/r},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Uu:i,o=Wu(a,hy);return this.animate({ratio:this.ratio*r},o)}},{key:"reset",value:function(a){return this.animate(ts,a)}},{key:"runAnimation",value:function(a,i,r){var o=this,s=Pi(i.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=i.duration>0?(Date.now()-l)/i.duration:1;if(g>=1){o.nextFrame=null,o.setState(u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:c.x+(u.x-c.x)*p,y:c.y+(u.y-c.y)*p,angle:c.angle+(u.angle-c.angle)*p,ratio:c.ratio+(u.ratio-c.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=r,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var i=this.currentAnimationFrom,r=this.currentAnimationTo;!i||!r||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:i,to:r,completed:a}))}}],[{key:"from",value:function(a){var i=new n;return i.setState(a)}}])})(Fi);function Xe(e,n){var t=n.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function xt(e,n){var t=$($({},Xe(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function mn(e){var n="x"in e?e:$($({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function fy(e,n){var t=xt(e,n);return t.delta=rd(e),t}var gy=2;function lr(e){for(var n=[],t=0,a=Math.min(e.length,gy);t<a;t++)n.push(e[t]);return n}function Pa(e,n,t){var a={touches:lr(e.touches).map(function(i){return Xe(i,t)}),previousTouches:n.map(function(i){return Xe(i,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e};return a}function rd(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var od=(function(e){function n(t,a){var i;return re(this,n),i=xe(this,n),i.container=t,i.renderer=a,i}return Se(n,e),oe(n)})(Fi),py=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],my=py.reduce(function(e,n){return $($({},e),{},D({},n,Oi[n]))},{});function Ia(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var vy=(function(e){function n(t,a){var i;return re(this,n),i=xe(this,n,[t,a]),D(i,"enabled",!0),D(i,"draggedEvents",0),D(i,"downStartTime",null),D(i,"lastMouseX",null),D(i,"lastMouseY",null),D(i,"isMouseDown",!1),D(i,"isMoving",!1),D(i,"isPanningStage",!1),D(i,"movingTimeout",null),D(i,"startCameraState",null),D(i,"clicks",0),D(i,"doubleClickTimeout",null),D(i,"isRightMouseDown",!1),D(i,"startRotationAngle",null),D(i,"startCameraAngle",null),D(i,"currentWheelDirection",0),D(i,"lastWheelAnimationId",0),D(i,"settings",my),i.handleRightClick=i.handleRightClick.bind(i),i.handleDown=i.handleDown.bind(i),i.handleUp=i.handleUp.bind(i),i.handleMove=i.handleMove.bind(i),i.handleWheel=i.handleWheel.bind(i),i.handleLeave=i.handleLeave.bind(i),i.handleEnter=i.handleEnter.bind(i),t.addEventListener("contextmenu",i.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",i.handleDown,{capture:!1}),t.addEventListener("wheel",i.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",i.handleLeave,{capture:!1}),t.addEventListener("pointerenter",i.handleEnter,{capture:!1}),document.addEventListener("pointermove",i.handleMove,{capture:!1}),document.addEventListener("pointerup",i.handleUp,{capture:!1}),i}return Se(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var i=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){i.clicks=0,i.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",xt(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",xt(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var i=xt(a,this.container);if(this.emit("doubleClick",i),!i.sigmaDefaultPrevented){var r=this.renderer.getCamera(),o=r.getBoundedRatio(r.getState().ratio/this.settings.doubleClickZoomingRatio);r.animate(this.renderer.getViewportZoomedState(Xe(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Ia(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var i=Xe(a,this.container),r=i.x,o=i.y;this.lastMouseX=r,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Xe(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",xt(a,this.container))}}},{key:"handleUp",value:function(a){var i=this;if(!(!this.enabled||Ia(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",xt(a,this.container));return}var r=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Xe(a,this.container),s=o.x,l=o.y,c=r.getState(),u=r.getPreviousState();this.isMoving?r.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&r.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=i.draggedEvents>0;i.draggedEvents=0;var f=i.renderer.getSetting("hideEdgesOnMove")||i.renderer.getSetting("hideLabelsOnMove");d&&f&&i.renderer.refresh()},0),this.emit("mouseup",xt(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||Ia(a))){var r=xt(a,this.container);if(this.emit("mousemovebody",r),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",r),this.isMouseDown&&this.draggedEvents++,!r.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.movingTimeout=null,i.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Xe(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,g=u.y-d.y,p=o.getState(),y=p.x+f,v=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:v}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var m=Xe(a,this.container),x=m.x,b=m.y,_=this.container.offsetWidth/2,S=this.container.offsetHeight/2,k=Math.atan2(b-S,x-_),w=k-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+w}),a.preventDefault(),a.stopPropagation()}}}}},{key:"handleLeave",value:function(a){Ia(a)||this.emit("mouseleave",xt(a,this.container))}},{key:"handleEnter",value:function(a){Ia(a)||this.emit("mouseenter",xt(a,this.container))}},{key:"handleWheel",value:function(a){var i=this,r=this.renderer.getCamera();if(!(!this.enabled||!r.enabledZooming)){var o=fy(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=rd(a);if(l){a.preventDefault(),a.stopPropagation();var c=r.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=r.getBoundedRatio(c*u),f=l>0?1:-1,g=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;r.animate(this.renderer.getViewportZoomedState(Xe(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){i.lastWheelAnimationId===p&&(i.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(od),yy=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],by=yy.reduce(function(e,n){return $($({},e),{},D({},n,Oi[n]))},{}),xy=(function(e){function n(t,a){var i;return re(this,n),i=xe(this,n,[t,a]),D(i,"enabled",!0),D(i,"isMoving",!1),D(i,"hasMoved",!1),D(i,"isPanningStage",!1),D(i,"isZoomingStage",!1),D(i,"touchMode",0),D(i,"startTouchesPositions",[]),D(i,"lastTouches",[]),D(i,"lastTap",null),D(i,"settings",by),i.handleStart=i.handleStart.bind(i),i.handleLeave=i.handleLeave.bind(i),i.handleMove=i.handleMove.bind(i),t.addEventListener("touchstart",i.handleStart,{capture:!1}),t.addEventListener("touchcancel",i.handleLeave,{capture:!1}),document.addEventListener("touchend",i.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",i.handleMove,{capture:!1,passive:!1}),i}return Se(n,e),oe(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var i=this.settings.gestureTarget;return i==="graph"?!0:i==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,i=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),i!==this.isZoomingStage&&(this.isZoomingStage=i,this.renderer._setZooming(i))}},{key:"handleStart",value:function(a){var i=this;if(this.enabled){var r=lr(a.touches);if(this.touchMode=r.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=r.map(function(g){return Xe(g,i.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",Pa(a,this.lastTouches,this.container)),this.lastTouches=r,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var i=this.renderer.getCamera(),r=i.getState(),o=i.getPreviousState();i.animate({x:r.x+this.settings.inertiaRatio*(r.x-o.x),y:r.y+this.settings.inertiaRatio*(r.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Pa(a,this.lastTouches,this.container)),!a.touches.length){var s=Xe(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Pa(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=Pa(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=lr(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var r=this.doesCapture(a.touches.length);r&&a.preventDefault();var o=lr(a.touches),s=o.map(function(V){return Xe(V,i.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Pa(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,ne){var J=i.startTouchesPositions[ne];return J&&(V.x!==J.x||V.y!==J.y)})),!!this.hasMoved)){if(!r){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,y=g.y,v=this.renderer.viewportToFramedGraph(s[0]),m=v.x,x=v.y;u.setState({x:d.x+p-m,y:d.y+y-x});break}case 2:{var b={x:.5,y:.5,angle:0,ratio:1},_=s[0],S=_.x,k=_.y,w=s[1],E=w.x,T=w.y,A=Math.atan2(T-k,E-S)-this.startTouchesAngle,L=Math.hypot(T-k,E-S)/this.startTouchesDistance,C=u.getBoundedRatio(d.ratio/L);b.ratio=C,b.angle=d.angle+A;var P=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),M=Math.min(P.width,P.height)-2*f,G=M/P.width,z=M/P.height,N=C/M,F=S-M/2/G,W=k-M/2/z,K=wi({x:F,y:W},b.angle);F=K.x,W=K.y,b.x=R.x-F*N,b.y=R.y+W*N,u.setState(b);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(od),Sy=(function(){function e(n,t,a,i){re(this,e),D(this,"pendingNode",null),D(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=a,this.emit=i}return oe(e,[{key:"start",value:function(t,a,i,r,o){var s=i(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:a,preventSigmaDefault:function(){l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,r),y:this.graph.getNodeAttribute(f,o)})}}catch(g){u.e(g)}finally{u.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:r,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,a){var i=this.session,r=i.allNodes,o=i.startNodePositions,s=i.startPosition,l=i.xAttr,c=i.yAttr,u=this.viewportToGraph(t),d={x:u.x-s.x,y:u.y-s.y},f=U(r),g;try{for(f.s();!(g=f.n()).done;){var p=g.value,y=o.get(p);if(!(!y||!this.graph.hasNode(p))){var v={x:y.x+d.x,y:y.y+d.y};a?this.graph.mergeNodeAttributes(p,a(v,p)):(this.graph.setNodeAttribute(p,l,v.x),this.graph.setNodeAttribute(p,c,v.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,a=t.node,i=t.allNodes;return this.setNodesState(i,{isDragged:!1}),this.session=null,{node:a,allNodes:i}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Hu(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var Ty=(function(){function e(n,t){re(this,e),D(this,"groups",new Map),D(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return oe(e,[{key:"getGroupKey",value:function(t){return Hu(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,a){var i=this,r=a.split("\0")[0];t.sort(function(o,s){var l=i.graph.source(o)===r||!i.graph.isDirected(o)?0:1,c=i.graph.source(s)===r||!i.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(t){var a=this.getGroupKey(t),i=this.groups.get(a);i||(i=[],this.groups.set(a,i)),i.includes(t)||i.push(t),this.edgeToGroupKey.set(t,a),i.length>1&&this.sortGroup(i,a),this.onGroupChanged(i,i.length)}},{key:"unregister",value:function(t){var a=this.edgeToGroupKey.get(t);if(a){this.edgeToGroupKey.delete(t);var i=this.groups.get(a);if(i){var r=i.indexOf(t);r!==-1&&i.splice(r,1),i.length===0?this.groups.delete(a):this.onGroupChanged(i,i.length)}}}},{key:"getGroup",value:function(t){var a,i=this.edgeToGroupKey.get(t);return i?(a=this.groups.get(i))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(a){return a!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Hu(u,d),g=t.groups.get(f);g||(g=[],t.groups.set(f,g)),g.push(l),t.edgeToGroupKey.set(l,f)});var a=U(this.groups),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function ju(e,n){var t;if(e===!1||e==="extend"||e==="separate")return e;var a=e[n];return a!==void 0?a:(t=e.default)!==null&&t!==void 0?t:!1}function Vu(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function qu(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Fe={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,a){return n.setNodeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.cursor},isHitValid:function(n,t){var a;return((a=n.nodeDataCache[t])===null||a===void 0?void 0:a.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,a){return n.setEdgeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return qu(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return Vu(n.settings.nodeLabelEvents)},setHover:function(n,t,a){return n.setNodeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=ju(a.settings.nodeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return qu(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return Vu(n.settings.edgeLabelEvents)},setHover:function(n,t,a){return n.setEdgeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=ju(a.settings.edgeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"edge",key:n.key}:n}}},bn=["node","edge","nodeLabel","edgeLabel"];function _y(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function yn(e,n,t){var a;return(a=e.idsByKind[n].get(t))!==null&&a!==void 0?a:0}function or(e,n){var t=U(bn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(i===n||Fe[i].parent===n){var r=U(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){r.e(f)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,c=U(bn),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===n)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Ku(e,n,t){var a=e.nextId++;return e.idsByKind[n].set(t,a),e.lookup[a]={kind:n,key:t},a}function Xu(e,n,t){for(var a=0,i=cr(n);a<i.length;a++){var r=i[a],o=e.idsByKind[r].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[r].delete(t))}}function ky(e,n){var t=U(bn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(Fe[i].parent!==null){var r=U(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){r.e(S)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(S){t.e(S)}finally{t.f()}e.nextId=1;var l=U(bn),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(Fe[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var p=U(bn),y;try{for(p.s();!(y=p.n()).done;){var v=y.value,m=Fe[v];if(!(m.parent===null||!m.isEnabled(n))){var x=U(e.idsByKind[m.parent].keys()),b;try{for(x.s();!(b=x.n()).done;){var _=b.value;e.idsByKind[v].set(_,e.nextId),e.lookup[e.nextId]={kind:v,key:_},e.nextId++}}catch(S){x.e(S)}finally{x.f()}}}}catch(S){p.e(S)}finally{p.f()}}function Ey(e,n){var t=U(bn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value,r=e[i],o=n[i];if(r!==o){if(r.size!==o.size)return!1;var s=U(r),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Yu(e,n,t){Fe[n.kind].setHover(e,n.key,t)}function wy(e,n){return Fe[n.kind].getCursor(e,n.key)}function Ma(e,n){return"".concat(n).concat(Fe[e].eventSuffix)}function Na(e,n){return $($({},n),{},D({},Fe[e.kind].payloadKey,e.key))}function Ay(e,n,t){var a=Fe[n.kind].resolveForVerb;return a?a(n,t,e):n}function Cy(e,n){var t=Fe[n.kind].isHitValid;return t?t(e,n.key):!0}function cr(e){return bn.filter(function(n){return n===e||Fe[n].parent===e})}function sd(e,n,t){return n&&(n=Ay(e,n,t)),n&&!Cy(e,n)&&(n=null),n}function ns(e,n,t){var a=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(n);return sd(e,a,t)}function Ry(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function ld(e,n,t){var a={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},i=e.dragManager.session,r=i?{kind:"node",key:i.node}:sd(e,n,"enter"),o=e.stateManager,s=o.hovered;Ry(s,r)||(s&&(Yu(e,s,!1),e.emit(Ma(s.kind,"leave"),Na(s,a))),o.setHovered(r),r&&(Yu(e,r,!0),e.emit(Ma(r.kind,"enter"),Na(r,a))),e.updateContainerCursor())}function Dy(e,n,t,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(r){e.hoverResolver.pointerMoved(mn(r))},a.handleMoveBody=function(r){var o=mn(r),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(r){var o=mn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),ld(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(r){var o=mn(r);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var i=function(o){return function(s){var l=mn(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=ns(e,l,o);if(u){e.emit(Ma(u.kind,o),Na(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=i("click"),a.handleRightClick=i("rightClick"),a.handleDoubleClick=i("doubleClick"),a.handleWheel=i("wheel"),a.handleDown=function(r){var o=mn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=ns(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Ma(l.kind,"down"),Na(l,s));return}e.emit("downStage",s)},a.handleUp=function(r){var o=mn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",$({node:l.node,allDraggedNodes:l.allNodes},s));var c=ns(e,o,"up");if(c){e.emit(Ma(c.kind,"up"),Na(c,s));return}e.emit("upStage",s)},n.on("mousemove",a.handleMove),n.on("mousemovebody",a.handleMoveBody),n.on("click",a.handleClick),n.on("rightClick",a.handleRightClick),n.on("doubleClick",a.handleDoubleClick),n.on("wheel",a.handleWheel),n.on("mousedown",a.handleDown),n.on("mouseup",a.handleUp),n.on("mouseleave",a.handleLeave),n.on("mouseenter",a.handleEnter),t.on("touchdown",a.handleDown),t.on("touchdown",a.handleMove),t.on("touchup",a.handleUp),t.on("touchmove",a.handleMove),t.on("tap",a.handleClick),t.on("doubletap",a.handleDoubleClick),t.on("touchmove",a.handleMoveBody)}function Ly(e,n){var t=e.graph,a=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(i){e.refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(i){e.refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(i){e.removeNode(i.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]),e.edgeGroups.register(r);var o=e.edgeGroups.getSiblings(r);e.refresh({partialGraph:{edges:[r].concat(Z(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(i){e.refresh({partialGraph:{edges:[i.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]);var o=e.edgeGroups.getSiblings(r);e.edgeGroups.unregister(r),e.removeEdge(r);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function Py(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var Iy={x:.5,y:.5,angle:0,ratio:1},My=8,Ny=.001;function Fy(e){var n=e.coords,t=e.nodeData,a=e.dimensions,i=e.stagePadding,r=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(n);if(!c.length)return e.extent;for(var u=r(1)||1,d=o==="positions",f=a.width,g=a.height,p=e.extent,y=0;y<My;y++){for(var v=Gi(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},x=Pt(Iy,a,m,i),b=Zu(x,v({x:0,y:0}),f,g),_=Zu(x,v({x:1,y:0}),f,g),S=Math.hypot(_.x-b.x,_.y-b.y)||1,k=1/0,w=-1/0,E=1/0,T=-1/0,A=0,L=c.length;A<L;A++){var C=c[A],P=t[C],R=P.size/u*(d?S:1),M=-R,G=R,z=-R,N=R;if(s){var F=l(P,R);F&&(F.minX<M&&(M=F.minX),F.maxX>G&&(G=F.maxX),F.minY<z&&(z=F.minY),F.maxY>N&&(N=F.maxY))}var W=n[C],K=W.x,V=W.y;k=Math.min(k,K+M/S),w=Math.max(w,K+G/S),E=Math.min(E,V-N/S),T=Math.max(T,V-z/S)}var ne={x:[k,w],y:[E,T]},J=Math.max(ne.x[1]-ne.x[0],ne.y[1]-ne.y[0])||1,te=Math.max(Math.abs(ne.x[0]-p.x[0]),Math.abs(ne.x[1]-p.x[1]),Math.abs(ne.y[0]-p.y[0]),Math.abs(ne.y[1]-p.y[1]));if(p=ne,te/J<Ny)break}return p}function Zu(e,n,t,a){var i=sn(e,n);return{x:(1+i.x)*t/2,y:(1-i.y)*a/2}}var zy=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Gy=1500,Oy=`.sigma-gesture-hint {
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
}`;function Ju(e){var n,t,a=On("style");a.textContent=e,document.head.appendChild(a);var i=((n=(t=a.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return a.remove(),i}var vn=null;function By(){return vn===null&&(vn=Oy,Ju("@scope {}")&&(vn=`@scope {
`.concat(vn,`
}`)),Ju("@layer sigma-gesture-hint {}")&&(vn=`@layer sigma-gesture-hint {
`.concat(vn,`
}`))),vn}var Wy=(function(){function e(n){re(this,e),D(this,"hideTimeout",null),this.styleElement=On("style"),this.styleElement.textContent=By(),n.appendChild(this.styleElement),this.element=On("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return oe(e,[{key:"show",value:function(t,a){var i=this,r=t==="touch"?a.sharedGestureTouchMessage:zy?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;r&&(this.element.textContent=r,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){i.hideTimeout=null,i.element.style.opacity="0"},Gy))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Uy=(function(){function e(n){re(this,e),D(this,"readBuffer",null),D(this,"fence",null),D(this,"result",new Uint8Array(4)),D(this,"generation",0),D(this,"readGeneration",0),D(this,"lastEvent",null),D(this,"active",!1),D(this,"dirty",!1),D(this,"rafId",null),D(this,"killed",!1),this.options=n}return oe(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,a=t.gl,i=t.getFrameBuffer,r=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Ai(a,s.x,s.y,r(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,i()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(t)})}},{key:"poll",value:function(t){var a=this.options,i=a.gl,r=a.onIndex;if(!(this.killed||!this.fence)){var o=i.clientWaitSync(this.fence,0,0);if(o===i.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(i.deleteSync(this.fence),this.fence=null,o!==i.WAIT_FAILED&&this.readGeneration===this.generation){i.bindBuffer(i.PIXEL_PACK_BUFFER,this.readBuffer),i.getBufferSubData(i.PIXEL_PACK_BUFFER,0,this.result),i.bindBuffer(i.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&r(Ci(l,c,u,d),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Qu=(function(){function e(n,t){re(this,e),this.key=n,this.size=t}return oe(e,null,[{key:"compare",value:function(t,a){return t.size>a.size?-1:t.size<a.size||t.key>a.key?1:-1}}])})(),sr=(function(){function e(){re(this,e),D(this,"width",0),D(this,"height",0),D(this,"cellSize",0),D(this,"columns",0),D(this,"rows",0),D(this,"cells",{})}return oe(e,[{key:"resizeAndClear",value:function(t,a){this.width=t.width,this.height=t.height,this.cellSize=a,this.columns=Math.ceil(t.width/a),this.rows=Math.ceil(t.height/a),this.cells={}}},{key:"getIndex",value:function(t){var a=Math.floor(t.x/this.cellSize),i=Math.floor(t.y/this.cellSize);return i*this.columns+a}},{key:"add",value:function(t,a,i){var r=new Qu(t,a),o=this.getIndex(i),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(r)}},{key:"organize",value:function(){for(var t in this.cells){var a=this.cells[t];a.sort(Qu.compare)}}},{key:"getLabelsToDisplay",value:function(t,a,i){var r=this.cellSize*this.cellSize,o=r/t/t,s=o*a/r,l=Math.ceil(s),c=[];if(i)for(var u=Math.max(0,Math.floor(i.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(i.x2/this.cellSize)),f=Math.max(0,Math.floor(i.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(i.y2/this.cellSize)),p=f;p<=g;p++)for(var y=u;y<=d;y++){var v=p*this.columns+y,m=this.cells[v];if(m)for(var x=0;x<Math.min(l,m.length);x++)c.push(m[x].key)}else for(var b in this.cells)for(var _=this.cells[b],S=0;S<Math.min(l,_.length);S++)c.push(_[S].key);return c}}])})();function $y(e){var n=e.graph,t=e.hoveredNode,a=e.highlightedNodes,i=e.displayedNodeLabels,r=new Set,o=new Set(a);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;n.hasNode(c)&&n.forEachEdge(c,function(g){r.add(g)})}}catch(g){s.e(g)}finally{s.f()}var u=U(i),d;try{var f=function(){var p=d.value;if(o.has(p))return 1;n.forEachEdge(p,function(y,v,m,x){var b=m===p?x:m;i.has(b)&&r.add(y)})};for(u.s();!(d=u.n()).done;)f()}catch(g){u.e(g)}finally{u.f()}return Array.from(r)}var qn=150,Kn=50,Hy={both:0,node:1,label:2},jy={over:0,above:1,below:2,auto:3},ed=12,Vy=3,qy=(function(){function e(n){re(this,e),D(this,"labelGrid",new sr),D(this,"edgeAnchorGrid",new sr),D(this,"displayedNodeLabels",new Set),D(this,"displayedEdgeLabels",new Set),D(this,"edgeLabelCandidates",[]),D(this,"renderedNodeLabels",new Set),D(this,"labelSizeCache",new Map),D(this,"framePassPoints",new Float32Array(0)),D(this,"labelsDirty",!0),this.internals=n}return oe(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new sr,this.edgeAnchorGrid=new sr}},{key:"processWebGLLabels",value:function(t){for(var a,i=this.internals,r=i.labelProgram,o=i.primitives,s=i.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=t.length;u<d;u++){var f=t[u],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,y=c.get(p);y?y.push(g.label):c.set(p,[g.label])}}var v=U(c),m;try{for(v.s();!(m=v.n()).done;){var x=se(m.value,2),b=x[0],_=x[1],S=Wi(b),k=S.family,w=S.weight,E=S.style,T=r.registerFont(k,w,E);r.ensureGlyphsReady(_,T)}}catch(A){v.e(A)}finally{v.f()}}},{key:"measureNodeLabel",value:function(t){var a,i;if(!t.label)return{width:0,height:0,textHeight:0};var r=this.internals,o=r.labelProgram,s=r.primitives,l=(a=t.labelSize)!==null&&a!==void 0?a:14,c=t.labelFont||(s==null||(i=s.nodes)===null||i===void 0||(i=i.label)===null||i===void 0||(i=i.font)===null||i===void 0?void 0:i.family)||"sans-serif",u="".concat(t.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=Wi(c),f=d.family,g=d.weight,p=d.style,y=o.registerFont(f,g,p),v=o.measureLabel(t.label,l,y);return this.labelSizeCache.set(u,v),v}},{key:"nodeLabelBox",value:function(t,a){var i,r,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(t),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var g=(i=(r=this.internals.primitives)===null||r===void 0||(r=r.nodes)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:gn,p=a+g,y=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Qi:0,v=u/2,m=d/2,x=v+y,b=m+y,_=f/2,S=0,k=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(p+v);break;case"above":k=-(p+_);break;case"below":k=p+_;break;case"over":break;default:S=p+v}var w=(l=t.labelAngle)!==null&&l!==void 0?l:0,E=wi({x:S,y:k},w),T=E.x,A=E.y,L=Math.abs(Math.cos(w)),C=Math.abs(Math.sin(w)),P=L*x+C*b,R=C*x+L*b;return{minX:T-P,maxX:T+P,minY:A-R,maxY:A+R}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),a=this.internals.getDimensions(),i=a.width,r=a.height,o=this.internals.viewportToFramedGraph({x:-qn,y:-Kn}),s=this.internals.viewportToFramedGraph({x:i+qn,y:-Kn}),l=this.internals.viewportToFramedGraph({x:-qn,y:r+Kn}),c=this.internals.viewportToFramedGraph({x:i+qn,y:r+Kn}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),g=Math.max(o.y,s.y,l.y,c.y),p=Pt({x:.5,y:.5,ratio:1,angle:0},{width:i,height:r},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(F){var W=sn(p,F);return{x:(1+W.x)*i/2,y:(1-W.y)*r/2}},v=y({x:u,y:f}),m=y({x:d,y:f}),x=y({x:u,y:g}),b=y({x:d,y:g}),_={x1:Math.min(v.x,m.x,x.x,b.x),y1:Math.min(v.y,m.y,x.y,b.y),x2:Math.max(v.x,m.x,x.x,b.x),y2:Math.max(v.y,m.y,x.y,b.y)},S=this.internals,k=S.settings,w=S.nodeDataCache,E=S.nodesWithForcedLabels,T=this.labelGrid.getLabelsToDisplay(t.ratio,k.labelDensity,_);Ro(T,E);for(var A=0,L=T.length;A<L;A++){var C=T[A],P=w[C];if(!this.displayedNodeLabels.has(C)&&!(P.visibility==="hidden"||P.labelVisibility==="hidden")&&P.label&&!(P.x<u||P.x>d||P.y<f||P.y>g)){var R=this.internals.framedGraphToViewport(P),M=R.x,G=R.y,z=this.internals.scaleSize(P.size);!Ut(P)&&z<k.labelRenderedSizeThreshold||M<-qn-z||M>i+qn+z||G<-Kn-z||G>r+Kn+z||this.displayedNodeLabels.add(C)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,a=t.nodeDataCache,i=t.nodeDataTexture;if(!i)return{data:this.framePassPoints,count:0};var r=this.displayedNodeLabels.size*3;this.framePassPoints.length<r&&(this.framePassPoints=new Float32Array(r));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,g=a[f];if(g){var p=i.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(u=fn[g.labelPosition||Mt.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=g.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,a){var i=this.internals,r=i.nodeDataCache,o=i.labelProgram,s=i.primitives,l=i.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var g=r[f];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(Ue){u.e(Ue)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var p,y,v,m=0,x=0,b=c.length;x<b;x++){var _=r[c[x]];m+=_.label.length}o.reallocate(m);for(var S=14,k=(p=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&p!==void 0?p:gn,w=Mt.labelPosition,E=(s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0||(v=v.font)===null||v===void 0?void 0:v.family)||"sans-serif",T=new Map,A=0,L=0,C=c.length;L<C;L++){var P,R,M,G,z=c[L],N=r[z],F=N.labelFont||E,W=T.get(F);if(W===void 0){var K=Wi(F),V=K.family,ne=K.weight,J=K.style;W=o.registerFont(V,ne,J),T.set(F,W)}var te={text:N.label,x:N.x,y:N.y,size:(P=N.labelSize)!==null&&P!==void 0?P:S,color:N.labelColor,nodeSize:N.size,margin:k,position:(R=N.labelPosition)!==null&&R!==void 0?R:w,hidden:!1,forceLabel:Ut(N),type:"default",zIndex:(M=N.zIndex)!==null&&M!==void 0?M:0,parentType:"node",parentKey:z,fontKey:W,labelAngle:(G=N.labelAngle)!==null&&G!==void 0?G:0,nodeIndex:l.getIndex(z)},ct=o.processLabel(z,A,te);A+=ct}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,a){var i=this.internals,r=i.backdropProgram,o=i.nodeDataCache,s=i.nodesWithBackdrop,l=i.attachmentManager,c=i.pixelRatio,u=i.nodeDataTexture,d=[],f=U(s),g;try{for(f.s();!(g=f.n()).done;){var p,y=g.value,v=o[y];if(!(!v||v.visibility==="hidden")&&!(a&&v.depth!==a)){var m=(p=u?.getIndex(y))!==null&&p!==void 0?p:-1;m<0||d.push({key:y,nodeIndex:m})}}}catch(on){f.e(on)}finally{f.f()}if(d.length!==0){r.reallocate(d.length);for(var x=0;x<d.length;x++){var b,_,S,k,w,E,T,A,L=d[x],C=L.key,P=L.nodeIndex,R=o[C],M=this.displayedNodeLabels.has(C),G=M?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},z=G.textHeight,N=G.width,F=G.height,W=0,K=0;if(M&&R.labelAttachment&&l){var V=l.getEntry(C,R.labelAttachment);if(V){var ne=R.labelAttachmentPlacement||"below";if(ne==="below"||ne==="above"){var J=V.height/c;F+=J+qt,N=Math.max(N,V.width/c),K=ne==="below"?(J+qt)/2:-(J+qt)/2}else{var te=V.width/c;N+=te+qt,F=Math.max(F,V.height/c),W=ne==="right"?(te+qt)/2:-(te+qt)/2}}}var ct=R.backdropColor?It(R.backdropColor):[255,255,255,255],Ue=R.backdropShadowColor?It(R.backdropShadowColor):[0,0,0,128],Ct=ct.map(function(on){return on/255}),Cn=Ue.map(function(on){return on/255}),la=(b=R.backdropShadowBlur)!==null&&b!==void 0?b:12,ca=(_=R.backdropPadding)!==null&&_!==void 0?_:6,ua=R.backdropBorderColor?It(R.backdropBorderColor):[0,0,0,0],Ng=ua.map(function(on){return on/255}),Fg=(S=R.backdropBorderWidth)!==null&&S!==void 0?S:0,zg=(k=R.backdropCornerRadius)!==null&&k!==void 0?k:0,Fl=(w=R.backdropLabelPadding)!==null&&w!==void 0?w:-1,Gg=Fl<0?ca:Fl,Og=(E=Hy[(T=R.backdropArea)!==null&&T!==void 0?T:"both"])!==null&&E!==void 0?E:0,Bg={key:C,nodeIndex:P,label:R.label,labelWidth:N,labelHeight:F,textHeight:z,type:"default",position:R.labelPosition||Mt.labelPosition,labelAngle:(A=R.labelAngle)!==null&&A!==void 0?A:0,backdropColor:Ct,backdropShadowColor:Cn,backdropShadowBlur:la,backdropPadding:ca,backdropBorderColor:Ng,backdropBorderWidth:Fg,backdropCornerRadius:zg,backdropLabelPadding:Gg,backdropArea:Og,labelBoxOffset:[W,K]};r.processBackdrop(x,Bg)}r.invalidateBuffers(),r.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,a){var i=this.internals,r=i.labelBackgroundProgram,o=i.nodeDataCache,s=i.nodeDataTexture,l=Fe.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=o[f];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||c.push(f)}}catch(P){u.e(P)}finally{u.f()}if(c.length!==0){r.reallocate(c.length);for(var p=0;p<c.length;p++){var y,v,m,x,b=c[p],_=o[b],S=(y=s?.getIndex(b))!==null&&y!==void 0?y:-1;if(!(S<0)){var k=this.measureNodeLabel(_),w=k.width,E=k.height,T=k.textHeight,A=yn(this.internals.pickingState,"nodeLabel",b)||yn(this.internals.pickingState,"node",b),L=_.labelBackgroundColor?Ve(_.labelBackgroundColor):Ve("transparent"),C={nodeIndex:S,id:ln(A),color:L,labelWidth:w,labelHeight:E,textHeight:T,positionMode:(v=fn[_.labelPosition||Mt.labelPosition])!==null&&v!==void 0?v:0,labelAngle:(m=_.labelAngle)!==null&&m!==void 0?m:0,padding:(x=_.labelBackgroundPadding)!==null&&x!==void 0?x:Qi};r.processLabelBackground(p,C)}}r.invalidateBuffers(),r.render(t)}}},{key:"cacheAttachments",value:function(t){var a=this.internals,i=a.attachmentManager,r=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(i){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(f),y=p.width,v=p.height,m={node:d,attributes:g,pixelRatio:r,labelWidth:y,labelHeight:v};i.renderAttachment(d,f.labelAttachment,m)}}}}catch(x){c.e(x)}finally{c.f()}i.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,a){var i=this.internals,r=i.attachmentManager,o=i.attachmentProgram,s=i.nodeDataCache,l=i.nodesWithBackdrop,c=i.pixelRatio,u=i.nodeDataTexture;if(!(!r||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),g;try{for(f.s();!(g=f.n()).done;){var p,y,v,m,x=g.value;if(this.displayedNodeLabels.has(x)){var b=s[x];if(!(!b||b.visibility==="hidden")&&!(a&&b.labelDepth!==a)&&b.labelAttachment){var _=r.getEntry(x,b.labelAttachment);if(_){var S=(p=u?.getIndex(x))!==null&&p!==void 0?p:-1;if(!(S<0)){var k=this.measureNodeLabel(b),w=k.width,E=k.height,T=k.textHeight,A=(y=au[b.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(d,{nodeIndex:S,atlasX:_.x,atlasY:_.y,atlasW:_.width,atlasH:_.height,attachWidth:_.width/c,attachHeight:_.height/c,positionMode:(v=fn[b.labelPosition||Mt.labelPosition])!==null&&v!==void 0?v:0,attachmentPlacement:A,labelWidth:w,labelHeight:E,textHeight:T,labelAngle:(m=b.labelAngle)!==null&&m!==void 0?m:0}),d++}}}}}}catch(L){f.e(L)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),r.bindTexture(Da),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,a=t.graph,i=t.stateManager,r=t.settings,o=t.edgesWithForcedLabels,s=i.getHighlightedNodes(),l=r.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,r.labelDensity)):this.displayedNodeLabels,c=i.hovered,u=$y({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});Ro(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var a=this.internals,i=a.graph,r=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=i.extremities(d),g=r[f[0]],p=r[f[1]],y=o[d];!y||!g||!p||y.visibility==="hidden"||y.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||t&&y.labelDepth!==t||y.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(t,a){var i=this.internals,r=i.graph,o=i.nodeDataCache,s=i.edgeDataCache,l=i.primitives,c=i.edgeLabelProgram,u=i.nodeDataTexture,d=i.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),g=U(f),p;try{for(g.s();!(p=g.n()).done;){var y=p.value;this.displayedEdgeLabels.add(y)}}catch(te){g.e(te)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var v,m,x=0,b=U(f),_;try{for(b.s();!(_=b.n()).done;){var S=_.value;x+=s[S].label.length}}catch(te){b.e(te)}finally{b.f()}c.reallocate(x);var k=(v=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&v!==void 0?v:5,w="over",E=0,T=U(f),A;try{for(T.s();!(A=T.n()).done;){var L,C,P=A.value,R=r.extremities(P),M=R[0],G=R[1],z=o[M],N=o[G],F=s[P],W=u.getIndex(M),K=u.getIndex(G),V=d.getIndex(P),ne={text:F.label,x:(z.x+N.x)/2,y:(z.y+N.y)/2,size:ed,color:F.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(L=F.labelPosition)!==null&&L!==void 0?L:w,hidden:!1,forceLabel:Ut(F),type:"default",zIndex:(C=F.zIndex)!==null&&C!==void 0?C:0,parentType:"edge",parentKey:P,fontKey:"",labelAngle:0,sourceX:z.x,sourceY:z.y,targetX:N.x,targetY:N.y,sourceSize:z.size,targetSize:N.size,sourceShape:z.shape||"circle",targetShape:N.shape||"circle",edgeSize:F.size,offset:0,edgeAttributes:F,sourceNodeIndex:W,targetNodeIndex:K,edgeIndex:V},J=c.processEdgeLabel(P,E,ne);E+=J}}catch(te){T.e(te)}finally{T.f()}c.invalidateBuffers()}c.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,a){var i,r,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=Fe.edgeLabel.writesPickingThisFrame(this.internals),g=(i=u==null||(r=u.edges)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:5,p="over",y=this.filterEdgeLabelsForDepth(a),v=[],m=U(y),x;try{for(m.s();!(x=m.n()).done;){var b=x.value;!f&&!c[b].labelBackgroundColor||v.push(b)}}catch(z){m.e(z)}finally{m.f()}if(v.length!==0){s.reallocate(v.length);for(var _=0;_<v.length;_++){var S,k,w,E=v[_],T=c[E],A=T.label,L=l.measureLabelAtlasWidth(A),C=(S=T.labelPosition)!==null&&S!==void 0?S:p,P=typeof C=="string"&&(k=jy[C])!==null&&k!==void 0?k:0,R=yn(this.internals.pickingState,"edgeLabel",E)||yn(this.internals.pickingState,"edge",E),M=T.labelBackgroundColor?Ve(T.labelBackgroundColor):Ve("transparent"),G={edgeIndex:d.getIndex(E),baseFontSize:ed,totalTextWidth:L,positionMode:P,margin:g,padding:(w=T.labelBackgroundPadding)!==null&&w!==void 0?w:Vy,color:M,id:ln(R),edgeAttributes:T};s.processEdgeLabelBackground(_,E,G)}s.invalidateBuffers(),s.render(t)}}}}])})(),Ky=(function(){function e(n,t,a,i){re(this,e),D(this,"nodeStates",new Map),D(this,"edgeStates",new Map),D(this,"hovered",null),D(this,"dirtyNodes",new Set),D(this,"dirtyEdges",new Set),D(this,"graphStateChanged",!1),D(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=i,this.graphState=To(i)}return oe(e,[{key:"getNodeState",value:function(t){t=""+t;var a=this.nodeStates.get(t);return a||(a=kc(this.customNodeStateDefaults),this.nodeStates.set(t,a)),a}},{key:"getEdgeState",value:function(t){t=""+t;var a=this.edgeStates.get(t);return a||(a=Ec(this.customEdgeStateDefaults),this.edgeStates.set(t,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,a=U(this.nodeStates),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.isHighlighted&&t.add(o)}}catch(l){a.e(l)}finally{a.f()}return t}},{key:"setNodeState",value:function(t,a){t=""+t;var i=this.getNodeState(t);if(Gn(i,a)){var r=$($({},i),a);this.nodeStates.set(t,r),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,a){t=""+t;var i=this.getEdgeState(t);if(Gn(i,a)){var r=$($({},i),a);this.edgeStates.set(t,r),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(Gn(this.graphState,t)){var a=$($({},this.graphState),t);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,a){var i=!1,r=U(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Gn(l,a)){var c=$($({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,a){var i=!1,r=U(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Gn(l,a)){var c=$($({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var a=U(t),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;this.dirtyNodes.add(r)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var a=U(this.nodeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeNode(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(t){var a=U(this.edgeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeEdge(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(cr("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(cr("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=To(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,a){this.hovered&&this.hovered.key===a&&cr(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,a=!1,i=!1,r=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(i=!0),c.isDragged&&(r=!0),a&&i&&r)break}}catch(d){o.e(d)}finally{o.f()}!a&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!r;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==i||this.graphState.isDragging!==r||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a,hasHighlighted:i,isDragging:r,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var t,a=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!a){var i=U(this.edgeStates),r;try{for(i.s();!(r=i.n()).done;){var o=se(r.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){i.e(l)}finally{i.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),td=1,nd=2,ad=3,id=4,Xy=(function(e){function n(t,a){var i,r,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};re(this,n),l=xe(this,n),D(l,"nodeReducer",null),D(l,"edgeReducer",null),D(l,"stageCanvas",null),D(l,"mouseLayer",null),D(l,"gestureHint",null),D(l,"extraElements",{}),D(l,"webGLContext",null),D(l,"pickingFrameBuffer",null),D(l,"pickingTexture",null),D(l,"pickingDepthBuffer",null),D(l,"activeListeners",{}),D(l,"nodeVariableEntries",[]),D(l,"edgeVariableEntries",[]),D(l,"edgePathsByName",new Map),D(l,"nodeProgramIndex",{}),D(l,"edgeProgramIndex",{}),D(l,"edgeTextureIndexCache",{}),D(l,"nodeGraphCoords",{}),D(l,"nodeExtent",{x:[0,1],y:[0,1]}),D(l,"matrix",je()),D(l,"invMatrix",je()),D(l,"correctionRatio",1),D(l,"frameId",0),D(l,"customBBox",null),D(l,"gpuTimerExt",void 0),D(l,"activeGpuTimerQuery",null),D(l,"pendingGpuTimerQueries",[]),D(l,"normalizationFunction",Gi({x:[0,1],y:[0,1]})),D(l,"graphToViewportRatio",1),D(l,"pickingState",_y()),D(l,"prevNodeVisibilities",{}),D(l,"width",0),D(l,"height",0),D(l,"autoRescaleFrozen",!1),D(l,"stylesDeclaration",null),D(l,"resolvedStageStyle",{}),D(l,"renderFrame",null),D(l,"contextLost",!1),D(l,"pendingProcess","full"),D(l,"needToRefreshState",!1),D(l,"checkEdgesEventsFrame",null),D(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),D(l,"depthLayers",Z(Li)),D(l,"customLayerPrograms",new Map),D(l,"nodeShapeSlug",null),D(l,"sdfAtlas",null),D(l,"depthRanges",{nodes:{},edges:{}}),D(l,"nodeBaseDepth",{}),D(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,g=f===void 0?{}:f,p=c.nodeReducer,y=c.edgeReducer,v=c.customNodeState,m=c.customEdgeState,x=c.customGraphState;l.stateManager=new Ky(function(){return l.scheduleStateRefresh()},v,m,x);var b=u??Cc;l.stylesDeclaration=d?{nodes:(i=d.nodes)!==null&&i!==void 0?i:Mi.nodes,edges:(r=d.edges)!==null&&r!==void 0?r:Mi.edges,stage:d.stage}:Mi,l.nodeReducer=p??null,l.edgeReducer=y??null;var _=_o(l.stylesDeclaration.nodes);l.nodeReducer&&(_.dependency="graph-state"),l.edgeStyleAnalysis=_o(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Co(l.stylesDeclaration.stage,l.stateManager.graphState));var S=Nc(g);if(Bi(S),S.enableNodeDrag){var k=_.xAttribute,w=_.yAttribute;if((!k||!w)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Mc(t),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new Ty(t,function(N,F){for(var W=0;W<N.length;W++){var K=l.stateManager.getEdgeState(N[W]);K.parallelIndex=W,K.parallelCount=F}});var E=new Sy(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(N,F){return l.emit(N,F)});if(l.depthLayers=(o=b.depthLayers)!==null&&o!==void 0?o:Z(Li),!(d!=null&&d.nodes)&&!Ri.every(function(N){return l.depthLayers.includes(N)}))throw new Error("Sigma: depthLayers must include ".concat(Ri.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!Di.every(function(N){return l.depthLayers.includes(N)}))throw new Error("Sigma: depthLayers must include ".concat(Di.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Qo(l.depthLayers),edges:new Qo(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=On("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var T=new Ou(l.webGLContext),A=new es(l.webGLContext,{channels:1}),L=new Bu(l.webGLContext),C=new es(l.webGLContext,{channels:4}),P=l.webGLContext,R=new Uy({gl:P,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(F,W){var K;return ld(l.internals,(K=l.pickingState.lookup[F])!==null&&K!==void 0?K:null,W)}}),M=l.initPrograms(b,S),G=b==null||(s=b.nodes)===null||s===void 0?void 0:s.labelAttachments,z=null;return G&&Object.keys(G).length>0&&(z=new Gu(P,G,function(){return l.scheduleRender()})),l.internals=$($({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:b,pixelRatio:_a(),graph:t,stateManager:l.stateManager,dragManager:E,hoverResolver:R,nodeStyleAnalysis:_,pickingState:l.pickingState},M),{},{attachmentManager:z,nodeDataTexture:T,nodeFrameTexture:A,edgeDataTexture:L,edgeFrameTexture:C,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(F){return l.getHitAtPosition(F)},setNodeState:function(F,W){return l.setNodeState(F,W)},setEdgeState:function(F,W){return l.setEdgeState(F,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(F){return l.viewportToFramedGraph(F)},viewportToGraph:function(F){return l.viewportToGraph(F)},framedGraphToViewport:function(F){return l.framedGraphToViewport(F)},scaleSize:function(F){return l.scaleSize(F)},emit:function(F,W){return l.emit(F,W)}}),l.labelRenderer=new qy(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new $u,l.bindCameraHandlers(),l.mouseCaptor=new vy(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new xy(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return Se(n,e),oe(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new hn,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var i=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),r=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,i,r,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,i,r),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(i){var r=i.from,o=i.to;r.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var i;if(this.contextLost)return null;var r=this.webGLContext;r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer);var o=mo(r,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Ci.apply(void 0,Z(o));return(i=this.pickingState.lookup[s])!==null&&i!==void 0?i:null}},{key:"bindEventHandlers",value:function(){return Dy(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return Ly({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(r){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(r)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Py(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:Wn(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,i=this.internals.graph,r=this.internals.settings,o=this.getDimensions(),s=r.autoRescale,l=r.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=Fy({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:r.zoomToSizeRatioFunction,itemSizesReference:r.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(K,V){return a.labelRenderer.nodeLabelBox(K,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=Gi(this.customBBox||this.nodeExtent);var f=new $u,g=Pt(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,r.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,r.labelGridCellSize);var p=r.renderEdgeLabels&&r.edgeLabelAnchors==="allNodes",y=!1;or(this.pickingState,"node");for(var v=i.nodes(),m=0,x=v.length;m<x;m++){var b=v[m],_=this.internals.nodeDataCache[b],S=this.nodeGraphCoords[b];_.x=S.x,_.y=S.y,this.normalizationFunction.applyTo(_),_.visibility!==this.prevNodeVisibilities[b]&&(y=!0),typeof _.label=="string"&&_.visibility!=="hidden"&&_.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(b,_.size,this.framedGraphToViewport(_,{matrix:g})),p&&_.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(b,_.size,this.framedGraphToViewport(_,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(v.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var w=this.internals.nodeDataCache,E=U(this.depthLayers),T;try{for(E.s();!(T=E.n()).done;){var A=T.value,L=this.itemBuckets.nodes.getSorted(A,function(W){return w[W].zIndex});if(L.length!==0){this.depthRanges.nodes[A]=[{offset:k,count:L.length}];var C=U(L),P;try{for(C.s();!(P=C.n()).done;){var R=P.value;this.nodeBaseDepth[R]=A,Ku(this.pickingState,"node",R),this.addNodeToProgram(R,k++)}}catch(W){C.e(W)}finally{C.f()}}}}catch(W){E.e(W)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var M=0,G=v.length;M<G;M++)this.prevNodeVisibilities[v[M]]=this.internals.nodeDataCache[v[M]].visibility;this.labelRenderer.processWebGLLabels(v);var z=U(this.customLayerPrograms.values()),N;try{for(z.s();!(N=z.n()).done;){var F=N.value.program;F.cacheData&&F.cacheData()}}catch(W){z.e(W)}finally{z.f()}return y}},{key:"processEdges",value:function(){var a=this.internals.graph,i=a.edges();this.edgeProgram.reallocate(i.length);var r=0;or(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:r,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.edgeBaseDepth[g]=c,Ku(this.pickingState,"edge",g),this.addEdgeToProgram(g,r++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,i,r){var o=this.nodeProgramIndex[a];o!==void 0&&(Lo(this.depthRanges.nodes,i,o),Po(this.depthRanges.nodes,r,o))}},{key:"updateEdgeDepthRanges",value:function(a,i,r){var o=this.edgeProgramIndex[a];o!==void 0&&(Lo(this.depthRanges.edges,i,o),Po(this.depthRanges.edges,r,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,i=this.internals.settings;return this.camera.minRatio=i.minCameraRatio,this.camera.maxRatio=i.maxCameraRatio,this.camera.enabledZooming=i.enableCameraZooming,this.camera.enabledPanning=i.enableCameraPanning,this.camera.enabledRotation=i.enableCameraRotation,i.cameraPanBoundaries?this.camera.constrainState=function(r){return a.cleanCameraState(r,i.cameraPanBoundaries&&ie(i.cameraPanBoundaries)==="object"?i.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=i.gestureTarget==="graph"?"none":i.gestureTarget==="shared"?"pan-x pan-y":"auto",i.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=i.tolerance,o=r===void 0?0:r,s=i.boundaries,l=$({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],g=se(c.y,2),p=g[0],y=g[1],v=[this.graphToViewport({x:d,y:p},{cameraState:a}),this.graphToViewport({x:f,y:p},{cameraState:a}),this.graphToViewport({x:d,y},{cameraState:a}),this.graphToViewport({x:f,y},{cameraState:a})],m=1/0,x=-1/0,b=1/0,_=-1/0;v.forEach(function(R){var M=R.x,G=R.y;m=Math.min(m,M),x=Math.max(x,M),b=Math.min(b,G),_=Math.max(_,G)});var S=x-m,k=_-b,w=this.getDimensions(),E=w.width,T=w.height,A=0,L=0;if(S>=E?x<E-o?A=x-(E-o):m>o&&(A=m-o):x>E+o?A=x-(E+o):m<-o&&(A=m+o),k>=T?_<T-o?L=_-(T-o):b>o&&(L=b-o):_>T+o?L=_-(T+o):b<-o&&(L=b+o),A||L){var C=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),P=this.viewportToFramedGraph({x:A,y:L},{cameraState:a});A=P.x-C.x,L=P.y-C.y,l.x+=A,l.y+=L}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),i=this.getDimensions(),r=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Pt(a,i,r,o),this.invMatrix=Pt(a,i,r,o,!0),this.correctionRatio=po(this.matrix,a,i),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var i=$({},this.pickingState.idsByKind),r=this.processNodes();(this.pendingProcess==="full"||r)&&this.processEdges(),ky(this.pickingState,this.internals),Ey(i,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var i=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return i();var r=this.mouseCaptor,o=this.camera.isAnimating()||r.isMoving||r.draggedEvents||r.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(te){return te.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=Fe.edge.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,y),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(ad),this.internals.edgeDataTexture.bind(id),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(td),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),m=v.data,x=v.count;this.nodeFramePass.run(m,x,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(nd)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var b=U(this.customLayerPrograms.values()),_;try{for(b.s();!(_=b.n()).done;){var S=_.value.program;S.preRender&&S.preRender(d)}}catch(te){b.e(te)}finally{b.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,w=U(this.depthLayers),E;try{for(w.s();!(E=w.n()).done;){var T=E.value,A=U(this.customLayerPrograms.values()),L;try{for(A.s();!(L=A.n()).done;){var C=L.value;C.depth===T&&C.program.render(d)}}catch(te){A.e(te)}finally{A.f()}var P=this.depthRanges.edges[T];if(P&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=U(P),M;try{for(R.s();!(M=R.n()).done;){var G=M.value,z=G.offset,N=G.count;N>0&&this.edgeProgram.render(f,z,N)}}catch(te){R.e(te)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(Fe.edgeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderEdgeLabels(d,T)),this.labelRenderer.cacheAttachments(T),this.labelRenderer.renderBackdrops($($({},d),{},{pickingFrameBuffer:null}),T);var F=this.depthRanges.nodes[T];if(F){var W=U(F),K;try{for(W.s();!(K=W.n()).done;){var V=K.value,ne=V.offset,J=V.count;J>0&&this.nodeProgram.render(d,ne,J)}}catch(te){W.e(te)}finally{W.f()}}k&&(this.labelRenderer.renderAttachments($($({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderLabelBackgrounds(Fe.nodeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),T),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,T))}}catch(te){w.e(te)}finally{w.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),i()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var i={},r=U(a),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;i[s.constructor.name]=$({},s.debugStats)}}catch(l){r.e(l)}finally{r.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(i)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var i=this.webGLContext,r=i.createQuery();r&&(i.beginQuery(a.TIME_ELAPSED_EXT,r),this.activeGpuTimerQuery=r)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,i=this.gpuTimerExt;if(!i){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var r=a.getParameter(i.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!r){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,i,r){var o=a;o.x===void 0&&(o.x=i.x),o.y===void 0&&(o.y=i.y),a.highlighted=r.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],g=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:i[f])!==null&&c!==void 0?c:g.default}}},{key:"addNode",value:function(a){var i=this.internals.graph.getNodeAttributes(a),r=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(wo(this.stylesDeclaration.nodes,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,i,r),this.nodeReducer){var s=this.nodeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},un(this.internals.nodesWithForcedLabels,a,Ut(o)),un(this.internals.nodesWithBackdrop,a,Do(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var i=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(i)}},{key:"removeNode",value:function(a){Xu(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,i){for(var r=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];r[d]=(l=(c=r[d])!==null&&c!==void 0?c:i[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,i,r){var o;if(!(r.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?i.selfLoopPath||i.path:i.parallelPath||i.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=i.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(r.parallelIndex,r.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),i[d.spread.variable]=g}}}},{key:"addEdge",value:function(a){var i=this.internals.graph.getEdgeAttributes(a),r=this.stateManager.getEdgeState(a),o={};if(Ao(this.stylesDeclaration.edges,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,i),this.edgeReducer){var s=this.edgeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}this.applyEdgeSpread(a,o,r),this.internals.edgeDataCache[a]=o,un(this.internals.edgesWithForcedLabels,a,Ut(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Xu(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),or(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),or(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,i){var r,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(r=this.internals.nodeDataTexture).updateNode.apply(r,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(zi(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(yn(this.pickingState,"node",a),i,o,s),this.nodeProgramIndex[a]=i}},{key:"addEdgeToProgram",value:function(a,i){var r,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,f=!d&&((r=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&r!==void 0?r:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,f),p=g.pathId,y=g.headId,v=g.tailId,m=g.headLengthRatio,x=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,m,x,p,y,v),this.edgeProgram.process(yn(this.pickingState,"edge",a),i,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=i}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:ad,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:nd,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:id,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:td,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,i=a.stagePadding,r=a.autoRescale;return r&&i||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var i=this.extraElements[a];if(!i)throw new Error('Sigma: layer "'.concat(a,'" does not exist'));return i}},{key:"initWebGLContext",value:function(){var a=this,i=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=i,this.stageCanvas.addEventListener("webglcontextlost",function(r){a.webGLContext&&(r.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,i=a.createFramebuffer();if(!i)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,i);var r=a.createTexture();if(!r)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,r,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=i,this.pickingTexture=r,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,i){var r=this,o=this.webGLContext,s=Pu(o,this.pickingFrameBuffer,r,a?.nodes,i.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,y=s.shapeNameToIndex,v=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var x=Iu(o,this.pickingFrameBuffer,r,a?.edges,i.antialiasEdges,a?.nodes),b=x.edgeProgram,_=x.createLabelPrograms,S=x.framePass,k=x.variables,w=x.paths;return this.createEdgeLabelPrograms=_,this.edgeProgram=b,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(w.map(function(E){return[E.name,E]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:y??null,nodeGlobalShapeIds:v??null}}},{key:"restoreWebGLContext",value:function(){var a,i,r,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(i=l.nodeFrameTexture)===null||i===void 0||i.restore(),(r=l.edgeDataTexture)===null||r===void 0||r.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,i){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=On(i,{position:"absolute"},{class:"sigma-".concat(a)});return r.style&&Object.assign(o.style,r.style),this.extraElements[a]=o,"beforeLayer"in r&&r.beforeLayer?this.getLayerElement(r.beforeLayer).before(o):"afterLayer"in r&&r.afterLayer?this.getLayerElement(r.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",i)}},{key:"createWebGLContext",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=this.createCanvas(a,i);i.hidden&&r.remove();var o=r.getContext("webgl2",$({preserveDrawingBuffer:!1,antialias:!1,depth:!0},i));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var i=this.extraElements[a];if(!i)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return i.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,i,r){var o;if(!this.depthLayers.includes(i))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(i,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=r(this.webGLContext);return this.customLayerPrograms.set(a,{depth:i,factory:r,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var i=this.customLayerPrograms.get(a);return i&&(i.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(i){return a.hasNode(i)}),this.stateManager.pruneEdges(function(i){return a.hasEdge(i)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var i=this.internals.nodeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getEdgeDisplayData",value:function(a){var i=this.internals.edgeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,i){return this.stateManager.setNodeState(a,i),this}},{key:"setEdgeState",value:function(a,i){return this.stateManager.setEdgeState(a,i),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var i=this.internals.settings;i.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Wy(this.container),this.gestureHint.show(a,i))}},{key:"setNodesState",value:function(a,i){return this.stateManager.setNodesState(a,i),this}},{key:"setEdgesState",value:function(a,i){return this.stateManager.setEdgesState(a,i),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,i=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&wy(this.internals,a)||i}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Co(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return $({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return $({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return $({},this.internals.primitives)}},{key:"setSetting",value:function(a,i){return this.internals.settings[a]=i,Bi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,i){return this.setSetting(a,i(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=$($({},this.internals.settings),a),Bi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var i=this.width,r=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=_a(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&i===this.width&&r===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,i;this.stateManager.flushGraphStateFlags();var r=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(r)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(i=this.stylesDeclaration)!==null&&i!==void 0&&i.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var i=this.internals.nodeDataCache[a];if(!i||this.nodeReducer){var r,o,s,l,c=(r=this.internals.nodeDataCache[a])===null||r===void 0?void 0:r.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=Wn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,g].concat(Z(zi(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var y=this.internals.graph.getNodeAttributes(a),v=this.stateManager.getNodeState(a),m=i.size,x=i.shape,b=i.depth,_=i.zIndex,S=i.labelAttachment,k=i.rotationAlignment,w=i.labelRotationAlignment,E=i.color;wo(this.stylesDeclaration.nodes,y,v,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateNode(i,y,v);var T=this.nodeGraphCoords[a],A=i.x!==T.x||i.y!==T.y;if(A&&(T.x=i.x,T.y=i.y),this.normalizationFunction.applyTo(i),this.internals.nodeShapeMap?(!i.shape||!(i.shape in this.internals.nodeShapeMap))&&(i.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(i.shape=this.nodeShapeSlug),this.internals.attachmentManager&&i.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),un(this.internals.nodesWithForcedLabels,a,Ut(i)),un(this.internals.nodesWithBackdrop,a,Do(i)),A||i.size!==m||i.shape!==x||i.rotationAlignment!==k||i.labelRotationAlignment!==w||i.color!==E){var L,C;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&i.shape&&i.shape in this.internals.nodeShapeMap?C=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[i.shape]]:C=Wn(i.shape||"circle"),(L=this.internals.nodeDataTexture).updateNode.apply(L,[a,i.x,i.y,i.size,C].concat(Z(zi(i)),[i.color]))}this.itemBuckets.nodes.set(a,i.depth),i.depth!==b&&this.updateNodeDepthRanges(a,b,i.depth);var P=this.nodeProgramIndex[a];return P!==void 0&&(this.addNodeToProgram(a,P),this.nodeProgram.invalidateBuffers()),i.zIndex!==_}},{key:"refreshEdgeState",value:function(a){var i=this.internals.edgeDataCache[a];if(!i||this.edgeReducer){var r=i?.depth,o=i?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];r&&s.depth!==r&&this.updateEdgeDepthRanges(a,r,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=i.depth,f=i.zIndex,g=i.size,p=i.path,y=i.selfLoopPath,v=i.parallelPath,m=i.head,x=i.tail;Ao(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateEdge(i,c),this.applyEdgeSpread(a,i,u),un(this.internals.edgesWithForcedLabels,a,Ut(i)),this.itemBuckets.edges.set(a,i.depth),i.depth!==d&&this.updateEdgeDepthRanges(a,d,i.depth);var b=this.edgeProgramIndex[a];if(b!==void 0){var _=i.size!==g||i.path!==p||i.selfLoopPath!==y||i.parallelPath!==v||i.head!==m||i.tail!==x;if(_)this.addEdgeToProgram(a,b),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),k=this.internals.graph.target(a),w=this.internals.nodeDataCache[S],E=this.internals.nodeDataCache[k],T=this.edgeTextureIndexCache[a];this.edgeProgram.process(yn(this.pickingState,"edge",a),b,w,E,i,T),this.edgeProgram.invalidateBuffers()}}return i.zIndex!==f}},{key:"refresh",value:function(a){var i=this,r=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(w){return i.addNode(w)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(w){return i.addEdge(w)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var g,p,y=""+u[d],v=(g=this.internals.nodeDataCache[y])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[y])!==null&&p!==void 0&&p.labelAttachment||v)&&this.internals.attachmentManager.invalidateNode(y),r){var m=this.nodeProgramIndex[y];if(m===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,m)}}r&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var x=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],b=0,_=x.length;b<_;b++){var S=""+x[b];if(this.updateEdge(S),r){var k=this.edgeProgramIndex[S];if(k===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,k)}}r&&x.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!r&&this.pendingProcess!=="full"&&(this.pendingProcess=x.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh($($({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,i){var r=this.camera.getState(),o=r.ratio,s=r.angle,l=r.x,c=r.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(i=Math.min(i,f)),typeof d=="number"&&(i=Math.max(i,d));var g=i/o,p={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(a),v=this.viewportToFramedGraph(p);return{angle:s,x:(y.x-v.x)*(1-g)+l,y:(y.y-v.y)*(1-g)+c,ratio:i}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),i=this.viewportToFramedGraph({x:this.width,y:0}),r=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:i.x,y2:i.y,height:i.y-r.y}}},{key:"framedGraphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?Pt(i.cameraState||this.camera.getState(),i.viewportDimensions||this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding()):this.matrix),s=sn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?Pt(i.cameraState||this.camera.getState(),i.viewportDimensions||this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding(),!0):this.invMatrix),s=sn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,i))}},{key:"graphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(a),i)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},i={x:1,y:1},r=Math.sqrt(Math.pow(a.x-i.x,2)+Math.pow(a.y-i.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(i),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/r}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,i=Object.keys(a);if(!i.length)return{x:[0,1],y:[0,1]};for(var r=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=i.length;c<u;c++){var d=a[i[c]],f=d.x,g=d.y;f<r&&(r=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[r,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,i,r,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(i=this.internals.edgeLabelBackgroundProgram)===null||i===void 0||i.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(r=this.internals.attachmentProgram)===null||r===void 0||r.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(p){c.e(p)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(i)*(this.getSetting("itemSizesReference")==="positions"?i*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Fi),cd=Xy;var cS=He(Ot());function ud(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function fd(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=ud(t,0),r=ud(a,0),o=`
`.concat($n,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}function dd(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function gd(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=dd(t,0),r=dd(a,0),o=`
`.concat($n,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:.5}}function hd(e,n){return typeof e=="number"?e:(ie(e)==="object"&&e!==null&&"attribute"in e,n)}function pd(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=hd(t,0),r=hd(a,0),o=`
`.concat($n,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}var Yy="pixels",Zy="butt";function Jy(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function Qy(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function md(e){var n,t,a,i,r,o,s,l=e??{},c=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},u=(t=l.gapColor)!==null&&t!==void 0?t:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(i=l.gapSize)!==null&&i!==void 0?i:{value:10,mode:"pixels"},dashOffset:(r=l.dashOffset)!==null&&r!==void 0?r:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:Zy,p=Jy(l.solidExtremities),y=Qy(l.solidMargin),v=ba(c,"dashColor"),m=[d.dashSize,d.gapSize,d.dashOffset].map(function(C){var P;return((P=C.mode)!==null&&P!==void 0?P:Yy)==="relative"?1:0}),x=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],b=Z(v.attributes),_=v.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var k=ba(u,"gapColor");S=k.glsl,b.push.apply(b,Z(k.attributes)),_=_||k.needsNodeColors}var w=!("value"in d.dashSize),E=!("value"in d.gapSize),T=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(C){if("value"in d[C])x.push({name:"u_".concat(C),type:"float",value:d[C].value});else{var P;b.push({name:"a_".concat(C),size:1,type:WebGL2RenderingContext.FLOAT,source:d[C].attribute}),x.push({name:"u_".concat(C),type:"float",value:(P=d[C].default)!==null&&P!==void 0?P:0})}});var A=function(P,R){return R?"(v_".concat(P," > 0.0 ? v_").concat(P," : u_").concat(P,")"):"u_".concat(P)},L=`
// Dashed pattern layer with antialiased boundaries
// Uniforms:
//   u_dashSize: size of each dash (or default when using attribute)
//   u_gapSize: size of gaps between dashes (or default when using attribute)
//   u_dashOffset: offset to shift the pattern (or default when using attribute)
//   u_sizeMode: vec3 indicating if values are thickness-relative (x=dash, y=gap, z=offset)
//   u_align: pattern alignment (0=start, 0.5=center, 1=end)
//   u_solidExtremities: vec2(tail, head) - 1.0 means solid, 0.0 means dashed
//   u_solidMargin: vec2(tail, head) - extra solid margin in pixels
`.concat(w?"// Varying: v_dashSize for per-edge dash size":"",`
`).concat(E?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(T?"// Varying: v_dashOffset for per-edge dash offset":"",`

vec4 layer_dashed(EdgeContext ctx) {
  // Dash color (straight alpha, matching v_color and blendOver)
  vec4 dashColor = `).concat(v.glsl,`;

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
  float dashSizeValue = `).concat(A("dashSize",w),`;
  float gapSizeValue = `).concat(A("gapSize",E),`;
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
`);return{name:"dashed",glsl:L,uniforms:x,attributes:b,needsNodeColors:_}}function vd(e){var n=e??{},t=n.segments,a=t===void 0?16:t,i=`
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
`;return{name:"curved",segments:a,glsl:i,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function ur(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;

`).concat(jo("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function as(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(jo("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function yd(e){var n=e??{},t=n.lengthRatio,a=t===void 0?5:t,i=n.widthRatio,r=i===void 0?4:i,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:r,margin:s,uniforms:[],attributes:[]}}var fS=He(dn());var mS=He(Ot());function dr(e,n){return{type:"number",default:e,variable:n?.variable}}function bd(e,n){return{type:"color",default:e,variable:n?.variable}}function hr(e,n){return{type:"string",default:e,variable:n?.variable}}function xd(e,n){return{type:"boolean",default:e,variable:n?.variable}}function fr(e,n){return{type:{enum:e},default:n,variable:!1}}function Sd(e,n){return{type:"array",items:e,minItems:n?.minItems}}function is(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function eb(e){if(Array.isArray(e))return is(e)}function tb(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function nb(e,n){if(e){if(typeof e=="string")return is(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?is(e,n):void 0}}function ab(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Xn(e){return eb(e)||tb(e)||nb(e)||ab()}function pr(e){"@babel/helpers - typeof";return pr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},pr(e)}function rs(e){return pr(e)==="object"&&e!==null&&"attribute"in e}function Td(e){return typeof e=="string"}function gr(e){return pr(e)==="object"&&e!==null&&"attribute"in e}function ib(e){var n=e.filter(function(v){return v.fill}).length,t=le(n||1),a=e.flatMap(function(v,m){if(v.fill)return[];var x=v.size,b=v.mode,_=b==="pixels",S;return gr(x)?S="v_borderSize_".concat(m+1):S=le(typeof x=="number"?x:0),_?["  float borderSize_".concat(m+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),i=e.flatMap(function(v,m){return v.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),r=i||"0.0",o=e.flatMap(function(v,m){return v.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(v,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(v,m){var x=v.color;return rs(x)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),c=e.map(function(v,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),u=e.map(function(v,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),d=[].concat(Xn(e.flatMap(function(v,m){var x=v.color;return rs(x)?["vec4 v_borderColor_".concat(m+1)]:[]})),Xn(e.flatMap(function(v,m){var x=v.size;return gr(x)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(v,m){var x=v.color;return Td(x)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat(Xn(d),Xn(f)).join(", "),p=gr(e[0].size),y=`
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
`);return y}function _d(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,i=a.UNSIGNED_BYTE,r=a.FLOAT,o=t.flatMap(function(l,c){var u=l.color;return Td(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:va(u)}]:[]}),s=[].concat(Xn(t.flatMap(function(l,c){var u=l.color;return rs(u)?[{name:"borderColor_".concat(c+1),size:4,type:i,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),Xn(t.flatMap(function(l,c){var u=l.size;return gr(u)?[{name:"borderSize_".concat(c+1),size:1,type:r,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:ib(t)}}var SS={borders:Sd({size:dr(.1,{variable:!0}),color:bd("#000000",{variable:!0}),mode:fr(["relative","pixels"],"relative"),fill:xd(!1)})};var Cd=He(Ot());function rb(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function ob(e,n){if(e==null)return{};var t,a,i=rb(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}function sb(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Rd(e){var n=sb(e,"string");return typeof n=="symbol"?n:n+""}function Nt(e,n,t){return(n=Rd(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function kd(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function ze(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?kd(Object(t),!0).forEach(function(a){Nt(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):kd(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function os(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function lb(e){if(Array.isArray(e))return os(e)}function cb(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function ub(e,n){if(e){if(typeof e=="string")return os(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?os(e,n):void 0}}function db(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ds(e){return lb(e)||cb(e)||ub(e)||db()}function Ye(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}Ye=function(r,o,s,l){function c(u,d){Ye(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},Ye(e,n,t,a)}function xn(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Ye(x,"_invoke",(function(b,_,S){var k,w,E,T=0,A=S||[],L=!1,C={p:0,n:0,v:e,a:P,f:P.bind(e,4),d:function(R,M){return k=R,w=0,E=e,C.n=M,o}};function P(R,M){for(w=R,E=M,n=0;!L&&T&&!G&&n<A.length;n++){var G,z=A[n],N=C.p,F=z[2];R>3?(G=F===M)&&(E=z[(w=z[4])?5:(w=3,3)],z[4]=z[5]=e):z[0]<=N&&((G=R<2&&N<z[1])?(w=0,C.v=M,C.n=z[1]):N<F&&(G=R<3||z[0]>M||M>F)&&(z[4]=R,z[5]=M,C.n=F,w=0))}if(G||R>1)return o;throw L=!0,M}return function(R,M,G){if(T>1)throw TypeError("Generator is already running");for(L&&M===1&&P(M,G),w=M,E=G;(n=w<2?e:E)||!L;){k||(w?w<3?(w>1&&(C.n=-1),P(w,E)):C.n=E:C.v=E);try{if(T=2,k){if(w||(R="next"),n=k[R]){if(!(n=n.call(k,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,w<2&&(w=0)}else w===1&&(n=k.return)&&n.call(k),w<2&&(E=TypeError("The iterator does not provide a '"+R+"' method"),w=1);k=e}else if((n=(L=C.n<0)?E:b.call(_,C))!==o)break}catch(z){k=e,w=1,E=z}finally{T=1}}return{value:n,done:L}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Ye(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Ye(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Ye(d,"constructor",c),Ye(c,"constructor",l),l.displayName="GeneratorFunction",Ye(c,i,"GeneratorFunction"),Ye(d),Ye(d,i,"Generator"),Ye(d,a,function(){return this}),Ye(d,"toString",function(){return"[object Generator]"}),(xn=function(){return{w:r,m:f}})()}function vr(e){return vr=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},vr(e)}function Dd(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Dd=function(){return!!e})()}function hb(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function fb(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return hb(e)}function gb(e,n,t){return n=vr(n),fb(e,Dd()?Reflect.construct(n,t||[],vr(e).constructor):n.apply(e,t))}function ss(e,n){return ss=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},ss(e,n)}function pb(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&ss(e,n)}function Ld(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function Ed(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Rd(a.key),a)}}function Pd(e,n,t){return n&&Ed(e.prototype,n),t&&Ed(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function wd(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function hs(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){wd(r,a,i,o,s,"next",l)}function s(l){wd(r,a,i,o,s,"throw",l)}o(void 0)})}}var fs={size:{mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},mb=1;function ls(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(a,i){var r=new Image;r.addEventListener("load",function(){a(r)},{once:!0}),r.addEventListener("error",function(o){i(o.error)},{once:!0}),t&&r.setAttribute("crossOrigin",t),r.src=e})}function vb(e){return cs.apply(this,arguments)}function cs(){return cs=hs(xn().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,y=arguments;return xn().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:{},a=t.size,i=t.crossOrigin,i!=="use-credentials"){v.n=2;break}return v.n=1,fetch(n,{credentials:"include"});case 1:r=v.v,v.n=4;break;case 2:return v.n=3,fetch(n);case 3:r=v.v;case 4:return v.n=5,r.text();case 5:if(o=v.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){v.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=ls(g),p.finally(function(){return URL.revokeObjectURL(g)}),v.a(2,p)}},e)})),cs.apply(this,arguments)}function yb(e){return us.apply(this,arguments)}function us(){return us=hs(xn().m(function e(n){var t,a,i,r,o,s,l=arguments;return xn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?l[1]:{},i=a.size,r=a.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&i)){c.n=6;break}return c.p=1,c.n=2,vb(n,{size:i,crossOrigin:r});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,ls(n,{crossOrigin:r});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,ls(n,{crossOrigin:r});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),us.apply(this,arguments)}function bb(e,n,t){var a=t.objectFit,i=t.size,r=t.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=i.mode==="auto"?o:i.mode==="force"?i.value:Math.min(i.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(r){var u=n.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function xb(e,n,t){for(var a=n.canvas,i=a.width,r=a.height,o=[],s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=0,g=e.length;f<g;f++){var p=e[f],y=p.key,v=p.image,m=p.sourceSize,x=p.sourceX,b=p.sourceY,_=p.destinationSize,S=_+mb;l+S>r||s+S>i&&l+S+c>r||(s+S>i&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:y,image:v,sourceX:x,sourceY:b,sourceSize:m,destinationX:s,destinationY:l,destinationSize:_}),d[y]={x:s,y:l,size:_},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var k=u,w=l+c,E=0,T=o.length;E<T;E++){var A=o[E],L=A.image,C=A.sourceSize,P=A.sourceX,R=A.sourceY,M=A.destinationSize,G=A.destinationX,z=A.destinationY,N=M/C,F=Math.max(P,0),W=Math.max(R,0),K=Math.min(P+C,L.width)-F,V=Math.min(R+C,L.height)-W;n.drawImage(L,F,W,K,V,G+(F-P)*N,z+(W-R)*N,K*N,V*N)}return{atlas:d,texture:n.getImageData(0,0,k,w),cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u}}}function Sb(e,n,t){var a=e.atlas,i=e.textures,r=e.cursor,o={atlas:ze({},a),textures:ds(i.slice(0,-1)),cursor:ze({},r)},s=[];for(var l in n){var c,u=n[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(ze({key:l},u))}}for(var f=function(){var p=xb(s,t,o.cursor),y=p.atlas,v=p.texture,m=p.cursor;o.cursor=m;var x=[];s.forEach(function(b){y[b.key]?o.atlas[b.key]=ze(ze({},y[b.key]),{},{textureIndex:o.textures.length}):x.push(b)}),o.textures.push(v),s=x,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var Tb=(function(){function e(){Ld(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}return Pd(e,[{key:"getCorrectionOffset",value:function(t,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(t,0,0,a,a);for(var i=this.context.getImageData(0,0,a,a).data,r=new Uint8ClampedArray(i.length/4),o=0;o<i.length;o++)r[o]=i[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=r[u*a+d];c+=f,s+=f*d,l+=f*u}var g=s/c,p=l/c;return{x:g-a/2,y:p-a/2}}}])})(),mr=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Ld(this,n),t=gb(this,n),Nt(t,"canvas",document.createElement("canvas")),Nt(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),Nt(t,"corrector",new Tb),Nt(t,"imageStates",{}),Nt(t,"textures",[t.ctx.getImageData(0,0,1,1)]),Nt(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),Nt(t,"atlas",{}),t.options=ze(ze({},fs),a),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return pb(n,e),Pd(n,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=Sb({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),i=a.atlas,r=a.textures,o=a.cursor;this.atlas=i,this.textures=r,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:i,textures:r})}},{key:"registerImage",value:(function(){var t=hs(xn().m(function i(r){var o,s;return xn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[r]){l.n=1;break}return l.a(2);case 1:return this.imageStates[r]={status:"loading"},l.p=2,o=this.options.size,l.n=3,yb(r,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[r]=ze({status:"ready",image:s},bb(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[r]={status:"error"};case 5:return l.a(2)}},i,this,[[2,4]])}));function a(i){return t.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(i){return i.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(Cd.EventEmitter);Nt(mr,"NEW_TEXTURE_EVENT","newTexture");var ES={name:hr("image"),drawingMode:fr(["image","color"],"image"),padding:dr(0),colorAttribute:hr("color"),imageAttribute:hr("image")},_b={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},wS=ze(ze({},fs),{},{drawingMode:"image",shapeFactory:Bt,backgroundLayerFactory:ya,padding:0,colorAttribute:"color",imageAttribute:"image"}),kb=["textureManager","textureManagerOptions"];function Eb(e){var n=6,t=6;if(e==="image")return n;for(var a=0,i=0;i<e.length;i++)a=(a<<5)-a+e.charCodeAt(i);var r=1+Math.abs(a)%3;return n+r*t}function wb(e,n){var t=e.name,a=e.drawingMode,i=e.padding,r=le(1+2*i),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),c="v_texture_".concat(t),u="v_textureIndex_".concat(t),d="v_color_".concat(t),f=ds(new Array(o)).map(function(v,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(c,".xy + coordinateInTexture * ").concat(c,`.zw), -1.0);
      noTextureFound = true;
    }`),p=a==="color"?"vec4 ".concat(c,", float ").concat(u,", vec4 ").concat(d):"vec4 ".concat(c,", float ").concat(u),y=`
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
`);return y}function Ad(e,n){var t=e.name,a=e.drawingMode,i=e.colorAttribute,r=WebGL2RenderingContext,o=r.FLOAT,s=r.UNSIGNED_BYTE,l=Math.max(1,n),c=[],u=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:i}),{name:t,uniforms:c,attributes:u,glsl:wb(e,l)}}function Id(e){var n=ze(ze({},_b),e||{}),t=n.textureManager,a=n.textureManagerOptions,i=ob(n,kb),r=i,o=1,s=Ad(r,o),l=t??new mr(ze(ze({},fs),a));return ze(ze({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,g=u.requestRefresh,p=[],y=[],v={},m=Eb(r.name),x=function(){for(;p.length<y.length;){var S=d.createTexture();S&&p.push(S)}for(var k=0;k<y.length;k++)d.activeTexture(d.TEXTURE0+m+k),d.bindTexture(d.TEXTURE_2D,p[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,y[k]),d.generateMipmap(d.TEXTURE_2D)},b=function(S){var k=S.atlas,w=S.textures,E=w.length!==y.length;v=k,y=w,E&&(o=w.length||1,f()),x(),g()};return{init:function(){l.on(mr.NEW_TEXTURE_EVENT,b),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),v=l.getAtlas(),y=l.getTextures(),x()},beforeRender:function(){for(var S=0;S<y.length;S++)d.activeTexture(d.TEXTURE0+m+S),d.bindTexture(d.TEXTURE_2D,p[S]);var k=u.getUniformLocation("u_atlas_".concat(r.name));k&&d.uniform1iv(k,ds(new Array(y.length||1)).map(function(w,E){return m+E}))},regenerate:function(){return Ad(r,o)},getAttributeData:function(S,k){var w=S[r.imageAttribute];if(k==="__texture__"){var E=w?v[w]:void 0;if(E&&typeof E.textureIndex=="number"){var T=y[E.textureIndex],A=T.width,L=T.height;return[E.x/A,E.y/L,E.size/A,E.size/L]}return[0,0,0,0]}if(k==="__textureIndex__"){var C;typeof w=="string"&&!v[w]&&l.registerImage(w);var P=w?v[w]:void 0;return(C=P?.textureIndex)!==null&&C!==void 0?C:0}return null},kill:function(){l.off(mr.NEW_TEXTURE_EVENT,b);for(var S=0,k=p;S<k.length;S++){var w=k[S];d.deleteTexture(w)}p=[]}}}})}var Ab=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],Fd=["ne","nw","se","sw"],Md=["alert","count","lock","text","icon"],Cb={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},Rb={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},Db=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,zd=/^[a-z0-9][a-z0-9_-]{0,40}$/,Gd=/^[a-z0-9][a-z0-9:_-]{0,80}$/,Lb=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,Pb=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,_e=e=>e&&typeof e=="object"&&!Array.isArray(e),Ib=/^(?:\/|\.\/|data:image\/)/i,Fa=e=>typeof e=="string"&&Ib.test(e)&&!/[\u0000-\u001f]/.test(e),Mb=e=>e?.startsWith("custom:")&&zd.test(e.slice(7))?`custom/${e.slice(7)}`:Gd.test(e||"")?e.replace(/:/g,"-"):null;function yr(e,n){if(!Gd.test(e||"")||!Db.test(n||""))return null;let t=Mb(e);if(!t)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${a}`}function br(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Fa(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Fa(e)?{asset:e}:null;let t=e.lastIndexOf("/"),a=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:a}:{set:n,name:a}}function Nb(e,n,t){if(!zd.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!_e(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof n.package=="string"?n.package.trim():null;if(a&&!Lb.test(a))return t.push(`symbols.iconSets.${e}: bad package name`),null;let i=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return i&&!Pb.test(i)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,custom:!a,package:a,dir:i,suffix:typeof n.suffix=="string"?n.suffix:""}}function Od(e,n,t){if(!_e(e)||e.enabled===!1)return null;let a={...Cb};for(let[c,u]of Object.entries(_e(e.iconSets)?e.iconSets:{})){let d=Nb(c,u,n);d&&(a[d.custom?`custom:${c}`:c]=d)}let i=typeof e.iconSet=="string"?e.iconSet:"lucide";a[i]||n.push(`symbols.iconSet ${i} is not a known or licensed set; using lucide`);let r=_e(e.status)?e.status:{},o={...Rb};for(let[c,u]of Object.entries(_e(r.colors)?r.colors:{})){let d=t(u);d?o[c]=d:n.push(`symbols.status.colors.${c}: invalid colour`)}let s=_e(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:_e(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,defaultSet:a[i]?i:"lucide",statusColors:o,statusProperty:typeof r.property=="string"?r.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:_e(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:_e(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:_e(e.legend)?e.legend:{}}}function Bd(e,n,t){switch(e){case"frame":if(Ab.includes(n)||_e(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||Fa(n)||_e(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!_e(n)){t("corners must be an object");return}let a={};for(let[i,r]of Object.entries(n)){if(!Fd.includes(i)){t(`unknown corner ${i}`);continue}if(r===null){a[i]=null;continue}if(!_e(r)||!Md.includes(r.kind)){t(`corner ${i}: kind must be one of ${Md.join(", ")}`);continue}a[i]=r}return a}}return n}var it=(e,n)=>n==="id"?e.id:e.properties?.[n],Nd=(e,n)=>(e||"{}").replace("{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function za(e,n,t,a){let i=typeof n.status=="string"?n.status:_e(n.status)?it(e,n.status.property):t.statusProperty?it(e,t.statusProperty):null,r=i!=null&&t.statusColors[i]||a,o=n.glyph;if(_e(o)){let g=it(e,o.property);o=_e(o.map)?o.map[String(g)]??o.default??null:g??null}let s=br(o??n.icon??null,t.defaultSet),l=s&&(s.asset?Fa(s.asset):t.sets[s.set]&&yr(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=n.image;_e(c)&&(c=it(e,c.property)),c=Fa(c)?c:null;let u=[];for(let g of Fd){let p=n.corners?.[g];if(!p)continue;let y=null;if(p.kind==="count"){let m=Number(p.property?it(e,p.property):p.value);if(!Number.isFinite(m))continue;y=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?it(e,p.property):p.text;if(m==null||m==="")continue;y=String(m).slice(0,4)}if(p.when&&!(it(e,p.when.property)===p.when.value||String(it(e,p.when.property))===String(p.when.value)))continue;let v=p.kind==="icon"?br(p.icon,t.defaultSet):null;u.push({corner:g,kind:p.kind,text:y,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:v&&t.sets[v.set]&&yr(v.set,v.name)?`${v.set}/${v.name}`:null})}let d=n.sidc;_e(d)?d=it(e,d.property):d==null&&t.milsymbol&&(d=it(e,t.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"composed",frame:n.frame||"circle",fill:r,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:c,imageFit:n.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:Wd(f)}}function Wd(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${Fb(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function Fb(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function Ud(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function $d(e,n,t,a){if(!t||a===0)return n;let i=[n],r=t.fields.uid;if(r&&a>=1){let s=it(e,r.property);s!=null&&s!==""&&String(s)!==n&&i.push(`[${Nd(r.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&a>=2){let s=it(e,o.property);s!=null&&s!==""&&i.push(Nd(o.format,s))}return i.join("  ")}function Hd(e,n,t,a){let i=za(e,n,t,a);if(i.kind!=="composed")return i;let r={...i,fill:a,dash:!1};return{...r,key:Wd({...r,corners:[]})}}var jd=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),a=[t>>16,t>>8&255,t&255].map(i=>(i/=255,i<=.03928?i/12.92:((i+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},Yn=new Map,gs=new Map;function ps(e){if(gs.has(e))return gs.get(e);let n=new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e});return gs.set(e,n),n}function Vd(e,n,t){let a=`${e}|${n}`;if(Yn.has(a))return Yn.get(a);let i=br(e,t);if(i?.asset){let s=ps(i.asset);return Yn.set(a,s),s}let r=i&&yr(i.set,i.name);if(!r)return Yn.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(r)){let s=ps(r);return Yn.set(a,s),s}let o=fetch(r).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return Yn.set(a,o),o}function xr(e,n,t=-Math.PI/2){let a=new Path2D;for(let i=0;i<e;i++){let r=t+i*2*Math.PI/e;i?a.lineTo(n*Math.cos(r),n*Math.sin(r)):a.moveTo(n*Math.cos(r),n*Math.sin(r))}return a.closePath(),a}function zb(e,n){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),a}let t=new Path2D;switch(e){case"square":{let a=n*.86;return t.rect(-a,-a,2*a,2*a),t}case"rectangle":return t.rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return xr(4,n*1.12);case"hexagon":return xr(6,n,0);case"octagon":return xr(8,n,Math.PI/8);case"triangle":return xr(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let a=n*.48,i=n*.55,r=Math.SQRT1_2,o=a*r+Math.sqrt(i*i-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=x=>[o*Math.cos(x),o*Math.sin(x)],[f,g]=d(l-Math.PI/4),[p,y]=d(l+Math.PI/4),v=Math.atan2(g-u,f-c),m=Math.atan2(y-u,p-c);s===0&&t.moveTo(f,g),t.arc(c,u,i,v,m<v?m+2*Math.PI:m,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var Gb={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},Sr=class{constructor({size:n=96,defaultSet:t="lucide",onReady:a=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let a={ready:!1};return this.cache.set(n.key,a),this.compose(n).then(i=>{Object.assign(a,i,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(i=>{console.warn("symbol",n.key,i)}),null}async compose(n){let t=this.size,a=document.createElement("canvas");a.width=a.height=t;let i=a.getContext("2d");n.kind==="milsymbol"?await this.drawMil(i,n.sidc,t):await this.drawComposed(i,n,t);let r=document.createElement("canvas");r.width=r.height=t;let o=r.getContext("2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(r),dataUrl:a.toDataURL("image/png")}}async drawComposed(n,t,a){let i=a*.34,r=Math.max(2,a*.045);n.save(),n.translate(a/2,a/2);let o=zb(t.frame,i);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await ps(t.image);if(s){n.save(),n.clip(o);let l=2*i,c=s.width||l,u=s.height||l,d=t.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,g=u*d;n.drawImage(s,-f/2,-g/2,f,g),n.restore()}}if(n.lineWidth=r,n.strokeStyle=t.dash?"#FFFFFF":jd(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([a*.075,a*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(jd(t.fill)>.45?"#111827":"#FFFFFF"),l=await Vd(t.glyph,s,this.defaultSet);if(l){let c=i*1.05;n.drawImage(l,-c/2,-c/2,c,c)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,a)}async drawBadge(n,t,a){let[i,r]=Gb[t.corner],o=a*.15,s=a/2+i*a*.34,l=a/2+r*a*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,a*.025),n.strokeStyle="#FFFFFF",n.stroke();let c=t.kind==="alert"?"!":t.text;c&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(c,s,l+o*.06));let u=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(u){let d=await Vd(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;n.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,a){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let i=await this.ms,o=new i.Symbol(t,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);n.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var Ob=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Hd:za,ms=1,qd=["circle","square","diamond","triangle","hexagon"],Bb=new Set(["circle","square","diamond","triangle"]),Kd=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Xd=new Set(["color","width","dash","arrow","curvature","opacity","label"]),Wb=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Ub=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),$b={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},Hb={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Ga={version:1,theme:"dark",nodeDefaults:{shape:"circle",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},jb=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Vb=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,qb=e=>typeof e=="string"&&(jb.test(e)||Vb.test(e)),Oa=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function Kb(e,n){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%n}function Yd(e,{theme:n}={}){let t=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(x){t.push(`style config is not valid JSON: ${x.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(t.push("style config must be an object"),a={}),a.version!==ms&&t.push(`style config version ${a.version} is not ${ms}; reading it as v${ms}`);let i=n||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&t.push(`unknown theme ${a.theme}`),"dark")),r=Hb[i],o=$b[i],s={...Ga.nodeDefaults,...ft(a.nodeDefaults)?a.nodeDefaults:{}},l={...Ga.linkDefaults,...ft(a.linkDefaults)?a.linkDefaults:{}};s.label={...Ga.nodeDefaults.label,...ft(s.label)?s.label:{}};let c=Ba(a.background,i,t,"background")||r.background;qd.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(ft(a.typeOrder)?a.typeOrder:{})),d=x=>(u.has(x)||u.set(x,u.size<o.length?u.size:Kb(x,o.length)),o[u.get(x)%o.length]),f=[];for(let[x,b]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!ft(b)||!ft(b.apply)){t.push(`rule ${b?.id??x}: needs when/apply`);continue}let _=vs(b.when??{},t,b.id??x);if(!_)continue;let S=b.when?.kind||(b.when?.fromType||b.when?.toType?"link":null),k=S==="link"?Xd:S==="node"?Kd:new Set([...Kd,...Xd]),w={};for(let[E,T]of Object.entries(b.apply)){if(!k.has(E)){t.push(`rule ${b.id??x}: unknown channel ${E}`);continue}if(E==="color"||E==="borderColor"){let A=Ba(T,i,t,`rule ${b.id??x} ${E}`);A&&(w[E]=A);continue}if(E==="shape"&&!qd.includes(T)){t.push(`rule ${b.id??x}: unknown shape ${T}`);continue}if((E==="size"||E==="width")&&ft(T)){let A=Xb(T,t,b.id??x);A&&(w[E]=A);continue}if((E==="size"||E==="width"||E==="opacity"||E==="borderWidth")&&typeof T!="number"){t.push(`rule ${b.id??x}: ${E} must be a number or scale`);continue}if(E==="dash"&&!["solid","dashed","dotted"].includes(T)){t.push(`rule ${b.id??x}: unknown dash ${T}`);continue}if(Wb.has(E)){let A=Bd(E,T,L=>t.push(`rule ${b.id??x}: ${L}`));A!==void 0&&(w[E]=A);continue}w[E]=T}f.push({id:b.id??`rule-${x}`,kind:S,when:_,apply:w,raw:b})}let g=(x,b)=>{for(let _ of f)if(!(_.kind&&_.kind!==x.kind)&&_.when(x)){for(let[S,k]of Object.entries(_.apply))b[S]=typeof k=="function"?k(x,b[S]):S==="corners"?{...b.corners||{},...k}:k;b._rules.push(_.id)}return b},p=Od(a.symbols,t,x=>Ba(x,i,null));function y(x){let b={color:Ba(s.color,i,null)||d(x.type),size:Oa(s.size,6),shape:s.shape,opacity:Oa(s.opacity,1),borderColor:s.borderColor,borderWidth:Oa(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(x,b),b.renderShape=Bb.has(b.shape)?b.shape:"circle",x.properties?.stub===!0&&(b.opacity=Math.min(b.opacity,.5)),p&&(b.symbol=Ob(x,b,p,b.color)),b}function v(x){let b={color:Ba(l.color,i,null)||r.link,width:Oa(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Oa(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(x,b)}function m(x){return[...x.entries()].filter(([,b])=>b>0).sort((b,_)=>_[1]-b[1]||b[0].localeCompare(_[0])).map(([b,_])=>{let S=y({kind:"node",type:b,properties:{}});return{type:b,count:_,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:i,symbols:p,colors:{...r,background:c},nodeStyle:y,linkStyle:v,legend:m,warnings:t,typeColor:d,settings:{...Ga.lod,...ft(a.lod)?a.lod:{},highlight:{...Ga.highlight,...ft(a.highlight)?a.highlight:{}}}}}var ft=e=>e&&typeof e=="object"&&!Array.isArray(e);function Ba(e,n,t,a){return e==null?null:(ft(e)&&(e=e[n]??e.dark??e.light),qb(e)?e:(t?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function Xb(e,n,t){let{property:a,scale:i="linear",domain:r=[0,100],range:o=[4,20]}=e;if(typeof a!="string"||!Array.isArray(r)||!Array.isArray(o)||r.length!==2||o.length!==2||!["linear","log"].includes(i))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=r.map(Number),[c,u]=o.map(Number),d=i==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=d(s),g=d(l);return(p,y)=>{let v=Number(p.properties?.[a]);if(!Number.isFinite(v)||i==="log"&&v<=0)return y;let m=g===f?0:Math.max(0,Math.min(1,(d(v)-f)/(g-f)));return c+m*(u-c)}}function vs(e,n,t){if(!ft(e))return n.push(`rule ${t}: when must be an object`),null;let a=[];for(let[i,r]of Object.entries(e))switch(i){case"kind":a.push(o=>o.kind===r);break;case"type":a.push(Array.isArray(r)?o=>r.includes(o.type):o=>o.type===r);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(r)?r.includes(s.sourceId):s.sourceId===r));break;case"and":case"or":{if(!Array.isArray(r))return n.push(`rule ${t}: ${i} needs a list`),null;let o=r.map(s=>vs(s,n,t));if(o.some(s=>!s))return null;a.push(i==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=vs(r,n,t);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!Ub.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[r];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${i} (rule ignored)`),null}return i=>a.every(r=>r(i))}var Tr=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:a=()=>{},onItemChanged:i=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:a,onItemChanged:i},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of n.items)a.kind==="node"&&this.#t(a,t.get(a.id));for(let a of n.items)a.kind==="link"&&this.#e(a);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let a of n.upserts||[])a.kind==="node"&&this.#t(a);for(let a of n.upserts||[])a.kind==="link"&&this.#e(a);for(let a of n.removes||[])this.#n(a);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let a=this.graph,i=a.hasNode(n.id);if(this.items.set(n.id,n),i)a.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let r=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);a.addNode(n.id,{item:n,type:n.type,x:r?.x??NaN,y:r?.y??NaN,placed:!!r}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[a,i]=t.extremities(n.id);if(a===n.fromId&&i===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,type:n.type}),this.hooks.onItemChanged(n,!0);else for(let a of[n.fromId,n.toId])t.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(n.id))}#n(n){let t=this.graph,a=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let i of t.edges(n)){let r=this.items.get(i);if(t.dropEdge(i),r){let o=r.fromId===n?r.toId:r.fromId;for(let s of[n,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(i)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(a?.kind==="link")for(let i of[a.fromId,a.toId])this.pendingLinks.get(i)?.delete(n)}};function ys(e,n){let t=new Set([n]),a=new Set;return e.hasNode(n)?(e.forEachEdge(n,(i,r,o,s)=>{a.add(i),t.add(o===n?s:o)}),{nodes:t,links:a}):{nodes:t,links:a}}var A0=He(Ts(),1),C0=He(Ih(),1),Mh=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community"];var Cs={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},XS=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function $a(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Zn(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let a=e.properties?.[t];if(a!=null&&a!=="")return String(a)}return e.id}var Jn=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,Rs=e=>Number.isFinite(e)&&e>=-90&&e<=90,Ds=e=>Number.isFinite(e)&&e>=-180&&e<=180,R0=["lat","latitude","y_lat"],D0=["lon","lng","long","longitude","x_lon"];function Nh(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,a=-1/0,i=-1/0,r=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=Jn(o[0]),l=Jn(o[1]);Ds(s)&&Rs(l)&&(n=Math.min(n,s),a=Math.max(a,s),t=Math.min(t,l),i=Math.max(i,l));return}o.forEach(r)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=Nh(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),a=Math.max(a,s[2]),i=Math.max(i,s[3]))}else r(e.coordinates);return n===1/0?null:[n,t,a,i]}function Ls(e){let n=e?.properties||{},t=NaN,a=NaN;for(let o of R0)if(n[o]!=null){t=Jn(n[o]);break}for(let o of D0)if(n[o]!=null){a=Jn(n[o]);break}if(Rs(t)&&Ds(a))return{lat:t,lon:a};let i=n.geometry??e?.geometry;if(typeof i=="string")try{i=JSON.parse(i)}catch{i=null}if(i&&i.type==="Point"&&Array.isArray(i.coordinates)){let o=Jn(i.coordinates[0]),s=Jn(i.coordinates[1]);return Rs(s)&&Ds(o)?{lat:s,lon:o}:null}let r=Nh(i);return r?{lat:(r[1]+r[3])/2,lon:(r[0]+r[2])/2,geometry:i}:null}function Ps(e){let n=String(e??"").replace(/\s+/g," ").trim();return n?`Approximate location: ${n}`:""}var iT=5*1024*1024;var zh="External layers are disabled in settings",L0="UNTRUSTED external data",Zt=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CISA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],fT=new Map(Zt.map(e=>[e.id,e]));function P0(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function I0(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function M0(e){if(typeof e!="string"||!e.trim())return null;try{let n=new URL(e.trim());return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function Is(){return Object.fromEntries(Zt.map(e=>[e.id,!1]))}function Rr(e,n){return n==null?(e||[]).slice():(e||[]).filter(t=>{let a=t?.time?Date.parse(t.time):NaN;return Number.isFinite(a)?a<=n:!0})}function Fh(e){let n=Math.max(0,Math.round(e/1e3));if(n<60)return`${n} s`;let t=Math.round(n/60);return t<60?`${t} min`:`${Math.round(t/60)} h`}function Gh({on:e=!1,enabled:n=!0,fetchedAt:t=null,ttlMs:a=0,stale:i=!1,error:r=null,now:o=Date.now()}={}){if(n===!1)return"disabled";if(!e)return"off";let s=typeof t=="number"?t:t?Date.parse(t):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return i||r||l>2*a?`stale ${Fh(l)}`:`fresh ${Fh(l)}`}function N0(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:M0(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?Ps(e.matchedPlace):"",label:L0,actions:[],trust:"UNTRUSTED",origin:"external"}}function Oh(e,n){return{card:N0(e),selection:n,actions:[]}}function Bh(e,{toggled:n={},timeCut:t=null}={}){let a=[];for(let i of Zt){if(!(i.geometry==="none"||i.placeMatch===!0)||!n[i.id])continue;let o=Rr(e?.[i.id]?.items||[],t).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=Ps(s.matchedPlace)),l});a.push({id:i.id,label:i.label,items:o})}return{sections:a,readOnly:!0,actions:[]}}function F0(e={}){return P0()||I0()?Zt.map(n=>n.id):Zt.filter(n=>e?.[n.id]===!0).map(n=>n.id)}async function Wh({fetchImpl:e,toggled:n}={}){let t=F0(n);if(!t.length)return{fetched:!1,ids:t};let a=e||globalThis.fetch;for(let i of t)try{typeof a=="function"&&await a(`/api/explore/osint/${i}`,{method:"GET"})}catch{}return{fetched:!0,ids:t}}var z0={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var G0="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Ms(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var Jt=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...Zt.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Ns=new Map(Jt.map(e=>[e.id,e]));function O0(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function B0(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function W0(e){return[e.label,...e.keywords||[],e.source||"",z0[e.group]||""].join(" ").toLowerCase()}function U0(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function Hh(e){return{title:U0(e),search:W0(e),external:e.origin==="external",controlType:B0(e)}}function Fs(e,n){if(e?.origin==="external"&&e.kind==="toggle")return n?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function jh(e,n,t={}){return Jt.filter(a=>a.group===e&&O0(a,t)&&Fs(a,n)).length}function Vh(e,n={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?n.live?"live":null:e.origin!=="external"?null:Gh({on:n.on===!0,enabled:n.enabled!==!1,fetchedAt:n.fetchedAt??null,ttlMs:n.ttlMs??e.refreshMs??0,stale:!!n.stale,error:n.error||null,now:n.now??Date.now()})}function zs({entry:e,on:n,count:t,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:a?`${t} truncated`:String(t)}function qh(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function $0(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:Is()}}function Dr(e,n){e.push(`map.layers: unknown layer ${n}`)}function Uh(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let a=[];for(let i of t){if(typeof i!="string"){Dr(n,String(i));continue}let r=i.trim();if(!r)continue;let o=r.indexOf("="),s=(o===-1?r:r.slice(0,o)).trim(),l=o===-1?null:r.slice(o+1).trim(),c=Ns.get(s);if(!c||c.kind==="note"||c.kind==="action"){Dr(n,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){Dr(n,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):Dr(n,s)}return a}function $h(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=Is(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let a=t.indexOf("="),i=a===-1?t:t.slice(0,a),r=a===-1?null:t.slice(a+1);i==="sg.points"?e.points=!0:i==="sg.links"?e.links=!0:i==="sg.cluster"?e.cluster=!0:i==="sg.heat"?e.heat=!0:i==="ref.ports"?e.ports=!0:i==="sg.grid"&&r?e.grid={...e.grid,kind:r}:i==="ref.basemap"&&r?e.basemap=r:Object.prototype.hasOwnProperty.call(e.osint,i)&&(e.osint[i]=!0)}return e}function Kh(e){let n=[];e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports");for(let t of Zt)e.osint?.[t.id]&&n.push(t.id);return n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function Xh(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:Kh(e).split(",").filter(Boolean)};return Ms()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function Gs(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function Os({saved:e=null,url:n={},webgl:t=!0,warnings:a=[]}={}){let i=$0(),r="flat";if(e&&typeof e=="object"){let o=Uh(e.layers,a);if(o&&$h(i,o),"points"in e&&(i.points=e.points!==!1),"links"in e&&(i.links=e.links!==!1),"cluster"in e&&(i.cluster=e.cluster===!0),"heat"in e&&(i.heat=e.heat===!0),"ports"in e&&(i.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:i.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:i.grid.resolution;i.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(i.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?r=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=i.grid.resolution,s=Uh(n.layers,a)||[];$h(i,s),i.grid={...i.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?r=n.proj:a.push(`proj ${n.proj} ignored`)),r==="globe"&&t===!1&&(r="flat",a.push("proj=globe ignored because WebGL is unavailable")),Ms()&&(r="flat"),i.projection=r,{...i,projection:r,warnings:a}}function Yh(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",Kh(n)),Ms()?t.searchParams.delete("proj"):t.searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function Zh({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:G0,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function Jh(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var H0=[];async function Qh({fetchImpl:e,toggled:n}={}){let t=await Wh({fetchImpl:e,toggled:n});if(t.fetched)for(let a of t.ids)H0.push(`/api/explore/osint/${a}`);return t}var Bs=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),j0="Article",Ws=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),V0="MENTIONS",vT=Object.freeze([...Bs,j0]),yT=Object.freeze([...Ws,V0]),Ha=10;var bT=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),xT=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var ST=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);var q0=/embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i,ja="__custom__";function qa(e){return!e||e.kind==="embed"?!0:q0.test(`${e.model||""}
${e.name||""}
${e.id||""}`)}function ce(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function ef(e){let n=e?.activeName||e?.defaults?.chat,t=e?.view?.groups||[];for(let a of t){let i=(a.models||[]).find(r=>r.name===n);if(i)return i}return(e?.models||[]).find(a=>a.name===n)||e?.view?.active||null}function tf(e,n){let t=n?.view?.groups||[],a=n?.activeName||n?.defaults?.chat||"",i=ce("option","Choose a model");i.value="",e.append(i);for(let r of t){let o=document.createElement("optgroup");o.label=r.label||r.id;for(let s of r.models||[]){if(qa(s))continue;let l=ce("option",s.label||s.name);l.value=s.name,s.name===a&&(l.selected=!0),o.append(l)}o.childNodes.length&&e.append(o)}}function nf(e){let n=e?.locality==="remote";return ce("span",n?"Remote":"Local",`model-pill ${n?"remote":"local"}`)}function af(e,n){let t=ce("label",null,"model-export"),a=document.createElement("input");return a.type="checkbox",a.checked=e?.exportOptIn===!0,a.setAttribute("aria-label","Allow sending cached article text to this remote model"),a.onchange=()=>n.onExport?.(a.checked===!0),t.append(a,document.createTextNode(" Allow sending cached article text to this remote model")),t}function Lr(e,n,t={}){e.replaceChildren();let a=ce("div",null,"model-strip");a.append(ce("span","Model","muted"));let i=document.createElement("select");i.setAttribute("aria-label","Model"),tf(i,n),i.onchange=()=>t.onSelect?.(i.value);let r=ef(n),o=ce("button","Settings");o.type="button",o.title="Model settings",o.onclick=()=>t.onOpen?.(),a.append(i,nf(r),o),e.append(a),r?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(af(n,t)))}function K0(e,n,t){let a=e.value;e.replaceChildren();let i=[];for(let r of n||[]){if(r.tier!==t)continue;let o=ce("option",r.label);o.value=r.id,e.append(o),i.push(r.id)}e.value=i.includes(a)?a:i[0]||""}function Va(e,n){e.hidden=n!==!0,e.disabled=n!==!0}function X0(e){return!e||e.tier==="local"||e.customURL||!(e.models||[]).length}function Y0(e,n){if(!e)return{text:"",className:"muted"};if(!e.keyRequired&&e.tier==="local")return{text:"No API key. This model stays on this computer.",className:"model-status ok"};let t=n||e.keyRef||"";return e.keyEnv&&t===`env:${e.keyEnv}`?e.keyConfigured?{text:"Key detected",className:"model-status ok"}:{text:`Missing env var ${e.keyEnv}. Set it in the environment or the secret store. The key is not saved in models.json.`,className:"model-status missing"}:{text:"Use env:VAR_NAME or secret:<id>. The key itself is not stored.",className:"muted"}}function Us(e,n,t={}){e.replaceChildren();let a=ef(n);e.append(ce("p","Choose your own LLM","muted"));let i=ce("div",null,"model-row");i.append(ce("span","Model"));let r=document.createElement("select");r.setAttribute("aria-label","Model"),tf(r,n),r.onchange=()=>t.onSelect?.(r.value);let o=ce("button","Settings");o.type="button",o.setAttribute("aria-expanded",n?.settingsOpen?"true":"false"),o.onclick=()=>t.onToggleSettings?.(),i.append(r,nf(a),o),e.append(i),a&&e.append(ce("p",a.label||a.name)),a?.locality==="remote"&&(e.append(ce("p","Remote \xB7 leaves this computer","model-remote-badge")),e.append(af(n,t)));let s=n?.ollamaLocal;s&&!s.reachable&&e.append(ce("p",s.error||"Ollama is offline. Nothing was downloaded.","muted")),s?.defaultMissing&&e.append(ce("p",`${s.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));let l=(s?.models||[]).filter(A=>!A.saved&&!qa(A));if(l.length){e.append(ce("p","Installed on this computer","model-group"));for(let A of l){let L=ce("div",null,"model-installed");L.append(ce("span",A.label||`Ollama / ${A.name}`));let C=ce("button","Use installed model");C.type="button",C.onclick=()=>t.onUseInstalled?.(A.name),L.append(document.createTextNode(" "),C),e.append(L)}}let c=ce("div",null,"model-settings");c.hidden=!n?.settingsOpen,c.append(ce("p","Backup models","model-group"));let u=document.createElement("select");u.setAttribute("aria-label","Backup models");let d=n?.backupPolicy||"ask-first";for(let A of n?.backupChoices||[{id:"ask-first",label:"Ask first"},{id:"local-only",label:"Local only"},{id:"off",label:"Off"}]){let L=ce("option",A.label);L.value=A.id,A.id===d&&(L.selected=!0),u.append(L)}u.onchange=()=>t.onBackup?.(u.value),c.append(u),c.append(ce("p","Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.","muted"));let f=Array.isArray(n?.backupModels)?n.backupModels:[],g=document.createElement("select");g.multiple=!0,g.size=4,g.setAttribute("aria-label","Backup model list");for(let A of n?.models||[]){if(qa(A)||A.kind&&A.kind!=="chat")continue;let L=ce("option",`${A.label||A.name} \xB7 ${A.locality==="remote"?"Remote":"Local"}`);L.value=A.name,L.selected=f.includes(A.name),g.append(L)}g.onchange=()=>t.onBackupModels?.([...g.selectedOptions].map(A=>A.value)),c.append(g),c.append(ce("p","Connect model","model-group"));let p=document.createElement("select");p.setAttribute("aria-label","Model tier");for(let[A,L]of[["local","Local (this computer)"],["open-source-hosted","Open-source hosted"],["paid","Paid cloud"]]){let C=ce("option",L);C.value=A,p.append(C)}let y=document.createElement("select");y.setAttribute("aria-label","Provider");let v=document.createElement("select");v.setAttribute("aria-label","Model choice");let m=document.createElement("input");m.type="text",m.placeholder="model id",m.setAttribute("aria-label","Model id");let x=document.createElement("input");x.type="text",x.placeholder="http://127.0.0.1:\u2026",x.setAttribute("aria-label","Base URL");let b=document.createElement("input");b.type="text",b.placeholder="env:VAR_NAME",b.setAttribute("aria-label","keyRef"),b.autocomplete="off";let _=ce("p","","muted"),S="",k=A=>{if(v.replaceChildren(),X0(A)){Va(v,!1),Va(m,!0),m.value="",m.placeholder=A?.id==="ollama"?"Ollama tag, such as qwen3:8b":"model id";return}for(let P of A.models){if(qa(P))continue;let R=ce("option",P.label||P.id);R.value=P.id,v.append(R)}let L=ce("option","Custom model id\u2026");L.value=ja,v.append(L);let C=A.models.find(P=>!qa(P));v.value=C?.id||ja,Va(v,!0),Va(m,v.value===ja),m.value=""},w=()=>{K0(y,n?.presets,p.value);let A=(n?.presets||[]).find(P=>P.id===y.value)||null,L=(A?.id||"")!==S;S=A?.id||"",x.hidden=!A?.customURL,A?.baseURL&&A.customURL&&(x.placeholder=A.baseURL),A?.keyRef&&!b.value&&(b.value=A.keyRef),L&&k(A);let C=Y0(A,b.value.trim());_.textContent=C.text,_.className=C.className};p.onchange=()=>{b.value="",w()},y.onchange=()=>{b.value="",w()},v.onchange=()=>{let A=v.value===ja;Va(m,A),A&&(m.value="",m.placeholder="model id")},b.oninput=()=>w(),w();let E=ce("button","Save connection");E.type="button",E.onclick=()=>{let A=(n?.presets||[]).find(P=>P.id===y.value),L=!v.disabled&&v.value===ja,C=v.disabled||v.hidden||L;t.onConnect?.({preset:y.value,model:C?m.value.trim():v.value,baseURL:A?.customURL?x.value.trim():void 0,keyRef:b.value.trim(),tier:p.value})},c.append(p,y,v,m,x,b,_,E);let T=ce("button","Test");T.type="button",T.onclick=()=>t.onTest?.(a?.name),c.append(document.createTextNode(" "),T),e.append(c)}function ue(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function Z0(e,n){return`${e}	${n}`}function Hs(e){return[...e].slice(0,Ha).map(n=>{let[t,a]=n.split("	");return{layerId:t,itemId:a}})}function rf(e,{sections:n,picked:t,onToggle:a,onOpen:i,onExtract:r,model:o}){e.replaceChildren();let s=ue("div",null,"osint-extract-bar"),l=t.size,c=ue("button",l?`Extract entities (${l})`:"Extract entities");if(c.type="button",c.id="osint-extract",c.disabled=l<1||l>Ha,c.onclick=()=>r(Hs(t)),s.append(c),o){let u=ue("div",null,"osint-model-slot");Lr(u,o.state,o.handlers),s.append(u)}l>Ha&&s.append(ue("span",`Select at most ${Ha}`,"muted")),e.append(s);for(let u of n){e.append(ue("p",u.label));let d=document.createElement("ul"),f=u.items.slice(0,200);for(let g of f){let p=document.createElement("li"),y=Z0(u.id,g.itemId),v=document.createElement("input");v.type="checkbox",v.checked=t.has(y),v.setAttribute("aria-label",`Select ${g.title||g.itemId}`),v.onchange=()=>a(y,v.checked),p.append(v,document.createTextNode(" "));let m=ue("button",g.title||g.itemId,"osint-title");if(m.type="button",m.onclick=()=>i(g.full||g),p.append(m),g.locationLabel&&p.append(document.createTextNode(" "),ue("span",g.locationLabel,"osint-approximate")),g.link){let x=document.createElement("a");x.href=g.link,x.target="_blank",x.rel="noreferrer noopener",x.textContent=g.link,p.append(document.createTextNode(" "),x)}d.append(p)}u.items.length>f.length&&d.append(ue("li",`Showing ${f.length} of ${u.items.length}`)),e.append(d)}}function $s(e,n,t){let a=ue("label",null,"osint-field");a.append(ue("span",e));let i=document.createElement("input");return i.type="text",i.value=n||"",i.oninput=()=>t(i.value),a.append(i),a}function J0(e,n,t){let a=ue("label",null,"osint-field");a.append(ue("span","Type"));let i=document.createElement("select"),r=e==="entity"?Bs:Ws;for(let o of r){let s=ue("option",o);s.value=o,o===n&&(s.selected=!0),i.append(s)}if(n&&!r.includes(n)){let o=ue("option",n);o.value=n,o.selected=!0,i.append(o)}return i.onchange=()=>t(i.value),a.append(i),a}function Q0(e,n){let t=ue("article",null,"osint-extract-row");t.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(t.append(ue("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.itemId||""}`,"muted")),t.append(J0(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(t.append($s("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){t.append(ue("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(ue("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=ue("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},t.append(l)}}else t.append($s("From",e.from,l=>{a.from=l})),t.append($s("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&t.append(ue("p","Cross-article link","muted"));let i=ue("p",null,"osint-evidence");i.append(ue("span","Evidence: "),document.createTextNode(e.evidence?.quote||"")),t.append(i),e.url&&t.append(ue("p",e.url,"muted"));let r=ue("div",null,"row"),o=ue("button","Reject");o.type="button",o.onclick=()=>n({decision:"reject",id:e.id});let s=ue("button","Accept");return s.type="button",s.onclick=()=>n({decision:"accept",id:e.id,patch:a}),r.append(o,s),t.append(r),t}function of(e,n,t){e.replaceChildren();let a=n?.pending||[];if(e.append(ue("h3","Article extraction")),e.append(ue("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(ue("p","No staged candidates.","muted"));return}let i=a.filter(c=>c.kind==="entity"),r=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(ue("h4",c));for(let d of u)e.append(Q0(d,t))}};s("Entities",i),s("Relationships",r),s("Cross-article relationships",o);let l=ue("button","Accept all staged");l.type="button",l.onclick=()=>t({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var Fr={};Vg(Fr,{CATEGORICAL:()=>Qn,SHORTCUTS:()=>ff,applySelection:()=>ea,bulk:()=>we,clearEncodings:()=>Js,closeMenu:()=>Mr,collapseBy:()=>Ir,detailsExtra:()=>nl,edgeMenu:()=>il,encodeEdge:()=>el,encodeNode:()=>Qs,expandStream:()=>Je,findPaths:()=>_n,installCoreLoop:()=>Xs,isolatePaths:()=>Xa,mapTo:()=>Zs,nodeMenu:()=>al,nodesInPolygon:()=>yf,onVisibilityChanged:()=>tl,pointInPolygon:()=>vf,rampColor:()=>Ks,renderEncLegend:()=>Ya,runAlgo:()=>Et,scopePayload:()=>Vs,setTool:()=>en,showPath:()=>Ys,stageMenu:()=>rl,updateBulkbar:()=>ta,updateScopeBadge:()=>Ka});var O=null,Y=e=>document.querySelector(e),be=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Qt=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Qn=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],df="#7d8590",hf="#4a505c",Pr=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Ks(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(Pr.length-1),t=Math.min(Pr.length-2,Math.floor(n)),a=n-t,i=Pr[t].map((r,o)=>Math.round(r+(Pr[t+1][o]-r)*a));return`rgb(${i[0]},${i[1]},${i[2]})`}var ff=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],Tn=()=>window.__explore?.scale;function Xs(e){O=e;let{S:n}=O;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null},rx(),ox(),ax(),ix()}var gf=[],js=!1;function sf(){js=!1;let e=gf.splice(0);e.length&&O.addItems(e)}async function Je(e,{hops:n=1,linkTypes:t=null,direction:a="both",maxNodes:i=Number(Y("#expand-limit")?.value)||500,chunkSize:r=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=O;if(!e.length)return null;for(let y of e)for(let v of[...l.collapsed.keys()])(v===y||v.startsWith(y+"|")&&(!t||t.some(m=>v===`${y}|${m}`)))&&l.collapsed.delete(v);if(O.applyVisibility(),n>=2&&!s&&Tn()&&!await Tn().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:i},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let u=null;Tn()&&O.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:i}).then(y=>{u=y.estNodes}).catch(()=>{});let d=()=>Tn()?.progress("expand",u?Math.min(.99,p.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),g=c.order<=5e3?c.nodes():e.filter(y=>c.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:a,maxNodes:i,chunkSize:r,exclude:g,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let v=new TextDecoder,m="",x=c.order;for await(let b of y.body){m+=v.decode(b,{stream:!0});let _;for(;(_=m.indexOf(`
`))>=0;){let S=m.slice(0,_);if(m=m.slice(_+1),!S.trim())continue;let k=JSON.parse(S);if(k.type==="chunk")p.chunks++,p.nodes+=k.nodes.length,p.links+=k.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),gf.push(...k.nodes,...k.links),js||(js=!0,requestAnimationFrame(sf)),lf(p);else if(k.type==="end")p.truncated=k.stats.truncated,p.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return sf(),p.ms=performance.now()-f,p.newNodes=c.order-x,l.core.last=p,lf(p),s||O.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${i}; raise "Expand limit")`:""}`),p}catch(y){return O.toast("Expand failed: "+y.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,Ka(),Tn()?.progress("expand",!1)}}function lf(e){O.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Ka(){let{S:e,graph:n}=O,t=Y("#scope-badge");if(!t)return;let a=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function Ir(e,n=null){let{S:t,graph:a}=O,i=O.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([r,o])=>[r,new Set(o)]))});for(let r of e){if(!a.hasNode(r))continue;let o=new Set;a.forEachEdge(r,(s,l,c,u)=>{if(n&&l.item.type!==n)return;let d=c===r?u:c;d!==r&&!t.pinned.has(d)&&!t.selected.has(d)&&!e.includes(d)&&!i.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,g)=>{if(c)return;let p=f===l?g:f;if(p===r){n&&d.item.type!==n&&(c=!0);return}p===l||o.has(p)||i.getNodeState(p).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}t.collapsed.set(n?`${r}|${n}`:r,o)}O.applyVisibility()}async function _n(e,n,{maxHops:t=Number(Y("#paths-hops")?.value)||4,mode:a=Y("#paths-mode")?.value||"all",directed:i=!!Y("#path-directed")?.checked,maxPaths:r=50}={}){let{S:o}=O;if(!e||!n){let l=[...o.selected];if(l.length!==2)return O.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=l}let s=await O.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:n,maxHops:t,mode:a,directed:i,maxPaths:r});return o.core.paths=s.found?{...s,from:e,to:n,idx:-1}:null,s.found?(O.addItems(s.items),Ys(-1),O.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${r}`:""}`),Y("#paths-isolate")?.checked&&Xa(!0),s):(o.pathIds=null,pf(),O.applyHighlight(),O.toast(s.message||"No path"),s)}function Ys(e){let{S:n}=O,t=n.core.paths;if(!t)return;t.idx=e;let a=e<0?t.paths:[t.paths[e]],i=[...new Set(a.flatMap(o=>o.nodeIds))],r=[...new Set(a.flatMap(o=>o.linkIds))];n.pathIds={nodeIds:i,linkIds:r},n.selected.clear(),n.core.isolate&&Xa(!0),O.applyHighlight(),pf()}function Xa(e){let{S:n}=O,t=n.core.paths;if(e&&t){let a=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(a.flatMap(i=>i.nodeIds)),n.core.isolateLinks=new Set(a.flatMap(i=>i.linkIds))}else n.core.isolate=null,n.core.isolateLinks=null;Y("#paths-isolate")&&(Y("#paths-isolate").checked=!!n.core.isolate),O.applyVisibility()}function pf(){let e=Y("#paths-list");if(!e)return;let n=O.S.core.paths;if(!n){e.innerHTML="";return}let t=a=>be(O.graph.hasNode(a)?O.label(a):a);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((a,i)=>`<div class="path-item ${n.idx===i?"on":""}" data-i="${i}"><b>${a.hops}</b> ${a.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}var ex={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]]};function cf(){let e=Y("#algo").value,n=ex[e]||[];if(Y("#algo-params").innerHTML=n.map(([t,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${a?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${be(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...O.S.selected],a=Y('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&t[0]&&(a.value=t[0]);let i=Y('#algo-params [data-p="target"]');i&&t[1]&&(i.value=t[1])}}function tx(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function Vs(e){let{S:n,graph:t}=O,a=O.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(i=>!a.getNodeState(i).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function Et(e=Y("#algo").value,{params:n=tx(),scopeKind:t=Y("#algo-scope").value,channels:a=null,ask:i=!1}={}){let{S:r}=O;if(i&&Tn()&&!await Tn().confirmCost({op:"algo",algo:e,params:n,scope:Vs(t)},e))return null;r.core.pending++,document.body.dataset.algoBusy="1";try{let o=Vs(t),s=performance.now(),l=await O.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},r.core.result=l,r.core.runs++,nx(l);for(let c of a||[])Zs(c,l);return l}catch(o){return O.toast(`${e} failed: ${o.message}`),null}finally{--r.core.pending===0&&delete document.body.dataset.algoBusy}}function nx(e){let n=Y("#algo-result");if(!n)return;let t=`<p class="small"><b>${be(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${be(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",i=(e.top||[]).slice(0,8).map(r=>`<div class="top-item" data-id="${be(r.id)}"><span>${be(O.graph.hasNode(r.id)?O.label(r.id):r.id)}</span><span class="muted">${Qt(r.value)}</span></div>`).join("");n.innerHTML=t+a+i}function Zs(e,n=O.S.core.result){let{S:t}=O;if(!n)return O.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return O.toast("This result is per link: map it to edge width");let a=new Map(Object.entries(n.values)),i=1/0,r=-1/0;for(let s of a.values())s<i&&(i=s),s>r&&(r=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:a,min:i,max:r,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=mf(n.request.scopeKind),e==="edge"?O.graph.forEachEdge(O.restyleEdge):O.graph.forEachNode(O.restyleNode),O.renderer()?.refresh(),Ya(),document.body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Js(){let{S:e}=O;e.enc={size:null,color:null,edge:null},O.restyleAll(),Ya(),delete document.body.dataset.enc}var qs=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function Qs(e){let{S:n,graph:t}=O;if(!n.enc||!n.enc.size&&!n.enc.color)return;let a=t.getNodeAttributes(e),i={};if(n.enc.size){let r=n.enc.size,o=r.values.get(e);i.size=o==null?3:r.kind==="categorical"?4+14*Math.sqrt((r.sizes.get(o)||1)/r.maxSize):4+16*Math.sqrt(qs(r,o)),i.encSize=o??null}if(n.enc.color){let r=n.enc.color,o=r.values.get(e),s=o==null?hf:r.kind==="categorical"?o<Qn.length?Qn[o]:df:Ks(qs(r,o));i.color=s,i.encColor=s,a.symbol,i.borderColor=s}t.mergeNodeAttributes(e,i)}function el(e){let{S:n,graph:t}=O,a=n.enc?.edge;if(!a)return;let i;if(a.level==="link")i=a.values.get(e);else{let[r,o]=t.extremities(e),s=a.values.get(r),l=a.values.get(o);i=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:i==null?.4:.6+6*(a.kind==="categorical"?1:qs(a,i)),encWeight:i??null})}function Ya(){let{S:e}=O,n=Y("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let i=[...a.sizes].sort((s,l)=>s[0]-l[0]),r=i.slice(0,Qn.length),o=i.slice(Qn.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour = ${be(a.algo)} (${i.length} groups)</div>`+r.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Qn[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${df}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${be(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Ks).join(",")})"></div><div class="enc-row small"><span>${Qt(a.min)}</span><span>${Qt(a.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${hf}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;t.push(`<div class="enc-h">Size = ${be(a.algo)}</div><div class="enc-row small"><span>\u25CF ${Qt(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${Qt(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${be(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Qt(a.min)}</span><span>${Qt(a.max)}</span></div>`)}n.innerHTML=t.join(""),n.hidden=!t.length}function mf(e){let{S:n,graph:t}=O;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let a=O.renderer(),i=0,r=0;return t.forEachNode(o=>{if(!a.getNodeState(o).isHidden){r++;for(let s=0;s<o.length;s++)i=i*31+o.charCodeAt(s)|0}}),`${r}:${i}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function tl(){let{S:e}=O;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&mf(a.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let t=new Map;for(let[a,i]of n){let r=JSON.stringify(i.request);t.has(r)||t.set(r,{req:i.request,chs:[]}),t.get(r).chs.push(a)}for(let{req:a,chs:i}of t.values())await Et(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:i});O.toast("Re-ran analysis for the new filter")},250))}function nl(e){let{S:n}=O,t=[];for(let[a,i]of Object.entries(n.enc||{}))if(i&&i.level==="node"){let r=i.values.get(e);t.push(`<tr><th>${be(i.algo)} (${a})</th><td>${r==null?'<span class="muted">not in scope</span>':Qt(r)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function vf(e,n,t){if(O?.S.core.config?.uiWrong){let i=t.map(r=>r[0]);return e>=Math.min(...i)&&e<=Math.max(...i)}let a=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,s]=t[i],[l,c]=t[r];s>n!=c>n&&e<(l-o)*(n-s)/(c-s)+o&&(a=!a)}return a}function yf(e){let{graph:n}=O,t=O.renderer(),a=[];return n.forEachNode(i=>{if(t.getNodeState(i).isHidden)return;let r=t.getNodeDisplayData(i);if(!r)return;let o=t.framedGraphToViewport({x:r.x,y:r.y});vf(o.x,o.y,e)&&a.push(i)}),a}function ea(e,n="replace"){let{S:t}=O;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(a=>t.selected.add(a)):e.forEach(a=>t.selected.delete(a)),t.pathIds=null,O.applyHighlight(),ta()}function en(e){let{S:n}=O;n.core.tool=n.core.tool===e?null:e;let t=Y("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===n.core.tool);if(n.core.tool){let a=Y("#canvas").getBoundingClientRect();t.width=a.width,t.height=a.height}}function ax(){let e=Y("#lasso-layer"),n=e.getContext("2d"),t=null,a="replace";e.addEventListener("pointerdown",i=>{i.preventDefault(),e.setPointerCapture(i.pointerId);let r=e.getBoundingClientRect();t=[[i.clientX-r.left,i.clientY-r.top]],a=i.altKey?"remove":i.shiftKey?"add":"replace"}),e.addEventListener("pointermove",i=>{if(!t)return;let r=e.getBoundingClientRect(),o=[i.clientX-r.left,i.clientY-r.top];O.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=O.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),(O.S.core.tool==="box"?uf(t[0],t[1]):t).forEach(([l,c],u)=>u?n.lineTo(l,c):n.moveTo(l,c)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{if(!t)return;let i=O.S.core.tool==="box"?uf(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),i.length>=3){let r=yf(i);ea(r,a),O.toast(`${a==="remove"?"Removed":"Selected"} ${r.length} node${r.length===1?"":"s"}`)}en(null)})}var uf=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],we={hide(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),O.applyVisibility(),O.applyHighlight(),ta(),O.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=O,n=e.manualHidden.size;e.manualHidden.clear(),O.applyVisibility(),O.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...O.S.selected],n=null){let{S:t}=O,a=n??!e.every(i=>t.pinned.has(i));e.forEach(i=>O.pin(i,a)),O.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},O.applyVisibility(),O.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=O;e.neighborhood=null,Xa(!1),O.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=O,t=O.renderer(),a=new Set;for(let i of e.selected)n.hasNode(i)&&n.forEachNeighbor(i,r=>{t.getNodeState(r).isHidden||a.add(r)});ea([...a],"add")},async analyze(e=[...O.S.selected]){if(e.length)return Y("#algo-scope").value="selection",Et(Y("#algo").value,{scopeKind:"selection",channels:[Y("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[...O.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=O.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let a=await O.api("/api/explore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await O.refreshViews?.(),O.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...O.S.selected]){if(!e.length)return;let n=Number(Y("#q-hops").value)||1,t=Y("#q-dir").value,a=[...Y("#q-types").selectedOptions].map(i=>i.value);return Je(e,{hops:n,direction:t,linkTypes:a.length?a:null})}};function ta(){let{S:e}=O,n=Y("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>O.graph.hasNode(o)).length;n.hidden=t===0,Y("#bulk-count").textContent=`${t} selected`,Y("#bulk-paths").hidden=t!==2;let a=new Set;O.graph.forEachEdge((o,s)=>a.add(s.item.type));let i=[...Y("#q-types").selectedOptions].map(o=>o.value),r=[...a].sort().join("");Y("#q-types").dataset.types!==r&&(Y("#q-types").dataset.types=r,Y("#q-types").innerHTML=[...a].sort().map(o=>`<option ${i.includes(o)?"selected":""}>${be(o)}</option>`).join(""))}function ix(){document.addEventListener("pointerdown",e=>{O.S.core.menu&&!e.target.closest("#ctx-menu")&&Mr()},!0),Y("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),Y("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=O.S.core.menu?.acts[n.dataset.act];Mr(),t?.()})}function Mr(){let e=Y("#ctx-menu");e.hidden=!0,O.S.core.menu=null}function Nr(e,n,t,a){let i=Y("#ctx-menu"),r={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${be(d.head)}</div>`;let f=`a${o++}`;return r[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${be(d.key||"")}">${be(d.label)}${d.hint?`<span class="muted">${be(d.hint)}</span>`:""}</div>`}).join("");i.innerHTML=`<div class="mt">${be(t)}</div>${s}`,i.hidden=!1;let l=Y("main").getBoundingClientRect(),c=i.offsetWidth,u=i.offsetHeight;return i.style.left=`${Math.min(e,l.width-c-4)}px`,i.style.top=`${Math.min(n,l.height-u-4)}px`,O.S.core.menu={acts:r,items:a},i}async function al(e,n,t){let{S:a}=O;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,O.applyHighlight(),ta());let i=[...a.selected],r=i.length>1,o=[{label:r?`Expand ${i.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>Je(i,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>Je(i,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>Ir(i)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>we.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>we.pin(i)},{label:"Hide",key:"hide",hint:"H",run:()=>we.hide(i)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>we.isolate(i)},...i.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>_n(i[0],i[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>Et("shortest_path",{params:{source:e},scopeKind:Y("#algo-scope").value==="selection"?"all":Y("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await Et("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await Je([e,...c].slice(0,21),{hops:0,quiet:!0}),ea(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>we.saveAsView()}],s=Nr(n,t,r?`${i.length} nodes`:O.label(e),o);try{let l=await O.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>Je(i,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>Ir(i,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),Nr(parseFloat(s.style.left),parseFloat(s.style.top),r?`${i.length} nodes`:O.label(e),o)}catch{}}function il(e,n,t){let{graph:a,S:i}=O,r=a.getEdgeAttributes(e),[o,s]=a.extremities(e);Nr(n,t,`${r.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>ea([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>we.isolate([o,s])},{label:`Hide all ${r.item.type} links`,key:"hidetype",run:()=>{i.hiddenEdgeTypes.add(r.item.type),O.applyVisibility()}},{label:`Expand ends over ${r.item.type}`,key:"expandtype",run:()=>Je([o,s],{hops:1,linkTypes:[r.item.type]})},{label:"Show properties",key:"props",run:()=>{Y("#details").innerHTML=`<h3>${be(r.item.type)}</h3><p class="muted">${be(e)}<br>${be(o)} \u2192 ${be(s)}</p><table>${Object.entries(r.item.properties||{}).map(([l,c])=>`<tr><th>${be(l)}</th><td>${be(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function rl(e,n){let{S:t}=O;Nr(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>O.fitCamera(O.graph.filterNodes(a=>!O.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>O.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>en("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>en("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>we.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>we.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge,run:()=>Js()},{label:"Relayout",key:"relayout",run:()=>O.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>Y("#help-dialog").showModal()}])}function rx(){let e=O.S.core.config?.algorithms;Y("#algo").innerHTML=Object.entries(e||{}).map(([t,a])=>`<option value="${t}" data-kind="${a.kind}" data-level="${a.level}">${be(a.title.split(" (")[0])}</option>`).join("")||Y("#algo").innerHTML,Y("#algo").onchange=cf,cf(),Y("#algo-run").onclick=()=>Et(void 0,{ask:!0});for(let t of["size","color","edge"])Y(`#algo-map-${t}`).onclick=async()=>{(!O.S.core.result||O.S.core.result.algo!==Y("#algo").value||O.S.core.result.scopeKind!==Y("#algo-scope").value)&&await Et(),Zs(t)};Y("#algo-clear").onclick=Js,Y("#algo-auto").onchange=t=>{O.S.core.auto=t.target.checked},Y("#algo-result").onclick=t=>{let a=t.target.closest("[data-id]");a&&O.graph.hasNode(a.dataset.id)&&(O.select(a.dataset.id),O.focusNode(a.dataset.id))},Y("#enc-legend").onclick=t=>{let a=t.target.closest("[data-cat]");if(!a||!O.S.enc.color)return;let i=Number(a.dataset.cat);ea([...O.S.enc.color.values].filter(([r,o])=>o===i&&O.graph.hasNode(r)).map(([r])=>r),t.shiftKey?"add":"replace")},Y("#paths-find").onclick=()=>_n(),Y("#paths-isolate").onchange=t=>Xa(t.target.checked),Y("#paths-list").onclick=t=>{let a=t.target.closest("[data-i]");a&&Ys(Number(a.dataset.i))};for(let t of document.querySelectorAll("[data-tool]"))t.onclick=()=>en(t.dataset.tool);let n={"bulk-expand":()=>Je([...O.S.selected],{hops:1}),"bulk-expand2":()=>Je([...O.S.selected],{hops:2}),"bulk-hide":()=>we.hide(),"bulk-pin":()=>we.pin(),"bulk-isolate":()=>we.isolate(),"bulk-paths":()=>_n(),"bulk-analyze":()=>we.analyze(),"bulk-view":()=>we.saveAsView(),"bulk-query":()=>we.query(),"bulk-clear":()=>O.clearSelection(),"bulk-neighbours":()=>we.selectNeighbors()};for(let[t,a]of Object.entries(n))Y("#"+t).onclick=a;Y("#help-list").innerHTML=ff.map(([t,a])=>`<tr><th><kbd>${be(t)}</kbd></th><td>${be(a)}</td></tr>`).join("")}function ox(){document.addEventListener("keydown",e=>{let{S:n}=O;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(r=>O.graph.hasNode(r)),a=e.key,i=!0;a==="Escape"?n.core.menu?(Mr(),e.stopImmediatePropagation()):n.core.tool?(en(null),e.stopImmediatePropagation()):i=!1:a==="e"||a==="E"?t.length&&Je(t,{hops:e.shiftKey?2:1}):a==="c"?t.length&&Ir(t):a==="h"||a==="Delete"||a==="Backspace"?we.hide(t):a==="H"?we.unhideAll():a==="i"?we.isolate(t):a==="x"?we.clearFilter():a==="p"?t.length&&we.pin(t):a==="n"?we.selectNeighbors():a==="f"?O.fitCamera(t.length?t:O.graph.filterNodes(r=>!O.renderer().getNodeState(r).isHidden)):a==="l"?en("lasso"):a==="b"?en("box"):a==="g"?_n():a==="a"?Et(void 0,{ask:!0}):a==="?"?Y("#help-dialog").open?Y("#help-dialog").close():Y("#help-dialog").showModal():i=!1,i&&e.preventDefault()},!0)}var sx=He(Ts(),1);var DT=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function bf(e){let n=[...e].sort((r,o)=>r[0]-o[0]||r[1]-o[1]);if(n.length<3)return n;let t=(r,o,s)=>(o[0]-r[0])*(s[1]-r[1])-(o[1]-r[1])*(s[0]-r[0]),a=[];for(let r of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],r)<=0;)a.pop();a.push(r)}let i=[];for(let r=n.length-1;r>=0;r--){let o=n[r];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return i.pop(),a.pop(),a.concat(i)}var PT=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",xf={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},lx=e=>e<300?"low":e<2e3?"medium":"high";function Sf(e,n,t){let a=n<500?400:n<3e3?200:n<2e4?120:60,i=e==="force"||e==="community"||e==="structural",r=i?a*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=r*(i?xf.layout_force*20*(e==="community"?.4:1):xf.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(r),estMs:o,level:lx(o)}}var X=null,me=e=>document.querySelector(e),Za=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),zr=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],Ae=e=>Number(e).toLocaleString();function Ef(e){X=e;let{S:n}=X,t=new URLSearchParams(location.search),a=X.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let i=me("main"),r=document.createElement("canvas");r.id="scale-layer",i.insertBefore(r,me("#lasso-layer")),n.scale.canvas=r;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',i.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,i.appendChild(s),cx(),Af(),new ResizeObserver(()=>Gt()).observe(i),Gr}var Gr={refresh:ot,loadOverview:Qa,toggleCluster:Df,setMode:wf,setBundle:Wr,bundleNow:cl,progress:st,confirmCost:px,onVisibilityChanged:ul,onLayoutDone:Ur,onStageClick:sl,nodeHiddenByCluster:dx,geometry:()=>X.S.scale.geom,markDirty:Or,updateBadge:na,draw:Gt,rendererChanged:()=>Af()};function cx(){let{S:e}=X,n=me("#cl-mode"),t=me("#cl-by"),a=me("#cl-zoom"),i=me("#cl-meta"),r=me("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>wf(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),Qa()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Cf(!0)}),i&&(i.checked=e.scale.metaOn,i.onchange=s=>{e.scale.metaOn=s.target.checked,Gt()}),r&&(r.checked=e.scale.bundle.on,r.onchange=s=>Wr(s.target.checked)),me("#cl-expand-all")&&(me("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);ot()}),me("#cl-collapse-all")&&(me("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);ot()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(Tf,150)};for(let s of["#algo","#algo-scope"])me(s)?.addEventListener("change",o);setTimeout(Tf,300)}async function Tf(){let e=me("#algo-cost");if(!(!e||!X.S.core))try{let n=me("#algo").value,t=X.core.scopePayload(me("#algo-scope").value),a=await X.api("/api/explore/cost",{op:"algo",algo:n,scope:t});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${Ae(a.nodes)} nodes / ${Ae(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function wf(e){let{S:n}=X;n.scale.mode=e,localStorage.setItem("explore.clusters",e),me("#cl-mode")&&(me("#cl-mode").value=e),e!=="off"&&!n.scale.ov?Qa():ot()}async function Qa(){let{S:e}=X;if(e.scale.mode==="off")return ot();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,st("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),a=await X.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-t,a.reqBy=n,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[i,r]of e.scale.membership)e.scale.members.has(r)||e.scale.members.set(r,[]),e.scale.members.get(r).push(i);e.scale.cIndex=new Map(a.clusters.map((i,r)=>[i.id,r])),e.scale.cById=new Map(a.clusters.map(i=>[i.id,i])),e.scale.version++,e.scale.geomDirty=!0,X.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${Ae(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(t){X.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,st("overview",!1)}ot()}var ux=()=>{let{S:e}=X;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||X.graph.order>e.scale.autoAbove},kn=e=>(X.S.scale.members.get(e)||[]).filter(n=>X.graph.hasNode(n));function Ja(e){let n=X.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&X.S.core?.scope==="focus"&&kn(e).length):!1:!1}function dx(e){return X.S.scale?.hidden.has(e)||!1}function ot(){let{S:e}=X;e.scale.active=ux(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(Ja(a.id))for(let i of kn(a.id))n.add(i)}let t=n.size!==e.scale.hidden.size||[...n].some(a=>!e.scale.hidden.has(a));e.scale.hidden=n,hx()&&X.renderer()?.refresh(),t?X.applyVisibility():(na(),Gt()),e.scale.bundle.dirty=!0,ll()}function hx(){let{S:e}=X,n=X.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,a=-1/0,i=1/0,r=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),a=Math.max(a,s.x+s.r),i=Math.min(i,s.y-s.r),r=Math.max(r,s.y+s.r);X.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),a=Math.max(a,l.x),i=Math.min(i,l.y),r=Math.max(r,l.y))});let o=[t,a,i,r].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,a],y:[i,r]}),!0)}function Or(){let e=X.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Br(){let{S:e,graph:n}=X;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let a of e.scale.ov?.clusters||[]){let i=kn(a.id);if(!i.length){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let r=0,o=0,s=0,l=[],c=Math.max(1,Math.floor(i.length/4e3));for(let g=0;g<i.length;g+=1){let p=n.getNodeAttributes(i[g]);Number.isFinite(p.x)&&(r+=p.x,o+=p.y,s++,g%c===0&&l.push([p.x,p.y]))}if(!s){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=r/s,d=o/s,f=0;for(let[g,p]of l)f+=(g-u)**2+(p-d)**2;t.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?bf(l):l,loaded:i.length})}return e.scale.geom=t,t}var _f=null;function Af(){let e=X.renderer();if(!e||e===_f)return;_f=e,e.on("afterRender",Gt),e.getCamera().on("updated",()=>Cf());let n=me("#canvas");n.addEventListener("mousemove",t=>{let a=X.S.scale;if(!a?.active){me("#scale-tip").hidden=!0;return}let i=n.getBoundingClientRect(),r=Rf(t.clientX-i.left,t.clientY-i.top),o=me("#scale-tip");if(!r){o.hidden=!0,n.style.cursor="";return}let s=a.cById.get(r.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-i.left+14}px`,o.style.top=`${t.clientY-i.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${Za(c)} ${Ae(u)}`).join(" \xB7 ");o.innerHTML=`<b>${Za(s.label)}</b><br>${Ae(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>Za(c.label)).join(", ")}<br><span class="muted">${r.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{me("#scale-tip").hidden=!0})}function Cf(e=!1){let{S:n}=X;if(!n.scale)return;let t=X.renderer().getCamera().ratio,a=t>n.scale.zoomT;(a!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=a,n.scale.ov&&ot())}function sl(e){let{S:n}=X;if(!n.scale?.active)return!1;let t=Rf(e.x,e.y);return t?(Df(t.id),!0):!1}function Rf(e,n){let t=X.S.scale.drawn;for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="bubble"&&Math.hypot(e-i.x,n-i.y)<=i.r+3)return i}for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="hull"&&i.label&&e>=i.label[0]&&e<=i.label[2]&&n>=i.label[1]&&n<=i.label[3])return i}return null}async function Df(e){let{S:n,graph:t}=X;if(Ja(e)){if(n.scale.uiWrong)return ot();let a=n.scale.cById.get(e),i=Br().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!kn(e).length||n.core?.scope==="focus"&&kn(e).length<Math.min(a.count,2e3))&&await fx(a);let r=kn(e),o=new Map;for(let s of r){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:i.x,y:i.y}))}ot(),X.animateTo(o,450),Or(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.collapsed.add(e),n.scale.expanded.delete(e),ot(),document.body.dataset.lastToggle=`collapse:${e}`}async function fx(e){let{S:n,graph:t}=X;st("members",null,`Loading ${e.label}\u2026`);try{let a=await X.api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),i=t.order<=5e3?t.nodes():[],r=await X.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...i],exclude:i,hops:0,maxNodes:2e4});for(let c of a.ids)n.scale.membership.set(c,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...a.ids])]),X.addItems([...r.nodes,...r.links]);let o=Br().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!t.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+.5)/s);t.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),n.newNodes.delete(c)}),Or(),X.toast(`${e.label}: loaded ${Ae(a.ids.length)} of ${Ae(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){X.toast("Loading cluster failed: "+a.message)}finally{st("members",!1)}}function Gt(){let{S:e}=X,n=e.scale?.canvas,t=X.renderer();if(!n||!t)return;let a=me("main"),i=window.devicePixelRatio||1,r=a.clientWidth,o=a.clientHeight;(n.width!==Math.round(r*i)||n.height!==Math.round(o*i))&&(n.width=Math.round(r*i),n.height=Math.round(o*i),n.style.width=r+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;let u={cameraState:t.getCamera().getState()},d=t.graphToViewport({x:0,y:0},u),f=t.graphToViewport({x:1,y:0},u),g=t.graphToViewport({x:0,y:1},u),p=[f.x-d.x,f.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],y=Math.hypot(p[0],p[1])||1,v=(T,A)=>[p[0]*T+p[2]*A+p[4],p[1]*T+p[3]*A+p[5]],m=e.style?.colors||{};if(l&&gx(s,p,i,y,m),!c)return;let x=Br(),b=e.scale.ov,_=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(i,0,0,i,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let T=0;for(let A of b.metaEdges){if(T++>4e3)break;let L=x.get(A.source),C=x.get(A.target);if(!L||!C||!(Ja(A.source)||Ja(A.target)))continue;let[P,R]=v(L.x,L.y),[M,G]=v(C.x,C.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+A.count)),s.beginPath(),s.moveTo(P,R),s.lineTo(M,G),s.stroke()}s.globalAlpha=1}s.setTransform(i,0,0,i,0,0);let S=[],k=Math.max(1,...b.clusters.map(T=>T.count)),w=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));b.clusters.forEach((T,A)=>{let L=x.get(T.id);if(!L)return;let C=zr[A%zr.length];if(Ja(T.id)){let[P,R]=v(L.x,L.y),M=L.loaded?(7+35*Math.sqrt(T.count/k))*w:Math.max(4,L.r*y);if(P<-M||R<-M||P>n.width/i+M||R>n.height/i+M)return;let G=_.size&&kn(T.id).some(z=>_.has(z));s.beginPath(),s.arc(P,R,M,0,Math.PI*2),s.fillStyle=C,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=G?4:1.5,s.strokeStyle=G?m.select||"#ffd400":C,s.stroke(),e.scale.drawn.push({id:T.id,kind:"bubble",x:P,y:R,r:M}),S.push({x:P,y:R,rad:M,count:T.count,label:T.label,i:A,kind:"bubble"})}else if(L.hull&&L.hull.length>=3){s.beginPath(),L.hull.forEach(([M,G],z)=>{let[N,F]=v(M,G);z?s.lineTo(N,F):s.moveTo(N,F)}),s.closePath(),s.fillStyle=C,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=C,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let P=1/0,R=0;for(let[M,G]of L.hull){let[z,N]=v(M,G);N<P&&(P=N,R=z)}S.push({x:R,y:P-8,rad:0,count:T.count,label:T.label,i:A,kind:"hull",id:T.id})}}),s.textAlign="center",s.textBaseline="middle";let E=[];S.sort((T,A)=>A.count-T.count);for(let T of S){let A=Ae(T.count),L=T.label.length>28?T.label.slice(0,27)+"\u2026":T.label;if(T.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+T.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(A,T.x,T.y),T.rad<16)continue;s.font="12px system-ui, sans-serif";let C=s.measureText(L).width,P=[T.x-C/2-3,T.y+T.rad+3,T.x+C/2+3,T.y+T.rad+19];if(E.some(R=>!(P[2]<R[0]||P[0]>R[2]||P[3]<R[1]||P[1]>R[3])))continue;E.push(P),s.fillStyle=m.text||"#e6e8ee",s.fillText(L,T.x,T.y+T.rad+11)}else{s.font="12px system-ui, sans-serif";let C=`${L} (${A})`,P=s.measureText(C).width,R=[T.x-P/2-4,T.y-9,T.x+P/2+4,T.y+9];if(E.some(M=>!(R[2]<M[0]||R[0]>M[2]||R[3]<M[1]||R[1]>M[3])))continue;E.push(R),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=zr[T.i%zr.length],s.fillText(C,T.x,T.y),e.scale.drawn.push({id:T.id,kind:"hull",label:R})}}}function gx(e,n,t,a,i){let r=X.S.scale.bundle;r.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(r.meta?1.6:1)/a,e.strokeStyle=i.muted||"#8b93a7",e.globalAlpha=r.meta?.55:.28,e.stroke(r.path),r.hlPath&&(e.globalAlpha=.95,e.strokeStyle=i.hover||"#ffd400",e.lineWidth=2/a,e.stroke(r.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var ol=null,kf=null;function Wr(e){let{S:n}=X;if(n.scale.bundle.on=!!e,me("#bundle-on")&&(me("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,X.applyVisibility(),Gt();return}n.scale.bundle.dirty=!0,cl()}function ll(){let e=X.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(kf),kf=setTimeout(cl,350))}function cl(){let{S:e,graph:n}=X,t=e.scale.bundle;if(!t.on)return;let a=X.renderer();t.dirty=!1;let i=[],r=!1;if(e.scale.active&&e.scale.zoomedOut){r=!0;let d=Br();for(let f of e.scale.ov.metaEdges){let g=d.get(f.source),p=d.get(f.target);if(g&&p&&i.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),i.length>=3e3)break}}else for(let d of t.eligible){if(!n.hasEdge(d))continue;let[f,g]=n.extremities(d);if(f===g)continue;let p=n.getNodeAttributes(f),y=n.getNodeAttributes(g);a.getNodeState(f).isHidden||a.getNodeState(g).isHidden||i.push({id:d,x1:p.x,y1:p.y,x2:y.x,y2:y.y})}let o=5e3,s=i.length,l=i.slice(0,o);ol||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++t.runId;t.running=!0,t.meta=r,st("bundle",0,`Bundling ${Ae(l.length)} ${r?"cluster links":"links"}\u2026`);let u=performance.now();ol.onmessage=({data:d})=>{if(d.runId!==t.runId)return;if(d.type==="progress")return st("bundle",d.progress,`Bundling ${Ae(l.length)} ${r?"cluster links":"links"}\u2026`);if(t.running=!1,st("bundle",!1),d.type==="error"){X.toast("Bundling failed: "+d.message);return}let f=new Map;for(let g=0;g<d.ids.length;g++)f.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));t.paths=f,t.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:r},Lf(i.slice(o)),X.setStatus("bundle",`${Ae(d.stats.edges)} ${r?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${Ae(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),r?Gt():X.applyVisibility()},ol.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function Lf(e=[]){let n=X.S.scale.bundle,t=new Path2D,a=new Path2D,i=X.S.hlSets?.edges,r=!1;for(let[o,s]of n.paths){let l=i?.has(o)?(r=!0,a):t;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=r?a:null}function ul(e){let{S:n}=X;if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==t.key&&(t.key=a,t.dirty=!0),t.eligible=e,ll(),t.paths&&!t.meta&&Lf()}return na(),Gt(),t.on&&!!t.paths&&!t.meta}function Ur(){Or(),ll(),Gt()}async function na(){let{S:e,graph:n}=X,t=me("#perf-badge");if(!t||!X.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,X.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},na()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,i=n.order,r=n.size,o=a?.nodes?Math.min(100,100*i/a.nodes):100,s=e.scale.visCount??i;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${Ae(i)}</b> / ${a?Ae(a.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${Ae(r)}</b> / ${a?Ae(a.links):"?"}${e.scale.active?` \xB7 overview ${Ae(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${Ae(s)}`,Object.assign(t.dataset,{loadedNodes:i,loadedLinks:r,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function st(e,n,t){let{S:a}=X,i=me("#load-progress");if(!a.scale||!i)return;n===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:n,label:t??a.scale.progress.get(e)?.label??e,at:performance.now()});let r=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];i.hidden=!r,document.body.dataset.loading=r?[...a.scale.progress.keys()].join(","):"",r&&(i.classList.toggle("indet",r.frac==null),i.querySelector("i").style.width=r.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,r.frac))*100)}%`,i.querySelector("span").textContent=r.label+(r.frac!=null?` ${Math.round(r.frac*100)}%`:""))}async function px(e,n){let{S:t}=X,a;try{a=await X.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||t.scale.skipConfirm)return!0;let r=me("#cost-dialog");if(!r)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return me("#cost-text").innerHTML=a.op==="neighborhood"?`${Za(n)} would load about <b>${Ae(a.estNodes)}</b> nodes and <b>${Ae(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${Za(n)} on <b>${Ae(a.nodes)}</b> nodes / <b>${Ae(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,me("#cost-basis").textContent=a.basis?`Estimate from ${a.basis}.`:"",r.showModal(),document.body.dataset.costDialog="open",new Promise(s=>r.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(r.returnValue==="run")},{once:!0}))}function Pf(e,n,t){return Sf(e,n,t)}function If(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(a);case"neq":return String(t)!==String(a);case"gt":return t!=null&&Number(t)>Number(a);case"gte":return t!=null&&Number(t)>=Number(a);case"lt":return t!=null&&Number(t)<Number(a);case"lte":return t!=null&&Number(t)<=Number(a);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(a).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(t))}return!0}var I=e=>document.querySelector(e),de=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},qf=async(e,n,t)=>{let a=n==="GET"?{method:n}:{method:n,headers:{"content-type":"application/json"},body:JSON.stringify(t||{})},i=await fetch(e,a),r=await i.json().catch(()=>({}));if(!i.ok)throw new Error(r.error||i.statusText);return r},ye=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||ye.get("theme")||"dark",styleConfig:null,style:null,layout:{...Cs,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ye.get("mode"))?ye.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ye.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,models:{catalog:null,activeName:null,exportOptIn:!1,settingsOpen:!1},er:{enabled:!1,view:ye.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},B=new ge({type:"directed",multi:!0,allowSelfLoops:!0}),sa=new Tr(B,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function Kf(){let e=ye.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=n?JSON.parse(n):await de(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",En(h.styleConfig,!1)}function En(e,n=!0){h.style=Yd(e,{theme:h.theme}),h.style.symbols&&di.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),j&&!!h.style.symbols!==Yf&&(j.kill(),j=null,_l(),h.fieldLevel=0,De(),vt()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),I("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",I("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[a,i]of Object.entries(t))document.documentElement.style.setProperty(`--${a}`,i);tn(),j?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var Xf=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function Qe(e){if(!B.hasNode(e))return;let n=B.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),a=h.pinned.has(e),i=h.pm.enabled?h.pm.metrics[e]:null,r=i?.alert&&h.pm.alerts,o=i&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+i.degree)):t.size,s=[...t.badges||[],...r?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?di.get(t.symbol):null,c=Xf(Zn(n),t.labelMaxLength||28);B.mergeNodeAttributes(e,{size:l?o*1.45:o,color:t.color,shape:l?"square":t.renderShape,image:l?l.image:null,imageDim:l?l.imageDim:null,symbol:!!l,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:(h.style.symbols?$d(n,c,h.style.symbols,h.fieldLevel||0):c)+(s.length?" "+s.join(""):""),labelSize:t.fontSize||14,borderColor:a?h.style.colors.hover:r?i.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:t.opacity,labelShow:t.labelVisible,streamDegree:i?i.degree:null,streamAlert:r?i.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color)&&Qs(e)}function vx(){let e=h.layout.routing||"auto",n=e==="orthogonal"||e==="auto"&&h.layout.kind==="hierarchy",t=e==="rounded";if(!n&&!t)return null;let a=h.layout.orientation!=="left"&&h.layout.orientation!=="right";return(t?"stepCurved":"step")+(a?"Down":"Side")}function yx(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return Xf(Number.isFinite(a)&&a>1?`${t} \xD7${a}`:t,22)}function ui(e){if(!B.hasEdge(e))return;let n=B.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n);B.mergeEdgeAttributes(e,{size:t.width,color:t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:yx(n,t),path:vx(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&el(e)}function tn(){h.style&&(B.forEachNode(Qe),B.forEachEdge(ui),j?.refresh(),Qr(),h.map.dirty=!0)}function Zr(e,n){let t=e.name,a=n[0].toUpperCase()+n.slice(1),i=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${n}_`]],r=o=>i.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:n,glsl:r(e.glsl),analyticalTangentGlsl:r(e.analyticalTangentGlsl),cornerSkipGlsl:r(e.cornerSkipGlsl)}}var bx=Zr(ur({orientation:"vertical"}),"stepDown"),xx=Zr(ur({orientation:"horizontal"}),"stepSide"),Sx=Zr(as({orientation:"vertical"}),"stepCurvedDown"),Tx=Zr(as({orientation:"horizontal"}),"stepCurvedSide"),j=null,Yf=!1,Mf="rgba(0,0,0,0)",dl=null,hl=new Set,di=new Sr({onReady:e=>{hl.add(e),!dl&&(dl=requestAnimationFrame(()=>{dl=null;let n=new Set(hl);hl.clear(),B.forEachNode((t,a)=>{a.symKey&&n.has(a.symKey)&&Qe(t)}),j?.refresh(),Qr(),h.presenting&&Dl(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),Zf=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function _l(){let e=()=>h.style.colors,n=Yf=!!h.style?.symbols,t=(i,r,o)=>r.isPath?e().hover:o.hasHighlighted&&!r.isHighlighted?e().dim:i.color;j=new cd(B,I("#canvas"),{primitives:{nodes:{shapes:[Bt(),fd({cornerRadius:.15}),pd(),gd()],layers:[_d({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[Id({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[xa(),Sa(),vd(),ur(),bx,xx,Sx,Tx],extremities:[yd()],layers:[md({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,r)=>(i.size||6)*h.sizeScale*(r.isHovered?1.35:r.isSelected?1.2:1),color:(i,r,o)=>i.symbol?Mf:o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,r,o)=>r.isSelected?e().select:i.symbol?Mf:o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...n?{image:(i,r,o)=>i.symbol?o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:i.labelSize||14,labelColor:(i,r,o)=>o.hasHighlighted&&!r.isHighlighted?e().muted:e().text,labelVisibility:(i,r,o)=>r.isHidden?"hidden":r.isHovered||r.isSelected||o.hasHighlighted&&r.isHighlighted?"visible":i.labelShow==="never"?"hidden":i.labelShow==="always"?"visible":"auto",visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,r)=>r.isHovered||r.isSelected||r.isHighlighted?"topNodes":"nodes",backdropVisibility:(i,r)=>r.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,r)=>(i.size||1)*(r.isHighlighted||r.isPath?2:1),color:t,gapColor:(i,r,o)=>i.dashed&&!r.isPath?"rgba(0,0,0,0)":t(i,r,o),head:{attribute:"head",defaultValue:"none"},tail:{attribute:"tail",defaultValue:"none"},parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:{attribute:"labelSize",defaultValue:11},labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,r)=>r.isHighlighted||r.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:B.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!0,edgeLabelAnchors:B.size<=400?"allNodes":"nodeLabels",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),n&&j.getCamera().on("updated",i=>{let r=Ud(h.style.symbols,i.ratio);r!==(h.fieldLevel||0)&&(h.fieldLevel=r,B.forEachNode(Qe))});{let i=null;j.getCamera().on("updated",()=>{B.size<=5e3||B.size>5e4||(j.getSetting("enableEdgeEvents")&&j.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>j.setSetting("enableEdgeEvents",!0),250))})}j.on("enterNode",({node:i})=>{h.hovered=i}),j.on("leaveNode",()=>{h.hovered=null}),j.on("clickNode",({node:i,event:r})=>ia(i,r?.original?.shiftKey||r?.original?.metaKey||r?.original?.ctrlKey)),j.on("doubleClickNode",({node:i,event:r})=>{r?.preventSigmaDefault?.(),jr([i])}),j.on("clickStage",({event:i})=>{h.scale&&sl(i)||ra()});let a=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let r=I("main").getBoundingClientRect();return[i.original.clientX-r.left,i.original.clientY-r.top]};j.on("rightClickNode",({node:i,event:r})=>{let[o,s]=a(r);al(i,o,s)}),j.on("rightClickEdge",({edge:i,event:r})=>{let[o,s]=a(r);il(i,o,s)}),j.on("rightClickStage",({event:i})=>{let[r,o]=a(i);rl(r,o)}),j.on("nodeDragStart",({node:i})=>{Cx(i)}),j.on("nodeDragEnd",({allDraggedNodes:i})=>{if(I("#pin-on-drag").checked)for(let r of i)ai(r,!0);h.scale&&Ur()}),h.scale&&Gr.rendererChanged()}function vt(){j.setNodesState(B.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),j.setEdgesState(B.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)B.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)B.hasEdge(a)&&(n.add(a),j.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!B.hasNode(a))continue;let i=ys(B,a);i.nodes.forEach(r=>e.add(r)),i.links.forEach(r=>n.add(r))}e.size&&j.setNodesState([...e],{isHighlighted:!0}),n.size&&j.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(a=>B.hasNode(a));t.length&&j.setNodesState(t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,Px(),h.core&&ta()}function ia(e,n=!1){n||h.selected.clear(),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,vt()}function ra(){h.selected.clear(),h.pathIds=null,vt()}function Jf(){if(B.order>2e4)return ee("Select all is capped at 20,000 visible nodes");h.selected=new Set(B.filterNodes(e=>!j.getNodeState(e).isHidden)),vt()}function Jr(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function _x(e){let n=B.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>kx(t,n))||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=Jr(n);if(t!=null&&t>h.timeCut)return!0}return!1}var kx=If;function Ex(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let n=new Set(e.ids.filter(a=>B.hasNode(a))),t=[...n];for(let a=0;a<(e.depth??1);a++){let i=[];for(let r of t)B.forEachEdge(r,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===r?c:l;n.has(d)||(n.add(d),i.push(d))});t=i}h.nbSet=n}function De(){Ex();let e=[],n=[];B.forEachNode(i=>(_x(i)?e:n).push(i)),e.length&&j.setNodesState(e,{isHidden:!0}),n.length&&j.setNodesState(n,{isHidden:!1});let t=[],a=[];if(B.forEachEdge((i,r,o,s)=>{let l=r.item;(h.timeCut!=null&&(Jr(l)??0)>h.timeCut||j.getNodeState(o).isHidden||j.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(i)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:a).push(i)}),t.length&&j.setEdgesState(t,{isHidden:!0}),a.length&&j.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let i=new Map;for(let o of a){let[s,l]=B.extremities(o);i.set(s,1),i.set(l,1)}let r=B.filterNodes(o=>!j.getNodeState(o).isHidden&&!i.has(o)&&!h.selected.has(o));r.length&&j.setNodesState(r,{isHidden:!0})}for(let i of h.selected)j.getNodeState(i)?.isHidden&&!h.scale?.hidden.has(i)&&h.selected.delete(i);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),ul(a)&&j.setEdgesState(a,{isHidden:!0})),Qr(),wl(),h.map.dirty=!0,h.core&&(tl(),Ka())}function Qf(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),De()}var fl=null;function Qr(){fl||(fl=requestAnimationFrame(()=>{fl=null;let e=new Map,n=new Set;B.forEachNode((a,i)=>{n.add(i.type),(!j?.getNodeState(a).isHidden||h.hiddenTypes.has(i.type))&&e.set(i.type,(e.get(i.type)||0)+(j?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)n.has(a)&&e.set(a,e.get(a)||0);let t=h.style.legend(new Map([...e].map(([a,i])=>[a,h.hiddenTypes.has(a)?1:i])));I("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",I("#legend").innerHTML=t.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${ae(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${ae(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var ae=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),eg=new Worker("/explore/layout.worker.js",{type:"module"}),yl=0,aa=null,wx=0,tg=[];eg.onmessage=({data:e})=>{if(e.type==="error")return ee("Layout error: "+e.message);if(e.runId!==yl||!aa)return;if(!e.done&&aa.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;aa.forEach((t,a)=>{let i=e.positions[2*a],r=e.positions[2*a+1];Number.isFinite(i)&&Number.isFinite(r)&&B.hasNode(t)&&!h.pinned.has(t)&&n.set(t,{x:i,y:r})}),ag(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),oa("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(st("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:aa.length},setTimeout(()=>Ur(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done&&(h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,aa=null,tg.splice(0).forEach(a=>a()))};function We({full:e=!1}={}){if(!$a(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=B.filterNodes(d=>!j.getNodeState(d).isHidden);if(!n.length)return;let t=new Set(n),a=!e&&h.layout.incremental,i=a?"force":h.layout.kind,r=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||i==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=i==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(d=>{let f=B.getNodeAttributes(d),g=f.item,p={id:d,type:f.type,...r?{properties:g.properties}:{}};if(i==="timeline"){let y=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,v=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(v)&&(p.time=v)}else if(i==="geo"){let y=Ls(g);y&&(p.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(d);y!=null&&(p.group=y)}return p});if(!a&&n.length>5e3){let d=Pf(i,n.length,0);oa("layout",`${i} on ${n.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];B.forEachEdge((d,f,g,p)=>{t.has(g)&&t.has(p)&&l.push([g,p])});let c={};for(let d of n){let f=B.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;aa=n,yl++,wx=performance.now(),eg.postMessage({type:"run",runId:yl,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var gl=null;function ng(){if(!$a(h.map.mode).run){h.metrics.layoutDeferred=!0;return}gl||(gl=setTimeout(()=>{gl=null,We({full:!1})},120))}var At=null;function ag(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[a,i]of e)B.hasNode(a)&&B.mergeNodeAttributes(a,{x:i.x,y:i.y,placed:!0});return}let t=new Map;for(let a of e.keys()){let i=B.getNodeAttributes(a);t.set(a,{x:Number.isFinite(i.x)?i.x:e.get(a).x,y:Number.isFinite(i.y)?i.y:e.get(a).y})}At={from:t,target:e,t0:performance.now(),d:n}}function Ax(e){if(!At)return;let n=Math.min(1,(e-At.t0)/At.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[a,i]of At.target){if(!B.hasNode(a)||h.pinned.has(a))continue;let r=At.from.get(a);B.mergeNodeAttributes(a,{x:r.x+(i.x-r.x)*t,y:r.y+(i.y-r.y)*t,placed:!0})}n>=1&&(At=null),h.scale?.active&&(h.scale.geomDirty=!0)}function Cx(e){At&&At.target.delete(e)}function ig(e){let n=[],t=[];B.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(n.push(p.x),t.push(p.y))});let a=n.length;n.sort((g,p)=>g-p),t.sort((g,p)=>g-p);let i=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],r=i(n,.02),o=i(n,.98),s=i(t,.02),l=i(t,.98),c=a?(r+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-r,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let g of e){if(!B.hasNode(g))continue;let p=0,y=0,v=0;B.forEachNeighbor(g,(x,b)=>{Number.isFinite(b.x)&&b.placed!==!1&&(p+=b.x,y+=b.y,v++)});let m=Math.random()*Math.PI*2;v?B.mergeNodeAttributes(g,{x:p/v+Math.cos(m)*f,y:y/v+Math.sin(m)*f,placed:!0}):B.mergeNodeAttributes(g,{x:c+Math.cos(m)*(d+f*3),y:u+Math.sin(m)*(d+f*3),placed:!0})}}function ai(e,n){n?h.pinned.add(e):h.pinned.delete(e),Qe(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>B.hasNode(t)).map(t=>[t,[B.getNodeAttribute(t,"x"),B.getNodeAttribute(t,"y")]]))))}var ei=null;async function Rx({focus:e=h.core?.scope==="focus"}={}){h.scale&&st("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:a}=await de("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&st("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,kl(a),ei?.close(),ei=new EventSource(`/api/explore/session/${t}/events`),ei.addEventListener("delta",i=>h.queue.push(JSON.parse(i.data))),ei.onopen=()=>oa("live","live"),ei.onerror=()=>oa("live","reconnecting\u2026")}function kl(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&j,i=h.metrics.phases={t0:performance.now()};a&&(j.kill(),j=null),sa.loadSnapshot(e,t),i.store=performance.now()-i.t0,h.sizeScale=Zf(B.order),a&&_l(),i.renderer=performance.now()-i.t0;for(let l of Object.keys(n))B.hasNode(l)&&h.pinned.add(l);let r=B.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(r);let o=Math.ceil(Math.sqrt(r.length||1));r.forEach((l,c)=>B.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),tn(),i.style=performance.now()-i.t0,De(),i.visibility=performance.now()-i.t0,$a(h.map.mode,{view:ye.get("view"),present:ye.get("present")==="1"}).run?We({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),i.layoutPosted=performance.now()-i.t0,lg()}async function Dx(){let e=await de(`/api/explore/session/${h.sessionId}/resync`,{});kl(e),ee("Resynced after a delta gap")}function Lx(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let i of e){if(sa.applyDelta(i).resync){h.queue.length=0,Dx();return}h.lag=i.lag||h.lag}let t=[...h.newNodes].filter(i=>B.hasNode(i)&&!B.getNodeAttribute(i,"placed"));ig(t);for(let i of h.dirtyStyle)B.hasNode(i)?Qe(i):B.hasEdge(i)&&ui(i);for(let i of t)Qe(i);h.dirtyStyle.clear(),h.er.enabled&&Wx(e),t.length?(De(),ng()):wl(),h.selected.size&&vt();let a=performance.now()-n;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),lg()}function El(e){let n=e.trim().toLowerCase();if(!n)return[];let t=B.filterNodes((a,i)=>!j.getNodeState(a).isHidden&&[a,Zn(i.item),...Object.values(i.item.properties).filter(r=>typeof r!="object").map(String)].some(r=>r.toLowerCase().includes(n)));return h.selected=new Set(t),h.pathIds=null,vt(),t.length&&Hr(t[0]),I("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "graph"',t}function Hr(e){let n=j.getNodeDisplayData(e);n&&j.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(j.getCamera().ratio,.35)},{duration:500})}async function bl(e){let n=await de(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});ii(n.items),I("#search-info").textContent=`${n.items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>El(e),50)}function ii(e){sa.addItems(e);let n=[...h.newNodes].filter(t=>B.hasNode(t)&&!B.getNodeAttribute(t,"placed"));ig(n),n.forEach(Qe),B.forEachEdge((t,a)=>{a.size==null&&ui(t)}),De(),n.length&&ng()}var ti=null;async function jr(e,n=0){if(!n)return Je(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);De();try{let t=await de(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(I("#expand-limit").value)||50,cursor:n});ii(t.items),ti=t.truncated?{ids:e,cursor:t.nextCursor}:null,I("#more").hidden=!ti,ee(`Expanded: ${t.items.filter(a=>a.kind==="node").length-e.length} neighbours${t.truncated?" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(a=>a.message).join("; "):""}`)}catch(t){ee("Expand failed: "+t.message)}}function rg(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;B.forEachNeighbor(n,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let i=!0;B.forEachNeighbor(a,r=>{r!==n&&!j.getNodeState(r).isHidden&&!t.has(r)&&(i=!1)}),i&&t.add(a)}),h.collapsed.set(n,t)}De()}async function og(){if(h.core)return _n();let e=[...h.selected];if(e.length!==2)return ee("Select exactly two nodes (shift-click) for a path");let n=await de(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:I("#path-directed").checked});if(!n.found){h.pathIds=null,ee(n.message||"No path");return}ii(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),vt(),ee(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var ni=null,sg=null;function lg(){let e=1/0,n=-1/0;for(let t of sa.items.values()){let a=Jr(t);a!=null&&(a<e&&(e=a),a>n&&(n=a))}e!==1/0&&(ni=e,sg=n,h.live&&(I("#time").value=1e3,I("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,De())))}function xl(){let e=Number(I("#time").value);h.live=e>=1e3,I("#live").checked=h.live,h.timeCut=h.live||ni==null?null:ni+(sg-ni)*(e/1e3),I("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),De(),Ag()}function Px(){queueMicrotask(Tg);let e=[...h.selected][0];if(!e||!B.hasNode(e)){I("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let n=B.getNodeAttribute(e,"item");I("#details").innerHTML=`<h3>${ae(Zn(n))}</h3><p class="muted">${ae(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${Object.entries(n.properties).map(([t,a])=>`<tr><th>${ae(t)}</th><td>${ae(typeof a=="object"?JSON.stringify(a):a)}</td></tr>`).join("")}</table>
    <p class="muted small">id ${ae(e)}<br>sources: ${n.sources.map(t=>ae(t.sourceId)).join(", ")}<br>degree ${B.degree(e)}</p>${h.core?nl(e):""}`}var Nf={};function oa(e,n){Nf[e]=n,I("#status").textContent=Object.entries(Nf).map(([t,a])=>`${t}: ${a}`).join("  \xB7  ")}function wl(){let e=B.filterNodes(t=>!j.getNodeState(t).isHidden).length;I("#counts").textContent=`${e.toLocaleString()} / ${B.order.toLocaleString()} nodes \xB7 ${B.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);I("#banner").hidden=!n,n&&(I("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Ff;function ee(e){let n=I("#toast");n.textContent=e,n.hidden=!1,clearTimeout(Ff),Ff=setTimeout(()=>n.hidden=!0,3500)}var zf=performance.now(),pl=0,ml=0,Gf=performance.now(),Of=0;function cg(e){let n=e-zf;if(zf=e,h.metrics.frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,Of=e+2e3):e>Of&&(h.metrics.degraded=!1),pl+=n,ml++,e-Gf>500){h.metrics.fps=Math.round(1e3/(pl/ml)),pl=0,ml=0,Gf=e;let t=Object.entries(h.lag).map(([a,i])=>`${a} ${i.status}${i.lagMs>1500?` ${Math.round(i.lagMs/1e3)}s`:""}`).join(", ");I("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}Lx(),Ax(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?rn():h.map.hlDirty&&_g()),requestAnimationFrame(cg)}function ug(e){h.map.view&&(h.map.view.colors=qr[e]||qr.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,mt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),En(h.styleConfig,!1),I("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Ix(){I("#layout-kind").innerHTML=Mh.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),I("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,wt(),We({full:!0})},I("#relayout").onclick=()=>We({full:!0});for(let e of["incremental","animate"])I("#"+e).checked=!!h.layout[e],I("#"+e).onchange=n=>{h.layout[e]=n.target.checked,wt()};I("#layout-seed").value=h.layout.seed??1234,I("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,wt(),We({full:!0})},I("#layout-time").value=h.layout.timeProperty||"",I("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,wt(),h.layout.kind==="timeline"&&We({full:!0})},I("#layout-group").value=h.layout.groupBy||"",I("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,wt(),h.layout.kind==="community"&&We({full:!0})},I("#spacing").value=h.layout.spacing,I("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),wt()},I("#orientation").value=h.layout.orientation,I("#orientation").onchange=e=>{h.layout.orientation=e.target.value,wt(),tn(),h.layout.kind==="hierarchy"&&We({full:!0})},I("#edge-routing").value=h.layout.routing||"auto",I("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,wt(),tn()},I("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],wt(),ee(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&We({full:!0})},I("#theme").onclick=()=>ug(h.theme==="dark"?"light":"dark"),I("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?bl:El)(e.target.value),e.key==="Escape"&&(e.target.value="",ra())},I("#search-graph").onclick=()=>bl(I("#search").value),I("#pin").onclick=()=>{for(let e of h.selected)ai(e,!0);ee(`Pinned ${h.selected.size}`)},I("#unpin").onclick=()=>{for(let e of h.selected)ai(e,!1)},I("#expand").onclick=()=>h.selected.size&&jr([...h.selected]),I("#more").onclick=()=>ti&&jr(ti.ids,ti.cursor),I("#collapse").onclick=()=>h.selected.size&&rg([...h.selected]),I("#path").onclick=og,I("#undo").onclick=Bf,I("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),Qf(n.dataset.type))},I("#time").oninput=xl,I("#live").onchange=e=>{h.live=e.target.checked,h.live&&(I("#time").value=1e3,xl()),lt()},I("#style-edit").onclick=()=>{I("#style-dialog").showModal(),I("#style-json").value=JSON.stringify(h.styleConfig,null,2)},I("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(I("#style-json").value)}catch(t){I("#style-warnings").textContent="Not valid JSON: "+t.message;return}En(n)},I("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await Kf(),I("#style-json").value=JSON.stringify(h.styleConfig,null,2)},I("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-config.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&ra(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),Jf()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),Bf()),e.key==="/"&&(e.preventDefault(),I("#search").focus()))})}function wt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function Bf(){let e=h.undo.pop();if(!e)return ee("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,fg(),wt(),tn(),We({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,De()),e.kind==="collapse"&&(h.collapsed=e.collapsed,De()),e.kind==="hidden"&&(h.manualHidden=e.hidden,De()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,De())}function eo({positions:e=!1}={}){let n=j.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(B.filterNodes((a,i)=>Number.isFinite(i.x)).map(a=>[a,[+B.getNodeAttribute(a,"x").toFixed(3),+B.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,i])=>[a,{algo:i.request.algo,params:i.request.params,scope:i.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(I("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:Xh(ao(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function Mx(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);tg.push(()=>{clearTimeout(t),n()})})}var dg=e=>new Promise(n=>setTimeout(n,e));function Al(e,n=!0){j.refresh();let t=e.map(l=>j.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?j.getCamera().reset({duration:400}):j.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,i=-1/0,r=1/0,o=-1/0;for(let l of t)a=Math.min(a,l.x),i=Math.max(i,l.x),r=Math.min(r,l.y),o=Math.max(o,l.y);let s={x:(a+i)/2,y:(r+o)/2,ratio:Math.max(.08,Math.min(1.2,Math.max(i-a,o-r)*1.25)),angle:0};return n?j.getCamera().animate(s,{duration:450}):j.getCamera().setState(s)}async function hg(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,I("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let r=await de(e.style.url);En(r,!1),h.styleUrl=e.style.url}else e.style?.inline?(En(e.style.inline,!1),h.styleUrl=null):t&&En(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,I("#pm-size").checked=h.pm.size,I("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&B.forEachNode(Qe));for(let r of[...h.pinned])B.hasNode(r)&&(h.pinned.delete(r),Qe(r));for(let r of e.pinned||[])B.hasNode(r)&&(h.pinned.add(r),Qe(r));e.time&&(I("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),xl()),e.layout&&(h.layout={...Cs,...e.layout},fg()),h.selected=new Set((e.selection||[]).filter(r=>B.hasNode(r))),De(),vt(),await $x(e.map,{animate:n});let i=e.positions&&Object.keys(e.positions).length?e.positions:null;if(i){for(let[r,o]of Object.entries(i))B.hasNode(r)&&B.mergeNodeAttributes(r,{x:o[0],y:o[1],placed:!0});At=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let r=Mx();We({full:!0}),await r,h.layout.animate&&await dg((h.layout.durationMs||400)+60)}j.refresh(),e.camera?n?await j.getCamera().animate(e.camera,{duration:450}):j.getCamera().setState(e.camera):await Al(e.fit==="selection"&&h.selected.size?[...h.selected]:B.filterNodes(r=>!j.getNodeState(r).isHidden),n),tn(),Qr(),wl(),h.core&&await Nx(e.analysis)}async function Nx(e){let n=h.enc.size||h.enc.color||h.enc.edge;h.enc={size:null,color:null,edge:null};let t=new Map;for(let[a,i]of Object.entries(e||{})){if(!i?.algo)continue;let r=JSON.stringify([i.algo,i.params||{},i.scope||"all"]);t.has(r)||t.set(r,{x:i,chs:[]}),t.get(r).chs.push(a)}for(let{x:a,chs:i}of t.values())await Et(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:i});n&&!t.size&&(tn(),Ya())}function fg(){I("#layout-kind").value=h.layout.kind,I("#spacing").value=h.layout.spacing,I("#orientation").value=h.layout.orientation,I("#edge-routing").value=h.layout.routing||"auto",I("#incremental").checked=!!h.layout.incremental,I("#animate").checked=!!h.layout.animate,I("#layout-seed").value=h.layout.seed??1234,I("#layout-time").value=h.layout.timeProperty||"",I("#layout-group").value=h.layout.groupBy||""}var ri={list:[],presentations:[]};async function an(){let e=await de("/api/explore/views");ri.list=e.views,ri.presentations=e.presentations;let n=I("#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(a=>`<option value="${ae(a.id)}" ${a.id===t?"selected":""} title="${ae(a.description||"")}">${ae(a.name)}</option>`).join(""),I("#views-empty").hidden=e.views.length>0,e}async function oi(e,{animate:n=!0,updateUrl:t=!0}={}){let a=await de(`/api/explore/views/${encodeURIComponent(e)}`);if(await hg(a.state,{animate:n}),h.currentView=a,t&&!h.presenting){let i=new URL(location.href);i.searchParams.set("view",a.id),history.replaceState(null,"",i)}return I("#view-list").value=a.id,I("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function gg(e,{description:n="",positions:t=I("#view-positions").checked,id:a}={}){let i=await de("/api/explore/views",{id:a,name:e,description:n,state:eo({positions:t})});return h.currentView=i.view,await an(),I("#view-current").textContent=i.view.name,ee(`Saved view "${i.view.name}"`),i.view}async function pg(e=h.currentView?.id){if(!e)return ee("Load or save a view first");let n=await Cl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:eo({positions:I("#view-positions").checked})});return h.currentView=n.view,ee(`Updated "${n.view.name}"`),n.view}async function mg(e,n){let t=await Cl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await an(),h.currentView?.id===e&&(h.currentView=t.view,I("#view-current").textContent=n),t.view}async function vg(e){await Cl("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,I("#view-current").textContent=""),await an()}var yg=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function Cl(e,n,t){let a=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),i=await a.json().catch(()=>({}));if(!a.ok)throw new Error(i.error||a.statusText);return i}function Fx(){let e=()=>I("#view-list").value||null;I("#view-list").ondblclick=()=>e()&&oi(e()).catch(n=>ee(n.message)),I("#view-load").onclick=()=>e()?oi(e()).catch(n=>ee(n.message)):ee("Pick a view"),I("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await gg(n).catch(t=>ee(t.message))},I("#view-update").onclick=()=>pg().catch(n=>ee(n.message)),I("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",ri.list.find(a=>a.id===n)?.name||"");t&&await mg(n,t).catch(a=>ee(a.message))},I("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${ri.list.find(t=>t.id===n)?.name}"?`)&&await vg(n).catch(t=>ee(t.message))},I("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return ee("Pick a view");let t=yg(n);try{await navigator.clipboard.writeText(t),ee("Link copied: "+t)}catch{prompt("Link to this view",t)}},I("#view-export").onclick=async()=>{let n=await de("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},I("#view-import").onclick=()=>I("#view-import-file").click(),I("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let a=await de("/api/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await an(),ee(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){ee("Import failed: "+a.message)}n.target.value=""}},I("#present").onclick=()=>h.presenting?Sl():Rl(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,a=!0;t==="ArrowRight"||t==="PageDown"||t===" "?Tl(1):t==="ArrowLeft"||t==="PageUp"?Tl(-1):t==="Home"?si(0):t==="End"?si((h.present?.viewIds.length||1)-1):t==="Escape"?Sl():a=!1,a&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function Rl(e=ye.get("deck")){let n=await an(),t=e&&n.presentations.find(i=>i.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(i=>i.id)};h.presenting=!0,document.body.classList.add("presenting"),I("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},j.setSetting?.("labelDensity",.35),j.resize?.(),j.refresh();let a=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await si(a>=0?a:0):Dl(),document.body.dataset.presenting="1"}function Sl(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,I("#present").textContent="Present",h.present=null,j.setSetting?.("labelDensity",.85),j.resize?.(),j.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var Wf=Promise.resolve();function Tl(e){if(!h.present)return;let n=h.present.viewIds.length;return si(Math.max(0,Math.min(n-1,h.present.i+e)))}function si(e){return Wf=Wf.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await oi(h.present.viewIds[e],{updateUrl:!1}).catch(n=>ee(n.message)),Dl(),document.body.dataset.slide=String(e))})}function Dl(){let e=h.currentView,n=e?.state?.presenter||{};I("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",I("#present-caption").textContent=n.caption||e?.description||"",I("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",I("#present-legend").innerHTML=zx()}function zx(){let e=new Map;B.forEachNode((c,u)=>{j.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let n=h.style.legend(e),t=h.symbols?.legend?.(e)||null,a=(t?.types||n).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${ae(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),i=new Map;B.forEachEdge((c,u)=>{j.getEdgeState(c).isHidden||i.set(u.item.type,(i.get(u.item.type)||0)+1)});let o=Gx().filter(c=>i.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${ae(c.label)}</span><span class="pl-c">${i.get(c.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${ae(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${ae(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${ae(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${ae(l)}</p>`:""}`}function Gx(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(i=>({type:i.type,label:i.label||i.type,color:h.style.linkStyle({kind:"link",type:i.type,properties:{}}).color,dash:!1}));let t=[],a=new Set;for(let i of e.rules||[]){let r=i.when?.type;if(i.when?.kind!=="link"||typeof r!="string"||a.has(r)||!i.apply?.color)continue;a.add(r);let o=h.style.linkStyle({kind:"link",type:r,properties:{}});t.push({type:r,label:n[r]||r,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>di.get(e)?.dataUrl||null,legend(e){let n=h.style.symbols;if(!n)return null;let t=h.style.legend(e).map(i=>({...i,img:i.symbol?h.symbols.img(i.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(i=>({label:i.label,img:h.symbols.img(za({id:"",properties:{}},i.apply||{},n,i.fill||"#7A8599"))})).filter(i=>i.label);return{types:t,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let a=t.apply?.glyph;typeof a=="string"&&a.includes("/")&&n.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function Ox(){Fx(),await an().catch(n=>console.warn("views",n));let e=ye.get("view");e&&await oi(e,{animate:!1}).catch(n=>{ee(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&$a(h.map.mode).run&&We({full:!0})}),await Mg(),ye.get("present")==="1"&&await Rl()}window.__explore={graph:B,store:sa,S:h,get renderer(){return j},core:Fr,applyVisibility:De,applyHighlight:vt,searchView:El,searchGraph:bl,expand:jr,collapse:rg,toggleType:Qf,setTheme:ug,runLayout:We,applyStyleConfig:En,select:ia,clearSelection:ra,neighborhood:ys,findPath:og,pin:ai,captureState:eo,applyViewState:hg,loadView:oi,saveView:gg,updateView:pg,renameView:mg,deleteView:vg,refreshViews:an,enterPresenter:Rl,exitPresenter:Sl,stepSlide:Tl,goSlide:si,viewUrl:yg,views:ri,fitCamera:Al,get atlas(){return di}};async function Uf(){try{let e=[];B.forEachNode(r=>{e.length<2e4&&e.push(r)});let n=await de("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let a=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(r=>JSON.stringify(t[r])!==JSON.stringify(n.metrics[r])));a.forEach(Qe),a.size&&j?.refresh();let i=n.stats?.job||{};I("#pm-status").textContent=`Flink ${i.flinkVersion||""} \xB7 ${i.status||"?"} \xB7 ${i.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){I("#pm-status").textContent="processor: "+e.message}}async function Bx(){if((await de("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,I("#stream-metrics").hidden=!1;for(let n of["size","alerts"])I("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,B.forEachNode(Qe),j?.refresh()};await Uf(),setInterval(Uf,Number(ye.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var bg=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function Ll(){let e=new Map;B.forEachEdge((n,t,a,i)=>{t.item?.type==="RESOLVES_TO"&&e.set(a,i)}),h.er.recEntity=e,h.er.dirty=!1}function xg(){for(let n of h.er.proj)B.hasEdge(n)&&B.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;B.forEachEdge((n,t,a,i)=>{let r=t.item;if(!r||bg.has(r.type)||t.projected)return;let o=h.er.recEntity.get(a)||(B.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(i)||(B.getNodeAttribute(i,"item")?.type==="Entity"?i:null);if(!o||!s||o===s||o===a&&s===i)return;let l=`proj:${r.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:r.type,n:1})});for(let[n,t]of e){if(!B.hasNode(t.ea)||!B.hasNode(t.eb))continue;let a={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type} \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};B.addEdgeWithKey(n,t.ea,t.eb,{item:a,projected:!0}),h.er.proj.add(n),ui(n)}}function Vr(e){h.er.view=e,h.er.dirty&&Ll(),xg(),De(),j?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);Sg()}var vl=null;function Wx(e){e.some(n=>n.upserts?.some(t=>bg.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!vl&&(vl=setTimeout(()=>{vl=null,Ll(),h.er.view==="entities"&&xg(),h.er.view!=="all"&&De(),Sg()},300)))}function Sg(){let e=0,n=0,t=0;B.forEachNode((a,i)=>{i.item?.type==="Entity"&&(e++,i.item.properties?.recordCount>1&&n++)}),B.forEachEdge((a,i)=>{i.item?.type==="POSSIBLY_SAME"&&t++}),I("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var $r=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function $f(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${ae(a.level||"")}"><th>${ae(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/t*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${n&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${ae(a.a??"\u2205")} <span class="muted">vs</span> ${ae(a.b??"\u2205")}<br><span class="muted">${ae(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Tg(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(i=>B.hasNode(i)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let a=i=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=i,I("#details").append(t))};try{if(n.length===2){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return a(`<h3>Why: ${ae(c.decision)}</h3><p class="small">score <b>${$r(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<br>${ae(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${ae(c.engine||"")}</p>
        ${$f(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let i=B.getNodeAttribute(n[0],"item");if(i.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let r=await de(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=r.records.map(c=>`<tr class="er-rec" data-id="${ae(c.id)}"><td>${ae(c.dataSource)}</td><td>${ae(c.recordId)}</td><td>${ae(c.label)}</td><td class="num">${c.matchedWith?$r(c.score):"\u2013"}</td><td class="small">${ae(c.matchKey||"")}</td></tr>`).join(""),s=r.possible.map(c=>`<li><a href="#" data-goto="${ae(c.entityId)}">${ae(c.label||c.entityId)}</a> ${$r(c.score)} <span class="muted small">${ae(c.matchKey||"")}</span></li>`).join(""),l="";if(i.type!=="Entity"){let c=await de(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${ae(c.b||"\u2013")} at <b>${$r(c.score)}</b> ${ae(c.matchKey||"")}</p>${$f(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${ae(r.entity.id)}">${ae(r.entity.label)}</a> \xB7 ${ae(r.entity.entityType)} \xB7 <b>${r.entity.recordCount}</b> record${r.entity.recordCount===1?"":"s"} from ${r.entity.dataSources.map(ae).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${r.history?.length?`<h4>History</h4><ul class="small">${r.history.map(c=>`<li>${ae(c.at.slice(11,19))} ${ae(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of t.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;B.hasNode(d)&&(ia(d),Hr(d))};for(let c of t.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;B.hasNode(u)&&(h.er.view==="entities"&&Vr("all"),ia(u),Hr(u))}}catch(i){a(`<p class="muted small">entity resolution: ${ae(i.message)}</p>`)}}async function Ux(){let e=await de("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,I("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>Vr(n.dataset.v);I("#er-possible").onchange=n=>{h.er.possible=n.target.checked,De(),j?.refresh()},Ll(),Vr(h.er.view)}}window.__explore.setErView=Vr;window.__explore.erDetails=Tg;var qr={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function hi(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let a=Ls(n);return h.map.geo.set(e,{v:n.version,it:n,g:a}),a}function to(){let e=[];return B.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let a=hi(n,t.item);a&&e.push({id:n,lat:a.lat,lon:a.lon})}),e}var mt=0;function rn(){let e=performance.now();if(e-mt<200)return;mt=e,h.map.dirty=!1;let n=[],t=new Map,a=Math.max(.45,Zf(B.order));B.forEachNode((r,o)=>{if(j.getNodeState(r).isHidden)return;let s=hi(r,o.item);s&&(t.set(r,s),n.push({id:r,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||r}))});let i=[];h.map.links&&B.forEachEdge((r,o,s,l)=>{if(i.length>=3e4||j.getEdgeState(r).isHidden)return;let c=t.get(s),u=t.get(l);c&&u&&s!==l&&i.push({id:r,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,i),_g(),Pl(),ci()}function _g(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],a=B.hasNode(t)&&hi(t,B.getNodeAttribute(t,"item")),i=h.map.view.map;a&&i&&!i.getBounds().contains([a.lon,a.lat])&&i.easeTo({center:[a.lon,a.lat],duration:600})}}function Pl(){let e=h.map.view?.stats();e&&(I("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,lt())}async function no(){return h.map.view?h.map.view:h.map.loading||=(async()=>{h.map.config||=await de("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:I("#map"),config:h.map.config,basemap:ye.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:qr[h.theme]||qr.dark,symbolUrl:a=>{let i=di.cache.get(a);return i?.ready?i.dataUrl:null},onSelect:(a,i)=>a?ia(a,i):ra(),onCellSelect:(a,i,r)=>{i||h.selected.clear();for(let o of a)B.hasNode(o)&&h.selected.add(o);h.pathIds=null,vt(),I("#map-cell").textContent=`${r.kind.toUpperCase()} ${r.cell}: ${r.count} node${r.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",Il();let i=I("#layers-notice");i&&(I("#layers-notice-text").textContent=a,i.hidden=!1,pt())},onOsint:a=>Ig(a),onConvergence:a=>n1(a)});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,I("#map-basemap").value=ye.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,mt=0,rn(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(to()),document.body.dataset.mapReady="1",Ag(),t})().catch(e=>{throw h.map.loading=null,ee("Map failed to load: "+e.message),e})}async function $x(e,{animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],a=Os({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let i=I("#map-basemap")?.value;kg(a),h.map.camera=e.camera||null,wn(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await li(e.mode),a.basemap&&a.basemap!==i&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),mt=0,rn(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(to(),n),n&&await dg(500),h.map.heat&&await Kr()):await li("graph"),lt()}async function li(e,{fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&We({full:!0}),h.scale&&ot();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(I("#map").hidden=e==="graph",I("#map-section").hidden=e==="graph",j?.resize?.(),j?.refresh(),e!=="graph"){let t=await no();t.resize(),h.map.dirty=!0,mt=0,rn(),n&&t.fitTo(to())}}function wn(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),I("#map-res").min=t[0],I("#map-res").max=t[1]),I("#map-grid").value=e,I("#map-res").value=h.map.grid.resolution,I("#map-res").disabled=e==="none",I("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",I("#map-cell").textContent="",h.map.view?.setGrid(h.map.grid),h.map.heat&&Kr(),Pl()}async function Kr(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await de(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){I("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),I("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){I("#map-heat-status").textContent="heat: "+e.message}}function Hx(){for(let n of document.querySelectorAll("#view-mode button"))n.onclick=()=>li(n.dataset.m,{fit:!h.map.view}).catch(()=>{});I("#map-grid").onchange=n=>{wn(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),pt()},I("#map-res").oninput=n=>{wn(h.map.grid.kind,Number(n.target.value)),pt()},I("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),pt(),lt()},I("#map-cluster").checked=!!h.map.cluster,I("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),pt(),lt()},I("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,mt=0,pt(),lt()},I("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>B.hasNode(n)&&hi(n,B.getNodeAttribute(n,"item"))).filter(Boolean):to(),!0),I("#map-basemap").onchange=async n=>{await no(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,mt=0,rn(),Pl(),pt()},I("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&wn("h3",h.map.config?.streamGeoResolution??4),Kr(),pt(),lt()};let e=I("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,pt(),lt()}),setInterval(()=>{h.map.heat&&Kr()},Number(ye.get("heatEvery"))||2e3)}function fi(){let e={};for(let n of Jt)n.origin==="external"&&n.kind==="toggle"&&(e[n.id]=!!document.getElementById(n.control)?.checked);return e}function ao(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:I("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:fi(),osintStatus:h.map.osintStatus}}function jx(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function kg(e){if(h.map.links=e.links!==!1,I("#map-links").checked=h.map.links,h.map.points=e.points!==!1,I("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,I("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,I("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,I("#map-ports")&&(I("#map-ports").checked=h.map.ports),e.osint)for(let[n,t]of Object.entries(e.osint)){let a=Ns.get(n),i=a&&document.getElementById(a.control);i&&(i.checked=!!t)}e.basemap&&I("#map-basemap")&&(I("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",Il(),wg()}function Il(){let e=h.map.projection==="globe",n=I("#proj-flat"),t=I("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function pt(){if(h.presenting||!location?.href)return;let e=Yh(location.href,ao());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function lt(){let e=h.map.view?.stats(),n=ao(),t=jx();for(let a of Jt){let i=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(i&&i.dataset.available!=="0"){let u=Hh(a);i.dataset.search=u.search,i.title=u.title}let r=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=Fs(a,n),c=Vh(a,{live:n.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(r&&(r.textContent=c||"",r.hidden=!c),i&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(i.title=`${i.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?zs({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):zs({entry:a,on:l,count:qh(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","public-osint","reference"]){let i=document.querySelector(`[data-oncount="${a}"]`);i&&(i.textContent=`${jh(a,n,t)} on`)}}function Eg(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!a||a.hidden||a.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let a=[...t.querySelectorAll(".layer-row")].filter(i=>i.dataset.available!=="0");t.hidden=n?!a.some(i=>!i.hidden):!1}}function Vx(){lt();let e=I("#layers-search");e&&(e.oninput=()=>Eg(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let n=I("#proj-flat"),t=I("#proj-globe");n&&(n.onclick=()=>Vf("flat")),t&&(t.onclick=()=>Vf("globe"));let a=I("#layers-notice-dismiss");if(a&&(a.onclick=()=>{I("#layers-notice").hidden=!0}),t){let l=Zh({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=l.disabled,l.disabled&&(t.title=l.title)}for(let l of Jt){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{pt(),wg()})}let i=I("#convergence-toggle"),r=I("#convergence-res"),o=I("#convergence-graph"),s=()=>{t1().catch(()=>{})};i&&(i.onchange=s),r&&(r.onchange=s),o&&(o.onchange=s)}var Hf=0;async function wg(){let e=++Hf,n=I("#osint-disabled");if(h.map.externalEnabled===!1){n&&(n.hidden=!1),ci();return}let t=fi();for(let a of Jt)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!t[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let r=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Hf)return;if(r.freshness==="disabled"||r.error==="disabled"){h.map.externalEnabled=!1,n&&(n.hidden=!1,n.textContent=r.message||zh);return}h.map.osintStatus[a.id]=r,h.map.view&&h.map.view.setOsint(a.id,Rr(r.items||[],h.timeCut))}catch(i){h.map.osintStatus[a.id]={freshness:"error",error:i.message,count:0,items:[],stale:!1}}}io(),lt(),ci()}function Ag(){let e=fi();for(let n of Jt){if(n.origin!=="external"||!e[n.id])continue;let t=h.map.osintStatus?.[n.id];t&&h.map.view&&h.map.view.setOsint(n.id,Rr(t.items||[],h.timeCut))}io(),ci()}function qx(e,n){return(h.map.osintStatus?.[e]?.items||[]).find(t=>t.itemId===n)||null}function io(){let e=I("#osint-list");if(!e)return;let n=Bh(h.map.osintStatus,{toggled:fi(),timeCut:h.timeCut});if(!n.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,rf(e,{sections:n.sections.map(t=>({...t,items:t.items.map(a=>({...a,full:qx(t.id,a.itemId)||{...a,layerId:t.id}}))})),picked:h.osintPick,onToggle:(t,a)=>{a?h.osintPick.add(t):h.osintPick.delete(t),io()},onOpen:t=>Ig(t),onExtract:t=>Dg(t),model:{state:An(),handlers:Xr}})}function An(){let e=h.models.catalog||{models:[],defaults:{chat:null},backupPolicy:"ask-first",backupLabel:"Ask first",view:{groups:[]}};return{...e,activeName:h.models.activeName||e.defaults?.chat||null,exportOptIn:h.models.exportOptIn===!0,settingsOpen:h.models.settingsOpen===!0}}function Kx(){let e=An(),n=e.activeName;for(let t of e.view?.groups||[]){let a=(t.models||[]).find(i=>i.name===n);if(a)return a}return(e.models||[]).find(t=>t.name===n)||null}function nn(){let e=I("#osint-model-strip");e&&Lr(e,An(),Xr);let n=I("#models-panel");n&&I("#models-dialog")?.open&&Us(n,An(),Xr),io()}async function Xx(){try{let e=await qf("/api/explore/models","GET",null);h.models.catalog=e,h.models.activeName||(h.models.activeName=e.defaults?.chat||null),nn()}catch{}}function Cg(e){e&&(h.models.settingsOpen=!0);let n=I("#models-dialog"),t=I("#models-panel");t&&Us(t,An(),Xr),n?.showModal?.()}var Xr={onSelect:e=>{Yx(e)},onExport:e=>{h.models.exportOptIn=e===!0,nn()},onOpen:()=>Cg(!0),onToggleSettings:()=>{h.models.settingsOpen=!h.models.settingsOpen,nn()},onBackup:e=>{jf(e,An().backupModels||[])},onBackupModels:e=>{jf(An().backupPolicy||"ask-first",e)},onUseInstalled:e=>{Rg(e)},onConnect:e=>{Zx(e)},onTest:e=>{Jx(e)}};async function Yx(e){if(h.models.exportOptIn=!1,!e){nn();return}if(e.startsWith("installed:")){await Rg(e.slice(10));return}h.models.activeName=e;try{h.models.catalog=await qf("/api/explore/models/default","PUT",{chat:e}),h.models.activeName=h.models.catalog.defaults?.chat||e}catch(n){ee(n.message)}nn()}async function jf(e,n){try{h.models.catalog=await de("/api/explore/models",{action:"backup",backupPolicy:e||"ask-first",backupModels:n||[]}),nn()}catch(t){ee(t.message)}}async function Rg(e){h.models.exportOptIn=!1;try{h.models.catalog=await de("/api/explore/models",{action:"use-installed",model:e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||null,ee(`Using Ollama / ${e}`),nn()}catch(n){ee(n.message)}}async function Zx(e){try{h.models.catalog=await de("/api/explore/models",{action:"upsert",...e,saveDefault:!0}),h.models.activeName=h.models.catalog.defaults?.chat||h.models.activeName,h.models.exportOptIn=!1,ee("Model saved. A key stays in the environment or the secret store."),nn()}catch(n){ee(n.message)}}async function Jx(e){try{let n=await de("/api/explore/models/test",{name:e||h.models.activeName});ee(n.message||(n.keyConfigured?"Key detected":"Checked"))}catch(n){ee(n.message)}}async function Dg(e){let n=e?.length?e:Hs(h.osintPick);if(!n.length||n.length>10){ee("Select 1 to 10 OSINT items");return}let t=Kx();if(t?.locality==="remote"&&h.models.exportOptIn!==!0){ee("This model is remote. Tick Allow sending cached article text to this remote model.");return}let a={items:n,exportOptIn:t?.locality==="remote"&&h.models.exportOptIn===!0};t?.name&&!String(t.name).startsWith("installed:")&&(a.model=t.name);try{await de("/api/explore/osint/extract",a),await Lg(),ee(`Staged ${n.length} OSINT item${n.length===1?"":"s"} for review`)}catch(i){ee(i.message)}}async function Lg(){let e=I("#osint-extract-drawer");if(!e)return;let n=await de("/api/explore/osint/extracts");e.hidden=!1,of(e,n,async t=>{try{let a=await de("/api/explore/osint/extracts/review",t);t.decision==="accept"&&await Qx(a),await Lg()}catch(a){ee(a.message)}})}async function Qx(e){if(h.sessionId)try{kl(await de(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(mt=0,rn());let n=e?.entities?.length||0;ee(n?`Accepted ${n} ${n===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function Ml(){return!!I("#convergence-toggle")?.checked}function e1(){if(!I("#convergence-graph")?.checked||!j?.getNodeState)return[];let e=[];return B.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let a=hi(n,t.item);if(!a)return;let i=Jr(t.item);e.push({itemId:n,title:Zn(t.item),time:i==null?null:new Date(i).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function t1(){Ml()&&!h.map.view&&await no(),ci()}function ci(){if(!Ml()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),Yr();return}let n=h.map.view;if(!n?.evaluateConvergence)return;let t=fi(),a=h.map.externalEnabled!==!1,i={},r={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))r[l]=c?.items||[];for(let[l,c]of Object.entries(t))i[l]=a&&c===!0;let o=n.evaluateConvergence({on:!0,byLayer:r,enabled:i,graphNodes:e1(),includeGraph:!!I("#convergence-graph")?.checked,resolution:Number(I("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:ni}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.convergenceDrawn=!0,s!==h.map.convergenceSig&&(h.map.convergenceSig=s,n.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=null),Yr(),Nl())}function Yr(){let e=I("#convergence-list"),n=document.querySelector('[data-oncount="convergence"]'),t=Ml(),a=t?h.map.convergence?.flags||[]:[];if(n&&(n.textContent=t?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!t){e.hidden=!0,Pg();return}if(e.hidden=!1,!a.length){let r=document.createElement("p");r.className="muted",r.textContent="No flagged cells",e.append(r);return}let i=document.createElement("ul");for(let r of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${r.priority} \xB7 score ${r.score} \xB7 ${r.cell}`,h.map.convergenceCell===r.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=r.cell,Yr(),Nl()},o.append(s),i.append(o)}e.append(i)}function Pg(){let e=I("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function n1(e){h.map.convergenceCell=e,Yr(),Nl()}function Nl(){let e=I("#convergence-card"),n=(h.map.convergence?.flags||[]).find(r=>r.cell===h.map.convergenceCell);if(!e||!n||!h.map.view?.describeConvergence){n||Pg();return}let t=h.map.view.describeConvergence(n);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${t.cell}`;let i=document.createElement("p");if(i.textContent=`${t.priority} \xB7 score ${t.score}`,e.append(a,i),t.externalLabel){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.externalLabel,e.append(r)}if(t.trust){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.trust,e.append(r)}for(let r of t.groups||[]){let o=document.createElement("p");o.textContent=r.label,e.append(o);let s=document.createElement("ul");for(let l of r.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function Ig(e){let n=Oh(e,h.selected).card,t=I("#osint-card");if(!t)return;t.hidden=!1,t.replaceChildren();let a=document.createElement("strong");a.textContent=n.title;let i=document.createElement("p");i.textContent=[n.provider,n.time,n.license,n.attribution].filter(Boolean).join(" \xB7 ");let r=document.createElement("p");if(r.className="osint-untrusted",r.textContent=n.label,t.append(a,i,r),n.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=n.locationLabel,t.append(s)}if(n.link){let s=document.createElement("a");s.href=n.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=n.link,t.append(s)}let o=I("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>Dg([{layerId:e.layerId,itemId:e.itemId}]))}async function Vf(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",Il(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),pt())}async function Mg(){if(!h.map.urlPending)return;h.map.urlPending=!1;let e=Gs(ye);if(!e.hasLayers&&e.proj==null)return;let n=[],t=Os({saved:ao(),url:e,webgl:h.map.webgl!==!1,warnings:n});ye.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(ye.get("res")))&&(t.grid.resolution=Number(ye.get("res"))),h.map.layerWarnings=n;let a=I("#map-basemap")?.value;kg(t),wn(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==a&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,mt=0,rn()),lt()}async function a1(){if(h.map.webgl=Jh(),Hx(),Vx(),Qh().catch(()=>{}),h.map.config=await de("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(I("#map-heat-row").hidden=!1,I("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=I("#map-ports-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=Gs(ye);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=ye.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,resolution:Number(ye.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}wn(h.map.grid.kind,h.map.grid.resolution),ye.get("view")||await Mg(),h.map.mode!=="graph"?await li(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",lt(),Eg(I("#layers-search")?.value||"")}window.__explore.setMapMode=li;window.__explore.setGrid=wn;window.__explore.ensureMap=no;window.__explore.mapSync=()=>{mt=0,rn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){await Kf(),I("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",_l(),Ix();let n=await de("/api/explore/core/config").catch(()=>null);Xs({config:n,S:h,graph:B,store:sa,api:de,toast:ee,setStatus:oa,addItems:ii,applyVisibility:De,applyHighlight:vt,restyleNode:Qe,restyleEdge:ui,restyleAll:tn,select:ia,clearSelection:ra,selectAllVisible:Jf,pin:ai,fitCamera:Al,focusNode:Hr,runLayout:We,captureState:eo,refreshViews:()=>an(),renderer:()=>j,label:s=>Zn(B.getNodeAttribute(s,"item"))}),Ef({config:n,S:h,graph:B,api:de,toast:ee,setStatus:oa,applyVisibility:De,addItems:ii,animateTo:ag,renderer:()=>j,core:Fr}),window.__explore.scale=Gr;let t=ye.get("scope")||n?.scope||"auto";if(h.core.scope=t==="focus"||t==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await Rx(),h.core.scope==="focus"){let s=ye.get("seeds")?.split(",").filter(Boolean)||[];s.length?await Je(s,{hops:Number(ye.get("hops")||1),maxNodes:Number(ye.get("max")||I("#expand-limit").value||500),quiet:!0}):ee(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Ka()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||B.order>h.scale.autoAbove))&&await Qa(),na(),h.scale.bundle.on&&Wr(!0),Bx().catch(s=>console.warn("processor overlay",s)),await Ux().catch(s=>console.warn("entity resolution",s)),requestAnimationFrame(cg),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",await a1().catch(s=>console.warn("map",s)),document.body.dataset.mapInit="1";let a=()=>Cg(!1),i=I("#models-brain");i&&(i.onclick=a);let r=I("#models-layers");r&&(r.onclick=a);let o=I("#models-close");o&&(o.onclick=()=>I("#models-dialog")?.close?.()),Xx(),await Ox(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),ee("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
