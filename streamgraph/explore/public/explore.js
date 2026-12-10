var sg=Object.create;var Hi=Object.defineProperty;var lg=Object.getOwnPropertyDescriptor;var ug=Object.getOwnPropertyNames;var cg=Object.getPrototypeOf,dg=Object.prototype.hasOwnProperty;var Ie=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},hg=(e,n)=>{for(var t in n)Hi(e,t,{get:n[t],enumerable:!0})},fg=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of ug(n))!dg.call(e,a)&&a!==t&&Hi(e,a,{get:()=>n[a],enumerable:!(r=lg(n,a))||r.enumerable});return e};var Ue=(e,n,t)=>(t=e!=null?sg(cg(e)):{},fg(n||!e||!e.__esModule?Hi(t,"default",{value:e,enumerable:!0}):t,e));var zt=Ie((s0,ji)=>{"use strict";var wn=typeof Reflect=="object"?Reflect:null,pl=wn&&typeof wn.apply=="function"?wn.apply:function(n,t,r){return Function.prototype.apply.call(n,t,r)},na;wn&&typeof wn.ownKeys=="function"?na=wn.ownKeys:Object.getOwnPropertySymbols?na=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:na=function(n){return Object.getOwnPropertyNames(n)};function gg(e){console&&console.warn&&console.warn(e)}var vl=Number.isNaN||function(n){return n!==n};function ge(){ge.init.call(this)}ji.exports=ge;ji.exports.once=yg;ge.EventEmitter=ge;ge.prototype._events=void 0;ge.prototype._eventsCount=0;ge.prototype._maxListeners=void 0;var ml=10;function ra(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(ge,"defaultMaxListeners",{enumerable:!0,get:function(){return ml},set:function(e){if(typeof e!="number"||e<0||vl(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");ml=e}});ge.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ge.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||vl(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function yl(e){return e._maxListeners===void 0?ge.defaultMaxListeners:e._maxListeners}ge.prototype.getMaxListeners=function(){return yl(this)};ge.prototype.emit=function(n){for(var t=[],r=1;r<arguments.length;r++)t.push(arguments[r]);var a=n==="error",i=this._events;if(i!==void 0)a=a&&i.error===void 0;else if(!a)return!1;if(a){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[n];if(l===void 0)return!1;if(typeof l=="function")pl(l,this,t);else for(var u=l.length,c=Tl(l,u),r=0;r<u;++r)pl(c[r],this,t);return!0};function bl(e,n,t,r){var a,i,o;if(ra(t),i=e._events,i===void 0?(i=e._events=Object.create(null),e._eventsCount=0):(i.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),i=e._events),o=i[n]),o===void 0)o=i[n]=t,++e._eventsCount;else if(typeof o=="function"?o=i[n]=r?[t,o]:[o,t]:r?o.unshift(t):o.push(t),a=yl(e),a>0&&o.length>a&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,gg(s)}return e}ge.prototype.addListener=function(n,t){return bl(this,n,t,!1)};ge.prototype.on=ge.prototype.addListener;ge.prototype.prependListener=function(n,t){return bl(this,n,t,!0)};function pg(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function xl(e,n,t){var r={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},a=pg.bind(r);return a.listener=t,r.wrapFn=a,a}ge.prototype.once=function(n,t){return ra(t),this.on(n,xl(this,n,t)),this};ge.prototype.prependOnceListener=function(n,t){return ra(t),this.prependListener(n,xl(this,n,t)),this};ge.prototype.removeListener=function(n,t){var r,a,i,o,s;if(ra(t),a=this._events,a===void 0)return this;if(r=a[n],r===void 0)return this;if(r===t||r.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete a[n],a.removeListener&&this.emit("removeListener",n,r.listener||t));else if(typeof r!="function"){for(i=-1,o=r.length-1;o>=0;o--)if(r[o]===t||r[o].listener===t){s=r[o].listener,i=o;break}if(i<0)return this;i===0?r.shift():mg(r,i),r.length===1&&(a[n]=r[0]),a.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};ge.prototype.off=ge.prototype.removeListener;ge.prototype.removeAllListeners=function(n){var t,r,a;if(r=this._events,r===void 0)return this;if(r.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):r[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete r[n]),this;if(arguments.length===0){var i=Object.keys(r),o;for(a=0;a<i.length;++a)o=i[a],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=r[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(a=t.length-1;a>=0;a--)this.removeListener(n,t[a]);return this};function Sl(e,n,t){var r=e._events;if(r===void 0)return[];var a=r[n];return a===void 0?[]:typeof a=="function"?t?[a.listener||a]:[a]:t?vg(a):Tl(a,a.length)}ge.prototype.listeners=function(n){return Sl(this,n,!0)};ge.prototype.rawListeners=function(n){return Sl(this,n,!1)};ge.listenerCount=function(e,n){return typeof e.listenerCount=="function"?e.listenerCount(n):_l.call(e,n)};ge.prototype.listenerCount=_l;function _l(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ge.prototype.eventNames=function(){return this._eventsCount>0?na(this._events):[]};function Tl(e,n){for(var t=new Array(n),r=0;r<n;++r)t[r]=e[r];return t}function mg(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function vg(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function yg(e,n){return new Promise(function(t,r){function a(o){e.removeListener(n,i),r(o)}function i(){typeof e.removeListener=="function"&&e.removeListener("error",a),t([].slice.call(arguments))}El(e,n,i,{once:!0}),n!=="error"&&bg(e,a,{once:!0})})}function bg(e,n,t){typeof e.on=="function"&&El(e,"error",n,t)}function El(e,n,t,r){if(typeof e.on=="function")r.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function a(i){r.once&&e.removeEventListener(n,a),t(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var sn=Ie((S0,uu)=>{uu.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var as=Ie(di=>{function mb(e){return typeof e!="number"||isNaN(e)?1:e}function vb(e,n){var t={},r=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(r=n);var a=function(o){return r(o[e])},i=function(){return r(void 0)};return typeof e=="string"?(t.fromAttributes=a,t.fromGraph=function(o,s){return a(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return a(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return r(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return r(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i),t}function Dd(e,n){var t={},r=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(r=n);var a=function(o){return r(o[e])},i=function(){return r(void 0)};return typeof e=="string"?(t.fromAttributes=a,t.fromGraph=function(o,s){return a(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return a(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return r(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,u,c,d,f){return r(e(o,s,l,u,c,d,f))},t.fromPartialEntry=function(o,s,l,u){return r(e(o,s,l,u))},t.fromMinimalEntry=function(o,s){return r(e(o,s))}):(t.fromAttributes=i,t.fromGraph=i,t.fromEntry=i,t.fromMinimalEntry=i),t}di.createNodeValueGetter=vb;di.createEdgeValueGetter=Dd;di.createEdgeWeightGetter=function(e){return Dd(e,mb)}});var Fd=Ie((zS,Id)=>{var Ae=0,xe=1,ue=2,ce=3,Ft=4,Mt=5,he=6,Cd=7,hi=8,Ld=9,yb=0,bb=1,xb=2,Le=0,rt=1,Ge=2,vn=3,Vt=4,_e=5,We=6,yt=7,bt=8,Pd=3,ht=10,Sb=3,Ne=9,is=10;Id.exports=function(n,t,r){var a,i,o,s,l,u,c,d,f,g,p=t.length,y=r.length,v=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,x,b,T,S,E,A,w,_=[];for(o=0;o<p;o+=ht)t[o+Ft]=t[o+ue],t[o+Mt]=t[o+ce],t[o+ue]=0,t[o+ce]=0;if(n.outboundAttractionDistribution){for(x=0,o=0;o<p;o+=ht)x+=t[o+he];x/=p/ht}if(n.barnesHutOptimize){var D=1/0,P=-1/0,R=1/0,L=-1/0,k,I,G;for(o=0;o<p;o+=ht)D=Math.min(D,t[o+Ae]),P=Math.max(P,t[o+Ae]),R=Math.min(R,t[o+xe]),L=Math.max(L,t[o+xe]);var z=P-D,M=L-R;for(z>M?(R-=(z-M)/2,L=R+z):(D-=(M-z)/2,P=D+M),_[0+Le]=-1,_[0+rt]=(D+P)/2,_[0+Ge]=(R+L)/2,_[0+vn]=Math.max(P-D,L-R),_[0+Vt]=-1,_[0+_e]=-1,_[0+We]=0,_[0+yt]=0,_[0+bt]=0,a=1,o=0;o<p;o+=ht)for(i=0,G=Pd;;)if(_[i+_e]>=0){t[o+Ae]<_[i+rt]?t[o+xe]<_[i+Ge]?k=_[i+_e]:k=_[i+_e]+Ne:t[o+xe]<_[i+Ge]?k=_[i+_e]+Ne*2:k=_[i+_e]+Ne*3,_[i+yt]=(_[i+yt]*_[i+We]+t[o+Ae]*t[o+he])/(_[i+We]+t[o+he]),_[i+bt]=(_[i+bt]*_[i+We]+t[o+xe]*t[o+he])/(_[i+We]+t[o+he]),_[i+We]+=t[o+he],i=k;continue}else if(_[i+Le]<0){_[i+Le]=o;break}else{if(_[i+_e]=a*Ne,d=_[i+vn]/2,f=_[i+_e],_[f+Le]=-1,_[f+rt]=_[i+rt]-d,_[f+Ge]=_[i+Ge]-d,_[f+vn]=d,_[f+Vt]=f+Ne,_[f+_e]=-1,_[f+We]=0,_[f+yt]=0,_[f+bt]=0,f+=Ne,_[f+Le]=-1,_[f+rt]=_[i+rt]-d,_[f+Ge]=_[i+Ge]+d,_[f+vn]=d,_[f+Vt]=f+Ne,_[f+_e]=-1,_[f+We]=0,_[f+yt]=0,_[f+bt]=0,f+=Ne,_[f+Le]=-1,_[f+rt]=_[i+rt]+d,_[f+Ge]=_[i+Ge]-d,_[f+vn]=d,_[f+Vt]=f+Ne,_[f+_e]=-1,_[f+We]=0,_[f+yt]=0,_[f+bt]=0,f+=Ne,_[f+Le]=-1,_[f+rt]=_[i+rt]+d,_[f+Ge]=_[i+Ge]+d,_[f+vn]=d,_[f+Vt]=_[i+Vt],_[f+_e]=-1,_[f+We]=0,_[f+yt]=0,_[f+bt]=0,a+=4,t[_[i+Le]+Ae]<_[i+rt]?t[_[i+Le]+xe]<_[i+Ge]?k=_[i+_e]:k=_[i+_e]+Ne:t[_[i+Le]+xe]<_[i+Ge]?k=_[i+_e]+Ne*2:k=_[i+_e]+Ne*3,_[i+We]=t[_[i+Le]+he],_[i+yt]=t[_[i+Le]+Ae],_[i+bt]=t[_[i+Le]+xe],_[k+Le]=_[i+Le],_[i+Le]=-1,t[o+Ae]<_[i+rt]?t[o+xe]<_[i+Ge]?I=_[i+_e]:I=_[i+_e]+Ne:t[o+xe]<_[i+Ge]?I=_[i+_e]+Ne*2:I=_[i+_e]+Ne*3,k===I)if(G--){i=k;continue}else{G=Pd;break}_[I+Le]=o;break}}if(n.barnesHutOptimize)for(b=n.scalingRatio,o=0;o<p;o+=ht)for(i=0;;)if(_[i+_e]>=0)if(A=Math.pow(t[o+Ae]-_[i+yt],2)+Math.pow(t[o+xe]-_[i+bt],2),g=_[i+vn],4*g*g/A<m){if(T=t[o+Ae]-_[i+yt],S=t[o+xe]-_[i+bt],v===!0?A>0?(w=b*t[o+he]*_[i+We]/A,t[o+ue]+=T*w,t[o+ce]+=S*w):A<0&&(w=-b*t[o+he]*_[i+We]/Math.sqrt(A),t[o+ue]+=T*w,t[o+ce]+=S*w):A>0&&(w=b*t[o+he]*_[i+We]/A,t[o+ue]+=T*w,t[o+ce]+=S*w),i=_[i+Vt],i<0)break;continue}else{i=_[i+_e];continue}else{if(u=_[i+Le],u>=0&&u!==o&&(T=t[o+Ae]-t[u+Ae],S=t[o+xe]-t[u+xe],A=T*T+S*S,v===!0?A>0?(w=b*t[o+he]*t[u+he]/A,t[o+ue]+=T*w,t[o+ce]+=S*w):A<0&&(w=-b*t[o+he]*t[u+he]/Math.sqrt(A),t[o+ue]+=T*w,t[o+ce]+=S*w):A>0&&(w=b*t[o+he]*t[u+he]/A,t[o+ue]+=T*w,t[o+ce]+=S*w)),i=_[i+Vt],i<0)break;continue}else for(b=n.scalingRatio,s=0;s<p;s+=ht)for(l=0;l<s;l+=ht)T=t[s+Ae]-t[l+Ae],S=t[s+xe]-t[l+xe],v===!0?(A=Math.sqrt(T*T+S*S)-t[s+hi]-t[l+hi],A>0?(w=b*t[s+he]*t[l+he]/A/A,t[s+ue]+=T*w,t[s+ce]+=S*w,t[l+ue]-=T*w,t[l+ce]-=S*w):A<0&&(w=100*b*t[s+he]*t[l+he],t[s+ue]+=T*w,t[s+ce]+=S*w,t[l+ue]-=T*w,t[l+ce]-=S*w)):(A=Math.sqrt(T*T+S*S),A>0&&(w=b*t[s+he]*t[l+he]/A/A,t[s+ue]+=T*w,t[s+ce]+=S*w,t[l+ue]-=T*w,t[l+ce]-=S*w));for(f=n.gravity/n.scalingRatio,b=n.scalingRatio,o=0;o<p;o+=ht)w=0,T=t[o+Ae],S=t[o+xe],A=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),n.strongGravityMode?A>0&&(w=b*t[o+he]*f):A>0&&(w=b*t[o+he]*f/A),t[o+ue]-=T*w,t[o+ce]-=S*w;for(b=1*(n.outboundAttractionDistribution?x:1),c=0;c<y;c+=Sb)s=r[c+yb],l=r[c+bb],d=r[c+xb],E=Math.pow(d,n.edgeWeightInfluence),T=t[s+Ae]-t[l+Ae],S=t[s+xe]-t[l+xe],v===!0?(A=Math.sqrt(T*T+S*S)-t[s+hi]-t[l+hi],n.linLogMode?n.outboundAttractionDistribution?A>0&&(w=-b*E*Math.log(1+A)/A/t[s+he]):A>0&&(w=-b*E*Math.log(1+A)/A):n.outboundAttractionDistribution?A>0&&(w=-b*E/t[s+he]):A>0&&(w=-b*E)):(A=Math.sqrt(Math.pow(T,2)+Math.pow(S,2)),n.linLogMode?n.outboundAttractionDistribution?A>0&&(w=-b*E*Math.log(1+A)/A/t[s+he]):A>0&&(w=-b*E*Math.log(1+A)/A):n.outboundAttractionDistribution?(A=1,w=-b*E/t[s+he]):(A=1,w=-b*E)),A>0&&(t[s+ue]+=T*w,t[s+ce]+=S*w,t[l+ue]-=T*w,t[l+ce]-=S*w);var N,B,X,V,te,Q;if(v===!0)for(o=0;o<p;o+=ht)t[o+Ld]!==1&&(N=Math.sqrt(Math.pow(t[o+ue],2)+Math.pow(t[o+ce],2)),N>is&&(t[o+ue]=t[o+ue]*is/N,t[o+ce]=t[o+ce]*is/N),B=t[o+he]*Math.sqrt((t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])+(t[o+Mt]-t[o+ce])*(t[o+Mt]-t[o+ce])),X=Math.sqrt((t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue])+(t[o+Mt]+t[o+ce])*(t[o+Mt]+t[o+ce]))/2,V=.1*Math.log(1+X)/(1+Math.sqrt(B)),te=t[o+Ae]+t[o+ue]*(V/n.slowDown),t[o+Ae]=te,Q=t[o+xe]+t[o+ce]*(V/n.slowDown),t[o+xe]=Q);else for(o=0;o<p;o+=ht)t[o+Ld]!==1&&(B=t[o+he]*Math.sqrt((t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])+(t[o+Mt]-t[o+ce])*(t[o+Mt]-t[o+ce])),X=Math.sqrt((t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue])+(t[o+Mt]+t[o+ce])*(t[o+Mt]+t[o+ce]))/2,V=t[o+Cd]*Math.log(1+X)/(1+Math.sqrt(B)),t[o+Cd]=Math.min(1,Math.sqrt(V*(Math.pow(t[o+ue],2)+Math.pow(t[o+ce],2))/(1+Math.sqrt(B)))),te=t[o+Ae]+t[o+ue]*(V/n.slowDown),t[o+Ae]=te,Q=t[o+xe]+t[o+ce]*(V/n.slowDown),t[o+xe]=Q);return{}}});var Nd=Ie(qt=>{var Nr=10,Md=3;qt.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,r,a;for(t=0,a=n.length;t<a;t++)if(n[t])for(r in n[t])e[r]=n[t][r];return e};qt.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};qt.graphToByteArrays=function(e,n){var t=e.order,r=e.size,a={},i,o=new Float32Array(t*Nr),s=new Float32Array(r*Md);return i=0,e.forEachNode(function(l,u){a[l]=i,o[i]=u.x,o[i+1]=u.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=u.size||1,o[i+9]=u.fixed?1:0,i+=Nr}),i=0,e.forEachEdge(function(l,u,c,d,f,g,p){var y=a[c],v=a[d],m=n(l,u,c,d,f,g,p);o[y+6]+=m,o[v+6]+=m,s[i]=y,s[i+1]=v,s[i+2]=m,i+=Md}),{nodes:o,edges:s}};qt.assignLayoutChanges=function(e,n,t){var r=0;e.updateEachNodeAttributes(function(a,i){return i.x=n[r],i.y=n[r+1],r+=Nr,t?t(a,i):i})};qt.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(r,a){n[t]=a.x,n[t+1]=a.y,t+=Nr})};qt.collectLayoutChanges=function(e,n,t){for(var r=e.nodes(),a={},i=0,o=0,s=n.length;i<s;i+=Nr){if(t){var l=Object.assign({},e.getNodeAttributes(r[o]));l.x=n[i],l.y=n[i+1],l=t(r[o],l),a[r[o]]={x:l.x,y:l.y}}else a[r[o]]={x:n[i],y:n[i+1]};o++}return a};qt.createWorker=function(n){var t=window.URL||window.webkitURL,r=n.toString(),a=t.createObjectURL(new Blob(["("+r+").call(this);"],{type:"text/javascript"})),i=new Worker(a);return t.revokeObjectURL(a),i}});var Gd=Ie((OS,zd)=>{zd.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var ss=Ie((BS,Bd)=>{var _b=sn(),Tb=as().createEdgeWeightGetter,Eb=Fd(),zr=Nd(),wb=Gd();function Od(e,n,t){if(!_b(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var r=t.iterations;if(typeof r!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(r<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var a=Tb("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,i=typeof t.outputReducer=="function"?t.outputReducer:null,o=zr.assign({},wb,t.settings),s=zr.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=zr.graphToByteArrays(n,a),u;for(u=0;u<r;u++)Eb(o,l.nodes,l.edges);if(e){zr.assignLayoutChanges(n,l.nodes,i);return}return zr.collectLayoutChanges(n,l.nodes)}function Ab(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var os=Od.bind(null,!1);os.assign=Od.bind(null,!0);os.inferSettings=Ab;Bd.exports=os});var ls=Ie((WS,Ud)=>{function kb(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function Wd(e,n){e=e||{};var t={};for(var r in n){var a=e[r],i=n[r];if(!kb(i)){t[r]=Wd(a,i);continue}a===void 0?t[r]=i:t[r]=a}return t}Ud.exports=Wd});var Hd=Ie((US,$d)=>{var Rb=sn();$d.exports=function(n){if(!Rb(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var us=Ie(($S,jd)=>{function xt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(xt.prototype[Symbol.iterator]=function(){return this});xt.of=function(){var e=arguments,n=e.length,t=0;return new xt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};xt.empty=function(){var e=new xt(function(){return{done:!0}});return e};xt.fromSequence=function(e){var n=0,t=e.length;return new xt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};xt.is=function(e){return e instanceof xt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};jd.exports=xt});var fi=Ie(St=>{var Db=Math.pow(2,8)-1,Cb=Math.pow(2,16)-1,Lb=Math.pow(2,32)-1,Pb=Math.pow(2,7)-1,Ib=Math.pow(2,15)-1,Fb=Math.pow(2,31)-1;St.getPointerArray=function(e){var n=e-1;if(n<=Db)return Uint8Array;if(n<=Cb)return Uint16Array;if(n<=Lb)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};St.getSignedPointerArray=function(e){var n=e-1;return n<=Pb?Int8Array:n<=Ib?Int16Array:n<=Fb?Int32Array:Float64Array};St.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var Mb={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};St.getMinimalRepresentation=function(e,n){var t=null,r=0,a,i,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],i=St.getNumberType(o),a=Mb[i.name],a>r&&(r=a,t=i);return t};St.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};St.concat=function(){var e=0,n,t,r;for(n=0,r=arguments.length;n<r;n++)e+=arguments[n].length;var a=new arguments[0].constructor(e);for(n=0,t=0;n<r;n++)a.set(arguments[n],t),t+=arguments[n].length;return a};St.indices=function(e){for(var n=St.getPointerArray(e),t=new n(e),r=0;r<e;r++)t[r]=r;return t}});var qd=Ie((jS,Vd)=>{var cs=us(),Nb=fi().getPointerArray;function ze(e,n){arguments.length<2&&(n=e,e=Array);var t=Nb(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}ze.prototype.clear=function(){this.size=0};ze.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};ze.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};ze.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};ze.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.sparse[n]=this.sparse[e],this.size--,!0)};ze.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};ze.prototype.keys=function(){var e=this.size,n=this.dense,t=0;return new cs(function(){if(t<e){var r=n[t];return t++,{value:r}}return{done:!0}})};ze.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new cs(function(){if(t<e){var r=n[t];return t++,{value:r}}return{done:!0}})};ze.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,r=0;return new cs(function(){if(r<e){var a=[n[r],t[r]];return r++,{value:a}}return{done:!0}})};typeof Symbol<"u"&&(ze.prototype[Symbol.iterator]=ze.prototype.entries);ze.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);return Object.defineProperty(e,"constructor",{value:ze,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(ze.prototype[Symbol.for("nodejs.util.inspect.custom")]=ze.prototype.inspect);Vd.exports=ze});var Kd=Ie((VS,Xd)=>{var zb=us(),Gb=fi().getPointerArray;function Ke(e){var n=Gb(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}Ke.prototype.clear=function(){this.start=0,this.size=0};Ke.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};Ke.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};Ke.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};Ke.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.capacity,r=this.size,a=this.start,i=0;i<r;)e.call(n,this.dense[a],i,this),a++,i++,a===t&&(a=0)};Ke.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,r=this.start,a=0;return new zb(function(){if(a>=t)return{done:!0};var i=e[r];return r++,a++,r===n&&(r=0),{value:i,done:!1}})};typeof Symbol<"u"&&(Ke.prototype[Symbol.iterator]=Ke.prototype.values);Ke.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:Ke,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(Ke.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ke.prototype.inspect);Xd.exports=Ke});var Jd=Ie((qS,Qd)=>{function Yd(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var Zd=Yd(Math.random);Zd.createRandomIndex=Yd;Qd.exports=Zd});var ah=Ie(ds=>{var Xt=fi(),eh=ls(),th=as().createEdgeWeightGetter,nh=Symbol.for("nodejs.util.inspect.custom"),rh={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function Te(e,n){n=eh(n,rh);var t=n.resolution,r=th(n.getEdgeWeight).fromEntry,a=(e.size-e.selfLoopCount)*2,i=Xt.getPointerArray(a),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=a,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(a),this.weights=new s(a),this.loops=new s(e.order),this.starts=new i(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},u,c=0,d=0,f=this;e.forEachNode(function(g){f.nodes[c]=g,l[g]=c,d+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[c]=d,f.belongings[c]=c,f.counts[c]=1,c++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(u=r(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=u,y===v)f.totalWeights[y]+=u*2,f.loops[y]=u*2;else{f.totalWeights[y]+=u,f.totalWeights[v]+=u;var T=--f.starts[y],S=--f.starts[v];f.neighborhood[T]=v,f.neighborhood[S]=y,f.weights[T]=u,f.weights[S]=u}}),this.starts[c]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Te.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var r=this.unused[--this.U],a=this.loops[e];return this.totalWeights[t]-=n+a,this.totalWeights[r]+=n+a,this.belongings[e]=r,this.counts[t]--,this.counts[r]++,r};Te.prototype.move=function(e,n,t){var r=this.belongings[e],a=this.loops[e];this.totalWeights[r]-=n+a,this.totalWeights[t]+=n+a,this.belongings[e]=t;var i=this.counts[r]--===1;this.counts[t]++,i&&(this.unused[this.U++]=r)};Te.prototype.computeNodeDegree=function(e){var n,t,r,a=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)r=this.weights[n],a+=r;return a};Te.prototype.expensiveIsolate=function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};Te.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};Te.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,r=0,a=0,i,o,s,l,u,c,d,f,g;for(i=0,s=this.C;i<s;i++)c=this.belongings[i],c in n||(n[c]=r,e[r]={adj:{},totalWeights:this.totalWeights[c],internalWeights:0},r++),this.belongings[i]=n[c];var p,y;if(this.keepDendrogram){for(p=this.dendrogram[this.level],y=new(Xt.getPointerArray(r))(t),i=0;i<t;i++)y[i]=this.belongings[p[i]];this.dendrogram.push(y)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(c=this.belongings[i],f=e[c],g=f.adj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(u=this.neighborhood[o],d=this.belongings[u],c===d){f.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=r,u=0,c=0;c<r;c++){f=e[c],g=f.adj,c=+c,this.totalWeights[c]=f.totalWeights,this.loops[c]=f.internalWeights,this.counts[c]=1,this.starts[c]=u,this.belongings[c]=c;for(d in g)this.neighborhood[u]=+d,this.weights[u]=g[d],a++,u++}return this.starts[r]=a,this.E=a,this.U=0,this.level++,n};Te.prototype.modularity=function(){var e,n,t,r,a,i=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],r=this.starts[t],a=this.starts[t+1];r<a;r++)n=this.belongings[this.neighborhood[r]],e===n&&(s[e]+=this.weights[r]);for(t=0;t<this.C;t++)i+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return i};Te.prototype.delta=function(e,n,t,r){var a=this.M,i=this.totalWeights[r];return n+=this.loops[e],t/a-i*n*this.resolution/(2*a*a)};Te.prototype.deltaWithOwnCommunity=function(e,n,t,r){var a=this.M,i=this.totalWeights[r];return n+=this.loops[e],t/a-(i-n)*n*this.resolution/(2*a*a)};Te.prototype.fastDelta=function(e,n,t,r){var a=this.M,i=this.totalWeights[r];return n+=this.loops[e],t-n*i*this.resolution/(2*a)};Te.prototype.fastDeltaWithOwnCommunity=function(e,n,t,r){var a=this.M,i=this.totalWeights[r];return n+=this.loops[e],t-n*(i-n)*this.resolution/(2*a)};Te.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};Te.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,r){n[t]=Array.from(e.neighborhood.slice(e.starts[r],e.starts[r+1])).map(function(a){return e.nodes[a]})}),n};Te.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,r,a;for(r=0,a=t.length;r<a;r++)n[this.nodes[r]]=t[r];return n};Te.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,r,a;for(r=0,a=t.length;r<a;r++)this.graph.setNodeAttribute(this.nodes[r],e,t[r])};Te.prototype[nh]=function(){var e={};Object.defineProperty(e,"constructor",{value:Te,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],r=this;return n.forEach(function(a){e[a]=r[a].slice(0,e.E)}),t.forEach(function(a){e[a]=r[a].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function ke(e,n){n=eh(n,rh);var t=n.resolution,r=th(n.getEdgeWeight).fromEntry,a=(e.size-e.selfLoopCount)*2,i=Xt.getPointerArray(a),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=a,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(a),this.weights=new s(a),this.loops=new s(e.order),this.starts=new i(e.order+1),this.offsets=new i(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},u,c=0,d=0,f=this;e.forEachNode(function(g){f.nodes[c]=g,l[g]=c,d+=e.outDegreeWithoutSelfLoops(g),f.starts[c]=d,d+=e.inDegreeWithoutSelfLoops(g),f.offsets[c]=d,f.belongings[c]=c,f.counts[c]=1,c++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(u=r(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=u,y===v)f.loops[y]+=u,f.totalInWeights[y]+=u,f.totalOutWeights[y]+=u;else{f.totalOutWeights[y]+=u,f.totalInWeights[v]+=u;var T=--f.starts[y],S=--f.offsets[v];f.neighborhood[T]=v,f.neighborhood[S]=y,f.weights[T]=u,f.weights[S]=u}}),this.starts[c]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}ke.prototype.bounds=Te.prototype.bounds;ke.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};ke.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};ke.prototype.project=Te.prototype.project;ke.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,r){n[t]=Array.from(e.neighborhood.slice(e.offsets[r],e.starts[r+1])).map(function(a){return e.nodes[a]})}),n};ke.prototype.projectOut=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,r){n[t]=Array.from(e.neighborhood.slice(e.starts[r],e.offsets[r])).map(function(a){return e.nodes[a]})}),n};ke.prototype.isolate=function(e,n,t){var r=this.belongings[e];if(this.counts[r]===1)return r;var a=this.unused[--this.U],i=this.loops[e];return this.totalInWeights[r]-=n+i,this.totalInWeights[a]+=n+i,this.totalOutWeights[r]-=t+i,this.totalOutWeights[a]+=t+i,this.belongings[e]=a,this.counts[r]--,this.counts[a]++,a};ke.prototype.move=function(e,n,t,r){var a=this.belongings[e],i=this.loops[e];this.totalInWeights[a]-=n+i,this.totalInWeights[r]+=n+i,this.totalOutWeights[a]-=t+i,this.totalOutWeights[r]+=t+i,this.belongings[e]=r;var o=this.counts[a]--===1;this.counts[r]++,o&&(this.unused[this.U++]=a)};ke.prototype.computeNodeInDegree=function(e){var n,t,r,a=0;for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)r=this.weights[n],a+=r;return a};ke.prototype.computeNodeOutDegree=function(e){var n,t,r,a=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)r=this.weights[n],a+=r;return a};ke.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),r=this.computeNodeOutDegree(e);this.move(e,t,r,n)};ke.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,r=0,a=0,i,o,s,l,u,c,d,f,g,p,y,v,m;for(i=0,s=this.C;i<s;i++)c=this.belongings[i],c in n||(n[c]=r,e[r]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[c],totalOutWeights:this.totalOutWeights[c],internalWeights:0},r++),this.belongings[i]=n[c];var x,b;if(this.keepDendrogram){for(x=this.dendrogram[this.level],b=new(Xt.getPointerArray(r))(t),i=0;i<t;i++)b[i]=this.belongings[x[i]];this.dendrogram.push(b)}else for(i=0;i<t;i++)this.mapping[i]=this.belongings[this.mapping[i]];for(i=0,s=this.C;i<s;i++)for(c=this.belongings[i],g=this.offsets[i],f=e[c],v=f.inAdj,m=f.outAdj,f.internalWeights+=this.loops[i],o=this.starts[i],l=this.starts[i+1];o<l;o++){if(u=this.neighborhood[o],d=this.belongings[u],p=o<g,y=p?m:v,c===d){p&&(f.internalWeights+=this.weights[o]);continue}d in y||(y[d]=0),y[d]+=this.weights[o]}for(this.C=r,u=0,c=0;c<r;c++){f=e[c],v=f.inAdj,m=f.outAdj,c=+c,this.totalInWeights[c]=f.totalInWeights,this.totalOutWeights[c]=f.totalOutWeights,this.loops[c]=f.internalWeights,this.counts[c]=1,this.starts[c]=u,this.belongings[c]=c;for(d in m)this.neighborhood[u]=+d,this.weights[u]=m[d],a++,u++;this.offsets[c]=u;for(d in v)this.neighborhood[u]=+d,this.weights[u]=v[d],a++,u++}return this.starts[r]=a,this.E=a,this.U=0,this.level++,n};ke.prototype.modularity=function(){var e,n,t,r,a,i=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],r=this.starts[t],a=this.offsets[t];r<a;r++)n=this.belongings[this.neighborhood[r]],e===n&&(s[e]+=this.weights[r]);for(t=0;t<this.C;t++)i+=s[t]/o-this.totalInWeights[t]*this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return i};ke.prototype.delta=function(e,n,t,r,a){var i=this.M,o=this.totalInWeights[a],s=this.totalOutWeights[a],l=this.loops[e];return n+=l,t+=l,r/i-(t*o+n*s)*this.resolution/(i*i)};ke.prototype.deltaWithOwnCommunity=function(e,n,t,r,a){var i=this.M,o=this.totalInWeights[a],s=this.totalOutWeights[a],l=this.loops[e];return n+=l,t+=l,r/i-(t*(o-n)+n*(s-t))*this.resolution/(i*i)};ke.prototype.collect=Te.prototype.collect;ke.prototype.assign=Te.prototype.assign;ke.prototype[nh]=function(){var e={};Object.defineProperty(e,"constructor",{value:ke,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],r=this;return n.forEach(function(a){e[a]=r[a].slice(0,e.E)}),t.forEach(function(a){e[a]=r[a].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};ds.UndirectedLouvainIndex=Te;ds.DirectedLouvainIndex=ke});var dh=Ie((KS,ch)=>{var Ob=ls(),Bb=sn(),Wb=Hd(),ih=qd(),oh=Kd(),sh=Jd().createRandomIndex,lh=ah(),Ub=lh.UndirectedLouvainIndex,$b=lh.DirectedLouvainIndex,uh={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function gi(e,n,t){var r=e.get(n);typeof r>"u"&&(r=0),r+=t,e.set(n,r)}var Hb=1e-10;function pi(e,n,t,r,a){return Math.abs(r-a)<Hb?e===n?!1:t>e:r>a}function jb(e,n,t){var r=new Ub(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),a=sh(t.rng),i=!0,o=!0,s,l,u=new ih(Float64Array,r.C),c,d,f,g,p,y,v,m,x,b,T,S,E,A,w,_,D=0,P=0,R=[],L,k;for(t.fastLocalMoves&&(c=new oh(r.C));i;){if(b=r.C,i=!1,o=!0,t.fastLocalMoves){for(k=0,y=t.randomWalk?a(b):0,v=0;v<b;v++,y++)m=y%b,c.enqueue(m);for(;c.size!==0;){for(m=c.dequeue(),P++,T=0,u.clear(),s=r.belongings[m],d=r.starts[m],f=r.starts[m+1];d<f;d++)x=r.neighborhood[d],g=r.weights[d],l=r.belongings[x],T+=g,gi(u,l,g);for(A=r.fastDeltaWithOwnCommunity(m,T,u.get(s)||0,s),E=s,p=0;p<u.size;p++)l=u.dense[p],l!==s&&(S=u.vals[p],D++,_=r.fastDelta(m,T,S,l),w=pi(E,s,l,_,A),w&&(A=_,E=l));if(A<0){if(E=r.isolate(m,T),E===s)continue}else{if(E===s)continue;r.move(m,T,E)}for(i=!0,k++,d=r.starts[m],f=r.starts[m+1];d<f;d++)x=r.neighborhood[d],l=r.belongings[x],l!==E&&c.enqueue(x)}R.push(k)}else for(L=[],R.push(L);o;){for(o=!1,k=0,y=t.randomWalk?a(b):0,v=0;v<b;v++,y++){for(m=y%b,P++,T=0,u.clear(),s=r.belongings[m],d=r.starts[m],f=r.starts[m+1];d<f;d++)x=r.neighborhood[d],g=r.weights[d],l=r.belongings[x],T+=g,gi(u,l,g);for(A=r.fastDeltaWithOwnCommunity(m,T,u.get(s)||0,s),E=s,p=0;p<u.size;p++)l=u.dense[p],l!==s&&(S=u.vals[p],D++,_=r.fastDelta(m,T,S,l),w=pi(E,s,l,_,A),w&&(A=_,E=l));if(A<0){if(E=r.isolate(m,T),E===s)continue}else{if(E===s)continue;r.move(m,T,E)}o=!0,k++}L.push(k),i=o||i}i&&r.zoomOut()}var I={index:r,deltaComputations:D,nodesVisited:P,moves:R};return I}function Vb(e,n,t){var r=new $b(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),a=sh(t.rng),i=!0,o=!0,s,l,u=new ih(Float64Array,r.C),c,d,f,g,p,y,v,m,x,b,T,S,E,A,w,_,D,P,R,L=0,k=0,I=[],G,z;for(t.fastLocalMoves&&(c=new oh(r.C));i;){if(S=r.C,i=!1,o=!0,t.fastLocalMoves){for(z=0,m=t.randomWalk?a(S):0,x=0;x<S;x++,m++)b=m%S,c.enqueue(b);for(;c.size!==0;){for(b=c.dequeue(),k++,E=0,A=0,u.clear(),s=r.belongings[b],d=r.starts[b],f=r.starts[b+1],g=r.offsets[b];d<f;d++)p=d<g,T=r.neighborhood[d],y=r.weights[d],l=r.belongings[T],p?A+=y:E+=y,gi(u,l,y);for(D=r.deltaWithOwnCommunity(b,E,A,u.get(s)||0,s),_=s,v=0;v<u.size;v++)l=u.dense[v],l!==s&&(w=u.vals[v],L++,R=r.delta(b,E,A,w,l),P=pi(_,s,l,R,D),P&&(D=R,_=l));if(D<0){if(_=r.isolate(b,E,A),_===s)continue}else{if(_===s)continue;r.move(b,E,A,_)}for(i=!0,z++,d=r.starts[b],f=r.starts[b+1];d<f;d++)T=r.neighborhood[d],l=r.belongings[T],l!==_&&c.enqueue(T)}I.push(z)}else for(G=[],I.push(G);o;){for(o=!1,z=0,m=t.randomWalk?a(S):0,x=0;x<S;x++,m++){for(b=m%S,k++,E=0,A=0,u.clear(),s=r.belongings[b],d=r.starts[b],f=r.starts[b+1],g=r.offsets[b];d<f;d++)p=d<g,T=r.neighborhood[d],y=r.weights[d],l=r.belongings[T],p?A+=y:E+=y,gi(u,l,y);for(D=r.deltaWithOwnCommunity(b,E,A,u.get(s)||0,s),_=s,v=0;v<u.size;v++)l=u.dense[v],l!==s&&(w=u.vals[v],L++,R=r.delta(b,E,A,w,l),P=pi(_,s,l,R,D),P&&(D=R,_=l));if(D<0){if(_=r.isolate(b,E,A),_===s)continue}else{if(_===s)continue;r.move(b,E,A,_)}o=!0,z++}G.push(z),i=o||i}i&&r.zoomOut()}var M={index:r,deltaComputations:L,nodesVisited:k,moves:I};return M}function hs(e,n,t,r){if(!Bb(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var a=Wb(t);if(a==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");r=Ob(r,uh);var i=0;if(t.size===0){if(e){t.forEachNode(function(d){t.setNodeAttribute(d,r.nodeCommunityAttribute,i++)});return}var o={};return t.forEachNode(function(d){o[d]=i++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:r.resolution}:o}var s=a==="undirected"?jb:Vb,l=s(n,t,r),u=l.index;if(!n){if(e){u.assign(r.nodeCommunityAttribute);return}return u.collect()}var c={count:u.C,deltaComputations:l.deltaComputations,dendrogram:u.dendrogram,level:u.level,modularity:u.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:r.resolution};return e?(u.assign(r.nodeCommunityAttribute),c):(c.communities=u.collect(),c)}var mi=hs.bind(null,!1,!1);mi.assign=hs.bind(null,!0,!1);mi.detailed=hs.bind(null,!1,!0);mi.defaults=uh;ch.exports=mi});var Rl=Ue(zt(),1);function xg(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let r in arguments[n])e[r]=arguments[n][r];return e}var De=xg;typeof Object.assign=="function"&&(De=Object.assign);function Je(e,n,t,r){let a=e._nodes.get(n),i=null;return a&&(r==="mixed"?i=a.out&&a.out[t]||a.undirected&&a.undirected[t]:r==="directed"?i=a.out&&a.out[t]:i=a.undirected&&a.undirected[t]),i}function Pe(e){return typeof e=="object"&&e!==null}function Dl(e){let n;for(n in e)return!1;return!0}function Qe(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function lt(e,n,t){let r={enumerable:!0,configurable:!0};typeof t=="function"?r.get=t:(r.value=t,r.writable=!1),Object.defineProperty(e,n,r)}function wl(e){return!(!Pe(e)||e.attributes&&!Array.isArray(e.attributes))}function Sg(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function kt(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let r=null;do{if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(r=n.next(),r.done){n=null;continue}break}while(!0);return r}}}function kn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var lr=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class e extends lr{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},H=class e extends lr{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},J=class e extends lr{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function Cl(e,n){this.key=e,this.attributes=n,this.clear()}Cl.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Ll(e,n){this.key=e,this.attributes=n,this.clear()}Ll.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Pl(e,n){this.key=e,this.attributes=n,this.clear()}Pl.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Rn(e,n,t,r,a){this.key=n,this.attributes=a,this.undirected=e,this.source=t,this.target=r}Rn.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,r=this.target.key;this.source[e][r]=this,!(this.undirected&&t===r)&&(this.target[n][t]=this)};Rn.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,r=this.target.key;this.undirected&&(e=n="undirected");let a=this.source[e],i=a[r];if(typeof i>"u"){a[r]=this,this.undirected&&t===r||(this.target[n][t]=this);return}i.previous=this,this.next=i,a[r]=this,this.target[n][t]=this};Rn.prototype.detach=function(){let e=this.source.key,n=this.target.key,t="out",r="in";this.undirected&&(t=r="undirected"),delete this.source[t][n],delete this.target[r][e]};Rn.prototype.detachMulti=function(){let e=this.source.key,n=this.target.key,t="out",r="in";this.undirected&&(t=r="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[r][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[r][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Il=0,Fl=1,_g=2,Ml=3;function Rt(e,n,t,r,a,i,o){let s,l,u,c;if(r=""+r,t===Il){if(s=e._nodes.get(r),!s)throw new H(`Graph.${n}: could not find the "${r}" node in the graph.`);u=a,c=i}else if(t===Ml){if(a=""+a,l=e._edges.get(a),!l)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(r===d)s=l.target;else if(r===f)s=l.source;else throw new H(`Graph.${n}: the "${r}" node is not attached to the "${a}" edge (${d}, ${f}).`);u=i,c=o}else{if(l=e._edges.get(r),!l)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`);t===Fl?s=l.source:s=l.target,u=a,c=i}return[s,u,c]}function Tg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);return o.attributes[s]}}function Eg(e,n,t){e.prototype[n]=function(r,a){let[i]=Rt(this,n,t,r,a);return i.attributes}}function wg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);return o.attributes.hasOwnProperty(s)}}function Ag(e,n,t){e.prototype[n]=function(r,a,i,o){let[s,l,u]=Rt(this,n,t,r,a,i,o);return s.attributes[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function kg(e,n,t){e.prototype[n]=function(r,a,i,o){let[s,l,u]=Rt(this,n,t,r,a,i,o);if(typeof u!="function")throw new q(`Graph.${n}: updater should be a function.`);let c=s.attributes,d=u(c[l]);return c[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Rg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Dg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);if(!Pe(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Cg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);if(!Pe(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return De(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Lg(e,n,t){e.prototype[n]=function(r,a,i){let[o,s]=Rt(this,n,t,r,a,i);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Pg=[{name:e=>`get${e}Attribute`,attacher:Tg},{name:e=>`get${e}Attributes`,attacher:Eg},{name:e=>`has${e}Attribute`,attacher:wg},{name:e=>`set${e}Attribute`,attacher:Ag},{name:e=>`update${e}Attribute`,attacher:kg},{name:e=>`remove${e}Attribute`,attacher:Rg},{name:e=>`replace${e}Attributes`,attacher:Dg},{name:e=>`merge${e}Attributes`,attacher:Cg},{name:e=>`update${e}Attributes`,attacher:Lg}];function Ig(e){Pg.forEach(function({name:n,attacher:t}){t(e,n("Node"),Il),t(e,n("Source"),Fl),t(e,n("Target"),_g),t(e,n("Opposite"),Ml)})}function Fg(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}return i.attributes[a]}}function Mg(e,n,t){e.prototype[n]=function(r){let a;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,o=""+arguments[1];if(a=Je(this,i,o,t),!a)throw new H(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,a=this._edges.get(r),!a)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}return a.attributes}}function Ng(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}return i.attributes.hasOwnProperty(a)}}function zg(e,n,t){e.prototype[n]=function(r,a,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+r,l=""+a;if(a=arguments[2],i=arguments[3],o=Je(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,o=this._edges.get(r),!o)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}return o.attributes[a]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:a}),this}}function Gg(e,n,t){e.prototype[n]=function(r,a,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+r,l=""+a;if(a=arguments[2],i=arguments[3],o=Je(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,o=this._edges.get(r),!o)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[a]=i(o.attributes[a]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:a}),this}}function Og(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}return delete i.attributes[a],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:a}),this}}function Bg(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}if(!Pe(a))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=a,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Wg(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}if(!Pe(a))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return De(i.attributes,a),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:a}),this}}function Ug(e,n,t){e.prototype[n]=function(r,a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new J(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new J(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+r,s=""+a;if(a=arguments[2],i=Je(this,o,s,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new J(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new H(`Graph.${n}: could not find the "${r}" edge in the graph.`)}if(typeof a!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return i.attributes=a(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var $g=[{name:e=>`get${e}Attribute`,attacher:Fg},{name:e=>`get${e}Attributes`,attacher:Mg},{name:e=>`has${e}Attribute`,attacher:Ng},{name:e=>`set${e}Attribute`,attacher:zg},{name:e=>`update${e}Attribute`,attacher:Gg},{name:e=>`remove${e}Attribute`,attacher:Og},{name:e=>`replace${e}Attributes`,attacher:Bg},{name:e=>`merge${e}Attributes`,attacher:Wg},{name:e=>`update${e}Attributes`,attacher:Ug}];function Hg(e){$g.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var jg=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Vg(e,n,t,r){let a=!1;for(let i in n){if(i===r)continue;let o=n[i];if(a=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&a)return o.key}}function qg(e,n,t,r){let a,i,o,s=!1;for(let l in n)if(l!==r){a=n[l];do{if(i=a.source,o=a.target,s=t(a.key,a.attributes,i.key,o.key,i.attributes,o.attributes,a.undirected),e&&s)return a.key;a=a.next}while(a!==void 0)}}function Vi(e,n){let t=Object.keys(e),r=t.length,a,i=0;return{[Symbol.iterator](){return this},next(){do if(a)a=a.next;else{if(i>=r)return{done:!0};let o=t[i++];if(o===n){a=void 0;continue}a=e[o]}while(!a);return{done:!1,value:{edge:a.key,attributes:a.attributes,source:a.source.key,target:a.target.key,sourceAttributes:a.source.attributes,targetAttributes:a.target.attributes,undirected:a.undirected}}}}}function Xg(e,n,t,r){let a=n[t];if(!a)return;let i=a.source,o=a.target;if(r(a.key,a.attributes,i.key,o.key,i.attributes,o.attributes,a.undirected)&&e)return a.key}function Kg(e,n,t,r){let a=n[t];if(!a)return;let i=!1;do{if(i=r(a.key,a.attributes,a.source.key,a.target.key,a.source.attributes,a.target.attributes,a.undirected),e&&i)return a.key;a=a.next}while(a!==void 0)}function qi(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let a={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:a}}};let r=!1;return{[Symbol.iterator](){return this},next(){return r===!0?{done:!0}:(r=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function Yg(e,n){if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,r=new Array(t),a=n==="undirected",i=e._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===a&&(r[o++]=l.key);return r}function Nl(e,n,t,r){if(n.size===0)return;let a=t!=="mixed"&&t!==n.type,i=t==="undirected",o,s,l=!1,u=n._edges.values();for(;o=u.next(),o.done!==!0;){if(s=o.value,a&&s.undirected!==i)continue;let{key:c,attributes:d,source:f,target:g}=s;if(l=r(c,d,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return c}}function Zg(e,n){if(e.size===0)return kn();let t=n!=="mixed"&&n!==e.type,r=n==="undirected",a=e._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=a.next(),i.done)return i;if(o=i.value,!(t&&o.undirected!==r))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function Xi(e,n,t,r,a,i){let o=n?qg:Vg,s;if(t!=="undirected"&&(r!=="out"&&(s=o(e,a.in,i),e&&s)||r!=="in"&&(s=o(e,a.out,i,r?void 0:a.key),e&&s))||t!=="directed"&&(s=o(e,a.undirected,i),e&&s))return s}function Qg(e,n,t,r){let a=[];return Xi(!1,e,n,t,r,function(i){a.push(i)}),a}function Jg(e,n,t){let r=kn();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(r=kt(r,Vi(t.in))),n!=="in"&&typeof t.out<"u"&&(r=kt(r,Vi(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(r=kt(r,Vi(t.undirected))),r}function Ki(e,n,t,r,a,i,o){let s=t?Kg:Xg,l;if(n!=="undirected"&&(typeof a.in<"u"&&r!=="out"&&(l=s(e,a.in,i,o),e&&l)||typeof a.out<"u"&&r!=="in"&&(r||a.key!==i)&&(l=s(e,a.out,i,o),e&&l))||n!=="directed"&&typeof a.undirected<"u"&&(l=s(e,a.undirected,i,o),e&&l))return l}function ep(e,n,t,r,a){let i=[];return Ki(!1,e,n,t,r,a,function(o){i.push(o)}),i}function tp(e,n,t,r){let a=kn();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&r in t.in&&(a=kt(a,qi(t.in,r))),typeof t.out<"u"&&n!=="in"&&r in t.out&&(n||t.key!==r)&&(a=kt(a,qi(t.out,r)))),e!=="directed"&&typeof t.undirected<"u"&&r in t.undirected&&(a=kt(a,qi(t.undirected,r))),a}function np(e,n){let{name:t,type:r,direction:a}=n;e.prototype[t]=function(i,o){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return[];if(!arguments.length)return Yg(this,r);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new H(`Graph.${t}: could not find the "${i}" node in the graph.`);return Qg(this.multi,r==="mixed"?this.type:r,a,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new H(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new H(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return ep(r,this.multi,a,s,o)}throw new q(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function rp(e,n){let{name:t,type:r,direction:a}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(u,c,d){if(!(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)){if(arguments.length===1)return d=u,Nl(!1,this,r,d);if(arguments.length===2){u=""+u,d=c;let f=this._nodes.get(u);if(typeof f>"u")throw new H(`Graph.${i}: could not find the "${u}" node in the graph.`);return Xi(!1,this.multi,r==="mixed"?this.type:r,a,f,d)}if(arguments.length===3){u=""+u,c=""+c;let f=this._nodes.get(u);if(!f)throw new H(`Graph.${i}:  could not find the "${u}" source node in the graph.`);if(!this._nodes.has(c))throw new H(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return Ki(!1,r,this.multi,a,f,c,d)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let u=Array.prototype.slice.call(arguments),c=u.pop(),d;if(u.length===0){let f=0;r!=="directed"&&(f+=this.undirectedSize),r!=="undirected"&&(f+=this.directedSize),d=new Array(f);let g=0;u.push((p,y,v,m,x,b,T)=>{d[g++]=c(p,y,v,m,x,b,T)})}else d=[],u.push((f,g,p,y,v,m,x)=>{d.push(c(f,g,p,y,v,m,x))});return this[i].apply(this,u),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let u=Array.prototype.slice.call(arguments),c=u.pop(),d=[];return u.push((f,g,p,y,v,m,x)=>{c(f,g,p,y,v,m,x)&&d.push(f)}),this[i].apply(this,u),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let u=Array.prototype.slice.call(arguments);if(u.length<2||u.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${u.length}).`);if(typeof u[u.length-1]=="function"&&typeof u[u.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let c,d;u.length===2?(c=u[0],d=u[1],u=[]):u.length===3?(c=u[1],d=u[2],u=[u[0]]):u.length===4&&(c=u[2],d=u[3],u=[u[0],u[1]]);let f=d;return u.push((g,p,y,v,m,x,b)=>{f=c(f,g,p,y,v,m,x,b)}),this[i].apply(this,u),f}}function ap(e,n){let{name:t,type:r,direction:a}=n,i="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(l,u,c){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return!1;if(arguments.length===1)return c=l,Nl(!0,this,r,c);if(arguments.length===2){l=""+l,c=u;let d=this._nodes.get(l);if(typeof d>"u")throw new H(`Graph.${i}: could not find the "${l}" node in the graph.`);return Xi(!0,this.multi,r==="mixed"?this.type:r,a,d,c)}if(arguments.length===3){l=""+l,u=""+u;let d=this._nodes.get(l);if(!d)throw new H(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(u))throw new H(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return Ki(!0,r,this.multi,a,d,u,c)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((d,f,g,p,y,v,m)=>u(d,f,g,p,y,v,m)),!!this[i].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((d,f,g,p,y,v,m)=>!u(d,f,g,p,y,v,m)),!this[i].apply(this,l)}}function ip(e,n){let{name:t,type:r,direction:a}=n,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o,s){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return kn();if(!arguments.length)return Zg(this,r);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return Jg(r,a,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new H(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return tp(r,a,l,s)}throw new q(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function op(e){jg.forEach(n=>{np(e,n),rp(e,n),ap(e,n),ip(e,n)})}var sp=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function ca(){this.A=null,this.B=null}ca.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};ca.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function or(e,n,t,r,a){for(let i in r){let o=r[i],s=o.source,l=o.target,u=s===t?l:s;if(n&&n.has(u.key))continue;let c=a(u.key,u.attributes);if(e&&c)return u.key}}function Yi(e,n,t,r,a){if(n!=="mixed"){if(n==="undirected")return or(e,null,r,r.undirected,a);if(typeof t=="string")return or(e,null,r,r[t],a)}let i=new ca,o;if(n!=="undirected"){if(t!=="out"){if(o=or(e,null,r,r.in,a),e&&o)return o;i.wrap(r.in)}if(t!=="in"){if(o=or(e,i,r,r.out,a),e&&o)return o;i.wrap(r.out)}}if(n!=="directed"&&(o=or(e,i,r,r.undirected,a),e&&o))return o}function lp(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let r=[];return Yi(!1,e,n,t,function(a){r.push(a)}),r}function sr(e,n,t){let r=Object.keys(t),a=r.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=a)return e&&e.wrap(t),{done:!0};let s=t[r[i++]],l=s.source,u=s.target;if(o=l===n?u:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function up(e,n,t){if(e!=="mixed"){if(e==="undirected")return sr(null,t,t.undirected);if(typeof n=="string")return sr(null,t,t[n])}let r=kn(),a=new ca;return e!=="undirected"&&(n!=="out"&&(r=kt(r,sr(a,t,t.in))),n!=="in"&&(r=kt(r,sr(a,t,t.out)))),e!=="directed"&&(r=kt(r,sr(a,t,t.undirected))),r}function cp(e,n){let{name:t,type:r,direction:a}=n;e.prototype[t]=function(i){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new H(`Graph.${t}: could not find the "${i}" node in the graph.`);return lp(r==="mixed"?this.type:r,a,o)}}function dp(e,n){let{name:t,type:r,direction:a}=n,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[i]=function(u,c){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return;u=""+u;let d=this._nodes.get(u);if(typeof d>"u")throw new H(`Graph.${i}: could not find the "${u}" node in the graph.`);Yi(!1,r==="mixed"?this.type:r,a,d,c)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(u,c){let d=[];return this[i](u,(f,g)=>{d.push(c(f,g))}),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(u,c){let d=[];return this[i](u,(f,g)=>{c(f,g)&&d.push(f)}),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(u,c,d){if(arguments.length<3)throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[i](u,(g,p)=>{f=c(f,g,p)}),f}}function hp(e,n){let{name:t,type:r,direction:a}=n,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;e.prototype[o]=function(u,c){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return;u=""+u;let d=this._nodes.get(u);if(typeof d>"u")throw new H(`Graph.${o}: could not find the "${u}" node in the graph.`);return Yi(!0,r==="mixed"?this.type:r,a,d,c)};let s="some"+i;e.prototype[s]=function(u,c){return!!this[o](u,c)};let l="every"+i;e.prototype[l]=function(u,c){return!this[o](u,(f,g)=>!c(f,g))}}function fp(e,n){let{name:t,type:r,direction:a}=n,i=t.slice(0,-1)+"Entries";e.prototype[i]=function(o){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return kn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new H(`Graph.${i}: could not find the "${o}" node in the graph.`);return up(r==="mixed"?this.type:r,a,s)}}function gp(e){sp.forEach(n=>{cp(e,n),dp(e,n),hp(e,n),fp(e,n)})}function aa(e,n,t,r,a){let i=r._nodes.values(),o=r.type,s,l,u,c,d,f,g;for(;s=i.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){c=l.out;for(u in c){d=c[u];do{if(f=d.target,p=!0,g=a(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){c=l.undirected;for(u in c)if(!(n&&l.key>u)){d=c[u];do{if(f=d.target,f.key!==u&&(f=d.source),p=!0,g=a(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(t&&!p&&(g=a(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function pp(e,n){let t={key:e};return Dl(n.attributes)||(t.attributes=De({},n.attributes)),t}function mp(e,n,t){let r={key:n,source:t.source.key,target:t.target.key};return Dl(t.attributes)||(r.attributes=De({},t.attributes)),e==="mixed"&&t.undirected&&(r.undirected=!0),r}function vp(e){if(!Pe(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Pe(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function yp(e){if(!Pe(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Pe(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var bp=Sg(),xp=new Set(["directed","undirected","mixed"]),Al=new Set(["domain","_events","_eventsCount","_maxListeners"]),Sp=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],_p={allowSelfLoops:!0,multi:!1,type:"mixed"};function Tp(e,n,t){if(t&&!Pe(t))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new J(`Graph.addNode: the "${n}" node already exist in the graph.`);let r=new e.NodeDataClass(n,t);return e._nodes.set(n,r),e.emit("nodeAdded",{key:n,attributes:t}),r}function kl(e,n,t){let r=new e.NodeDataClass(n,t);return e._nodes.set(n,r),e.emit("nodeAdded",{key:n,attributes:t}),r}function zl(e,n,t,r,a,i,o,s){if(!r&&e.type==="undirected")throw new J(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(r&&e.type==="directed")throw new J(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Pe(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!e.allowSelfLoops&&i===o)throw new J(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(i),u=e._nodes.get(o);if(!l)throw new H(`Graph.${n}: source node "${i}" not found.`);if(!u)throw new H(`Graph.${n}: target node "${o}" not found.`);let c={key:null,undirected:r,source:i,target:o,attributes:s};if(t)a=e._edgeKeyGenerator();else if(a=""+a,e._edges.has(a))throw new J(`Graph.${n}: the "${a}" edge already exists in the graph.`);if(!e.multi&&(r?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new J(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Rn(r,a,l,u,s);e._edges.set(a,d);let f=i===o;return r?(l.undirectedDegree++,u.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,u.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),r?e._undirectedSize++:e._directedSize++,c.key=a,e.emit("edgeAdded",c),a}function Ep(e,n,t,r,a,i,o,s,l){if(!r&&e.type==="undirected")throw new J(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(r&&e.type==="directed")throw new J(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Pe(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let u;if(l&&(u=s,s=void 0),!e.allowSelfLoops&&i===o)throw new J(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let c=e._nodes.get(i),d=e._nodes.get(o),f,g;if(!t&&(f=e._edges.get(a),f)){if((f.source.key!==i||f.target.key!==o)&&(!r||f.source.key!==o||f.target.key!==i))throw new J(`Graph.${n}: inconsistency detected when attempting to merge the "${a}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&c&&(g=r?c.undirected[o]:c.out[o]),g){let x=[g.key,!1,!1,!1];if(l?!u:!s)return x;if(l){let b=g.attributes;g.attributes=u(b),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else De(g.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return x}s=s||{},l&&u&&(s=u(s));let p={key:null,undirected:r,source:i,target:o,attributes:s};if(t)a=e._edgeKeyGenerator();else if(a=""+a,e._edges.has(a))throw new J(`Graph.${n}: the "${a}" edge already exists in the graph.`);let y=!1,v=!1;c||(c=kl(e,i,{}),y=!0,i===o&&(d=c,v=!0)),d||(d=kl(e,o,{}),v=!0),f=new Rn(r,a,c,d,s),e._edges.set(a,f);let m=i===o;return r?(c.undirectedDegree++,d.undirectedDegree++,m&&(c.undirectedLoops++,e._undirectedSelfLoopCount++)):(c.outDegree++,d.inDegree++,m&&(c.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),r?e._undirectedSize++:e._directedSize++,p.key=a,e.emit("edgeAdded",p),[a,!0,y,v]}function An(e,n){e._edges.delete(n.key);let{source:t,target:r,attributes:a}=n,i=n.undirected,o=t===r;i?(t.undirectedDegree--,r.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,r.inDegree--,o&&(t.directedLoops--,e._directedSelfLoopCount--)),e.multi?n.detachMulti():n.detach(),i?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:a,source:t.key,target:r.key,undirected:i})}var de=class e extends Rl.EventEmitter{constructor(n){if(super(),n=De({},_p,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!xp.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?Cl:n.type==="directed"?Ll:Pl;Qe(this,"NodeDataClass",t);let r="geid_"+bp()+"_",a=0,i=()=>{let o;do o=r+a++;while(this._edges.has(o));return o};Qe(this,"_attributes",{}),Qe(this,"_nodes",new Map),Qe(this,"_edges",new Map),Qe(this,"_directedSize",0),Qe(this,"_undirectedSize",0),Qe(this,"_directedSelfLoopCount",0),Qe(this,"_undirectedSelfLoopCount",0),Qe(this,"_edgeKeyGenerator",i),Qe(this,"_options",n),Al.forEach(o=>Qe(this,o,this[o])),lt(this,"order",()=>this._nodes.size),lt(this,"size",()=>this._edges.size),lt(this,"directedSize",()=>this._directedSize),lt(this,"undirectedSize",()=>this._undirectedSize),lt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),lt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),lt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),lt(this,"multi",this._options.multi),lt(this,"type",this._options.type),lt(this,"allowSelfLoops",this._options.allowSelfLoops),lt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let r=""+n,a=this._edges.get(r);return!!a&&!a.undirected}else if(arguments.length===2){n=""+n,t=""+t;let r=this._nodes.get(n);return r?r.out.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let r=""+n,a=this._edges.get(r);return!!a&&a.undirected}else if(arguments.length===2){n=""+n,t=""+t;let r=this._nodes.get(n);return r?r.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let r=""+n;return this._edges.has(r)}else if(arguments.length===2){n=""+n,t=""+t;let r=this._nodes.get(n);return r?typeof r.out<"u"&&r.out.hasOwnProperty(t)||typeof r.undirected<"u"&&r.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new J("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let r=this._nodes.get(n);if(!r)throw new H(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let a=r.out&&r.out[t]||void 0;if(a)return a.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new J("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let r=this._nodes.get(n);if(!r)throw new H(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let a=r.undirected&&r.undirected[t]||void 0;if(a)return a.key}edge(n,t){if(this.multi)throw new J("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.edge: could not find the "${t}" target node in the graph.`);let a=r.out&&r.out[t]||r.undirected&&r.undirected[t]||void 0;if(a)return a.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in r.in||t in r.out}areOutNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in r.out}areInNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in r.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in r.undirected}areNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in r.in||t in r.out)||this.type!=="directed"&&t in r.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in r.in||this.type!=="directed"&&t in r.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let r=this._nodes.get(n);if(!r)throw new H(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in r.out||this.type!=="directed"&&t in r.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=t.undirectedDegree),this.type!=="undirected"&&(r+=t.inDegree),r}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=t.undirectedDegree),this.type!=="undirected"&&(r+=t.outDegree),r}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degree: could not find the "${n}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=t.undirectedDegree),this.type!=="undirected"&&(r+=t.inDegree+t.outDegree),r}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let r=0,a=0;return this.type!=="directed"&&(r+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(r+=t.inDegree,a+=t.directedLoops),r-a}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let r=0,a=0;return this.type!=="directed"&&(r+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(r+=t.outDegree,a+=t.directedLoops),r-a}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let r=0,a=0;return this.type!=="directed"&&(r+=t.undirectedDegree,a+=t.undirectedLoops*2),this.type!=="undirected"&&(r+=t.inDegree+t.outDegree,a+=t.directedLoops*2),r-a}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let r=this._edges.get(t);if(!r)throw new H(`Graph.opposite: could not find the "${t}" edge in the graph.`);let a=r.source.key,i=r.target.key;if(n===a)return i;if(n===i)return a;throw new H(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${a}, ${i}).`)}hasExtremity(n,t){n=""+n,t=""+t;let r=this._edges.get(n);if(!r)throw new H(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return r.source.key===t||r.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return Tp(this,n,t).key}mergeNode(n,t){if(t&&!Pe(t))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let r=this._nodes.get(n);return r?(t&&(De(r.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:r.attributes,data:t})),[n,!1]):(r=new this.NodeDataClass(n,t),this._nodes.set(n,r),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let r=this._nodes.get(n);if(r){if(t){let i=r.attributes;r.attributes=t(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:r.attributes})}return[n,!1]}let a=t?t({}):{};return r=new this.NodeDataClass(n,a),this._nodes.set(n,r),this.emit("nodeAdded",{key:n,attributes:a}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.dropNode: could not find the "${n}" node in the graph.`);let r;if(this.type!=="undirected"){for(let a in t.out){r=t.out[a];do An(this,r),r=r.next;while(r)}for(let a in t.in){r=t.in[a];do An(this,r),r=r.next;while(r)}}if(this.type!=="directed")for(let a in t.undirected){r=t.undirected[a];do An(this,r),r=r.next;while(r)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let r=""+arguments[0],a=""+arguments[1];if(t=Je(this,r,a,this.type),!t)throw new H(`Graph.dropEdge: could not find the "${r}" -> "${a}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new H(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return An(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new J("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new J("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let r=Je(this,n,t,"directed");if(!r)throw new H(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return An(this,r),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new J("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new J("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let r=Je(this,n,t,"undirected");if(!r)throw new H(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return An(this,r),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new q("Graph.updateAttribute: updater should be a function.");let r=this._attributes[n];return this._attributes[n]=t(r),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Pe(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Pe(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return De(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!wl(t))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let r=this._nodes.values(),a,i;for(;a=r.next(),a.done!==!0;)i=a.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!wl(t))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let r=this._edges.values(),a,i,o,s;for(;a=r.next(),a.done!==!0;)i=a.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");aa(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");aa(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");aa(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");aa(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),r,a;for(;r=t.next(),r.done!==!0;)a=r.value,n(a.key,a.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let t=this._nodes.values(),r,a;for(;r=t.next(),r.done!==!0;)if(a=r.value,n(a.key,a.attributes))return a.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),r,a,i=new Array(this.order),o=0;for(;r=t.next(),r.done!==!0;)a=r.value,i[o++]=n(a.key,a.attributes);return i}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let t=this._nodes.values(),r,a;for(;r=t.next(),r.done!==!0;)if(a=r.value,n(a.key,a.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new q("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),r,a;for(;r=t.next(),r.done!==!0;)if(a=r.value,!n(a.key,a.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),r,a,i=[];for(;r=t.next(),r.done!==!0;)a=r.value,n(a.key,a.attributes)&&i.push(a.key);return i}reduceNodes(n,t){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let r=t,a=this._nodes.values(),i,o;for(;i=a.next(),i.done!==!0;)o=i.value,r=n(r,o.key,o.attributes);return r}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let r=t.value;return{value:{node:r.key,attributes:r.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((a,i)=>{n[t++]=pp(i,a)});let r=new Array(this._edges.size);return t=0,this._edges.forEach((a,i)=>{r[t++]=mp(this.type,i,a)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:r}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,u)=>{t?this.mergeNode(l,u):this.addNode(l,u)}),n.forEachEdge((l,u,c,d,f,g,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,c,d,u):this.mergeDirectedEdgeWithKey(l,c,d,u):p?this.addUndirectedEdgeWithKey(l,c,d,u):this.addDirectedEdgeWithKey(l,c,d,u)}),this;if(!Pe(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Pe(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let r,a,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new q("Graph.import: invalid nodes. Expecting an array.");for(r=0,a=i.length;r<a;r++){o=i[r],vp(o);let{key:l,attributes:u}=o;t?this.mergeNode(l,u):this.addNode(l,u)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new q("Graph.import: invalid edges. Expecting an array.");for(r=0,a=i.length;r<a;r++){s=i[r],yp(s);let{source:u,target:c,attributes:d,undirected:f=l}=s,g;"key"in s?(g=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,u,c,d)):(g=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,u,c,d))}}return this}nullCopy(n){let t=new e(De({},this._options,n));return t.replaceAttributes(De({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this._nodes.forEach((r,a)=>{let i=De({},r.attributes);r=new t.NodeDataClass(a,i),t._nodes.set(a,r)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new J(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new J("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new J("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),r=this._edges.values(),a,i;for(;a=r.next(),a.done!==!0;)i=a.value,zl(t,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,De({},i.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});let t={},r={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",u=i.source.key,c=i.target.key,d;i.undirected&&u>c&&(d=u,u=c,c=d);let f=`(${u})${s}(${c})`;o.startsWith("geid_")?this.multi&&(typeof r[f]>"u"?r[f]=0:r[f]++,l+=`${r[f]}. `):l+=`[${o}]: `,l+=f,t[l]=i.attributes});let a={};for(let i in this)this.hasOwnProperty(i)&&!Al.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(a[i]=this[i]);return a.attributes=this._attributes,a.nodes=n,a.edges=t,Qe(a,"constructor",this.constructor),a}};typeof Symbol<"u"&&(de.prototype[Symbol.for("nodejs.util.inspect.custom")]=de.prototype.inspect);Sp.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),r=n==="add"?zl:Ep;e.generateKey?de.prototype[t]=function(a,i,o){return r(this,t,!0,(e.type||this.type)==="undirected",null,a,i,o,n==="update")}:de.prototype[t]=function(a,i,o,s){return r(this,t,!1,(e.type||this.type)==="undirected",a,i,o,s,n==="update")}})});Ig(de);Hg(de);op(de);gp(de);var ia=class extends de{constructor(n){let t=De({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},oa=class extends de{constructor(n){let t=De({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},sa=class extends de{constructor(n){let t=De({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},la=class extends de{constructor(n){let t=De({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},ua=class extends de{constructor(n){let t=De({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function Dn(e){e.from=function(n,t){let r=De({},n.options,t),a=new e(r);return a.import(n),a}}Dn(de);Dn(ia);Dn(oa);Dn(sa);Dn(la);Dn(ua);de.Graph=de;de.DirectedGraph=ia;de.UndirectedGraph=oa;de.MultiGraph=sa;de.MultiDirectedGraph=la;de.MultiUndirectedGraph=ua;de.InvalidArgumentsGraphError=q;de.NotFoundGraphError=H;de.UsageGraphError=J;function ha(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function fa(e,n){if(e){if(typeof e=="string")return ha(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?ha(e,n):void 0}}function wp(e){if(Array.isArray(e))return e}function Ap(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var r,a,i,o,s=[],l=!0,u=!1;try{if(i=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(r=i.call(t)).done)&&(s.push(r.value),s.length!==n);l=!0);}catch(c){u=!0,a=c}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(u)throw a}}return s}}function kp(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function oe(e,n){return wp(e)||Ap(e,n)||fa(e,n)||kp()}function U(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=fa(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(l){throw l},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function $e(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function cr(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function Zi(e,n){var t=Math.sin(n),r=Math.cos(n);return e[0]=r,e[1]=t,e[3]=-t,e[4]=r,e}function Qi(e,n,t){return e[6]=n,e[7]=t,e}function Dt(e,n){var t=e[0],r=e[1],a=e[2],i=e[3],o=e[4],s=e[5],l=e[6],u=e[7],c=e[8],d=n[0],f=n[1],g=n[2],p=n[3],y=n[4],v=n[5],m=n[6],x=n[7],b=n[8];return e[0]=d*t+f*i+g*l,e[1]=d*r+f*o+g*u,e[2]=d*a+f*s+g*c,e[3]=p*t+y*i+v*l,e[4]=p*r+y*o+v*u,e[5]=p*a+y*s+v*c,e[6]=m*t+x*i+b*l,e[7]=m*r+x*o+b*u,e[8]=m*a+x*s+b*c,e}function ga(e,n){var t=Math.cos(n),r=Math.sin(n);return{x:t*e.x+r*e.y,y:-r*e.x+t*e.y}}function nn(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=e[0],a=e[1],i=e[3],o=e[4],s=e[6],l=e[7],u=n.x,c=n.y;return{x:u*r+c*i+s*t,y:u*a+c*o+l*t}}function Gl(e,n){var t=e.height/e.width,r=n.height/n.width;return t<1&&r>1||t>1&&r<1?1:Math.min(Math.max(r,1/r),Math.max(1/t,t))}function Ct(e,n,t,r,a){var i=e.angle,o=e.ratio,s=e.x,l=e.y,u=n.width,c=n.height,d=$e(),f=Math.min(u,c)-2*r,g=Gl(n,t);return a?(Dt(d,Qi($e(),s,l)),Dt(d,cr($e(),o)),Dt(d,Zi($e(),i)),Dt(d,cr($e(),u/f/2/g,c/f/2/g))):(Dt(d,cr($e(),2*(f/u)*g,2*(f/c)*g)),Dt(d,Zi($e(),-i)),Dt(d,cr($e(),1/o)),Dt(d,Qi($e(),-s,-l))),d}function Ji(e,n,t){var r=nn(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),a=r.x,i=r.y;return 1/Math.sqrt(Math.pow(a,2)+Math.pow(i,2))/t.width}function pa(e,n,t,r,a){var i=Math.floor(n/a*r),o=Math.floor(e.drawingBufferHeight/a-t/a*r);return[i,o]}var Cn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Ol=new Int8Array(4),da=new Int32Array(Ol.buffer,0,1),Bl=new Float32Array(Ol.buffer,0,1),Rp=/^\s*rgba?\s*\(/,Dp=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function dr(e){var n=0,t=0,r=0,a=1,i=e.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Cn)return dr(Cn[i]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),r=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),r=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(a=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(Rp.test(e)){var o=e.match(Dp);o&&(n=+o[1],t=+o[2],r=+o[3],o[4]&&(a=+o[4]))}return{r:n,g:t,b:r,a}}function hr(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=dr(e),r=t.r,a=t.g,i=t.b,o=t.a;return n?[r/255*o,a/255*o,i/255*o,o]:[r/255,a/255,i/255,o]}var Ln={};for(ur in Cn)Ln[ur]=He(Cn[ur]),Ln[Cn[ur]]=Ln[ur];var ur;function Wl(e,n,t,r,a){return da[0]=r<<24|t<<16|n<<8|e,a&&(da[0]=da[0]&4278190079),Bl[0]}function He(e){if(e=e.toLowerCase(),typeof Ln[e]<"u")return Ln[e];var n=dr(e),t=n.r,r=n.g,a=n.b,i=n.a;i=i*255|0;var o=Wl(t,r,a,i,!0);return Ln[e]=o,o}function Lt(e,n){Bl[0]=He(e);var t=da[0];n&&(t=t|16777216);var r=t&255,a=t>>8&255,i=t>>16&255,o=t>>24&255;return[r,a,i,o]}function rn(e){var n=e>>>8&255,t=e>>>16&255,r=e>>>24&255,a=e&255;return(a<<24|r<<16|t<<8|n)>>>0}function ma(e,n,t,r){return(t<<24|n<<16|e<<8|r)>>>0}function eo(e,n,t,r,a,i){var o=pa(e,t,r,a,i),s=oe(o,2),l=s[0],u=s[1],c=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,u,1,1,e.RGBA,e.UNSIGNED_BYTE,c);var d=oe(c,4),f=d[0],g=d[1],p=d[2],y=d[3];return[f,g,p,y]}function to(e){var n=dr(e),t=n.r,r=n.g,a=n.b,i=n.a,o=(t/255).toFixed(6),s=(r/255).toFixed(6),l=(a/255).toFixed(6),u=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(u,")")}function Cp(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var r=t.call(e,n||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Hl(e){var n=Cp(e,"string");return typeof n=="symbol"?n:n+""}function C(e,n,t){return(n=Hl(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Ul(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),t.push.apply(t,r)}return t}function $(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Ul(Object(t),!0).forEach(function(r){C(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Ul(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function ae(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function $l(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,Hl(r.key),r)}}function ie(e,n,t){return n&&$l(e.prototype,n),t&&$l(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function an(e){return an=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},an(e)}function jl(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(jl=function(){return!!e})()}function Lp(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Pp(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Lp(e)}function ye(e,n,t){return n=an(n),Pp(e,jl()?Reflect.construct(n,t||[],an(e).constructor):n.apply(e,t))}function no(e,n){return no=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,r){return t.__proto__=r,t},no(e,n)}function be(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&no(e,n)}function Ip(e){if(Array.isArray(e))return ha(e)}function Fp(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Mp(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return Ip(e)||Fp(e)||fa(e)||Mp()}function re(e){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},re(e)}function ut(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Gt(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function fr(e){var n,t=WebGL2RenderingContext,r=t.UNSIGNED_BYTE,a=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!ut(a)){var i=a,o=`
vec4 layer_fill() {
  return `.concat(to(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=a.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:r,normalized:!0,source:s}],glsl:l}}function gr(e,n){if(typeof e=="string"){var t=hr(e).map(function(u){return u.toFixed(6)}),r=oe(t,4),a=r[0],i=r[1],o=r[2],s=r[3];return{glsl:"vec4(".concat(a,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Ot(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var r=gr(n,"plainColor"),a=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(r.glsl,`;
}
`);return{name:"plain",glsl:a,uniforms:[],attributes:r.attributes,needsNodeColors:r.needsNodeColors}}function pr(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function mr(e){var n=e??{},t=n.segments,r=t===void 0?32:t,a=`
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
`;return{name:"loop",segments:r,glsl:a,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Zl=Ue(zt());function Vl(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}function ql(e){return re(e)==="object"&&"glsl"in e&&!("attributes"in e)}var vr={shapes:[Gt()],variables:{},layers:[fr()],label:{},backdrop:{},labelAttachments:{}},Pn={paths:[pr(),mr()],extremities:[],variables:{},layers:[Ot()],defaultHead:"none",defaultTail:"none",label:{}},va=["nodes","topNodes"],ya=["edges","topEdges"],ba=[].concat(ya,va),Xl={nodes:vr,edges:Pn,depthLayers:Z(ba)};var Np=function(n){return n},zp=function(n){return n*n},Gp=function(n){return n*(2-n)},Op=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},Bp=function(n){return n*n*n},Wp=function(n){return--n*n*n+1},Up=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},$p=function(n){return n===0?0:Math.pow(2,10*(n-1))},Hp=function(n){return n===1?1:1-Math.pow(2,-10*n)},jp=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},ro={linear:Np,quadraticIn:zp,quadraticOut:Gp,quadraticInOut:Op,cubicIn:Bp,cubicOut:Wp,cubicInOut:Up,exponentialIn:$p,exponentialOut:Hp,exponentialInOut:jp};function xa(e){return e?typeof e=="function"?e:ro[e]:ro.linear}function io(e){return re(e)==="object"&&e!==null&&"attribute"in e}function Ql(e){return typeof e=="function"}function Jl(e){return re(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function eu(e){return re(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function tu(e){return re(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Vp={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},qp={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Xp={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function nu(e){return $($({},Vp),e)}function ru(e){return $($({},qp),e)}function oo(e){return $($({},Xp),e)}var Kp={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Yp={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var _a={nodes:$($({},Kp),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:$($({},Yp),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Zp(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function Qp(e){return"dict"in e}function Ta(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):re(e)==="object"&&e!==null?Object.entries(e).every(function(t){var r=oe(t,2),a=r[0],i=r[1];return n[a]===i}):!1}function Jp(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function em(e,n,t){var r,a,i,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var u=(r=e.minValue)!==null&&r!==void 0?r:l,c=(a=e.maxValue)!==null&&a!==void 0?a:l;if(c===u){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-u)/(c-u);f=Math.max(0,Math.min(1,f));var g=xa(e.easing);f=g(f);var p=(i=e.min)!==null&&i!==void 0?i:0,y=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(y-p)}function tm(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var r=String(t);return r in e.dict?e.dict[r]:e.defaultValue}function nm(e,n,t){return Qp(e)?tm(e,n):Zp(e)?em(e,n):Jp(e,n)}function au(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):re(e)==="object"&&e!==null?Object.entries(e).every(function(t){var r=oe(t,2),a=r[0],i=r[1];return n[a]===i}):!1}function Sa(e,n,t,r,a,i){if(e==null)return i;if(re(e)!=="object"&&typeof e!="function")return e;if(Jl(e)){var o=e.when(n,t,r,a)?e.then:e.else;return o===void 0?i:Sa(o,n,t,r,a,i)}if(eu(e)){var s=Ta(e.whenState,t)?e.then:e.else;return s===void 0?i:Sa(s,n,t,r,a,i)}if(tu(e)){var l=au(e.whenData,n)?e.then:e.else;return l===void 0?i:Sa(l,n,t,r,a,i)}if(Ql(e)){var u=e(n,t,r,a);return u??i}if(io(e)){var c=nm(e,n);return c??i}return e}function ct(e){if(e==null)return"static";if(Jl(e))return"graph-state";if(eu(e)){var n=ct(e.then),t=e.else!==void 0?ct(e.else):"static";return et("item-state",et(n,t))}if(tu(e)){var r=ct(e.then),a=e.else!==void 0?ct(e.else):"static";return et(r,a)}return Ql(e)?"graph-state":(io(e),"static")}function et(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function so(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",r=null,a=null,i=U(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,u=0,c=Object.values(l);u<c.length;u++)for(var d=c[u],f=0,g=Object.values(d);f<g.length;f++){var p=g[f];t=et(t,ct(p))}else if("matchState"in s&&"cases"in s){t=et(t,"item-state");for(var y=s.cases,v=0,m=Object.values(y);v<m.length;v++)for(var x=m[v],b=0,T=Object.values(x);b<T.length;b++){var S=T[b];t=et(t,ct(S))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=et(t,"item-state");var E=s.then;if(E&&re(E)==="object")for(var A=0,w=Object.values(E);A<w.length;A++){var _=w[A];t=et(t,ct(_))}var D=s.else;if(D&&re(D)==="object")for(var P=0,R=Object.values(D);P<R.length;P++){var L=R[P];t=et(t,ct(L))}}else if("whenData"in s){var k=s.then;if(k&&re(k)==="object")for(var I=0,G=Object.values(k);I<G.length;I++){var z=G[I];t=et(t,ct(z))}var M=s.else;if(M&&re(M)==="object")for(var N=0,B=Object.values(M);N<B.length;N++){var X=B[N];t=et(t,ct(X))}}else for(var V=0,te=Object.entries(s);V<te.length;V++){var Q=oe(te[V],2),ee=Q[0],st=Q[1];if(!uo.has(ee)&&(t=et(t,ct(st)),(ee==="x"||ee==="y")&&io(st))){var Be=st.attribute;ee==="x"&&!r&&(r=Be),ee==="y"&&!a&&(a=Be)}}}}catch(At){i.e(At)}finally{i.f()}return{dependency:t,xAttribute:r,yAttribute:a}}var Pt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},lo={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},uo=new Set(["when","whenState","whenData","then","else"]),Kl=Object.keys(Pt),rm=Object.values(Pt),Yl=Object.keys(lo),am=Object.values(lo);function In(e,n,t,r,a,i,o){for(var s in n){var l;if(!uo.has(s)){var u=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Sa(n[s],t,r,a,i,u)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function iu(e,n,t,r,a,i,o){var s=U(n),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if("matchData"in u&&"cases"in u){var c,d=String((c=t[u.matchData])!==null&&c!==void 0?c:""),f=u.cases;d in f&&In(e,f[d],t,r,a,i,o)}else if("matchState"in u&&"cases"in u){var g,p=String((g=r[u.matchState])!==null&&g!==void 0?g:""),y=u.cases;p in y&&In(e,y[p],t,r,a,i,o)}else if("when"in u&&"then"in u){var v=u.when;if(!v(t,r,a,i))continue;In(e,u.then,t,r,a,i,o)}else if("whenState"in u&&"then"in u){if(!Ta(u.whenState,r))continue;In(e,u.then,t,r,a,i,o)}else if("whenData"in u&&"then"in u){if(!au(u.whenData,t))continue;In(e,u.then,t,r,a,i,o)}else In(e,u,t,r,a,i,o)}}catch(m){s.e(m)}finally{s.f()}}function co(e,n,t,r,a,i){for(var o=i||{},s=o,l=0,u=Kl.length;l<u;l++)s[Kl[l]]=rm[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var c,d,f,g,p;return s.x=(c=n.x)!==null&&c!==void 0?c:0,s.y=(d=n.y)!==null&&d!==void 0?d:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(p=n.label)!==null&&p!==void 0?p:"",o}var y=Array.isArray(e)?e:[e];return iu(s,y,n,t,r,a,Pt),o}function ho(e,n,t,r,a,i){for(var o=i||{},s=o,l=0,u=Yl.length;l<u;l++)s[Yl[l]]=am[l];if(!e){var c,d,f;return o.size=(c=n.size)!==null&&c!==void 0?c:1,o.color=(d=n.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return iu(s,g,n,t,r,a,lo),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function im(e,n,t){var r,a;if(e==null)return t;if(typeof e=="function")return(r=e(n))!==null&&r!==void 0?r:t;if(re(e)==="object"&&"when"in e){var i,o=e,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:t:l??t}if(re(e)==="object"&&"whenState"in e){var u,c=e,d=Ta(c.whenState,n),f=d?c.then:c.else;return f===void 0?t:typeof f=="function"?(u=f(n))!==null&&u!==void 0?u:t:f??t}return(a=e)!==null&&a!==void 0?a:t}function fo(e,n){var t={};if(!e)return t;var r=Array.isArray(e)?e:[e],a=U(r),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&re(l)==="object"&&ao(t,l,n)}else if("whenState"in o&&"then"in o){var u=Ta(o.whenState,n),c=u?o.then:o.else;c&&re(c)==="object"&&ao(t,c,n)}else ao(t,o,n)}}catch(d){a.e(d)}finally{a.f()}return t}function ao(e,n,t){for(var r=0,a=Object.entries(n);r<a.length;r++){var i=oe(a[r],2),o=i[0],s=i[1];uo.has(o)||(e[o]=im(s,t))}}var Ea=(function(e){function n(){var t;return ae(this,n),t=ye(this,n),t.rawEmitter=t,t}return be(n,e),ie(n)})(Zl.EventEmitter);var ou=Xl;function go(e,n){var t=n.size;if(t!==0){var r=e.length;e.length+=t;var a=0;n.forEach(function(i){e[r+a]=i,a++})}}function su(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var r=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];r&&Object.assign(e,r)}return e}function Fn(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function lu(e,n){var t=e,r=n;for(var a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&t[a]!==r[a])return!1;for(var i in r)if(Object.prototype.hasOwnProperty.call(r,i)&&r[i]!==t[i])return!1;return!0}function on(e,n,t){t?e.add(n):e.delete(n)}var cu=Ue(sn());var du={easing:"quadraticInOut",duration:150};function Bt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function po(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function wa(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function mo(e,n,t){var r=e[n];if(r)for(var a=0;a<r.length;a++){var i=r[a];if(!(t<i.offset||t>=i.offset+i.count)){if(i.count===1)r.splice(a,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,r.splice(a+1,0,{offset:o,count:s})}return}}}function vo(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var r=e[n],a=r.length,i=0;i<r.length;i++)if(t<r[i].offset){a=i;break}var o=a>0?r[a-1]:null,s=a<r.length?r[a]:null,l=o&&o.offset+o.count===t,u=s&&t+1===s.offset;l&&u?(o.count+=1+s.count,r.splice(a,1)):l?o.count++:u?(s.offset--,s.count++):r.splice(a,0,{offset:t,count:1})}function hu(e){if(!(0,cu.default)(e))throw new Error("Sigma: invalid graph instance.")}function Aa(e){var n=oe(e.x,2),t=n[0],r=n[1],a=oe(e.y,2),i=a[0],o=a[1],s=Math.max(r-t,o-i),l=(r+t)/2,u=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(u)&&(u=0);var c=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-u)/s}};return c.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-u)/s},c.inverse=function(d){return{x:l+s*(d.x-.5),y:u+s*(d.y-.5)}},c.ratio=s,c}var ka={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Ra(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function fu(e){return su({},ka,e)}var om=new Set(["italic","oblique"]),sm=new Set(["bold","bolder","lighter"]);function Da(e){for(var n="normal",t="normal",r=e.trim(),a=r.split(/\s+/),i=0,o=0;o<a.length;o++){var s=a[o].toLowerCase();if(om.has(s))t=s,i=o+1;else if(sm.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=a.slice(i).join(" ");return{family:l||r,weight:n,style:t}}function Mn(e,n,t){var r=document.createElement(e);if(n)for(var a in n)r.style[a]=n[a];if(t)for(var i in t)r.setAttribute(i,t[i]);return r}function yr(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var xu=Ue(zt());function lm(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function Ma(e){var n=0;return e.forEach(function(t){return n+=lm(t)}),n}function Su(e,n,t){var r=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,a=n.createShader(r);if(a===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(a,t),n.compileShader(a);var i=n.getShaderParameter(a,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(a);throw n.deleteShader(a),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return a}function za(e,n){return Su("VERTEX",e,n)}function Ga(e,n){return Su("FRAGMENT",e,n)}function Oa(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var r,a;for(r=0,a=n.length;r<a;r++)e.attachShader(t,n[r]);e.linkProgram(t);var i=e.getProgramParameter(t,e.LINK_STATUS);if(!i){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function yo(e){var n=e.gl,t=e.buffer,r=e.program,a=e.vertexShader,i=e.fragmentShader;n.deleteShader(a),n.deleteShader(i),n.deleteProgram(r),n.deleteBuffer(t)}function se(e){return e%1===0?e.toFixed(1):e.toString()}var Na=new Map,_u=new Map,um=0;function _o(e,n){var t,r=(t=e.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,a=typeof r=="number"?r:typeof n.defaultValue=="number"?n.defaultValue:0;return se(a)}function Tr(e,n,t){var r,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,t].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return se((s=o.value)!==null&&s!==void 0?s:0)})),Z(((r=e.attributes)!==null&&r!==void 0?r:[]).map(a)));return"sdf_".concat(e.name,"(").concat(i.join(", "),")")}function cm(e){var n,t=e.name,r=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),a=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(_o(e,o))}),i=[].concat(Z(r),Z(a));return i.length>0&&(t+="#"+i.join("#")),t}function Tu(e){var n=cm(e);if(!Na.has(n)){var t={},r=U(e.uniforms),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;i.type==="float"&&i.value!==void 0&&(t[i.name]=i.value)}}catch(o){r.e(o)}finally{r.f()}Na.set(n,{shape:e,uniformValues:t,slug:n}),_u.set(n,um++)}return n}function zn(e){var n;return(n=_u.get(e))!==null&&n!==void 0?n:-1}function Eu(e){var n=[],t=new Set,r=new Set,a=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=U(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!r.has(s.name)){r.add(s.name);var l=s.glsl;a.test(l)&&(t.has("rotate2D")?l=l.replace(a,""):t.add("rotate2D")),n.push(l)}}}catch(u){i.e(u)}finally{i.f()}return n.join(`
`)}function wu(){return Eu(Array.from(Na.values()).map(function(e){return e.shape}))}function Au(e){var n=Array.from(Na.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(r,a){var i=oe(r,2),o=i[0],s=i[1].shape,l=Tr(s,"uv","size",function(u){var c=u.name.replace(/^a_/,"");return e!=null&&e.has(c)?"g_".concat(c):_o(s,u)});return"    case ".concat(a,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Ba(e){return Eu(e)}function Gn(e){return Z(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function ku(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(d){return Tr(d,"uv","size")},r=function(d){var f,g;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:se((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var a=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(t(a),`;
  context.inradiusFactor = `).concat(r(a),`;
}
`)}var i=e.map(function(c,d){return"    case ".concat(d,": // ").concat(c.name,`
      context.sdf = `).concat(t(c),`;
      context.inradiusFactor = `).concat(r(c),`;
      break;`)}).join(`
`),o=e[0],s="",l="shapeId";if(n&&n.length>1){var u=n.map(function(c,d){return"    case ".concat(c,": return ").concat(d,"; // ").concat(e[d].name)}).join(`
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
      context.inradiusFactor = `).concat(r(o),`;
  }
}
`)}var un={right:0,left:1,above:2,below:3,over:4},cn=5,Wa=3,To=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,On=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Eo=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Ru=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Du=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Cu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Lu=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,wo=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Ua=2,mt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ua,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),$t=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ua,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Pu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ua,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),dn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Iu(e,n){var t=function(o){return Tr(o,"uv","size")};if(e.length===1)return{code:gu(t(e[0])),multiShape:!1};var r=e.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(i),";")}).join(`
`),a=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(r,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(gu("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:a,multiShape:!0}}function gu(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function dm(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=an(e))!==null;);return e}function bo(){return bo=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var r=dm(e,n);if(r){var a=Object.getOwnPropertyDescriptor(r,n);return a.get?a.get.call(arguments.length<3?e:t):a.value}},bo.apply(null,arguments)}function Ce(e,n,t,r){var a=bo(an(1&r?e.prototype:e),n,t);return 2&r&&typeof a=="function"?function(i){return a.apply(t,i)}:a}var hm=1024,fm=1.5,Fu=-1,Er=(function(){function e(n,t){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:hm;ae(this,e),C(this,"texture",null),C(this,"dirty",!1),C(this,"dirtyRangeStart",1/0),C(this,"dirtyRangeEnd",-1),C(this,"indexMap",new Map),C(this,"freeIndices",[]),C(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(r);var a=this.computeTextureDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return ie(e,[{key:"computeTextureDimensions",value:function(t){var r=t*this.TEXELS_PER_ITEM,a=Math.min(r,this.maxTextureSize),i=Math.ceil(r/a);return{width:a,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var r=this.roundUpToPowerOfTwo(Math.ceil(t*fm)),a=this.gl,i=this.computeTextureDimensions(r),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&a.deleteTexture(this.texture),this.data=o,this.capacity=r,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var r=this.indexMap.get(t);if(r!==void 0)return r;var a;return this.freeIndices.length>0?a=this.freeIndices.pop():(a=this.nextIndex++,a>=this.capacity&&this.resize(a+1)),this.indexMap.set(t,a),a}},{key:"free",value:function(t){var r=this.indexMap.get(t);if(r!==void 0){this.indexMap.delete(t),this.freeIndices.push(r);for(var a=r*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[a+i]=0;this.markDirty(r)}}},{key:"getIndex",value:function(t){var r;return(r=this.indexMap.get(t))!==null&&r!==void 0?r:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,r=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var a=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(a<i)for(var o=Math.floor(a/r),s=Math.floor((i-1)/r),l=o;l<=s;l++){var u=l*r,c=Math.min(u+r,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(a,u),f=Math.min(i,c);if(d<f){var g=d-u,p=f-d,y=this.data.subarray(d*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,g,l,p,1,t.RGBA,t.FLOAT,y)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var r=this.gl;r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function tt(e){var n={},t={},r=0,a=U(e),i;try{for(a.s();!(i=a.n()).done;){var o=i.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,c=u.name.replace(/^a_/,"");c in n||(n[c]=r,t[c]=u,r+=u.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){a.e(d)}finally{a.f()}return{floatsPerItem:r,texelsPerItem:Math.max(1,Math.ceil(r/4)),offsets:n,specs:t}}var $a=(function(e){function n(t,r,a){var i;return ae(this,n),i=ye(this,n,[t,r.texelsPerItem,a]),i.floatsPerItem=r.floatsPerItem,i}return be(n,e),ie(n,[{key:"updateAllAttributes",value:function(r,a){var i=this.indexMap.get(r);i===void 0&&(i=this.allocate(r));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(a.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=a[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(r,a){r>=this.capacity&&this.resize(r+1);for(var i=r*this.TEXELS_PER_ITEM*4,o=Math.min(a.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=a[s];this.markDirty(r)}}])})(Er);function Ha(e,n,t){for(var r=[],a=new Set,i=0;i<e.length;i++){var o=e[i],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,c=u.name.replace(/^a_/,"");if(!a.has(c)){a.add(c);var d=n.offsets[c];if(d!==void 0){var f=t?.get(i);r.push({sourceKey:u.source||c,packedOffset:d,size:u.size,isColor:u.size===4&&!!u.normalized,defaultNum:typeof u.defaultValue=="number"?u.defaultValue:u.defaultValue===!0?1:0,defaultColor:typeof u.defaultValue=="string"?u.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return r}function ja(e,n,t,r,a,i){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],u=l.packedOffset,c=void 0;if(l.hasLifecycleHook){var d=a.get(l.sourceIndex-i);c=d.getAttributeData(n,l.sourceKey),c===null&&(c=n[l.sourceKey])}else c=n[l.sourceKey];if(l.isColor){var f=typeof c=="string"?c:l.defaultColor||r,g=Lt(f),p=oe(g,4),y=p[0],v=p[1],m=p[2],x=p[3];t[u]=y/255,t[u+1]=v/255,t[u+2]=m/255,t[u+3]=x/255}else if(l.size===1)t[u]=typeof c=="number"?c:typeof c=="boolean"?c?1:0:l.defaultNum;else{var b=Array.isArray(c)?c:null;if(b)for(var T=0;T<l.size;T++){var S;t[u+T]=(S=b[T])!==null&&S!==void 0?S:0}}}}var Ca=["r","g","b","a"];function Nn(e,n){var t=e.offsets,r=e.specs,a=e.texelsPerItem,i=e.floatsPerItem,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,u=n.textureWidthUniform,c=n.textureSamplerUniform,d=n.outputPrefix,f=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<a;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(u,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(u,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(c,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var y=[],v=function(){var T=x[m],S=r[T],E=t[T],A=Math.floor(E/4),w=E%4,_="".concat(s,"Texel").concat(A),D="".concat(s,"Texel").concat(A+1),P="".concat(s,"Fetched_").concat(T);if(S.size===1)g.push("  float ".concat(P," = ").concat(_,".").concat(Ca[w],";"));else if(S.size===4&&w===0)g.push("  vec4 ".concat(P," = ").concat(_,";"));else{var R=w+S.size;if(R<=4){var L="vec".concat(S.size),k=Ca.slice(w,R).join("");g.push("  ".concat(L," ").concat(P," = ").concat(_,".").concat(k,";"))}else{var I=S.size===4?"vec4":"vec".concat(S.size),G=Ca.slice(w).map(function(N){return"".concat(_,".").concat(N)}),z=Ca.slice(0,R-4).map(function(N){return"".concat(D,".").concat(N)}),M=[].concat(Z(G),Z(z)).join(", ");g.push("  ".concat(I," ").concat(P," = ").concat(I,"(").concat(M,");"))}}y.push("  ".concat(f).concat(T," = ").concat(P,";"))},m=0,x=o;m<x.length;m++)v();return{fetchCode:g.join(`
`),varyingAssignments:y.join(`
`)}}function Ao(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var gm=C(C(C(C(C(C(C(C({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function La(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var Ht=(function(){function e(n,t,r){ae(this,e),C(this,"floats",new Float32Array),C(this,"ints",new Uint32Array),C(this,"constantArray",new Float32Array),C(this,"capacity",0),C(this,"verticesCount",0),C(this,"bufferGeneration",0),C(this,"uploadedGeneration",new Map),C(this,"constantBufferGeneration",0),C(this,"uploadedConstantGeneration",new Map),C(this,"renderOffset",0),C(this,"renderCount",-1),C(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),C(this,"shadersLogged",!1),C(this,"pickProgram",null);var a=this.getDefinition();if(this.VERTICES=a.VERTICES,this.VERTEX_SHADER_SOURCE=a.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=a.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=a.UNIFORMS,this.ATTRIBUTES=a.ATTRIBUTES,this.METHOD=a.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in a?a.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in a?a.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in a,this.ATTRIBUTES_ITEMS_COUNT=Ma(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=r,this.normalProgram=this.getProgramInfo("normal",n,a.VERTEX_SHADER_SOURCE,a.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,La(a.VERTEX_SHADER_SOURCE),La(a.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Ma(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return ie(e,[{key:"kill",value:function(){yo(this.normalProgram),this.pickProgram&&yo(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,r,a,i,o){var s=r.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=za(r,a),u=Ga(r,i),c=Oa(r,[l,u]),d={};this.UNIFORMS.forEach(function(p){var y=r.getUniformLocation(c,p);y&&(d[p]=y)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=r.getAttribLocation(c,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=r.getAttribLocation(c,p.name)}),g=r.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:c,gl:r,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:u}}},{key:"bindProgram",value:function(t){var r=this,a=0,i=t.gl,o=t.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),a=0,this.CONSTANT_ATTRIBUTES.forEach(function(c){return a+=r.bindAttribute(c,t,a,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),a=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(c){return a+=r.bindAttribute(c,t,a,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var u;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(u=this.renderer)!==null&&u!==void 0&&u.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),a=0,this.ATTRIBUTES.forEach(function(c){return a+=r.bindAttribute(c,t,a)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var r=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(a){return r.unbindAttribute(a,t,!1)}),this.ATTRIBUTES.forEach(function(a){return r.unbindAttribute(a,t,!0)})):this.ATTRIBUTES.forEach(function(a){return r.unbindAttribute(a,t)})}},{key:"bindAttribute",value:function(t,r,a,i){var o=gm[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=r.attributeLocations[t.name],l=r.gl;if(s!==-1){l.enableVertexAttribArray(s);var u=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Ma(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,u,a),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,r,a){var i=r.attributeLocations[t.name],o=r.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&a&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,r){var a;Ao(r.gl,(a=r.uniformLocations[t.name])!==null&&a!==void 0?a:null,t)}},{key:"renderProgram",value:function(t,r){var a=r.gl,i=r.program,o=r.isPicking;o?a.disable(a.BLEND):a.enable(a.BLEND),a.useProgram(i),this.setUniforms(t,r),this.drawWebGL(this.METHOD,r)}},{key:"render",value:function(t,r,a){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:La(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:La(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=r??0,this.renderCount=a??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,r){var a,i=r.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(a=this.renderer)!==null&&a!==void 0&&a.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,o):i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),jt=2,wr=7,Mu={below:0,above:1,left:2,right:3};function pm(){var e=`#version 300 es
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

`.concat(mt,`
`).concat($t,`
`).concat(dn,`
`).concat(wo,`
`).concat(On,`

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
`);return e}var mm=`#version 300 es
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
`;function vm(e,n,t,r){var a,i,o=r.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:cn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=pm(),d=mm,f=(function(g){function p(){var y;ae(this,p);for(var v=arguments.length,m=new Array(v),x=0;x<v;x++)m[x]=arguments[x];return y=ye(this,p,[].concat(m)),C(y,"totalCount",0),C(y,"bufferCapacity",0),y}return be(p,g),ie(p,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,m=v.FLOAT,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:d,METHOD:x,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(v,m){var x=this.floats,b=v*this.STRIDE;x[b++]=m.nodeIndex,x[b++]=m.atlasX,x[b++]=m.atlasY,x[b++]=m.atlasW,x[b++]=m.atlasH,x[b++]=m.attachWidth,x[b++]=m.attachHeight,x[b++]=m.positionMode,x[b++]=m.attachmentPlacement,x[b++]=m.labelWidth,x[b++]=m.labelHeight,x[b++]=m.textHeight,x[b++]=m.labelAngle}},{key:"setUniforms",value:function(v,m){var x=m.gl,b=m.uniformLocations;x.uniformMatrix3fv(b.u_matrix,!1,v.matrix),x.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),x.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),x.uniform1f(b.u_sizeRatio,v.sizeRatio),x.uniform1f(b.u_correctionRatio,v.correctionRatio),x.uniform1f(b.u_cameraAngle,v.cameraAngle),x.uniform1f(b.u_pixelRatio,v.pixelRatio),x.uniform1f(b.u_labelMargin,p.labelMargin),x.uniform1f(b.u_zoomLabelSizeRatio,1/u(v.zoomRatio)),x.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),x.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),x.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),x.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),x.uniform1i(b.u_atlasTexture,wr)}},{key:"reallocateAttachments",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Ce(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,m){var x=m.gl;this.totalCount!==0&&x.drawArraysInstanced(v,0,this.VERTICES,this.totalCount)}}])})(Ht);return C(f,"labelMargin",l),new f(e,n,t)}var Wt=5;function Va(e,n){return[].concat(Z(n),Z(e.map(function(t){var r;return{attributes:(r=t.attributes)!==null&&r!==void 0?r:[]}})))}function Bn(e,n){var t=tt(Va(e,n)),r=new Set(e.flatMap(function(u){var c;return(c=u.attributes)!==null&&c!==void 0?c:[]}).map(function(u){return u.name.replace(/^a_/,"")})),a={},i={},o=U(r),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;a[l]=t.offsets[l],i[l]=t.specs[l]}}catch(u){o.e(u)}finally{o.f()}return $($({},t),{},{offsets:a,specs:i})}function Nu(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),r=new Set,a=e.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||r.has(g.name)?!1:(r.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=n.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||r.has(g.name)?!1:(r.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Va(e,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"out ".concat(y," v_").concat(p,";")}).join(`
`),u=Nn(tt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=u.fetchCode,d=u.varyingAssignments,f=`#version 300 es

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

`.concat(a,`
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
`).concat(mt,`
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

`).concat(c,`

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
`);return f}function zu(e,n,t){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,a=n.map(function(p,y){var v="layer_".concat(p.name),m=[].concat(Z(p.attributes.map(function(x){return"v_".concat(x.name.replace(/^a_/,""))})),Z(p.uniforms.map(function(x){return x.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(v,"(").concat(m,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=n.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),u=new Set,c=Va(e,n).flatMap(function(p){return p.attributes}).filter(function(p){var y=p.name.replace(/^a_/,"");return u.has(y)?!1:(u.add(y),!0)}).map(function(p){var y=p.name.replace(/^a_/,""),v=p.size===1?"float":"vec".concat(p.size);return"in ".concat(v," v_").concat(y,";")}).join(`
`),d=Ba(e),f=ku(e,t),g=`#version 300 es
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
`).concat(c,`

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

`).concat(a,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(r?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return g}function Gu(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(r){r.uniforms.forEach(function(a){return t.add(a.name)})}),n.forEach(function(r){r.uniforms.forEach(function(a){return t.add(a.name)})}),Array.from(t)}function Ou(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,r=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:r},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:r}]}function xo(e){var n=e.shapes,t=e.layers,r=e.shapeGlobalIds,a=e.antialias,i=a===void 0?!0:a;return{vertexShader:Nu(n,t),fragmentShader:zu(n,t,r,i),uniforms:Gu(n,t),attributes:Ou()}}function Bu(e,n,t){var r=Bn(e,n),a=r.specs;return Object.keys(a).map(function(i){return"flat ".concat(t," ").concat(a[i].size===1?"float":"vec".concat(a[i].size)," v_").concat(i,";")}).join(`
`)}function Wu(e){var n,t,r=e.shapes,a=e.layers,i=e.shapeGlobalIds,o=Nn(Bn(r,a),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=r.length===1?"float inradiusFactor = ".concat(se((n=r[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(se((t=r[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(r.map(function(u,c){var d,f=i?i[c]:c;return"    case ".concat(f,": inradiusFactor = ").concat(se((d=u.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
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
`.concat(Bu(r,a,"out"),`

`).concat(mt,`
`).concat($t,`
`).concat(dn,`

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

  `).concat(To,`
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
`);return l}function Uu(e){var n=e.shapes,t=e.layers,r=e.shapeGlobalIds,a=Ba(n),i=Gn(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return Tr(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var p=r?r[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),u=o(n[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(u,`;
  }`)}var c=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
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
`.concat(Bu(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(a,`
`).concat(Ru,`
`).concat(Du,`
`).concat(Cu,`
`).concat(Lu,`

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
  `).concat(c,`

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
`);return d}function $u(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(Gn(e)),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;n.includes(a.name)||n.push(a.name)}}catch(i){t.e(i)}finally{t.f()}return n}function Hu(e){return{vertexShader:Wu(e),fragmentShader:Uu(e),uniforms:$u(e.shapes)}}function ju(e,n,t,r){var a,i,o=r.label,s=o===void 0?{}:o,l=r.shapes,u=r.layers,c=r.getAttributeTexture,d=r.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(a=s.margin)!==null&&a!==void 0?a:5,g=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},p={shapes:l,layers:u,shapeGlobalIds:d},y=Hu(p),v=(function(m){function x(){var b;ae(this,x);for(var T=arguments.length,S=new Array(T),E=0;E<T;E++)S[E]=arguments[E];return b=ye(this,x,[].concat(S)),C(b,"totalBackdropCount",0),C(b,"bufferCapacity",0),b}return be(x,m),ie(x,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,S=T.FLOAT,E=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:E,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positionMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,S){var E=this.floats,A=this.STRIDE,w=T*A;E[w++]=S.nodeIndex,E[w++]=S.labelWidth,E[w++]=S.labelHeight,E[w++]=S.textHeight,E[w++]=un[S.position],E[w++]=S.labelAngle,E[w++]=S.backdropColor[0],E[w++]=S.backdropColor[1],E[w++]=S.backdropColor[2],E[w++]=S.backdropColor[3],E[w++]=S.backdropShadowColor[0],E[w++]=S.backdropShadowColor[1],E[w++]=S.backdropShadowColor[2],E[w++]=S.backdropShadowColor[3],E[w++]=S.backdropShadowBlur,E[w++]=S.backdropPadding,E[w++]=S.backdropBorderColor[0],E[w++]=S.backdropBorderColor[1],E[w++]=S.backdropBorderColor[2],E[w++]=S.backdropBorderColor[3],E[w++]=S.backdropBorderWidth,E[w++]=S.backdropCornerRadius,E[w++]=S.backdropLabelPadding,E[w++]=S.backdropArea,E[w++]=S.labelBoxOffset[0],E[w++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,S){var E=S.gl,A=S.uniformLocations;E.uniformMatrix3fv(A.u_matrix,!1,T.matrix),E.uniform1f(A.u_sizeRatio,T.sizeRatio),E.uniform1f(A.u_correctionRatio,T.correctionRatio),E.uniform1f(A.u_cameraAngle,T.cameraAngle),E.uniform2f(A.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),E.uniform1f(A.u_pixelRatio,T.pixelRatio),E.uniform1f(A.u_labelMargin,x.labelMargin),E.uniform1f(A.u_zoomLabelSizeRatio,1/g(T.zoomRatio)),E.uniform1f(A.u_labelPixelSnapping,T.labelPixelSnapping),E.uniform1i(A.u_nodeDataTexture,T.nodeDataTextureUnit),E.uniform1i(A.u_nodeDataTextureWidth,T.nodeDataTextureWidth),E.uniform1i(A.u_nodeFrameTexture,T.nodeFrameTextureUnit),E.uniform1i(A.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var w=c();A.u_layerAttributeTexture&&w&&(w.bind(Wt),E.uniform1i(A.u_layerAttributeTexture,Wt),E.uniform1i(A.u_layerAttributeTextureWidth,w.getTextureWidth()),E.uniform1i(A.u_layerAttributeTexelsPerNode,w.getTexelsPerItem()));var _=U(Gn(l)),D;try{for(_.s();!(D=_.n()).done;){var P=D.value;this.setTypedUniform(P,S)}}catch(R){_.e(R)}finally{_.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(T,S){var E=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?E.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):E.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Ce(x,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return C(v,"labelMargin",f),new v(e,n,t)}var ko=(function(e){function n(){var t;ae(this,n);for(var r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return t=ye(this,n,[].concat(a)),C(t,"totalCharacterCount",0),C(t,"bufferCapacity",0),t}return be(n,e),ie(n,[{key:"processLabel",value:function(r,a,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var u=o[l];this.processCharacter(a+l,i,u,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(r,a){var i=a.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(r,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(r,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(r){this.totalCharacterCount=r,r>this.bufferCapacity&&(this.bufferCapacity=Math.max(r,Math.ceil(this.bufferCapacity*1.5)||1e3),Ce(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);function ym(){var e=`#version 300 es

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

`.concat(mt,`
`).concat($t,`
`).concat(dn,`
`).concat(wo,`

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

  `).concat(To,`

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
`);return e}var bm=`#version 300 es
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
`;function xm(e,n,t,r){var a,i,o=r.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:cn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=ym(),d=(function(f){function g(){var p;ae(this,g);for(var y=arguments.length,v=new Array(y),m=0;m<y;m++)v[m]=arguments[m];return p=ye(this,g,[].concat(v)),C(p,"totalCount",0),C(p,"bufferCapacity",0),p}return be(g,f),ie(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:bm,METHOD:x,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelAngle",size:1,type:v},{name:"a_padding",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,v){var m=this.floats,x=this.ints,b=y*this.STRIDE;m[b++]=v.nodeIndex,x[b++]=v.id,m[b++]=v.color,m[b++]=v.labelWidth,m[b++]=v.labelHeight,m[b++]=v.textHeight,m[b++]=v.positionMode,m[b++]=v.labelAngle,m[b++]=v.padding}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_labelMargin,g.labelMargin),m.uniform1f(x.u_zoomLabelSizeRatio,1/u(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),m.uniform1f(x.u_pickingPadding,y.labelPickingPadding),m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Ce(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return C(d,"labelMargin",l),new d(e,n,t)}var pt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},br=2,Sr=1e20;function Sm(e,n,t,r,a){var i=e+a*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(r," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function _m(e,n,t,r,a){var i=e.ctx,o=e.canvasSize,s=i.measureText(n),l=s.width,u=s.actualBoundingBoxAscent,c=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(u),p=Math.ceil(d),y=Math.max(0,Math.min(o-t,Math.ceil(d)+Math.ceil(f))),v=Math.min(o-t,g+Math.ceil(c)),m=y+2*t,x=v+2*t,b=Math.max(m*x,0),T=new Uint8ClampedArray(b),S={data:T,width:m,height:x,glyphWidth:y,glyphHeight:v,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(y===0||v===0)return S;var E=e.gridInner,A=e.gridOuter;i.clearRect(t,t,y,v),i.fillText(n,t+p,t+g);var w=i.getImageData(t,t,y,v);A.fill(Sr,0,b),E.fill(0,0,b);for(var _=0;_<v;_++)for(var D=0;D<y;D++){var P=w.data[4*(_*y+D)+3]/255;if(P!==0){var R=(_+t)*m+D+t;if(P===1)A[R]=0,E[R]=Sr;else{var L=.5-P;A[R]=L>0?L*L:0,E[R]=L<0?L*L:0}}}pu(A,0,0,m,x,m,e.f,e.v,e.z),pu(E,t,t,y,v,m,e.f,e.v,e.z);for(var k=0;k<b;k++){var I=Math.sqrt(A[k])-Math.sqrt(E[k]);T[k]=Math.round(255-255*(I/r+a))}return S}function pu(e,n,t,r,a,i,o,s,l){for(var u=n;u<n+r;u++)mu(e,t*i+u,i,a,o,s,l);for(var c=t;c<t+a;c++)mu(e,c*i+n,1,r,o,s,l)}function mu(e,n,t,r,a,i,o){i[0]=0,o[0]=-Sr,o[1]=Sr,a[0]=e[n];for(var s=1,l=0,u=0;s<r;s++){a[s]=e[n+s*t];var c=s*s;do{var d=i[l];u=(a[s]-a[d]+c-d*d)/(s-d)/2}while(u<=o[l]&&--l>-1);l++,i[l]=s,o[l]=u,o[l+1]=Sr}for(var f=0,g=0;f<r;f++){for(;o[g+1]<f;)g++;var p=i[g],y=f-p;e[n+f*t]=a[p]+y*y}}var ln=(function(e){function n(){var t,r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return ae(this,n),t=ye(this,n),C(t,"fonts",new Map),C(t,"textures",[]),C(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),C(t,"pendingGlyphs",[]),C(t,"debounceTimer",null),t.options=$($({},pt),r),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return be(n,e),ie(n,[{key:"getFontKey",value:function(r){return"".concat(r.family,"-").concat(r.weight,"-").concat(r.style)}},{key:"registerFont",value:function(r){var a=this.getFontKey(r);if(this.fonts.has(a))return a;var i=Sm(this.options.fontSize,r.family,r.weight,r.style,this.options.buffer);return this.fonts.set(a,{descriptor:r,generator:i,glyphs:new Map}),a}},{key:"ensureGlyphs",value:function(r,a){var i=this.fonts.get(a);if(!i)throw new Error('Font "'.concat(a,'" is not registered. Call registerFont() first.'));var o=!1,s=U(r),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,c=u.codePointAt(0);c!==void 0&&(i.glyphs.has(c)||(this.pendingGlyphs.push({fontKey:a,charCode:c}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(r,a){var i=this.fonts.get(a);if(!i)throw new Error('Font "'.concat(a,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,u=o.style;return this.measureCtx.font="".concat(u," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(r).width}},{key:"getGlyph",value:function(r,a){var i=this.fonts.get(a);if(i)return i.glyphs.get(r)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var r=0,a=U(this.fonts.values()),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;r+=o.glyphs.size}}catch(s){a.e(s)}finally{a.f()}return r}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var r=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){r.debounceTimer=null,r.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var r=this.options,a=r.maxTextureSize,i=r.buffer,o=r.radius,s=r.cutoff,l=U(this.pendingGlyphs),u;try{for(l.s();!(u=l.n()).done;){var c=u.value,d=c.fontKey,f=c.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),y=_m(g.generator,p,i,o,s),v=y.width,m=y.height;this.cursor.x+v+br>a&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+br,this.cursor.rowHeight=0),this.cursor.y+m+br>a&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,a,a));for(var x=y.data,b=new Uint8ClampedArray(v*m*4),T=0;T<x.length;T++){var S=T*4;b[S]=255,b[S+1]=255,b[S+2]=255,b[S+3]=x[T]}var E=new ImageData(b,v,m);this.ctx.putImageData(E,this.cursor.x,this.cursor.y);var A={charCode:f,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-i,bearingY:y.glyphTop+i,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:v,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,A),this.cursor.x+=v+br,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(w){l.e(w)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var r=this.options.maxTextureSize,a=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(r,Math.max(this.cursor.x,a?r:1)),o=Math.min(r,this.cursor.y+this.cursor.rowHeight+br),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(xu.EventEmitter);C(ln,"ATLAS_UPDATED_EVENT","atlasUpdated");var Tm=pt.fontSize;function Vu(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(se(Tm),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(mt,`
`).concat($t,`
`).concat(dn,`
`).concat(Eo,`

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
`);return n}function qu(){var e=`#version 300 es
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
`;return e}function Xu(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Ku(){return{vertexShader:Vu(),fragmentShader:qu(),uniforms:Xu()}}function Yu(e,n,t,r){var a,i,o=r.label,s=o===void 0?{}:o,l=(a=s.margin)!==null&&a!==void 0?a:cn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Ku(),d=(function(f){function g(p,y,v){var m,x,b,T;if(ae(this,g),T=ye(this,g,[p,y,v]),C(T,"atlasTexture",null),C(T,"atlasNeedsUpdate",!1),C(T,"labelGlyphCache",new Map),T.atlasFontSize=pt.fontSize*yr(),T.atlasManager=new ln({fontSize:T.atlasFontSize}),T.gamma=.025,T.sdfBuffer=pt.cutoff,T.atlasTexture=p.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,T.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),T.atlasManager.on(ln.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var S={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((x=s.font)===null||x===void 0?void 0:x.weight)||"normal",style:((b=s.font)===null||b===void 0?void 0:b.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(S),T}return be(g,f),ie(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:x,UNIFORMS:c.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_charOffset",size:2,type:v},{name:"a_charSize",size:2,type:v},{name:"a_texCoords",size:4,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_verticalCenter",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,v){if(v.hidden||!v.text){this.labelGlyphCache.delete(y);return}var m=v.text,x=v.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,x);var b=[],T=[],S=0,E=0,A=0,w=U(m),_;try{for(w.s();!(_=w.n()).done;){var D=_.value,P=D.codePointAt(0);if(P===void 0){b.push(void 0),T.push(S);continue}var R=this.atlasManager.getGlyph(P,x);b.push(R),T.push(S),R&&(S+=R.advance,E=Math.max(E,R.bearingY),A=Math.max(A,R.atlasHeight-R.bearingY))}}catch(L){w.e(L)}finally{w.f()}this.labelGlyphCache.set(y,{glyphs:b,xOffsets:T,totalWidth:S,totalHeight:E+A,verticalCenterOffset:(E-A)/2})}},{key:"processCharacter",value:function(y,v,m,x){var b=this.floats,T=this.STRIDE,S=y*T,E=this.labelGlyphCache.get(v.parentKey);if(!E||!E.glyphs[x]){for(var A=0;A<T;A++)b[S+A]=0;return}var w=E.glyphs[x],_=E.xOffsets[x],D=v.size/this.atlasFontSize,P=He(v.color),R=S;b[R++]=v.nodeIndex,b[R++]=(_+w.bearingX)*D,b[R++]=-w.bearingY*D,b[R++]=w.atlasWidth*D,b[R++]=w.atlasHeight*D,b[R++]=w.atlasX,b[R++]=w.atlasY,b[R++]=w.atlasWidth,b[R++]=w.atlasHeight,b[R++]=P,b[R++]=v.margin,b[R++]=un[v.position],b[R++]=E.totalWidth*D,b[R++]=v.size,b[R++]=E.verticalCenterOffset*D,b[R++]=E.totalHeight*D,b[R++]=v.labelAngle}},{key:"processLabel",value:function(y,v,m){return this.prepareLabelGlyphs(y,m),Ce(g,"processLabel",this,3)([y,v,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,v=this.atlasManager.getTextures();if(v.length!==0){var m=v[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,m.width,m.height,0,y.RGBA,y.UNSIGNED_BYTE,m.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var b=this.atlasManager.getTextures();b.length>0?m.uniform2f(x.u_atlasSize,b[0].width,b[0].height):m.uniform2f(x.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(x.u_atlas,0),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),m.uniform1f(x.u_gamma,this.gamma),m.uniform1f(x.u_sdfBuffer,this.sdfBuffer),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,v){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Ce(g,"renderProgram",this,3)([y,v])}},{key:"registerFont",value:function(y){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:v,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,v,m){var x=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var b=0,T=0,S=0,E=U(y),A;try{for(E.s();!(A=E.n()).done;){var w=A.value,_=w.codePointAt(0);if(_!==void 0){var D=this.atlasManager.getGlyph(_,x);D&&(b+=D.advance,T=Math.max(T,D.bearingY),S=Math.max(S,D.atlasHeight-D.bearingY))}}}catch(R){E.e(R)}finally{E.f()}var P=v/this.atlasFontSize;return{width:b*P,height:v,textHeight:(T+S)*P}}},{key:"ensureGlyphsReady",value:function(y,v){var m=v||this.defaultFontKey,x=U(y),b;try{for(x.s();!(b=x.n()).done;){var T=b.value;this.atlasManager.ensureGlyphs(T,m)}}catch(S){x.e(S)}finally{x.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ce(g,"kill",this,3)([])}}])})(ko);return C(d,"labelMargin",l),C(d,"zoomToLabelSizeRatioFunction",u),new d(e,n,t)}var Em=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function wm(e,n,t){var r=Ba(e),a=Gn(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),i=Iu(e,t),o=i.code,s=i.multiShape,l=Bn(e,n),u=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),c=Nn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=c.fetchCode,f=c.varyingAssignments,g=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(a,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(u,`

`).concat(mt,`
`).concat($t,`
`).concat(r,`
`).concat(o,`
`).concat(Eo,`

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
`);return g}var Ro=(function(){function e(n,t){ae(this,e),C(this,"uniformLocations",{});var r=t.shapes,a=t.layers,i=t.shapeGlobalIds;if(r.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=Gn(r),this.hasAttributeData=Object.keys(Bn(r,a).offsets).length>0,this.vertexShader=za(n,wm(r,a,i)),this.fragmentShader=Ga(n,Em),this.program=Oa(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(m){return m.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;this.uniformLocations[u]=n.getUniformLocation(this.program,u)}}catch(m){s.e(m)}finally{s.f()}var c=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var g=oe(f.value,2),p=g[0],y=g[1],v=n.getAttribLocation(this.program,p);v>=0&&(n.enableVertexAttribArray(v),n.vertexAttribPointer(v,1,n.FLOAT,!1,c,y))}}catch(m){d.e(m)}finally{d.f()}n.bindVertexArray(null)}return ie(e,[{key:"run",value:function(t,r,a,i,o){if(r!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,r*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Wt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Wt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.shapeUniforms),c;try{for(u.s();!(c=u.n()).done;){var d=c.value;Ao(s,this.uniformLocations[d.name],d)}}catch(f){u.e(f)}finally{u.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();C(Ro,"FLOATS_PER_POINT",3);function Do(e,n,t,r,a){var i,o=r.label,s=o===void 0?{}:o,l=r.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var u={},c=[],d;l.forEach(function(A,w){var _=Tu(A);w===0&&(d=_),u[A.name]=w,c[w]=zn(_)});var f=Z(r.layers),g=xo({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:a}),p=Yu(e,null,t,{label:s}),y=ju(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return E.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?c:void 0}),v=xm(e,n,t,{label:s}),m=r.labelAttachments&&Object.keys(r.labelAttachments).length>0?vm(e,null,t,{label:s}):null,x=new Ro(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0}),b=Va(l,f),T=tt(b),S=(i=(function(A){function w(_,D,P){var R;ae(this,w),R=ye(this,w,[_,D,P]),C(R,"layerLifecycles",new Map),C(R,"layersNeedingRegeneration",new Set),C(R,"attrDescriptors",[]),R._pickingBuffer=D;var L=S.layerTextures.get(_);L||(L=new $a(_,T),S.layerTextures.set(_,L)),R.layerAttributeTexture=L;var k=S.textureRefCounts.get(_)||0;S.textureRefCounts.set(_,k+1),R.packedAttributeData=new Float32Array(T.floatsPerItem),f.forEach(function(G,z){if(G.lifecycle){var M={gl:_,renderer:{refresh:function(){return P.refresh()}},getUniformLocation:function(X){return _.getUniformLocation(R.normalProgram.program,X)},requestShaderRegeneration:function(){R.layersNeedingRegeneration.add(z)},requestRefresh:function(){P.refresh()}},N=G.lifecycle(M);R.layerLifecycles.set(z,N)}}),R.layerLifecycles.forEach(function(G){var z;(z=G.init)===null||z===void 0||z.call(G)});var I=new Map;return R.layerLifecycles.forEach(function(G,z){G.getAttributeData&&I.set(z,G)}),R.attrDescriptors=Ha(b,T,I),R}return be(w,A),ie(w,[{key:"getDefinition",value:function(){var D=WebGL2RenderingContext,P=D.FLOAT,R=D.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:R,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:P}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var D=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(z,M){if(D.layersNeedingRegeneration.has(M)){var N=D.layerLifecycles.get(M);if(N!=null&&N.regenerate){var B=N.regenerate();return $($({},B),{},{lifecycle:z.lifecycle})}}return z}),this.layersNeedingRegeneration.clear(),g=xo({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var P=this.normalProgram.gl,R=this.normalProgram,L=R.program,k=R.buffer,I=R.vertexShader,G=R.fragmentShader;P.deleteProgram(L),P.deleteBuffer(k),P.deleteShader(I),P.deleteShader(G),this.normalProgram=this.getProgramInfo("normal",P,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(D,P,R,L){var k=P*this.STRIDE;if(R.visibility==="hidden"){for(var I=k+this.STRIDE;k<I;k++)this.floats[k]=0;this.floats[P*this.STRIDE]=Fu;return}this.processVisibleItem(rn(D),k,R,L)}},{key:"processVisibleItem",value:function(D,P,R,L){var k,I=this.floats,G=this.ints;if(I[P++]=L,G[P++]=D,I[P++]=(k=R.opacity)!==null&&k!==void 0?k:1,T.floatsPerItem!==0){var z=this.packedAttributeData;ja(this.attrDescriptors,R,z,R.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(L,z)}}},{key:"setUniforms",value:function(D,P){var R=this,L=P.gl,k=P.uniformLocations;k.u_matrix&&L.uniformMatrix3fv(k.u_matrix,!1,D.matrix),k.u_sizeRatio&&L.uniform1f(k.u_sizeRatio,D.sizeRatio),k.u_correctionRatio&&L.uniform1f(k.u_correctionRatio,D.correctionRatio),k.u_pickingPadding&&L.uniform1f(k.u_pickingPadding,D.nodePickingPadding),k.u_cameraAngle&&L.uniform1f(k.u_cameraAngle,D.cameraAngle),k.u_nodeDataTexture&&L.uniform1i(k.u_nodeDataTexture,D.nodeDataTextureUnit),k.u_nodeDataTextureWidth&&L.uniform1i(k.u_nodeDataTextureWidth,D.nodeDataTextureWidth),k.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Wt),L.uniform1i(k.u_layerAttributeTexture,Wt)),k.u_layerAttributeTextureWidth&&L.uniform1i(k.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),k.u_layerAttributeTexelsPerNode&&L.uniform1i(k.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(I){I.uniforms.forEach(function(G){R.setTypedUniform(G,P)})}),f.forEach(function(I){I.uniforms.forEach(function(G){R.setTypedUniform(G,P)})})}},{key:"render",value:function(D,P,R){this.maybeRegenerateShaders(),Ce(w,"render",this,3)([D,P,R])}},{key:"renderProgram",value:function(D,P){var R=P.gl,L=P.program;R.useProgram(L),P===this.normalProgram&&this.layerLifecycles.forEach(function(k){var I;(I=k.beforeRender)===null||I===void 0||I.call(k)}),Ce(w,"renderProgram",this,3)([D,P])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(R){var L;(L=R.kill)===null||L===void 0||L.call(R)}),this.layerLifecycles.clear();var D=this.normalProgram.gl,P=(S.textureRefCounts.get(D)||1)-1;P<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(D),S.textureRefCounts.delete(D)):S.textureRefCounts.set(D,P),Ce(w,"kill",this,3)([])}}])})(Ht),C(i,"layerTextures",new WeakMap),C(i,"textureRefCounts",new WeakMap),i),E=new S(e,null,t);return{nodeProgram:E,labelProgram:p,backdropProgram:y,labelBackgroundProgram:v,attachmentProgram:m,framePass:x,shapeSlug:d,shapeNameToIndex:l.length>1?u:void 0,shapeGlobalIds:l.length>1?c:void 0}}var Ut=6;function Ar(e){var n=e.offsets,t=e.specs,r=e.floatsPerItem,a=Object.keys(n);if(a.length===0||r===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=a.map(function(g){var p=t[g].size===1?"float":"vec".concat(t[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),u=s.map(function(g){return"in ".concat(g)}).join(`
`),c=Nn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=c.fetchCode,f=c.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:u,fetchCode:d,varyingAssignments:f}}function Am(e){return`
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
`)}function km(e){return`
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
`)}function Zu(e){return`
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
`)}function Co(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function Rm(e){return`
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
`)}function Dm(e){return`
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
`)}function Cm(e){return`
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
`)}function Lm(e){return`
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
`)}function Pa(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function Qu(e,n){var t=[];return Pa(n,"path_".concat(e,"_length"))||t.push(Rm(e)),Pa(n,"path_".concat(e,"_closest_t"))||t.push(Dm(e)),Pa(n,"path_".concat(e,"_distance"))||t.push(Cm(e)),Pa(n,"path_".concat(e,"_t_at_distance"))||t.push(Lm(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function Ju(e){var n,t,r,a=e.paths,i=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(a.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(r=e.defaultTail)!==null&&r!==void 0?r:"none";return{paths:a,extremities:o,layers:i,path:a[0],layer:i[0],defaultHead:s,defaultTail:l}}var ec=WebGL2RenderingContext,_r=ec.FLOAT,vu=ec.UNSIGNED_BYTE;function Pm(e,n,t){var r=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),a=new Set(r);return e.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return a.add(o.name)})}),Array.from(a)}function Lo(e){var n=new Set,t=[],r=U(e),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;n.has(i.name)||(n.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(Zu(i.name)),t.push(Qu(i.name,i.glsl)))}}catch(o){r.e(o)}finally{r.f()}return t.join(`

`)}function Im(e){var n=[],t=U(e),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;n.push("// Extremity: ".concat(a.name)),n.push(a.glsl)}}catch(i){t.e(i)}finally{t.f()}return n.join(`

`)}var Fm=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Mm(e,n){var t=n.queryName,r=n.pathFunc,a=n.returnType,i=n.params,o=n.args;if(e.length===1)return"".concat(a," ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(r,"(").concat(o,`);
}`);var s=e.map(function(l,u){return"    case ".concat(u,": return path_").concat(l.name,"_").concat(r,"(").concat(o,");")}).join(`
`);return"".concat(a," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(r,"(").concat(o,`);
  }
}`)}function Po(e){return Fm.map(function(n){return Mm(e,n)}).join(`

`)}function Nm(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,r){return"    case ".concat(r,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function zm(e){var n=[],t=U(e),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;n.push(Am(a.name)),n.push(km(a.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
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

`)}function Gm(e,n,t,r,a){var i=tt([].concat(Z(e),Z(t))),o=Ar(i),s=Bn(r,a),l=Object.keys(s.offsets),u=function(A){var w=s.specs[A].size;return w===1?"float":"vec".concat(w)},c=l.map(function(E){return"".concat(u(E)," v_source_").concat(E,`;
`).concat(u(E)," v_target_").concat(E,";")}).join(`
`),d=Nn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=Nn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(E){return"".concat(u(E)," g_").concat(E,";")}).join(`
`),p=l.map(function(E){return"  g_".concat(E," = v_source_").concat(E,";")}).join(`
`),y=l.map(function(E){return"  g_".concat(E," = v_target_").concat(E,";")}).join(`
`),v=new Set,m=[],x=function(A){v.has(A.name)||(v.add(A.name),m.push("uniform ".concat(A.type," ").concat(A.name,";")))};e.forEach(function(E){return E.uniforms.forEach(x)}),n.forEach(function(E){return E.uniforms.forEach(x)});var b=n.map(function(E){return se(E.widthFactor)}).join(", "),T=Math.max.apply(Math,Z(e.map(function(E){return E.minBodyLengthRatio||0}))),S=`#version 300 es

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
`).concat(c,`
`).concat(g,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(b,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(mt,`
`).concat($t,`

// Shape SDFs for node boundary clamping
`).concat(wu(),`
`).concat(Au(new Set(l)),`

// Path functions
`).concat(Lo(e),`
`).concat(Po(e),`
`).concat(zm(e),`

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
`);return S}var Ia=0,yu=1,Fa=2;function Om(e,n,t){var r=[];t&&(r.push([Ia,0,-1],[Ia,0,1]),r.push([Ia,1,-1],[Ia,1,1]));for(var a=0;a<=e;a++){var i=a/e;r.push([yu,i,-1],[yu,i,1])}return n&&(r.push([Fa,0,-1],[Fa,0,1]),r.push([Fa,1,-1],[Fa,1,1])),{data:r,attributes:[{name:"a_zone",size:1,type:_r},{name:"a_zoneT",size:1,type:_r},{name:"a_side",size:1,type:_r}],verticesPerEdge:r.length}}function Bm(e,n,t,r){var a=tt([].concat(Z(e),Z(t))),i=Ar(a),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],u=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(v){return v.uniforms.forEach(u)}),n.forEach(function(v){return v.uniforms.forEach(u)}),t.forEach(function(v){return v.uniforms.forEach(u)});var c=r.map(function(v){var m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," ").concat(v.name,";")}).join(`
`),d=n.map(function(v){return se(v.widthFactor)}).join(", "),f=Math.max.apply(Math,Z(e.map(function(v){return v.minBodyLengthRatio||0}))),g=t.some(function(v){return v.needsNodeColors}),p=e.some(function(v){return v.needsNodeSize}),y=`#version 300 es

// Constant attributes (per vertex)
`.concat(c,`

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(d,`);

// All path functions
`).concat(Lo(e),`

// Path selector functions
`).concat(Po(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(mt,`
`).concat(g?Pu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(dn,`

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
`);return y}function Wm(e,n,t,r){var a=tt([].concat(Z(e),Z(t))),i=Ar(a),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],u=function(x){!o.has(x.name)&&!s.has(x.name)&&(s.add(x.name),l.push("uniform ".concat(x.type," ").concat(x.name,";")))};e.forEach(function(m){return m.uniforms.forEach(u)}),n.forEach(function(m){return m.uniforms.forEach(u)}),t.forEach(function(m){return m.uniforms.forEach(u)});var c=n.map(function(m){var x;return se((x=m.baseRatio)!==null&&x!==void 0?x:.5)}).join(", "),d=function(x){var b,T;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(x,"]"):se((b=(T=n[0])===null||T===void 0?void 0:T.baseRatio)!==null&&b!==void 0?b:.5)},f=n.some(function(m){return ut(m.length)?!0:m.length>0}),g=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),y=t.map(function(m,x){return"  // Layer ".concat(x+1,": ").concat(m.name,`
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
const float EXTREMITY_BASE_RATIOS[`.concat(n.length,"] = float[](").concat(c,");"):"",`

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
`).concat(Lo(e),`

// Path selector functions
`).concat(Po(e),`

// All extremity functions
`).concat(Im(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Nm(n),`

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
`).concat(r?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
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
`);return v}function Um(e,n,t){var r=ut(n.length)?!0:n.length>0,a=ut(t.length)?!0:t.length>0;if(e.generateConstantData){var i=e.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Om(e.segments,r,a)}function So(e){var n,t=Ju(e),r=t.paths,a=t.extremities,i=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,u=new Map,c=U(r),d;try{for(c.s();!(d=c.n()).done;){var f=d.value,g=U(a),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=U(a),m;try{for(v.s();!(m=v.n()).done;){var x=m.value,b="".concat(f.name,":").concat(y.name,":").concat(x.name),T=Um(f,y,x);s.set(b,T.verticesPerEdge),l.set(b,T.data);var S=U(T.attributes),E;try{for(S.s();!(E=S.n()).done;){var A=E.value;u.has(A.name)||u.set(A.name,A)}}catch(Q){S.e(Q)}finally{S.f()}}}catch(Q){v.e(Q)}finally{v.f()}}}catch(Q){g.e(Q)}finally{g.f()}}}catch(Q){c.e(Q)}finally{c.f()}var w=Array.from(u.values()),_={};w.forEach(function(Q,ee){_[Q.name]=ee});var D=0,P="",R=U(s),L;try{for(R.s();!(L=R.n()).done;){var k=oe(L.value,2),I=k[0],G=k[1];G>D&&(D=G,P=I)}}catch(Q){R.e(Q)}finally{R.f()}var z=l.get(P)||[],M=P.split(":"),N=oe(M,1),B=N[0],X=r.find(function(Q){return Q.name===B}),V=[];X!=null&&X.generateConstantData?V=X.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var te=z.map(function(Q){var ee=new Array(w.length).fill(0);return V.forEach(function(st,Be){var At=_[st.name];At!==void 0&&Be<Q.length&&(ee[At]=Q[Be])}),ee});return{vertexShader:Bm(r,a,i,w),fragmentShader:Wm(r,a,i,o),uniforms:Pm(r,a,i),attributes:$m(),verticesPerEdge:D,constantData:te,constantAttributes:w,vertexCountsPerCombination:s,constantDataPerCombination:l}}function $m(e,n,t){return[{name:"a_edgeIndex",size:1,type:_r},{name:"a_color",size:4,type:vu,normalized:!0},{name:"a_id",size:4,type:vu,normalized:!0},{name:"a_opacity",size:1,type:_r}]}var Hm=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,tc=(function(){function e(n,t){ae(this,e),C(this,"uniformLocations",{});var r=t.paths,a=t.extremities,i=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=tt([].concat(Z(r),Z(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Bn(o,s).offsets).length>0,this.vertexShader=za(n,Gm(r,a,i,o,s)),this.fragmentShader=Ga(n,Hm),this.program=Oa(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var u=0,c=[].concat(Z(r),Z(a));u<c.length;u++){var d=c[u],f=U(d.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(b){f.e(b)}finally{f.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(b){return b.name}))),v=U(y),m;try{for(v.s();!(m=v.n()).done;){var x=m.value;this.uniformLocations[x]=n.getUniformLocation(this.program,x)}}catch(b){v.e(b)}finally{v.f()}this.vao=n.createVertexArray()}return ie(e,[{key:"run",value:function(t,r,a,i,o){if(a!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Ut),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Ut),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Wt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Wt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=U(this.customUniforms),c;try{for(u.s();!(c=u.n()).done;){var d=c.value;Ao(s,this.uniformLocations[d.name],d)}}catch(f){u.e(f)}finally{u.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function xr(e,n,t,r,a,i){if(e.length===1)return"".concat(r," ").concat(n,"(int pathId, ").concat(a,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(r," ").concat(n,"(int pathId, ").concat(a,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var jm=`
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
`;function Vm(e,n){var t=se(e),r=se(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(r,") return (ratio - ").concat(t,") / (").concat(r," - ").concat(t,`);
  return 1.0;
}
`)}var qm=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Xm=`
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
`;function nc(e){var n=e.paths,t=e.minVisibilityThreshold,r=e.fullVisibilityThreshold,a=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Zu(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Qu(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=a?`// Corner function selectors (only some paths have sharp corners)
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

`.concat(mt,`
`).concat(dn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(xr(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(xr(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(xr(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(xr(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(xr(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(jm,`
`).concat(Vm(t,r),`
`).concat(qm,`
`).concat(Xm,`
`)}var Km=pt.fontSize,Ym=new Map,rc=24,bu=(rc+1)*2;function Zm(e){var n=e.paths,t=e.fontSizeMode,r=e.headLengthRatio,a=e.tailLengthRatio,i=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",u=Ot(),c=tt([].concat(Z(n),[u])),d=Ar(c),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(se(Km),`;
const float HEAD_RATIO = `).concat(se(r),`;
const float TAIL_RATIO = `).concat(se(a),`;
const int RIBBON_SEGMENTS = `).concat(rc,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(nc({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`);return f}var Qm=`#version 300 es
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
`;function ac(e,n,t,r){var a=r.shaderConfig,i=a.paths,o=a.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Ot(),l=tt([].concat(Z(i),[s])),u=Ha([].concat(Z(i),[s]),l),c=Zm(a),d=(function(f){function g(p,y,v){var m;return ae(this,g),m=ye(this,g,[p,y,v]),C(m,"totalCount",0),C(m,"bufferCapacity",0),C(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new $a(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return be(g,f),ie(g,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP,b=[],T=0;T<bu;T++)b.push([T]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:bu,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:Qm,METHOD:x,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:v},{name:"a_edgeAttrIndex",size:1,type:v},{name:"a_baseFontSize",size:1,type:v},{name:"a_totalTextWidth",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_margin",size:1,type:v},{name:"a_padding",size:1,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:v}],CONSTANT_DATA:b}}},{key:"processEdgeLabelBackground",value:function(y,v,m){var x=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){x=this.edgeAttributeTexture.allocate(v);var b=this.packedAttributeData;ja(u,m.edgeAttributes,b,"",Ym,0),this.edgeAttributeTexture.updateAllAttributes(v,b)}var T=this.floats,S=this.ints,E=y*this.STRIDE;T[E++]=m.edgeIndex,T[E++]=x,T[E++]=m.baseFontSize,T[E++]=m.totalTextWidth,T[E++]=m.positionMode,T[E++]=m.margin,T[E++]=m.padding,T[E++]=m.color,S[E++]=m.id}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;if(m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width,y.height),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),x.u_edgeDataTexture!==void 0&&m.uniform1i(x.u_edgeDataTexture,y.edgeDataTextureUnit),x.u_edgeDataTextureWidth!==void 0&&m.uniform1i(x.u_edgeDataTextureWidth,y.edgeDataTextureWidth),x.u_edgeFrameTexture!==void 0&&m.uniform1i(x.u_edgeFrameTexture,y.edgeFrameTextureUnit),x.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(x.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&x.u_zoomSizeRatio!==void 0){var b=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(x.u_zoomSizeRatio,1/b(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&x.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ut),m.uniform1i(x.u_edgeAttributeTexture,Ut),m.uniform1i(x.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(x.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,v){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Ce(g,"renderProgram",this,3)([y,v])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ce(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Ce(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ht);return new d(e,n,t)}function ic(e){var n,t,r,a,i,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(r=e.fontSizeMode)!==null&&r!==void 0?r:"fixed",minVisibilityThreshold:(a=e.minVisibilityThreshold)!==null&&a!==void 0?a:.7,fullVisibilityThreshold:(i=e.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var Jm=pt.fontSize,ev=17/64;function tv(e){var n=e.paths,t=e.hasBorder,r=t===void 0?!1:t,a=e.fontSizeMode,i=a===void 0?"fixed":a,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,u=l===void 0?.6:l,c=e.keepUpright,d=c===void 0?!0:c,f=i==="scaled",g=n.some(function(x){return x.hasSharpCorners}),p=Ot(),y=tt([].concat(Z(n),[p])),v=Ar(y),m=`#version 300 es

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
`.concat(r?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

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
`).concat(r?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(r?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(se(Jm),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(se(ev),`;  // Baseline to visual center ratio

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
`).concat(nc({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:u}),`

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
`).concat(r?`  v_borderColor = a_borderColor;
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
`);return m}function nv(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,r=`#version 300 es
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
`);return r}function rv(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",r=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&r.push("u_zoomSizeRatio"),n&&r.push("u_borderWidth");var a=U(e),i;try{for(a.s();!(i=a.n()).done;){var o=i.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;r.includes(u.name)||r.push(u.name)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){a.e(c)}finally{a.f()}return r}function oc(e){var n=e.hasBorder,t=n===void 0?!1:n,r=e.fontSizeMode,a=r===void 0?"fixed":r;return{vertexShader:tv(e),fragmentShader:nv({hasBorder:t}),uniforms:rv(e.paths,t,a)}}var av=new Map;function iv(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function sc(e,n,t,r){var a=r.color,i=r.margin,o=r.textBorder,s=ic(r),l=s.paths,u=s.fontSizeMode,c=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=oc({paths:l,hasBorder:g,fontSizeMode:u,minVisibilityThreshold:c,fullVisibilityThreshold:d,keepUpright:f}),y=(function(v){function m(x,b,T){var S;ae(this,m),S=ye(this,m,[x,b,T]),C(S,"atlasTexture",null),C(S,"atlasNeedsUpdate",!1),C(S,"refreshTimeout",null),C(S,"labelGlyphCache",new Map),C(S,"edgeAttributeTexture",null);var E=Ot();if(S.attributeLayout=tt([].concat(Z(l),[E])),S.attrDescriptors=Ha([].concat(Z(l),[E]),S.attributeLayout),S.edgeAttributeTexture=new $a(x,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new ln,S.gamma=.025,S.sdfBuffer=pt.cutoff,S.atlasTexture=x.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");x.bindTexture(x.TEXTURE_2D,S.atlasTexture),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindTexture(x.TEXTURE_2D,null),S.atlasManager.on(ln.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var A={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(A),S}return be(m,v),ie(m,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,T=b.FLOAT,S=b.UNSIGNED_BYTE,E=b.TRIANGLE_STRIP,A=new Set,w=[],_=U(l),D;try{for(_.s();!(D=_.n()).done;){var P=D.value,R=U(P.attributes),L;try{for(R.s();!(L=R.n()).done;){var k=L.value,I=k.name.startsWith("a_")?k.name:"a_".concat(k.name);A.has(I)||(A.add(I),w.push({name:I,size:k.size,type:k.type}))}}catch(G){R.e(G)}finally{R.f()}}}catch(G){_.e(G)}finally{_.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:E,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:S,normalized:!0}].concat(Z(g?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),Z(w.filter(function(G){return!["a_curvature","curvature"].includes(G.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(b);return}var S=T.text,E=T.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,E);var A=[],w=[],_=0,D=U(S),P;try{for(D.s();!(P=D.n()).done;){var R=P.value,L=R.codePointAt(0);if(L===void 0){A.push(void 0),w.push(_);continue}var k=this.atlasManager.getGlyph(L,E);A.push(k),w.push(_),k&&(_+=k.advance)}}catch(I){D.e(I)}finally{D.f()}this.labelGlyphCache.set(b,{glyphs:A,xOffsets:w,totalWidth:_})}},{key:"processCharacter",value:function(b,T,S,E){var A,w,_,D=this.floats,P=this.STRIDE,R=b*P,L=this.labelGlyphCache.get(T.parentKey);if(!L||!L.glyphs[E]){for(var k=0;k<P;k++)D[R+k]=0;return}var I=L.glyphs[E],G=L.xOffsets[E],z=m.labelColor,M=z&&re(z)==="object"&&"color"in z&&z.color?z.color:T.color,N=He(M),B=R;D[B++]=T.edgeIndex,D[B++]=(A=(w=this.edgeAttributeTexture)===null||w===void 0?void 0:w.getIndex(T.parentKey))!==null&&A!==void 0?A:0,D[B++]=T.size,D[B++]=G,D[B++]=I.advance,D[B++]=L.totalWidth,D[B++]=iv(T.position),D[B++]=I.atlasWidth,D[B++]=I.atlasHeight,D[B++]=I.bearingX,D[B++]=-I.bearingY,D[B++]=I.atlasX,D[B++]=I.atlasY,D[B++]=I.atlasWidth,D[B++]=I.atlasHeight;var X=(_=m.labelMargin)!==null&&_!==void 0?_:T.margin;if(D[B++]=X,D[B++]=0,D[B++]=N,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",D[B++]=He(V)}var te=new Set,Q=U(l),ee;try{for(Q.s();!(ee=Q.n()).done;){var st=ee.value,Be=U(st.attributes),At;try{for(Be.s();!(At=Be.n()).done;){var En=At.value,rr=En.name.startsWith("a_")?En.name.slice(2):En.name;if(rr!=="curvature"&&!te.has(rr)){te.add(rr);for(var ar=0;ar<En.size;ar++)D[B++]=0}}}catch(ir){Be.e(ir)}finally{Be.f()}}}catch(ir){Q.e(ir)}finally{Q.f()}}},{key:"processEdgeLabel",value:function(b,T,S){if(this.prepareLabelGlyphs(b,S),this.edgeAttributeTexture&&!S.hidden&&S.text){this.edgeAttributeTexture.allocate(b);var E=this.packedAttributeData;ja(this.attrDescriptors,S.edgeAttributes,E,"",av,0),this.edgeAttributeTexture.updateAllAttributes(b,E)}return Ce(m,"processLabel",this,3)([b,T,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,T=this.atlasManager.getTextures();if(T.length!==0){var S=T[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,S.width,S.height,0,b.RGBA,b.UNSIGNED_BYTE,S.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,T){var S=T.gl,E=T.uniformLocations,A=this.atlasManager.getTextures(),w=A.length>0?[A[0].width,A[0].height]:[1,1];if(S.uniformMatrix3fv(E.u_matrix,!1,b.matrix),S.uniform1f(E.u_sizeRatio,b.sizeRatio),S.uniform1f(E.u_correctionRatio,b.correctionRatio),S.uniform1f(E.u_pixelRatio,b.pixelRatio),S.uniform1f(E.u_cameraAngle,b.cameraAngle),S.uniform1f(E.u_sdfBufferPixels,pt.buffer),S.uniform2f(E.u_resolution,b.width,b.height),S.uniform2f(E.u_atlasSize,w[0],w[1]),S.uniform1f(E.u_gamma,this.gamma),S.uniform1f(E.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(E.u_atlas,0),E.u_nodeDataTexture!==void 0&&S.uniform1i(E.u_nodeDataTexture,b.nodeDataTextureUnit),E.u_nodeDataTextureWidth!==void 0&&S.uniform1i(E.u_nodeDataTextureWidth,b.nodeDataTextureWidth),E.u_edgeDataTexture!==void 0&&S.uniform1i(E.u_edgeDataTexture,b.edgeDataTextureUnit),E.u_edgeDataTextureWidth!==void 0&&S.uniform1i(E.u_edgeDataTextureWidth,b.edgeDataTextureWidth),E.u_edgeFrameTexture!==void 0&&S.uniform1i(E.u_edgeFrameTexture,b.edgeFrameTextureUnit),E.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(E.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),g&&o&&E.u_borderWidth!==void 0){var _=o.width/pt.buffer*this.sdfBuffer;S.uniform1f(E.u_borderWidth,_)}if(this.edgeAttributeTexture&&E.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ut),S.uniform1i(E.u_edgeAttributeTexture,Ut),S.uniform1i(E.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(E.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),u==="scaled"&&E.u_zoomSizeRatio!==void 0){var D=this.renderer.getSetting("zoomToSizeRatioFunction"),P=1/D(b.zoomRatio);S.uniform1f(E.u_zoomSizeRatio,P)}}},{key:"renderProgram",value:function(b,T){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Ce(m,"renderProgram",this,3)([b,T])}},{key:"registerFont",value:function(b){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:T,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(b,T){var S=T||this.defaultFontKey,E=U(b),A;try{for(E.s();!(A=E.n()).done;){var w=A.value;this.atlasManager.ensureGlyphs(w,S)}}catch(_){E.e(_)}finally{E.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(b,T){var S=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var E=0,A=U(b),w;try{for(A.s();!(w=A.n()).done;){var _=w.value,D=_.codePointAt(0);if(D!==void 0){var P=this.atlasManager.getGlyph(D,S);P&&(E+=P.advance)}}}catch(R){A.e(R)}finally{A.f()}return E}},{key:"measureLabel",value:function(b,T,S){var E=this.measureLabelAtlasWidth(b,S),A=T/pt.fontSize;return{width:E*A,height:T,textHeight:T}}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ce(m,"kill",this,3)([])}}])})(ko);return C(y,"labelColor",a),C(y,"labelMargin",i),new y(e,n,t)}function ov(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Io(e,n,t,r,a,i,o){var s,l,u=Ju(r),c=u.paths,d=u.layers,f=u.defaultHead,g=u.defaultTail,p=[ov()].concat(Z(u.extremities)),y={},v={};c.forEach(function(R,L){return y[R.name]=L}),p.forEach(function(R,L){return v[R.name]=L});var m=(s=v[f])!==null&&s!==void 0?s:0,x=(l=v[g])!==null&&l!==void 0?l:0,b=null,T=tt([].concat(Z(c),Z(d))),S=(function(R){function L(k,I,G){var z;ae(this,L),b||(b=So({paths:c,extremities:p,layers:d,antialias:a})),z=ye(this,L,[k,I,G]),C(z,"layerLifecycles",new Map),C(z,"needsShaderRegeneration",!1),C(z,"edgeAttributeTexture",null),C(z,"layout",T),C(z,"attrDescriptors",[]),C(z,"lifecycleIndexOffset",c.length),z._pickingBuffer=I,z.edgeAttributeTexture=new $a(k,z.layout),z.packedAttributeData=new Float32Array(z.layout.floatsPerItem),d.forEach(function(N,B){if(N.lifecycle){var X={gl:k,renderer:{refresh:function(){return G.refresh()}},getUniformLocation:function(te){return k.getUniformLocation(z.normalProgram.program,te)},requestShaderRegeneration:function(){z.needsShaderRegeneration=!0},requestRefresh:function(){G.refresh()}};z.layerLifecycles.set(B,N.lifecycle(X))}}),z.layerLifecycles.forEach(function(N){var B;return(B=N.init)===null||B===void 0?void 0:B.call(N)});var M=new Map;return z.layerLifecycles.forEach(function(N,B){N.getAttributeData&&M.set(c.length+B,N)}),z.attrDescriptors=Ha([].concat(Z(c),Z(d)),z.layout,M),z}return be(L,R),ie(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(I,G,z){var M=I,N=0,B=m,X=x,V=G?M.selfLoopPath:z&&M.parallelPath?M.parallelPath:M.path;V&&y[V]!==void 0&&(N=y[V]),M.head&&M.head!=="none"&&v[M.head]!==void 0&&(B=v[M.head]),M.tail&&M.tail!=="none"&&v[M.tail]!==void 0&&(X=v[M.tail]);var te=p[B],Q=p[X];return{pathId:N,headId:B,tailId:X,headLengthRatio:ut(te.length)?0:te.length,tailLengthRatio:ut(Q.length)?0:Q.length}}},{key:"getDefinition",value:function(){var I=WebGL2RenderingContext,G=I.TRIANGLE_STRIP,z=G,M=b;return{VERTICES:M.verticesPerEdge,VERTEX_SHADER_SOURCE:M.vertexShader,FRAGMENT_SHADER_SOURCE:M.fragmentShader,METHOD:z,UNIFORMS:M.uniforms,ATTRIBUTES:M.attributes,CONSTANT_ATTRIBUTES:M.constantAttributes,CONSTANT_DATA:M.constantData}}},{key:"maybeRegenerateShaders",value:function(){var I=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var G=d.map(function(te,Q){var ee=I.layerLifecycles.get(Q);return ee!=null&&ee.regenerate?ee.regenerate():te});b=So({paths:c,extremities:p,layers:G,antialias:this.renderer.getSetting("antialiasEdges")});var z=this.normalProgram.gl,M=this.normalProgram,N=M.program,B=M.buffer,X=M.vertexShader,V=M.fragmentShader;z.deleteProgram(N),z.deleteBuffer(B),z.deleteShader(X),z.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",z,b.vertexShader,b.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(I,G,z,M,N,B){var X=G*this.STRIDE;if(N.visibility==="hidden"||z.visibility==="hidden"||M.visibility==="hidden"){for(var V=X+this.STRIDE;X<V;X++)this.floats[X]=0;this.floats[G*this.STRIDE]=Fu;return}this.processVisibleItem(rn(I),X,z,M,N,B)}},{key:"processVisibleItem",value:function(I,G,z,M,N,B){var X,V=this.floats,te=this.ints;V[G++]=B,V[G++]=He(N.color),te[G++]=I,V[G++]=(X=N.opacity)!==null&&X!==void 0?X:1;var Q=this.packedAttributeData;ja(this.attrDescriptors,N,Q,N.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(B,Q)}},{key:"setUniforms",value:function(I,G){var z=this,M=G.gl,N=G.uniformLocations;N.u_matrix&&M.uniformMatrix3fv(N.u_matrix,!1,I.matrix),N.u_sizeRatio&&M.uniform1f(N.u_sizeRatio,I.sizeRatio),N.u_correctionRatio&&M.uniform1f(N.u_correctionRatio,I.correctionRatio),N.u_zoomRatio&&M.uniform1f(N.u_zoomRatio,I.zoomRatio),N.u_pixelRatio&&M.uniform1f(N.u_pixelRatio,I.pixelRatio),N.u_cameraAngle&&M.uniform1f(N.u_cameraAngle,I.cameraAngle),N.u_feather&&M.uniform1f(N.u_feather,I.antiAliasingFeather),N.u_minEdgeThickness&&M.uniform1f(N.u_minEdgeThickness,I.minEdgeThickness),N.u_pickingPadding&&M.uniform1f(N.u_pickingPadding,I.edgePickingPadding),N.u_nodeDataTexture&&M.uniform1i(N.u_nodeDataTexture,I.nodeDataTextureUnit),N.u_nodeDataTextureWidth&&M.uniform1i(N.u_nodeDataTextureWidth,I.nodeDataTextureWidth),N.u_edgeDataTexture&&M.uniform1i(N.u_edgeDataTexture,I.edgeDataTextureUnit),N.u_edgeDataTextureWidth&&M.uniform1i(N.u_edgeDataTextureWidth,I.edgeDataTextureWidth),N.u_edgeFrameTexture&&M.uniform1i(N.u_edgeFrameTexture,I.edgeFrameTextureUnit),N.u_edgeFrameTextureWidth&&M.uniform1i(N.u_edgeFrameTextureWidth,I.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Ut),N.u_edgeAttributeTexture&&M.uniform1i(N.u_edgeAttributeTexture,Ut),N.u_edgeAttributeTextureWidth&&M.uniform1i(N.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),N.u_edgeAttributeTexelsPerEdge&&M.uniform1i(N.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var B=new Set;c.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})}),p.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})}),d.forEach(function(X){X.uniforms.forEach(function(V){B.has(V.name)||(B.add(V.name),z.setTypedUniform(V,G))})})}},{key:"render",value:function(I,G,z){this.maybeRegenerateShaders(),Ce(L,"render",this,3)([I,G,z])}},{key:"renderProgram",value:function(I,G){this.layerLifecycles.forEach(function(z){var M;return(M=z.beforeRender)===null||M===void 0?void 0:M.call(z)}),Ce(L,"renderProgram",this,3)([I,G])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(I){var G;return(G=I.kill)===null||G===void 0?void 0:G.call(I)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ce(L,"kill",this,3)([])}}])})(Ht),E=p[m],A=p[x],w=$({paths:c,headLengthRatio:ut(E.length)?0:E.length,tailLengthRatio:ut(A.length)?0:A.length},r.label),_=ic(w),D=function(){return{labelProgram:sc(e,null,t,w),labelBackgroundProgram:ac(e,n,t,{shaderConfig:_})}},P=new tc(e,{paths:c,extremities:p,layers:d,nodeShapes:i,nodeLayers:o});return{edgeProgram:new S(e,null,t),createLabelPrograms:D,framePass:P}}function sv(e){return re(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function lv(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function uv(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function cv(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function dv(e){return re(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function hv(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function fv(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function gv(e){return re(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function pv(e){if(sv(e))return e;if(hv(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function mv(e){if(lv(e))return e;if(Vl(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function vv(e){if(uv(e))return e;if(fv(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function yv(e){if(dv(e))return e;if(ql(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function bv(e){if(cv(e))return e;if(gv(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function lc(e){var n,t,r=(n=e?.shapes)!==null&&n!==void 0?n:vr.shapes,a=(t=e?.layers)!==null&&t!==void 0?t:vr.layers,i=r.map(pv),o=a.map(mv);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function xv(e){var n,t,r,a=(n=e?.paths)!==null&&n!==void 0?n:Pn.paths,i=(t=e?.extremities)!==null&&t!==void 0?t:Pn.extremities,o=(r=e?.layers)!==null&&r!==void 0?r:Pn.layers,s=a.map(vv),l=i.map(bv).filter(function(c){return c!==null}),u=o.map(yv);if(s.length===0)throw new Error("At least one edge path must be specified.");if(u.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:u}}function uc(e,n){var t={},r=U(e),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;i.variables&&Object.assign(t,i.variables)}}catch(o){r.e(o)}finally{r.f()}return Object.assign(t,n||{}),t}function cc(e,n,t,r,a){var i=lc(r),o=i.shapes,s=i.layers,l=uc(o,r?.variables),u=Do(e,n,t,{shapes:o,layers:s,label:r?.label,backdrop:r?.backdrop,labelAttachments:r?.labelAttachments},a);return $($({},u),{},{variables:l})}function dc(e,n,t,r,a,i){var o=xv(r),s=o.paths,l=o.extremities,u=o.layers,c=lc(i),d=c.shapes,f=c.layers,g=uc(s,r?.variables),p=Io(e,n,t,{paths:s,extremities:l,layers:u,defaultHead:r?.defaultHead,defaultTail:r?.defaultTail,label:r?.label},a,d,f);return $($({},p),{},{variables:g,paths:s})}var Sv=2;function hc(e,n,t){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Sv,a=n.canvas,i=a.width,o=a.height,s=t.x,l=t.y,u=t.rowHeight,c=t.maxRowWidth,d={},f=[],g=U(e),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=y.width+r,m=y.height+r;if(v>i||m>o||s+v>i&&l+u+m>o){f.push(y);continue}s+v>i&&(c=Math.max(c,s),s=0,l+=u,u=m),y.draw(n,s,l),d[y.key]={x:s,y:l,width:y.width,height:y.height},s+=v,u=Math.max(u,m)}}catch(x){g.e(x)}finally{g.f()}return c=Math.max(c,s),{atlas:d,cursor:{x:s,y:l,rowHeight:u,maxRowWidth:c},remaining:f}}function je(e,n,t,r){var a=Object.defineProperty;try{a({},"",{})}catch{a=0}je=function(i,o,s,l){function u(c,d){je(i,c,function(f){return this._invoke(c,d,f)})}o?a?a(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},je(e,n,t,r)}function Ve(){var e,n,t=typeof Symbol=="function"?Symbol:{},r=t.iterator||"@@iterator",a=t.toStringTag||"@@toStringTag";function i(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return je(x,"_invoke",(function(b,T,S){var E,A,w,_=0,D=S||[],P=!1,R={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(k,I){return E=k,A=0,w=e,R.n=I,o}};function L(k,I){for(A=k,w=I,n=0;!P&&_&&!G&&n<D.length;n++){var G,z=D[n],M=R.p,N=z[2];k>3?(G=N===I)&&(w=z[(A=z[4])?5:(A=3,3)],z[4]=z[5]=e):z[0]<=M&&((G=k<2&&M<z[1])?(A=0,R.v=I,R.n=z[1]):M<N&&(G=k<3||z[0]>I||I>N)&&(z[4]=k,z[5]=I,R.n=N,A=0))}if(G||k>1)return o;throw P=!0,I}return function(k,I,G){if(_>1)throw TypeError("Generator is already running");for(P&&I===1&&L(I,G),A=I,w=G;(n=A<2?e:w)||!P;){E||(A?A<3?(A>1&&(R.n=-1),L(A,w)):R.n=w:R.v=w);try{if(_=2,E){if(A||(k="next"),n=E[k]){if(!(n=n.call(E,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,A<2&&(A=0)}else A===1&&(n=E.return)&&n.call(E),A<2&&(w=TypeError("The iterator does not provide a '"+k+"' method"),A=1);E=e}else if((n=(P=R.n<0)?w:b.call(T,R))!==o)break}catch(z){E=e,A=1,w=z}finally{_=1}}return{value:n,done:P}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function u(){}n=Object.getPrototypeOf;var c=[][r]?n(n([][r]())):(je(n={},r,function(){return this}),n),d=u.prototype=s.prototype=Object.create(c);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,u):(g.__proto__=u,je(g,a,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=u,je(d,"constructor",u),je(u,"constructor",l),l.displayName="GeneratorFunction",je(u,a,"GeneratorFunction"),je(d),je(d,a,"Generator"),je(d,r,function(){return this}),je(d,"toString",function(){return"[object Generator]"}),(Ve=function(){return{w:i,m:f}})()}function fc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(u){return void t(u)}s.done?n(l):Promise.resolve(l).then(r,a)}function Un(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(l){fc(i,r,a,o,s,"next",l)}function s(l){fc(i,r,a,o,s,"throw",l)}o(void 0)})}}var qa=new Map,gc=!1;function _v(e){return new Promise(function(n,t){var r=new FileReader;r.onload=function(){return n(r.result)},r.onerror=t,r.readAsDataURL(e)})}function Tv(e){if(!qa.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(_v).catch(function(){return qa.delete(e),null});qa.set(e,n)}return qa.get(e)}function Ev(e){return Fo.apply(this,arguments)}function Fo(){return Fo=Un(Ve().m(function e(n){var t,r,a;return Ve().w(function(i){for(;;)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=n,r=Array.from(t.querySelectorAll("img[src]")),a=r.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(a.map((function(){var o=Un(Ve().m(function s(l){var u;return Ve().w(function(c){for(;;)switch(c.n){case 0:return c.n=1,Tv(l.getAttribute("src"));case 1:u=c.v,u&&l.setAttribute("src",u);case 2:return c.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,t.innerHTML)}},e)})),Fo.apply(this,arguments)}function pc(e){return Mo.apply(this,arguments)}function Mo(){return Mo=Un(Ve().m(function e(n){var t,r,a,i,o,s,l,u,c,d,f,g,p,y=arguments;return Ve().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:1,r=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,a=new DOMParser,i=a.parseFromString(r,"image/svg+xml"),o=i.querySelector("svg"),o){v.n=1;break}return v.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(u=o.getAttribute("viewBox"),u&&(c=u.trim().split(/[\s,]+/),s=parseFloat(c[2]),l=parseFloat(c[3]))),!(!(s>0)||!(l>0))){v.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),v.a(2,null);case 2:return d=Math.ceil(s*t),f=Math.ceil(l*t),g=new Blob([r],{type:"image/svg+xml"}),p=URL.createObjectURL(g),v.a(2,new Promise(function(m){var x=new Image;x.onload=function(){var b=document.createElement("canvas");b.width=d,b.height=f,b.getContext("2d").drawImage(x,0,0,d,f),URL.revokeObjectURL(p);try{b.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){gc||(gc=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw T}m(b)},x.onerror=function(){URL.revokeObjectURL(p),m(null)},x.src=p}))}},e)})),Mo.apply(this,arguments)}function wv(e,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var r=t.getBoundingClientRect(),a=r.width,i=r.height;return document.body.removeChild(t),{width:Math.ceil(a),height:Math.ceil(i)}}function Av(e,n,t,r){return No.apply(this,arguments)}function No(){return No=Un(Ve().m(function e(n,t,r,a){var i,o,s,l,u,c,d,f,g=arguments;return Ve().w(function(p){for(;;)switch(p.n){case 0:return i=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,p.n=1,Ev(o);case 1:return s=p.v,(r==null||a==null)&&(l=wv(s,t),r=r??l.width,a=a??l.height),u=Math.ceil(r*i),c=Math.ceil(a*i),d=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(u,'" height="').concat(c,'" viewBox="0 0 ').concat(r," ").concat(a,'">')+'<foreignObject width="'.concat(r,'" height="').concat(a,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,pc(f,1))}},e)})),No.apply(this,arguments)}function kv(e){return zo.apply(this,arguments)}function zo(){return zo=Un(Ve().m(function e(n){var t,r=arguments,a;return Ve().w(function(i){for(;;)switch(i.n){case 0:t=r.length>1&&r[1]!==void 0?r[1]:1,a=n.type,i.n=a==="canvas"?1:a==="svg"?2:a==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.a(2,pc(n.svg,t));case 3:return i.a(2,Av(n.html,n.css,n.width,n.height,t));case 4:return i.a(2)}},e)})),zo.apply(this,arguments)}var Wn=2048,mc=(function(){function e(n,t,r){ae(this,e),C(this,"cache",new Map),C(this,"pending",new Set),C(this,"atlas",{}),C(this,"glTexture",null),C(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=r,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=Wn,this.packCanvas.height=Wn,this.packCtx=this.packCanvas.getContext("2d")}return ie(e,[{key:"renderAttachment",value:function(t,r,a){var i=this,o="".concat(t,":").concat(r);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[r];if(s){var l=s(a);if(l){this.pending.add(o);var u=a.pixelRatio;Promise.resolve(l).then((function(){var c=Un(Ve().m(function d(f){var g;return Ve().w(function(p){for(;;)switch(p.n){case 0:if(i.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(i.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,kv(f,u);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:i.cache.set(o,{image:g,width:g.width,height:g.height}),i.dirty=!0,i.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return c.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(u,c){t.push({key:c,width:u.width,height:u.height,draw:function(f,g,p){f.drawImage(u.image,g,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var r={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,Wn,Wn);var a=hc(t,this.packCtx,r),i=a.atlas,o=a.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(Wn,"x").concat(Wn," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+wr),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var r=this.gl;r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,r){var a="".concat(t,":").concat(r);return this.atlas[a]||null}},{key:"invalidateNode",value:function(t){var r="".concat(t,":"),a=U(this.cache.keys()),i;try{for(a.s();!(i=a.n()).done;){var o=i.value;o.startsWith(r)&&(this.cache.delete(o),this.dirty=!0)}}catch(c){a.e(c)}finally{a.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;u.startsWith(r)&&this.pending.delete(u)}}catch(c){s.e(c)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Go=(function(){function e(n){ae(this,e),C(this,"buckets",new Map),C(this,"keyDepth",new Map);var t=U(n),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;this.buckets.set(a,new Set)}}catch(i){t.e(i)}finally{t.f()}}return ie(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,r){var a,i=this.keyDepth.get(t);if(i!==r){var o=this.buckets.get(r);if(!o)throw new Error('Sigma: "'.concat(r,'" is not a declared depth layer'));i!==void 0&&((a=this.buckets.get(i))===null||a===void 0||a.delete(t)),o.add(t),this.keyDepth.set(t,r)}}},{key:"remove",value:function(t){var r=this.keyDepth.get(t);r!==void 0&&(this.buckets.get(r).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;a.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,r){var a=this.buckets.get(t);return!a||a.size===0?[]:Z(a).sort(function(i,o){return r(i)-r(o)})}}])})(),vc=(function(e){function n(t,r){return ae(this,n),ye(this,n,[t,2,r])}return be(n,e),ie(n,[{key:"updateNode",value:function(r,a,i,o,s,l,u,c){var d=this.indexMap.get(r);if(d===void 0)throw new Error('Node "'.concat(r,'" not allocated in NodeDataTexture'));var f=Lt(c),g=oe(f,4),p=g[0],y=g[1],v=g[2],m=g[3],x=d*2*4;this.data[x]=a,this.data[x+1]=i,this.data[x+2]=o,this.data[x+3]=s,this.data[x+4]=l,this.data[x+5]=u,this.data[x+6]=p*65536+y*256+v,this.data[x+7]=m/255,this.markDirty(d)}}])})(Er),Rv=1024,Dv=1.5,Oo=(function(){function e(n,t){var r;if(ae(this,e),C(this,"texture",null),C(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((r=t.initialCapacity)!==null&&r!==void 0?r:Rv);var a=this.computeDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.create()}return ie(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var r=Math.min(t,this.maxTextureSize),a=Math.ceil(t/r);return{width:r,height:a}}},{key:"create",value:function(){var t=this.gl,r=this.channels===1?t.R32F:t.RGBA32F,a=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,r,this.textureWidth,this.textureHeight,0,a,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var r=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Dv));var a=this.computeDimensions(this.capacity);this.textureWidth=a.width,this.textureHeight=a.height,this.texture&&r.deleteTexture(this.texture),this.framebuffer&&r.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var r=this.gl;r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),yc=(function(e){function n(t,r){return ae(this,n),ye(this,n,[t,2,r])}return be(n,e),ie(n,[{key:"updateEdge",value:function(r,a,i,o,s,l){var u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,c=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(r);if(f===void 0)throw new Error('Edge "'.concat(r,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=a,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=u,this.data[g+7]=(c&15)<<4|d&15,this.markDirty(f)}}])})(Er);var tS=Ue(zt()),nS=Ue(sn());function Cv(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function bc(e,n){if(e==null)return{};var t,r,a=Cv(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)t=i[r],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(a[t]=e[t])}return a}var Lv=["factor"],Pv=["factor"],xc=1.5,Bo={x:.5,y:.5,angle:0,ratio:1},Sc=(function(e){function n(){var t;ae(this,n);for(var r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return t=ye(this,n,[].concat(a)),C(t,"minRatio",null),C(t,"maxRatio",null),C(t,"enabled",!0),C(t,"enabledZooming",!0),C(t,"enabledPanning",!0),C(t,"enabledRotation",!0),C(t,"constrainState",null),C(t,"state",$({},Bo)),C(t,"previousState",$({},Bo)),C(t,"nextFrame",null),C(t,"currentAnimationFrom",null),C(t,"currentAnimationTo",null),C(t,"animationCallback",null),t}return be(n,e),ie(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return $({},this.state)}},{key:"getPreviousState",value:function(){return $({},this.previousState)}},{key:"getBoundedRatio",value:function(r){var a=r;return typeof this.minRatio=="number"&&(a=Math.max(a,this.minRatio)),typeof this.maxRatio=="number"&&(a=Math.min(a,this.maxRatio)),a}},{key:"validateState",value:function(r){var a=this.getState();return this.enabledPanning&&typeof r.x=="number"&&(a.x=r.x),this.enabledPanning&&typeof r.y=="number"&&(a.y=r.y),this.enabledZooming&&typeof r.ratio=="number"&&(a.ratio=this.getBoundedRatio(r.ratio)),this.enabledRotation&&typeof r.angle=="number"&&(a.angle=r.angle),this.constrainState?this.constrainState(a):a}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(r){if(!this.enabled)return this;var a=this.validateState(r);return lu(this.state,a)?this:(this.previousState=this.state,this.state=a,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(r){return this.setState(r(this.getState())),this}},{key:"animate",value:function(r,a){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(r,$($({},du),a),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=r.factor,i=a===void 0?xc:a,o=bc(r,Lv);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=r.factor,i=a===void 0?xc:a,o=bc(r,Pv);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(r){return this.animate(Bo,r)}},{key:"runAnimation",value:function(r,a,i){var o=this,s=xa(a.easing),l=Date.now(),u=this.getState(),c=this.validateState(r),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=a.duration>0?(Date.now()-l)/a.duration:1;if(g>=1){o.nextFrame=null,o.setState(c),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:u.x+(c.x-u.x)*p,y:u.y+(c.y-u.y)*p,angle:u.angle+(c.angle-u.angle)*p,ratio:u.ratio+(c.ratio-u.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=u,this.currentAnimationTo=c,this.animationCallback=i,this.emit("animationStart",{from:u,to:c}),d()}},{key:"resolveAnimation",value:function(){var r=this.animationCallback;this.animationCallback=null,r&&r()}},{key:"emitAnimationEnd",value:function(r){var a=this.currentAnimationFrom,i=this.currentAnimationTo;!a||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:a,to:i,completed:r}))}}],[{key:"from",value:function(r){var a=new n;return a.setState(r)}}])})(Ea);function qe(e,n){var t=n.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function vt(e,n){var t=$($({},qe(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function hn(e){var n="x"in e?e:$($({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Iv(e,n){var t=vt(e,n);return t.delta=zc(e),t}var Fv=2;function Ya(e){for(var n=[],t=0,r=Math.min(e.length,Fv);t<r;t++)n.push(e[t]);return n}function kr(e,n,t){var r={touches:Ya(e.touches).map(function(a){return qe(a,t)}),previousTouches:n.map(function(a){return qe(a,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){r.sigmaDefaultPrevented=!0},original:e};return r}function zc(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Gc=(function(e){function n(t,r){var a;return ae(this,n),a=ye(this,n),a.container=t,a.renderer=r,a}return be(n,e),ie(n)})(Ea),Mv=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Nv=Mv.reduce(function(e,n){return $($({},e),{},C({},n,ka[n]))},{});function Rr(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var zv=(function(e){function n(t,r){var a;return ae(this,n),a=ye(this,n,[t,r]),C(a,"enabled",!0),C(a,"draggedEvents",0),C(a,"downStartTime",null),C(a,"lastMouseX",null),C(a,"lastMouseY",null),C(a,"isMouseDown",!1),C(a,"isMoving",!1),C(a,"isPanningStage",!1),C(a,"movingTimeout",null),C(a,"startCameraState",null),C(a,"clicks",0),C(a,"doubleClickTimeout",null),C(a,"isRightMouseDown",!1),C(a,"startRotationAngle",null),C(a,"startCameraAngle",null),C(a,"currentWheelDirection",0),C(a,"lastWheelAnimationId",0),C(a,"settings",Nv),a.handleRightClick=a.handleRightClick.bind(a),a.handleDown=a.handleDown.bind(a),a.handleUp=a.handleUp.bind(a),a.handleMove=a.handleMove.bind(a),a.handleWheel=a.handleWheel.bind(a),a.handleLeave=a.handleLeave.bind(a),a.handleEnter=a.handleEnter.bind(a),t.addEventListener("contextmenu",a.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",a.handleDown,{capture:!1}),t.addEventListener("wheel",a.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",a.handleLeave,{capture:!1}),t.addEventListener("pointerenter",a.handleEnter,{capture:!1}),document.addEventListener("pointermove",a.handleMove,{capture:!1}),document.addEventListener("pointerup",a.handleUp,{capture:!1}),a}return be(n,e),ie(n,[{key:"kill",value:function(){var r=this.container;r.removeEventListener("contextmenu",this.handleRightClick),r.removeEventListener("pointerdown",this.handleDown),r.removeEventListener("wheel",this.handleWheel),r.removeEventListener("pointerleave",this.handleLeave),r.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(r){var a=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(r);setTimeout(function(){a.clicks=0,a.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",vt(r,this.container))}}},{key:"handleRightClick",value:function(r){this.enabled&&(this.settings.enableCameraMouseRotation&&r.preventDefault(),this.emit("rightClick",vt(r,this.container)))}},{key:"handleDoubleClick",value:function(r){if(this.enabled){r.preventDefault(),r.stopPropagation();var a=vt(r,this.container);if(this.emit("doubleClick",a),!a.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(qe(r,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(r){if(!(!this.enabled||Rr(r))){if(r.button===0){this.startCameraState=this.renderer.getCamera().getState();var a=qe(r,this.container),i=a.x,o=a.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(r.button===2&&this.settings.enableCameraMouseRotation){var s=qe(r,this.container),l=s.x,u=s.y,c=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(u-d,l-c),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",vt(r,this.container))}}},{key:"handleUp",value:function(r){var a=this;if(!(!this.enabled||Rr(r)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",vt(r,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=qe(r,this.container),s=o.x,l=o.y,u=i.getState(),c=i.getPreviousState();this.isMoving?i.animate({x:u.x+this.settings.inertiaRatio*(u.x-c.x),y:u.y+this.settings.inertiaRatio*(u.y-c.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:u.x,y:u.y}),this.isMoving=!1,setTimeout(function(){var d=a.draggedEvents>0;a.draggedEvents=0;var f=a.renderer.getSetting("hideEdgesOnMove")||a.renderer.getSetting("hideLabelsOnMove");d&&f&&a.renderer.refresh()},0),this.emit("mouseup",vt(r,this.container)),(r.target===this.container||r.composedPath()[0]===this.container)&&this.handleClick(r)}}},{key:"handleMove",value:function(r){var a=this;if(!(!this.enabled||Rr(r))){var i=vt(r,this.container);if(this.emit("mousemovebody",i),(r.target===this.container||r.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){a.movingTimeout=null,a.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=qe(r,this.container),l=s.x,u=s.y,c=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:u}),f=c.x-d.x,g=c.y-d.y,p=o.getState(),y=p.x+f,v=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:v}),this.lastMouseX=l,this.lastMouseY=u,r.preventDefault(),r.stopPropagation()}if(this.isRightMouseDown){var m=qe(r,this.container),x=m.x,b=m.y,T=this.container.offsetWidth/2,S=this.container.offsetHeight/2,E=Math.atan2(b-S,x-T),A=E-this.startRotationAngle,w=this.renderer.getCamera();w.setState({angle:this.startCameraAngle+A}),r.preventDefault(),r.stopPropagation()}}}}},{key:"handleLeave",value:function(r){Rr(r)||this.emit("mouseleave",vt(r,this.container))}},{key:"handleEnter",value:function(r){Rr(r)||this.emit("mouseenter",vt(r,this.container))}},{key:"handleWheel",value:function(r){var a=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=Iv(r,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!r.ctrlKey&&!r.metaKey){this.renderer._showGestureHint("wheel");return}var l=zc(r);if(l){r.preventDefault(),r.stopPropagation();var u=i.getState().ratio,c=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=i.getBoundedRatio(u*c),f=l>0?1:-1,g=Date.now();if(u!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(qe(r,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){a.lastWheelAnimationId===p&&(a.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(r){this.settings=r}}])})(Gc),Gv=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Ov=Gv.reduce(function(e,n){return $($({},e),{},C({},n,ka[n]))},{}),Bv=(function(e){function n(t,r){var a;return ae(this,n),a=ye(this,n,[t,r]),C(a,"enabled",!0),C(a,"isMoving",!1),C(a,"hasMoved",!1),C(a,"isPanningStage",!1),C(a,"isZoomingStage",!1),C(a,"touchMode",0),C(a,"startTouchesPositions",[]),C(a,"lastTouches",[]),C(a,"lastTap",null),C(a,"settings",Ov),a.handleStart=a.handleStart.bind(a),a.handleLeave=a.handleLeave.bind(a),a.handleMove=a.handleMove.bind(a),t.addEventListener("touchstart",a.handleStart,{capture:!1}),t.addEventListener("touchcancel",a.handleLeave,{capture:!1}),document.addEventListener("touchend",a.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",a.handleMove,{capture:!1,passive:!1}),a}return be(n,e),ie(n,[{key:"kill",value:function(){var r=this.container;r.removeEventListener("touchstart",this.handleStart),r.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(r){var a=this.settings.gestureTarget;return a==="graph"?!0:a==="page"?!1:r>=2}},{key:"syncStageFlags",value:function(){var r=this.touchMode===1&&this.hasMoved,a=this.touchMode===2;r!==this.isPanningStage&&(this.isPanningStage=r,this.renderer._setPanning(r)),a!==this.isZoomingStage&&(this.isZoomingStage=a,this.renderer._setZooming(a))}},{key:"handleStart",value:function(r){var a=this;if(this.enabled){var i=Ya(r.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(g){return qe(g,a.container)}),this.touchMode===2){var o=oe(this.startTouchesPositions,2),s=o[0],l=s.x,u=s.y,c=o[1],d=c.x,f=c.y;this.startTouchesAngle=Math.atan2(f-u,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-u,2))}this.syncStageFlags(),this.emit("touchdown",kr(r,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,r.cancelable&&(this.doesCapture(r.touches.length)||this.renderer._hasNodeDrag())&&r.preventDefault()}}},{key:"handleLeave",value:function(r){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(r.cancelable&&this.doesCapture(this.touchMode)&&r.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(r.touches.length===1){this.handleStart(r);break}case 1:if(this.isMoving){var a=this.renderer.getCamera(),i=a.getState(),o=a.getPreviousState();a.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",kr(r,this.lastTouches,this.container)),!r.touches.length){var s=qe(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],u=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!r.touches.length&&u<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var c=kr(r,this.lastTouches,this.container);if(this.emit("doubletap",c),this.lastTap=null,!c.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=kr(r,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Ya(r.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(r){var a=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(r.touches.length);i&&r.preventDefault();var o=Ya(r.touches),s=o.map(function(V){return qe(V,a.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var u=kr(r,l,this.container);if(this.emit("touchmove",u),!u.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,te){var Q=a.startTouchesPositions[te];return Q&&(V.x!==Q.x||V.y!==Q.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){a.isMoving=!1},this.settings.dragTimeout);var c=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,y=g.y,v=this.renderer.viewportToFramedGraph(s[0]),m=v.x,x=v.y;c.setState({x:d.x+p-m,y:d.y+y-x});break}case 2:{var b={x:.5,y:.5,angle:0,ratio:1},T=s[0],S=T.x,E=T.y,A=s[1],w=A.x,_=A.y,D=Math.atan2(_-E,w-S)-this.startTouchesAngle,P=Math.hypot(_-E,w-S)/this.startTouchesDistance,R=c.getBoundedRatio(d.ratio/P);b.ratio=R,b.angle=d.angle+D;var L=this.getDimensions(),k=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),I=Math.min(L.width,L.height)-2*f,G=I/L.width,z=I/L.height,M=R/I,N=S-I/2/G,B=E-I/2/z,X=ga({x:N,y:B},b.angle);N=X.x,B=X.y,b.x=k.x-N*M,b.y=k.y+B*M,c.setState(b);break}}}}}},{key:"setSettings",value:function(r){this.settings=r}}])})(Gc),Wv=(function(){function e(n,t,r,a){ae(this,e),C(this,"pendingNode",null),C(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=r,this.emit=a}return ie(e,[{key:"start",value:function(t,r,a,i,o){var s=a(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:r,preventSigmaDefault:function(){l=!0}}),l)return!1;var u=new Map,c=U(s),d;try{for(c.s();!(d=c.n()).done;){var f=d.value;u.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(g){c.e(g)}finally{c.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(r),startNodePositions:u,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,r){var a=this.session,i=a.allNodes,o=a.startNodePositions,s=a.startPosition,l=a.xAttr,u=a.yAttr,c=this.viewportToGraph(t),d={x:c.x-s.x,y:c.y-s.y},f=U(i),g;try{for(f.s();!(g=f.n()).done;){var p=g.value,y=o.get(p);if(!(!y||!this.graph.hasNode(p))){var v={x:y.x+d.x,y:y.y+d.y};r?this.graph.mergeNodeAttributes(p,r(v,p)):(this.graph.setNodeAttribute(p,l,v.x),this.graph.setNodeAttribute(p,u,v.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,r=t.node,a=t.allNodes;return this.setNodesState(a,{isDragged:!1}),this.session=null,{node:r,allNodes:a}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(r){return r!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function _c(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var Uv=(function(){function e(n,t){ae(this,e),C(this,"groups",new Map),C(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return ie(e,[{key:"getGroupKey",value:function(t){return _c(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,r){var a=this,i=r.split("\0")[0];t.sort(function(o,s){var l=a.graph.source(o)===i||!a.graph.isDirected(o)?0:1,u=a.graph.source(s)===i||!a.graph.isDirected(s)?0:1;return l-u})}},{key:"register",value:function(t){var r=this.getGroupKey(t),a=this.groups.get(r);a||(a=[],this.groups.set(r,a)),a.includes(t)||a.push(t),this.edgeToGroupKey.set(t,r),a.length>1&&this.sortGroup(a,r),this.onGroupChanged(a,a.length)}},{key:"unregister",value:function(t){var r=this.edgeToGroupKey.get(t);if(r){this.edgeToGroupKey.delete(t);var a=this.groups.get(r);if(a){var i=a.indexOf(t);i!==-1&&a.splice(i,1),a.length===0?this.groups.delete(r):this.onGroupChanged(a,a.length)}}}},{key:"getGroup",value:function(t){var r,a=this.edgeToGroupKey.get(t);return a?(r=this.groups.get(a))!==null&&r!==void 0?r:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(r){return r!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,u,c,d){var f=_c(c,d),g=t.groups.get(f);g||(g=[],t.groups.set(f,g)),g.push(l),t.edgeToGroupKey.set(l,f)});var r=U(this.groups),a;try{for(r.s();!(a=r.n()).done;){var i=oe(a.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){r.e(l)}finally{r.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Tc(e,n){var t;if(e===!1||e==="extend"||e==="separate")return e;var r=e[n];return r!==void 0?r:(t=e.default)!==null&&t!==void 0?t:!1}function Ec(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function wc(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Fe={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,r){return n.setNodeState(t,{isHovered:r})},getCursor:function(n,t){var r;return(r=n.nodeDataCache[t])===null||r===void 0?void 0:r.cursor},isHitValid:function(n,t){var r;return((r=n.nodeDataCache[t])===null||r===void 0?void 0:r.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,r){return n.setEdgeState(t,{isHovered:r})},getCursor:function(n,t){var r;return(r=n.edgeDataCache[t])===null||r===void 0?void 0:r.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return wc(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return Ec(n.settings.nodeLabelEvents)},setHover:function(n,t,r){return n.setNodeState(t,{isLabelHovered:r})},getCursor:function(n,t){var r;return(r=n.nodeDataCache[t])===null||r===void 0?void 0:r.labelCursor},resolveForVerb:function(n,t,r){var a=Tc(r.settings.nodeLabelEvents,t);return a===!1?null:a==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return wc(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return Ec(n.settings.edgeLabelEvents)},setHover:function(n,t,r){return n.setEdgeState(t,{isLabelHovered:r})},getCursor:function(n,t){var r;return(r=n.edgeDataCache[t])===null||r===void 0?void 0:r.labelCursor},resolveForVerb:function(n,t,r){var a=Tc(r.settings.edgeLabelEvents,t);return a===!1?null:a==="extend"?{kind:"edge",key:n.key}:n}}},pn=["node","edge","nodeLabel","edgeLabel"];function $v(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function gn(e,n,t){var r;return(r=e.idsByKind[n].get(t))!==null&&r!==void 0?r:0}function Xa(e,n){var t=U(pn),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;if(a===n||Fe[a].parent===n){var i=U(e.idsByKind[a].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}e.idsByKind[a]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,u=U(pn),c;try{for(u.s();!(c=u.n()).done;){var d=c.value;if(d===n)break;l+=e.idsByKind[d].size}}catch(f){u.e(f)}finally{u.f()}e.nextId=l}function Ac(e,n,t){var r=e.nextId++;return e.idsByKind[n].set(t,r),e.lookup[r]={kind:n,key:t},r}function kc(e,n,t){for(var r=0,a=Za(n);r<a.length;r++){var i=a[r],o=e.idsByKind[i].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[i].delete(t))}}function Hv(e,n){var t=U(pn),r;try{for(t.s();!(r=t.n()).done;){var a=r.value;if(Fe[a].parent!==null){var i=U(e.idsByKind[a].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){i.e(S)}finally{i.f()}e.idsByKind[a]=new Map}}}catch(S){t.e(S)}finally{t.f()}e.nextId=1;var l=U(pn),u;try{for(l.s();!(u=l.n()).done;){var c=u.value;if(Fe[c].parent===null){var d=U(e.idsByKind[c].values()),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var p=U(pn),y;try{for(p.s();!(y=p.n()).done;){var v=y.value,m=Fe[v];if(!(m.parent===null||!m.isEnabled(n))){var x=U(e.idsByKind[m.parent].keys()),b;try{for(x.s();!(b=x.n()).done;){var T=b.value;e.idsByKind[v].set(T,e.nextId),e.lookup[e.nextId]={kind:v,key:T},e.nextId++}}catch(S){x.e(S)}finally{x.f()}}}}catch(S){p.e(S)}finally{p.f()}}function jv(e,n){var t=U(pn),r;try{for(t.s();!(r=t.n()).done;){var a=r.value,i=e[a],o=n[a];if(i!==o){if(i.size!==o.size)return!1;var s=U(i),l;try{for(s.s();!(l=s.n()).done;){var u=oe(l.value,2),c=u[0],d=u[1];if(o.get(c)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Rc(e,n,t){Fe[n.kind].setHover(e,n.key,t)}function Vv(e,n){return Fe[n.kind].getCursor(e,n.key)}function Dr(e,n){return"".concat(n).concat(Fe[e].eventSuffix)}function Cr(e,n){return $($({},n),{},C({},Fe[e.kind].payloadKey,e.key))}function qv(e,n,t){var r=Fe[n.kind].resolveForVerb;return r?r(n,t,e):n}function Xv(e,n){var t=Fe[n.kind].isHitValid;return t?t(e,n.key):!0}function Za(e){return pn.filter(function(n){return n===e||Fe[n].parent===e})}function Oc(e,n,t){return n&&(n=qv(e,n,t)),n&&!Xv(e,n)&&(n=null),n}function Wo(e,n,t){var r=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(n);return Oc(e,r,t)}function Kv(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function Bc(e,n,t){var r={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},a=e.dragManager.session,i=a?{kind:"node",key:a.node}:Oc(e,n,"enter"),o=e.stateManager,s=o.hovered;Kv(s,i)||(s&&(Rc(e,s,!1),e.emit(Dr(s.kind,"leave"),Cr(s,r))),o.setHovered(i),i&&(Rc(e,i,!0),e.emit(Dr(i.kind,"enter"),Cr(i,r))),e.updateContainerCursor())}function Yv(e,n,t,r){r.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",r.handleResize),r.handleMove=function(i){e.hoverResolver.pointerMoved(hn(i))},r.handleMoveBody=function(i){var o=hn(i),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,u=l.xAttribute,c=l.yAttribute,d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,u||"x",c||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},r.handleLeave=function(i){var o=hn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Bc(e,null,o),e.emit("leaveStage",s)},r.handleEnter=function(i){var o=hn(i);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var a=function(o){return function(s){var l=hn(s),u={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},c=Wo(e,l,o);if(c){e.emit(Dr(c.kind,o),Cr(c,u));return}e.emit("".concat(o,"Stage"),u)}};r.handleClick=a("click"),r.handleRightClick=a("rightClick"),r.handleDoubleClick=a("doubleClick"),r.handleWheel=a("wheel"),r.handleDown=function(i){var o=hn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Wo(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Dr(l.kind,"down"),Cr(l,s));return}e.emit("downStage",s)},r.handleUp=function(i){var o=hn(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",$({node:l.node,allDraggedNodes:l.allNodes},s));var u=Wo(e,o,"up");if(u){e.emit(Dr(u.kind,"up"),Cr(u,s));return}e.emit("upStage",s)},n.on("mousemove",r.handleMove),n.on("mousemovebody",r.handleMoveBody),n.on("click",r.handleClick),n.on("rightClick",r.handleRightClick),n.on("doubleClick",r.handleDoubleClick),n.on("wheel",r.handleWheel),n.on("mousedown",r.handleDown),n.on("mouseup",r.handleUp),n.on("mouseleave",r.handleLeave),n.on("mouseenter",r.handleEnter),t.on("touchdown",r.handleDown),t.on("touchdown",r.handleMove),t.on("touchup",r.handleUp),t.on("touchmove",r.handleMove),t.on("tap",r.handleClick),t.on("doubletap",r.handleDoubleClick),t.on("touchmove",r.handleMoveBody)}function Zv(e,n){var t=e.graph,r=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(a){var i,o=(i=a.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return r.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(a){var i,o=(i=a.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(a){e.refresh({partialGraph:{nodes:[a.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(a){e.refresh({partialGraph:{nodes:[a.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(a){e.removeNode(a.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(a){var i=a.key;e.markNodesDirty([a.source,a.target]),e.edgeGroups.register(i);var o=e.edgeGroups.getSiblings(i);e.refresh({partialGraph:{edges:[i].concat(Z(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(a){e.refresh({partialGraph:{edges:[a.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(a){var i=a.key;e.markNodesDirty([a.source,a.target]);var o=e.edgeGroups.getSiblings(i);e.edgeGroups.unregister(i),e.removeEdge(i);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;e.addEdge(u)}}catch(c){s.e(c)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function Qv(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var Jv={x:.5,y:.5,angle:0,ratio:1},ey=8,ty=.001;function ny(e){var n=e.coords,t=e.nodeData,r=e.dimensions,a=e.stagePadding,i=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,u=Object.keys(n);if(!u.length)return e.extent;for(var c=i(1)||1,d=o==="positions",f=r.width,g=r.height,p=e.extent,y=0;y<ey;y++){for(var v=Aa(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},x=Ct(Jv,r,m,a),b=Dc(x,v({x:0,y:0}),f,g),T=Dc(x,v({x:1,y:0}),f,g),S=Math.hypot(T.x-b.x,T.y-b.y)||1,E=1/0,A=-1/0,w=1/0,_=-1/0,D=0,P=u.length;D<P;D++){var R=u[D],L=t[R],k=L.size/c*(d?S:1),I=-k,G=k,z=-k,M=k;if(s){var N=l(L,k);N&&(N.minX<I&&(I=N.minX),N.maxX>G&&(G=N.maxX),N.minY<z&&(z=N.minY),N.maxY>M&&(M=N.maxY))}var B=n[R],X=B.x,V=B.y;E=Math.min(E,X+I/S),A=Math.max(A,X+G/S),w=Math.min(w,V-M/S),_=Math.max(_,V-z/S)}var te={x:[E,A],y:[w,_]},Q=Math.max(te.x[1]-te.x[0],te.y[1]-te.y[0])||1,ee=Math.max(Math.abs(te.x[0]-p.x[0]),Math.abs(te.x[1]-p.x[1]),Math.abs(te.y[0]-p.y[0]),Math.abs(te.y[1]-p.y[1]));if(p=te,ee/Q<ty)break}return p}function Dc(e,n,t,r){var a=nn(e,n);return{x:(1+a.x)*t/2,y:(1-a.y)*r/2}}var ry=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),ay=1500,iy=`.sigma-gesture-hint {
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
}`;function Cc(e){var n,t,r=Mn("style");r.textContent=e,document.head.appendChild(r);var a=((n=(t=r.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return r.remove(),a}var fn=null;function oy(){return fn===null&&(fn=iy,Cc("@scope {}")&&(fn=`@scope {
`.concat(fn,`
}`)),Cc("@layer sigma-gesture-hint {}")&&(fn=`@layer sigma-gesture-hint {
`.concat(fn,`
}`))),fn}var sy=(function(){function e(n){ae(this,e),C(this,"hideTimeout",null),this.styleElement=Mn("style"),this.styleElement.textContent=oy(),n.appendChild(this.styleElement),this.element=Mn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return ie(e,[{key:"show",value:function(t,r){var a=this,i=t==="touch"?r.sharedGestureTouchMessage:ry?r.sharedGestureAppleWheelMessage:r.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){a.hideTimeout=null,a.element.style.opacity="0"},ay))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),ly=(function(){function e(n){ae(this,e),C(this,"readBuffer",null),C(this,"fence",null),C(this,"result",new Uint8Array(4)),C(this,"generation",0),C(this,"readGeneration",0),C(this,"lastEvent",null),C(this,"active",!1),C(this,"dirty",!1),C(this,"rafId",null),C(this,"killed",!1),this.options=n}return ie(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,r=t.gl,a=t.getFrameBuffer,i=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=pa(r,s.x,s.y,i(),o()),u=oe(l,2),c=u[0],d=u[1];this.readBuffer||(this.readBuffer=r.createBuffer()),r.bindFramebuffer(r.FRAMEBUFFER,a()),r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.bufferData(r.PIXEL_PACK_BUFFER,4,r.STREAM_READ),r.readPixels(c,d,1,1,r.RGBA,r.UNSIGNED_BYTE,0),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),r.bindFramebuffer(r.FRAMEBUFFER,null),this.fence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var r=this;this.rafId=requestAnimationFrame(function(){r.rafId=null,r.poll(t)})}},{key:"poll",value:function(t){var r=this.options,a=r.gl,i=r.onIndex;if(!(this.killed||!this.fence)){var o=a.clientWaitSync(this.fence,0,0);if(o===a.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(a.deleteSync(this.fence),this.fence=null,o!==a.WAIT_FAILED&&this.readGeneration===this.generation){a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.getBufferSubData(a.PIXEL_PACK_BUFFER,0,this.result),a.bindBuffer(a.PIXEL_PACK_BUFFER,null);var s=oe(this.result,4),l=s[0],u=s[1],c=s[2],d=s[3];this.active&&i(ma(l,u,c,d),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Lc=(function(){function e(n,t){ae(this,e),this.key=n,this.size=t}return ie(e,null,[{key:"compare",value:function(t,r){return t.size>r.size?-1:t.size<r.size||t.key>r.key?1:-1}}])})(),Ka=(function(){function e(){ae(this,e),C(this,"width",0),C(this,"height",0),C(this,"cellSize",0),C(this,"columns",0),C(this,"rows",0),C(this,"cells",{})}return ie(e,[{key:"resizeAndClear",value:function(t,r){this.width=t.width,this.height=t.height,this.cellSize=r,this.columns=Math.ceil(t.width/r),this.rows=Math.ceil(t.height/r),this.cells={}}},{key:"getIndex",value:function(t){var r=Math.floor(t.x/this.cellSize),a=Math.floor(t.y/this.cellSize);return a*this.columns+r}},{key:"add",value:function(t,r,a){var i=new Lc(t,r),o=this.getIndex(a),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var r=this.cells[t];r.sort(Lc.compare)}}},{key:"getLabelsToDisplay",value:function(t,r,a){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*r/i,l=Math.ceil(s),u=[];if(a)for(var c=Math.max(0,Math.floor(a.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(a.x2/this.cellSize)),f=Math.max(0,Math.floor(a.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(a.y2/this.cellSize)),p=f;p<=g;p++)for(var y=c;y<=d;y++){var v=p*this.columns+y,m=this.cells[v];if(m)for(var x=0;x<Math.min(l,m.length);x++)u.push(m[x].key)}else for(var b in this.cells)for(var T=this.cells[b],S=0;S<Math.min(l,T.length);S++)u.push(T[S].key);return u}}])})();function uy(e){var n=e.graph,t=e.hoveredNode,r=e.highlightedNodes,a=e.displayedNodeLabels,i=new Set,o=new Set(r);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;n.hasNode(u)&&n.forEachEdge(u,function(g){i.add(g)})}}catch(g){s.e(g)}finally{s.f()}var c=U(a),d;try{var f=function(){var p=d.value;if(o.has(p))return 1;n.forEachEdge(p,function(y,v,m,x){var b=m===p?x:m;a.has(b)&&i.add(y)})};for(c.s();!(d=c.n()).done;)f()}catch(g){c.e(g)}finally{c.f()}return Array.from(i)}var $n=150,Hn=50,cy={both:0,node:1,label:2},dy={over:0,above:1,below:2,auto:3},Pc=12,hy=3,fy=(function(){function e(n){ae(this,e),C(this,"labelGrid",new Ka),C(this,"edgeAnchorGrid",new Ka),C(this,"displayedNodeLabels",new Set),C(this,"displayedEdgeLabels",new Set),C(this,"edgeLabelCandidates",[]),C(this,"renderedNodeLabels",new Set),C(this,"labelSizeCache",new Map),C(this,"framePassPoints",new Float32Array(0)),C(this,"labelsDirty",!0),this.internals=n}return ie(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ka,this.edgeAnchorGrid=new Ka}},{key:"processWebGLLabels",value:function(t){for(var r,a=this.internals,i=a.labelProgram,o=a.primitives,s=a.nodeDataCache,l=(o==null||(r=o.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u=new Map,c=0,d=t.length;c<d;c++){var f=t[c],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,y=u.get(p);y?y.push(g.label):u.set(p,[g.label])}}var v=U(u),m;try{for(v.s();!(m=v.n()).done;){var x=oe(m.value,2),b=x[0],T=x[1],S=Da(b),E=S.family,A=S.weight,w=S.style,_=i.registerFont(E,A,w);i.ensureGlyphsReady(T,_)}}catch(D){v.e(D)}finally{v.f()}}},{key:"measureNodeLabel",value:function(t){var r,a;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(r=t.labelSize)!==null&&r!==void 0?r:14,u=t.labelFont||(s==null||(a=s.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c="".concat(t.label,"|").concat(l,"|").concat(u);if(this.labelSizeCache.has(c))return this.labelSizeCache.get(c);var d=Da(u),f=d.family,g=d.weight,p=d.style,y=o.registerFont(f,g,p),v=o.measureLabel(t.label,l,y);return this.labelSizeCache.set(c,v),v}},{key:"nodeLabelBox",value:function(t,r){var a,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var u=this.measureNodeLabel(t),c=u.width,d=u.height,f=u.textHeight;if(!c)return null;var g=(a=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&a!==void 0?a:cn,p=r+g,y=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Wa:0,v=c/2,m=d/2,x=v+y,b=m+y,T=f/2,S=0,E=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(p+v);break;case"above":E=-(p+T);break;case"below":E=p+T;break;case"over":break;default:S=p+v}var A=(l=t.labelAngle)!==null&&l!==void 0?l:0,w=ga({x:S,y:E},A),_=w.x,D=w.y,P=Math.abs(Math.cos(A)),R=Math.abs(Math.sin(A)),L=P*x+R*b,k=R*x+P*b;return{minX:_-L,maxX:_+L,minY:D-k,maxY:D+k}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),r=this.internals.getDimensions(),a=r.width,i=r.height,o=this.internals.viewportToFramedGraph({x:-$n,y:-Hn}),s=this.internals.viewportToFramedGraph({x:a+$n,y:-Hn}),l=this.internals.viewportToFramedGraph({x:-$n,y:i+Hn}),u=this.internals.viewportToFramedGraph({x:a+$n,y:i+Hn}),c=Math.min(o.x,s.x,l.x,u.x),d=Math.max(o.x,s.x,l.x,u.x),f=Math.min(o.y,s.y,l.y,u.y),g=Math.max(o.y,s.y,l.y,u.y),p=Ct({x:.5,y:.5,ratio:1,angle:0},{width:a,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(N){var B=nn(p,N);return{x:(1+B.x)*a/2,y:(1-B.y)*i/2}},v=y({x:c,y:f}),m=y({x:d,y:f}),x=y({x:c,y:g}),b=y({x:d,y:g}),T={x1:Math.min(v.x,m.x,x.x,b.x),y1:Math.min(v.y,m.y,x.y,b.y),x2:Math.max(v.x,m.x,x.x,b.x),y2:Math.max(v.y,m.y,x.y,b.y)},S=this.internals,E=S.settings,A=S.nodeDataCache,w=S.nodesWithForcedLabels,_=this.labelGrid.getLabelsToDisplay(t.ratio,E.labelDensity,T);go(_,w);for(var D=0,P=_.length;D<P;D++){var R=_[D],L=A[R];if(!this.displayedNodeLabels.has(R)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<c||L.x>d||L.y<f||L.y>g)){var k=this.internals.framedGraphToViewport(L),I=k.x,G=k.y,z=this.internals.scaleSize(L.size);!Bt(L)&&z<E.labelRenderedSizeThreshold||I<-$n-z||I>a+$n+z||G<-Hn-z||G>i+Hn+z||this.displayedNodeLabels.add(R)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,r=t.nodeDataCache,a=t.nodeDataTexture;if(!a)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),u;try{for(l.s();!(u=l.n()).done;){var c,d,f=u.value,g=r[f];if(g){var p=a.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(c=un[g.labelPosition||Pt.labelPosition])!==null&&c!==void 0?c:0,o[s*3+2]=(d=g.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,r){var a=this.internals,i=a.nodeDataCache,o=a.labelProgram,s=a.primitives,l=a.nodeDataTexture,u=[],c=U(this.displayedNodeLabels),d;try{for(c.s();!(d=c.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var g=i[f];r&&g.labelDepth!==r||(this.renderedNodeLabels.add(f),u.push(f))}}}catch(Be){c.e(Be)}finally{c.f()}if(u.length!==0){if(this.labelsDirty){for(var p,y,v,m=0,x=0,b=u.length;x<b;x++){var T=i[u[x]];m+=T.label.length}o.reallocate(m);for(var S=14,E=(p=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&p!==void 0?p:cn,A=Pt.labelPosition,w=(s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0||(v=v.font)===null||v===void 0?void 0:v.family)||"sans-serif",_=new Map,D=0,P=0,R=u.length;P<R;P++){var L,k,I,G,z=u[P],M=i[z],N=M.labelFont||w,B=_.get(N);if(B===void 0){var X=Da(N),V=X.family,te=X.weight,Q=X.style;B=o.registerFont(V,te,Q),_.set(N,B)}var ee={text:M.label,x:M.x,y:M.y,size:(L=M.labelSize)!==null&&L!==void 0?L:S,color:M.labelColor,nodeSize:M.size,margin:E,position:(k=M.labelPosition)!==null&&k!==void 0?k:A,hidden:!1,forceLabel:Bt(M),type:"default",zIndex:(I=M.zIndex)!==null&&I!==void 0?I:0,parentType:"node",parentKey:z,fontKey:B,labelAngle:(G=M.labelAngle)!==null&&G!==void 0?G:0,nodeIndex:l.getIndex(z)},st=o.processLabel(z,D,ee);D+=st}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,r){var a=this.internals,i=a.backdropProgram,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.attachmentManager,u=a.pixelRatio,c=a.nodeDataTexture,d=[],f=U(s),g;try{for(f.s();!(g=f.n()).done;){var p,y=g.value,v=o[y];if(!(!v||v.visibility==="hidden")&&!(r&&v.depth!==r)){var m=(p=c?.getIndex(y))!==null&&p!==void 0?p:-1;m<0||d.push({key:y,nodeIndex:m})}}}catch(tn){f.e(tn)}finally{f.f()}if(d.length!==0){i.reallocate(d.length);for(var x=0;x<d.length;x++){var b,T,S,E,A,w,_,D,P=d[x],R=P.key,L=P.nodeIndex,k=o[R],I=this.displayedNodeLabels.has(R),G=I?this.measureNodeLabel(k):{width:0,height:0,textHeight:0},z=G.textHeight,M=G.width,N=G.height,B=0,X=0;if(I&&k.labelAttachment&&l){var V=l.getEntry(R,k.labelAttachment);if(V){var te=k.labelAttachmentPlacement||"below";if(te==="below"||te==="above"){var Q=V.height/u;N+=Q+jt,M=Math.max(M,V.width/u),X=te==="below"?(Q+jt)/2:-(Q+jt)/2}else{var ee=V.width/u;M+=ee+jt,N=Math.max(N,V.height/u),B=te==="right"?(ee+jt)/2:-(ee+jt)/2}}}var st=k.backdropColor?Lt(k.backdropColor):[255,255,255,255],Be=k.backdropShadowColor?Lt(k.backdropShadowColor):[0,0,0,128],At=st.map(function(tn){return tn/255}),En=Be.map(function(tn){return tn/255}),rr=(b=k.backdropShadowBlur)!==null&&b!==void 0?b:12,ar=(T=k.backdropPadding)!==null&&T!==void 0?T:6,ir=k.backdropBorderColor?Lt(k.backdropBorderColor):[0,0,0,0],tg=ir.map(function(tn){return tn/255}),ng=(S=k.backdropBorderWidth)!==null&&S!==void 0?S:0,rg=(E=k.backdropCornerRadius)!==null&&E!==void 0?E:0,gl=(A=k.backdropLabelPadding)!==null&&A!==void 0?A:-1,ag=gl<0?ar:gl,ig=(w=cy[(_=k.backdropArea)!==null&&_!==void 0?_:"both"])!==null&&w!==void 0?w:0,og={key:R,nodeIndex:L,label:k.label,labelWidth:M,labelHeight:N,textHeight:z,type:"default",position:k.labelPosition||Pt.labelPosition,labelAngle:(D=k.labelAngle)!==null&&D!==void 0?D:0,backdropColor:At,backdropShadowColor:En,backdropShadowBlur:rr,backdropPadding:ar,backdropBorderColor:tg,backdropBorderWidth:ng,backdropCornerRadius:rg,backdropLabelPadding:ag,backdropArea:ig,labelBoxOffset:[B,X]};i.processBackdrop(x,og)}i.invalidateBuffers(),i.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,r){var a=this.internals,i=a.labelBackgroundProgram,o=a.nodeDataCache,s=a.nodeDataTexture,l=Fe.nodeLabel.writesPickingThisFrame(this.internals),u=[],c=U(this.displayedNodeLabels),d;try{for(c.s();!(d=c.n()).done;){var f=d.value,g=o[f];!g||g.visibility==="hidden"||r&&g.labelDepth!==r||!l&&!g.labelBackgroundColor||u.push(f)}}catch(L){c.e(L)}finally{c.f()}if(u.length!==0){i.reallocate(u.length);for(var p=0;p<u.length;p++){var y,v,m,x,b=u[p],T=o[b],S=(y=s?.getIndex(b))!==null&&y!==void 0?y:-1;if(!(S<0)){var E=this.measureNodeLabel(T),A=E.width,w=E.height,_=E.textHeight,D=gn(this.internals.pickingState,"nodeLabel",b)||gn(this.internals.pickingState,"node",b),P=T.labelBackgroundColor?He(T.labelBackgroundColor):He("transparent"),R={nodeIndex:S,id:rn(D),color:P,labelWidth:A,labelHeight:w,textHeight:_,positionMode:(v=un[T.labelPosition||Pt.labelPosition])!==null&&v!==void 0?v:0,labelAngle:(m=T.labelAngle)!==null&&m!==void 0?m:0,padding:(x=T.labelBackgroundPadding)!==null&&x!==void 0?x:Wa};i.processLabelBackground(p,R)}}i.invalidateBuffers(),i.render(t)}}},{key:"cacheAttachments",value:function(t){var r=this.internals,a=r.attachmentManager,i=r.pixelRatio,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.graph;if(a){var u=U(s),c;try{for(u.s();!(c=u.n()).done;){var d=c.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(f),y=p.width,v=p.height,m={node:d,attributes:g,pixelRatio:i,labelWidth:y,labelHeight:v};a.renderAttachment(d,f.labelAttachment,m)}}}}catch(x){u.e(x)}finally{u.f()}a.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,r){var a=this.internals,i=a.attachmentManager,o=a.attachmentProgram,s=a.nodeDataCache,l=a.nodesWithBackdrop,u=a.pixelRatio,c=a.nodeDataTexture;if(!(!i||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),g;try{for(f.s();!(g=f.n()).done;){var p,y,v,m,x=g.value;if(this.displayedNodeLabels.has(x)){var b=s[x];if(!(!b||b.visibility==="hidden")&&!(r&&b.labelDepth!==r)&&b.labelAttachment){var T=i.getEntry(x,b.labelAttachment);if(T){var S=(p=c?.getIndex(x))!==null&&p!==void 0?p:-1;if(!(S<0)){var E=this.measureNodeLabel(b),A=E.width,w=E.height,_=E.textHeight,D=(y=Mu[b.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(d,{nodeIndex:S,atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/u,attachHeight:T.height/u,positionMode:(v=un[b.labelPosition||Pt.labelPosition])!==null&&v!==void 0?v:0,attachmentPlacement:D,labelWidth:A,labelHeight:w,textHeight:_,labelAngle:(m=b.labelAngle)!==null&&m!==void 0?m:0}),d++}}}}}}catch(P){f.e(P)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),i.bindTexture(wr),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,r=t.graph,a=t.stateManager,i=t.settings,o=t.edgesWithForcedLabels,s=a.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,u=a.hovered,c=uy({graph:r,hoveredNode:u?.kind==="node"?u.key:null,displayedNodeLabels:l,highlightedNodes:s});go(c,o),this.edgeLabelCandidates=c,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var r=this.internals,a=r.graph,i=r.nodeDataCache,o=r.edgeDataCache,s=[],l=new Set,u=0,c=this.edgeLabelCandidates.length;u<c;u++){var d=this.edgeLabelCandidates[u];if(!l.has(d)){l.add(d);var f=a.extremities(d),g=i[f[0]],p=i[f[1]],y=o[d];!y||!g||!p||y.visibility==="hidden"||y.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||t&&y.labelDepth!==t||y.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(t,r){var a=this.internals,i=a.graph,o=a.nodeDataCache,s=a.edgeDataCache,l=a.primitives,u=a.edgeLabelProgram,c=a.nodeDataTexture,d=a.edgeDataTexture;if(u){var f=this.filterEdgeLabelsForDepth(r),g=U(f),p;try{for(g.s();!(p=g.n()).done;){var y=p.value;this.displayedEdgeLabels.add(y)}}catch(ee){g.e(ee)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var v,m,x=0,b=U(f),T;try{for(b.s();!(T=b.n()).done;){var S=T.value;x+=s[S].label.length}}catch(ee){b.e(ee)}finally{b.f()}u.reallocate(x);var E=(v=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&v!==void 0?v:5,A="over",w=0,_=U(f),D;try{for(_.s();!(D=_.n()).done;){var P,R,L=D.value,k=i.extremities(L),I=k[0],G=k[1],z=o[I],M=o[G],N=s[L],B=c.getIndex(I),X=c.getIndex(G),V=d.getIndex(L),te={text:N.label,x:(z.x+M.x)/2,y:(z.y+M.y)/2,size:Pc,color:N.labelColor,nodeSize:0,nodeIndex:-1,margin:E,position:(P=N.labelPosition)!==null&&P!==void 0?P:A,hidden:!1,forceLabel:Bt(N),type:"default",zIndex:(R=N.zIndex)!==null&&R!==void 0?R:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:z.x,sourceY:z.y,targetX:M.x,targetY:M.y,sourceSize:z.size,targetSize:M.size,sourceShape:z.shape||"circle",targetShape:M.shape||"circle",edgeSize:N.size,offset:0,edgeAttributes:N,sourceNodeIndex:B,targetNodeIndex:X,edgeIndex:V},Q=u.processEdgeLabel(L,w,te);w+=Q}}catch(ee){_.e(ee)}finally{_.f()}u.invalidateBuffers()}u.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,r){var a,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,u=o.edgeDataCache,c=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=Fe.edgeLabel.writesPickingThisFrame(this.internals),g=(a=c==null||(i=c.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&a!==void 0?a:5,p="over",y=this.filterEdgeLabelsForDepth(r),v=[],m=U(y),x;try{for(m.s();!(x=m.n()).done;){var b=x.value;!f&&!u[b].labelBackgroundColor||v.push(b)}}catch(z){m.e(z)}finally{m.f()}if(v.length!==0){s.reallocate(v.length);for(var T=0;T<v.length;T++){var S,E,A,w=v[T],_=u[w],D=_.label,P=l.measureLabelAtlasWidth(D),R=(S=_.labelPosition)!==null&&S!==void 0?S:p,L=typeof R=="string"&&(E=dy[R])!==null&&E!==void 0?E:0,k=gn(this.internals.pickingState,"edgeLabel",w)||gn(this.internals.pickingState,"edge",w),I=_.labelBackgroundColor?He(_.labelBackgroundColor):He("transparent"),G={edgeIndex:d.getIndex(w),baseFontSize:Pc,totalTextWidth:P,positionMode:L,margin:g,padding:(A=_.labelBackgroundPadding)!==null&&A!==void 0?A:hy,color:I,id:rn(k),edgeAttributes:_};s.processEdgeLabelBackground(T,w,G)}s.invalidateBuffers(),s.render(t)}}}}])})(),gy=(function(){function e(n,t,r,a){ae(this,e),C(this,"nodeStates",new Map),C(this,"edgeStates",new Map),C(this,"hovered",null),C(this,"dirtyNodes",new Set),C(this,"dirtyEdges",new Set),C(this,"graphStateChanged",!1),C(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=r,this.customGraphStateDefaults=a,this.graphState=oo(a)}return ie(e,[{key:"getNodeState",value:function(t){t=""+t;var r=this.nodeStates.get(t);return r||(r=nu(this.customNodeStateDefaults),this.nodeStates.set(t,r)),r}},{key:"getEdgeState",value:function(t){t=""+t;var r=this.edgeStates.get(t);return r||(r=ru(this.customEdgeStateDefaults),this.edgeStates.set(t,r)),r}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,r=U(this.nodeStates),a;try{for(r.s();!(a=r.n()).done;){var i=oe(a.value,2),o=i[0],s=i[1];s.isHighlighted&&t.add(o)}}catch(l){r.e(l)}finally{r.f()}return t}},{key:"setNodeState",value:function(t,r){t=""+t;var a=this.getNodeState(t);if(Fn(a,r)){var i=$($({},a),r);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,a,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,r){t=""+t;var a=this.getEdgeState(t);if(Fn(a,r)){var i=$($({},a),r);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,a,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(Fn(this.graphState,t)){var r=$($({},this.graphState),t);r.isIdle=!r.isPanning&&!r.isZooming&&!r.isDragging,this.graphState=r,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,r){var a=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Fn(l,r)){var u=$($({},l),r);this.nodeStates.set(s,u),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,u),a=!0}}}catch(c){i.e(c)}finally{i.f()}a&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,r){var a=!1,i=U(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Fn(l,r)){var u=$($({},l),r);this.edgeStates.set(s,u),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,u),a=!0}}}catch(c){i.e(c)}finally{i.f()}a&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var r=U(t),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;this.dirtyNodes.add(i)}}catch(o){r.e(o)}finally{r.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var r=U(this.nodeStates.keys()),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;t(i)||this.removeNode(i)}}catch(o){r.e(o)}finally{r.f()}}},{key:"pruneEdges",value:function(t){var r=U(this.edgeStates.keys()),a;try{for(r.s();!(a=r.n()).done;){var i=a.value;t(i)||this.removeEdge(i)}}catch(o){r.e(o)}finally{r.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Za("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Za("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=oo(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,r){this.hovered&&this.hovered.key===r&&Za(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,r=!1,a=!1,i=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=oe(s.value,2),u=l[1];if(u.isHovered&&(r=!0),u.isHighlighted&&(a=!0),u.isDragged&&(i=!0),r&&a&&i)break}}catch(d){o.e(d)}finally{o.f()}!r&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(r=!0);var c=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==r||this.graphState.hasHighlighted!==a||this.graphState.isDragging!==i||this.graphState.isIdle!==c)&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:r,hasHighlighted:a,isDragging:i,isIdle:c})}},{key:"updateGraphStateFromEdges",value:function(){var t,r=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!r){var a=U(this.edgeStates),i;try{for(a.s();!(i=a.n()).done;){var o=oe(i.value,2),s=o[1];if(s.isHovered){r=!0;break}}}catch(l){a.e(l)}finally{a.f()}}this.graphState.hasHovered!==r&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:r})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,r,a){var i;if(r.isHovered!==a.isHovered)if(a.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,r,a){var i;if(r.isHovered!==a.isHovered)if(a.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),Ic=1,Fc=2,Mc=3,Nc=4,py=(function(e){function n(t,r){var a,i,o,s,l,u=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ae(this,n),l=ye(this,n),C(l,"nodeReducer",null),C(l,"edgeReducer",null),C(l,"stageCanvas",null),C(l,"mouseLayer",null),C(l,"gestureHint",null),C(l,"extraElements",{}),C(l,"webGLContext",null),C(l,"pickingFrameBuffer",null),C(l,"pickingTexture",null),C(l,"pickingDepthBuffer",null),C(l,"activeListeners",{}),C(l,"nodeVariableEntries",[]),C(l,"edgeVariableEntries",[]),C(l,"edgePathsByName",new Map),C(l,"nodeProgramIndex",{}),C(l,"edgeProgramIndex",{}),C(l,"edgeTextureIndexCache",{}),C(l,"nodeGraphCoords",{}),C(l,"nodeExtent",{x:[0,1],y:[0,1]}),C(l,"matrix",$e()),C(l,"invMatrix",$e()),C(l,"correctionRatio",1),C(l,"frameId",0),C(l,"customBBox",null),C(l,"gpuTimerExt",void 0),C(l,"activeGpuTimerQuery",null),C(l,"pendingGpuTimerQueries",[]),C(l,"normalizationFunction",Aa({x:[0,1],y:[0,1]})),C(l,"graphToViewportRatio",1),C(l,"pickingState",$v()),C(l,"prevNodeVisibilities",{}),C(l,"width",0),C(l,"height",0),C(l,"autoRescaleFrozen",!1),C(l,"stylesDeclaration",null),C(l,"resolvedStageStyle",{}),C(l,"renderFrame",null),C(l,"contextLost",!1),C(l,"pendingProcess","full"),C(l,"needToRefreshState",!1),C(l,"checkEdgesEventsFrame",null),C(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),C(l,"depthLayers",Z(ba)),C(l,"customLayerPrograms",new Map),C(l,"nodeShapeSlug",null),C(l,"sdfAtlas",null),C(l,"depthRanges",{nodes:{},edges:{}}),C(l,"nodeBaseDepth",{}),C(l,"edgeBaseDepth",{});var c=u.primitives,d=u.styles,f=u.settings,g=f===void 0?{}:f,p=u.nodeReducer,y=u.edgeReducer,v=u.customNodeState,m=u.customEdgeState,x=u.customGraphState;l.stateManager=new gy(function(){return l.scheduleStateRefresh()},v,m,x);var b=c??ou;l.stylesDeclaration=d?{nodes:(a=d.nodes)!==null&&a!==void 0?a:_a.nodes,edges:(i=d.edges)!==null&&i!==void 0?i:_a.edges,stage:d.stage}:_a,l.nodeReducer=p??null,l.edgeReducer=y??null;var T=so(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=so(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=fo(l.stylesDeclaration.stage,l.stateManager.graphState));var S=fu(g);if(Ra(S),S.enableNodeDrag){var E=T.xAttribute,A=T.yAttribute;if((!E||!A)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(hu(t),!(r instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=r,l.edgeGroups=new Uv(t,function(M,N){for(var B=0;B<M.length;B++){var X=l.stateManager.getEdgeState(M[B]);X.parallelIndex=B,X.parallelCount=N}});var w=new Wv(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(M,N){return l.emit(M,N)});if(l.depthLayers=(o=b.depthLayers)!==null&&o!==void 0?o:Z(ba),!(d!=null&&d.nodes)&&!va.every(function(M){return l.depthLayers.includes(M)}))throw new Error("Sigma: depthLayers must include ".concat(va.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!ya.every(function(M){return l.depthLayers.includes(M)}))throw new Error("Sigma: depthLayers must include ".concat(ya.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Go(l.depthLayers),edges:new Go(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Mn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var _=new vc(l.webGLContext),D=new Oo(l.webGLContext,{channels:1}),P=new yc(l.webGLContext),R=new Oo(l.webGLContext,{channels:4}),L=l.webGLContext,k=new ly({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(N,B){var X;return Bc(l.internals,(X=l.pickingState.lookup[N])!==null&&X!==void 0?X:null,B)}}),I=l.initPrograms(b,S),G=b==null||(s=b.nodes)===null||s===void 0?void 0:s.labelAttachments,z=null;return G&&Object.keys(G).length>0&&(z=new mc(L,G,function(){return l.scheduleRender()})),l.internals=$($({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:b,pixelRatio:yr(),graph:t,stateManager:l.stateManager,dragManager:w,hoverResolver:k,nodeStyleAnalysis:T,pickingState:l.pickingState},I),{},{attachmentManager:z,nodeDataTexture:_,nodeFrameTexture:D,edgeDataTexture:P,edgeFrameTexture:R,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(N){return l.getHitAtPosition(N)},setNodeState:function(N,B){return l.setNodeState(N,B)},setEdgeState:function(N,B){return l.setEdgeState(N,B)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(N){return l.viewportToFramedGraph(N)},viewportToGraph:function(N){return l.viewportToGraph(N)},framedGraphToViewport:function(N){return l.framedGraphToViewport(N)},scaleSize:function(N){return l.scaleSize(N)},emit:function(N,B){return l.emit(N,B)}}),l.labelRenderer=new fy(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Sc,l.bindCameraHandlers(),l.mouseCaptor=new zv(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Bv(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return be(n,e),ie(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new ln,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var r=this.webGLContext;if(!this.pickingFrameBuffer)return this;var a=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&r.deleteTexture(this.pickingTexture);var o=r.createTexture();o&&(r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,a,i,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&r.deleteRenderbuffer(this.pickingDepthBuffer);var s=r.createRenderbuffer();return s&&(r.bindRenderbuffer(r.RENDERBUFFER,s),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT16,a,i),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,s),this.pickingDepthBuffer=s),r.bindFramebuffer(r.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var r=this;return this.activeListeners.camera=function(){r.refreshMatrices(),r.labelRenderer.labelsDirty=!0,r.scheduleRender()},this.activeListeners.cameraAnimationStart=function(a){var i=a.from,o=a.to;i.ratio!==o.ratio&&r.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){r.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(r){var a;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=eo(i,this.pickingFrameBuffer,r.x,r.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=ma.apply(void 0,Z(o));return(a=this.pickingState.lookup[s])!==null&&a!==void 0?a:null}},{key:"bindEventHandlers",value:function(){return Yv(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var r=this;return Zv({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){r.pendingProcess="full",r.scheduleRender()},markNodesDirty:function(i){r.internals.nodeStyleAnalysis.dependency==="graph-state"&&r.stateManager.markNodesDirty(i)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Qv(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(r){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:zn(r.shape||"circle")}},{key:"processNodes",value:function(){var r=this,a=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,u=this.nodeExtent;if(s===!1){var c=o.width,d=o.height;u={x:[-c/2,c/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(u=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(u=ny({extent:u,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(X,V){return r.labelRenderer.nodeLabelBox(X,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=u,this.normalizationFunction=Aa(this.customBBox||this.nodeExtent);var f=new Sc,g=Ct(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var p=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",y=!1;Xa(this.pickingState,"node");for(var v=a.nodes(),m=0,x=v.length;m<x;m++){var b=v[m],T=this.internals.nodeDataCache[b],S=this.nodeGraphCoords[b];T.x=S.x,T.y=S.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[b]&&(y=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(b,T.size,this.framedGraphToViewport(T,{matrix:g})),p&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(b,T.size,this.framedGraphToViewport(T,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(v.length);var E=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var A=this.internals.nodeDataCache,w=U(this.depthLayers),_;try{for(w.s();!(_=w.n()).done;){var D=_.value,P=this.itemBuckets.nodes.getSorted(D,function(B){return A[B].zIndex});if(P.length!==0){this.depthRanges.nodes[D]=[{offset:E,count:P.length}];var R=U(P),L;try{for(R.s();!(L=R.n()).done;){var k=L.value;this.nodeBaseDepth[k]=D,Ac(this.pickingState,"node",k),this.addNodeToProgram(k,E++)}}catch(B){R.e(B)}finally{R.f()}}}}catch(B){w.e(B)}finally{w.f()}this.nodeProgram.invalidateBuffers();for(var I=0,G=v.length;I<G;I++)this.prevNodeVisibilities[v[I]]=this.internals.nodeDataCache[v[I]].visibility;this.labelRenderer.processWebGLLabels(v);var z=U(this.customLayerPrograms.values()),M;try{for(z.s();!(M=z.n()).done;){var N=M.value.program;N.cacheData&&N.cacheData()}}catch(B){z.e(B)}finally{z.f()}return y}},{key:"processEdges",value:function(){var r=this.internals.graph,a=r.edges();this.edgeProgram.reallocate(a.length);var i=0;Xa(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,c=this.itemBuckets.edges.getSorted(u,function(p){return o[p].zIndex});if(c.length!==0){this.depthRanges.edges[u]=[{offset:i,count:c.length}];var d=U(c),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.edgeBaseDepth[g]=u,Ac(this.pickingState,"edge",g),this.addEdgeToProgram(g,i++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(r,a,i){var o=this.nodeProgramIndex[r];o!==void 0&&(mo(this.depthRanges.nodes,a,o),vo(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(r,a,i){var o=this.edgeProgramIndex[r];o!==void 0&&(mo(this.depthRanges.edges,a,o),vo(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var r=this,a=this.internals.settings;return this.camera.minRatio=a.minCameraRatio,this.camera.maxRatio=a.maxCameraRatio,this.camera.enabledZooming=a.enableCameraZooming,this.camera.enabledPanning=a.enableCameraPanning,this.camera.enabledRotation=a.enableCameraRotation,a.cameraPanBoundaries?this.camera.constrainState=function(i){return r.cleanCameraState(i,a.cameraPanBoundaries&&re(a.cameraPanBoundaries)==="object"?a.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=a.gestureTarget==="graph"?"none":a.gestureTarget==="shared"?"pan-x pan-y":"auto",a.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=a.tolerance,o=i===void 0?0:i,s=a.boundaries,l=$({},r),u=s||this.nodeExtent,c=oe(u.x,2),d=c[0],f=c[1],g=oe(u.y,2),p=g[0],y=g[1],v=[this.graphToViewport({x:d,y:p},{cameraState:r}),this.graphToViewport({x:f,y:p},{cameraState:r}),this.graphToViewport({x:d,y},{cameraState:r}),this.graphToViewport({x:f,y},{cameraState:r})],m=1/0,x=-1/0,b=1/0,T=-1/0;v.forEach(function(k){var I=k.x,G=k.y;m=Math.min(m,I),x=Math.max(x,I),b=Math.min(b,G),T=Math.max(T,G)});var S=x-m,E=T-b,A=this.getDimensions(),w=A.width,_=A.height,D=0,P=0;if(S>=w?x<w-o?D=x-(w-o):m>o&&(D=m-o):x>w+o?D=x-(w+o):m<-o&&(D=m+o),E>=_?T<_-o?P=T-(_-o):b>o&&(P=b-o):T>_+o?P=T-(_+o):b<-o&&(P=b+o),D||P){var R=this.viewportToFramedGraph({x:0,y:0},{cameraState:r}),L=this.viewportToFramedGraph({x:D,y:P},{cameraState:r});D=L.x-R.x,P=L.y-R.y,l.x+=D,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var r=this.camera.getState(),a=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Ct(r,a,i,o),this.invMatrix=Ct(r,a,i,o,!0),this.correctionRatio=Ji(this.matrix,r,a),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var r;this.emit("beforeProcess"),(r=this.internals.attachmentManager)===null||r===void 0||r.clear();var a=$({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Hv(this.pickingState,this.internals),jv(a,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var r=this;if(this.contextLost)return this;this.emit("beforeRender");var a=function(){return r.internals.hoverResolver.frameRendered(),r.emit("afterRender"),r};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return a();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,u=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=u}var c=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;c&&c.forEach(function(ee){return ee.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=Fe.edge.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,y),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Mc),this.internals.edgeDataTexture.bind(Nc),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Ic),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),m=v.data,x=v.count;this.nodeFramePass.run(m,x,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(Fc)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var b=U(this.customLayerPrograms.values()),T;try{for(b.s();!(T=b.n()).done;){var S=T.value.program;S.preRender&&S.preRender(d)}}catch(ee){b.e(ee)}finally{b.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var E=!this.internals.settings.hideLabelsOnMove||!o,A=U(this.depthLayers),w;try{for(A.s();!(w=A.n()).done;){var _=w.value,D=U(this.customLayerPrograms.values()),P;try{for(D.s();!(P=D.n()).done;){var R=P.value;R.depth===_&&R.program.render(d)}}catch(ee){D.e(ee)}finally{D.f()}var L=this.depthRanges.edges[_];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var k=U(L),I;try{for(k.s();!(I=k.n()).done;){var G=I.value,z=G.offset,M=G.count;M>0&&this.edgeProgram.render(f,z,M)}}catch(ee){k.e(ee)}finally{k.f()}}this.internals.settings.renderEdgeLabels&&E&&(this.labelRenderer.renderEdgeLabelBackgrounds(Fe.edgeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderEdgeLabels(d,_)),this.labelRenderer.cacheAttachments(_),this.labelRenderer.renderBackdrops($($({},d),{},{pickingFrameBuffer:null}),_);var N=this.depthRanges.nodes[_];if(N){var B=U(N),X;try{for(B.s();!(X=B.n()).done;){var V=X.value,te=V.offset,Q=V.count;Q>0&&this.nodeProgram.render(d,te,Q)}}catch(ee){B.e(ee)}finally{B.f()}}E&&(this.labelRenderer.renderAttachments($($({},d),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderLabelBackgrounds(Fe.nodeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),_),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,_))}}catch(ee){A.e(ee)}finally{A.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),c&&this.logRenderStats(c),a()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(r){return r!==null})}},{key:"logRenderStats",value:function(r){var a={},i=U(r),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a[s.constructor.name]=$({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(a)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var r=this.getGpuTimerExtension();if(r){var a=this.webGLContext,i=a.createQuery();i&&(a.beginQuery(r.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var r=this.webGLContext,a=this.gpuTimerExt;if(!a){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return r.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=r.getParameter(a.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if(!r.getQueryParameter(u.query,r.QUERY_RESULT_AVAILABLE)){o.push(u);continue}if(!i){var c=r.getQueryParameter(u.query,r.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(u.frameId," GPU time = ").concat((c/1e6).toFixed(2),"ms"))}r.deleteQuery(u.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(r,a,i){var o=r;o.x===void 0&&(o.x=a.x),o.y===void 0&&(o.y=a.y),r.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var u,c,d=oe(this.nodeVariableEntries[s],2),f=d[0],g=d[1];o[f]=(u=(c=o[f])!==null&&c!==void 0?c:a[f])!==null&&u!==void 0?u:g.default}}},{key:"addNode",value:function(r){var a=this.internals.graph.getNodeAttributes(r),i=this.stateManager.getNodeState(r),o=this.internals.nodeDataCache[r]||{};if(co(this.stylesDeclaration.nodes,a,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,a,i),this.nodeReducer){var s=this.nodeReducer(r,o,a,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(r,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[r]=o,this.nodeGraphCoords[r]={x:o.x,y:o.y},on(this.internals.nodesWithForcedLabels,r,Bt(o)),on(this.internals.nodesWithBackdrop,r,po(o)),this.itemBuckets.nodes.set(r,o.depth)}},{key:"updateNode",value:function(r){this.addNode(r);var a=this.internals.nodeDataCache[r];this.normalizationFunction.applyTo(a)}},{key:"removeNode",value:function(r){kc(this.pickingState,"node",r),this.itemBuckets.nodes.remove(r),delete this.internals.nodeDataCache[r],delete this.nodeGraphCoords[r],delete this.nodeProgramIndex[r],this.internals.nodeDataTexture.free(r),this.internals.dragManager.removeNode(r),this.stateManager.removeNode(r),this.internals.nodesWithForcedLabels.delete(r),this.internals.nodesWithBackdrop.delete(r)}},{key:"postEvaluateEdge",value:function(r,a){for(var i=r,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,u,c=oe(this.edgeVariableEntries[o],2),d=c[0],f=c[1];i[d]=(l=(u=i[d])!==null&&u!==void 0?u:a[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(r,a,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(r),l=this.internals.graph.target(r),u=s===l,c=u?a.selfLoopPath||a.path:a.parallelPath||a.path,d=c?this.edgePathsByName.get(c):void 0;if(d!=null&&d.spread){var f=(o=a.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(i.parallelIndex,i.parallelCount,f);!u&&this.internals.graph.isDirected(r)&&s>l&&(g=-g),a[d.spread.variable]=g}}}},{key:"addEdge",value:function(r){var a=this.internals.graph.getEdgeAttributes(r),i=this.stateManager.getEdgeState(r),o={};if(ho(this.stylesDeclaration.edges,a,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,a),this.edgeReducer){var s=this.edgeReducer(r,o,a,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}this.applyEdgeSpread(r,o,i),this.internals.edgeDataCache[r]=o,on(this.internals.edgesWithForcedLabels,r,Bt(o)),this.itemBuckets.edges.set(r,o.depth)}},{key:"updateEdge",value:function(r){this.addEdge(r)}},{key:"removeEdge",value:function(r){this.itemBuckets.edges.remove(r),delete this.internals.edgeDataCache[r],delete this.edgeProgramIndex[r],delete this.edgeTextureIndexCache[r],this.internals.edgeDataTexture.free(r),kc(this.pickingState,"edge",r),this.stateManager.removeEdge(r),this.internals.edgesWithForcedLabels.delete(r)}},{key:"clearNodeIndices",value:function(){var r;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(r=this.internals.nodeDataTexture)===null||r===void 0||r.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var r;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(r=this.internals.edgeDataTexture)===null||r===void 0||r.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),Xa(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),Xa(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(r,a){var i,o=this.internals.nodeDataCache[r];this.internals.nodeDataTexture.allocate(r),(i=this.internals.nodeDataTexture).updateNode.apply(i,[r,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(wa(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(r);this.nodeProgram.process(gn(this.pickingState,"node",r),a,o,s),this.nodeProgramIndex[r]=a}},{key:"addEdgeToProgram",value:function(r,a){var i,o,s=this.internals.edgeDataCache[r],l=this.internals.graph.source(r),u=this.internals.graph.target(r),c=this.internals.edgeDataTexture.allocate(r);this.edgeTextureIndexCache[r]=c;var d=l===u,f=!d&&((i=(o=this.stateManager.getEdgeState(r))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,f),p=g.pathId,y=g.headId,v=g.tailId,m=g.headLengthRatio,x=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(r,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(u),s.size,m,x,p,y,v),this.edgeProgram.process(gn(this.pickingState,"edge",r),a,this.internals.nodeDataCache[l],this.internals.nodeDataCache[u],s,c),this.edgeProgramIndex[r]=a}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Mc,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:Fc,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Nc,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Ic,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var r=this.internals.settings,a=r.stagePadding,i=r.autoRescale;return i&&a||0}},{key:"getLayerElement",value:function(r){if(r==="mouse")return this.mouseLayer;var a=this.extraElements[r];if(!a)throw new Error('Sigma: layer "'.concat(r,'" does not exist'));return a}},{key:"initWebGLContext",value:function(){var r=this,a=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=a,this.stageCanvas.addEventListener("webglcontextlost",function(i){r.webGLContext&&(i.preventDefault(),r.contextLost=!0,r.renderFrame&&(cancelAnimationFrame(r.renderFrame),r.renderFrame=null),r.gpuTimerExt=void 0,r.activeGpuTimerQuery=null,r.pendingGpuTimerQueries=[],r.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){r.webGLContext&&!r.webGLContext.isContextLost()&&r.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var r=this.webGLContext,a=r.createFramebuffer();if(!a)throw new Error("Sigma: cannot create picking frame buffer");r.bindFramebuffer(r.FRAMEBUFFER,a);var i=r.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");r.bindTexture(r.TEXTURE_2D,i),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i,0);var o=r.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(r.bindRenderbuffer(r.RENDERBUFFER,o),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT16,1,1),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,o),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");r.bindFramebuffer(r.FRAMEBUFFER,null),this.pickingFrameBuffer=a,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(r,a){var i=this,o=this.webGLContext,s=cc(o,this.pickingFrameBuffer,i,r?.nodes,a.antialiasNodes),l=s.nodeProgram,u=s.labelProgram,c=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,y=s.shapeNameToIndex,v=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var x=dc(o,this.pickingFrameBuffer,i,r?.edges,a.antialiasEdges,r?.nodes),b=x.edgeProgram,T=x.createLabelPrograms,S=x.framePass,E=x.variables,A=x.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=b,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(E),this.edgePathsByName=new Map(A.map(function(w){return[w.name,w]})),{labelProgram:u,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:c,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:y??null,nodeGlobalShapeIds:v??null}}},{key:"restoreWebGLContext",value:function(){var r,a,i,o,s,l=this.internals;this.initPickingFramebuffer(),(r=l.nodeDataTexture)===null||r===void 0||r.restore(),(a=l.nodeFrameTexture)===null||a===void 0||a.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var u=U(this.customLayerPrograms.values()),c;try{for(u.s();!(c=u.n()).done;){var d=c.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){u.e(f)}finally{u.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(r,a){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[r])throw new Error('Sigma: a layer named "'.concat(r,'" already exists'));var o=Mn(a,{position:"absolute"},{class:"sigma-".concat(r)});return i.style&&Object.assign(o.style,i.style),this.extraElements[r]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(r,"canvas",a)}},{key:"createWebGLContext",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(r,a);a.hidden&&i.remove();var o=i.getContext("webgl2",$({preserveDrawingBuffer:!1,antialias:!1,depth:!0},a));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(r){if(r==="stage"||r==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(r,'"'));var a=this.extraElements[r];if(!a)throw new Error("Sigma: cannot kill layer ".concat(r,", which does not exist"));return a.remove(),delete this.extraElements[r],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(r,a,i){var o;if(!this.depthLayers.includes(a))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(a,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(r))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(r,{depth:a,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(r){var a=this.customLayerPrograms.get(r);return a&&(a.program.kill(),this.customLayerPrograms.delete(r),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(r){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=r,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(r){return r===this.internals.graph?this:(this.stateManager.pruneNodes(function(a){return r.hasNode(a)}),this.stateManager.pruneEdges(function(a){return r.hasEdge(a)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=r,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var r=this.customBBox||this.nodeExtent;return{width:r.x[1]-r.x[0]||1,height:r.y[1]-r.y[0]||1}}},{key:"getNodeDisplayData",value:function(r){var a=this.internals.nodeDataCache[r];return a?Object.assign({},a):void 0}},{key:"getEdgeDisplayData",value:function(r){var a=this.internals.edgeDataCache[r];return a?Object.assign({},a):void 0}},{key:"getNodeState",value:function(r){return this.stateManager.getNodeState(r)}},{key:"getEdgeState",value:function(r){return this.stateManager.getEdgeState(r)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(r,a){return this.stateManager.setNodeState(r,a),this}},{key:"setEdgeState",value:function(r,a){return this.stateManager.setEdgeState(r,a),this}},{key:"setGraphState",value:function(r){return this.stateManager.setGraphState(r),this}},{key:"_setPanning",value:function(r){this.stateManager.setGraphState({isPanning:r})}},{key:"_setZooming",value:function(r){this.stateManager.setGraphState({isZooming:r})}},{key:"_hasNodeDrag",value:function(){var r=this.internals.dragManager;return!!(r.pendingNode||r.session)}},{key:"_showGestureHint",value:function(r){var a=this.internals.settings;a.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new sy(this.container),this.gestureHint.show(r,a))}},{key:"setNodesState",value:function(r,a){return this.stateManager.setNodesState(r,a),this}},{key:"setEdgesState",value:function(r,a){return this.stateManager.setEdgesState(r,a),this}},{key:"updateContainerCursor",value:function(){var r=this.stateManager.hovered,a=this.resolvedStageStyle.cursor||"";this.container.style.cursor=r&&Vv(this.internals,r)||a}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=fo(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return $({},this.internals.settings)}},{key:"getSetting",value:function(r){return this.internals.settings[r]}},{key:"getStyles",value:function(){return $({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return $({},this.internals.primitives)}},{key:"setSetting",value:function(r,a){return this.internals.settings[r]=a,Ra(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(r,a){return this.setSetting(r,a(this.internals.settings[r])),this}},{key:"setSettings",value:function(r){return this.internals.settings=$($({},this.internals.settings),r),Ra(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(r){var a=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=yr(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!r&&a===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var r=this,a;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(p){r.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),u;try{for(l.s();!(u=l.n()).done;){var c=u.value;this.refreshNodeState(c)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){r.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(a=this.stylesDeclaration)!==null&&a!==void 0&&a.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(r){var a=this.internals.nodeDataCache[r];if(!a||this.nodeReducer){var i,o,s,l,u=(i=this.internals.nodeDataCache[r])===null||i===void 0?void 0:i.depth,c=(o=this.internals.nodeDataCache[r])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[r])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(r);var f=this.internals.nodeDataCache[r];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(r);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=zn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[r,f.x,f.y,f.size,g].concat(Z(wa(f)),[f.color])),u&&f.depth!==u&&this.updateNodeDepthRanges(r,u,f.depth);var p=this.nodeProgramIndex[r];return p!==void 0&&(this.addNodeToProgram(r,p),this.nodeProgram.invalidateBuffers()),c!==void 0&&f.zIndex!==c}var y=this.internals.graph.getNodeAttributes(r),v=this.stateManager.getNodeState(r),m=a.size,x=a.shape,b=a.depth,T=a.zIndex,S=a.labelAttachment,E=a.rotationAlignment,A=a.labelRotationAlignment,w=a.color;co(this.stylesDeclaration.nodes,y,v,this.stateManager.graphState,this.internals.graph,a),this.postEvaluateNode(a,y,v);var _=this.nodeGraphCoords[r],D=a.x!==_.x||a.y!==_.y;if(D&&(_.x=a.x,_.y=a.y),this.normalizationFunction.applyTo(a),this.internals.nodeShapeMap?(!a.shape||!(a.shape in this.internals.nodeShapeMap))&&(a.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(a.shape=this.nodeShapeSlug),this.internals.attachmentManager&&a.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(r),on(this.internals.nodesWithForcedLabels,r,Bt(a)),on(this.internals.nodesWithBackdrop,r,po(a)),D||a.size!==m||a.shape!==x||a.rotationAlignment!==E||a.labelRotationAlignment!==A||a.color!==w){var P,R;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?R=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:R=zn(a.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[r,a.x,a.y,a.size,R].concat(Z(wa(a)),[a.color]))}this.itemBuckets.nodes.set(r,a.depth),a.depth!==b&&this.updateNodeDepthRanges(r,b,a.depth);var L=this.nodeProgramIndex[r];return L!==void 0&&(this.addNodeToProgram(r,L),this.nodeProgram.invalidateBuffers()),a.zIndex!==T}},{key:"refreshEdgeState",value:function(r){var a=this.internals.edgeDataCache[r];if(!a||this.edgeReducer){var i=a?.depth,o=a?.zIndex;this.updateEdge(r);var s=this.internals.edgeDataCache[r];i&&s.depth!==i&&this.updateEdgeDepthRanges(r,i,s.depth);var l=this.edgeProgramIndex[r];return l!==void 0&&(this.addEdgeToProgram(r,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var u=this.internals.graph.getEdgeAttributes(r),c=this.stateManager.getEdgeState(r),d=a.depth,f=a.zIndex,g=a.size,p=a.path,y=a.selfLoopPath,v=a.parallelPath,m=a.head,x=a.tail;ho(this.stylesDeclaration.edges,u,c,this.stateManager.graphState,this.internals.graph,a),this.postEvaluateEdge(a,u),this.applyEdgeSpread(r,a,c),on(this.internals.edgesWithForcedLabels,r,Bt(a)),this.itemBuckets.edges.set(r,a.depth),a.depth!==d&&this.updateEdgeDepthRanges(r,d,a.depth);var b=this.edgeProgramIndex[r];if(b!==void 0){var T=a.size!==g||a.path!==p||a.selfLoopPath!==y||a.parallelPath!==v||a.head!==m||a.tail!==x;if(T)this.addEdgeToProgram(r,b),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(r),E=this.internals.graph.target(r),A=this.internals.nodeDataCache[S],w=this.internals.nodeDataCache[E],_=this.edgeTextureIndexCache[r];this.edgeProgram.process(gn(this.pickingState,"edge",r),b,A,w,a,_),this.edgeProgram.invalidateBuffers()}}return a.zIndex!==f}},{key:"refresh",value:function(r){var a=this,i=r?.skipIndexation!==void 0?r?.skipIndexation:!1,o=r?.schedule!==void 0?r.schedule:!1,s=!r||!r.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(A){return a.addNode(A)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(A){return a.addEdge(A)}),this.pendingProcess="full";else{for(var l,u,c=((l=r.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,f=c?.length||0;d<f;d++){var g,p,y=""+c[d],v=(g=this.internals.nodeDataCache[y])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[y])!==null&&p!==void 0&&p.labelAttachment||v)&&this.internals.attachmentManager.invalidateNode(y),i){var m=this.nodeProgramIndex[y];if(m===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,m)}}i&&c.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var x=(r==null||(u=r.partialGraph)===null||u===void 0?void 0:u.edges)||[],b=0,T=x.length;b<T;b++){var S=""+x[b];if(this.updateEdge(S),i){var E=this.edgeProgramIndex[S];if(E===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,E)}}i&&x.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=x.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var r=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){r.render()})),this}},{key:"scheduleRefresh",value:function(r){return this.refresh($($({},r),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(r,a){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,u=i.y,c=this.internals.settings,d=c.minCameraRatio,f=c.maxCameraRatio;typeof f=="number"&&(a=Math.min(a,f)),typeof d=="number"&&(a=Math.max(a,d));var g=a/o,p={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(r),v=this.viewportToFramedGraph(p);return{angle:s,x:(y.x-v.x)*(1-g)+l,y:(y.y-v.y)*(1-g)+u,ratio:a}}},{key:"viewRectangle",value:function(){var r=this.viewportToFramedGraph({x:0,y:0}),a=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:r.x,y1:r.y,x2:a.x,y2:a.y,height:a.y-i.y}}},{key:"framedGraphToViewport",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!a.cameraState||!!a.viewportDimensions||!!a.graphDimensions||!!a.padding,o=a.matrix||(i?Ct(a.cameraState||this.camera.getState(),a.viewportDimensions||this.getDimensions(),a.graphDimensions||this.getGraphDimensions(),a.padding||this.getStagePadding()):this.matrix),s=nn(o,r);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!a.cameraState||!!a.viewportDimensions||!!a.graphDimensions||!!a.padding,o=a.matrix||(i?Ct(a.cameraState||this.camera.getState(),a.viewportDimensions||this.getDimensions(),a.graphDimensions||this.getGraphDimensions(),a.padding||this.getStagePadding(),!0):this.invMatrix),s=nn(o,{x:r.x/this.width*2-1,y:1-r.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(r,a))}},{key:"graphToViewport",value:function(r){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(r),a)}},{key:"graphToFramedGraph",value:function(r){return this.normalizationFunction(r)}},{key:"framedGraphToGraph",value:function(r){return this.normalizationFunction.inverse(r)}},{key:"getGraphToViewportRatio",value:function(){var r={x:0,y:0},a={x:1,y:1},i=Math.sqrt(Math.pow(r.x-a.x,2)+Math.pow(r.y-a.y,2)),o=this.graphToViewport(r),s=this.graphToViewport(a),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var r=this.nodeGraphCoords,a=Object.keys(r);if(!a.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,u=0,c=a.length;u<c;u++){var d=r[a[u]],f=d.x,g=d.y;f<i&&(i=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(r){return this.customBBox=r,this.scheduleRender(),this}},{key:"kill",value:function(){var r,a,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(r=this.internals.edgeLabelProgram)===null||r===void 0||r.kill(),(a=this.internals.edgeLabelBackgroundProgram)===null||a===void 0||a.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var u=U(this.customLayerPrograms.values()),c;try{for(u.s();!(c=u.n()).done;){var d=c.value.program;d.kill()}}catch(p){u.e(p)}finally{u.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return r/this.internals.settings.zoomToSizeRatioFunction(a)*(this.getSetting("itemSizesReference")==="positions"?a*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Ea),Wc=py;var dS=Ue(zt());function Uc(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function jc(e){var n=e??{},t=n.cornerRadius,r=n.rotation,a=Uc(t,0),i=Uc(r,0),o=`
`.concat(On,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:a},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function $c(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function Vc(e){var n=e??{},t=n.cornerRadius,r=n.rotation,a=$c(t,0),i=$c(r,0),o=`
`.concat(On,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:a},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function Hc(e,n){return typeof e=="number"?e:(re(e)==="object"&&e!==null&&"attribute"in e,n)}function qc(e){var n=e??{},t=n.cornerRadius,r=n.rotation,a=Hc(t,0),i=Hc(r,0),o=`
`.concat(On,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:a},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var my="pixels",vy="butt";function yy(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function by(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function Xc(e){var n,t,r,a,i,o,s,l=e??{},u=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},c=(t=l.gapColor)!==null&&t!==void 0?t:0,d={dashSize:(r=l.dashSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},gapSize:(a=l.gapSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:vy,p=yy(l.solidExtremities),y=by(l.solidMargin),v=gr(u,"dashColor"),m=[d.dashSize,d.gapSize,d.dashOffset].map(function(R){var L;return((L=R.mode)!==null&&L!==void 0?L:my)==="relative"?1:0}),x=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],b=Z(v.attributes),T=v.needsNodeColors,S;if(typeof c=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(se(c),")");else{var E=gr(c,"gapColor");S=E.glsl,b.push.apply(b,Z(E.attributes)),T=T||E.needsNodeColors}var A=!("value"in d.dashSize),w=!("value"in d.gapSize),_=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(R){if("value"in d[R])x.push({name:"u_".concat(R),type:"float",value:d[R].value});else{var L;b.push({name:"a_".concat(R),size:1,type:WebGL2RenderingContext.FLOAT,source:d[R].attribute}),x.push({name:"u_".concat(R),type:"float",value:(L=d[R].default)!==null&&L!==void 0?L:0})}});var D=function(L,k){return k?"(v_".concat(L," > 0.0 ? v_").concat(L," : u_").concat(L,")"):"u_".concat(L)},P=`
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
`).concat(_?"// Varying: v_dashOffset for per-edge dash offset":"",`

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
  float dashSizeValue = `).concat(D("dashSize",A),`;
  float gapSizeValue = `).concat(D("gapSize",w),`;
  float dashOffsetValue = `).concat(D("dashOffset",_),`;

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
`);return{name:"dashed",glsl:P,uniforms:x,attributes:b,needsNodeColors:T}}function Kc(e){var n=e??{},t=n.segments,r=t===void 0?16:t,a=`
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
`;return{name:"curved",segments:r,glsl:a,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Qa(e){var n=e??{},t=n.orientation,r=t===void 0?"automatic":t,a=n.rotateWithCamera,i=a===void 0?!1:a,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,u=l===void 0?1:l,c,d=0;typeof r=="number"?(c=3,d=r):r==="horizontal"?c=1:r==="vertical"?c=2:c=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(se(s),`;
const int STEP_ORIENTATION = `).concat(c,`;
const float STEP_FIXED_ANGLE = `).concat(se(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;

`).concat(Co("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:u,uniforms:[],attributes:[]}}function Uo(e){var n=e??{},t=n.orientation,r=t===void 0?"automatic":t,a=n.rotateWithCamera,i=a===void 0?!1:a,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,u=l===void 0?.4:l,c,d=0;typeof r=="number"?(c=3,d=r):r==="horizontal"?c=1:r==="vertical"?c=2:c=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(se(s),`;
const int STEPC_ORIENTATION = `).concat(c,`;
const float STEPC_FIXED_ANGLE = `).concat(se(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(i?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(se(u),`;

`).concat(Co("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function Yc(e){var n=e??{},t=n.lengthRatio,r=t===void 0?5:t,a=n.widthRatio,i=a===void 0?4:a,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:r,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var pS=Ue(sn());var yS=Ue(zt());function Ja(e,n){return{type:"number",default:e,variable:n?.variable}}function Zc(e,n){return{type:"color",default:e,variable:n?.variable}}function ei(e,n){return{type:"string",default:e,variable:n?.variable}}function Qc(e,n){return{type:"boolean",default:e,variable:n?.variable}}function ti(e,n){return{type:{enum:e},default:n,variable:!1}}function Jc(e,n){return{type:"array",items:e,minItems:n?.minItems}}function $o(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function xy(e){if(Array.isArray(e))return $o(e)}function Sy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function _y(e,n){if(e){if(typeof e=="string")return $o(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?$o(e,n):void 0}}function Ty(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function jn(e){return xy(e)||Sy(e)||_y(e)||Ty()}function ri(e){"@babel/helpers - typeof";return ri=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ri(e)}function Ho(e){return ri(e)==="object"&&e!==null&&"attribute"in e}function ed(e){return typeof e=="string"}function ni(e){return ri(e)==="object"&&e!==null&&"attribute"in e}function Ey(e){var n=e.filter(function(v){return v.fill}).length,t=se(n||1),r=e.flatMap(function(v,m){if(v.fill)return[];var x=v.size,b=v.mode,T=b==="pixels",S;return ni(x)?S="v_borderSize_".concat(m+1):S=se(typeof x=="number"?x:0),T?["  float borderSize_".concat(m+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),a=e.flatMap(function(v,m){return v.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),i=a||"0.0",o=e.flatMap(function(v,m){return v.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(v,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(v,m){var x=v.color;return Ho(x)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),u=e.map(function(v,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),c=e.map(function(v,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),d=[].concat(jn(e.flatMap(function(v,m){var x=v.color;return Ho(x)?["vec4 v_borderColor_".concat(m+1)]:[]})),jn(e.flatMap(function(v,m){var x=v.size;return ni(x)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(v,m){var x=v.color;return ed(x)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat(jn(d),jn(f)).join(", "),p=ni(e[0].size),y=`
vec4 layer_border(`.concat(g,`) {
  const float bias = 255.0 / 254.0;

  // Calculate border sizes (using context.shapeSize and context.pixelSize)
`).concat(r,`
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
  `).concat(c,"{ color = borderColor_").concat(e.length,`; }

  return color;
}
`);return y}function td(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var r=WebGL2RenderingContext,a=r.UNSIGNED_BYTE,i=r.FLOAT,o=t.flatMap(function(l,u){var c=l.color;return ed(c)?[{name:"u_borderColor_".concat(u+1),type:"vec4",value:hr(c)}]:[]}),s=[].concat(jn(t.flatMap(function(l,u){var c=l.color;return Ho(c)?[{name:"borderColor_".concat(u+1),size:4,type:a,normalized:!0,source:c.attribute,defaultValue:c.default}]:[]})),jn(t.flatMap(function(l,u){var c=l.size;return ni(c)?[{name:"borderSize_".concat(u+1),size:1,type:i,source:c.attribute,defaultValue:c.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:Ey(t)}}var TS={borders:Jc({size:Ja(.1,{variable:!0}),color:Zc("#000000",{variable:!0}),mode:ti(["relative","pixels"],"relative"),fill:Qc(!1)})};var od=Ue(zt());function wy(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function Ay(e,n){if(e==null)return{};var t,r,a=wy(e,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)t=i[r],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(a[t]=e[t])}return a}function ky(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var r=t.call(e,n||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function sd(e){var n=ky(e,"string");return typeof n=="symbol"?n:n+""}function It(e,n,t){return(n=sd(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function nd(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),t.push.apply(t,r)}return t}function Me(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?nd(Object(t),!0).forEach(function(r){It(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):nd(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function jo(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function Ry(e){if(Array.isArray(e))return jo(e)}function Dy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Cy(e,n){if(e){if(typeof e=="string")return jo(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?jo(e,n):void 0}}function Ly(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Yo(e){return Ry(e)||Dy(e)||Cy(e)||Ly()}function Xe(e,n,t,r){var a=Object.defineProperty;try{a({},"",{})}catch{a=0}Xe=function(i,o,s,l){function u(c,d){Xe(i,c,function(f){return this._invoke(c,d,f)})}o?a?a(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},Xe(e,n,t,r)}function mn(){var e,n,t=typeof Symbol=="function"?Symbol:{},r=t.iterator||"@@iterator",a=t.toStringTag||"@@toStringTag";function i(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Xe(x,"_invoke",(function(b,T,S){var E,A,w,_=0,D=S||[],P=!1,R={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(k,I){return E=k,A=0,w=e,R.n=I,o}};function L(k,I){for(A=k,w=I,n=0;!P&&_&&!G&&n<D.length;n++){var G,z=D[n],M=R.p,N=z[2];k>3?(G=N===I)&&(w=z[(A=z[4])?5:(A=3,3)],z[4]=z[5]=e):z[0]<=M&&((G=k<2&&M<z[1])?(A=0,R.v=I,R.n=z[1]):M<N&&(G=k<3||z[0]>I||I>N)&&(z[4]=k,z[5]=I,R.n=N,A=0))}if(G||k>1)return o;throw P=!0,I}return function(k,I,G){if(_>1)throw TypeError("Generator is already running");for(P&&I===1&&L(I,G),A=I,w=G;(n=A<2?e:w)||!P;){E||(A?A<3?(A>1&&(R.n=-1),L(A,w)):R.n=w:R.v=w);try{if(_=2,E){if(A||(k="next"),n=E[k]){if(!(n=n.call(E,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,A<2&&(A=0)}else A===1&&(n=E.return)&&n.call(E),A<2&&(w=TypeError("The iterator does not provide a '"+k+"' method"),A=1);E=e}else if((n=(P=R.n<0)?w:b.call(T,R))!==o)break}catch(z){E=e,A=1,w=z}finally{_=1}}return{value:n,done:P}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function u(){}n=Object.getPrototypeOf;var c=[][r]?n(n([][r]())):(Xe(n={},r,function(){return this}),n),d=u.prototype=s.prototype=Object.create(c);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,u):(g.__proto__=u,Xe(g,a,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=u,Xe(d,"constructor",u),Xe(u,"constructor",l),l.displayName="GeneratorFunction",Xe(u,a,"GeneratorFunction"),Xe(d),Xe(d,a,"Generator"),Xe(d,r,function(){return this}),Xe(d,"toString",function(){return"[object Generator]"}),(mn=function(){return{w:i,m:f}})()}function ii(e){return ii=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},ii(e)}function ld(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(ld=function(){return!!e})()}function Py(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Iy(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Py(e)}function Fy(e,n,t){return n=ii(n),Iy(e,ld()?Reflect.construct(n,t||[],ii(e).constructor):n.apply(e,t))}function Vo(e,n){return Vo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,r){return t.__proto__=r,t},Vo(e,n)}function My(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&Vo(e,n)}function ud(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function rd(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,sd(r.key),r)}}function cd(e,n,t){return n&&rd(e.prototype,n),t&&rd(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function ad(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(u){return void t(u)}s.done?n(l):Promise.resolve(l).then(r,a)}function Zo(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(l){ad(i,r,a,o,s,"next",l)}function s(l){ad(i,r,a,o,s,"throw",l)}o(void 0)})}}var Qo={size:{mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},Ny=1;function qo(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(r,a){var i=new Image;i.addEventListener("load",function(){r(i)},{once:!0}),i.addEventListener("error",function(o){a(o.error)},{once:!0}),t&&i.setAttribute("crossOrigin",t),i.src=e})}function zy(e){return Xo.apply(this,arguments)}function Xo(){return Xo=Zo(mn().m(function e(n){var t,r,a,i,o,s,l,u,c,d,f,g,p,y=arguments;return mn().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:{},r=t.size,a=t.crossOrigin,a!=="use-credentials"){v.n=2;break}return v.n=1,fetch(n,{credentials:"include"});case 1:i=v.v,v.n=4;break;case 2:return v.n=3,fetch(n);case 3:i=v.v;case 4:return v.n=5,i.text();case 5:if(o=v.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,u=l.getAttribute("width"),c=l.getAttribute("height"),!(!u||!c)){v.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof r=="number"&&(l.setAttribute("width",""+r),l.setAttribute("height",""+r)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=qo(g),p.finally(function(){return URL.revokeObjectURL(g)}),v.a(2,p)}},e)})),Xo.apply(this,arguments)}function Gy(e){return Ko.apply(this,arguments)}function Ko(){return Ko=Zo(mn().m(function e(n){var t,r,a,i,o,s,l=arguments;return mn().w(function(u){for(;;)switch(u.p=u.n){case 0:if(r=l.length>1&&l[1]!==void 0?l[1]:{},a=r.size,i=r.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&a)){u.n=6;break}return u.p=1,u.n=2,zy(n,{size:a,crossOrigin:i});case 2:s=u.v,u.n=5;break;case 3:return u.p=3,u.v,u.n=4,qo(n,{crossOrigin:i});case 4:s=u.v;case 5:u.n=8;break;case 6:return u.n=7,qo(n,{crossOrigin:i});case 7:s=u.v;case 8:return u.a(2,s)}},e,null,[[1,3]])})),Ko.apply(this,arguments)}function Oy(e,n,t){var r=t.objectFit,a=t.size,i=t.correctCentering,o=r==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=a.mode==="auto"?o:a.mode==="force"?a.value:Math.min(a.value,o),l=(e.width-o)/2,u=(e.height-o)/2;if(i){var c=n.getCorrectionOffset(e,o);l=c.x,u=c.y}return{sourceX:l,sourceY:u,sourceSize:o,destinationSize:s}}function By(e,n,t){for(var r=n.canvas,a=r.width,i=r.height,o=[],s=t.x,l=t.y,u=t.rowHeight,c=t.maxRowWidth,d={},f=0,g=e.length;f<g;f++){var p=e[f],y=p.key,v=p.image,m=p.sourceSize,x=p.sourceX,b=p.sourceY,T=p.destinationSize,S=T+Ny;l+S>i||s+S>a&&l+S+u>i||(s+S>a&&(c=Math.max(c,s),s=0,l+=u,u=S),o.push({key:y,image:v,sourceX:x,sourceY:b,sourceSize:m,destinationX:s,destinationY:l,destinationSize:T}),d[y]={x:s,y:l,size:T},s+=S,u=Math.max(u,S))}c=Math.max(c,s);for(var E=c,A=l+u,w=0,_=o.length;w<_;w++){var D=o[w],P=D.image,R=D.sourceSize,L=D.sourceX,k=D.sourceY,I=D.destinationSize,G=D.destinationX,z=D.destinationY,M=I/R,N=Math.max(L,0),B=Math.max(k,0),X=Math.min(L+R,P.width)-N,V=Math.min(k+R,P.height)-B;n.drawImage(P,N,B,X,V,G+(N-L)*M,z+(B-k)*M,X*M,V*M)}return{atlas:d,texture:n.getImageData(0,0,E,A),cursor:{x:s,y:l,rowHeight:u,maxRowWidth:c}}}function Wy(e,n,t){var r=e.atlas,a=e.textures,i=e.cursor,o={atlas:Me({},r),textures:Yo(a.slice(0,-1)),cursor:Me({},i)},s=[];for(var l in n){var u,c=n[l];if(c.status==="ready"){var d=(u=r[l])===null||u===void 0?void 0:u.textureIndex;typeof d!="number"&&s.push(Me({key:l},c))}}for(var f=function(){var p=By(s,t,o.cursor),y=p.atlas,v=p.texture,m=p.cursor;o.cursor=m;var x=[];s.forEach(function(b){y[b.key]?o.atlas[b.key]=Me(Me({},y[b.key]),{},{textureIndex:o.textures.length}):x.push(b)}),o.textures.push(v),s=x,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var Uy=(function(){function e(){ud(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}return cd(e,[{key:"getCorrectionOffset",value:function(t,r){this.canvas.width=r,this.canvas.height=r,this.context.clearRect(0,0,r,r),this.context.drawImage(t,0,0,r,r);for(var a=this.context.getImageData(0,0,r,r).data,i=new Uint8ClampedArray(a.length/4),o=0;o<a.length;o++)i[o]=a[o*4+3];for(var s=0,l=0,u=0,c=0;c<r;c++)for(var d=0;d<r;d++){var f=i[c*r+d];u+=f,s+=f*d,l+=f*c}var g=s/u,p=l/u;return{x:g-r/2,y:p-r/2}}}])})(),ai=(function(e){function n(){var t,r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return ud(this,n),t=Fy(this,n),It(t,"canvas",document.createElement("canvas")),It(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),It(t,"corrector",new Uy),It(t,"imageStates",{}),It(t,"textures",[t.ctx.getImageData(0,0,1,1)]),It(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),It(t,"atlas",{}),t.options=Me(Me({},Qo),r),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return My(n,e),cd(n,[{key:"scheduleGenerateTexture",value:function(){var r=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){r.generateTextures(),r.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var r=Wy({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),a=r.atlas,i=r.textures,o=r.cursor;this.atlas=a,this.textures=i,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:a,textures:i})}},{key:"registerImage",value:(function(){var t=Zo(mn().m(function a(i){var o,s;return mn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[i]){l.n=1;break}return l.a(2);case 1:return this.imageStates[i]={status:"loading"},l.p=2,o=this.options.size,l.n=3,Gy(i,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[i]=Me({status:"ready",image:s},Oy(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[i]={status:"error"};case 5:return l.a(2)}},a,this,[[2,4]])}));function r(a){return t.apply(this,arguments)}return r})()},{key:"clampMaxTextureSize",value:function(r){r>=this.options.maxTextureSize||(this.options.maxTextureSize=r,this.canvas.width=r,this.canvas.height=r,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(a){return a.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(od.EventEmitter);It(ai,"NEW_TEXTURE_EVENT","newTexture");var kS={name:ei("image"),drawingMode:ti(["image","color"],"image"),padding:Ja(0),colorAttribute:ei("color"),imageAttribute:ei("image")},$y={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},RS=Me(Me({},Qo),{},{drawingMode:"image",shapeFactory:Gt,backgroundLayerFactory:fr,padding:0,colorAttribute:"color",imageAttribute:"image"}),Hy=["textureManager","textureManagerOptions"];function jy(e){var n=6,t=6;if(e==="image")return n;for(var r=0,a=0;a<e.length;a++)r=(r<<5)-r+e.charCodeAt(a);var i=1+Math.abs(r)%3;return n+i*t}function Vy(e,n){var t=e.name,r=e.drawingMode,a=e.padding,i=se(1+2*a),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),u="v_texture_".concat(t),c="v_textureIndex_".concat(t),d="v_color_".concat(t),f=Yo(new Array(o)).map(function(v,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(u,".xy + coordinateInTexture * ").concat(u,".zw), -1.0);")}).join(`
    else `),g=`else {
      texel = texture(`.concat(s,"[0], (").concat(u,".xy + coordinateInTexture * ").concat(u,`.zw), -1.0);
      noTextureFound = true;
    }`),p=r==="color"?"vec4 ".concat(u,", float ").concat(c,", vec4 ").concat(d):"vec4 ".concat(u,", float ").concat(c),y=`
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
  int index = int(`).concat(c,` + 0.5); // +0.5 to avoid rounding errors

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
      `).concat(r==="color"?`// Colorize all visible image pixels with the specified color attribute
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
`);return y}function id(e,n){var t=e.name,r=e.drawingMode,a=e.colorAttribute,i=WebGL2RenderingContext,o=i.FLOAT,s=i.UNSIGNED_BYTE,l=Math.max(1,n),u=[],c=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return r==="color"&&c.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:a}),{name:t,uniforms:u,attributes:c,glsl:Vy(e,l)}}function dd(e){var n=Me(Me({},$y),e||{}),t=n.textureManager,r=n.textureManagerOptions,a=Ay(n,Hy),i=a,o=1,s=id(i,o),l=t??new ai(Me(Me({},Qo),r));return Me(Me({},s),{},{lifecycle:function(c){var d=c.gl,f=c.requestShaderRegeneration,g=c.requestRefresh,p=[],y=[],v={},m=jy(i.name),x=function(){for(;p.length<y.length;){var S=d.createTexture();S&&p.push(S)}for(var E=0;E<y.length;E++)d.activeTexture(d.TEXTURE0+m+E),d.bindTexture(d.TEXTURE_2D,p[E]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,y[E]),d.generateMipmap(d.TEXTURE_2D)},b=function(S){var E=S.atlas,A=S.textures,w=A.length!==y.length;v=E,y=A,w&&(o=A.length||1,f()),x(),g()};return{init:function(){l.on(ai.NEW_TEXTURE_EVENT,b),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),v=l.getAtlas(),y=l.getTextures(),x()},beforeRender:function(){for(var S=0;S<y.length;S++)d.activeTexture(d.TEXTURE0+m+S),d.bindTexture(d.TEXTURE_2D,p[S]);var E=c.getUniformLocation("u_atlas_".concat(i.name));E&&d.uniform1iv(E,Yo(new Array(y.length||1)).map(function(A,w){return m+w}))},regenerate:function(){return id(i,o)},getAttributeData:function(S,E){var A=S[i.imageAttribute];if(E==="__texture__"){var w=A?v[A]:void 0;if(w&&typeof w.textureIndex=="number"){var _=y[w.textureIndex],D=_.width,P=_.height;return[w.x/D,w.y/P,w.size/D,w.size/P]}return[0,0,0,0]}if(E==="__textureIndex__"){var R;typeof A=="string"&&!v[A]&&l.registerImage(A);var L=A?v[A]:void 0;return(R=L?.textureIndex)!==null&&R!==void 0?R:0}return null},kill:function(){l.off(ai.NEW_TEXTURE_EVENT,b);for(var S=0,E=p;S<E.length;S++){var A=E[S];d.deleteTexture(A)}p=[]}}}})}var qy=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],gd=["ne","nw","se","sw"],hd=["alert","count","lock","text","icon"],Xy={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},Ky={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},Yy=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,pd=/^[a-z0-9][a-z0-9_-]{0,40}$/,md=/^[a-z0-9][a-z0-9:_-]{0,80}$/,Zy=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,Qy=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,Se=e=>e&&typeof e=="object"&&!Array.isArray(e),Jy=/^(?:\/|\.\/|data:image\/)/i,Lr=e=>typeof e=="string"&&Jy.test(e)&&!/[\u0000-\u001f]/.test(e),eb=e=>e?.startsWith("custom:")&&pd.test(e.slice(7))?`custom/${e.slice(7)}`:md.test(e||"")?e.replace(/:/g,"-"):null;function oi(e,n){if(!md.test(e||"")||!Yy.test(n||""))return null;let t=eb(e);if(!t)return null;let r=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${r}`}function si(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Lr(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Lr(e)?{asset:e}:null;let t=e.lastIndexOf("/"),r=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:r}:{set:n,name:r}}function tb(e,n,t){if(!pd.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!Se(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let r=typeof n.package=="string"?n.package.trim():null;if(r&&!Zy.test(r))return t.push(`symbols.iconSets.${e}: bad package name`),null;let a=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return a&&!Qy.test(a)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,custom:!r,package:r,dir:a,suffix:typeof n.suffix=="string"?n.suffix:""}}function vd(e,n,t){if(!Se(e)||e.enabled===!1)return null;let r={...Xy};for(let[u,c]of Object.entries(Se(e.iconSets)?e.iconSets:{})){let d=tb(u,c,n);d&&(r[d.custom?`custom:${u}`:u]=d)}let a=typeof e.iconSet=="string"?e.iconSet:"lucide";r[a]||n.push(`symbols.iconSet ${a} is not a known or licensed set; using lucide`);let i=Se(e.status)?e.status:{},o={...Ky};for(let[u,c]of Object.entries(Se(i.colors)?i.colors:{})){let d=t(c);d?o[u]=d:n.push(`symbols.status.colors.${u}: invalid colour`)}let s=Se(e.fields)?e.fields:{},l=(u,c)=>u===!1?null:Se(u)?{property:typeof u.property=="string"?u.property:c.property,maxRatio:Number.isFinite(u.maxRatio)?u.maxRatio:c.maxRatio,format:typeof u.format=="string"?u.format:c.format}:c;return{sets:r,defaultSet:r[a]?a:"lucide",statusColors:o,statusProperty:typeof i.property=="string"?i.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:Se(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:Se(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:Se(e.legend)?e.legend:{}}}function yd(e,n,t){switch(e){case"frame":if(qy.includes(n)||Se(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||Se(n)&&typeof n.property=="string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||Se(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||Lr(n)||Se(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||Se(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!Se(n)){t("corners must be an object");return}let r={};for(let[a,i]of Object.entries(n)){if(!gd.includes(a)){t(`unknown corner ${a}`);continue}if(i===null){r[a]=null;continue}if(!Se(i)||!hd.includes(i.kind)){t(`corner ${a}: kind must be one of ${hd.join(", ")}`);continue}r[a]=i}return r}}return n}var nt=(e,n)=>n==="id"?e.id:e.properties?.[n],fd=(e,n)=>(e||"{}").replace("{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function Pr(e,n,t,r){let a=typeof n.status=="string"?n.status:Se(n.status)?nt(e,n.status.property):t.statusProperty?nt(e,t.statusProperty):null,i=a!=null&&t.statusColors[a]||r,o=n.glyph;if(Se(o)){let g=nt(e,o.property);o=Se(o.map)?o.map[String(g)]??o.default??null:g??null}let s=si(o??n.icon??null,t.defaultSet),l=s&&(s.asset?Lr(s.asset):t.sets[s.set]&&oi(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,u=n.image;Se(u)&&(u=nt(e,u.property)),u=Lr(u)?u:null;let c=[];for(let g of gd){let p=n.corners?.[g];if(!p)continue;let y=null;if(p.kind==="count"){let m=Number(p.property?nt(e,p.property):p.value);if(!Number.isFinite(m))continue;y=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?nt(e,p.property):p.text;if(m==null||m==="")continue;y=String(m).slice(0,4)}if(p.when&&!(nt(e,p.when.property)===p.when.value||String(nt(e,p.when.property))===String(p.when.value)))continue;let v=p.kind==="icon"?si(p.icon,t.defaultSet):null;c.push({corner:g,kind:p.kind,text:y,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:v&&t.sets[v.set]&&oi(v.set,v.name)?`${v.set}/${v.name}`:null})}let d=n.sidc;Se(d)?d=nt(e,d.property):d==null&&t.milsymbol&&(d=nt(e,t.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"composed",frame:n.frame||"circle",fill:i,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:u,imageFit:n.imageFit==="contain"?"contain":"cover",corners:c};return{...f,key:bd(f)}}function bd(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${nb(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function nb(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function xd(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function Sd(e,n,t,r){if(!t||r===0)return n;let a=[n],i=t.fields.uid;if(i&&r>=1){let s=nt(e,i.property);s!=null&&s!==""&&String(s)!==n&&a.push(`[${fd(i.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&r>=2){let s=nt(e,o.property);s!=null&&s!==""&&a.push(fd(o.format,s))}return a.join("  ")}function _d(e,n,t,r){let a=Pr(e,n,t,r);if(a.kind!=="composed")return a;let i={...a,fill:r,dash:!1};return{...i,key:bd({...i,corners:[]})}}var Td=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),r=[t>>16,t>>8&255,t&255].map(a=>(a/=255,a<=.03928?a/12.92:((a+.055)/1.055)**2.4));return .2126*r[0]+.7152*r[1]+.0722*r[2]},Vn=new Map,Jo=new Map;function es(e){if(Jo.has(e))return Jo.get(e);let n=new Promise(t=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>t(null),r.src=e});return Jo.set(e,n),n}function Ed(e,n,t){let r=`${e}|${n}`;if(Vn.has(r))return Vn.get(r);let a=si(e,t);if(a?.asset){let s=es(a.asset);return Vn.set(r,s),s}let i=a&&oi(a.set,a.name);if(!i)return Vn.set(r,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(i)){let s=es(i);return Vn.set(r,s),s}let o=fetch(i).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let u=new Image;u.onload=()=>l(u),u.onerror=()=>l(null),u.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return Vn.set(r,o),o}function li(e,n,t=-Math.PI/2){let r=new Path2D;for(let a=0;a<e;a++){let i=t+a*2*Math.PI/e;a?r.lineTo(n*Math.cos(i),n*Math.sin(i)):r.moveTo(n*Math.cos(i),n*Math.sin(i))}return r.closePath(),r}function rb(e,n){if(typeof e=="object"&&e?.path){let r=new Path2D;return r.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),r}let t=new Path2D;switch(e){case"square":{let r=n*.86;return t.rect(-r,-r,2*r,2*r),t}case"rectangle":return t.rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return li(4,n*1.12);case"hexagon":return li(6,n,0);case"octagon":return li(8,n,Math.PI/8);case"triangle":return li(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let r=n*.48,a=n*.55,i=Math.SQRT1_2,o=r*i+Math.sqrt(a*a-r*r*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,u=r*Math.cos(l),c=r*Math.sin(l),d=x=>[o*Math.cos(x),o*Math.sin(x)],[f,g]=d(l-Math.PI/4),[p,y]=d(l+Math.PI/4),v=Math.atan2(g-c,f-u),m=Math.atan2(y-c,p-u);s===0&&t.moveTo(f,g),t.arc(u,c,a,v,m<v?m+2*Math.PI:m,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var ab={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},ui=class{constructor({size:n=96,defaultSet:t="lucide",onReady:r=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=r,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let r={ready:!1};return this.cache.set(n.key,r),this.compose(n).then(a=>{Object.assign(r,a,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(a=>{console.warn("symbol",n.key,a)}),null}async compose(n){let t=this.size,r=document.createElement("canvas");r.width=r.height=t;let a=r.getContext("2d");n.kind==="milsymbol"?await this.drawMil(a,n.sidc,t):await this.drawComposed(a,n,t);let i=document.createElement("canvas");i.width=i.height=t;let o=i.getContext("2d");o.globalAlpha=.22,o.drawImage(r,0,0);let s=l=>new Promise(u=>l.toBlob(c=>u(URL.createObjectURL(c)),"image/png"));return{image:await s(r),imageDim:await s(i),dataUrl:r.toDataURL("image/png")}}async drawComposed(n,t,r){let a=r*.34,i=Math.max(2,r*.045);n.save(),n.translate(r/2,r/2);let o=rb(t.frame,a);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await es(t.image);if(s){n.save(),n.clip(o);let l=2*a,u=s.width||l,c=s.height||l,d=t.imageFit==="contain"?Math.min(l/u,l/c):Math.max(l/u,l/c),f=u*d,g=c*d;n.drawImage(s,-f/2,-g/2,f,g),n.restore()}}if(n.lineWidth=i,n.strokeStyle=t.dash?"#FFFFFF":Td(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([r*.075,r*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(Td(t.fill)>.45?"#111827":"#FFFFFF"),l=await Ed(t.glyph,s,this.defaultSet);if(l){let u=a*1.05;n.drawImage(l,-u/2,-u/2,u,u)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,r)}async drawBadge(n,t,r){let[a,i]=ab[t.corner],o=r*.15,s=r/2+a*r*.34,l=r/2+i*r*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,r*.025),n.strokeStyle="#FFFFFF",n.stroke();let u=t.kind==="alert"?"!":t.text;u&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(u.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(u,s,l+o*.06));let c=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(c){let d=await Ed(c,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;n.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,r){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(u=>u.default||u.ms||u)}let a=await this.ms,o=new a.Symbol(t,{size:Math.round(r*.42)}).asCanvas(),s=Math.min(r*.92/o.width,r*.92/o.height);n.drawImage(o,(r-o.width*s)/2,(r-o.height*s)/2,o.width*s,o.height*s)}};var ib=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?_d:Pr,ts=1,wd=["circle","square","diamond","triangle","hexagon"],ob=new Set(["circle","square","diamond","triangle"]),Ad=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),kd=new Set(["color","width","dash","arrow","curvature","opacity","label"]),sb=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),lb=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),ub={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},cb={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Ir={version:1,theme:"dark",nodeDefaults:{shape:"circle",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},db=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,hb=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,fb=e=>typeof e=="string"&&(db.test(e)||hb.test(e)),Fr=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function gb(e,n){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return(t>>>0)%n}function Rd(e,{theme:n}={}){let t=[],r=e;if(typeof r=="string")try{r=JSON.parse(r)}catch(x){t.push(`style config is not valid JSON: ${x.message}`),r={}}(!r||typeof r!="object"||Array.isArray(r))&&(t.push("style config must be an object"),r={}),r.version!==ts&&t.push(`style config version ${r.version} is not ${ts}; reading it as v${ts}`);let a=n||(r.theme==="light"||r.theme==="dark"?r.theme:(r.theme!=null&&t.push(`unknown theme ${r.theme}`),"dark")),i=cb[a],o=ub[a],s={...Ir.nodeDefaults,...dt(r.nodeDefaults)?r.nodeDefaults:{}},l={...Ir.linkDefaults,...dt(r.linkDefaults)?r.linkDefaults:{}};s.label={...Ir.nodeDefaults.label,...dt(s.label)?s.label:{}};let u=Mr(r.background,a,t,"background")||i.background;wd.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let c=new Map(Object.entries(dt(r.typeOrder)?r.typeOrder:{})),d=x=>(c.has(x)||c.set(x,c.size<o.length?c.size:gb(x,o.length)),o[c.get(x)%o.length]),f=[];for(let[x,b]of(Array.isArray(r.rules)?r.rules:[]).entries()){if(!dt(b)||!dt(b.apply)){t.push(`rule ${b?.id??x}: needs when/apply`);continue}let T=ns(b.when??{},t,b.id??x);if(!T)continue;let S=b.when?.kind||(b.when?.fromType||b.when?.toType?"link":null),E=S==="link"?kd:S==="node"?Ad:new Set([...Ad,...kd]),A={};for(let[w,_]of Object.entries(b.apply)){if(!E.has(w)){t.push(`rule ${b.id??x}: unknown channel ${w}`);continue}if(w==="color"||w==="borderColor"){let D=Mr(_,a,t,`rule ${b.id??x} ${w}`);D&&(A[w]=D);continue}if(w==="shape"&&!wd.includes(_)){t.push(`rule ${b.id??x}: unknown shape ${_}`);continue}if((w==="size"||w==="width")&&dt(_)){let D=pb(_,t,b.id??x);D&&(A[w]=D);continue}if((w==="size"||w==="width"||w==="opacity"||w==="borderWidth")&&typeof _!="number"){t.push(`rule ${b.id??x}: ${w} must be a number or scale`);continue}if(w==="dash"&&!["solid","dashed","dotted"].includes(_)){t.push(`rule ${b.id??x}: unknown dash ${_}`);continue}if(sb.has(w)){let D=yd(w,_,P=>t.push(`rule ${b.id??x}: ${P}`));D!==void 0&&(A[w]=D);continue}A[w]=_}f.push({id:b.id??`rule-${x}`,kind:S,when:T,apply:A,raw:b})}let g=(x,b)=>{for(let T of f)if(!(T.kind&&T.kind!==x.kind)&&T.when(x)){for(let[S,E]of Object.entries(T.apply))b[S]=typeof E=="function"?E(x,b[S]):S==="corners"?{...b.corners||{},...E}:E;b._rules.push(T.id)}return b},p=vd(r.symbols,t,x=>Mr(x,a,null));function y(x){let b={color:Mr(s.color,a,null)||d(x.type),size:Fr(s.size,6),shape:s.shape,opacity:Fr(s.opacity,1),borderColor:s.borderColor,borderWidth:Fr(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(x,b),b.renderShape=ob.has(b.shape)?b.shape:"circle",x.properties?.stub===!0&&(b.opacity=Math.min(b.opacity,.5)),p&&(b.symbol=ib(x,b,p,b.color)),b}function v(x){let b={color:Mr(l.color,a,null)||i.link,width:Fr(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Fr(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(x,b)}function m(x){return[...x.entries()].filter(([,b])=>b>0).sort((b,T)=>T[1]-b[1]||b[0].localeCompare(T[0])).map(([b,T])=>{let S=y({kind:"node",type:b,properties:{}});return{type:b,count:T,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:r,theme:a,symbols:p,colors:{...i,background:u},nodeStyle:y,linkStyle:v,legend:m,warnings:t,typeColor:d,settings:{...Ir.lod,...dt(r.lod)?r.lod:{},highlight:{...Ir.highlight,...dt(r.highlight)?r.highlight:{}}}}}var dt=e=>e&&typeof e=="object"&&!Array.isArray(e);function Mr(e,n,t,r){return e==null?null:(dt(e)&&(e=e[n]??e.dark??e.light),fb(e)?e:(t?.push(`${r}: invalid color ${JSON.stringify(e)}`),null))}function pb(e,n,t){let{property:r,scale:a="linear",domain:i=[0,100],range:o=[4,20]}=e;if(typeof r!="string"||!Array.isArray(i)||!Array.isArray(o)||i.length!==2||o.length!==2||!["linear","log"].includes(a))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=i.map(Number),[u,c]=o.map(Number),d=a==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=d(s),g=d(l);return(p,y)=>{let v=Number(p.properties?.[r]);if(!Number.isFinite(v)||a==="log"&&v<=0)return y;let m=g===f?0:Math.max(0,Math.min(1,(d(v)-f)/(g-f)));return u+m*(c-u)}}function ns(e,n,t){if(!dt(e))return n.push(`rule ${t}: when must be an object`),null;let r=[];for(let[a,i]of Object.entries(e))switch(a){case"kind":r.push(o=>o.kind===i);break;case"type":r.push(Array.isArray(i)?o=>i.includes(o.type):o=>o.type===i);break;case"sourceId":r.push(o=>(o.sources||[]).some(s=>Array.isArray(i)?i.includes(s.sourceId):s.sourceId===i));break;case"and":case"or":{if(!Array.isArray(i))return n.push(`rule ${t}: ${a} needs a list`),null;let o=i.map(s=>ns(s,n,t));if(o.some(s=>!s))return null;r.push(a==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=ns(i,n,t);if(!o)return null;r.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!lb.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;r.push(l=>{let u=l.properties?.[i];switch(o){case"eq":return u===s||u!=null&&s!=null&&String(u)===String(s);case"neq":return!(u===s||u!=null&&s!=null&&String(u)===String(s));case"in":return Array.isArray(s)&&s.some(c=>String(c)===String(u));case">=":return u!=null&&Number(u)>=Number(s);case"<=":return u!=null&&Number(u)<=Number(s);case">":return u!=null&&Number(u)>Number(s);case"<":return u!=null&&Number(u)<Number(s);case"contains":return typeof u=="string"&&u.toLowerCase().includes(String(s).toLowerCase());case"exists":return u!=null&&u!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${a} (rule ignored)`),null}return a=>r.every(i=>i(a))}var ci=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:r=()=>{},onItemChanged:a=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:r,onItemChanged:a},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let r of n.items)r.kind==="node"&&this.#t(r,t.get(r.id));for(let r of n.items)r.kind==="link"&&this.#e(r);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let r of n.upserts||[])r.kind==="node"&&this.#t(r);for(let r of n.upserts||[])r.kind==="link"&&this.#e(r);for(let r of n.removes||[])this.#n(r);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let r=this.graph,a=r.hasNode(n.id);if(this.items.set(n.id,n),a)r.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let i=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);r.addNode(n.id,{item:n,type:n.type,x:i?.x??NaN,y:i?.y??NaN,placed:!!i}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[r,a]=t.extremities(n.id);if(r===n.fromId&&a===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,type:n.type}),this.hooks.onItemChanged(n,!0);else for(let r of[n.fromId,n.toId])t.hasNode(r)||(this.pendingLinks.has(r)||this.pendingLinks.set(r,new Set),this.pendingLinks.get(r).add(n.id))}#n(n){let t=this.graph,r=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let a of t.edges(n)){let i=this.items.get(a);if(t.dropEdge(a),i){let o=i.fromId===n?i.toId:i.fromId;for(let s of[n,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(a)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(r?.kind==="link")for(let a of[r.fromId,r.toId])this.pendingLinks.get(a)?.delete(n)}};function rs(e,n){let t=new Set([n]),r=new Set;return e.hasNode(n)?(e.forEachEdge(n,(a,i,o,s)=>{r.add(a),t.add(o===n?s:o)}),{nodes:t,links:r}):{nodes:t,links:r}}var qb=Ue(ss(),1),Xb=Ue(dh(),1),hh=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community"];var fs={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},ZS=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Gr(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Or(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let r=e.properties?.[t];if(r!=null&&r!=="")return String(r)}return e.id}var qn=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,gs=e=>Number.isFinite(e)&&e>=-90&&e<=90,ps=e=>Number.isFinite(e)&&e>=-180&&e<=180,Kb=["lat","latitude","y_lat"],Yb=["lon","lng","long","longitude","x_lon"];function fh(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,r=-1/0,a=-1/0,i=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=qn(o[0]),l=qn(o[1]);ps(s)&&gs(l)&&(n=Math.min(n,s),r=Math.max(r,s),t=Math.min(t,l),a=Math.max(a,l));return}o.forEach(i)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=fh(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),r=Math.max(r,s[2]),a=Math.max(a,s[3]))}else i(e.coordinates);return n===1/0?null:[n,t,r,a]}function ms(e){let n=e?.properties||{},t=NaN,r=NaN;for(let o of Kb)if(n[o]!=null){t=qn(n[o]);break}for(let o of Yb)if(n[o]!=null){r=qn(n[o]);break}if(gs(t)&&ps(r))return{lat:t,lon:r};let a=n.geometry??e?.geometry;if(typeof a=="string")try{a=JSON.parse(a)}catch{a=null}if(a&&a.type==="Point"&&Array.isArray(a.coordinates)){let o=qn(a.coordinates[0]),s=qn(a.coordinates[1]);return gs(s)&&ps(o)?{lat:s,lon:o}:null}let i=fh(a);return i?{lat:(i[1]+i[3])/2,lon:(i[0]+i[2])/2,geometry:a}:null}var n_=5*1024*1024;var ph="External layers are disabled in settings",Zb="UNTRUSTED external data",Kt=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"none",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,keywords:["osint","external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"none",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CISA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],u_=new Map(Kt.map(e=>[e.id,e]));function Qb(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function Jb(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function ex(e){if(typeof e!="string"||!e.trim())return null;try{let n=new URL(e.trim());return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function vs(){return Object.fromEntries(Kt.map(e=>[e.id,!1]))}function vi(e,n){return n==null?(e||[]).slice():(e||[]).filter(t=>{let r=t?.time?Date.parse(t.time):NaN;return Number.isFinite(r)?r<=n:!0})}function gh(e){let n=Math.max(0,Math.round(e/1e3));if(n<60)return`${n} s`;let t=Math.round(n/60);return t<60?`${t} min`:`${Math.round(t/60)} h`}function mh({on:e=!1,enabled:n=!0,fetchedAt:t=null,ttlMs:r=0,stale:a=!1,error:i=null,now:o=Date.now()}={}){if(n===!1)return"disabled";if(!e)return"off";let s=typeof t=="number"?t:t?Date.parse(t):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return a||i||l>2*r?`stale ${gh(l)}`:`fresh ${gh(l)}`}function tx(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:ex(e?.link),license:e?.license||"",attribution:e?.attribution||"",label:Zb,actions:[],trust:"UNTRUSTED",origin:"external"}}function vh(e,n){return{card:tx(e),selection:n,actions:[]}}function yh(e,{toggled:n={},timeCut:t=null}={}){let r=[];for(let a of Kt){if(a.geometry!=="none"||!n[a.id])continue;let i=vi(e?.[a.id]?.items||[],t).map(o=>({itemId:o.itemId,title:o.title,link:o.link,time:o.time,trust:o.trust,textOnly:typeof o.title=="string"&&!/[<>]/.test(o.title)}));r.push({id:a.id,label:a.label,items:i})}return{sections:r,readOnly:!0,actions:[]}}function nx(e={}){return Qb()||Jb()?Kt.map(n=>n.id):Kt.filter(n=>e?.[n.id]===!0).map(n=>n.id)}async function bh({fetchImpl:e,toggled:n}={}){let t=nx(n);if(!t.length)return{fetched:!1,ids:t};let r=e||globalThis.fetch;for(let a of t)try{typeof r=="function"&&await r(`/api/explore/osint/${a}`,{method:"GET"})}catch{}return{fetched:!0,ids:t}}var rx={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var ax="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function ys(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var Yt=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...Kt.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],bs=new Map(Yt.map(e=>[e.id,e]));function ix(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function ox(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function sx(e){return[e.label,...e.keywords||[],e.source||"",rx[e.group]||""].join(" ").toLowerCase()}function lx(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function _h(e){return{title:lx(e),search:sx(e),external:e.origin==="external",controlType:ox(e)}}function xs(e,n){if(e?.origin==="external"&&e.kind==="toggle")return n?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function Th(e,n,t={}){return Yt.filter(r=>r.group===e&&ix(r,t)&&xs(r,n)).length}function Eh(e,n={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?n.live?"live":null:e.origin!=="external"?null:mh({on:n.on===!0,enabled:n.enabled!==!1,fetchedAt:n.fetchedAt??null,ttlMs:n.ttlMs??e.refreshMs??0,stale:!!n.stale,error:n.error||null,now:n.now??Date.now()})}function Ss({entry:e,on:n,count:t,truncated:r=!1}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:r?`${t} truncated`:String(t)}function wh(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function ux(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:vs()}}function yi(e,n){e.push(`map.layers: unknown layer ${n}`)}function xh(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let r=[];for(let a of t){if(typeof a!="string"){yi(n,String(a));continue}let i=a.trim();if(!i)continue;let o=i.indexOf("="),s=(o===-1?i:i.slice(0,o)).trim(),l=o===-1?null:i.slice(o+1).trim(),u=bs.get(s);if(!u||u.kind==="note"||u.kind==="action"){yi(n,s);continue}if(u.kind==="choice"){if(!u.choices.some(c=>c.value===l)){yi(n,s);continue}r.push(`${s}=${l}`)}else u.kind==="toggle"?r.push(s):yi(n,s)}return r}function Sh(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=vs(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let r=t.indexOf("="),a=r===-1?t:t.slice(0,r),i=r===-1?null:t.slice(r+1);a==="sg.points"?e.points=!0:a==="sg.links"?e.links=!0:a==="sg.cluster"?e.cluster=!0:a==="sg.heat"?e.heat=!0:a==="ref.ports"?e.ports=!0:a==="sg.grid"&&i?e.grid={...e.grid,kind:i}:a==="ref.basemap"&&i?e.basemap=i:Object.prototype.hasOwnProperty.call(e.osint,a)&&(e.osint[a]=!0)}return e}function Ah(e){let n=[];e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports");for(let t of Kt)e.osint?.[t.id]&&n.push(t.id);return n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function kh(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:Ah(e).split(",").filter(Boolean)};return ys()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function _s(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function Ts({saved:e=null,url:n={},webgl:t=!0,warnings:r=[]}={}){let a=ux(),i="flat";if(e&&typeof e=="object"){let o=xh(e.layers,r);if(o&&Sh(a,o),"points"in e&&(a.points=e.points!==!1),"links"in e&&(a.links=e.links!==!1),"cluster"in e&&(a.cluster=e.cluster===!0),"heat"in e&&(a.heat=e.heat===!0),"ports"in e&&(a.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:a.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:a.grid.resolution;a.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(a.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?i=e.projection:e.projection!=null&&r.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=a.grid.resolution,s=xh(n.layers,r)||[];Sh(a,s),a.grid={...a.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?i=n.proj:r.push(`proj ${n.proj} ignored`)),i==="globe"&&t===!1&&(i="flat",r.push("proj=globe ignored because WebGL is unavailable")),ys()&&(i="flat"),a.projection=i,{...a,projection:i,warnings:r}}function Rh(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",Ah(n)),ys()?t.searchParams.delete("proj"):t.searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function Dh({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:ax,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function Ch(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var cx=[];async function Lh({fetchImpl:e,toggled:n}={}){let t=await bh({fetchImpl:e,toggled:n});if(t.fetched)for(let r of t.ids)cx.push(`/api/explore/osint/${r}`);return t}var Ti={};hg(Ti,{CATEGORICAL:()=>Xn,SHORTCUTS:()=>Gh,applySelection:()=>Kn,bulk:()=>Ee,clearEncodings:()=>Ls,closeMenu:()=>Si,collapseBy:()=>xi,detailsExtra:()=>Ms,edgeMenu:()=>zs,encodeEdge:()=>Is,encodeNode:()=>Ps,expandStream:()=>Ye,findPaths:()=>bn,installCoreLoop:()=>Rs,isolatePaths:()=>Wr,mapTo:()=>Cs,nodeMenu:()=>Ns,nodesInPolygon:()=>$h,onVisibilityChanged:()=>Fs,pointInPolygon:()=>Uh,rampColor:()=>ks,renderEncLegend:()=>Ur,runAlgo:()=>_t,scopePayload:()=>ws,setTool:()=>Qt,showPath:()=>Ds,stageMenu:()=>Gs,updateBulkbar:()=>Yn,updateScopeBadge:()=>Br});var O=null,Y=e=>document.querySelector(e),me=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Zt=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Xn=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],Nh="#7d8590",zh="#4a505c",bi=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function ks(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(bi.length-1),t=Math.min(bi.length-2,Math.floor(n)),r=n-t,a=bi[t].map((i,o)=>Math.round(i+(bi[t+1][o]-i)*r));return`rgb(${a[0]},${a[1]},${a[2]})`}var Gh=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],yn=()=>window.__explore?.scale;function Rs(e){O=e;let{S:n}=O;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null},mx(),vx(),gx(),px()}var Oh=[],Es=!1;function Ph(){Es=!1;let e=Oh.splice(0);e.length&&O.addItems(e)}async function Ye(e,{hops:n=1,linkTypes:t=null,direction:r="both",maxNodes:a=Number(Y("#expand-limit")?.value)||500,chunkSize:i=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:u}=O;if(!e.length)return null;for(let y of e)for(let v of[...l.collapsed.keys()])(v===y||v.startsWith(y+"|")&&(!t||t.some(m=>v===`${y}|${m}`)))&&l.collapsed.delete(v);if(O.applyVisibility(),n>=2&&!s&&yn()&&!await yn().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:a},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let c=null;yn()&&O.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:a}).then(y=>{c=y.estNodes}).catch(()=>{});let d=()=>yn()?.progress("expand",c?Math.min(.99,p.nodes/Math.max(1,c)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${c?" of ~"+c.toLocaleString():""} nodes`),f=performance.now(),g=u.order<=5e3?u.nodes():e.filter(y=>u.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:r,maxNodes:a,chunkSize:i,exclude:g,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let v=new TextDecoder,m="",x=u.order;for await(let b of y.body){m+=v.decode(b,{stream:!0});let T;for(;(T=m.indexOf(`
`))>=0;){let S=m.slice(0,T);if(m=m.slice(T+1),!S.trim())continue;let E=JSON.parse(S);if(E.type==="chunk")p.chunks++,p.nodes+=E.nodes.length,p.links+=E.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),Oh.push(...E.nodes,...E.links),Es||(Es=!0,requestAnimationFrame(Ph)),Ih(p);else if(E.type==="end")p.truncated=E.stats.truncated,p.server=E.stats;else if(E.type==="error")throw new Error(E.error)}}return Ph(),p.ms=performance.now()-f,p.newNodes=u.order-x,l.core.last=p,Ih(p),s||O.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${a}; raise "Expand limit")`:""}`),p}catch(y){return O.toast("Expand failed: "+y.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,Br(),yn()?.progress("expand",!1)}}function Ih(e){O.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Br(){let{S:e,graph:n}=O,t=Y("#scope-badge");if(!t)return;let r=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${r!=null?r.toLocaleString():"?"} nodes loaded`:""}function xi(e,n=null){let{S:t,graph:r}=O,a=O.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([i,o])=>[i,new Set(o)]))});for(let i of e){if(!r.hasNode(i))continue;let o=new Set;r.forEachEdge(i,(s,l,u,c)=>{if(n&&l.item.type!==n)return;let d=u===i?c:u;d!==i&&!t.pinned.has(d)&&!t.selected.has(d)&&!e.includes(d)&&!a.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let u=!1;r.forEachEdge(l,(c,d,f,g)=>{if(u)return;let p=f===l?g:f;if(p===i){n&&d.item.type!==n&&(u=!0);return}p===l||o.has(p)||a.getNodeState(p).isHidden||(u=!0)}),u&&(o.delete(l),s=!0)}}t.collapsed.set(n?`${i}|${n}`:i,o)}O.applyVisibility()}async function bn(e,n,{maxHops:t=Number(Y("#paths-hops")?.value)||4,mode:r=Y("#paths-mode")?.value||"all",directed:a=!!Y("#path-directed")?.checked,maxPaths:i=50}={}){let{S:o}=O;if(!e||!n){let l=[...o.selected];if(l.length!==2)return O.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=l}let s=await O.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:n,maxHops:t,mode:r,directed:a,maxPaths:i});return o.core.paths=s.found?{...s,from:e,to:n,idx:-1}:null,s.found?(O.addItems(s.items),Ds(-1),O.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${i}`:""}`),Y("#paths-isolate")?.checked&&Wr(!0),s):(o.pathIds=null,Bh(),O.applyHighlight(),O.toast(s.message||"No path"),s)}function Ds(e){let{S:n}=O,t=n.core.paths;if(!t)return;t.idx=e;let r=e<0?t.paths:[t.paths[e]],a=[...new Set(r.flatMap(o=>o.nodeIds))],i=[...new Set(r.flatMap(o=>o.linkIds))];n.pathIds={nodeIds:a,linkIds:i},n.selected.clear(),n.core.isolate&&Wr(!0),O.applyHighlight(),Bh()}function Wr(e){let{S:n}=O,t=n.core.paths;if(e&&t){let r=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(r.flatMap(a=>a.nodeIds)),n.core.isolateLinks=new Set(r.flatMap(a=>a.linkIds))}else n.core.isolate=null,n.core.isolateLinks=null;Y("#paths-isolate")&&(Y("#paths-isolate").checked=!!n.core.isolate),O.applyVisibility()}function Bh(){let e=Y("#paths-list");if(!e)return;let n=O.S.core.paths;if(!n){e.innerHTML="";return}let t=r=>me(O.graph.hasNode(r)?O.label(r):r);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((r,a)=>`<div class="path-item ${n.idx===a?"on":""}" data-i="${a}"><b>${r.hops}</b> ${r.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}var dx={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]]};function Fh(){let e=Y("#algo").value,n=dx[e]||[];if(Y("#algo-params").innerHTML=n.map(([t,r])=>typeof r=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${r?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${me(r)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...O.S.selected],r=Y('#algo-params [data-p="source"], #algo-params [data-p="node"]');r&&t[0]&&(r.value=t[0]);let a=Y('#algo-params [data-p="target"]');a&&t[1]&&(a.value=t[1])}}function hx(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function ws(e){let{S:n,graph:t}=O,r=O.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(a=>!r.getNodeState(a).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function _t(e=Y("#algo").value,{params:n=hx(),scopeKind:t=Y("#algo-scope").value,channels:r=null,ask:a=!1}={}){let{S:i}=O;if(a&&yn()&&!await yn().confirmCost({op:"algo",algo:e,params:n,scope:ws(t)},e))return null;i.core.pending++,document.body.dataset.algoBusy="1";try{let o=ws(t),s=performance.now(),l=await O.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},i.core.result=l,i.core.runs++,fx(l);for(let u of r||[])Cs(u,l);return l}catch(o){return O.toast(`${e} failed: ${o.message}`),null}finally{--i.core.pending===0&&delete document.body.dataset.algoBusy}}function fx(e){let n=Y("#algo-result");if(!n)return;let t=`<p class="small"><b>${me(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${me(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,r=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",a=(e.top||[]).slice(0,8).map(i=>`<div class="top-item" data-id="${me(i.id)}"><span>${me(O.graph.hasNode(i.id)?O.label(i.id):i.id)}</span><span class="muted">${Zt(i.value)}</span></div>`).join("");n.innerHTML=t+r+a}function Cs(e,n=O.S.core.result){let{S:t}=O;if(!n)return O.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return O.toast("This result is per link: map it to edge width");let r=new Map(Object.entries(n.values)),a=1/0,i=-1/0;for(let s of r.values())s<a&&(a=s),s>i&&(i=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:r,min:a,max:i,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of r.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=Wh(n.request.scopeKind),e==="edge"?O.graph.forEachEdge(O.restyleEdge):O.graph.forEachNode(O.restyleNode),O.renderer()?.refresh(),Ur(),document.body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Ls(){let{S:e}=O;e.enc={size:null,color:null,edge:null},O.restyleAll(),Ur(),delete document.body.dataset.enc}var As=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function Ps(e){let{S:n,graph:t}=O;if(!n.enc||!n.enc.size&&!n.enc.color)return;let r=t.getNodeAttributes(e),a={};if(n.enc.size){let i=n.enc.size,o=i.values.get(e);a.size=o==null?3:i.kind==="categorical"?4+14*Math.sqrt((i.sizes.get(o)||1)/i.maxSize):4+16*Math.sqrt(As(i,o)),a.encSize=o??null}if(n.enc.color){let i=n.enc.color,o=i.values.get(e),s=o==null?zh:i.kind==="categorical"?o<Xn.length?Xn[o]:Nh:ks(As(i,o));a.color=s,a.encColor=s,r.symbol,a.borderColor=s}t.mergeNodeAttributes(e,a)}function Is(e){let{S:n,graph:t}=O,r=n.enc?.edge;if(!r)return;let a;if(r.level==="link")a=r.values.get(e);else{let[i,o]=t.extremities(e),s=r.values.get(i),l=r.values.get(o);a=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:a==null?.4:.6+6*(r.kind==="categorical"?1:As(r,a)),encWeight:a??null})}function Ur(){let{S:e}=O,n=Y("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let r=e.enc.color;if(r.kind==="categorical"){let a=[...r.sizes].sort((s,l)=>s[0]-l[0]),i=a.slice(0,Xn.length),o=a.slice(Xn.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour = ${me(r.algo)} (${a.length} groups)</div>`+i.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Xn[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${Nh}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${me(r.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(ks).join(",")})"></div><div class="enc-row small"><span>${Zt(r.min)}</span><span>${Zt(r.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${zh}"></span>not in scope</div>`)}if(e.enc.size){let r=e.enc.size;t.push(`<div class="enc-h">Size = ${me(r.algo)}</div><div class="enc-row small"><span>\u25CF ${Zt(r.kind==="categorical"?1:r.min)}</span><span style="font-size:18px">\u25CF</span><span>${Zt(r.kind==="categorical"?r.maxSize:r.max)}${r.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let r=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${me(r.algo)}${r.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Zt(r.min)}</span><span>${Zt(r.max)}</span></div>`)}n.innerHTML=t.join(""),n.hidden=!t.length}function Wh(e){let{S:n,graph:t}=O;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let r=O.renderer(),a=0,i=0;return t.forEachNode(o=>{if(!r.getNodeState(o).isHidden){i++;for(let s=0;s<o.length;s++)a=a*31+o.charCodeAt(s)|0}}),`${i}:${a}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function Fs(){let{S:e}=O;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,r])=>r&&["filter","visible"].includes(r.request.scopeKind)&&Wh(r.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let t=new Map;for(let[r,a]of n){let i=JSON.stringify(a.request);t.has(i)||t.set(i,{req:a.request,chs:[]}),t.get(i).chs.push(r)}for(let{req:r,chs:a}of t.values())await _t(r.algo,{params:r.params,scopeKind:r.scopeKind,channels:a});O.toast("Re-ran analysis for the new filter")},250))}function Ms(e){let{S:n}=O,t=[];for(let[r,a]of Object.entries(n.enc||{}))if(a&&a.level==="node"){let i=a.values.get(e);t.push(`<tr><th>${me(a.algo)} (${r})</th><td>${i==null?'<span class="muted">not in scope</span>':Zt(i)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function Uh(e,n,t){if(O?.S.core.config?.uiWrong){let a=t.map(i=>i[0]);return e>=Math.min(...a)&&e<=Math.max(...a)}let r=!1;for(let a=0,i=t.length-1;a<t.length;i=a++){let[o,s]=t[a],[l,u]=t[i];s>n!=u>n&&e<(l-o)*(n-s)/(u-s)+o&&(r=!r)}return r}function $h(e){let{graph:n}=O,t=O.renderer(),r=[];return n.forEachNode(a=>{if(t.getNodeState(a).isHidden)return;let i=t.getNodeDisplayData(a);if(!i)return;let o=t.framedGraphToViewport({x:i.x,y:i.y});Uh(o.x,o.y,e)&&r.push(a)}),r}function Kn(e,n="replace"){let{S:t}=O;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(r=>t.selected.add(r)):e.forEach(r=>t.selected.delete(r)),t.pathIds=null,O.applyHighlight(),Yn()}function Qt(e){let{S:n}=O;n.core.tool=n.core.tool===e?null:e;let t=Y("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let r of document.querySelectorAll("[data-tool]"))r.classList.toggle("on",r.dataset.tool===n.core.tool);if(n.core.tool){let r=Y("#canvas").getBoundingClientRect();t.width=r.width,t.height=r.height}}function gx(){let e=Y("#lasso-layer"),n=e.getContext("2d"),t=null,r="replace";e.addEventListener("pointerdown",a=>{a.preventDefault(),e.setPointerCapture(a.pointerId);let i=e.getBoundingClientRect();t=[[a.clientX-i.left,a.clientY-i.top]],r=a.altKey?"remove":a.shiftKey?"add":"replace"}),e.addEventListener("pointermove",a=>{if(!t)return;let i=e.getBoundingClientRect(),o=[a.clientX-i.left,a.clientY-i.top];O.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=O.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),(O.S.core.tool==="box"?Mh(t[0],t[1]):t).forEach(([l,u],c)=>c?n.lineTo(l,u):n.moveTo(l,u)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{if(!t)return;let a=O.S.core.tool==="box"?Mh(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),a.length>=3){let i=$h(a);Kn(i,r),O.toast(`${r==="remove"?"Removed":"Selected"} ${i.length} node${i.length===1?"":"s"}`)}Qt(null)})}var Mh=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],Ee={hide(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),O.applyVisibility(),O.applyHighlight(),Yn(),O.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=O,n=e.manualHidden.size;e.manualHidden.clear(),O.applyVisibility(),O.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...O.S.selected],n=null){let{S:t}=O,r=n??!e.every(a=>t.pinned.has(a));e.forEach(a=>O.pin(a,r)),O.toast(`${r?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},O.applyVisibility(),O.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=O;e.neighborhood=null,Wr(!1),O.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=O,t=O.renderer(),r=new Set;for(let a of e.selected)n.hasNode(a)&&n.forEachNeighbor(a,i=>{t.getNodeState(i).isHidden||r.add(i)});Kn([...r],"add")},async analyze(e=[...O.S.selected]){if(e.length)return Y("#algo-scope").value="selection",_t(Y("#algo").value,{scopeKind:"selection",channels:[Y("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[...O.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=O.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let r=await O.api("/api/explore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await O.refreshViews?.(),O.toast(`Saved view "${r.view.name}"`),r.view},async query(e=[...O.S.selected]){if(!e.length)return;let n=Number(Y("#q-hops").value)||1,t=Y("#q-dir").value,r=[...Y("#q-types").selectedOptions].map(a=>a.value);return Ye(e,{hops:n,direction:t,linkTypes:r.length?r:null})}};function Yn(){let{S:e}=O,n=Y("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>O.graph.hasNode(o)).length;n.hidden=t===0,Y("#bulk-count").textContent=`${t} selected`,Y("#bulk-paths").hidden=t!==2;let r=new Set;O.graph.forEachEdge((o,s)=>r.add(s.item.type));let a=[...Y("#q-types").selectedOptions].map(o=>o.value),i=[...r].sort().join("");Y("#q-types").dataset.types!==i&&(Y("#q-types").dataset.types=i,Y("#q-types").innerHTML=[...r].sort().map(o=>`<option ${a.includes(o)?"selected":""}>${me(o)}</option>`).join(""))}function px(){document.addEventListener("pointerdown",e=>{O.S.core.menu&&!e.target.closest("#ctx-menu")&&Si()},!0),Y("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),Y("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=O.S.core.menu?.acts[n.dataset.act];Si(),t?.()})}function Si(){let e=Y("#ctx-menu");e.hidden=!0,O.S.core.menu=null}function _i(e,n,t,r){let a=Y("#ctx-menu"),i={},o=0,s=r.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${me(d.head)}</div>`;let f=`a${o++}`;return i[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${me(d.key||"")}">${me(d.label)}${d.hint?`<span class="muted">${me(d.hint)}</span>`:""}</div>`}).join("");a.innerHTML=`<div class="mt">${me(t)}</div>${s}`,a.hidden=!1;let l=Y("main").getBoundingClientRect(),u=a.offsetWidth,c=a.offsetHeight;return a.style.left=`${Math.min(e,l.width-u-4)}px`,a.style.top=`${Math.min(n,l.height-c-4)}px`,O.S.core.menu={acts:i,items:r},a}async function Ns(e,n,t){let{S:r}=O;r.selected.has(e)||(r.selected=new Set([e]),r.pathIds=null,O.applyHighlight(),Yn());let a=[...r.selected],i=a.length>1,o=[{label:i?`Expand ${a.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>Ye(a,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>Ye(a,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>xi(a)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ee.selectNeighbors()},{label:r.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ee.pin(a)},{label:"Hide",key:"hide",hint:"H",run:()=>Ee.hide(a)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ee.isolate(a)},...a.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>bn(a[0],a[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>_t("shortest_path",{params:{source:e},scopeKind:Y("#algo-scope").value==="selection"?"all":Y("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await _t("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let u=Object.keys(l.values);await Ye([e,...u].slice(0,21),{hops:0,quiet:!0}),Kn(u,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ee.saveAsView()}],s=_i(n,t,i?`${a.length} nodes`:O.label(e),o);try{let l=await O.api(`/api/explore/session/${r.sessionId}/summary?id=${encodeURIComponent(e)}`);if(r.core.menu?.items!==o)return;let u=o.findIndex(d=>d.key==="loading"),c=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>Ye(a,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>xi(a,d.type)}]);o.splice(u,1,...c.length?c:[{label:"no links",key:"none",disabled:!0}]),_i(parseFloat(s.style.left),parseFloat(s.style.top),i?`${a.length} nodes`:O.label(e),o)}catch{}}function zs(e,n,t){let{graph:r,S:a}=O,i=r.getEdgeAttributes(e),[o,s]=r.extremities(e);_i(n,t,`${i.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>Kn([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ee.isolate([o,s])},{label:`Hide all ${i.item.type} links`,key:"hidetype",run:()=>{a.hiddenEdgeTypes.add(i.item.type),O.applyVisibility()}},{label:`Expand ends over ${i.item.type}`,key:"expandtype",run:()=>Ye([o,s],{hops:1,linkTypes:[i.item.type]})},{label:"Show properties",key:"props",run:()=>{Y("#details").innerHTML=`<h3>${me(i.item.type)}</h3><p class="muted">${me(e)}<br>${me(o)} \u2192 ${me(s)}</p><table>${Object.entries(i.item.properties||{}).map(([l,u])=>`<tr><th>${me(l)}</th><td>${me(typeof u=="object"?JSON.stringify(u):u)}</td></tr>`).join("")}</table>`}}])}function Gs(e,n){let{S:t}=O;_i(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>O.fitCamera(O.graph.filterNodes(r=>!O.renderer().getNodeState(r).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>O.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>Qt("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>Qt("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>Ee.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>Ee.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge,run:()=>Ls()},{label:"Relayout",key:"relayout",run:()=>O.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>Y("#help-dialog").showModal()}])}function mx(){let e=O.S.core.config?.algorithms;Y("#algo").innerHTML=Object.entries(e||{}).map(([t,r])=>`<option value="${t}" data-kind="${r.kind}" data-level="${r.level}">${me(r.title.split(" (")[0])}</option>`).join("")||Y("#algo").innerHTML,Y("#algo").onchange=Fh,Fh(),Y("#algo-run").onclick=()=>_t(void 0,{ask:!0});for(let t of["size","color","edge"])Y(`#algo-map-${t}`).onclick=async()=>{(!O.S.core.result||O.S.core.result.algo!==Y("#algo").value||O.S.core.result.scopeKind!==Y("#algo-scope").value)&&await _t(),Cs(t)};Y("#algo-clear").onclick=Ls,Y("#algo-auto").onchange=t=>{O.S.core.auto=t.target.checked},Y("#algo-result").onclick=t=>{let r=t.target.closest("[data-id]");r&&O.graph.hasNode(r.dataset.id)&&(O.select(r.dataset.id),O.focusNode(r.dataset.id))},Y("#enc-legend").onclick=t=>{let r=t.target.closest("[data-cat]");if(!r||!O.S.enc.color)return;let a=Number(r.dataset.cat);Kn([...O.S.enc.color.values].filter(([i,o])=>o===a&&O.graph.hasNode(i)).map(([i])=>i),t.shiftKey?"add":"replace")},Y("#paths-find").onclick=()=>bn(),Y("#paths-isolate").onchange=t=>Wr(t.target.checked),Y("#paths-list").onclick=t=>{let r=t.target.closest("[data-i]");r&&Ds(Number(r.dataset.i))};for(let t of document.querySelectorAll("[data-tool]"))t.onclick=()=>Qt(t.dataset.tool);let n={"bulk-expand":()=>Ye([...O.S.selected],{hops:1}),"bulk-expand2":()=>Ye([...O.S.selected],{hops:2}),"bulk-hide":()=>Ee.hide(),"bulk-pin":()=>Ee.pin(),"bulk-isolate":()=>Ee.isolate(),"bulk-paths":()=>bn(),"bulk-analyze":()=>Ee.analyze(),"bulk-view":()=>Ee.saveAsView(),"bulk-query":()=>Ee.query(),"bulk-clear":()=>O.clearSelection(),"bulk-neighbours":()=>Ee.selectNeighbors()};for(let[t,r]of Object.entries(n))Y("#"+t).onclick=r;Y("#help-list").innerHTML=Gh.map(([t,r])=>`<tr><th><kbd>${me(t)}</kbd></th><td>${me(r)}</td></tr>`).join("")}function vx(){document.addEventListener("keydown",e=>{let{S:n}=O;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(i=>O.graph.hasNode(i)),r=e.key,a=!0;r==="Escape"?n.core.menu?(Si(),e.stopImmediatePropagation()):n.core.tool?(Qt(null),e.stopImmediatePropagation()):a=!1:r==="e"||r==="E"?t.length&&Ye(t,{hops:e.shiftKey?2:1}):r==="c"?t.length&&xi(t):r==="h"||r==="Delete"||r==="Backspace"?Ee.hide(t):r==="H"?Ee.unhideAll():r==="i"?Ee.isolate(t):r==="x"?Ee.clearFilter():r==="p"?t.length&&Ee.pin(t):r==="n"?Ee.selectNeighbors():r==="f"?O.fitCamera(t.length?t:O.graph.filterNodes(i=>!O.renderer().getNodeState(i).isHidden)):r==="l"?Qt("lasso"):r==="b"?Qt("box"):r==="g"?bn():r==="a"?_t(void 0,{ask:!0}):r==="?"?Y("#help-dialog").open?Y("#help-dialog").close():Y("#help-dialog").showModal():a=!1,a&&e.preventDefault()},!0)}var yx=Ue(ss(),1);var m_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Hh(e){let n=[...e].sort((i,o)=>i[0]-o[0]||i[1]-o[1]);if(n.length<3)return n;let t=(i,o,s)=>(o[0]-i[0])*(s[1]-i[1])-(o[1]-i[1])*(s[0]-i[0]),r=[];for(let i of n){for(;r.length>=2&&t(r[r.length-2],r[r.length-1],i)<=0;)r.pop();r.push(i)}let a=[];for(let i=n.length-1;i>=0;i--){let o=n[i];for(;a.length>=2&&t(a[a.length-2],a[a.length-1],o)<=0;)a.pop();a.push(o)}return a.pop(),r.pop(),r.concat(a)}var y_=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",jh={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},bx=e=>e<300?"low":e<2e3?"medium":"high";function Vh(e,n,t){let r=n<500?400:n<3e3?200:n<2e4?120:60,a=e==="force"||e==="community"||e==="structural",i=a?r*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=i*(a?jh.layout_force*20*(e==="community"?.4:1):jh.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(i),estMs:o,level:bx(o)}}var K=null,fe=e=>document.querySelector(e),$r=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Ei=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],we=e=>Number(e).toLocaleString();function Yh(e){K=e;let{S:n}=K,t=new URLSearchParams(location.search),r=K.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!r.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let a=fe("main"),i=document.createElement("canvas");i.id="scale-layer",a.insertBefore(i,fe("#lasso-layer")),n.scale.canvas=i;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',a.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,a.appendChild(s),xx(),Qh(),new ResizeObserver(()=>Nt()).observe(a),wi}var wi={refresh:at,loadOverview:jr,toggleCluster:tf,setMode:Zh,setBundle:Ri,bundleNow:Us,progress:it,confirmCost:Ax,onVisibilityChanged:$s,onLayoutDone:Di,onStageClick:Bs,nodeHiddenByCluster:_x,geometry:()=>K.S.scale.geom,markDirty:Ai,updateBadge:Zn,draw:Nt,rendererChanged:()=>Qh()};function xx(){let{S:e}=K,n=fe("#cl-mode"),t=fe("#cl-by"),r=fe("#cl-zoom"),a=fe("#cl-meta"),i=fe("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>Zh(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),jr()}),r&&(r.value=e.scale.zoomT,r.oninput=s=>{e.scale.zoomT=Number(s.target.value),Jh(!0)}),a&&(a.checked=e.scale.metaOn,a.onchange=s=>{e.scale.metaOn=s.target.checked,Nt()}),i&&(i.checked=e.scale.bundle.on,i.onchange=s=>Ri(s.target.checked)),fe("#cl-expand-all")&&(fe("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);at()}),fe("#cl-collapse-all")&&(fe("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);at()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(qh,150)};for(let s of["#algo","#algo-scope"])fe(s)?.addEventListener("change",o);setTimeout(qh,300)}async function qh(){let e=fe("#algo-cost");if(!(!e||!K.S.core))try{let n=fe("#algo").value,t=K.core.scopePayload(fe("#algo-scope").value),r=await K.api("/api/explore/cost",{op:"algo",algo:n,scope:t});e.textContent=`\u2248 ${r.estMs<1e3?Math.max(1,Math.round(r.estMs))+" ms":(r.estMs/1e3).toFixed(1)+" s"} on ${we(r.nodes)} nodes / ${we(r.links)} links${r.approximate?" (sampled)":""}`,e.dataset.level=r.level,e.dataset.estMs=String(r.estMs)}catch{e.textContent=""}}function Zh(e){let{S:n}=K;n.scale.mode=e,localStorage.setItem("explore.clusters",e),fe("#cl-mode")&&(fe("#cl-mode").value=e),e!=="off"&&!n.scale.ov?jr():at()}async function jr(){let{S:e}=K;if(e.scale.mode==="off")return at();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,it("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),r=await K.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});r.clientMs=performance.now()-t,r.reqBy=n,e.scale.ov=r,e.scale.membership=new Map(Object.entries(r.membership||{})),e.scale.members=new Map;for(let[a,i]of e.scale.membership)e.scale.members.has(i)||e.scale.members.set(i,[]),e.scale.members.get(i).push(a);e.scale.cIndex=new Map(r.clusters.map((a,i)=>[a.id,i])),e.scale.cById=new Map(r.clusters.map(a=>[a.id,a])),e.scale.version++,e.scale.geomDirty=!0,K.setStatus("overview",`${r.totals.clusters} clusters (${r.by}) of ${we(r.totals.nodes)} nodes in ${Math.round(r.timings.totalMs)} ms${r.cached?" (cached)":""}`),document.body.dataset.overview=String(r.totals.clusters)}catch(t){K.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,it("overview",!1)}at()}var Sx=()=>{let{S:e}=K;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||K.graph.order>e.scale.autoAbove},xn=e=>(K.S.scale.members.get(e)||[]).filter(n=>K.graph.hasNode(n));function Hr(e){let n=K.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&K.S.core?.scope==="focus"&&xn(e).length):!1:!1}function _x(e){return K.S.scale?.hidden.has(e)||!1}function at(){let{S:e}=K;e.scale.active=Sx(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let r of e.scale.ov.clusters)if(Hr(r.id))for(let a of xn(r.id))n.add(a)}let t=n.size!==e.scale.hidden.size||[...n].some(r=>!e.scale.hidden.has(r));e.scale.hidden=n,Tx()&&K.renderer()?.refresh(),t?K.applyVisibility():(Zn(),Nt()),e.scale.bundle.dirty=!0,Ws()}function Tx(){let{S:e}=K,n=K.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,r=-1/0,a=1/0,i=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),r=Math.max(r,s.x+s.r),a=Math.min(a,s.y-s.r),i=Math.max(i,s.y+s.r);K.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),r=Math.max(r,l.x),a=Math.min(a,l.y),i=Math.max(i,l.y))});let o=[t,r,a,i].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,r],y:[a,i]}),!0)}function Ai(){let e=K.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function ki(){let{S:e,graph:n}=K;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let r of e.scale.ov?.clusters||[]){let a=xn(r.id);if(!a.length){t.set(r.id,{x:r.x,y:r.y,r:r.r,hull:null,loaded:0});continue}let i=0,o=0,s=0,l=[],u=Math.max(1,Math.floor(a.length/4e3));for(let g=0;g<a.length;g+=1){let p=n.getNodeAttributes(a[g]);Number.isFinite(p.x)&&(i+=p.x,o+=p.y,s++,g%u===0&&l.push([p.x,p.y]))}if(!s){t.set(r.id,{x:r.x,y:r.y,r:r.r,hull:null,loaded:0});continue}let c=i/s,d=o/s,f=0;for(let[g,p]of l)f+=(g-c)**2+(p-d)**2;t.set(r.id,{x:c,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?Hh(l):l,loaded:a.length})}return e.scale.geom=t,t}var Xh=null;function Qh(){let e=K.renderer();if(!e||e===Xh)return;Xh=e,e.on("afterRender",Nt),e.getCamera().on("updated",()=>Jh());let n=fe("#canvas");n.addEventListener("mousemove",t=>{let r=K.S.scale;if(!r?.active){fe("#scale-tip").hidden=!0;return}let a=n.getBoundingClientRect(),i=ef(t.clientX-a.left,t.clientY-a.top),o=fe("#scale-tip");if(!i){o.hidden=!0,n.style.cursor="";return}let s=r.cById.get(i.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-a.left+14}px`,o.style.top=`${t.clientY-a.top+10}px`;let l=Object.entries(s.types).sort((u,c)=>c[1]-u[1]).slice(0,3).map(([u,c])=>`${$r(u)} ${we(c)}`).join(" \xB7 ");o.innerHTML=`<b>${$r(s.label)}</b><br>${we(s.count)} nodes \xB7 ${l}<br>${s.top.map(u=>$r(u.label)).join(", ")}<br><span class="muted">${i.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{fe("#scale-tip").hidden=!0})}function Jh(e=!1){let{S:n}=K;if(!n.scale)return;let t=K.renderer().getCamera().ratio,r=t>n.scale.zoomT;(r!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=r,n.scale.ov&&at())}function Bs(e){let{S:n}=K;if(!n.scale?.active)return!1;let t=ef(e.x,e.y);return t?(tf(t.id),!0):!1}function ef(e,n){let t=K.S.scale.drawn;for(let r=t.length-1;r>=0;r--){let a=t[r];if(a.kind==="bubble"&&Math.hypot(e-a.x,n-a.y)<=a.r+3)return a}for(let r=t.length-1;r>=0;r--){let a=t[r];if(a.kind==="hull"&&a.label&&e>=a.label[0]&&e<=a.label[2]&&n>=a.label[1]&&n<=a.label[3])return a}return null}async function tf(e){let{S:n,graph:t}=K;if(Hr(e)){if(n.scale.uiWrong)return at();let r=n.scale.cById.get(e),a=ki().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!xn(e).length||n.core?.scope==="focus"&&xn(e).length<Math.min(r.count,2e3))&&await Ex(r);let i=xn(e),o=new Map;for(let s of i){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:a.x,y:a.y}))}at(),K.animateTo(o,450),Ai(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.collapsed.add(e),n.scale.expanded.delete(e),at(),document.body.dataset.lastToggle=`collapse:${e}`}async function Ex(e){let{S:n,graph:t}=K;it("members",null,`Loading ${e.label}\u2026`);try{let r=await K.api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),a=t.order<=5e3?t.nodes():[],i=await K.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...r.ids,...a],exclude:a,hops:0,maxNodes:2e4});for(let u of r.ids)n.scale.membership.set(u,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...r.ids])]),K.addItems([...i.nodes,...i.links]);let o=ki().get(e.id)||e,s=r.ids.length,l=Math.PI*(3-Math.sqrt(5));r.ids.forEach((u,c)=>{if(!t.hasNode(u))return;let d=e.r*.92*Math.sqrt((c+.5)/s);t.mergeNodeAttributes(u,{x:e.x+d*Math.cos(c*l),y:e.y+d*Math.sin(c*l),placed:!0}),n.newNodes.delete(u)}),Ai(),K.toast(`${e.label}: loaded ${we(r.ids.length)} of ${we(r.count)} members${r.truncated?" (highest degree first)":""}`)}catch(r){K.toast("Loading cluster failed: "+r.message)}finally{it("members",!1)}}function Nt(){let{S:e}=K,n=e.scale?.canvas,t=K.renderer();if(!n||!t)return;let r=fe("main"),a=window.devicePixelRatio||1,i=r.clientWidth,o=r.clientHeight;(n.width!==Math.round(i*a)||n.height!==Math.round(o*a))&&(n.width=Math.round(i*a),n.height=Math.round(o*a),n.style.width=i+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,u=e.scale.active;if(!l&&!u)return;let c={cameraState:t.getCamera().getState()},d=t.graphToViewport({x:0,y:0},c),f=t.graphToViewport({x:1,y:0},c),g=t.graphToViewport({x:0,y:1},c),p=[f.x-d.x,f.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],y=Math.hypot(p[0],p[1])||1,v=(_,D)=>[p[0]*_+p[2]*D+p[4],p[1]*_+p[3]*D+p[5]],m=e.style?.colors||{};if(l&&wx(s,p,a,y,m),!u)return;let x=ki(),b=e.scale.ov,T=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(a,0,0,a,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let _=0;for(let D of b.metaEdges){if(_++>4e3)break;let P=x.get(D.source),R=x.get(D.target);if(!P||!R||!(Hr(D.source)||Hr(D.target)))continue;let[L,k]=v(P.x,P.y),[I,G]=v(R.x,R.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+D.count)),s.beginPath(),s.moveTo(L,k),s.lineTo(I,G),s.stroke()}s.globalAlpha=1}s.setTransform(a,0,0,a,0,0);let S=[],E=Math.max(1,...b.clusters.map(_=>_.count)),A=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));b.clusters.forEach((_,D)=>{let P=x.get(_.id);if(!P)return;let R=Ei[D%Ei.length];if(Hr(_.id)){let[L,k]=v(P.x,P.y),I=P.loaded?(7+35*Math.sqrt(_.count/E))*A:Math.max(4,P.r*y);if(L<-I||k<-I||L>n.width/a+I||k>n.height/a+I)return;let G=T.size&&xn(_.id).some(z=>T.has(z));s.beginPath(),s.arc(L,k,I,0,Math.PI*2),s.fillStyle=R,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=G?4:1.5,s.strokeStyle=G?m.select||"#ffd400":R,s.stroke(),e.scale.drawn.push({id:_.id,kind:"bubble",x:L,y:k,r:I}),S.push({x:L,y:k,rad:I,count:_.count,label:_.label,i:D,kind:"bubble"})}else if(P.hull&&P.hull.length>=3){s.beginPath(),P.hull.forEach(([I,G],z)=>{let[M,N]=v(I,G);z?s.lineTo(M,N):s.moveTo(M,N)}),s.closePath(),s.fillStyle=R,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=R,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let L=1/0,k=0;for(let[I,G]of P.hull){let[z,M]=v(I,G);M<L&&(L=M,k=z)}S.push({x:k,y:L-8,rad:0,count:_.count,label:_.label,i:D,kind:"hull",id:_.id})}}),s.textAlign="center",s.textBaseline="middle";let w=[];S.sort((_,D)=>D.count-_.count);for(let _ of S){let D=we(_.count),P=_.label.length>28?_.label.slice(0,27)+"\u2026":_.label;if(_.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+_.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(D,_.x,_.y),_.rad<16)continue;s.font="12px system-ui, sans-serif";let R=s.measureText(P).width,L=[_.x-R/2-3,_.y+_.rad+3,_.x+R/2+3,_.y+_.rad+19];if(w.some(k=>!(L[2]<k[0]||L[0]>k[2]||L[3]<k[1]||L[1]>k[3])))continue;w.push(L),s.fillStyle=m.text||"#e6e8ee",s.fillText(P,_.x,_.y+_.rad+11)}else{s.font="12px system-ui, sans-serif";let R=`${P} (${D})`,L=s.measureText(R).width,k=[_.x-L/2-4,_.y-9,_.x+L/2+4,_.y+9];if(w.some(I=>!(k[2]<I[0]||k[0]>I[2]||k[3]<I[1]||k[1]>I[3])))continue;w.push(k),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(k[0],k[1],k[2]-k[0],k[3]-k[1]),s.globalAlpha=1,s.fillStyle=Ei[_.i%Ei.length],s.fillText(R,_.x,_.y),e.scale.drawn.push({id:_.id,kind:"hull",label:k})}}}function wx(e,n,t,r,a){let i=K.S.scale.bundle;i.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(i.meta?1.6:1)/r,e.strokeStyle=a.muted||"#8b93a7",e.globalAlpha=i.meta?.55:.28,e.stroke(i.path),i.hlPath&&(e.globalAlpha=.95,e.strokeStyle=a.hover||"#ffd400",e.lineWidth=2/r,e.stroke(i.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var Os=null,Kh=null;function Ri(e){let{S:n}=K;if(n.scale.bundle.on=!!e,fe("#bundle-on")&&(fe("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,K.applyVisibility(),Nt();return}n.scale.bundle.dirty=!0,Us()}function Ws(){let e=K.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(Kh),Kh=setTimeout(Us,350))}function Us(){let{S:e,graph:n}=K,t=e.scale.bundle;if(!t.on)return;let r=K.renderer();t.dirty=!1;let a=[],i=!1;if(e.scale.active&&e.scale.zoomedOut){i=!0;let d=ki();for(let f of e.scale.ov.metaEdges){let g=d.get(f.source),p=d.get(f.target);if(g&&p&&a.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),a.length>=3e3)break}}else for(let d of t.eligible){if(!n.hasEdge(d))continue;let[f,g]=n.extremities(d);if(f===g)continue;let p=n.getNodeAttributes(f),y=n.getNodeAttributes(g);r.getNodeState(f).isHidden||r.getNodeState(g).isHidden||a.push({id:d,x1:p.x,y1:p.y,x2:y.x,y2:y.y})}let o=5e3,s=a.length,l=a.slice(0,o);Os||=new Worker("/explore/bundle.worker.js",{type:"module"});let u=++t.runId;t.running=!0,t.meta=i,it("bundle",0,`Bundling ${we(l.length)} ${i?"cluster links":"links"}\u2026`);let c=performance.now();Os.onmessage=({data:d})=>{if(d.runId!==t.runId)return;if(d.type==="progress")return it("bundle",d.progress,`Bundling ${we(l.length)} ${i?"cluster links":"links"}\u2026`);if(t.running=!1,it("bundle",!1),d.type==="error"){K.toast("Bundling failed: "+d.message);return}let f=new Map;for(let g=0;g<d.ids.length;g++)f.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));t.paths=f,t.stats={...d.stats,total:s,clientMs:performance.now()-c,meta:i},nf(a.slice(o)),K.setStatus("bundle",`${we(d.stats.edges)} ${i?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${we(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),i?Nt():K.applyVisibility()},Os.postMessage({type:"run",runId:u,edges:l,options:{wrong:e.scale.uiWrong}})}function nf(e=[]){let n=K.S.scale.bundle,t=new Path2D,r=new Path2D,a=K.S.hlSets?.edges,i=!1;for(let[o,s]of n.paths){let l=a?.has(o)?(i=!0,r):t;l.moveTo(s[0],s[1]);for(let u=2;u<s.length;u+=2)l.lineTo(s[u],s[u+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=i?r:null}function $s(e){let{S:n}=K;if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let r=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");r!==t.key&&(t.key=r,t.dirty=!0),t.eligible=e,Ws(),t.paths&&!t.meta&&nf()}return Zn(),Nt(),t.on&&!!t.paths&&!t.meta}function Di(){Ai(),Ws(),Nt()}async function Zn(){let{S:e,graph:n}=K,t=fe("#perf-badge");if(!t||!K.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,K.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},Zn()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let r=e.scale.totals,a=n.order,i=n.size,o=r?.nodes?Math.min(100,100*a/r.nodes):100,s=e.scale.visCount??a;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${we(a)}</b> / ${r?we(r.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${we(i)}</b> / ${r?we(r.links):"?"}${e.scale.active?` \xB7 overview ${we(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${we(s)}`,Object.assign(t.dataset,{loadedNodes:a,loadedLinks:i,totalNodes:r?.nodes??"",totalLinks:r?.links??""})}function it(e,n,t){let{S:r}=K,a=fe("#load-progress");if(!r.scale||!a)return;n===!1?r.scale.progress.delete(e):r.scale.progress.set(e,{frac:n,label:t??r.scale.progress.get(e)?.label??e,at:performance.now()});let i=[...r.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];a.hidden=!i,document.body.dataset.loading=i?[...r.scale.progress.keys()].join(","):"",i&&(a.classList.toggle("indet",i.frac==null),a.querySelector("i").style.width=i.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,i.frac))*100)}%`,a.querySelector("span").textContent=i.label+(i.frac!=null?` ${Math.round(i.frac*100)}%`:""))}async function Ax(e,n){let{S:t}=K,r;try{r=await K.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=r,document.body.dataset.lastCost=`${r.op}:${r.level}`,!(r.level==="high"||r.op==="neighborhood"&&r.estNodes>5e3)||t.scale.skipConfirm)return!0;let i=fe("#cost-dialog");if(!i)return!0;let o=r.estMs<1e3?`${Math.round(r.estMs)} ms`:`${(r.estMs/1e3).toFixed(1)} s`;return fe("#cost-text").innerHTML=r.op==="neighborhood"?`${$r(n)} would load about <b>${we(r.estNodes)}</b> nodes and <b>${we(r.estLinks)}</b> links${r.truncated?" (capped)":""}.`:`${$r(n)} on <b>${we(r.nodes)}</b> nodes / <b>${we(r.links)}</b> links takes about <b>${o}</b>${r.approximate?" (sampled)":""}.`,fe("#cost-basis").textContent=r.basis?`Estimate from ${r.basis}.`:"",i.showModal(),document.body.dataset.costDialog="open",new Promise(s=>i.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(i.returnValue==="run")},{once:!0}))}function rf(e,n,t){return Vh(e,n,t)}function af(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],r=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(r);case"neq":return String(t)!==String(r);case"gt":return t!=null&&Number(t)>Number(r);case"gte":return t!=null&&Number(t)>=Number(r);case"lt":return t!=null&&Number(t)<Number(r);case"lte":return t!=null&&Number(t)<=Number(r);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(r).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(r)&&r.map(String).includes(String(t))}return!0}var F=e=>document.querySelector(e),ve=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},pe=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||pe.get("theme")||"dark",styleConfig:null,style:null,layout:{...fs,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(pe.get("mode"))?pe.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:pe.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0},er:{enabled:!1,view:pe.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},W=new de({type:"directed",multi:!0,allowSelfLoops:!0}),nr=new ci(W,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function yf(){let e=pe.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=n?JSON.parse(n):await ve(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",Sn(h.styleConfig,!1)}function Sn(e,n=!0){h.style=Rd(e,{theme:h.theme}),h.style.symbols&&ta.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),j&&!!h.style.symbols!==xf&&(j.kill(),j=null,nl(),h.fieldLevel=0,Re(),gt()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),F("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",F("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[r,a]of Object.entries(t))document.documentElement.style.setProperty(`--${r}`,a);Jt(),j?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var bf=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function Ze(e){if(!W.hasNode(e))return;let n=W.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),r=h.pinned.has(e),a=h.pm.enabled?h.pm.metrics[e]:null,i=a?.alert&&h.pm.alerts,o=a&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+a.degree)):t.size,s=[...t.badges||[],...i?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?ta.get(t.symbol):null,u=bf(Or(n),t.labelMaxLength||28);W.mergeNodeAttributes(e,{size:l?o*1.45:o,color:t.color,shape:l?"square":t.renderShape,image:l?l.image:null,imageDim:l?l.imageDim:null,symbol:!!l,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:(h.style.symbols?Sd(n,u,h.style.symbols,h.fieldLevel||0):u)+(s.length?" "+s.join(""):""),labelSize:t.fontSize||14,borderColor:r?h.style.colors.hover:i?a.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:t.opacity,labelShow:t.labelVisible,streamDegree:a?a.degree:null,streamAlert:i?a.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color)&&Ps(e)}function Rx(){let e=h.layout.routing||"auto",n=e==="orthogonal"||e==="auto"&&h.layout.kind==="hierarchy",t=e==="rounded";if(!n&&!t)return null;let r=h.layout.orientation!=="left"&&h.layout.orientation!=="right";return(t?"stepCurved":"step")+(r?"Down":"Side")}function Dx(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),r=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return bf(Number.isFinite(r)&&r>1?`${t} \xD7${r}`:t,22)}function ea(e){if(!W.hasEdge(e))return;let n=W.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n);W.mergeEdgeAttributes(e,{size:t.width,color:t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:Dx(n,t),path:Rx(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Is(e)}function Jt(){h.style&&(W.forEachNode(Ze),W.forEachEdge(ea),j?.refresh(),Gi(),h.map.dirty=!0)}function zi(e,n){let t=e.name,r=n[0].toUpperCase()+n.slice(1),a=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${r}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${r}SegmentPoints`],["stepC_",`${n}_`]],i=o=>a.reduce((s,[l,u])=>s.split(l).join(u),o||"");return{...e,name:n,glsl:i(e.glsl),analyticalTangentGlsl:i(e.analyticalTangentGlsl),cornerSkipGlsl:i(e.cornerSkipGlsl)}}var Cx=zi(Qa({orientation:"vertical"}),"stepDown"),Lx=zi(Qa({orientation:"horizontal"}),"stepSide"),Px=zi(Uo({orientation:"vertical"}),"stepCurvedDown"),Ix=zi(Uo({orientation:"horizontal"}),"stepCurvedSide"),j=null,xf=!1,of="rgba(0,0,0,0)",Hs=null,js=new Set,ta=new ui({onReady:e=>{js.add(e),!Hs&&(Hs=requestAnimationFrame(()=>{Hs=null;let n=new Set(js);js.clear(),W.forEachNode((t,r)=>{r.symKey&&n.has(r.symKey)&&Ze(t)}),j?.refresh(),Gi(),h.presenting&&ul(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),Sf=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function nl(){let e=()=>h.style.colors,n=xf=!!h.style?.symbols,t=(a,i,o)=>i.isPath?e().hover:o.hasHighlighted&&!i.isHighlighted?e().dim:a.color;j=new Wc(W,F("#canvas"),{primitives:{nodes:{shapes:[Gt(),jc({cornerRadius:.15}),qc(),Vc()],layers:[td({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[dd({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[pr(),mr(),Kc(),Qa(),Cx,Lx,Px,Ix],extremities:[Yc()],layers:[Xc({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(a,i)=>(a.size||6)*h.sizeScale*(i.isHovered?1.35:i.isSelected?1.2:1),color:(a,i,o)=>a.symbol?of:o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:a.color,borderColor:(a,i,o)=>i.isSelected?e().select:a.symbol?of:o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:a.borderColor||a.color,...n?{image:(a,i,o)=>a.symbol?o.hasHighlighted&&!i.isHighlighted&&h.style.settings.highlight.dimOthers?a.imageDim:a.image:null}:{},label:{attribute:"label"},labelSize:a=>h.presenting?20:a.labelSize||14,labelColor:(a,i,o)=>o.hasHighlighted&&!i.isHighlighted?e().muted:e().text,labelVisibility:(a,i,o)=>i.isHidden?"hidden":i.isHovered||i.isSelected||o.hasHighlighted&&i.isHighlighted?"visible":a.labelShow==="never"?"hidden":a.labelShow==="always"?"visible":"auto",visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(a,i)=>i.isHovered||i.isSelected||i.isHighlighted?"topNodes":"nodes",backdropVisibility:(a,i)=>i.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(a,i)=>(a.size||1)*(i.isHighlighted||i.isPath?2:1),color:t,gapColor:(a,i,o)=>a.dashed&&!i.isPath?"rgba(0,0,0,0)":t(a,i,o),head:{attribute:"head",defaultValue:"none"},tail:{attribute:"tail",defaultValue:"none"},parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:{attribute:"labelSize",defaultValue:11},labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(a,i)=>i.isHighlighted||i.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:W.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!0,edgeLabelAnchors:W.size<=400?"allNodes":"nodeLabels",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:a=>Math.sqrt(a),itemSizesReference:"screen",autoRescale:!0}}),n&&j.getCamera().on("updated",a=>{let i=xd(h.style.symbols,a.ratio);i!==(h.fieldLevel||0)&&(h.fieldLevel=i,W.forEachNode(Ze))});{let a=null;j.getCamera().on("updated",()=>{W.size<=5e3||W.size>5e4||(j.getSetting("enableEdgeEvents")&&j.setSetting("enableEdgeEvents",!1),clearTimeout(a),a=setTimeout(()=>j.setSetting("enableEdgeEvents",!0),250))})}j.on("enterNode",({node:a})=>{h.hovered=a}),j.on("leaveNode",()=>{h.hovered=null}),j.on("clickNode",({node:a,event:i})=>Jn(a,i?.original?.shiftKey||i?.original?.metaKey||i?.original?.ctrlKey)),j.on("doubleClickNode",({node:a,event:i})=>{i?.preventSigmaDefault?.(),Ii([a])}),j.on("clickStage",({event:a})=>{h.scale&&Bs(a)||er()});let r=a=>{a?.original?.preventDefault?.(),a?.preventSigmaDefault?.();let i=F("main").getBoundingClientRect();return[a.original.clientX-i.left,a.original.clientY-i.top]};j.on("rightClickNode",({node:a,event:i})=>{let[o,s]=r(i);Ns(a,o,s)}),j.on("rightClickEdge",({edge:a,event:i})=>{let[o,s]=r(i);zs(a,o,s)}),j.on("rightClickStage",({event:a})=>{let[i,o]=r(a);Gs(i,o)}),j.on("nodeDragStart",({node:a})=>{Ox(a)}),j.on("nodeDragEnd",({allDraggedNodes:a})=>{if(F("#pin-on-drag").checked)for(let i of a)Xr(i,!0);h.scale&&Di()}),h.scale&&wi.rendererChanged()}function gt(){j.setNodesState(W.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),j.setEdgesState(W.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let r of h.pathIds.nodeIds)W.hasNode(r)&&e.add(r);for(let r of h.pathIds.linkIds)W.hasEdge(r)&&(n.add(r),j.setEdgeState(r,{isPath:!0}))}for(let r of h.selected){if(!W.hasNode(r))continue;let a=rs(W,r);a.nodes.forEach(i=>e.add(i)),a.links.forEach(i=>n.add(i))}e.size&&j.setNodesState([...e],{isHighlighted:!0}),n.size&&j.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(r=>W.hasNode(r));t.length&&j.setNodesState(t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,$x(),h.core&&Yn()}function Jn(e,n=!1){n||h.selected.clear(),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,gt()}function er(){h.selected.clear(),h.pathIds=null,gt()}function _f(){if(W.order>2e4)return le("Select all is capped at 20,000 visible nodes");h.selected=new Set(W.filterNodes(e=>!j.getNodeState(e).isHidden)),gt()}function rl(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function Fx(e){let n=W.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>Mx(t,n))||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=rl(n);if(t!=null&&t>h.timeCut)return!0}return!1}var Mx=af;function Nx(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let n=new Set(e.ids.filter(r=>W.hasNode(r))),t=[...n];for(let r=0;r<(e.depth??1);r++){let a=[];for(let i of t)W.forEachEdge(i,(o,s,l,u)=>{let c=s.item.type;if(h.hiddenEdgeTypes.has(c)||e.linkTypes&&!e.linkTypes.includes(c))return;let d=l===i?u:l;n.has(d)||(n.add(d),a.push(d))});t=a}h.nbSet=n}function Re(){Nx();let e=[],n=[];W.forEachNode(a=>(Fx(a)?e:n).push(a)),e.length&&j.setNodesState(e,{isHidden:!0}),n.length&&j.setNodesState(n,{isHidden:!1});let t=[],r=[];if(W.forEachEdge((a,i,o,s)=>{let l=i.item;(h.timeCut!=null&&(rl(l)??0)>h.timeCut||j.getNodeState(o).isHidden||j.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(a)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:r).push(a)}),t.length&&j.setEdgesState(t,{isHidden:!0}),r.length&&j.setEdgesState(r,{isHidden:!1}),h.hideIsolated){let a=new Map;for(let o of r){let[s,l]=W.extremities(o);a.set(s,1),a.set(l,1)}let i=W.filterNodes(o=>!j.getNodeState(o).isHidden&&!a.has(o)&&!h.selected.has(o));i.length&&j.setNodesState(i,{isHidden:!0})}for(let a of h.selected)j.getNodeState(a)?.isHidden&&!h.scale?.hidden.has(a)&&h.selected.delete(a);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),$s(r)&&j.setEdgesState(r,{isHidden:!0})),Gi(),il(),h.map.dirty=!0,h.core&&(Fs(),Br())}function Tf(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),Re()}var Vs=null;function Gi(){Vs||(Vs=requestAnimationFrame(()=>{Vs=null;let e=new Map,n=new Set;W.forEachNode((r,a)=>{n.add(a.type),(!j?.getNodeState(r).isHidden||h.hiddenTypes.has(a.type))&&e.set(a.type,(e.get(a.type)||0)+(j?.getNodeState(r).isHidden?0:1))});for(let r of h.hiddenTypes)n.has(r)&&e.set(r,e.get(r)||0);let t=h.style.legend(new Map([...e].map(([r,a])=>[r,h.hiddenTypes.has(r)?1:a])));F("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",F("#legend").innerHTML=t.map(r=>`<label class="legend-item ${h.hiddenTypes.has(r.type)?"off":""}" data-type="${ne(r.type)}"><input type="checkbox" ${h.hiddenTypes.has(r.type)?"":"checked"}>${r.symbol&&h.symbols.img(r.symbol)?`<img class="lg-sym" src="${h.symbols.img(r.symbol)}" alt="">`:`<span class="glyph ${r.shape}" style="--c:${r.color}"></span>`}<span class="lt">${ne(r.type)}</span><span class="lc">${h.hiddenTypes.has(r.type)?"hidden":e.get(r.type)}</span></label>`).join("")}))}var ne=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Ef=new Worker("/explore/layout.worker.js",{type:"module"}),Zs=0,Qn=null,zx=0,wf=[];Ef.onmessage=({data:e})=>{if(e.type==="error")return le("Layout error: "+e.message);if(e.runId!==Zs||!Qn)return;if(!e.done&&Qn.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;Qn.forEach((t,r)=>{let a=e.positions[2*r],i=e.positions[2*r+1];Number.isFinite(a)&&Number.isFinite(i)&&W.hasNode(t)&&!h.pinned.has(t)&&n.set(t,{x:a,y:i})}),kf(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),tr("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(it("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:Qn.length},setTimeout(()=>Di(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done&&(h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,Qn=null,wf.splice(0).forEach(r=>r()))};function Oe({full:e=!1}={}){if(!Gr(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=W.filterNodes(d=>!j.getNodeState(d).isHidden);if(!n.length)return;let t=new Set(n),r=!e&&h.layout.incremental,a=r?"force":h.layout.kind,i=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||a==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=a==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(d=>{let f=W.getNodeAttributes(d),g=f.item,p={id:d,type:f.type,...i?{properties:g.properties}:{}};if(a==="timeline"){let y=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,v=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(v)&&(p.time=v)}else if(a==="geo"){let y=ms(g);y&&(p.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(d);y!=null&&(p.group=y)}return p});if(!r&&n.length>5e3){let d=rf(a,n.length,0);tr("layout",`${a} on ${n.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];W.forEachEdge((d,f,g,p)=>{t.has(g)&&t.has(p)&&l.push([g,p])});let u={};for(let d of n){let f=W.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(u[d]=[f.x,f.y])}let c=r?"force":h.layout.kind;Qn=n,Zs++,zx=performance.now(),Ef.postMessage({type:"run",runId:Zs,nodes:s,links:l,options:{...h.layout,kind:c,incremental:r,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:r||h.pinned.size?u:Object.fromEntries([...h.pinned].filter(d=>u[d]).map(d=>[d,u[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var qs=null;function Af(){if(!Gr(h.map.mode).run){h.metrics.layoutDeferred=!0;return}qs||(qs=setTimeout(()=>{qs=null,Oe({full:!1})},120))}var Et=null;function kf(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[r,a]of e)W.hasNode(r)&&W.mergeNodeAttributes(r,{x:a.x,y:a.y,placed:!0});return}let t=new Map;for(let r of e.keys()){let a=W.getNodeAttributes(r);t.set(r,{x:Number.isFinite(a.x)?a.x:e.get(r).x,y:Number.isFinite(a.y)?a.y:e.get(r).y})}Et={from:t,target:e,t0:performance.now(),d:n}}function Gx(e){if(!Et)return;let n=Math.min(1,(e-Et.t0)/Et.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[r,a]of Et.target){if(!W.hasNode(r)||h.pinned.has(r))continue;let i=Et.from.get(r);W.mergeNodeAttributes(r,{x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t,placed:!0})}n>=1&&(Et=null),h.scale?.active&&(h.scale.geomDirty=!0)}function Ox(e){Et&&Et.target.delete(e)}function Rf(e){let n=[],t=[];W.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(n.push(p.x),t.push(p.y))});let r=n.length;n.sort((g,p)=>g-p),t.sort((g,p)=>g-p);let a=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],i=a(n,.02),o=a(n,.98),s=a(t,.02),l=a(t,.98),u=r?(i+o)/2:0,c=r?(s+l)/2:0,d=r?Math.hypot(o-i,l-s)/2:50,f=r?Math.max(1,d/Math.sqrt(r+1)):10;for(let g of e){if(!W.hasNode(g))continue;let p=0,y=0,v=0;W.forEachNeighbor(g,(x,b)=>{Number.isFinite(b.x)&&b.placed!==!1&&(p+=b.x,y+=b.y,v++)});let m=Math.random()*Math.PI*2;v?W.mergeNodeAttributes(g,{x:p/v+Math.cos(m)*f,y:y/v+Math.sin(m)*f,placed:!0}):W.mergeNodeAttributes(g,{x:u+Math.cos(m)*(d+f*3),y:c+Math.sin(m)*(d+f*3),placed:!0})}}function Xr(e,n){n?h.pinned.add(e):h.pinned.delete(e),Ze(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>W.hasNode(t)).map(t=>[t,[W.getNodeAttribute(t,"x"),W.getNodeAttribute(t,"y")]]))))}var Vr=null;async function Bx({focus:e=h.core?.scope==="focus"}={}){h.scale&&it("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:r}=await ve("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&it("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,Df(r),Vr?.close(),Vr=new EventSource(`/api/explore/session/${t}/events`),Vr.addEventListener("delta",a=>h.queue.push(JSON.parse(a.data))),Vr.onopen=()=>tr("live","live"),Vr.onerror=()=>tr("live","reconnecting\u2026")}function Df(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,u])=>[l,{x:u[0],y:u[1]}])),r=e.items.length>2e3&&j,a=h.metrics.phases={t0:performance.now()};r&&(j.kill(),j=null),nr.loadSnapshot(e,t),a.store=performance.now()-a.t0,h.sizeScale=Sf(W.order),r&&nl(),a.renderer=performance.now()-a.t0;for(let l of Object.keys(n))W.hasNode(l)&&h.pinned.add(l);let i=W.filterNodes((l,u)=>!u.placed);h.newNodes=new Set(i);let o=Math.ceil(Math.sqrt(i.length||1));i.forEach((l,u)=>W.mergeNodeAttributes(l,{x:u%o*10,y:Math.floor(u/o)*10,placed:!1})),h.dirtyStyle.clear(),Jt(),a.style=performance.now()-a.t0,Re(),a.visibility=performance.now()-a.t0,Gr(h.map.mode,{view:pe.get("view"),present:pe.get("present")==="1"}).run?Oe({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),a.layoutPosted=performance.now()-a.t0,If()}async function Wx(){let e=await ve(`/api/explore/session/${h.sessionId}/resync`,{});Df(e),le("Resynced after a delta gap")}function Ux(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let a of e){if(nr.applyDelta(a).resync){h.queue.length=0,Wx();return}h.lag=a.lag||h.lag}let t=[...h.newNodes].filter(a=>W.hasNode(a)&&!W.getNodeAttribute(a,"placed"));Rf(t);for(let a of h.dirtyStyle)W.hasNode(a)?Ze(a):W.hasEdge(a)&&ea(a);for(let a of t)Ze(a);h.dirtyStyle.clear(),h.er.enabled&&Qx(e),t.length?(Re(),Af()):il(),h.selected.size&&gt();let r=performance.now()-n;h.metrics.deltaApplyMs.push(r),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),If()}function al(e){let n=e.trim().toLowerCase();if(!n)return[];let t=W.filterNodes((r,a)=>!j.getNodeState(r).isHidden&&[r,Or(a.item),...Object.values(a.item.properties).filter(i=>typeof i!="object").map(String)].some(i=>i.toLowerCase().includes(n)));return h.selected=new Set(t),h.pathIds=null,gt(),t.length&&Pi(t[0]),F("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "graph"',t}function Pi(e){let n=j.getNodeDisplayData(e);n&&j.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(j.getCamera().ratio,.35)},{duration:500})}async function Qs(e){let n=await ve(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Kr(n.items),F("#search-info").textContent=`${n.items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>al(e),50)}function Kr(e){nr.addItems(e);let n=[...h.newNodes].filter(t=>W.hasNode(t)&&!W.getNodeAttribute(t,"placed"));Rf(n),n.forEach(Ze),W.forEachEdge((t,r)=>{r.size==null&&ea(t)}),Re(),n.length&&Af()}var qr=null;async function Ii(e,n=0){if(!n)return Ye(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);Re();try{let t=await ve(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(F("#expand-limit").value)||50,cursor:n});Kr(t.items),qr=t.truncated?{ids:e,cursor:t.nextCursor}:null,F("#more").hidden=!qr,le(`Expanded: ${t.items.filter(r=>r.kind==="node").length-e.length} neighbours${t.truncated?" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(r=>r.message).join("; "):""}`)}catch(t){le("Expand failed: "+t.message)}}function Cf(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;W.forEachNeighbor(n,r=>{if(h.pinned.has(r)||h.selected.has(r)||e.includes(r))return;let a=!0;W.forEachNeighbor(r,i=>{i!==n&&!j.getNodeState(i).isHidden&&!t.has(i)&&(a=!1)}),a&&t.add(r)}),h.collapsed.set(n,t)}Re()}async function Lf(){if(h.core)return bn();let e=[...h.selected];if(e.length!==2)return le("Select exactly two nodes (shift-click) for a path");let n=await ve(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:F("#path-directed").checked});if(!n.found){h.pathIds=null,le(n.message||"No path");return}Kr(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),gt(),le(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var Li=null,Pf=null;function If(){let e=1/0,n=-1/0;for(let t of nr.items.values()){let r=rl(t);r!=null&&(r<e&&(e=r),r>n&&(n=r))}e!==1/0&&(Li=e,Pf=n,h.live&&(F("#time").value=1e3,F("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,Re())))}function Js(){let e=Number(F("#time").value);h.live=e>=1e3,F("#live").checked=h.live,h.timeCut=h.live||Li==null?null:Li+(Pf-Li)*(e/1e3),F("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),Re(),Qf()}function $x(){queueMicrotask(qf);let e=[...h.selected][0];if(!e||!W.hasNode(e)){F("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let n=W.getNodeAttribute(e,"item");F("#details").innerHTML=`<h3>${ne(Or(n))}</h3><p class="muted">${ne(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${Object.entries(n.properties).map(([t,r])=>`<tr><th>${ne(t)}</th><td>${ne(typeof r=="object"?JSON.stringify(r):r)}</td></tr>`).join("")}</table>
    <p class="muted small">id ${ne(e)}<br>sources: ${n.sources.map(t=>ne(t.sourceId)).join(", ")}<br>degree ${W.degree(e)}</p>${h.core?Ms(e):""}`}var sf={};function tr(e,n){sf[e]=n,F("#status").textContent=Object.entries(sf).map(([t,r])=>`${t}: ${r}`).join("  \xB7  ")}function il(){let e=W.filterNodes(t=>!j.getNodeState(t).isHidden).length;F("#counts").textContent=`${e.toLocaleString()} / ${W.order.toLocaleString()} nodes \xB7 ${W.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);F("#banner").hidden=!n,n&&(F("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var lf;function le(e){let n=F("#toast");n.textContent=e,n.hidden=!1,clearTimeout(lf),lf=setTimeout(()=>n.hidden=!0,3500)}var uf=performance.now(),Xs=0,Ks=0,cf=performance.now(),df=0;function Ff(e){let n=e-uf;if(uf=e,h.metrics.frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,df=e+2e3):e>df&&(h.metrics.degraded=!1),Xs+=n,Ks++,e-cf>500){h.metrics.fps=Math.round(1e3/(Xs/Ks)),Xs=0,Ks=0,cf=e;let t=Object.entries(h.lag).map(([r,a])=>`${r} ${a.status}${a.lagMs>1500?` ${Math.round(a.lagMs/1e3)}s`:""}`).join(", ");F("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}Ux(),Gx(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?Tn():h.map.hlDirty&&Xf()),requestAnimationFrame(Ff)}function Mf(e){h.map.view&&(h.map.view.colors=Mi[e]||Mi.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,wt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),Sn(h.styleConfig,!1),F("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function Hx(){F("#layout-kind").innerHTML=hh.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),F("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,Tt(),Oe({full:!0})},F("#relayout").onclick=()=>Oe({full:!0});for(let e of["incremental","animate"])F("#"+e).checked=!!h.layout[e],F("#"+e).onchange=n=>{h.layout[e]=n.target.checked,Tt()};F("#layout-seed").value=h.layout.seed??1234,F("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,Tt(),Oe({full:!0})},F("#layout-time").value=h.layout.timeProperty||"",F("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,Tt(),h.layout.kind==="timeline"&&Oe({full:!0})},F("#layout-group").value=h.layout.groupBy||"",F("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,Tt(),h.layout.kind==="community"&&Oe({full:!0})},F("#spacing").value=h.layout.spacing,F("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),Tt()},F("#orientation").value=h.layout.orientation,F("#orientation").onchange=e=>{h.layout.orientation=e.target.value,Tt(),Jt(),h.layout.kind==="hierarchy"&&Oe({full:!0})},F("#edge-routing").value=h.layout.routing||"auto",F("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,Tt(),Jt()},F("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],Tt(),le(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Oe({full:!0})},F("#theme").onclick=()=>Mf(h.theme==="dark"?"light":"dark"),F("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?Qs:al)(e.target.value),e.key==="Escape"&&(e.target.value="",er())},F("#search-graph").onclick=()=>Qs(F("#search").value),F("#pin").onclick=()=>{for(let e of h.selected)Xr(e,!0);le(`Pinned ${h.selected.size}`)},F("#unpin").onclick=()=>{for(let e of h.selected)Xr(e,!1)},F("#expand").onclick=()=>h.selected.size&&Ii([...h.selected]),F("#more").onclick=()=>qr&&Ii(qr.ids,qr.cursor),F("#collapse").onclick=()=>h.selected.size&&Cf([...h.selected]),F("#path").onclick=Lf,F("#undo").onclick=hf,F("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),Tf(n.dataset.type))},F("#time").oninput=Js,F("#live").onchange=e=>{h.live=e.target.checked,h.live&&(F("#time").value=1e3,Js()),ot()},F("#style-edit").onclick=()=>{F("#style-dialog").showModal(),F("#style-json").value=JSON.stringify(h.styleConfig,null,2)},F("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(F("#style-json").value)}catch(t){F("#style-warnings").textContent="Not valid JSON: "+t.message;return}Sn(n)},F("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await yf(),F("#style-json").value=JSON.stringify(h.styleConfig,null,2)},F("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-config.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&er(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),_f()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),hf()),e.key==="/"&&(e.preventDefault(),F("#search").focus()))})}function Tt(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function hf(){let e=h.undo.pop();if(!e)return le("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Gf(),Tt(),Jt(),Oe({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,Re()),e.kind==="collapse"&&(h.collapsed=e.collapsed,Re()),e.kind==="hidden"&&(h.manualHidden=e.hidden,Re()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,Re())}function Oi({positions:e=!1}={}){let n=j.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(W.filterNodes((r,a)=>Number.isFinite(a.x)).map(r=>[r,[+W.getNodeAttribute(r,"x").toFixed(3),+W.getNodeAttribute(r,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,r])=>r).map(([r,a])=>[r,{algo:a.request.algo,params:a.request.params,scope:a.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(F("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:kh($i(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function jx(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);wf.push(()=>{clearTimeout(t),n()})})}var Nf=e=>new Promise(n=>setTimeout(n,e));function ol(e,n=!0){j.refresh();let t=e.map(l=>j.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?j.getCamera().reset({duration:400}):j.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let r=1/0,a=-1/0,i=1/0,o=-1/0;for(let l of t)r=Math.min(r,l.x),a=Math.max(a,l.x),i=Math.min(i,l.y),o=Math.max(o,l.y);let s={x:(r+a)/2,y:(i+o)/2,ratio:Math.max(.08,Math.min(1.2,Math.max(a-r,o-i)*1.25)),angle:0};return n?j.getCamera().animate(s,{duration:450}):j.getCamera().setState(s)}async function zf(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,F("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let i=await ve(e.style.url);Sn(i,!1),h.styleUrl=e.style.url}else e.style?.inline?(Sn(e.style.inline,!1),h.styleUrl=null):t&&Sn(h.styleConfig,!1);let r=e.filters||{};h.hiddenTypes=new Set(r.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(r.hiddenLinkTypes||[]),h.where=r.where||[],h.neighborhood=r.neighborhood||null,h.hideIsolated=!!r.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(r.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,F("#pm-size").checked=h.pm.size,F("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&W.forEachNode(Ze));for(let i of[...h.pinned])W.hasNode(i)&&(h.pinned.delete(i),Ze(i));for(let i of e.pinned||[])W.hasNode(i)&&(h.pinned.add(i),Ze(i));e.time&&(F("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),Js()),e.layout&&(h.layout={...fs,...e.layout},Gf()),h.selected=new Set((e.selection||[]).filter(i=>W.hasNode(i))),Re(),gt(),await e0(e.map,{animate:n});let a=e.positions&&Object.keys(e.positions).length?e.positions:null;if(a){for(let[i,o]of Object.entries(a))W.hasNode(i)&&W.mergeNodeAttributes(i,{x:o[0],y:o[1],placed:!0});Et=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let i=jx();Oe({full:!0}),await i,h.layout.animate&&await Nf((h.layout.durationMs||400)+60)}j.refresh(),e.camera?n?await j.getCamera().animate(e.camera,{duration:450}):j.getCamera().setState(e.camera):await ol(e.fit==="selection"&&h.selected.size?[...h.selected]:W.filterNodes(i=>!j.getNodeState(i).isHidden),n),Jt(),Gi(),il(),h.core&&await Vx(e.analysis)}async function Vx(e){let n=h.enc.size||h.enc.color||h.enc.edge;h.enc={size:null,color:null,edge:null};let t=new Map;for(let[r,a]of Object.entries(e||{})){if(!a?.algo)continue;let i=JSON.stringify([a.algo,a.params||{},a.scope||"all"]);t.has(i)||t.set(i,{x:a,chs:[]}),t.get(i).chs.push(r)}for(let{x:r,chs:a}of t.values())await _t(r.algo,{params:r.params||{},scopeKind:r.scope||"all",channels:a});n&&!t.size&&(Jt(),Ur())}function Gf(){F("#layout-kind").value=h.layout.kind,F("#spacing").value=h.layout.spacing,F("#orientation").value=h.layout.orientation,F("#edge-routing").value=h.layout.routing||"auto",F("#incremental").checked=!!h.layout.incremental,F("#animate").checked=!!h.layout.animate,F("#layout-seed").value=h.layout.seed??1234,F("#layout-time").value=h.layout.timeProperty||"",F("#layout-group").value=h.layout.groupBy||""}var Yr={list:[],presentations:[]};async function en(){let e=await ve("/api/explore/views");Yr.list=e.views,Yr.presentations=e.presentations;let n=F("#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(r=>`<option value="${ne(r.id)}" ${r.id===t?"selected":""} title="${ne(r.description||"")}">${ne(r.name)}</option>`).join(""),F("#views-empty").hidden=e.views.length>0,e}async function Zr(e,{animate:n=!0,updateUrl:t=!0}={}){let r=await ve(`/api/explore/views/${encodeURIComponent(e)}`);if(await zf(r.state,{animate:n}),h.currentView=r,t&&!h.presenting){let a=new URL(location.href);a.searchParams.set("view",r.id),history.replaceState(null,"",a)}return F("#view-list").value=r.id,F("#view-current").textContent=r.name,document.body.dataset.view=r.id,r}async function Of(e,{description:n="",positions:t=F("#view-positions").checked,id:r}={}){let a=await ve("/api/explore/views",{id:r,name:e,description:n,state:Oi({positions:t})});return h.currentView=a.view,await en(),F("#view-current").textContent=a.view.name,le(`Saved view "${a.view.name}"`),a.view}async function Bf(e=h.currentView?.id){if(!e)return le("Load or save a view first");let n=await sl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Oi({positions:F("#view-positions").checked})});return h.currentView=n.view,le(`Updated "${n.view.name}"`),n.view}async function Wf(e,n){let t=await sl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await en(),h.currentView?.id===e&&(h.currentView=t.view,F("#view-current").textContent=n),t.view}async function Uf(e){await sl("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,F("#view-current").textContent=""),await en()}var $f=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function sl(e,n,t){let r=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),a=await r.json().catch(()=>({}));if(!r.ok)throw new Error(a.error||r.statusText);return a}function qx(){let e=()=>F("#view-list").value||null;F("#view-list").ondblclick=()=>e()&&Zr(e()).catch(n=>le(n.message)),F("#view-load").onclick=()=>e()?Zr(e()).catch(n=>le(n.message)):le("Pick a view"),F("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await Of(n).catch(t=>le(t.message))},F("#view-update").onclick=()=>Bf().catch(n=>le(n.message)),F("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",Yr.list.find(r=>r.id===n)?.name||"");t&&await Wf(n,t).catch(r=>le(r.message))},F("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${Yr.list.find(t=>t.id===n)?.name}"?`)&&await Uf(n).catch(t=>le(t.message))},F("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return le("Pick a view");let t=$f(n);try{await navigator.clipboard.writeText(t),le("Link copied: "+t)}catch{prompt("Link to this view",t)}},F("#view-export").onclick=async()=>{let n=await ve("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},F("#view-import").onclick=()=>F("#view-import-file").click(),F("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let r=await ve("/api/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await en(),le(`Imported ${r.added.length} new, ${r.updated.length} updated`)}catch(r){le("Import failed: "+r.message)}n.target.value=""}},F("#present").onclick=()=>h.presenting?el():ll(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,r=!0;t==="ArrowRight"||t==="PageDown"||t===" "?tl(1):t==="ArrowLeft"||t==="PageUp"?tl(-1):t==="Home"?Qr(0):t==="End"?Qr((h.present?.viewIds.length||1)-1):t==="Escape"?el():r=!1,r&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function ll(e=pe.get("deck")){let n=await en(),t=e&&n.presentations.find(a=>a.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(a=>a.id)};h.presenting=!0,document.body.classList.add("presenting"),F("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},j.setSetting?.("labelDensity",.35),j.resize?.(),j.refresh();let r=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await Qr(r>=0?r:0):ul(),document.body.dataset.presenting="1"}function el(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,F("#present").textContent="Present",h.present=null,j.setSetting?.("labelDensity",.85),j.resize?.(),j.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var ff=Promise.resolve();function tl(e){if(!h.present)return;let n=h.present.viewIds.length;return Qr(Math.max(0,Math.min(n-1,h.present.i+e)))}function Qr(e){return ff=ff.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await Zr(h.present.viewIds[e],{updateUrl:!1}).catch(n=>le(n.message)),ul(),document.body.dataset.slide=String(e))})}function ul(){let e=h.currentView,n=e?.state?.presenter||{};F("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",F("#present-caption").textContent=n.caption||e?.description||"",F("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",F("#present-legend").innerHTML=Xx()}function Xx(){let e=new Map;W.forEachNode((u,c)=>{j.getNodeState(u).isHidden||e.set(c.type,(e.get(c.type)||0)+1)});let n=h.style.legend(e),t=h.symbols?.legend?.(e)||null,r=(t?.types||n).map(u=>`<div class="pl-item">${u.img?`<img class="pl-sym" src="${u.img}" alt="">`:`<span class="glyph ${u.shape}" style="--c:${u.color}"></span>`}<span>${ne(u.type)}</span><span class="pl-c">${e.get(u.type)??""}</span></div>`).join(""),a=new Map;W.forEachEdge((u,c)=>{j.getEdgeState(u).isHidden||a.set(c.item.type,(a.get(c.item.type)||0)+1)});let o=Kx().filter(u=>a.has(u.type)).map(u=>`<div class="pl-item"><span class="pl-line${u.dash?" dashed":""}" style="--c:${u.color}"></span><span>${ne(u.label)}</span><span class="pl-c">${a.get(u.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(u=>`<div class="pl-item"><img class="pl-sym" src="${u.img}" alt=""><span>${ne(u.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${r?`<h3>${ne(h.styleConfig?.legend?.title||"Types")}</h3>${r}`:""}${o?`<h3>${ne(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${ne(l)}</p>`:""}`}function Kx(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(a=>({type:a.type,label:a.label||a.type,color:h.style.linkStyle({kind:"link",type:a.type,properties:{}}).color,dash:!1}));let t=[],r=new Set;for(let a of e.rules||[]){let i=a.when?.type;if(a.when?.kind!=="link"||typeof i!="string"||r.has(i)||!a.apply?.color)continue;r.add(i);let o=h.style.linkStyle({kind:"link",type:i,properties:{}});t.push({type:i,label:n[i]||i,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>ta.get(e)?.dataUrl||null,legend(e){let n=h.style.symbols;if(!n)return null;let t=h.style.legend(e).map(a=>({...a,img:a.symbol?h.symbols.img(a.symbol):null})),r=(h.styleConfig.symbols?.legend?.modifiers||[]).map(a=>({label:a.label,img:h.symbols.img(Pr({id:"",properties:{}},a.apply||{},n,a.fill||"#7A8599"))})).filter(a=>a.label);return{types:t,modifiers:r}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let r=t.apply?.glyph;typeof r=="string"&&r.includes("/")&&n.add(r.slice(0,r.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function Yx(){qx(),await en().catch(n=>console.warn("views",n));let e=pe.get("view");e&&await Zr(e,{animate:!1}).catch(n=>{le(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&Gr(h.map.mode).run&&Oe({full:!0})}),await eg(),pe.get("present")==="1"&&await ll()}window.__explore={graph:W,store:nr,S:h,get renderer(){return j},core:Ti,applyVisibility:Re,applyHighlight:gt,searchView:al,searchGraph:Qs,expand:Ii,collapse:Cf,toggleType:Tf,setTheme:Mf,runLayout:Oe,applyStyleConfig:Sn,select:Jn,clearSelection:er,neighborhood:rs,findPath:Lf,pin:Xr,captureState:Oi,applyViewState:zf,loadView:Zr,saveView:Of,updateView:Bf,renameView:Wf,deleteView:Uf,refreshViews:en,enterPresenter:ll,exitPresenter:el,stepSlide:tl,goSlide:Qr,viewUrl:$f,views:Yr,fitCamera:ol,get atlas(){return ta}};async function gf(){try{let e=[];W.forEachNode(i=>{e.length<2e4&&e.push(i)});let n=await ve("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let r=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(i=>JSON.stringify(t[i])!==JSON.stringify(n.metrics[i])));r.forEach(Ze),r.size&&j?.refresh();let a=n.stats?.job||{};F("#pm-status").textContent=`Flink ${a.flinkVersion||""} \xB7 ${a.status||"?"} \xB7 ${a.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){F("#pm-status").textContent="processor: "+e.message}}async function Zx(){if((await ve("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,F("#stream-metrics").hidden=!1;for(let n of["size","alerts"])F("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,W.forEachNode(Ze),j?.refresh()};await gf(),setInterval(gf,Number(pe.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var Hf=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function cl(){let e=new Map;W.forEachEdge((n,t,r,a)=>{t.item?.type==="RESOLVES_TO"&&e.set(r,a)}),h.er.recEntity=e,h.er.dirty=!1}function jf(){for(let n of h.er.proj)W.hasEdge(n)&&W.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;W.forEachEdge((n,t,r,a)=>{let i=t.item;if(!i||Hf.has(i.type)||t.projected)return;let o=h.er.recEntity.get(r)||(W.getNodeAttribute(r,"item")?.type==="Entity"?r:null),s=h.er.recEntity.get(a)||(W.getNodeAttribute(a,"item")?.type==="Entity"?a:null);if(!o||!s||o===s||o===r&&s===a)return;let l=`proj:${i.type}:${o}>${s}`,u=e.get(l);u?u.n++:e.set(l,{ea:o,eb:s,type:i.type,n:1})});for(let[n,t]of e){if(!W.hasNode(t.ea)||!W.hasNode(t.eb))continue;let r={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type} \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};W.addEdgeWithKey(n,t.ea,t.eb,{item:r,projected:!0}),h.er.proj.add(n),ea(n)}}function Fi(e){h.er.view=e,h.er.dirty&&cl(),jf(),Re(),j?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);Vf()}var Ys=null;function Qx(e){e.some(n=>n.upserts?.some(t=>Hf.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!Ys&&(Ys=setTimeout(()=>{Ys=null,cl(),h.er.view==="entities"&&jf(),h.er.view!=="all"&&Re(),Vf()},300)))}function Vf(){let e=0,n=0,t=0;W.forEachNode((r,a)=>{a.item?.type==="Entity"&&(e++,a.item.properties?.recordCount>1&&n++)}),W.forEachEdge((r,a)=>{a.item?.type==="POSSIBLY_SAME"&&t++}),F("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var Ci=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function pf(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(r=>Math.abs(r.weight)));return`<table class="er-why">${e.map(r=>`<tr title="${ne(r.level||"")}"><th>${ne(r.property)}</th><td class="er-bar"><span class="${r.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(r.weight)/t*100)}%"></span></td><td class="num">${r.weight>=0?"+":""}${Number(r.weight).toFixed(1)}</td></tr>
    ${n&&(r.a!=null||r.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${ne(r.a??"\u2205")} <span class="muted">vs</span> ${ne(r.b??"\u2205")}<br><span class="muted">${ne(r.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function qf(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(a=>W.hasNode(a)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let r=a=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=a,F("#details").append(t))};try{if(n.length===2){let u=await ve(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return r(`<h3>Why: ${ne(u.decision)}</h3><p class="small">score <b>${Ci(u.score)}</b> \xB7 match \u2265 ${u.threshold} \xB7 possible \u2265 ${u.maybeThreshold}<br>${ne(u.matchKey||"")} \xB7 ${u.sameEntity?"same entity"+(u.viaChain?" (through other records)":""):"different entities"} \xB7 ${ne(u.engine||"")}</p>
        ${pf(u.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(u.prior||0).toFixed(1)} + \u03A3 weights = ${Number(u.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let a=W.getNodeAttribute(n[0],"item");if(a.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let i=await ve(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=i.records.map(u=>`<tr class="er-rec" data-id="${ne(u.id)}"><td>${ne(u.dataSource)}</td><td>${ne(u.recordId)}</td><td>${ne(u.label)}</td><td class="num">${u.matchedWith?Ci(u.score):"\u2013"}</td><td class="small">${ne(u.matchKey||"")}</td></tr>`).join(""),s=i.possible.map(u=>`<li><a href="#" data-goto="${ne(u.entityId)}">${ne(u.label||u.entityId)}</a> ${Ci(u.score)} <span class="muted small">${ne(u.matchKey||"")}</span></li>`).join(""),l="";if(a.type!=="Entity"){let u=await ve(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);u&&u.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${ne(u.b||"\u2013")} at <b>${Ci(u.score)}</b> ${ne(u.matchKey||"")}</p>${pf(u.features)}`)}r(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${ne(i.entity.id)}">${ne(i.entity.label)}</a> \xB7 ${ne(i.entity.entityType)} \xB7 <b>${i.entity.recordCount}</b> record${i.entity.recordCount===1?"":"s"} from ${i.entity.dataSources.map(ne).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${i.history?.length?`<h4>History</h4><ul class="small">${i.history.map(u=>`<li>${ne(u.at.slice(11,19))} ${ne(u.kind)}${u.absorbed?" \u2190 "+u.absorbed.length:""}${u.splitOff?" \u2192 "+u.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let u of t.querySelectorAll("[data-goto]"))u.onclick=c=>{c.preventDefault();let d=u.dataset.goto;W.hasNode(d)&&(Jn(d),Pi(d))};for(let u of t.querySelectorAll(".er-rec"))u.onclick=()=>{let c=u.dataset.id;W.hasNode(c)&&(h.er.view==="entities"&&Fi("all"),Jn(c),Pi(c))}}catch(a){r(`<p class="muted small">entity resolution: ${ne(a.message)}</p>`)}}async function Jx(){let e=await ve("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,F("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>Fi(n.dataset.v);F("#er-possible").onchange=n=>{h.er.possible=n.target.checked,Re(),j?.refresh()},cl(),Fi(h.er.view)}}window.__explore.setErView=Fi;window.__explore.erDetails=qf;var Mi={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function Bi(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let r=ms(n);return h.map.geo.set(e,{v:n.version,it:n,g:r}),r}function Wi(){let e=[];return W.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let r=Bi(n,t.item);r&&e.push({id:n,lat:r.lat,lon:r.lon})}),e}var wt=0;function Tn(){let e=performance.now();if(e-wt<200)return;wt=e,h.map.dirty=!1;let n=[],t=new Map,r=Math.max(.45,Sf(W.order));W.forEachNode((i,o)=>{if(j.getNodeState(i).isHidden)return;let s=Bi(i,o.item);s&&(t.set(i,s),n.push({id:i,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*r)),sym:o.symbol?o.symId:null,label:o.label||i}))});let a=[];h.map.links&&W.forEachEdge((i,o,s,l)=>{if(a.length>=3e4||j.getEdgeState(i).isHidden)return;let u=t.get(s),c=t.get(l);u&&c&&s!==l&&a.push({id:i,a:u,b:c,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,a),Xf(),dl()}function Xf(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],r=W.hasNode(t)&&Bi(t,W.getNodeAttribute(t,"item")),a=h.map.view.map;r&&a&&!a.getBounds().contains([r.lon,r.lat])&&a.easeTo({center:[r.lon,r.lat],duration:600})}}function dl(){let e=h.map.view?.stats();e&&(F("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,ot())}async function hl(){return h.map.view?h.map.view:h.map.loading||=(async()=>{h.map.config||=await ve("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:F("#map"),config:h.map.config,basemap:pe.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:Mi[h.theme]||Mi.dark,symbolUrl:r=>{let a=ta.cache.get(r);return a?.ready?a.dataUrl:null},onSelect:(r,a)=>r?Jn(r,a):er(),onCellSelect:(r,a,i)=>{a||h.selected.clear();for(let o of r)W.hasNode(o)&&h.selected.add(o);h.pathIds=null,gt(),F("#map-cell").textContent=`${i.kind.toUpperCase()} ${i.cell}: ${i.count} node${i.count===1?"":"s"} selected`},onNotice:r=>{h.map.projection="flat",fl();let a=F("#layers-notice");a&&(F("#layers-notice-text").textContent=r,a.hidden=!1,ft())},onOsint:r=>a0(r)});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,F("#map-basemap").value=pe.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,wt=0,Tn(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(Wi()),document.body.dataset.mapReady="1",Qf(),t})().catch(e=>{throw h.map.loading=null,le("Map failed to load: "+e.message),e})}async function e0(e,{animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],r=Ts({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let a=F("#map-basemap")?.value;Kf(r),h.map.camera=e.camera||null,_n(r.grid.kind,r.grid.resolution),e.mode&&e.mode!=="graph"?(await Jr(e.mode),r.basemap&&r.basemap!==a&&(await h.map.view.setBasemap(r.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),wt=0,Tn(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(Wi(),n),n&&await Nf(500),h.map.heat&&await Ni()):await Jr("graph"),ot()}async function Jr(e,{fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Oe({full:!0}),h.scale&&at();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(F("#map").hidden=e==="graph",F("#map-section").hidden=e==="graph",j?.resize?.(),j?.refresh(),e!=="graph"){let t=await hl();t.resize(),h.map.dirty=!0,wt=0,Tn(),n&&t.fitTo(Wi())}}function _n(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),F("#map-res").min=t[0],F("#map-res").max=t[1]),F("#map-grid").value=e,F("#map-res").value=h.map.grid.resolution,F("#map-res").disabled=e==="none",F("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",F("#map-cell").textContent="",h.map.view?.setGrid(h.map.grid),h.map.heat&&Ni(),dl()}async function Ni(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await ve(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){F("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),F("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){F("#map-heat-status").textContent="heat: "+e.message}}function t0(){for(let n of document.querySelectorAll("#view-mode button"))n.onclick=()=>Jr(n.dataset.m,{fit:!h.map.view}).catch(()=>{});F("#map-grid").onchange=n=>{_n(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),ft()},F("#map-res").oninput=n=>{_n(h.map.grid.kind,Number(n.target.value)),ft()},F("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),ft(),ot()},F("#map-cluster").checked=!!h.map.cluster,F("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),ft(),ot()},F("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,wt=0,ft(),ot()},F("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>W.hasNode(n)&&Bi(n,W.getNodeAttribute(n,"item"))).filter(Boolean):Wi(),!0),F("#map-basemap").onchange=async n=>{await hl(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,wt=0,Tn(),dl(),ft()},F("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&_n("h3",h.map.config?.streamGeoResolution??4),Ni(),ft(),ot()};let e=F("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,ft(),ot()}),setInterval(()=>{h.map.heat&&Ni()},Number(pe.get("heatEvery"))||2e3)}function Ui(){let e={};for(let n of Yt)n.origin==="external"&&n.kind==="toggle"&&(e[n.id]=!!document.getElementById(n.control)?.checked);return e}function $i(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:F("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:Ui(),osintStatus:h.map.osintStatus}}function n0(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function Kf(e){if(h.map.links=e.links!==!1,F("#map-links").checked=h.map.links,h.map.points=e.points!==!1,F("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,F("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,F("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,F("#map-ports")&&(F("#map-ports").checked=h.map.ports),e.osint)for(let[n,t]of Object.entries(e.osint)){let r=bs.get(n),a=r&&document.getElementById(r.control);a&&(a.checked=!!t)}e.basemap&&F("#map-basemap")&&(F("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",fl(),Zf()}function fl(){let e=h.map.projection==="globe",n=F("#proj-flat"),t=F("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function ft(){if(h.presenting||!location?.href)return;let e=Rh(location.href,$i());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function ot(){let e=h.map.view?.stats(),n=$i(),t=n0();for(let r of Yt){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${r.id}"]`);if(a&&a.dataset.available!=="0"){let c=_h(r);a.dataset.search=c.search,a.title=c.title}let i=document.querySelector(`[data-fresh="${r.id}"]`),o=document.querySelector(`[data-count="${r.id}"]`),s=r.origin==="external"?h.map.osintStatus?.[r.id]:null,l=xs(r,n),u=Eh(r,{live:n.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:r.refreshMs,stale:!!s?.stale,error:s?.error||null});if(i&&(i.textContent=u||"",i.hidden=!u),a&&s){let c=[];s.upstream&&c.push(`Upstream: ${s.upstream}`),s.fetchedAt&&c.push(`Last fetch: ${s.fetchedAt}`),s.error&&c.push(`Last error: ${s.error}`),c.length&&(a.title=`${a.title.replace(/\.$/,"")}. ${c.join(". ")}.`)}if(o){let c=r.origin==="external"?Ss({entry:r,on:l,count:s?.count,truncated:!!s?.truncated}):Ss({entry:r,on:l,count:wh(r,e)});o.textContent=c||"",o.hidden=!c}}for(let r of["streamgraph","public-osint","reference"]){let a=document.querySelector(`[data-oncount="${r}"]`);a&&(a.textContent=`${Th(r,n,t)} on`)}}function Yf(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let r=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!r||r.hidden||r.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let r=[...t.querySelectorAll(".layer-row")].filter(a=>a.dataset.available!=="0");t.hidden=n?!r.some(a=>!a.hidden):!1}}function r0(){ot();let e=F("#layers-search");e&&(e.oninput=()=>Yf(e.value));for(let a of document.querySelectorAll("#layers-panel .layer-group-h"))a.onclick=()=>{let i=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",i?"false":"true");let o=document.getElementById(a.getAttribute("aria-controls"));o&&(o.hidden=i)};let n=F("#proj-flat"),t=F("#proj-globe");n&&(n.onclick=()=>vf("flat")),t&&(t.onclick=()=>vf("globe"));let r=F("#layers-notice-dismiss");if(r&&(r.onclick=()=>{F("#layers-notice").hidden=!0}),t){let a=Dh({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=a.disabled,a.disabled&&(t.title=a.title)}for(let a of Yt){if(a.origin!=="external"||a.kind!=="toggle")continue;let i=document.getElementById(a.control);i&&(i.onchange=()=>{ft(),Zf()})}}var mf=0;async function Zf(){let e=++mf,n=F("#osint-disabled");if(h.map.externalEnabled===!1){n&&(n.hidden=!1);return}let t=Ui();for(let r of Yt)if(!(r.origin!=="external"||r.kind!=="toggle")){if(!t[r.id]){h.map.view?.setOsint(r.id,[]);continue}try{let i=await(await fetch(`/api/explore/osint/${r.id}`)).json();if(e!==mf)return;if(i.freshness==="disabled"||i.error==="disabled"){h.map.externalEnabled=!1,n&&(n.hidden=!1,n.textContent=i.message||ph);return}h.map.osintStatus[r.id]=i,h.map.view&&h.map.view.setOsint(r.id,vi(i.items||[],h.timeCut))}catch(a){h.map.osintStatus[r.id]={freshness:"error",error:a.message,count:0,items:[],stale:!1}}}Jf(),ot()}function Qf(){let e=Ui();for(let n of Yt){if(n.origin!=="external"||!e[n.id])continue;let t=h.map.osintStatus?.[n.id];t&&h.map.view&&h.map.view.setOsint(n.id,vi(t.items||[],h.timeCut))}Jf()}function Jf(){let e=F("#osint-list");if(!e)return;let n=yh(h.map.osintStatus,{toggled:Ui(),timeCut:h.timeCut});if(e.replaceChildren(),!n.sections.length){e.hidden=!0;return}e.hidden=!1;for(let t of n.sections){let r=document.createElement("p");r.textContent=t.label,e.append(r);let a=document.createElement("ul"),i=t.items.slice(0,200);for(let o of i){let s=document.createElement("li");if(s.textContent=o.title,o.link){let l=document.createElement("a");l.href=o.link,l.target="_blank",l.rel="noreferrer noopener",l.textContent=o.link,s.append(document.createTextNode(" ")),s.append(l)}a.append(s)}if(t.items.length>i.length){let o=document.createElement("li");o.textContent=`Showing ${i.length} of ${t.items.length}`,a.append(o)}e.append(a)}}function a0(e){let n=vh(e,h.selected).card,t=F("#osint-card");if(!t)return;t.hidden=!1,t.replaceChildren();let r=document.createElement("strong");r.textContent=n.title;let a=document.createElement("p");a.textContent=[n.provider,n.time,n.license,n.attribution].filter(Boolean).join(" \xB7 ");let i=document.createElement("p");if(i.className="osint-untrusted",i.textContent=n.label,t.append(r,a,i),n.link){let o=document.createElement("a");o.href=n.link,o.target="_blank",o.rel="noreferrer noopener",o.textContent=n.link,t.append(o)}}async function vf(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",fl(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),ft())}async function eg(){if(!h.map.urlPending)return;h.map.urlPending=!1;let e=_s(pe);if(!e.hasLayers&&e.proj==null)return;let n=[],t=Ts({saved:$i(),url:e,webgl:h.map.webgl!==!1,warnings:n});pe.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(pe.get("res")))&&(t.grid.resolution=Number(pe.get("res"))),h.map.layerWarnings=n;let r=F("#map-basemap")?.value;Kf(t),_n(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==r&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,wt=0,Tn()),ot()}async function i0(){if(h.map.webgl=Ch(),t0(),r0(),Lh().catch(()=>{}),h.map.config=await ve("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(F("#map-heat-row").hidden=!1,F("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=F("#map-ports-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=_s(pe);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=pe.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,resolution:Number(pe.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}_n(h.map.grid.kind,h.map.grid.resolution),pe.get("view")||await eg(),h.map.mode!=="graph"?await Jr(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",ot(),Yf(F("#layers-search")?.value||"")}window.__explore.setMapMode=Jr;window.__explore.setGrid=_n;window.__explore.ensureMap=hl;window.__explore.mapSync=()=>{wt=0,Tn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){await yf(),F("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",nl(),Hx();let n=await ve("/api/explore/core/config").catch(()=>null);Rs({config:n,S:h,graph:W,store:nr,api:ve,toast:le,setStatus:tr,addItems:Kr,applyVisibility:Re,applyHighlight:gt,restyleNode:Ze,restyleEdge:ea,restyleAll:Jt,select:Jn,clearSelection:er,selectAllVisible:_f,pin:Xr,fitCamera:ol,focusNode:Pi,runLayout:Oe,captureState:Oi,refreshViews:()=>en(),renderer:()=>j,label:r=>Or(W.getNodeAttribute(r,"item"))}),Yh({config:n,S:h,graph:W,api:ve,toast:le,setStatus:tr,applyVisibility:Re,addItems:Kr,animateTo:kf,renderer:()=>j,core:Ti}),window.__explore.scale=wi;let t=pe.get("scope")||n?.scope||"auto";if(h.core.scope=t==="focus"||t==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await Bx(),h.core.scope==="focus"){let r=pe.get("seeds")?.split(",").filter(Boolean)||[];r.length?await Ye(r,{hops:Number(pe.get("hops")||1),maxNodes:Number(pe.get("max")||F("#expand-limit").value||500),quiet:!0}):le(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Br()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||W.order>h.scale.autoAbove))&&await jr(),Zn(),h.scale.bundle.on&&Ri(!0),Zx().catch(r=>console.warn("processor overlay",r)),await Jx().catch(r=>console.warn("entity resolution",r)),requestAnimationFrame(Ff),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",await i0().catch(r=>console.warn("map",r)),document.body.dataset.mapInit="1",await Yx(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),le("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
