var Vf=Object.create;var Ui=Object.defineProperty;var qf=Object.getOwnPropertyDescriptor;var Xf=Object.getOwnPropertyNames;var Kf=Object.getPrototypeOf,Yf=Object.prototype.hasOwnProperty;var Ie=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Zf=(e,n)=>{for(var t in n)Ui(e,t,{get:n[t],enumerable:!0})},Qf=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Xf(n))!Yf.call(e,r)&&r!==t&&Ui(e,r,{get:()=>n[r],enumerable:!(a=qf(n,r))||a.enumerable});return e};var Ue=(e,n,t)=>(t=e!=null?Vf(Kf(e)):{},Qf(n||!e||!e.__esModule?Ui(t,"default",{value:e,enumerable:!0}):t,e));var zt=Ie((Bx,$i)=>{"use strict";var Tn=typeof Reflect=="object"?Reflect:null,ul=Tn&&typeof Tn.apply=="function"?Tn.apply:function(n,t,a){return Function.prototype.apply.call(n,t,a)},er;Tn&&typeof Tn.ownKeys=="function"?er=Tn.ownKeys:Object.getOwnPropertySymbols?er=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:er=function(n){return Object.getOwnPropertyNames(n)};function Jf(e){console&&console.warn&&console.warn(e)}var dl=Number.isNaN||function(n){return n!==n};function ge(){ge.init.call(this)}$i.exports=ge;$i.exports.once=ag;ge.EventEmitter=ge;ge.prototype._events=void 0;ge.prototype._eventsCount=0;ge.prototype._maxListeners=void 0;var cl=10;function tr(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(ge,"defaultMaxListeners",{enumerable:!0,get:function(){return cl},set:function(e){if(typeof e!="number"||e<0||dl(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");cl=e}});ge.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ge.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||dl(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function hl(e){return e._maxListeners===void 0?ge.defaultMaxListeners:e._maxListeners}ge.prototype.getMaxListeners=function(){return hl(this)};ge.prototype.emit=function(n){for(var t=[],a=1;a<arguments.length;a++)t.push(arguments[a]);var r=n==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[n];if(l===void 0)return!1;if(typeof l=="function")ul(l,this,t);else for(var u=l.length,d=vl(l,u),a=0;a<u;++a)ul(d[a],this,t);return!0};function fl(e,n,t,a){var r,i,o;if(tr(t),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),i=e._events),o=i[n]),o===void 0)o=i[n]=t,++e._eventsCount;else if(typeof o=="function"?o=i[n]=a?[t,o]:[o,t]:a?o.unshift(t):o.push(t),r=hl(e),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,Jf(s)}return e}ge.prototype.addListener=function(n,t){return fl(this,n,t,!1)};ge.prototype.on=ge.prototype.addListener;ge.prototype.prependListener=function(n,t){return fl(this,n,t,!0)};function eg(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function gl(e,n,t){var a={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},r=eg.bind(a);return r.listener=t,a.wrapFn=r,r}ge.prototype.once=function(n,t){return tr(t),this.on(n,gl(this,n,t)),this};ge.prototype.prependOnceListener=function(n,t){return tr(t),this.prependListener(n,gl(this,n,t)),this};ge.prototype.removeListener=function(n,t){var a,r,i,o,s;if(tr(t),r=this._events,r===void 0)return this;if(a=r[n],a===void 0)return this;if(a===t||a.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete r[n],r.removeListener&&this.emit("removeListener",n,a.listener||t));else if(typeof a!="function"){for(i=-1,o=a.length-1;o>=0;o--)if(a[o]===t||a[o].listener===t){s=a[o].listener,i=o;break}if(i<0)return this;i===0?a.shift():tg(a,i),a.length===1&&(r[n]=a[0]),r.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};ge.prototype.off=ge.prototype.removeListener;ge.prototype.removeAllListeners=function(n){var t,a,r;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[n]),this;if(arguments.length===0){var i=Object.keys(a),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=a[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(r=t.length-1;r>=0;r--)this.removeListener(n,t[r]);return this};function pl(e,n,t){var a=e._events;if(a===void 0)return[];var r=a[n];return r===void 0?[]:typeof r=="function"?t?[r.listener||r]:[r]:t?ng(r):vl(r,r.length)}ge.prototype.listeners=function(n){return pl(this,n,!0)};ge.prototype.rawListeners=function(n){return pl(this,n,!1)};ge.listenerCount=function(e,n){return typeof e.listenerCount=="function"?e.listenerCount(n):ml.call(e,n)};ge.prototype.listenerCount=ml;function ml(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ge.prototype.eventNames=function(){return this._eventsCount>0?er(this._events):[]};function vl(e,n){for(var t=new Array(n),a=0;a<n;++a)t[a]=e[a];return t}function tg(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function ng(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function ag(e,n){return new Promise(function(t,a){function r(o){e.removeListener(n,i),a(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",r),t([].slice.call(arguments))}yl(e,n,i,{once:!0}),n!=="error"&&rg(e,r,{once:!0})})}function rg(e,n,t){typeof e.on=="function"&&yl(e,"error",n,t)}function yl(e,n,t,a){if(typeof e.on=="function")a.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function r(i){a.once&&e.removeEventListener(n,r),t(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var rn=Ie((e0,au)=>{au.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var ns=Ie(ui=>{function tb(e){return typeof e!="number"||isNaN(e)?1:e}function nb(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return r(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i),t}function Td(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var r=function(o){return a(o[e])},i=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=r,t.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return r(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,u,d,c,f){return a(e(o,s,l,u,d,c,f))},t.fromPartialEntry=function(o,s,l,u){return a(e(o,s,l,u))},t.fromMinimalEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i,t.fromMinimalEntry=i),t}ui.createNodeValueGetter=nb;ui.createEdgeValueGetter=Td;ui.createEdgeWeightGetter=function(e){return Td(e,tb)}});var Dd=Ie((m_,Rd)=>{var Ae=0,xe=1,ue=2,ce=3,Ft=4,Mt=5,he=6,Ed=7,ci=8,wd=9,ab=0,rb=1,ib=2,Le=0,at=1,Ge=2,pn=3,Vt=4,Se=5,We=6,vt=7,yt=8,Ad=3,dt=10,ob=3,Ne=9,as=10;Rd.exports=function(n,t,a){var r,i,o,s,l,u,d,c,f,g,p=t.length,y=a.length,v=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,x,b,T,_,E,A,w,S=[];for(o=0;o<p;o+=dt)t[o+Ft]=t[o+ue],t[o+Mt]=t[o+ce],t[o+ue]=0,t[o+ce]=0;if(n.outboundAttractionDistribution){for(x=0,o=0;o<p;o+=dt)x+=t[o+he];x/=p/dt}if(n.barnesHutOptimize){var k=1/0,P=-1/0,D=1/0,L=-1/0,R,I,G;for(o=0;o<p;o+=dt)k=Math.min(k,t[o+Ae]),P=Math.max(P,t[o+Ae]),D=Math.min(D,t[o+xe]),L=Math.max(L,t[o+xe]);var z=P-k,M=L-D;for(z>M?(D-=(z-M)/2,L=D+z):(k-=(M-z)/2,P=k+M),S[0+Le]=-1,S[0+at]=(k+P)/2,S[0+Ge]=(D+L)/2,S[0+pn]=Math.max(P-k,L-D),S[0+Vt]=-1,S[0+Se]=-1,S[0+We]=0,S[0+vt]=0,S[0+yt]=0,r=1,o=0;o<p;o+=dt)for(i=0,G=Ad;;)if(S[i+Se]>=0){t[o+Ae]<S[i+at]?t[o+xe]<S[i+Ge]?R=S[i+Se]:R=S[i+Se]+Ne:t[o+xe]<S[i+Ge]?R=S[i+Se]+Ne*2:R=S[i+Se]+Ne*3,S[i+vt]=(S[i+vt]*S[i+We]+t[o+Ae]*t[o+he])/(S[i+We]+t[o+he]),S[i+yt]=(S[i+yt]*S[i+We]+t[o+xe]*t[o+he])/(S[i+We]+t[o+he]),S[i+We]+=t[o+he],i=R;continue}else if(S[i+Le]<0){S[i+Le]=o;break}else{if(S[i+Se]=r*Ne,c=S[i+pn]/2,f=S[i+Se],S[f+Le]=-1,S[f+at]=S[i+at]-c,S[f+Ge]=S[i+Ge]-c,S[f+pn]=c,S[f+Vt]=f+Ne,S[f+Se]=-1,S[f+We]=0,S[f+vt]=0,S[f+yt]=0,f+=Ne,S[f+Le]=-1,S[f+at]=S[i+at]-c,S[f+Ge]=S[i+Ge]+c,S[f+pn]=c,S[f+Vt]=f+Ne,S[f+Se]=-1,S[f+We]=0,S[f+vt]=0,S[f+yt]=0,f+=Ne,S[f+Le]=-1,S[f+at]=S[i+at]+c,S[f+Ge]=S[i+Ge]-c,S[f+pn]=c,S[f+Vt]=f+Ne,S[f+Se]=-1,S[f+We]=0,S[f+vt]=0,S[f+yt]=0,f+=Ne,S[f+Le]=-1,S[f+at]=S[i+at]+c,S[f+Ge]=S[i+Ge]+c,S[f+pn]=c,S[f+Vt]=S[i+Vt],S[f+Se]=-1,S[f+We]=0,S[f+vt]=0,S[f+yt]=0,r+=4,t[S[i+Le]+Ae]<S[i+at]?t[S[i+Le]+xe]<S[i+Ge]?R=S[i+Se]:R=S[i+Se]+Ne:t[S[i+Le]+xe]<S[i+Ge]?R=S[i+Se]+Ne*2:R=S[i+Se]+Ne*3,S[i+We]=t[S[i+Le]+he],S[i+vt]=t[S[i+Le]+Ae],S[i+yt]=t[S[i+Le]+xe],S[R+Le]=S[i+Le],S[i+Le]=-1,t[o+Ae]<S[i+at]?t[o+xe]<S[i+Ge]?I=S[i+Se]:I=S[i+Se]+Ne:t[o+xe]<S[i+Ge]?I=S[i+Se]+Ne*2:I=S[i+Se]+Ne*3,R===I)if(G--){i=R;continue}else{G=Ad;break}S[I+Le]=o;break}}if(n.barnesHutOptimize)for(b=n.scalingRatio,o=0;o<p;o+=dt)for(i=0;;)if(S[i+Se]>=0)if(A=Math.pow(t[o+Ae]-S[i+vt],2)+Math.pow(t[o+xe]-S[i+yt],2),g=S[i+pn],4*g*g/A<m){if(T=t[o+Ae]-S[i+vt],_=t[o+xe]-S[i+yt],v===!0?A>0?(w=b*t[o+he]*S[i+We]/A,t[o+ue]+=T*w,t[o+ce]+=_*w):A<0&&(w=-b*t[o+he]*S[i+We]/Math.sqrt(A),t[o+ue]+=T*w,t[o+ce]+=_*w):A>0&&(w=b*t[o+he]*S[i+We]/A,t[o+ue]+=T*w,t[o+ce]+=_*w),i=S[i+Vt],i<0)break;continue}else{i=S[i+Se];continue}else{if(u=S[i+Le],u>=0&&u!==o&&(T=t[o+Ae]-t[u+Ae],_=t[o+xe]-t[u+xe],A=T*T+_*_,v===!0?A>0?(w=b*t[o+he]*t[u+he]/A,t[o+ue]+=T*w,t[o+ce]+=_*w):A<0&&(w=-b*t[o+he]*t[u+he]/Math.sqrt(A),t[o+ue]+=T*w,t[o+ce]+=_*w):A>0&&(w=b*t[o+he]*t[u+he]/A,t[o+ue]+=T*w,t[o+ce]+=_*w)),i=S[i+Vt],i<0)break;continue}else for(b=n.scalingRatio,s=0;s<p;s+=dt)for(l=0;l<s;l+=dt)T=t[s+Ae]-t[l+Ae],_=t[s+xe]-t[l+xe],v===!0?(A=Math.sqrt(T*T+_*_)-t[s+ci]-t[l+ci],A>0?(w=b*t[s+he]*t[l+he]/A/A,t[s+ue]+=T*w,t[s+ce]+=_*w,t[l+ue]-=T*w,t[l+ce]-=_*w):A<0&&(w=100*b*t[s+he]*t[l+he],t[s+ue]+=T*w,t[s+ce]+=_*w,t[l+ue]-=T*w,t[l+ce]-=_*w)):(A=Math.sqrt(T*T+_*_),A>0&&(w=b*t[s+he]*t[l+he]/A/A,t[s+ue]+=T*w,t[s+ce]+=_*w,t[l+ue]-=T*w,t[l+ce]-=_*w));for(f=n.gravity/n.scalingRatio,b=n.scalingRatio,o=0;o<p;o+=dt)w=0,T=t[o+Ae],_=t[o+xe],A=Math.sqrt(Math.pow(T,2)+Math.pow(_,2)),n.strongGravityMode?A>0&&(w=b*t[o+he]*f):A>0&&(w=b*t[o+he]*f/A),t[o+ue]-=T*w,t[o+ce]-=_*w;for(b=1*(n.outboundAttractionDistribution?x:1),d=0;d<y;d+=ob)s=a[d+ab],l=a[d+rb],c=a[d+ib],E=Math.pow(c,n.edgeWeightInfluence),T=t[s+Ae]-t[l+Ae],_=t[s+xe]-t[l+xe],v===!0?(A=Math.sqrt(T*T+_*_)-t[s+ci]-t[l+ci],n.linLogMode?n.outboundAttractionDistribution?A>0&&(w=-b*E*Math.log(1+A)/A/t[s+he]):A>0&&(w=-b*E*Math.log(1+A)/A):n.outboundAttractionDistribution?A>0&&(w=-b*E/t[s+he]):A>0&&(w=-b*E)):(A=Math.sqrt(Math.pow(T,2)+Math.pow(_,2)),n.linLogMode?n.outboundAttractionDistribution?A>0&&(w=-b*E*Math.log(1+A)/A/t[s+he]):A>0&&(w=-b*E*Math.log(1+A)/A):n.outboundAttractionDistribution?(A=1,w=-b*E/t[s+he]):(A=1,w=-b*E)),A>0&&(t[s+ue]+=T*w,t[s+ce]+=_*w,t[l+ue]-=T*w,t[l+ce]-=_*w);var N,B,X,V,te,Q;if(v===!0)for(o=0;o<p;o+=dt)t[o+wd]!==1&&(N=Math.sqrt(Math.pow(t[o+ue],2)+Math.pow(t[o+ce],2)),N>as&&(t[o+ue]=t[o+ue]*as/N,t[o+ce]=t[o+ce]*as/N),B=t[o+he]*Math.sqrt((t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])+(t[o+Mt]-t[o+ce])*(t[o+Mt]-t[o+ce])),X=Math.sqrt((t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue])+(t[o+Mt]+t[o+ce])*(t[o+Mt]+t[o+ce]))/2,V=.1*Math.log(1+X)/(1+Math.sqrt(B)),te=t[o+Ae]+t[o+ue]*(V/n.slowDown),t[o+Ae]=te,Q=t[o+xe]+t[o+ce]*(V/n.slowDown),t[o+xe]=Q);else for(o=0;o<p;o+=dt)t[o+wd]!==1&&(B=t[o+he]*Math.sqrt((t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])+(t[o+Mt]-t[o+ce])*(t[o+Mt]-t[o+ce])),X=Math.sqrt((t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue])+(t[o+Mt]+t[o+ce])*(t[o+Mt]+t[o+ce]))/2,V=t[o+Ed]*Math.log(1+X)/(1+Math.sqrt(B)),t[o+Ed]=Math.min(1,Math.sqrt(V*(Math.pow(t[o+ue],2)+Math.pow(t[o+ce],2))/(1+Math.sqrt(B)))),te=t[o+Ae]+t[o+ue]*(V/n.slowDown),t[o+Ae]=te,Q=t[o+xe]+t[o+ce]*(V/n.slowDown),t[o+xe]=Q);return{}}});var Cd=Ie(qt=>{var Fa=10,kd=3;qt.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,a,r;for(t=0,r=n.length;t<r;t++)if(n[t])for(a in n[t])e[a]=n[t][a];return e};qt.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};qt.graphToByteArrays=function(e,n){var t=e.order,a=e.size,r={},i,o=new Float32Array(t*Fa),s=new Float32Array(a*kd);return i=0,e.forEachNode(function(l,u){r[l]=i,o[i]=u.x,o[i+1]=u.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=u.size||1,o[i+9]=u.fixed?1:0,i+=Fa}),i=0,e.forEachEdge(function(l,u,d,c,f,g,p){var y=r[d],v=r[c],m=n(l,u,d,c,f,g,p);o[y+6]+=m,o[v+6]+=m,s[i]=y,s[i+1]=v,s[i+2]=m,i+=kd}),{nodes:o,edges:s}};qt.assignLayoutChanges=function(e,n,t){var a=0;e.updateEachNodeAttributes(function(r,i){return i.x=n[a],i.y=n[a+1],a+=Fa,t?t(r,i):i})};qt.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(a,r){n[t]=r.x,n[t+1]=r.y,t+=Fa})};qt.collectLayoutChanges=function(e,n,t){for(var a=e.nodes(),r={},i=0,o=0,s=n.length;i<s;i+=Fa){if(t){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=n[i],l.y=n[i+1],l=t(a[o],l),r[a[o]]={x:l.x,y:l.y}}else r[a[o]]={x:n[i],y:n[i+1]};o++}return r};qt.createWorker=function(n){var t=window.URL||window.webkitURL,a=n.toString(),r=t.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return t.revokeObjectURL(r),i}});var Pd=Ie((y_,Ld)=>{Ld.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var is=Ie((b_,Fd)=>{var sb=rn(),lb=ns().createEdgeWeightGetter,ub=Dd(),Ma=Cd(),cb=Pd();function Id(e,n,t){if(!sb(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var a=t.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=lb("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,i=typeof t.outputReducer=="function"?t.outputReducer:null,o=Ma.assign({},cb,t.settings),s=Ma.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Ma.graphToByteArrays(n,r),u;for(u=0;u<a;u++)ub(o,l.nodes,l.edges);if(e){Ma.assignLayoutChanges(n,l.nodes,i);return}return Ma.collectLayoutChanges(n,l.nodes)}function db(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var rs=Id.bind(null,!1);rs.assign=Id.bind(null,!0);rs.inferSettings=db;Fd.exports=rs});var os=Ie((x_,Nd)=>{function hb(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function Md(e,n){e=e||{};var t={};for(var a in n){var r=e[a],i=n[a];if(!hb(i)){t[a]=Md(r,i);continue}r===void 0?t[a]=i:t[a]=r}return t}Nd.exports=Md});var Gd=Ie((__,zd)=>{var fb=rn();zd.exports=function(n){if(!fb(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var ss=Ie((S_,Od)=>{function bt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(bt.prototype[Symbol.iterator]=function(){return this});bt.of=function(){var e=arguments,n=e.length,t=0;return new bt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};bt.empty=function(){var e=new bt(function(){return{done:!0}});return e};bt.fromSequence=function(e){var n=0,t=e.length;return new bt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};bt.is=function(e){return e instanceof bt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};Od.exports=bt});var di=Ie(xt=>{var gb=Math.pow(2,8)-1,pb=Math.pow(2,16)-1,mb=Math.pow(2,32)-1,vb=Math.pow(2,7)-1,yb=Math.pow(2,15)-1,bb=Math.pow(2,31)-1;xt.getPointerArray=function(e){var n=e-1;if(n<=gb)return Uint8Array;if(n<=pb)return Uint16Array;if(n<=mb)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};xt.getSignedPointerArray=function(e){var n=e-1;return n<=vb?Int8Array:n<=yb?Int16Array:n<=bb?Int32Array:Float64Array};xt.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var xb={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};xt.getMinimalRepresentation=function(e,n){var t=null,a=0,r,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],i=xt.getNumberType(o),r=xb[i.name],r>a&&(a=r,t=i);return t};xt.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};xt.concat=function(){var e=0,n,t,a;for(n=0,a=arguments.length;n<a;n++)e+=arguments[n].length;var r=new arguments[0].constructor(e);for(n=0,t=0;n<a;n++)r.set(arguments[n],t),t+=arguments[n].length;return r};xt.indices=function(e){for(var n=xt.getPointerArray(e),t=new n(e),a=0;a<e;a++)t[a]=a;return t}});var Wd=Ie((E_,Bd)=>{var ls=ss(),_b=di().getPointerArray;function ze(e,n){arguments.length<2&&(n=e,e=Array);var t=_b(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}ze.prototype.clear=function(){this.size=0};ze.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};ze.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};ze.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};ze.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.sparse[n]=this.sparse[e],this.size--,!0)};ze.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};ze.prototype.keys=function(){var e=this.size,n=this.dense,t=0;return new ls(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};ze.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new ls(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};ze.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,a=0;return new ls(function(){if(a<e){var r=[n[a],t[a]];return a++,{value:r}}return{done:!0}})};typeof Symbol<"u"&&(ze.prototype[Symbol.iterator]=ze.prototype.entries);ze.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);return Object.defineProperty(e,"constructor",{value:ze,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(ze.prototype[Symbol.for("nodejs.util.inspect.custom")]=ze.prototype.inspect);Bd.exports=ze});var $d=Ie((w_,Ud)=>{var Sb=ss(),Tb=di().getPointerArray;function Ke(e){var n=Tb(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}Ke.prototype.clear=function(){this.start=0,this.size=0};Ke.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};Ke.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};Ke.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};Ke.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.capacity,a=this.size,r=this.start,i=0;i<a;)e.call(n,this.dense[r],i,this),r++,i++,r===t&&(r=0)};Ke.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,a=this.start,r=0;return new Sb(function(){if(r>=t)return{done:!0};var i=e[a];return a++,r++,a===n&&(a=0),{value:i,done:!1}})};typeof Symbol<"u"&&(Ke.prototype[Symbol.iterator]=Ke.prototype.values);Ke.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:Ke,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(Ke.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ke.prototype.inspect);Ud.exports=Ke});var qd=Ie((A_,Vd)=>{function Hd(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var jd=Hd(Math.random);jd.createRandomIndex=Hd;Vd.exports=jd});var Qd=Ie(us=>{var Xt=di(),Xd=os(),Kd=ns().createEdgeWeightGetter,Yd=Symbol.for("nodejs.util.inspect.custom"),Zd={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Te(e,n){n=Xd(n,Zd);var t=n.resolution,a=Kd(n.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Xt.getPointerArray(r),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},u,d=0,c=0,f=this;e.forEachNode(function(g){f.nodes[d]=g,l[g]=d,c+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[d]=c,f.belongings[d]=d,f.counts[d]=1,d++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(u=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=u,y===v)f.totalWeights[y]+=u*2,f.loops[y]=u*2;else{f.totalWeights[y]+=u,f.totalWeights[v]+=u;var T=--f.starts[y],_=--f.starts[v];f.neighborhood[T]=v,f.neighborhood[_]=y,f.weights[T]=u,f.weights[_]=u}}),this.starts[d]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Te.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var a=this.unused[--this.U],r=this.loops[e];return this.totalWeights[t]-=n+r,this.totalWeights[a]+=n+r,this.belongings[e]=a,this.counts[t]--,this.counts[a]++,a};Te.prototype.move=function(e,n,t){var a=this.belongings[e],r=this.loops[e];this.totalWeights[a]-=n+r,this.totalWeights[t]+=n+r,this.belongings[e]=t;var i=this.counts[a]--===1;this.counts[t]++,i&&(this.unused[this.U++]=a)};Te.prototype.computeNodeDegree=function(e){var n,t,a,r=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],r+=a;return r};Te.prototype.expensiveIsolate=function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};Te.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};Te.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,r=0,i,o,s,l,u,d,c,f,g;for(i=0,s=this.C;i<s;i++)d=this.belongings[i],d in n||(n[d]=a,e[a]={adj:{},totalWeights:this.totalWeights[d],internalWeights:0},a++),this.belongings[i]=n[d];var p,y;if(this.keepDendrogram){for(p=this.dendrogram[this.level],y=new(Xt.getPointerArray(a))(t),i=0;i<t;i++)y[i]=this.belongings[p[i]];this.dendrogram.push(y)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(d=this.belongings[i],f=e[d],g=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(u=this.neighborhood[o],c=this.belongings[u],d===c){f.internalWeights+=this.weights[o];continue}c in g||(g[c]=0),g[c]+=this.weights[o]}for(this.C=a,u=0,d=0;d<a;d++){f=e[d],g=f.adj,d=+d,this.totalWeights[d]=f.totalWeights,this.loops[d]=f.internalWeights,this.counts[d]=1,this.starts[d]=u,this.belongings[d]=d;for(c in g)this.neighborhood[u]=+c,this.weights[u]=g[c],r++,u++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,n};Te.prototype.modularity=function(){var e,n,t,a,r,i=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],r=this.starts[t+1];a<r;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)i+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return i};Te.prototype.delta=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t/r-i*n*this.resolution/(2*r*r)};Te.prototype.deltaWithOwnCommunity=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t/r-(i-n)*n*this.resolution/(2*r*r)};Te.prototype.fastDelta=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t-n*i*this.resolution/(2*r)};Te.prototype.fastDeltaWithOwnCommunity=function(e,n,t,a){var r=this.M,i=this.totalWeights[a];return n+=this.loops[e],t-n*(i-n)*this.resolution/(2*r)};Te.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Te.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),n};Te.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,r;for(a=0,r=t.length;a<r;a++)n[this.nodes[a]]=t[a];return n};Te.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,a,r;for(a=0,r=t.length;a<r;a++)this.graph.setNodeAttribute(this.nodes[a],e,t[a])};Te.prototype[Yd]=function(){var e={};Object.defineProperty(e,"constructor",{value:Te,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],a=this;return n.forEach(function(r){e[r]=a[r].slice(0,e.E)}),t.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function Re(e,n){n=Xd(n,Zd);var t=n.resolution,a=Kd(n.getEdgeWeight).fromEntry,r=(e.size-e.selfLoopCount)*2,i=Xt.getPointerArray(r),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=r,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(r),this.weights=new s(r),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},u,d=0,c=0,f=this;e.forEachNode(function(g){f.nodes[d]=g,l[g]=d,c+=e.outDegreeWithoutSelfLoops(g),f.starts[d]=c,c+=e.inDegreeWithoutSelfLoops(g),f.offsets[d]=c,f.belongings[d]=d,f.counts[d]=1,d++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(u=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=u,y===v)f.loops[y]+=u,f.totalInWeights[y]+=u,f.totalOutWeights[y]+=u;else{f.totalOutWeights[y]+=u,f.totalInWeights[v]+=u;var T=--f.starts[y],_=--f.offsets[v];f.neighborhood[T]=v,f.neighborhood[_]=y,f.weights[T]=u,f.weights[_]=u}}),this.starts[d]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Re.prototype.bounds=Te.prototype.bounds;Re.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};Re.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};Re.prototype.project=Te.prototype.project;Re.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(r){return e.nodes[r]})}),n};Re.prototype.projectOut=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(r){return e.nodes[r]})}),n};Re.prototype.isolate=function(e,n,t){var a=this.belongings[e];if(this.counts[a]===1)return a;var r=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[a]-=n+i,this.totalInWeights[r]+=n+i,this.totalOutWeights[a]-=t+i,this.totalOutWeights[r]+=t+i,this.belongings[e]=r,this.counts[a]--,this.counts[r]++,r};Re.prototype.move=function(e,n,t,a){var r=this.belongings[e],i=this.loops[e];this.totalInWeights[r]-=n+i,this.totalInWeights[a]+=n+i,this.totalOutWeights[r]-=t+i,this.totalOutWeights[a]+=t+i,this.belongings[e]=a;var o=this.counts[r]--===1;this.counts[a]++,o&&(this.unused[this.U++]=r)};Re.prototype.computeNodeInDegree=function(e){var n,t,a,r=0;for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],r+=a;return r};Re.prototype.computeNodeOutDegree=function(e){var n,t,a,r=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)a=this.weights[n],r+=a;return r};Re.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,t,a,n)};Re.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,r=0,i,o,s,l,u,d,c,f,g,p,y,v,m;for(i=0,s=this.C;i<s;i++)d=this.belongings[i],d in n||(n[d]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[d],totalOutWeights:this.totalOutWeights[d],internalWeights:0},a++),this.belongings[i]=n[d];var x,b;if(this.keepDendrogram){for(x=this.dendrogram[this.level],b=new(Xt.getPointerArray(a))(t),i=0;i<t;i++)b[i]=this.belongings[x[i]];this.dendrogram.push(b)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(d=this.belongings[i],g=this.offsets[i],f=e[d],v=f.inAdj,m=f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(u=this.neighborhood[o],c=this.belongings[u],p=o<g,y=p?m:v,d===c){p&&(f.internalWeights+=this.weights[o]);continue}c in y||(y[c]=0),y[c]+=this.weights[o]}for(this.C=a,u=0,d=0;d<a;d++){f=e[d],v=f.inAdj,m=f.outAdj,d=+d,this.totalInWeights[d]=f.totalInWeights,this.totalOutWeights[d]=f.totalOutWeights,this.loops[d]=f.internalWeights,this.counts[d]=1,this.starts[d]=u,this.belongings[d]=d;for(c in m)this.neighborhood[u]=+c,this.weights[u]=m[c],r++,u++;this.offsets[d]=u;for(c in v)this.neighborhood[u]=+c,this.weights[u]=v[c],r++,u++}return this.starts[a]=r,this.E=r,this.U=0,this.level++,n};Re.prototype.modularity=function(){var e,n,t,a,r,i=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],r=this.offsets[t];a<r;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)i+=s[t]/o-this.totalInWeights[t]*this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return i};Re.prototype.delta=function(e,n,t,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return n+=l,t+=l,a/i-(t*o+n*s)*this.resolution/(i*i)};Re.prototype.deltaWithOwnCommunity=function(e,n,t,a,r){var i=this.M,o=this.totalInWeights[r],s=this.totalOutWeights[r],l=this.loops[e];return n+=l,t+=l,a/i-(t*(o-n)+n*(s-t))*this.resolution/(i*i)};Re.prototype.collect=Te.prototype.collect;Re.prototype.assign=Te.prototype.assign;Re.prototype[Yd]=function(){var e={};Object.defineProperty(e,"constructor",{value:Re,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return n.forEach(function(r){e[r]=a[r].slice(0,e.E)}),t.forEach(function(r){e[r]=a[r].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};us.UndirectedLouvainIndex=Te;us.DirectedLouvainIndex=Re});var ih=Ie((D_,rh)=>{var Eb=os(),wb=rn(),Ab=Gd(),Jd=Wd(),eh=$d(),th=qd().createRandomIndex,nh=Qd(),Rb=nh.UndirectedLouvainIndex,Db=nh.DirectedLouvainIndex,ah={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function hi(e,n,t){var a=e.get(n);typeof a>"u"&&(a=0),a+=t,e.set(n,a)}var kb=1e-10;function fi(e,n,t,a,r){return Math.abs(a-r)<kb?e===n?!1:t>e:a>r}function Cb(e,n,t){var a=new Rb(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),r=th(t.rng),i=!0,o=!0,s,l,u=new Jd(Float64Array,a.C),d,c,f,g,p,y,v,m,x,b,T,_,E,A,w,S,k=0,P=0,D=[],L,R;for(t.fastLocalMoves&&(d=new eh(a.C));i;){if(b=a.C,i=!1,o=!0,t.fastLocalMoves){for(R=0,y=t.randomWalk?r(b):0,v=0;v<b;v++,y++)m=y%b,d.enqueue(m);for(;d.size!==0;){for(m=d.dequeue(),P++,T=0,u.clear(),s=a.belongings[m],c=a.starts[m],f=a.starts[m+1];c<f;c++)x=a.neighborhood[c],g=a.weights[c],l=a.belongings[x],T+=g,hi(u,l,g);for(A=a.fastDeltaWithOwnCommunity(m,T,u.get(s)||0,s),E=s,p=0;p<u.size;p++)l=u.dense[p],l!==s&&(_=u.vals[p],k++,S=a.fastDelta(m,T,_,l),w=fi(E,s,l,S,A),w&&(A=S,E=l));if(A<0){if(E=a.isolate(m,T),E===s)continue}else{if(E===s)continue;a.move(m,T,E)}for(i=!0,R++,c=a.starts[m],f=a.starts[m+1];c<f;c++)x=a.neighborhood[c],l=a.belongings[x],l!==E&&d.enqueue(x)}D.push(R)}else for(L=[],D.push(L);o;){for(o=!1,R=0,y=t.randomWalk?r(b):0,v=0;v<b;v++,y++){for(m=y%b,P++,T=0,u.clear(),s=a.belongings[m],c=a.starts[m],f=a.starts[m+1];c<f;c++)x=a.neighborhood[c],g=a.weights[c],l=a.belongings[x],T+=g,hi(u,l,g);for(A=a.fastDeltaWithOwnCommunity(m,T,u.get(s)||0,s),E=s,p=0;p<u.size;p++)l=u.dense[p],l!==s&&(_=u.vals[p],k++,S=a.fastDelta(m,T,_,l),w=fi(E,s,l,S,A),w&&(A=S,E=l));if(A<0){if(E=a.isolate(m,T),E===s)continue}else{if(E===s)continue;a.move(m,T,E)}o=!0,R++}L.push(R),i=o||i}i&&a.zoomOut()}var I={index:a,deltaComputations:k,nodesVisited:P,moves:D};return I}function Lb(e,n,t){var a=new Db(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),r=th(t.rng),i=!0,o=!0,s,l,u=new Jd(Float64Array,a.C),d,c,f,g,p,y,v,m,x,b,T,_,E,A,w,S,k,P,D,L=0,R=0,I=[],G,z;for(t.fastLocalMoves&&(d=new eh(a.C));i;){if(_=a.C,i=!1,o=!0,t.fastLocalMoves){for(z=0,m=t.randomWalk?r(_):0,x=0;x<_;x++,m++)b=m%_,d.enqueue(b);for(;d.size!==0;){for(b=d.dequeue(),R++,E=0,A=0,u.clear(),s=a.belongings[b],c=a.starts[b],f=a.starts[b+1],g=a.offsets[b];c<f;c++)p=c<g,T=a.neighborhood[c],y=a.weights[c],l=a.belongings[T],p?A+=y:E+=y,hi(u,l,y);for(k=a.deltaWithOwnCommunity(b,E,A,u.get(s)||0,s),S=s,v=0;v<u.size;v++)l=u.dense[v],l!==s&&(w=u.vals[v],L++,D=a.delta(b,E,A,w,l),P=fi(S,s,l,D,k),P&&(k=D,S=l));if(k<0){if(S=a.isolate(b,E,A),S===s)continue}else{if(S===s)continue;a.move(b,E,A,S)}for(i=!0,z++,c=a.starts[b],f=a.starts[b+1];c<f;c++)T=a.neighborhood[c],l=a.belongings[T],l!==S&&d.enqueue(T)}I.push(z)}else for(G=[],I.push(G);o;){for(o=!1,z=0,m=t.randomWalk?r(_):0,x=0;x<_;x++,m++){for(b=m%_,R++,E=0,A=0,u.clear(),s=a.belongings[b],c=a.starts[b],f=a.starts[b+1],g=a.offsets[b];c<f;c++)p=c<g,T=a.neighborhood[c],y=a.weights[c],l=a.belongings[T],p?A+=y:E+=y,hi(u,l,y);for(k=a.deltaWithOwnCommunity(b,E,A,u.get(s)||0,s),S=s,v=0;v<u.size;v++)l=u.dense[v],l!==s&&(w=u.vals[v],L++,D=a.delta(b,E,A,w,l),P=fi(S,s,l,D,k),P&&(k=D,S=l));if(k<0){if(S=a.isolate(b,E,A),S===s)continue}else{if(S===s)continue;a.move(b,E,A,S)}o=!0,z++}G.push(z),i=o||i}i&&a.zoomOut()}var M={index:a,deltaComputations:L,nodesVisited:R,moves:I};return M}function cs(e,n,t,a){if(!wb(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var r=Ab(t);if(r==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=Eb(a,ah);var i=0;if(t.size===0){if(e){t.forEachNode(function(c){t.setNodeAttribute(c,a.nodeCommunityAttribute,i++)});return}var o={};return t.forEachNode(function(c){o[c]=i++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.resolution}:o}var s=r==="undirected"?Cb:Lb,l=s(n,t,a),u=l.index;if(!n){if(e){u.assign(a.nodeCommunityAttribute);return}return u.collect()}var d={count:u.C,deltaComputations:l.deltaComputations,dendrogram:u.dendrogram,level:u.level,modularity:u.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(u.assign(a.nodeCommunityAttribute),d):(d.communities=u.collect(),d)}var gi=cs.bind(null,!1,!1);gi.assign=cs.bind(null,!0,!1);gi.detailed=cs.bind(null,!1,!0);gi.defaults=ah;rh.exports=gi});var Sl=Ue(zt(),1);function ig(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let a in arguments[n])e[a]=arguments[n][a];return e}var ke=ig;typeof Object.assign=="function"&&(ke=Object.assign);function Je(e,n,t,a){let r=e._nodes.get(n),i=null;return r&&(a==="mixed"?i=r.out&&r.out[t]||r.undirected&&r.undirected[t]:a==="directed"?i=r.out&&r.out[t]:i=r.undirected&&r.undirected[t]),i}function Pe(e){return typeof e=="object"&&e!==null}function Tl(e){let n;for(n in e)return!1;return!0}function Qe(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function st(e,n,t){let a={enumerable:!0,configurable:!0};typeof t=="function"?a.get=t:(a.value=t,a.writable=!1),Object.defineProperty(e,n,a)}function bl(e){return!(!Pe(e)||e.attributes&&!Array.isArray(e.attributes))}function og(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Rt(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(a=n.next(),a.done){n=null;continue}break}while(!0);return a}}}function wn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var oa=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class e extends oa{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},H=class e extends oa{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},J=class e extends oa{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function El(e,n){this.key=e,this.attributes=n,this.clear()}El.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function wl(e,n){this.key=e,this.attributes=n,this.clear()}wl.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Al(e,n){this.key=e,this.attributes=n,this.clear()}Al.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function An(e,n,t,a,r){this.key=n,this.attributes=r,this.undirected=e,this.source=t,this.target=a}An.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&t===a)&&(this.target[n][t]=this)};An.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,a=this.target.key;this.undirected&&(e=n="undirected");let r=this.source[e],i=r[a];if(typeof i>"u"){r[a]=this,this.undirected&&t===a||(this.target[n][t]=this);return}i.previous=this,this.next=i,r[a]=this,this.target[n][t]=this};An.prototype.detach=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),delete this.source[t][n],delete this.target[a][e]};An.prototype.detachMulti=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[a][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Rl=0,Dl=1,sg=2,kl=3;function Dt(e,n,t,a,r,i,o){let s,l,u,d;if(a=""+a,t===Rl){if(s=e._nodes.get(a),!s)throw new H(`Graph.${n}: could not find the "${a}" node in the graph.`);u=r,d=i}else if(t===kl){if(r=""+r,l=e._edges.get(r),!l)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`);let c=l.source.key,f=l.target.key;if(a===c)s=l.target;else if(a===f)s=l.source;else throw new H(`Graph.${n}: the "${a}" node is not attached to the "${r}" edge (${c}, ${f}).`);u=i,d=o}else{if(l=e._edges.get(a),!l)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`);t===Dl?s=l.source:s=l.target,u=r,d=i}return[s,u,d]}function lg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);return o.attributes[s]}}function ug(e,n,t){e.prototype[n]=function(a,r){let[i]=Dt(this,n,t,a,r);return i.attributes}}function cg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);return o.attributes.hasOwnProperty(s)}}function dg(e,n,t){e.prototype[n]=function(a,r,i,o){let[s,l,u]=Dt(this,n,t,a,r,i,o);return s.attributes[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function hg(e,n,t){e.prototype[n]=function(a,r,i,o){let[s,l,u]=Dt(this,n,t,a,r,i,o);if(typeof u!="function")throw new q(`Graph.${n}: updater should be a function.`);let d=s.attributes,c=u(d[l]);return d[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function fg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function gg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);if(!Pe(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function pg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);if(!Pe(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return ke(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function mg(e,n,t){e.prototype[n]=function(a,r,i){let[o,s]=Dt(this,n,t,a,r,i);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var vg=[{name:e=>`get${e}Attribute`,attacher:lg},{name:e=>`get${e}Attributes`,attacher:ug},{name:e=>`has${e}Attribute`,attacher:cg},{name:e=>`set${e}Attribute`,attacher:dg},{name:e=>`update${e}Attribute`,attacher:hg},{name:e=>`remove${e}Attribute`,attacher:fg},{name:e=>`replace${e}Attributes`,attacher:gg},{name:e=>`merge${e}Attributes`,attacher:pg},{name:e=>`update${e}Attributes`,attacher:mg}];function yg(e){vg.forEach(function({name:n,attacher:t}){t(e,n("Node"),Rl),t(e,n("Source"),Dl),t(e,n("Target"),sg),t(e,n("Opposite"),kl)})}function bg(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes[r]}}function xg(e,n,t){e.prototype[n]=function(a){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+a,o=""+arguments[1];if(r=Je(this,i,o,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes}}function _g(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Sg(e,n,t){e.prototype[n]=function(a,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=Je(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Tg(e,n,t){e.prototype[n]=function(a,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+r;if(r=arguments[2],i=arguments[3],o=Je(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Eg(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function wg(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Pe(r))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Ag(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Pe(r))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return ke(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Rg(e,n,t){e.prototype[n]=function(a,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+r;if(r=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Dg=[{name:e=>`get${e}Attribute`,attacher:bg},{name:e=>`get${e}Attributes`,attacher:xg},{name:e=>`has${e}Attribute`,attacher:_g},{name:e=>`set${e}Attribute`,attacher:Sg},{name:e=>`update${e}Attribute`,attacher:Tg},{name:e=>`remove${e}Attribute`,attacher:Eg},{name:e=>`replace${e}Attributes`,attacher:wg},{name:e=>`merge${e}Attributes`,attacher:Ag},{name:e=>`update${e}Attributes`,attacher:Rg}];function kg(e){Dg.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var Cg=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Lg(e,n,t,a){let r=!1;for(let i in n){if(i===a)continue;let o=n[i];if(r=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&r)return o.key}}function Pg(e,n,t,a){let r,i,o,s=!1;for(let l in n)if(l!==a){r=n[l];do{if(i=r.source,o=r.target,s=t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),e&&s)return r.key;r=r.next}while(r!==void 0)}}function Hi(e,n){let t=Object.keys(e),a=t.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=a)return{done:!0};let o=t[i++];if(o===n){r=void 0;continue}r=e[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function Ig(e,n,t,a){let r=n[t];if(!r)return;let i=r.source,o=r.target;if(a(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&e)return r.key}function Fg(e,n,t,a){let r=n[t];if(!r)return;let i=!1;do{if(i=a(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),e&&i)return r.key;r=r.next}while(r!==void 0)}function ji(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let r={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:r}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function Mg(e,n){if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,a=new Array(t),r=n==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(a[o++]=l.key);return a}function Cl(e,n,t,a){if(n.size===0)return;let r=t!=="mixed"&&t!==n.type,i=t==="undirected",o,s,l=!1,u=n._edges.values();for(;o=u.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:d,attributes:c,source:f,target:g}=s;if(l=a(d,c,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return d}}function Ng(e,n){if(e.size===0)return wn();let t=n!=="mixed"&&n!==e.type,a=n==="undirected",r=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(t&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function Vi(e,n,t,a,r,i){let o=n?Pg:Lg,s;if(t!=="undirected"&&(a!=="out"&&(s=o(e,r.in,i),e&&s)||a!=="in"&&(s=o(e,r.out,i,a?void 0:r.key),e&&s))||t!=="directed"&&(s=o(e,r.undirected,i),e&&s))return s}function zg(e,n,t,a){let r=[];return Vi(!1,e,n,t,a,function(i){r.push(i)}),r}function Gg(e,n,t){let a=wn();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(a=Rt(a,Hi(t.in))),n!=="in"&&typeof t.out<"u"&&(a=Rt(a,Hi(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(a=Rt(a,Hi(t.undirected))),a}function qi(e,n,t,a,r,i,o){let s=t?Fg:Ig,l;if(n!=="undirected"&&(typeof r.in<"u"&&a!=="out"&&(l=s(e,r.in,i,o),e&&l)||typeof r.out<"u"&&a!=="in"&&(a||r.key!==i)&&(l=s(e,r.out,i,o),e&&l))||n!=="directed"&&typeof r.undirected<"u"&&(l=s(e,r.undirected,i,o),e&&l))return l}function Og(e,n,t,a,r){let i=[];return qi(!1,e,n,t,a,r,function(o){i.push(o)}),i}function Bg(e,n,t,a){let r=wn();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&a in t.in&&(r=Rt(r,ji(t.in,a))),typeof t.out<"u"&&n!=="in"&&a in t.out&&(n||t.key!==a)&&(r=Rt(r,ji(t.out,a)))),e!=="directed"&&typeof t.undirected<"u"&&a in t.undirected&&(r=Rt(r,ji(t.undirected,a))),r}function Wg(e,n){let{name:t,type:a,direction:r}=n;e.prototype[t]=function(i,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return Mg(this,a);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new H(`Graph.${t}: could not find the "${i}" node in the graph.`);return zg(this.multi,a==="mixed"?this.type:a,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new H(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new H(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return Og(a,this.multi,r,s,o)}throw new q(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Ug(e,n){let{name:t,type:a,direction:r}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(u,d,c){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return c=u,Cl(!1,this,a,c);if(arguments.length===2){u=""+u,c=d;let f=this._nodes.get(u);if(typeof f>"u")throw new H(`Graph.${i}: could not find the "${u}" node in the graph.`);return Vi(!1,this.multi,a==="mixed"?this.type:a,r,f,c)}if(arguments.length===3){u=""+u,d=""+d;let f=this._nodes.get(u);if(!f)throw new H(`Graph.${i}:  could not find the "${u}" source node in the graph.`);if(!this._nodes.has(d))throw new H(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return qi(!1,a,this.multi,r,f,d,c)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let u=Array.prototype.slice.call(arguments),d=u.pop(),c;if(u.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),c=new Array(f);let g=0;u.push((p,y,v,m,x,b,T)=>{c[g++]=d(p,y,v,m,x,b,T)})}else c=[],u.push((f,g,p,y,v,m,x)=>{c.push(d(f,g,p,y,v,m,x))});return this[i].apply(this,u),c};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let u=Array.prototype.slice.call(arguments),d=u.pop(),c=[];return u.push((f,g,p,y,v,m,x)=>{d(f,g,p,y,v,m,x)&&c.push(f)}),this[i].apply(this,u),c};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let u=Array.prototype.slice.call(arguments);if(u.length<2||u.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${u.length}).`);if(typeof u[u.length-1]=="function"&&typeof u[u.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let d,c;u.length===2?(d=u[0],c=u[1],u=[]):u.length===3?(d=u[1],c=u[2],u=[u[0]]):u.length===4&&(d=u[2],c=u[3],u=[u[0],u[1]]);let f=c;return u.push((g,p,y,v,m,x,b)=>{f=d(f,g,p,y,v,m,x,b)}),this[i].apply(this,u),f}}function $g(e,n){let{name:t,type:a,direction:r}=n,i="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(l,u,d){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return d=l,Cl(!0,this,a,d);if(arguments.length===2){l=""+l,d=u;let c=this._nodes.get(l);if(typeof c>"u")throw new H(`Graph.${i}: could not find the "${l}" node in the graph.`);return Vi(!0,this.multi,a==="mixed"?this.type:a,r,c,d)}if(arguments.length===3){l=""+l,u=""+u;let c=this._nodes.get(l);if(!c)throw new H(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(u))throw new H(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return qi(!0,a,this.multi,r,c,u,d)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((c,f,g,p,y,v,m)=>u(c,f,g,p,y,v,m)),!!this[i].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((c,f,g,p,y,v,m)=>!u(c,f,g,p,y,v,m)),!this[i].apply(this,l)}}function Hg(e,n){let{name:t,type:a,direction:r}=n,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return wn();if(!arguments.length)return Ng(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return Gg(a,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new H(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Bg(a,r,l,s)}throw new q(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function jg(e){Cg.forEach(n=>{Wg(e,n),Ug(e,n),$g(e,n),Hg(e,n)})}var Vg=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function lr(){this.A=null,this.B=null}lr.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};lr.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function ra(e,n,t,a,r){for(let i in a){let o=a[i],s=o.source,l=o.target,u=s===t?l:s;if(n&&n.has(u.key))continue;let d=r(u.key,u.attributes);if(e&&d)return u.key}}function Xi(e,n,t,a,r){if(n!=="mixed"){if(n==="undirected")return ra(e,null,a,a.undirected,r);if(typeof t=="string")return ra(e,null,a,a[t],r)}let i=new lr,o;if(n!=="undirected"){if(t!=="out"){if(o=ra(e,null,a,a.in,r),e&&o)return o;i.wrap(a.in)}if(t!=="in"){if(o=ra(e,i,a,a.out,r),e&&o)return o;i.wrap(a.out)}}if(n!=="directed"&&(o=ra(e,i,a,a.undirected,r),e&&o))return o}function qg(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let a=[];return Xi(!1,e,n,t,function(r){a.push(r)}),a}function ia(e,n,t){let a=Object.keys(t),r=a.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return e&&e.wrap(t),{done:!0};let s=t[a[i++]],l=s.source,u=s.target;if(o=l===n?u:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function Xg(e,n,t){if(e!=="mixed"){if(e==="undirected")return ia(null,t,t.undirected);if(typeof n=="string")return ia(null,t,t[n])}let a=wn(),r=new lr;return e!=="undirected"&&(n!=="out"&&(a=Rt(a,ia(r,t,t.in))),n!=="in"&&(a=Rt(a,ia(r,t,t.out)))),e!=="directed"&&(a=Rt(a,ia(r,t,t.undirected))),a}function Kg(e,n){let{name:t,type:a,direction:r}=n;e.prototype[t]=function(i){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new H(`Graph.${t}: could not find the "${i}" node in the graph.`);return qg(a==="mixed"?this.type:a,r,o)}}function Yg(e,n){let{name:t,type:a,direction:r}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(u,d){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;u=""+u;let c=this._nodes.get(u);if(typeof c>"u")throw new H(`Graph.${i}: could not find the "${u}" node in the graph.`);Xi(!1,a==="mixed"?this.type:a,r,c,d)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(u,d){let c=[];return this[i](u,(f,g)=>{c.push(d(f,g))}),c};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(u,d){let c=[];return this[i](u,(f,g)=>{d(f,g)&&c.push(f)}),c};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(u,d,c){if(arguments.length<3)throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=c;return this[i](u,(g,p)=>{f=d(f,g,p)}),f}}function Zg(e,n){let{name:t,type:a,direction:r}=n,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;e.prototype[o]=function(u,d){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;u=""+u;let c=this._nodes.get(u);if(typeof c>"u")throw new H(`Graph.${o}: could not find the "${u}" node in the graph.`);return Xi(!0,a==="mixed"?this.type:a,r,c,d)};let s="some"+i;e.prototype[s]=function(u,d){return!!this[o](u,d)};let l="every"+i;e.prototype[l]=function(u,d){return!this[o](u,(f,g)=>!d(f,g))}}function Qg(e,n){let{name:t,type:a,direction:r}=n,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return wn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return Xg(a==="mixed"?this.type:a,r,s)}}function Jg(e){Vg.forEach(n=>{Kg(e,n),Yg(e,n),Zg(e,n),Qg(e,n)})}function nr(e,n,t,a,r){let i=a._nodes.values(),o=a.type,s,l,u,d,c,f,g;for(;s=i.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){d=l.out;for(u in d){c=d[u];do{if(f=c.target,p=!0,g=r(l.key,f.key,l.attributes,f.attributes,c.key,c.attributes,c.undirected),e&&g)return c;c=c.next}while(c)}}if(o!=="directed"){d=l.undirected;for(u in d)if(!(n&&l.key>u)){c=d[u];do{if(f=c.target,f.key!==u&&(f=c.source),p=!0,g=r(l.key,f.key,l.attributes,f.attributes,c.key,c.attributes,c.undirected),e&&g)return c;c=c.next}while(c)}}if(t&&!p&&(g=r(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function ep(e,n){let t={key:e};return Tl(n.attributes)||(t.attributes=ke({},n.attributes)),t}function tp(e,n,t){let a={key:n,source:t.source.key,target:t.target.key};return Tl(t.attributes)||(a.attributes=ke({},t.attributes)),e==="mixed"&&t.undirected&&(a.undirected=!0),a}function np(e){if(!Pe(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Pe(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function ap(e){if(!Pe(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Pe(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var rp=og(),ip=new Set(["directed","undirected","mixed"]),xl=new Set(["domain","_events","_eventsCount","_maxListeners"]),op=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],sp={allowSelfLoops:!0,multi:!1,type:"mixed"};function lp(e,n,t){if(t&&!Pe(t))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new J(`Graph.addNode: the "${n}" node already exist in the graph.`);let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function _l(e,n,t){let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Ll(e,n,t,a,r,i,o,s){if(!a&&e.type==="undirected")throw new J(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new J(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Pe(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new J(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),u=e._nodes.get(o);if(!l)throw new H(`Graph.${n}: source node "${i}" not found.`);if(!u)throw new H(`Graph.${n}: target node "${o}" not found.`);let d={key:null,undirected:a,source:i,target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new J(`Graph.${n}: the "${r}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new J(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let c=new An(a,r,l,u,s);e._edges.set(r,c);let f=i===o;return a?(l.undirectedDegree++,u.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,u.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?c.attachMulti():c.attach(),a?e._undirectedSize++:e._directedSize++,d.key=r,e.emit("edgeAdded",d),r}function up(e,n,t,a,r,i,o,s,l){if(!a&&e.type==="undirected")throw new J(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new J(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Pe(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let u;if(l&&(u=s,s=void 0),!e.allowSelfLoops&&i===o)throw new J(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let d=e._nodes.get(i),c=e._nodes.get(o),f,g;if(!t&&(f=e._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==i))throw new J(`Graph.${n}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&d&&(g=a?d.undirected[o]:d.out[o]),g){let x=[g.key,!1,!1,!1];if(l?!u:!s)return x;if(l){let b=g.attributes;g.attributes=u(b),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else ke(g.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return x}s=s||{},l&&u&&(s=u(s));let p={key:null,undirected:a,source:i,target:o,attributes:s};if(t)r=e._edgeKeyGenerator();else if(r=""+r,e._edges.has(r))throw new J(`Graph.${n}: the "${r}" edge already exists in the graph.`);let y=!1,v=!1;d||(d=_l(e,i,{}),y=!0,i===o&&(c=d,v=!0)),c||(c=_l(e,o,{}),v=!0),f=new An(a,r,d,c,s),e._edges.set(r,f);let m=i===o;return a?(d.undirectedDegree++,c.undirectedDegree++,m&&(d.undirectedLoops++,e._undirectedSelfLoopCount++)):(d.outDegree++,c.inDegree++,m&&(d.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,p.key=r,e.emit("edgeAdded",p),[r,!0,y,v]}function En(e,n){e._edges.delete(n.key);let{source:t,target:a,attributes:r}=n,i=n.undirected,o=t===a;i?(t.undirectedDegree--,a.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,a.inDegree--,o&&(t.directedLoops--,e._directedSelfLoopCount--)),e.multi?n.detachMulti():n.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:r,source:t.key,target:a.key,undirected:i})}var de=class e extends Sl.EventEmitter{constructor(n){if(super(),n=ke({},sp,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!ip.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?El:n.type==="directed"?wl:Al;Qe(this,"NodeDataClass",t);let a="geid_"+rp()+"_",r=0,i=()=>{let o;do o=a+r++;while(this._edges.has(o));return o};Qe(this,"_attributes",{}),Qe(this,"_nodes",new Map),Qe(this,"_edges",new Map),Qe(this,"_directedSize",0),Qe(this,"_undirectedSize",0),Qe(this,"_directedSelfLoopCount",0),Qe(this,"_undirectedSelfLoopCount",0),Qe(this,"_edgeKeyGenerator",i),Qe(this,"_options",n),xl.forEach(o=>Qe(this,o,this[o])),st(this,"order",()=>this._nodes.size),st(this,"size",()=>this._edges.size),st(this,"directedSize",()=>this._directedSize),st(this,"undirectedSize",()=>this._undirectedSize),st(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),st(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),st(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),st(this,"multi",this._options.multi),st(this,"type",this._options.type),st(this,"allowSelfLoops",this._options.allowSelfLoops),st(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+n,r=this._edges.get(a);return!!r&&!r.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.out.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+n,r=this._edges.get(a);return!!r&&r.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let a=""+n;return this._edges.has(a)}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?typeof a.out<"u"&&a.out.hasOwnProperty(t)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new J("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let r=a.out&&a.out[t]||void 0;if(r)return r.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new J("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let r=a.undirected&&a.undirected[t]||void 0;if(r)return r.key}edge(n,t){if(this.multi)throw new J("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.edge: could not find the "${t}" target node in the graph.`);let r=a.out&&a.out[t]||a.undirected&&a.undirected[t]||void 0;if(r)return r.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in||t in a.out}areOutNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.out}areInNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in a.undirected}areNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in a.in||t in a.out)||this.type!=="directed"&&t in a.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.in||this.type!=="directed"&&t in a.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.out||this.type!=="directed"&&t in a.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree),a}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.outDegree),a}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree),a}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree,r+=t.directedLoops),a-r}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.outDegree,r+=t.directedLoops),a-r}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,r=0;return this.type!=="directed"&&(a+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree,r+=t.directedLoops*2),a-r}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let a=this._edges.get(t);if(!a)throw new H(`Graph.opposite: could not find the "${t}" edge in the graph.`);let r=a.source.key,i=a.target.key;if(n===r)return i;if(n===i)return r;throw new H(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${r}, ${i}).`)}hasExtremity(n,t){n=""+n,t=""+t;let a=this._edges.get(n);if(!a)throw new H(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return a.source.key===t||a.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return lp(this,n,t).key}mergeNode(n,t){if(t&&!Pe(t))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let a=this._nodes.get(n);return a?(t&&(ke(a.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:a.attributes,data:t})),[n,!1]):(a=new this.NodeDataClass(n,t),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let a=this._nodes.get(n);if(a){if(t){let i=a.attributes;a.attributes=t(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:a.attributes})}return[n,!1]}let r=t?t({}):{};return a=new this.NodeDataClass(n,r),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:r}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.dropNode: could not find the "${n}" node in the graph.`);let a;if(this.type!=="undirected"){for(let r in t.out){a=t.out[r];do En(this,a),a=a.next;while(a)}for(let r in t.in){a=t.in[r];do En(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let r in t.undirected){a=t.undirected[r];do En(this,a),a=a.next;while(a)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let a=""+arguments[0],r=""+arguments[1];if(t=Je(this,a,r,this.type),!t)throw new H(`Graph.dropEdge: could not find the "${a}" -> "${r}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new H(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return En(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new J("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new J("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let a=Je(this,n,t,"directed");if(!a)throw new H(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return En(this,a),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new J("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new J("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=Je(this,n,t,"undirected");if(!a)throw new H(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return En(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[n];return this._attributes[n]=t(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Pe(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Pe(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return ke(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!bl(t))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!bl(t))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),r,i,o,s;for(;r=a.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");nr(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");nr(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");nr(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");nr(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)r=a.value,n(r.key,r.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,n(r.key,r.attributes))return r.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),a,r,i=new Array(this.order),o=0;for(;a=t.next(),a.done!==!0;)r=a.value,i[o++]=n(r.key,r.attributes);return i}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,n(r.key,r.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new q("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),a,r;for(;a=t.next(),a.done!==!0;)if(r=a.value,!n(r.key,r.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),a,r,i=[];for(;a=t.next(),a.done!==!0;)r=a.value,n(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(n,t){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=t,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,a=n(a,o.key,o.attributes);return a}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let a=t.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((r,i)=>{n[t++]=ep(i,r)});let a=new Array(this._edges.size);return t=0,this._edges.forEach((r,i)=>{a[t++]=tp(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:a}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,u)=>{t?this.mergeNode(l,u):this.addNode(l,u)}),n.forEachEdge((l,u,d,c,f,g,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,d,c,u):this.mergeDirectedEdgeWithKey(l,d,c,u):p?this.addUndirectedEdgeWithKey(l,d,c,u):this.addDirectedEdgeWithKey(l,d,c,u)}),this;if(!Pe(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Pe(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let a,r,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new q("Graph.import: invalid nodes. Expecting an array.");for(a=0,r=i.length;a<r;a++){o=i[a],np(o);let{key:l,attributes:u}=o;t?this.mergeNode(l,u):this.addNode(l,u)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,r=i.length;a<r;a++){s=i[a],ap(s);let{source:u,target:d,attributes:c,undirected:f=l}=s,g;"key"in s?(g=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,u,d,c)):(g=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,u,d,c))}}return this}nullCopy(n){let t=new e(ke({},this._options,n));return t.replaceAttributes(ke({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this._nodes.forEach((a,r)=>{let i=ke({},a.attributes);a=new t.NodeDataClass(r,i),t._nodes.set(r,a)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new J(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new J("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new J("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),a=this._edges.values(),r,i;for(;r=a.next(),r.done!==!0;)i=r.value,Ll(t,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,ke({},i.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});let t={},a={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",u=i.source.key,d=i.target.key,c;i.undirected&&u>d&&(c=u,u=d,d=c);let f=`(${u})${s}(${d})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,t[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!xl.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=n,r.edges=t,Qe(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(de.prototype[Symbol.for("nodejs.util.inspect.custom")]=de.prototype.inspect);op.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),a=n==="add"?Ll:up;e.generateKey?de.prototype[t]=function(r,i,o){return a(this,t,!0,(e.type||this.type)==="undirected",null,r,i,o,n==="update")}:de.prototype[t]=function(r,i,o,s){return a(this,t,!1,(e.type||this.type)==="undirected",r,i,o,s,n==="update")}})});yg(de);kg(de);jg(de);Jg(de);var ar=class extends de{constructor(n){let t=ke({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},rr=class extends de{constructor(n){let t=ke({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},ir=class extends de{constructor(n){let t=ke({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},or=class extends de{constructor(n){let t=ke({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},sr=class extends de{constructor(n){let t=ke({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function Rn(e){e.from=function(n,t){let a=ke({},n.options,t),r=new e(a);return r.import(n),r}}Rn(de);Rn(ar);Rn(rr);Rn(ir);Rn(or);Rn(sr);de.Graph=de;de.DirectedGraph=ar;de.UndirectedGraph=rr;de.MultiGraph=ir;de.MultiDirectedGraph=or;de.MultiUndirectedGraph=sr;de.InvalidArgumentsGraphError=q;de.NotFoundGraphError=H;de.UsageGraphError=J;function cr(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function dr(e,n){if(e){if(typeof e=="string")return cr(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?cr(e,n):void 0}}function cp(e){if(Array.isArray(e))return e}function dp(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var a,r,i,o,s=[],l=!0,u=!1;try{if(i=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(a=i.call(t)).done)&&(s.push(a.value),s.length!==n);l=!0);}catch(d){u=!0,r=d}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(u)throw r}}return s}}function hp(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function oe(e,n){return cp(e)||dp(e,n)||dr(e,n)||hp()}function U(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=dr(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var a=0,r=function(){};return{s:r,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function $e(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function la(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function Ki(e,n){var t=Math.sin(n),a=Math.cos(n);return e[0]=a,e[1]=t,e[3]=-t,e[4]=a,e}function Yi(e,n,t){return e[6]=n,e[7]=t,e}function kt(e,n){var t=e[0],a=e[1],r=e[2],i=e[3],o=e[4],s=e[5],l=e[6],u=e[7],d=e[8],c=n[0],f=n[1],g=n[2],p=n[3],y=n[4],v=n[5],m=n[6],x=n[7],b=n[8];return e[0]=c*t+f*i+g*l,e[1]=c*a+f*o+g*u,e[2]=c*r+f*s+g*d,e[3]=p*t+y*i+v*l,e[4]=p*a+y*o+v*u,e[5]=p*r+y*s+v*d,e[6]=m*t+x*i+b*l,e[7]=m*a+x*o+b*u,e[8]=m*r+x*s+b*d,e}function hr(e,n){var t=Math.cos(n),a=Math.sin(n);return{x:t*e.x+a*e.y,y:-a*e.x+t*e.y}}function en(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],r=e[1],i=e[3],o=e[4],s=e[6],l=e[7],u=n.x,d=n.y;return{x:u*a+d*i+s*t,y:u*r+d*o+l*t}}function Pl(e,n){var t=e.height/e.width,a=n.height/n.width;return t<1&&a>1||t>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/t,t))}function Ct(e,n,t,a,r){var i=e.angle,o=e.ratio,s=e.x,l=e.y,u=n.width,d=n.height,c=$e(),f=Math.min(u,d)-2*a,g=Pl(n,t);return r?(kt(c,Yi($e(),s,l)),kt(c,la($e(),o)),kt(c,Ki($e(),i)),kt(c,la($e(),u/f/2/g,d/f/2/g))):(kt(c,la($e(),2*(f/u)*g,2*(f/d)*g)),kt(c,Ki($e(),-i)),kt(c,la($e(),1/o)),kt(c,Yi($e(),-s,-l))),c}function Zi(e,n,t){var a=en(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),r=a.x,i=a.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/t.width}function fr(e,n,t,a,r){var i=Math.floor(n/r*a),o=Math.floor(e.drawingBufferHeight/r-t/r*a);return[i,o]}var Dn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Il=new Int8Array(4),ur=new Int32Array(Il.buffer,0,1),Fl=new Float32Array(Il.buffer,0,1),fp=/^\s*rgba?\s*\(/,gp=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function ua(e){var n=0,t=0,a=0,r=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Dn)return ua(Dn[i]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(r=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(fp.test(e)){var o=e.match(gp);o&&(n=+o[1],t=+o[2],a=+o[3],o[4]&&(r=+o[4]))}return{r:n,g:t,b:a,a:r}}function ca(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=ua(e),a=t.r,r=t.g,i=t.b,o=t.a;return n?[a/255*o,r/255*o,i/255*o,o]:[a/255,r/255,i/255,o]}var kn={};for(sa in Dn)kn[sa]=He(Dn[sa]),kn[Dn[sa]]=kn[sa];var sa;function Ml(e,n,t,a,r){return ur[0]=a<<24|t<<16|n<<8|e,r&&(ur[0]=ur[0]&4278190079),Fl[0]}function He(e){if(e=e.toLowerCase(),typeof kn[e]<"u")return kn[e];var n=ua(e),t=n.r,a=n.g,r=n.b,i=n.a;i=i*255|0;var o=Ml(t,a,r,i,!0);return kn[e]=o,o}function Lt(e,n){Fl[0]=He(e);var t=ur[0];n&&(t=t|16777216);var a=t&255,r=t>>8&255,i=t>>16&255,o=t>>24&255;return[a,r,i,o]}function tn(e){var n=e>>>8&255,t=e>>>16&255,a=e>>>24&255,r=e&255;return(r<<24|a<<16|t<<8|n)>>>0}function gr(e,n,t,a){return(t<<24|n<<16|e<<8|a)>>>0}function Qi(e,n,t,a,r,i){var o=fr(e,t,a,r,i),s=oe(o,2),l=s[0],u=s[1],d=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,u,1,1,e.RGBA,e.UNSIGNED_BYTE,d);var c=oe(d,4),f=c[0],g=c[1],p=c[2],y=c[3];return[f,g,p,y]}function Ji(e){var n=ua(e),t=n.r,a=n.g,r=n.b,i=n.a,o=(t/255).toFixed(6),s=(a/255).toFixed(6),l=(r/255).toFixed(6),u=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(u,")")}function pp(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Gl(e){var n=pp(e,"string");return typeof n=="symbol"?n:n+""}function C(e,n,t){return(n=Gl(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Nl(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,a)}return t}function $(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Nl(Object(t),!0).forEach(function(a){C(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Nl(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function re(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function zl(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Gl(a.key),a)}}function ie(e,n,t){return n&&zl(e.prototype,n),t&&zl(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function nn(e){return nn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},nn(e)}function Ol(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Ol=function(){return!!e})()}function mp(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function vp(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return mp(e)}function ye(e,n,t){return n=nn(n),vp(e,Ol()?Reflect.construct(n,t||[],nn(e).constructor):n.apply(e,t))}function eo(e,n){return eo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},eo(e,n)}function be(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&eo(e,n)}function yp(e){if(Array.isArray(e))return cr(e)}function bp(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function xp(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return yp(e)||bp(e)||dr(e)||xp()}function ae(e){"@babel/helpers - typeof";return ae=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ae(e)}function lt(e){return ae(e)==="object"&&e!==null&&"attribute"in e}function Gt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function da(e){var n,t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,r=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!lt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Ji(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function ha(e,n){if(typeof e=="string"){var t=ca(e).map(function(u){return u.toFixed(6)}),a=oe(t,4),r=a[0],i=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Ot(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var a=ha(n,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function fa(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function ga(e){var n=e??{},t=n.segments,a=t===void 0?32:t,r=`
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
`;return{name:"loop",segments:a,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var jl=Ue(zt());function Bl(e){return ae(e)==="object"&&"glsl"in e&&!("attributes"in e)}function Wl(e){return ae(e)==="object"&&"glsl"in e&&!("attributes"in e)}var pa={shapes:[Gt()],variables:{},layers:[da()],label:{},backdrop:{},labelAttachments:{}},Cn={paths:[fa(),ga()],extremities:[],variables:{},layers:[Ot()],defaultHead:"none",defaultTail:"none",label:{}},pr=["nodes","topNodes"],mr=["edges","topEdges"],vr=[].concat(mr,pr),Ul={nodes:pa,edges:Cn,depthLayers:Z(vr)};var _p=function(n){return n},Sp=function(n){return n*n},Tp=function(n){return n*(2-n)},Ep=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},wp=function(n){return n*n*n},Ap=function(n){return--n*n*n+1},Rp=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},Dp=function(n){return n===0?0:Math.pow(2,10*(n-1))},kp=function(n){return n===1?1:1-Math.pow(2,-10*n)},Cp=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},to={linear:_p,quadraticIn:Sp,quadraticOut:Tp,quadraticInOut:Ep,cubicIn:wp,cubicOut:Ap,cubicInOut:Rp,exponentialIn:Dp,exponentialOut:kp,exponentialInOut:Cp};function yr(e){return e?typeof e=="function"?e:to[e]:to.linear}function ao(e){return ae(e)==="object"&&e!==null&&"attribute"in e}function Vl(e){return typeof e=="function"}function ql(e){return ae(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function Xl(e){return ae(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function Kl(e){return ae(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Lp={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Pp={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Ip={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Yl(e){return $($({},Lp),e)}function Zl(e){return $($({},Pp),e)}function ro(e){return $($({},Ip),e)}var Fp={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Mp={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var xr={nodes:$($({},Fp),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:$($({},Mp),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Np(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function zp(e){return"dict"in e}function _r(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):ae(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=oe(t,2),r=a[0],i=a[1];return n[r]===i}):!1}function Gp(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function Op(e,n,t){var a,r,i,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var u=(a=e.minValue)!==null&&a!==void 0?a:l,d=(r=e.maxValue)!==null&&r!==void 0?r:l;if(d===u){var c;return(c=e.min)!==null&&c!==void 0?c:l}var f=(l-u)/(d-u);f=Math.max(0,Math.min(1,f));var g=yr(e.easing);f=g(f);var p=(i=e.min)!==null&&i!==void 0?i:0,y=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(y-p)}function Bp(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var a=String(t);return a in e.dict?e.dict[a]:e.defaultValue}function Wp(e,n,t){return zp(e)?Bp(e,n):Np(e)?Op(e,n):Gp(e,n)}function Ql(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):ae(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=oe(t,2),r=a[0],i=a[1];return n[r]===i}):!1}function br(e,n,t,a,r,i){if(e==null)return i;if(ae(e)!=="object"&&typeof e!="function")return e;if(ql(e)){var o=e.when(n,t,a,r)?e.then:e.else;return o===void 0?i:br(o,n,t,a,r,i)}if(Xl(e)){var s=_r(e.whenState,t)?e.then:e.else;return s===void 0?i:br(s,n,t,a,r,i)}if(Kl(e)){var l=Ql(e.whenData,n)?e.then:e.else;return l===void 0?i:br(l,n,t,a,r,i)}if(Vl(e)){var u=e(n,t,a,r);return u??i}if(ao(e)){var d=Wp(e,n);return d??i}return e}function ut(e){if(e==null)return"static";if(ql(e))return"graph-state";if(Xl(e)){var n=ut(e.then),t=e.else!==void 0?ut(e.else):"static";return et("item-state",et(n,t))}if(Kl(e)){var a=ut(e.then),r=e.else!==void 0?ut(e.else):"static";return et(a,r)}return Vl(e)?"graph-state":(ao(e),"static")}function et(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function io(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",a=null,r=null,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,u=0,d=Object.values(l);u<d.length;u++)for(var c=d[u],f=0,g=Object.values(c);f<g.length;f++){var p=g[f];t=et(t,ut(p))}else if("matchState"in s&&"cases"in s){t=et(t,"item-state");for(var y=s.cases,v=0,m=Object.values(y);v<m.length;v++)for(var x=m[v],b=0,T=Object.values(x);b<T.length;b++){var _=T[b];t=et(t,ut(_))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=et(t,"item-state");var E=s.then;if(E&&ae(E)==="object")for(var A=0,w=Object.values(E);A<w.length;A++){var S=w[A];t=et(t,ut(S))}var k=s.else;if(k&&ae(k)==="object")for(var P=0,D=Object.values(k);P<D.length;P++){var L=D[P];t=et(t,ut(L))}}else if("whenData"in s){var R=s.then;if(R&&ae(R)==="object")for(var I=0,G=Object.values(R);I<G.length;I++){var z=G[I];t=et(t,ut(z))}var M=s.else;if(M&&ae(M)==="object")for(var N=0,B=Object.values(M);N<B.length;N++){var X=B[N];t=et(t,ut(X))}}else for(var V=0,te=Object.entries(s);V<te.length;V++){var Q=oe(te[V],2),ee=Q[0],ot=Q[1];if(!so.has(ee)&&(t=et(t,ut(ot)),(ee==="x"||ee==="y")&&ao(ot))){var Be=ot.attribute;ee==="x"&&!a&&(a=Be),ee==="y"&&!r&&(r=Be)}}}}catch(At){i.e(At)}finally{i.f()}return{dependency:t,xAttribute:a,yAttribute:r}}var Pt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},oo={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},so=new Set(["when","whenState","whenData","then","else"]),$l=Object.keys(Pt),Up=Object.values(Pt),Hl=Object.keys(oo),$p=Object.values(oo);function Ln(e,n,t,a,r,i,o){for(var s in n){var l;if(!so.has(s)){var u=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=br(n[s],t,a,r,i,u)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function Jl(e,n,t,a,r,i,o){var s=U(n),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if("matchData"in u&&"cases"in u){var d,c=String((d=t[u.matchData])!==null&&d!==void 0?d:""),f=u.cases;c in f&&Ln(e,f[c],t,a,r,i,o)}else if("matchState"in u&&"cases"in u){var g,p=String((g=a[u.matchState])!==null&&g!==void 0?g:""),y=u.cases;p in y&&Ln(e,y[p],t,a,r,i,o)}else if("when"in u&&"then"in u){var v=u.when;if(!v(t,a,r,i))continue;Ln(e,u.then,t,a,r,i,o)}else if("whenState"in u&&"then"in u){if(!_r(u.whenState,a))continue;Ln(e,u.then,t,a,r,i,o)}else if("whenData"in u&&"then"in u){if(!Ql(u.whenData,t))continue;Ln(e,u.then,t,a,r,i,o)}else Ln(e,u,t,a,r,i,o)}}catch(m){s.e(m)}finally{s.f()}}function lo(e,n,t,a,r,i){for(var o=i||{},s=o,l=0,u=$l.length;l<u;l++)s[$l[l]]=Up[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var d,c,f,g,p;return s.x=(d=n.x)!==null&&d!==void 0?d:0,s.y=(c=n.y)!==null&&c!==void 0?c:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(p=n.label)!==null&&p!==void 0?p:"",o}var y=Array.isArray(e)?e:[e];return Jl(s,y,n,t,a,r,Pt),o}function uo(e,n,t,a,r,i){for(var o=i||{},s=o,l=0,u=Hl.length;l<u;l++)s[Hl[l]]=$p[l];if(!e){var d,c,f;return o.size=(d=n.size)!==null&&d!==void 0?d:1,o.color=(c=n.color)!==null&&c!==void 0?c:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return Jl(s,g,n,t,a,r,oo),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function Hp(e,n,t){var a,r;if(e==null)return t;if(typeof e=="function")return(a=e(n))!==null&&a!==void 0?a:t;if(ae(e)==="object"&&"when"in e){var i,o=e,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:t:l??t}if(ae(e)==="object"&&"whenState"in e){var u,d=e,c=_r(d.whenState,n),f=c?d.then:d.else;return f===void 0?t:typeof f=="function"?(u=f(n))!==null&&u!==void 0?u:t:f??t}return(r=e)!==null&&r!==void 0?r:t}function co(e,n){var t={};if(!e)return t;var a=Array.isArray(e)?e:[e],r=U(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&ae(l)==="object"&&no(t,l,n)}else if("whenState"in o&&"then"in o){var u=_r(o.whenState,n),d=u?o.then:o.else;d&&ae(d)==="object"&&no(t,d,n)}else no(t,o,n)}}catch(c){r.e(c)}finally{r.f()}return t}function no(e,n,t){for(var a=0,r=Object.entries(n);a<r.length;a++){var i=oe(r[a],2),o=i[0],s=i[1];so.has(o)||(e[o]=Hp(s,t))}}var Sr=(function(e){function n(){var t;return re(this,n),t=ye(this,n),t.rawEmitter=t,t}return be(n,e),ie(n)})(jl.EventEmitter);var eu=Ul;function ho(e,n){var t=n.size;if(t!==0){var a=e.length;e.length+=t;var r=0;n.forEach(function(i){e[a+r]=i,r++})}}function tu(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var a=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];a&&Object.assign(e,a)}return e}function Pn(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function nu(e,n){var t=e,a=n;for(var r in t)if(Object.prototype.hasOwnProperty.call(t,r)&&t[r]!==a[r])return!1;for(var i in a)if(Object.prototype.hasOwnProperty.call(a,i)&&a[i]!==t[i])return!1;return!0}function an(e,n,t){t?e.add(n):e.delete(n)}var ru=Ue(rn());var iu={easing:"quadraticInOut",duration:150};function Bt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function fo(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function Tr(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function go(e,n,t){var a=e[n];if(a)for(var r=0;r<a.length;r++){var i=a[r];if(!(t<i.offset||t>=i.offset+i.count)){if(i.count===1)a.splice(r,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,a.splice(r+1,0,{offset:o,count:s})}return}}}function po(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var a=e[n],r=a.length,i=0;i<a.length;i++)if(t<a[i].offset){r=i;break}var o=r>0?a[r-1]:null,s=r<a.length?a[r]:null,l=o&&o.offset+o.count===t,u=s&&t+1===s.offset;l&&u?(o.count+=1+s.count,a.splice(r,1)):l?o.count++:u?(s.offset--,s.count++):a.splice(r,0,{offset:t,count:1})}function ou(e){if(!(0,ru.default)(e))throw new Error("Sigma: invalid graph instance.")}function Er(e){var n=oe(e.x,2),t=n[0],a=n[1],r=oe(e.y,2),i=r[0],o=r[1],s=Math.max(a-t,o-i),l=(a+t)/2,u=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(u)&&(u=0);var d=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-u)/s}};return d.applyTo=function(c){c.x=.5+(c.x-l)/s,c.y=.5+(c.y-u)/s},d.inverse=function(c){return{x:l+s*(c.x-.5),y:u+s*(c.y-.5)}},d.ratio=s,d}var wr={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Ar(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function su(e){return tu({},wr,e)}var jp=new Set(["italic","oblique"]),Vp=new Set(["bold","bolder","lighter"]);function Rr(e){for(var n="normal",t="normal",a=e.trim(),r=a.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(jp.has(s))t=s,i=o+1;else if(Vp.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||a,weight:n,style:t}}function In(e,n,t){var a=document.createElement(e);if(n)for(var r in n)a.style[r]=n[r];if(t)for(var i in t)a.setAttribute(i,t[i]);return a}function ma(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var gu=Ue(zt());function qp(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function Ir(e){var n=0;return e.forEach(function(t){return n+=qp(t)}),n}function pu(e,n,t){var a=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,r=n.createShader(a);if(r===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(r,t),n.compileShader(r);var i=n.getShaderParameter(r,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(r);throw n.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return r}function Mr(e,n){return pu("VERTEX",e,n)}function Nr(e,n){return pu("FRAGMENT",e,n)}function zr(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var a,r;for(a=0,r=n.length;a<r;a++)e.attachShader(t,n[a]);e.linkProgram(t);var i=e.getProgramParameter(t,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function mo(e){var n=e.gl,t=e.buffer,a=e.program,r=e.vertexShader,i=e.fragmentShader;n.deleteShader(r),n.deleteShader(i),n.deleteProgram(a),n.deleteBuffer(t)}function se(e){return e%1===0?e.toFixed(1):e.toString()}var Fr=new Map,mu=new Map,Xp=0;function xo(e,n){var t,a=(t=e.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,r=typeof a=="number"?a:typeof n.defaultValue=="number"?n.defaultValue:0;return se(r)}function _a(e,n,t){var a,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,t].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return se((s=o.value)!==null&&s!==void 0?s:0)})),Z(((a=e.attributes)!==null&&a!==void 0?a:[]).map(r)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function Kp(e){var n,t=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(xo(e,o))}),i=[].concat(Z(a),Z(r));return i.length>0&&(t+="#"+i.join("#")),t}function vu(e){var n=Kp(e);if(!Fr.has(n)){var t={},a=U(e.uniforms),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(t[i.name]=i.value)}}catch(o){a.e(o)}finally{a.f()}Fr.set(n,{shape:e,uniformValues:t,slug:n}),mu.set(n,Xp++)}return n}function Mn(e){var n;return(n=mu.get(e))!==null&&n!==void 0?n:-1}function yu(e){var n=[],t=new Set,a=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;r.test(l)&&(t.has("rotate2D")?l=l.replace(r,""):t.add("rotate2D")),n.push(l)}}}catch(u){i.e(u)}finally{i.f()}return n.join(`
`)}function bu(){return yu(Array.from(Fr.values()).map(function(e){return e.shape}))}function xu(e){var n=Array.from(Fr.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(a,r){var i=oe(a,2),o=i[0],s=i[1].shape,l=_a(s,"uv","size",function(u){var d=u.name.replace(/^a_/,"");return e!=null&&e.has(d)?"g_".concat(d):xo(s,u)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Gr(e){return yu(e)}function Nn(e){return Z(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function _u(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(c){return _a(c,"uv","size")},a=function(c){var f,g;return(f=c.inradiusFactorGLSL)!==null&&f!==void 0?f:se((g=c.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var r=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(r),`;
  context.inradiusFactor = `).concat(a(r),`;
}
`)}var i=e.map(function(d,c){return"    case ".concat(c,": // ").concat(d.name,`
      context.sdf = `).concat(t(d),`;
      context.inradiusFactor = `).concat(a(d),`;
      break;`)}).join(`
`),o=e[0],s="",l="shapeId";if(n&&n.length>1){var u=n.map(function(d,c){return"    case ".concat(d,": return ").concat(c,"; // ").concat(e[c].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(u,`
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
`)}var sn={right:0,left:1,above:2,below:3,over:4},ln=5,Or=3,_o=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,zn=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,So=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Su=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Tu=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Eu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,wu=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,To=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Br=2,pt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Br,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),$t=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Br,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Au=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Br,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),un=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Ru(e,n){var t=function(o){return _a(o,"uv","size")};if(e.length===1)return{code:lu(t(e[0])),multiShape:!1};var a=e.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(lu("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function lu(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function Yp(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=nn(e))!==null;);return e}function vo(){return vo=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var a=Yp(e,n);if(a){var r=Object.getOwnPropertyDescriptor(a,n);return r.get?r.get.call(arguments.length<3?e:t):r.value}},vo.apply(null,arguments)}function Ce(e,n,t,a){var r=vo(nn(1&a?e.prototype:e),n,t);return 2&a&&typeof r=="function"?function(i){return r.apply(t,i)}:r}var Zp=1024,Qp=1.5,Du=-1,Sa=(function(){function e(n,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Zp;re(this,e),C(this,"texture",null),C(this,"dirty",!1),C(this,"dirtyRangeStart",1/0),C(this,"dirtyRangeEnd",-1),C(this,"indexMap",new Map),C(this,"freeIndices",[]),C(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(a);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return ie(e,[{key:"computeTextureDimensions",value:function(t){var a=t*this.TEXELS_PER_ITEM,r=Math.min(a,this.maxTextureSize),i=Math.ceil(a/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(t*Qp)),r=this.gl,i=this.computeTextureDimensions(a),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var a=this.indexMap.get(t);if(a!==void 0)return a;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(t,r),r}},{key:"free",value:function(t){var a=this.indexMap.get(t);if(a!==void 0){this.indexMap.delete(t),this.freeIndices.push(a);for(var r=a*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(a)}}},{key:"getIndex",value:function(t){var a;return(a=this.indexMap.get(t))!==null&&a!==void 0?a:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,a=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/a),s=Math.floor((i-1)/a),l=o;l<=s;l++){var u=l*a,d=Math.min(u+a,this.capacity*this.TEXELS_PER_ITEM),c=Math.max(r,u),f=Math.min(i,d);if(c<f){var g=c-u,p=f-c,y=this.data.subarray(c*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,g,l,p,1,t.RGBA,t.FLOAT,y)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function tt(e){var n={},t={},a=0,r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");d in n||(n[d]=a,t[d]=u,a+=u.size)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:n,specs:t}}var Wr=(function(e){function n(t,a,r){var i;return re(this,n),i=ye(this,n,[t,a.texelsPerItem,r]),i.floatsPerItem=a.floatsPerItem,i}return be(n,e),ie(n,[{key:"updateAllAttributes",value:function(a,r){var i=this.indexMap.get(a);i===void 0&&(i=this.allocate(a));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(a,r){a>=this.capacity&&this.resize(a+1);for(var i=a*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(a)}}])})(Sa);function Ur(e,n,t){for(var a=[],r=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");if(!r.has(d)){r.add(d);var c=n.offsets[d];if(c!==void 0){var f=t?.get(i);a.push({sourceKey:u.source||d,packedOffset:c,size:u.size,isColor:u.size===4&&!!u.normalized,defaultNum:typeof u.defaultValue=="number"?u.defaultValue:u.defaultValue===!0?1:0,defaultColor:typeof u.defaultValue=="string"?u.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function $r(e,n,t,a,r,i){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],u=l.packedOffset,d=void 0;if(l.hasLifecycleHook){var c=r.get(l.sourceIndex-i);d=c.getAttributeData(n,l.sourceKey),d===null&&(d=n[l.sourceKey])}else d=n[l.sourceKey];if(l.isColor){var f=typeof d=="string"?d:l.defaultColor||a,g=Lt(f),p=oe(g,4),y=p[0],v=p[1],m=p[2],x=p[3];t[u]=y/255,t[u+1]=v/255,t[u+2]=m/255,t[u+3]=x/255}else if(l.size===1)t[u]=typeof d=="number"?d:typeof d=="boolean"?d?1:0:l.defaultNum;else{var b=Array.isArray(d)?d:null;if(b)for(var T=0;T<l.size;T++){var _;t[u+T]=(_=b[T])!==null&&_!==void 0?_:0}}}}var Dr=["r","g","b","a"];function Fn(e,n){var t=e.offsets,a=e.specs,r=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,u=n.textureWidthUniform,d=n.textureSamplerUniform,c=n.outputPrefix,f=c===void 0?"v_":c,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<r;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(u,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(u,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(d,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var y=[],v=function(){var T=x[m],_=a[T],E=t[T],A=Math.floor(E/4),w=E%4,S="".concat(s,"Texel").concat(A),k="".concat(s,"Texel").concat(A+1),P="".concat(s,"Fetched_").concat(T);if(_.size===1)g.push("  float ".concat(P," = ").concat(S,".").concat(Dr[w],";"));else if(_.size===4&&w===0)g.push("  vec4 ".concat(P," = ").concat(S,";"));else{var D=w+_.size;if(D<=4){var L="vec".concat(_.size),R=Dr.slice(w,D).join("");g.push("  ".concat(L," ").concat(P," = ").concat(S,".").concat(R,";"))}else{var I=_.size===4?"vec4":"vec".concat(_.size),G=Dr.slice(w).map(function(N){return"".concat(S,".").concat(N)}),z=Dr.slice(0,D-4).map(function(N){return"".concat(k,".").concat(N)}),M=[].concat(Z(G),Z(z)).join(", ");g.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(M,");"))}}y.push("  ".concat(f).concat(T," = ").concat(P,";"))},m=0,x=o;m<x.length;m++)v();return{fetchCode:g.join(`
`),varyingAssignments:y.join(`
`)}}function Eo(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var Jp=C(C(C(C(C(C(C(C({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function kr(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var Ht=(function(){function e(n,t,a){re(this,e),C(this,"floats",new Float32Array),C(this,"ints",new Uint32Array),C(this,"constantArray",new Float32Array),C(this,"capacity",0),C(this,"verticesCount",0),C(this,"bufferGeneration",0),C(this,"uploadedGeneration",new Map),C(this,"constantBufferGeneration",0),C(this,"uploadedConstantGeneration",new Map),C(this,"renderOffset",0),C(this,"renderCount",-1),C(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),C(this,"shadersLogged",!1),C(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Ir(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",n,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,kr(r.VERTEX_SHADER_SOURCE),kr(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Ir(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return ie(e,[{key:"kill",value:function(){mo(this.normalProgram),this.pickProgram&&mo(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,a,r,i,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Mr(a,r),u=Nr(a,i),d=zr(a,[l,u]),c={};this.UNIFORMS.forEach(function(p){var y=a.getUniformLocation(d,p);y&&(c[p]=y)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(d,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(d,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:d,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:c,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:u}}},{key:"bindProgram",value:function(t){var a=this,r=0,i=t.gl,o=t.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(d){return r+=a.bindAttribute(d,t,r,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(d){return r+=a.bindAttribute(d,t,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var u;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(u=this.renderer)!==null&&u!==void 0&&u.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(d){return r+=a.bindAttribute(d,t,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t,!1)}),this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t,!0)})):this.ATTRIBUTES.forEach(function(r){return a.unbindAttribute(r,t)})}},{key:"bindAttribute",value:function(t,a,r,i){var o=Jp[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=a.attributeLocations[t.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var u=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Ir(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,u,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,a,r){var i=a.attributeLocations[t.name],o=a.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,a){var r;Eo(a.gl,(r=a.uniformLocations[t.name])!==null&&r!==void 0?r:null,t)}},{key:"renderProgram",value:function(t,a){var r=a.gl,i=a.program,o=a.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(t,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(t,a,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:kr(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:kr(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,a){var r,i=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,o):i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),jt=2,Ta=7,ku={below:0,above:1,left:2,right:3};function em(){var e=`#version 300 es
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

`.concat(pt,`
`).concat($t,`
`).concat(un,`
`).concat(To,`
`).concat(zn,`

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
  float gap = `).concat(jt.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var tm=`#version 300 es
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
`;function nm(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ln,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=em(),c=tm,f=(function(g){function p(){var y;re(this,p);for(var v=arguments.length,m=new Array(v),x=0;x<v;x++)m[x]=arguments[x];return y=ye(this,p,[].concat(m)),C(y,"totalCount",0),C(y,"bufferCapacity",0),y}return be(p,g),ie(p,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,m=v.FLOAT,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:c,METHOD:x,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(v,m){var x=this.floats,b=v*this.STRIDE;x[b++]=m.nodeIndex,x[b++]=m.atlasX,x[b++]=m.atlasY,x[b++]=m.atlasW,x[b++]=m.atlasH,x[b++]=m.attachWidth,x[b++]=m.attachHeight,x[b++]=m.positionMode,x[b++]=m.attachmentPlacement,x[b++]=m.labelWidth,x[b++]=m.labelHeight,x[b++]=m.textHeight,x[b++]=m.labelAngle}},{key:"setUniforms",value:function(v,m){var x=m.gl,b=m.uniformLocations;x.uniformMatrix3fv(b.u_matrix,!1,v.matrix),x.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),x.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),x.uniform1f(b.u_sizeRatio,v.sizeRatio),x.uniform1f(b.u_correctionRatio,v.correctionRatio),x.uniform1f(b.u_cameraAngle,v.cameraAngle),x.uniform1f(b.u_pixelRatio,v.pixelRatio),x.uniform1f(b.u_labelMargin,p.labelMargin),x.uniform1f(b.u_zoomLabelSizeRatio,1/u(v.zoomRatio)),x.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),x.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),x.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),x.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),x.uniform1i(b.u_atlasTexture,Ta)}},{key:"reallocateAttachments",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Ce(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,m){var x=m.gl;this.totalCount!==0&&x.drawArraysInstanced(v,0,this.VERTICES,this.totalCount)}}])})(Ht);return C(f,"labelMargin",l),new f(e,n,t)}var Wt=5;function Hr(e,n){return[].concat(Z(n),Z(e.map(function(t){var a;return{attributes:(a=t.attributes)!==null&&a!==void 0?a:[]}})))}function Gn(e,n){var t=tt(Hr(e,n)),a=new Set(e.flatMap(function(u){var d;return(d=u.attributes)!==null&&d!==void 0?d:[]}).map(function(u){return u.name.replace(/^a_/,"")})),r={},i={},o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=t.offsets[l],i[l]=t.specs[l]}}catch(u){o.e(u)}finally{o.f()}return $($({},t),{},{offsets:r,specs:i})}function Cu(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,r=e.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=n.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Hr(e,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"out ".concat(y," v_").concat(p,";")}).join(`
`),u=Fn(tt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,c=u.varyingAssignments,f=`#version 300 es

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
`).concat(pt,`
`).concat($t,`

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

`).concat(d,`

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
`).concat(c,`
}
`);return f}function Lu(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=n.map(function(p,y){var v="layer_".concat(p.name),m=[].concat(Z(p.attributes.map(function(x){return"v_".concat(x.name.replace(/^a_/,""))})),Z(p.uniforms.map(function(x){return x.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(v,"(").concat(m,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=n.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),u=new Set,d=Hr(e,n).flatMap(function(p){return p.attributes}).filter(function(p){var y=p.name.replace(/^a_/,"");return u.has(y)?!1:(u.add(y),!0)}).map(function(p){var y=p.name.replace(/^a_/,""),v=p.size===1?"float":"vec".concat(p.size);return"in ".concat(v," v_").concat(y,";")}).join(`
`),c=Gr(e),f=_u(e,t),g=`#version 300 es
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
`).concat(d,`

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
`).concat(c,`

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
`);return g}function Pu(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(r){return t.add(r.name)})}),n.forEach(function(a){a.uniforms.forEach(function(r){return t.add(r.name)})}),Array.from(t)}function Iu(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,a=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:a}]}function yo(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,r=e.antialias,i=r===void 0?!0:r;return{vertexShader:Cu(n,t),fragmentShader:Lu(n,t,a,i),uniforms:Pu(n,t),attributes:Iu()}}function Fu(e,n,t){var a=Gn(e,n),r=a.specs;return Object.keys(r).map(function(i){return"flat ".concat(t," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function Mu(e){var n,t,a=e.shapes,r=e.layers,i=e.shapeGlobalIds,o=Fn(Gn(a,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(se((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(se((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(a.map(function(u,d){var c,f=i?i[d]:d;return"    case ".concat(f,": inradiusFactor = ").concat(se((c=u.inradiusFactor)!==null&&c!==void 0?c:1),"; break;")}).join(`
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
`.concat(Fu(a,r,"out"),`

`).concat(pt,`
`).concat($t,`
`).concat(un,`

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

  `).concat(_o,`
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
`);return l}function Nu(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,r=Gr(n),i=Nn(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return _a(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),u=o(n[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(u,`;
  }`)}var d=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,c=`#version 300 es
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
`.concat(Fu(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Su,`
`).concat(Tu,`
`).concat(Eu,`
`).concat(wu,`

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
  `).concat(d,`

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
`);return c}function zu(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(Nn(e)),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.includes(r.name)||n.push(r.name)}}catch(i){t.e(i)}finally{t.f()}return n}function Gu(e){return{vertexShader:Mu(e),fragmentShader:Nu(e),uniforms:zu(e.shapes)}}function Ou(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=a.shapes,u=a.layers,d=a.getAttributeTexture,c=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,g=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},p={shapes:l,layers:u,shapeGlobalIds:c},y=Gu(p),v=(function(m){function x(){var b;re(this,x);for(var T=arguments.length,_=new Array(T),E=0;E<T;E++)_[E]=arguments[E];return b=ye(this,x,[].concat(_)),C(b,"totalBackdropCount",0),C(b,"bufferCapacity",0),b}return be(x,m),ie(x,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,_=T.FLOAT,E=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:E,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:_},{name:"a_labelWidth",size:1,type:_},{name:"a_labelHeight",size:1,type:_},{name:"a_textHeight",size:1,type:_},{name:"a_positionMode",size:1,type:_},{name:"a_labelAngle",size:1,type:_},{name:"a_backdropColor",size:4,type:_},{name:"a_backdropShadowColor",size:4,type:_},{name:"a_backdropShadowBlur",size:1,type:_},{name:"a_backdropPadding",size:1,type:_},{name:"a_backdropBorderColor",size:4,type:_},{name:"a_backdropExtra",size:4,type:_},{name:"a_labelBoxOffset",size:2,type:_}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,_){var E=this.floats,A=this.STRIDE,w=T*A;E[w++]=_.nodeIndex,E[w++]=_.labelWidth,E[w++]=_.labelHeight,E[w++]=_.textHeight,E[w++]=sn[_.position],E[w++]=_.labelAngle,E[w++]=_.backdropColor[0],E[w++]=_.backdropColor[1],E[w++]=_.backdropColor[2],E[w++]=_.backdropColor[3],E[w++]=_.backdropShadowColor[0],E[w++]=_.backdropShadowColor[1],E[w++]=_.backdropShadowColor[2],E[w++]=_.backdropShadowColor[3],E[w++]=_.backdropShadowBlur,E[w++]=_.backdropPadding,E[w++]=_.backdropBorderColor[0],E[w++]=_.backdropBorderColor[1],E[w++]=_.backdropBorderColor[2],E[w++]=_.backdropBorderColor[3],E[w++]=_.backdropBorderWidth,E[w++]=_.backdropCornerRadius,E[w++]=_.backdropLabelPadding,E[w++]=_.backdropArea,E[w++]=_.labelBoxOffset[0],E[w++]=_.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,_){var E=_.gl,A=_.uniformLocations;E.uniformMatrix3fv(A.u_matrix,!1,T.matrix),E.uniform1f(A.u_sizeRatio,T.sizeRatio),E.uniform1f(A.u_correctionRatio,T.correctionRatio),E.uniform1f(A.u_cameraAngle,T.cameraAngle),E.uniform2f(A.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),E.uniform1f(A.u_pixelRatio,T.pixelRatio),E.uniform1f(A.u_labelMargin,x.labelMargin),E.uniform1f(A.u_zoomLabelSizeRatio,1/g(T.zoomRatio)),E.uniform1f(A.u_labelPixelSnapping,T.labelPixelSnapping),E.uniform1i(A.u_nodeDataTexture,T.nodeDataTextureUnit),E.uniform1i(A.u_nodeDataTextureWidth,T.nodeDataTextureWidth),E.uniform1i(A.u_nodeFrameTexture,T.nodeFrameTextureUnit),E.uniform1i(A.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var w=d();A.u_layerAttributeTexture&&w&&(w.bind(Wt),E.uniform1i(A.u_layerAttributeTexture,Wt),E.uniform1i(A.u_layerAttributeTextureWidth,w.getTextureWidth()),E.uniform1i(A.u_layerAttributeTexelsPerNode,w.getTexelsPerItem()));var S=U(Nn(l)),k;try{for(S.s();!(k=S.n()).done;){var P=k.value;this.setTypedUniform(P,_)}}catch(D){S.e(D)}finally{S.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(T,_){var E=_.gl;this.totalBackdropCount!==0&&(this.isInstanced?E.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):E.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Ce(x,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return C(v,"labelMargin",f),new v(e,n,t)}var wo=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return t=ye(this,n,[].concat(r)),C(t,"totalCharacterCount",0),C(t,"bufferCapacity",0),t}return be(n,e),ie(n,[{key:"processLabel",value:function(a,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var u=o[l];this.processCharacter(r+l,i,u,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Ce(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);function am(){var e=`#version 300 es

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

`.concat(pt,`
`).concat($t,`
`).concat(un,`
`).concat(To,`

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

  `).concat(_o,`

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
`);return e}var rm=`#version 300 es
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
`;function im(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ln,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=am(),c=(function(f){function g(){var p;re(this,g);for(var y=arguments.length,v=new Array(y),m=0;m<y;m++)v[m]=arguments[m];return p=ye(this,g,[].concat(v)),C(p,"totalCount",0),C(p,"bufferCapacity",0),p}return be(g,f),ie(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:rm,METHOD:x,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelAngle",size:1,type:v},{name:"a_padding",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,v){var m=this.floats,x=this.ints,b=y*this.STRIDE;m[b++]=v.nodeIndex,x[b++]=v.id,m[b++]=v.color,m[b++]=v.labelWidth,m[b++]=v.labelHeight,m[b++]=v.textHeight,m[b++]=v.positionMode,m[b++]=v.labelAngle,m[b++]=v.padding}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_labelMargin,g.labelMargin),m.uniform1f(x.u_zoomLabelSizeRatio,1/u(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),m.uniform1f(x.u_pickingPadding,y.labelPickingPadding),m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Ce(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return C(c,"labelMargin",l),new c(e,n,t)}var gt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},va=2,ba=1e20;function om(e,n,t,a,r){var i=e+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function sm(e,n,t,a,r){var i=e.ctx,o=e.canvasSize,s=i.measureText(n),l=s.width,u=s.actualBoundingBoxAscent,d=s.actualBoundingBoxDescent,c=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(u),p=Math.ceil(c),y=Math.max(0,Math.min(o-t,Math.ceil(c)+Math.ceil(f))),v=Math.min(o-t,g+Math.ceil(d)),m=y+2*t,x=v+2*t,b=Math.max(m*x,0),T=new Uint8ClampedArray(b),_={data:T,width:m,height:x,glyphWidth:y,glyphHeight:v,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(y===0||v===0)return _;var E=e.gridInner,A=e.gridOuter;i.clearRect(t,t,y,v),i.fillText(n,t+p,t+g);var w=i.getImageData(t,t,y,v);A.fill(ba,0,b),E.fill(0,0,b);for(var S=0;S<v;S++)for(var k=0;k<y;k++){var P=w.data[4*(S*y+k)+3]/255;if(P!==0){var D=(S+t)*m+k+t;if(P===1)A[D]=0,E[D]=ba;else{var L=.5-P;A[D]=L>0?L*L:0,E[D]=L<0?L*L:0}}}uu(A,0,0,m,x,m,e.f,e.v,e.z),uu(E,t,t,y,v,m,e.f,e.v,e.z);for(var R=0;R<b;R++){var I=Math.sqrt(A[R])-Math.sqrt(E[R]);T[R]=Math.round(255-255*(I/a+r))}return _}function uu(e,n,t,a,r,i,o,s,l){for(var u=n;u<n+a;u++)cu(e,t*i+u,i,r,o,s,l);for(var d=t;d<t+r;d++)cu(e,d*i+n,1,a,o,s,l)}function cu(e,n,t,a,r,i,o){i[0]=0,o[0]=-ba,o[1]=ba,r[0]=e[n];for(var s=1,l=0,u=0;s<a;s++){r[s]=e[n+s*t];var d=s*s;do{var c=i[l];u=(r[s]-r[c]+d-c*c)/(s-c)/2}while(u<=o[l]&&--l>-1);l++,i[l]=s,o[l]=u,o[l+1]=ba}for(var f=0,g=0;f<a;f++){for(;o[g+1]<f;)g++;var p=i[g],y=f-p;e[n+f*t]=r[p]+y*y}}var on=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return re(this,n),t=ye(this,n),C(t,"fonts",new Map),C(t,"textures",[]),C(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),C(t,"pendingGlyphs",[]),C(t,"debounceTimer",null),t.options=$($({},gt),a),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return be(n,e),ie(n,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var r=this.getFontKey(a);if(this.fonts.has(r))return r;var i=om(this.options.fontSize,a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(r,{descriptor:a,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.codePointAt(0);d!==void 0&&(i.glyphs.has(d)||(this.pendingGlyphs.push({fontKey:r,charCode:d}),o=!0))}}catch(c){s.e(c)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,u=o.style;return this.measureCtx.font="".concat(u," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,r=U(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;a+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,r=a.maxTextureSize,i=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),u;try{for(l.s();!(u=l.n()).done;){var d=u.value,c=d.fontKey,f=d.charCode,g=this.fonts.get(c);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),y=sm(g.generator,p,i,o,s),v=y.width,m=y.height;this.cursor.x+v+va>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+va,this.cursor.rowHeight=0),this.cursor.y+m+va>r&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var x=y.data,b=new Uint8ClampedArray(v*m*4),T=0;T<x.length;T++){var _=T*4;b[_]=255,b[_+1]=255,b[_+2]=255,b[_+3]=x[T]}var E=new ImageData(b,v,m);this.ctx.putImageData(E,this.cursor.x,this.cursor.y);var A={charCode:f,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-i,bearingY:y.glyphTop+i,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:v,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,A),this.cursor.x+=v+va,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(w){l.e(w)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(a,Math.max(this.cursor.x,r?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+va),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(gu.EventEmitter);C(on,"ATLAS_UPDATED_EVENT","atlasUpdated");var lm=gt.fontSize;function Bu(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(se(lm),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(pt,`
`).concat($t,`
`).concat(un,`
`).concat(So,`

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
`);return n}function Wu(){var e=`#version 300 es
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
`;return e}function Uu(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function $u(){return{vertexShader:Bu(),fragmentShader:Wu(),uniforms:Uu()}}function Hu(e,n,t,a){var r,i,o=a.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:ln,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=$u(),c=(function(f){function g(p,y,v){var m,x,b,T;if(re(this,g),T=ye(this,g,[p,y,v]),C(T,"atlasTexture",null),C(T,"atlasNeedsUpdate",!1),C(T,"labelGlyphCache",new Map),T.atlasFontSize=gt.fontSize*ma(),T.atlasManager=new on({fontSize:T.atlasFontSize}),T.gamma=.025,T.sdfBuffer=gt.cutoff,T.atlasTexture=p.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,T.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),T.atlasManager.on(on.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var _={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((x=s.font)===null||x===void 0?void 0:x.weight)||"normal",style:((b=s.font)===null||b===void 0?void 0:b.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(_),T}return be(g,f),ie(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d.vertexShader,FRAGMENT_SHADER_SOURCE:d.fragmentShader,METHOD:x,UNIFORMS:d.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_charOffset",size:2,type:v},{name:"a_charSize",size:2,type:v},{name:"a_texCoords",size:4,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_verticalCenter",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,v){if(v.hidden||!v.text){this.labelGlyphCache.delete(y);return}var m=v.text,x=v.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,x);var b=[],T=[],_=0,E=0,A=0,w=U(m),S;try{for(w.s();!(S=w.n()).done;){var k=S.value,P=k.codePointAt(0);if(P===void 0){b.push(void 0),T.push(_);continue}var D=this.atlasManager.getGlyph(P,x);b.push(D),T.push(_),D&&(_+=D.advance,E=Math.max(E,D.bearingY),A=Math.max(A,D.atlasHeight-D.bearingY))}}catch(L){w.e(L)}finally{w.f()}this.labelGlyphCache.set(y,{glyphs:b,xOffsets:T,totalWidth:_,totalHeight:E+A,verticalCenterOffset:(E-A)/2})}},{key:"processCharacter",value:function(y,v,m,x){var b=this.floats,T=this.STRIDE,_=y*T,E=this.labelGlyphCache.get(v.parentKey);if(!E||!E.glyphs[x]){for(var A=0;A<T;A++)b[_+A]=0;return}var w=E.glyphs[x],S=E.xOffsets[x],k=v.size/this.atlasFontSize,P=He(v.color),D=_;b[D++]=v.nodeIndex,b[D++]=(S+w.bearingX)*k,b[D++]=-w.bearingY*k,b[D++]=w.atlasWidth*k,b[D++]=w.atlasHeight*k,b[D++]=w.atlasX,b[D++]=w.atlasY,b[D++]=w.atlasWidth,b[D++]=w.atlasHeight,b[D++]=P,b[D++]=v.margin,b[D++]=sn[v.position],b[D++]=E.totalWidth*k,b[D++]=v.size,b[D++]=E.verticalCenterOffset*k,b[D++]=E.totalHeight*k,b[D++]=v.labelAngle}},{key:"processLabel",value:function(y,v,m){return this.prepareLabelGlyphs(y,m),Ce(g,"processLabel",this,3)([y,v,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,v=this.atlasManager.getTextures();if(v.length!==0){var m=v[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,m.width,m.height,0,y.RGBA,y.UNSIGNED_BYTE,m.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var b=this.atlasManager.getTextures();b.length>0?m.uniform2f(x.u_atlasSize,b[0].width,b[0].height):m.uniform2f(x.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(x.u_atlas,0),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),m.uniform1f(x.u_gamma,this.gamma),m.uniform1f(x.u_sdfBuffer,this.sdfBuffer),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,v){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Ce(g,"renderProgram",this,3)([y,v])}},{key:"registerFont",value:function(y){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:v,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,v,m){var x=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var b=0,T=0,_=0,E=U(y),A;try{for(E.s();!(A=E.n()).done;){var w=A.value,S=w.codePointAt(0);if(S!==void 0){var k=this.atlasManager.getGlyph(S,x);k&&(b+=k.advance,T=Math.max(T,k.bearingY),_=Math.max(_,k.atlasHeight-k.bearingY))}}}catch(D){E.e(D)}finally{E.f()}var P=v/this.atlasFontSize;return{width:b*P,height:v,textHeight:(T+_)*P}}},{key:"ensureGlyphsReady",value:function(y,v){var m=v||this.defaultFontKey,x=U(y),b;try{for(x.s();!(b=x.n()).done;){var T=b.value;this.atlasManager.ensureGlyphs(T,m)}}catch(_){x.e(_)}finally{x.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ce(g,"kill",this,3)([])}}])})(wo);return C(c,"labelMargin",l),C(c,"zoomToLabelSizeRatioFunction",u),new c(e,n,t)}var um=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function cm(e,n,t){var a=Gr(e),r=Nn(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=Ru(e,t),o=i.code,s=i.multiShape,l=Gn(e,n),u=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),d=Fn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=d.fetchCode,f=d.varyingAssignments,g=`#version 300 es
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
`).concat(u,`

`).concat(pt,`
`).concat($t,`
`).concat(a,`
`).concat(o,`
`).concat(So,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(c,`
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
`);return g}var Ao=(function(){function e(n,t){re(this,e),C(this,"uniformLocations",{});var a=t.shapes,r=t.layers,i=t.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=Nn(a),this.hasAttributeData=Object.keys(Gn(a,r).offsets).length>0,this.vertexShader=Mr(n,cm(a,r,i)),this.fragmentShader=Nr(n,um),this.program=zr(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(m){return m.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;this.uniformLocations[u]=n.getUniformLocation(this.program,u)}}catch(m){s.e(m)}finally{s.f()}var d=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var c=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(c.s();!(f=c.n()).done;){var g=oe(f.value,2),p=g[0],y=g[1],v=n.getAttribLocation(this.program,p);v>=0&&(n.enableVertexAttribArray(v),n.vertexAttribPointer(v,1,n.FLOAT,!1,d,y))}}catch(m){c.e(m)}finally{c.f()}n.bindVertexArray(null)}return ie(e,[{key:"run",value:function(t,a,r,i,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Wt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Wt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.shapeUniforms),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;Eo(s,this.uniformLocations[c.name],c)}}catch(f){u.e(f)}finally{u.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();C(Ao,"FLOATS_PER_POINT",3);function Ro(e,n,t,a,r){var i,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var u={},d=[],c;l.forEach(function(A,w){var S=vu(A);w===0&&(c=S),u[A.name]=w,d[w]=Mn(S)});var f=Z(a.layers),g=yo({shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0,antialias:r}),p=Hu(e,null,t,{label:s}),y=Ou(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return E.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?d:void 0}),v=im(e,n,t,{label:s}),m=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?nm(e,null,t,{label:s}):null,x=new Ao(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0}),b=Hr(l,f),T=tt(b),_=(i=(function(A){function w(S,k,P){var D;re(this,w),D=ye(this,w,[S,k,P]),C(D,"layerLifecycles",new Map),C(D,"layersNeedingRegeneration",new Set),C(D,"attrDescriptors",[]),D._pickingBuffer=k;var L=_.layerTextures.get(S);L||(L=new Wr(S,T),_.layerTextures.set(S,L)),D.layerAttributeTexture=L;var R=_.textureRefCounts.get(S)||0;_.textureRefCounts.set(S,R+1),D.packedAttributeData=new Float32Array(T.floatsPerItem),f.forEach(function(G,z){if(G.lifecycle){var M={gl:S,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(X){return S.getUniformLocation(D.normalProgram.program,X)},requestShaderRegeneration:function(){D.layersNeedingRegeneration.add(z)},requestRefresh:function(){P.refresh()}},N=G.lifecycle(M);D.layerLifecycles.set(z,N)}}),D.layerLifecycles.forEach(function(G){var z;(z=G.init)===null||z===void 0||z.call(G)});var I=new Map;return D.layerLifecycles.forEach(function(G,z){G.getAttributeData&&I.set(z,G)}),D.attrDescriptors=Ur(b,T,I),D}return be(w,A),ie(w,[{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,P=k.FLOAT,D=k.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:D,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var k=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(z,M){if(k.layersNeedingRegeneration.has(M)){var N=k.layerLifecycles.get(M);if(N!=null&&N.regenerate){var B=N.regenerate();return $($({},B),{},{lifecycle:z.lifecycle})}}return z}),this.layersNeedingRegeneration.clear(),g=yo({shapes:l,layers:f,shapeGlobalIds:l.length>1?d:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,D=this.normalProgram,L=D.program,R=D.buffer,I=D.vertexShader,G=D.fragmentShader;P.deleteProgram(L),P.deleteBuffer(R),P.deleteShader(I),P.deleteShader(G),this.normalProgram=this.getProgramInfo("normal",P,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(k,P,D,L){var R=P*this.STRIDE;if(D.visibility==="hidden"){for(var I=R+this.STRIDE;R<I;R++)this.floats[R]=0;this.floats[P*this.STRIDE]=Du;return}this.processVisibleItem(tn(k),R,D,L)}},{key:"processVisibleItem",value:function(k,P,D,L){var R,I=this.floats,G=this.ints;if(I[P++]=L,G[P++]=k,I[P++]=(R=D.opacity)!==null&&R!==void 0?R:1,T.floatsPerItem!==0){var z=this.packedAttributeData;$r(this.attrDescriptors,D,z,D.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(L,z)}}},{key:"setUniforms",value:function(k,P){var D=this,L=P.gl,R=P.uniformLocations;R.u_matrix&&L.uniformMatrix3fv(R.u_matrix,!1,k.matrix),R.u_sizeRatio&&L.uniform1f(R.u_sizeRatio,k.sizeRatio),R.u_correctionRatio&&L.uniform1f(R.u_correctionRatio,k.correctionRatio),R.u_pickingPadding&&L.uniform1f(R.u_pickingPadding,k.nodePickingPadding),R.u_cameraAngle&&L.uniform1f(R.u_cameraAngle,k.cameraAngle),R.u_nodeDataTexture&&L.uniform1i(R.u_nodeDataTexture,k.nodeDataTextureUnit),R.u_nodeDataTextureWidth&&L.uniform1i(R.u_nodeDataTextureWidth,k.nodeDataTextureWidth),R.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Wt),L.uniform1i(R.u_layerAttributeTexture,Wt)),R.u_layerAttributeTextureWidth&&L.uniform1i(R.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),R.u_layerAttributeTexelsPerNode&&L.uniform1i(R.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(G){D.setTypedUniform(G,P)})}),f.forEach(function(I){I.uniforms.forEach(function(G){D.setTypedUniform(G,P)})})}},{key:"render",value:function(k,P,D){this.maybeRegenerateShaders(),Ce(w,"render",this,3)([k,P,D])}},{key:"renderProgram",value:function(k,P){var D=P.gl,L=P.program;D.useProgram(L),P===this.normalProgram&&this.layerLifecycles.forEach(function(R){var I;(I=R.beforeRender)===null||I===void 0||I.call(R)}),Ce(w,"renderProgram",this,3)([k,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(D){var L;(L=D.kill)===null||L===void 0||L.call(D)}),this.layerLifecycles.clear();var k=this.normalProgram.gl,P=(_.textureRefCounts.get(k)||1)-1;P<=0?(this.layerAttributeTexture.kill(),_.layerTextures.delete(k),_.textureRefCounts.delete(k)):_.textureRefCounts.set(k,P),Ce(w,"kill",this,3)([])}}])})(Ht),C(i,"layerTextures",new WeakMap),C(i,"textureRefCounts",new WeakMap),i),E=new _(e,null,t);return{nodeProgram:E,labelProgram:p,backdropProgram:y,labelBackgroundProgram:v,attachmentProgram:m,framePass:x,shapeSlug:c,shapeNameToIndex:l.length>1?u:void 0,shapeGlobalIds:l.length>1?d:void 0}}var Ut=6;function Ea(e){var n=e.offsets,t=e.specs,a=e.floatsPerItem,r=Object.keys(n);if(r.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(g){var p=t[g].size===1?"float":"vec".concat(t[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),u=s.map(function(g){return"in ".concat(g)}).join(`
`),d=Fn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),c=d.fetchCode,f=d.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:u,fetchCode:c,varyingAssignments:f}}function dm(e){return`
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
`)}function hm(e){return`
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
`)}function ju(e){return`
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
`)}function Do(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function fm(e){return`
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
`)}function gm(e){return`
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
`)}function pm(e){return`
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
`)}function mm(e){return`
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
`)}function Cr(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function Vu(e,n){var t=[];return Cr(n,"path_".concat(e,"_length"))||t.push(fm(e)),Cr(n,"path_".concat(e,"_closest_t"))||t.push(gm(e)),Cr(n,"path_".concat(e,"_distance"))||t.push(pm(e)),Cr(n,"path_".concat(e,"_t_at_distance"))||t.push(mm(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function qu(e){var n,t,a,r=e.paths,i=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var Xu=WebGL2RenderingContext,xa=Xu.FLOAT,du=Xu.UNSIGNED_BYTE;function vm(e,n,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(a);return e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function ko(e){var n=new Set,t=[],a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;n.has(i.name)||(n.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(ju(i.name)),t.push(Vu(i.name,i.glsl)))}}catch(o){a.e(o)}finally{a.f()}return t.join(`

`)}function ym(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.push("// Extremity: ".concat(r.name)),n.push(r.glsl)}}catch(i){t.e(i)}finally{t.f()}return n.join(`

`)}var bm=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function xm(e,n){var t=n.queryName,a=n.pathFunc,r=n.returnType,i=n.params,o=n.args;if(e.length===1)return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,u){return"    case ".concat(u,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Co(e){return bm.map(function(n){return xm(e,n)}).join(`

`)}function _m(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,a){return"    case ".concat(a,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Sm(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;n.push(dm(r.name)),n.push(hm(r.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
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

`)}function Tm(e,n,t,a,r){var i=tt([].concat(Z(e),Z(t))),o=Ea(i),s=Gn(a,r),l=Object.keys(s.offsets),u=function(A){var w=s.specs[A].size;return w===1?"float":"vec".concat(w)},d=l.map(function(E){return"".concat(u(E)," v_source_").concat(E,`;
`).concat(u(E)," v_target_").concat(E,";")}).join(`
`),c=Fn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Fn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(E){return"".concat(u(E)," g_").concat(E,";")}).join(`
`),p=l.map(function(E){return"  g_".concat(E," = v_source_").concat(E,";")}).join(`
`),y=l.map(function(E){return"  g_".concat(E," = v_target_").concat(E,";")}).join(`
`),v=new Set,m=[],x=function(A){v.has(A.name)||(v.add(A.name),m.push("uniform ".concat(A.type," ").concat(A.name,";")))};e.forEach(function(E){return E.uniforms.forEach(x)}),n.forEach(function(E){return E.uniforms.forEach(x)});var b=n.map(function(E){return se(E.widthFactor)}).join(", "),T=Math.max.apply(Math,Z(e.map(function(E){return E.minBodyLengthRatio||0}))),_=`#version 300 es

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
`).concat(d,`
`).concat(g,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(b,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(pt,`
`).concat($t,`

// Shape SDFs for node boundary clamping
`).concat(bu(),`
`).concat(xu(new Set(l)),`

// Path functions
`).concat(ko(e),`
`).concat(Co(e),`
`).concat(Sm(e),`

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
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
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
  float minBodyLengthRatio = `).concat(se(T),`;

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
`);return _}var Lr=0,hu=1,Pr=2;function Em(e,n,t){var a=[];t&&(a.push([Lr,0,-1],[Lr,0,1]),a.push([Lr,1,-1],[Lr,1,1]));for(var r=0;r<=e;r++){var i=r/e;a.push([hu,i,-1],[hu,i,1])}return n&&(a.push([Pr,0,-1],[Pr,0,1]),a.push([Pr,1,-1],[Pr,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:xa},{name:"a_zoneT",size:1,type:xa},{name:"a_side",size:1,type:xa}],verticesPerEdge:a.length}}function wm(e,n,t,a){var r=tt([].concat(Z(e),Z(t))),i=Ea(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],u=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(v){return v.uniforms.forEach(u)}),n.forEach(function(v){return v.uniforms.forEach(u)}),t.forEach(function(v){return v.uniforms.forEach(u)});var d=a.map(function(v){var m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," ").concat(v.name,";")}).join(`
`),c=n.map(function(v){return se(v.widthFactor)}).join(", "),f=Math.max.apply(Math,Z(e.map(function(v){return v.minBodyLengthRatio||0}))),g=t.some(function(v){return v.needsNodeColors}),p=e.some(function(v){return v.needsNodeSize}),y=`#version 300 es

// Constant attributes (per vertex)
`.concat(d,`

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(c,`);

// All path functions
`).concat(ko(e),`

// Path selector functions
`).concat(Co(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(pt,`
`).concat(g?Au:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(un,`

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
  float minBodyLengthRatio = `).concat(se(f),`;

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
`);return y}function Am(e,n,t,a){var r=tt([].concat(Z(e),Z(t))),i=Ea(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],u=function(x){!o.has(x.name)&&!s.has(x.name)&&(s.add(x.name),l.push("uniform ".concat(x.type," ").concat(x.name,";")))};e.forEach(function(m){return m.uniforms.forEach(u)}),n.forEach(function(m){return m.uniforms.forEach(u)}),t.forEach(function(m){return m.uniforms.forEach(u)});var d=n.map(function(m){var x;return se((x=m.baseRatio)!==null&&x!==void 0?x:.5)}).join(", "),c=function(x){var b,T;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(x,"]"):se((b=(T=n[0])===null||T===void 0?void 0:T.baseRatio)!==null&&b!==void 0?b:.5)},f=n.some(function(m){return lt(m.length)?!0:m.length>0}),g=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),y=t.map(function(m,x){return"  // Layer ".concat(x+1,": ").concat(m.name,`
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
const float EXTREMITY_BASE_RATIOS[`.concat(n.length,"] = float[](").concat(d,");"):"",`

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
`).concat(ko(e),`

// Path selector functions
`).concat(Co(e),`

// All extremity functions
`).concat(ym(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(_m(n),`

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
  float headBaseRatio = `.concat(c("v_headId"),`;
  float tailBaseRatio = `).concat(c("v_tailId"),`;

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
`);return v}function Rm(e,n,t){var a=lt(n.length)?!0:n.length>0,r=lt(t.length)?!0:t.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Em(e.segments,a,r)}function bo(e){var n,t=qu(e),a=t.paths,r=t.extremities,i=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,u=new Map,d=U(a),c;try{for(d.s();!(c=d.n()).done;){var f=c.value,g=U(r),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=U(r),m;try{for(v.s();!(m=v.n()).done;){var x=m.value,b="".concat(f.name,":").concat(y.name,":").concat(x.name),T=Rm(f,y,x);s.set(b,T.verticesPerEdge),l.set(b,T.data);var _=U(T.attributes),E;try{for(_.s();!(E=_.n()).done;){var A=E.value;u.has(A.name)||u.set(A.name,A)}}catch(Q){_.e(Q)}finally{_.f()}}}catch(Q){v.e(Q)}finally{v.f()}}}catch(Q){g.e(Q)}finally{g.f()}}}catch(Q){d.e(Q)}finally{d.f()}var w=Array.from(u.values()),S={};w.forEach(function(Q,ee){S[Q.name]=ee});var k=0,P="",D=U(s),L;try{for(D.s();!(L=D.n()).done;){var R=oe(L.value,2),I=R[0],G=R[1];G>k&&(k=G,P=I)}}catch(Q){D.e(Q)}finally{D.f()}var z=l.get(P)||[],M=P.split(":"),N=oe(M,1),B=N[0],X=a.find(function(Q){return Q.name===B}),V=[];X!=null&&X.generateConstantData?V=X.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var te=z.map(function(Q){var ee=new Array(w.length).fill(0);return V.forEach(function(ot,Be){var At=S[ot.name];At!==void 0&&Be<Q.length&&(ee[At]=Q[Be])}),ee});return{vertexShader:wm(a,r,i,w),fragmentShader:Am(a,r,i,o),uniforms:vm(a,r,i),attributes:Dm(),verticesPerEdge:k,constantData:te,constantAttributes:w,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Dm(e,n,t){return[{name:"a_edgeIndex",size:1,type:xa},{name:"a_color",size:4,type:du,normalized:!0},{name:"a_id",size:4,type:du,normalized:!0},{name:"a_opacity",size:1,type:xa}]}var km=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Ku=(function(){function e(n,t){re(this,e),C(this,"uniformLocations",{});var a=t.paths,r=t.extremities,i=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=tt([].concat(Z(a),Z(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Gn(o,s).offsets).length>0,this.vertexShader=Mr(n,Tm(a,r,i,o,s)),this.fragmentShader=Nr(n,km),this.program=zr(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var u=0,d=[].concat(Z(a),Z(r));u<d.length;u++){var c=d[u],f=U(c.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(b){f.e(b)}finally{f.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(b){return b.name}))),v=U(y),m;try{for(v.s();!(m=v.n()).done;){var x=m.value;this.uniformLocations[x]=n.getUniformLocation(this.program,x)}}catch(b){v.e(b)}finally{v.f()}this.vao=n.createVertexArray()}return ie(e,[{key:"run",value:function(t,a,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Ut),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Ut),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Wt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Wt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.customUniforms),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;Eo(s,this.uniformLocations[c.name],c)}}catch(f){u.e(f)}finally{u.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function ya(e,n,t,a,r,i){if(e.length===1)return"".concat(a," ").concat(n,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(a," ").concat(n,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var Cm=`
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
`;function Lm(e,n){var t=se(e),a=se(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(t,") / (").concat(a," - ").concat(t,`);
  return 1.0;
}
`)}var Pm=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Im=`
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
`;function Yu(e){var n=e.paths,t=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,r=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||ju(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Vu(s.name,s.glsl),`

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

`.concat(pt,`
`).concat(un,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(ya(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ya(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ya(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(ya(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(ya(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Cm,`
`).concat(Lm(t,a),`
`).concat(Pm,`
`).concat(Im,`
`)}var Fm=gt.fontSize,Mm=new Map,Zu=24,fu=(Zu+1)*2;function Nm(e){var n=e.paths,t=e.fontSizeMode,a=e.headLengthRatio,r=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",u=Ot(),d=tt([].concat(Z(n),[u])),c=Ea(d),f=`#version 300 es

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

`).concat(c.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(se(Fm),`;
const float HEAD_RATIO = `).concat(se(a),`;
const float TAIL_RATIO = `).concat(se(r),`;
const int RIBBON_SEGMENTS = `).concat(Zu,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(c.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Yu({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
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
`);return f}var zm=`#version 300 es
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
`;function Qu(e,n,t,a){var r=a.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Ot(),l=tt([].concat(Z(i),[s])),u=Ur([].concat(Z(i),[s]),l),d=Nm(r),c=(function(f){function g(p,y,v){var m;return re(this,g),m=ye(this,g,[p,y,v]),C(m,"totalCount",0),C(m,"bufferCapacity",0),C(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new Wr(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return be(g,f),ie(g,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP,b=[],T=0;T<fu;T++)b.push([T]);var _=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&_.push("u_zoomSizeRatio"),l.floatsPerItem>0&&_.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:fu,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:zm,METHOD:x,UNIFORMS:_,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:v},{name:"a_edgeAttrIndex",size:1,type:v},{name:"a_baseFontSize",size:1,type:v},{name:"a_totalTextWidth",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_margin",size:1,type:v},{name:"a_padding",size:1,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:v}],CONSTANT_DATA:b}}},{key:"processEdgeLabelBackground",value:function(y,v,m){var x=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){x=this.edgeAttributeTexture.allocate(v);var b=this.packedAttributeData;$r(u,m.edgeAttributes,b,"",Mm,0),this.edgeAttributeTexture.updateAllAttributes(v,b)}var T=this.floats,_=this.ints,E=y*this.STRIDE;T[E++]=m.edgeIndex,T[E++]=x,T[E++]=m.baseFontSize,T[E++]=m.totalTextWidth,T[E++]=m.positionMode,T[E++]=m.margin,T[E++]=m.padding,T[E++]=m.color,_[E++]=m.id}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;if(m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width,y.height),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),x.u_edgeDataTexture!==void 0&&m.uniform1i(x.u_edgeDataTexture,y.edgeDataTextureUnit),x.u_edgeDataTextureWidth!==void 0&&m.uniform1i(x.u_edgeDataTextureWidth,y.edgeDataTextureWidth),x.u_edgeFrameTexture!==void 0&&m.uniform1i(x.u_edgeFrameTexture,y.edgeFrameTextureUnit),x.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(x.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&x.u_zoomSizeRatio!==void 0){var b=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(x.u_zoomSizeRatio,1/b(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&x.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ut),m.uniform1i(x.u_edgeAttributeTexture,Ut),m.uniform1i(x.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(x.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,v){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Ce(g,"renderProgram",this,3)([y,v])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ce(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Ce(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return new c(e,n,t)}function Ju(e){var n,t,a,r,i,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(r=e.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Gm=gt.fontSize,Om=17/64;function Bm(e){var n=e.paths,t=e.hasBorder,a=t===void 0?!1:t,r=e.fontSizeMode,i=r===void 0?"fixed":r,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,u=l===void 0?.6:l,d=e.keepUpright,c=d===void 0?!0:d,f=i==="scaled",g=n.some(function(x){return x.hasSharpCorners}),p=Ot(),y=tt([].concat(Z(n),[p])),v=Ea(y),m=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(se(Gm),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(se(Om),`;  // Baseline to visual center ratio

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
`).concat(Yu({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:u}),`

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
  float readingSign = `).concat(c?"screenDir":"1.0",`;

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
`);return m}function Wm(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,a=`#version 300 es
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
`);return a}function Um(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&a.push("u_zoomSizeRatio"),n&&a.push("u_borderWidth");var r=U(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;a.includes(u.name)||a.push(u.name)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return a}function ec(e){var n=e.hasBorder,t=n===void 0?!1:n,a=e.fontSizeMode,r=a===void 0?"fixed":a;return{vertexShader:Bm(e),fragmentShader:Wm({hasBorder:t}),uniforms:Um(e.paths,t,r)}}var $m=new Map;function Hm(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function tc(e,n,t,a){var r=a.color,i=a.margin,o=a.textBorder,s=Ju(a),l=s.paths,u=s.fontSizeMode,d=s.minVisibilityThreshold,c=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=ec({paths:l,hasBorder:g,fontSizeMode:u,minVisibilityThreshold:d,fullVisibilityThreshold:c,keepUpright:f}),y=(function(v){function m(x,b,T){var _;re(this,m),_=ye(this,m,[x,b,T]),C(_,"atlasTexture",null),C(_,"atlasNeedsUpdate",!1),C(_,"refreshTimeout",null),C(_,"labelGlyphCache",new Map),C(_,"edgeAttributeTexture",null);var E=Ot();if(_.attributeLayout=tt([].concat(Z(l),[E])),_.attrDescriptors=Ur([].concat(Z(l),[E]),_.attributeLayout),_.edgeAttributeTexture=new Wr(x,_.attributeLayout),_.packedAttributeData=new Float32Array(_.attributeLayout.floatsPerItem),_.atlasManager=new on,_.gamma=.025,_.sdfBuffer=gt.cutoff,_.atlasTexture=x.createTexture(),!_.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");x.bindTexture(x.TEXTURE_2D,_.atlasTexture),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindTexture(x.TEXTURE_2D,null),_.atlasManager.on(on.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0,_.refreshTimeout!==null&&clearTimeout(_.refreshTimeout),_.refreshTimeout=setTimeout(function(){_.refreshTimeout=null,_.renderer.refresh()},0)});var A={family:"sans-serif",weight:"normal",style:"normal"};return _.defaultFontKey=_.atlasManager.registerFont(A),_}return be(m,v),ie(m,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,T=b.FLOAT,_=b.UNSIGNED_BYTE,E=b.TRIANGLE_STRIP,A=new Set,w=[],S=U(l),k;try{for(S.s();!(k=S.n()).done;){var P=k.value,D=U(P.attributes),L;try{for(D.s();!(L=D.n()).done;){var R=L.value,I=R.name.startsWith("a_")?R.name:"a_".concat(R.name);A.has(I)||(A.add(I),w.push({name:I,size:R.size,type:R.type}))}}catch(G){D.e(G)}finally{D.f()}}}catch(G){S.e(G)}finally{S.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:E,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:_,normalized:!0}].concat(Z(g?[{name:"a_borderColor",size:4,type:_,normalized:!0}]:[]),Z(w.filter(function(G){return!["a_curvature","curvature"].includes(G.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(b);return}var _=T.text,E=T.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(_,E);var A=[],w=[],S=0,k=U(_),P;try{for(k.s();!(P=k.n()).done;){var D=P.value,L=D.codePointAt(0);if(L===void 0){A.push(void 0),w.push(S);continue}var R=this.atlasManager.getGlyph(L,E);A.push(R),w.push(S),R&&(S+=R.advance)}}catch(I){k.e(I)}finally{k.f()}this.labelGlyphCache.set(b,{glyphs:A,xOffsets:w,totalWidth:S})}},{key:"processCharacter",value:function(b,T,_,E){var A,w,S,k=this.floats,P=this.STRIDE,D=b*P,L=this.labelGlyphCache.get(T.parentKey);if(!L||!L.glyphs[E]){for(var R=0;R<P;R++)k[D+R]=0;return}var I=L.glyphs[E],G=L.xOffsets[E],z=m.labelColor,M=z&&ae(z)==="object"&&"color"in z&&z.color?z.color:T.color,N=He(M),B=D;k[B++]=T.edgeIndex,k[B++]=(A=(w=this.edgeAttributeTexture)===null||w===void 0?void 0:w.getIndex(T.parentKey))!==null&&A!==void 0?A:0,k[B++]=T.size,k[B++]=G,k[B++]=I.advance,k[B++]=L.totalWidth,k[B++]=Hm(T.position),k[B++]=I.atlasWidth,k[B++]=I.atlasHeight,k[B++]=I.bearingX,k[B++]=-I.bearingY,k[B++]=I.atlasX,k[B++]=I.atlasY,k[B++]=I.atlasWidth,k[B++]=I.atlasHeight;var X=(S=m.labelMargin)!==null&&S!==void 0?S:T.margin;if(k[B++]=X,k[B++]=0,k[B++]=N,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",k[B++]=He(V)}var te=new Set,Q=U(l),ee;try{for(Q.s();!(ee=Q.n()).done;){var ot=ee.value,Be=U(ot.attributes),At;try{for(Be.s();!(At=Be.n()).done;){var Sn=At.value,ta=Sn.name.startsWith("a_")?Sn.name.slice(2):Sn.name;if(ta!=="curvature"&&!te.has(ta)){te.add(ta);for(var na=0;na<Sn.size;na++)k[B++]=0}}}catch(aa){Be.e(aa)}finally{Be.f()}}}catch(aa){Q.e(aa)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(b,T,_){if(this.prepareLabelGlyphs(b,_),this.edgeAttributeTexture&&!_.hidden&&_.text){this.edgeAttributeTexture.allocate(b);var E=this.packedAttributeData;$r(this.attrDescriptors,_.edgeAttributes,E,"",$m,0),this.edgeAttributeTexture.updateAllAttributes(b,E)}return Ce(m,"processLabel",this,3)([b,T,_])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,T=this.atlasManager.getTextures();if(T.length!==0){var _=T[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,_.width,_.height,0,b.RGBA,b.UNSIGNED_BYTE,_.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,T){var _=T.gl,E=T.uniformLocations,A=this.atlasManager.getTextures(),w=A.length>0?[A[0].width,A[0].height]:[1,1];if(_.uniformMatrix3fv(E.u_matrix,!1,b.matrix),_.uniform1f(E.u_sizeRatio,b.sizeRatio),_.uniform1f(E.u_correctionRatio,b.correctionRatio),_.uniform1f(E.u_pixelRatio,b.pixelRatio),_.uniform1f(E.u_cameraAngle,b.cameraAngle),_.uniform1f(E.u_sdfBufferPixels,gt.buffer),_.uniform2f(E.u_resolution,b.width,b.height),_.uniform2f(E.u_atlasSize,w[0],w[1]),_.uniform1f(E.u_gamma,this.gamma),_.uniform1f(E.u_sdfBuffer,this.sdfBuffer),_.activeTexture(_.TEXTURE0),_.bindTexture(_.TEXTURE_2D,this.atlasTexture),_.uniform1i(E.u_atlas,0),E.u_nodeDataTexture!==void 0&&_.uniform1i(E.u_nodeDataTexture,b.nodeDataTextureUnit),E.u_nodeDataTextureWidth!==void 0&&_.uniform1i(E.u_nodeDataTextureWidth,b.nodeDataTextureWidth),E.u_edgeDataTexture!==void 0&&_.uniform1i(E.u_edgeDataTexture,b.edgeDataTextureUnit),E.u_edgeDataTextureWidth!==void 0&&_.uniform1i(E.u_edgeDataTextureWidth,b.edgeDataTextureWidth),E.u_edgeFrameTexture!==void 0&&_.uniform1i(E.u_edgeFrameTexture,b.edgeFrameTextureUnit),E.u_edgeFrameTextureWidth!==void 0&&_.uniform1i(E.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),g&&o&&E.u_borderWidth!==void 0){var S=o.width/gt.buffer*this.sdfBuffer;_.uniform1f(E.u_borderWidth,S)}if(this.edgeAttributeTexture&&E.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ut),_.uniform1i(E.u_edgeAttributeTexture,Ut),_.uniform1i(E.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),_.uniform1i(E.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),u==="scaled"&&E.u_zoomSizeRatio!==void 0){var k=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/k(b.zoomRatio);_.uniform1f(E.u_zoomSizeRatio,P)}}},{key:"renderProgram",value:function(b,T){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Ce(m,"renderProgram",this,3)([b,T])}},{key:"registerFont",value:function(b){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",_=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:T,style:_})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(b,T){var _=T||this.defaultFontKey,E=U(b),A;try{for(E.s();!(A=E.n()).done;){var w=A.value;this.atlasManager.ensureGlyphs(w,_)}}catch(S){E.e(S)}finally{E.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(b,T){var _=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,_),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var E=0,A=U(b),w;try{for(A.s();!(w=A.n()).done;){var S=w.value,k=S.codePointAt(0);if(k!==void 0){var P=this.atlasManager.getGlyph(k,_);P&&(E+=P.advance)}}}catch(D){A.e(D)}finally{A.f()}return E}},{key:"measureLabel",value:function(b,T,_){var E=this.measureLabelAtlasWidth(b,_),A=T/gt.fontSize;return{width:E*A,height:T,textHeight:T}}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ce(m,"kill",this,3)([])}}])})(wo);return C(y,"labelColor",r),C(y,"labelMargin",i),new y(e,n,t)}function jm(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Lo(e,n,t,a,r,i,o){var s,l,u=qu(a),d=u.paths,c=u.layers,f=u.defaultHead,g=u.defaultTail,p=[jm()].concat(Z(u.extremities)),y={},v={};d.forEach(function(D,L){return y[D.name]=L}),p.forEach(function(D,L){return v[D.name]=L});var m=(s=v[f])!==null&&s!==void 0?s:0,x=(l=v[g])!==null&&l!==void 0?l:0,b=null,T=tt([].concat(Z(d),Z(c))),_=(function(D){function L(R,I,G){var z;re(this,L),b||(b=bo({paths:d,extremities:p,layers:c,antialias:r})),z=ye(this,L,[R,I,G]),C(z,"layerLifecycles",new Map),C(z,"needsShaderRegeneration",!1),C(z,"edgeAttributeTexture",null),C(z,"layout",T),C(z,"attrDescriptors",[]),C(z,"lifecycleIndexOffset",d.length),z._pickingBuffer=I,z.edgeAttributeTexture=new Wr(R,z.layout),z.packedAttributeData=new Float32Array(z.layout.floatsPerItem),c.forEach(function(N,B){if(N.lifecycle){var X={gl:R,renderer:{refresh:function(){return G.refresh()}},getUniformLocation:function(te){return R.getUniformLocation(z.normalProgram.program,te)},requestShaderRegeneration:function(){z.needsShaderRegeneration=!0},requestRefresh:function(){G.refresh()}};z.layerLifecycles.set(B,N.lifecycle(X))}}),z.layerLifecycles.forEach(function(N){var B;return(B=N.init)===null||B===void 0?void 0:B.call(N)});var M=new Map;return z.layerLifecycles.forEach(function(N,B){N.getAttributeData&&M.set(d.length+B,N)}),z.attrDescriptors=Ur([].concat(Z(d),Z(c)),z.layout,M),z}return be(L,D),ie(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,G,z){var M=I,N=0,B=m,X=x,V=G?M.selfLoopPath:z&&M.parallelPath?M.parallelPath:M.path;V&&y[V]!==void 0&&(N=y[V]),M.head&&M.head!=="none"&&v[M.head]!==void 0&&(B=v[M.head]),M.tail&&M.tail!=="none"&&v[M.tail]!==void 0&&(X=v[M.tail]);var te=p[B],Q=p[X];return{pathId:N,headId:B,tailId:X,headLengthRatio:lt(te.length)?0:te.length,tailLengthRatio:lt(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,G=I.TRIANGLE_STRIP,z=G,M=b;return{VERTICES:M.verticesPerEdge,VERTEX_SHADER_SOURCE:M.vertexShader,FRAGMENT_SHADER_SOURCE:M.fragmentShader,METHOD:z,UNIFORMS:M.uniforms,ATTRIBUTES:M.attributes,CONSTANT_ATTRIBUTES:M.constantAttributes,CONSTANT_DATA:M.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var G=c.map(function(te,Q){var ee=I.layerLifecycles.get(Q);return ee!=null&&ee.regenerate?ee.regenerate():te});b=bo({paths:d,extremities:p,layers:G,antialias:this.renderer.getSetting("antialiasEdges")});var z=this.normalProgram.gl,M=this.normalProgram,N=M.program,B=M.buffer,X=M.vertexShader,V=M.fragmentShader;z.deleteProgram(N),z.deleteBuffer(B),z.deleteShader(X),z.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",z,b.vertexShader,b.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,G,z,M,N,B){var X=G*this.STRIDE;if(N.visibility==="hidden"||z.visibility==="hidden"||M.visibility==="hidden"){for(var V=X+this.STRIDE;X<V;X++)this.floats[X]=0;this.floats[G*this.STRIDE]=Du;return}this.processVisibleItem(tn(I),X,z,M,N,B)}},{key:"processVisibleItem",value:function(I,G,z,M,N,B){var X,V=this.floats,te=this.ints;V[G++]=B,V[G++]=He(N.color),te[G++]=I,V[G++]=(X=N.opacity)!==null&&X!==void 0?X:1;var Q=this.packedAttributeData;$r(this.attrDescriptors,N,Q,N.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(B,Q)}},{key:"setUniforms",value:function(I,G){var z=this,M=G.gl,N=G.uniformLocations;N.u_matrix&&M.uniformMatrix3fv(N.u_matrix,!1,I.matrix),N.u_sizeRatio&&M.uniform1f(N.u_sizeRatio,I.sizeRatio),N.u_correctionRatio&&M.uniform1f(N.u_correctionRatio,I.correctionRatio),N.u_zoomRatio&&M.uniform1f(N.u_zoomRatio,I.zoomRatio),N.u_pixelRatio&&M.uniform1f(N.u_pixelRatio,I.pixelRatio),N.u_cameraAngle&&M.uniform1f(N.u_cameraAngle,I.cameraAngle),N.u_feather&&M.uniform1f(N.u_feather,I.antiAliasingFeather),N.u_minEdgeThickness&&M.uniform1f(N.u_minEdgeThickness,I.minEdgeThickness),N.u_pickingPadding&&M.uniform1f(N.u_pickingPadding,I.edgePickingPadding),N.u_nodeDataTexture&&M.uniform1i(N.u_nodeDataTexture,I.nodeDataTextureUnit),N.u_nodeDataTextureWidth&&M.uniform1i(N.u_nodeDataTextureWidth,I.nodeDataTextureWidth),N.u_edgeDataTexture&&M.uniform1i(N.u_edgeDataTexture,I.edgeDataTextureUnit),N.u_edgeDataTextureWidth&&M.uniform1i(N.u_edgeDataTextureWidth,I.edgeDataTextureWidth),N.u_edgeFrameTexture&&M.uniform1i(N.u_edgeFrameTexture,I.edgeFrameTextureUnit),N.u_edgeFrameTextureWidth&&M.uniform1i(N.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Ut),N.u_edgeAttributeTexture&&M.uniform1i(N.u_edgeAttributeTexture,Ut),N.u_edgeAttributeTextureWidth&&M.uniform1i(N.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),N.u_edgeAttributeTexelsPerEdge&&M.uniform1i(N.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var B=new Set;d.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})}),p.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})}),c.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})})}},{key:"render",value:function(I,G,z){this.maybeRegenerateShaders(),Ce(L,"render",this,3)([I,G,z])}},{key:"renderProgram",value:function(I,G){this.layerLifecycles.forEach(function(z){var M;return(M=z.beforeRender)===null||M===void 0?void 0:M.call(z)}),Ce(L,"renderProgram",this,3)([I,G])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var G;return(G=I.kill)===null||G===void 0?void 0:G.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ce(L,"kill",this,3)([])}}])})(Ht),E=p[m],A=p[x],w=$({paths:d,headLengthRatio:lt(E.length)?0:E.length,tailLengthRatio:lt(A.length)?0:A.length},a.label),S=Ju(w),k=function(){return{labelProgram:tc(e,null,t,w),labelBackgroundProgram:Qu(e,n,t,{shaderConfig:S})}},P=new Ku(e,{paths:d,extremities:p,layers:c,nodeShapes:i,nodeLayers:o});return{edgeProgram:new _(e,null,t),createLabelPrograms:k,framePass:P}}function Vm(e){return ae(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function qm(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Xm(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function Km(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function Ym(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Zm(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Qm(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Jm(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function ev(e){if(Vm(e))return e;if(Zm(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function tv(e){if(qm(e))return e;if(Bl(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function nv(e){if(Xm(e))return e;if(Qm(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function av(e){if(Ym(e))return e;if(Wl(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function rv(e){if(Km(e))return e;if(Jm(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function nc(e){var n,t,a=(n=e?.shapes)!==null&&n!==void 0?n:pa.shapes,r=(t=e?.layers)!==null&&t!==void 0?t:pa.layers,i=a.map(ev),o=r.map(tv);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function iv(e){var n,t,a,r=(n=e?.paths)!==null&&n!==void 0?n:Cn.paths,i=(t=e?.extremities)!==null&&t!==void 0?t:Cn.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:Cn.layers,s=r.map(nv),l=i.map(rv).filter(function(d){return d!==null}),u=o.map(av);if(s.length===0)throw new Error("At least one edge path must be specified.");if(u.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:u}}function ac(e,n){var t={},a=U(e),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;i.variables&&Object.assign(t,i.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(t,n||{}),t}function rc(e,n,t,a,r){var i=nc(a),o=i.shapes,s=i.layers,l=ac(o,a?.variables),u=Ro(e,n,t,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},r);return $($({},u),{},{variables:l})}function ic(e,n,t,a,r,i){var o=iv(a),s=o.paths,l=o.extremities,u=o.layers,d=nc(i),c=d.shapes,f=d.layers,g=ac(s,a?.variables),p=Lo(e,n,t,{paths:s,extremities:l,layers:u,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},r,c,f);return $($({},p),{},{variables:g,paths:s})}var ov=2;function oc(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:ov,r=n.canvas,i=r.width,o=r.height,s=t.x,l=t.y,u=t.rowHeight,d=t.maxRowWidth,c={},f=[],g=U(e),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=y.width+a,m=y.height+a;if(v>i||m>o||s+v>i&&l+u+m>o){f.push(y);continue}s+v>i&&(d=Math.max(d,s),s=0,l+=u,u=m),y.draw(n,s,l),c[y.key]={x:s,y:l,width:y.width,height:y.height},s+=v,u=Math.max(u,m)}}catch(x){g.e(x)}finally{g.f()}return d=Math.max(d,s),{atlas:c,cursor:{x:s,y:l,rowHeight:u,maxRowWidth:d},remaining:f}}function je(e,n,t,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}je=function(i,o,s,l){function u(d,c){je(i,d,function(f){return this._invoke(d,c,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},je(e,n,t,a)}function Ve(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return je(x,"_invoke",(function(b,T,_){var E,A,w,S=0,k=_||[],P=!1,D={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,I){return E=R,A=0,w=e,D.n=I,o}};function L(R,I){for(A=R,w=I,n=0;!P&&S&&!G&&n<k.length;n++){var G,z=k[n],M=D.p,N=z[2];R>3?(G=N===I)&&(w=z[(A=z[4])?5:(A=3,3)],z[4]=z[5]=e):z[0]<=M&&((G=R<2&&M<z[1])?(A=0,D.v=I,D.n=z[1]):M<N&&(G=R<3||z[0]>I||I>N)&&(z[4]=R,z[5]=I,D.n=N,A=0))}if(G||R>1)return o;throw P=!0,I}return function(R,I,G){if(S>1)throw TypeError("Generator is already running");for(P&&I===1&&L(I,G),A=I,w=G;(n=A<2?e:w)||!P;){E||(A?A<3?(A>1&&(D.n=-1),L(A,w)):D.n=w:D.v=w);try{if(S=2,E){if(A||(R="next"),n=E[R]){if(!(n=n.call(E,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,A<2&&(A=0)}else A===1&&(n=E.return)&&n.call(E),A<2&&(w=TypeError("The iterator does not provide a '"+R+"' method"),A=1);E=e}else if((n=(P=D.n<0)?w:b.call(T,D))!==o)break}catch(z){E=e,A=1,w=z}finally{S=1}}return{value:n,done:P}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function u(){}n=Object.getPrototypeOf;var d=[][a]?n(n([][a]())):(je(n={},a,function(){return this}),n),c=u.prototype=s.prototype=Object.create(d);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,u):(g.__proto__=u,je(g,r,"GeneratorFunction")),g.prototype=Object.create(c),g}return l.prototype=u,je(c,"constructor",u),je(u,"constructor",l),l.displayName="GeneratorFunction",je(u,r,"GeneratorFunction"),je(c),je(c,r,"Generator"),je(c,a,function(){return this}),je(c,"toString",function(){return"[object Generator]"}),(Ve=function(){return{w:i,m:f}})()}function sc(e,n,t,a,r,i,o){try{var s=e[i](o),l=s.value}catch(u){return void t(u)}s.done?n(l):Promise.resolve(l).then(a,r)}function Bn(e){return function(){var n=this,t=arguments;return new Promise(function(a,r){var i=e.apply(n,t);function o(l){sc(i,a,r,o,s,"next",l)}function s(l){sc(i,a,r,o,s,"throw",l)}o(void 0)})}}var jr=new Map,lc=!1;function sv(e){return new Promise(function(n,t){var a=new FileReader;a.onload=function(){return n(a.result)},a.onerror=t,a.readAsDataURL(e)})}function lv(e){if(!jr.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(sv).catch(function(){return jr.delete(e),null});jr.set(e,n)}return jr.get(e)}function uv(e){return Po.apply(this,arguments)}function Po(){return Po=Bn(Ve().m(function e(n){var t,a,r;return Ve().w(function(i){for(;;)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=n,a=Array.from(t.querySelectorAll("img[src]")),r=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=Bn(Ve().m(function s(l){var u;return Ve().w(function(d){for(;;)switch(d.n){case 0:return d.n=1,lv(l.getAttribute("src"));case 1:u=d.v,u&&l.setAttribute("src",u);case 2:return d.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,t.innerHTML)}},e)})),Po.apply(this,arguments)}function uc(e){return Io.apply(this,arguments)}function Io(){return Io=Bn(Ve().m(function e(n){var t,a,r,i,o,s,l,u,d,c,f,g,p,y=arguments;return Ve().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:1,a=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,r=new DOMParser,i=r.parseFromString(a,"image/svg+xml"),o=i.querySelector("svg"),o){v.n=1;break}return v.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(u=o.getAttribute("viewBox"),u&&(d=u.trim().split(/[\s,]+/),s=parseFloat(d[2]),l=parseFloat(d[3]))),!(!(s>0)||!(l>0))){v.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),v.a(2,null);case 2:return c=Math.ceil(s*t),f=Math.ceil(l*t),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),v.a(2,new Promise(function(m){var x=new Image;x.onload=function(){var b=document.createElement("canvas");b.width=c,b.height=f,b.getContext("2d").drawImage(x,0,0,c,f),URL.revokeObjectURL(p);try{b.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){lc||(lc=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw T}m(b)},x.onerror=function(){URL.revokeObjectURL(p),m(null)},x.src=p}))}},e)})),Io.apply(this,arguments)}function cv(e,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var a=t.getBoundingClientRect(),r=a.width,i=a.height;return document.body.removeChild(t),{width:Math.ceil(r),height:Math.ceil(i)}}function dv(e,n,t,a){return Fo.apply(this,arguments)}function Fo(){return Fo=Bn(Ve().m(function e(n,t,a,r){var i,o,s,l,u,d,c,f,g=arguments;return Ve().w(function(p){for(;;)switch(p.n){case 0:return i=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,p.n=1,uv(o);case 1:return s=p.v,(a==null||r==null)&&(l=cv(s,t),a=a??l.width,r=r??l.height),u=Math.ceil(a*i),d=Math.ceil(r*i),c=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(u,'" height="').concat(d,'" viewBox="0 0 ').concat(a," ").concat(r,'">')+'<foreignObject width="'.concat(a,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(c).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,uc(f,1))}},e)})),Fo.apply(this,arguments)}function hv(e){return Mo.apply(this,arguments)}function Mo(){return Mo=Bn(Ve().m(function e(n){var t,a=arguments,r;return Ve().w(function(i){for(;;)switch(i.n){case 0:t=a.length>1&&a[1]!==void 0?a[1]:1,r=n.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.a(2,uc(n.svg,t));case 3:return i.a(2,dv(n.html,n.css,n.width,n.height,t));case 4:return i.a(2)}},e)})),Mo.apply(this,arguments)}var On=2048,cc=(function(){function e(n,t,a){re(this,e),C(this,"cache",new Map),C(this,"pending",new Set),C(this,"atlas",{}),C(this,"glTexture",null),C(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=On,this.packCanvas.height=On,this.packCtx=this.packCanvas.getContext("2d")}return ie(e,[{key:"renderAttachment",value:function(t,a,r){var i=this,o="".concat(t,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(r);if(l){this.pending.add(o);var u=r.pixelRatio;Promise.resolve(l).then((function(){var d=Bn(Ve().m(function c(f){var g;return Ve().w(function(p){for(;;)switch(p.n){case 0:if(i.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(i.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,hv(f,u);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:i.cache.set(o,{image:g,width:g.width,height:g.height}),i.dirty=!0,i.scheduleRender();case 5:return p.a(2)}},c)}));return function(c){return d.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(u,d){t.push({key:d,width:u.width,height:u.height,draw:function(f,g,p){f.drawImage(u.image,g,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,On,On);var r=oc(t,this.packCtx,a),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(On,"x").concat(On," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Ta),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,a){var r="".concat(t,":").concat(a);return this.atlas[r]||null}},{key:"invalidateNode",value:function(t){var a="".concat(t,":"),r=U(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(d){r.e(d)}finally{r.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;u.startsWith(a)&&this.pending.delete(u)}}catch(d){s.e(d)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),No=(function(){function e(n){re(this,e),C(this,"buckets",new Map),C(this,"keyDepth",new Map);var t=U(n),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;this.buckets.set(r,new Set)}}catch(i){t.e(i)}finally{t.f()}}return ie(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,a){var r,i=this.keyDepth.get(t);if(i!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(t)),o.add(t),this.keyDepth.set(t,a)}}},{key:"remove",value:function(t){var a=this.keyDepth.get(t);a!==void 0&&(this.buckets.get(a).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;r.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,a){var r=this.buckets.get(t);return!r||r.size===0?[]:Z(r).sort(function(i,o){return a(i)-a(o)})}}])})(),dc=(function(e){function n(t,a){return re(this,n),ye(this,n,[t,2,a])}return be(n,e),ie(n,[{key:"updateNode",value:function(a,r,i,o,s,l,u,d){var c=this.indexMap.get(a);if(c===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Lt(d),g=oe(f,4),p=g[0],y=g[1],v=g[2],m=g[3],x=c*2*4;this.data[x]=r,this.data[x+1]=i,this.data[x+2]=o,this.data[x+3]=s,this.data[x+4]=l,this.data[x+5]=u,this.data[x+6]=p*65536+y*256+v,this.data[x+7]=m/255,this.markDirty(c)}}])})(Sa),fv=1024,gv=1.5,zo=(function(){function e(n,t){var a;if(re(this,e),C(this,"texture",null),C(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((a=t.initialCapacity)!==null&&a!==void 0?a:fv);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return ie(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var a=Math.min(t,this.maxTextureSize),r=Math.ceil(t/a);return{width:a,height:r}}},{key:"create",value:function(){var t=this.gl,a=this.channels===1?t.R32F:t.RGBA32F,r=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,r,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*gv));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),hc=(function(e){function n(t,a){return re(this,n),ye(this,n,[t,2,a])}return be(n,e),ie(n,[{key:"updateEdge",value:function(a,r,i,o,s,l){var u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,d=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,c=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=r,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=u,this.data[g+7]=(d&15)<<4|c&15,this.markDirty(f)}}])})(Sa);var F0=Ue(zt()),M0=Ue(rn());function pv(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function fc(e,n){if(e==null)return{};var t,a,r=pv(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)t=i[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}var mv=["factor"],vv=["factor"],gc=1.5,Go={x:.5,y:.5,angle:0,ratio:1},pc=(function(e){function n(){var t;re(this,n);for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return t=ye(this,n,[].concat(r)),C(t,"minRatio",null),C(t,"maxRatio",null),C(t,"enabled",!0),C(t,"enabledZooming",!0),C(t,"enabledPanning",!0),C(t,"enabledRotation",!0),C(t,"constrainState",null),C(t,"state",$({},Go)),C(t,"previousState",$({},Go)),C(t,"nextFrame",null),C(t,"currentAnimationFrom",null),C(t,"currentAnimationTo",null),C(t,"animationCallback",null),t}return be(n,e),ie(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return $({},this.state)}},{key:"getPreviousState",value:function(){return $({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var r=a;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(a){var r=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(r.x=a.x),this.enabledPanning&&typeof a.y=="number"&&(r.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(r.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(r.angle=a.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var r=this.validateState(a);return nu(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(a,$($({},iu),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?gc:r,o=fc(a,mv);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=a.factor,i=r===void 0?gc:r,o=fc(a,vv);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(a){return this.animate(Go,a)}},{key:"runAnimation",value:function(a,r,i){var o=this,s=yr(r.easing),l=Date.now(),u=this.getState(),d=this.validateState(a),c=function(){if(!o.enabled){o.cancelAnimation();return}var g=r.duration>0?(Date.now()-l)/r.duration:1;if(g>=1){o.nextFrame=null,o.setState(d),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:u.x+(d.x-u.x)*p,y:u.y+(d.y-u.y)*p,angle:u.angle+(d.angle-u.angle)*p,ratio:u.ratio+(d.ratio-u.ratio)*p}),o.nextFrame=requestAnimationFrame(c)};this.cancelAnimation(),this.currentAnimationFrom=u,this.currentAnimationTo=d,this.animationCallback=i,this.emit("animationStart",{from:u,to:d}),c()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:a}))}}],[{key:"from",value:function(a){var r=new n;return r.setState(a)}}])})(Sr);function qe(e,n){var t=n.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function mt(e,n){var t=$($({},qe(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function cn(e){var n="x"in e?e:$($({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function yv(e,n){var t=mt(e,n);return t.delta=Lc(e),t}var bv=2;function Xr(e){for(var n=[],t=0,a=Math.min(e.length,bv);t<a;t++)n.push(e[t]);return n}function wa(e,n,t){var a={touches:Xr(e.touches).map(function(r){return qe(r,t)}),previousTouches:n.map(function(r){return qe(r,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e};return a}function Lc(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Pc=(function(e){function n(t,a){var r;return re(this,n),r=ye(this,n),r.container=t,r.renderer=a,r}return be(n,e),ie(n)})(Sr),xv=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],_v=xv.reduce(function(e,n){return $($({},e),{},C({},n,wr[n]))},{});function Aa(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var Sv=(function(e){function n(t,a){var r;return re(this,n),r=ye(this,n,[t,a]),C(r,"enabled",!0),C(r,"draggedEvents",0),C(r,"downStartTime",null),C(r,"lastMouseX",null),C(r,"lastMouseY",null),C(r,"isMouseDown",!1),C(r,"isMoving",!1),C(r,"isPanningStage",!1),C(r,"movingTimeout",null),C(r,"startCameraState",null),C(r,"clicks",0),C(r,"doubleClickTimeout",null),C(r,"isRightMouseDown",!1),C(r,"startRotationAngle",null),C(r,"startCameraAngle",null),C(r,"currentWheelDirection",0),C(r,"lastWheelAnimationId",0),C(r,"settings",_v),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),t.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",r.handleDown,{capture:!1}),t.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",r.handleLeave,{capture:!1}),t.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return be(n,e),ie(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",mt(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",mt(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var r=mt(a,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(qe(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Aa(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=qe(a,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=qe(a,this.container),l=s.x,u=s.y,d=this.container.offsetWidth/2,c=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(u-c,l-d),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",mt(a,this.container))}}},{key:"handleUp",value:function(a){var r=this;if(!(!this.enabled||Aa(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",mt(a,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=qe(a,this.container),s=o.x,l=o.y,u=i.getState(),d=i.getPreviousState();this.isMoving?i.animate({x:u.x+this.settings.inertiaRatio*(u.x-d.x),y:u.y+this.settings.inertiaRatio*(u.y-d.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:u.x,y:u.y}),this.isMoving=!1,setTimeout(function(){var c=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");c&&f&&r.renderer.refresh()},0),this.emit("mouseup",mt(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||Aa(a))){var i=mt(a,this.container);if(this.emit("mousemovebody",i),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=qe(a,this.container),l=s.x,u=s.y,d=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),c=this.renderer.viewportToFramedGraph({x:l,y:u}),f=d.x-c.x,g=d.y-c.y,p=o.getState(),y=p.x+f,v=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:v}),this.lastMouseX=l,this.lastMouseY=u,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var m=qe(a,this.container),x=m.x,b=m.y,T=this.container.offsetWidth/2,_=this.container.offsetHeight/2,E=Math.atan2(b-_,x-T),A=E-this.startRotationAngle,w=this.renderer.getCamera();w.setState({angle:this.startCameraAngle+A}),a.preventDefault(),a.stopPropagation()}}}}},{key:"handleLeave",value:function(a){Aa(a)||this.emit("mouseleave",mt(a,this.container))}},{key:"handleEnter",value:function(a){Aa(a)||this.emit("mouseenter",mt(a,this.container))}},{key:"handleWheel",value:function(a){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=yv(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=Lc(a);if(l){a.preventDefault(),a.stopPropagation();var u=i.getState().ratio,d=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,c=i.getBoundedRatio(u*d),f=l>0?1:-1,g=Date.now();if(u!==c&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(qe(a,this.container),c),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===p&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Pc),Tv=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Ev=Tv.reduce(function(e,n){return $($({},e),{},C({},n,wr[n]))},{}),wv=(function(e){function n(t,a){var r;return re(this,n),r=ye(this,n,[t,a]),C(r,"enabled",!0),C(r,"isMoving",!1),C(r,"hasMoved",!1),C(r,"isPanningStage",!1),C(r,"isZoomingStage",!1),C(r,"touchMode",0),C(r,"startTouchesPositions",[]),C(r,"lastTouches",[]),C(r,"lastTap",null),C(r,"settings",Ev),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),t.addEventListener("touchstart",r.handleStart,{capture:!1}),t.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return be(n,e),ie(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(a){var r=this;if(this.enabled){var i=Xr(a.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(g){return qe(g,r.container)}),this.touchMode===2){var o=oe(this.startTouchesPositions,2),s=o[0],l=s.x,u=s.y,d=o[1],c=d.x,f=d.y;this.startTouchesAngle=Math.atan2(f-u,c-l),this.startTouchesDistance=Math.sqrt(Math.pow(c-l,2)+Math.pow(f-u,2))}this.syncStageFlags(),this.emit("touchdown",wa(a,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",wa(a,this.lastTouches,this.container)),!a.touches.length){var s=qe(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],u=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&u<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var d=wa(a,this.lastTouches,this.container);if(this.emit("doubletap",d),this.lastTap=null,!d.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var c=this.renderer.getCamera(),f=c.getBoundedRatio(c.getState().ratio/this.settings.doubleClickZoomingRatio);c.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=wa(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Xr(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(a.touches.length);i&&a.preventDefault();var o=Xr(a.touches),s=o.map(function(V){return qe(V,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var u=wa(a,l,this.container);if(this.emit("touchmove",u),!u.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,te){var Q=r.startTouchesPositions[te];return Q&&(V.x!==Q.x||V.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var d=this.renderer.getCamera(),c=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,y=g.y,v=this.renderer.viewportToFramedGraph(s[0]),m=v.x,x=v.y;d.setState({x:c.x+p-m,y:c.y+y-x});break}case 2:{var b={x:.5,y:.5,angle:0,ratio:1},T=s[0],_=T.x,E=T.y,A=s[1],w=A.x,S=A.y,k=Math.atan2(S-E,w-_)-this.startTouchesAngle,P=Math.hypot(S-E,w-_)/this.startTouchesDistance,D=d.getBoundedRatio(c.ratio/P);b.ratio=D,b.angle=c.angle+k;var L=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:c}),I=Math.min(L.width,L.height)-2*f,G=I/L.width,z=I/L.height,M=D/I,N=_-I/2/G,B=E-I/2/z,X=hr({x:N,y:B},b.angle);N=X.x,B=X.y,b.x=R.x-N*M,b.y=R.y+B*M,d.setState(b);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Pc),Av=(function(){function e(n,t,a,r){re(this,e),C(this,"pendingNode",null),C(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=a,this.emit=r}return ie(e,[{key:"start",value:function(t,a,r,i,o){var s=r(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:a,preventSigmaDefault:function(){l=!0}}),l)return!1;var u=new Map,d=U(s),c;try{for(d.s();!(c=d.n()).done;){var f=c.value;u.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(g){d.e(g)}finally{d.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:u,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,a){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,u=r.yAttr,d=this.viewportToGraph(t),c={x:d.x-s.x,y:d.y-s.y},f=U(i),g;try{for(f.s();!(g=f.n()).done;){var p=g.value,y=o.get(p);if(!(!y||!this.graph.hasNode(p))){var v={x:y.x+c.x,y:y.y+c.y};a?this.graph.mergeNodeAttributes(p,a(v,p)):(this.graph.setNodeAttribute(p,l,v.x),this.graph.setNodeAttribute(p,u,v.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,a=t.node,r=t.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:a,allNodes:r}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function mc(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var Rv=(function(){function e(n,t){re(this,e),C(this,"groups",new Map),C(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return ie(e,[{key:"getGroupKey",value:function(t){return mc(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,a){var r=this,i=a.split("\0")[0];t.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,u=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-u})}},{key:"register",value:function(t){var a=this.getGroupKey(t),r=this.groups.get(a);r||(r=[],this.groups.set(a,r)),r.includes(t)||r.push(t),this.edgeToGroupKey.set(t,a),r.length>1&&this.sortGroup(r,a),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(t){var a=this.edgeToGroupKey.get(t);if(a){this.edgeToGroupKey.delete(t);var r=this.groups.get(a);if(r){var i=r.indexOf(t);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(a):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(t){var a,r=this.edgeToGroupKey.get(t);return r?(a=this.groups.get(r))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(a){return a!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,u,d,c){var f=mc(d,c),g=t.groups.get(f);g||(g=[],t.groups.set(f,g)),g.push(l),t.edgeToGroupKey.set(l,f)});var a=U(this.groups),r;try{for(a.s();!(r=a.n()).done;){var i=oe(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function vc(e,n){var t;if(e===!1||e==="extend"||e==="separate")return e;var a=e[n];return a!==void 0?a:(t=e.default)!==null&&t!==void 0?t:!1}function yc(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function bc(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Fe={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,a){return n.setNodeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.cursor},isHitValid:function(n,t){var a;return((a=n.nodeDataCache[t])===null||a===void 0?void 0:a.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,a){return n.setEdgeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return bc(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return yc(n.settings.nodeLabelEvents)},setHover:function(n,t,a){return n.setNodeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var r=vc(a.settings.nodeLabelEvents,t);return r===!1?null:r==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return bc(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return yc(n.settings.edgeLabelEvents)},setHover:function(n,t,a){return n.setEdgeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var r=vc(a.settings.edgeLabelEvents,t);return r===!1?null:r==="extend"?{kind:"edge",key:n.key}:n}}},fn=["node","edge","nodeLabel","edgeLabel"];function Dv(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function hn(e,n,t){var a;return(a=e.idsByKind[n].get(t))!==null&&a!==void 0?a:0}function Vr(e,n){var t=U(fn),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;if(r===n||Fe[r].parent===n){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,u=U(fn),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;if(c===n)break;l+=e.idsByKind[c].size}}catch(f){u.e(f)}finally{u.f()}e.nextId=l}function xc(e,n,t){var a=e.nextId++;return e.idsByKind[n].set(t,a),e.lookup[a]={kind:n,key:t},a}function _c(e,n,t){for(var a=0,r=Kr(n);a<r.length;a++){var i=r[a],o=e.idsByKind[i].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(t))}}function kv(e,n){var t=U(fn),a;try{for(t.s();!(a=t.n()).done;){var r=a.value;if(Fe[r].parent!==null){var i=U(e.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(_){i.e(_)}finally{i.f()}e.idsByKind[r]=new Map}}}catch(_){t.e(_)}finally{t.f()}e.nextId=1;var l=U(fn),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;if(Fe[d].parent===null){var c=U(e.idsByKind[d].values()),f;try{for(c.s();!(f=c.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(_){c.e(_)}finally{c.f()}}}}catch(_){l.e(_)}finally{l.f()}var p=U(fn),y;try{for(p.s();!(y=p.n()).done;){var v=y.value,m=Fe[v];if(!(m.parent===null||!m.isEnabled(n))){var x=U(e.idsByKind[m.parent].keys()),b;try{for(x.s();!(b=x.n()).done;){var T=b.value;e.idsByKind[v].set(T,e.nextId),e.lookup[e.nextId]={kind:v,key:T},e.nextId++}}catch(_){x.e(_)}finally{x.f()}}}}catch(_){p.e(_)}finally{p.f()}}function Cv(e,n){var t=U(fn),a;try{for(t.s();!(a=t.n()).done;){var r=a.value,i=e[r],o=n[r];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var u=oe(l.value,2),d=u[0],c=u[1];if(o.get(d)!==c)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Sc(e,n,t){Fe[n.kind].setHover(e,n.key,t)}function Lv(e,n){return Fe[n.kind].getCursor(e,n.key)}function Ra(e,n){return"".concat(n).concat(Fe[e].eventSuffix)}function Da(e,n){return $($({},n),{},C({},Fe[e.kind].payloadKey,e.key))}function Pv(e,n,t){var a=Fe[n.kind].resolveForVerb;return a?a(n,t,e):n}function Iv(e,n){var t=Fe[n.kind].isHitValid;return t?t(e,n.key):!0}function Kr(e){return fn.filter(function(n){return n===e||Fe[n].parent===e})}function Ic(e,n,t){return n&&(n=Pv(e,n,t)),n&&!Iv(e,n)&&(n=null),n}function Oo(e,n,t){var a=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(n);return Ic(e,a,t)}function Fv(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function Fc(e,n,t){var a={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},r=e.dragManager.session,i=r?{kind:"node",key:r.node}:Ic(e,n,"enter"),o=e.stateManager,s=o.hovered;Fv(s,i)||(s&&(Sc(e,s,!1),e.emit(Ra(s.kind,"leave"),Da(s,a))),o.setHovered(i),i&&(Sc(e,i,!0),e.emit(Ra(i.kind,"enter"),Da(i,a))),e.updateContainerCursor())}function Mv(e,n,t,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(i){e.hoverResolver.pointerMoved(cn(i))},a.handleMoveBody=function(i){var o=cn(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,u=l.xAttribute,d=l.yAttribute,c=e.settings;s.start(s.pendingNode,o,c.getDraggedNodes,u||"x",d||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(i){var o=cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Fc(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(i){var o=cn(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=cn(s),u={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},d=Oo(e,l,o);if(d){e.emit(Ra(d.kind,o),Da(d,u));return}e.emit("".concat(o,"Stage"),u)}};a.handleClick=r("click"),a.handleRightClick=r("rightClick"),a.handleDoubleClick=r("doubleClick"),a.handleWheel=r("wheel"),a.handleDown=function(i){var o=cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Oo(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Ra(l.kind,"down"),Da(l,s));return}e.emit("downStage",s)},a.handleUp=function(i){var o=cn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",$({node:l.node,allDraggedNodes:l.allNodes},s));var u=Oo(e,o,"up");if(u){e.emit(Ra(u.kind,"up"),Da(u,s));return}e.emit("upStage",s)},n.on("mousemove",a.handleMove),n.on("mousemovebody",a.handleMoveBody),n.on("click",a.handleClick),n.on("rightClick",a.handleRightClick),n.on("doubleClick",a.handleDoubleClick),n.on("wheel",a.handleWheel),n.on("mousedown",a.handleDown),n.on("mouseup",a.handleUp),n.on("mouseleave",a.handleLeave),n.on("mouseenter",a.handleEnter),t.on("touchdown",a.handleDown),t.on("touchdown",a.handleMove),t.on("touchup",a.handleUp),t.on("touchmove",a.handleMove),t.on("tap",a.handleClick),t.on("doubletap",a.handleDoubleClick),t.on("touchmove",a.handleMoveBody)}function Nv(e,n){var t=e.graph,a=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(r){e.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(r){e.removeNode(r.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(Z(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(r){e.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(r){var i=r.key;e.markNodesDirty([r.source,r.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;e.addEdge(u)}}catch(d){s.e(d)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function zv(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var Gv={x:.5,y:.5,angle:0,ratio:1},Ov=8,Bv=.001;function Wv(e){var n=e.coords,t=e.nodeData,a=e.dimensions,r=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,u=Object.keys(n);if(!u.length)return e.extent;for(var d=i(1)||1,c=o==="positions",f=a.width,g=a.height,p=e.extent,y=0;y<Ov;y++){for(var v=Er(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},x=Ct(Gv,a,m,r),b=Tc(x,v({x:0,y:0}),f,g),T=Tc(x,v({x:1,y:0}),f,g),_=Math.hypot(T.x-b.x,T.y-b.y)||1,E=1/0,A=-1/0,w=1/0,S=-1/0,k=0,P=u.length;k<P;k++){var D=u[k],L=t[D],R=L.size/d*(c?_:1),I=-R,G=R,z=-R,M=R;if(s){var N=l(L,R);N&&(N.minX<I&&(I=N.minX),N.maxX>G&&(G=N.maxX),N.minY<z&&(z=N.minY),N.maxY>M&&(M=N.maxY))}var B=n[D],X=B.x,V=B.y;E=Math.min(E,X+I/_),A=Math.max(A,X+G/_),w=Math.min(w,V-M/_),S=Math.max(S,V-z/_)}var te={x:[E,A],y:[w,S]},Q=Math.max(te.x[1]-te.x[0],te.y[1]-te.y[0])||1,ee=Math.max(Math.abs(te.x[0]-p.x[0]),Math.abs(te.x[1]-p.x[1]),Math.abs(te.y[0]-p.y[0]),Math.abs(te.y[1]-p.y[1]));if(p=te,ee/Q<Bv)break}return p}function Tc(e,n,t,a){var r=en(e,n);return{x:(1+r.x)*t/2,y:(1-r.y)*a/2}}var Uv=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),$v=1500,Hv=`.sigma-gesture-hint {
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
}`;function Ec(e){var n,t,a=In("style");a.textContent=e,document.head.appendChild(a);var r=((n=(t=a.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return a.remove(),r}var dn=null;function jv(){return dn===null&&(dn=Hv,Ec("@scope {}")&&(dn=`@scope {
`.concat(dn,`
}`)),Ec("@layer sigma-gesture-hint {}")&&(dn=`@layer sigma-gesture-hint {
`.concat(dn,`
}`))),dn}var Vv=(function(){function e(n){re(this,e),C(this,"hideTimeout",null),this.styleElement=In("style"),this.styleElement.textContent=jv(),n.appendChild(this.styleElement),this.element=In("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return ie(e,[{key:"show",value:function(t,a){var r=this,i=t==="touch"?a.sharedGestureTouchMessage:Uv?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},$v))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),qv=(function(){function e(n){re(this,e),C(this,"readBuffer",null),C(this,"fence",null),C(this,"result",new Uint8Array(4)),C(this,"generation",0),C(this,"readGeneration",0),C(this,"lastEvent",null),C(this,"active",!1),C(this,"dirty",!1),C(this,"rafId",null),C(this,"killed",!1),this.options=n}return ie(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,a=t.gl,r=t.getFrameBuffer,i=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=fr(a,s.x,s.y,i(),o()),u=oe(l,2),d=u[0],c=u[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,r()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(d,c,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(t)})}},{key:"poll",value:function(t){var a=this.options,r=a.gl,i=a.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=oe(this.result,4),l=s[0],u=s[1],d=s[2],c=s[3];this.active&&i(gr(l,u,d,c),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),wc=(function(){function e(n,t){re(this,e),this.key=n,this.size=t}return ie(e,null,[{key:"compare",value:function(t,a){return t.size>a.size?-1:t.size<a.size||t.key>a.key?1:-1}}])})(),qr=(function(){function e(){re(this,e),C(this,"width",0),C(this,"height",0),C(this,"cellSize",0),C(this,"columns",0),C(this,"rows",0),C(this,"cells",{})}return ie(e,[{key:"resizeAndClear",value:function(t,a){this.width=t.width,this.height=t.height,this.cellSize=a,this.columns=Math.ceil(t.width/a),this.rows=Math.ceil(t.height/a),this.cells={}}},{key:"getIndex",value:function(t){var a=Math.floor(t.x/this.cellSize),r=Math.floor(t.y/this.cellSize);return r*this.columns+a}},{key:"add",value:function(t,a,r){var i=new wc(t,a),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var a=this.cells[t];a.sort(wc.compare)}}},{key:"getLabelsToDisplay",value:function(t,a,r){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*a/i,l=Math.ceil(s),u=[];if(r)for(var d=Math.max(0,Math.floor(r.x1/this.cellSize)),c=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),p=f;p<=g;p++)for(var y=d;y<=c;y++){var v=p*this.columns+y,m=this.cells[v];if(m)for(var x=0;x<Math.min(l,m.length);x++)u.push(m[x].key)}else for(var b in this.cells)for(var T=this.cells[b],_=0;_<Math.min(l,T.length);_++)u.push(T[_].key);return u}}])})();function Xv(e){var n=e.graph,t=e.hoveredNode,a=e.highlightedNodes,r=e.displayedNodeLabels,i=new Set,o=new Set(a);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;n.hasNode(u)&&n.forEachEdge(u,function(g){i.add(g)})}}catch(g){s.e(g)}finally{s.f()}var d=U(r),c;try{var f=function(){var p=c.value;if(o.has(p))return 1;n.forEachEdge(p,function(y,v,m,x){var b=m===p?x:m;r.has(b)&&i.add(y)})};for(d.s();!(c=d.n()).done;)f()}catch(g){d.e(g)}finally{d.f()}return Array.from(i)}var Wn=150,Un=50,Kv={both:0,node:1,label:2},Yv={over:0,above:1,below:2,auto:3},Ac=12,Zv=3,Qv=(function(){function e(n){re(this,e),C(this,"labelGrid",new qr),C(this,"edgeAnchorGrid",new qr),C(this,"displayedNodeLabels",new Set),C(this,"displayedEdgeLabels",new Set),C(this,"edgeLabelCandidates",[]),C(this,"renderedNodeLabels",new Set),C(this,"labelSizeCache",new Map),C(this,"framePassPoints",new Float32Array(0)),C(this,"labelsDirty",!0),this.internals=n}return ie(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new qr,this.edgeAnchorGrid=new qr}},{key:"processWebGLLabels",value:function(t){for(var a,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",u=new Map,d=0,c=t.length;d<c;d++){var f=t[d],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,y=u.get(p);y?y.push(g.label):u.set(p,[g.label])}}var v=U(u),m;try{for(v.s();!(m=v.n()).done;){var x=oe(m.value,2),b=x[0],T=x[1],_=Rr(b),E=_.family,A=_.weight,w=_.style,S=i.registerFont(E,A,w);i.ensureGlyphsReady(T,S)}}catch(k){v.e(k)}finally{v.f()}}},{key:"measureNodeLabel",value:function(t){var a,r;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(a=t.labelSize)!==null&&a!==void 0?a:14,u=t.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",d="".concat(t.label,"|").concat(l,"|").concat(u);if(this.labelSizeCache.has(d))return this.labelSizeCache.get(d);var c=Rr(u),f=c.family,g=c.weight,p=c.style,y=o.registerFont(f,g,p),v=o.measureLabel(t.label,l,y);return this.labelSizeCache.set(d,v),v}},{key:"nodeLabelBox",value:function(t,a){var r,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var u=this.measureNodeLabel(t),d=u.width,c=u.height,f=u.textHeight;if(!d)return null;var g=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:ln,p=a+g,y=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Or:0,v=d/2,m=c/2,x=v+y,b=m+y,T=f/2,_=0,E=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":_=-(p+v);break;case"above":E=-(p+T);break;case"below":E=p+T;break;case"over":break;default:_=p+v}var A=(l=t.labelAngle)!==null&&l!==void 0?l:0,w=hr({x:_,y:E},A),S=w.x,k=w.y,P=Math.abs(Math.cos(A)),D=Math.abs(Math.sin(A)),L=P*x+D*b,R=D*x+P*b;return{minX:S-L,maxX:S+L,minY:k-R,maxY:k+R}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),a=this.internals.getDimensions(),r=a.width,i=a.height,o=this.internals.viewportToFramedGraph({x:-Wn,y:-Un}),s=this.internals.viewportToFramedGraph({x:r+Wn,y:-Un}),l=this.internals.viewportToFramedGraph({x:-Wn,y:i+Un}),u=this.internals.viewportToFramedGraph({x:r+Wn,y:i+Un}),d=Math.min(o.x,s.x,l.x,u.x),c=Math.max(o.x,s.x,l.x,u.x),f=Math.min(o.y,s.y,l.y,u.y),g=Math.max(o.y,s.y,l.y,u.y),p=Ct({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(N){var B=en(p,N);return{x:(1+B.x)*r/2,y:(1-B.y)*i/2}},v=y({x:d,y:f}),m=y({x:c,y:f}),x=y({x:d,y:g}),b=y({x:c,y:g}),T={x1:Math.min(v.x,m.x,x.x,b.x),y1:Math.min(v.y,m.y,x.y,b.y),x2:Math.max(v.x,m.x,x.x,b.x),y2:Math.max(v.y,m.y,x.y,b.y)},_=this.internals,E=_.settings,A=_.nodeDataCache,w=_.nodesWithForcedLabels,S=this.labelGrid.getLabelsToDisplay(t.ratio,E.labelDensity,T);ho(S,w);for(var k=0,P=S.length;k<P;k++){var D=S[k],L=A[D];if(!this.displayedNodeLabels.has(D)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<d||L.x>c||L.y<f||L.y>g)){var R=this.internals.framedGraphToViewport(L),I=R.x,G=R.y,z=this.internals.scaleSize(L.size);!Bt(L)&&z<E.labelRenderedSizeThreshold||I<-Wn-z||I>r+Wn+z||G<-Un-z||G>i+Un+z||this.displayedNodeLabels.add(D)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,a=t.nodeDataCache,r=t.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),u;try{for(l.s();!(u=l.n()).done;){var d,c,f=u.value,g=a[f];if(g){var p=r.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(d=sn[g.labelPosition||Pt.labelPosition])!==null&&d!==void 0?d:0,o[s*3+2]=(c=g.labelAngle)!==null&&c!==void 0?c:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,a){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,u=[],d=U(this.displayedNodeLabels),c;try{for(d.s();!(c=d.n()).done;){var f=c.value;if(!this.renderedNodeLabels.has(f)){var g=i[f];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(f),u.push(f))}}}catch(Be){d.e(Be)}finally{d.f()}if(u.length!==0){if(this.labelsDirty){for(var p,y,v,m=0,x=0,b=u.length;x<b;x++){var T=i[u[x]];m+=T.label.length}o.reallocate(m);for(var _=14,E=(p=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&p!==void 0?p:ln,A=Pt.labelPosition,w=(s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0||(v=v.font)===null||v===void 0?void 0:v.family)||"sans-serif",S=new Map,k=0,P=0,D=u.length;P<D;P++){var L,R,I,G,z=u[P],M=i[z],N=M.labelFont||w,B=S.get(N);if(B===void 0){var X=Rr(N),V=X.family,te=X.weight,Q=X.style;B=o.registerFont(V,te,Q),S.set(N,B)}var ee={text:M.label,x:M.x,y:M.y,size:(L=M.labelSize)!==null&&L!==void 0?L:_,color:M.labelColor,nodeSize:M.size,margin:E,position:(R=M.labelPosition)!==null&&R!==void 0?R:A,hidden:!1,forceLabel:Bt(M),type:"default",zIndex:(I=M.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:z,fontKey:B,labelAngle:(G=M.labelAngle)!==null&&G!==void 0?G:0,nodeIndex:l.getIndex(z)},ot=o.processLabel(z,k,ee);k+=ot}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,a){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,u=r.pixelRatio,d=r.nodeDataTexture,c=[],f=U(s),g;try{for(f.s();!(g=f.n()).done;){var p,y=g.value,v=o[y];if(!(!v||v.visibility==="hidden")&&!(a&&v.depth!==a)){var m=(p=d?.getIndex(y))!==null&&p!==void 0?p:-1;m<0||c.push({key:y,nodeIndex:m})}}}catch(Jt){f.e(Jt)}finally{f.f()}if(c.length!==0){i.reallocate(c.length);for(var x=0;x<c.length;x++){var b,T,_,E,A,w,S,k,P=c[x],D=P.key,L=P.nodeIndex,R=o[D],I=this.displayedNodeLabels.has(D),G=I?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},z=G.textHeight,M=G.width,N=G.height,B=0,X=0;if(I&&R.labelAttachment&&l){var V=l.getEntry(D,R.labelAttachment);if(V){var te=R.labelAttachmentPlacement||"below";if(te==="below"||te==="above"){var Q=V.height/u;N+=Q+jt,M=Math.max(M,V.width/u),X=te==="below"?(Q+jt)/2:-(Q+jt)/2}else{var ee=V.width/u;M+=ee+jt,N=Math.max(N,V.height/u),B=te==="right"?(ee+jt)/2:-(ee+jt)/2}}}var ot=R.backdropColor?Lt(R.backdropColor):[255,255,255,255],Be=R.backdropShadowColor?Lt(R.backdropShadowColor):[0,0,0,128],At=ot.map(function(Jt){return Jt/255}),Sn=Be.map(function(Jt){return Jt/255}),ta=(b=R.backdropShadowBlur)!==null&&b!==void 0?b:12,na=(T=R.backdropPadding)!==null&&T!==void 0?T:6,aa=R.backdropBorderColor?Lt(R.backdropBorderColor):[0,0,0,0],Bf=aa.map(function(Jt){return Jt/255}),Wf=(_=R.backdropBorderWidth)!==null&&_!==void 0?_:0,Uf=(E=R.backdropCornerRadius)!==null&&E!==void 0?E:0,ll=(A=R.backdropLabelPadding)!==null&&A!==void 0?A:-1,$f=ll<0?na:ll,Hf=(w=Kv[(S=R.backdropArea)!==null&&S!==void 0?S:"both"])!==null&&w!==void 0?w:0,jf={key:D,nodeIndex:L,label:R.label,labelWidth:M,labelHeight:N,textHeight:z,type:"default",position:R.labelPosition||Pt.labelPosition,labelAngle:(k=R.labelAngle)!==null&&k!==void 0?k:0,backdropColor:At,backdropShadowColor:Sn,backdropShadowBlur:ta,backdropPadding:na,backdropBorderColor:Bf,backdropBorderWidth:Wf,backdropCornerRadius:Uf,backdropLabelPadding:$f,backdropArea:Hf,labelBoxOffset:[B,X]};i.processBackdrop(x,jf)}i.invalidateBuffers(),i.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,a){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=Fe.nodeLabel.writesPickingThisFrame(this.internals),u=[],d=U(this.displayedNodeLabels),c;try{for(d.s();!(c=d.n()).done;){var f=c.value,g=o[f];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||u.push(f)}}catch(L){d.e(L)}finally{d.f()}if(u.length!==0){i.reallocate(u.length);for(var p=0;p<u.length;p++){var y,v,m,x,b=u[p],T=o[b],_=(y=s?.getIndex(b))!==null&&y!==void 0?y:-1;if(!(_<0)){var E=this.measureNodeLabel(T),A=E.width,w=E.height,S=E.textHeight,k=hn(this.internals.pickingState,"nodeLabel",b)||hn(this.internals.pickingState,"node",b),P=T.labelBackgroundColor?He(T.labelBackgroundColor):He("transparent"),D={nodeIndex:_,id:tn(k),color:P,labelWidth:A,labelHeight:w,textHeight:S,positionMode:(v=sn[T.labelPosition||Pt.labelPosition])!==null&&v!==void 0?v:0,labelAngle:(m=T.labelAngle)!==null&&m!==void 0?m:0,padding:(x=T.labelBackgroundPadding)!==null&&x!==void 0?x:Or};i.processLabelBackground(p,D)}}i.invalidateBuffers(),i.render(t)}}},{key:"cacheAttachments",value:function(t){var a=this.internals,r=a.attachmentManager,i=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(r){var u=U(s),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;if(this.displayedNodeLabels.has(c)){var f=o[c];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var g=l.getNodeAttributes(c),p=this.measureNodeLabel(f),y=p.width,v=p.height,m={node:c,attributes:g,pixelRatio:i,labelWidth:y,labelHeight:v};r.renderAttachment(c,f.labelAttachment,m)}}}}catch(x){u.e(x)}finally{u.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,a){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,u=r.pixelRatio,d=r.nodeDataTexture;if(!(!i||!o)){var c=0;o.reallocateAttachments(l.size);var f=U(l),g;try{for(f.s();!(g=f.n()).done;){var p,y,v,m,x=g.value;if(this.displayedNodeLabels.has(x)){var b=s[x];if(!(!b||b.visibility==="hidden")&&!(a&&b.labelDepth!==a)&&b.labelAttachment){var T=i.getEntry(x,b.labelAttachment);if(T){var _=(p=d?.getIndex(x))!==null&&p!==void 0?p:-1;if(!(_<0)){var E=this.measureNodeLabel(b),A=E.width,w=E.height,S=E.textHeight,k=(y=ku[b.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(c,{nodeIndex:_,atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/u,attachHeight:T.height/u,positionMode:(v=sn[b.labelPosition||Pt.labelPosition])!==null&&v!==void 0?v:0,attachmentPlacement:k,labelWidth:A,labelHeight:w,textHeight:S,labelAngle:(m=b.labelAngle)!==null&&m!==void 0?m:0}),c++}}}}}}catch(P){f.e(P)}finally{f.f()}c!==0&&(o.reallocateAttachments(c),i.bindTexture(Ta),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,a=t.graph,r=t.stateManager,i=t.settings,o=t.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,u=r.hovered,d=Xv({graph:a,hoveredNode:u?.kind==="node"?u.key:null,displayedNodeLabels:l,highlightedNodes:s});ho(d,o),this.edgeLabelCandidates=d,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var a=this.internals,r=a.graph,i=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,u=0,d=this.edgeLabelCandidates.length;u<d;u++){var c=this.edgeLabelCandidates[u];if(!l.has(c)){l.add(c);var f=r.extremities(c),g=i[f[0]],p=i[f[1]],y=o[c];!y||!g||!p||y.visibility==="hidden"||y.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||t&&y.labelDepth!==t||y.label&&s.push(c)}}return s}},{key:"renderEdgeLabels",value:function(t,a){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,u=r.edgeLabelProgram,d=r.nodeDataTexture,c=r.edgeDataTexture;if(u){var f=this.filterEdgeLabelsForDepth(a),g=U(f),p;try{for(g.s();!(p=g.n()).done;){var y=p.value;this.displayedEdgeLabels.add(y)}}catch(ee){g.e(ee)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var v,m,x=0,b=U(f),T;try{for(b.s();!(T=b.n()).done;){var _=T.value;x+=s[_].label.length}}catch(ee){b.e(ee)}finally{b.f()}u.reallocate(x);var E=(v=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&v!==void 0?v:5,A="over",w=0,S=U(f),k;try{for(S.s();!(k=S.n()).done;){var P,D,L=k.value,R=i.extremities(L),I=R[0],G=R[1],z=o[I],M=o[G],N=s[L],B=d.getIndex(I),X=d.getIndex(G),V=c.getIndex(L),te={text:N.label,x:(z.x+M.x)/2,y:(z.y+M.y)/2,size:Ac,color:N.labelColor,nodeSize:0,nodeIndex:-1,margin:E,position:(P=N.labelPosition)!==null&&P!==void 0?P:A,hidden:!1,forceLabel:Bt(N),type:"default",zIndex:(D=N.zIndex)!==null&&D!==void 0?D:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:z.x,sourceY:z.y,targetX:M.x,targetY:M.y,sourceSize:z.size,targetSize:M.size,sourceShape:z.shape||"circle",targetShape:M.shape||"circle",edgeSize:N.size,offset:0,edgeAttributes:N,sourceNodeIndex:B,targetNodeIndex:X,edgeIndex:V},Q=u.processEdgeLabel(L,w,te);w+=Q}}catch(ee){S.e(ee)}finally{S.f()}u.invalidateBuffers()}u.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,a){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,u=o.edgeDataCache,d=o.primitives,c=o.edgeDataTexture;if(!(!c||!l||!s)){var f=Fe.edgeLabel.writesPickingThisFrame(this.internals),g=(r=d==null||(i=d.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,p="over",y=this.filterEdgeLabelsForDepth(a),v=[],m=U(y),x;try{for(m.s();!(x=m.n()).done;){var b=x.value;!f&&!u[b].labelBackgroundColor||v.push(b)}}catch(z){m.e(z)}finally{m.f()}if(v.length!==0){s.reallocate(v.length);for(var T=0;T<v.length;T++){var _,E,A,w=v[T],S=u[w],k=S.label,P=l.measureLabelAtlasWidth(k),D=(_=S.labelPosition)!==null&&_!==void 0?_:p,L=typeof D=="string"&&(E=Yv[D])!==null&&E!==void 0?E:0,R=hn(this.internals.pickingState,"edgeLabel",w)||hn(this.internals.pickingState,"edge",w),I=S.labelBackgroundColor?He(S.labelBackgroundColor):He("transparent"),G={edgeIndex:c.getIndex(w),baseFontSize:Ac,totalTextWidth:P,positionMode:L,margin:g,padding:(A=S.labelBackgroundPadding)!==null&&A!==void 0?A:Zv,color:I,id:tn(R),edgeAttributes:S};s.processEdgeLabelBackground(T,w,G)}s.invalidateBuffers(),s.render(t)}}}}])})(),Jv=(function(){function e(n,t,a,r){re(this,e),C(this,"nodeStates",new Map),C(this,"edgeStates",new Map),C(this,"hovered",null),C(this,"dirtyNodes",new Set),C(this,"dirtyEdges",new Set),C(this,"graphStateChanged",!1),C(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=r,this.graphState=ro(r)}return ie(e,[{key:"getNodeState",value:function(t){t=""+t;var a=this.nodeStates.get(t);return a||(a=Yl(this.customNodeStateDefaults),this.nodeStates.set(t,a)),a}},{key:"getEdgeState",value:function(t){t=""+t;var a=this.edgeStates.get(t);return a||(a=Zl(this.customEdgeStateDefaults),this.edgeStates.set(t,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,a=U(this.nodeStates),r;try{for(a.s();!(r=a.n()).done;){var i=oe(r.value,2),o=i[0],s=i[1];s.isHighlighted&&t.add(o)}}catch(l){a.e(l)}finally{a.f()}return t}},{key:"setNodeState",value:function(t,a){t=""+t;var r=this.getNodeState(t);if(Pn(r,a)){var i=$($({},r),a);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,a){t=""+t;var r=this.getEdgeState(t);if(Pn(r,a)){var i=$($({},r),a);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(Pn(this.graphState,t)){var a=$($({},this.graphState),t);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,a){var r=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Pn(l,a)){var u=$($({},l),a);this.nodeStates.set(s,u),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,u),r=!0}}}catch(d){i.e(d)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,a){var r=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Pn(l,a)){var u=$($({},l),a);this.edgeStates.set(s,u),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,u),r=!0}}}catch(d){i.e(d)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var a=U(t),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;this.dirtyNodes.add(i)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var a=U(this.nodeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t(i)||this.removeNode(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(t){var a=U(this.edgeStates.keys()),r;try{for(a.s();!(r=a.n()).done;){var i=r.value;t(i)||this.removeEdge(i)}}catch(o){a.e(o)}finally{a.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Kr("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Kr("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=ro(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,a){this.hovered&&this.hovered.key===a&&Kr(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,a=!1,r=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=oe(s.value,2),u=l[1];if(u.isHovered&&(a=!0),u.isHighlighted&&(r=!0),u.isDragged&&(i=!0),a&&r&&i)break}}catch(c){o.e(c)}finally{o.f()}!a&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(a=!0);var d=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==d)&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a,hasHighlighted:r,isDragging:i,isIdle:d})}},{key:"updateGraphStateFromEdges",value:function(){var t,a=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!a){var r=U(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=oe(i.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,a,r){var i;if(a.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),Rc=1,Dc=2,kc=3,Cc=4,ey=(function(e){function n(t,a){var r,i,o,s,l,u=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};re(this,n),l=ye(this,n),C(l,"nodeReducer",null),C(l,"edgeReducer",null),C(l,"stageCanvas",null),C(l,"mouseLayer",null),C(l,"gestureHint",null),C(l,"extraElements",{}),C(l,"webGLContext",null),C(l,"pickingFrameBuffer",null),C(l,"pickingTexture",null),C(l,"pickingDepthBuffer",null),C(l,"activeListeners",{}),C(l,"nodeVariableEntries",[]),C(l,"edgeVariableEntries",[]),C(l,"edgePathsByName",new Map),C(l,"nodeProgramIndex",{}),C(l,"edgeProgramIndex",{}),C(l,"edgeTextureIndexCache",{}),C(l,"nodeGraphCoords",{}),C(l,"nodeExtent",{x:[0,1],y:[0,1]}),C(l,"matrix",$e()),C(l,"invMatrix",$e()),C(l,"correctionRatio",1),C(l,"frameId",0),C(l,"customBBox",null),C(l,"gpuTimerExt",void 0),C(l,"activeGpuTimerQuery",null),C(l,"pendingGpuTimerQueries",[]),C(l,"normalizationFunction",Er({x:[0,1],y:[0,1]})),C(l,"graphToViewportRatio",1),C(l,"pickingState",Dv()),C(l,"prevNodeVisibilities",{}),C(l,"width",0),C(l,"height",0),C(l,"autoRescaleFrozen",!1),C(l,"stylesDeclaration",null),C(l,"resolvedStageStyle",{}),C(l,"renderFrame",null),C(l,"contextLost",!1),C(l,"pendingProcess","full"),C(l,"needToRefreshState",!1),C(l,"checkEdgesEventsFrame",null),C(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),C(l,"depthLayers",Z(vr)),C(l,"customLayerPrograms",new Map),C(l,"nodeShapeSlug",null),C(l,"sdfAtlas",null),C(l,"depthRanges",{nodes:{},edges:{}}),C(l,"nodeBaseDepth",{}),C(l,"edgeBaseDepth",{});var d=u.primitives,c=u.styles,f=u.settings,g=f===void 0?{}:f,p=u.nodeReducer,y=u.edgeReducer,v=u.customNodeState,m=u.customEdgeState,x=u.customGraphState;l.stateManager=new Jv(function(){return l.scheduleStateRefresh()},v,m,x);var b=d??eu;l.stylesDeclaration=c?{nodes:(r=c.nodes)!==null&&r!==void 0?r:xr.nodes,edges:(i=c.edges)!==null&&i!==void 0?i:xr.edges,stage:c.stage}:xr,l.nodeReducer=p??null,l.edgeReducer=y??null;var T=io(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=io(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=co(l.stylesDeclaration.stage,l.stateManager.graphState));var _=su(g);if(Ar(_),_.enableNodeDrag){var E=T.xAttribute,A=T.yAttribute;if((!E||!A)&&!_.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(ou(t),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new Rv(t,function(M,N){for(var B=0;B<M.length;B++){var X=l.stateManager.getEdgeState(M[B]);X.parallelIndex=B,X.parallelCount=N}});var w=new Av(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(M,N){return l.emit(M,N)});if(l.depthLayers=(o=b.depthLayers)!==null&&o!==void 0?o:Z(vr),!(c!=null&&c.nodes)&&!pr.every(function(M){return l.depthLayers.includes(M)}))throw new Error("Sigma: depthLayers must include ".concat(pr.join(", ")," for the built-in node styles."));if(!(c!=null&&c.edges)&&!mr.every(function(M){return l.depthLayers.includes(M)}))throw new Error("Sigma: depthLayers must include ".concat(mr.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new No(l.depthLayers),edges:new No(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=In("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var S=new dc(l.webGLContext),k=new zo(l.webGLContext,{channels:1}),P=new hc(l.webGLContext),D=new zo(l.webGLContext,{channels:4}),L=l.webGLContext,R=new qv({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(N,B){var X;return Fc(l.internals,(X=l.pickingState.lookup[N])!==null&&X!==void 0?X:null,B)}}),I=l.initPrograms(b,_),G=b==null||(s=b.nodes)===null||s===void 0?void 0:s.labelAttachments,z=null;return G&&Object.keys(G).length>0&&(z=new cc(L,G,function(){return l.scheduleRender()})),l.internals=$($({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:_,primitives:b,pixelRatio:ma(),graph:t,stateManager:l.stateManager,dragManager:w,hoverResolver:R,nodeStyleAnalysis:T,pickingState:l.pickingState},I),{},{attachmentManager:z,nodeDataTexture:S,nodeFrameTexture:k,edgeDataTexture:P,edgeFrameTexture:D,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(N){return l.getHitAtPosition(N)},setNodeState:function(N,B){return l.setNodeState(N,B)},setEdgeState:function(N,B){return l.setEdgeState(N,B)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(N){return l.viewportToFramedGraph(N)},viewportToGraph:function(N){return l.viewportToGraph(N)},framedGraphToViewport:function(N){return l.framedGraphToViewport(N)},scaleSize:function(N){return l.scaleSize(N)},emit:function(N,B){return l.emit(N,B)}}),l.labelRenderer=new Qv(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new pc,l.bindCameraHandlers(),l.mouseCaptor=new Sv(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new wv(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return be(n,e),ie(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new on,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,r,i,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,r,i),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Qi(i,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=gr.apply(void 0,Z(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return Mv(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return Nv({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(i){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){zv(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:Mn(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,u=this.nodeExtent;if(s===!1){var d=o.width,c=o.height;u={x:[-d/2,d/2],y:[-c/2,c/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(u=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(u=Wv({extent:u,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,V){return a.labelRenderer.nodeLabelBox(X,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=u,this.normalizationFunction=Er(this.customBBox||this.nodeExtent);var f=new pc,g=Ct(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var p=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",y=!1;Vr(this.pickingState,"node");for(var v=r.nodes(),m=0,x=v.length;m<x;m++){var b=v[m],T=this.internals.nodeDataCache[b],_=this.nodeGraphCoords[b];T.x=_.x,T.y=_.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[b]&&(y=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(b,T.size,this.framedGraphToViewport(T,{matrix:g})),p&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(b,T.size,this.framedGraphToViewport(T,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(v.length);var E=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var A=this.internals.nodeDataCache,w=U(this.depthLayers),S;try{for(w.s();!(S=w.n()).done;){var k=S.value,P=this.itemBuckets.nodes.getSorted(k,function(B){return A[B].zIndex});if(P.length!==0){this.depthRanges.nodes[k]=[{offset:E,count:P.length}];var D=U(P),L;try{for(D.s();!(L=D.n()).done;){var R=L.value;this.nodeBaseDepth[R]=k,xc(this.pickingState,"node",R),this.addNodeToProgram(R,E++)}}catch(B){D.e(B)}finally{D.f()}}}}catch(B){w.e(B)}finally{w.f()}this.nodeProgram.invalidateBuffers();for(var I=0,G=v.length;I<G;I++)this.prevNodeVisibilities[v[I]]=this.internals.nodeDataCache[v[I]].visibility;this.labelRenderer.processWebGLLabels(v);var z=U(this.customLayerPrograms.values()),M;try{for(z.s();!(M=z.n()).done;){var N=M.value.program;N.cacheData&&N.cacheData()}}catch(B){z.e(B)}finally{z.f()}return y}},{key:"processEdges",value:function(){var a=this.internals.graph,r=a.edges();this.edgeProgram.reallocate(r.length);var i=0;Vr(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=this.itemBuckets.edges.getSorted(u,function(p){return o[p].zIndex});if(d.length!==0){this.depthRanges.edges[u]=[{offset:i,count:d.length}];var c=U(d),f;try{for(c.s();!(f=c.n()).done;){var g=f.value;this.edgeBaseDepth[g]=u,xc(this.pickingState,"edge",g),this.addEdgeToProgram(g,i++)}}catch(p){c.e(p)}finally{c.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,r,i){var o=this.nodeProgramIndex[a];o!==void 0&&(go(this.depthRanges.nodes,r,o),po(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(a,r,i){var o=this.edgeProgramIndex[a];o!==void 0&&(go(this.depthRanges.edges,r,o),po(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return a.cleanCameraState(i,r.cameraPanBoundaries&&ae(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=$({},a),u=s||this.nodeExtent,d=oe(u.x,2),c=d[0],f=d[1],g=oe(u.y,2),p=g[0],y=g[1],v=[this.graphToViewport({x:c,y:p},{cameraState:a}),this.graphToViewport({x:f,y:p},{cameraState:a}),this.graphToViewport({x:c,y},{cameraState:a}),this.graphToViewport({x:f,y},{cameraState:a})],m=1/0,x=-1/0,b=1/0,T=-1/0;v.forEach(function(R){var I=R.x,G=R.y;m=Math.min(m,I),x=Math.max(x,I),b=Math.min(b,G),T=Math.max(T,G)});var _=x-m,E=T-b,A=this.getDimensions(),w=A.width,S=A.height,k=0,P=0;if(_>=w?x<w-o?k=x-(w-o):m>o&&(k=m-o):x>w+o?k=x-(w+o):m<-o&&(k=m+o),E>=S?T<S-o?P=T-(S-o):b>o&&(P=b-o):T>S+o?P=T-(S+o):b<-o&&(P=b+o),k||P){var D=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),L=this.viewportToFramedGraph({x:k,y:P},{cameraState:a});k=L.x-D.x,P=L.y-D.y,l.x+=k,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Ct(a,r,i,o),this.invMatrix=Ct(a,r,i,o,!0),this.correctionRatio=Zi(this.matrix,a,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var r=$({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),kv(this.pickingState,this.internals),Cv(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,u=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=u}var d=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;d&&d.forEach(function(ee){return ee.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var c=this.getRenderParams(),f=Fe.edge.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,y),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(kc),this.internals.edgeDataTexture.bind(Cc),this.edgeFramePass.run(c,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Rc),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),m=v.data,x=v.count;this.nodeFramePass.run(m,x,this.internals.nodeFrameTexture,c,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(Dc)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var b=U(this.customLayerPrograms.values()),T;try{for(b.s();!(T=b.n()).done;){var _=T.value.program;_.preRender&&_.preRender(c)}}catch(ee){b.e(ee)}finally{b.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var E=!this.internals.settings.hideLabelsOnMove||!o,A=U(this.depthLayers),w;try{for(A.s();!(w=A.n()).done;){var S=w.value,k=U(this.customLayerPrograms.values()),P;try{for(k.s();!(P=k.n()).done;){var D=P.value;D.depth===S&&D.program.render(c)}}catch(ee){k.e(ee)}finally{k.f()}var L=this.depthRanges.edges[S];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var R=U(L),I;try{for(R.s();!(I=R.n()).done;){var G=I.value,z=G.offset,M=G.count;M>0&&this.edgeProgram.render(f,z,M)}}catch(ee){R.e(ee)}finally{R.f()}}this.internals.settings.renderEdgeLabels&&E&&(this.labelRenderer.renderEdgeLabelBackgrounds(Fe.edgeLabel.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderEdgeLabels(c,S)),this.labelRenderer.cacheAttachments(S),this.labelRenderer.renderBackdrops($($({},c),{},{pickingFrameBuffer:null}),S);var N=this.depthRanges.nodes[S];if(N){var B=U(N),X;try{for(B.s();!(X=B.n()).done;){var V=X.value,te=V.offset,Q=V.count;Q>0&&this.nodeProgram.render(c,te,Q)}}catch(ee){B.e(ee)}finally{B.f()}}E&&(this.labelRenderer.renderAttachments($($({},c),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderLabelBackgrounds(Fe.nodeLabel.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null}),S),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(c,S))}}catch(ee){A.e(ee)}finally{A.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),d&&this.logRenderStats(d),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var r={},i=U(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=$({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(a.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(c){var f=c.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=a.getParameter(r.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if(!a.getQueryParameter(u.query,a.QUERY_RESULT_AVAILABLE)){o.push(u);continue}if(!i){var d=a.getQueryParameter(u.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(u.frameId," GPU time = ").concat((d/1e6).toFixed(2),"ms"))}a.deleteQuery(u.query)}}catch(c){s.e(c)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,r,i){var o=a;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),a.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var u,d,c=oe(this.nodeVariableEntries[s],2),f=c[0],g=c[1];o[f]=(u=(d=o[f])!==null&&d!==void 0?d:r[f])!==null&&u!==void 0?u:g.default}}},{key:"addNode",value:function(a){var r=this.internals.graph.getNodeAttributes(a),i=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(lo(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},an(this.internals.nodesWithForcedLabels,a,Bt(o)),an(this.internals.nodesWithBackdrop,a,fo(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var r=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(a){_c(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,r){for(var i=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,u,d=oe(this.edgeVariableEntries[o],2),c=d[0],f=d[1];i[c]=(l=(u=i[c])!==null&&u!==void 0?u:r[c])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),u=s===l,d=u?r.selfLoopPath||r.path:r.parallelPath||r.path,c=d?this.edgePathsByName.get(d):void 0;if(c!=null&&c.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,g=c.spread.compute(i.parallelIndex,i.parallelCount,f);!u&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),r[c.spread.variable]=g}}}},{key:"addEdge",value:function(a){var r=this.internals.graph.getEdgeAttributes(a),i=this.stateManager.getEdgeState(a),o={};if(uo(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(a,o,r,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}this.applyEdgeSpread(a,o,i),this.internals.edgeDataCache[a]=o,an(this.internals.edgesWithForcedLabels,a,Bt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),_c(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Vr(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Vr(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,r){var i,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(i=this.internals.nodeDataTexture).updateNode.apply(i,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(Tr(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(hn(this.pickingState,"node",a),r,o,s),this.nodeProgramIndex[a]=r}},{key:"addEdgeToProgram",value:function(a,r){var i,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),u=this.internals.graph.target(a),d=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=d;var c=l===u,f=!c&&((i=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,g=this.edgeProgram.resolveEdgeIds(s,c,f),p=g.pathId,y=g.headId,v=g.tailId,m=g.headLengthRatio,x=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(u),s.size,m,x,p,y,v),this.edgeProgram.process(hn(this.pickingState,"edge",a),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[u],s,d),this.edgeProgramIndex[a]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:kc,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:Dc,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Cc,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Rc,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,r=a.stagePadding,i=a.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var r=this.extraElements[a];if(!r)throw new Error('Sigma: layer "'.concat(a,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var a=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){a.webGLContext&&(i.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,r=a.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,r);var i=a.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,r){var i=this,o=this.webGLContext,s=rc(o,this.pickingFrameBuffer,i,a?.nodes,r.antialiasNodes),l=s.nodeProgram,u=s.labelProgram,d=s.backdropProgram,c=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,y=s.shapeNameToIndex,v=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var x=ic(o,this.pickingFrameBuffer,i,a?.edges,r.antialiasEdges,a?.nodes),b=x.edgeProgram,T=x.createLabelPrograms,_=x.framePass,E=x.variables,A=x.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=b,this.edgeFramePass=_,this.edgeVariableEntries=Object.entries(E),this.edgePathsByName=new Map(A.map(function(w){return[w.name,w]})),{labelProgram:u,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:d,labelBackgroundProgram:c,attachmentProgram:f,nodeShapeMap:y??null,nodeGlobalShapeIds:v??null}}},{key:"restoreWebGLContext",value:function(){var a,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var u=U(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;c.program.kill(),c.program=c.factory(this.webGLContext)}}catch(f){u.e(f)}finally{u.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=In(r,{position:"absolute"},{class:"sigma-".concat(a)});return i.style&&Object.assign(o.style,i.style),this.extraElements[a]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",r)}},{key:"createWebGLContext",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(a,r);r.hidden&&i.remove();var o=i.getContext("webgl2",$({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var r=this.extraElements[a];if(!r)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return r.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(a,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var r=this.customLayerPrograms.get(a);return r&&(r.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return a.hasNode(r)}),this.stateManager.pruneEdges(function(r){return a.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var r=this.internals.nodeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(a){var r=this.internals.edgeDataCache[a];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,r){return this.stateManager.setNodeState(a,r),this}},{key:"setEdgeState",value:function(a,r){return this.stateManager.setEdgeState(a,r),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Vv(this.container),this.gestureHint.show(a,r))}},{key:"setNodesState",value:function(a,r){return this.stateManager.setNodesState(a,r),this}},{key:"setEdgesState",value:function(a,r){return this.stateManager.setEdgesState(a,r),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&Lv(this.internals,a)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=co(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return $({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return $({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return $({},this.internals.primitives)}},{key:"setSetting",value:function(a,r){return this.internals.settings[a]=r,Ar(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,r){return this.setSetting(a,r(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=$($({},this.internals.settings),a),Ar(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=ma(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;this.refreshNodeState(d)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var c=U(this.stateManager.dirtyEdges),f;try{for(c.s();!(f=c.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){c.e(p)}finally{c.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var r=this.internals.nodeDataCache[a];if(!r||this.nodeReducer){var i,o,s,l,u=(i=this.internals.nodeDataCache[a])===null||i===void 0?void 0:i.depth,d=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,c=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==c&&this.internals.attachmentManager.invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=Mn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,g].concat(Z(Tr(f)),[f.color])),u&&f.depth!==u&&this.updateNodeDepthRanges(a,u,f.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),d!==void 0&&f.zIndex!==d}var y=this.internals.graph.getNodeAttributes(a),v=this.stateManager.getNodeState(a),m=r.size,x=r.shape,b=r.depth,T=r.zIndex,_=r.labelAttachment,E=r.rotationAlignment,A=r.labelRotationAlignment,w=r.color;lo(this.stylesDeclaration.nodes,y,v,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,y,v);var S=this.nodeGraphCoords[a],k=r.x!==S.x||r.y!==S.y;if(k&&(S.x=r.x,S.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==_&&this.internals.attachmentManager.invalidateNode(a),an(this.internals.nodesWithForcedLabels,a,Bt(r)),an(this.internals.nodesWithBackdrop,a,fo(r)),k||r.size!==m||r.shape!==x||r.rotationAlignment!==E||r.labelRotationAlignment!==A||r.color!==w){var P,D;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?D=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:D=Mn(r.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[a,r.x,r.y,r.size,D].concat(Z(Tr(r)),[r.color]))}this.itemBuckets.nodes.set(a,r.depth),r.depth!==b&&this.updateNodeDepthRanges(a,b,r.depth);var L=this.nodeProgramIndex[a];return L!==void 0&&(this.addNodeToProgram(a,L),this.nodeProgram.invalidateBuffers()),r.zIndex!==T}},{key:"refreshEdgeState",value:function(a){var r=this.internals.edgeDataCache[a];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];i&&s.depth!==i&&this.updateEdgeDepthRanges(a,i,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var u=this.internals.graph.getEdgeAttributes(a),d=this.stateManager.getEdgeState(a),c=r.depth,f=r.zIndex,g=r.size,p=r.path,y=r.selfLoopPath,v=r.parallelPath,m=r.head,x=r.tail;uo(this.stylesDeclaration.edges,u,d,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,u),this.applyEdgeSpread(a,r,d),an(this.internals.edgesWithForcedLabels,a,Bt(r)),this.itemBuckets.edges.set(a,r.depth),r.depth!==c&&this.updateEdgeDepthRanges(a,c,r.depth);var b=this.edgeProgramIndex[a];if(b!==void 0){var T=r.size!==g||r.path!==p||r.selfLoopPath!==y||r.parallelPath!==v||r.head!==m||r.tail!==x;if(T)this.addEdgeToProgram(a,b),this.edgeProgram.invalidateBuffers();else{var _=this.internals.graph.source(a),E=this.internals.graph.target(a),A=this.internals.nodeDataCache[_],w=this.internals.nodeDataCache[E],S=this.edgeTextureIndexCache[a];this.edgeProgram.process(hn(this.pickingState,"edge",a),b,A,w,r,S),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(a){var r=this,i=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(A){return r.addNode(A)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(A){return r.addEdge(A)}),this.pendingProcess="full";else{for(var l,u,d=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],c=0,f=d?.length||0;c<f;c++){var g,p,y=""+d[c],v=(g=this.internals.nodeDataCache[y])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[y])!==null&&p!==void 0&&p.labelAttachment||v)&&this.internals.attachmentManager.invalidateNode(y),i){var m=this.nodeProgramIndex[y];if(m===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,m)}}i&&d.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var x=(a==null||(u=a.partialGraph)===null||u===void 0?void 0:u.edges)||[],b=0,T=x.length;b<T;b++){var _=""+x[b];if(this.updateEdge(_),i){var E=this.edgeProgramIndex[_];if(E===void 0)throw new Error('Sigma: edge "'.concat(_,`" can't be repaint`));this.addEdgeToProgram(_,E)}}i&&x.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=x.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh($($({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,u=i.y,d=this.internals.settings,c=d.minCameraRatio,f=d.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof c=="number"&&(r=Math.max(r,c));var g=r/o,p={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(a),v=this.viewportToFramedGraph(p);return{angle:s,x:(y.x-v.x)*(1-g)+l,y:(y.y-v.y)*(1-g)+u,ratio:r}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ct(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=en(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Ct(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=en(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,r))}},{key:"graphToViewport",value:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(a),r)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,r=Object.keys(a);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,u=0,d=r.length;u<d;u++){var c=a[r[u]],f=c.x,g=c.y;f<i&&(i=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var u=U(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var c=d.value.program;c.kill()}}catch(p){u.e(p)}finally{u.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Sr),Mc=ey;var H0=Ue(zt());function Nc(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function Oc(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=Nc(t,0),i=Nc(a,0),o=`
`.concat(zn,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function zc(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function Bc(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=zc(t,0),i=zc(a,0),o=`
`.concat(zn,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function Gc(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function Wc(e){var n=e??{},t=n.cornerRadius,a=n.rotation,r=Gc(t,0),i=Gc(a,0),o=`
`.concat(zn,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var ty="pixels",ny="butt";function ay(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function ry(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function Uc(e){var n,t,a,r,i,o,s,l=e??{},u=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},d=(t=l.gapColor)!==null&&t!==void 0?t:0,c={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:ny,p=ay(l.solidExtremities),y=ry(l.solidMargin),v=ha(u,"dashColor"),m=[c.dashSize,c.gapSize,c.dashOffset].map(function(D){var L;return((L=D.mode)!==null&&L!==void 0?L:ty)==="relative"?1:0}),x=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],b=Z(v.attributes),T=v.needsNodeColors,_;if(typeof d=="number")_="vec4(dashColor.rgb, dashColor.a * ".concat(se(d),")");else{var E=ha(d,"gapColor");_=E.glsl,b.push.apply(b,Z(E.attributes)),T=T||E.needsNodeColors}var A=!("value"in c.dashSize),w=!("value"in c.gapSize),S=!("value"in c.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(D){if("value"in c[D])x.push({name:"u_".concat(D),type:"float",value:c[D].value});else{var L;b.push({name:"a_".concat(D),size:1,type:WebGL2RenderingContext.FLOAT,source:c[D].attribute}),x.push({name:"u_".concat(D),type:"float",value:(L=c[D].default)!==null&&L!==void 0?L:0})}});var k=function(L,R){return R?"(v_".concat(L," > 0.0 ? v_").concat(L," : u_").concat(L,")"):"u_".concat(L)},P=`
// Dashed pattern layer with antialiased boundaries
// Uniforms:
//   u_dashSize: size of each dash (or default when using attribute)
//   u_gapSize: size of gaps between dashes (or default when using attribute)
//   u_dashOffset: offset to shift the pattern (or default when using attribute)
//   u_sizeMode: vec3 indicating if values are thickness-relative (x=dash, y=gap, z=offset)
//   u_align: pattern alignment (0=start, 0.5=center, 1=end)
//   u_solidExtremities: vec2(tail, head) - 1.0 means solid, 0.0 means dashed
//   u_solidMargin: vec2(tail, head) - extra solid margin in pixels
`.concat(A?"// Varying: v_dashSize for per-edge dash size":"",`
`).concat(w?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(S?"// Varying: v_dashOffset for per-edge dash offset":"",`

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
  float dashSizeValue = `).concat(k("dashSize",A),`;
  float gapSizeValue = `).concat(k("gapSize",w),`;
  float dashOffsetValue = `).concat(k("dashOffset",S),`;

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
  vec4 gapColor = `).concat(_,`;

  // Blend between gap and dash colors
  return mix(gapColor, dashColor, dashAlpha);
}
`);return{name:"dashed",glsl:P,uniforms:x,attributes:b,needsNodeColors:T}}function $c(e){var n=e??{},t=n.segments,a=t===void 0?16:t,r=`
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
`;return{name:"curved",segments:a,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Yr(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,r=n.rotateWithCamera,i=r===void 0?!1:r,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,u=l===void 0?1:l,d,c=0;typeof a=="number"?(d=3,c=a):a==="horizontal"?d=1:a==="vertical"?d=2:d=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(se(s),`;
const int STEP_ORIENTATION = `).concat(d,`;
const float STEP_FIXED_ANGLE = `).concat(se(c),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Do("step"),`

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
const float STEP_INNER_CORNER_SKIP_FACTOR = `.concat(se(u),`;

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:u,uniforms:[],attributes:[]}}function Bo(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,r=n.rotateWithCamera,i=r===void 0?!1:r,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,u=l===void 0?.4:l,d,c=0;typeof a=="number"?(d=3,c=a):a==="horizontal"?d=1:a==="vertical"?d=2:d=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(se(s),`;
const int STEPC_ORIENTATION = `).concat(d,`;
const float STEPC_FIXED_ANGLE = `).concat(se(c),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(se(u),`;

`).concat(Do("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function Hc(e){var n=e??{},t=n.lengthRatio,a=t===void 0?5:t,r=n.widthRatio,i=r===void 0?4:r,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var X0=Ue(rn());var Z0=Ue(zt());function Zr(e,n){return{type:"number",default:e,variable:n?.variable}}function jc(e,n){return{type:"color",default:e,variable:n?.variable}}function Qr(e,n){return{type:"string",default:e,variable:n?.variable}}function Vc(e,n){return{type:"boolean",default:e,variable:n?.variable}}function Jr(e,n){return{type:{enum:e},default:n,variable:!1}}function qc(e,n){return{type:"array",items:e,minItems:n?.minItems}}function Wo(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function iy(e){if(Array.isArray(e))return Wo(e)}function oy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function sy(e,n){if(e){if(typeof e=="string")return Wo(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Wo(e,n):void 0}}function ly(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $n(e){return iy(e)||oy(e)||sy(e)||ly()}function ti(e){"@babel/helpers - typeof";return ti=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ti(e)}function Uo(e){return ti(e)==="object"&&e!==null&&"attribute"in e}function Xc(e){return typeof e=="string"}function ei(e){return ti(e)==="object"&&e!==null&&"attribute"in e}function uy(e){var n=e.filter(function(v){return v.fill}).length,t=se(n||1),a=e.flatMap(function(v,m){if(v.fill)return[];var x=v.size,b=v.mode,T=b==="pixels",_;return ei(x)?_="v_borderSize_".concat(m+1):_=se(typeof x=="number"?x:0),T?["  float borderSize_".concat(m+1," = ").concat(_," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(_,";")]}).join(`
`),r=e.flatMap(function(v,m){return v.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),i=r||"0.0",o=e.flatMap(function(v,m){return v.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(v,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(v,m){var x=v.color;return Uo(x)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),u=e.map(function(v,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),d=e.map(function(v,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),c=[].concat($n(e.flatMap(function(v,m){var x=v.color;return Uo(x)?["vec4 v_borderColor_".concat(m+1)]:[]})),$n(e.flatMap(function(v,m){var x=v.size;return ei(x)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(v,m){var x=v.color;return Xc(x)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat($n(c),$n(f)).join(", "),p=ei(e[0].size),y=`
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
  float fillBorderSize = (shapeDepth - (`).concat(i,")) / ").concat(t,`;
`).concat(o,`

  // Calculate cumulative boundaries (from outside to inside in SDF space)
  float boundary_0 = 0.0;  // Shape edge at context.sdf=0
`).concat(s,`

  // Set up colors
`).concat(l,`
`).concat(u,`

  // Select color based on SDF position with antialiasing
  // Note: outer edge AA (context.sdf > 0 transition) is handled by the composed generator's smoothstep
  vec4 color = vec4(0.0);
  `).concat(d,"{ color = borderColor_").concat(e.length,`; }

  return color;
}
`);return y}function Kc(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,i=a.FLOAT,o=t.flatMap(function(l,u){var d=l.color;return Xc(d)?[{name:"u_borderColor_".concat(u+1),type:"vec4",value:ca(d)}]:[]}),s=[].concat($n(t.flatMap(function(l,u){var d=l.color;return Uo(d)?[{name:"borderColor_".concat(u+1),size:4,type:r,normalized:!0,source:d.attribute,defaultValue:d.default}]:[]})),$n(t.flatMap(function(l,u){var d=l.size;return ei(d)?[{name:"borderSize_".concat(u+1),size:1,type:i,source:d.attribute,defaultValue:d.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:uy(t)}}var n_={borders:qc({size:Zr(.1,{variable:!0}),color:jc("#000000",{variable:!0}),mode:Jr(["relative","pixels"],"relative"),fill:Vc(!1)})};var ed=Ue(zt());function cy(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function dy(e,n){if(e==null)return{};var t,a,r=cy(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)t=i[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(r[t]=e[t])}return r}function hy(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function td(e){var n=hy(e,"string");return typeof n=="symbol"?n:n+""}function It(e,n,t){return(n=td(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Yc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,a)}return t}function Me(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Yc(Object(t),!0).forEach(function(a){It(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Yc(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function $o(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function fy(e){if(Array.isArray(e))return $o(e)}function gy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function py(e,n){if(e){if(typeof e=="string")return $o(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?$o(e,n):void 0}}function my(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Xo(e){return fy(e)||gy(e)||py(e)||my()}function Xe(e,n,t,a){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Xe=function(i,o,s,l){function u(d,c){Xe(i,d,function(f){return this._invoke(d,c,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},Xe(e,n,t,a)}function gn(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Xe(x,"_invoke",(function(b,T,_){var E,A,w,S=0,k=_||[],P=!1,D={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(R,I){return E=R,A=0,w=e,D.n=I,o}};function L(R,I){for(A=R,w=I,n=0;!P&&S&&!G&&n<k.length;n++){var G,z=k[n],M=D.p,N=z[2];R>3?(G=N===I)&&(w=z[(A=z[4])?5:(A=3,3)],z[4]=z[5]=e):z[0]<=M&&((G=R<2&&M<z[1])?(A=0,D.v=I,D.n=z[1]):M<N&&(G=R<3||z[0]>I||I>N)&&(z[4]=R,z[5]=I,D.n=N,A=0))}if(G||R>1)return o;throw P=!0,I}return function(R,I,G){if(S>1)throw TypeError("Generator is already running");for(P&&I===1&&L(I,G),A=I,w=G;(n=A<2?e:w)||!P;){E||(A?A<3?(A>1&&(D.n=-1),L(A,w)):D.n=w:D.v=w);try{if(S=2,E){if(A||(R="next"),n=E[R]){if(!(n=n.call(E,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,A<2&&(A=0)}else A===1&&(n=E.return)&&n.call(E),A<2&&(w=TypeError("The iterator does not provide a '"+R+"' method"),A=1);E=e}else if((n=(P=D.n<0)?w:b.call(T,D))!==o)break}catch(z){E=e,A=1,w=z}finally{S=1}}return{value:n,done:P}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function u(){}n=Object.getPrototypeOf;var d=[][a]?n(n([][a]())):(Xe(n={},a,function(){return this}),n),c=u.prototype=s.prototype=Object.create(d);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,u):(g.__proto__=u,Xe(g,r,"GeneratorFunction")),g.prototype=Object.create(c),g}return l.prototype=u,Xe(c,"constructor",u),Xe(u,"constructor",l),l.displayName="GeneratorFunction",Xe(u,r,"GeneratorFunction"),Xe(c),Xe(c,r,"Generator"),Xe(c,a,function(){return this}),Xe(c,"toString",function(){return"[object Generator]"}),(gn=function(){return{w:i,m:f}})()}function ai(e){return ai=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},ai(e)}function nd(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(nd=function(){return!!e})()}function vy(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function yy(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return vy(e)}function by(e,n,t){return n=ai(n),yy(e,nd()?Reflect.construct(n,t||[],ai(e).constructor):n.apply(e,t))}function Ho(e,n){return Ho=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},Ho(e,n)}function xy(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&Ho(e,n)}function ad(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function Zc(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,td(a.key),a)}}function rd(e,n,t){return n&&Zc(e.prototype,n),t&&Zc(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Qc(e,n,t,a,r,i,o){try{var s=e[i](o),l=s.value}catch(u){return void t(u)}s.done?n(l):Promise.resolve(l).then(a,r)}function Ko(e){return function(){var n=this,t=arguments;return new Promise(function(a,r){var i=e.apply(n,t);function o(l){Qc(i,a,r,o,s,"next",l)}function s(l){Qc(i,a,r,o,s,"throw",l)}o(void 0)})}}var Yo={size:{mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},_y=1;function jo(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(a,r){var i=new Image;i.addEventListener("load",function(){a(i)},{once:!0}),i.addEventListener("error",function(o){r(o.error)},{once:!0}),t&&i.setAttribute("crossOrigin",t),i.src=e})}function Sy(e){return Vo.apply(this,arguments)}function Vo(){return Vo=Ko(gn().m(function e(n){var t,a,r,i,o,s,l,u,d,c,f,g,p,y=arguments;return gn().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:{},a=t.size,r=t.crossOrigin,r!=="use-credentials"){v.n=2;break}return v.n=1,fetch(n,{credentials:"include"});case 1:i=v.v,v.n=4;break;case 2:return v.n=3,fetch(n);case 3:i=v.v;case 4:return v.n=5,i.text();case 5:if(o=v.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,u=l.getAttribute("width"),d=l.getAttribute("height"),!(!u||!d)){v.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),c=new XMLSerializer().serializeToString(s),f=new Blob([c],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=jo(g),p.finally(function(){return URL.revokeObjectURL(g)}),v.a(2,p)}},e)})),Vo.apply(this,arguments)}function Ty(e){return qo.apply(this,arguments)}function qo(){return qo=Ko(gn().m(function e(n){var t,a,r,i,o,s,l=arguments;return gn().w(function(u){for(;;)switch(u.p=u.n){case 0:if(a=l.length>1&&l[1]!==void 0?l[1]:{},r=a.size,i=a.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&r)){u.n=6;break}return u.p=1,u.n=2,Sy(n,{size:r,crossOrigin:i});case 2:s=u.v,u.n=5;break;case 3:return u.p=3,u.v,u.n=4,jo(n,{crossOrigin:i});case 4:s=u.v;case 5:u.n=8;break;case 6:return u.n=7,jo(n,{crossOrigin:i});case 7:s=u.v;case 8:return u.a(2,s)}},e,null,[[1,3]])})),qo.apply(this,arguments)}function Ey(e,n,t){var a=t.objectFit,r=t.size,i=t.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=r.mode==="auto"?o:r.mode==="force"?r.value:Math.min(r.value,o),l=(e.width-o)/2,u=(e.height-o)/2;if(i){var d=n.getCorrectionOffset(e,o);l=d.x,u=d.y}return{sourceX:l,sourceY:u,sourceSize:o,destinationSize:s}}function wy(e,n,t){for(var a=n.canvas,r=a.width,i=a.height,o=[],s=t.x,l=t.y,u=t.rowHeight,d=t.maxRowWidth,c={},f=0,g=e.length;f<g;f++){var p=e[f],y=p.key,v=p.image,m=p.sourceSize,x=p.sourceX,b=p.sourceY,T=p.destinationSize,_=T+_y;l+_>i||s+_>r&&l+_+u>i||(s+_>r&&(d=Math.max(d,s),s=0,l+=u,u=_),o.push({key:y,image:v,sourceX:x,sourceY:b,sourceSize:m,destinationX:s,destinationY:l,destinationSize:T}),c[y]={x:s,y:l,size:T},s+=_,u=Math.max(u,_))}d=Math.max(d,s);for(var E=d,A=l+u,w=0,S=o.length;w<S;w++){var k=o[w],P=k.image,D=k.sourceSize,L=k.sourceX,R=k.sourceY,I=k.destinationSize,G=k.destinationX,z=k.destinationY,M=I/D,N=Math.max(L,0),B=Math.max(R,0),X=Math.min(L+D,P.width)-N,V=Math.min(R+D,P.height)-B;n.drawImage(P,N,B,X,V,G+(N-L)*M,z+(B-R)*M,X*M,V*M)}return{atlas:c,texture:n.getImageData(0,0,E,A),cursor:{x:s,y:l,rowHeight:u,maxRowWidth:d}}}function Ay(e,n,t){var a=e.atlas,r=e.textures,i=e.cursor,o={atlas:Me({},a),textures:Xo(r.slice(0,-1)),cursor:Me({},i)},s=[];for(var l in n){var u,d=n[l];if(d.status==="ready"){var c=(u=a[l])===null||u===void 0?void 0:u.textureIndex;typeof c!="number"&&s.push(Me({key:l},d))}}for(var f=function(){var p=wy(s,t,o.cursor),y=p.atlas,v=p.texture,m=p.cursor;o.cursor=m;var x=[];s.forEach(function(b){y[b.key]?o.atlas[b.key]=Me(Me({},y[b.key]),{},{textureIndex:o.textures.length}):x.push(b)}),o.textures.push(v),s=x,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var Ry=(function(){function e(){ad(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}return rd(e,[{key:"getCorrectionOffset",value:function(t,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(t,0,0,a,a);for(var r=this.context.getImageData(0,0,a,a).data,i=new Uint8ClampedArray(r.length/4),o=0;o<r.length;o++)i[o]=r[o*4+3];for(var s=0,l=0,u=0,d=0;d<a;d++)for(var c=0;c<a;c++){var f=i[d*a+c];u+=f,s+=f*c,l+=f*d}var g=s/u,p=l/u;return{x:g-a/2,y:p-a/2}}}])})(),ni=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return ad(this,n),t=by(this,n),It(t,"canvas",document.createElement("canvas")),It(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),It(t,"corrector",new Ry),It(t,"imageStates",{}),It(t,"textures",[t.ctx.getImageData(0,0,1,1)]),It(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),It(t,"atlas",{}),t.options=Me(Me({},Yo),a),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return xy(n,e),rd(n,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=Ay({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),r=a.atlas,i=a.textures,o=a.cursor;this.atlas=r,this.textures=i,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:r,textures:i})}},{key:"registerImage",value:(function(){var t=Ko(gn().m(function r(i){var o,s;return gn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,Ty(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=Me({status:"ready",image:s},Ey(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},r,this,[[2,4]])}));function a(r){return t.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(r){return r.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(ed.EventEmitter);It(ni,"NEW_TEXTURE_EVENT","newTexture");var o_={name:Qr("image"),drawingMode:Jr(["image","color"],"image"),padding:Zr(0),colorAttribute:Qr("color"),imageAttribute:Qr("image")},Dy={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},s_=Me(Me({},Yo),{},{drawingMode:"image",shapeFactory:Gt,backgroundLayerFactory:da,padding:0,colorAttribute:"color",imageAttribute:"image"}),ky=["textureManager","textureManagerOptions"];function Cy(e){var n=6,t=6;if(e==="image")return n;for(var a=0,r=0;r<e.length;r++)a=(a<<5)-a+e.charCodeAt(r);var i=1+Math.abs(a)%3;return n+i*t}function Ly(e,n){var t=e.name,a=e.drawingMode,r=e.padding,i=se(1+2*r),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),u="v_texture_".concat(t),d="v_textureIndex_".concat(t),c="v_color_".concat(t),f=Xo(new Array(o)).map(function(v,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(u,".xy + coordinateInTexture * ").concat(u,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(u,".xy + coordinateInTexture * ").concat(u,`.zw), -1.0);
      noTextureFound = true;
    }`),p=a==="color"?"vec4 ".concat(u,", float ").concat(d,", vec4 ").concat(c):"vec4 ".concat(u,", float ").concat(d),y=`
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
  int index = int(`).concat(d,` + 0.5); // +0.5 to avoid rounding errors

  bool noTextureFound = false;
  vec4 texel = vec4(0.0);

  // No image to display - return transparent
  if (`).concat(u,`.w <= 0.0) {
    // Return transparent when no image
  }
  // Image loaded into the texture
  else {
    `).concat(f,`
    `).concat(g,`

    if (!noTextureFound) {
      `).concat(a==="color"?`// Colorize all visible image pixels with the specified color attribute
      color = mix(vec4(0.0), `.concat(c,", texel.a);"):`// Image mode: render image pixels as-is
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
`);return y}function Jc(e,n){var t=e.name,a=e.drawingMode,r=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,n),u=[],d=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&d.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:r}),{name:t,uniforms:u,attributes:d,glsl:Ly(e,l)}}function id(e){var n=Me(Me({},Dy),e||{}),t=n.textureManager,a=n.textureManagerOptions,r=dy(n,ky),i=r,o=1,s=Jc(i,o),l=t??new ni(Me(Me({},Yo),a));return Me(Me({},s),{},{lifecycle:function(d){var c=d.gl,f=d.requestShaderRegeneration,g=d.requestRefresh,p=[],y=[],v={},m=Cy(i.name),x=function(){for(;p.length<y.length;){var _=c.createTexture();_&&p.push(_)}for(var E=0;E<y.length;E++)c.activeTexture(c.TEXTURE0+m+E),c.bindTexture(c.TEXTURE_2D,p[E]),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,y[E]),c.generateMipmap(c.TEXTURE_2D)},b=function(_){var E=_.atlas,A=_.textures,w=A.length!==y.length;v=E,y=A,w&&(o=A.length||1,f()),x(),g()};return{init:function(){l.on(ni.NEW_TEXTURE_EVENT,b),l.clampMaxTextureSize(c.getParameter(c.MAX_TEXTURE_SIZE)),v=l.getAtlas(),y=l.getTextures(),x()},beforeRender:function(){for(var _=0;_<y.length;_++)c.activeTexture(c.TEXTURE0+m+_),c.bindTexture(c.TEXTURE_2D,p[_]);var E=d.getUniformLocation("u_atlas_".concat(i.name));E&&c.uniform1iv(E,Xo(new Array(y.length||1)).map(function(A,w){return m+w}))},regenerate:function(){return Jc(i,o)},getAttributeData:function(_,E){var A=_[i.imageAttribute];if(E==="__texture__"){var w=A?v[A]:void 0;if(w&&typeof w.textureIndex=="number"){var S=y[w.textureIndex],k=S.width,P=S.height;return[w.x/k,w.y/P,w.size/k,w.size/P]}return[0,0,0,0]}if(E==="__textureIndex__"){var D;typeof A=="string"&&!v[A]&&l.registerImage(A);var L=A?v[A]:void 0;return(D=L?.textureIndex)!==null&&D!==void 0?D:0}return null},kill:function(){l.off(ni.NEW_TEXTURE_EVENT,b);for(var _=0,E=p;_<E.length;_++){var A=E[_];c.deleteTexture(A)}p=[]}}}})}var Py=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],ld=["ne","nw","se","sw"],od=["alert","count","lock","text","icon"],Iy={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},Fy={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},My=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,ud=/^[a-z0-9][a-z0-9_-]{0,40}$/,cd=/^[a-z0-9][a-z0-9:_-]{0,80}$/,Ny=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,zy=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,_e=e=>e&&typeof e=="object"&&!Array.isArray(e),Gy=/^(?:\/|\.\/|data:image\/)/i,ka=e=>typeof e=="string"&&Gy.test(e)&&!/[\u0000-\u001f]/.test(e),Oy=e=>e?.startsWith("custom:")&&ud.test(e.slice(7))?`custom/${e.slice(7)}`:cd.test(e||"")?e.replace(/:/g,"-"):null;function ri(e,n){if(!cd.test(e||"")||!My.test(n||""))return null;let t=Oy(e);if(!t)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${a}`}function ii(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return ka(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return ka(e)?{asset:e}:null;let t=e.lastIndexOf("/"),a=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:a}:{set:n,name:a}}function By(e,n,t){if(!ud.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!_e(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof n.package=="string"?n.package.trim():null;if(a&&!Ny.test(a))return t.push(`symbols.iconSets.${e}: bad package name`),null;let r=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return r&&!zy.test(r)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,custom:!a,package:a,dir:r,suffix:typeof n.suffix=="string"?n.suffix:""}}function dd(e,n,t){if(!_e(e)||e.enabled===!1)return null;let a={...Iy};for(let[u,d]of Object.entries(_e(e.iconSets)?e.iconSets:{})){let c=By(u,d,n);c&&(a[c.custom?`custom:${u}`:u]=c)}let r=typeof e.iconSet=="string"?e.iconSet:"lucide";a[r]||n.push(`symbols.iconSet ${r} is not a known or licensed set; using lucide`);let i=_e(e.status)?e.status:{},o={...Fy};for(let[u,d]of Object.entries(_e(i.colors)?i.colors:{})){let c=t(d);c?o[u]=c:n.push(`symbols.status.colors.${u}: invalid colour`)}let s=_e(e.fields)?e.fields:{},l=(u,d)=>u===!1?null:_e(u)?{property:typeof u.property=="string"?u.property:d.property,maxRatio:Number.isFinite(u.maxRatio)?u.maxRatio:d.maxRatio,format:typeof u.format=="string"?u.format:d.format}:d;return{sets:a,defaultSet:a[r]?r:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:_e(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:_e(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:_e(e.legend)?e.legend:{}}}function hd(e,n,t){switch(e){case"frame":if(Py.includes(n)||_e(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||ka(n)||_e(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||_e(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!_e(n)){t("corners must be an object");return}let a={};for(let[r,i]of Object.entries(n)){if(!ld.includes(r)){t(`unknown corner ${r}`);continue}if(i===null){a[r]=null;continue}if(!_e(i)||!od.includes(i.kind)){t(`corner ${r}: kind must be one of ${od.join(", ")}`);continue}a[r]=i}return a}}return n}var nt=(e,n)=>n==="id"?e.id:e.properties?.[n],sd=(e,n)=>(e||"{}").replace("{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function Ca(e,n,t,a){let r=typeof n.status=="string"?n.status:_e(n.status)?nt(e,n.status.property):t.statusProperty?nt(e,t.statusProperty):null,i=r!=null&&t.statusColors[r]||a,o=n.glyph;if(_e(o)){let g=nt(e,o.property);o=_e(o.map)?o.map[String(g)]??o.default??null:g??null}let s=ii(o??n.icon??null,t.defaultSet),l=s&&(s.asset?ka(s.asset):t.sets[s.set]&&ri(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,u=n.image;_e(u)&&(u=nt(e,u.property)),u=ka(u)?u:null;let d=[];for(let g of ld){let p=n.corners?.[g];if(!p)continue;let y=null;if(p.kind==="count"){let m=Number(p.property?nt(e,p.property):p.value);if(!Number.isFinite(m))continue;y=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?nt(e,p.property):p.text;if(m==null||m==="")continue;y=String(m).slice(0,4)}if(p.when&&!(nt(e,p.when.property)===p.when.value||String(nt(e,p.when.property))===String(p.when.value)))continue;let v=p.kind==="icon"?ii(p.icon,t.defaultSet):null;d.push({corner:g,kind:p.kind,text:y,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:v&&t.sets[v.set]&&ri(v.set,v.name)?`${v.set}/${v.name}`:null})}let c=n.sidc;_e(c)?c=nt(e,c.property):c==null&&t.milsymbol&&(c=nt(e,t.milsymbol.property));let f=c&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(c))?{kind:"milsymbol",sidc:String(c)}:{kind:"composed",frame:n.frame||"circle",fill:i,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:u,imageFit:n.imageFit==="contain"?"contain":"cover",corners:d};return{...f,key:fd(f)}}function fd(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${Wy(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function Wy(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function gd(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function pd(e,n,t,a){if(!t||a===0)return n;let r=[n],i=t.fields.uid;if(i&&a>=1){let s=nt(e,i.property);s!=null&&s!==""&&String(s)!==n&&r.push(`[${sd(i.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&a>=2){let s=nt(e,o.property);s!=null&&s!==""&&r.push(sd(o.format,s))}return r.join("  ")}function md(e,n,t,a){let r=Ca(e,n,t,a);if(r.kind!=="composed")return r;let i={...r,fill:a,dash:!1};return{...i,key:fd({...i,corners:[]})}}var vd=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),a=[t>>16,t>>8&255,t&255].map(r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},Hn=new Map,Zo=new Map;function Qo(e){if(Zo.has(e))return Zo.get(e);let n=new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e});return Zo.set(e,n),n}function yd(e,n,t){let a=`${e}|${n}`;if(Hn.has(a))return Hn.get(a);let r=ii(e,t);if(r?.asset){let s=Qo(r.asset);return Hn.set(a,s),s}let i=r&&ri(r.set,r.name);if(!i)return Hn.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=Qo(i);return Hn.set(a,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let u=new Image;u.onload=()=>l(u),u.onerror=()=>l(null),u.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return Hn.set(a,o),o}function oi(e,n,t=-Math.PI/2){let a=new Path2D;for(let r=0;r<e;r++){let i=t+r*2*Math.PI/e;r?a.lineTo(n*Math.cos(i),n*Math.sin(i)):a.moveTo(n*Math.cos(i),n*Math.sin(i))}return a.closePath(),a}function Uy(e,n){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),a}let t=new Path2D;switch(e){case"square":{let a=n*.86;return t.rect(-a,-a,2*a,2*a),t}case"rectangle":return t.rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return oi(4,n*1.12);case"hexagon":return oi(6,n,0);case"octagon":return oi(8,n,Math.PI/8);case"triangle":return oi(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let a=n*.48,r=n*.55,i=Math.SQRT1_2,o=a*i+Math.sqrt(r*r-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,u=a*Math.cos(l),d=a*Math.sin(l),c=x=>[o*Math.cos(x),o*Math.sin(x)],[f,g]=c(l-Math.PI/4),[p,y]=c(l+Math.PI/4),v=Math.atan2(g-d,f-u),m=Math.atan2(y-d,p-u);s===0&&t.moveTo(f,g),t.arc(u,d,r,v,m<v?m+2*Math.PI:m,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var $y={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},si=class{constructor({size:n=96,defaultSet:t="lucide",onReady:a=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let a={ready:!1};return this.cache.set(n.key,a),this.compose(n).then(r=>{Object.assign(a,r,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(r=>{console.warn("symbol",n.key,r)}),null}async compose(n){let t=this.size,a=document.createElement("canvas");a.width=a.height=t;let r=a.getContext("2d");n.kind==="milsymbol"?await this.drawMil(r,n.sidc,t):await this.drawComposed(r,n,t);let i=document.createElement("canvas");i.width=i.height=t;let o=i.getContext("2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(u=>l.toBlob(d=>u(URL.createObjectURL(d)),"image/png"));return{image:await s(a),imageDim:await s(i),dataUrl:a.toDataURL("image/png")}}async drawComposed(n,t,a){let r=a*.34,i=Math.max(2,a*.045);n.save(),n.translate(a/2,a/2);let o=Uy(t.frame,r);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await Qo(t.image);if(s){n.save(),n.clip(o);let l=2*r,u=s.width||l,d=s.height||l,c=t.imageFit==="contain"?Math.min(l/u,l/d):Math.max(l/u,l/d),f=u*c,g=d*c;n.drawImage(s,-f/2,-g/2,f,g),n.restore()}}if(n.lineWidth=i,n.strokeStyle=t.dash?"#FFFFFF":vd(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([a*.075,a*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(vd(t.fill)>.45?"#111827":"#FFFFFF"),l=await yd(t.glyph,s,this.defaultSet);if(l){let u=r*1.05;n.drawImage(l,-u/2,-u/2,u,u)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,a)}async drawBadge(n,t,a){let[r,i]=$y[t.corner],o=a*.15,s=a/2+r*a*.34,l=a/2+i*a*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,a*.025),n.strokeStyle="#FFFFFF",n.stroke();let u=t.kind==="alert"?"!":t.text;u&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(u.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(u,s,l+o*.06));let d=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(d){let c=await yd(d,"#FFFFFF",this.defaultSet);if(c){let f=o*1.25;n.drawImage(c,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,a){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(u=>u.default||u.ms||u)}let r=await this.ms,o=new r.Symbol(t,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);n.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var Hy=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?md:Ca,Jo=1,bd=["circle","square","diamond","triangle","hexagon"],jy=new Set(["circle","square","diamond","triangle"]),xd=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),_d=new Set(["color","width","dash","arrow","curvature","opacity","label"]),Vy=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),qy=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),Xy={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},Ky={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},La={version:1,theme:"dark",nodeDefaults:{shape:"circle",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},Yy=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Zy=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,Qy=e=>typeof e=="string"&&(Yy.test(e)||Zy.test(e)),Pa=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function Jy(e,n){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%n}function Sd(e,{theme:n}={}){let t=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(x){t.push(`style config is not valid JSON: ${x.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(t.push("style config must be an object"),a={}),a.version!==Jo&&t.push(`style config version ${a.version} is not ${Jo}; reading it as v${Jo}`);let r=n||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&t.push(`unknown theme ${a.theme}`),"dark")),i=Ky[r],o=Xy[r],s={...La.nodeDefaults,...ct(a.nodeDefaults)?a.nodeDefaults:{}},l={...La.linkDefaults,...ct(a.linkDefaults)?a.linkDefaults:{}};s.label={...La.nodeDefaults.label,...ct(s.label)?s.label:{}};let u=Ia(a.background,r,t,"background")||i.background;bd.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let d=new Map(Object.entries(ct(a.typeOrder)?a.typeOrder:{})),c=x=>(d.has(x)||d.set(x,d.size<o.length?d.size:Jy(x,o.length)),o[d.get(x)%o.length]),f=[];for(let[x,b]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!ct(b)||!ct(b.apply)){t.push(`rule ${b?.id??x}: needs when/apply`);continue}let T=es(b.when??{},t,b.id??x);if(!T)continue;let _=b.when?.kind||(b.when?.fromType||b.when?.toType?"link":null),E=_==="link"?_d:_==="node"?xd:new Set([...xd,..._d]),A={};for(let[w,S]of Object.entries(b.apply)){if(!E.has(w)){t.push(`rule ${b.id??x}: unknown channel ${w}`);continue}if(w==="color"||w==="borderColor"){let k=Ia(S,r,t,`rule ${b.id??x} ${w}`);k&&(A[w]=k);continue}if(w==="shape"&&!bd.includes(S)){t.push(`rule ${b.id??x}: unknown shape ${S}`);continue}if((w==="size"||w==="width")&&ct(S)){let k=eb(S,t,b.id??x);k&&(A[w]=k);continue}if((w==="size"||w==="width"||w==="opacity"||w==="borderWidth")&&typeof S!="number"){t.push(`rule ${b.id??x}: ${w} must be a number or scale`);continue}if(w==="dash"&&!["solid","dashed","dotted"].includes(S)){t.push(`rule ${b.id??x}: unknown dash ${S}`);continue}if(Vy.has(w)){let k=hd(w,S,P=>t.push(`rule ${b.id??x}: ${P}`));k!==void 0&&(A[w]=k);continue}A[w]=S}f.push({id:b.id??`rule-${x}`,kind:_,when:T,apply:A,raw:b})}let g=(x,b)=>{for(let T of f)if(!(T.kind&&T.kind!==x.kind)&&T.when(x)){for(let[_,E]of Object.entries(T.apply))b[_]=typeof E=="function"?E(x,b[_]):_==="corners"?{...b.corners||{},...E}:E;b._rules.push(T.id)}return b},p=dd(a.symbols,t,x=>Ia(x,r,null));function y(x){let b={color:Ia(s.color,r,null)||c(x.type),size:Pa(s.size,6),shape:s.shape,opacity:Pa(s.opacity,1),borderColor:s.borderColor,borderWidth:Pa(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(x,b),b.renderShape=jy.has(b.shape)?b.shape:"circle",x.properties?.stub===!0&&(b.opacity=Math.min(b.opacity,.5)),p&&(b.symbol=Hy(x,b,p,b.color)),b}function v(x){let b={color:Ia(l.color,r,null)||i.link,width:Pa(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Pa(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(x,b)}function m(x){return[...x.entries()].filter(([,b])=>b>0).sort((b,T)=>T[1]-b[1]||b[0].localeCompare(T[0])).map(([b,T])=>{let _=y({kind:"node",type:b,properties:{}});return{type:b,count:T,color:_.color,shape:_.shape,..._.symbol?{symbol:_.symbol}:{}}})}return{config:a,theme:r,symbols:p,colors:{...i,background:u},nodeStyle:y,linkStyle:v,legend:m,warnings:t,typeColor:c,settings:{...La.lod,...ct(a.lod)?a.lod:{},highlight:{...La.highlight,...ct(a.highlight)?a.highlight:{}}}}}var ct=e=>e&&typeof e=="object"&&!Array.isArray(e);function Ia(e,n,t,a){return e==null?null:(ct(e)&&(e=e[n]??e.dark??e.light),Qy(e)?e:(t?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function eb(e,n,t){let{property:a,scale:r="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof a!="string"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(r))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=i.map(Number),[u,d]=o.map(Number),c=r==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=c(s),g=c(l);return(p,y)=>{let v=Number(p.properties?.[a]);if(!Number.isFinite(v)||r==="log"&&v<=0)return y;let m=g===f?0:Math.max(0,Math.min(1,(c(v)-f)/(g-f)));return u+m*(d-u)}}function es(e,n,t){if(!ct(e))return n.push(`rule ${t}: when must be an object`),null;let a=[];for(let[r,i]of Object.entries(e))switch(r){case"kind":a.push(o=>o.kind===i);break;case"type":a.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"or":{if(!Array.isArray(i))return n.push(`rule ${t}: ${r} needs a list`),null;let o=i.map(s=>es(s,n,t));if(o.some(s=>!s))return null;a.push(r==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=es(i,n,t);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!qy.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let u=l.properties?.[i];switch(o){case"eq":return u===s||u!=null&&s!=null&&String(u)===String(s);case"neq":return!(u===s||u!=null&&s!=null&&String(u)===String(s));case"in":return Array.isArray(s)&&s.some(d=>String(d)===String(u));case">=":return u!=null&&Number(u)>=Number(s);case"<=":return u!=null&&Number(u)<=Number(s);case">":return u!=null&&Number(u)>Number(s);case"<":return u!=null&&Number(u)<Number(s);case"contains":return typeof u=="string"&&u.toLowerCase().includes(String(s).toLowerCase());case"exists":return u!=null&&u!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${r} (rule ignored)`),null}return r=>a.every(i=>i(r))}var li=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:a=()=>{},onItemChanged:r=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:a,onItemChanged:r},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of n.items)a.kind==="node"&&this.#t(a,t.get(a.id));for(let a of n.items)a.kind==="link"&&this.#e(a);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let a of n.upserts||[])a.kind==="node"&&this.#t(a);for(let a of n.upserts||[])a.kind==="link"&&this.#e(a);for(let a of n.removes||[])this.#n(a);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let a=this.graph,r=a.hasNode(n.id);if(this.items.set(n.id,n),r)a.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let i=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);a.addNode(n.id,{item:n,type:n.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[a,r]=t.extremities(n.id);if(a===n.fromId&&r===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,type:n.type}),this.hooks.onItemChanged(n,!0);else for(let a of[n.fromId,n.toId])t.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(n.id))}#n(n){let t=this.graph,a=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let r of t.edges(n)){let i=this.items.get(r);if(t.dropEdge(r),i){let o=i.fromId===n?i.toId:i.fromId;for(let s of[n,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(r)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(a?.kind==="link")for(let r of[a.fromId,a.toId])this.pendingLinks.get(r)?.delete(n)}};function ts(e,n){let t=new Set([n]),a=new Set;return e.hasNode(n)?(e.forEachEdge(n,(r,i,o,s)=>{a.add(r),t.add(o===n?s:o)}),{nodes:t,links:a}):{nodes:t,links:a}}var Pb=Ue(is(),1),Ib=Ue(ih(),1),oh=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community"];var ds={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},C_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Na(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function za(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let a=e.properties?.[t];if(a!=null&&a!=="")return String(a)}return e.id}var jn=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,hs=e=>Number.isFinite(e)&&e>=-90&&e<=90,fs=e=>Number.isFinite(e)&&e>=-180&&e<=180,Fb=["lat","latitude","y_lat"],Mb=["lon","lng","long","longitude","x_lon"];function sh(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,a=-1/0,r=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=jn(o[0]),l=jn(o[1]);fs(s)&&hs(l)&&(n=Math.min(n,s),a=Math.max(a,s),t=Math.min(t,l),r=Math.max(r,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=sh(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),a=Math.max(a,s[2]),r=Math.max(r,s[3]))}else i(e.coordinates);return n===1/0?null:[n,t,a,r]}function gs(e){let n=e?.properties||{},t=NaN,a=NaN;for(let o of Fb)if(n[o]!=null){t=jn(n[o]);break}for(let o of Mb)if(n[o]!=null){a=jn(n[o]);break}if(hs(t)&&fs(a))return{lat:t,lon:a};let r=n.geometry??e?.geometry;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}if(r&&r.type==="Point"&&Array.isArray(r.coordinates)){let o=jn(r.coordinates[0]),s=jn(r.coordinates[1]);return hs(s)&&fs(o)?{lat:s,lon:o}:null}let i=sh(r);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:r}:null}var Nb={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var zb="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function mi(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var vi=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},{id:"osint.placeholder",group:"public-osint",label:"External public layers arrive in a later update.",keywords:["osint","external","feed","public"],kind:"note",control:null,mapLayers:[],defaultOn:!1,source:"Public OSINT",license:"External feeds are not loaded in this version",attribution:"",origin:"external",placeholder:!0},{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],Gb=new Map(vi.map(e=>[e.id,e]));function Ob(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function Bb(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function Wb(e){return[e.label,...e.keywords||[],e.source||"",Nb[e.group]||""].join(" ").toLowerCase()}function Ub(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function ch(e){return{title:Ub(e),search:Wb(e),external:e.origin==="external",controlType:Bb(e)}}function ps(e,n){switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function dh(e,n,t={}){return vi.filter(a=>a.group===e&&Ob(a,t)&&ps(a,n)).length}function hh(e,{live:n=!1}={}){return!e||e.origin!=="own"||e.kind==="note"||e.kind==="action"?null:n?"live":null}function fh({entry:e,on:n,count:t}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:String(t)}function gh(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function $b(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1}}function pi(e,n){e.push(`map.layers: unknown layer ${n}`)}function lh(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let a=[];for(let r of t){if(typeof r!="string"){pi(n,String(r));continue}let i=r.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),u=Gb.get(s);if(!u||u.kind==="note"||u.kind==="action"){pi(n,s);continue}if(u.kind==="choice"){if(!u.choices.some(d=>d.value===l)){pi(n,s);continue}a.push(`${s}=${l}`)}else u.kind==="toggle"?a.push(s):pi(n,s)}return a}function uh(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let a=t.indexOf("="),r=a===-1?t:t.slice(0,a),i=a===-1?null:t.slice(a+1);r==="sg.points"?e.points=!0:r==="sg.links"?e.links=!0:r==="sg.cluster"?e.cluster=!0:r==="sg.heat"?e.heat=!0:r==="ref.ports"?e.ports=!0:r==="sg.grid"&&i?e.grid={...e.grid,kind:i}:r==="ref.basemap"&&i&&(e.basemap=i)}return e}function ph(e){let n=[];return e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports"),n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function mh(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:ph(e).split(",").filter(Boolean)};return mi()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function ms(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function vs({saved:e=null,url:n={},webgl:t=!0,warnings:a=[]}={}){let r=$b(),i="flat";if(e&&typeof e=="object"){let o=lh(e.layers,a);if(o&&uh(r,o),"points"in e&&(r.points=e.points!==!1),"links"in e&&(r.links=e.links!==!1),"cluster"in e&&(r.cluster=e.cluster===!0),"heat"in e&&(r.heat=e.heat===!0),"ports"in e&&(r.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:r.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:r.grid.resolution;r.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(r.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=r.grid.resolution,s=lh(n.layers,a)||[];uh(r,s),r.grid={...r.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?i=n.proj:a.push(`proj ${n.proj} ignored`)),i==="globe"&&t===!1&&(i="flat",a.push("proj=globe ignored because WebGL is unavailable")),mi()&&(i="flat"),r.projection=i,{...r,projection:i,warnings:a}}function vh(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",ph(n)),mi()?t.searchParams.delete("proj"):t.searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function yh({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:zb,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function bh(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var Hb=[];async function xh({fetchImpl:e}={}){if(!mi())return{fetched:!1};let n="https://example.invalid/osint/disabled-placeholder";Hb.push(n);let t=e||globalThis.fetch;if(typeof t=="function")try{await t(n,{method:"GET"})}catch{}return{fetched:!0,url:n}}var Si={};Zf(Si,{CATEGORICAL:()=>Vn,SHORTCUTS:()=>Rh,applySelection:()=>qn,bulk:()=>Ee,clearEncodings:()=>ws,closeMenu:()=>xi,collapseBy:()=>bi,detailsExtra:()=>ks,edgeMenu:()=>Ls,encodeEdge:()=>Rs,encodeNode:()=>As,expandStream:()=>Ye,findPaths:()=>vn,installCoreLoop:()=>Ss,isolatePaths:()=>Oa,mapTo:()=>Es,nodeMenu:()=>Cs,nodesInPolygon:()=>Ph,onVisibilityChanged:()=>Ds,pointInPolygon:()=>Lh,rampColor:()=>_s,renderEncLegend:()=>Ba,runAlgo:()=>_t,scopePayload:()=>bs,setTool:()=>Yt,showPath:()=>Ts,stageMenu:()=>Ps,updateBulkbar:()=>Xn,updateScopeBadge:()=>Ga});var O=null,Y=e=>document.querySelector(e),me=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Kt=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Vn=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],wh="#7d8590",Ah="#4a505c",yi=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function _s(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(yi.length-1),t=Math.min(yi.length-2,Math.floor(n)),a=n-t,r=yi[t].map((i,o)=>Math.round(i+(yi[t+1][o]-i)*a));return`rgb(${r[0]},${r[1]},${r[2]})`}var Rh=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],mn=()=>window.__explore?.scale;function Ss(e){O=e;let{S:n}=O;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null},Yb(),Zb(),Xb(),Kb()}var Dh=[],ys=!1;function _h(){ys=!1;let e=Dh.splice(0);e.length&&O.addItems(e)}async function Ye(e,{hops:n=1,linkTypes:t=null,direction:a="both",maxNodes:r=Number(Y("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:u}=O;if(!e.length)return null;for(let y of e)for(let v of[...l.collapsed.keys()])(v===y||v.startsWith(y+"|")&&(!t||t.some(m=>v===`${y}|${m}`)))&&l.collapsed.delete(v);if(O.applyVisibility(),n>=2&&!s&&mn()&&!await mn().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:r},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let d=null;mn()&&O.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:r}).then(y=>{d=y.estNodes}).catch(()=>{});let c=()=>mn()?.progress("expand",d?Math.min(.99,p.nodes/Math.max(1,d)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${d?" of ~"+d.toLocaleString():""} nodes`),f=performance.now(),g=u.order<=5e3?u.nodes():e.filter(y=>u.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:a,maxNodes:r,chunkSize:i,exclude:g,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let v=new TextDecoder,m="",x=u.order;for await(let b of y.body){m+=v.decode(b,{stream:!0});let T;for(;(T=m.indexOf(`
`))>=0;){let _=m.slice(0,T);if(m=m.slice(T+1),!_.trim())continue;let E=JSON.parse(_);if(E.type==="chunk")p.chunks++,p.nodes+=E.nodes.length,p.links+=E.links.length,c(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),Dh.push(...E.nodes,...E.links),ys||(ys=!0,requestAnimationFrame(_h)),Sh(p);else if(E.type==="end")p.truncated=E.stats.truncated,p.server=E.stats;else if(E.type==="error")throw new Error(E.error)}}return _h(),p.ms=performance.now()-f,p.newNodes=u.order-x,l.core.last=p,Sh(p),s||O.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${r}; raise "Expand limit")`:""}`),p}catch(y){return O.toast("Expand failed: "+y.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,Ga(),mn()?.progress("expand",!1)}}function Sh(e){O.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Ga(){let{S:e,graph:n}=O,t=Y("#scope-badge");if(!t)return;let a=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function bi(e,n=null){let{S:t,graph:a}=O,r=O.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!a.hasNode(i))continue;let o=new Set;a.forEachEdge(i,(s,l,u,d)=>{if(n&&l.item.type!==n)return;let c=u===i?d:u;c!==i&&!t.pinned.has(c)&&!t.selected.has(c)&&!e.includes(c)&&!r.getNodeState(c).isHidden&&o.add(c)});for(let s=!0;s;){s=!1;for(let l of[...o]){let u=!1;a.forEachEdge(l,(d,c,f,g)=>{if(u)return;let p=f===l?g:f;if(p===i){n&&c.item.type!==n&&(u=!0);return}p===l||o.has(p)||r.getNodeState(p).isHidden||(u=!0)}),u&&(o.delete(l),s=!0)}}t.collapsed.set(n?`${i}|${n}`:i,o)}O.applyVisibility()}async function vn(e,n,{maxHops:t=Number(Y("#paths-hops")?.value)||4,mode:a=Y("#paths-mode")?.value||"all",directed:r=!!Y("#path-directed")?.checked,maxPaths:i=50}={}){let{S:o}=O;if(!e||!n){let l=[...o.selected];if(l.length!==2)return O.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=l}let s=await O.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:n,maxHops:t,mode:a,directed:r,maxPaths:i});return o.core.paths=s.found?{...s,from:e,to:n,idx:-1}:null,s.found?(O.addItems(s.items),Ts(-1),O.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${i}`:""}`),Y("#paths-isolate")?.checked&&Oa(!0),s):(o.pathIds=null,kh(),O.applyHighlight(),O.toast(s.message||"No path"),s)}function Ts(e){let{S:n}=O,t=n.core.paths;if(!t)return;t.idx=e;let a=e<0?t.paths:[t.paths[e]],r=[...new Set(a.flatMap(o=>o.nodeIds))],i=[...new Set(a.flatMap(o=>o.linkIds))];n.pathIds={nodeIds:r,linkIds:i},n.selected.clear(),n.core.isolate&&Oa(!0),O.applyHighlight(),kh()}function Oa(e){let{S:n}=O,t=n.core.paths;if(e&&t){let a=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(a.flatMap(r=>r.nodeIds)),n.core.isolateLinks=new Set(a.flatMap(r=>r.linkIds))}else n.core.isolate=null,n.core.isolateLinks=null;Y("#paths-isolate")&&(Y("#paths-isolate").checked=!!n.core.isolate),O.applyVisibility()}function kh(){let e=Y("#paths-list");if(!e)return;let n=O.S.core.paths;if(!n){e.innerHTML="";return}let t=a=>me(O.graph.hasNode(a)?O.label(a):a);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((a,r)=>`<div class="path-item ${n.idx===r?"on":""}" data-i="${r}"><b>${a.hops}</b> ${a.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}var jb={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]]};function Th(){let e=Y("#algo").value,n=jb[e]||[];if(Y("#algo-params").innerHTML=n.map(([t,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${a?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${me(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...O.S.selected],a=Y('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&t[0]&&(a.value=t[0]);let r=Y('#algo-params [data-p="target"]');r&&t[1]&&(r.value=t[1])}}function Vb(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function bs(e){let{S:n,graph:t}=O,a=O.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(r=>!a.getNodeState(r).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function _t(e=Y("#algo").value,{params:n=Vb(),scopeKind:t=Y("#algo-scope").value,channels:a=null,ask:r=!1}={}){let{S:i}=O;if(r&&mn()&&!await mn().confirmCost({op:"algo",algo:e,params:n,scope:bs(t)},e))return null;i.core.pending++,document.body.dataset.algoBusy="1";try{let o=bs(t),s=performance.now(),l=await O.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},i.core.result=l,i.core.runs++,qb(l);for(let u of a||[])Es(u,l);return l}catch(o){return O.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function qb(e){let n=Y("#algo-result");if(!n)return;let t=`<p class="small"><b>${me(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${me(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",r=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${me(i.id)}"><span>${me(O.graph.hasNode(i.id)?O.label(i.id):i.id)}</span><span class="muted">${Kt(i.value)}</span></div>`).join("");n.innerHTML=t+a+r}function Es(e,n=O.S.core.result){let{S:t}=O;if(!n)return O.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return O.toast("This result is per link: map it to edge width");let a=new Map(Object.entries(n.values)),r=1/0,i=-1/0;for(let s of a.values())s<r&&(r=s),s>i&&(i=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:a,min:r,max:i,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=Ch(n.request.scopeKind),e==="edge"?O.graph.forEachEdge(O.restyleEdge):O.graph.forEachNode(O.restyleNode),O.renderer()?.refresh(),Ba(),document.body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function ws(){let{S:e}=O;e.enc={size:null,color:null,edge:null},O.restyleAll(),Ba(),delete document.body.dataset.enc}var xs=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function As(e){let{S:n,graph:t}=O;if(!n.enc||!n.enc.size&&!n.enc.color)return;let a=t.getNodeAttributes(e),r={};if(n.enc.size){let i=n.enc.size,o=i.values.get(e);r.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(xs(i,o)),r.encSize=o??null}if(n.enc.color){let i=n.enc.color,o=i.values.get(e),s=o==null?Ah:i.kind==="categorical"?o<Vn.length?Vn[o]:wh:_s(xs(i,o));r.color=s,r.encColor=s,a.symbol,r.borderColor=s}t.mergeNodeAttributes(e,r)}function Rs(e){let{S:n,graph:t}=O,a=n.enc?.edge;if(!a)return;let r;if(a.level==="link")r=a.values.get(e);else{let[i,o]=t.extremities(e),s=a.values.get(i),l=a.values.get(o);r=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:r==null?.4:.6+6*(a.kind==="categorical"?1:xs(a,r)),encWeight:r??null})}function Ba(){let{S:e}=O,n=Y("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let r=[...a.sizes].sort((s,l)=>s[0]-l[0]),i=r.slice(0,Vn.length),o=r.slice(Vn.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour = ${me(a.algo)} (${r.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Vn[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${wh}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${me(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(_s).join(",")})"></div><div class="enc-row small"><span>${Kt(a.min)}</span><span>${Kt(a.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${Ah}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;t.push(`<div class="enc-h">Size = ${me(a.algo)}</div><div class="enc-row small"><span>\u25CF ${Kt(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${Kt(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${me(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Kt(a.min)}</span><span>${Kt(a.max)}</span></div>`)}n.innerHTML=t.join(""),n.hidden=!t.length}function Ch(e){let{S:n,graph:t}=O;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let a=O.renderer(),r=0,i=0;return t.forEachNode(o=>{if(!a.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)r=r*31+o.charCodeAt(s)|0}}),`${i}:${r}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function Ds(){let{S:e}=O;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&Ch(a.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let t=new Map;for(let[a,r]of n){let i=JSON.stringify(r.request);t.has(i)||t.set(i,{req:r.request,chs:[]}),t.get(i).chs.push(a)}for(let{req:a,chs:r}of t.values())await _t(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:r});O.toast("Re-ran analysis for the new filter")},250))}function ks(e){let{S:n}=O,t=[];for(let[a,r]of Object.entries(n.enc||{}))if(r&&r.level==="node"){let i=r.values.get(e);t.push(`<tr><th>${me(r.algo)} (${a})</th><td>${i==null?'<span class="muted">not in scope</span>':Kt(i)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function Lh(e,n,t){if(O?.S.core.config?.uiWrong){let r=t.map(i=>i[0]);return e>=Math.min(...r)&&e<=Math.max(...r)}let a=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[o,s]=t[r],[l,u]=t[i];s>n!=u>n&&e<(l-o)*(n-s)/(u-s)+o&&(a=!a)}return a}function Ph(e){let{graph:n}=O,t=O.renderer(),a=[];return n.forEachNode(r=>{if(t.getNodeState(r).isHidden)return;let i=t.getNodeDisplayData(r);if(!i)return;let o=t.framedGraphToViewport({x:i.x,y:i.y});Lh(o.x,o.y,e)&&a.push(r)}),a}function qn(e,n="replace"){let{S:t}=O;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(a=>t.selected.add(a)):e.forEach(a=>t.selected.delete(a)),t.pathIds=null,O.applyHighlight(),Xn()}function Yt(e){let{S:n}=O;n.core.tool=n.core.tool===e?null:e;let t=Y("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===n.core.tool);if(n.core.tool){let a=Y("#canvas").getBoundingClientRect();t.width=a.width,t.height=a.height}}function Xb(){let e=Y("#lasso-layer"),n=e.getContext("2d"),t=null,a="replace";e.addEventListener("pointerdown",r=>{r.preventDefault(),e.setPointerCapture(r.pointerId);let i=e.getBoundingClientRect();t=[[r.clientX-i.left,r.clientY-i.top]],a=r.altKey?"remove":r.shiftKey?"add":"replace"}),e.addEventListener("pointermove",r=>{if(!t)return;let i=e.getBoundingClientRect(),o=[r.clientX-i.left,r.clientY-i.top];O.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=O.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),(O.S.core.tool==="box"?Eh(t[0],t[1]):t).forEach(([l,u],d)=>d?n.lineTo(l,u):n.moveTo(l,u)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{if(!t)return;let r=O.S.core.tool==="box"?Eh(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),r.length>=3){let i=Ph(r);qn(i,a),O.toast(`${a==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}Yt(null)})}var Eh=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],Ee={hide(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),O.applyVisibility(),O.applyHighlight(),Xn(),O.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=O,n=e.manualHidden.size;e.manualHidden.clear(),O.applyVisibility(),O.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...O.S.selected],n=null){let{S:t}=O,a=n??!e.every(r=>t.pinned.has(r));e.forEach(r=>O.pin(r,a)),O.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},O.applyVisibility(),O.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=O;e.neighborhood=null,Oa(!1),O.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=O,t=O.renderer(),a=new Set;for(let r of e.selected)n.hasNode(r)&&n.forEachNeighbor(r,i=>{t.getNodeState(i).isHidden||a.add(i)});qn([...a],"add")},async analyze(e=[...O.S.selected]){if(e.length)return Y("#algo-scope").value="selection",_t(Y("#algo").value,{scopeKind:"selection",channels:[Y("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[...O.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=O.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let a=await O.api("/api/explore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await O.refreshViews?.(),O.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...O.S.selected]){if(!e.length)return;let n=Number(Y("#q-hops").value)||1,t=Y("#q-dir").value,a=[...Y("#q-types").selectedOptions].map(r=>r.value);return Ye(e,{hops:n,direction:t,linkTypes:a.length?a:null})}};function Xn(){let{S:e}=O,n=Y("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>O.graph.hasNode(o)).length;n.hidden=t===0,Y("#bulk-count").textContent=`${t} selected`,Y("#bulk-paths").hidden=t!==2;let a=new Set;O.graph.forEachEdge((o,s)=>a.add(s.item.type));let r=[...Y("#q-types").selectedOptions].map(o=>o.value),i=[...a].sort().join("");Y("#q-types").dataset.types!==i&&(Y("#q-types").dataset.types=i,Y("#q-types").innerHTML=[...a].sort().map(o=>`<option ${r.includes(o)?"selected":""}>${me(o)}</option>`).join(""))}function Kb(){document.addEventListener("pointerdown",e=>{O.S.core.menu&&!e.target.closest("#ctx-menu")&&xi()},!0),Y("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),Y("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=O.S.core.menu?.acts[n.dataset.act];xi(),t?.()})}function xi(){let e=Y("#ctx-menu");e.hidden=!0,O.S.core.menu=null}function _i(e,n,t,a){let r=Y("#ctx-menu"),i={},o=0,s=a.map(c=>{if(c==="-")return"<hr>";if(c.head)return`<div class="mh">${me(c.head)}</div>`;let f=`a${o++}`;return i[f]=c.run,`<div class="mi ${c.disabled?"dis":""}" data-act="${f}" data-key="${me(c.key||"")}">${me(c.label)}${c.hint?`<span class="muted">${me(c.hint)}</span>`:""}</div>`}).join("");r.innerHTML=`<div class="mt">${me(t)}</div>${s}`,r.hidden=!1;let l=Y("main").getBoundingClientRect(),u=r.offsetWidth,d=r.offsetHeight;return r.style.left=`${Math.min(e,l.width-u-4)}px`,r.style.top=`${Math.min(n,l.height-d-4)}px`,O.S.core.menu={acts:i,items:a},r}async function Cs(e,n,t){let{S:a}=O;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,O.applyHighlight(),Xn());let r=[...a.selected],i=r.length>1,o=[{label:i?`Expand ${r.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>Ye(r,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>Ye(r,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>bi(r)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ee.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ee.pin(r)},{label:"Hide",key:"hide",hint:"H",run:()=>Ee.hide(r)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ee.isolate(r)},...r.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>vn(r[0],r[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>_t("shortest_path",{params:{source:e},scopeKind:Y("#algo-scope").value==="selection"?"all":Y("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await _t("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let u=Object.keys(l.values);await Ye([e,...u].slice(0,21),{hops:0,quiet:!0}),qn(u,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ee.saveAsView()}],s=_i(n,t,i?`${r.length} nodes`:O.label(e),o);try{let l=await O.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let u=o.findIndex(c=>c.key==="loading"),d=l.linkTypes.flatMap(c=>[{label:`Expand ${c.type}`,key:`expand:${c.type}`,hint:`${c.total}${c.out&&c.in?` (${c.out}\u2192 ${c.in}\u2190)`:c.out?"\u2192":"\u2190"}`,run:()=>Ye(r,{hops:1,linkTypes:[c.type]})},{label:`Collapse ${c.type}`,key:`collapse:${c.type}`,run:()=>bi(r,c.type)}]);o.splice(u,1,...d.length?d:[{label:"no links",key:"none",disabled:!0}]),_i(parseFloat(s.style.left),parseFloat(s.style.top),i?`${r.length} nodes`:O.label(e),o)}catch{}}function Ls(e,n,t){let{graph:a,S:r}=O,i=a.getEdgeAttributes(e),[o,s]=a.extremities(e);_i(n,t,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>qn([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ee.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{r.hiddenEdgeTypes.add(i.item.type),O.applyVisibility()}},{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>Ye([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{Y("#details").innerHTML=`<h3>${me(i.item.type)}</h3><p class="muted">${me(e)}<br>${me(o)} \u2192 ${me(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,u])=>`<tr><th>${me(l)}</th><td>${me(typeof u=="object"?JSON.stringify(u):u)}</td></tr>`).join("")}</table>`}}])}function Ps(e,n){let{S:t}=O;_i(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>O.fitCamera(O.graph.filterNodes(a=>!O.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>O.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>Yt("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>Yt("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>Ee.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>Ee.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge,run:()=>ws()},{label:"Relayout",key:"relayout",run:()=>O.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>Y("#help-dialog").showModal()}])}function Yb(){let e=O.S.core.config?.algorithms;Y("#algo").innerHTML=Object.entries(e||{}).map(([t,a])=>`<option value="${t}" data-kind="${a.kind}" data-level="${a.level}">${me(a.title.split(" (")[0])}</option>`).join("")||Y("#algo").innerHTML,Y("#algo").onchange=Th,Th(),Y("#algo-run").onclick=()=>_t(void 0,{ask:!0});for(let t of["size","color","edge"])Y(`#algo-map-${t}`).onclick=async()=>{(!O.S.core.result||O.S.core.result.algo!==Y("#algo").value||O.S.core.result.scopeKind!==Y("#algo-scope").value)&&await _t(),Es(t)};Y("#algo-clear").onclick=ws,Y("#algo-auto").onchange=t=>{O.S.core.auto=t.target.checked},Y("#algo-result").onclick=t=>{let a=t.target.closest("[data-id]");a&&O.graph.hasNode(a.dataset.id)&&(O.select(a.dataset.id),O.focusNode(a.dataset.id))},Y("#enc-legend").onclick=t=>{let a=t.target.closest("[data-cat]");if(!a||!O.S.enc.color)return;let r=Number(a.dataset.cat);qn([...O.S.enc.color.values].filter(([i,o])=>o===r&&O.graph.hasNode(i)).map(([i])=>i),t.shiftKey?"add":"replace")},Y("#paths-find").onclick=()=>vn(),Y("#paths-isolate").onchange=t=>Oa(t.target.checked),Y("#paths-list").onclick=t=>{let a=t.target.closest("[data-i]");a&&Ts(Number(a.dataset.i))};for(let t of document.querySelectorAll("[data-tool]"))t.onclick=()=>Yt(t.dataset.tool);let n={"bulk-expand":()=>Ye([...O.S.selected],{hops:1}),"bulk-expand2":()=>Ye([...O.S.selected],{hops:2}),"bulk-hide":()=>Ee.hide(),"bulk-pin":()=>Ee.pin(),"bulk-isolate":()=>Ee.isolate(),"bulk-paths":()=>vn(),"bulk-analyze":()=>Ee.analyze(),"bulk-view":()=>Ee.saveAsView(),"bulk-query":()=>Ee.query(),"bulk-clear":()=>O.clearSelection(),"bulk-neighbours":()=>Ee.selectNeighbors()};for(let[t,a]of Object.entries(n))Y("#"+t).onclick=a;Y("#help-list").innerHTML=Rh.map(([t,a])=>`<tr><th><kbd>${me(t)}</kbd></th><td>${me(a)}</td></tr>`).join("")}function Zb(){document.addEventListener("keydown",e=>{let{S:n}=O;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(i=>O.graph.hasNode(i)),a=e.key,r=!0;a==="Escape"?n.core.menu?(xi(),e.stopImmediatePropagation()):n.core.tool?(Yt(null),e.stopImmediatePropagation()):r=!1:a==="e"||a==="E"?t.length&&Ye(t,{hops:e.shiftKey?2:1}):a==="c"?t.length&&bi(t):a==="h"||a==="Delete"||a==="Backspace"?Ee.hide(t):a==="H"?Ee.unhideAll():a==="i"?Ee.isolate(t):a==="x"?Ee.clearFilter():a==="p"?t.length&&Ee.pin(t):a==="n"?Ee.selectNeighbors():a==="f"?O.fitCamera(t.length?t:O.graph.filterNodes(i=>!O.renderer().getNodeState(i).isHidden)):a==="l"?Yt("lasso"):a==="b"?Yt("box"):a==="g"?vn():a==="a"?_t(void 0,{ask:!0}):a==="?"?Y("#help-dialog").open?Y("#help-dialog").close():Y("#help-dialog").showModal():r=!1,r&&e.preventDefault()},!0)}var Qb=Ue(is(),1);var O_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Ih(e){let n=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(n.length<3)return n;let t=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),a=[];for(let i of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],i)<=0;)a.pop();a.push(i)}let r=[];for(let i=n.length-1;i>=0;i--){let o=n[i];for(;r.length>=2&&t(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),a.pop(),a.concat(r)}var W_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",Fh={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},Jb=e=>e<300?"low":e<2e3?"medium":"high";function Mh(e,n,t){let a=n<500?400:n<3e3?200:n<2e4?120:60,r=e==="force"||e==="community"||e==="structural",i=r?a*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=i*(r?Fh.layout_force*20*(e==="community"?.4:1):Fh.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(i),estMs:o,level:Jb(o)}}var K=null,fe=e=>document.querySelector(e),Wa=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Ti=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],we=e=>Number(e).toLocaleString();function Oh(e){K=e;let{S:n}=K,t=new URLSearchParams(location.search),a=K.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let r=fe("main"),i=document.createElement("canvas");i.id="scale-layer",r.insertBefore(i,fe("#lasso-layer")),n.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',r.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,r.appendChild(s),ex(),Wh(),new ResizeObserver(()=>Nt()).observe(r),Ei}var Ei={refresh:rt,loadOverview:$a,toggleCluster:Hh,setMode:Bh,setBundle:Ri,bundleNow:Ns,progress:it,confirmCost:ox,onVisibilityChanged:zs,onLayoutDone:Di,onStageClick:Fs,nodeHiddenByCluster:nx,geometry:()=>K.S.scale.geom,markDirty:wi,updateBadge:Kn,draw:Nt,rendererChanged:()=>Wh()};function ex(){let{S:e}=K,n=fe("#cl-mode"),t=fe("#cl-by"),a=fe("#cl-zoom"),r=fe("#cl-meta"),i=fe("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>Bh(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),$a()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),Uh(!0)}),r&&(r.checked=e.scale.metaOn,r.onchange=s=>{e.scale.metaOn=s.target.checked,Nt()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Ri(s.target.checked)),fe("#cl-expand-all")&&(fe("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);rt()}),fe("#cl-collapse-all")&&(fe("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);rt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(Nh,150)};for(let s of["#algo","#algo-scope"])fe(s)?.addEventListener("change",o);setTimeout(Nh,300)}async function Nh(){let e=fe("#algo-cost");if(!(!e||!K.S.core))try{let n=fe("#algo").value,t=K.core.scopePayload(fe("#algo-scope").value),a=await K.api("/api/explore/cost",{op:"algo",algo:n,scope:t});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${we(a.nodes)} nodes / ${we(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function Bh(e){let{S:n}=K;n.scale.mode=e,localStorage.setItem("explore.clusters",e),fe("#cl-mode")&&(fe("#cl-mode").value=e),e!=="off"&&!n.scale.ov?$a():rt()}async function $a(){let{S:e}=K;if(e.scale.mode==="off")return rt();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,it("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),a=await K.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-t,a.reqBy=n,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[r,i]of e.scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(r);e.scale.cIndex=new Map(a.clusters.map((r,i)=>[r.id,i])),e.scale.cById=new Map(a.clusters.map(r=>[r.id,r])),e.scale.version++,e.scale.geomDirty=!0,K.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${we(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(t){K.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,it("overview",!1)}rt()}var tx=()=>{let{S:e}=K;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||K.graph.order>e.scale.autoAbove},yn=e=>(K.S.scale.members.get(e)||[]).filter(n=>K.graph.hasNode(n));function Ua(e){let n=K.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&K.S.core?.scope==="focus"&&yn(e).length):!1:!1}function nx(e){return K.S.scale?.hidden.has(e)||!1}function rt(){let{S:e}=K;e.scale.active=tx(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(Ua(a.id))for(let r of yn(a.id))n.add(r)}let t=n.size!==e.scale.hidden.size||[...n].some(a=>!e.scale.hidden.has(a));e.scale.hidden=n,ax()&&K.renderer()?.refresh(),t?K.applyVisibility():(Kn(),Nt()),e.scale.bundle.dirty=!0,Ms()}function ax(){let{S:e}=K,n=K.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,a=-1/0,r=1/0,i=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),a=Math.max(a,s.x+s.r),r=Math.min(r,s.y-s.r),i=Math.max(i,s.y+s.r);K.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),a=Math.max(a,l.x),r=Math.min(r,l.y),i=Math.max(i,l.y))});let o=[t,a,r,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,a],y:[r,i]}),!0)}function wi(){let e=K.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Ai(){let{S:e,graph:n}=K;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let a of e.scale.ov?.clusters||[]){let r=yn(a.id);if(!r.length){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,l=[],u=Math.max(1,Math.floor(r.length/4e3));for(let g=0;g<r.length;g+=1){let p=n.getNodeAttributes(r[g]);Number.isFinite(p.x)&&(i+=p.x,o+=p.y,s++,g%u===0&&l.push([p.x,p.y]))}if(!s){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let d=i/s,c=o/s,f=0;for(let[g,p]of l)f+=(g-d)**2+(p-c)**2;t.set(a.id,{x:d,y:c,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Ih(l):l,loaded:r.length})}return e.scale.geom=t,t}var zh=null;function Wh(){let e=K.renderer();if(!e||e===zh)return;zh=e,e.on("afterRender",Nt),e.getCamera().on("updated",()=>Uh());let n=fe("#canvas");n.addEventListener("mousemove",t=>{let a=K.S.scale;if(!a?.active){fe("#scale-tip").hidden=!0;return}let r=n.getBoundingClientRect(),i=$h(t.clientX-r.left,t.clientY-r.top),o=fe("#scale-tip");if(!i){o.hidden=!0,n.style.cursor="";return}let s=a.cById.get(i.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-r.left+14}px`,o.style.top=`${t.clientY-r.top+10}px`;let l=Object.entries(s.types).sort((u,d)=>d[1]-u[1]).slice(0,3).map(([u,d])=>`${Wa(u)} ${we(d)}`).join(" \xB7 ");o.innerHTML=`<b>${Wa(s.label)}</b><br>${we(s.count)} nodes \xB7 ${l}<br>${s.top.map(u=>Wa(u.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{fe("#scale-tip").hidden=!0})}function Uh(e=!1){let{S:n}=K;if(!n.scale)return;let t=K.renderer().getCamera().ratio,a=t>n.scale.zoomT;(a!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=a,n.scale.ov&&rt())}function Fs(e){let{S:n}=K;if(!n.scale?.active)return!1;let t=$h(e.x,e.y);return t?(Hh(t.id),!0):!1}function $h(e,n){let t=K.S.scale.drawn;for(let a=t.length-1;a>=0;a--){let r=t[a];if(r.kind==="bubble"&&Math.hypot(e-r.x,n-r.y)<=r.r+3)return r}for(let a=t.length-1;a>=0;a--){let r=t[a];if(r.kind==="hull"&&r.label&&e>=r.label[0]&&e<=r.label[2]&&n>=r.label[1]&&n<=r.label[3])return r}return null}async function Hh(e){let{S:n,graph:t}=K;if(Ua(e)){if(n.scale.uiWrong)return rt();let a=n.scale.cById.get(e),r=Ai().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!yn(e).length||n.core?.scope==="focus"&&yn(e).length<Math.min(a.count,2e3))&&await rx(a);let i=yn(e),o=new Map;for(let s of i){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:r.x,y:r.y}))}rt(),K.animateTo(o,450),wi(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.collapsed.add(e),n.scale.expanded.delete(e),rt(),document.body.dataset.lastToggle=`collapse:${e}`}async function rx(e){let{S:n,graph:t}=K;it("members",null,`Loading ${e.label}\u2026`);try{let a=await K.api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),r=t.order<=5e3?t.nodes():[],i=await K.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...r],exclude:r,hops:0,maxNodes:2e4});for(let u of a.ids)n.scale.membership.set(u,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...a.ids])]),K.addItems([...i.nodes,...i.links]);let o=Ai().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((u,d)=>{if(!t.hasNode(u))return;let c=e.r*.92*Math.sqrt((d+.5)/s);t.mergeNodeAttributes(u,{x:e.x+c*Math.cos(d*l),y:e.y+c*Math.sin(d*l),placed:!0}),n.newNodes.delete(u)}),wi(),K.toast(`${e.label}: loaded ${we(a.ids.length)} of ${we(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){K.toast("Loading cluster failed: "+a.message)}finally{it("members",!1)}}function Nt(){let{S:e}=K,n=e.scale?.canvas,t=K.renderer();if(!n||!t)return;let a=fe("main"),r=window.devicePixelRatio||1,i=a.clientWidth,o=a.clientHeight;(n.width!==Math.round(i*r)||n.height!==Math.round(o*r))&&(n.width=Math.round(i*r),n.height=Math.round(o*r),n.style.width=i+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,u=e.scale.active;if(!l&&!u)return;let d={cameraState:t.getCamera().getState()},c=t.graphToViewport({x:0,y:0},d),f=t.graphToViewport({x:1,y:0},d),g=t.graphToViewport({x:0,y:1},d),p=[f.x-c.x,f.y-c.y,g.x-c.x,g.y-c.y,c.x,c.y],y=Math.hypot(p[0],p[1])||1,v=(S,k)=>[p[0]*S+p[2]*k+p[4],p[1]*S+p[3]*k+p[5]],m=e.style?.colors||{};if(l&&ix(s,p,r,y,m),!u)return;let x=Ai(),b=e.scale.ov,T=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(r,0,0,r,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let S=0;for(let k of b.metaEdges){if(S++>4e3)break;let P=x.get(k.source),D=x.get(k.target);if(!P||!D||!(Ua(k.source)||Ua(k.target)))continue;let[L,R]=v(P.x,P.y),[I,G]=v(D.x,D.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+k.count)),s.beginPath(),s.moveTo(L,R),s.lineTo(I,G),s.stroke()}s.globalAlpha=1}s.setTransform(r,0,0,r,0,0);let _=[],E=Math.max(1,...b.clusters.map(S=>S.count)),A=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));b.clusters.forEach((S,k)=>{let P=x.get(S.id);if(!P)return;let D=Ti[k%Ti.length];if(Ua(S.id)){let[L,R]=v(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(S.count/E))*A:Math.max(4,P.r*y);if(L<-I||R<-I||L>n.width/r+I||R>n.height/r+I)return;let G=T.size&&yn(S.id).some(z=>T.has(z));s.beginPath(),s.arc(L,R,I,0,Math.PI*2),s.fillStyle=D,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=G?4:1.5,s.strokeStyle=G?m.select||"#ffd400":D,s.stroke(),e.scale.drawn.push({id:S.id,kind:"bubble",x:L,y:R,r:I}),_.push({x:L,y:R,rad:I,count:S.count,label:S.label,i:k,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,G],z)=>{let[M,N]=v(I,G);z?s.lineTo(M,N):s.moveTo(M,N)}),s.closePath(),s.fillStyle=D,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=D,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let L=1/0,R=0;for(let[I,G]of P.hull){let[z,M]=v(I,G);M<L&&(L=M,R=z)}_.push({x:R,y:L-8,rad:0,count:S.count,label:S.label,i:k,kind:"hull",id:S.id})}}),s.textAlign="center",s.textBaseline="middle";let w=[];_.sort((S,k)=>k.count-S.count);for(let S of _){let k=we(S.count),P=S.label.length>28?S.label.slice(0,27)+"\u2026":S.label;if(S.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+S.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(k,S.x,S.y),S.rad<16)continue;s.font="12px system-ui, sans-serif";let D=s.measureText(P).width,L=[S.x-D/2-3,S.y+S.rad+3,S.x+D/2+3,S.y+S.rad+19];if(w.some(R=>!(L[2]<R[0]||L[0]>R[2]||L[3]<R[1]||L[1]>R[3])))continue;w.push(L),s.fillStyle=m.text||"#e6e8ee",s.fillText(P,S.x,S.y+S.rad+11)}else{s.font="12px system-ui, sans-serif";let D=`${P} (${k})`,L=s.measureText(D).width,R=[S.x-L/2-4,S.y-9,S.x+L/2+4,S.y+9];if(w.some(I=>!(R[2]<I[0]||R[0]>I[2]||R[3]<I[1]||R[1]>I[3])))continue;w.push(R),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(R[0],R[1],R[2]-R[0],R[3]-R[1]),s.globalAlpha=1,s.fillStyle=Ti[S.i%Ti.length],s.fillText(D,S.x,S.y),e.scale.drawn.push({id:S.id,kind:"hull",label:R})}}}function ix(e,n,t,a,r){let i=K.S.scale.bundle;i.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(i.meta?1.6:1)/a,e.strokeStyle=r.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=.95,e.strokeStyle=r.hover||"#ffd400",e.lineWidth=2/a,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var Is=null,Gh=null;function Ri(e){let{S:n}=K;if(n.scale.bundle.on=!!e,fe("#bundle-on")&&(fe("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,K.applyVisibility(),Nt();return}n.scale.bundle.dirty=!0,Ns()}function Ms(){let e=K.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Gh),Gh=setTimeout(Ns,350))}function Ns(){let{S:e,graph:n}=K,t=e.scale.bundle;if(!t.on)return;let a=K.renderer();t.dirty=!1;let r=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let c=Ai();for(let f of e.scale.ov.metaEdges){let g=c.get(f.source),p=c.get(f.target);if(g&&p&&r.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),r.length>=3e3)break}}else for(let c of t.eligible){if(!n.hasEdge(c))continue;let[f,g]=n.extremities(c);if(f===g)continue;let p=n.getNodeAttributes(f),y=n.getNodeAttributes(g);a.getNodeState(f).isHidden||a.getNodeState(g).isHidden||r.push({id:c,x1:p.x,y1:p.y,x2:y.x,y2:y.y})}let o=5e3,s=r.length,l=r.slice(0,o);Is||=new Worker("/explore/bundle.worker.js",{type:"module"});let u=++t.runId;t.running=!0,t.meta=i,it("bundle",0,`Bundling ${we(l.length)} ${i?"cluster links":"links"}\u2026`);let d=performance.now();Is.onmessage=({data:c})=>{if(c.runId!==t.runId)return;if(c.type==="progress")return it("bundle",c.progress,`Bundling ${we(l.length)} ${i?"cluster links":"links"}\u2026`);if(t.running=!1,it("bundle",!1),c.type==="error"){K.toast("Bundling failed: "+c.message);return}let f=new Map;for(let g=0;g<c.ids.length;g++)f.set(c.ids[g],c.points.subarray(c.offsets[g],c.offsets[g+1]));t.paths=f,t.stats={...c.stats,total:s,clientMs:performance.now()-d,meta:i},jh(r.slice(o)),K.setStatus("bundle",`${we(c.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(c.stats.ms)} ms${s>o?` (${we(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(c.stats.edges),i?Nt():K.applyVisibility()},Is.postMessage({type:"run",runId:u,edges:l,options:{wrong:e.scale.uiWrong}})}function jh(e=[]){let n=K.S.scale.bundle,t=new Path2D,a=new Path2D,r=K.S.hlSets?.edges,i=!1;for(let[o,s]of n.paths){let l=r?.has(o)?(i=!0,a):t;l.moveTo(s[0],s[1]);for(let u=2;u<s.length;u+=2)l.lineTo(s[u],s[u+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=i?a:null}function zs(e){let{S:n}=K;if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==t.key&&(t.key=a,t.dirty=!0),t.eligible=e,Ms(),t.paths&&!t.meta&&jh()}return Kn(),Nt(),t.on&&!!t.paths&&!t.meta}function Di(){wi(),Ms(),Nt()}async function Kn(){let{S:e,graph:n}=K,t=fe("#perf-badge");if(!t||!K.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,K.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},Kn()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,r=n.order,i=n.size,o=a?.nodes?Math.min(100,100*r/a.nodes):100,s=e.scale.visCount??r;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${we(r)}</b> / ${a?we(a.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${we(i)}</b> / ${a?we(a.links):"?"}${e.scale.active?` \xB7 overview ${we(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${we(s)}`,Object.assign(t.dataset,{loadedNodes:r,loadedLinks:i,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function it(e,n,t){let{S:a}=K,r=fe("#load-progress");if(!a.scale||!r)return;n===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:n,label:t??a.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];r.hidden=!i,document.body.dataset.loading=i?[...a.scale.progress.keys()].join(","):"",i&&(r.classList.toggle("indet",i.frac==null),r.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,r.querySelector("span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function ox(e,n){let{S:t}=K,a;try{a=await K.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||t.scale.skipConfirm)return!0;let i=fe("#cost-dialog");if(!i)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return fe("#cost-text").innerHTML=a.op==="neighborhood"?`${Wa(n)} would load about <b>${we(a.estNodes)}</b> nodes and <b>${we(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${Wa(n)} on <b>${we(a.nodes)}</b> nodes / <b>${we(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,fe("#cost-basis").textContent=a.basis?`Estimate from ${a.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function Vh(e,n,t){return Mh(e,n,t)}function qh(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(a);case"neq":return String(t)!==String(a);case"gt":return t!=null&&Number(t)>Number(a);case"gte":return t!=null&&Number(t)>=Number(a);case"lt":return t!=null&&Number(t)<Number(a);case"lte":return t!=null&&Number(t)<=Number(a);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(a).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(t))}return!0}var F=e=>document.querySelector(e),ve=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},pe=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||pe.get("theme")||"dark",styleConfig:null,style:null,layout:{...ds,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(pe.get("mode"))?pe.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:pe.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null},er:{enabled:!1,view:pe.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},W=new de({type:"directed",multi:!0,allowSelfLoops:!0}),ea=new li(W,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function of(){let e=pe.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=n?JSON.parse(n):await ve(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",bn(h.styleConfig,!1)}function bn(e,n=!0){h.style=Sd(e,{theme:h.theme}),h.style.symbols&&Ja.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),j&&!!h.style.symbols!==lf&&(j.kill(),j=null,Ys(),h.fieldLevel=0,De(),ft()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),F("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",F("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[a,r]of Object.entries(t))document.documentElement.style.setProperty(`--${a}`,r);Zt(),j?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var sf=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function Ze(e){if(!W.hasNode(e))return;let n=W.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),a=h.pinned.has(e),r=h.pm.enabled?h.pm.metrics[e]:null,i=r?.alert&&h.pm.alerts,o=r&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+r.degree)):t.size,s=[...t.badges||[],...i?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?Ja.get(t.symbol):null,u=sf(za(n),t.labelMaxLength||28);W.mergeNodeAttributes(e,{size:l?o*1.45:o,color:t.color,shape:l?"square":t.renderShape,image:l?l.image:null,imageDim:l?l.imageDim:null,symbol:!!l,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:(h.style.symbols?pd(n,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),labelSize:t.fontSize||14,borderColor:a?h.style.colors.hover:i?r.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:t.opacity,labelShow:t.labelVisible,streamDegree:r?r.degree:null,streamAlert:i?r.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color)&&As(e)}function lx(){let e=h.layout.routing||"auto",n=e==="orthogonal"||e==="auto"&&h.layout.kind==="hierarchy",t=e==="rounded";if(!n&&!t)return null;let a=h.layout.orientation!=="left"&&h.layout.orientation!=="right";return(t?"stepCurved":"step")+(a?"Down":"Side")}function ux(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return sf(Number.isFinite(a)&&a>1?`${t} \xD7${a}`:t,22)}function Qa(e){if(!W.hasEdge(e))return;let n=W.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n);W.mergeEdgeAttributes(e,{size:t.width,color:t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:ux(n,t),path:lx(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Rs(e)}function Zt(){h.style&&(W.forEachNode(Ze),W.forEachEdge(Qa),j?.refresh(),zi(),h.map.dirty=!0)}function Ni(e,n){let t=e.name,a=n[0].toUpperCase()+n.slice(1),r=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${n}_`]],i=o=>r.reduce((s,[l,u])=>s.split(l).join(u),o||"");return{...e,name:n,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var cx=Ni(Yr({orientation:"vertical"}),"stepDown"),dx=Ni(Yr({orientation:"horizontal"}),"stepSide"),hx=Ni(Bo({orientation:"vertical"}),"stepCurvedDown"),fx=Ni(Bo({orientation:"horizontal"}),"stepCurvedSide"),j=null,lf=!1,Xh="rgba(0,0,0,0)",Gs=null,Os=new Set,Ja=new si({onReady:e=>{Os.add(e),!Gs&&(Gs=requestAnimationFrame(()=>{Gs=null;let n=new Set(Os);Os.clear(),W.forEachNode((t,a)=>{a.symKey&&n.has(a.symKey)&&Ze(t)}),j?.refresh(),zi(),h.presenting&&al(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),uf=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function Ys(){let e=()=>h.style.colors,n=lf=!!h.style?.symbols,t=(r,i,o)=>i.isPath?e().hover:o.hasHighlighted&&!i.isHighlighted?e().dim:r.color;j=new Mc(W,F("#canvas"),{primitives:{nodes:{shapes:[Gt(),Oc({cornerRadius:.15}),Wc(),Bc()],layers:[Kc({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[id({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[fa(),ga(),$c(),Yr(),cx,dx,hx,fx],extremities:[Hc()],layers:[Uc({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(r,i)=>(r.size||6)*h.sizeScale*(i.isHovered?1.35:i.isSelected?1.2:1),color:(r,i,o)=>r.symbol?Xh:o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:r.color,borderColor:(r,i,o)=>i.isSelected?e().select:r.symbol?Xh:o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:r.borderColor||r.color,...n?{image:(r,i,o)=>r.symbol?o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?r.imageDim:r.image:null}:{},label:{attribute:"label"},labelSize:r=>h.presenting?20:r.labelSize||14,labelColor:(r,i,o)=>o.hasHighlighted&&!i.isHighlighted?e().muted:e().text,labelVisibility:(r,i,o)=>i.isHidden?"hidden":i.isHovered||i.isSelected||o.hasHighlighted&&i.isHighlighted?"visible":r.labelShow==="never"?"hidden":r.labelShow==="always"?"visible":"auto",visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,i)=>i.isHovered||i.isSelected||i.isHighlighted?"topNodes":"nodes",backdropVisibility:(r,i)=>i.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(r,i)=>(r.size||1)*(i.isHighlighted||i.isPath?2:1),color:t,gapColor:(r,i,o)=>r.dashed&&!i.isPath?"rgba(0,0,0,0)":t(r,i,o),head:{attribute:"head",defaultValue:"none"},tail:{attribute:"tail",defaultValue:"none"},parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:{attribute:"labelSize",defaultValue:11},labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(r,i)=>i.isHighlighted||i.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:W.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!0,edgeLabelAnchors:W.size<=400?"allNodes":"nodeLabels",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:r=>Math.sqrt(r),itemSizesReference:"screen",autoRescale:!0}}),n&&j.getCamera().on("updated",r=>{let i=gd(h.style.symbols,r.ratio);i!==(h.fieldLevel||0)&&(h.fieldLevel=i,W.forEachNode(Ze))});{let r=null;j.getCamera().on("updated",()=>{W.size<=5e3||W.size>5e4||(j.getSetting("enableEdgeEvents")&&j.setSetting("enableEdgeEvents",!1),clearTimeout(r),r=setTimeout(()=>j.setSetting("enableEdgeEvents",!0),250))})}j.on("enterNode",({node:r})=>{h.hovered=r}),j.on("leaveNode",()=>{h.hovered=null}),j.on("clickNode",({node:r,event:i})=>Zn(r,i?.original?.shiftKey||i?.original?.metaKey||i?.original?.ctrlKey)),j.on("doubleClickNode",({node:r,event:i})=>{i?.preventSigmaDefault?.(),Pi([r])}),j.on("clickStage",({event:r})=>{h.scale&&Fs(r)||Qn()});let a=r=>{r?.original?.preventDefault?.(),r?.preventSigmaDefault?.();let i=F("main").getBoundingClientRect();return[r.original.clientX-i.left,r.original.clientY-i.top]};j.on("rightClickNode",({node:r,event:i})=>{let[o,s]=a(i);Cs(r,o,s)}),j.on("rightClickEdge",({edge:r,event:i})=>{let[o,s]=a(i);Ls(r,o,s)}),j.on("rightClickStage",({event:r})=>{let[i,o]=a(r);Ps(i,o)}),j.on("nodeDragStart",({node:r})=>{bx(r)}),j.on("nodeDragEnd",({allDraggedNodes:r})=>{if(F("#pin-on-drag").checked)for(let i of r)Va(i,!0);h.scale&&Di()}),h.scale&&Ei.rendererChanged()}function ft(){j.setNodesState(W.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),j.setEdgesState(W.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)W.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)W.hasEdge(a)&&(n.add(a),j.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!W.hasNode(a))continue;let r=ts(W,a);r.nodes.forEach(i=>e.add(i)),r.links.forEach(i=>n.add(i))}e.size&&j.setNodesState([...e],{isHighlighted:!0}),n.size&&j.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(a=>W.hasNode(a));t.length&&j.setNodesState(t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,Tx(),h.core&&Xn()}function Zn(e,n=!1){n||h.selected.clear(),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,ft()}function Qn(){h.selected.clear(),h.pathIds=null,ft()}function cf(){if(W.order>2e4)return le("Select all is capped at 20,000 visible nodes");h.selected=new Set(W.filterNodes(e=>!j.getNodeState(e).isHidden)),ft()}function Zs(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function gx(e){let n=W.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>px(t,n))||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=Zs(n);if(t!=null&&t>h.timeCut)return!0}return!1}var px=qh;function mx(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let n=new Set(e.ids.filter(a=>W.hasNode(a))),t=[...n];for(let a=0;a<(e.depth??1);a++){let r=[];for(let i of t)W.forEachEdge(i,(o,s,l,u)=>{let d=s.item.type;if(h.hiddenEdgeTypes.has(d)||e.linkTypes&&!e.linkTypes.includes(d))return;let c=l===i?u:l;n.has(c)||(n.add(c),r.push(c))});t=r}h.nbSet=n}function De(){mx();let e=[],n=[];W.forEachNode(r=>(gx(r)?e:n).push(r)),e.length&&j.setNodesState(e,{isHidden:!0}),n.length&&j.setNodesState(n,{isHidden:!1});let t=[],a=[];if(W.forEachEdge((r,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(Zs(l)??0)>h.timeCut||j.getNodeState(o).isHidden||j.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(r)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:a).push(r)}),t.length&&j.setEdgesState(t,{isHidden:!0}),a.length&&j.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let r=new Map;for(let o of a){let[s,l]=W.extremities(o);r.set(s,1),r.set(l,1)}let i=W.filterNodes(o=>!j.getNodeState(o).isHidden&&!r.has(o)&&!h.selected.has(o));i.length&&j.setNodesState(i,{isHidden:!0})}for(let r of h.selected)j.getNodeState(r)?.isHidden&&!h.scale?.hidden.has(r)&&h.selected.delete(r);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),zs(a)&&j.setEdgesState(a,{isHidden:!0})),zi(),Js(),h.map.dirty=!0,h.core&&(Ds(),Ga())}function df(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),De()}var Bs=null;function zi(){Bs||(Bs=requestAnimationFrame(()=>{Bs=null;let e=new Map,n=new Set;W.forEachNode((a,r)=>{n.add(r.type),(!j?.getNodeState(a).isHidden||h.hiddenTypes.has(r.type))&&e.set(r.type,(e.get(r.type)||0)+(j?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)n.has(a)&&e.set(a,e.get(a)||0);let t=h.style.legend(new Map([...e].map(([a,r])=>[a,h.hiddenTypes.has(a)?1:r])));F("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",F("#legend").innerHTML=t.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${ne(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${ne(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var ne=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),hf=new Worker("/explore/layout.worker.js",{type:"module"}),js=0,Yn=null,vx=0,ff=[];hf.onmessage=({data:e})=>{if(e.type==="error")return le("Layout error: "+e.message);if(e.runId!==js||!Yn)return;if(!e.done&&Yn.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;Yn.forEach((t,a)=>{let r=e.positions[2*a],i=e.positions[2*a+1];Number.isFinite(r)&&Number.isFinite(i)&&W.hasNode(t)&&!h.pinned.has(t)&&n.set(t,{x:r,y:i})}),pf(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),Jn("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(it("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:Yn.length},setTimeout(()=>Di(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done&&(h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,Yn=null,ff.splice(0).forEach(a=>a()))};function Oe({full:e=!1}={}){if(!Na(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=W.filterNodes(c=>!j.getNodeState(c).isHidden);if(!n.length)return;let t=new Set(n),a=!e&&h.layout.incremental,r=a?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||r==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=r==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(c=>{let f=W.getNodeAttributes(c),g=f.item,p={id:c,type:f.type,...i?{properties:g.properties}:{}};if(r==="timeline"){let y=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,v=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(v)&&(p.time=v)}else if(r==="geo"){let y=gs(g);y&&(p.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(c);y!=null&&(p.group=y)}return p});if(!a&&n.length>5e3){let c=Vh(r,n.length,0);Jn("layout",`${r} on ${n.length.toLocaleString()} nodes, est. ${c.estMs<1e3?Math.round(c.estMs)+" ms":(c.estMs/1e3).toFixed(1)+" s"}`)}let l=[];W.forEachEdge((c,f,g,p)=>{t.has(g)&&t.has(p)&&l.push([g,p])});let u={};for(let c of n){let f=W.getNodeAttributes(c);Number.isFinite(f.x)&&f.placed!==!1&&(u[c]=[f.x,f.y])}let d=a?"force":h.layout.kind;Yn=n,js++,vx=performance.now(),hf.postMessage({type:"run",runId:js,nodes:s,links:l,options:{...h.layout,kind:d,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?u:Object.fromEntries([...h.pinned].filter(c=>u[c]).map(c=>[c,u[c]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var Ws=null;function gf(){if(!Na(h.map.mode).run){h.metrics.layoutDeferred=!0;return}Ws||(Ws=setTimeout(()=>{Ws=null,Oe({full:!1})},120))}var Et=null;function pf(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[a,r]of e)W.hasNode(a)&&W.mergeNodeAttributes(a,{x:r.x,y:r.y,placed:!0});return}let t=new Map;for(let a of e.keys()){let r=W.getNodeAttributes(a);t.set(a,{x:Number.isFinite(r.x)?r.x:e.get(a).x,y:Number.isFinite(r.y)?r.y:e.get(a).y})}Et={from:t,target:e,t0:performance.now(),d:n}}function yx(e){if(!Et)return;let n=Math.min(1,(e-Et.t0)/Et.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[a,r]of Et.target){if(!W.hasNode(a)||h.pinned.has(a))continue;let i=Et.from.get(a);W.mergeNodeAttributes(a,{x:i.x+(r.x-i.x)*t,y:i.y+(r.y-i.y)*t,placed:!0})}n>=1&&(Et=null),h.scale?.active&&(h.scale.geomDirty=!0)}function bx(e){Et&&Et.target.delete(e)}function mf(e){let n=[],t=[];W.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(n.push(p.x),t.push(p.y))});let a=n.length;n.sort((g,p)=>g-p),t.sort((g,p)=>g-p);let r=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],i=r(n,.02),o=r(n,.98),s=r(t,.02),l=r(t,.98),u=a?(i+o)/2:0,d=a?(s+l)/2:0,c=a?Math.hypot(o-i,l-s)/2:50,f=a?Math.max(1,c/Math.sqrt(a+1)):10;for(let g of e){if(!W.hasNode(g))continue;let p=0,y=0,v=0;W.forEachNeighbor(g,(x,b)=>{Number.isFinite(b.x)&&b.placed!==!1&&(p+=b.x,y+=b.y,v++)});let m=Math.random()*Math.PI*2;v?W.mergeNodeAttributes(g,{x:p/v+Math.cos(m)*f,y:y/v+Math.sin(m)*f,placed:!0}):W.mergeNodeAttributes(g,{x:u+Math.cos(m)*(c+f*3),y:d+Math.sin(m)*(c+f*3),placed:!0})}}function Va(e,n){n?h.pinned.add(e):h.pinned.delete(e),Ze(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>W.hasNode(t)).map(t=>[t,[W.getNodeAttribute(t,"x"),W.getNodeAttribute(t,"y")]]))))}var Ha=null;async function xx({focus:e=h.core?.scope==="focus"}={}){h.scale&&it("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:a}=await ve("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&it("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,vf(a),Ha?.close(),Ha=new EventSource(`/api/explore/session/${t}/events`),Ha.addEventListener("delta",r=>h.queue.push(JSON.parse(r.data))),Ha.onopen=()=>Jn("live","live"),Ha.onerror=()=>Jn("live","reconnecting\u2026")}function vf(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,u])=>[l,{x:u[0],y:u[1]}])),a=e.items.length>2e3&&j,r=h.metrics.phases={t0:performance.now()};a&&(j.kill(),j=null),ea.loadSnapshot(e,t),r.store=performance.now()-r.t0,h.sizeScale=uf(W.order),a&&Ys(),r.renderer=performance.now()-r.t0;for(let l of Object.keys(n))W.hasNode(l)&&h.pinned.add(l);let i=W.filterNodes((l,u)=>!u.placed);h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,u)=>W.mergeNodeAttributes(l,{x:u%o*10,y:Math.floor(u/o)*10,placed:!1})),h.dirtyStyle.clear(),Zt(),r.style=performance.now()-r.t0,De(),r.visibility=performance.now()-r.t0,Na(h.map.mode,{view:pe.get("view"),present:pe.get("present")==="1"}).run?Oe({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),r.layoutPosted=performance.now()-r.t0,_f()}async function _x(){let e=await ve(`/api/explore/session/${h.sessionId}/resync`,{});vf(e),le("Resynced after a delta gap")}function Sx(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let r of e){if(ea.applyDelta(r).resync){h.queue.length=0,_x();return}h.lag=r.lag||h.lag}let t=[...h.newNodes].filter(r=>W.hasNode(r)&&!W.getNodeAttribute(r,"placed"));mf(t);for(let r of h.dirtyStyle)W.hasNode(r)?Ze(r):W.hasEdge(r)&&Qa(r);for(let r of t)Ze(r);h.dirtyStyle.clear(),h.er.enabled&&Px(e),t.length?(De(),gf()):Js(),h.selected.size&&ft();let a=performance.now()-n;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),_f()}function Qs(e){let n=e.trim().toLowerCase();if(!n)return[];let t=W.filterNodes((a,r)=>!j.getNodeState(a).isHidden&&[a,za(r.item),...Object.values(r.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(n)));return h.selected=new Set(t),h.pathIds=null,ft(),t.length&&Li(t[0]),F("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "graph"',t}function Li(e){let n=j.getNodeDisplayData(e);n&&j.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(j.getCamera().ratio,.35)},{duration:500})}async function Vs(e){let n=await ve(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});qa(n.items),F("#search-info").textContent=`${n.items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>Qs(e),50)}function qa(e){ea.addItems(e);let n=[...h.newNodes].filter(t=>W.hasNode(t)&&!W.getNodeAttribute(t,"placed"));mf(n),n.forEach(Ze),W.forEachEdge((t,a)=>{a.size==null&&Qa(t)}),De(),n.length&&gf()}var ja=null;async function Pi(e,n=0){if(!n)return Ye(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);De();try{let t=await ve(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(F("#expand-limit").value)||50,cursor:n});qa(t.items),ja=t.truncated?{ids:e,cursor:t.nextCursor}:null,F("#more").hidden=!ja,le(`Expanded: ${t.items.filter(a=>a.kind==="node").length-e.length} neighbours${t.truncated?" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(a=>a.message).join("; "):""}`)}catch(t){le("Expand failed: "+t.message)}}function yf(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;W.forEachNeighbor(n,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let r=!0;W.forEachNeighbor(a,i=>{i!==n&&!j.getNodeState(i).isHidden&&!t.has(i)&&(r=!1)}),r&&t.add(a)}),h.collapsed.set(n,t)}De()}async function bf(){if(h.core)return vn();let e=[...h.selected];if(e.length!==2)return le("Select exactly two nodes (shift-click) for a path");let n=await ve(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:F("#path-directed").checked});if(!n.found){h.pathIds=null,le(n.message||"No path");return}qa(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),ft(),le(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var Ci=null,xf=null;function _f(){let e=1/0,n=-1/0;for(let t of ea.items.values()){let a=Zs(t);a!=null&&(a<e&&(e=a),a>n&&(n=a))}e!==1/0&&(Ci=e,xf=n,h.live&&(F("#time").value=1e3,F("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,De())))}function qs(){let e=Number(F("#time").value);h.live=e>=1e3,F("#live").checked=h.live,h.timeCut=h.live||Ci==null?null:Ci+(xf-Ci)*(e/1e3),F("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),De()}function Tx(){queueMicrotask(Mf);let e=[...h.selected][0];if(!e||!W.hasNode(e)){F("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let n=W.getNodeAttribute(e,"item");F("#details").innerHTML=`<h3>${ne(za(n))}</h3><p class="muted">${ne(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${Object.entries(n.properties).map(([t,a])=>`<tr><th>${ne(t)}</th><td>${ne(typeof a=="object"?JSON.stringify(a):a)}</td></tr>`).join("")}</table>
    <p class="muted small">id ${ne(e)}<br>sources: ${n.sources.map(t=>ne(t.sourceId)).join(", ")}<br>degree ${W.degree(e)}</p>${h.core?ks(e):""}`}var Kh={};function Jn(e,n){Kh[e]=n,F("#status").textContent=Object.entries(Kh).map(([t,a])=>`${t}: ${a}`).join("  \xB7  ")}function Js(){let e=W.filterNodes(t=>!j.getNodeState(t).isHidden).length;F("#counts").textContent=`${e.toLocaleString()} / ${W.order.toLocaleString()} nodes \xB7 ${W.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);F("#banner").hidden=!n,n&&(F("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var Yh;function le(e){let n=F("#toast");n.textContent=e,n.hidden=!1,clearTimeout(Yh),Yh=setTimeout(()=>n.hidden=!0,3500)}var Zh=performance.now(),Us=0,$s=0,Qh=performance.now(),Jh=0;function Sf(e){let n=e-Zh;if(Zh=e,h.metrics.frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,Jh=e+2e3):e>Jh&&(h.metrics.degraded=!1),Us+=n,$s++,e-Qh>500){h.metrics.fps=Math.round(1e3/(Us/$s)),Us=0,$s=0,Qh=e;let t=Object.entries(h.lag).map(([a,r])=>`${a} ${r.status}${r.lagMs>1500?` ${Math.round(r.lagMs/1e3)}s`:""}`).join(", ");F("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}Sx(),yx(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?_n():h.map.hlDirty&&Nf()),requestAnimationFrame(Sf)}function Tf(e){h.map.view&&(h.map.view.colors=Fi[e]||Fi.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,wt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),bn(h.styleConfig,!1),F("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Ex(){F("#layout-kind").innerHTML=oh.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),F("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,St(),Oe({full:!0})},F("#relayout").onclick=()=>Oe({full:!0});for(let e of["incremental","animate"])F("#"+e).checked=!!h.layout[e],F("#"+e).onchange=n=>{h.layout[e]=n.target.checked,St()};F("#layout-seed").value=h.layout.seed??1234,F("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,St(),Oe({full:!0})},F("#layout-time").value=h.layout.timeProperty||"",F("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,St(),h.layout.kind==="timeline"&&Oe({full:!0})},F("#layout-group").value=h.layout.groupBy||"",F("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,St(),h.layout.kind==="community"&&Oe({full:!0})},F("#spacing").value=h.layout.spacing,F("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),St()},F("#orientation").value=h.layout.orientation,F("#orientation").onchange=e=>{h.layout.orientation=e.target.value,St(),Zt(),h.layout.kind==="hierarchy"&&Oe({full:!0})},F("#edge-routing").value=h.layout.routing||"auto",F("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,St(),Zt()},F("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],St(),le(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Oe({full:!0})},F("#theme").onclick=()=>Tf(h.theme==="dark"?"light":"dark"),F("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Vs:Qs)(e.target.value),e.key==="Escape"&&(e.target.value="",Qn())},F("#search-graph").onclick=()=>Vs(F("#search").value),F("#pin").onclick=()=>{for(let e of h.selected)Va(e,!0);le(`Pinned ${h.selected.size}`)},F("#unpin").onclick=()=>{for(let e of h.selected)Va(e,!1)},F("#expand").onclick=()=>h.selected.size&&Pi([...h.selected]),F("#more").onclick=()=>ja&&Pi(ja.ids,ja.cursor),F("#collapse").onclick=()=>h.selected.size&&yf([...h.selected]),F("#path").onclick=bf,F("#undo").onclick=ef,F("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),df(n.dataset.type))},F("#time").oninput=qs,F("#live").onchange=e=>{h.live=e.target.checked,h.live&&(F("#time").value=1e3,qs()),ht()},F("#style-edit").onclick=()=>{F("#style-dialog").showModal(),F("#style-json").value=JSON.stringify(h.styleConfig,null,2)},F("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(F("#style-json").value)}catch(t){F("#style-warnings").textContent="Not valid JSON: "+t.message;return}bn(n)},F("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await of(),F("#style-json").value=JSON.stringify(h.styleConfig,null,2)},F("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-config.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&Qn(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),cf()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),ef()),e.key==="/"&&(e.preventDefault(),F("#search").focus()))})}function St(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function ef(){let e=h.undo.pop();if(!e)return le("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Af(),St(),Zt(),Oe({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,De()),e.kind==="collapse"&&(h.collapsed=e.collapsed,De()),e.kind==="hidden"&&(h.manualHidden=e.hidden,De()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,De())}function Gi({positions:e=!1}={}){let n=j.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(W.filterNodes((a,r)=>Number.isFinite(r.x)).map(a=>[a,[+W.getNodeAttribute(a,"x").toFixed(3),+W.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,r])=>[a,{algo:r.request.algo,params:r.request.params,scope:r.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(F("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:mh(Wi(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function wx(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);ff.push(()=>{clearTimeout(t),n()})})}var Ef=e=>new Promise(n=>setTimeout(n,e));function el(e,n=!0){j.refresh();let t=e.map(l=>j.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?j.getCamera().reset({duration:400}):j.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,r=-1/0,i=1/0,o=-1/0;for(let l of t)a=Math.min(a,l.x),r=Math.max(r,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(a+r)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.2,Math.max(r-a,o-i)*1.25)),angle:0};return n?j.getCamera().animate(s,{duration:450}):j.getCamera().setState(s)}async function wf(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,F("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await ve(e.style.url);bn(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(bn(e.style.inline,!1),h.styleUrl=null):t&&bn(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,F("#pm-size").checked=h.pm.size,F("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&W.forEachNode(Ze));for(let i of[...h.pinned])W.hasNode(i)&&(h.pinned.delete(i),Ze(i));for(let i of e.pinned||[])W.hasNode(i)&&(h.pinned.add(i),Ze(i));e.time&&(F("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),qs()),e.layout&&(h.layout={...ds,...e.layout},Af()),h.selected=new Set((e.selection||[]).filter(i=>W.hasNode(i))),De(),ft(),await Fx(e.map,{animate:n});let r=e.positions&&Object.keys(e.positions).length?e.positions:null;if(r){for(let[i,o]of Object.entries(r))W.hasNode(i)&&W.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Et=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=wx();Oe({full:!0}),await i,h.layout.animate&&await Ef((h.layout.durationMs||400)+60)}j.refresh(),e.camera?n?await j.getCamera().animate(e.camera,{duration:450}):j.getCamera().setState(e.camera):await el(e.fit==="selection"&&h.selected.size?[...h.selected]:W.filterNodes(i=>!j.getNodeState(i).isHidden),n),Zt(),zi(),Js(),h.core&&await Ax(e.analysis)}async function Ax(e){let n=h.enc.size||h.enc.color||h.enc.edge;h.enc={size:null,color:null,edge:null};let t=new Map;for(let[a,r]of Object.entries(e||{})){if(!r?.algo)continue;let i=JSON.stringify([r.algo,r.params||{},r.scope||"all"]);t.has(i)||t.set(i,{x:r,chs:[]}),t.get(i).chs.push(a)}for(let{x:a,chs:r}of t.values())await _t(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:r});n&&!t.size&&(Zt(),Ba())}function Af(){F("#layout-kind").value=h.layout.kind,F("#spacing").value=h.layout.spacing,F("#orientation").value=h.layout.orientation,F("#edge-routing").value=h.layout.routing||"auto",F("#incremental").checked=!!h.layout.incremental,F("#animate").checked=!!h.layout.animate,F("#layout-seed").value=h.layout.seed??1234,F("#layout-time").value=h.layout.timeProperty||"",F("#layout-group").value=h.layout.groupBy||""}var Xa={list:[],presentations:[]};async function Qt(){let e=await ve("/api/explore/views");Xa.list=e.views,Xa.presentations=e.presentations;let n=F("#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(a=>`<option value="${ne(a.id)}" ${a.id===t?"selected":""} title="${ne(a.description||"")}">${ne(a.name)}</option>`).join(""),F("#views-empty").hidden=e.views.length>0,e}async function Ka(e,{animate:n=!0,updateUrl:t=!0}={}){let a=await ve(`/api/explore/views/${encodeURIComponent(e)}`);if(await wf(a.state,{animate:n}),h.currentView=a,t&&!h.presenting){let r=new URL(location.href);r.searchParams.set("view",a.id),history.replaceState(null,"",r)}return F("#view-list").value=a.id,F("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function Rf(e,{description:n="",positions:t=F("#view-positions").checked,id:a}={}){let r=await ve("/api/explore/views",{id:a,name:e,description:n,state:Gi({positions:t})});return h.currentView=r.view,await Qt(),F("#view-current").textContent=r.view.name,le(`Saved view "${r.view.name}"`),r.view}async function Df(e=h.currentView?.id){if(!e)return le("Load or save a view first");let n=await tl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Gi({positions:F("#view-positions").checked})});return h.currentView=n.view,le(`Updated "${n.view.name}"`),n.view}async function kf(e,n){let t=await tl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await Qt(),h.currentView?.id===e&&(h.currentView=t.view,F("#view-current").textContent=n),t.view}async function Cf(e){await tl("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,F("#view-current").textContent=""),await Qt()}var Lf=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function tl(e,n,t){let a=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||a.statusText);return r}function Rx(){let e=()=>F("#view-list").value||null;F("#view-list").ondblclick=()=>e()&&Ka(e()).catch(n=>le(n.message)),F("#view-load").onclick=()=>e()?Ka(e()).catch(n=>le(n.message)):le("Pick a view"),F("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await Rf(n).catch(t=>le(t.message))},F("#view-update").onclick=()=>Df().catch(n=>le(n.message)),F("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",Xa.list.find(a=>a.id===n)?.name||"");t&&await kf(n,t).catch(a=>le(a.message))},F("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${Xa.list.find(t=>t.id===n)?.name}"?`)&&await Cf(n).catch(t=>le(t.message))},F("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return le("Pick a view");let t=Lf(n);try{await navigator.clipboard.writeText(t),le("Link copied: "+t)}catch{prompt("Link to this view",t)}},F("#view-export").onclick=async()=>{let n=await ve("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},F("#view-import").onclick=()=>F("#view-import-file").click(),F("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let a=await ve("/api/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await Qt(),le(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){le("Import failed: "+a.message)}n.target.value=""}},F("#present").onclick=()=>h.presenting?Xs():nl(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,a=!0;t==="ArrowRight"||t==="PageDown"||t===" "?Ks(1):t==="ArrowLeft"||t==="PageUp"?Ks(-1):t==="Home"?Ya(0):t==="End"?Ya((h.present?.viewIds.length||1)-1):t==="Escape"?Xs():a=!1,a&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function nl(e=pe.get("deck")){let n=await Qt(),t=e&&n.presentations.find(r=>r.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(r=>r.id)};h.presenting=!0,document.body.classList.add("presenting"),F("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},j.setSetting?.("labelDensity",.35),j.resize?.(),j.refresh();let a=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await Ya(a>=0?a:0):al(),document.body.dataset.presenting="1"}function Xs(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,F("#present").textContent="Present",h.present=null,j.setSetting?.("labelDensity",.85),j.resize?.(),j.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var tf=Promise.resolve();function Ks(e){if(!h.present)return;let n=h.present.viewIds.length;return Ya(Math.max(0,Math.min(n-1,h.present.i+e)))}function Ya(e){return tf=tf.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await Ka(h.present.viewIds[e],{updateUrl:!1}).catch(n=>le(n.message)),al(),document.body.dataset.slide=String(e))})}function al(){let e=h.currentView,n=e?.state?.presenter||{};F("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",F("#present-caption").textContent=n.caption||e?.description||"",F("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",F("#present-legend").innerHTML=Dx()}function Dx(){let e=new Map;W.forEachNode((u,d)=>{j.getNodeState(u).isHidden||e.set(d.type,(e.get(d.type)||0)+1)});let n=h.style.legend(e),t=h.symbols?.legend?.(e)||null,a=(t?.types||n).map(u=>`<div class="pl-item">${u.img?`<img class="pl-sym" src="${u.img}" alt="">`:`<span class="glyph ${u.shape}" style="--c:${u.color}"></span>`}<span>${ne(u.type)}</span><span class="pl-c">${e.get(u.type)??""}</span></div>`).join(""),r=new Map;W.forEachEdge((u,d)=>{j.getEdgeState(u).isHidden||r.set(d.item.type,(r.get(d.item.type)||0)+1)});let o=kx().filter(u=>r.has(u.type)).map(u=>`<div class="pl-item"><span class="pl-line${u.dash?" dashed":""}" style="--c:${u.color}"></span><span>${ne(u.label)}</span><span class="pl-c">${r.get(u.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(u=>`<div class="pl-item"><img class="pl-sym" src="${u.img}" alt=""><span>${ne(u.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${ne(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${ne(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${ne(l)}</p>`:""}`}function kx(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(r=>({type:r.type,label:r.label||r.type,color:h.style.linkStyle({kind:"link",type:r.type,properties:{}}).color,dash:!1}));let t=[],a=new Set;for(let r of e.rules||[]){let i=r.when?.type;if(r.when?.kind!=="link"||typeof i!="string"||a.has(i)||!r.apply?.color)continue;a.add(i);let o=h.style.linkStyle({kind:"link",type:i,properties:{}});t.push({type:i,label:n[i]||i,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>Ja.get(e)?.dataUrl||null,legend(e){let n=h.style.symbols;if(!n)return null;let t=h.style.legend(e).map(r=>({...r,img:r.symbol?h.symbols.img(r.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(r=>({label:r.label,img:h.symbols.img(Ca({id:"",properties:{}},r.apply||{},n,r.fill||"#7A8599"))})).filter(r=>r.label);return{types:t,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let a=t.apply?.glyph;typeof a=="string"&&a.includes("/")&&n.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function Cx(){Rx(),await Qt().catch(n=>console.warn("views",n));let e=pe.get("view");e&&await Ka(e,{animate:!1}).catch(n=>{le(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&Na(h.map.mode).run&&Oe({full:!0})}),await Of(),pe.get("present")==="1"&&await nl()}window.__explore={graph:W,store:ea,S:h,get renderer(){return j},core:Si,applyVisibility:De,applyHighlight:ft,searchView:Qs,searchGraph:Vs,expand:Pi,collapse:yf,toggleType:df,setTheme:Tf,runLayout:Oe,applyStyleConfig:bn,select:Zn,clearSelection:Qn,neighborhood:ts,findPath:bf,pin:Va,captureState:Gi,applyViewState:wf,loadView:Ka,saveView:Rf,updateView:Df,renameView:kf,deleteView:Cf,refreshViews:Qt,enterPresenter:nl,exitPresenter:Xs,stepSlide:Ks,goSlide:Ya,viewUrl:Lf,views:Xa,fitCamera:el,get atlas(){return Ja}};async function nf(){try{let e=[];W.forEachNode(i=>{e.length<2e4&&e.push(i)});let n=await ve("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let a=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(i=>JSON.stringify(t[i])!==JSON.stringify(n.metrics[i])));a.forEach(Ze),a.size&&j?.refresh();let r=n.stats?.job||{};F("#pm-status").textContent=`Flink ${r.flinkVersion||""} \xB7 ${r.status||"?"} \xB7 ${r.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){F("#pm-status").textContent="processor: "+e.message}}async function Lx(){if((await ve("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,F("#stream-metrics").hidden=!1;for(let n of["size","alerts"])F("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,W.forEachNode(Ze),j?.refresh()};await nf(),setInterval(nf,Number(pe.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var Pf=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function rl(){let e=new Map;W.forEachEdge((n,t,a,r)=>{t.item?.type==="RESOLVES_TO"&&e.set(a,r)}),h.er.recEntity=e,h.er.dirty=!1}function If(){for(let n of h.er.proj)W.hasEdge(n)&&W.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;W.forEachEdge((n,t,a,r)=>{let i=t.item;if(!i||Pf.has(i.type)||t.projected)return;let o=h.er.recEntity.get(a)||(W.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(r)||(W.getNodeAttribute(r,"item")?.type==="Entity"?r:null);if(!o||!s||o===s||o===a&&s===r)return;let l=`proj:${i.type}:${o}>${s}`,u=e.get(l);u?u.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[n,t]of e){if(!W.hasNode(t.ea)||!W.hasNode(t.eb))continue;let a={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type} \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};W.addEdgeWithKey(n,t.ea,t.eb,{item:a,projected:!0}),h.er.proj.add(n),Qa(n)}}function Ii(e){h.er.view=e,h.er.dirty&&rl(),If(),De(),j?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);Ff()}var Hs=null;function Px(e){e.some(n=>n.upserts?.some(t=>Pf.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!Hs&&(Hs=setTimeout(()=>{Hs=null,rl(),h.er.view==="entities"&&If(),h.er.view!=="all"&&De(),Ff()},300)))}function Ff(){let e=0,n=0,t=0;W.forEachNode((a,r)=>{r.item?.type==="Entity"&&(e++,r.item.properties?.recordCount>1&&n++)}),W.forEachEdge((a,r)=>{r.item?.type==="POSSIBLY_SAME"&&t++}),F("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var ki=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function af(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${ne(a.level||"")}"><th>${ne(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/t*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${n&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${ne(a.a??"\u2205")} <span class="muted">vs</span> ${ne(a.b??"\u2205")}<br><span class="muted">${ne(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function Mf(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(r=>W.hasNode(r)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let a=r=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=r,F("#details").append(t))};try{if(n.length===2){let u=await ve(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return a(`<h3>Why: ${ne(u.decision)}</h3><p class="small">score <b>${ki(u.score)}</b> \xB7 match \u2265 ${u.threshold} \xB7 possible \u2265 ${u.maybeThreshold}<br>${ne(u.matchKey||"")} \xB7 ${u.sameEntity?"same entity"+(u.viaChain?" (through other records)":""):"different entities"} \xB7 ${ne(u.engine||"")}</p>
        ${af(u.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(u.prior||0).toFixed(1)} + \u03A3 weights = ${Number(u.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let r=W.getNodeAttribute(n[0],"item");if(r.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let i=await ve(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=i.records.map(u=>`<tr class="er-rec" data-id="${ne(u.id)}"><td>${ne(u.dataSource)}</td><td>${ne(u.recordId)}</td><td>${ne(u.label)}</td><td class="num">${u.matchedWith?ki(u.score):"\u2013"}</td><td class="small">${ne(u.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(u=>`<li><a href="#" data-goto="${ne(u.entityId)}">${ne(u.label||u.entityId)}</a> ${ki(u.score)} <span class="muted small">${ne(u.matchKey||"")}</span></li>`).join(""),l="";if(r.type!=="Entity"){let u=await ve(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);u&&u.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${ne(u.b||"\u2013")} at <b>${ki(u.score)}</b> ${ne(u.matchKey||"")}</p>${af(u.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${ne(i.entity.id)}">${ne(i.entity.label)}</a> \xB7 ${ne(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(ne).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(u=>`<li>${ne(u.at.slice(11,19))} ${ne(u.kind)}${u.absorbed?" \u2190 "+u.absorbed.length:""}${u.splitOff?" \u2192 "+u.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let u of t.querySelectorAll("[data-goto]"))u.onclick=d=>{d.preventDefault();let c=u.dataset.goto;W.hasNode(c)&&(Zn(c),Li(c))};for(let u of t.querySelectorAll(".er-rec"))u.onclick=()=>{let d=u.dataset.id;W.hasNode(d)&&(h.er.view==="entities"&&Ii("all"),Zn(d),Li(d))}}catch(r){a(`<p class="muted small">entity resolution: ${ne(r.message)}</p>`)}}async function Ix(){let e=await ve("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,F("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>Ii(n.dataset.v);F("#er-possible").onchange=n=>{h.er.possible=n.target.checked,De(),j?.refresh()},rl(),Ii(h.er.view)}}window.__explore.setErView=Ii;window.__explore.erDetails=Mf;var Fi={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Oi(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let a=gs(n);return h.map.geo.set(e,{v:n.version,it:n,g:a}),a}function Bi(){let e=[];return W.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let a=Oi(n,t.item);a&&e.push({id:n,lat:a.lat,lon:a.lon})}),e}var wt=0;function _n(){let e=performance.now();if(e-wt<200)return;wt=e,h.map.dirty=!1;let n=[],t=new Map,a=Math.max(.45,uf(W.order));W.forEachNode((i,o)=>{if(j.getNodeState(i).isHidden)return;let s=Oi(i,o.item);s&&(t.set(i,s),n.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||i}))});let r=[];h.map.links&&W.forEachEdge((i,o,s,l)=>{if(r.length>=3e4||j.getEdgeState(i).isHidden)return;let u=t.get(s),d=t.get(l);u&&d&&s!==l&&r.push({id:i,a:u,b:d,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,r),Nf(),il()}function Nf(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],a=W.hasNode(t)&&Oi(t,W.getNodeAttribute(t,"item")),r=h.map.view.map;a&&r&&!r.getBounds().contains([a.lon,a.lat])&&r.easeTo({center:[a.lon,a.lat],duration:600})}}function il(){let e=h.map.view?.stats();e&&(F("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,ht())}async function ol(){return h.map.view?h.map.view:h.map.loading||=(async()=>{h.map.config||=await ve("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:F("#map"),config:h.map.config,basemap:pe.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:Fi[h.theme]||Fi.dark,symbolUrl:a=>{let r=Ja.cache.get(a);return r?.ready?r.dataUrl:null},onSelect:(a,r)=>a?Zn(a,r):Qn(),onCellSelect:(a,r,i)=>{r||h.selected.clear();for(let o of a)W.hasNode(o)&&h.selected.add(o);h.pathIds=null,ft(),F("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",sl();let r=F("#layers-notice");r&&(F("#layers-notice-text").textContent=a,r.hidden=!1,Tt())}});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,F("#map-basemap").value=pe.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,wt=0,_n(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(Bi()),document.body.dataset.mapReady="1",t})().catch(e=>{throw h.map.loading=null,le("Map failed to load: "+e.message),e})}async function Fx(e,{animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],a=vs({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let r=F("#map-basemap")?.value;zf(a),h.map.camera=e.camera||null,xn(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await Za(e.mode),a.basemap&&a.basemap!==r&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),wt=0,_n(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(Bi(),n),n&&await Ef(500),h.map.heat&&await Mi()):await Za("graph"),ht()}async function Za(e,{fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Oe({full:!0}),h.scale&&rt();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(F("#map").hidden=e==="graph",F("#map-section").hidden=e==="graph",j?.resize?.(),j?.refresh(),e!=="graph"){let t=await ol();t.resize(),h.map.dirty=!0,wt=0,_n(),n&&t.fitTo(Bi())}}function xn(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),F("#map-res").min=t[0],F("#map-res").max=t[1]),F("#map-grid").value=e,F("#map-res").value=h.map.grid.resolution,F("#map-res").disabled=e==="none",F("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",F("#map-cell").textContent="",h.map.view?.setGrid(h.map.grid),h.map.heat&&Mi(),il()}async function Mi(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await ve(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){F("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),F("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){F("#map-heat-status").textContent="heat: "+e.message}}function Mx(){for(let n of document.querySelectorAll("#view-mode button"))n.onclick=()=>Za(n.dataset.m,{fit:!h.map.view}).catch(()=>{});F("#map-grid").onchange=n=>{xn(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),Tt()},F("#map-res").oninput=n=>{xn(h.map.grid.kind,Number(n.target.value)),Tt()},F("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),Tt(),ht()},F("#map-cluster").checked=!!h.map.cluster,F("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),Tt(),ht()},F("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,wt=0,Tt(),ht()},F("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>W.hasNode(n)&&Oi(n,W.getNodeAttribute(n,"item"))).filter(Boolean):Bi(),!0),F("#map-basemap").onchange=async n=>{await ol(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,wt=0,_n(),il(),Tt()},F("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&xn("h3",h.map.config?.streamGeoResolution??4),Mi(),Tt(),ht()};let e=F("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,Tt(),ht()}),setInterval(()=>{h.map.heat&&Mi()},Number(pe.get("heatEvery"))||2e3)}function Wi(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:F("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live}}function Nx(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function zf(e){h.map.links=e.links!==!1,F("#map-links").checked=h.map.links,h.map.points=e.points!==!1,F("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,F("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,F("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,F("#map-ports")&&(F("#map-ports").checked=h.map.ports),e.basemap&&F("#map-basemap")&&(F("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",sl()}function sl(){let e=h.map.projection==="globe",n=F("#proj-flat"),t=F("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function Tt(){if(h.presenting||!location?.href)return;let e=vh(location.href,Wi());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function ht(){let e=h.map.view?.stats(),n=Wi(),t=Nx();for(let a of vi){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(r&&r.dataset.available!=="0"){let l=ch(a);r.dataset.search=l.search,r.title=l.title}let i=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=hh(a,{live:n.live});if(i&&(i.textContent=s||"",i.hidden=!s),o){let l=ps(a,n),u=fh({entry:a,on:l,count:gh(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","public-osint","reference"]){let r=document.querySelector(`[data-oncount="${a}"]`);r&&(r.textContent=`${dh(a,n,t)} on`)}}function Gf(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!a||a.hidden||a.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let a=[...t.querySelectorAll(".layer-row")].filter(r=>r.dataset.available!=="0");t.hidden=n?!a.some(r=>!r.hidden):!1}}function zx(){ht();let e=F("#layers-search");e&&(e.oninput=()=>Gf(e.value));for(let r of document.querySelectorAll("#layers-panel .layer-group-h"))r.onclick=()=>{let i=r.getAttribute("aria-expanded")==="true";r.setAttribute("aria-expanded",i?"false":"true");let o=document.getElementById(r.getAttribute("aria-controls"));o&&(o.hidden=i)};let n=F("#proj-flat"),t=F("#proj-globe");n&&(n.onclick=()=>rf("flat")),t&&(t.onclick=()=>rf("globe"));let a=F("#layers-notice-dismiss");if(a&&(a.onclick=()=>{F("#layers-notice").hidden=!0}),t){let r=yh({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=r.disabled,r.disabled&&(t.title=r.title)}}async function rf(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",sl(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),Tt())}async function Of(){if(!h.map.urlPending)return;h.map.urlPending=!1;let e=ms(pe);if(!e.hasLayers&&e.proj==null)return;let n=[],t=vs({saved:Wi(),url:e,webgl:h.map.webgl!==!1,warnings:n});pe.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(pe.get("res")))&&(t.grid.resolution=Number(pe.get("res"))),h.map.layerWarnings=n;let a=F("#map-basemap")?.value;zf(t),xn(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==a&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,wt=0,_n()),ht()}async function Gx(){if(h.map.webgl=bh(),Mx(),zx(),xh().catch(()=>{}),h.map.config=await ve("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(F("#map-heat-row").hidden=!1,F("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=F("#map-ports-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=ms(pe);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=pe.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,resolution:Number(pe.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}xn(h.map.grid.kind,h.map.grid.resolution),pe.get("view")||await Of(),h.map.mode!=="graph"?await Za(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",ht(),Gf(F("#layers-search")?.value||"")}window.__explore.setMapMode=Za;window.__explore.setGrid=xn;window.__explore.ensureMap=ol;window.__explore.mapSync=()=>{wt=0,_n()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){await of(),F("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",Ys(),Ex();let n=await ve("/api/explore/core/config").catch(()=>null);Ss({config:n,S:h,graph:W,store:ea,api:ve,toast:le,setStatus:Jn,addItems:qa,applyVisibility:De,applyHighlight:ft,restyleNode:Ze,restyleEdge:Qa,restyleAll:Zt,select:Zn,clearSelection:Qn,selectAllVisible:cf,pin:Va,fitCamera:el,focusNode:Li,runLayout:Oe,captureState:Gi,refreshViews:()=>Qt(),renderer:()=>j,label:a=>za(W.getNodeAttribute(a,"item"))}),Oh({config:n,S:h,graph:W,api:ve,toast:le,setStatus:Jn,applyVisibility:De,addItems:qa,animateTo:pf,renderer:()=>j,core:Si}),window.__explore.scale=Ei;let t=pe.get("scope")||n?.scope||"auto";if(h.core.scope=t==="focus"||t==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await xx(),h.core.scope==="focus"){let a=pe.get("seeds")?.split(",").filter(Boolean)||[];a.length?await Ye(a,{hops:Number(pe.get("hops")||1),maxNodes:Number(pe.get("max")||F("#expand-limit").value||500),quiet:!0}):le(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Ga()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||W.order>h.scale.autoAbove))&&await $a(),Kn(),h.scale.bundle.on&&Ri(!0),Lx().catch(a=>console.warn("processor overlay",a)),await Ix().catch(a=>console.warn("entity resolution",a)),requestAnimationFrame(Sf),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",await Gx().catch(a=>console.warn("map",a)),document.body.dataset.mapInit="1",await Cx(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),le("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
