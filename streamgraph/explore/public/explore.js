var kg=Object.create;var Yr=Object.defineProperty;var Eg=Object.getOwnPropertyDescriptor;var wg=Object.getOwnPropertyNames;var Ag=Object.getPrototypeOf,Cg=Object.prototype.hasOwnProperty;var Me=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}},Rg=(e,n)=>{for(var t in n)Yr(e,t,{get:n[t],enumerable:!0})},Dg=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of wg(n))!Cg.call(e,i)&&i!==t&&Yr(e,i,{get:()=>n[i],enumerable:!(a=Eg(n,i))||a.enumerable});return e};var $e=(e,n,t)=>(t=e!=null?kg(Ag(e)):{},Dg(n||!e||!e.__esModule?Yr(t,"default",{value:e,enumerable:!0}):t,e));var Gt=Me((Ix,Zr)=>{"use strict";var wn=typeof Reflect=="object"?Reflect:null,Cl=wn&&typeof wn.apply=="function"?wn.apply:function(n,t,a){return Function.prototype.apply.call(n,t,a)},li;wn&&typeof wn.ownKeys=="function"?li=wn.ownKeys:Object.getOwnPropertySymbols?li=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:li=function(n){return Object.getOwnPropertyNames(n)};function Lg(e){console&&console.warn&&console.warn(e)}var Dl=Number.isNaN||function(n){return n!==n};function pe(){pe.init.call(this)}Zr.exports=pe;Zr.exports.once=Ng;pe.EventEmitter=pe;pe.prototype._events=void 0;pe.prototype._eventsCount=0;pe.prototype._maxListeners=void 0;var Rl=10;function ci(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(pe,"defaultMaxListeners",{enumerable:!0,get:function(){return Rl},set:function(e){if(typeof e!="number"||e<0||Dl(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Rl=e}});pe.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};pe.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||Dl(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function Ll(e){return e._maxListeners===void 0?pe.defaultMaxListeners:e._maxListeners}pe.prototype.getMaxListeners=function(){return Ll(this)};pe.prototype.emit=function(n){for(var t=[],a=1;a<arguments.length;a++)t.push(arguments[a]);var i=n==="error",r=this._events;if(r!==void 0)i=i&&r.error===void 0;else if(!i)return!1;if(i){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=r[n];if(l===void 0)return!1;if(typeof l=="function")Cl(l,this,t);else for(var c=l.length,u=Fl(l,c),a=0;a<c;++a)Cl(u[a],this,t);return!0};function Pl(e,n,t,a){var i,r,o;if(ci(t),r=e._events,r===void 0?(r=e._events=Object.create(null),e._eventsCount=0):(r.newListener!==void 0&&(e.emit("newListener",n,t.listener?t.listener:t),r=e._events),o=r[n]),o===void 0)o=r[n]=t,++e._eventsCount;else if(typeof o=="function"?o=r[n]=a?[t,o]:[o,t]:a?o.unshift(t):o.push(t),i=Ll(e),i>0&&o.length>i&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=n,s.count=o.length,Lg(s)}return e}pe.prototype.addListener=function(n,t){return Pl(this,n,t,!1)};pe.prototype.on=pe.prototype.addListener;pe.prototype.prependListener=function(n,t){return Pl(this,n,t,!0)};function Pg(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Il(e,n,t){var a={fired:!1,wrapFn:void 0,target:e,type:n,listener:t},i=Pg.bind(a);return i.listener=t,a.wrapFn=i,i}pe.prototype.once=function(n,t){return ci(t),this.on(n,Il(this,n,t)),this};pe.prototype.prependOnceListener=function(n,t){return ci(t),this.prependListener(n,Il(this,n,t)),this};pe.prototype.removeListener=function(n,t){var a,i,r,o,s;if(ci(t),i=this._events,i===void 0)return this;if(a=i[n],a===void 0)return this;if(a===t||a.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete i[n],i.removeListener&&this.emit("removeListener",n,a.listener||t));else if(typeof a!="function"){for(r=-1,o=a.length-1;o>=0;o--)if(a[o]===t||a[o].listener===t){s=a[o].listener,r=o;break}if(r<0)return this;r===0?a.shift():Ig(a,r),a.length===1&&(i[n]=a[0]),i.removeListener!==void 0&&this.emit("removeListener",n,s||t)}return this};pe.prototype.off=pe.prototype.removeListener;pe.prototype.removeAllListeners=function(n){var t,a,i;if(a=this._events,a===void 0)return this;if(a.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):a[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete a[n]),this;if(arguments.length===0){var r=Object.keys(a),o;for(i=0;i<r.length;++i)o=r[i],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=a[n],typeof t=="function")this.removeListener(n,t);else if(t!==void 0)for(i=t.length-1;i>=0;i--)this.removeListener(n,t[i]);return this};function Ml(e,n,t){var a=e._events;if(a===void 0)return[];var i=a[n];return i===void 0?[]:typeof i=="function"?t?[i.listener||i]:[i]:t?Mg(i):Fl(i,i.length)}pe.prototype.listeners=function(n){return Ml(this,n,!0)};pe.prototype.rawListeners=function(n){return Ml(this,n,!1)};pe.listenerCount=function(e,n){return typeof e.listenerCount=="function"?e.listenerCount(n):Nl.call(e,n)};pe.prototype.listenerCount=Nl;function Nl(e){var n=this._events;if(n!==void 0){var t=n[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}pe.prototype.eventNames=function(){return this._eventsCount>0?li(this._events):[]};function Fl(e,n){for(var t=new Array(n),a=0;a<n;++a)t[a]=e[a];return t}function Ig(e,n){for(;n+1<e.length;n++)e[n]=e[n+1];e.pop()}function Mg(e){for(var n=new Array(e.length),t=0;t<n.length;++t)n[t]=e[t].listener||e[t];return n}function Ng(e,n){return new Promise(function(t,a){function i(o){e.removeListener(n,r),a(o)}function r(){typeof e.removeListener=="function"&&e.removeListener("error",i),t([].slice.call(arguments))}zl(e,n,r,{once:!0}),n!=="error"&&Fg(e,i,{once:!0})})}function Fg(e,n,t){typeof e.on=="function"&&zl(e,"error",n,t)}function zl(e,n,t,a){if(typeof e.on=="function")a.once?e.once(n,t):e.on(n,t);else if(typeof e.addEventListener=="function")e.addEventListener(n,function i(r){a.once&&e.removeEventListener(n,i),t(r)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var cn=Me((qx,Tc)=>{Tc.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var us=Me(vr=>{function Ib(e){return typeof e!="number"||isNaN(e)?1:e}function Mb(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getNodeAttributes(s))},t.fromEntry=function(o,s){return i(s)}):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){return a(e(s,o.getNodeAttributes(s)))},t.fromEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r),t}function Ud(e,n){var t={},a=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(a=n);var i=function(o){return a(o[e])},r=function(){return a(void 0)};return typeof e=="string"?(t.fromAttributes=i,t.fromGraph=function(o,s){return i(o.getEdgeAttributes(s))},t.fromEntry=function(o,s){return i(s)},t.fromPartialEntry=t.fromEntry,t.fromMinimalEntry=t.fromEntry):typeof e=="function"?(t.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},t.fromGraph=function(o,s){var l=o.extremities(s);return a(e(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},t.fromEntry=function(o,s,l,c,u,d,f){return a(e(o,s,l,c,u,d,f))},t.fromPartialEntry=function(o,s,l,c){return a(e(o,s,l,c))},t.fromMinimalEntry=function(o,s){return a(e(o,s))}):(t.fromAttributes=r,t.fromGraph=r,t.fromEntry=r,t.fromMinimalEntry=r),t}vr.createNodeValueGetter=Mb;vr.createEdgeValueGetter=Ud;vr.createEdgeWeightGetter=function(e){return Ud(e,Ib)}});var qd=Me((cS,Vd)=>{var Ae=0,Se=1,ce=2,ue=3,Nt=4,Ft=5,fe=6,$d=7,yr=8,Hd=9,Nb=0,Fb=1,zb=2,Pe=0,it=1,Oe=2,bn=3,qt=4,_e=5,Ue=6,xt=7,St=8,jd=3,ft=10,Gb=3,ze=9,ds=10;Vd.exports=function(n,t,a){var i,r,o,s,l,c,u,d,f,g,p=t.length,y=a.length,v=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,x,b,_,S,k,w,E,T=[];for(o=0;o<p;o+=ft)t[o+Nt]=t[o+ce],t[o+Ft]=t[o+ue],t[o+ce]=0,t[o+ue]=0;if(n.outboundAttractionDistribution){for(x=0,o=0;o<p;o+=ft)x+=t[o+fe];x/=p/ft}if(n.barnesHutOptimize){var R=1/0,I=-1/0,C=1/0,L=-1/0,A,M,G;for(o=0;o<p;o+=ft)R=Math.min(R,t[o+Ae]),I=Math.max(I,t[o+Ae]),C=Math.min(C,t[o+Se]),L=Math.max(L,t[o+Se]);var z=I-R,N=L-C;for(z>N?(C-=(z-N)/2,L=C+z):(R-=(N-z)/2,I=R+N),T[0+Pe]=-1,T[0+it]=(R+I)/2,T[0+Oe]=(C+L)/2,T[0+bn]=Math.max(I-R,L-C),T[0+qt]=-1,T[0+_e]=-1,T[0+Ue]=0,T[0+xt]=0,T[0+St]=0,i=1,o=0;o<p;o+=ft)for(r=0,G=jd;;)if(T[r+_e]>=0){t[o+Ae]<T[r+it]?t[o+Se]<T[r+Oe]?A=T[r+_e]:A=T[r+_e]+ze:t[o+Se]<T[r+Oe]?A=T[r+_e]+ze*2:A=T[r+_e]+ze*3,T[r+xt]=(T[r+xt]*T[r+Ue]+t[o+Ae]*t[o+fe])/(T[r+Ue]+t[o+fe]),T[r+St]=(T[r+St]*T[r+Ue]+t[o+Se]*t[o+fe])/(T[r+Ue]+t[o+fe]),T[r+Ue]+=t[o+fe],r=A;continue}else if(T[r+Pe]<0){T[r+Pe]=o;break}else{if(T[r+_e]=i*ze,d=T[r+bn]/2,f=T[r+_e],T[f+Pe]=-1,T[f+it]=T[r+it]-d,T[f+Oe]=T[r+Oe]-d,T[f+bn]=d,T[f+qt]=f+ze,T[f+_e]=-1,T[f+Ue]=0,T[f+xt]=0,T[f+St]=0,f+=ze,T[f+Pe]=-1,T[f+it]=T[r+it]-d,T[f+Oe]=T[r+Oe]+d,T[f+bn]=d,T[f+qt]=f+ze,T[f+_e]=-1,T[f+Ue]=0,T[f+xt]=0,T[f+St]=0,f+=ze,T[f+Pe]=-1,T[f+it]=T[r+it]+d,T[f+Oe]=T[r+Oe]-d,T[f+bn]=d,T[f+qt]=f+ze,T[f+_e]=-1,T[f+Ue]=0,T[f+xt]=0,T[f+St]=0,f+=ze,T[f+Pe]=-1,T[f+it]=T[r+it]+d,T[f+Oe]=T[r+Oe]+d,T[f+bn]=d,T[f+qt]=T[r+qt],T[f+_e]=-1,T[f+Ue]=0,T[f+xt]=0,T[f+St]=0,i+=4,t[T[r+Pe]+Ae]<T[r+it]?t[T[r+Pe]+Se]<T[r+Oe]?A=T[r+_e]:A=T[r+_e]+ze:t[T[r+Pe]+Se]<T[r+Oe]?A=T[r+_e]+ze*2:A=T[r+_e]+ze*3,T[r+Ue]=t[T[r+Pe]+fe],T[r+xt]=t[T[r+Pe]+Ae],T[r+St]=t[T[r+Pe]+Se],T[A+Pe]=T[r+Pe],T[r+Pe]=-1,t[o+Ae]<T[r+it]?t[o+Se]<T[r+Oe]?M=T[r+_e]:M=T[r+_e]+ze:t[o+Se]<T[r+Oe]?M=T[r+_e]+ze*2:M=T[r+_e]+ze*3,A===M)if(G--){r=A;continue}else{G=jd;break}T[M+Pe]=o;break}}if(n.barnesHutOptimize)for(b=n.scalingRatio,o=0;o<p;o+=ft)for(r=0;;)if(T[r+_e]>=0)if(w=Math.pow(t[o+Ae]-T[r+xt],2)+Math.pow(t[o+Se]-T[r+St],2),g=T[r+bn],4*g*g/w<m){if(_=t[o+Ae]-T[r+xt],S=t[o+Se]-T[r+St],v===!0?w>0?(E=b*t[o+fe]*T[r+Ue]/w,t[o+ce]+=_*E,t[o+ue]+=S*E):w<0&&(E=-b*t[o+fe]*T[r+Ue]/Math.sqrt(w),t[o+ce]+=_*E,t[o+ue]+=S*E):w>0&&(E=b*t[o+fe]*T[r+Ue]/w,t[o+ce]+=_*E,t[o+ue]+=S*E),r=T[r+qt],r<0)break;continue}else{r=T[r+_e];continue}else{if(c=T[r+Pe],c>=0&&c!==o&&(_=t[o+Ae]-t[c+Ae],S=t[o+Se]-t[c+Se],w=_*_+S*S,v===!0?w>0?(E=b*t[o+fe]*t[c+fe]/w,t[o+ce]+=_*E,t[o+ue]+=S*E):w<0&&(E=-b*t[o+fe]*t[c+fe]/Math.sqrt(w),t[o+ce]+=_*E,t[o+ue]+=S*E):w>0&&(E=b*t[o+fe]*t[c+fe]/w,t[o+ce]+=_*E,t[o+ue]+=S*E)),r=T[r+qt],r<0)break;continue}else for(b=n.scalingRatio,s=0;s<p;s+=ft)for(l=0;l<s;l+=ft)_=t[s+Ae]-t[l+Ae],S=t[s+Se]-t[l+Se],v===!0?(w=Math.sqrt(_*_+S*S)-t[s+yr]-t[l+yr],w>0?(E=b*t[s+fe]*t[l+fe]/w/w,t[s+ce]+=_*E,t[s+ue]+=S*E,t[l+ce]-=_*E,t[l+ue]-=S*E):w<0&&(E=100*b*t[s+fe]*t[l+fe],t[s+ce]+=_*E,t[s+ue]+=S*E,t[l+ce]-=_*E,t[l+ue]-=S*E)):(w=Math.sqrt(_*_+S*S),w>0&&(E=b*t[s+fe]*t[l+fe]/w/w,t[s+ce]+=_*E,t[s+ue]+=S*E,t[l+ce]-=_*E,t[l+ue]-=S*E));for(f=n.gravity/n.scalingRatio,b=n.scalingRatio,o=0;o<p;o+=ft)E=0,_=t[o+Ae],S=t[o+Se],w=Math.sqrt(Math.pow(_,2)+Math.pow(S,2)),n.strongGravityMode?w>0&&(E=b*t[o+fe]*f):w>0&&(E=b*t[o+fe]*f/w),t[o+ce]-=_*E,t[o+ue]-=S*E;for(b=1*(n.outboundAttractionDistribution?x:1),u=0;u<y;u+=Gb)s=a[u+Nb],l=a[u+Fb],d=a[u+zb],k=Math.pow(d,n.edgeWeightInfluence),_=t[s+Ae]-t[l+Ae],S=t[s+Se]-t[l+Se],v===!0?(w=Math.sqrt(_*_+S*S)-t[s+yr]-t[l+yr],n.linLogMode?n.outboundAttractionDistribution?w>0&&(E=-b*k*Math.log(1+w)/w/t[s+fe]):w>0&&(E=-b*k*Math.log(1+w)/w):n.outboundAttractionDistribution?w>0&&(E=-b*k/t[s+fe]):w>0&&(E=-b*k)):(w=Math.sqrt(Math.pow(_,2)+Math.pow(S,2)),n.linLogMode?n.outboundAttractionDistribution?w>0&&(E=-b*k*Math.log(1+w)/w/t[s+fe]):w>0&&(E=-b*k*Math.log(1+w)/w):n.outboundAttractionDistribution?(w=1,E=-b*k/t[s+fe]):(w=1,E=-b*k)),w>0&&(t[s+ce]+=_*E,t[s+ue]+=S*E,t[l+ce]-=_*E,t[l+ue]-=S*E);var F,W,K,V,te,J;if(v===!0)for(o=0;o<p;o+=ft)t[o+Hd]!==1&&(F=Math.sqrt(Math.pow(t[o+ce],2)+Math.pow(t[o+ue],2)),F>ds&&(t[o+ce]=t[o+ce]*ds/F,t[o+ue]=t[o+ue]*ds/F),W=t[o+fe]*Math.sqrt((t[o+Nt]-t[o+ce])*(t[o+Nt]-t[o+ce])+(t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])),K=Math.sqrt((t[o+Nt]+t[o+ce])*(t[o+Nt]+t[o+ce])+(t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue]))/2,V=.1*Math.log(1+K)/(1+Math.sqrt(W)),te=t[o+Ae]+t[o+ce]*(V/n.slowDown),t[o+Ae]=te,J=t[o+Se]+t[o+ue]*(V/n.slowDown),t[o+Se]=J);else for(o=0;o<p;o+=ft)t[o+Hd]!==1&&(W=t[o+fe]*Math.sqrt((t[o+Nt]-t[o+ce])*(t[o+Nt]-t[o+ce])+(t[o+Ft]-t[o+ue])*(t[o+Ft]-t[o+ue])),K=Math.sqrt((t[o+Nt]+t[o+ce])*(t[o+Nt]+t[o+ce])+(t[o+Ft]+t[o+ue])*(t[o+Ft]+t[o+ue]))/2,V=t[o+$d]*Math.log(1+K)/(1+Math.sqrt(W)),t[o+$d]=Math.min(1,Math.sqrt(V*(Math.pow(t[o+ce],2)+Math.pow(t[o+ue],2))/(1+Math.sqrt(W)))),te=t[o+Ae]+t[o+ce]*(V/n.slowDown),t[o+Ae]=te,J=t[o+Se]+t[o+ue]*(V/n.slowDown),t[o+Se]=J);return{}}});var Xd=Me(Kt=>{var Ga=10,Kd=3;Kt.assign=function(e){e=e||{};var n=Array.prototype.slice.call(arguments).slice(1),t,a,i;for(t=0,i=n.length;t<i;t++)if(n[t])for(a in n[t])e[a]=n[t][a];return e};Kt.validateSettings=function(e){return"linLogMode"in e&&typeof e.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in e&&typeof e.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in e&&typeof e.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in e&&typeof e.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in e&&!(typeof e.scalingRatio=="number"&&e.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in e&&typeof e.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in e&&!(typeof e.gravity=="number"&&e.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in e&&!(typeof e.slowDown=="number"||e.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in e&&typeof e.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in e&&!(typeof e.barnesHutTheta=="number"&&e.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};Kt.graphToByteArrays=function(e,n){var t=e.order,a=e.size,i={},r,o=new Float32Array(t*Ga),s=new Float32Array(a*Kd);return r=0,e.forEachNode(function(l,c){i[l]=r,o[r]=c.x,o[r+1]=c.y,o[r+2]=0,o[r+3]=0,o[r+4]=0,o[r+5]=0,o[r+6]=1,o[r+7]=1,o[r+8]=c.size||1,o[r+9]=c.fixed?1:0,r+=Ga}),r=0,e.forEachEdge(function(l,c,u,d,f,g,p){var y=i[u],v=i[d],m=n(l,c,u,d,f,g,p);o[y+6]+=m,o[v+6]+=m,s[r]=y,s[r+1]=v,s[r+2]=m,r+=Kd}),{nodes:o,edges:s}};Kt.assignLayoutChanges=function(e,n,t){var a=0;e.updateEachNodeAttributes(function(i,r){return r.x=n[a],r.y=n[a+1],a+=Ga,t?t(i,r):r})};Kt.readGraphPositions=function(e,n){var t=0;e.forEachNode(function(a,i){n[t]=i.x,n[t+1]=i.y,t+=Ga})};Kt.collectLayoutChanges=function(e,n,t){for(var a=e.nodes(),i={},r=0,o=0,s=n.length;r<s;r+=Ga){if(t){var l=Object.assign({},e.getNodeAttributes(a[o]));l.x=n[r],l.y=n[r+1],l=t(a[o],l),i[a[o]]={x:l.x,y:l.y}}else i[a[o]]={x:n[r],y:n[r+1]};o++}return i};Kt.createWorker=function(n){var t=window.URL||window.webkitURL,a=n.toString(),i=t.createObjectURL(new Blob(["("+a+").call(this);"],{type:"text/javascript"})),r=new Worker(i);return t.revokeObjectURL(i),r}});var Zd=Me((dS,Yd)=>{Yd.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var fs=Me((hS,Qd)=>{var Ob=cn(),Bb=us().createEdgeWeightGetter,Wb=qd(),Oa=Xd(),Ub=Zd();function Jd(e,n,t){if(!Ob(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof t=="number"&&(t={iterations:t});var a=t.iterations;if(typeof a!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(a<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var i=Bb("getEdgeWeight"in t?t.getEdgeWeight:"weight").fromEntry,r=typeof t.outputReducer=="function"?t.outputReducer:null,o=Oa.assign({},Ub,t.settings),s=Oa.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Oa.graphToByteArrays(n,i),c;for(c=0;c<a;c++)Wb(o,l.nodes,l.edges);if(e){Oa.assignLayoutChanges(n,l.nodes,r);return}return Oa.collectLayoutChanges(n,l.nodes)}function $b(e){var n=typeof e=="number"?e:e.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var hs=Jd.bind(null,!1);hs.assign=Jd.bind(null,!0);hs.inferSettings=$b;Qd.exports=hs});var gs=Me((fS,th)=>{function Hb(e){return!e||typeof e!="object"||typeof e=="function"||Array.isArray(e)||e instanceof Set||e instanceof Map||e instanceof RegExp||e instanceof Date}function eh(e,n){e=e||{};var t={};for(var a in n){var i=e[a],r=n[a];if(!Hb(r)){t[a]=eh(i,r);continue}i===void 0?t[a]=r:t[a]=i}return t}th.exports=eh});var ah=Me((gS,nh)=>{var jb=cn();nh.exports=function(n){if(!jb(n))throw new Error("graphology-utils/infer-type: expecting a valid graphology instance.");var t=n.type;return t!=="mixed"?t:n.directedSize===0&&n.undirectedSize===0||n.directedSize>0&&n.undirectedSize>0?"mixed":n.directedSize>0?"directed":"undirected"}});var ps=Me((pS,ih)=>{function Tt(e){if(typeof e!="function")throw new Error("obliterator/iterator: expecting a function!");this.next=e}typeof Symbol<"u"&&(Tt.prototype[Symbol.iterator]=function(){return this});Tt.of=function(){var e=arguments,n=e.length,t=0;return new Tt(function(){return t>=n?{done:!0}:{done:!1,value:e[t++]}})};Tt.empty=function(){var e=new Tt(function(){return{done:!0}});return e};Tt.fromSequence=function(e){var n=0,t=e.length;return new Tt(function(){return n>=t?{done:!0}:{done:!1,value:e[n++]}})};Tt.is=function(e){return e instanceof Tt?!0:typeof e=="object"&&e!==null&&typeof e.next=="function"};ih.exports=Tt});var br=Me(_t=>{var Vb=Math.pow(2,8)-1,qb=Math.pow(2,16)-1,Kb=Math.pow(2,32)-1,Xb=Math.pow(2,7)-1,Yb=Math.pow(2,15)-1,Zb=Math.pow(2,31)-1;_t.getPointerArray=function(e){var n=e-1;if(n<=Vb)return Uint8Array;if(n<=qb)return Uint16Array;if(n<=Kb)return Uint32Array;throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.")};_t.getSignedPointerArray=function(e){var n=e-1;return n<=Xb?Int8Array:n<=Yb?Int16Array:n<=Zb?Int32Array:Float64Array};_t.getNumberType=function(e){return e===(e|0)?Math.sign(e)===-1?e<=127&&e>=-128?Int8Array:e<=32767&&e>=-32768?Int16Array:Int32Array:e<=255?Uint8Array:e<=65535?Uint16Array:Uint32Array:Float64Array};var Jb={Uint8Array:1,Int8Array:2,Uint16Array:3,Int16Array:4,Uint32Array:5,Int32Array:6,Float32Array:7,Float64Array:8};_t.getMinimalRepresentation=function(e,n){var t=null,a=0,i,r,o,s,l;for(s=0,l=e.length;s<l;s++)o=n?n(e[s]):e[s],r=_t.getNumberType(o),i=Jb[r.name],i>a&&(a=i,t=r);return t};_t.isTypedArray=function(e){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView(e)};_t.concat=function(){var e=0,n,t,a;for(n=0,a=arguments.length;n<a;n++)e+=arguments[n].length;var i=new arguments[0].constructor(e);for(n=0,t=0;n<a;n++)i.set(arguments[n],t),t+=arguments[n].length;return i};_t.indices=function(e){for(var n=_t.getPointerArray(e),t=new n(e),a=0;a<e;a++)t[a]=a;return t}});var oh=Me((vS,rh)=>{var ms=ps(),Qb=br().getPointerArray;function Ge(e,n){arguments.length<2&&(n=e,e=Array);var t=Qb(n);this.size=0,this.length=n,this.dense=new t(n),this.sparse=new t(n),this.vals=new e(n)}Ge.prototype.clear=function(){this.size=0};Ge.prototype.has=function(e){var n=this.sparse[e];return n<this.size&&this.dense[n]===e};Ge.prototype.get=function(e){var n=this.sparse[e];if(n<this.size&&this.dense[n]===e)return this.vals[n]};Ge.prototype.set=function(e,n){var t=this.sparse[e];return t<this.size&&this.dense[t]===e?(this.vals[t]=n,this):(this.dense[this.size]=e,this.sparse[e]=this.size,this.vals[this.size]=n,this.size++,this)};Ge.prototype.delete=function(e){var n=this.sparse[e];return n>=this.size||this.dense[n]!==e?!1:(n=this.dense[this.size-1],this.dense[this.sparse[e]]=n,this.sparse[n]=this.sparse[e],this.size--,!0)};Ge.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=0;t<this.size;t++)e.call(n,this.vals[t],this.dense[t])};Ge.prototype.keys=function(){var e=this.size,n=this.dense,t=0;return new ms(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Ge.prototype.values=function(){var e=this.size,n=this.vals,t=0;return new ms(function(){if(t<e){var a=n[t];return t++,{value:a}}return{done:!0}})};Ge.prototype.entries=function(){var e=this.size,n=this.dense,t=this.vals,a=0;return new ms(function(){if(a<e){var i=[n[a],t[a]];return a++,{value:i}}return{done:!0}})};typeof Symbol<"u"&&(Ge.prototype[Symbol.iterator]=Ge.prototype.entries);Ge.prototype.inspect=function(){for(var e=new Map,n=0;n<this.size;n++)e.set(this.dense[n],this.vals[n]);return Object.defineProperty(e,"constructor",{value:Ge,enumerable:!1}),e.length=this.length,this.vals.constructor!==Array&&(e.type=this.vals.constructor.name),e};typeof Symbol<"u"&&(Ge.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ge.prototype.inspect);rh.exports=Ge});var lh=Me((yS,sh)=>{var e0=ps(),t0=br().getPointerArray;function Ye(e){var n=t0(e);this.start=0,this.size=0,this.capacity=e,this.dense=new n(e),this.sparse=new n(e)}Ye.prototype.clear=function(){this.start=0,this.size=0};Ye.prototype.has=function(e){if(this.size===0)return!1;var n=this.sparse[e],t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;return t&&this.dense[n]===e};Ye.prototype.enqueue=function(e){var n=this.sparse[e];if(this.size!==0){var t=n<this.capacity&&n>=this.start&&n<this.start+this.size||n<(this.start+this.size)%this.capacity;if(t&&this.dense[n]===e)return this}return n=(this.start+this.size)%this.capacity,this.dense[n]=e,this.sparse[e]=n,this.size++,this};Ye.prototype.dequeue=function(){if(this.size!==0){var e=this.start;this.size--,this.start++,this.start===this.capacity&&(this.start=0);var n=this.dense[e];return this.sparse[n]=this.capacity,n}};Ye.prototype.forEach=function(e,n){n=arguments.length>1?n:this;for(var t=this.capacity,a=this.size,i=this.start,r=0;r<a;)e.call(n,this.dense[i],r,this),i++,r++,i===t&&(i=0)};Ye.prototype.values=function(){var e=this.dense,n=this.capacity,t=this.size,a=this.start,i=0;return new e0(function(){if(i>=t)return{done:!0};var r=e[a];return a++,i++,a===n&&(a=0),{value:r,done:!1}})};typeof Symbol<"u"&&(Ye.prototype[Symbol.iterator]=Ye.prototype.values);Ye.prototype.inspect=function(){var e=[];return this.forEach(function(n){e.push(n)}),Object.defineProperty(e,"constructor",{value:Ye,enumerable:!1}),e.capacity=this.capacity,e};typeof Symbol<"u"&&(Ye.prototype[Symbol.for("nodejs.util.inspect.custom")]=Ye.prototype.inspect);sh.exports=Ye});var hh=Me((bS,dh)=>{function ch(e){return function(n){return typeof n!="number"&&(n=n.length),Math.floor(e()*n)}}var uh=ch(Math.random);uh.createRandomIndex=ch;dh.exports=uh});var vh=Me(vs=>{var Xt=br(),fh=gs(),gh=us().createEdgeWeightGetter,ph=Symbol.for("nodejs.util.inspect.custom"),mh={getEdgeWeight:"weight",keepDendrogram:!1,resolution:1};function ke(e,n){n=fh(n,mh);var t=n.resolution,a=gh(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=Xt.getPointerArray(i),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.belongings=new o(e.order),this.dendrogram=[],this.mapping=null,this.counts=new o(e.order),this.unused=new o(e.order),this.totalWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.undirectedDegreeWithoutSelfLoops(g),f.starts[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(c=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=c,y===v)f.totalWeights[y]+=c*2,f.loops[y]=c*2;else{f.totalWeights[y]+=c,f.totalWeights[v]+=c;var _=--f.starts[y],S=--f.starts[v];f.neighborhood[_]=v,f.neighborhood[S]=y,f.weights[_]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}ke.prototype.isolate=function(e,n){var t=this.belongings[e];if(this.counts[t]===1)return t;var a=this.unused[--this.U],i=this.loops[e];return this.totalWeights[t]-=n+i,this.totalWeights[a]+=n+i,this.belongings[e]=a,this.counts[t]--,this.counts[a]++,a};ke.prototype.move=function(e,n,t){var a=this.belongings[e],i=this.loops[e];this.totalWeights[a]-=n+i,this.totalWeights[t]+=n+i,this.belongings[e]=t;var r=this.counts[a]--===1;this.counts[t]++,r&&(this.unused[this.U++]=a)};ke.prototype.computeNodeDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};ke.prototype.expensiveIsolate=function(e){var n=this.computeNodeDegree(e);return this.isolate(e,n)};ke.prototype.expensiveMove=function(e,n){var t=this.computeNodeDegree(e);this.move(e,t,n)};ke.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={adj:{},totalWeights:this.totalWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var p,y;if(this.keepDendrogram){for(p=this.dendrogram[this.level],y=new(Xt.getPointerArray(a))(t),r=0;r<t;r++)y[r]=this.belongings[p[r]];this.dendrogram.push(y)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],f=e[u],g=f.adj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],u===d){f.internalWeights+=this.weights[o];continue}d in g||(g[d]=0),g[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],g=f.adj,u=+u,this.totalWeights[u]=f.totalWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in g)this.neighborhood[c]=+d,this.weights[c]=g[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};ke.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M*2,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.starts[t+1];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-Math.pow(this.totalWeights[t]/o,2)*this.resolution;return r};ke.prototype.delta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-r*n*this.resolution/(2*i*i)};ke.prototype.deltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t/i-(r-n)*n*this.resolution/(2*i*i)};ke.prototype.fastDelta=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*r*this.resolution/(2*i)};ke.prototype.fastDeltaWithOwnCommunity=function(e,n,t,a){var i=this.M,r=this.totalWeights[a];return n+=this.loops[e],t-n*(r-n)*this.resolution/(2*i)};ke.prototype.bounds=function(e){return[this.starts[e],this.starts[e+1]]};ke.prototype.project=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};ke.prototype.collect=function(e){arguments.length<1&&(e=this.level);var n={},t=this.keepDendrogram?this.dendrogram[e]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)n[this.nodes[a]]=t[a];return n};ke.prototype.assign=function(e,n){arguments.length<2&&(n=this.level);var t=this.keepDendrogram?this.dendrogram[n]:this.mapping,a,i;for(a=0,i=t.length;a<i;a++)this.graph.setNodeAttribute(this.nodes[a],e,t[a])};ke.prototype[ph]=function(){var e={};Object.defineProperty(e,"constructor",{value:ke,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","loops","belongings","totalWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};function Ce(e,n){n=fh(n,mh);var t=n.resolution,a=gh(n.getEdgeWeight).fromEntry,i=(e.size-e.selfLoopCount)*2,r=Xt.getPointerArray(i),o=Xt.getPointerArray(e.order+1),s=n.getEdgeWeight?Float64Array:Xt.getPointerArray(e.size*2);this.C=e.order,this.M=0,this.E=i,this.U=0,this.resolution=t,this.level=0,this.graph=e,this.nodes=new Array(e.order),this.keepDendrogram=n.keepDendrogram,this.neighborhood=new o(i),this.weights=new s(i),this.loops=new s(e.order),this.starts=new r(e.order+1),this.offsets=new r(e.order),this.belongings=new o(e.order),this.dendrogram=[],this.counts=new o(e.order),this.unused=new o(e.order),this.totalInWeights=new s(e.order),this.totalOutWeights=new s(e.order);var l={},c,u=0,d=0,f=this;e.forEachNode(function(g){f.nodes[u]=g,l[g]=u,d+=e.outDegreeWithoutSelfLoops(g),f.starts[u]=d,d+=e.inDegreeWithoutSelfLoops(g),f.offsets[u]=d,f.belongings[u]=u,f.counts[u]=1,u++}),e.forEachEdge(function(g,p,y,v,m,x,b){if(c=a(g,p,y,v,m,x,b),y=l[y],v=l[v],f.M+=c,y===v)f.loops[y]+=c,f.totalInWeights[y]+=c,f.totalOutWeights[y]+=c;else{f.totalOutWeights[y]+=c,f.totalInWeights[v]+=c;var _=--f.starts[y],S=--f.offsets[v];f.neighborhood[_]=v,f.neighborhood[S]=y,f.weights[_]=c,f.weights[S]=c}}),this.starts[u]=this.E,this.keepDendrogram?this.dendrogram.push(this.belongings.slice()):this.mapping=this.belongings.slice()}Ce.prototype.bounds=ke.prototype.bounds;Ce.prototype.inBounds=function(e){return[this.offsets[e],this.starts[e+1]]};Ce.prototype.outBounds=function(e){return[this.starts[e],this.offsets[e]]};Ce.prototype.project=ke.prototype.project;Ce.prototype.projectIn=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.offsets[a],e.starts[a+1])).map(function(i){return e.nodes[i]})}),n};Ce.prototype.projectOut=function(){var e=this,n={};return e.nodes.slice(0,this.C).forEach(function(t,a){n[t]=Array.from(e.neighborhood.slice(e.starts[a],e.offsets[a])).map(function(i){return e.nodes[i]})}),n};Ce.prototype.isolate=function(e,n,t){var a=this.belongings[e];if(this.counts[a]===1)return a;var i=this.unused[--this.U],r=this.loops[e];return this.totalInWeights[a]-=n+r,this.totalInWeights[i]+=n+r,this.totalOutWeights[a]-=t+r,this.totalOutWeights[i]+=t+r,this.belongings[e]=i,this.counts[a]--,this.counts[i]++,i};Ce.prototype.move=function(e,n,t,a){var i=this.belongings[e],r=this.loops[e];this.totalInWeights[i]-=n+r,this.totalInWeights[a]+=n+r,this.totalOutWeights[i]-=t+r,this.totalOutWeights[a]+=t+r,this.belongings[e]=a;var o=this.counts[i]--===1;this.counts[a]++,o&&(this.unused[this.U++]=i)};Ce.prototype.computeNodeInDegree=function(e){var n,t,a,i=0;for(n=this.offsets[e],t=this.starts[e+1];n<t;n++)a=this.weights[n],i+=a;return i};Ce.prototype.computeNodeOutDegree=function(e){var n,t,a,i=0;for(n=this.starts[e],t=this.offsets[e];n<t;n++)a=this.weights[n],i+=a;return i};Ce.prototype.expensiveMove=function(e,n){var t=this.computeNodeInDegree(e),a=this.computeNodeOutDegree(e);this.move(e,t,a,n)};Ce.prototype.zoomOut=function(){var e=new Array(this.C-this.U),n={},t=this.nodes.length,a=0,i=0,r,o,s,l,c,u,d,f,g,p,y,v,m;for(r=0,s=this.C;r<s;r++)u=this.belongings[r],u in n||(n[u]=a,e[a]={inAdj:{},outAdj:{},totalInWeights:this.totalInWeights[u],totalOutWeights:this.totalOutWeights[u],internalWeights:0},a++),this.belongings[r]=n[u];var x,b;if(this.keepDendrogram){for(x=this.dendrogram[this.level],b=new(Xt.getPointerArray(a))(t),r=0;r<t;r++)b[r]=this.belongings[x[r]];this.dendrogram.push(b)}else for(r=0;r<t;r++)this.mapping[r]=this.belongings[this.mapping[r]];for(r=0,s=this.C;r<s;r++)for(u=this.belongings[r],g=this.offsets[r],f=e[u],v=f.inAdj,m=f.outAdj,f.internalWeights+=this.loops[r],o=this.starts[r],l=this.starts[r+1];o<l;o++){if(c=this.neighborhood[o],d=this.belongings[c],p=o<g,y=p?m:v,u===d){p&&(f.internalWeights+=this.weights[o]);continue}d in y||(y[d]=0),y[d]+=this.weights[o]}for(this.C=a,c=0,u=0;u<a;u++){f=e[u],v=f.inAdj,m=f.outAdj,u=+u,this.totalInWeights[u]=f.totalInWeights,this.totalOutWeights[u]=f.totalOutWeights,this.loops[u]=f.internalWeights,this.counts[u]=1,this.starts[u]=c,this.belongings[u]=u;for(d in m)this.neighborhood[c]=+d,this.weights[c]=m[d],i++,c++;this.offsets[u]=c;for(d in v)this.neighborhood[c]=+d,this.weights[c]=v[d],i++,c++}return this.starts[a]=i,this.E=i,this.U=0,this.level++,n};Ce.prototype.modularity=function(){var e,n,t,a,i,r=0,o=this.M,s=new Float64Array(this.C);for(t=0;t<this.C;t++)for(e=this.belongings[t],s[e]+=this.loops[t],a=this.starts[t],i=this.offsets[t];a<i;a++)n=this.belongings[this.neighborhood[a]],e===n&&(s[e]+=this.weights[a]);for(t=0;t<this.C;t++)r+=s[t]/o-this.totalInWeights[t]*this.totalOutWeights[t]/Math.pow(o,2)*this.resolution;return r};Ce.prototype.delta=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*o+n*s)*this.resolution/(r*r)};Ce.prototype.deltaWithOwnCommunity=function(e,n,t,a,i){var r=this.M,o=this.totalInWeights[i],s=this.totalOutWeights[i],l=this.loops[e];return n+=l,t+=l,a/r-(t*(o-n)+n*(s-t))*this.resolution/(r*r)};Ce.prototype.collect=ke.prototype.collect;Ce.prototype.assign=ke.prototype.assign;Ce.prototype[ph]=function(){var e={};Object.defineProperty(e,"constructor",{value:Ce,enumerable:!1}),e.C=this.C,e.M=this.M,e.E=this.E,e.U=this.U,e.resolution=this.resolution,e.level=this.level,e.nodes=this.nodes,e.starts=this.starts.slice(0,e.C+1);var n=["neighborhood","weights"],t=["counts","offsets","loops","belongings","totalInWeights","totalOutWeights"],a=this;return n.forEach(function(i){e[i]=a[i].slice(0,e.E)}),t.forEach(function(i){e[i]=a[i].slice(0,e.C)}),e.unused=this.unused.slice(0,this.U),this.keepDendrogram?e.dendrogram=this.dendrogram:e.mapping=this.mapping,e};vs.UndirectedLouvainIndex=ke;vs.DirectedLouvainIndex=Ce});var kh=Me((SS,_h)=>{var n0=gs(),a0=cn(),i0=ah(),yh=oh(),bh=lh(),xh=hh().createRandomIndex,Sh=vh(),r0=Sh.UndirectedLouvainIndex,o0=Sh.DirectedLouvainIndex,Th={nodeCommunityAttribute:"community",getEdgeWeight:"weight",fastLocalMoves:!0,randomWalk:!0,resolution:1,rng:Math.random};function xr(e,n,t){var a=e.get(n);typeof a>"u"&&(a=0),a+=t,e.set(n,a)}var s0=1e-10;function Sr(e,n,t,a,i){return Math.abs(a-i)<s0?e===n?!1:t>e:a>i}function l0(e,n,t){var a=new r0(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),i=xh(t.rng),r=!0,o=!0,s,l,c=new yh(Float64Array,a.C),u,d,f,g,p,y,v,m,x,b,_,S,k,w,E,T,R=0,I=0,C=[],L,A;for(t.fastLocalMoves&&(u=new bh(a.C));r;){if(b=a.C,r=!1,o=!0,t.fastLocalMoves){for(A=0,y=t.randomWalk?i(b):0,v=0;v<b;v++,y++)m=y%b,u.enqueue(m);for(;u.size!==0;){for(m=u.dequeue(),I++,_=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],g=a.weights[d],l=a.belongings[x],_+=g,xr(c,l,g);for(w=a.fastDeltaWithOwnCommunity(m,_,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],R++,T=a.fastDelta(m,_,S,l),E=Sr(k,s,l,T,w),E&&(w=T,k=l));if(w<0){if(k=a.isolate(m,_),k===s)continue}else{if(k===s)continue;a.move(m,_,k)}for(r=!0,A++,d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],l=a.belongings[x],l!==k&&u.enqueue(x)}C.push(A)}else for(L=[],C.push(L);o;){for(o=!1,A=0,y=t.randomWalk?i(b):0,v=0;v<b;v++,y++){for(m=y%b,I++,_=0,c.clear(),s=a.belongings[m],d=a.starts[m],f=a.starts[m+1];d<f;d++)x=a.neighborhood[d],g=a.weights[d],l=a.belongings[x],_+=g,xr(c,l,g);for(w=a.fastDeltaWithOwnCommunity(m,_,c.get(s)||0,s),k=s,p=0;p<c.size;p++)l=c.dense[p],l!==s&&(S=c.vals[p],R++,T=a.fastDelta(m,_,S,l),E=Sr(k,s,l,T,w),E&&(w=T,k=l));if(w<0){if(k=a.isolate(m,_),k===s)continue}else{if(k===s)continue;a.move(m,_,k)}o=!0,A++}L.push(A),r=o||r}r&&a.zoomOut()}var M={index:a,deltaComputations:R,nodesVisited:I,moves:C};return M}function c0(e,n,t){var a=new o0(n,{getEdgeWeight:t.getEdgeWeight,keepDendrogram:e,resolution:t.resolution}),i=xh(t.rng),r=!0,o=!0,s,l,c=new yh(Float64Array,a.C),u,d,f,g,p,y,v,m,x,b,_,S,k,w,E,T,R,I,C,L=0,A=0,M=[],G,z;for(t.fastLocalMoves&&(u=new bh(a.C));r;){if(S=a.C,r=!1,o=!0,t.fastLocalMoves){for(z=0,m=t.randomWalk?i(S):0,x=0;x<S;x++,m++)b=m%S,u.enqueue(b);for(;u.size!==0;){for(b=u.dequeue(),A++,k=0,w=0,c.clear(),s=a.belongings[b],d=a.starts[b],f=a.starts[b+1],g=a.offsets[b];d<f;d++)p=d<g,_=a.neighborhood[d],y=a.weights[d],l=a.belongings[_],p?w+=y:k+=y,xr(c,l,y);for(R=a.deltaWithOwnCommunity(b,k,w,c.get(s)||0,s),T=s,v=0;v<c.size;v++)l=c.dense[v],l!==s&&(E=c.vals[v],L++,C=a.delta(b,k,w,E,l),I=Sr(T,s,l,C,R),I&&(R=C,T=l));if(R<0){if(T=a.isolate(b,k,w),T===s)continue}else{if(T===s)continue;a.move(b,k,w,T)}for(r=!0,z++,d=a.starts[b],f=a.starts[b+1];d<f;d++)_=a.neighborhood[d],l=a.belongings[_],l!==T&&u.enqueue(_)}M.push(z)}else for(G=[],M.push(G);o;){for(o=!1,z=0,m=t.randomWalk?i(S):0,x=0;x<S;x++,m++){for(b=m%S,A++,k=0,w=0,c.clear(),s=a.belongings[b],d=a.starts[b],f=a.starts[b+1],g=a.offsets[b];d<f;d++)p=d<g,_=a.neighborhood[d],y=a.weights[d],l=a.belongings[_],p?w+=y:k+=y,xr(c,l,y);for(R=a.deltaWithOwnCommunity(b,k,w,c.get(s)||0,s),T=s,v=0;v<c.size;v++)l=c.dense[v],l!==s&&(E=c.vals[v],L++,C=a.delta(b,k,w,E,l),I=Sr(T,s,l,C,R),I&&(R=C,T=l));if(R<0){if(T=a.isolate(b,k,w),T===s)continue}else{if(T===s)continue;a.move(b,k,w,T)}o=!0,z++}G.push(z),r=o||r}r&&a.zoomOut()}var N={index:a,deltaComputations:L,nodesVisited:A,moves:M};return N}function ys(e,n,t,a){if(!a0(t))throw new Error("graphology-communities-louvain: the given graph is not a valid graphology instance.");var i=i0(t);if(i==="mixed")throw new Error("graphology-communities-louvain: cannot run the algorithm on a true mixed graph.");a=n0(a,Th);var r=0;if(t.size===0){if(e){t.forEachNode(function(d){t.setNodeAttribute(d,a.nodeCommunityAttribute,r++)});return}var o={};return t.forEachNode(function(d){o[d]=r++}),n?{communities:o,count:t.order,deltaComputations:0,dendrogram:null,level:0,modularity:NaN,moves:null,nodesVisited:0,resolution:a.resolution}:o}var s=i==="undirected"?l0:c0,l=s(n,t,a),c=l.index;if(!n){if(e){c.assign(a.nodeCommunityAttribute);return}return c.collect()}var u={count:c.C,deltaComputations:l.deltaComputations,dendrogram:c.dendrogram,level:c.level,modularity:c.modularity(),moves:l.moves,nodesVisited:l.nodesVisited,resolution:a.resolution};return e?(c.assign(a.nodeCommunityAttribute),u):(u.communities=c.collect(),u)}var Tr=ys.bind(null,!1,!1);Tr.assign=ys.bind(null,!0,!1);Tr.detailed=ys.bind(null,!1,!0);Tr.defaults=Th;_h.exports=Tr});var Wl=$e(Gt(),1);function zg(){let e=arguments[0];for(let n=1,t=arguments.length;n<t;n++)if(arguments[n])for(let a in arguments[n])e[a]=arguments[n][a];return e}var De=zg;typeof Object.assign=="function"&&(De=Object.assign);function et(e,n,t,a){let i=e._nodes.get(n),r=null;return i&&(a==="mixed"?r=i.out&&i.out[t]||i.undirected&&i.undirected[t]:a==="directed"?r=i.out&&i.out[t]:r=i.undirected&&i.undirected[t]),r}function Ie(e){return typeof e=="object"&&e!==null}function Ul(e){let n;for(n in e)return!1;return!0}function Qe(e,n,t){Object.defineProperty(e,n,{enumerable:!1,configurable:!1,writable:!0,value:t})}function ct(e,n,t){let a={enumerable:!0,configurable:!0};typeof t=="function"?a.get=t:(a.value=t,a.writable=!1),Object.defineProperty(e,n,a)}function Gl(e){return!(!Ie(e)||e.attributes&&!Array.isArray(e.attributes))}function Gg(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function Ct(){let e=arguments,n=null,t=-1;return{[Symbol.iterator](){return this},next(){let a=null;do{if(n===null){if(t++,t>=e.length)return{done:!0};n=e[t][Symbol.iterator]()}if(a=n.next(),a.done){n=null;continue}break}while(!0);return a}}}function Cn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var ua=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class e extends ua{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},H=class e extends ua{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},Q=class e extends ua{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function $l(e,n){this.key=e,this.attributes=n,this.clear()}$l.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Hl(e,n){this.key=e,this.attributes=n,this.clear()}Hl.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function jl(e,n){this.key=e,this.attributes=n,this.clear()}jl.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Rn(e,n,t,a,i){this.key=n,this.attributes=i,this.undirected=e,this.source=t,this.target=a}Rn.prototype.attach=function(){let e="out",n="in";this.undirected&&(e=n="undirected");let t=this.source.key,a=this.target.key;this.source[e][a]=this,!(this.undirected&&t===a)&&(this.target[n][t]=this)};Rn.prototype.attachMulti=function(){let e="out",n="in",t=this.source.key,a=this.target.key;this.undirected&&(e=n="undirected");let i=this.source[e],r=i[a];if(typeof r>"u"){i[a]=this,this.undirected&&t===a||(this.target[n][t]=this);return}r.previous=this,this.next=r,i[a]=this,this.target[n][t]=this};Rn.prototype.detach=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),delete this.source[t][n],delete this.target[a][e]};Rn.prototype.detachMulti=function(){let e=this.source.key,n=this.target.key,t="out",a="in";this.undirected&&(t=a="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][n],delete this.target[a][e]):(this.next.previous=void 0,this.source[t][n]=this.next,this.target[a][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Vl=0,ql=1,Og=2,Kl=3;function Rt(e,n,t,a,i,r,o){let s,l,c,u;if(a=""+a,t===Vl){if(s=e._nodes.get(a),!s)throw new H(`Graph.${n}: could not find the "${a}" node in the graph.`);c=i,u=r}else if(t===Kl){if(i=""+i,l=e._edges.get(i),!l)throw new H(`Graph.${n}: could not find the "${i}" edge in the graph.`);let d=l.source.key,f=l.target.key;if(a===d)s=l.target;else if(a===f)s=l.source;else throw new H(`Graph.${n}: the "${a}" node is not attached to the "${i}" edge (${d}, ${f}).`);c=r,u=o}else{if(l=e._edges.get(a),!l)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`);t===ql?s=l.source:s=l.target,c=i,u=r}return[s,c,u]}function Bg(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);return o.attributes[s]}}function Wg(e,n,t){e.prototype[n]=function(a,i){let[r]=Rt(this,n,t,a,i);return r.attributes}}function Ug(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);return o.attributes.hasOwnProperty(s)}}function $g(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Rt(this,n,t,a,i,r,o);return s.attributes[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Hg(e,n,t){e.prototype[n]=function(a,i,r,o){let[s,l,c]=Rt(this,n,t,a,i,r,o);if(typeof c!="function")throw new q(`Graph.${n}: updater should be a function.`);let u=s.attributes,d=c(u[l]);return u[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function jg(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Vg(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);if(!Ie(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function qg(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);if(!Ie(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return De(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Kg(e,n,t){e.prototype[n]=function(a,i,r){let[o,s]=Rt(this,n,t,a,i,r);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Xg=[{name:e=>`get${e}Attribute`,attacher:Bg},{name:e=>`get${e}Attributes`,attacher:Wg},{name:e=>`has${e}Attribute`,attacher:Ug},{name:e=>`set${e}Attribute`,attacher:$g},{name:e=>`update${e}Attribute`,attacher:Hg},{name:e=>`remove${e}Attribute`,attacher:jg},{name:e=>`replace${e}Attributes`,attacher:Vg},{name:e=>`merge${e}Attributes`,attacher:qg},{name:e=>`update${e}Attributes`,attacher:Kg}];function Yg(e){Xg.forEach(function({name:n,attacher:t}){t(e,n("Node"),Vl),t(e,n("Source"),ql),t(e,n("Target"),Og),t(e,n("Opposite"),Kl)})}function Zg(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes[i]}}function Jg(e,n,t){e.prototype[n]=function(a){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let r=""+a,o=""+arguments[1];if(i=et(this,r,o,t),!i)throw new H(`Graph.${n}: could not find an edge for the given path ("${r}" - "${o}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,i=this._edges.get(a),!i)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return i.attributes}}function Qg(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return r.attributes.hasOwnProperty(i)}}function ep(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=et(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return o.attributes[i]=r,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function tp(e,n,t){e.prototype[n]=function(a,i,r){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+a,l=""+i;if(i=arguments[2],r=arguments[3],o=et(this,s,l,t),!o)throw new H(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,o=this._edges.get(a),!o)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[i]=r(o.attributes[i]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:i}),this}}function np(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}return delete r.attributes[i],this.emit("edgeAttributesUpdated",{key:r.key,type:"remove",attributes:r.attributes,name:i}),this}}function ap(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Ie(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return r.attributes=i,this.emit("edgeAttributesUpdated",{key:r.key,type:"replace",attributes:r.attributes}),this}}function ip(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(!Ie(i))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return De(r.attributes,i),this.emit("edgeAttributesUpdated",{key:r.key,type:"merge",attributes:r.attributes,data:i}),this}}function rp(e,n,t){e.prototype[n]=function(a,i){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new Q(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Q(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+a,s=""+i;if(i=arguments[2],r=et(this,o,s,t),!r)throw new H(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new Q(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(a=""+a,r=this._edges.get(a),!r)throw new H(`Graph.${n}: could not find the "${a}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return r.attributes=i(r.attributes),this.emit("edgeAttributesUpdated",{key:r.key,type:"update",attributes:r.attributes}),this}}var op=[{name:e=>`get${e}Attribute`,attacher:Zg},{name:e=>`get${e}Attributes`,attacher:Jg},{name:e=>`has${e}Attribute`,attacher:Qg},{name:e=>`set${e}Attribute`,attacher:ep},{name:e=>`update${e}Attribute`,attacher:tp},{name:e=>`remove${e}Attribute`,attacher:np},{name:e=>`replace${e}Attributes`,attacher:ap},{name:e=>`merge${e}Attributes`,attacher:ip},{name:e=>`update${e}Attributes`,attacher:rp}];function sp(e){op.forEach(function({name:n,attacher:t}){t(e,n("Edge"),"mixed"),t(e,n("DirectedEdge"),"directed"),t(e,n("UndirectedEdge"),"undirected")})}var lp=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function cp(e,n,t,a){let i=!1;for(let r in n){if(r===a)continue;let o=n[r];if(i=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&i)return o.key}}function up(e,n,t,a){let i,r,o,s=!1;for(let l in n)if(l!==a){i=n[l];do{if(r=i.source,o=i.target,s=t(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected),e&&s)return i.key;i=i.next}while(i!==void 0)}}function Jr(e,n){let t=Object.keys(e),a=t.length,i,r=0;return{[Symbol.iterator](){return this},next(){do if(i)i=i.next;else{if(r>=a)return{done:!0};let o=t[r++];if(o===n){i=void 0;continue}i=e[o]}while(!i);return{done:!1,value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected}}}}}function dp(e,n,t,a){let i=n[t];if(!i)return;let r=i.source,o=i.target;if(a(i.key,i.attributes,r.key,o.key,r.attributes,o.attributes,i.undirected)&&e)return i.key}function hp(e,n,t,a){let i=n[t];if(!i)return;let r=!1;do{if(r=a(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),e&&r)return i.key;i=i.next}while(i!==void 0)}function Qr(e,n){let t=e[n];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let i={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:i}}};let a=!1;return{[Symbol.iterator](){return this},next(){return a===!0?{done:!0}:(a=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function fp(e,n){if(e.size===0)return[];if(n==="mixed"||n===e.type)return Array.from(e._edges.keys());let t=n==="undirected"?e.undirectedSize:e.directedSize,a=new Array(t),i=n==="undirected",r=e._edges.values(),o=0,s,l;for(;s=r.next(),s.done!==!0;)l=s.value,l.undirected===i&&(a[o++]=l.key);return a}function Xl(e,n,t,a){if(n.size===0)return;let i=t!=="mixed"&&t!==n.type,r=t==="undirected",o,s,l=!1,c=n._edges.values();for(;o=c.next(),o.done!==!0;){if(s=o.value,i&&s.undirected!==r)continue;let{key:u,attributes:d,source:f,target:g}=s;if(l=a(u,d,f.key,g.key,f.attributes,g.attributes,s.undirected),e&&l)return u}}function gp(e,n){if(e.size===0)return Cn();let t=n!=="mixed"&&n!==e.type,a=n==="undirected",i=e._edges.values();return{[Symbol.iterator](){return this},next(){let r,o;for(;;){if(r=i.next(),r.done)return r;if(o=r.value,!(t&&o.undirected!==a))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function eo(e,n,t,a,i,r){let o=n?up:cp,s;if(t!=="undirected"&&(a!=="out"&&(s=o(e,i.in,r),e&&s)||a!=="in"&&(s=o(e,i.out,r,a?void 0:i.key),e&&s))||t!=="directed"&&(s=o(e,i.undirected,r),e&&s))return s}function pp(e,n,t,a){let i=[];return eo(!1,e,n,t,a,function(r){i.push(r)}),i}function mp(e,n,t){let a=Cn();return e!=="undirected"&&(n!=="out"&&typeof t.in<"u"&&(a=Ct(a,Jr(t.in))),n!=="in"&&typeof t.out<"u"&&(a=Ct(a,Jr(t.out,n?void 0:t.key)))),e!=="directed"&&typeof t.undirected<"u"&&(a=Ct(a,Jr(t.undirected))),a}function to(e,n,t,a,i,r,o){let s=t?hp:dp,l;if(n!=="undirected"&&(typeof i.in<"u"&&a!=="out"&&(l=s(e,i.in,r,o),e&&l)||typeof i.out<"u"&&a!=="in"&&(a||i.key!==r)&&(l=s(e,i.out,r,o),e&&l))||n!=="directed"&&typeof i.undirected<"u"&&(l=s(e,i.undirected,r,o),e&&l))return l}function vp(e,n,t,a,i){let r=[];return to(!1,e,n,t,a,i,function(o){r.push(o)}),r}function yp(e,n,t,a){let i=Cn();return e!=="undirected"&&(typeof t.in<"u"&&n!=="out"&&a in t.in&&(i=Ct(i,Qr(t.in,a))),typeof t.out<"u"&&n!=="in"&&a in t.out&&(n||t.key!==a)&&(i=Ct(i,Qr(t.out,a)))),e!=="directed"&&typeof t.undirected<"u"&&a in t.undirected&&(i=Ct(i,Qr(t.undirected,a))),i}function bp(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r,o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];if(!arguments.length)return fp(this,a);if(arguments.length===1){r=""+r;let s=this._nodes.get(r);if(typeof s>"u")throw new H(`Graph.${t}: could not find the "${r}" node in the graph.`);return pp(this.multi,a==="mixed"?this.type:a,i,s)}if(arguments.length===2){r=""+r,o=""+o;let s=this._nodes.get(r);if(!s)throw new H(`Graph.${t}:  could not find the "${r}" source node in the graph.`);if(!this._nodes.has(o))throw new H(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return vp(a,this.multi,i,s,o)}throw new q(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function xp(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u,d){if(!(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)){if(arguments.length===1)return d=c,Xl(!1,this,a,d);if(arguments.length===2){c=""+c,d=u;let f=this._nodes.get(c);if(typeof f>"u")throw new H(`Graph.${r}: could not find the "${c}" node in the graph.`);return eo(!1,this.multi,a==="mixed"?this.type:a,i,f,d)}if(arguments.length===3){c=""+c,u=""+u;let f=this._nodes.get(c);if(!f)throw new H(`Graph.${r}:  could not find the "${c}" source node in the graph.`);if(!this._nodes.has(u))throw new H(`Graph.${r}:  could not find the "${u}" target node in the graph.`);return to(!1,a,this.multi,i,f,u,d)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d;if(c.length===0){let f=0;a!=="directed"&&(f+=this.undirectedSize),a!=="undirected"&&(f+=this.directedSize),d=new Array(f);let g=0;c.push((p,y,v,m,x,b,_)=>{d[g++]=u(p,y,v,m,x,b,_)})}else d=[],c.push((f,g,p,y,v,m,x)=>{d.push(u(f,g,p,y,v,m,x))});return this[r].apply(this,c),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(){let c=Array.prototype.slice.call(arguments),u=c.pop(),d=[];return c.push((f,g,p,y,v,m,x)=>{u(f,g,p,y,v,m,x)&&d.push(f)}),this[r].apply(this,c),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(){let c=Array.prototype.slice.call(arguments);if(c.length<2||c.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${c.length}).`);if(typeof c[c.length-1]=="function"&&typeof c[c.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,d;c.length===2?(u=c[0],d=c[1],c=[]):c.length===3?(u=c[1],d=c[2],c=[c[0]]):c.length===4&&(u=c[2],d=c[3],c=[c[0],c[1]]);let f=d;return c.push((g,p,y,v,m,x,b)=>{f=u(f,g,p,y,v,m,x,b)}),this[r].apply(this,c),f}}function Sp(e,n){let{name:t,type:a,direction:i}=n,r="find"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(l,c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return!1;if(arguments.length===1)return u=l,Xl(!0,this,a,u);if(arguments.length===2){l=""+l,u=c;let d=this._nodes.get(l);if(typeof d>"u")throw new H(`Graph.${r}: could not find the "${l}" node in the graph.`);return eo(!0,this.multi,a==="mixed"?this.type:a,i,d,u)}if(arguments.length===3){l=""+l,c=""+c;let d=this._nodes.get(l);if(!d)throw new H(`Graph.${r}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(c))throw new H(`Graph.${r}:  could not find the "${c}" target node in the graph.`);return to(!0,a,this.multi,i,d,c,u)}throw new q(`Graph.${r}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,y,v,m)=>c(d,f,g,p,y,v,m)),!!this[r].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),c=l.pop();return l.push((d,f,g,p,y,v,m)=>!c(d,f,g,p,y,v,m)),!this[r].apply(this,l)}}function Tp(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o,s){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Cn();if(!arguments.length)return gp(this,a);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${r}: could not find the "${o}" node in the graph.`);return mp(a,i,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new H(`Graph.${r}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new H(`Graph.${r}:  could not find the "${s}" target node in the graph.`);return yp(a,i,l,s)}throw new q(`Graph.${r}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function _p(e){lp.forEach(n=>{bp(e,n),xp(e,n),Sp(e,n),Tp(e,n)})}var kp=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function mi(){this.A=null,this.B=null}mi.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};mi.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function la(e,n,t,a,i){for(let r in a){let o=a[r],s=o.source,l=o.target,c=s===t?l:s;if(n&&n.has(c.key))continue;let u=i(c.key,c.attributes);if(e&&u)return c.key}}function no(e,n,t,a,i){if(n!=="mixed"){if(n==="undirected")return la(e,null,a,a.undirected,i);if(typeof t=="string")return la(e,null,a,a[t],i)}let r=new mi,o;if(n!=="undirected"){if(t!=="out"){if(o=la(e,null,a,a.in,i),e&&o)return o;r.wrap(a.in)}if(t!=="in"){if(o=la(e,r,a,a.out,i),e&&o)return o;r.wrap(a.out)}}if(n!=="directed"&&(o=la(e,r,a,a.undirected,i),e&&o))return o}function Ep(e,n,t){if(e!=="mixed"){if(e==="undirected")return Object.keys(t.undirected);if(typeof n=="string")return Object.keys(t[n])}let a=[];return no(!1,e,n,t,function(i){a.push(i)}),a}function ca(e,n,t){let a=Object.keys(t),i=a.length,r=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(r>=i)return e&&e.wrap(t),{done:!0};let s=t[a[r++]],l=s.source,c=s.target;if(o=l===n?c:l,e&&e.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function wp(e,n,t){if(e!=="mixed"){if(e==="undirected")return ca(null,t,t.undirected);if(typeof n=="string")return ca(null,t,t[n])}let a=Cn(),i=new mi;return e!=="undirected"&&(n!=="out"&&(a=Ct(a,ca(i,t,t.in))),n!=="in"&&(a=Ct(a,ca(i,t,t.out)))),e!=="directed"&&(a=Ct(a,ca(i,t,t.undirected))),a}function Ap(e,n){let{name:t,type:a,direction:i}=n;e.prototype[t]=function(r){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return[];r=""+r;let o=this._nodes.get(r);if(typeof o>"u")throw new H(`Graph.${t}: could not find the "${r}" node in the graph.`);return Ep(a==="mixed"?this.type:a,i,o)}}function Cp(e,n){let{name:t,type:a,direction:i}=n,r="forEach"+t[0].toUpperCase()+t.slice(1,-1);e.prototype[r]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${r}: could not find the "${c}" node in the graph.`);no(!1,a==="mixed"?this.type:a,i,d,u)};let o="map"+t[0].toUpperCase()+t.slice(1);e.prototype[o]=function(c,u){let d=[];return this[r](c,(f,g)=>{d.push(u(f,g))}),d};let s="filter"+t[0].toUpperCase()+t.slice(1);e.prototype[s]=function(c,u){let d=[];return this[r](c,(f,g)=>{u(f,g)&&d.push(f)}),d};let l="reduce"+t[0].toUpperCase()+t.slice(1);e.prototype[l]=function(c,u,d){if(arguments.length<3)throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=d;return this[r](c,(g,p)=>{f=u(f,g,p)}),f}}function Rp(e,n){let{name:t,type:a,direction:i}=n,r=t[0].toUpperCase()+t.slice(1,-1),o="find"+r;e.prototype[o]=function(c,u){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return;c=""+c;let d=this._nodes.get(c);if(typeof d>"u")throw new H(`Graph.${o}: could not find the "${c}" node in the graph.`);return no(!0,a==="mixed"?this.type:a,i,d,u)};let s="some"+r;e.prototype[s]=function(c,u){return!!this[o](c,u)};let l="every"+r;e.prototype[l]=function(c,u){return!this[o](c,(f,g)=>!u(f,g))}}function Dp(e,n){let{name:t,type:a,direction:i}=n,r=t.slice(0,-1)+"Entries";e.prototype[r]=function(o){if(a!=="mixed"&&this.type!=="mixed"&&a!==this.type)return Cn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new H(`Graph.${r}: could not find the "${o}" node in the graph.`);return wp(a==="mixed"?this.type:a,i,s)}}function Lp(e){kp.forEach(n=>{Ap(e,n),Cp(e,n),Rp(e,n),Dp(e,n)})}function ui(e,n,t,a,i){let r=a._nodes.values(),o=a.type,s,l,c,u,d,f,g;for(;s=r.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(c in u){d=u[c];do{if(f=d.target,p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(o!=="directed"){u=l.undirected;for(c in u)if(!(n&&l.key>c)){d=u[c];do{if(f=d.target,f.key!==c&&(f=d.source),p=!0,g=i(l.key,f.key,l.attributes,f.attributes,d.key,d.attributes,d.undirected),e&&g)return d;d=d.next}while(d)}}if(t&&!p&&(g=i(l.key,null,l.attributes,null,null,null,null),e&&g))return null}}function Pp(e,n){let t={key:e};return Ul(n.attributes)||(t.attributes=De({},n.attributes)),t}function Ip(e,n,t){let a={key:n,source:t.source.key,target:t.target.key};return Ul(t.attributes)||(a.attributes=De({},t.attributes)),e==="mixed"&&t.undirected&&(a.undirected=!0),a}function Mp(e){if(!Ie(e))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Ie(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function Np(e){if(!Ie(e))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Ie(e.attributes)||e.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Fp=Gg(),zp=new Set(["directed","undirected","mixed"]),Ol=new Set(["domain","_events","_eventsCount","_maxListeners"]),Gp=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],Op={allowSelfLoops:!0,multi:!1,type:"mixed"};function Bp(e,n,t){if(t&&!Ie(t))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(n=""+n,t=t||{},e._nodes.has(n))throw new Q(`Graph.addNode: the "${n}" node already exist in the graph.`);let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Bl(e,n,t){let a=new e.NodeDataClass(n,t);return e._nodes.set(n,a),e.emit("nodeAdded",{key:n,attributes:t}),a}function Yl(e,n,t,a,i,r,o,s){if(!a&&e.type==="undirected")throw new Q(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new Q(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ie(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(r=""+r,o=""+o,s=s||{},!e.allowSelfLoops&&r===o)throw new Q(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(r),c=e._nodes.get(o);if(!l)throw new H(`Graph.${n}: source node "${r}" not found.`);if(!c)throw new H(`Graph.${n}: target node "${o}" not found.`);let u={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new Q(`Graph.${n}: the "${i}" edge already exists in the graph.`);if(!e.multi&&(a?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new Q(`Graph.${n}: an edge linking "${r}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let d=new Rn(a,i,l,c,s);e._edges.set(i,d);let f=r===o;return a?(l.undirectedDegree++,c.undirectedDegree++,f&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,c.inDegree++,f&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?d.attachMulti():d.attach(),a?e._undirectedSize++:e._directedSize++,u.key=i,e.emit("edgeAdded",u),i}function Wp(e,n,t,a,i,r,o,s,l){if(!a&&e.type==="undirected")throw new Q(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(a&&e.type==="directed")throw new Q(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ie(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}r=""+r,o=""+o;let c;if(l&&(c=s,s=void 0),!e.allowSelfLoops&&r===o)throw new Q(`Graph.${n}: source & target are the same ("${r}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=e._nodes.get(r),d=e._nodes.get(o),f,g;if(!t&&(f=e._edges.get(i),f)){if((f.source.key!==r||f.target.key!==o)&&(!a||f.source.key!==o||f.target.key!==r))throw new Q(`Graph.${n}: inconsistency detected when attempting to merge the "${i}" edge with "${r}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!e.multi&&u&&(g=a?u.undirected[o]:u.out[o]),g){let x=[g.key,!1,!1,!1];if(l?!c:!s)return x;if(l){let b=g.attributes;g.attributes=c(b),e.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else De(g.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return x}s=s||{},l&&c&&(s=c(s));let p={key:null,undirected:a,source:r,target:o,attributes:s};if(t)i=e._edgeKeyGenerator();else if(i=""+i,e._edges.has(i))throw new Q(`Graph.${n}: the "${i}" edge already exists in the graph.`);let y=!1,v=!1;u||(u=Bl(e,r,{}),y=!0,r===o&&(d=u,v=!0)),d||(d=Bl(e,o,{}),v=!0),f=new Rn(a,i,u,d,s),e._edges.set(i,f);let m=r===o;return a?(u.undirectedDegree++,d.undirectedDegree++,m&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,d.inDegree++,m&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?f.attachMulti():f.attach(),a?e._undirectedSize++:e._directedSize++,p.key=i,e.emit("edgeAdded",p),[i,!0,y,v]}function An(e,n){e._edges.delete(n.key);let{source:t,target:a,attributes:i}=n,r=n.undirected,o=t===a;r?(t.undirectedDegree--,a.undirectedDegree--,o&&(t.undirectedLoops--,e._undirectedSelfLoopCount--)):(t.outDegree--,a.inDegree--,o&&(t.directedLoops--,e._directedSelfLoopCount--)),e.multi?n.detachMulti():n.detach(),r?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:n.key,attributes:i,source:t.key,target:a.key,undirected:r})}var he=class e extends Wl.EventEmitter{constructor(n){if(super(),n=De({},Op,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!zp.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let t=n.type==="mixed"?$l:n.type==="directed"?Hl:jl;Qe(this,"NodeDataClass",t);let a="geid_"+Fp()+"_",i=0,r=()=>{let o;do o=a+i++;while(this._edges.has(o));return o};Qe(this,"_attributes",{}),Qe(this,"_nodes",new Map),Qe(this,"_edges",new Map),Qe(this,"_directedSize",0),Qe(this,"_undirectedSize",0),Qe(this,"_directedSelfLoopCount",0),Qe(this,"_undirectedSelfLoopCount",0),Qe(this,"_edgeKeyGenerator",r),Qe(this,"_options",n),Ol.forEach(o=>Qe(this,o,this[o])),ct(this,"order",()=>this._nodes.size),ct(this,"size",()=>this._edges.size),ct(this,"directedSize",()=>this._directedSize),ct(this,"undirectedSize",()=>this._undirectedSize),ct(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),ct(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),ct(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),ct(this,"multi",this._options.multi),ct(this,"type",this._options.type),ct(this,"allowSelfLoops",this._options.allowSelfLoops),ct(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,t){if(this.type==="undirected")return!1;if(arguments.length===1){let a=""+n,i=this._edges.get(a);return!!i&&!i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.out.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,t){if(this.type==="directed")return!1;if(arguments.length===1){let a=""+n,i=this._edges.get(a);return!!i&&i.undirected}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,t){if(arguments.length===1){let a=""+n;return this._edges.has(a)}else if(arguments.length===2){n=""+n,t=""+t;let a=this._nodes.get(n);return a?typeof a.out<"u"&&a.out.hasOwnProperty(t)||typeof a.undirected<"u"&&a.undirected.hasOwnProperty(t):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,t){if(this.type==="undirected")return;if(n=""+n,t=""+t,this.multi)throw new Q("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||void 0;if(i)return i.key}undirectedEdge(n,t){if(this.type==="directed")return;if(n=""+n,t=""+t,this.multi)throw new Q("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let a=this._nodes.get(n);if(!a)throw new H(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let i=a.undirected&&a.undirected[t]||void 0;if(i)return i.key}edge(n,t){if(this.multi)throw new Q("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(t))throw new H(`Graph.edge: could not find the "${t}" target node in the graph.`);let i=a.out&&a.out[t]||a.undirected&&a.undirected[t]||void 0;if(i)return i.key}areDirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in||t in a.out}areOutNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.out}areInNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:t in a.in}areUndirectedNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:t in a.undirected}areNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(t in a.in||t in a.out)||this.type!=="directed"&&t in a.undirected}areInboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.in||this.type!=="directed"&&t in a.undirected}areOutboundNeighbors(n,t){n=""+n,t=""+t;let a=this._nodes.get(n);if(!a)throw new H(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&t in a.out||this.type!=="directed"&&t in a.undirected}inDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree),a}outboundDegree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.outDegree),a}degree(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degree: could not find the "${n}" node in the graph.`);let a=0;return this.type!=="directed"&&(a+=t.undirectedDegree),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree),a}inDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree,i+=t.directedLoops),a-i}outboundDegreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.outDegree,i+=t.directedLoops),a-i}degreeWithoutSelfLoops(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let a=0,i=0;return this.type!=="directed"&&(a+=t.undirectedDegree,i+=t.undirectedLoops*2),this.type!=="undirected"&&(a+=t.inDegree+t.outDegree,i+=t.directedLoops*2),a-i}source(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.source: could not find the "${n}" edge in the graph.`);return t.source.key}target(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.target: could not find the "${n}" edge in the graph.`);return t.target.key}extremities(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(n,t){n=""+n,t=""+t;let a=this._edges.get(t);if(!a)throw new H(`Graph.opposite: could not find the "${t}" edge in the graph.`);let i=a.source.key,r=a.target.key;if(n===i)return r;if(n===r)return i;throw new H(`Graph.opposite: the "${n}" node is not attached to the "${t}" edge (${i}, ${r}).`)}hasExtremity(n,t){n=""+n,t=""+t;let a=this._edges.get(n);if(!a)throw new H(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return a.source.key===t||a.target.key===t}isUndirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return t.undirected}isDirected(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!t.undirected}isSelfLoop(n){n=""+n;let t=this._edges.get(n);if(!t)throw new H(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return t.source===t.target}addNode(n,t){return Bp(this,n,t).key}mergeNode(n,t){if(t&&!Ie(t))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);n=""+n,t=t||{};let a=this._nodes.get(n);return a?(t&&(De(a.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:a.attributes,data:t})),[n,!1]):(a=new this.NodeDataClass(n,t),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:t}),[n,!0])}updateNode(n,t){if(t&&typeof t!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);n=""+n;let a=this._nodes.get(n);if(a){if(t){let r=a.attributes;a.attributes=t(r),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:a.attributes})}return[n,!1]}let i=t?t({}):{};return a=new this.NodeDataClass(n,i),this._nodes.set(n,a),this.emit("nodeAdded",{key:n,attributes:i}),[n,!0]}dropNode(n){n=""+n;let t=this._nodes.get(n);if(!t)throw new H(`Graph.dropNode: could not find the "${n}" node in the graph.`);let a;if(this.type!=="undirected"){for(let i in t.out){a=t.out[i];do An(this,a),a=a.next;while(a)}for(let i in t.in){a=t.in[i];do An(this,a),a=a.next;while(a)}}if(this.type!=="directed")for(let i in t.undirected){a=t.undirected[i];do An(this,a),a=a.next;while(a)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:t.attributes})}dropEdge(n){let t;if(arguments.length>1){let a=""+arguments[0],i=""+arguments[1];if(t=et(this,a,i,this.type),!t)throw new H(`Graph.dropEdge: could not find the "${a}" -> "${i}" edge in the graph.`)}else if(n=""+n,t=this._edges.get(n),!t)throw new H(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return An(this,t),this}dropDirectedEdge(n,t){if(arguments.length<2)throw new Q("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Q("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,t=""+t;let a=et(this,n,t,"directed");if(!a)throw new H(`Graph.dropDirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return An(this,a),this}dropUndirectedEdge(n,t){if(arguments.length<2)throw new Q("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Q("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let a=et(this,n,t,"undirected");if(!a)throw new H(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${t}" edge in the graph.`);return An(this,a),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),t;for(;t=n.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,t){return this._attributes[n]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,t){if(typeof t!="function")throw new q("Graph.updateAttribute: updater should be a function.");let a=this._attributes[n];return this._attributes[n]=t(a),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Ie(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Ie(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return De(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!Gl(t))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._nodes.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,r.attributes=n(r.key,r.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(n,t){if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!Gl(t))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let a=this._edges.values(),i,r,o,s;for(;i=a.next(),i.done!==!0;)r=i.value,o=r.source,s=r.target,r.attributes=n(r.key,r.attributes,o.key,s.key,o.attributes,s.attributes,r.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");ui(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");ui(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");ui(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");ui(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return i.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),a,i,r=new Array(this.order),o=0;for(;a=t.next(),a.done!==!0;)i=a.value,r[o++]=n(i.key,i.attributes);return r}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,n(i.key,i.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new q("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),a,i;for(;a=t.next(),a.done!==!0;)if(i=a.value,!n(i.key,i.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),a,i,r=[];for(;a=t.next(),a.done!==!0;)i=a.value,n(i.key,i.attributes)&&r.push(i.key);return r}reduceNodes(n,t){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let a=t,i=this._nodes.values(),r,o;for(;r=i.next(),r.done!==!0;)o=r.value,a=n(a,o.key,o.attributes);return a}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=n.next();if(t.done)return t;let a=t.value;return{value:{node:a.key,attributes:a.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),t=0;this._nodes.forEach((i,r)=>{n[t++]=Pp(r,i)});let a=new Array(this._edges.size);return t=0,this._edges.forEach((i,r)=>{a[t++]=Ip(this.type,r,i)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:a}}import(n,t=!1){if(n instanceof e)return n.forEachNode((l,c)=>{t?this.mergeNode(l,c):this.addNode(l,c)}),n.forEachEdge((l,c,u,d,f,g,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,u,d,c):this.mergeDirectedEdgeWithKey(l,u,d,c):p?this.addUndirectedEdgeWithKey(l,u,d,c):this.addDirectedEdgeWithKey(l,u,d,c)}),this;if(!Ie(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Ie(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let a,i,r,o,s;if(n.nodes){if(r=n.nodes,!Array.isArray(r))throw new q("Graph.import: invalid nodes. Expecting an array.");for(a=0,i=r.length;a<i;a++){o=r[a],Mp(o);let{key:l,attributes:c}=o;t?this.mergeNode(l,c):this.addNode(l,c)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),r=n.edges,!Array.isArray(r))throw new q("Graph.import: invalid edges. Expecting an array.");for(a=0,i=r.length;a<i;a++){s=r[a],Np(s);let{source:c,target:u,attributes:d,undirected:f=l}=s,g;"key"in s?(g=t?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,c,u,d)):(g=t?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,c,u,d))}}return this}nullCopy(n){let t=new e(De({},this._options,n));return t.replaceAttributes(De({},this.getAttributes())),t}emptyCopy(n){let t=this.nullCopy(n);return this._nodes.forEach((a,i)=>{let r=De({},a.attributes);a=new t.NodeDataClass(i,r),t._nodes.set(i,a)}),t}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new Q(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new Q("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new Q("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(n),a=this._edges.values(),i,r;for(;i=a.next(),i.done!==!0;)r=i.value,Yl(t,"copy",!1,r.undirected,r.key,r.source.key,r.target.key,De({},r.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((r,o)=>{n[o]=r.attributes});let t={},a={};this._edges.forEach((r,o)=>{let s=r.undirected?"--":"->",l="",c=r.source.key,u=r.target.key,d;r.undirected&&c>u&&(d=c,c=u,u=d);let f=`(${c})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof a[f]>"u"?a[f]=0:a[f]++,l+=`${a[f]}. `):l+=`[${o}]: `,l+=f,t[l]=r.attributes});let i={};for(let r in this)this.hasOwnProperty(r)&&!Ol.has(r)&&typeof this[r]!="function"&&typeof r!="symbol"&&(i[r]=this[r]);return i.attributes=this._attributes,i.nodes=n,i.edges=t,Qe(i,"constructor",this.constructor),i}};typeof Symbol<"u"&&(he.prototype[Symbol.for("nodejs.util.inspect.custom")]=he.prototype.inspect);Gp.forEach(e=>{["add","merge","update"].forEach(n=>{let t=e.name(n),a=n==="add"?Yl:Wp;e.generateKey?he.prototype[t]=function(i,r,o){return a(this,t,!0,(e.type||this.type)==="undirected",null,i,r,o,n==="update")}:he.prototype[t]=function(i,r,o,s){return a(this,t,!1,(e.type||this.type)==="undirected",i,r,o,s,n==="update")}})});Yg(he);sp(he);_p(he);Lp(he);var di=class extends he{constructor(n){let t=De({type:"directed"},n);if("multi"in t&&t.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},hi=class extends he{constructor(n){let t=De({type:"undirected"},n);if("multi"in t&&t.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},fi=class extends he{constructor(n){let t=De({multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},gi=class extends he{constructor(n){let t=De({type:"directed",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},pi=class extends he{constructor(n){let t=De({type:"undirected",multi:!0},n);if("multi"in t&&t.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function Dn(e){e.from=function(n,t){let a=De({},n.options,t),i=new e(a);return i.import(n),i}}Dn(he);Dn(di);Dn(hi);Dn(fi);Dn(gi);Dn(pi);he.Graph=he;he.DirectedGraph=di;he.UndirectedGraph=hi;he.MultiGraph=fi;he.MultiDirectedGraph=gi;he.MultiUndirectedGraph=pi;he.InvalidArgumentsGraphError=q;he.NotFoundGraphError=H;he.UsageGraphError=Q;function yi(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function bi(e,n){if(e){if(typeof e=="string")return yi(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?yi(e,n):void 0}}function Up(e){if(Array.isArray(e))return e}function $p(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var a,i,r,o,s=[],l=!0,c=!1;try{if(r=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(a=r.call(t)).done)&&(s.push(a.value),s.length!==n);l=!0);}catch(u){c=!0,i=u}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(c)throw i}}return s}}function Hp(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function se(e,n){return Up(e)||$p(e,n)||bi(e,n)||Hp()}function U(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=bi(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var a=0,i=function(){};return{s:i,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,o=!0,s=!1;return{s:function(){t=t.call(e)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,r=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw r}}}}function He(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function ha(e,n,t){return e[0]=n,e[4]=typeof t=="number"?t:n,e}function ao(e,n){var t=Math.sin(n),a=Math.cos(n);return e[0]=a,e[1]=t,e[3]=-t,e[4]=a,e}function io(e,n,t){return e[6]=n,e[7]=t,e}function Dt(e,n){var t=e[0],a=e[1],i=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=n[0],f=n[1],g=n[2],p=n[3],y=n[4],v=n[5],m=n[6],x=n[7],b=n[8];return e[0]=d*t+f*r+g*l,e[1]=d*a+f*o+g*c,e[2]=d*i+f*s+g*u,e[3]=p*t+y*r+v*l,e[4]=p*a+y*o+v*c,e[5]=p*i+y*s+v*u,e[6]=m*t+x*r+b*l,e[7]=m*a+x*o+b*c,e[8]=m*i+x*s+b*u,e}function xi(e,n){var t=Math.cos(n),a=Math.sin(n);return{x:t*e.x+a*e.y,y:-a*e.x+t*e.y}}function rn(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,a=e[0],i=e[1],r=e[3],o=e[4],s=e[6],l=e[7],c=n.x,u=n.y;return{x:c*a+u*r+s*t,y:c*i+u*o+l*t}}function Zl(e,n){var t=e.height/e.width,a=n.height/n.width;return t<1&&a>1||t>1&&a<1?1:Math.min(Math.max(a,1/a),Math.max(1/t,t))}function Lt(e,n,t,a,i){var r=e.angle,o=e.ratio,s=e.x,l=e.y,c=n.width,u=n.height,d=He(),f=Math.min(c,u)-2*a,g=Zl(n,t);return i?(Dt(d,io(He(),s,l)),Dt(d,ha(He(),o)),Dt(d,ao(He(),r)),Dt(d,ha(He(),c/f/2/g,u/f/2/g))):(Dt(d,ha(He(),2*(f/c)*g,2*(f/u)*g)),Dt(d,ao(He(),-r)),Dt(d,ha(He(),1/o)),Dt(d,io(He(),-s,-l))),d}function ro(e,n,t){var a=rn(e,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),i=a.x,r=a.y;return 1/Math.sqrt(Math.pow(i,2)+Math.pow(r,2))/t.width}function Si(e,n,t,a,i){var r=Math.floor(n/i*a),o=Math.floor(e.drawingBufferHeight/i-t/i*a);return[r,o]}var Ln={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Jl=new Int8Array(4),vi=new Int32Array(Jl.buffer,0,1),Ql=new Float32Array(Jl.buffer,0,1),jp=/^\s*rgba?\s*\(/,Vp=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function fa(e){var n=0,t=0,a=0,i=1,r=e.toLowerCase();if(r==="transparent")return{r:0,g:0,b:0,a:0};if(r in Ln)return fa(Ln[r]);if(e[0]==="#")e.length===4?(n=parseInt(e.charAt(1)+e.charAt(1),16),t=parseInt(e.charAt(2)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(3),16)):(n=parseInt(e.charAt(1)+e.charAt(2),16),t=parseInt(e.charAt(3)+e.charAt(4),16),a=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(i=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(jp.test(e)){var o=e.match(Vp);o&&(n=+o[1],t=+o[2],a=+o[3],o[4]&&(i=+o[4]))}return{r:n,g:t,b:a,a:i}}function ga(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=fa(e),a=t.r,i=t.g,r=t.b,o=t.a;return n?[a/255*o,i/255*o,r/255*o,o]:[a/255,i/255,r/255,o]}var Pn={};for(da in Ln)Pn[da]=je(Ln[da]),Pn[Ln[da]]=Pn[da];var da;function ec(e,n,t,a,i){return vi[0]=a<<24|t<<16|n<<8|e,i&&(vi[0]=vi[0]&4278190079),Ql[0]}function je(e){if(e=e.toLowerCase(),typeof Pn[e]<"u")return Pn[e];var n=fa(e),t=n.r,a=n.g,i=n.b,r=n.a;r=r*255|0;var o=ec(t,a,i,r,!0);return Pn[e]=o,o}function Pt(e,n){Ql[0]=je(e);var t=vi[0];n&&(t=t|16777216);var a=t&255,i=t>>8&255,r=t>>16&255,o=t>>24&255;return[a,i,r,o]}function on(e){var n=e>>>8&255,t=e>>>16&255,a=e>>>24&255,i=e&255;return(i<<24|a<<16|t<<8|n)>>>0}function Ti(e,n,t,a){return(t<<24|n<<16|e<<8|a)>>>0}function oo(e,n,t,a,i,r){var o=Si(e,t,a,i,r),s=se(o,2),l=s[0],c=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(l,c,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var d=se(u,4),f=d[0],g=d[1],p=d[2],y=d[3];return[f,g,p,y]}function so(e){var n=fa(e),t=n.r,a=n.g,i=n.b,r=n.a,o=(t/255).toFixed(6),s=(a/255).toFixed(6),l=(i/255).toFixed(6),c=r.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(c,")")}function qp(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function ac(e){var n=qp(e,"string");return typeof n=="symbol"?n:n+""}function D(e,n,t){return(n=ac(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function tc(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function $(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?tc(Object(t),!0).forEach(function(a){D(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):tc(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function ie(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function nc(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,ac(a.key),a)}}function re(e,n,t){return n&&nc(e.prototype,n),t&&nc(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function sn(e){return sn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},sn(e)}function ic(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(ic=function(){return!!e})()}function Kp(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Xp(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Kp(e)}function be(e,n,t){return n=sn(n),Xp(e,ic()?Reflect.construct(n,t||[],sn(e).constructor):n.apply(e,t))}function lo(e,n){return lo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},lo(e,n)}function xe(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&lo(e,n)}function Yp(e){if(Array.isArray(e))return yi(e)}function Zp(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Jp(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Z(e){return Yp(e)||Zp(e)||bi(e)||Jp()}function ae(e){"@babel/helpers - typeof";return ae=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ae(e)}function ut(e){return ae(e)==="object"&&e!==null&&"attribute"in e}function Ot(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function pa(e){var n,t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,i=(n=e?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!ut(i)){var r=i,o=`
vec4 layer_fill() {
  return `.concat(so(r),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=i.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:a,normalized:!0,source:s}],glsl:l}}function ma(e,n){if(typeof e=="string"){var t=ga(e).map(function(c){return c.toFixed(6)}),a=se(t,4),i=a[0],r=a[1],o=a[2],s=a[3];return{glsl:"vec4(".concat(i,", ").concat(r,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Bt(e){var n=e?.color;if(n===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var a=ma(n,"plainColor"),i=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(a.glsl,`;
}
`);return{name:"plain",glsl:i,uniforms:[],attributes:a.attributes,needsNodeColors:a.needsNodeColors}}function va(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function ya(e){var n=e??{},t=n.segments,a=t===void 0?32:t,i=`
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
`;return{name:"loop",segments:a,glsl:i,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var uc=$e(Gt());function rc(e){return ae(e)==="object"&&"glsl"in e&&!("attributes"in e)}function oc(e){return ae(e)==="object"&&"glsl"in e&&!("attributes"in e)}var ba={shapes:[Ot()],variables:{},layers:[pa()],label:{},backdrop:{},labelAttachments:{}},In={paths:[va(),ya()],extremities:[],variables:{},layers:[Bt()],defaultHead:"none",defaultTail:"none",label:{}},_i=["nodes","topNodes"],ki=["edges","topEdges"],Ei=[].concat(ki,_i),sc={nodes:ba,edges:In,depthLayers:Z(Ei)};var Qp=function(n){return n},em=function(n){return n*n},tm=function(n){return n*(2-n)},nm=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},am=function(n){return n*n*n},im=function(n){return--n*n*n+1},rm=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},om=function(n){return n===0?0:Math.pow(2,10*(n-1))},sm=function(n){return n===1?1:1-Math.pow(2,-10*n)},lm=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},co={linear:Qp,quadraticIn:em,quadraticOut:tm,quadraticInOut:nm,cubicIn:am,cubicOut:im,cubicInOut:rm,exponentialIn:om,exponentialOut:sm,exponentialInOut:lm};function wi(e){return e?typeof e=="function"?e:co[e]:co.linear}function ho(e){return ae(e)==="object"&&e!==null&&"attribute"in e}function dc(e){return typeof e=="function"}function hc(e){return ae(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function fc(e){return ae(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function gc(e){return ae(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var cm={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},um={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},dm={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function pc(e){return $($({},cm),e)}function mc(e){return $($({},um),e)}function fo(e){return $($({},dm),e)}var hm={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},fm={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Ci={nodes:$($({},hm),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:$($({},fm),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function gm(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function pm(e){return"dict"in e}function Ri(e,n){return typeof e=="string"?n[e]===!0:Array.isArray(e)?e.every(function(t){return n[t]===!0}):ae(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function mm(e,n){var t=n[e.attribute];return t===void 0?e.defaultValue:t}function vm(e,n,t){var a,i,r,o,s=n[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var c=(a=e.minValue)!==null&&a!==void 0?a:l,u=(i=e.maxValue)!==null&&i!==void 0?i:l;if(u===c){var d;return(d=e.min)!==null&&d!==void 0?d:l}var f=(l-c)/(u-c);f=Math.max(0,Math.min(1,f));var g=wi(e.easing);f=g(f);var p=(r=e.min)!==null&&r!==void 0?r:0,y=(o=e.max)!==null&&o!==void 0?o:1;return p+f*(y-p)}function ym(e,n){var t=n[e.attribute];if(t===void 0)return e.defaultValue;var a=String(t);return a in e.dict?e.dict[a]:e.defaultValue}function bm(e,n,t){return pm(e)?ym(e,n):gm(e)?vm(e,n):mm(e,n)}function vc(e,n){return typeof e=="string"?!!n[e]:Array.isArray(e)?e.every(function(t){return!!n[t]}):ae(e)==="object"&&e!==null?Object.entries(e).every(function(t){var a=se(t,2),i=a[0],r=a[1];return n[i]===r}):!1}function Ai(e,n,t,a,i,r){if(e==null)return r;if(ae(e)!=="object"&&typeof e!="function")return e;if(hc(e)){var o=e.when(n,t,a,i)?e.then:e.else;return o===void 0?r:Ai(o,n,t,a,i,r)}if(fc(e)){var s=Ri(e.whenState,t)?e.then:e.else;return s===void 0?r:Ai(s,n,t,a,i,r)}if(gc(e)){var l=vc(e.whenData,n)?e.then:e.else;return l===void 0?r:Ai(l,n,t,a,i,r)}if(dc(e)){var c=e(n,t,a,i);return c??r}if(ho(e)){var u=bm(e,n);return u??r}return e}function dt(e){if(e==null)return"static";if(hc(e))return"graph-state";if(fc(e)){var n=dt(e.then),t=e.else!==void 0?dt(e.else):"static";return tt("item-state",tt(n,t))}if(gc(e)){var a=dt(e.then),i=e.else!==void 0?dt(e.else):"static";return tt(a,i)}return dc(e)?"graph-state":(ho(e),"static")}function tt(e,n){return e==="graph-state"||n==="graph-state"?"graph-state":e==="item-state"||n==="item-state"?"item-state":"static"}function go(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(e)?e:[e],t="static",a=null,i=null,r=U(n),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,c=0,u=Object.values(l);c<u.length;c++)for(var d=u[c],f=0,g=Object.values(d);f<g.length;f++){var p=g[f];t=tt(t,dt(p))}else if("matchState"in s&&"cases"in s){t=tt(t,"item-state");for(var y=s.cases,v=0,m=Object.values(y);v<m.length;v++)for(var x=m[v],b=0,_=Object.values(x);b<_.length;b++){var S=_[b];t=tt(t,dt(S))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=tt(t,"item-state");var k=s.then;if(k&&ae(k)==="object")for(var w=0,E=Object.values(k);w<E.length;w++){var T=E[w];t=tt(t,dt(T))}var R=s.else;if(R&&ae(R)==="object")for(var I=0,C=Object.values(R);I<C.length;I++){var L=C[I];t=tt(t,dt(L))}}else if("whenData"in s){var A=s.then;if(A&&ae(A)==="object")for(var M=0,G=Object.values(A);M<G.length;M++){var z=G[M];t=tt(t,dt(z))}var N=s.else;if(N&&ae(N)==="object")for(var F=0,W=Object.values(N);F<W.length;F++){var K=W[F];t=tt(t,dt(K))}}else for(var V=0,te=Object.entries(s);V<te.length;V++){var J=se(te[V],2),ee=J[0],lt=J[1];if(!mo.has(ee)&&(t=tt(t,dt(lt)),(ee==="x"||ee==="y")&&ho(lt))){var We=lt.attribute;ee==="x"&&!a&&(a=We),ee==="y"&&!i&&(i=We)}}}}catch(At){r.e(At)}finally{r.f()}return{dependency:t,xAttribute:a,yAttribute:i}}var It={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},po={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},mo=new Set(["when","whenState","whenData","then","else"]),lc=Object.keys(It),xm=Object.values(It),cc=Object.keys(po),Sm=Object.values(po);function Mn(e,n,t,a,i,r,o){for(var s in n){var l;if(!mo.has(s)){var c=(l=e[s])!==null&&l!==void 0?l:o[s];e[s]=Ai(n[s],t,a,i,r,c)}}"depth"in n&&!("labelDepth"in n)&&(e.labelDepth=e.depth)}function yc(e,n,t,a,i,r,o){var s=U(n),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if("matchData"in c&&"cases"in c){var u,d=String((u=t[c.matchData])!==null&&u!==void 0?u:""),f=c.cases;d in f&&Mn(e,f[d],t,a,i,r,o)}else if("matchState"in c&&"cases"in c){var g,p=String((g=a[c.matchState])!==null&&g!==void 0?g:""),y=c.cases;p in y&&Mn(e,y[p],t,a,i,r,o)}else if("when"in c&&"then"in c){var v=c.when;if(!v(t,a,i,r))continue;Mn(e,c.then,t,a,i,r,o)}else if("whenState"in c&&"then"in c){if(!Ri(c.whenState,a))continue;Mn(e,c.then,t,a,i,r,o)}else if("whenData"in c&&"then"in c){if(!vc(c.whenData,t))continue;Mn(e,c.then,t,a,i,r,o)}else Mn(e,c,t,a,i,r,o)}}catch(m){s.e(m)}finally{s.f()}}function vo(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=lc.length;l<c;l++)s[lc[l]]=xm[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,d,f,g,p;return s.x=(u=n.x)!==null&&u!==void 0?u:0,s.y=(d=n.y)!==null&&d!==void 0?d:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(p=n.label)!==null&&p!==void 0?p:"",o}var y=Array.isArray(e)?e:[e];return yc(s,y,n,t,a,i,It),o}function yo(e,n,t,a,i,r){for(var o=r||{},s=o,l=0,c=cc.length;l<c;l++)s[cc[l]]=Sm[l];if(!e){var u,d,f;return o.size=(u=n.size)!==null&&u!==void 0?u:1,o.color=(d=n.color)!==null&&d!==void 0?d:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(e)?e:[e];return yc(s,g,n,t,a,i,po),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function Tm(e,n,t){var a,i;if(e==null)return t;if(typeof e=="function")return(a=e(n))!==null&&a!==void 0?a:t;if(ae(e)==="object"&&"when"in e){var r,o=e,s=o.when(n),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(r=l(n))!==null&&r!==void 0?r:t:l??t}if(ae(e)==="object"&&"whenState"in e){var c,u=e,d=Ri(u.whenState,n),f=d?u.then:u.else;return f===void 0?t:typeof f=="function"?(c=f(n))!==null&&c!==void 0?c:t:f??t}return(i=e)!==null&&i!==void 0?i:t}function bo(e,n){var t={};if(!e)return t;var a=Array.isArray(e)?e:[e],i=U(a),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&ae(l)==="object"&&uo(t,l,n)}else if("whenState"in o&&"then"in o){var c=Ri(o.whenState,n),u=c?o.then:o.else;u&&ae(u)==="object"&&uo(t,u,n)}else uo(t,o,n)}}catch(d){i.e(d)}finally{i.f()}return t}function uo(e,n,t){for(var a=0,i=Object.entries(n);a<i.length;a++){var r=se(i[a],2),o=r[0],s=r[1];mo.has(o)||(e[o]=Tm(s,t))}}var Di=(function(e){function n(){var t;return ie(this,n),t=be(this,n),t.rawEmitter=t,t}return xe(n,e),re(n)})(uc.EventEmitter);var bc=sc;function xo(e,n){var t=n.size;if(t!==0){var a=e.length;e.length+=t;var i=0;n.forEach(function(r){e[a+i]=r,i++})}}function xc(e){e=e||{};for(var n=0,t=arguments.length<=1?0:arguments.length-1;n<t;n++){var a=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];a&&Object.assign(e,a)}return e}function Nn(e,n){for(var t in n)if(Object.prototype.hasOwnProperty.call(n,t)&&n[t]!==e[t])return!0;return!1}function Sc(e,n){var t=e,a=n;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==a[i])return!1;for(var r in a)if(Object.prototype.hasOwnProperty.call(a,r)&&a[r]!==t[r])return!1;return!0}function ln(e,n,t){t?e.add(n):e.delete(n)}var _c=$e(cn());var kc={easing:"quadraticInOut",duration:150};function Wt(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function So(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function Li(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function To(e,n,t){var a=e[n];if(a)for(var i=0;i<a.length;i++){var r=a[i];if(!(t<r.offset||t>=r.offset+r.count)){if(r.count===1)a.splice(i,1);else if(t===r.offset)r.offset++,r.count--;else if(t===r.offset+r.count-1)r.count--;else{var o=t+1,s=r.offset+r.count-o;r.count=t-r.offset,a.splice(i+1,0,{offset:o,count:s})}return}}}function _o(e,n,t){if(!e[n]){e[n]=[{offset:t,count:1}];return}for(var a=e[n],i=a.length,r=0;r<a.length;r++)if(t<a[r].offset){i=r;break}var o=i>0?a[i-1]:null,s=i<a.length?a[i]:null,l=o&&o.offset+o.count===t,c=s&&t+1===s.offset;l&&c?(o.count+=1+s.count,a.splice(i,1)):l?o.count++:c?(s.offset--,s.count++):a.splice(i,0,{offset:t,count:1})}function Ec(e){if(!(0,_c.default)(e))throw new Error("Sigma: invalid graph instance.")}function Pi(e){var n=se(e.x,2),t=n[0],a=n[1],i=se(e.y,2),r=i[0],o=i[1],s=Math.max(a-t,o-r),l=(a+t)/2,c=(o+r)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(c)&&(c=0);var u=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-c)/s}};return u.applyTo=function(d){d.x=.5+(d.x-l)/s,d.y=.5+(d.y-c)/s},u.inverse=function(d){return{x:l+s*(d.x-.5),y:c+s*(d.y-.5)}},u.ratio=s,u}var Ii={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Mi(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=e.minCameraRatio,t=e.maxCameraRatio;if(typeof n=="number"&&typeof t=="number"&&t<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function wc(e){return xc({},Ii,e)}var _m=new Set(["italic","oblique"]),km=new Set(["bold","bolder","lighter"]);function Ni(e){for(var n="normal",t="normal",a=e.trim(),i=a.split(/\s+/),r=0,o=0;o<i.length;o++){var s=i[o].toLowerCase();if(_m.has(s))t=s,r=o+1;else if(km.has(s)||/^\d{3}$/.test(s))n=s,r=o+1;else if(s==="normal")r=o+1;else break}var l=i.slice(r).join(" ");return{family:l||a,weight:n,style:t}}function Fn(e,n,t){var a=document.createElement(e);if(n)for(var i in n)a.style[i]=n[i];if(t)for(var r in t)a.setAttribute(r,t[r]);return a}function xa(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var Ic=$e(Gt());function Em(e){var n=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,t=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!n&&!t)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function Wi(e){var n=0;return e.forEach(function(t){return n+=Em(t)}),n}function Mc(e,n,t){var a=e==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,i=n.createShader(a);if(i===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(i,t),n.compileShader(i);var r=n.getShaderParameter(i,n.COMPILE_STATUS);if(!r){var o=n.getShaderInfoLog(i);throw n.deleteShader(i),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return i}function $i(e,n){return Mc("VERTEX",e,n)}function Hi(e,n){return Mc("FRAGMENT",e,n)}function ji(e,n){var t=e.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var a,i;for(a=0,i=n.length;a<i;a++)e.attachShader(t,n[a]);e.linkProgram(t);var r=e.getProgramParameter(t,e.LINK_STATUS);if(!r){var o=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error("loadProgram: error while linking the program: ".concat(o))}return t}function ko(e){var n=e.gl,t=e.buffer,a=e.program,i=e.vertexShader,r=e.fragmentShader;n.deleteShader(i),n.deleteShader(r),n.deleteProgram(a),n.deleteBuffer(t)}function le(e){return e%1===0?e.toFixed(1):e.toString()}var Ui=new Map,Nc=new Map,wm=0;function Co(e,n){var t,a=(t=e.variables)===null||t===void 0||(t=t[n.source||n.name.replace(/^a_/,"")])===null||t===void 0?void 0:t.default,i=typeof a=="number"?a:typeof n.defaultValue=="number"?n.defaultValue:0;return le(i)}function Ea(e,n,t){var a,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},r=[n,t].concat(Z(e.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return le((s=o.value)!==null&&s!==void 0?s:0)})),Z(((a=e.attributes)!==null&&a!==void 0?a:[]).map(i)));return"sdf_".concat(e.name,"(").concat(r.join(", "),")")}function Am(e){var n,t=e.name,a=e.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),i=((n=e.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(Co(e,o))}),r=[].concat(Z(a),Z(i));return r.length>0&&(t+="#"+r.join("#")),t}function Fc(e){var n=Am(e);if(!Ui.has(n)){var t={},a=U(e.uniforms),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.type==="float"&&r.value!==void 0&&(t[r.name]=r.value)}}catch(o){a.e(o)}finally{a.f()}Ui.set(n,{shape:e,uniformValues:t,slug:n}),Nc.set(n,wm++)}return n}function Gn(e){var n;return(n=Nc.get(e))!==null&&n!==void 0?n:-1}function zc(e){var n=[],t=new Set,a=new Set,i=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,r=U(e),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;if(!a.has(s.name)){a.add(s.name);var l=s.glsl;i.test(l)&&(t.has("rotate2D")?l=l.replace(i,""):t.add("rotate2D")),n.push(l)}}}catch(c){r.e(c)}finally{r.f()}return n.join(`
`)}function Gc(){return zc(Array.from(Ui.values()).map(function(e){return e.shape}))}function Oc(e){var n=Array.from(Ui.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var t=n.map(function(a,i){var r=se(a,2),o=r[0],s=r[1].shape,l=Ea(s,"uv","size",function(c){var u=c.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Co(s,c)});return"    case ".concat(i,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return length(uv) - size;
  }
}
`)}function Vi(e){return zc(e)}function On(e){return Z(new Map(e.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Bc(e,n){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var t=function(d){return Ea(d,"uv","size")},a=function(d){var f,g;return(f=d.inradiusFactorGLSL)!==null&&f!==void 0?f:le((g=d.inradiusFactor)!==null&&g!==void 0?g:1)};if(e.length===1){var i=e[0];return`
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
`)}var dn={right:0,left:1,above:2,below:3,over:4},hn=5,qi=3,Ro=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Bn=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,Do=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Wc=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Uc=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,$c=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Hc=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Lo=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Ki=2,yt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ki,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Ht=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ki,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),jc=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Ki,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),fn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Vc(e,n){var t=function(o){return Ea(o,"uv","size")};if(e.length===1)return{code:Ac(t(e[0])),multiShape:!1};var a=e.map(function(r,o){return"    case ".concat(n?n[o]:o,": return ").concat(t(r),";")}).join(`
`),i=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return `).concat(t(e[0]),`;
  }
}
int g_shapeId;
`).concat(Ac("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:i,multiShape:!0}}function Ac(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function Cm(e,n){for(;!{}.hasOwnProperty.call(e,n)&&(e=sn(e))!==null;);return e}function Eo(){return Eo=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,n,t){var a=Cm(e,n);if(a){var i=Object.getOwnPropertyDescriptor(a,n);return i.get?i.get.call(arguments.length<3?e:t):i.value}},Eo.apply(null,arguments)}function Le(e,n,t,a){var i=Eo(sn(1&a?e.prototype:e),n,t);return 2&a&&typeof i=="function"?function(r){return i.apply(t,r)}:i}var Rm=1024,Dm=1.5,qc=-1,wa=(function(){function e(n,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Rm;ie(this,e),D(this,"texture",null),D(this,"dirty",!1),D(this,"dirtyRangeStart",1/0),D(this,"dirtyRangeEnd",-1),D(this,"indexMap",new Map),D(this,"freeIndices",[]),D(this,"nextIndex",0),this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(a);var i=this.computeTextureDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return re(e,[{key:"computeTextureDimensions",value:function(t){var a=t*this.TEXELS_PER_ITEM,i=Math.min(a,this.maxTextureSize),r=Math.ceil(a/i);return{width:i,height:r}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var a=this.roundUpToPowerOfTwo(Math.ceil(t*Dm)),i=this.gl,r=this.computeTextureDimensions(a),o=new Float32Array(r.width*r.height*4);o.set(this.data),this.texture&&i.deleteTexture(this.texture),this.data=o,this.capacity=a,this.textureWidth=r.width,this.textureHeight=r.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var a=this.indexMap.get(t);if(a!==void 0)return a;var i;return this.freeIndices.length>0?i=this.freeIndices.pop():(i=this.nextIndex++,i>=this.capacity&&this.resize(i+1)),this.indexMap.set(t,i),i}},{key:"free",value:function(t){var a=this.indexMap.get(t);if(a!==void 0){this.indexMap.delete(t),this.freeIndices.push(a);for(var i=a*this.TEXELS_PER_ITEM*4,r=0;r<this.TEXELS_PER_ITEM*4;r++)this.data[i+r]=0;this.markDirty(a)}}},{key:"getIndex",value:function(t){var a;return(a=this.indexMap.get(t))!==null&&a!==void 0?a:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,a=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var i=this.dirtyRangeStart*this.TEXELS_PER_ITEM,r=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(i<r)for(var o=Math.floor(i/a),s=Math.floor((r-1)/a),l=o;l<=s;l++){var c=l*a,u=Math.min(c+a,this.capacity*this.TEXELS_PER_ITEM),d=Math.max(i,c),f=Math.min(r,u);if(d<f){var g=d-c,p=f-d,y=this.data.subarray(d*4,f*4);t.texSubImage2D(t.TEXTURE_2D,0,g,l,p,1,t.RGBA,t.FLOAT,y)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function nt(e){var n={},t={},a=0,i=U(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");u in n||(n[u]=a,t[u]=c,a+=c.size)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){i.e(d)}finally{i.f()}return{floatsPerItem:a,texelsPerItem:Math.max(1,Math.ceil(a/4)),offsets:n,specs:t}}var Xi=(function(e){function n(t,a,i){var r;return ie(this,n),r=be(this,n,[t,a.texelsPerItem,i]),r.floatsPerItem=a.floatsPerItem,r}return xe(n,e),re(n,[{key:"updateAllAttributes",value:function(a,i){var r=this.indexMap.get(a);r===void 0&&(r=this.allocate(a));for(var o=r*this.TEXELS_PER_ITEM*4,s=Math.min(i.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=i[l];this.markDirty(r)}},{key:"updateAllAttributesAtRow",value:function(a,i){a>=this.capacity&&this.resize(a+1);for(var r=a*this.TEXELS_PER_ITEM*4,o=Math.min(i.length,this.floatsPerItem),s=0;s<o;s++)this.data[r+s]=i[s];this.markDirty(a)}}])})(wa);function Yi(e,n,t){for(var a=[],i=new Set,r=0;r<e.length;r++){var o=e[r],s=U(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.name.replace(/^a_/,"");if(!i.has(u)){i.add(u);var d=n.offsets[u];if(d!==void 0){var f=t?.get(r);a.push({sourceKey:c.source||u,packedOffset:d,size:c.size,isColor:c.size===4&&!!c.normalized,defaultNum:typeof c.defaultValue=="number"?c.defaultValue:c.defaultValue===!0?1:0,defaultColor:typeof c.defaultValue=="string"?c.defaultValue:"",sourceIndex:r,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return a}function Zi(e,n,t,a,i,r){t.fill(0);for(var o=0,s=e.length;o<s;o++){var l=e[o],c=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var d=i.get(l.sourceIndex-r);u=d.getAttributeData(n,l.sourceKey),u===null&&(u=n[l.sourceKey])}else u=n[l.sourceKey];if(l.isColor){var f=typeof u=="string"?u:l.defaultColor||a,g=Pt(f),p=se(g,4),y=p[0],v=p[1],m=p[2],x=p[3];t[c]=y/255,t[c+1]=v/255,t[c+2]=m/255,t[c+3]=x/255}else if(l.size===1)t[c]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var b=Array.isArray(u)?u:null;if(b)for(var _=0;_<l.size;_++){var S;t[c+_]=(S=b[_])!==null&&S!==void 0?S:0}}}}var Fi=["r","g","b","a"];function zn(e,n){var t=e.offsets,a=e.specs,i=e.texelsPerItem,r=e.floatsPerItem,o=Object.keys(t);if(o.length===0||r===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,c=n.textureWidthUniform,u=n.textureSamplerUniform,d=n.outputPrefix,f=d===void 0?"v_":d,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var p=0;p<i;p++)g.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(c,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(c,");")),g.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));g.push("");for(var y=[],v=function(){var _=x[m],S=a[_],k=t[_],w=Math.floor(k/4),E=k%4,T="".concat(s,"Texel").concat(w),R="".concat(s,"Texel").concat(w+1),I="".concat(s,"Fetched_").concat(_);if(S.size===1)g.push("  float ".concat(I," = ").concat(T,".").concat(Fi[E],";"));else if(S.size===4&&E===0)g.push("  vec4 ".concat(I," = ").concat(T,";"));else{var C=E+S.size;if(C<=4){var L="vec".concat(S.size),A=Fi.slice(E,C).join("");g.push("  ".concat(L," ").concat(I," = ").concat(T,".").concat(A,";"))}else{var M=S.size===4?"vec4":"vec".concat(S.size),G=Fi.slice(E).map(function(F){return"".concat(T,".").concat(F)}),z=Fi.slice(0,C-4).map(function(F){return"".concat(R,".").concat(F)}),N=[].concat(Z(G),Z(z)).join(", ");g.push("  ".concat(M," ").concat(I," = ").concat(M,"(").concat(N,");"))}}y.push("  ".concat(f).concat(_," = ").concat(I,";"))},m=0,x=o;m<x.length;m++)v();return{fetchCode:g.join(`
`),varyingAssignments:y.join(`
`)}}function Po(e,n,t){if(!(!n||t.type==="sampler2D"))switch(t.type){case"float":e.uniform1f(n,t.value);break;case"int":case"bool":e.uniform1i(n,t.value);break;case"vec2":e.uniform2fv(n,t.value);break;case"vec3":e.uniform3fv(n,t.value);break;case"vec4":e.uniform4fv(n,t.value);break;case"mat3":e.uniformMatrix3fv(n,!1,t.value);break;case"mat4":e.uniformMatrix4fv(n,!1,t.value);break}}var Lm=D(D(D(D(D(D(D(D({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function zi(e){var n=e.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+e.slice(n[1].length):`#define PICKING_MODE
`+e}var jt=(function(){function e(n,t,a){ie(this,e),D(this,"floats",new Float32Array),D(this,"ints",new Uint32Array),D(this,"constantArray",new Float32Array),D(this,"capacity",0),D(this,"verticesCount",0),D(this,"bufferGeneration",0),D(this,"uploadedGeneration",new Map),D(this,"constantBufferGeneration",0),D(this,"uploadedConstantGeneration",new Map),D(this,"renderOffset",0),D(this,"renderCount",-1),D(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),D(this,"shadersLogged",!1),D(this,"pickProgram",null);var i=this.getDefinition();if(this.VERTICES=i.VERTICES,this.VERTEX_SHADER_SOURCE=i.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=i.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=i.UNIFORMS,this.ATTRIBUTES=i.ATTRIBUTES,this.METHOD=i.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in i?i.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in i?i.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in i,this.ATTRIBUTES_ITEMS_COUNT=Wi(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=a,this.normalProgram=this.getProgramInfo("normal",n,i.VERTEX_SHADER_SOURCE,i.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,zi(i.VERTEX_SHADER_SOURCE),zi(i.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var r=Wi(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*r);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==r)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(r,")"));for(var l=0;l<s.length;l++)this.constantArray[o*r+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return re(e,[{key:"kill",value:function(){ko(this.normalProgram),this.pickProgram&&ko(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,a,i,r,o){var s=a.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=$i(a,i),c=Hi(a,r),u=ji(a,[l,c]),d={};this.UNIFORMS.forEach(function(p){var y=a.getUniformLocation(u,p);y&&(d[p]=y)});var f={};this.ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){f[p.name]=a.getAttribLocation(u,p.name)}),g=a.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:u,gl:a,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:d,attributeLocations:f,isPicking:t==="pick",vertexShader:l,fragmentShader:c}}},{key:"bindProgram",value:function(t){var a=this,i=0,r=t.gl,o=t.buffer;if(this.isInstanced){if(r.bindBuffer(r.ARRAY_BUFFER,t.constantBuffer),i=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;r.bufferData(r.ARRAY_BUFFER,this.constantArray,r.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(r.bindBuffer(r.ARRAY_BUFFER,t.buffer),i=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var c;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(c=this.renderer)!==null&&c!==void 0&&c.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(r.bindBuffer(r.ARRAY_BUFFER,o),i=0,this.ATTRIBUTES.forEach(function(u){return i+=a.bindAttribute(u,t,i)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;r.bufferData(r.ARRAY_BUFFER,this.floats,r.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}r.bindBuffer(r.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var a=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!1)}),this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t,!0)})):this.ATTRIBUTES.forEach(function(i){return a.unbindAttribute(i,t)})}},{key:"bindAttribute",value:function(t,a,i,r){var o=Lm[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=a.attributeLocations[t.name],l=a.gl;if(s!==-1){l.enableVertexAttribArray(s);var c=this.isInstanced?(r?this.ATTRIBUTES_ITEMS_COUNT:Wi(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,c,i),this.isInstanced&&r&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,a,i){var r=a.attributeLocations[t.name],o=a.gl;r!==-1&&(o.disableVertexAttribArray(r),this.isInstanced&&i&&o.vertexAttribDivisor(r,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,a){var i;Po(a.gl,(i=a.uniformLocations[t.name])!==null&&i!==void 0?i:null,t)}},{key:"renderProgram",value:function(t,a){var i=a.gl,r=a.program,o=a.isPicking;o?i.disable(i.BLEND):i.enable(i.BLEND),i.useProgram(r),this.setUniforms(t,a),this.drawWebGL(this.METHOD,a)}},{key:"render",value:function(t,a,i){var r;if(!this.shadersLogged&&(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:zi(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:zi(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=a??0,this.renderCount=i??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,a){var i,r=a.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?r.drawArraysInstanced(t,0,this.VERTICES,o):r.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),Vt=2,Aa=7,Kc={below:0,above:1,left:2,right:3};function Pm(){var e=`#version 300 es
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

`.concat(yt,`
`).concat(Ht,`
`).concat(fn,`
`).concat(Lo,`
`).concat(Bn,`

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
  float gap = `).concat(Vt.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return e}var Im=`#version 300 es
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
`;function Mm(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:hn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=Pm(),d=Im,f=(function(g){function p(){var y;ie(this,p);for(var v=arguments.length,m=new Array(v),x=0;x<v;x++)m[x]=arguments[x];return y=be(this,p,[].concat(m)),D(y,"totalCount",0),D(y,"bufferCapacity",0),y}return xe(p,g),re(p,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,m=v.FLOAT,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:d,METHOD:x,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(v,m){var x=this.floats,b=v*this.STRIDE;x[b++]=m.nodeIndex,x[b++]=m.atlasX,x[b++]=m.atlasY,x[b++]=m.atlasW,x[b++]=m.atlasH,x[b++]=m.attachWidth,x[b++]=m.attachHeight,x[b++]=m.positionMode,x[b++]=m.attachmentPlacement,x[b++]=m.labelWidth,x[b++]=m.labelHeight,x[b++]=m.textHeight,x[b++]=m.labelAngle}},{key:"setUniforms",value:function(v,m){var x=m.gl,b=m.uniformLocations;x.uniformMatrix3fv(b.u_matrix,!1,v.matrix),x.uniform2f(b.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),x.uniform1f(b.u_labelPixelSnapping,v.labelPixelSnapping),x.uniform1f(b.u_sizeRatio,v.sizeRatio),x.uniform1f(b.u_correctionRatio,v.correctionRatio),x.uniform1f(b.u_cameraAngle,v.cameraAngle),x.uniform1f(b.u_pixelRatio,v.pixelRatio),x.uniform1f(b.u_labelMargin,p.labelMargin),x.uniform1f(b.u_zoomLabelSizeRatio,1/c(v.zoomRatio)),x.uniform1i(b.u_nodeDataTexture,v.nodeDataTextureUnit),x.uniform1i(b.u_nodeDataTextureWidth,v.nodeDataTextureWidth),x.uniform1i(b.u_nodeFrameTexture,v.nodeFrameTextureUnit),x.uniform1i(b.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),x.uniform1i(b.u_atlasTexture,Aa)}},{key:"reallocateAttachments",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),Le(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,m){var x=m.gl;this.totalCount!==0&&x.drawArraysInstanced(v,0,this.VERTICES,this.totalCount)}}])})(jt);return D(f,"labelMargin",l),new f(e,n,t)}var Ut=5;function Ji(e,n){return[].concat(Z(n),Z(e.map(function(t){var a;return{attributes:(a=t.attributes)!==null&&a!==void 0?a:[]}})))}function Wn(e,n){var t=nt(Ji(e,n)),a=new Set(e.flatMap(function(c){var u;return(u=c.attributes)!==null&&u!==void 0?u:[]}).map(function(c){return c.name.replace(/^a_/,"")})),i={},r={},o=U(a),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;i[l]=t.offsets[l],r[l]=t.specs[l]}}catch(c){o.e(c)}finally{o.f()}return $($({},t),{},{offsets:i,specs:r})}function Xc(e,n){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),a=new Set,i=e.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),r=n.flatMap(function(g){return g.uniforms}).filter(function(g){return t.has(g.name)||a.has(g.name)?!1:(a.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Ji(e,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var p=g.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(g){var p=g.name.replace(/^a_/,""),y=g.size===1?"float":"vec".concat(g.size);return"out ".concat(y," v_").concat(p,";")}).join(`
`),c=zn(nt(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,d=c.varyingAssignments,f=`#version 300 es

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
`).concat(yt,`
`).concat(Ht,`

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
`);return f}function Yc(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,i=n.map(function(p,y){var v="layer_".concat(p.name),m=[].concat(Z(p.attributes.map(function(x){return"v_".concat(x.name.replace(/^a_/,""))})),Z(p.uniforms.map(function(x){return x.name}))).join(", ");return"  // Layer ".concat(y+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(v,"(").concat(m,"));")}).join(`

`),r=new Set(["u_correctionRatio"]),o=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=n.flatMap(function(p){return p.uniforms}).filter(function(p){return r.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),c=new Set,u=Ji(e,n).flatMap(function(p){return p.attributes}).filter(function(p){var y=p.name.replace(/^a_/,"");return c.has(y)?!1:(c.add(y),!0)}).map(function(p){var y=p.name.replace(/^a_/,""),v=p.size===1?"float":"vec".concat(p.size);return"in ".concat(v," v_").concat(y,";")}).join(`
`),d=Vi(e),f=Bc(e,t),g=`#version 300 es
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
`);return g}function Zc(e,n){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),e.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),n.forEach(function(a){a.uniforms.forEach(function(i){return t.add(i.name)})}),Array.from(t)}function Jc(e){var n=WebGL2RenderingContext,t=n.UNSIGNED_BYTE,a=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:a},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:a}]}function wo(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=e.antialias,r=i===void 0?!0:i;return{vertexShader:Xc(n,t),fragmentShader:Yc(n,t,a,r),uniforms:Zc(n,t),attributes:Jc()}}function Qc(e,n,t){var a=Wn(e,n),i=a.specs;return Object.keys(i).map(function(r){return"flat ".concat(t," ").concat(i[r].size===1?"float":"vec".concat(i[r].size)," v_").concat(r,";")}).join(`
`)}function eu(e){var n,t,a=e.shapes,i=e.layers,r=e.shapeGlobalIds,o=zn(Wn(a,i),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=a.length===1?"float inradiusFactor = ".concat(le((n=a[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(le((t=a[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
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
`.concat(Qc(a,i,"out"),`

`).concat(yt,`
`).concat(Ht,`
`).concat(fn,`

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

  `).concat(Ro,`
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
`);return l}function tu(e){var n=e.shapes,t=e.layers,a=e.shapeGlobalIds,i=Vi(n),r=On(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return Ea(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var p=a?a[g]:g;return"    case ".concat(p,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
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
`.concat(Qc(n,t,"in"),`

uniform float u_cameraAngle;
`).concat(r,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(i,`
`).concat(Wc,`
`).concat(Uc,`
`).concat($c,`
`).concat(Hc,`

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
`);return d}function nu(e){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],t=U(On(e)),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.includes(i.name)||n.push(i.name)}}catch(r){t.e(r)}finally{t.f()}return n}function au(e){return{vertexShader:eu(e),fragmentShader:tu(e),uniforms:nu(e.shapes)}}function iu(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=a.shapes,c=a.layers,u=a.getAttributeTexture,d=a.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(i=s.margin)!==null&&i!==void 0?i:5,g=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},p={shapes:l,layers:c,shapeGlobalIds:d},y=au(p),v=(function(m){function x(){var b;ie(this,x);for(var _=arguments.length,S=new Array(_),k=0;k<_;k++)S[k]=arguments[k];return b=be(this,x,[].concat(S)),D(b,"totalBackdropCount",0),D(b,"bufferCapacity",0),b}return xe(x,m),re(x,[{key:"getDefinition",value:function(){var _=WebGL2RenderingContext,S=_.FLOAT,k=_.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:y.vertexShader,FRAGMENT_SHADER_SOURCE:y.fragmentShader,METHOD:k,UNIFORMS:y.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:S},{name:"a_labelWidth",size:1,type:S},{name:"a_labelHeight",size:1,type:S},{name:"a_textHeight",size:1,type:S},{name:"a_positionMode",size:1,type:S},{name:"a_labelAngle",size:1,type:S},{name:"a_backdropColor",size:4,type:S},{name:"a_backdropShadowColor",size:4,type:S},{name:"a_backdropShadowBlur",size:1,type:S},{name:"a_backdropPadding",size:1,type:S},{name:"a_backdropBorderColor",size:4,type:S},{name:"a_backdropExtra",size:4,type:S},{name:"a_labelBoxOffset",size:2,type:S}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:S}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(_,S){var k=this.floats,w=this.STRIDE,E=_*w;k[E++]=S.nodeIndex,k[E++]=S.labelWidth,k[E++]=S.labelHeight,k[E++]=S.textHeight,k[E++]=dn[S.position],k[E++]=S.labelAngle,k[E++]=S.backdropColor[0],k[E++]=S.backdropColor[1],k[E++]=S.backdropColor[2],k[E++]=S.backdropColor[3],k[E++]=S.backdropShadowColor[0],k[E++]=S.backdropShadowColor[1],k[E++]=S.backdropShadowColor[2],k[E++]=S.backdropShadowColor[3],k[E++]=S.backdropShadowBlur,k[E++]=S.backdropPadding,k[E++]=S.backdropBorderColor[0],k[E++]=S.backdropBorderColor[1],k[E++]=S.backdropBorderColor[2],k[E++]=S.backdropBorderColor[3],k[E++]=S.backdropBorderWidth,k[E++]=S.backdropCornerRadius,k[E++]=S.backdropLabelPadding,k[E++]=S.backdropArea,k[E++]=S.labelBoxOffset[0],k[E++]=S.labelBoxOffset[1]}},{key:"setUniforms",value:function(_,S){var k=S.gl,w=S.uniformLocations;k.uniformMatrix3fv(w.u_matrix,!1,_.matrix),k.uniform1f(w.u_sizeRatio,_.sizeRatio),k.uniform1f(w.u_correctionRatio,_.correctionRatio),k.uniform1f(w.u_cameraAngle,_.cameraAngle),k.uniform2f(w.u_resolution,_.width*_.pixelRatio,_.height*_.pixelRatio),k.uniform1f(w.u_pixelRatio,_.pixelRatio),k.uniform1f(w.u_labelMargin,x.labelMargin),k.uniform1f(w.u_zoomLabelSizeRatio,1/g(_.zoomRatio)),k.uniform1f(w.u_labelPixelSnapping,_.labelPixelSnapping),k.uniform1i(w.u_nodeDataTexture,_.nodeDataTextureUnit),k.uniform1i(w.u_nodeDataTextureWidth,_.nodeDataTextureWidth),k.uniform1i(w.u_nodeFrameTexture,_.nodeFrameTextureUnit),k.uniform1i(w.u_nodeFrameTextureWidth,_.nodeFrameTextureWidth);var E=u();w.u_layerAttributeTexture&&E&&(E.bind(Ut),k.uniform1i(w.u_layerAttributeTexture,Ut),k.uniform1i(w.u_layerAttributeTextureWidth,E.getTextureWidth()),k.uniform1i(w.u_layerAttributeTexelsPerNode,E.getTexelsPerItem()));var T=U(On(l)),R;try{for(T.s();!(R=T.n()).done;){var I=R.value;this.setTypedUniform(I,S)}}catch(C){T.e(C)}finally{T.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(_,S){var k=S.gl;this.totalBackdropCount!==0&&(this.isInstanced?k.drawArraysInstanced(_,0,this.VERTICES,this.totalBackdropCount):k.drawArrays(_,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(_){this.totalBackdropCount=_,_>this.bufferCapacity&&(this.bufferCapacity=Math.max(_,Math.ceil(this.bufferCapacity*1.5)||10),Le(x,"reallocate",this,3)([this.bufferCapacity]))}}])})(jt);return D(v,"labelMargin",f),new v(e,n,t)}var Io=(function(e){function n(){var t;ie(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=be(this,n,[].concat(i)),D(t,"totalCharacterCount",0),D(t,"bufferCapacity",0),t}return xe(n,e),re(n,[{key:"processLabel",value:function(a,i,r){if(r.hidden||!r.text)return 0;for(var o=r.text,s=o.length,l=0;l<s;l++){var c=o[l];this.processCharacter(i+l,r,c,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(a,i){var r=i.gl;this.totalCharacterCount!==0&&(this.isInstanced?r.drawArraysInstanced(a,0,this.VERTICES,this.totalCharacterCount):r.drawArrays(a,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(a){this.totalCharacterCount=a,a>this.bufferCapacity&&(this.bufferCapacity=Math.max(a,Math.ceil(this.bufferCapacity*1.5)||1e3),Le(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(jt);function Nm(){var e=`#version 300 es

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

`.concat(yt,`
`).concat(Ht,`
`).concat(fn,`
`).concat(Lo,`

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

  `).concat(Ro,`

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
`);return e}var Fm=`#version 300 es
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
`;function zm(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:hn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=Nm(),d=(function(f){function g(){var p;ie(this,g);for(var y=arguments.length,v=new Array(y),m=0;m<y;m++)v[m]=arguments[m];return p=be(this,g,[].concat(v)),D(p,"totalCount",0),D(p,"bufferCapacity",0),p}return xe(g,f),re(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Fm,METHOD:x,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelAngle",size:1,type:v},{name:"a_padding",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(y,v){var m=this.floats,x=this.ints,b=y*this.STRIDE;m[b++]=v.nodeIndex,x[b++]=v.id,m[b++]=v.color,m[b++]=v.labelWidth,m[b++]=v.labelHeight,m[b++]=v.textHeight,m[b++]=v.positionMode,m[b++]=v.labelAngle,m[b++]=v.padding}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_labelMargin,g.labelMargin),m.uniform1f(x.u_zoomLabelSizeRatio,1/c(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping),m.uniform1f(x.u_pickingPadding,y.labelPickingPadding),m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Le(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(jt);return D(d,"labelMargin",l),new d(e,n,t)}var vt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Sa=2,_a=1e20;function Gm(e,n,t,a,i){var r=e+i*4,o=document.createElement("canvas");o.width=r,o.height=r;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(a," ").concat(t," ").concat(e,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:r,gridOuter:new Float64Array(r*r),gridInner:new Float64Array(r*r),f:new Float64Array(r),z:new Float64Array(r+1),v:new Uint16Array(r)}}function Om(e,n,t,a,i){var r=e.ctx,o=e.canvasSize,s=r.measureText(n),l=s.width,c=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,d=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(c),p=Math.ceil(d),y=Math.max(0,Math.min(o-t,Math.ceil(d)+Math.ceil(f))),v=Math.min(o-t,g+Math.ceil(u)),m=y+2*t,x=v+2*t,b=Math.max(m*x,0),_=new Uint8ClampedArray(b),S={data:_,width:m,height:x,glyphWidth:y,glyphHeight:v,glyphTop:g,glyphLeft:p,glyphAdvance:l};if(y===0||v===0)return S;var k=e.gridInner,w=e.gridOuter;r.clearRect(t,t,y,v),r.fillText(n,t+p,t+g);var E=r.getImageData(t,t,y,v);w.fill(_a,0,b),k.fill(0,0,b);for(var T=0;T<v;T++)for(var R=0;R<y;R++){var I=E.data[4*(T*y+R)+3]/255;if(I!==0){var C=(T+t)*m+R+t;if(I===1)w[C]=0,k[C]=_a;else{var L=.5-I;w[C]=L>0?L*L:0,k[C]=L<0?L*L:0}}}Cc(w,0,0,m,x,m,e.f,e.v,e.z),Cc(k,t,t,y,v,m,e.f,e.v,e.z);for(var A=0;A<b;A++){var M=Math.sqrt(w[A])-Math.sqrt(k[A]);_[A]=Math.round(255-255*(M/a+i))}return S}function Cc(e,n,t,a,i,r,o,s,l){for(var c=n;c<n+a;c++)Rc(e,t*r+c,r,i,o,s,l);for(var u=t;u<t+i;u++)Rc(e,u*r+n,1,a,o,s,l)}function Rc(e,n,t,a,i,r,o){r[0]=0,o[0]=-_a,o[1]=_a,i[0]=e[n];for(var s=1,l=0,c=0;s<a;s++){i[s]=e[n+s*t];var u=s*s;do{var d=r[l];c=(i[s]-i[d]+u-d*d)/(s-d)/2}while(c<=o[l]&&--l>-1);l++,r[l]=s,o[l]=c,o[l+1]=_a}for(var f=0,g=0;f<a;f++){for(;o[g+1]<f;)g++;var p=r[g],y=f-p;e[n+f*t]=i[p]+y*y}}var un=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return ie(this,n),t=be(this,n),D(t,"fonts",new Map),D(t,"textures",[]),D(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),D(t,"pendingGlyphs",[]),D(t,"debounceTimer",null),t.options=$($({},vt),a),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return xe(n,e),re(n,[{key:"getFontKey",value:function(a){return"".concat(a.family,"-").concat(a.weight,"-").concat(a.style)}},{key:"registerFont",value:function(a){var i=this.getFontKey(a);if(this.fonts.has(i))return i;var r=Gm(this.options.fontSize,a.family,a.weight,a.style,this.options.buffer);return this.fonts.set(i,{descriptor:a,generator:r,glyphs:new Map}),i}},{key:"ensureGlyphs",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered. Call registerFont() first.'));var o=!1,s=U(a),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=c.codePointAt(0);u!==void 0&&(r.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:i,charCode:u}),o=!0))}}catch(d){s.e(d)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(a,i){var r=this.fonts.get(i);if(!r)throw new Error('Font "'.concat(i,'" is not registered.'));var o=r.descriptor,s=o.family,l=o.weight,c=o.style;return this.measureCtx.font="".concat(c," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(a).width}},{key:"getGlyph",value:function(a,i){var r=this.fonts.get(i);if(r)return r.glyphs.get(a)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var a=0,i=U(this.fonts.values()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;a+=o.glyphs.size}}catch(s){i.e(s)}finally{i.f()}return a}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var a=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){a.debounceTimer=null,a.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var a=this.options,i=a.maxTextureSize,r=a.buffer,o=a.radius,s=a.cutoff,l=U(this.pendingGlyphs),c;try{for(l.s();!(c=l.n()).done;){var u=c.value,d=u.fontKey,f=u.charCode,g=this.fonts.get(d);if(!(!g||g.glyphs.has(f))){var p=String.fromCodePoint(f),y=Om(g.generator,p,r,o,s),v=y.width,m=y.height;this.cursor.x+v+Sa>i&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Sa,this.cursor.rowHeight=0),this.cursor.y+m+Sa>i&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,i,i));for(var x=y.data,b=new Uint8ClampedArray(v*m*4),_=0;_<x.length;_++){var S=_*4;b[S]=255,b[S+1]=255,b[S+2]=255,b[S+3]=x[_]}var k=new ImageData(b,v,m);this.ctx.putImageData(k,this.cursor.x,this.cursor.y);var w={charCode:f,width:y.glyphWidth,height:y.glyphHeight,bearingX:-y.glyphLeft-r,bearingY:y.glyphTop+r,advance:y.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:v,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,w),this.cursor.x+=v+Sa,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var a=this.options.maxTextureSize,i=this.cursor.y>0||this.cursor.rowHeight>0,r=Math.min(a,Math.max(this.cursor.x,i?a:1)),o=Math.min(a,this.cursor.y+this.cursor.rowHeight+Sa),s=this.ctx.getImageData(0,0,r,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(Ic.EventEmitter);D(un,"ATLAS_UPDATED_EVENT","atlasUpdated");var Bm=vt.fontSize;function ru(){var e=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(le(Bm),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(yt,`
`).concat(Ht,`
`).concat(fn,`
`).concat(Do,`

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
`);return n}function ou(){var e=`#version 300 es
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
`;return e}function su(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function lu(){return{vertexShader:ru(),fragmentShader:ou(),uniforms:su()}}function cu(e,n,t,a){var i,r,o=a.label,s=o===void 0?{}:o,l=(i=s.margin)!==null&&i!==void 0?i:hn,c=(r=s.zoomToLabelSizeRatioFunction)!==null&&r!==void 0?r:function(){return 1},u=lu(),d=(function(f){function g(p,y,v){var m,x,b,_;if(ie(this,g),_=be(this,g,[p,y,v]),D(_,"atlasTexture",null),D(_,"atlasNeedsUpdate",!1),D(_,"labelGlyphCache",new Map),_.atlasFontSize=vt.fontSize*xa(),_.atlasManager=new un({fontSize:_.atlasFontSize}),_.gamma=.025,_.sdfBuffer=vt.cutoff,_.atlasTexture=p.createTexture(),!_.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,_.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),_.atlasManager.on(un.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0});var S={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((x=s.font)===null||x===void 0?void 0:x.weight)||"normal",style:((b=s.font)===null||b===void 0?void 0:b.style)||"normal"};return _.defaultFontKey=_.atlasManager.registerFont(S),_}return xe(g,f),re(g,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:x,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_charOffset",size:2,type:v},{name:"a_charSize",size:2,type:v},{name:"a_texCoords",size:4,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_verticalCenter",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,v){if(v.hidden||!v.text){this.labelGlyphCache.delete(y);return}var m=v.text,x=v.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,x);var b=[],_=[],S=0,k=0,w=0,E=U(m),T;try{for(E.s();!(T=E.n()).done;){var R=T.value,I=R.codePointAt(0);if(I===void 0){b.push(void 0),_.push(S);continue}var C=this.atlasManager.getGlyph(I,x);b.push(C),_.push(S),C&&(S+=C.advance,k=Math.max(k,C.bearingY),w=Math.max(w,C.atlasHeight-C.bearingY))}}catch(L){E.e(L)}finally{E.f()}this.labelGlyphCache.set(y,{glyphs:b,xOffsets:_,totalWidth:S,totalHeight:k+w,verticalCenterOffset:(k-w)/2})}},{key:"processCharacter",value:function(y,v,m,x){var b=this.floats,_=this.STRIDE,S=y*_,k=this.labelGlyphCache.get(v.parentKey);if(!k||!k.glyphs[x]){for(var w=0;w<_;w++)b[S+w]=0;return}var E=k.glyphs[x],T=k.xOffsets[x],R=v.size/this.atlasFontSize,I=je(v.color),C=S;b[C++]=v.nodeIndex,b[C++]=(T+E.bearingX)*R,b[C++]=-E.bearingY*R,b[C++]=E.atlasWidth*R,b[C++]=E.atlasHeight*R,b[C++]=E.atlasX,b[C++]=E.atlasY,b[C++]=E.atlasWidth,b[C++]=E.atlasHeight,b[C++]=I,b[C++]=v.margin,b[C++]=dn[v.position],b[C++]=k.totalWidth*R,b[C++]=v.size,b[C++]=k.verticalCenterOffset*R,b[C++]=k.totalHeight*R,b[C++]=v.labelAngle}},{key:"processLabel",value:function(y,v,m){return this.prepareLabelGlyphs(y,m),Le(g,"processLabel",this,3)([y,v,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,v=this.atlasManager.getTextures();if(v.length!==0){var m=v[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,m.width,m.height,0,y.RGBA,y.UNSIGNED_BYTE,m.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width*y.pixelRatio,y.height*y.pixelRatio);var b=this.atlasManager.getTextures();b.length>0?m.uniform2f(x.u_atlasSize,b[0].width,b[0].height):m.uniform2f(x.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(x.u_atlas,0),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,y.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,y.nodeFrameTextureWidth),m.uniform1f(x.u_gamma,this.gamma),m.uniform1f(x.u_sdfBuffer,this.sdfBuffer),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(y.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,y.labelPixelSnapping)}},{key:"renderProgram",value:function(y,v){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Le(g,"renderProgram",this,3)([y,v])}},{key:"registerFont",value:function(y){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:v,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(y,v,m){var x=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var b=0,_=0,S=0,k=U(y),w;try{for(k.s();!(w=k.n()).done;){var E=w.value,T=E.codePointAt(0);if(T!==void 0){var R=this.atlasManager.getGlyph(T,x);R&&(b+=R.advance,_=Math.max(_,R.bearingY),S=Math.max(S,R.atlasHeight-R.bearingY))}}}catch(C){k.e(C)}finally{k.f()}var I=v/this.atlasFontSize;return{width:b*I,height:v,textHeight:(_+S)*I}}},{key:"ensureGlyphsReady",value:function(y,v){var m=v||this.defaultFontKey,x=U(y),b;try{for(x.s();!(b=x.n()).done;){var _=b.value;this.atlasManager.ensureGlyphs(_,m)}}catch(S){x.e(S)}finally{x.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Le(g,"kill",this,3)([])}}])})(Io);return D(d,"labelMargin",l),D(d,"zoomToLabelSizeRatioFunction",c),new d(e,n,t)}var Wm=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Um(e,n,t){var a=Vi(e),i=On(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),r=Vc(e,t),o=r.code,s=r.multiShape,l=Wn(e,n),c=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=zn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments,g=`#version 300 es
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

`).concat(yt,`
`).concat(Ht,`
`).concat(a,`
`).concat(o,`
`).concat(Do,`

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
`);return g}var Mo=(function(){function e(n,t){ie(this,e),D(this,"uniformLocations",{});var a=t.shapes,i=t.layers,r=t.shapeGlobalIds;if(a.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=On(a),this.hasAttributeData=Object.keys(Wn(a,i).offsets).length>0,this.vertexShader=$i(n,Um(a,i,r)),this.fragmentShader=Hi(n,Wm),this.program=ji(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(Z(this.shapeUniforms.map(function(m){return m.name}))),s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;this.uniformLocations[c]=n.getUniformLocation(this.program,c)}}catch(m){s.e(m)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var d=U([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(d.s();!(f=d.n()).done;){var g=se(f.value,2),p=g[0],y=g[1],v=n.getAttribLocation(this.program,p);v>=0&&(n.enableVertexAttribArray(v),n.vertexAttribPointer(v,1,n.FLOAT,!1,u,y))}}catch(m){d.e(m)}finally{d.f()}n.bindVertexArray(null)}return re(e,[{key:"run",value:function(t,a,i,r,o){if(a!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,t.subarray(0,a*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,r.cameraAngle),s.uniform1i(l.u_nodeDataTexture,r.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,r.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,i.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,i.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Ut),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Ut),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.shapeUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Po(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}i.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,a),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();D(Mo,"FLOATS_PER_POINT",3);function No(e,n,t,a,i){var r,o=a.label,s=o===void 0?{}:o,l=a.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var c={},u=[],d;l.forEach(function(w,E){var T=Fc(w);E===0&&(d=T),c[w.name]=E,u[E]=Gn(T)});var f=Z(a.layers),g=wo({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:i}),p=cu(e,null,t,{label:s}),y=iu(e,null,t,{shapes:l,layers:f,getAttributeTexture:function(){return k.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?u:void 0}),v=zm(e,n,t,{label:s}),m=a.labelAttachments&&Object.keys(a.labelAttachments).length>0?Mm(e,null,t,{label:s}):null,x=new Mo(e,{shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0}),b=Ji(l,f),_=nt(b),S=(r=(function(w){function E(T,R,I){var C;ie(this,E),C=be(this,E,[T,R,I]),D(C,"layerLifecycles",new Map),D(C,"layersNeedingRegeneration",new Set),D(C,"attrDescriptors",[]),C._pickingBuffer=R;var L=S.layerTextures.get(T);L||(L=new Xi(T,_),S.layerTextures.set(T,L)),C.layerAttributeTexture=L;var A=S.textureRefCounts.get(T)||0;S.textureRefCounts.set(T,A+1),C.packedAttributeData=new Float32Array(_.floatsPerItem),f.forEach(function(G,z){if(G.lifecycle){var N={gl:T,renderer:{refresh:function(){return I.refresh()}},getUniformLocation:function(K){return T.getUniformLocation(C.normalProgram.program,K)},requestShaderRegeneration:function(){C.layersNeedingRegeneration.add(z)},requestRefresh:function(){I.refresh()}},F=G.lifecycle(N);C.layerLifecycles.set(z,F)}}),C.layerLifecycles.forEach(function(G){var z;(z=G.init)===null||z===void 0||z.call(G)});var M=new Map;return C.layerLifecycles.forEach(function(G,z){G.getAttributeData&&M.set(z,G)}),C.attrDescriptors=Yi(b,_,M),C}return xe(E,w),re(E,[{key:"getDefinition",value:function(){var R=WebGL2RenderingContext,I=R.FLOAT,C=R.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:C,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:I}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var R=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(z,N){if(R.layersNeedingRegeneration.has(N)){var F=R.layerLifecycles.get(N);if(F!=null&&F.regenerate){var W=F.regenerate();return $($({},W),{},{lifecycle:z.lifecycle})}}return z}),this.layersNeedingRegeneration.clear(),g=wo({shapes:l,layers:f,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var I=this.normalProgram.gl,C=this.normalProgram,L=C.program,A=C.buffer,M=C.vertexShader,G=C.fragmentShader;I.deleteProgram(L),I.deleteBuffer(A),I.deleteShader(M),I.deleteShader(G),this.normalProgram=this.getProgramInfo("normal",I,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(R,I,C,L){var A=I*this.STRIDE;if(C.visibility==="hidden"){for(var M=A+this.STRIDE;A<M;A++)this.floats[A]=0;this.floats[I*this.STRIDE]=qc;return}this.processVisibleItem(on(R),A,C,L)}},{key:"processVisibleItem",value:function(R,I,C,L){var A,M=this.floats,G=this.ints;if(M[I++]=L,G[I++]=R,M[I++]=(A=C.opacity)!==null&&A!==void 0?A:1,_.floatsPerItem!==0){var z=this.packedAttributeData;Zi(this.attrDescriptors,C,z,C.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(L,z)}}},{key:"setUniforms",value:function(R,I){var C=this,L=I.gl,A=I.uniformLocations;A.u_matrix&&L.uniformMatrix3fv(A.u_matrix,!1,R.matrix),A.u_sizeRatio&&L.uniform1f(A.u_sizeRatio,R.sizeRatio),A.u_correctionRatio&&L.uniform1f(A.u_correctionRatio,R.correctionRatio),A.u_pickingPadding&&L.uniform1f(A.u_pickingPadding,R.nodePickingPadding),A.u_cameraAngle&&L.uniform1f(A.u_cameraAngle,R.cameraAngle),A.u_nodeDataTexture&&L.uniform1i(A.u_nodeDataTexture,R.nodeDataTextureUnit),A.u_nodeDataTextureWidth&&L.uniform1i(A.u_nodeDataTextureWidth,R.nodeDataTextureWidth),A.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Ut),L.uniform1i(A.u_layerAttributeTexture,Ut)),A.u_layerAttributeTextureWidth&&L.uniform1i(A.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),A.u_layerAttributeTexelsPerNode&&L.uniform1i(A.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(M){M.uniforms.forEach(function(G){C.setTypedUniform(G,I)})}),f.forEach(function(M){M.uniforms.forEach(function(G){C.setTypedUniform(G,I)})})}},{key:"render",value:function(R,I,C){this.maybeRegenerateShaders(),Le(E,"render",this,3)([R,I,C])}},{key:"renderProgram",value:function(R,I){var C=I.gl,L=I.program;C.useProgram(L),I===this.normalProgram&&this.layerLifecycles.forEach(function(A){var M;(M=A.beforeRender)===null||M===void 0||M.call(A)}),Le(E,"renderProgram",this,3)([R,I])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(C){var L;(L=C.kill)===null||L===void 0||L.call(C)}),this.layerLifecycles.clear();var R=this.normalProgram.gl,I=(S.textureRefCounts.get(R)||1)-1;I<=0?(this.layerAttributeTexture.kill(),S.layerTextures.delete(R),S.textureRefCounts.delete(R)):S.textureRefCounts.set(R,I),Le(E,"kill",this,3)([])}}])})(jt),D(r,"layerTextures",new WeakMap),D(r,"textureRefCounts",new WeakMap),r),k=new S(e,null,t);return{nodeProgram:k,labelProgram:p,backdropProgram:y,labelBackgroundProgram:v,attachmentProgram:m,framePass:x,shapeSlug:d,shapeNameToIndex:l.length>1?c:void 0,shapeGlobalIds:l.length>1?u:void 0}}var $t=6;function Ca(e){var n=e.offsets,t=e.specs,a=e.floatsPerItem,i=Object.keys(n);if(i.length===0||a===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var r=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=i.map(function(g){var p=t[g].size===1?"float":"vec".concat(t[g].size);return"".concat(p," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),c=s.map(function(g){return"in ".concat(g)}).join(`
`),u=zn(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),d=u.fetchCode,f=u.varyingAssignments;return{uniformDeclarations:r,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:c,fetchCode:d,varyingAssignments:f}}function $m(e){return`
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
`)}function Hm(e){return`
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
`)}function uu(e){return`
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
`)}function Fo(e){return`
// Rotate a 2D vector by angle (counter-clockwise)
vec2 `.concat(e,`_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
`)}function jm(e){return`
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
`)}function Vm(e){return`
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
`)}function qm(e){return`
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
`)}function Km(e){return`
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
`)}function Gi(e,n){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return t.test(e)}function du(e,n){var t=[];return Gi(n,"path_".concat(e,"_length"))||t.push(jm(e)),Gi(n,"path_".concat(e,"_closest_t"))||t.push(Vm(e)),Gi(n,"path_".concat(e,"_distance"))||t.push(qm(e)),Gi(n,"path_".concat(e,"_t_at_distance"))||t.push(Km(e)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function hu(e){var n,t,a,i=e.paths,r=e.layers,o=(n=e.extremities)!==null&&n!==void 0?n:[];if(i.length===0)throw new Error("At least one path is required in 'paths'");if(r.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=e.defaultHead)!==null&&t!==void 0?t:"none",l=(a=e.defaultTail)!==null&&a!==void 0?a:"none";return{paths:i,extremities:o,layers:r,path:i[0],layer:r[0],defaultHead:s,defaultTail:l}}var fu=WebGL2RenderingContext,ka=fu.FLOAT,Dc=fu.UNSIGNED_BYTE;function Xm(e,n,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),i=new Set(a);return e.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),n.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),t.forEach(function(r){return r.uniforms.forEach(function(o){return i.add(o.name)})}),Array.from(i)}function zo(e){var n=new Set,t=[],a=U(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;n.has(r.name)||(n.add(r.name),t.push("// Path: ".concat(r.name)),t.push(r.glsl),t.push(uu(r.name)),t.push(du(r.name,r.glsl)))}}catch(o){a.e(o)}finally{a.f()}return t.join(`

`)}function Ym(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push("// Extremity: ".concat(i.name)),n.push(i.glsl)}}catch(r){t.e(r)}finally{t.f()}return n.join(`

`)}var Zm=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Jm(e,n){var t=n.queryName,a=n.pathFunc,i=n.returnType,r=n.params,o=n.args;if(e.length===1)return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
}`);var s=e.map(function(l,c){return"    case ".concat(c,": return path_").concat(l.name,"_").concat(a,"(").concat(o,");")}).join(`
`);return"".concat(i," ").concat(t,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(o,`);
  }
}`)}function Go(e){return Zm.map(function(n){return Jm(e,n)}).join(`

`)}function Qm(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=e.map(function(t,a){return"    case ".concat(a,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function ev(e){var n=[],t=U(e),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;n.push($m(i.name)),n.push(Hm(i.name))}}catch(s){t.e(s)}finally{t.f()}if(e.length===1)n.push(`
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

`)}function tv(e,n,t,a,i){var r=nt([].concat(Z(e),Z(t))),o=Ca(r),s=Wn(a,i),l=Object.keys(s.offsets),c=function(w){var E=s.specs[w].size;return E===1?"float":"vec".concat(E)},u=l.map(function(k){return"".concat(c(k)," v_source_").concat(k,`;
`).concat(c(k)," v_target_").concat(k,";")}).join(`
`),d=zn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=zn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(k){return"".concat(c(k)," g_").concat(k,";")}).join(`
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
`).concat(yt,`
`).concat(Ht,`

// Shape SDFs for node boundary clamping
`).concat(Gc(),`
`).concat(Oc(new Set(l)),`

// Path functions
`).concat(zo(e),`
`).concat(Go(e),`
`).concat(ev(e),`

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
`);return S}var Oi=0,Lc=1,Bi=2;function nv(e,n,t){var a=[];t&&(a.push([Oi,0,-1],[Oi,0,1]),a.push([Oi,1,-1],[Oi,1,1]));for(var i=0;i<=e;i++){var r=i/e;a.push([Lc,r,-1],[Lc,r,1])}return n&&(a.push([Bi,0,-1],[Bi,0,1]),a.push([Bi,1,-1],[Bi,1,1])),{data:a,attributes:[{name:"a_zone",size:1,type:ka},{name:"a_zoneT",size:1,type:ka},{name:"a_side",size:1,type:ka}],verticesPerEdge:a.length}}function av(e,n,t,a){var i=nt([].concat(Z(e),Z(t))),r=Ca(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],c=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(v){return v.uniforms.forEach(c)}),n.forEach(function(v){return v.uniforms.forEach(c)}),t.forEach(function(v){return v.uniforms.forEach(c)});var u=a.map(function(v){var m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," ").concat(v.name,";")}).join(`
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
`).concat(zo(e),`

// Path selector functions
`).concat(Go(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(yt,`
`).concat(g?jc:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(fn,`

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
`);return y}function iv(e,n,t,a){var i=nt([].concat(Z(e),Z(t))),r=Ca(i),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],c=function(x){!o.has(x.name)&&!s.has(x.name)&&(s.add(x.name),l.push("uniform ".concat(x.type," ").concat(x.name,";")))};e.forEach(function(m){return m.uniforms.forEach(c)}),n.forEach(function(m){return m.uniforms.forEach(c)}),t.forEach(function(m){return m.uniforms.forEach(c)});var u=n.map(function(m){var x;return le((x=m.baseRatio)!==null&&x!==void 0?x:.5)}).join(", "),d=function(x){var b,_;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(x,"]"):le((b=(_=n[0])===null||_===void 0?void 0:_.baseRatio)!==null&&b!==void 0?b:.5)},f=n.some(function(m){return ut(m.length)?!0:m.length>0}),g=t.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),y=t.map(function(m,x){return"  // Layer ".concat(x+1,": ").concat(m.name,`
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
`).concat(zo(e),`

// Path selector functions
`).concat(Go(e),`

// All extremity functions
`).concat(Ym(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Qm(n),`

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
`);return v}function rv(e,n,t){var a=ut(n.length)?!0:n.length>0,i=ut(t.length)?!0:t.length>0;if(e.generateConstantData){var r=e.generateConstantData();return{data:r.data,attributes:r.attributes,verticesPerEdge:r.verticesPerEdge}}return nv(e.segments,a,i)}function Ao(e){var n,t=hu(e),a=t.paths,i=t.extremities,r=t.layers,o=(n=e.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,c=new Map,u=U(a),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=U(i),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=U(i),m;try{for(v.s();!(m=v.n()).done;){var x=m.value,b="".concat(f.name,":").concat(y.name,":").concat(x.name),_=rv(f,y,x);s.set(b,_.verticesPerEdge),l.set(b,_.data);var S=U(_.attributes),k;try{for(S.s();!(k=S.n()).done;){var w=k.value;c.has(w.name)||c.set(w.name,w)}}catch(J){S.e(J)}finally{S.f()}}}catch(J){v.e(J)}finally{v.f()}}}catch(J){g.e(J)}finally{g.f()}}}catch(J){u.e(J)}finally{u.f()}var E=Array.from(c.values()),T={};E.forEach(function(J,ee){T[J.name]=ee});var R=0,I="",C=U(s),L;try{for(C.s();!(L=C.n()).done;){var A=se(L.value,2),M=A[0],G=A[1];G>R&&(R=G,I=M)}}catch(J){C.e(J)}finally{C.f()}var z=l.get(I)||[],N=I.split(":"),F=se(N,1),W=F[0],K=a.find(function(J){return J.name===W}),V=[];K!=null&&K.generateConstantData?V=K.generateConstantData().attributes:V=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var te=z.map(function(J){var ee=new Array(E.length).fill(0);return V.forEach(function(lt,We){var At=T[lt.name];At!==void 0&&We<J.length&&(ee[At]=J[We])}),ee});return{vertexShader:av(a,i,r,E),fragmentShader:iv(a,i,r,o),uniforms:Xm(a,i,r),attributes:ov(),verticesPerEdge:R,constantData:te,constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function ov(e,n,t){return[{name:"a_edgeIndex",size:1,type:ka},{name:"a_color",size:4,type:Dc,normalized:!0},{name:"a_id",size:4,type:Dc,normalized:!0},{name:"a_opacity",size:1,type:ka}]}var sv=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,gu=(function(){function e(n,t){ie(this,e),D(this,"uniformLocations",{});var a=t.paths,i=t.extremities,r=t.layers,o=t.nodeShapes,s=t.nodeLayers;this.gl=n,this.hasAttributeData=nt([].concat(Z(a),Z(r))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Wn(o,s).offsets).length>0,this.vertexShader=$i(n,tv(a,i,r,o,s)),this.fragmentShader=Hi(n,sv),this.program=ji(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var c=0,u=[].concat(Z(a),Z(i));c<u.length;c++){var d=u[c],f=U(d.uniforms),g;try{for(f.s();!(g=f.n()).done;){var p=g.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(b){f.e(b)}finally{f.f()}}var y=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(Z(this.customUniforms.map(function(b){return b.name}))),v=U(y),m;try{for(v.s();!(m=v.n()).done;){var x=m.value;this.uniformLocations[x]=n.getUniformLocation(this.program,x)}}catch(b){v.e(b)}finally{v.f()}this.vao=n.createVertexArray()}return re(e,[{key:"run",value:function(t,a,i,r,o){if(i!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,t.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,t.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,t.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,t.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,t.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,t.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,t.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,t.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,a.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,a.getTextureHeight()),this.hasAttributeData&&r&&(r.bind($t),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,$t),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,r.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,r.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Ut),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Ut),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var c=U(this.customUniforms),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;Po(s,this.uniformLocations[d.name],d)}}catch(f){c.e(f)}finally{c.f()}a.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,i),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function Ta(e,n,t,a,i,r){if(e.length===1)return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
}`);var o=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(r,");")}).join(`
`);return"".concat(a," ").concat(n,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(e[0].name,"_").concat(t,"(").concat(r,`);
  }
}`)}var lv=`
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
`;function cv(e,n){var t=le(e),a=le(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(a,") return (ratio - ").concat(t,") / (").concat(a," - ").concat(t,`);
  return 1.0;
}
`)}var uv=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,dv=`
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
`;function pu(e){var n=e.paths,t=e.minVisibilityThreshold,a=e.fullVisibilityThreshold,i=n.some(function(s){return s.hasSharpCorners}),r=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||uu(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(du(s.name,s.glsl),`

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

`.concat(yt,`
`).concat(fn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(r,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Ta(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ta(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ta(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ta(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Ta(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(lv,`
`).concat(cv(t,a),`
`).concat(uv,`
`).concat(dv,`
`)}var hv=vt.fontSize,fv=new Map,mu=24,Pc=(mu+1)*2;function gv(e){var n=e.paths,t=e.fontSizeMode,a=e.headLengthRatio,i=e.tailLengthRatio,r=e.minVisibilityThreshold,o=e.fullVisibilityThreshold,s=e.keepUpright,l=t==="scaled",c=Bt(),u=nt([].concat(Z(n),[c])),d=Ca(u),f=`#version 300 es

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

const float ATLAS_FONT_SIZE = `).concat(le(hv),`;
const float HEAD_RATIO = `).concat(le(a),`;
const float TAIL_RATIO = `).concat(le(i),`;
const int RIBBON_SEGMENTS = `).concat(mu,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(d.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(pu({paths:n,minVisibilityThreshold:r,fullVisibilityThreshold:o}),`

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
`);return f}var pv=`#version 300 es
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
`;function vu(e,n,t,a){var i=a.shaderConfig,r=i.paths,o=i.fontSizeMode;if(r.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Bt(),l=nt([].concat(Z(r),[s])),c=Yi([].concat(Z(r),[s]),l),u=gv(i),d=(function(f){function g(p,y,v){var m;return ie(this,g),m=be(this,g,[p,y,v]),D(m,"totalCount",0),D(m,"bufferCapacity",0),D(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new Xi(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return xe(g,f),re(g,[{key:"getDefinition",value:function(){for(var y=WebGL2RenderingContext,v=y.FLOAT,m=y.UNSIGNED_BYTE,x=y.TRIANGLE_STRIP,b=[],_=0;_<Pc;_++)b.push([_]);var S=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&S.push("u_zoomSizeRatio"),l.floatsPerItem>0&&S.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Pc,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:pv,METHOD:x,UNIFORMS:S,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:v},{name:"a_edgeAttrIndex",size:1,type:v},{name:"a_baseFontSize",size:1,type:v},{name:"a_totalTextWidth",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_margin",size:1,type:v},{name:"a_padding",size:1,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:v}],CONSTANT_DATA:b}}},{key:"processEdgeLabelBackground",value:function(y,v,m){var x=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){x=this.edgeAttributeTexture.allocate(v);var b=this.packedAttributeData;Zi(c,m.edgeAttributes,b,"",fv,0),this.edgeAttributeTexture.updateAllAttributes(v,b)}var _=this.floats,S=this.ints,k=y*this.STRIDE;_[k++]=m.edgeIndex,_[k++]=x,_[k++]=m.baseFontSize,_[k++]=m.totalTextWidth,_[k++]=m.positionMode,_[k++]=m.margin,_[k++]=m.padding,_[k++]=m.color,S[k++]=m.id}},{key:"setUniforms",value:function(y,v){var m=v.gl,x=v.uniformLocations;if(m.uniformMatrix3fv(x.u_matrix,!1,y.matrix),m.uniform1f(x.u_sizeRatio,y.sizeRatio),m.uniform1f(x.u_correctionRatio,y.correctionRatio),m.uniform1f(x.u_pixelRatio,y.pixelRatio),m.uniform1f(x.u_cameraAngle,y.cameraAngle),m.uniform2f(x.u_resolution,y.width,y.height),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,y.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,y.nodeDataTextureWidth),x.u_edgeDataTexture!==void 0&&m.uniform1i(x.u_edgeDataTexture,y.edgeDataTextureUnit),x.u_edgeDataTextureWidth!==void 0&&m.uniform1i(x.u_edgeDataTextureWidth,y.edgeDataTextureWidth),x.u_edgeFrameTexture!==void 0&&m.uniform1i(x.u_edgeFrameTexture,y.edgeFrameTextureUnit),x.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(x.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),o==="scaled"&&x.u_zoomSizeRatio!==void 0){var b=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(x.u_zoomSizeRatio,1/b(y.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&x.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind($t),m.uniform1i(x.u_edgeAttributeTexture,$t),m.uniform1i(x.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(x.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(y,v){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Le(g,"renderProgram",this,3)([y,v])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Le(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(y,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(y){this.totalCount=y,y>this.bufferCapacity&&(this.bufferCapacity=Math.max(y,Math.ceil(this.bufferCapacity*1.5)||10),Le(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(jt);return new d(e,n,t)}function yu(e){var n,t,a,i,r,o;return{paths:e.paths,headLengthRatio:(n=e.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(t=e.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(a=e.fontSizeMode)!==null&&a!==void 0?a:"fixed",minVisibilityThreshold:(i=e.minVisibilityThreshold)!==null&&i!==void 0?i:.7,fullVisibilityThreshold:(r=e.fullVisibilityThreshold)!==null&&r!==void 0?r:.8,keepUpright:(o=e.keepUpright)!==null&&o!==void 0?o:!0}}var mv=vt.fontSize,vv=17/64;function yv(e){var n=e.paths,t=e.hasBorder,a=t===void 0?!1:t,i=e.fontSizeMode,r=i===void 0?"fixed":i,o=e.minVisibilityThreshold,s=o===void 0?.5:o,l=e.fullVisibilityThreshold,c=l===void 0?.6:l,u=e.keepUpright,d=u===void 0?!0:u,f=r==="scaled",g=n.some(function(x){return x.hasSharpCorners}),p=Bt(),y=nt([].concat(Z(n),[p])),v=Ca(y),m=`#version 300 es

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
const float ATLAS_FONT_SIZE = `).concat(le(mv),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(le(vv),`;  // Baseline to visual center ratio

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
`).concat(pu({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:c}),`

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
`);return m}function bv(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.hasBorder,t=n===void 0?!1:n,a=`#version 300 es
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
`);return a}function xv(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",a=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&a.push("u_zoomSizeRatio"),n&&a.push("u_borderWidth");var i=U(e),r;try{for(i.s();!(r=i.n()).done;){var o=r.value,s=U(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;a.includes(c.name)||a.push(c.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){i.e(u)}finally{i.f()}return a}function bu(e){var n=e.hasBorder,t=n===void 0?!1:n,a=e.fontSizeMode,i=a===void 0?"fixed":a;return{vertexShader:yv(e),fragmentShader:bv({hasBorder:t}),uniforms:xv(e.paths,t,i)}}var Sv=new Map;function Tv(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function xu(e,n,t,a){var i=a.color,r=a.margin,o=a.textBorder,s=yu(a),l=s.paths,c=s.fontSizeMode,u=s.minVisibilityThreshold,d=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,p=bu({paths:l,hasBorder:g,fontSizeMode:c,minVisibilityThreshold:u,fullVisibilityThreshold:d,keepUpright:f}),y=(function(v){function m(x,b,_){var S;ie(this,m),S=be(this,m,[x,b,_]),D(S,"atlasTexture",null),D(S,"atlasNeedsUpdate",!1),D(S,"refreshTimeout",null),D(S,"labelGlyphCache",new Map),D(S,"edgeAttributeTexture",null);var k=Bt();if(S.attributeLayout=nt([].concat(Z(l),[k])),S.attrDescriptors=Yi([].concat(Z(l),[k]),S.attributeLayout),S.edgeAttributeTexture=new Xi(x,S.attributeLayout),S.packedAttributeData=new Float32Array(S.attributeLayout.floatsPerItem),S.atlasManager=new un,S.gamma=.025,S.sdfBuffer=vt.cutoff,S.atlasTexture=x.createTexture(),!S.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");x.bindTexture(x.TEXTURE_2D,S.atlasTexture),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindTexture(x.TEXTURE_2D,null),S.atlasManager.on(un.ATLAS_UPDATED_EVENT,function(){S.atlasNeedsUpdate=!0,S.refreshTimeout!==null&&clearTimeout(S.refreshTimeout),S.refreshTimeout=setTimeout(function(){S.refreshTimeout=null,S.renderer.refresh()},0)});var w={family:"sans-serif",weight:"normal",style:"normal"};return S.defaultFontKey=S.atlasManager.registerFont(w),S}return xe(m,v),re(m,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,_=b.FLOAT,S=b.UNSIGNED_BYTE,k=b.TRIANGLE_STRIP,w=new Set,E=[],T=U(l),R;try{for(T.s();!(R=T.n()).done;){var I=R.value,C=U(I.attributes),L;try{for(C.s();!(L=C.n()).done;){var A=L.value,M=A.name.startsWith("a_")?A.name:"a_".concat(A.name);w.has(M)||(w.add(M),E.push({name:M,size:A.size,type:A.type}))}}catch(G){C.e(G)}finally{C.f()}}}catch(G){T.e(G)}finally{T.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:k,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:_},{name:"a_edgeAttrIndex",size:1,type:_},{name:"a_baseFontSize",size:1,type:_},{name:"a_charMetrics",size:4,type:_},{name:"a_charDims",size:4,type:_},{name:"a_texCoords",size:4,type:_},{name:"a_labelParams",size:2,type:_},{name:"a_color",size:4,type:S,normalized:!0}].concat(Z(g?[{name:"a_borderColor",size:4,type:S,normalized:!0}]:[]),Z(E.filter(function(G){return!["a_curvature","curvature"].includes(G.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,_){if(_.hidden||!_.text){this.labelGlyphCache.delete(b);return}var S=_.text,k=_.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(S,k);var w=[],E=[],T=0,R=U(S),I;try{for(R.s();!(I=R.n()).done;){var C=I.value,L=C.codePointAt(0);if(L===void 0){w.push(void 0),E.push(T);continue}var A=this.atlasManager.getGlyph(L,k);w.push(A),E.push(T),A&&(T+=A.advance)}}catch(M){R.e(M)}finally{R.f()}this.labelGlyphCache.set(b,{glyphs:w,xOffsets:E,totalWidth:T})}},{key:"processCharacter",value:function(b,_,S,k){var w,E,T,R=this.floats,I=this.STRIDE,C=b*I,L=this.labelGlyphCache.get(_.parentKey);if(!L||!L.glyphs[k]){for(var A=0;A<I;A++)R[C+A]=0;return}var M=L.glyphs[k],G=L.xOffsets[k],z=m.labelColor,N=z&&ae(z)==="object"&&"color"in z&&z.color?z.color:_.color,F=je(N),W=C;R[W++]=_.edgeIndex,R[W++]=(w=(E=this.edgeAttributeTexture)===null||E===void 0?void 0:E.getIndex(_.parentKey))!==null&&w!==void 0?w:0,R[W++]=_.size,R[W++]=G,R[W++]=M.advance,R[W++]=L.totalWidth,R[W++]=Tv(_.position),R[W++]=M.atlasWidth,R[W++]=M.atlasHeight,R[W++]=M.bearingX,R[W++]=-M.bearingY,R[W++]=M.atlasX,R[W++]=M.atlasY,R[W++]=M.atlasWidth,R[W++]=M.atlasHeight;var K=(T=m.labelMargin)!==null&&T!==void 0?T:_.margin;if(R[W++]=K,R[W++]=0,R[W++]=F,g&&o){var V;typeof o.color=="string"?V=o.color:V=o.color.color||"#ffffff",R[W++]=je(V)}var te=new Set,J=U(l),ee;try{for(J.s();!(ee=J.n()).done;){var lt=ee.value,We=U(lt.attributes),At;try{for(We.s();!(At=We.n()).done;){var En=At.value,ra=En.name.startsWith("a_")?En.name.slice(2):En.name;if(ra!=="curvature"&&!te.has(ra)){te.add(ra);for(var oa=0;oa<En.size;oa++)R[W++]=0}}}catch(sa){We.e(sa)}finally{We.f()}}}catch(sa){J.e(sa)}finally{J.f()}}},{key:"processEdgeLabel",value:function(b,_,S){if(this.prepareLabelGlyphs(b,S),this.edgeAttributeTexture&&!S.hidden&&S.text){this.edgeAttributeTexture.allocate(b);var k=this.packedAttributeData;Zi(this.attrDescriptors,S.edgeAttributes,k,"",Sv,0),this.edgeAttributeTexture.updateAllAttributes(b,k)}return Le(m,"processLabel",this,3)([b,_,S])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,_=this.atlasManager.getTextures();if(_.length!==0){var S=_[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,S.width,S.height,0,b.RGBA,b.UNSIGNED_BYTE,S.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,_){var S=_.gl,k=_.uniformLocations,w=this.atlasManager.getTextures(),E=w.length>0?[w[0].width,w[0].height]:[1,1];if(S.uniformMatrix3fv(k.u_matrix,!1,b.matrix),S.uniform1f(k.u_sizeRatio,b.sizeRatio),S.uniform1f(k.u_correctionRatio,b.correctionRatio),S.uniform1f(k.u_pixelRatio,b.pixelRatio),S.uniform1f(k.u_cameraAngle,b.cameraAngle),S.uniform1f(k.u_sdfBufferPixels,vt.buffer),S.uniform2f(k.u_resolution,b.width,b.height),S.uniform2f(k.u_atlasSize,E[0],E[1]),S.uniform1f(k.u_gamma,this.gamma),S.uniform1f(k.u_sdfBuffer,this.sdfBuffer),S.activeTexture(S.TEXTURE0),S.bindTexture(S.TEXTURE_2D,this.atlasTexture),S.uniform1i(k.u_atlas,0),k.u_nodeDataTexture!==void 0&&S.uniform1i(k.u_nodeDataTexture,b.nodeDataTextureUnit),k.u_nodeDataTextureWidth!==void 0&&S.uniform1i(k.u_nodeDataTextureWidth,b.nodeDataTextureWidth),k.u_edgeDataTexture!==void 0&&S.uniform1i(k.u_edgeDataTexture,b.edgeDataTextureUnit),k.u_edgeDataTextureWidth!==void 0&&S.uniform1i(k.u_edgeDataTextureWidth,b.edgeDataTextureWidth),k.u_edgeFrameTexture!==void 0&&S.uniform1i(k.u_edgeFrameTexture,b.edgeFrameTextureUnit),k.u_edgeFrameTextureWidth!==void 0&&S.uniform1i(k.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),g&&o&&k.u_borderWidth!==void 0){var T=o.width/vt.buffer*this.sdfBuffer;S.uniform1f(k.u_borderWidth,T)}if(this.edgeAttributeTexture&&k.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind($t),S.uniform1i(k.u_edgeAttributeTexture,$t),S.uniform1i(k.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),S.uniform1i(k.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),c==="scaled"&&k.u_zoomSizeRatio!==void 0){var R=this.renderer.getSetting("zoomToSizeRatioFunction"),I=1/R(b.zoomRatio);S.uniform1f(k.u_zoomSizeRatio,I)}}},{key:"renderProgram",value:function(b,_){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Le(m,"renderProgram",this,3)([b,_])}},{key:"registerFont",value:function(b){var _=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",S=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:_,style:S})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(b,_){var S=_||this.defaultFontKey,k=U(b),w;try{for(k.s();!(w=k.n()).done;){var E=w.value;this.atlasManager.ensureGlyphs(E,S)}}catch(T){k.e(T)}finally{k.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(b,_){var S=_||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,S),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var k=0,w=U(b),E;try{for(w.s();!(E=w.n()).done;){var T=E.value,R=T.codePointAt(0);if(R!==void 0){var I=this.atlasManager.getGlyph(R,S);I&&(k+=I.advance)}}}catch(C){w.e(C)}finally{w.f()}return k}},{key:"measureLabel",value:function(b,_,S){var k=this.measureLabelAtlasWidth(b,S),w=_/vt.fontSize;return{width:k*w,height:_,textHeight:_}}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Le(m,"kill",this,3)([])}}])})(Io);return D(y,"labelColor",i),D(y,"labelMargin",r),new y(e,n,t)}function _v(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Oo(e,n,t,a,i,r,o){var s,l,c=hu(a),u=c.paths,d=c.layers,f=c.defaultHead,g=c.defaultTail,p=[_v()].concat(Z(c.extremities)),y={},v={};u.forEach(function(C,L){return y[C.name]=L}),p.forEach(function(C,L){return v[C.name]=L});var m=(s=v[f])!==null&&s!==void 0?s:0,x=(l=v[g])!==null&&l!==void 0?l:0,b=null,_=nt([].concat(Z(u),Z(d))),S=(function(C){function L(A,M,G){var z;ie(this,L),b||(b=Ao({paths:u,extremities:p,layers:d,antialias:i})),z=be(this,L,[A,M,G]),D(z,"layerLifecycles",new Map),D(z,"needsShaderRegeneration",!1),D(z,"edgeAttributeTexture",null),D(z,"layout",_),D(z,"attrDescriptors",[]),D(z,"lifecycleIndexOffset",u.length),z._pickingBuffer=M,z.edgeAttributeTexture=new Xi(A,z.layout),z.packedAttributeData=new Float32Array(z.layout.floatsPerItem),d.forEach(function(F,W){if(F.lifecycle){var K={gl:A,renderer:{refresh:function(){return G.refresh()}},getUniformLocation:function(te){return A.getUniformLocation(z.normalProgram.program,te)},requestShaderRegeneration:function(){z.needsShaderRegeneration=!0},requestRefresh:function(){G.refresh()}};z.layerLifecycles.set(W,F.lifecycle(K))}}),z.layerLifecycles.forEach(function(F){var W;return(W=F.init)===null||W===void 0?void 0:W.call(F)});var N=new Map;return z.layerLifecycles.forEach(function(F,W){F.getAttributeData&&N.set(u.length+W,F)}),z.attrDescriptors=Yi([].concat(Z(u),Z(d)),z.layout,N),z}return xe(L,C),re(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(M,G,z){var N=M,F=0,W=m,K=x,V=G?N.selfLoopPath:z&&N.parallelPath?N.parallelPath:N.path;V&&y[V]!==void 0&&(F=y[V]),N.head&&N.head!=="none"&&v[N.head]!==void 0&&(W=v[N.head]),N.tail&&N.tail!=="none"&&v[N.tail]!==void 0&&(K=v[N.tail]);var te=p[W],J=p[K];return{pathId:F,headId:W,tailId:K,headLengthRatio:ut(te.length)?0:te.length,tailLengthRatio:ut(J.length)?0:J.length}}},{key:"getDefinition",value:function(){var M=WebGL2RenderingContext,G=M.TRIANGLE_STRIP,z=G,N=b;return{VERTICES:N.verticesPerEdge,VERTEX_SHADER_SOURCE:N.vertexShader,FRAGMENT_SHADER_SOURCE:N.fragmentShader,METHOD:z,UNIFORMS:N.uniforms,ATTRIBUTES:N.attributes,CONSTANT_ATTRIBUTES:N.constantAttributes,CONSTANT_DATA:N.constantData}}},{key:"maybeRegenerateShaders",value:function(){var M=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var G=d.map(function(te,J){var ee=M.layerLifecycles.get(J);return ee!=null&&ee.regenerate?ee.regenerate():te});b=Ao({paths:u,extremities:p,layers:G,antialias:this.renderer.getSetting("antialiasEdges")});var z=this.normalProgram.gl,N=this.normalProgram,F=N.program,W=N.buffer,K=N.vertexShader,V=N.fragmentShader;z.deleteProgram(F),z.deleteBuffer(W),z.deleteShader(K),z.deleteShader(V),this.normalProgram=this.getProgramInfo("normal",z,b.vertexShader,b.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(M,G,z,N,F,W){var K=G*this.STRIDE;if(F.visibility==="hidden"||z.visibility==="hidden"||N.visibility==="hidden"){for(var V=K+this.STRIDE;K<V;K++)this.floats[K]=0;this.floats[G*this.STRIDE]=qc;return}this.processVisibleItem(on(M),K,z,N,F,W)}},{key:"processVisibleItem",value:function(M,G,z,N,F,W){var K,V=this.floats,te=this.ints;V[G++]=W,V[G++]=je(F.color),te[G++]=M,V[G++]=(K=F.opacity)!==null&&K!==void 0?K:1;var J=this.packedAttributeData;Zi(this.attrDescriptors,F,J,F.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(W,J)}},{key:"setUniforms",value:function(M,G){var z=this,N=G.gl,F=G.uniformLocations;F.u_matrix&&N.uniformMatrix3fv(F.u_matrix,!1,M.matrix),F.u_sizeRatio&&N.uniform1f(F.u_sizeRatio,M.sizeRatio),F.u_correctionRatio&&N.uniform1f(F.u_correctionRatio,M.correctionRatio),F.u_zoomRatio&&N.uniform1f(F.u_zoomRatio,M.zoomRatio),F.u_pixelRatio&&N.uniform1f(F.u_pixelRatio,M.pixelRatio),F.u_cameraAngle&&N.uniform1f(F.u_cameraAngle,M.cameraAngle),F.u_feather&&N.uniform1f(F.u_feather,M.antiAliasingFeather),F.u_minEdgeThickness&&N.uniform1f(F.u_minEdgeThickness,M.minEdgeThickness),F.u_pickingPadding&&N.uniform1f(F.u_pickingPadding,M.edgePickingPadding),F.u_nodeDataTexture&&N.uniform1i(F.u_nodeDataTexture,M.nodeDataTextureUnit),F.u_nodeDataTextureWidth&&N.uniform1i(F.u_nodeDataTextureWidth,M.nodeDataTextureWidth),F.u_edgeDataTexture&&N.uniform1i(F.u_edgeDataTexture,M.edgeDataTextureUnit),F.u_edgeDataTextureWidth&&N.uniform1i(F.u_edgeDataTextureWidth,M.edgeDataTextureWidth),F.u_edgeFrameTexture&&N.uniform1i(F.u_edgeFrameTexture,M.edgeFrameTextureUnit),F.u_edgeFrameTextureWidth&&N.uniform1i(F.u_edgeFrameTextureWidth,M.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind($t),F.u_edgeAttributeTexture&&N.uniform1i(F.u_edgeAttributeTexture,$t),F.u_edgeAttributeTextureWidth&&N.uniform1i(F.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),F.u_edgeAttributeTexelsPerEdge&&N.uniform1i(F.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var W=new Set;u.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})}),p.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})}),d.forEach(function(K){K.uniforms.forEach(function(V){W.has(V.name)||(W.add(V.name),z.setTypedUniform(V,G))})})}},{key:"render",value:function(M,G,z){this.maybeRegenerateShaders(),Le(L,"render",this,3)([M,G,z])}},{key:"renderProgram",value:function(M,G){this.layerLifecycles.forEach(function(z){var N;return(N=z.beforeRender)===null||N===void 0?void 0:N.call(z)}),Le(L,"renderProgram",this,3)([M,G])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(M){var G;return(G=M.kill)===null||G===void 0?void 0:G.call(M)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Le(L,"kill",this,3)([])}}])})(jt),k=p[m],w=p[x],E=$({paths:u,headLengthRatio:ut(k.length)?0:k.length,tailLengthRatio:ut(w.length)?0:w.length},a.label),T=yu(E),R=function(){return{labelProgram:xu(e,null,t,E),labelBackgroundProgram:vu(e,n,t,{shaderConfig:T})}},I=new gu(e,{paths:u,extremities:p,layers:d,nodeShapes:r,nodeLayers:o});return{edgeProgram:new S(e,null,t),createLabelPrograms:R,framePass:I}}function kv(e){return ae(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function Ev(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function wv(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function Av(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function Cv(e){return ae(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Rv(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Dv(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Lv(e){return ae(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Pv(e){if(kv(e))return e;if(Rv(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function Iv(e){if(Ev(e))return e;if(rc(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function Mv(e){if(wv(e))return e;if(Dv(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function Nv(e){if(Cv(e))return e;if(oc(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function Fv(e){if(Av(e))return e;if(Lv(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function Su(e){var n,t,a=(n=e?.shapes)!==null&&n!==void 0?n:ba.shapes,i=(t=e?.layers)!==null&&t!==void 0?t:ba.layers,r=a.map(Pv),o=i.map(Iv);if(r.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:r,layers:o}}function zv(e){var n,t,a,i=(n=e?.paths)!==null&&n!==void 0?n:In.paths,r=(t=e?.extremities)!==null&&t!==void 0?t:In.extremities,o=(a=e?.layers)!==null&&a!==void 0?a:In.layers,s=i.map(Mv),l=r.map(Fv).filter(function(u){return u!==null}),c=o.map(Nv);if(s.length===0)throw new Error("At least one edge path must be specified.");if(c.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:c}}function Tu(e,n){var t={},a=U(e),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;r.variables&&Object.assign(t,r.variables)}}catch(o){a.e(o)}finally{a.f()}return Object.assign(t,n||{}),t}function _u(e,n,t,a,i){var r=Su(a),o=r.shapes,s=r.layers,l=Tu(o,a?.variables),c=No(e,n,t,{shapes:o,layers:s,label:a?.label,backdrop:a?.backdrop,labelAttachments:a?.labelAttachments},i);return $($({},c),{},{variables:l})}function ku(e,n,t,a,i,r){var o=zv(a),s=o.paths,l=o.extremities,c=o.layers,u=Su(r),d=u.shapes,f=u.layers,g=Tu(s,a?.variables),p=Oo(e,n,t,{paths:s,extremities:l,layers:c,defaultHead:a?.defaultHead,defaultTail:a?.defaultTail,label:a?.label},i,d,f);return $($({},p),{},{variables:g,paths:s})}var Gv=2;function Eu(e,n,t){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Gv,i=n.canvas,r=i.width,o=i.height,s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=[],g=U(e),p;try{for(g.s();!(p=g.n()).done;){var y=p.value,v=y.width+a,m=y.height+a;if(v>r||m>o||s+v>r&&l+c+m>o){f.push(y);continue}s+v>r&&(u=Math.max(u,s),s=0,l+=c,c=m),y.draw(n,s,l),d[y.key]={x:s,y:l,width:y.width,height:y.height},s+=v,c=Math.max(c,m)}}catch(x){g.e(x)}finally{g.f()}return u=Math.max(u,s),{atlas:d,cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u},remaining:f}}function Ve(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}Ve=function(r,o,s,l){function c(u,d){Ve(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},Ve(e,n,t,a)}function qe(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Ve(x,"_invoke",(function(b,_,S){var k,w,E,T=0,R=S||[],I=!1,C={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(A,M){return k=A,w=0,E=e,C.n=M,o}};function L(A,M){for(w=A,E=M,n=0;!I&&T&&!G&&n<R.length;n++){var G,z=R[n],N=C.p,F=z[2];A>3?(G=F===M)&&(E=z[(w=z[4])?5:(w=3,3)],z[4]=z[5]=e):z[0]<=N&&((G=A<2&&N<z[1])?(w=0,C.v=M,C.n=z[1]):N<F&&(G=A<3||z[0]>M||M>F)&&(z[4]=A,z[5]=M,C.n=F,w=0))}if(G||A>1)return o;throw I=!0,M}return function(A,M,G){if(T>1)throw TypeError("Generator is already running");for(I&&M===1&&L(M,G),w=M,E=G;(n=w<2?e:E)||!I;){k||(w?w<3?(w>1&&(C.n=-1),L(w,E)):C.n=E:C.v=E);try{if(T=2,k){if(w||(A="next"),n=k[A]){if(!(n=n.call(k,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,w<2&&(w=0)}else w===1&&(n=k.return)&&n.call(k),w<2&&(E=TypeError("The iterator does not provide a '"+A+"' method"),w=1);k=e}else if((n=(I=C.n<0)?E:b.call(_,C))!==o)break}catch(z){k=e,w=1,E=z}finally{T=1}}return{value:n,done:I}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Ve(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Ve(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Ve(d,"constructor",c),Ve(c,"constructor",l),l.displayName="GeneratorFunction",Ve(c,i,"GeneratorFunction"),Ve(d),Ve(d,i,"Generator"),Ve(d,a,function(){return this}),Ve(d,"toString",function(){return"[object Generator]"}),(qe=function(){return{w:r,m:f}})()}function wu(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function $n(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){wu(r,a,i,o,s,"next",l)}function s(l){wu(r,a,i,o,s,"throw",l)}o(void 0)})}}var Qi=new Map,Au=!1;function Ov(e){return new Promise(function(n,t){var a=new FileReader;a.onload=function(){return n(a.result)},a.onerror=t,a.readAsDataURL(e)})}function Bv(e){if(!Qi.has(e)){var n=fetch(e).then(function(t){return t.blob()}).then(Ov).catch(function(){return Qi.delete(e),null});Qi.set(e,n)}return Qi.get(e)}function Wv(e){return Bo.apply(this,arguments)}function Bo(){return Bo=$n(qe().m(function e(n){var t,a,i;return qe().w(function(r){for(;;)switch(r.n){case 0:return t=document.createElement("div"),t.innerHTML=n,a=Array.from(t.querySelectorAll("img[src]")),i=a.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),r.n=1,Promise.all(i.map((function(){var o=$n(qe().m(function s(l){var c;return qe().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,Bv(l.getAttribute("src"));case 1:c=u.v,c&&l.setAttribute("src",c);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return r.a(2,t.innerHTML)}},e)})),Bo.apply(this,arguments)}function Cu(e){return Wo.apply(this,arguments)}function Wo(){return Wo=$n(qe().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,y=arguments;return qe().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:1,a=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,i=new DOMParser,r=i.parseFromString(a,"image/svg+xml"),o=r.querySelector("svg"),o){v.n=1;break}return v.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(c=o.getAttribute("viewBox"),c&&(u=c.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){v.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),v.a(2,null);case 2:return d=Math.ceil(s*t),f=Math.ceil(l*t),g=new Blob([a],{type:"image/svg+xml"}),p=URL.createObjectURL(g),v.a(2,new Promise(function(m){var x=new Image;x.onload=function(){var b=document.createElement("canvas");b.width=d,b.height=f,b.getContext("2d").drawImage(x,0,0,d,f),URL.revokeObjectURL(p);try{b.getContext("2d").getImageData(0,0,1,1)}catch(_){if(_ instanceof DOMException&&_.name==="SecurityError"){Au||(Au=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw _}m(b)},x.onerror=function(){URL.revokeObjectURL(p),m(null)},x.src=p}))}},e)})),Wo.apply(this,arguments)}function Uv(e,n){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(n?"<style>".concat(n,"</style>"):"")+e,document.body.appendChild(t);var a=t.getBoundingClientRect(),i=a.width,r=a.height;return document.body.removeChild(t),{width:Math.ceil(i),height:Math.ceil(r)}}function $v(e,n,t,a){return Uo.apply(this,arguments)}function Uo(){return Uo=$n(qe().m(function e(n,t,a,i){var r,o,s,l,c,u,d,f,g=arguments;return qe().w(function(p){for(;;)switch(p.n){case 0:return r=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,p.n=1,Wv(o);case 1:return s=p.v,(a==null||i==null)&&(l=Uv(s,t),a=a??l.width,i=i??l.height),c=Math.ceil(a*r),u=Math.ceil(i*r),d=t?"<style>".concat(t,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(c,'" height="').concat(u,'" viewBox="0 0 ').concat(a," ").concat(i,'">')+'<foreignObject width="'.concat(a,'" height="').concat(i,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(d).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,Cu(f,1))}},e)})),Uo.apply(this,arguments)}function Hv(e){return $o.apply(this,arguments)}function $o(){return $o=$n(qe().m(function e(n){var t,a=arguments,i;return qe().w(function(r){for(;;)switch(r.n){case 0:t=a.length>1&&a[1]!==void 0?a[1]:1,i=n.type,r.n=i==="canvas"?1:i==="svg"?2:i==="html"?3:4;break;case 1:return r.a(2,n.canvas);case 2:return r.a(2,Cu(n.svg,t));case 3:return r.a(2,$v(n.html,n.css,n.width,n.height,t));case 4:return r.a(2)}},e)})),$o.apply(this,arguments)}var Un=2048,Ru=(function(){function e(n,t,a){ie(this,e),D(this,"cache",new Map),D(this,"pending",new Set),D(this,"atlas",{}),D(this,"glTexture",null),D(this,"dirty",!0),this.gl=n,this.renderers=t,this.scheduleRender=a,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=Un,this.packCanvas.height=Un,this.packCtx=this.packCanvas.getContext("2d")}return re(e,[{key:"renderAttachment",value:function(t,a,i){var r=this,o="".concat(t,":").concat(a);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[a];if(s){var l=s(i);if(l){this.pending.add(o);var c=i.pixelRatio;Promise.resolve(l).then((function(){var u=$n(qe().m(function d(f){var g;return qe().w(function(p){for(;;)switch(p.n){case 0:if(r.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(r.pending.delete(o),f){p.n=2;break}return p.a(2);case 2:return p.n=3,Hv(f,c);case 3:if(g=p.v,!(!g||g.width===0||g.height===0)){p.n=4;break}return p.a(2);case 4:r.cache.set(o,{image:g,width:g.width,height:g.height}),r.dirty=!0,r.scheduleRender();case 5:return p.a(2)}},d)}));return function(d){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(c,u){t.push({key:u,width:c.width,height:c.height,draw:function(f,g,p){f.drawImage(c.image,g,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var a={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,Un,Un);var i=Eu(t,this.packCtx,a),r=i.atlas,o=i.remaining;this.atlas=r,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(Un,"x").concat(Un," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Aa),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,a){var i="".concat(t,":").concat(a);return this.atlas[i]||null}},{key:"invalidateNode",value:function(t){var a="".concat(t,":"),i=U(this.cache.keys()),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;o.startsWith(a)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){i.e(u)}finally{i.f()}var s=U(this.pending),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;c.startsWith(a)&&this.pending.delete(c)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Ho=(function(){function e(n){ie(this,e),D(this,"buckets",new Map),D(this,"keyDepth",new Map);var t=U(n),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;this.buckets.set(i,new Set)}}catch(r){t.e(r)}finally{t.f()}}return re(e,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,a){var i,r=this.keyDepth.get(t);if(r!==a){var o=this.buckets.get(a);if(!o)throw new Error('Sigma: "'.concat(a,'" is not a declared depth layer'));r!==void 0&&((i=this.buckets.get(r))===null||i===void 0||i.delete(t)),o.add(t),this.keyDepth.set(t,a)}}},{key:"remove",value:function(t){var a=this.keyDepth.get(t);a!==void 0&&(this.buckets.get(a).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=U(this.buckets.values()),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;i.clear()}}catch(r){t.e(r)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,a){var i=this.buckets.get(t);return!i||i.size===0?[]:Z(i).sort(function(r,o){return a(r)-a(o)})}}])})(),Du=(function(e){function n(t,a){return ie(this,n),be(this,n,[t,2,a])}return xe(n,e),re(n,[{key:"updateNode",value:function(a,i,r,o,s,l,c,u){var d=this.indexMap.get(a);if(d===void 0)throw new Error('Node "'.concat(a,'" not allocated in NodeDataTexture'));var f=Pt(u),g=se(f,4),p=g[0],y=g[1],v=g[2],m=g[3],x=d*2*4;this.data[x]=i,this.data[x+1]=r,this.data[x+2]=o,this.data[x+3]=s,this.data[x+4]=l,this.data[x+5]=c,this.data[x+6]=p*65536+y*256+v,this.data[x+7]=m/255,this.markDirty(d)}}])})(wa),jv=1024,Vv=1.5,jo=(function(){function e(n,t){var a;if(ie(this,e),D(this,"texture",null),D(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.maxTextureSize=n.getParameter(n.MAX_TEXTURE_SIZE),this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((a=t.initialCapacity)!==null&&a!==void 0?a:jv);var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.create()}return re(e,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var a=Math.min(t,this.maxTextureSize),i=Math.ceil(t/a);return{width:a,height:i}}},{key:"create",value:function(){var t=this.gl,a=this.channels===1?t.R32F:t.RGBA32F,i=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,a,this.textureWidth,this.textureHeight,0,i,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var a=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Vv));var i=this.computeDimensions(this.capacity);this.textureWidth=i.width,this.textureHeight=i.height,this.texture&&a.deleteTexture(this.texture),this.framebuffer&&a.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var a=this.gl;a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Lu=(function(e){function n(t,a){return ie(this,n),be(this,n,[t,2,a])}return xe(n,e),re(n,[{key:"updateEdge",value:function(a,i,r,o,s,l){var c=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,d=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(a);if(f===void 0)throw new Error('Edge "'.concat(a,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=i,this.data[g+1]=r,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=c,this.data[g+7]=(u&15)<<4|d&15,this.markDirty(f)}}])})(wa);var A1=$e(Gt()),C1=$e(cn());function qv(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function Pu(e,n){if(e==null)return{};var t,a,i=qv(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}var Kv=["factor"],Xv=["factor"],Iu=1.5,Vo={x:.5,y:.5,angle:0,ratio:1},Mu=(function(e){function n(){var t;ie(this,n);for(var a=arguments.length,i=new Array(a),r=0;r<a;r++)i[r]=arguments[r];return t=be(this,n,[].concat(i)),D(t,"minRatio",null),D(t,"maxRatio",null),D(t,"enabled",!0),D(t,"enabledZooming",!0),D(t,"enabledPanning",!0),D(t,"enabledRotation",!0),D(t,"constrainState",null),D(t,"state",$({},Vo)),D(t,"previousState",$({},Vo)),D(t,"nextFrame",null),D(t,"currentAnimationFrom",null),D(t,"currentAnimationTo",null),D(t,"animationCallback",null),t}return xe(n,e),re(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return $({},this.state)}},{key:"getPreviousState",value:function(){return $({},this.previousState)}},{key:"getBoundedRatio",value:function(a){var i=a;return typeof this.minRatio=="number"&&(i=Math.max(i,this.minRatio)),typeof this.maxRatio=="number"&&(i=Math.min(i,this.maxRatio)),i}},{key:"validateState",value:function(a){var i=this.getState();return this.enabledPanning&&typeof a.x=="number"&&(i.x=a.x),this.enabledPanning&&typeof a.y=="number"&&(i.y=a.y),this.enabledZooming&&typeof a.ratio=="number"&&(i.ratio=this.getBoundedRatio(a.ratio)),this.enabledRotation&&typeof a.angle=="number"&&(i.angle=a.angle),this.constrainState?this.constrainState(i):i}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(a){if(!this.enabled)return this;var i=this.validateState(a);return Sc(this.state,i)?this:(this.previousState=this.state,this.state=i,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(a){return this.setState(a(this.getState())),this}},{key:"animate",value:function(a,i){var r=this;return this.enabled?new Promise(function(o){return r.runAnimation(a,$($({},kc),i),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Iu:i,o=Pu(a,Kv);return this.animate({ratio:this.ratio/r},o)}},{key:"zoomOut",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=a.factor,r=i===void 0?Iu:i,o=Pu(a,Xv);return this.animate({ratio:this.ratio*r},o)}},{key:"reset",value:function(a){return this.animate(Vo,a)}},{key:"runAnimation",value:function(a,i,r){var o=this,s=wi(i.easing),l=Date.now(),c=this.getState(),u=this.validateState(a),d=function(){if(!o.enabled){o.cancelAnimation();return}var g=i.duration>0?(Date.now()-l)/i.duration:1;if(g>=1){o.nextFrame=null,o.setState(u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(g);o.setState({x:c.x+(u.x-c.x)*p,y:c.y+(u.y-c.y)*p,angle:c.angle+(u.angle-c.angle)*p,ratio:c.ratio+(u.ratio-c.ratio)*p}),o.nextFrame=requestAnimationFrame(d)};this.cancelAnimation(),this.currentAnimationFrom=c,this.currentAnimationTo=u,this.animationCallback=r,this.emit("animationStart",{from:c,to:u}),d()}},{key:"resolveAnimation",value:function(){var a=this.animationCallback;this.animationCallback=null,a&&a()}},{key:"emitAnimationEnd",value:function(a){var i=this.currentAnimationFrom,r=this.currentAnimationTo;!i||!r||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:i,to:r,completed:a}))}}],[{key:"from",value:function(a){var i=new n;return i.setState(a)}}])})(Di);function Ke(e,n){var t=n.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function bt(e,n){var t=$($({},Ke(e,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:e});return t}function gn(e){var n="x"in e?e:$($({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Yv(e,n){var t=bt(e,n);return t.delta=Yu(e),t}var Zv=2;function nr(e){for(var n=[],t=0,a=Math.min(e.length,Zv);t<a;t++)n.push(e[t]);return n}function Ra(e,n,t){var a={touches:nr(e.touches).map(function(i){return Ke(i,t)}),previousTouches:n.map(function(i){return Ke(i,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e};return a}function Yu(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Zu=(function(e){function n(t,a){var i;return ie(this,n),i=be(this,n),i.container=t,i.renderer=a,i}return xe(n,e),re(n)})(Di),Jv=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Qv=Jv.reduce(function(e,n){return $($({},e),{},D({},n,Ii[n]))},{});function Da(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var ey=(function(e){function n(t,a){var i;return ie(this,n),i=be(this,n,[t,a]),D(i,"enabled",!0),D(i,"draggedEvents",0),D(i,"downStartTime",null),D(i,"lastMouseX",null),D(i,"lastMouseY",null),D(i,"isMouseDown",!1),D(i,"isMoving",!1),D(i,"isPanningStage",!1),D(i,"movingTimeout",null),D(i,"startCameraState",null),D(i,"clicks",0),D(i,"doubleClickTimeout",null),D(i,"isRightMouseDown",!1),D(i,"startRotationAngle",null),D(i,"startCameraAngle",null),D(i,"currentWheelDirection",0),D(i,"lastWheelAnimationId",0),D(i,"settings",Qv),i.handleRightClick=i.handleRightClick.bind(i),i.handleDown=i.handleDown.bind(i),i.handleUp=i.handleUp.bind(i),i.handleMove=i.handleMove.bind(i),i.handleWheel=i.handleWheel.bind(i),i.handleLeave=i.handleLeave.bind(i),i.handleEnter=i.handleEnter.bind(i),t.addEventListener("contextmenu",i.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",i.handleDown,{capture:!1}),t.addEventListener("wheel",i.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",i.handleLeave,{capture:!1}),t.addEventListener("pointerenter",i.handleEnter,{capture:!1}),document.addEventListener("pointermove",i.handleMove,{capture:!1}),document.addEventListener("pointerup",i.handleUp,{capture:!1}),i}return xe(n,e),re(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("contextmenu",this.handleRightClick),a.removeEventListener("pointerdown",this.handleDown),a.removeEventListener("wheel",this.handleWheel),a.removeEventListener("pointerleave",this.handleLeave),a.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(a){var i=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(a);setTimeout(function(){i.clicks=0,i.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",bt(a,this.container))}}},{key:"handleRightClick",value:function(a){this.enabled&&(this.settings.enableCameraMouseRotation&&a.preventDefault(),this.emit("rightClick",bt(a,this.container)))}},{key:"handleDoubleClick",value:function(a){if(this.enabled){a.preventDefault(),a.stopPropagation();var i=bt(a,this.container);if(this.emit("doubleClick",i),!i.sigmaDefaultPrevented){var r=this.renderer.getCamera(),o=r.getBoundedRatio(r.getState().ratio/this.settings.doubleClickZoomingRatio);r.animate(this.renderer.getViewportZoomedState(Ke(a,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(a){if(!(!this.enabled||Da(a))){if(a.button===0){this.startCameraState=this.renderer.getCamera().getState();var i=Ke(a,this.container),r=i.x,o=i.y;this.lastMouseX=r,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(a.button===2&&this.settings.enableCameraMouseRotation){var s=Ke(a,this.container),l=s.x,c=s.y,u=this.container.offsetWidth/2,d=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(c-d,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",bt(a,this.container))}}},{key:"handleUp",value:function(a){var i=this;if(!(!this.enabled||Da(a)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",bt(a,this.container));return}var r=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Ke(a,this.container),s=o.x,l=o.y,c=r.getState(),u=r.getPreviousState();this.isMoving?r.animate({x:c.x+this.settings.inertiaRatio*(c.x-u.x),y:c.y+this.settings.inertiaRatio*(c.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&r.setState({x:c.x,y:c.y}),this.isMoving=!1,setTimeout(function(){var d=i.draggedEvents>0;i.draggedEvents=0;var f=i.renderer.getSetting("hideEdgesOnMove")||i.renderer.getSetting("hideLabelsOnMove");d&&f&&i.renderer.refresh()},0),this.emit("mouseup",bt(a,this.container)),(a.target===this.container||a.composedPath()[0]===this.container)&&this.handleClick(a)}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||Da(a))){var r=bt(a,this.container);if(this.emit("mousemovebody",r),(a.target===this.container||a.composedPath()[0]===this.container)&&this.emit("mousemove",r),this.isMouseDown&&this.draggedEvents++,!r.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.movingTimeout=null,i.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Ke(a,this.container),l=s.x,c=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),d=this.renderer.viewportToFramedGraph({x:l,y:c}),f=u.x-d.x,g=u.y-d.y,p=o.getState(),y=p.x+f,v=p.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:y,y:v}),this.lastMouseX=l,this.lastMouseY=c,a.preventDefault(),a.stopPropagation()}if(this.isRightMouseDown){var m=Ke(a,this.container),x=m.x,b=m.y,_=this.container.offsetWidth/2,S=this.container.offsetHeight/2,k=Math.atan2(b-S,x-_),w=k-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+w}),a.preventDefault(),a.stopPropagation()}}}}},{key:"handleLeave",value:function(a){Da(a)||this.emit("mouseleave",bt(a,this.container))}},{key:"handleEnter",value:function(a){Da(a)||this.emit("mouseenter",bt(a,this.container))}},{key:"handleWheel",value:function(a){var i=this,r=this.renderer.getCamera();if(!(!this.enabled||!r.enabledZooming)){var o=Yv(a,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!a.ctrlKey&&!a.metaKey){this.renderer._showGestureHint("wheel");return}var l=Yu(a);if(l){a.preventDefault(),a.stopPropagation();var c=r.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,d=r.getBoundedRatio(c*u),f=l>0?1:-1,g=Date.now();if(c!==d&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;r.animate(this.renderer.getViewportZoomedState(Ke(a,this.container),d),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){i.lastWheelAnimationId===p&&(i.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Zu),ty=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],ny=ty.reduce(function(e,n){return $($({},e),{},D({},n,Ii[n]))},{}),ay=(function(e){function n(t,a){var i;return ie(this,n),i=be(this,n,[t,a]),D(i,"enabled",!0),D(i,"isMoving",!1),D(i,"hasMoved",!1),D(i,"isPanningStage",!1),D(i,"isZoomingStage",!1),D(i,"touchMode",0),D(i,"startTouchesPositions",[]),D(i,"lastTouches",[]),D(i,"lastTap",null),D(i,"settings",ny),i.handleStart=i.handleStart.bind(i),i.handleLeave=i.handleLeave.bind(i),i.handleMove=i.handleMove.bind(i),t.addEventListener("touchstart",i.handleStart,{capture:!1}),t.addEventListener("touchcancel",i.handleLeave,{capture:!1}),document.addEventListener("touchend",i.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",i.handleMove,{capture:!1,passive:!1}),i}return xe(n,e),re(n,[{key:"kill",value:function(){var a=this.container;a.removeEventListener("touchstart",this.handleStart),a.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(a){var i=this.settings.gestureTarget;return i==="graph"?!0:i==="page"?!1:a>=2}},{key:"syncStageFlags",value:function(){var a=this.touchMode===1&&this.hasMoved,i=this.touchMode===2;a!==this.isPanningStage&&(this.isPanningStage=a,this.renderer._setPanning(a)),i!==this.isZoomingStage&&(this.isZoomingStage=i,this.renderer._setZooming(i))}},{key:"handleStart",value:function(a){var i=this;if(this.enabled){var r=nr(a.touches);if(this.touchMode=r.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=r.map(function(g){return Ke(g,i.container)}),this.touchMode===2){var o=se(this.startTouchesPositions,2),s=o[0],l=s.x,c=s.y,u=o[1],d=u.x,f=u.y;this.startTouchesAngle=Math.atan2(f-c,d-l),this.startTouchesDistance=Math.sqrt(Math.pow(d-l,2)+Math.pow(f-c,2))}this.syncStageFlags(),this.emit("touchdown",Ra(a,this.lastTouches,this.container)),this.lastTouches=r,this.lastTouchesPositions=this.startTouchesPositions,a.cancelable&&(this.doesCapture(a.touches.length)||this.renderer._hasNodeDrag())&&a.preventDefault()}}},{key:"handleLeave",value:function(a){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(a.cancelable&&this.doesCapture(this.touchMode)&&a.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(a.touches.length===1){this.handleStart(a);break}case 1:if(this.isMoving){var i=this.renderer.getCamera(),r=i.getState(),o=i.getPreviousState();i.animate({x:r.x+this.settings.inertiaRatio*(r.x-o.x),y:r.y+this.settings.inertiaRatio*(r.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Ra(a,this.lastTouches,this.container)),!a.touches.length){var s=Ke(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],c=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!a.touches.length&&c<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Ra(a,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var d=this.renderer.getCamera(),f=d.getBoundedRatio(d.getState().ratio/this.settings.doubleClickZoomingRatio);d.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=Ra(a,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=nr(a.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(a){var i=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var r=this.doesCapture(a.touches.length);r&&a.preventDefault();var o=nr(a.touches),s=o.map(function(V){return Ke(V,i.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var c=Ra(a,l,this.container);if(this.emit("touchmove",c),!c.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(V,te){var J=i.startTouchesPositions[te];return J&&(V.x!==J.x||V.y!==J.y)})),!!this.hasMoved)){if(!r){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){i.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),d=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=g.x,y=g.y,v=this.renderer.viewportToFramedGraph(s[0]),m=v.x,x=v.y;u.setState({x:d.x+p-m,y:d.y+y-x});break}case 2:{var b={x:.5,y:.5,angle:0,ratio:1},_=s[0],S=_.x,k=_.y,w=s[1],E=w.x,T=w.y,R=Math.atan2(T-k,E-S)-this.startTouchesAngle,I=Math.hypot(T-k,E-S)/this.startTouchesDistance,C=u.getBoundedRatio(d.ratio/I);b.ratio=C,b.angle=d.angle+R;var L=this.getDimensions(),A=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:d}),M=Math.min(L.width,L.height)-2*f,G=M/L.width,z=M/L.height,N=C/M,F=S-M/2/G,W=k-M/2/z,K=xi({x:F,y:W},b.angle);F=K.x,W=K.y,b.x=A.x-F*N,b.y=A.y+W*N,u.setState(b);break}}}}}},{key:"setSettings",value:function(a){this.settings=a}}])})(Zu),iy=(function(){function e(n,t,a,i){ie(this,e),D(this,"pendingNode",null),D(this,"session",null),this.graph=n,this.viewportToGraph=t,this.setNodesState=a,this.emit=i}return re(e,[{key:"start",value:function(t,a,i,r,o){var s=i(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:a,preventSigmaDefault:function(){l=!0}}),l)return!1;var c=new Map,u=U(s),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;c.set(f,{x:this.graph.getNodeAttribute(f,r),y:this.graph.getNodeAttribute(f,o)})}}catch(g){u.e(g)}finally{u.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(a),startNodePositions:c,xAttr:r,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,a){var i=this.session,r=i.allNodes,o=i.startNodePositions,s=i.startPosition,l=i.xAttr,c=i.yAttr,u=this.viewportToGraph(t),d={x:u.x-s.x,y:u.y-s.y},f=U(r),g;try{for(f.s();!(g=f.n()).done;){var p=g.value,y=o.get(p);if(!(!y||!this.graph.hasNode(p))){var v={x:y.x+d.x,y:y.y+d.y};a?this.graph.mergeNodeAttributes(p,a(v,p)):(this.graph.setNodeAttribute(p,l,v.x),this.graph.setNodeAttribute(p,c,v.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,a=t.node,i=t.allNodes;return this.setNodesState(i,{isDragged:!1}),this.session=null,{node:a,allNodes:i}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(a){return a!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Nu(e,n){return e<n?"".concat(e,"\0").concat(n):"".concat(n,"\0").concat(e)}var ry=(function(){function e(n,t){ie(this,e),D(this,"groups",new Map),D(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=t}return re(e,[{key:"getGroupKey",value:function(t){return Nu(this.graph.source(t),this.graph.target(t))}},{key:"sortGroup",value:function(t,a){var i=this,r=a.split("\0")[0];t.sort(function(o,s){var l=i.graph.source(o)===r||!i.graph.isDirected(o)?0:1,c=i.graph.source(s)===r||!i.graph.isDirected(s)?0:1;return l-c})}},{key:"register",value:function(t){var a=this.getGroupKey(t),i=this.groups.get(a);i||(i=[],this.groups.set(a,i)),i.includes(t)||i.push(t),this.edgeToGroupKey.set(t,a),i.length>1&&this.sortGroup(i,a),this.onGroupChanged(i,i.length)}},{key:"unregister",value:function(t){var a=this.edgeToGroupKey.get(t);if(a){this.edgeToGroupKey.delete(t);var i=this.groups.get(a);if(i){var r=i.indexOf(t);r!==-1&&i.splice(r,1),i.length===0?this.groups.delete(a):this.onGroupChanged(i,i.length)}}}},{key:"getGroup",value:function(t){var a,i=this.edgeToGroupKey.get(t);return i?(a=this.groups.get(i))!==null&&a!==void 0?a:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(a){return a!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,c,u,d){var f=Nu(u,d),g=t.groups.get(f);g||(g=[],t.groups.set(f,g)),g.push(l),t.edgeToGroupKey.set(l,f)});var a=U(this.groups),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){a.e(l)}finally{a.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Fu(e,n){var t;if(e===!1||e==="extend"||e==="separate")return e;var a=e[n];return a!==void 0?a:(t=e.default)!==null&&t!==void 0?t:!1}function zu(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(n){return n==="extend"||n==="separate"})}function Gu(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Ne={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,t,a){return n.setNodeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.cursor},isHitValid:function(n,t){var a;return((a=n.nodeDataCache[t])===null||a===void 0?void 0:a.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,t,a){return n.setEdgeState(t,{isHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return Gu(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return zu(n.settings.nodeLabelEvents)},setHover:function(n,t,a){return n.setNodeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.nodeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=Fu(a.settings.nodeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return Gu(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return zu(n.settings.edgeLabelEvents)},setHover:function(n,t,a){return n.setEdgeState(t,{isLabelHovered:a})},getCursor:function(n,t){var a;return(a=n.edgeDataCache[t])===null||a===void 0?void 0:a.labelCursor},resolveForVerb:function(n,t,a){var i=Fu(a.settings.edgeLabelEvents,t);return i===!1?null:i==="extend"?{kind:"edge",key:n.key}:n}}},vn=["node","edge","nodeLabel","edgeLabel"];function oy(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function mn(e,n,t){var a;return(a=e.idsByKind[n].get(t))!==null&&a!==void 0?a:0}function er(e,n){var t=U(vn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(i===n||Ne[i].parent===n){var r=U(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(f){r.e(f)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(f){t.e(f)}finally{t.f()}var l=1,c=U(vn),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(d===n)break;l+=e.idsByKind[d].size}}catch(f){c.e(f)}finally{c.f()}e.nextId=l}function Ou(e,n,t){var a=e.nextId++;return e.idsByKind[n].set(t,a),e.lookup[a]={kind:n,key:t},a}function Bu(e,n,t){for(var a=0,i=ar(n);a<i.length;a++){var r=i[a],o=e.idsByKind[r].get(t);o!==void 0&&(e.lookup[o]=null,e.idsByKind[r].delete(t))}}function sy(e,n){var t=U(vn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value;if(Ne[i].parent!==null){var r=U(e.idsByKind[i].values()),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;e.lookup[s]=null}}catch(S){r.e(S)}finally{r.f()}e.idsByKind[i]=new Map}}}catch(S){t.e(S)}finally{t.f()}e.nextId=1;var l=U(vn),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;if(Ne[u].parent===null){var d=U(e.idsByKind[u].values()),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;g>=e.nextId&&(e.nextId=g+1)}}catch(S){d.e(S)}finally{d.f()}}}}catch(S){l.e(S)}finally{l.f()}var p=U(vn),y;try{for(p.s();!(y=p.n()).done;){var v=y.value,m=Ne[v];if(!(m.parent===null||!m.isEnabled(n))){var x=U(e.idsByKind[m.parent].keys()),b;try{for(x.s();!(b=x.n()).done;){var _=b.value;e.idsByKind[v].set(_,e.nextId),e.lookup[e.nextId]={kind:v,key:_},e.nextId++}}catch(S){x.e(S)}finally{x.f()}}}}catch(S){p.e(S)}finally{p.f()}}function ly(e,n){var t=U(vn),a;try{for(t.s();!(a=t.n()).done;){var i=a.value,r=e[i],o=n[i];if(r!==o){if(r.size!==o.size)return!1;var s=U(r),l;try{for(s.s();!(l=s.n()).done;){var c=se(l.value,2),u=c[0],d=c[1];if(o.get(u)!==d)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){t.e(f)}finally{t.f()}return!0}function Wu(e,n,t){Ne[n.kind].setHover(e,n.key,t)}function cy(e,n){return Ne[n.kind].getCursor(e,n.key)}function La(e,n){return"".concat(n).concat(Ne[e].eventSuffix)}function Pa(e,n){return $($({},n),{},D({},Ne[e.kind].payloadKey,e.key))}function uy(e,n,t){var a=Ne[n.kind].resolveForVerb;return a?a(n,t,e):n}function dy(e,n){var t=Ne[n.kind].isHitValid;return t?t(e,n.key):!0}function ar(e){return vn.filter(function(n){return n===e||Ne[n].parent===e})}function Ju(e,n,t){return n&&(n=uy(e,n,t)),n&&!dy(e,n)&&(n=null),n}function qo(e,n,t){var a=t==="wheel"?e.stateManager.hovered:e.getHitAtPosition(n);return Ju(e,a,t)}function hy(e,n){return!e||!n?e===n:e.kind===n.kind&&e.key===n.key}function Qu(e,n,t){var a={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},i=e.dragManager.session,r=i?{kind:"node",key:i.node}:Ju(e,n,"enter"),o=e.stateManager,s=o.hovered;hy(s,r)||(s&&(Wu(e,s,!1),e.emit(La(s.kind,"leave"),Pa(s,a))),o.setHovered(r),r&&(Wu(e,r,!0),e.emit(La(r.kind,"enter"),Pa(r,a))),e.updateContainerCursor())}function fy(e,n,t,a){a.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",a.handleResize),a.handleMove=function(r){e.hoverResolver.pointerMoved(gn(r))},a.handleMoveBody=function(r){var o=gn(r),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,c=l.xAttribute,u=l.yAttribute,d=e.settings;s.start(s.pendingNode,o,d.getDraggedNodes,c||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),e.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},a.handleLeave=function(r){var o=gn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),Qu(e,null,o),e.emit("leaveStage",s)},a.handleEnter=function(r){var o=gn(r);e.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var i=function(o){return function(s){var l=gn(s),c={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=qo(e,l,o);if(u){e.emit(La(u.kind,o),Pa(u,c));return}e.emit("".concat(o,"Stage"),c)}};a.handleClick=i("click"),a.handleRightClick=i("rightClick"),a.handleDoubleClick=i("doubleClick"),a.handleWheel=i("wheel"),a.handleDown=function(r){var o=gn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=qo(e,o,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(La(l.kind,"down"),Pa(l,s));return}e.emit("downStage",s)},a.handleUp=function(r){var o=gn(r),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",$({node:l.node,allDraggedNodes:l.allNodes},s));var c=qo(e,o,"up");if(c){e.emit(La(c.kind,"up"),Pa(c,s));return}e.emit("upStage",s)},n.on("mousemove",a.handleMove),n.on("mousemovebody",a.handleMoveBody),n.on("click",a.handleClick),n.on("rightClick",a.handleRightClick),n.on("doubleClick",a.handleDoubleClick),n.on("wheel",a.handleWheel),n.on("mousedown",a.handleDown),n.on("mouseup",a.handleUp),n.on("mouseleave",a.handleLeave),n.on("mouseenter",a.handleEnter),t.on("touchdown",a.handleDown),t.on("touchdown",a.handleMove),t.on("touchup",a.handleUp),t.on("touchmove",a.handleMove),t.on("tap",a.handleClick),t.on("doubletap",a.handleDoubleClick),t.on("touchmove",a.handleMoveBody)}function gy(e,n){var t=e.graph,a=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=!o||o.some(function(l){return a.has(l)});e.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(i){var r,o=(r=i.hints)===null||r===void 0?void 0:r.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});e.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(i){e.refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(i){e.refresh({partialGraph:{nodes:[i.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(i){e.removeNode(i.key),e.scheduleProcess()},n.addEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]),e.edgeGroups.register(r);var o=e.edgeGroups.getSiblings(r);e.refresh({partialGraph:{edges:[r].concat(Z(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(i){e.refresh({partialGraph:{edges:[i.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(i){var r=i.key;e.markNodesDirty([i.source,i.target]);var o=e.edgeGroups.getSiblings(r);e.edgeGroups.unregister(r),e.removeEdge(r);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;e.addEdge(c)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},n.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},n.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},t.on("nodeAdded",n.addNodeGraphUpdate),t.on("nodeDropped",n.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",n.addEdgeGraphUpdate),t.on("edgeDropped",n.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",n.clearEdgesGraphUpdate),t.on("cleared",n.clearGraphUpdate)}function py(e,n){e.removeListener("nodeAdded",n.addNodeGraphUpdate),e.removeListener("nodeDropped",n.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",n.addEdgeGraphUpdate),e.removeListener("edgeDropped",n.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",n.clearEdgesGraphUpdate),e.removeListener("cleared",n.clearGraphUpdate)}var my={x:.5,y:.5,angle:0,ratio:1},vy=8,yy=.001;function by(e){var n=e.coords,t=e.nodeData,a=e.dimensions,i=e.stagePadding,r=e.zoomToSizeRatioFunction,o=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,c=Object.keys(n);if(!c.length)return e.extent;for(var u=r(1)||1,d=o==="positions",f=a.width,g=a.height,p=e.extent,y=0;y<vy;y++){for(var v=Pi(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},x=Lt(my,a,m,i),b=Uu(x,v({x:0,y:0}),f,g),_=Uu(x,v({x:1,y:0}),f,g),S=Math.hypot(_.x-b.x,_.y-b.y)||1,k=1/0,w=-1/0,E=1/0,T=-1/0,R=0,I=c.length;R<I;R++){var C=c[R],L=t[C],A=L.size/u*(d?S:1),M=-A,G=A,z=-A,N=A;if(s){var F=l(L,A);F&&(F.minX<M&&(M=F.minX),F.maxX>G&&(G=F.maxX),F.minY<z&&(z=F.minY),F.maxY>N&&(N=F.maxY))}var W=n[C],K=W.x,V=W.y;k=Math.min(k,K+M/S),w=Math.max(w,K+G/S),E=Math.min(E,V-N/S),T=Math.max(T,V-z/S)}var te={x:[k,w],y:[E,T]},J=Math.max(te.x[1]-te.x[0],te.y[1]-te.y[0])||1,ee=Math.max(Math.abs(te.x[0]-p.x[0]),Math.abs(te.x[1]-p.x[1]),Math.abs(te.y[0]-p.y[0]),Math.abs(te.y[1]-p.y[1]));if(p=te,ee/J<yy)break}return p}function Uu(e,n,t,a){var i=rn(e,n);return{x:(1+i.x)*t/2,y:(1-i.y)*a/2}}var xy=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Sy=1500,Ty=`.sigma-gesture-hint {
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
}`;function $u(e){var n,t,a=Fn("style");a.textContent=e,document.head.appendChild(a);var i=((n=(t=a.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&n!==void 0?n:0)>0;return a.remove(),i}var pn=null;function _y(){return pn===null&&(pn=Ty,$u("@scope {}")&&(pn=`@scope {
`.concat(pn,`
}`)),$u("@layer sigma-gesture-hint {}")&&(pn=`@layer sigma-gesture-hint {
`.concat(pn,`
}`))),pn}var ky=(function(){function e(n){ie(this,e),D(this,"hideTimeout",null),this.styleElement=Fn("style"),this.styleElement.textContent=_y(),n.appendChild(this.styleElement),this.element=Fn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return re(e,[{key:"show",value:function(t,a){var i=this,r=t==="touch"?a.sharedGestureTouchMessage:xy?a.sharedGestureAppleWheelMessage:a.sharedGestureWheelMessage;r&&(this.element.textContent=r,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){i.hideTimeout=null,i.element.style.opacity="0"},Sy))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Ey=(function(){function e(n){ie(this,e),D(this,"readBuffer",null),D(this,"fence",null),D(this,"result",new Uint8Array(4)),D(this,"generation",0),D(this,"readGeneration",0),D(this,"lastEvent",null),D(this,"active",!1),D(this,"dirty",!1),D(this,"rafId",null),D(this,"killed",!1),this.options=n}return re(e,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,a=t.gl,i=t.getFrameBuffer,r=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Si(a,s.x,s.y,r(),o()),c=se(l,2),u=c[0],d=c[1];this.readBuffer||(this.readBuffer=a.createBuffer()),a.bindFramebuffer(a.FRAMEBUFFER,i()),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.readBuffer),a.bufferData(a.PIXEL_PACK_BUFFER,4,a.STREAM_READ),a.readPixels(u,d,1,1,a.RGBA,a.UNSIGNED_BYTE,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.FRAMEBUFFER,null),this.fence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var a=this;this.rafId=requestAnimationFrame(function(){a.rafId=null,a.poll(t)})}},{key:"poll",value:function(t){var a=this.options,i=a.gl,r=a.onIndex;if(!(this.killed||!this.fence)){var o=i.clientWaitSync(this.fence,0,0);if(o===i.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(i.deleteSync(this.fence),this.fence=null,o!==i.WAIT_FAILED&&this.readGeneration===this.generation){i.bindBuffer(i.PIXEL_PACK_BUFFER,this.readBuffer),i.getBufferSubData(i.PIXEL_PACK_BUFFER,0,this.result),i.bindBuffer(i.PIXEL_PACK_BUFFER,null);var s=se(this.result,4),l=s[0],c=s[1],u=s[2],d=s[3];this.active&&r(Ti(l,c,u,d),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Hu=(function(){function e(n,t){ie(this,e),this.key=n,this.size=t}return re(e,null,[{key:"compare",value:function(t,a){return t.size>a.size?-1:t.size<a.size||t.key>a.key?1:-1}}])})(),tr=(function(){function e(){ie(this,e),D(this,"width",0),D(this,"height",0),D(this,"cellSize",0),D(this,"columns",0),D(this,"rows",0),D(this,"cells",{})}return re(e,[{key:"resizeAndClear",value:function(t,a){this.width=t.width,this.height=t.height,this.cellSize=a,this.columns=Math.ceil(t.width/a),this.rows=Math.ceil(t.height/a),this.cells={}}},{key:"getIndex",value:function(t){var a=Math.floor(t.x/this.cellSize),i=Math.floor(t.y/this.cellSize);return i*this.columns+a}},{key:"add",value:function(t,a,i){var r=new Hu(t,a),o=this.getIndex(i),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(r)}},{key:"organize",value:function(){for(var t in this.cells){var a=this.cells[t];a.sort(Hu.compare)}}},{key:"getLabelsToDisplay",value:function(t,a,i){var r=this.cellSize*this.cellSize,o=r/t/t,s=o*a/r,l=Math.ceil(s),c=[];if(i)for(var u=Math.max(0,Math.floor(i.x1/this.cellSize)),d=Math.min(this.columns-1,Math.floor(i.x2/this.cellSize)),f=Math.max(0,Math.floor(i.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(i.y2/this.cellSize)),p=f;p<=g;p++)for(var y=u;y<=d;y++){var v=p*this.columns+y,m=this.cells[v];if(m)for(var x=0;x<Math.min(l,m.length);x++)c.push(m[x].key)}else for(var b in this.cells)for(var _=this.cells[b],S=0;S<Math.min(l,_.length);S++)c.push(_[S].key);return c}}])})();function wy(e){var n=e.graph,t=e.hoveredNode,a=e.highlightedNodes,i=e.displayedNodeLabels,r=new Set,o=new Set(a);t&&o.add(t);var s=U(o),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;n.hasNode(c)&&n.forEachEdge(c,function(g){r.add(g)})}}catch(g){s.e(g)}finally{s.f()}var u=U(i),d;try{var f=function(){var p=d.value;if(o.has(p))return 1;n.forEachEdge(p,function(y,v,m,x){var b=m===p?x:m;i.has(b)&&r.add(y)})};for(u.s();!(d=u.n()).done;)f()}catch(g){u.e(g)}finally{u.f()}return Array.from(r)}var Hn=150,jn=50,Ay={both:0,node:1,label:2},Cy={over:0,above:1,below:2,auto:3},ju=12,Ry=3,Dy=(function(){function e(n){ie(this,e),D(this,"labelGrid",new tr),D(this,"edgeAnchorGrid",new tr),D(this,"displayedNodeLabels",new Set),D(this,"displayedEdgeLabels",new Set),D(this,"edgeLabelCandidates",[]),D(this,"renderedNodeLabels",new Set),D(this,"labelSizeCache",new Map),D(this,"framePassPoints",new Float32Array(0)),D(this,"labelsDirty",!0),this.internals=n}return re(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new tr,this.edgeAnchorGrid=new tr}},{key:"processWebGLLabels",value:function(t){for(var a,i=this.internals,r=i.labelProgram,o=i.primitives,s=i.nodeDataCache,l=(o==null||(a=o.nodes)===null||a===void 0||(a=a.label)===null||a===void 0||(a=a.font)===null||a===void 0?void 0:a.family)||"sans-serif",c=new Map,u=0,d=t.length;u<d;u++){var f=t[u],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var p=g.labelFont||l,y=c.get(p);y?y.push(g.label):c.set(p,[g.label])}}var v=U(c),m;try{for(v.s();!(m=v.n()).done;){var x=se(m.value,2),b=x[0],_=x[1],S=Ni(b),k=S.family,w=S.weight,E=S.style,T=r.registerFont(k,w,E);r.ensureGlyphsReady(_,T)}}catch(R){v.e(R)}finally{v.f()}}},{key:"measureNodeLabel",value:function(t){var a,i;if(!t.label)return{width:0,height:0,textHeight:0};var r=this.internals,o=r.labelProgram,s=r.primitives,l=(a=t.labelSize)!==null&&a!==void 0?a:14,c=t.labelFont||(s==null||(i=s.nodes)===null||i===void 0||(i=i.label)===null||i===void 0||(i=i.font)===null||i===void 0?void 0:i.family)||"sans-serif",u="".concat(t.label,"|").concat(l,"|").concat(c);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var d=Ni(c),f=d.family,g=d.weight,p=d.style,y=o.registerFont(f,g,p),v=o.measureLabel(t.label,l,y);return this.labelSizeCache.set(u,v),v}},{key:"nodeLabelBox",value:function(t,a){var i,r,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var c=this.measureNodeLabel(t),u=c.width,d=c.height,f=c.textHeight;if(!u)return null;var g=(i=(r=this.internals.primitives)===null||r===void 0||(r=r.nodes)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:hn,p=a+g,y=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:qi:0,v=u/2,m=d/2,x=v+y,b=m+y,_=f/2,S=0,k=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":S=-(p+v);break;case"above":k=-(p+_);break;case"below":k=p+_;break;case"over":break;default:S=p+v}var w=(l=t.labelAngle)!==null&&l!==void 0?l:0,E=xi({x:S,y:k},w),T=E.x,R=E.y,I=Math.abs(Math.cos(w)),C=Math.abs(Math.sin(w)),L=I*x+C*b,A=C*x+I*b;return{minX:T-L,maxX:T+L,minY:R-A,maxY:R+A}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),a=this.internals.getDimensions(),i=a.width,r=a.height,o=this.internals.viewportToFramedGraph({x:-Hn,y:-jn}),s=this.internals.viewportToFramedGraph({x:i+Hn,y:-jn}),l=this.internals.viewportToFramedGraph({x:-Hn,y:r+jn}),c=this.internals.viewportToFramedGraph({x:i+Hn,y:r+jn}),u=Math.min(o.x,s.x,l.x,c.x),d=Math.max(o.x,s.x,l.x,c.x),f=Math.min(o.y,s.y,l.y,c.y),g=Math.max(o.y,s.y,l.y,c.y),p=Lt({x:.5,y:.5,ratio:1,angle:0},{width:i,height:r},this.internals.getGraphDimensions(),this.internals.getStagePadding()),y=function(F){var W=rn(p,F);return{x:(1+W.x)*i/2,y:(1-W.y)*r/2}},v=y({x:u,y:f}),m=y({x:d,y:f}),x=y({x:u,y:g}),b=y({x:d,y:g}),_={x1:Math.min(v.x,m.x,x.x,b.x),y1:Math.min(v.y,m.y,x.y,b.y),x2:Math.max(v.x,m.x,x.x,b.x),y2:Math.max(v.y,m.y,x.y,b.y)},S=this.internals,k=S.settings,w=S.nodeDataCache,E=S.nodesWithForcedLabels,T=this.labelGrid.getLabelsToDisplay(t.ratio,k.labelDensity,_);xo(T,E);for(var R=0,I=T.length;R<I;R++){var C=T[R],L=w[C];if(!this.displayedNodeLabels.has(C)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<u||L.x>d||L.y<f||L.y>g)){var A=this.internals.framedGraphToViewport(L),M=A.x,G=A.y,z=this.internals.scaleSize(L.size);!Wt(L)&&z<k.labelRenderedSizeThreshold||M<-Hn-z||M>i+Hn+z||G<-jn-z||G>r+jn+z||this.displayedNodeLabels.add(C)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,a=t.nodeDataCache,i=t.nodeDataTexture;if(!i)return{data:this.framePassPoints,count:0};var r=this.displayedNodeLabels.size*3;this.framePassPoints.length<r&&(this.framePassPoints=new Float32Array(r));var o=this.framePassPoints,s=0,l=U(this.displayedNodeLabels),c;try{for(l.s();!(c=l.n()).done;){var u,d,f=c.value,g=a[f];if(g){var p=i.getIndex(f);p<0||(o[s*3]=p,o[s*3+1]=(u=dn[g.labelPosition||It.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(d=g.labelAngle)!==null&&d!==void 0?d:0,s++)}}}catch(y){l.e(y)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,a){var i=this.internals,r=i.nodeDataCache,o=i.labelProgram,s=i.primitives,l=i.nodeDataTexture,c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;if(!this.renderedNodeLabels.has(f)){var g=r[f];a&&g.labelDepth!==a||(this.renderedNodeLabels.add(f),c.push(f))}}}catch(We){u.e(We)}finally{u.f()}if(c.length!==0){if(this.labelsDirty){for(var p,y,v,m=0,x=0,b=c.length;x<b;x++){var _=r[c[x]];m+=_.label.length}o.reallocate(m);for(var S=14,k=(p=s==null||(y=s.nodes)===null||y===void 0||(y=y.label)===null||y===void 0?void 0:y.margin)!==null&&p!==void 0?p:hn,w=It.labelPosition,E=(s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0||(v=v.font)===null||v===void 0?void 0:v.family)||"sans-serif",T=new Map,R=0,I=0,C=c.length;I<C;I++){var L,A,M,G,z=c[I],N=r[z],F=N.labelFont||E,W=T.get(F);if(W===void 0){var K=Ni(F),V=K.family,te=K.weight,J=K.style;W=o.registerFont(V,te,J),T.set(F,W)}var ee={text:N.label,x:N.x,y:N.y,size:(L=N.labelSize)!==null&&L!==void 0?L:S,color:N.labelColor,nodeSize:N.size,margin:k,position:(A=N.labelPosition)!==null&&A!==void 0?A:w,hidden:!1,forceLabel:Wt(N),type:"default",zIndex:(M=N.zIndex)!==null&&M!==void 0?M:0,parentType:"node",parentKey:z,fontKey:W,labelAngle:(G=N.labelAngle)!==null&&G!==void 0?G:0,nodeIndex:l.getIndex(z)},lt=o.processLabel(z,R,ee);R+=lt}o.invalidateBuffers()}o.render(t)}}},{key:"renderBackdrops",value:function(t,a){var i=this.internals,r=i.backdropProgram,o=i.nodeDataCache,s=i.nodesWithBackdrop,l=i.attachmentManager,c=i.pixelRatio,u=i.nodeDataTexture,d=[],f=U(s),g;try{for(f.s();!(g=f.n()).done;){var p,y=g.value,v=o[y];if(!(!v||v.visibility==="hidden")&&!(a&&v.depth!==a)){var m=(p=u?.getIndex(y))!==null&&p!==void 0?p:-1;m<0||d.push({key:y,nodeIndex:m})}}}catch(an){f.e(an)}finally{f.f()}if(d.length!==0){r.reallocate(d.length);for(var x=0;x<d.length;x++){var b,_,S,k,w,E,T,R,I=d[x],C=I.key,L=I.nodeIndex,A=o[C],M=this.displayedNodeLabels.has(C),G=M?this.measureNodeLabel(A):{width:0,height:0,textHeight:0},z=G.textHeight,N=G.width,F=G.height,W=0,K=0;if(M&&A.labelAttachment&&l){var V=l.getEntry(C,A.labelAttachment);if(V){var te=A.labelAttachmentPlacement||"below";if(te==="below"||te==="above"){var J=V.height/c;F+=J+Vt,N=Math.max(N,V.width/c),K=te==="below"?(J+Vt)/2:-(J+Vt)/2}else{var ee=V.width/c;N+=ee+Vt,F=Math.max(F,V.height/c),W=te==="right"?(ee+Vt)/2:-(ee+Vt)/2}}}var lt=A.backdropColor?Pt(A.backdropColor):[255,255,255,255],We=A.backdropShadowColor?Pt(A.backdropShadowColor):[0,0,0,128],At=lt.map(function(an){return an/255}),En=We.map(function(an){return an/255}),ra=(b=A.backdropShadowBlur)!==null&&b!==void 0?b:12,oa=(_=A.backdropPadding)!==null&&_!==void 0?_:6,sa=A.backdropBorderColor?Pt(A.backdropBorderColor):[0,0,0,0],yg=sa.map(function(an){return an/255}),bg=(S=A.backdropBorderWidth)!==null&&S!==void 0?S:0,xg=(k=A.backdropCornerRadius)!==null&&k!==void 0?k:0,Al=(w=A.backdropLabelPadding)!==null&&w!==void 0?w:-1,Sg=Al<0?oa:Al,Tg=(E=Ay[(T=A.backdropArea)!==null&&T!==void 0?T:"both"])!==null&&E!==void 0?E:0,_g={key:C,nodeIndex:L,label:A.label,labelWidth:N,labelHeight:F,textHeight:z,type:"default",position:A.labelPosition||It.labelPosition,labelAngle:(R=A.labelAngle)!==null&&R!==void 0?R:0,backdropColor:At,backdropShadowColor:En,backdropShadowBlur:ra,backdropPadding:oa,backdropBorderColor:yg,backdropBorderWidth:bg,backdropCornerRadius:xg,backdropLabelPadding:Sg,backdropArea:Tg,labelBoxOffset:[W,K]};r.processBackdrop(x,_g)}r.invalidateBuffers(),r.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,a){var i=this.internals,r=i.labelBackgroundProgram,o=i.nodeDataCache,s=i.nodeDataTexture,l=Ne.nodeLabel.writesPickingThisFrame(this.internals),c=[],u=U(this.displayedNodeLabels),d;try{for(u.s();!(d=u.n()).done;){var f=d.value,g=o[f];!g||g.visibility==="hidden"||a&&g.labelDepth!==a||!l&&!g.labelBackgroundColor||c.push(f)}}catch(L){u.e(L)}finally{u.f()}if(c.length!==0){r.reallocate(c.length);for(var p=0;p<c.length;p++){var y,v,m,x,b=c[p],_=o[b],S=(y=s?.getIndex(b))!==null&&y!==void 0?y:-1;if(!(S<0)){var k=this.measureNodeLabel(_),w=k.width,E=k.height,T=k.textHeight,R=mn(this.internals.pickingState,"nodeLabel",b)||mn(this.internals.pickingState,"node",b),I=_.labelBackgroundColor?je(_.labelBackgroundColor):je("transparent"),C={nodeIndex:S,id:on(R),color:I,labelWidth:w,labelHeight:E,textHeight:T,positionMode:(v=dn[_.labelPosition||It.labelPosition])!==null&&v!==void 0?v:0,labelAngle:(m=_.labelAngle)!==null&&m!==void 0?m:0,padding:(x=_.labelBackgroundPadding)!==null&&x!==void 0?x:qi};r.processLabelBackground(p,C)}}r.invalidateBuffers(),r.render(t)}}},{key:"cacheAttachments",value:function(t){var a=this.internals,i=a.attachmentManager,r=a.pixelRatio,o=a.nodeDataCache,s=a.nodesWithBackdrop,l=a.graph;if(i){var c=U(s),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;if(this.displayedNodeLabels.has(d)){var f=o[d];if(!(!f||f.visibility==="hidden")&&!(t&&f.depth!==t)&&f.labelAttachment){var g=l.getNodeAttributes(d),p=this.measureNodeLabel(f),y=p.width,v=p.height,m={node:d,attributes:g,pixelRatio:r,labelWidth:y,labelHeight:v};i.renderAttachment(d,f.labelAttachment,m)}}}}catch(x){c.e(x)}finally{c.f()}i.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,a){var i=this.internals,r=i.attachmentManager,o=i.attachmentProgram,s=i.nodeDataCache,l=i.nodesWithBackdrop,c=i.pixelRatio,u=i.nodeDataTexture;if(!(!r||!o)){var d=0;o.reallocateAttachments(l.size);var f=U(l),g;try{for(f.s();!(g=f.n()).done;){var p,y,v,m,x=g.value;if(this.displayedNodeLabels.has(x)){var b=s[x];if(!(!b||b.visibility==="hidden")&&!(a&&b.labelDepth!==a)&&b.labelAttachment){var _=r.getEntry(x,b.labelAttachment);if(_){var S=(p=u?.getIndex(x))!==null&&p!==void 0?p:-1;if(!(S<0)){var k=this.measureNodeLabel(b),w=k.width,E=k.height,T=k.textHeight,R=(y=Kc[b.labelAttachmentPlacement||"below"])!==null&&y!==void 0?y:0;o.processAttachment(d,{nodeIndex:S,atlasX:_.x,atlasY:_.y,atlasW:_.width,atlasH:_.height,attachWidth:_.width/c,attachHeight:_.height/c,positionMode:(v=dn[b.labelPosition||It.labelPosition])!==null&&v!==void 0?v:0,attachmentPlacement:R,labelWidth:w,labelHeight:E,textHeight:T,labelAngle:(m=b.labelAngle)!==null&&m!==void 0?m:0}),d++}}}}}}catch(I){f.e(I)}finally{f.f()}d!==0&&(o.reallocateAttachments(d),r.bindTexture(Aa),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,a=t.graph,i=t.stateManager,r=t.settings,o=t.edgesWithForcedLabels,s=i.getHighlightedNodes(),l=r.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,r.labelDensity)):this.displayedNodeLabels,c=i.hovered,u=wy({graph:a,hoveredNode:c?.kind==="node"?c.key:null,displayedNodeLabels:l,highlightedNodes:s});xo(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var a=this.internals,i=a.graph,r=a.nodeDataCache,o=a.edgeDataCache,s=[],l=new Set,c=0,u=this.edgeLabelCandidates.length;c<u;c++){var d=this.edgeLabelCandidates[c];if(!l.has(d)){l.add(d);var f=i.extremities(d),g=r[f[0]],p=r[f[1]],y=o[d];!y||!g||!p||y.visibility==="hidden"||y.labelVisibility==="hidden"||g.visibility==="hidden"||p.visibility==="hidden"||t&&y.labelDepth!==t||y.label&&s.push(d)}}return s}},{key:"renderEdgeLabels",value:function(t,a){var i=this.internals,r=i.graph,o=i.nodeDataCache,s=i.edgeDataCache,l=i.primitives,c=i.edgeLabelProgram,u=i.nodeDataTexture,d=i.edgeDataTexture;if(c){var f=this.filterEdgeLabelsForDepth(a),g=U(f),p;try{for(g.s();!(p=g.n()).done;){var y=p.value;this.displayedEdgeLabels.add(y)}}catch(ee){g.e(ee)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var v,m,x=0,b=U(f),_;try{for(b.s();!(_=b.n()).done;){var S=_.value;x+=s[S].label.length}}catch(ee){b.e(ee)}finally{b.f()}c.reallocate(x);var k=(v=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&v!==void 0?v:5,w="over",E=0,T=U(f),R;try{for(T.s();!(R=T.n()).done;){var I,C,L=R.value,A=r.extremities(L),M=A[0],G=A[1],z=o[M],N=o[G],F=s[L],W=u.getIndex(M),K=u.getIndex(G),V=d.getIndex(L),te={text:F.label,x:(z.x+N.x)/2,y:(z.y+N.y)/2,size:ju,color:F.labelColor,nodeSize:0,nodeIndex:-1,margin:k,position:(I=F.labelPosition)!==null&&I!==void 0?I:w,hidden:!1,forceLabel:Wt(F),type:"default",zIndex:(C=F.zIndex)!==null&&C!==void 0?C:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:z.x,sourceY:z.y,targetX:N.x,targetY:N.y,sourceSize:z.size,targetSize:N.size,sourceShape:z.shape||"circle",targetShape:N.shape||"circle",edgeSize:F.size,offset:0,edgeAttributes:F,sourceNodeIndex:W,targetNodeIndex:K,edgeIndex:V},J=c.processEdgeLabel(L,E,te);E+=J}}catch(ee){T.e(ee)}finally{T.f()}c.invalidateBuffers()}c.render(t)}}}},{key:"renderEdgeLabelBackgrounds",value:function(t,a){var i,r,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,c=o.edgeDataCache,u=o.primitives,d=o.edgeDataTexture;if(!(!d||!l||!s)){var f=Ne.edgeLabel.writesPickingThisFrame(this.internals),g=(i=u==null||(r=u.edges)===null||r===void 0||(r=r.label)===null||r===void 0?void 0:r.margin)!==null&&i!==void 0?i:5,p="over",y=this.filterEdgeLabelsForDepth(a),v=[],m=U(y),x;try{for(m.s();!(x=m.n()).done;){var b=x.value;!f&&!c[b].labelBackgroundColor||v.push(b)}}catch(z){m.e(z)}finally{m.f()}if(v.length!==0){s.reallocate(v.length);for(var _=0;_<v.length;_++){var S,k,w,E=v[_],T=c[E],R=T.label,I=l.measureLabelAtlasWidth(R),C=(S=T.labelPosition)!==null&&S!==void 0?S:p,L=typeof C=="string"&&(k=Cy[C])!==null&&k!==void 0?k:0,A=mn(this.internals.pickingState,"edgeLabel",E)||mn(this.internals.pickingState,"edge",E),M=T.labelBackgroundColor?je(T.labelBackgroundColor):je("transparent"),G={edgeIndex:d.getIndex(E),baseFontSize:ju,totalTextWidth:I,positionMode:L,margin:g,padding:(w=T.labelBackgroundPadding)!==null&&w!==void 0?w:Ry,color:M,id:on(A),edgeAttributes:T};s.processEdgeLabelBackground(_,E,G)}s.invalidateBuffers(),s.render(t)}}}}])})(),Ly=(function(){function e(n,t,a,i){ie(this,e),D(this,"nodeStates",new Map),D(this,"edgeStates",new Map),D(this,"hovered",null),D(this,"dirtyNodes",new Set),D(this,"dirtyEdges",new Set),D(this,"graphStateChanged",!1),D(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=a,this.customGraphStateDefaults=i,this.graphState=fo(i)}return re(e,[{key:"getNodeState",value:function(t){t=""+t;var a=this.nodeStates.get(t);return a||(a=pc(this.customNodeStateDefaults),this.nodeStates.set(t,a)),a}},{key:"getEdgeState",value:function(t){t=""+t;var a=this.edgeStates.get(t);return a||(a=mc(this.customEdgeStateDefaults),this.edgeStates.set(t,a)),a}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,a=U(this.nodeStates),i;try{for(a.s();!(i=a.n()).done;){var r=se(i.value,2),o=r[0],s=r[1];s.isHighlighted&&t.add(o)}}catch(l){a.e(l)}finally{a.f()}return t}},{key:"setNodeState",value:function(t,a){t=""+t;var i=this.getNodeState(t);if(Nn(i,a)){var r=$($({},i),a);this.nodeStates.set(t,r),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,a){t=""+t;var i=this.getEdgeState(t);if(Nn(i,a)){var r=$($({},i),a);this.edgeStates.set(t,r),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,i,r),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(Nn(this.graphState,t)){var a=$($({},this.graphState),t);a.isIdle=!a.isPanning&&!a.isZooming&&!a.isDragging,this.graphState=a,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,a){var i=!1,r=U(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(Nn(l,a)){var c=$($({},l),a);this.nodeStates.set(s,c),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,a){var i=!1,r=U(t),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(Nn(l,a)){var c=$($({},l),a);this.edgeStates.set(s,c),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,c),i=!0}}}catch(u){r.e(u)}finally{r.f()}i&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(t){var a=U(t),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;this.dirtyNodes.add(r)}}catch(o){a.e(o)}finally{a.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(t){var a=U(this.nodeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeNode(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"pruneEdges",value:function(t){var a=U(this.edgeStates.keys()),i;try{for(a.s();!(i=a.n()).done;){var r=i.value;t(r)||this.removeEdge(r)}}catch(o){a.e(o)}finally{a.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(ar("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(ar("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=fo(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,a){this.hovered&&this.hovered.key===a&&ar(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,a=!1,i=!1,r=!1,o=U(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=se(s.value,2),c=l[1];if(c.isHovered&&(a=!0),c.isHighlighted&&(i=!0),c.isDragged&&(r=!0),a&&i&&r)break}}catch(d){o.e(d)}finally{o.f()}!a&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(a=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!r;(this.graphState.hasHovered!==a||this.graphState.hasHighlighted!==i||this.graphState.isDragging!==r||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a,hasHighlighted:i,isDragging:r,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var t,a=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!a){var i=U(this.edgeStates),r;try{for(i.s();!(r=i.n()).done;){var o=se(r.value,2),s=o[1];if(s.isHovered){a=!0;break}}}catch(l){i.e(l)}finally{i.f()}}this.graphState.hasHovered!==a&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:a})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,a,i){var r;if(a.isHovered!==i.isHovered)if(i.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((r=this.hovered)===null||r===void 0?void 0:r.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),Vu=1,qu=2,Ku=3,Xu=4,Py=(function(e){function n(t,a){var i,r,o,s,l,c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};ie(this,n),l=be(this,n),D(l,"nodeReducer",null),D(l,"edgeReducer",null),D(l,"stageCanvas",null),D(l,"mouseLayer",null),D(l,"gestureHint",null),D(l,"extraElements",{}),D(l,"webGLContext",null),D(l,"pickingFrameBuffer",null),D(l,"pickingTexture",null),D(l,"pickingDepthBuffer",null),D(l,"activeListeners",{}),D(l,"nodeVariableEntries",[]),D(l,"edgeVariableEntries",[]),D(l,"edgePathsByName",new Map),D(l,"nodeProgramIndex",{}),D(l,"edgeProgramIndex",{}),D(l,"edgeTextureIndexCache",{}),D(l,"nodeGraphCoords",{}),D(l,"nodeExtent",{x:[0,1],y:[0,1]}),D(l,"matrix",He()),D(l,"invMatrix",He()),D(l,"correctionRatio",1),D(l,"frameId",0),D(l,"customBBox",null),D(l,"gpuTimerExt",void 0),D(l,"activeGpuTimerQuery",null),D(l,"pendingGpuTimerQueries",[]),D(l,"normalizationFunction",Pi({x:[0,1],y:[0,1]})),D(l,"graphToViewportRatio",1),D(l,"pickingState",oy()),D(l,"prevNodeVisibilities",{}),D(l,"width",0),D(l,"height",0),D(l,"autoRescaleFrozen",!1),D(l,"stylesDeclaration",null),D(l,"resolvedStageStyle",{}),D(l,"renderFrame",null),D(l,"contextLost",!1),D(l,"pendingProcess","full"),D(l,"needToRefreshState",!1),D(l,"checkEdgesEventsFrame",null),D(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),D(l,"depthLayers",Z(Ei)),D(l,"customLayerPrograms",new Map),D(l,"nodeShapeSlug",null),D(l,"sdfAtlas",null),D(l,"depthRanges",{nodes:{},edges:{}}),D(l,"nodeBaseDepth",{}),D(l,"edgeBaseDepth",{});var u=c.primitives,d=c.styles,f=c.settings,g=f===void 0?{}:f,p=c.nodeReducer,y=c.edgeReducer,v=c.customNodeState,m=c.customEdgeState,x=c.customGraphState;l.stateManager=new Ly(function(){return l.scheduleStateRefresh()},v,m,x);var b=u??bc;l.stylesDeclaration=d?{nodes:(i=d.nodes)!==null&&i!==void 0?i:Ci.nodes,edges:(r=d.edges)!==null&&r!==void 0?r:Ci.edges,stage:d.stage}:Ci,l.nodeReducer=p??null,l.edgeReducer=y??null;var _=go(l.stylesDeclaration.nodes);l.nodeReducer&&(_.dependency="graph-state"),l.edgeStyleAnalysis=go(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=bo(l.stylesDeclaration.stage,l.stateManager.graphState));var S=wc(g);if(Mi(S),S.enableNodeDrag){var k=_.xAttribute,w=_.yAttribute;if((!k||!w)&&!S.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Ec(t),!(a instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=a,l.edgeGroups=new ry(t,function(N,F){for(var W=0;W<N.length;W++){var K=l.stateManager.getEdgeState(N[W]);K.parallelIndex=W,K.parallelCount=F}});var E=new iy(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(N,F){return l.emit(N,F)});if(l.depthLayers=(o=b.depthLayers)!==null&&o!==void 0?o:Z(Ei),!(d!=null&&d.nodes)&&!_i.every(function(N){return l.depthLayers.includes(N)}))throw new Error("Sigma: depthLayers must include ".concat(_i.join(", ")," for the built-in node styles."));if(!(d!=null&&d.edges)&&!ki.every(function(N){return l.depthLayers.includes(N)}))throw new Error("Sigma: depthLayers must include ".concat(ki.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Ho(l.depthLayers),edges:new Ho(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Fn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var T=new Du(l.webGLContext),R=new jo(l.webGLContext,{channels:1}),I=new Lu(l.webGLContext),C=new jo(l.webGLContext,{channels:4}),L=l.webGLContext,A=new Ey({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(F,W){var K;return Qu(l.internals,(K=l.pickingState.lookup[F])!==null&&K!==void 0?K:null,W)}}),M=l.initPrograms(b,S),G=b==null||(s=b.nodes)===null||s===void 0?void 0:s.labelAttachments,z=null;return G&&Object.keys(G).length>0&&(z=new Ru(L,G,function(){return l.scheduleRender()})),l.internals=$($({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:S,primitives:b,pixelRatio:xa(),graph:t,stateManager:l.stateManager,dragManager:E,hoverResolver:A,nodeStyleAnalysis:_,pickingState:l.pickingState},M),{},{attachmentManager:z,nodeDataTexture:T,nodeFrameTexture:R,edgeDataTexture:I,edgeFrameTexture:C,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(F){return l.getHitAtPosition(F)},setNodeState:function(F,W){return l.setNodeState(F,W)},setEdgeState:function(F,W){return l.setEdgeState(F,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(F){return l.viewportToFramedGraph(F)},viewportToGraph:function(F){return l.viewportToGraph(F)},framedGraphToViewport:function(F){return l.framedGraphToViewport(F)},scaleSize:function(F){return l.scaleSize(F)},emit:function(F,W){return l.emit(F,W)}}),l.labelRenderer=new Dy(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Mu,l.bindCameraHandlers(),l.mouseCaptor=new ey(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new ay(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return xe(n,e),re(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new un,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var a=this.webGLContext;if(!this.pickingFrameBuffer)return this;var i=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),r=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);a.bindFramebuffer(a.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&a.deleteTexture(this.pickingTexture);var o=a.createTexture();o&&(a.bindTexture(a.TEXTURE_2D,o),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,i,r,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&a.deleteRenderbuffer(this.pickingDepthBuffer);var s=a.createRenderbuffer();return s&&(a.bindRenderbuffer(a.RENDERBUFFER,s),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,i,r),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,s),this.pickingDepthBuffer=s),a.bindFramebuffer(a.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var a=this;return this.activeListeners.camera=function(){a.refreshMatrices(),a.labelRenderer.labelsDirty=!0,a.scheduleRender()},this.activeListeners.cameraAnimationStart=function(i){var r=i.from,o=i.to;r.ratio!==o.ratio&&a.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){a.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(a){var i;if(this.contextLost)return null;var r=this.webGLContext;r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer);var o=oo(r,this.pickingFrameBuffer,a.x,a.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Ti.apply(void 0,Z(o));return(i=this.pickingState.lookup[s])!==null&&i!==void 0?i:null}},{key:"bindEventHandlers",value:function(){return fy(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var a=this;return gy({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){a.pendingProcess="full",a.scheduleRender()},markNodesDirty:function(r){a.internals.nodeStyleAnalysis.dependency==="graph-state"&&a.stateManager.markNodesDirty(r)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){py(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(a){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&a.shape&&a.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[a.shape]]:Gn(a.shape||"circle")}},{key:"processNodes",value:function(){var a=this,i=this.internals.graph,r=this.internals.settings,o=this.getDimensions(),s=r.autoRescale,l=r.autoRescaleContent,c=this.nodeExtent;if(s===!1){var u=o.width,d=o.height;c={x:[-u/2,u/2],y:[-d/2,d/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(c=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(c=by({extent:c,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:r.zoomToSizeRatioFunction,itemSizesReference:r.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(K,V){return a.labelRenderer.nodeLabelBox(K,V)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=c,this.normalizationFunction=Pi(this.customBBox||this.nodeExtent);var f=new Mu,g=Lt(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,r.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,r.labelGridCellSize);var p=r.renderEdgeLabels&&r.edgeLabelAnchors==="allNodes",y=!1;er(this.pickingState,"node");for(var v=i.nodes(),m=0,x=v.length;m<x;m++){var b=v[m],_=this.internals.nodeDataCache[b],S=this.nodeGraphCoords[b];_.x=S.x,_.y=S.y,this.normalizationFunction.applyTo(_),_.visibility!==this.prevNodeVisibilities[b]&&(y=!0),typeof _.label=="string"&&_.visibility!=="hidden"&&_.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(b,_.size,this.framedGraphToViewport(_,{matrix:g})),p&&_.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(b,_.size,this.framedGraphToViewport(_,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(v.length);var k=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var w=this.internals.nodeDataCache,E=U(this.depthLayers),T;try{for(E.s();!(T=E.n()).done;){var R=T.value,I=this.itemBuckets.nodes.getSorted(R,function(W){return w[W].zIndex});if(I.length!==0){this.depthRanges.nodes[R]=[{offset:k,count:I.length}];var C=U(I),L;try{for(C.s();!(L=C.n()).done;){var A=L.value;this.nodeBaseDepth[A]=R,Ou(this.pickingState,"node",A),this.addNodeToProgram(A,k++)}}catch(W){C.e(W)}finally{C.f()}}}}catch(W){E.e(W)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var M=0,G=v.length;M<G;M++)this.prevNodeVisibilities[v[M]]=this.internals.nodeDataCache[v[M]].visibility;this.labelRenderer.processWebGLLabels(v);var z=U(this.customLayerPrograms.values()),N;try{for(z.s();!(N=z.n()).done;){var F=N.value.program;F.cacheData&&F.cacheData()}}catch(W){z.e(W)}finally{z.f()}return y}},{key:"processEdges",value:function(){var a=this.internals.graph,i=a.edges();this.edgeProgram.reallocate(i.length);var r=0;er(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=U(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,u=this.itemBuckets.edges.getSorted(c,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[c]=[{offset:r,count:u.length}];var d=U(u),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.edgeBaseDepth[g]=c,Ou(this.pickingState,"edge",g),this.addEdgeToProgram(g,r++)}}catch(p){d.e(p)}finally{d.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(a,i,r){var o=this.nodeProgramIndex[a];o!==void 0&&(To(this.depthRanges.nodes,i,o),_o(this.depthRanges.nodes,r,o))}},{key:"updateEdgeDepthRanges",value:function(a,i,r){var o=this.edgeProgramIndex[a];o!==void 0&&(To(this.depthRanges.edges,i,o),_o(this.depthRanges.edges,r,o))}},{key:"handleSettingsUpdate",value:function(){var a=this,i=this.internals.settings;return this.camera.minRatio=i.minCameraRatio,this.camera.maxRatio=i.maxCameraRatio,this.camera.enabledZooming=i.enableCameraZooming,this.camera.enabledPanning=i.enableCameraPanning,this.camera.enabledRotation=i.enableCameraRotation,i.cameraPanBoundaries?this.camera.constrainState=function(r){return a.cleanCameraState(r,i.cameraPanBoundaries&&ae(i.cameraPanBoundaries)==="object"?i.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=i.gestureTarget==="graph"?"none":i.gestureTarget==="shared"?"pan-x pan-y":"auto",i.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=i.tolerance,o=r===void 0?0:r,s=i.boundaries,l=$({},a),c=s||this.nodeExtent,u=se(c.x,2),d=u[0],f=u[1],g=se(c.y,2),p=g[0],y=g[1],v=[this.graphToViewport({x:d,y:p},{cameraState:a}),this.graphToViewport({x:f,y:p},{cameraState:a}),this.graphToViewport({x:d,y},{cameraState:a}),this.graphToViewport({x:f,y},{cameraState:a})],m=1/0,x=-1/0,b=1/0,_=-1/0;v.forEach(function(A){var M=A.x,G=A.y;m=Math.min(m,M),x=Math.max(x,M),b=Math.min(b,G),_=Math.max(_,G)});var S=x-m,k=_-b,w=this.getDimensions(),E=w.width,T=w.height,R=0,I=0;if(S>=E?x<E-o?R=x-(E-o):m>o&&(R=m-o):x>E+o?R=x-(E+o):m<-o&&(R=m+o),k>=T?_<T-o?I=_-(T-o):b>o&&(I=b-o):_>T+o?I=_-(T+o):b<-o&&(I=b+o),R||I){var C=this.viewportToFramedGraph({x:0,y:0},{cameraState:a}),L=this.viewportToFramedGraph({x:R,y:I},{cameraState:a});R=L.x-C.x,I=L.y-C.y,l.x+=R,l.y+=I}return l}},{key:"refreshMatrices",value:function(){var a=this.camera.getState(),i=this.getDimensions(),r=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Lt(a,i,r,o),this.invMatrix=Lt(a,i,r,o,!0),this.correctionRatio=ro(this.matrix,a,i),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var a;this.emit("beforeProcess"),(a=this.internals.attachmentManager)===null||a===void 0||a.clear();var i=$({},this.pickingState.idsByKind),r=this.processNodes();(this.pendingProcess==="full"||r)&&this.processEdges(),sy(this.pickingState,this.internals),ly(i,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var a=this;if(this.contextLost)return this;this.emit("beforeRender");var i=function(){return a.internals.hoverResolver.frameRendered(),a.emit("afterRender"),a};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return i();var r=this.mouseCaptor,o=this.camera.isAnimating()||r.isMoving||r.draggedEvents||r.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,c=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=c}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(ee){return ee.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var d=this.getRenderParams(),f=Ne.edge.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),y=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,p,y),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Ku),this.internals.edgeDataTexture.bind(Xu),this.edgeFramePass.run(d,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Vu),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),m=v.data,x=v.count;this.nodeFramePass.run(m,x,this.internals.nodeFrameTexture,d,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(qu)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var b=U(this.customLayerPrograms.values()),_;try{for(b.s();!(_=b.n()).done;){var S=_.value.program;S.preRender&&S.preRender(d)}}catch(ee){b.e(ee)}finally{b.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var k=!this.internals.settings.hideLabelsOnMove||!o,w=U(this.depthLayers),E;try{for(w.s();!(E=w.n()).done;){var T=E.value,R=U(this.customLayerPrograms.values()),I;try{for(R.s();!(I=R.n()).done;){var C=I.value;C.depth===T&&C.program.render(d)}}catch(ee){R.e(ee)}finally{R.f()}var L=this.depthRanges.edges[T];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var A=U(L),M;try{for(A.s();!(M=A.n()).done;){var G=M.value,z=G.offset,N=G.count;N>0&&this.edgeProgram.render(f,z,N)}}catch(ee){A.e(ee)}finally{A.f()}}this.internals.settings.renderEdgeLabels&&k&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ne.edgeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderEdgeLabels(d,T)),this.labelRenderer.cacheAttachments(T),this.labelRenderer.renderBackdrops($($({},d),{},{pickingFrameBuffer:null}),T);var F=this.depthRanges.nodes[T];if(F){var W=U(F),K;try{for(W.s();!(K=W.n()).done;){var V=K.value,te=V.offset,J=V.count;J>0&&this.nodeProgram.render(d,te,J)}}catch(ee){W.e(ee)}finally{W.f()}}k&&(this.labelRenderer.renderAttachments($($({},d),{},{pickingFrameBuffer:null}),T),this.labelRenderer.renderLabelBackgrounds(Ne.nodeLabel.writesPickingThisFrame(this.internals)?d:$($({},d),{},{pickingFrameBuffer:null}),T),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(d,T))}}catch(ee){w.e(ee)}finally{w.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,p,y,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),i()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(a){return a!==null})}},{key:"logRenderStats",value:function(a){var i={},r=U(a),o;try{for(r.s();!(o=r.n()).done;){var s=o.value;i[s.constructor.name]=$({},s.debugStats)}}catch(l){r.e(l)}finally{r.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(i)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var a=this.getGpuTimerExtension();if(a){var i=this.webGLContext,r=i.createQuery();r&&(i.beginQuery(a.TIME_ELAPSED_EXT,r),this.activeGpuTimerQuery=r)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var a=this.webGLContext,i=this.gpuTimerExt;if(!i){this.pendingGpuTimerQueries.forEach(function(d){var f=d.query;return a.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var r=a.getParameter(i.GPU_DISJOINT_EXT),o=[],s=U(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var c=l.value;if(!a.getQueryParameter(c.query,a.QUERY_RESULT_AVAILABLE)){o.push(c);continue}if(!r){var u=a.getQueryParameter(c.query,a.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(c.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}a.deleteQuery(c.query)}}catch(d){s.e(d)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(a,i,r){var o=a;o.x===void 0&&(o.x=i.x),o.y===void 0&&(o.y=i.y),a.highlighted=r.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var c,u,d=se(this.nodeVariableEntries[s],2),f=d[0],g=d[1];o[f]=(c=(u=o[f])!==null&&u!==void 0?u:i[f])!==null&&c!==void 0?c:g.default}}},{key:"addNode",value:function(a){var i=this.internals.graph.getNodeAttributes(a),r=this.stateManager.getNodeState(a),o=this.internals.nodeDataCache[a]||{};if(vo(this.stylesDeclaration.nodes,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,i,r),this.nodeReducer){var s=this.nodeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(a,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[a]=o,this.nodeGraphCoords[a]={x:o.x,y:o.y},ln(this.internals.nodesWithForcedLabels,a,Wt(o)),ln(this.internals.nodesWithBackdrop,a,So(o)),this.itemBuckets.nodes.set(a,o.depth)}},{key:"updateNode",value:function(a){this.addNode(a);var i=this.internals.nodeDataCache[a];this.normalizationFunction.applyTo(i)}},{key:"removeNode",value:function(a){Bu(this.pickingState,"node",a),this.itemBuckets.nodes.remove(a),delete this.internals.nodeDataCache[a],delete this.nodeGraphCoords[a],delete this.nodeProgramIndex[a],this.internals.nodeDataTexture.free(a),this.internals.dragManager.removeNode(a),this.stateManager.removeNode(a),this.internals.nodesWithForcedLabels.delete(a),this.internals.nodesWithBackdrop.delete(a)}},{key:"postEvaluateEdge",value:function(a,i){for(var r=a,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,c,u=se(this.edgeVariableEntries[o],2),d=u[0],f=u[1];r[d]=(l=(c=r[d])!==null&&c!==void 0?c:i[d])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(a,i,r){var o;if(!(r.parallelCount<=1)){var s=this.internals.graph.source(a),l=this.internals.graph.target(a),c=s===l,u=c?i.selfLoopPath||i.path:i.parallelPath||i.path,d=u?this.edgePathsByName.get(u):void 0;if(d!=null&&d.spread){var f=(o=i.parallelSpread)!==null&&o!==void 0?o:.25,g=d.spread.compute(r.parallelIndex,r.parallelCount,f);!c&&this.internals.graph.isDirected(a)&&s>l&&(g=-g),i[d.spread.variable]=g}}}},{key:"addEdge",value:function(a){var i=this.internals.graph.getEdgeAttributes(a),r=this.stateManager.getEdgeState(a),o={};if(yo(this.stylesDeclaration.edges,i,r,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,i),this.edgeReducer){var s=this.edgeReducer(a,o,i,r,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}this.applyEdgeSpread(a,o,r),this.internals.edgeDataCache[a]=o,ln(this.internals.edgesWithForcedLabels,a,Wt(o)),this.itemBuckets.edges.set(a,o.depth)}},{key:"updateEdge",value:function(a){this.addEdge(a)}},{key:"removeEdge",value:function(a){this.itemBuckets.edges.remove(a),delete this.internals.edgeDataCache[a],delete this.edgeProgramIndex[a],delete this.edgeTextureIndexCache[a],this.internals.edgeDataTexture.free(a),Bu(this.pickingState,"edge",a),this.stateManager.removeEdge(a),this.internals.edgesWithForcedLabels.delete(a)}},{key:"clearNodeIndices",value:function(){var a;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(a=this.internals.nodeDataTexture)===null||a===void 0||a.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var a;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(a=this.internals.edgeDataTexture)===null||a===void 0||a.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),er(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),er(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(a,i){var r,o=this.internals.nodeDataCache[a];this.internals.nodeDataTexture.allocate(a),(r=this.internals.nodeDataTexture).updateNode.apply(r,[a,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(Z(Li(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(a);this.nodeProgram.process(mn(this.pickingState,"node",a),i,o,s),this.nodeProgramIndex[a]=i}},{key:"addEdgeToProgram",value:function(a,i){var r,o,s=this.internals.edgeDataCache[a],l=this.internals.graph.source(a),c=this.internals.graph.target(a),u=this.internals.edgeDataTexture.allocate(a);this.edgeTextureIndexCache[a]=u;var d=l===c,f=!d&&((r=(o=this.stateManager.getEdgeState(a))===null||o===void 0?void 0:o.parallelCount)!==null&&r!==void 0?r:1)>1,g=this.edgeProgram.resolveEdgeIds(s,d,f),p=g.pathId,y=g.headId,v=g.tailId,m=g.headLengthRatio,x=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(a,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(c),s.size,m,x,p,y,v),this.edgeProgram.process(mn(this.pickingState,"edge",a),i,this.internals.nodeDataCache[l],this.internals.nodeDataCache[c],s,u),this.edgeProgramIndex[a]=i}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Ku,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:qu,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Xu,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Vu,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var a=this.internals.settings,i=a.stagePadding,r=a.autoRescale;return r&&i||0}},{key:"getLayerElement",value:function(a){if(a==="mouse")return this.mouseLayer;var i=this.extraElements[a];if(!i)throw new Error('Sigma: layer "'.concat(a,'" does not exist'));return i}},{key:"initWebGLContext",value:function(){var a=this,i=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=i,this.stageCanvas.addEventListener("webglcontextlost",function(r){a.webGLContext&&(r.preventDefault(),a.contextLost=!0,a.renderFrame&&(cancelAnimationFrame(a.renderFrame),a.renderFrame=null),a.gpuTimerExt=void 0,a.activeGpuTimerQuery=null,a.pendingGpuTimerQueries=[],a.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){a.webGLContext&&!a.webGLContext.isContextLost()&&a.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var a=this.webGLContext,i=a.createFramebuffer();if(!i)throw new Error("Sigma: cannot create picking frame buffer");a.bindFramebuffer(a.FRAMEBUFFER,i);var r=a.createTexture();if(!r)throw new Error("Sigma: cannot create picking texture");a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,r,0);var o=a.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(a.bindRenderbuffer(a.RENDERBUFFER,o),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,1,1),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,o),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");a.bindFramebuffer(a.FRAMEBUFFER,null),this.pickingFrameBuffer=i,this.pickingTexture=r,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(a,i){var r=this,o=this.webGLContext,s=_u(o,this.pickingFrameBuffer,r,a?.nodes,i.antialiasNodes),l=s.nodeProgram,c=s.labelProgram,u=s.backdropProgram,d=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,p=s.shapeSlug,y=s.shapeNameToIndex,v=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var x=ku(o,this.pickingFrameBuffer,r,a?.edges,i.antialiasEdges,a?.nodes),b=x.edgeProgram,_=x.createLabelPrograms,S=x.framePass,k=x.variables,w=x.paths;return this.createEdgeLabelPrograms=_,this.edgeProgram=b,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(k),this.edgePathsByName=new Map(w.map(function(E){return[E.name,E]})),{labelProgram:c,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:d,attachmentProgram:f,nodeShapeMap:y??null,nodeGlobalShapeIds:v??null}}},{key:"restoreWebGLContext",value:function(){var a,i,r,o,s,l=this.internals;this.initPickingFramebuffer(),(a=l.nodeDataTexture)===null||a===void 0||a.restore(),(i=l.nodeFrameTexture)===null||i===void 0||i.restore(),(r=l.edgeDataTexture)===null||r===void 0||r.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value;d.program.kill(),d.program=d.factory(this.webGLContext)}}catch(f){c.e(f)}finally{c.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(a,i){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[a])throw new Error('Sigma: a layer named "'.concat(a,'" already exists'));var o=Fn(i,{position:"absolute"},{class:"sigma-".concat(a)});return r.style&&Object.assign(o.style,r.style),this.extraElements[a]=o,"beforeLayer"in r&&r.beforeLayer?this.getLayerElement(r.beforeLayer).before(o):"afterLayer"in r&&r.afterLayer?this.getLayerElement(r.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(a,"canvas",i)}},{key:"createWebGLContext",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=this.createCanvas(a,i);i.hidden&&r.remove();var o=r.getContext("webgl2",$({preserveDrawingBuffer:!1,antialias:!1,depth:!0},i));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(a){if(a==="stage"||a==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(a,'"'));var i=this.extraElements[a];if(!i)throw new Error("Sigma: cannot kill layer ".concat(a,", which does not exist"));return i.remove(),delete this.extraElements[a],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(a,i,r){var o;if(!this.depthLayers.includes(i))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(i,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(a))===null||o===void 0||o.program.kill();var s=r(this.webGLContext);return this.customLayerPrograms.set(a,{depth:i,factory:r,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(a){var i=this.customLayerPrograms.get(a);return i&&(i.program.kill(),this.customLayerPrograms.delete(a),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(a){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=a,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(a){return a===this.internals.graph?this:(this.stateManager.pruneNodes(function(i){return a.hasNode(i)}),this.stateManager.pruneEdges(function(i){return a.hasEdge(i)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=a,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var a=this.customBBox||this.nodeExtent;return{width:a.x[1]-a.x[0]||1,height:a.y[1]-a.y[0]||1}}},{key:"getNodeDisplayData",value:function(a){var i=this.internals.nodeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getEdgeDisplayData",value:function(a){var i=this.internals.edgeDataCache[a];return i?Object.assign({},i):void 0}},{key:"getNodeState",value:function(a){return this.stateManager.getNodeState(a)}},{key:"getEdgeState",value:function(a){return this.stateManager.getEdgeState(a)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(a,i){return this.stateManager.setNodeState(a,i),this}},{key:"setEdgeState",value:function(a,i){return this.stateManager.setEdgeState(a,i),this}},{key:"setGraphState",value:function(a){return this.stateManager.setGraphState(a),this}},{key:"_setPanning",value:function(a){this.stateManager.setGraphState({isPanning:a})}},{key:"_setZooming",value:function(a){this.stateManager.setGraphState({isZooming:a})}},{key:"_hasNodeDrag",value:function(){var a=this.internals.dragManager;return!!(a.pendingNode||a.session)}},{key:"_showGestureHint",value:function(a){var i=this.internals.settings;i.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new ky(this.container),this.gestureHint.show(a,i))}},{key:"setNodesState",value:function(a,i){return this.stateManager.setNodesState(a,i),this}},{key:"setEdgesState",value:function(a,i){return this.stateManager.setEdgesState(a,i),this}},{key:"updateContainerCursor",value:function(){var a=this.stateManager.hovered,i=this.resolvedStageStyle.cursor||"";this.container.style.cursor=a&&cy(this.internals,a)||i}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=bo(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return $({},this.internals.settings)}},{key:"getSetting",value:function(a){return this.internals.settings[a]}},{key:"getStyles",value:function(){return $({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return $({},this.internals.primitives)}},{key:"setSetting",value:function(a,i){return this.internals.settings[a]=i,Mi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(a,i){return this.setSetting(a,i(this.internals.settings[a])),this}},{key:"setSettings",value:function(a){return this.internals.settings=$($({},this.internals.settings),a),Mi(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(a){var i=this.width,r=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=xa(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!a&&i===this.width&&r===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(Z(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var a=this,i;this.stateManager.flushGraphStateFlags();var r=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(r)this.internals.graph.forEachNode(function(p){a.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=U(this.stateManager.dirtyNodes),c;try{for(l.s();!(c=l.n()).done;){var u=c.value;this.refreshNodeState(u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){a.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var d=U(this.stateManager.dirtyEdges),f;try{for(d.s();!(f=d.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(p){d.e(p)}finally{d.f()}}this.stateManager.graphStateChanged&&(i=this.stylesDeclaration)!==null&&i!==void 0&&i.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(a){var i=this.internals.nodeDataCache[a];if(!i||this.nodeReducer){var r,o,s,l,c=(r=this.internals.nodeDataCache[a])===null||r===void 0?void 0:r.depth,u=(o=this.internals.nodeDataCache[a])===null||o===void 0?void 0:o.zIndex,d=(s=this.internals.nodeDataCache[a])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(a);var f=this.internals.nodeDataCache[a];this.internals.attachmentManager&&f.labelAttachment!==d&&this.internals.attachmentManager.invalidateNode(a);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=Gn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[a,f.x,f.y,f.size,g].concat(Z(Li(f)),[f.color])),c&&f.depth!==c&&this.updateNodeDepthRanges(a,c,f.depth);var p=this.nodeProgramIndex[a];return p!==void 0&&(this.addNodeToProgram(a,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&f.zIndex!==u}var y=this.internals.graph.getNodeAttributes(a),v=this.stateManager.getNodeState(a),m=i.size,x=i.shape,b=i.depth,_=i.zIndex,S=i.labelAttachment,k=i.rotationAlignment,w=i.labelRotationAlignment,E=i.color;vo(this.stylesDeclaration.nodes,y,v,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateNode(i,y,v);var T=this.nodeGraphCoords[a],R=i.x!==T.x||i.y!==T.y;if(R&&(T.x=i.x,T.y=i.y),this.normalizationFunction.applyTo(i),this.internals.nodeShapeMap?(!i.shape||!(i.shape in this.internals.nodeShapeMap))&&(i.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(i.shape=this.nodeShapeSlug),this.internals.attachmentManager&&i.labelAttachment!==S&&this.internals.attachmentManager.invalidateNode(a),ln(this.internals.nodesWithForcedLabels,a,Wt(i)),ln(this.internals.nodesWithBackdrop,a,So(i)),R||i.size!==m||i.shape!==x||i.rotationAlignment!==k||i.labelRotationAlignment!==w||i.color!==E){var I,C;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&i.shape&&i.shape in this.internals.nodeShapeMap?C=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[i.shape]]:C=Gn(i.shape||"circle"),(I=this.internals.nodeDataTexture).updateNode.apply(I,[a,i.x,i.y,i.size,C].concat(Z(Li(i)),[i.color]))}this.itemBuckets.nodes.set(a,i.depth),i.depth!==b&&this.updateNodeDepthRanges(a,b,i.depth);var L=this.nodeProgramIndex[a];return L!==void 0&&(this.addNodeToProgram(a,L),this.nodeProgram.invalidateBuffers()),i.zIndex!==_}},{key:"refreshEdgeState",value:function(a){var i=this.internals.edgeDataCache[a];if(!i||this.edgeReducer){var r=i?.depth,o=i?.zIndex;this.updateEdge(a);var s=this.internals.edgeDataCache[a];r&&s.depth!==r&&this.updateEdgeDepthRanges(a,r,s.depth);var l=this.edgeProgramIndex[a];return l!==void 0&&(this.addEdgeToProgram(a,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var c=this.internals.graph.getEdgeAttributes(a),u=this.stateManager.getEdgeState(a),d=i.depth,f=i.zIndex,g=i.size,p=i.path,y=i.selfLoopPath,v=i.parallelPath,m=i.head,x=i.tail;yo(this.stylesDeclaration.edges,c,u,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateEdge(i,c),this.applyEdgeSpread(a,i,u),ln(this.internals.edgesWithForcedLabels,a,Wt(i)),this.itemBuckets.edges.set(a,i.depth),i.depth!==d&&this.updateEdgeDepthRanges(a,d,i.depth);var b=this.edgeProgramIndex[a];if(b!==void 0){var _=i.size!==g||i.path!==p||i.selfLoopPath!==y||i.parallelPath!==v||i.head!==m||i.tail!==x;if(_)this.addEdgeToProgram(a,b),this.edgeProgram.invalidateBuffers();else{var S=this.internals.graph.source(a),k=this.internals.graph.target(a),w=this.internals.nodeDataCache[S],E=this.internals.nodeDataCache[k],T=this.edgeTextureIndexCache[a];this.edgeProgram.process(mn(this.pickingState,"edge",a),b,w,E,i,T),this.edgeProgram.invalidateBuffers()}}return i.zIndex!==f}},{key:"refresh",value:function(a){var i=this,r=a?.skipIndexation!==void 0?a?.skipIndexation:!1,o=a?.schedule!==void 0?a.schedule:!1,s=!a||!a.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(w){return i.addNode(w)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(w){return i.addEdge(w)}),this.pendingProcess="full";else{for(var l,c,u=((l=a.partialGraph)===null||l===void 0?void 0:l.nodes)||[],d=0,f=u?.length||0;d<f;d++){var g,p,y=""+u[d],v=(g=this.internals.nodeDataCache[y])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(y),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[y])!==null&&p!==void 0&&p.labelAttachment||v)&&this.internals.attachmentManager.invalidateNode(y),r){var m=this.nodeProgramIndex[y];if(m===void 0)throw new Error('Sigma: node "'.concat(y,`" can't be repaint`));this.addNodeToProgram(y,m)}}r&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var x=(a==null||(c=a.partialGraph)===null||c===void 0?void 0:c.edges)||[],b=0,_=x.length;b<_;b++){var S=""+x[b];if(this.updateEdge(S),r){var k=this.edgeProgramIndex[S];if(k===void 0)throw new Error('Sigma: edge "'.concat(S,`" can't be repaint`));this.addEdgeToProgram(S,k)}}r&&x.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!r&&this.pendingProcess!=="full"&&(this.pendingProcess=x.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var a=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){a.render()})),this}},{key:"scheduleRefresh",value:function(a){return this.refresh($($({},a),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(a,i){var r=this.camera.getState(),o=r.ratio,s=r.angle,l=r.x,c=r.y,u=this.internals.settings,d=u.minCameraRatio,f=u.maxCameraRatio;typeof f=="number"&&(i=Math.min(i,f)),typeof d=="number"&&(i=Math.max(i,d));var g=i/o,p={x:this.width/2,y:this.height/2},y=this.viewportToFramedGraph(a),v=this.viewportToFramedGraph(p);return{angle:s,x:(y.x-v.x)*(1-g)+l,y:(y.y-v.y)*(1-g)+c,ratio:i}}},{key:"viewRectangle",value:function(){var a=this.viewportToFramedGraph({x:0,y:0}),i=this.viewportToFramedGraph({x:this.width,y:0}),r=this.viewportToFramedGraph({x:0,y:this.height});return{x1:a.x,y1:a.y,x2:i.x,y2:i.y,height:i.y-r.y}}},{key:"framedGraphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?Lt(i.cameraState||this.camera.getState(),i.viewportDimensions||this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding()):this.matrix),s=rn(o,a);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=!!i.cameraState||!!i.viewportDimensions||!!i.graphDimensions||!!i.padding,o=i.matrix||(r?Lt(i.cameraState||this.camera.getState(),i.viewportDimensions||this.getDimensions(),i.graphDimensions||this.getGraphDimensions(),i.padding||this.getStagePadding(),!0):this.invMatrix),s=rn(o,{x:a.x/this.width*2-1,y:1-a.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(a,i))}},{key:"graphToViewport",value:function(a){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(a),i)}},{key:"graphToFramedGraph",value:function(a){return this.normalizationFunction(a)}},{key:"framedGraphToGraph",value:function(a){return this.normalizationFunction.inverse(a)}},{key:"getGraphToViewportRatio",value:function(){var a={x:0,y:0},i={x:1,y:1},r=Math.sqrt(Math.pow(a.x-i.x,2)+Math.pow(a.y-i.y,2)),o=this.graphToViewport(a),s=this.graphToViewport(i),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/r}},{key:"computeNodeExtent",value:function(){var a=this.nodeGraphCoords,i=Object.keys(a);if(!i.length)return{x:[0,1],y:[0,1]};for(var r=1/0,o=-1/0,s=1/0,l=-1/0,c=0,u=i.length;c<u;c++){var d=a[i[c]],f=d.x,g=d.y;f<r&&(r=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[r,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(a){return this.customBBox=a,this.scheduleRender(),this}},{key:"kill",value:function(){var a,i,r,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(a=this.internals.edgeLabelProgram)===null||a===void 0||a.kill(),(i=this.internals.edgeLabelBackgroundProgram)===null||i===void 0||i.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(r=this.internals.attachmentProgram)===null||r===void 0||r.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var c=U(this.customLayerPrograms.values()),u;try{for(c.s();!(u=c.n()).done;){var d=u.value.program;d.kill()}}catch(p){c.e(p)}finally{c.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return a/this.internals.settings.zoomToSizeRatioFunction(i)*(this.getSetting("itemSizesReference")==="positions"?i*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Di),ed=Py;var z1=$e(Gt());function td(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function id(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=td(t,0),r=td(a,0),o=`
`.concat(Bn,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}function nd(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function rd(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=nd(t,0),r=nd(a,0),o=`
`.concat(Bn,`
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
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:.5}}function ad(e,n){return typeof e=="number"?e:(ae(e)==="object"&&e!==null&&"attribute"in e,n)}function od(e){var n=e??{},t=n.cornerRadius,a=n.rotation,i=ad(t,0),r=ad(a,0),o=`
`.concat(Bn,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:i},{name:"u_rotation",type:"float",value:r}],inradiusFactor:Math.SQRT1_2}}var Iy="pixels",My="butt";function Ny(e){return e===void 0||e===!1?{tail:!1,head:!1}:e===!0?{tail:!0,head:!0}:e==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function Fy(e){var n,t;return e===void 0?{tail:0,head:0}:typeof e=="number"?{tail:e,head:e}:{tail:(n=e.tail)!==null&&n!==void 0?n:0,head:(t=e.head)!==null&&t!==void 0?t:0}}function sd(e){var n,t,a,i,r,o,s,l=e??{},c=(n=l.dashColor)!==null&&n!==void 0?n:{attribute:"color"},u=(t=l.gapColor)!==null&&t!==void 0?t:0,d={dashSize:(a=l.dashSize)!==null&&a!==void 0?a:{value:10,mode:"pixels"},gapSize:(i=l.gapSize)!==null&&i!==void 0?i:{value:10,mode:"pixels"},dashOffset:(r=l.dashOffset)!==null&&r!==void 0?r:{value:0,mode:"pixels"}},f=(o=l.align)!==null&&o!==void 0?o:.5,g=(s=l.cap)!==null&&s!==void 0?s:My,p=Ny(l.solidExtremities),y=Fy(l.solidMargin),v=ma(c,"dashColor"),m=[d.dashSize,d.gapSize,d.dashOffset].map(function(C){var L;return((L=C.mode)!==null&&L!==void 0?L:Iy)==="relative"?1:0}),x=[{name:"u_sizeMode",type:"vec3",value:m},{name:"u_align",type:"float",value:f},{name:"u_solidExtremities",type:"vec2",value:[p.tail?1:0,p.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[y.tail,y.head]}],b=Z(v.attributes),_=v.needsNodeColors,S;if(typeof u=="number")S="vec4(dashColor.rgb, dashColor.a * ".concat(le(u),")");else{var k=ma(u,"gapColor");S=k.glsl,b.push.apply(b,Z(k.attributes)),_=_||k.needsNodeColors}var w=!("value"in d.dashSize),E=!("value"in d.gapSize),T=!("value"in d.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(C){if("value"in d[C])x.push({name:"u_".concat(C),type:"float",value:d[C].value});else{var L;b.push({name:"a_".concat(C),size:1,type:WebGL2RenderingContext.FLOAT,source:d[C].attribute}),x.push({name:"u_".concat(C),type:"float",value:(L=d[C].default)!==null&&L!==void 0?L:0})}});var R=function(L,A){return A?"(v_".concat(L," > 0.0 ? v_").concat(L," : u_").concat(L,")"):"u_".concat(L)},I=`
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
  float dashSizeValue = `).concat(R("dashSize",w),`;
  float gapSizeValue = `).concat(R("gapSize",E),`;
  float dashOffsetValue = `).concat(R("dashOffset",T),`;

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
`);return{name:"dashed",glsl:I,uniforms:x,attributes:b,needsNodeColors:_}}function ld(e){var n=e??{},t=n.segments,a=t===void 0?16:t,i=`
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
`;return{name:"curved",segments:a,glsl:i,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function ir(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.innerCornerSkipFactor,c=l===void 0?1:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step path constants (baked from options)
const float STEP_OFFSET = `.concat(le(s),`;
const int STEP_ORIENTATION = `).concat(u,`;
const float STEP_FIXED_ANGLE = `).concat(le(d),`;
const bool STEP_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;

`).concat(Fo("step"),`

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
`);return{name:"step",segments:64,minBodyLengthRatio:2,linearParameterization:!0,glsl:f,analyticalTangentGlsl:g,cornerSkipGlsl:p,hasSharpCorners:!0,innerCornerSkipFactor:c,uniforms:[],attributes:[]}}function Ko(e){var n=e??{},t=n.orientation,a=t===void 0?"automatic":t,i=n.rotateWithCamera,r=i===void 0?!1:i,o=n.offset,s=o===void 0?.5:o,l=n.cornerRadius,c=l===void 0?.4:l,u,d=0;typeof a=="number"?(u=3,d=a):a==="horizontal"?u=1:a==="vertical"?u=2:u=0;var f=`
// Step curved path constants (baked from options)
const float STEPC_OFFSET = `.concat(le(s),`;
const int STEPC_ORIENTATION = `).concat(u,`;
const float STEPC_FIXED_ANGLE = `).concat(le(d),`;
const bool STEPC_ROTATE_WITH_CAMERA = `).concat(r?"true":"false",`;
const float STEPC_CORNER_RATIO = `).concat(le(c),`;

`).concat(Fo("stepC"),`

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
`);return{name:"stepCurved",segments:32,glsl:f,uniforms:[],attributes:[]}}function cd(e){var n=e??{},t=n.lengthRatio,a=t===void 0?5:t,i=n.widthRatio,r=i===void 0?4:i,o=n.margin,s=o===void 0?0:o,l=`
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
`;return{name:"arrow",glsl:l,length:a,widthFactor:r,margin:s,uniforms:[],attributes:[]}}var W1=$e(cn());var H1=$e(Gt());function rr(e,n){return{type:"number",default:e,variable:n?.variable}}function ud(e,n){return{type:"color",default:e,variable:n?.variable}}function or(e,n){return{type:"string",default:e,variable:n?.variable}}function dd(e,n){return{type:"boolean",default:e,variable:n?.variable}}function sr(e,n){return{type:{enum:e},default:n,variable:!1}}function hd(e,n){return{type:"array",items:e,minItems:n?.minItems}}function Xo(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function zy(e){if(Array.isArray(e))return Xo(e)}function Gy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Oy(e,n){if(e){if(typeof e=="string")return Xo(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Xo(e,n):void 0}}function By(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Vn(e){return zy(e)||Gy(e)||Oy(e)||By()}function cr(e){"@babel/helpers - typeof";return cr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},cr(e)}function Yo(e){return cr(e)==="object"&&e!==null&&"attribute"in e}function fd(e){return typeof e=="string"}function lr(e){return cr(e)==="object"&&e!==null&&"attribute"in e}function Wy(e){var n=e.filter(function(v){return v.fill}).length,t=le(n||1),a=e.flatMap(function(v,m){if(v.fill)return[];var x=v.size,b=v.mode,_=b==="pixels",S;return lr(x)?S="v_borderSize_".concat(m+1):S=le(typeof x=="number"?x:0),_?["  float borderSize_".concat(m+1," = ").concat(S," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(S,";")]}).join(`
`),i=e.flatMap(function(v,m){return v.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),r=i||"0.0",o=e.flatMap(function(v,m){return v.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(v,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(v,m){var x=v.color;return Yo(x)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),c=e.map(function(v,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),u=e.map(function(v,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),d=[].concat(Vn(e.flatMap(function(v,m){var x=v.color;return Yo(x)?["vec4 v_borderColor_".concat(m+1)]:[]})),Vn(e.flatMap(function(v,m){var x=v.size;return lr(x)?["float v_borderSize_".concat(m+1)]:[]}))),f=e.flatMap(function(v,m){var x=v.color;return fd(x)?["vec4 u_borderColor_".concat(m+1)]:[]}),g=[].concat(Vn(d),Vn(f)).join(", "),p=lr(e[0].size),y=`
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
`);return y}function gd(e){var n,t=(n=e?.borders)!==null&&n!==void 0?n:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var a=WebGL2RenderingContext,i=a.UNSIGNED_BYTE,r=a.FLOAT,o=t.flatMap(function(l,c){var u=l.color;return fd(u)?[{name:"u_borderColor_".concat(c+1),type:"vec4",value:ga(u)}]:[]}),s=[].concat(Vn(t.flatMap(function(l,c){var u=l.color;return Yo(u)?[{name:"borderColor_".concat(c+1),size:4,type:i,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),Vn(t.flatMap(function(l,c){var u=l.size;return lr(u)?[{name:"borderSize_".concat(c+1),size:1,type:r,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:Wy(t)}}var X1={borders:hd({size:rr(.1,{variable:!0}),color:ud("#000000",{variable:!0}),mode:sr(["relative","pixels"],"relative"),fill:dd(!1)})};var bd=$e(Gt());function Uy(e,n){if(e==null)return{};var t={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(n.indexOf(a)!==-1)continue;t[a]=e[a]}return t}function $y(e,n){if(e==null)return{};var t,a,i=Uy(e,n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);for(a=0;a<r.length;a++)t=r[a],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}function Hy(e,n){if(typeof e!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var a=t.call(e,n||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function xd(e){var n=Hy(e,"string");return typeof n=="symbol"?n:n+""}function Mt(e,n,t){return(n=xd(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function pd(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);n&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,a)}return t}function Fe(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?pd(Object(t),!0).forEach(function(a){Mt(e,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):pd(Object(t)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(t,a))})}return e}function Zo(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,a=Array(n);t<n;t++)a[t]=e[t];return a}function jy(e){if(Array.isArray(e))return Zo(e)}function Vy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function qy(e,n){if(e){if(typeof e=="string")return Zo(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Zo(e,n):void 0}}function Ky(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ns(e){return jy(e)||Vy(e)||qy(e)||Ky()}function Xe(e,n,t,a){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}Xe=function(r,o,s,l){function c(u,d){Xe(r,u,function(f){return this._invoke(u,d,f)})}o?i?i(r,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):r[o]=s:(c("next",0),c("throw",1),c("return",2))},Xe(e,n,t,a)}function yn(){var e,n,t=typeof Symbol=="function"?Symbol:{},a=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function r(g,p,y,v){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Xe(x,"_invoke",(function(b,_,S){var k,w,E,T=0,R=S||[],I=!1,C={p:0,n:0,v:e,a:L,f:L.bind(e,4),d:function(A,M){return k=A,w=0,E=e,C.n=M,o}};function L(A,M){for(w=A,E=M,n=0;!I&&T&&!G&&n<R.length;n++){var G,z=R[n],N=C.p,F=z[2];A>3?(G=F===M)&&(E=z[(w=z[4])?5:(w=3,3)],z[4]=z[5]=e):z[0]<=N&&((G=A<2&&N<z[1])?(w=0,C.v=M,C.n=z[1]):N<F&&(G=A<3||z[0]>M||M>F)&&(z[4]=A,z[5]=M,C.n=F,w=0))}if(G||A>1)return o;throw I=!0,M}return function(A,M,G){if(T>1)throw TypeError("Generator is already running");for(I&&M===1&&L(M,G),w=M,E=G;(n=w<2?e:E)||!I;){k||(w?w<3?(w>1&&(C.n=-1),L(w,E)):C.n=E:C.v=E);try{if(T=2,k){if(w||(A="next"),n=k[A]){if(!(n=n.call(k,E)))throw TypeError("iterator result is not an object");if(!n.done)return n;E=n.value,w<2&&(w=0)}else w===1&&(n=k.return)&&n.call(k),w<2&&(E=TypeError("The iterator does not provide a '"+A+"' method"),w=1);k=e}else if((n=(I=C.n<0)?E:b.call(_,C))!==o)break}catch(z){k=e,w=1,E=z}finally{T=1}}return{value:n,done:I}}})(g,y,v),!0),x}var o={};function s(){}function l(){}function c(){}n=Object.getPrototypeOf;var u=[][a]?n(n([][a]())):(Xe(n={},a,function(){return this}),n),d=c.prototype=s.prototype=Object.create(u);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,c):(g.__proto__=c,Xe(g,i,"GeneratorFunction")),g.prototype=Object.create(d),g}return l.prototype=c,Xe(d,"constructor",c),Xe(c,"constructor",l),l.displayName="GeneratorFunction",Xe(c,i,"GeneratorFunction"),Xe(d),Xe(d,i,"Generator"),Xe(d,a,function(){return this}),Xe(d,"toString",function(){return"[object Generator]"}),(yn=function(){return{w:r,m:f}})()}function dr(e){return dr=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},dr(e)}function Sd(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Sd=function(){return!!e})()}function Xy(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Yy(e,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Xy(e)}function Zy(e,n,t){return n=dr(n),Yy(e,Sd()?Reflect.construct(n,t||[],dr(e).constructor):n.apply(e,t))}function Jo(e,n){return Jo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,a){return t.__proto__=a,t},Jo(e,n)}function Jy(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&Jo(e,n)}function Td(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function md(e,n){for(var t=0;t<n.length;t++){var a=n[t];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,xd(a.key),a)}}function _d(e,n,t){return n&&md(e.prototype,n),t&&md(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function vd(e,n,t,a,i,r,o){try{var s=e[r](o),l=s.value}catch(c){return void t(c)}s.done?n(l):Promise.resolve(l).then(a,i)}function as(e){return function(){var n=this,t=arguments;return new Promise(function(a,i){var r=e.apply(n,t);function o(l){vd(r,a,i,o,s,"next",l)}function s(l){vd(r,a,i,o,s,"throw",l)}o(void 0)})}}var is={size:{mode:"max",value:512},objectFit:"cover",correctCentering:!1,maxTextureSize:4096,debounceTimeout:500,crossOrigin:"anonymous"},Qy=1;function Qo(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=n.crossOrigin;return new Promise(function(a,i){var r=new Image;r.addEventListener("load",function(){a(r)},{once:!0}),r.addEventListener("error",function(o){i(o.error)},{once:!0}),t&&r.setAttribute("crossOrigin",t),r.src=e})}function eb(e){return es.apply(this,arguments)}function es(){return es=as(yn().m(function e(n){var t,a,i,r,o,s,l,c,u,d,f,g,p,y=arguments;return yn().w(function(v){for(;;)switch(v.n){case 0:if(t=y.length>1&&y[1]!==void 0?y[1]:{},a=t.size,i=t.crossOrigin,i!=="use-credentials"){v.n=2;break}return v.n=1,fetch(n,{credentials:"include"});case 1:r=v.v,v.n=4;break;case 2:return v.n=3,fetch(n);case 3:r=v.v;case 4:return v.n=5,r.text();case 5:if(o=v.v,s=new DOMParser().parseFromString(o,"image/svg+xml"),l=s.documentElement,c=l.getAttribute("width"),u=l.getAttribute("height"),!(!c||!u)){v.n=6;break}throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");case 6:return typeof a=="number"&&(l.setAttribute("width",""+a),l.setAttribute("height",""+a)),d=new XMLSerializer().serializeToString(s),f=new Blob([d],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p=Qo(g),p.finally(function(){return URL.revokeObjectURL(g)}),v.a(2,p)}},e)})),es.apply(this,arguments)}function tb(e){return ts.apply(this,arguments)}function ts(){return ts=as(yn().m(function e(n){var t,a,i,r,o,s,l=arguments;return yn().w(function(c){for(;;)switch(c.p=c.n){case 0:if(a=l.length>1&&l[1]!==void 0?l[1]:{},i=a.size,r=a.crossOrigin,o=((t=n.split(/[#?]/)[0].split(".").pop())===null||t===void 0?void 0:t.trim().toLowerCase())==="svg",!(o&&i)){c.n=6;break}return c.p=1,c.n=2,eb(n,{size:i,crossOrigin:r});case 2:s=c.v,c.n=5;break;case 3:return c.p=3,c.v,c.n=4,Qo(n,{crossOrigin:r});case 4:s=c.v;case 5:c.n=8;break;case 6:return c.n=7,Qo(n,{crossOrigin:r});case 7:s=c.v;case 8:return c.a(2,s)}},e,null,[[1,3]])})),ts.apply(this,arguments)}function nb(e,n,t){var a=t.objectFit,i=t.size,r=t.correctCentering,o=a==="contain"?Math.max(e.width,e.height):Math.min(e.width,e.height),s=i.mode==="auto"?o:i.mode==="force"?i.value:Math.min(i.value,o),l=(e.width-o)/2,c=(e.height-o)/2;if(r){var u=n.getCorrectionOffset(e,o);l=u.x,c=u.y}return{sourceX:l,sourceY:c,sourceSize:o,destinationSize:s}}function ab(e,n,t){for(var a=n.canvas,i=a.width,r=a.height,o=[],s=t.x,l=t.y,c=t.rowHeight,u=t.maxRowWidth,d={},f=0,g=e.length;f<g;f++){var p=e[f],y=p.key,v=p.image,m=p.sourceSize,x=p.sourceX,b=p.sourceY,_=p.destinationSize,S=_+Qy;l+S>r||s+S>i&&l+S+c>r||(s+S>i&&(u=Math.max(u,s),s=0,l+=c,c=S),o.push({key:y,image:v,sourceX:x,sourceY:b,sourceSize:m,destinationX:s,destinationY:l,destinationSize:_}),d[y]={x:s,y:l,size:_},s+=S,c=Math.max(c,S))}u=Math.max(u,s);for(var k=u,w=l+c,E=0,T=o.length;E<T;E++){var R=o[E],I=R.image,C=R.sourceSize,L=R.sourceX,A=R.sourceY,M=R.destinationSize,G=R.destinationX,z=R.destinationY,N=M/C,F=Math.max(L,0),W=Math.max(A,0),K=Math.min(L+C,I.width)-F,V=Math.min(A+C,I.height)-W;n.drawImage(I,F,W,K,V,G+(F-L)*N,z+(W-A)*N,K*N,V*N)}return{atlas:d,texture:n.getImageData(0,0,k,w),cursor:{x:s,y:l,rowHeight:c,maxRowWidth:u}}}function ib(e,n,t){var a=e.atlas,i=e.textures,r=e.cursor,o={atlas:Fe({},a),textures:ns(i.slice(0,-1)),cursor:Fe({},r)},s=[];for(var l in n){var c,u=n[l];if(u.status==="ready"){var d=(c=a[l])===null||c===void 0?void 0:c.textureIndex;typeof d!="number"&&s.push(Fe({key:l},u))}}for(var f=function(){var p=ab(s,t,o.cursor),y=p.atlas,v=p.texture,m=p.cursor;o.cursor=m;var x=[];s.forEach(function(b){y[b.key]?o.atlas[b.key]=Fe(Fe({},y[b.key]),{},{textureIndex:o.textures.length}):x.push(b)}),o.textures.push(v),s=x,s.length&&(o.cursor={x:0,y:0,rowHeight:0,maxRowWidth:0},t.clearRect(0,0,t.canvas.width,t.canvas.height))};s.length;)f();return o}var rb=(function(){function e(){Td(this,e),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d",{willReadFrequently:!0})}return _d(e,[{key:"getCorrectionOffset",value:function(t,a){this.canvas.width=a,this.canvas.height=a,this.context.clearRect(0,0,a,a),this.context.drawImage(t,0,0,a,a);for(var i=this.context.getImageData(0,0,a,a).data,r=new Uint8ClampedArray(i.length/4),o=0;o<i.length;o++)r[o]=i[o*4+3];for(var s=0,l=0,c=0,u=0;u<a;u++)for(var d=0;d<a;d++){var f=r[u*a+d];c+=f,s+=f*d,l+=f*u}var g=s/c,p=l/c;return{x:g-a/2,y:p-a/2}}}])})(),ur=(function(e){function n(){var t,a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Td(this,n),t=Zy(this,n),Mt(t,"canvas",document.createElement("canvas")),Mt(t,"ctx",t.canvas.getContext("2d",{willReadFrequently:!0})),Mt(t,"corrector",new rb),Mt(t,"imageStates",{}),Mt(t,"textures",[t.ctx.getImageData(0,0,1,1)]),Mt(t,"lastTextureCursor",{x:0,y:0,rowHeight:0,maxRowWidth:0}),Mt(t,"atlas",{}),t.options=Fe(Fe({},is),a),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t}return Jy(n,e),_d(n,[{key:"scheduleGenerateTexture",value:function(){var a=this;typeof this.frameId!="number"&&(typeof this.options.debounceTimeout=="number"?this.frameId=window.setTimeout(function(){a.generateTextures(),a.frameId=void 0},this.options.debounceTimeout):this.generateTextures())}},{key:"generateTextures",value:function(){var a=ib({atlas:this.atlas,textures:this.textures,cursor:this.lastTextureCursor},this.imageStates,this.ctx),i=a.atlas,r=a.textures,o=a.cursor;this.atlas=i,this.textures=r,this.lastTextureCursor=o,this.emit(n.NEW_TEXTURE_EVENT,{atlas:i,textures:r})}},{key:"registerImage",value:(function(){var t=as(yn().m(function i(r){var o,s;return yn().w(function(l){for(;;)switch(l.p=l.n){case 0:if(!this.imageStates[r]){l.n=1;break}return l.a(2);case 1:return this.imageStates[r]={status:"loading"},l.p=2,o=this.options.size,l.n=3,tb(r,{size:o.mode==="force"?o.value:void 0,crossOrigin:this.options.crossOrigin||void 0});case 3:s=l.v,this.imageStates[r]=Fe({status:"ready",image:s},nb(s,this.corrector,this.options)),this.scheduleGenerateTexture(),l.n=5;break;case 4:l.p=4,l.v,this.imageStates[r]={status:"error"};case 5:return l.a(2)}},i,this,[[2,4]])}));function a(i){return t.apply(this,arguments)}return a})()},{key:"clampMaxTextureSize",value:function(a){a>=this.options.maxTextureSize||(this.options.maxTextureSize=a,this.canvas.width=a,this.canvas.height=a,this.atlas={},this.textures=[this.ctx.getImageData(0,0,1,1)],this.lastTextureCursor={x:0,y:0,rowHeight:0,maxRowWidth:0},Object.values(this.imageStates).some(function(i){return i.status==="ready"})&&this.scheduleGenerateTexture())}},{key:"getAtlas",value:function(){return this.atlas}},{key:"getTextures",value:function(){return this.textures}}])})(bd.EventEmitter);Mt(ur,"NEW_TEXTURE_EVENT","newTexture");var Q1={name:or("image"),drawingMode:sr(["image","color"],"image"),padding:rr(0),colorAttribute:or("color"),imageAttribute:or("image")},ob={name:"image",drawingMode:"image",padding:0,colorAttribute:"color",imageAttribute:"image"},eS=Fe(Fe({},is),{},{drawingMode:"image",shapeFactory:Ot,backgroundLayerFactory:pa,padding:0,colorAttribute:"color",imageAttribute:"image"}),sb=["textureManager","textureManagerOptions"];function lb(e){var n=6,t=6;if(e==="image")return n;for(var a=0,i=0;i<e.length;i++)a=(a<<5)-a+e.charCodeAt(i);var r=1+Math.abs(a)%3;return n+r*t}function cb(e,n){var t=e.name,a=e.drawingMode,i=e.padding,r=le(1+2*i),o=Math.max(1,n),s="u_atlas_".concat(t),l="layer_".concat(t),c="v_texture_".concat(t),u="v_textureIndex_".concat(t),d="v_color_".concat(t),f=ns(new Array(o)).map(function(v,m){return"if (index == ".concat(m,") texel = texture(").concat(s,"[").concat(m,"], (").concat(c,".xy + coordinateInTexture * ").concat(c,".zw), -1.0);")}).join(`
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
`);return y}function yd(e,n){var t=e.name,a=e.drawingMode,i=e.colorAttribute,r=WebGL2RenderingContext,o=r.FLOAT,s=r.UNSIGNED_BYTE,l=Math.max(1,n),c=[],u=[{name:"texture_".concat(t),size:4,type:o,source:"__texture__"},{name:"textureIndex_".concat(t),size:1,type:o,source:"__textureIndex__"}];return a==="color"&&u.push({name:"color_".concat(t),size:4,type:s,normalized:!0,source:i}),{name:t,uniforms:c,attributes:u,glsl:cb(e,l)}}function kd(e){var n=Fe(Fe({},ob),e||{}),t=n.textureManager,a=n.textureManagerOptions,i=$y(n,sb),r=i,o=1,s=yd(r,o),l=t??new ur(Fe(Fe({},is),a));return Fe(Fe({},s),{},{lifecycle:function(u){var d=u.gl,f=u.requestShaderRegeneration,g=u.requestRefresh,p=[],y=[],v={},m=lb(r.name),x=function(){for(;p.length<y.length;){var S=d.createTexture();S&&p.push(S)}for(var k=0;k<y.length;k++)d.activeTexture(d.TEXTURE0+m+k),d.bindTexture(d.TEXTURE_2D,p[k]),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,y[k]),d.generateMipmap(d.TEXTURE_2D)},b=function(S){var k=S.atlas,w=S.textures,E=w.length!==y.length;v=k,y=w,E&&(o=w.length||1,f()),x(),g()};return{init:function(){l.on(ur.NEW_TEXTURE_EVENT,b),l.clampMaxTextureSize(d.getParameter(d.MAX_TEXTURE_SIZE)),v=l.getAtlas(),y=l.getTextures(),x()},beforeRender:function(){for(var S=0;S<y.length;S++)d.activeTexture(d.TEXTURE0+m+S),d.bindTexture(d.TEXTURE_2D,p[S]);var k=u.getUniformLocation("u_atlas_".concat(r.name));k&&d.uniform1iv(k,ns(new Array(y.length||1)).map(function(w,E){return m+E}))},regenerate:function(){return yd(r,o)},getAttributeData:function(S,k){var w=S[r.imageAttribute];if(k==="__texture__"){var E=w?v[w]:void 0;if(E&&typeof E.textureIndex=="number"){var T=y[E.textureIndex],R=T.width,I=T.height;return[E.x/R,E.y/I,E.size/R,E.size/I]}return[0,0,0,0]}if(k==="__textureIndex__"){var C;typeof w=="string"&&!v[w]&&l.registerImage(w);var L=w?v[w]:void 0;return(C=L?.textureIndex)!==null&&C!==void 0?C:0}return null},kill:function(){l.off(ur.NEW_TEXTURE_EVENT,b);for(var S=0,k=p;S<k.length;S++){var w=k[S];d.deleteTexture(w)}p=[]}}}})}var ub=["circle","square","diamond","quatrefoil","hexagon","octagon","triangle","rectangle","shield"],Ad=["ne","nw","se","sw"],Ed=["alert","count","lock","text","icon"],db={lucide:{license:"ISC",name:"Lucide",url:"https://lucide.dev",attribution:null,package:"lucide-static",dir:"icons",suffix:""},"majesticons:line":{license:"MIT",name:"Majesticons (line)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"line",suffix:"-line"},"majesticons:solid":{license:"MIT",name:"Majesticons (solid)",url:"https://github.com/halfmage/majesticons",attribution:null,package:"majesticons",dir:"solid",suffix:""}},hb={ok:"#2E9E6B",warning:"#D9A21B",critical:"#D9483B",unknown:"#7A8599",planned:"#5B7BD5"},fb=/^[a-z0-9][a-z0-9-]{0,80}(?:\.(?:svg|png|jpe?g|webp|gif|avif))?$/i,Cd=/^[a-z0-9][a-z0-9_-]{0,40}$/,Rd=/^[a-z0-9][a-z0-9:_-]{0,80}$/,gb=/^(?:@[a-z0-9][a-z0-9._-]{0,40}\/)?[a-z0-9][a-z0-9._-]{0,80}$/,pb=/^(?!.*(?:^|\/)\.\.?)(?:[a-z0-9][a-z0-9._-]*\/?)*$/,Te=e=>e&&typeof e=="object"&&!Array.isArray(e),mb=/^(?:\/|\.\/|data:image\/)/i,Ia=e=>typeof e=="string"&&mb.test(e)&&!/[\u0000-\u001f]/.test(e),vb=e=>e?.startsWith("custom:")&&Cd.test(e.slice(7))?`custom/${e.slice(7)}`:Rd.test(e||"")?e.replace(/:/g,"-"):null;function hr(e,n){if(!Rd.test(e||"")||!fb.test(n||""))return null;let t=vb(e);if(!t)return null;let a=/\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(n)?n:`${n}.svg`;return`/explore/icons/${t}/${a}`}function fr(e,n){if(typeof e!="string"||!e)return null;if(/^data:/i.test(e))return Ia(e)?{asset:e}:null;if(/^\/|^\.\//.test(e))return Ia(e)?{asset:e}:null;let t=e.lastIndexOf("/"),a=t>0?e.slice(t+1):e;return t>0?{set:e.slice(0,t),name:a}:{set:n,name:a}}function yb(e,n,t){if(!Cd.test(e))return t.push(`symbols.iconSets: bad set name ${e}`),null;if(!Te(n))return t.push(`symbols.iconSets.${e}: descriptor must be an object`),null;if(typeof n.license!="string"||!n.license.trim())return t.push(`symbols.iconSets.${e}: a "license" field is required for custom and package icons (set ignored)`),null;let a=typeof n.package=="string"?n.package.trim():null;if(a&&!gb.test(a))return t.push(`symbols.iconSets.${e}: bad package name`),null;let i=typeof n.dir=="string"?n.dir.replace(/^\/+|\/+$/g,""):"";return i&&!pb.test(i)?(t.push(`symbols.iconSets.${e}: bad folder path`),null):{license:n.license.trim(),name:n.name||e,url:n.source||null,attribution:n.attribution||null,custom:!a,package:a,dir:i,suffix:typeof n.suffix=="string"?n.suffix:""}}function Dd(e,n,t){if(!Te(e)||e.enabled===!1)return null;let a={...db};for(let[c,u]of Object.entries(Te(e.iconSets)?e.iconSets:{})){let d=yb(c,u,n);d&&(a[d.custom?`custom:${c}`:c]=d)}let i=typeof e.iconSet=="string"?e.iconSet:"lucide";a[i]||n.push(`symbols.iconSet ${i} is not a known or licensed set; using lucide`);let r=Te(e.status)?e.status:{},o={...hb};for(let[c,u]of Object.entries(Te(r.colors)?r.colors:{})){let d=t(u);d?o[c]=d:n.push(`symbols.status.colors.${c}: invalid colour`)}let s=Te(e.fields)?e.fields:{},l=(c,u)=>c===!1?null:Te(c)?{property:typeof c.property=="string"?c.property:u.property,maxRatio:Number.isFinite(c.maxRatio)?c.maxRatio:u.maxRatio,format:typeof c.format=="string"?c.format:u.format}:u;return{sets:a,defaultSet:a[i]?i:"lucide",statusColors:o,statusProperty:typeof r.property=="string"?r.property:null,size:Math.max(32,Math.min(256,Number(e.size)||96)),glyphColor:t(e.glyphColor)||null,fields:{uid:l(s.uid,{property:"id",maxRatio:.3,format:"{}"}),quantity:Te(s.quantity)?l(s.quantity,{property:null,maxRatio:.15,format:"{}"}):null},milsymbol:Te(e.milsymbol)?{property:e.milsymbol.property||"sidc",size:Number(e.milsymbol.size)||40}:null,legend:Te(e.legend)?e.legend:{}}}function Ld(e,n,t){switch(e){case"frame":if(ub.includes(n)||Te(n)&&typeof n.path=="string"&&n.path.length<4e3)return n;t(`unknown frame ${JSON.stringify(n)}`);return;case"frameDash":if(["solid","dashed"].includes(n))return n;t("frameDash must be solid or dashed");return;case"status":if(typeof n=="string"||Te(n)&&typeof n.property=="string")return n;t("status must be a key or {property}");return;case"glyph":if(n===null||typeof n=="string"||Te(n)&&typeof n.property=="string")return n;t("glyph must be an icon name, image asset, null or {property, map}");return;case"image":if(n===null||Ia(n)||Te(n)&&typeof n.property=="string")return n;t("image must be a same-origin asset path, data:image URL or {property}");return;case"imageFit":if(["cover","contain"].includes(n))return n;t("imageFit must be cover or contain");return;case"sidc":if(typeof n=="string"||Te(n)&&typeof n.property=="string")return n;t("sidc must be a code or {property}");return;case"corners":{if(!Te(n)){t("corners must be an object");return}let a={};for(let[i,r]of Object.entries(n)){if(!Ad.includes(i)){t(`unknown corner ${i}`);continue}if(r===null){a[i]=null;continue}if(!Te(r)||!Ed.includes(r.kind)){t(`corner ${i}: kind must be one of ${Ed.join(", ")}`);continue}a[i]=r}return a}}return n}var at=(e,n)=>n==="id"?e.id:e.properties?.[n],wd=(e,n)=>(e||"{}").replace("{}",typeof n=="number"?Number.isInteger(n)?String(n):n.toFixed(1):String(n));function Ma(e,n,t,a){let i=typeof n.status=="string"?n.status:Te(n.status)?at(e,n.status.property):t.statusProperty?at(e,t.statusProperty):null,r=i!=null&&t.statusColors[i]||a,o=n.glyph;if(Te(o)){let g=at(e,o.property);o=Te(o.map)?o.map[String(g)]??o.default??null:g??null}let s=fr(o??n.icon??null,t.defaultSet),l=s&&(s.asset?Ia(s.asset):t.sets[s.set]&&hr(s.set,s.name))?s.asset||`${s.set}/${s.name}`:null,c=n.image;Te(c)&&(c=at(e,c.property)),c=Ia(c)?c:null;let u=[];for(let g of Ad){let p=n.corners?.[g];if(!p)continue;let y=null;if(p.kind==="count"){let m=Number(p.property?at(e,p.property):p.value);if(!Number.isFinite(m))continue;y=m>99?"99+":String(Math.round(m))}if(p.kind==="text"){let m=p.property?at(e,p.property):p.text;if(m==null||m==="")continue;y=String(m).slice(0,4)}if(p.when&&!(at(e,p.when.property)===p.when.value||String(at(e,p.when.property))===String(p.when.value)))continue;let v=p.kind==="icon"?fr(p.icon,t.defaultSet):null;u.push({corner:g,kind:p.kind,text:y,color:p.color||(p.kind==="alert"?"#E5484D":p.kind==="lock"?"#3B4252":"#1F2937"),icon:v&&t.sets[v.set]&&hr(v.set,v.name)?`${v.set}/${v.name}`:null})}let d=n.sidc;Te(d)?d=at(e,d.property):d==null&&t.milsymbol&&(d=at(e,t.milsymbol.property));let f=d&&/^[A-Za-z0-9*\-]{10,30}$/.test(String(d))?{kind:"milsymbol",sidc:String(d)}:{kind:"composed",frame:n.frame||"circle",fill:r,dash:n.frameDash==="dashed",glyph:l,glyphColor:t.glyphColor,image:c,imageFit:n.imageFit==="contain"?"contain":"cover",corners:u};return{...f,key:Pd(f)}}function Pd(e){return e.kind==="milsymbol"?`ms|${e.sidc}`:["c",typeof e.frame=="string"?e.frame:`p:${bb(e.frame.path)}`,e.fill,e.dash?1:0,e.glyph||"-",e.glyphColor||"",e.image||"-",e.imageFit||"",...e.corners.map(n=>`${n.corner}:${n.kind}:${n.text??""}:${n.color}:${n.icon||""}`)].join("|")}function bb(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return(n>>>0).toString(36)}function Id(e,n){if(!e)return 0;let t=0;return e.fields.uid&&n<=e.fields.uid.maxRatio&&(t=1),e.fields.quantity?.property&&n<=e.fields.quantity.maxRatio&&(t=2),t}function Md(e,n,t,a){if(!t||a===0)return n;let i=[n],r=t.fields.uid;if(r&&a>=1){let s=at(e,r.property);s!=null&&s!==""&&String(s)!==n&&i.push(`[${wd(r.format,s)}]`)}let o=t.fields.quantity;if(o?.property&&a>=2){let s=at(e,o.property);s!=null&&s!==""&&i.push(wd(o.format,s))}return i.join("  ")}function Nd(e,n,t,a){let i=Ma(e,n,t,a);if(i.kind!=="composed")return i;let r={...i,fill:a,dash:!1};return{...r,key:Pd({...r,corners:[]})}}var Fd=e=>{let n=/^#?([0-9a-f]{6})/i.exec(e||"");if(!n)return .5;let t=parseInt(n[1],16),a=[t>>16,t>>8&255,t&255].map(i=>(i/=255,i<=.03928?i/12.92:((i+.055)/1.055)**2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},qn=new Map,rs=new Map;function os(e){if(rs.has(e))return rs.get(e);let n=new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e});return rs.set(e,n),n}function zd(e,n,t){let a=`${e}|${n}`;if(qn.has(a))return qn.get(a);let i=fr(e,t);if(i?.asset){let s=os(i.asset);return qn.set(a,s),s}let r=i&&hr(i.set,i.name);if(!r)return qn.set(a,Promise.resolve(null)),Promise.resolve(null);if(!/\.svg(?:$|\?)/i.test(r)){let s=os(r);return qn.set(a,s),s}let o=fetch(r).then(s=>s.ok?s.text():null).then(s=>s?(s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/currentColor/g,n).replace(/\swidth="[^"]*"/,' width="96"').replace(/\sheight="[^"]*"/,' height="96"'),/\swidth=/.test(s.slice(0,s.indexOf(">")))||(s=s.replace("<svg",'<svg width="96" height="96"')),new Promise(l=>{let c=new Image;c.onload=()=>l(c),c.onerror=()=>l(null),c.src=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}))})):null).catch(()=>null);return qn.set(a,o),o}function gr(e,n,t=-Math.PI/2){let a=new Path2D;for(let i=0;i<e;i++){let r=t+i*2*Math.PI/e;i?a.lineTo(n*Math.cos(r),n*Math.sin(r)):a.moveTo(n*Math.cos(r),n*Math.sin(r))}return a.closePath(),a}function xb(e,n){if(typeof e=="object"&&e?.path){let a=new Path2D;return a.addPath(new Path2D(e.path),new DOMMatrix().translate(-n,-n).scale(2*n/100)),a}let t=new Path2D;switch(e){case"square":{let a=n*.86;return t.rect(-a,-a,2*a,2*a),t}case"rectangle":return t.rect(-n,-n*.66,2*n,n*1.32),t;case"diamond":return gr(4,n*1.12);case"hexagon":return gr(6,n,0);case"octagon":return gr(8,n,Math.PI/8);case"triangle":return gr(3,n*1.15);case"shield":return t.moveTo(-n*.85,-n*.85),t.lineTo(n*.85,-n*.85),t.lineTo(n*.85,n*.1),t.quadraticCurveTo(n*.8,n*.75,0,n),t.quadraticCurveTo(-n*.8,n*.75,-n*.85,n*.1),t.closePath(),t;case"quatrefoil":{let a=n*.48,i=n*.55,r=Math.SQRT1_2,o=a*r+Math.sqrt(i*i-a*a*.5);for(let s=0;s<4;s++){let l=-Math.PI/2+s*Math.PI/2,c=a*Math.cos(l),u=a*Math.sin(l),d=x=>[o*Math.cos(x),o*Math.sin(x)],[f,g]=d(l-Math.PI/4),[p,y]=d(l+Math.PI/4),v=Math.atan2(g-u,f-c),m=Math.atan2(y-u,p-c);s===0&&t.moveTo(f,g),t.arc(c,u,i,v,m<v?m+2*Math.PI:m,!1)}return t.closePath(),t}default:return t.arc(0,0,n,0,2*Math.PI),t}}var Sb={ne:[1,-1],nw:[-1,-1],se:[1,1],sw:[-1,1]},pr=class{constructor({size:n=96,defaultSet:t="lucide",onReady:a=()=>{}}={}){this.size=n,this.defaultSet=t,this.onReady=a,this.cache=new Map,this.composed=0,this.ms=null}configure({size:n,defaultSet:t}){n&&n!==this.size&&(this.size=n,this.cache.clear()),t&&(this.defaultSet=t)}get(n){let t=this.cache.get(n.key);if(t)return t.ready?t:null;let a={ready:!1};return this.cache.set(n.key,a),this.compose(n).then(i=>{Object.assign(a,i,{ready:!0}),this.composed++,this.onReady(n.key)}).catch(i=>{console.warn("symbol",n.key,i)}),null}async compose(n){let t=this.size,a=document.createElement("canvas");a.width=a.height=t;let i=a.getContext("2d");n.kind==="milsymbol"?await this.drawMil(i,n.sidc,t):await this.drawComposed(i,n,t);let r=document.createElement("canvas");r.width=r.height=t;let o=r.getContext("2d");o.globalAlpha=.22,o.drawImage(a,0,0);let s=l=>new Promise(c=>l.toBlob(u=>c(URL.createObjectURL(u)),"image/png"));return{image:await s(a),imageDim:await s(r),dataUrl:a.toDataURL("image/png")}}async drawComposed(n,t,a){let i=a*.34,r=Math.max(2,a*.045);n.save(),n.translate(a/2,a/2);let o=xb(t.frame,i);if(n.globalAlpha=t.dash?.7:1,n.fillStyle=t.fill,n.fill(o),n.globalAlpha=1,t.image){let s=await os(t.image);if(s){n.save(),n.clip(o);let l=2*i,c=s.width||l,u=s.height||l,d=t.imageFit==="contain"?Math.min(l/c,l/u):Math.max(l/c,l/u),f=c*d,g=u*d;n.drawImage(s,-f/2,-g/2,f,g),n.restore()}}if(n.lineWidth=r,n.strokeStyle=t.dash?"#FFFFFF":Fd(t.fill)>.45?"#111827":"#F4F6FA",n.lineJoin="round",t.dash&&n.setLineDash([a*.075,a*.05]),n.stroke(o),n.setLineDash([]),t.glyph){let s=t.glyphColor||(Fd(t.fill)>.45?"#111827":"#FFFFFF"),l=await zd(t.glyph,s,this.defaultSet);if(l){let c=i*1.05;n.drawImage(l,-c/2,-c/2,c,c)}}n.restore();for(let s of t.corners||[])await this.drawBadge(n,s,a)}async drawBadge(n,t,a){let[i,r]=Sb[t.corner],o=a*.15,s=a/2+i*a*.34,l=a/2+r*a*.34;n.beginPath(),n.arc(s,l,o,0,2*Math.PI),n.fillStyle=t.color,n.fill(),n.lineWidth=Math.max(1.5,a*.025),n.strokeStyle="#FFFFFF",n.stroke();let c=t.kind==="alert"?"!":t.text;c&&(n.fillStyle="#FFFFFF",n.font=`700 ${Math.round(o*(c.length>2?.9:1.25))}px system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(c,s,l+o*.06));let u=t.kind==="lock"?"lucide/lock":t.kind==="icon"?t.icon:null;if(u){let d=await zd(u,"#FFFFFF",this.defaultSet);if(d){let f=o*1.25;n.drawImage(d,s-f/2,l-f/2,f,f)}}}async drawMil(n,t,a){if(!this.ms){let l="/explore/milsymbol.js";this.ms=import(l).then(c=>c.default||c.ms||c)}let i=await this.ms,o=new i.Symbol(t,{size:Math.round(a*.42)}).asCanvas(),s=Math.min(a*.92/o.width,a*.92/o.height);n.drawImage(o,(a-o.width*s)/2,(a-o.height*s)/2,o.width*s,o.height*s)}};var Tb=globalThis.process?.env?.SYMBOLS_IMPL==="wrong"?Nd:Ma,ss=1,Gd=["circle","square","diamond","triangle","hexagon"],_b=new Set(["circle","square","diamond","triangle"]),Od=new Set(["color","size","shape","icon","label","labelVisible","labelMaxLength","fontSize","borderColor","borderWidth","badges","opacity","frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Bd=new Set(["color","width","dash","arrow","curvature","opacity","label"]),kb=new Set(["frame","frameDash","status","glyph","image","imageFit","corners","sidc"]),Eb=new Set(["eq","neq","in",">=","<=",">","<","contains","exists"]),wb={dark:["#5B9BFF","#FF8A5B","#4FD1A1","#F5C451","#C792EA","#FF6B9A","#56C7E8","#A3D977","#E8A87C","#9AA5FF","#F78FB3","#7FDBCA"],light:["#1F5FD1","#C2410C","#0F8F6A","#A16207","#7E3BB8","#BE185D","#0E7490","#4D7C0F","#9A4F1A","#4338CA","#A3255C","#0F766E"]},Ab={dark:{background:"#0F1420",panel:"#161D2C",text:"#E6EBF5",muted:"#8A95AB",link:"#46516A",dim:"#2A3142",select:"#FFFFFF",hover:"#FFD166",labelBg:"rgba(15,20,32,0.75)"},light:{background:"#F7F8FB",panel:"#FFFFFF",text:"#111827",muted:"#5B6475",link:"#B8C0CF",dim:"#E3E7EE",select:"#111827",hover:"#D97706",labelBg:"rgba(255,255,255,0.8)"}},Na={version:1,theme:"dark",nodeDefaults:{shape:"circle",size:6,color:null,borderColor:null,borderWidth:0,label:{show:"auto",maxLength:28,fontSize:12},opacity:1},linkDefaults:{width:1,color:null,style:"solid",arrow:"to",opacity:.8,label:null},rules:[],legend:{show:!0,title:"Types"},highlight:{dimOthers:!0,dimStrength:.85},lod:{labelZoomThreshold:6,hideEdgesOnMoveAbove:5e3,autoClusterAbove:15e3}},Cb=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Rb=/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/i,Db=e=>typeof e=="string"&&(Cb.test(e)||Rb.test(e)),Fa=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function Lb(e,n){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%n}function Wd(e,{theme:n}={}){let t=[],a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch(x){t.push(`style config is not valid JSON: ${x.message}`),a={}}(!a||typeof a!="object"||Array.isArray(a))&&(t.push("style config must be an object"),a={}),a.version!==ss&&t.push(`style config version ${a.version} is not ${ss}; reading it as v${ss}`);let i=n||(a.theme==="light"||a.theme==="dark"?a.theme:(a.theme!=null&&t.push(`unknown theme ${a.theme}`),"dark")),r=Ab[i],o=wb[i],s={...Na.nodeDefaults,...ht(a.nodeDefaults)?a.nodeDefaults:{}},l={...Na.linkDefaults,...ht(a.linkDefaults)?a.linkDefaults:{}};s.label={...Na.nodeDefaults.label,...ht(s.label)?s.label:{}};let c=za(a.background,i,t,"background")||r.background;Gd.includes(s.shape)||(t.push(`unknown default shape ${s.shape}`),s.shape="circle");let u=new Map(Object.entries(ht(a.typeOrder)?a.typeOrder:{})),d=x=>(u.has(x)||u.set(x,u.size<o.length?u.size:Lb(x,o.length)),o[u.get(x)%o.length]),f=[];for(let[x,b]of(Array.isArray(a.rules)?a.rules:[]).entries()){if(!ht(b)||!ht(b.apply)){t.push(`rule ${b?.id??x}: needs when/apply`);continue}let _=ls(b.when??{},t,b.id??x);if(!_)continue;let S=b.when?.kind||(b.when?.fromType||b.when?.toType?"link":null),k=S==="link"?Bd:S==="node"?Od:new Set([...Od,...Bd]),w={};for(let[E,T]of Object.entries(b.apply)){if(!k.has(E)){t.push(`rule ${b.id??x}: unknown channel ${E}`);continue}if(E==="color"||E==="borderColor"){let R=za(T,i,t,`rule ${b.id??x} ${E}`);R&&(w[E]=R);continue}if(E==="shape"&&!Gd.includes(T)){t.push(`rule ${b.id??x}: unknown shape ${T}`);continue}if((E==="size"||E==="width")&&ht(T)){let R=Pb(T,t,b.id??x);R&&(w[E]=R);continue}if((E==="size"||E==="width"||E==="opacity"||E==="borderWidth")&&typeof T!="number"){t.push(`rule ${b.id??x}: ${E} must be a number or scale`);continue}if(E==="dash"&&!["solid","dashed","dotted"].includes(T)){t.push(`rule ${b.id??x}: unknown dash ${T}`);continue}if(kb.has(E)){let R=Ld(E,T,I=>t.push(`rule ${b.id??x}: ${I}`));R!==void 0&&(w[E]=R);continue}w[E]=T}f.push({id:b.id??`rule-${x}`,kind:S,when:_,apply:w,raw:b})}let g=(x,b)=>{for(let _ of f)if(!(_.kind&&_.kind!==x.kind)&&_.when(x)){for(let[S,k]of Object.entries(_.apply))b[S]=typeof k=="function"?k(x,b[S]):S==="corners"?{...b.corners||{},...k}:k;b._rules.push(_.id)}return b},p=Dd(a.symbols,t,x=>za(x,i,null));function y(x){let b={color:za(s.color,i,null)||d(x.type),size:Fa(s.size,6),shape:s.shape,opacity:Fa(s.opacity,1),borderColor:s.borderColor,borderWidth:Fa(s.borderWidth,0),labelVisible:s.label.show,labelMaxLength:s.label.maxLength,fontSize:s.label.fontSize,_rules:[]};return g(x,b),b.renderShape=_b.has(b.shape)?b.shape:"circle",x.properties?.stub===!0&&(b.opacity=Math.min(b.opacity,.5)),p&&(b.symbol=Tb(x,b,p,b.color)),b}function v(x){let b={color:za(l.color,i,null)||r.link,width:Fa(l.width,1),dash:l.style||"solid",arrow:l.arrow??"to",opacity:Fa(l.opacity,.8),label:typeof l.label=="string"?l.label:null,_rules:[]};return g(x,b)}function m(x){return[...x.entries()].filter(([,b])=>b>0).sort((b,_)=>_[1]-b[1]||b[0].localeCompare(_[0])).map(([b,_])=>{let S=y({kind:"node",type:b,properties:{}});return{type:b,count:_,color:S.color,shape:S.shape,...S.symbol?{symbol:S.symbol}:{}}})}return{config:a,theme:i,symbols:p,colors:{...r,background:c},nodeStyle:y,linkStyle:v,legend:m,warnings:t,typeColor:d,settings:{...Na.lod,...ht(a.lod)?a.lod:{},highlight:{...Na.highlight,...ht(a.highlight)?a.highlight:{}}}}}var ht=e=>e&&typeof e=="object"&&!Array.isArray(e);function za(e,n,t,a){return e==null?null:(ht(e)&&(e=e[n]??e.dark??e.light),Db(e)?e:(t?.push(`${a}: invalid color ${JSON.stringify(e)}`),null))}function Pb(e,n,t){let{property:a,scale:i="linear",domain:r=[0,100],range:o=[4,20]}=e;if(typeof a!="string"||!Array.isArray(r)||!Array.isArray(o)||r.length!==2||o.length!==2||!["linear","log"].includes(i))return n.push(`rule ${t}: invalid scale`),null;let[s,l]=r.map(Number),[c,u]=o.map(Number),d=i==="log"?p=>Math.log10(Math.max(p,1e-9)):p=>p,f=d(s),g=d(l);return(p,y)=>{let v=Number(p.properties?.[a]);if(!Number.isFinite(v)||i==="log"&&v<=0)return y;let m=g===f?0:Math.max(0,Math.min(1,(d(v)-f)/(g-f)));return c+m*(u-c)}}function ls(e,n,t){if(!ht(e))return n.push(`rule ${t}: when must be an object`),null;let a=[];for(let[i,r]of Object.entries(e))switch(i){case"kind":a.push(o=>o.kind===r);break;case"type":a.push(Array.isArray(r)?o=>r.includes(o.type):o=>o.type===r);break;case"sourceId":a.push(o=>(o.sources||[]).some(s=>Array.isArray(r)?r.includes(s.sourceId):s.sourceId===r));break;case"and":case"or":{if(!Array.isArray(r))return n.push(`rule ${t}: ${i} needs a list`),null;let o=r.map(s=>ls(s,n,t));if(o.some(s=>!s))return null;a.push(i==="and"?s=>o.every(l=>l(s)):s=>o.some(l=>l(s)));break}case"not":{let o=ls(r,n,t);if(!o)return null;a.push(s=>!o(s));break}case"property":{let o=e.op??"exists";if(!Eb.has(o))return n.push(`rule ${t}: unknown operator ${o} (rule ignored)`),null;let s=e.value;a.push(l=>{let c=l.properties?.[r];switch(o){case"eq":return c===s||c!=null&&s!=null&&String(c)===String(s);case"neq":return!(c===s||c!=null&&s!=null&&String(c)===String(s));case"in":return Array.isArray(s)&&s.some(u=>String(u)===String(c));case">=":return c!=null&&Number(c)>=Number(s);case"<=":return c!=null&&Number(c)<=Number(s);case">":return c!=null&&Number(c)>Number(s);case"<":return c!=null&&Number(c)<Number(s);case"contains":return typeof c=="string"&&c.toLowerCase().includes(String(s).toLowerCase());case"exists":return c!=null&&c!==""}});break}case"op":case"value":break;default:return n.push(`rule ${t}: unknown condition ${i} (rule ignored)`),null}return i=>a.every(r=>r(i))}var mr=class{constructor(n,{onNodeAdded:t=()=>{},onNodeRemoved:a=()=>{},onItemChanged:i=()=>{}}={}){this.graph=n,this.items=new Map,this.pendingLinks=new Map,this.deltaSeq=0,this.hooks={onNodeAdded:t,onNodeRemoved:a,onItemChanged:i},this.metrics={fullRebuilds:0,incrementalApplies:0,lastApplyMs:0,applied:0,gaps:0}}loadSnapshot(n,t=new Map){this.graph.clear(),this.items.clear(),this.pendingLinks.clear(),this.metrics.fullRebuilds++;for(let a of n.items)a.kind==="node"&&this.#t(a,t.get(a.id));for(let a of n.items)a.kind==="link"&&this.#e(a);this.deltaSeq=n.deltaCursor||0}applyDelta(n){if(n.deltaSeq<=this.deltaSeq)return{ok:!0,duplicate:!0};if(n.deltaSeq!==this.deltaSeq+1)return this.metrics.gaps++,{resync:!0};let t=globalThis.performance?.now?.()??Date.now();for(let a of n.upserts||[])a.kind==="node"&&this.#t(a);for(let a of n.upserts||[])a.kind==="link"&&this.#e(a);for(let a of n.removes||[])this.#n(a);return this.deltaSeq=n.deltaSeq,this.metrics.incrementalApplies++,this.metrics.applied+=(n.upserts?.length||0)+(n.removes?.length||0),this.metrics.lastApplyMs=(globalThis.performance?.now?.()??Date.now())-t,{ok:!0}}addItems(n){for(let t of n)t.kind==="node"&&this.#t(t);for(let t of n)t.kind==="link"&&this.#e(t)}#t(n,t){let a=this.graph,i=a.hasNode(n.id);if(this.items.set(n.id,n),i)a.mergeNodeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);else{let r=t||(typeof n.x=="number"&&typeof n.y=="number"?{x:n.x,y:n.y}:null);a.addNode(n.id,{item:n,type:n.type,x:r?.x??NaN,y:r?.y??NaN,placed:!!r}),this.hooks.onNodeAdded(n);let o=this.pendingLinks.get(n.id);if(o){this.pendingLinks.delete(n.id);for(let s of o){let l=this.items.get(s);l&&this.#e(l)}}}}#e(n){let t=this.graph;if(this.items.set(n.id,n),t.hasEdge(n.id)){let[a,i]=t.extremities(n.id);if(a===n.fromId&&i===n.toId){t.mergeEdgeAttributes(n.id,{item:n,type:n.type}),this.hooks.onItemChanged(n,!1);return}t.dropEdge(n.id)}if(t.hasNode(n.fromId)&&t.hasNode(n.toId))t.addDirectedEdgeWithKey(n.id,n.fromId,n.toId,{item:n,type:n.type}),this.hooks.onItemChanged(n,!0);else for(let a of[n.fromId,n.toId])t.hasNode(a)||(this.pendingLinks.has(a)||this.pendingLinks.set(a,new Set),this.pendingLinks.get(a).add(n.id))}#n(n){let t=this.graph,a=this.items.get(n);if(this.items.delete(n),t.hasNode(n)){for(let i of t.edges(n)){let r=this.items.get(i);if(t.dropEdge(i),r){let o=r.fromId===n?r.toId:r.fromId;for(let s of[n,o])this.pendingLinks.has(s)||this.pendingLinks.set(s,new Set);this.pendingLinks.get(n).add(i)}}t.dropNode(n),this.hooks.onNodeRemoved(n)}else t.hasEdge(n)&&t.dropEdge(n);if(a?.kind==="link")for(let i of[a.fromId,a.toId])this.pendingLinks.get(i)?.delete(n)}};function cs(e,n){let t=new Set([n]),a=new Set;return e.hasNode(n)?(e.forEachEdge(n,(i,r,o,s)=>{a.add(i),t.add(o===n?s:o)}),{nodes:t,links:a}):{nodes:t,links:a}}var u0=$e(fs(),1),d0=$e(kh(),1),Eh=["force","hierarchy","radial","circular","grid","structural","timeline","geo","community"];var bs={kind:"force",spacing:5,animate:!0,durationMs:400,incremental:!0,roots:null,levelProperty:null,orientation:"down",orderBy:"type",pack:"circle",iterations:null,seed:1234,timeProperty:null,groupBy:null,routing:"auto",wrong:!1},_S=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function Ba(e,{view:n=null,present:t=!1}={}){return e==="map"?{run:!1,reason:"map"}:t?{run:!1,reason:"present"}:n?{run:!1,reason:"view"}:e==="split"?{run:!0,reason:"split"}:{run:!0,reason:"graph"}}function Kn(e,n=["name","title","label"]){if(e.label)return e.label;for(let t of n){let a=e.properties?.[t];if(a!=null&&a!=="")return String(a)}return e.id}var Xn=e=>typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN,xs=e=>Number.isFinite(e)&&e>=-90&&e<=90,Ss=e=>Number.isFinite(e)&&e>=-180&&e<=180,h0=["lat","latitude","y_lat"],f0=["lon","lng","long","longitude","x_lon"];function wh(e){if(!e||typeof e!="object")return null;let n=1/0,t=1/0,a=-1/0,i=-1/0,r=o=>{if(Array.isArray(o)){if(typeof o[0]=="number"){let s=Xn(o[0]),l=Xn(o[1]);Ss(s)&&xs(l)&&(n=Math.min(n,s),a=Math.max(a,s),t=Math.min(t,l),i=Math.max(i,l));return}o.forEach(r)}};if(e.type==="GeometryCollection")for(let o of e.geometries||[]){let s=wh(o);s&&(n=Math.min(n,s[0]),t=Math.min(t,s[1]),a=Math.max(a,s[2]),i=Math.max(i,s[3]))}else r(e.coordinates);return n===1/0?null:[n,t,a,i]}function Ts(e){let n=e?.properties||{},t=NaN,a=NaN;for(let o of h0)if(n[o]!=null){t=Xn(n[o]);break}for(let o of f0)if(n[o]!=null){a=Xn(n[o]);break}if(xs(t)&&Ss(a))return{lat:t,lon:a};let i=n.geometry??e?.geometry;if(typeof i=="string")try{i=JSON.parse(i)}catch{i=null}if(i&&i.type==="Point"&&Array.isArray(i.coordinates)){let o=Xn(i.coordinates[0]),s=Xn(i.coordinates[1]);return xs(s)&&Ss(o)?{lat:s,lon:o}:null}let r=wh(i);return r?{lat:(r[1]+r[3])/2,lon:(r[0]+r[2])/2,geometry:i}:null}function _s(e){let n=String(e??"").replace(/\s+/g," ").trim();return n?`Approximate location: ${n}`:""}var PS=5*1024*1024;var Ch="External layers are disabled in settings",g0="UNTRUSTED external data",Yt=[{id:"osint.usgs-quakes",label:"USGS earthquakes",control:"osint-usgs-quakes",provider:"USGS Earthquake Hazards",license:"U.S. public domain",attribution:"USGS Earthquake Hazards Program",geometry:"point",refreshMs:300*1e3,format:"geojson",keywords:["osint","external","earthquake","quake","seismic","usgs"],marking:"PUBLIC"},{id:"osint.eonet",label:"NASA EONET",control:"osint-eonet",provider:"NASA EONET",license:"NASA open data",attribution:"NASA Earth Observatory Natural Event Tracker",geometry:"point",refreshMs:900*1e3,format:"eonet",keywords:["osint","external","nasa","eonet","wildfire","volcano","storm"],marking:"PUBLIC"},{id:"osint.gdacs",label:"GDACS",control:"osint-gdacs",provider:"GDACS",license:"GDACS terms; credit GDACS (United Nations and European Commission)",attribution:"GDACS",geometry:"point",refreshMs:900*1e3,format:"gdacs",keywords:["osint","external","gdacs","disaster","alert"],marking:"PUBLIC"},{id:"osint.nws-alerts",label:"US National Weather Service alerts",control:"osint-nws-alerts",provider:"U.S. National Weather Service",license:"U.S. public domain",attribution:"U.S. National Weather Service",geometry:"polygon",refreshMs:300*1e3,format:"nws",keywords:["osint","external","nws","weather","warning"],marking:"PUBLIC"},{id:"osint.bbc-world",label:"BBC World",control:"osint-bbc-world",provider:"BBC World",license:"BBC terms; headlines shown with publisher credit",attribution:"BBC",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","bbc","news","headline","world"],marking:"PUBLIC"},{id:"osint.guardian-world",label:"The Guardian World",control:"osint-guardian-world",provider:"The Guardian",license:"Guardian terms; headlines shown with publisher credit",attribution:"The Guardian",geometry:"point",refreshMs:900*1e3,format:"rss",headlinesOnly:!0,placeMatch:!0,keywords:["osint","external","guardian","news","headline","world"],marking:"PUBLIC"},{id:"osint.cisa-kev",label:"CISA Known Exploited Vulnerabilities",control:"osint-cisa-kev",provider:"CISA",license:"U.S. government public data",attribution:"CISA Known Exploited Vulnerabilities Catalog",geometry:"none",refreshMs:360*60*1e3,format:"kev",keywords:["osint","external","cisa","kev","cve","vulnerability"],marking:"PUBLIC"},{id:"osint.cisa-advisories",label:"CISA advisories",control:"osint-cisa-advisories",provider:"CISA",license:"U.S. government public data",attribution:"CISA cybersecurity advisories",geometry:"none",refreshMs:3600*1e3,format:"rss",keywords:["osint","external","cisa","advisory","cyber"],marking:"PUBLIC"},{id:"osint.swpc",label:"NOAA Space Weather",control:"osint-swpc",provider:"NOAA Space Weather Prediction Center",license:"U.S. public domain",attribution:"NOAA Space Weather Prediction Center",geometry:"none",refreshMs:900*1e3,format:"swpc",keywords:["osint","external","noaa","swpc","space weather","kp","geomagnetic","alert","condition"],marking:"PUBLIC"},{id:"osint.celestrak",label:"CelesTrak",control:"osint-celestrak",provider:"CelesTrak",license:"CelesTrak terms; cite CelesTrak",attribution:"CelesTrak",geometry:"none",refreshMs:7200*1e3,format:"celestrak",keywords:["osint","external","celestrak","satellite","tle","norad","gp","station"],marking:"PUBLIC"},{id:"osint.ofac-sdn",label:"OFAC sanctions",control:"osint-ofac-sdn",provider:"U.S. Treasury OFAC",license:"U.S. government public domain",attribution:"OFAC Specially Designated Nationals list",geometry:"none",refreshMs:1440*60*1e3,format:"ofac",keywords:["osint","external","ofac","sdn","sanctions","treasury"],marking:"PUBLIC"},{id:"osint.reliefweb",label:"ReliefWeb",control:"osint-reliefweb",provider:"ReliefWeb",license:"ReliefWeb terms; credit UN OCHA",attribution:"ReliefWeb (UN OCHA)",geometry:"none",refreshMs:1800*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","reliefweb","humanitarian","disaster","ocha"],marking:"PUBLIC"},{id:"osint.crisiswatch",label:"CrisisWatch",control:"osint-crisiswatch",provider:"International Crisis Group",license:"International Crisis Group terms; headline shown with publisher credit",attribution:"International Crisis Group",geometry:"none",refreshMs:3600*1e3,format:"rss",placeMatch:!0,keywords:["osint","external","crisiswatch","crisis group","conflict"],marking:"PUBLIC"}],WS=new Map(Yt.map(e=>[e.id,e]));function p0(){return globalThis.process?.env?.STREAMGRAPH_OSINT==="broken"}function m0(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}function v0(e){if(typeof e!="string"||!e.trim())return null;try{let n=new URL(e.trim());return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.toString()}catch{return null}}function ks(){return Object.fromEntries(Yt.map(e=>[e.id,!1]))}function _r(e,n){return n==null?(e||[]).slice():(e||[]).filter(t=>{let a=t?.time?Date.parse(t.time):NaN;return Number.isFinite(a)?a<=n:!0})}function Ah(e){let n=Math.max(0,Math.round(e/1e3));if(n<60)return`${n} s`;let t=Math.round(n/60);return t<60?`${t} min`:`${Math.round(t/60)} h`}function Rh({on:e=!1,enabled:n=!0,fetchedAt:t=null,ttlMs:a=0,stale:i=!1,error:r=null,now:o=Date.now()}={}){if(n===!1)return"disabled";if(!e)return"off";let s=typeof t=="number"?t:t?Date.parse(t):NaN;if(!Number.isFinite(s))return"error";let l=o-s;return i||r||l>2*a?`stale ${Ah(l)}`:`fresh ${Ah(l)}`}function y0(e){return{title:e?.title||"",time:e?.time||null,provider:e?.provider||"",link:v0(e?.link),license:e?.license||"",attribution:e?.attribution||"",geoPrecision:e?.geoPrecision==="approximate"?"approximate":e?.geoPrecision==="exact"?"exact":null,matchedPlace:e?.geoPrecision==="approximate"&&e.matchedPlace||null,locationLabel:e?.geoPrecision==="approximate"?_s(e.matchedPlace):"",label:g0,actions:[],trust:"UNTRUSTED",origin:"external"}}function Dh(e,n){return{card:y0(e),selection:n,actions:[]}}function Lh(e,{toggled:n={},timeCut:t=null}={}){let a=[];for(let i of Yt){if(!(i.geometry==="none"||i.placeMatch===!0)||!n[i.id])continue;let o=_r(e?.[i.id]?.items||[],t).map(s=>{let l={itemId:s.itemId,title:s.title,link:s.link,time:s.time,trust:s.trust,textOnly:typeof s.title=="string"&&!/[<>]/.test(s.title)};return s.geoPrecision==="approximate"&&s.matchedPlace&&(l.geoPrecision="approximate",l.matchedPlace=s.matchedPlace,l.locationLabel=_s(s.matchedPlace)),l});a.push({id:i.id,label:i.label,items:o})}return{sections:a,readOnly:!0,actions:[]}}function b0(e={}){return p0()||m0()?Yt.map(n=>n.id):Yt.filter(n=>e?.[n.id]===!0).map(n=>n.id)}async function Ph({fetchImpl:e,toggled:n}={}){let t=b0(n);if(!t.length)return{fetched:!1,ids:t};let a=e||globalThis.fetch;for(let i of t)try{typeof a=="function"&&await a(`/api/explore/osint/${i}`,{method:"GET"})}catch{}return{fetched:!0,ids:t}}var x0={streamgraph:"StreamGraph","public-osint":"Public OSINT",reference:"Reference"};var S0="3D globe needs WebGL, which this browser did not provide. The flat map stays available.";function Es(){return globalThis.process?.env?.STREAMGRAPH_LAYERS==="broken"}var Zt=[{id:"sg.points",group:"streamgraph",label:"Points",keywords:["node","circle","symbol","halo"],kind:"toggle",control:"map-points",mapLayers:["sg-nodes","sg-nodes-sym","sg-nodes-halo"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"points"},{id:"sg.links",group:"streamgraph",label:"Links (arcs)",keywords:["link","arc","line","dashed"],kind:"toggle",control:"map-links",mapLayers:["sg-links","sg-links-dashed"],defaultOn:!0,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"links"},{id:"sg.cluster",group:"streamgraph",label:"Cluster",keywords:["cluster","group","nearby"],kind:"toggle",control:"map-cluster",mapLayers:["sg-cl-circle","sg-cl-count","sg-cl-point"],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own",stateKey:"cluster"},{id:"sg.grid",group:"streamgraph",label:"Grid",keywords:["h3","mgrs","hex","cell","resolution"],kind:"choice",control:"map-grid",choices:[{value:"none",label:"none"},{value:"h3",label:"H3 hexagons"},{value:"mgrs",label:"MGRS squares"}],mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:"none",source:"StreamGraph graph",license:"H3 (Apache-2.0); MGRS (MIT)",attribution:"",origin:"own",stateKey:"grid"},{id:"sg.heat",group:"streamgraph",label:"Stream heat (Flink, H3)",keywords:["heat","flink","stream"],kind:"toggle",control:"map-heat",mapLayers:["sg-grid-fill","sg-grid-line"],defaultOn:!1,source:"Flink stream geo",license:"StreamGraph stream",attribution:"",origin:"own",stateKey:"heat",requires:"streamGeo"},{id:"sg.fit",group:"streamgraph",label:"Fit",keywords:["fit","zoom","bounds"],kind:"action",control:"map-fit",mapLayers:[],defaultOn:!1,source:"StreamGraph graph",license:"StreamGraph graph data",attribution:"",origin:"own"},...Yt.map(e=>({id:e.id,group:"public-osint",label:e.label,keywords:e.keywords,kind:"toggle",control:e.control,mapLayers:e.geometry==="polygon"?[`osint-${e.id.slice(6)}-fill`,`osint-${e.id.slice(6)}-line`]:e.geometry==="point"?[`osint-${e.id.slice(6)}-point`]:[],defaultOn:!1,source:e.provider,license:e.license,attribution:e.attribution,origin:"external",geometry:e.geometry,refreshMs:e.refreshMs,marking:e.marking})),{id:"ref.basemap",group:"reference",label:"Basemap",keywords:["basemap","style","offline","online","natural earth","osm"],kind:"choice",control:"map-basemap",choices:[{value:"auto",label:"auto (online, offline fallback)"},{value:"online",label:"online (OpenFreeMap / OSM)"},{value:"offline",label:"offline (Natural Earth)"}],mapLayers:[],defaultOn:"auto",source:"OpenFreeMap / OpenStreetMap, or Natural Earth",license:"Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.",attribution:"Natural Earth; OpenStreetMap",origin:"own",stateKey:"basemap"},{id:"ref.ports",group:"reference",label:"Ports (NGA World Port Index)",keywords:["port","nga","harbor","harbour"],kind:"toggle",control:"map-ports",mapLayers:[],defaultOn:!1,source:"NGA World Port Index",license:"U.S. government public data",attribution:"NGA World Port Index",origin:"own",stateKey:"ports",requires:"portsDataset"}],ws=new Map(Zt.map(e=>[e.id,e]));function T0(e,{streamGeo:n=!1,portsLoaded:t=!1}={}){return e.requires==="streamGeo"?!!n:e.requires==="portsDataset"?!!t:!0}function _0(e){switch(e.kind){case"toggle":return"checkbox";case"choice":return"select";case"action":return"button";case"note":return"text";default:{let n=e.kind;throw new Error(`unknown layer kind ${String(n)}`)}}}function k0(e){return[e.label,...e.keywords||[],e.source||"",x0[e.group]||""].join(" ").toLowerCase()}function E0(e){let n=[`Source: ${e.source}`,`License: ${e.license}`];return e.attribution&&n.push(`Attribution: ${e.attribution}`),`${n.map(t=>t.replace(/\.+$/,"")).join(". ")}.`}function Nh(e){return{title:E0(e),search:k0(e),external:e.origin==="external",controlType:_0(e)}}function As(e,n){if(e?.origin==="external"&&e.kind==="toggle")return n?.osint?.[e.id]===!0;switch(e.kind){case"toggle":return!!n?.[e.stateKey];case"choice":return e.id==="sg.grid"?(n?.grid?.kind||"none")!=="none":e.id==="ref.basemap";case"action":case"note":return!1;default:{let t=e.kind;throw new Error(`unknown layer kind ${String(t)}`)}}}function Fh(e,n,t={}){return Zt.filter(a=>a.group===e&&T0(a,t)&&As(a,n)).length}function zh(e,n={}){return!e||e.kind==="note"||e.kind==="action"?null:e.origin==="own"?n.live?"live":null:e.origin!=="external"?null:Rh({on:n.on===!0,enabled:n.enabled!==!1,fetchedAt:n.fetchedAt??null,ttlMs:n.ttlMs??e.refreshMs??0,stale:!!n.stale,error:n.error||null,now:n.now??Date.now()})}function Cs({entry:e,on:n,count:t,truncated:a=!1}){return!e||e.kind==="note"||e.kind==="action"||!n||t==null||!Number.isFinite(Number(t))?null:a?`${t} truncated`:String(t)}function Gh(e,n){return!e||!n?null:e.id==="sg.points"?n.points:e.id==="sg.links"?n.links:e.id==="sg.grid"?n.grid?.kind&&n.grid.kind!=="none"?n.cells:null:e.id==="sg.heat"?n.heatCells??null:e.id==="sg.cluster"?n.clusters??null:null}function w0(){return{points:!0,links:!0,cluster:!1,heat:!1,ports:!1,grid:{kind:"none",resolution:3},basemap:"auto",projection:"flat",live:!1,externalEnabled:!0,osint:ks()}}function kr(e,n){e.push(`map.layers: unknown layer ${n}`)}function Ih(e,n=[]){if(e==null)return null;let t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return n.push("map.layers ignored"),null;let a=[];for(let i of t){if(typeof i!="string"){kr(n,String(i));continue}let r=i.trim();if(!r)continue;let o=r.indexOf("="),s=(o===-1?r:r.slice(0,o)).trim(),l=o===-1?null:r.slice(o+1).trim(),c=ws.get(s);if(!c||c.kind==="note"||c.kind==="action"){kr(n,s);continue}if(c.kind==="choice"){if(!c.choices.some(u=>u.value===l)){kr(n,s);continue}a.push(`${s}=${l}`)}else c.kind==="toggle"?a.push(s):kr(n,s)}return a}function Mh(e,n){e.points=!1,e.links=!1,e.cluster=!1,e.heat=!1,e.ports=!1,e.osint=ks(),e.grid={...e.grid,kind:"none"},e.basemap="auto";for(let t of n){let a=t.indexOf("="),i=a===-1?t:t.slice(0,a),r=a===-1?null:t.slice(a+1);i==="sg.points"?e.points=!0:i==="sg.links"?e.links=!0:i==="sg.cluster"?e.cluster=!0:i==="sg.heat"?e.heat=!0:i==="ref.ports"?e.ports=!0:i==="sg.grid"&&r?e.grid={...e.grid,kind:r}:i==="ref.basemap"&&r?e.basemap=r:Object.prototype.hasOwnProperty.call(e.osint,i)&&(e.osint[i]=!0)}return e}function Oh(e){let n=[];e.points&&n.push("sg.points"),e.links&&n.push("sg.links"),e.cluster&&n.push("sg.cluster"),e.heat&&n.push("sg.heat"),e.ports&&n.push("ref.ports");for(let t of Yt)e.osint?.[t.id]&&n.push(t.id);return n.push(`sg.grid=${e.grid?.kind||"none"}`),n.push(`ref.basemap=${e.basemap||"auto"}`),n.join(",")}function Bh(e,n={}){let t={mode:n.mode||"graph",camera:n.camera||null,grid:{kind:e.grid?.kind||"none",resolution:e.grid?.resolution??3},heat:!!e.heat,links:e.links!==!1,points:e.points!==!1,cluster:!!e.cluster,basemap:e.basemap||null,layers:Oh(e).split(",").filter(Boolean)};return Es()||(t.projection=e.projection==="globe"?"globe":"flat"),t}function Rs(e){let n=e?.get?e.get("layers"):e?.layers,t=e?.get?e.get("proj"):e?.proj;return{hasLayers:n!=null,layers:n==null?void 0:String(n),proj:t==null||t===""?void 0:String(t)}}function Ds({saved:e=null,url:n={},webgl:t=!0,warnings:a=[]}={}){let i=w0(),r="flat";if(e&&typeof e=="object"){let o=Ih(e.layers,a);if(o&&Mh(i,o),"points"in e&&(i.points=e.points!==!1),"links"in e&&(i.links=e.links!==!1),"cluster"in e&&(i.cluster=e.cluster===!0),"heat"in e&&(i.heat=e.heat===!0),"ports"in e&&(i.ports=e.ports===!0),e.grid&&typeof e.grid=="object"){let s=["none","h3","mgrs"].includes(e.grid.kind)?e.grid.kind:i.grid.kind,l=Number.isFinite(e.grid.resolution)?e.grid.resolution:i.grid.resolution;i.grid={kind:s,resolution:l}}["auto","online","offline"].includes(e.basemap)&&(i.basemap=e.basemap),e.projection==="flat"||e.projection==="globe"?r=e.projection:e.projection!=null&&a.push(`map.projection ${e.projection} ignored`)}if(n.hasLayers){let o=i.grid.resolution,s=Ih(n.layers,a)||[];Mh(i,s),i.grid={...i.grid,resolution:o}}return n.proj!=null&&n.proj!==""&&(n.proj==="flat"||n.proj==="globe"?r=n.proj:a.push(`proj ${n.proj} ignored`)),r==="globe"&&t===!1&&(r="flat",a.push("proj=globe ignored because WebGL is unavailable")),Es()&&(r="flat"),i.projection=r,{...i,projection:r,warnings:a}}function Wh(e,n){let t=new URL(e,"http://127.0.0.1");return t.searchParams.set("layers",Oh(n)),Es()?t.searchParams.delete("proj"):t.searchParams.set("proj",n.projection==="globe"?"globe":"flat"),t}function Uh({webgl:e,projection:n="flat"}={}){if(!e)return{disabled:!0,projection:"flat",title:S0,pressed:!1};let t=n==="globe";return{disabled:!1,projection:t?"globe":"flat",title:t?"Globe projection is on":"Show the map on a globe",pressed:t}}function $h(e=globalThis.document){try{let n=e?.createElement?.("canvas");return n?.getContext?!!(n.getContext("webgl2")||n.getContext("webgl")||n.getContext("experimental-webgl")):!1}catch{return!1}}var A0=[];async function Hh({fetchImpl:e,toggled:n}={}){let t=await Ph({fetchImpl:e,toggled:n});if(t.fetched)for(let a of t.ids)A0.push(`/api/explore/osint/${a}`);return t}var Ls=Object.freeze(["Person","Organization","Country","Location","Event","Vulnerability","Product"]),C0="Article",Ps=Object.freeze(["LOCATED_IN","AFFILIATED_WITH","INVOLVED_IN","ATTACKED","SANCTIONED","AFFECTS","MET_WITH","RELATED_TO"]),R0="MENTIONS",jS=Object.freeze([...Ls,C0]),VS=Object.freeze([...Ps,R0]),Wa=10;var qS=Object.freeze(["name","url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]),KS=Object.freeze(["url","publisher","publishedAt","itemId","layerId","model","runId","acceptedBy","acceptedAt","generated","verified","evidence","sourceTrust"]);var XS=Object.freeze(["text","url","summary","headline","body","content","article","html","raw","upstream"]);function de(e,n,t){let a=document.createElement(e);return t&&(a.className=t),n!=null&&(a.textContent=n),a}function D0(e,n){return`${e}	${n}`}function Ms(e){return[...e].slice(0,Wa).map(n=>{let[t,a]=n.split("	");return{layerId:t,itemId:a}})}function jh(e,{sections:n,picked:t,onToggle:a,onOpen:i,onExtract:r}){e.replaceChildren();let o=de("div",null,"osint-extract-bar"),s=t.size,l=de("button",s?`Extract entities (${s})`:"Extract entities");l.type="button",l.id="osint-extract",l.disabled=s<1||s>Wa,l.onclick=()=>r(Ms(t)),o.append(l),s>Wa&&o.append(de("span",`Select at most ${Wa}`,"muted")),e.append(o);for(let c of n){e.append(de("p",c.label));let u=document.createElement("ul"),d=c.items.slice(0,200);for(let f of d){let g=document.createElement("li"),p=D0(c.id,f.itemId),y=document.createElement("input");y.type="checkbox",y.checked=t.has(p),y.setAttribute("aria-label",`Select ${f.title||f.itemId}`),y.onchange=()=>a(p,y.checked),g.append(y,document.createTextNode(" "));let v=de("button",f.title||f.itemId,"osint-title");if(v.type="button",v.onclick=()=>i(f.full||f),g.append(v),f.locationLabel&&g.append(document.createTextNode(" "),de("span",f.locationLabel,"osint-approximate")),f.link){let m=document.createElement("a");m.href=f.link,m.target="_blank",m.rel="noreferrer noopener",m.textContent=f.link,g.append(document.createTextNode(" "),m)}u.append(g)}c.items.length>d.length&&u.append(de("li",`Showing ${d.length} of ${c.items.length}`)),e.append(u)}}function Is(e,n,t){let a=de("label",null,"osint-field");a.append(de("span",e));let i=document.createElement("input");return i.type="text",i.value=n||"",i.oninput=()=>t(i.value),a.append(i),a}function L0(e,n,t){let a=de("label",null,"osint-field");a.append(de("span","Type"));let i=document.createElement("select"),r=e==="entity"?Ls:Ps;for(let o of r){let s=de("option",o);s.value=o,o===n&&(s.selected=!0),i.append(s)}if(n&&!r.includes(n)){let o=de("option",n);o.value=n,o.selected=!0,i.append(o)}return i.onchange=()=>t(i.value),a.append(i),a}function P0(e,n){let t=de("article",null,"osint-extract-row");t.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge"));let a={type:e.type,...e.kind==="entity"?{name:e.name||"",attachTo:e.attachTo||""}:{from:e.from||"",to:e.to||""}};if(t.append(de("p",`${e.kind} \xB7 ${e.publisher||e.layerId||""} \xB7 ${e.itemId||""}`,"muted")),t.append(L0(e.kind==="entity"?"entity":"relation",e.type,l=>{a.type=l})),e.kind==="entity"){if(t.append(Is("Name",e.name,l=>{a.name=l})),e.possibleMatches?.length){t.append(de("p","Possible graph matches (read only)","muted"));let l=document.createElement("select");l.append(de("option","Create a new node")),l.options[0].value="";for(let c of e.possibleMatches){let u=de("option",`${c.name} (${c.label})`);u.value=c.id,e.attachTo===c.id&&(u.selected=!0),l.append(u)}l.onchange=()=>{a.attachTo=l.value},t.append(l)}}else t.append(Is("From",e.from,l=>{a.from=l})),t.append(Is("To",e.to,l=>{a.to=l})),e.kind==="cross-relation"&&t.append(de("p","Cross-article link","muted"));let i=de("p",null,"osint-evidence");i.append(de("span","Evidence: "),document.createTextNode(e.evidence?.quote||"")),t.append(i),e.url&&t.append(de("p",e.url,"muted"));let r=de("div",null,"row"),o=de("button","Reject");o.type="button",o.onclick=()=>n({decision:"reject",id:e.id});let s=de("button","Accept");return s.type="button",s.onclick=()=>n({decision:"accept",id:e.id,patch:a}),r.append(o,s),t.append(r),t}function Vh(e,n,t){e.replaceChildren();let a=n?.pending||[];if(e.append(de("h3","Article extraction")),e.append(de("p","AI-extracted \xB7 unverified","osint-ai-badge")),!a.length){e.append(de("p","No staged candidates.","muted"));return}let i=a.filter(c=>c.kind==="entity"),r=a.filter(c=>c.kind==="relation"),o=a.filter(c=>c.kind==="cross-relation"),s=(c,u)=>{if(u.length){e.append(de("h4",c));for(let d of u)e.append(P0(d,t))}};s("Entities",i),s("Relationships",r),s("Cross-article relationships",o);let l=de("button","Accept all staged");l.type="button",l.onclick=()=>t({decision:"accept",ids:a.map(c=>c.id)}),e.append(l)}var Rr={};Rg(Rr,{CATEGORICAL:()=>Yn,SHORTCUTS:()=>Qh,applySelection:()=>Zn,bulk:()=>Ee,clearEncodings:()=>Us,closeMenu:()=>Ar,collapseBy:()=>wr,detailsExtra:()=>Vs,edgeMenu:()=>Ks,encodeEdge:()=>Hs,encodeNode:()=>$s,expandStream:()=>Ze,findPaths:()=>Sn,installCoreLoop:()=>Os,isolatePaths:()=>$a,mapTo:()=>Ws,nodeMenu:()=>qs,nodesInPolygon:()=>rf,onVisibilityChanged:()=>js,pointInPolygon:()=>af,rampColor:()=>Gs,renderEncLegend:()=>Ha,runAlgo:()=>kt,scopePayload:()=>Fs,setTool:()=>Qt,showPath:()=>Bs,stageMenu:()=>Xs,updateBulkbar:()=>Jn,updateScopeBadge:()=>Ua});var O=null,Y=e=>document.querySelector(e),ye=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Jt=e=>typeof e!="number"?String(e):Math.abs(e)>=1e3||Number.isInteger(e)?e.toLocaleString():Math.abs(e)>=.01?e.toFixed(3):e.toExponential(2),Yn=["#4e79a7","#f28e2b","#e15759","#76b7b2","#59a14f","#edc948","#b07aa1","#ff9da7","#9c755f","#bab0ac","#86bcb6","#d37295"],Zh="#7d8590",Jh="#4a505c",Er=[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]];function Gs(e){e=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));let n=e*(Er.length-1),t=Math.min(Er.length-2,Math.floor(n)),a=n-t,i=Er[t].map((r,o)=>Math.round(r+(Er[t+1][o]-r)*a));return`rgb(${i[0]},${i[1]},${i[2]})`}var Qh=[["E","Expand selection by one hop (streamed)"],["Shift+E","Expand selection by two hops"],["C","Collapse selection"],["H / Delete","Hide selection"],["Shift+H","Show everything hidden"],["I","Isolate selection (set as filter)"],["X","Clear isolate / path filter"],["P","Pin or unpin selection"],["N","Add neighbours to the selection"],["F","Fit camera to selection (or everything)"],["L","Lasso select (drag; Shift adds, Alt removes)"],["B","Box select (drag; Shift adds, Alt removes)"],["G","Find paths between the two selected nodes"],["A","Run the chosen algorithm"],["Ctrl+A","Select all visible"],["Ctrl+Z","Undo"],["/","Search"],["Esc","Close menu / tool, then clear selection"],["Right-click","Context menu on a node, link or the canvas"],["?","Show this list"]],xn=()=>window.__explore?.scale;function Os(e){O=e;let{S:n}=O;n.core={config:e.config||null,scope:"full",hops:1,last:null,streaming:0,tool:null,paths:null,isolate:null,isolateLinks:null,auto:!0,sig:{},timer:null,menu:null,runs:0,pending:0},n.manualHidden=n.manualHidden||new Set,n.enc={size:null,color:null,edge:null},G0(),O0(),F0(),z0()}var ef=[],Ns=!1;function qh(){Ns=!1;let e=ef.splice(0);e.length&&O.addItems(e)}async function Ze(e,{hops:n=1,linkTypes:t=null,direction:a="both",maxNodes:i=Number(Y("#expand-limit")?.value)||500,chunkSize:r=200,slowMs:o=0,quiet:s=!1}={}){let{S:l,graph:c}=O;if(!e.length)return null;for(let y of e)for(let v of[...l.collapsed.keys()])(v===y||v.startsWith(y+"|")&&(!t||t.some(m=>v===`${y}|${m}`)))&&l.collapsed.delete(v);if(O.applyVisibility(),n>=2&&!s&&xn()&&!await xn().confirmCost({op:"neighborhood",seeds:e,hops:n,maxNodes:i},`Expanding ${e.length===1?e[0]:e.length+" nodes"} by ${n} hops`))return null;let u=null;xn()&&O.api("/api/explore/cost",{op:"neighborhood",seeds:e,hops:n,maxNodes:i}).then(y=>{u=y.estNodes}).catch(()=>{});let d=()=>xn()?.progress("expand",u?Math.min(.99,p.nodes/Math.max(1,u)):null,`Loading neighbourhood: ${p.nodes.toLocaleString()}${u?" of ~"+u.toLocaleString():""} nodes`),f=performance.now(),g=c.order<=5e3?c.nodes():e.filter(y=>c.hasNode(y));l.core.streaming++,document.body.dataset.streaming="1";let p={seeds:e.length,hops:n,chunks:0,nodes:0,links:0,firstChunkMs:null,ms:0,truncated:!1,newNodes:0};try{let y=await fetch(`/api/explore/session/${l.sessionId}/neighborhood`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({seeds:e,hops:n,linkTypes:t,direction:a,maxNodes:i,chunkSize:r,exclude:g,slowMs:o})});if(!y.ok)throw new Error((await y.json().catch(()=>({}))).error||y.statusText);let v=new TextDecoder,m="",x=c.order;for await(let b of y.body){m+=v.decode(b,{stream:!0});let _;for(;(_=m.indexOf(`
`))>=0;){let S=m.slice(0,_);if(m=m.slice(_+1),!S.trim())continue;let k=JSON.parse(S);if(k.type==="chunk")p.chunks++,p.nodes+=k.nodes.length,p.links+=k.links.length,d(),p.firstChunkMs==null&&(p.firstChunkMs=performance.now()-f),ef.push(...k.nodes,...k.links),Ns||(Ns=!0,requestAnimationFrame(qh)),Kh(p);else if(k.type==="end")p.truncated=k.stats.truncated,p.server=k.stats;else if(k.type==="error")throw new Error(k.error)}}return qh(),p.ms=performance.now()-f,p.newNodes=c.order-x,l.core.last=p,Kh(p),s||O.toast(`Expanded ${e.length===1?e[0]:e.length+" nodes"} by ${n} hop${n>1?"s":""}${t?` over ${t.join(", ")}`:""}: ${p.newNodes} new nodes in ${p.chunks} chunks${p.truncated?` (capped at ${i}; raise "Expand limit")`:""}`),p}catch(y){return O.toast("Expand failed: "+y.message),null}finally{--l.core.streaming===0&&delete document.body.dataset.streaming,Ua(),xn()?.progress("expand",!1)}}function Kh(e){O.setStatus("expand",`${e.nodes} nodes / ${e.links} links, ${e.chunks} chunks${e.firstChunkMs!=null?`, first ${Math.round(e.firstChunkMs)} ms`:""}${e.ms?`, ${Math.round(e.ms)} ms`:""}${e.truncated?" (cap)":""}`)}function Ua(){let{S:e,graph:n}=O,t=Y("#scope-badge");if(!t)return;let a=e.core.config?.counts?.nodes;t.hidden=e.core.scope!=="focus",t.textContent=e.core.scope==="focus"?`focus: ${n.order.toLocaleString()} of ${a!=null?a.toLocaleString():"?"} nodes loaded`:""}function wr(e,n=null){let{S:t,graph:a}=O,i=O.renderer();t.undo.push({kind:"collapse",collapsed:new Map([...t.collapsed].map(([r,o])=>[r,new Set(o)]))});for(let r of e){if(!a.hasNode(r))continue;let o=new Set;a.forEachEdge(r,(s,l,c,u)=>{if(n&&l.item.type!==n)return;let d=c===r?u:c;d!==r&&!t.pinned.has(d)&&!t.selected.has(d)&&!e.includes(d)&&!i.getNodeState(d).isHidden&&o.add(d)});for(let s=!0;s;){s=!1;for(let l of[...o]){let c=!1;a.forEachEdge(l,(u,d,f,g)=>{if(c)return;let p=f===l?g:f;if(p===r){n&&d.item.type!==n&&(c=!0);return}p===l||o.has(p)||i.getNodeState(p).isHidden||(c=!0)}),c&&(o.delete(l),s=!0)}}t.collapsed.set(n?`${r}|${n}`:r,o)}O.applyVisibility()}async function Sn(e,n,{maxHops:t=Number(Y("#paths-hops")?.value)||4,mode:a=Y("#paths-mode")?.value||"all",directed:i=!!Y("#path-directed")?.checked,maxPaths:r=50}={}){let{S:o}=O;if(!e||!n){let l=[...o.selected];if(l.length!==2)return O.toast("Select exactly two nodes (shift-click or lasso) to find paths"),null;[e,n]=l}let s=await O.api(`/api/explore/session/${o.sessionId}/paths`,{fromId:e,toId:n,maxHops:t,mode:a,directed:i,maxPaths:r});return o.core.paths=s.found?{...s,from:e,to:n,idx:-1}:null,s.found?(O.addItems(s.items),Bs(-1),O.toast(`${s.paths.length} path${s.paths.length>1?"s":""} (shortest ${s.shortest.hops} hop${s.shortest.hops>1?"s":""})${s.truncated?`, capped at ${r}`:""}`),Y("#paths-isolate")?.checked&&$a(!0),s):(o.pathIds=null,tf(),O.applyHighlight(),O.toast(s.message||"No path"),s)}function Bs(e){let{S:n}=O,t=n.core.paths;if(!t)return;t.idx=e;let a=e<0?t.paths:[t.paths[e]],i=[...new Set(a.flatMap(o=>o.nodeIds))],r=[...new Set(a.flatMap(o=>o.linkIds))];n.pathIds={nodeIds:i,linkIds:r},n.selected.clear(),n.core.isolate&&$a(!0),O.applyHighlight(),tf()}function $a(e){let{S:n}=O,t=n.core.paths;if(e&&t){let a=t.idx<0?t.paths:[t.paths[t.idx]];n.core.isolate=new Set(a.flatMap(i=>i.nodeIds)),n.core.isolateLinks=new Set(a.flatMap(i=>i.linkIds))}else n.core.isolate=null,n.core.isolateLinks=null;Y("#paths-isolate")&&(Y("#paths-isolate").checked=!!n.core.isolate),O.applyVisibility()}function tf(){let e=Y("#paths-list");if(!e)return;let n=O.S.core.paths;if(!n){e.innerHTML="";return}let t=a=>ye(O.graph.hasNode(a)?O.label(a):a);e.innerHTML=`<div class="path-item ${n.idx<0?"on":""}" data-i="-1">All ${n.paths.length} path${n.paths.length>1?"s":""}${n.truncated?" (capped)":""}</div>`+n.paths.slice(0,50).map((a,i)=>`<div class="path-item ${n.idx===i?"on":""}" data-i="${i}"><b>${a.hops}</b> ${a.nodeIds.map(t).join(" \u2192 ")}</div>`).join("")}var I0={pagerank:[["alpha",.85],["directed",!0]],betweenness:[["samples",256],["exactMax",2e3]],louvain:[["resolution",1],["seed",1]],leiden:[["resolution",1],["seed",1]],shortest_path:[["source",""],["target",""]],jaccard:[["node",""],["k",20]]};function Xh(){let e=Y("#algo").value,n=I0[e]||[];if(Y("#algo-params").innerHTML=n.map(([t,a])=>typeof a=="boolean"?`<label class="small"><input type="checkbox" data-p="${t}" ${a?"checked":""}> ${t}</label>`:`<label class="small">${t} <input data-p="${t}" value="${ye(a)}" size="8"></label>`).join(""),["shortest_path","jaccard"].includes(e)){let t=[...O.S.selected],a=Y('#algo-params [data-p="source"], #algo-params [data-p="node"]');a&&t[0]&&(a.value=t[0]);let i=Y('#algo-params [data-p="target"]');i&&t[1]&&(i.value=t[1])}}function M0(){let e={};for(let n of document.querySelectorAll("#algo-params [data-p]")){let t=n.dataset.p;n.type==="checkbox"?e[t]=n.checked:n.value!==""&&(e[t]=/^-?\d+(\.\d+)?$/.test(n.value)?Number(n.value):n.value)}return e}function Fs(e){let{S:n,graph:t}=O,a=O.renderer();return e==="filter"?{kind:"filter",hiddenTypes:[...n.hiddenTypes],hiddenLinkTypes:[...n.hiddenEdgeTypes],where:n.where}:e==="visible"?{kind:"ids",ids:t.filterNodes(i=>!a.getNodeState(i).isHidden),hiddenLinkTypes:[...n.hiddenEdgeTypes]}:e==="selection"?{kind:"ids",ids:[...n.selected],hiddenLinkTypes:[...n.hiddenEdgeTypes]}:{kind:"all"}}async function kt(e=Y("#algo").value,{params:n=M0(),scopeKind:t=Y("#algo-scope").value,channels:a=null,ask:i=!1}={}){let{S:r}=O;if(i&&xn()&&!await xn().confirmCost({op:"algo",algo:e,params:n,scope:Fs(t)},e))return null;r.core.pending++,document.body.dataset.algoBusy="1";try{let o=Fs(t),s=performance.now(),l=await O.api("/api/explore/algo/run",{algo:e,params:n,scope:o});l.clientMs=performance.now()-s,l.scopeKind=t,l.request={algo:e,params:n,scopeKind:t},r.core.result=l,r.core.runs++,N0(l);for(let c of a||[])Ws(c,l);return l}catch(o){return O.toast(`${e} failed: ${o.message}`),null}finally{--r.core.pending===0&&delete document.body.dataset.algoBusy}}function N0(e){let n=Y("#algo-result");if(!n)return;let t=`<p class="small"><b>${ye(e.algo)}</b> on ${e.scope.nodes.toLocaleString()} nodes / ${e.scope.links.toLocaleString()} links (${ye(e.scopeKind)}) \xB7 ${Math.round(e.stats.ms)} ms server${e.approximate?` \xB7 sampled ${e.samples}`:""}${e.cached?" \xB7 cached":""}</p>`,a=e.modularity!=null?`<p class="small">${e.count} communities \xB7 modularity ${e.modularity.toFixed(4)}</p>`:e.count!=null?`<p class="small">${e.count} components, largest ${e.sizes?.[0]}</p>`:e.path?`<p class="small">distance ${e.distance} via ${e.path.length} nodes</p>`:"",i=(e.top||[]).slice(0,8).map(r=>`<div class="top-item" data-id="${ye(r.id)}"><span>${ye(O.graph.hasNode(r.id)?O.label(r.id):r.id)}</span><span class="muted">${Jt(r.value)}</span></div>`).join("");n.innerHTML=t+a+i}function Ws(e,n=O.S.core.result){let{S:t}=O;if(!n)return O.toast("Run an algorithm first");if(n.level==="link"&&e!=="edge")return O.toast("This result is per link: map it to edge width");let a=new Map(Object.entries(n.values)),i=1/0,r=-1/0;for(let s of a.values())s<i&&(i=s),s>r&&(r=s);let o={algo:n.algo,runId:n.runId,kind:n.kind,level:n.level,values:a,min:i,max:r,request:n.request,count:n.count};if(n.kind==="categorical"){let s=new Map;for(let l of a.values())s.set(l,(s.get(l)||0)+1);o.sizes=s,o.maxSize=Math.max(1,...s.values())}t.enc[e]=o,t.core.sig[e]=nf(n.request.scopeKind),e==="edge"?O.graph.forEachEdge(O.restyleEdge):O.graph.forEachNode(O.restyleNode),O.renderer()?.refresh(),Ha(),document.body.dataset.enc=Object.entries(t.enc).filter(([,s])=>s).map(([s,l])=>`${s}:${l.algo}`).join(",")}function Us(){let{S:e}=O;e.enc={size:null,color:null,edge:null},O.restyleAll(),Ha(),delete document.body.dataset.enc}var zs=(e,n)=>e.max>e.min?(n-e.min)/(e.max-e.min):.5;function $s(e){let{S:n,graph:t}=O;if(!n.enc||!n.enc.size&&!n.enc.color)return;let a=t.getNodeAttributes(e),i={};if(n.enc.size){let r=n.enc.size,o=r.values.get(e);i.size=o==null?3:r.kind==="categorical"?4+14*Math.sqrt((r.sizes.get(o)||1)/r.maxSize):4+16*Math.sqrt(zs(r,o)),i.encSize=o??null}if(n.enc.color){let r=n.enc.color,o=r.values.get(e),s=o==null?Jh:r.kind==="categorical"?o<Yn.length?Yn[o]:Zh:Gs(zs(r,o));i.color=s,i.encColor=s,a.symbol,i.borderColor=s}t.mergeNodeAttributes(e,i)}function Hs(e){let{S:n,graph:t}=O,a=n.enc?.edge;if(!a)return;let i;if(a.level==="link")i=a.values.get(e);else{let[r,o]=t.extremities(e),s=a.values.get(r),l=a.values.get(o);i=s==null||l==null?null:(s+l)/2}t.mergeEdgeAttributes(e,{size:i==null?.4:.6+6*(a.kind==="categorical"?1:zs(a,i)),encWeight:i??null})}function Ha(){let{S:e}=O,n=Y("#enc-legend");if(!n)return;let t=[];if(e.enc.color){let a=e.enc.color;if(a.kind==="categorical"){let i=[...a.sizes].sort((s,l)=>s[0]-l[0]),r=i.slice(0,Yn.length),o=i.slice(Yn.length).reduce((s,l)=>s+l[1],0);t.push(`<div class="enc-h">Colour = ${ye(a.algo)} (${i.length} groups)</div>`+r.map(([s,l])=>`<div class="enc-row" data-cat="${s}"><span class="sw" style="background:${Yn[s]}"></span>#${s}<span class="muted">${l.toLocaleString()}</span></div>`).join("")+(o?`<div class="enc-row"><span class="sw" style="background:${Zh}"></span>other<span class="muted">${o.toLocaleString()}</span></div>`:""))}else t.push(`<div class="enc-h">Colour = ${ye(a.algo)}</div><div class="ramp" style="background:linear-gradient(90deg,${[0,.25,.5,.75,1].map(Gs).join(",")})"></div><div class="enc-row small"><span>${Jt(a.min)}</span><span>${Jt(a.max)}</span></div>`);t.push(`<div class="enc-row small"><span class="sw" style="background:${Jh}"></span>not in scope</div>`)}if(e.enc.size){let a=e.enc.size;t.push(`<div class="enc-h">Size = ${ye(a.algo)}</div><div class="enc-row small"><span>\u25CF ${Jt(a.kind==="categorical"?1:a.min)}</span><span style="font-size:18px">\u25CF</span><span>${Jt(a.kind==="categorical"?a.maxSize:a.max)}${a.kind==="categorical"?" members":""}</span></div>`)}if(e.enc.edge){let a=e.enc.edge;t.push(`<div class="enc-h">Edge width = ${ye(a.algo)}${a.level==="node"?" (mean of ends)":""}</div><div class="enc-row small"><span>${Jt(a.min)}</span><span>${Jt(a.max)}</span></div>`)}n.innerHTML=t.join(""),n.hidden=!t.length}function nf(e){let{S:n,graph:t}=O;if(e==="filter")return JSON.stringify([[...n.hiddenTypes].sort(),[...n.hiddenEdgeTypes].sort(),n.where]);if(e==="visible"){let a=O.renderer(),i=0,r=0;return t.forEachNode(o=>{if(!a.getNodeState(o).isHidden){r++;for(let s=0;s<o.length;s++)i=i*31+o.charCodeAt(s)|0}}),`${r}:${i}:${[...n.hiddenEdgeTypes].sort()}`}return"static"}function js(){let{S:e}=O;if(!e.core?.auto||!e.enc)return;let n=Object.entries(e.enc).filter(([t,a])=>a&&["filter","visible"].includes(a.request.scopeKind)&&nf(a.request.scopeKind)!==e.core.sig[t]);n.length&&(clearTimeout(e.core.timer),e.core.timer=setTimeout(async()=>{let t=new Map;for(let[a,i]of n){let r=JSON.stringify(i.request);t.has(r)||t.set(r,{req:i.request,chs:[]}),t.get(r).chs.push(a)}for(let{req:a,chs:i}of t.values())await kt(a.algo,{params:a.params,scopeKind:a.scopeKind,channels:i});O.toast("Re-ran analysis for the new filter")},250))}function Vs(e){let{S:n}=O,t=[];for(let[a,i]of Object.entries(n.enc||{}))if(i&&i.level==="node"){let r=i.values.get(e);t.push(`<tr><th>${ye(i.algo)} (${a})</th><td>${r==null?'<span class="muted">not in scope</span>':Jt(r)}</td></tr>`)}return t.length?`<table class="enc-values">${t.join("")}</table>`:""}function af(e,n,t){if(O?.S.core.config?.uiWrong){let i=t.map(r=>r[0]);return e>=Math.min(...i)&&e<=Math.max(...i)}let a=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,s]=t[i],[l,c]=t[r];s>n!=c>n&&e<(l-o)*(n-s)/(c-s)+o&&(a=!a)}return a}function rf(e){let{graph:n}=O,t=O.renderer(),a=[];return n.forEachNode(i=>{if(t.getNodeState(i).isHidden)return;let r=t.getNodeDisplayData(i);if(!r)return;let o=t.framedGraphToViewport({x:r.x,y:r.y});af(o.x,o.y,e)&&a.push(i)}),a}function Zn(e,n="replace"){let{S:t}=O;n==="replace"?t.selected=new Set(e):n==="add"?e.forEach(a=>t.selected.add(a)):e.forEach(a=>t.selected.delete(a)),t.pathIds=null,O.applyHighlight(),Jn()}function Qt(e){let{S:n}=O;n.core.tool=n.core.tool===e?null:e;let t=Y("#lasso-layer");t.hidden=!n.core.tool,document.body.dataset.tool=n.core.tool||"";for(let a of document.querySelectorAll("[data-tool]"))a.classList.toggle("on",a.dataset.tool===n.core.tool);if(n.core.tool){let a=Y("#canvas").getBoundingClientRect();t.width=a.width,t.height=a.height}}function F0(){let e=Y("#lasso-layer"),n=e.getContext("2d"),t=null,a="replace";e.addEventListener("pointerdown",i=>{i.preventDefault(),e.setPointerCapture(i.pointerId);let r=e.getBoundingClientRect();t=[[i.clientX-r.left,i.clientY-r.top]],a=i.altKey?"remove":i.shiftKey?"add":"replace"}),e.addEventListener("pointermove",i=>{if(!t)return;let r=e.getBoundingClientRect(),o=[i.clientX-r.left,i.clientY-r.top];O.S.core.tool==="box"?t=[t[0],o]:t.push(o),n.clearRect(0,0,e.width,e.height),n.strokeStyle=O.S.style.colors.select||"#4c9aff",n.fillStyle="rgba(76,154,255,0.12)",n.lineWidth=1.5,n.setLineDash([5,4]),n.beginPath(),(O.S.core.tool==="box"?Yh(t[0],t[1]):t).forEach(([l,c],u)=>u?n.lineTo(l,c):n.moveTo(l,c)),n.closePath(),n.fill(),n.stroke()}),e.addEventListener("pointerup",()=>{if(!t)return;let i=O.S.core.tool==="box"?Yh(t[0],t.at(-1)):t;if(t=null,n.clearRect(0,0,e.width,e.height),i.length>=3){let r=rf(i);Zn(r,a),O.toast(`${a==="remove"?"Removed":"Selected"} ${r.length} node${r.length===1?"":"s"}`)}Qt(null)})}var Yh=(e,n)=>[[e[0],e[1]],[n[0],e[1]],[n[0],n[1]],[e[0],n[1]]],Ee={hide(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"hidden",hidden:new Set(n.manualHidden)}),e.forEach(t=>n.manualHidden.add(t)),n.selected.clear(),O.applyVisibility(),O.applyHighlight(),Jn(),O.toast(`Hid ${e.length} (Shift+H shows them again)`))},unhideAll(){let{S:e}=O,n=e.manualHidden.size;e.manualHidden.clear(),O.applyVisibility(),O.toast(`Showing ${n} hidden node${n===1?"":"s"} again`)},pin(e=[...O.S.selected],n=null){let{S:t}=O,a=n??!e.every(i=>t.pinned.has(i));e.forEach(i=>O.pin(i,a)),O.toast(`${a?"Pinned":"Unpinned"} ${e.length}`)},isolate(e=[...O.S.selected]){let{S:n}=O;e.length&&(n.undo.push({kind:"neighborhood",neighborhood:n.neighborhood}),n.neighborhood={ids:e,depth:0},O.applyVisibility(),O.toast(`Filter: only the ${e.length} selected node${e.length===1?"":"s"} (X clears)`))},clearFilter(){let{S:e}=O;e.neighborhood=null,$a(!1),O.applyVisibility()},selectNeighbors(){let{S:e,graph:n}=O,t=O.renderer(),a=new Set;for(let i of e.selected)n.hasNode(i)&&n.forEachNeighbor(i,r=>{t.getNodeState(r).isHidden||a.add(r)});Zn([...a],"add")},async analyze(e=[...O.S.selected]){if(e.length)return Y("#algo-scope").value="selection",kt(Y("#algo").value,{scopeKind:"selection",channels:[Y("#algo").selectedOptions[0]?.dataset.kind==="categorical"?"color":"size"]})},async saveAsView(e=null,n=[...O.S.selected]){if(!n.length||(e=e||prompt("Name for a view of the selection",`Selection of ${n.length}`),!e))return null;let t=O.captureState();t.selection=n,t.filters={...t.filters,neighborhood:{ids:n,depth:0}},t.camera=null,t.fit="selection";let a=await O.api("/api/explore/views",{name:e,description:`Saved from a selection of ${n.length} nodes`,state:t});return await O.refreshViews?.(),O.toast(`Saved view "${a.view.name}"`),a.view},async query(e=[...O.S.selected]){if(!e.length)return;let n=Number(Y("#q-hops").value)||1,t=Y("#q-dir").value,a=[...Y("#q-types").selectedOptions].map(i=>i.value);return Ze(e,{hops:n,direction:t,linkTypes:a.length?a:null})}};function Jn(){let{S:e}=O,n=Y("#bulkbar");if(!n)return;let t=[...e.selected].filter(o=>O.graph.hasNode(o)).length;n.hidden=t===0,Y("#bulk-count").textContent=`${t} selected`,Y("#bulk-paths").hidden=t!==2;let a=new Set;O.graph.forEachEdge((o,s)=>a.add(s.item.type));let i=[...Y("#q-types").selectedOptions].map(o=>o.value),r=[...a].sort().join("");Y("#q-types").dataset.types!==r&&(Y("#q-types").dataset.types=r,Y("#q-types").innerHTML=[...a].sort().map(o=>`<option ${i.includes(o)?"selected":""}>${ye(o)}</option>`).join(""))}function z0(){document.addEventListener("pointerdown",e=>{O.S.core.menu&&!e.target.closest("#ctx-menu")&&Ar()},!0),Y("#canvas").addEventListener("contextmenu",e=>e.preventDefault()),Y("#ctx-menu").addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n||n.classList.contains("dis"))return;let t=O.S.core.menu?.acts[n.dataset.act];Ar(),t?.()})}function Ar(){let e=Y("#ctx-menu");e.hidden=!0,O.S.core.menu=null}function Cr(e,n,t,a){let i=Y("#ctx-menu"),r={},o=0,s=a.map(d=>{if(d==="-")return"<hr>";if(d.head)return`<div class="mh">${ye(d.head)}</div>`;let f=`a${o++}`;return r[f]=d.run,`<div class="mi ${d.disabled?"dis":""}" data-act="${f}" data-key="${ye(d.key||"")}">${ye(d.label)}${d.hint?`<span class="muted">${ye(d.hint)}</span>`:""}</div>`}).join("");i.innerHTML=`<div class="mt">${ye(t)}</div>${s}`,i.hidden=!1;let l=Y("main").getBoundingClientRect(),c=i.offsetWidth,u=i.offsetHeight;return i.style.left=`${Math.min(e,l.width-c-4)}px`,i.style.top=`${Math.min(n,l.height-u-4)}px`,O.S.core.menu={acts:r,items:a},i}async function qs(e,n,t){let{S:a}=O;a.selected.has(e)||(a.selected=new Set([e]),a.pathIds=null,O.applyHighlight(),Jn());let i=[...a.selected],r=i.length>1,o=[{label:r?`Expand ${i.length} selected`:"Expand neighbours",key:"expand",hint:"E",run:()=>Ze(i,{hops:1})},{label:"Expand 2 hops",key:"expand2",hint:"\u21E7E",run:()=>Ze(i,{hops:2})},{head:"Expand by relationship"},{label:"loading\u2026",key:"loading",disabled:!0},{label:"Collapse neighbours",key:"collapse",hint:"C",run:()=>wr(i)},"-",{label:"Select neighbours",key:"neighbours",hint:"N",run:()=>Ee.selectNeighbors()},{label:a.pinned.has(e)?"Unpin":"Pin",key:"pin",hint:"P",run:()=>Ee.pin(i)},{label:"Hide",key:"hide",hint:"H",run:()=>Ee.hide(i)},{label:"Isolate (set as filter)",key:"isolate",hint:"I",run:()=>Ee.isolate(i)},...i.length===2?[{label:"Find paths between",key:"paths",hint:"G",run:()=>Sn(i[0],i[1])}]:[],"-",{label:"Hop distance from here",key:"distance",run:()=>kt("shortest_path",{params:{source:e},scopeKind:Y("#algo-scope").value==="selection"?"all":Y("#algo-scope").value,channels:["color"]})},{label:"Similar nodes (Jaccard)",key:"similar",run:async()=>{let l=await kt("jaccard",{params:{node:e,k:20},scopeKind:"all",channels:["color"]});if(l){let c=Object.keys(l.values);await Ze([e,...c].slice(0,21),{hops:0,quiet:!0}),Zn(c,"replace")}}},{label:"Save selection as view\u2026",key:"saveview",run:()=>Ee.saveAsView()}],s=Cr(n,t,r?`${i.length} nodes`:O.label(e),o);try{let l=await O.api(`/api/explore/session/${a.sessionId}/summary?id=${encodeURIComponent(e)}`);if(a.core.menu?.items!==o)return;let c=o.findIndex(d=>d.key==="loading"),u=l.linkTypes.flatMap(d=>[{label:`Expand ${d.type}`,key:`expand:${d.type}`,hint:`${d.total}${d.out&&d.in?` (${d.out}\u2192 ${d.in}\u2190)`:d.out?"\u2192":"\u2190"}`,run:()=>Ze(i,{hops:1,linkTypes:[d.type]})},{label:`Collapse ${d.type}`,key:`collapse:${d.type}`,run:()=>wr(i,d.type)}]);o.splice(c,1,...u.length?u:[{label:"no links",key:"none",disabled:!0}]),Cr(parseFloat(s.style.left),parseFloat(s.style.top),r?`${i.length} nodes`:O.label(e),o)}catch{}}function Ks(e,n,t){let{graph:a,S:i}=O,r=a.getEdgeAttributes(e),[o,s]=a.extremities(e);Cr(n,t,`${r.item.type} link`,[{label:"Select both ends",key:"ends",run:()=>Zn([o,s],"replace")},{label:"Isolate both ends",key:"isolate",run:()=>Ee.isolate([o,s])},{label:`Hide all ${r.item.type} links`,key:"hidetype",run:()=>{i.hiddenEdgeTypes.add(r.item.type),O.applyVisibility()}},{label:`Expand ends over ${r.item.type}`,key:"expandtype",run:()=>Ze([o,s],{hops:1,linkTypes:[r.item.type]})},{label:"Show properties",key:"props",run:()=>{Y("#details").innerHTML=`<h3>${ye(r.item.type)}</h3><p class="muted">${ye(e)}<br>${ye(o)} \u2192 ${ye(s)}</p><table>${Object.entries(r.item.properties||{}).map(([l,c])=>`<tr><th>${ye(l)}</th><td>${ye(typeof c=="object"?JSON.stringify(c):c)}</td></tr>`).join("")}</table>`}}])}function Xs(e,n){let{S:t}=O;Cr(e,n,"Canvas",[{label:"Fit everything",key:"fit",hint:"F",run:()=>O.fitCamera(O.graph.filterNodes(a=>!O.renderer().getNodeState(a).isHidden))},{label:"Select all visible",key:"selectall",hint:"Ctrl+A",run:()=>O.selectAllVisible()},{label:"Lasso select",key:"lasso",hint:"L",run:()=>Qt("lasso")},{label:"Box select",key:"box",hint:"B",run:()=>Qt("box")},"-",{label:`Show hidden (${t.manualHidden.size})`,key:"unhide",disabled:!t.manualHidden.size,run:()=>Ee.unhideAll()},{label:"Clear isolate / path filter",key:"clearfilter",disabled:!t.neighborhood&&!t.core.isolate,run:()=>Ee.clearFilter()},{label:"Clear analysis colours / sizes",key:"clearenc",disabled:!t.enc.size&&!t.enc.color&&!t.enc.edge,run:()=>Us()},{label:"Relayout",key:"relayout",run:()=>O.runLayout({full:!0})},{label:"Keyboard shortcuts",key:"help",hint:"?",run:()=>Y("#help-dialog").showModal()}])}function G0(){let e=O.S.core.config?.algorithms;Y("#algo").innerHTML=Object.entries(e||{}).map(([t,a])=>`<option value="${t}" data-kind="${a.kind}" data-level="${a.level}">${ye(a.title.split(" (")[0])}</option>`).join("")||Y("#algo").innerHTML,Y("#algo").onchange=Xh,Xh(),Y("#algo-run").onclick=()=>kt(void 0,{ask:!0});for(let t of["size","color","edge"])Y(`#algo-map-${t}`).onclick=async()=>{(!O.S.core.result||O.S.core.result.algo!==Y("#algo").value||O.S.core.result.scopeKind!==Y("#algo-scope").value)&&await kt(),Ws(t)};Y("#algo-clear").onclick=Us,Y("#algo-auto").onchange=t=>{O.S.core.auto=t.target.checked},Y("#algo-result").onclick=t=>{let a=t.target.closest("[data-id]");a&&O.graph.hasNode(a.dataset.id)&&(O.select(a.dataset.id),O.focusNode(a.dataset.id))},Y("#enc-legend").onclick=t=>{let a=t.target.closest("[data-cat]");if(!a||!O.S.enc.color)return;let i=Number(a.dataset.cat);Zn([...O.S.enc.color.values].filter(([r,o])=>o===i&&O.graph.hasNode(r)).map(([r])=>r),t.shiftKey?"add":"replace")},Y("#paths-find").onclick=()=>Sn(),Y("#paths-isolate").onchange=t=>$a(t.target.checked),Y("#paths-list").onclick=t=>{let a=t.target.closest("[data-i]");a&&Bs(Number(a.dataset.i))};for(let t of document.querySelectorAll("[data-tool]"))t.onclick=()=>Qt(t.dataset.tool);let n={"bulk-expand":()=>Ze([...O.S.selected],{hops:1}),"bulk-expand2":()=>Ze([...O.S.selected],{hops:2}),"bulk-hide":()=>Ee.hide(),"bulk-pin":()=>Ee.pin(),"bulk-isolate":()=>Ee.isolate(),"bulk-paths":()=>Sn(),"bulk-analyze":()=>Ee.analyze(),"bulk-view":()=>Ee.saveAsView(),"bulk-query":()=>Ee.query(),"bulk-clear":()=>O.clearSelection(),"bulk-neighbours":()=>Ee.selectNeighbors()};for(let[t,a]of Object.entries(n))Y("#"+t).onclick=a;Y("#help-list").innerHTML=Qh.map(([t,a])=>`<tr><th><kbd>${ye(t)}</kbd></th><td>${ye(a)}</td></tr>`).join("")}function O0(){document.addEventListener("keydown",e=>{let{S:n}=O;if(n.presenting||e.target.matches("input, textarea, select")||e.ctrlKey||e.metaKey)return;let t=[...n.selected].filter(r=>O.graph.hasNode(r)),a=e.key,i=!0;a==="Escape"?n.core.menu?(Ar(),e.stopImmediatePropagation()):n.core.tool?(Qt(null),e.stopImmediatePropagation()):i=!1:a==="e"||a==="E"?t.length&&Ze(t,{hops:e.shiftKey?2:1}):a==="c"?t.length&&wr(t):a==="h"||a==="Delete"||a==="Backspace"?Ee.hide(t):a==="H"?Ee.unhideAll():a==="i"?Ee.isolate(t):a==="x"?Ee.clearFilter():a==="p"?t.length&&Ee.pin(t):a==="n"?Ee.selectNeighbors():a==="f"?O.fitCamera(t.length?t:O.graph.filterNodes(r=>!O.renderer().getNodeState(r).isHidden)):a==="l"?Qt("lasso"):a==="b"?Qt("box"):a==="g"?Sn():a==="a"?kt(void 0,{ask:!0}):a==="?"?Y("#help-dialog").open?Y("#help-dialog").close():Y("#help-dialog").showModal():i=!1,i&&e.preventDefault()},!0)}var B0=$e(fs(),1);var nT=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong";function of(e){let n=[...e].sort((r,o)=>r[0]-o[0]||r[1]-o[1]);if(n.length<3)return n;let t=(r,o,s)=>(o[0]-r[0])*(s[1]-r[1])-(o[1]-r[1])*(s[0]-r[0]),a=[];for(let r of n){for(;a.length>=2&&t(a[a.length-2],a[a.length-1],r)<=0;)a.pop();a.push(r)}let i=[];for(let r=n.length-1;r>=0;r--){let o=n[r];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return i.pop(),a.pop(),a.concat(i)}var iT=typeof process<"u"&&process.env?.SCALE_IMPL==="wrong",sf={degree:600,pagerank:115,louvain:650,leiden:260,components:4100,betweenness:34,shortest_path:1500,jaccard:215,neighborhood:2500,overview:4e3,layout_force:25,layout_simple:400,bundle:22},W0=e=>e<300?"low":e<2e3?"medium":"high";function lf(e,n,t){let a=n<500?400:n<3e3?200:n<2e4?120:60,i=e==="force"||e==="community"||e==="structural",r=i?a*(n*Math.log2(n+2)+t):n*Math.log2(n+2)+t,o=r*(i?sf.layout_force*20*(e==="community"?.4:1):sf.layout_simple)/1e6;return{kind:e,nodes:n,links:t,ops:Math.round(r),estMs:o,level:W0(o)}}var X=null,ge=e=>document.querySelector(e),ja=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Dr=["#4f8cff","#f5a524","#30a46c","#e5484d","#8e4ec6","#12a594","#d6409f","#ffb224","#0091ff","#e54d2e","#46a758","#ab4aba"],we=e=>Number(e).toLocaleString();function hf(e){X=e;let{S:n}=X,t=new URLSearchParams(location.search),a=X.config||{};n.scale={mode:t.get("clusters")||localStorage.getItem("explore.clusters")||"auto",by:t.get("clusterBy")||localStorage.getItem("explore.clusterBy")||"louvain",zoomT:Number(t.get("clusterZoom")||.6),autoAbove:Number(t.get("clusterAbove")||1500),maxClusters:300,ov:null,membership:new Map,members:new Map,expanded:new Set,collapsed:new Set,hidden:new Set,zoomedOut:!0,active:!1,geom:new Map,geomDirty:!0,drawn:[],metaOn:!0,bundle:{on:t.get("bundle")==="1",paths:null,stats:null,runId:0,running:!1,dirty:!0,eligible:[],key:""},totals:null,uiWrong:!!a.scaleUiWrong,progress:new Map,skipConfirm:!1,loading:!1,version:0};let i=ge("main"),r=document.createElement("canvas");r.id="scale-layer",i.insertBefore(r,ge("#lasso-layer")),n.scale.canvas=r;let o=document.createElement("div");o.id="load-progress",o.hidden=!0,o.innerHTML='<div class="bar"><i></i></div><span></span>',i.appendChild(o);let s=document.createElement("div");return s.id="scale-tip",s.hidden=!0,i.appendChild(s),U0(),gf(),new ResizeObserver(()=>zt()).observe(i),Lr}var Lr={refresh:rt,loadOverview:qa,toggleCluster:vf,setMode:ff,setBundle:Mr,bundleNow:Qs,progress:ot,confirmCost:K0,onVisibilityChanged:el,onLayoutDone:Nr,onStageClick:Zs,nodeHiddenByCluster:H0,geometry:()=>X.S.scale.geom,markDirty:Pr,updateBadge:Qn,draw:zt,rendererChanged:()=>gf()};function U0(){let{S:e}=X,n=ge("#cl-mode"),t=ge("#cl-by"),a=ge("#cl-zoom"),i=ge("#cl-meta"),r=ge("#bundle-on");n&&(n.value=e.scale.mode,n.onchange=s=>ff(s.target.value)),t&&([...t.options].some(s=>s.value===e.scale.by)||t.add(new Option(e.scale.by,e.scale.by)),t.value=e.scale.by,t.onchange=s=>{e.scale.by=s.target.value,localStorage.setItem("explore.clusterBy",e.scale.by),e.scale.expanded.clear(),e.scale.collapsed.clear(),qa()}),a&&(a.value=e.scale.zoomT,a.oninput=s=>{e.scale.zoomT=Number(s.target.value),pf(!0)}),i&&(i.checked=e.scale.metaOn,i.onchange=s=>{e.scale.metaOn=s.target.checked,zt()}),r&&(r.checked=e.scale.bundle.on,r.onchange=s=>Mr(s.target.checked)),ge("#cl-expand-all")&&(ge("#cl-expand-all").onclick=()=>{for(let s of e.scale.ov?.clusters||[])e.scale.expanded.add(s.id),e.scale.collapsed.delete(s.id);rt()}),ge("#cl-collapse-all")&&(ge("#cl-collapse-all").onclick=()=>{e.scale.expanded.clear();for(let s of e.scale.ov?.clusters||[])e.scale.collapsed.add(s.id);rt()});let o=()=>{clearTimeout(e.scale.costT),e.scale.costT=setTimeout(cf,150)};for(let s of["#algo","#algo-scope"])ge(s)?.addEventListener("change",o);setTimeout(cf,300)}async function cf(){let e=ge("#algo-cost");if(!(!e||!X.S.core))try{let n=ge("#algo").value,t=X.core.scopePayload(ge("#algo-scope").value),a=await X.api("/api/explore/cost",{op:"algo",algo:n,scope:t});e.textContent=`\u2248 ${a.estMs<1e3?Math.max(1,Math.round(a.estMs))+" ms":(a.estMs/1e3).toFixed(1)+" s"} on ${we(a.nodes)} nodes / ${we(a.links)} links${a.approximate?" (sampled)":""}`,e.dataset.level=a.level,e.dataset.estMs=String(a.estMs)}catch{e.textContent=""}}function ff(e){let{S:n}=X;n.scale.mode=e,localStorage.setItem("explore.clusters",e),ge("#cl-mode")&&(ge("#cl-mode").value=e),e!=="off"&&!n.scale.ov?qa():rt()}async function qa(){let{S:e}=X;if(e.scale.mode==="off")return rt();let n=e.scale.by==="encoding"?e.enc?.color?.kind==="categorical"?"run:"+e.enc.color.runId:"louvain":e.scale.by;e.scale.loading=!0,ot("overview",null,"Building cluster overview\u2026"),document.body.dataset.overview="loading";try{let t=performance.now(),a=await X.api("/api/explore/clusters",{by:n,seed:e.layout.seed??1,maxClusters:e.scale.maxClusters,membership:!0});a.clientMs=performance.now()-t,a.reqBy=n,e.scale.ov=a,e.scale.membership=new Map(Object.entries(a.membership||{})),e.scale.members=new Map;for(let[i,r]of e.scale.membership)e.scale.members.has(r)||e.scale.members.set(r,[]),e.scale.members.get(r).push(i);e.scale.cIndex=new Map(a.clusters.map((i,r)=>[i.id,r])),e.scale.cById=new Map(a.clusters.map(i=>[i.id,i])),e.scale.version++,e.scale.geomDirty=!0,X.setStatus("overview",`${a.totals.clusters} clusters (${a.by}) of ${we(a.totals.nodes)} nodes in ${Math.round(a.timings.totalMs)} ms${a.cached?" (cached)":""}`),document.body.dataset.overview=String(a.totals.clusters)}catch(t){X.toast("Cluster overview failed: "+t.message),document.body.dataset.overview="error"}finally{e.scale.loading=!1,ot("overview",!1)}rt()}var $0=()=>{let{S:e}=X;return!e.scale.ov||e.scale.mode==="off"?!1:e.scale.mode==="on"?!0:e.map?.mode&&e.map.mode!=="graph"?!1:e.core?.scope==="focus"||X.graph.order>e.scale.autoAbove},Tn=e=>(X.S.scale.members.get(e)||[]).filter(n=>X.graph.hasNode(n));function Va(e){let n=X.S.scale;return n.active?n.collapsed.has(e)?!0:n.zoomedOut&&!n.expanded.has(e)?!(n.mode==="auto"&&X.S.core?.scope==="focus"&&Tn(e).length):!1:!1}function H0(e){return X.S.scale?.hidden.has(e)||!1}function rt(){let{S:e}=X;e.scale.active=$0(),document.body.dataset.clusters=e.scale.active?e.scale.zoomedOut?"overview":"detail":"off";let n=new Set;if(e.scale.active){for(let a of e.scale.ov.clusters)if(Va(a.id))for(let i of Tn(a.id))n.add(i)}let t=n.size!==e.scale.hidden.size||[...n].some(a=>!e.scale.hidden.has(a));e.scale.hidden=n,j0()&&X.renderer()?.refresh(),t?X.applyVisibility():(Qn(),zt()),e.scale.bundle.dirty=!0,Js()}function j0(){let{S:e}=X,n=X.renderer();if(!n)return!1;if(!(e.scale.active&&e.core?.scope==="focus"))return e.scale.bbox?(n.setCustomBBox(null),e.scale.bbox=null,!0):!1;let t=1/0,a=-1/0,i=1/0,r=-1/0;for(let s of e.scale.ov.clusters)t=Math.min(t,s.x-s.r),a=Math.max(a,s.x+s.r),i=Math.min(i,s.y-s.r),r=Math.max(r,s.y+s.r);X.graph.forEachNode((s,l)=>{Number.isFinite(l.x)&&(t=Math.min(t,l.x),a=Math.max(a,l.x),i=Math.min(i,l.y),r=Math.max(r,l.y))});let o=[t,a,i,r].map(s=>Math.round(s)).join(",");return e.scale.bbox===o?!1:(e.scale.bbox=o,n.setCustomBBox({x:[t,a],y:[i,r]}),!0)}function Pr(){let e=X.S.scale;e&&(e.geomDirty=!0,e.bundle.dirty=!0)}function Ir(){let{S:e,graph:n}=X;if(!e.scale.geomDirty)return e.scale.geom;e.scale.geomDirty=!1;let t=new Map;for(let a of e.scale.ov?.clusters||[]){let i=Tn(a.id);if(!i.length){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let r=0,o=0,s=0,l=[],c=Math.max(1,Math.floor(i.length/4e3));for(let g=0;g<i.length;g+=1){let p=n.getNodeAttributes(i[g]);Number.isFinite(p.x)&&(r+=p.x,o+=p.y,s++,g%c===0&&l.push([p.x,p.y]))}if(!s){t.set(a.id,{x:a.x,y:a.y,r:a.r,hull:null,loaded:0});continue}let u=r/s,d=o/s,f=0;for(let[g,p]of l)f+=(g-u)**2+(p-d)**2;t.set(a.id,{x:u,y:d,r:Math.max(Math.sqrt(f/l.length)*1.2,1e-9),hull:l.length>=3?of(l):l,loaded:i.length})}return e.scale.geom=t,t}var uf=null;function gf(){let e=X.renderer();if(!e||e===uf)return;uf=e,e.on("afterRender",zt),e.getCamera().on("updated",()=>pf());let n=ge("#canvas");n.addEventListener("mousemove",t=>{let a=X.S.scale;if(!a?.active){ge("#scale-tip").hidden=!0;return}let i=n.getBoundingClientRect(),r=mf(t.clientX-i.left,t.clientY-i.top),o=ge("#scale-tip");if(!r){o.hidden=!0,n.style.cursor="";return}let s=a.cById.get(r.id);n.style.cursor="pointer",o.hidden=!1,o.style.left=`${t.clientX-i.left+14}px`,o.style.top=`${t.clientY-i.top+10}px`;let l=Object.entries(s.types).sort((c,u)=>u[1]-c[1]).slice(0,3).map(([c,u])=>`${ja(c)} ${we(u)}`).join(" \xB7 ");o.innerHTML=`<b>${ja(s.label)}</b><br>${we(s.count)} nodes \xB7 ${l}<br>${s.top.map(c=>ja(c.label)).join(", ")}<br><span class="muted">${r.kind==="bubble"?"click to expand":"click to collapse"}</span>`}),n.addEventListener("mouseleave",()=>{ge("#scale-tip").hidden=!0})}function pf(e=!1){let{S:n}=X;if(!n.scale)return;let t=X.renderer().getCamera().ratio,a=t>n.scale.zoomT;(a!==n.scale.zoomedOut||e)&&(n.scale.zoomedOut=a,n.scale.ov&&rt())}function Zs(e){let{S:n}=X;if(!n.scale?.active)return!1;let t=mf(e.x,e.y);return t?(vf(t.id),!0):!1}function mf(e,n){let t=X.S.scale.drawn;for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="bubble"&&Math.hypot(e-i.x,n-i.y)<=i.r+3)return i}for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.kind==="hull"&&i.label&&e>=i.label[0]&&e<=i.label[2]&&n>=i.label[1]&&n<=i.label[3])return i}return null}async function vf(e){let{S:n,graph:t}=X;if(Va(e)){if(n.scale.uiWrong)return rt();let a=n.scale.cById.get(e),i=Ir().get(e);n.scale.expanded.add(e),n.scale.collapsed.delete(e),(!Tn(e).length||n.core?.scope==="focus"&&Tn(e).length<Math.min(a.count,2e3))&&await V0(a);let r=Tn(e),o=new Map;for(let s of r){let l=t.getNodeAttributes(s);Number.isFinite(l.x)&&(o.set(s,{x:l.x,y:l.y}),t.mergeNodeAttributes(s,{x:i.x,y:i.y}))}rt(),X.animateTo(o,450),Pr(),document.body.dataset.lastToggle=`expand:${e}`}else n.scale.collapsed.add(e),n.scale.expanded.delete(e),rt(),document.body.dataset.lastToggle=`collapse:${e}`}async function V0(e){let{S:n,graph:t}=X;ot("members",null,`Loading ${e.label}\u2026`);try{let a=await X.api("/api/explore/clusters/members",{by:n.scale.ov.reqBy,seed:n.layout.seed??1,maxClusters:n.scale.maxClusters,cluster:e.id,max:2e3}),i=t.order<=5e3?t.nodes():[],r=await X.api(`/api/explore/session/${n.sessionId}/neighborhood?stream=0`,{seeds:[...a.ids,...i],exclude:i,hops:0,maxNodes:2e4});for(let c of a.ids)n.scale.membership.set(c,e.id);n.scale.members.set(e.id,[...new Set([...n.scale.members.get(e.id)||[],...a.ids])]),X.addItems([...r.nodes,...r.links]);let o=Ir().get(e.id)||e,s=a.ids.length,l=Math.PI*(3-Math.sqrt(5));a.ids.forEach((c,u)=>{if(!t.hasNode(c))return;let d=e.r*.92*Math.sqrt((u+.5)/s);t.mergeNodeAttributes(c,{x:e.x+d*Math.cos(u*l),y:e.y+d*Math.sin(u*l),placed:!0}),n.newNodes.delete(c)}),Pr(),X.toast(`${e.label}: loaded ${we(a.ids.length)} of ${we(a.count)} members${a.truncated?" (highest degree first)":""}`)}catch(a){X.toast("Loading cluster failed: "+a.message)}finally{ot("members",!1)}}function zt(){let{S:e}=X,n=e.scale?.canvas,t=X.renderer();if(!n||!t)return;let a=ge("main"),i=window.devicePixelRatio||1,r=a.clientWidth,o=a.clientHeight;(n.width!==Math.round(r*i)||n.height!==Math.round(o*i))&&(n.width=Math.round(r*i),n.height=Math.round(o*i),n.style.width=r+"px",n.style.height=o+"px");let s=n.getContext("2d");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),e.scale.drawn=[];let l=e.scale.bundle.on&&e.scale.bundle.paths,c=e.scale.active;if(!l&&!c)return;let u={cameraState:t.getCamera().getState()},d=t.graphToViewport({x:0,y:0},u),f=t.graphToViewport({x:1,y:0},u),g=t.graphToViewport({x:0,y:1},u),p=[f.x-d.x,f.y-d.y,g.x-d.x,g.y-d.y,d.x,d.y],y=Math.hypot(p[0],p[1])||1,v=(T,R)=>[p[0]*T+p[2]*R+p[4],p[1]*T+p[3]*R+p[5]],m=e.style?.colors||{};if(l&&q0(s,p,i,y,m),!c)return;let x=Ir(),b=e.scale.ov,_=e.selected;if(e.scale.metaOn&&e.scale.zoomedOut&&!(l&&e.scale.bundle.meta)){s.setTransform(i,0,0,i,0,0),s.strokeStyle=m.muted||"#8b93a7",s.globalAlpha=.45,s.lineCap="round";let T=0;for(let R of b.metaEdges){if(T++>4e3)break;let I=x.get(R.source),C=x.get(R.target);if(!I||!C||!(Va(R.source)||Va(R.target)))continue;let[L,A]=v(I.x,I.y),[M,G]=v(C.x,C.y);s.lineWidth=Math.min(14,.8+1.6*Math.log2(1+R.count)),s.beginPath(),s.moveTo(L,A),s.lineTo(M,G),s.stroke()}s.globalAlpha=1}s.setTransform(i,0,0,i,0,0);let S=[],k=Math.max(1,...b.clusters.map(T=>T.count)),w=Math.max(.7,Math.min(2.2,Math.sqrt(1/t.getCamera().ratio)));b.clusters.forEach((T,R)=>{let I=x.get(T.id);if(!I)return;let C=Dr[R%Dr.length];if(Va(T.id)){let[L,A]=v(I.x,I.y),M=I.loaded?(7+35*Math.sqrt(T.count/k))*w:Math.max(4,I.r*y);if(L<-M||A<-M||L>n.width/i+M||A>n.height/i+M)return;let G=_.size&&Tn(T.id).some(z=>_.has(z));s.beginPath(),s.arc(L,A,M,0,Math.PI*2),s.fillStyle=C,s.globalAlpha=.55,s.fill(),s.globalAlpha=1,s.lineWidth=G?4:1.5,s.strokeStyle=G?m.select||"#ffd400":C,s.stroke(),e.scale.drawn.push({id:T.id,kind:"bubble",x:L,y:A,r:M}),S.push({x:L,y:A,rad:M,count:T.count,label:T.label,i:R,kind:"bubble"})}else if(I.hull&&I.hull.length>=3){s.beginPath(),I.hull.forEach(([M,G],z)=>{let[N,F]=v(M,G);z?s.lineTo(N,F):s.moveTo(N,F)}),s.closePath(),s.fillStyle=C,s.globalAlpha=.07,s.fill(),s.globalAlpha=.7,s.setLineDash([5,4]),s.lineWidth=1.2,s.strokeStyle=C,s.stroke(),s.setLineDash([]),s.globalAlpha=1;let L=1/0,A=0;for(let[M,G]of I.hull){let[z,N]=v(M,G);N<L&&(L=N,A=z)}S.push({x:A,y:L-8,rad:0,count:T.count,label:T.label,i:R,kind:"hull",id:T.id})}}),s.textAlign="center",s.textBaseline="middle";let E=[];S.sort((T,R)=>R.count-T.count);for(let T of S){let R=we(T.count),I=T.label.length>28?T.label.slice(0,27)+"\u2026":T.label;if(T.kind==="bubble"){if(s.font=`bold ${Math.max(10,Math.min(18,8+T.rad/5))}px system-ui, sans-serif`,s.fillStyle="#fff",s.fillText(R,T.x,T.y),T.rad<16)continue;s.font="12px system-ui, sans-serif";let C=s.measureText(I).width,L=[T.x-C/2-3,T.y+T.rad+3,T.x+C/2+3,T.y+T.rad+19];if(E.some(A=>!(L[2]<A[0]||L[0]>A[2]||L[3]<A[1]||L[1]>A[3])))continue;E.push(L),s.fillStyle=m.text||"#e6e8ee",s.fillText(I,T.x,T.y+T.rad+11)}else{s.font="12px system-ui, sans-serif";let C=`${I} (${R})`,L=s.measureText(C).width,A=[T.x-L/2-4,T.y-9,T.x+L/2+4,T.y+9];if(E.some(M=>!(A[2]<M[0]||A[0]>M[2]||A[3]<M[1]||A[1]>M[3])))continue;E.push(A),s.fillStyle=m.panel||"#1b1f2a",s.globalAlpha=.85,s.fillRect(A[0],A[1],A[2]-A[0],A[3]-A[1]),s.globalAlpha=1,s.fillStyle=Dr[T.i%Dr.length],s.fillText(C,T.x,T.y),e.scale.drawn.push({id:T.id,kind:"hull",label:A})}}}function q0(e,n,t,a,i){let r=X.S.scale.bundle;r.path&&(e.setTransform(n[0]*t,n[1]*t,n[2]*t,n[3]*t,n[4]*t,n[5]*t),e.lineWidth=(r.meta?1.6:1)/a,e.strokeStyle=i.muted||"#8b93a7",e.globalAlpha=r.meta?.55:.28,e.stroke(r.path),r.hlPath&&(e.globalAlpha=.95,e.strokeStyle=i.hover||"#ffd400",e.lineWidth=2/a,e.stroke(r.hlPath)),e.globalAlpha=1,e.setTransform(t,0,0,t,0,0))}var Ys=null,df=null;function Mr(e){let{S:n}=X;if(n.scale.bundle.on=!!e,ge("#bundle-on")&&(ge("#bundle-on").checked=!!e),document.body.dataset.bundle=e?"pending":"off",!e){n.scale.bundle.paths=null,n.scale.bundle.path=null,X.applyVisibility(),zt();return}n.scale.bundle.dirty=!0,Qs()}function Js(){let e=X.S.scale?.bundle;!e?.on||!e.dirty||(clearTimeout(df),df=setTimeout(Qs,350))}function Qs(){let{S:e,graph:n}=X,t=e.scale.bundle;if(!t.on)return;let a=X.renderer();t.dirty=!1;let i=[],r=!1;if(e.scale.active&&e.scale.zoomedOut){r=!0;let d=Ir();for(let f of e.scale.ov.metaEdges){let g=d.get(f.source),p=d.get(f.target);if(g&&p&&i.push({id:f.id,x1:g.x,y1:g.y,x2:p.x,y2:p.y,w:f.count}),i.length>=3e3)break}}else for(let d of t.eligible){if(!n.hasEdge(d))continue;let[f,g]=n.extremities(d);if(f===g)continue;let p=n.getNodeAttributes(f),y=n.getNodeAttributes(g);a.getNodeState(f).isHidden||a.getNodeState(g).isHidden||i.push({id:d,x1:p.x,y1:p.y,x2:y.x,y2:y.y})}let o=5e3,s=i.length,l=i.slice(0,o);Ys||=new Worker("/explore/bundle.worker.js",{type:"module"});let c=++t.runId;t.running=!0,t.meta=r,ot("bundle",0,`Bundling ${we(l.length)} ${r?"cluster links":"links"}\u2026`);let u=performance.now();Ys.onmessage=({data:d})=>{if(d.runId!==t.runId)return;if(d.type==="progress")return ot("bundle",d.progress,`Bundling ${we(l.length)} ${r?"cluster links":"links"}\u2026`);if(t.running=!1,ot("bundle",!1),d.type==="error"){X.toast("Bundling failed: "+d.message);return}let f=new Map;for(let g=0;g<d.ids.length;g++)f.set(d.ids[g],d.points.subarray(d.offsets[g],d.offsets[g+1]));t.paths=f,t.stats={...d.stats,total:s,clientMs:performance.now()-u,meta:r},yf(i.slice(o)),X.setStatus("bundle",`${we(d.stats.edges)} ${r?"cluster links":"links"} bundled in ${Math.round(d.stats.ms)} ms${s>o?` (${we(s-o)} drawn straight)`:""}`),document.body.dataset.bundle=String(d.stats.edges),r?zt():X.applyVisibility()},Ys.postMessage({type:"run",runId:c,edges:l,options:{wrong:e.scale.uiWrong}})}function yf(e=[]){let n=X.S.scale.bundle,t=new Path2D,a=new Path2D,i=X.S.hlSets?.edges,r=!1;for(let[o,s]of n.paths){let l=i?.has(o)?(r=!0,a):t;l.moveTo(s[0],s[1]);for(let c=2;c<s.length;c+=2)l.lineTo(s[c],s[c+1])}for(let o of e)t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2);n.path=t,n.hlPath=r?a:null}function el(e){let{S:n}=X;if(!n.scale)return!1;let t=n.scale.bundle;if(t.on){let a=e.length+":"+(e[0]||"")+":"+(e[e.length-1]||"");a!==t.key&&(t.key=a,t.dirty=!0),t.eligible=e,Js(),t.paths&&!t.meta&&yf()}return Qn(),zt(),t.on&&!!t.paths&&!t.meta}function Nr(){Pr(),Js(),zt()}async function Qn(){let{S:e,graph:n}=X,t=ge("#perf-badge");if(!t||!X.renderer())return;!e.scale.totals&&!e.scale.totalsLoading&&(e.scale.totalsLoading=!0,X.api("/api/explore/cost",{op:"overview"}).then(l=>{e.scale.totals={nodes:l.nodes,links:l.links},Qn()}).catch(()=>{}).finally(()=>{e.scale.totalsLoading=!1}));let a=e.scale.totals,i=n.order,r=n.size,o=a?.nodes?Math.min(100,100*i/a.nodes):100,s=e.scale.visCount??i;t.innerHTML=`<span class="pb-bar"><i style="width:${o.toFixed(1)}%"></i></span>nodes <b>${we(i)}</b> / ${a?we(a.nodes):"?"} loaded (${o<10?o.toFixed(1):Math.round(o)}%) \xB7 links <b>${we(r)}</b> / ${a?we(a.links):"?"}${e.scale.active?` \xB7 overview ${we(e.scale.ov.totals.clusters)} clusters`:""} \xB7 drawn ${we(s)}`,Object.assign(t.dataset,{loadedNodes:i,loadedLinks:r,totalNodes:a?.nodes??"",totalLinks:a?.links??""})}function ot(e,n,t){let{S:a}=X,i=ge("#load-progress");if(!a.scale||!i)return;n===!1?a.scale.progress.delete(e):a.scale.progress.set(e,{frac:n,label:t??a.scale.progress.get(e)?.label??e,at:performance.now()});let r=[...a.scale.progress.values()].sort((o,s)=>s.at-o.at)[0];i.hidden=!r,document.body.dataset.loading=r?[...a.scale.progress.keys()].join(","):"",r&&(i.classList.toggle("indet",r.frac==null),i.querySelector("i").style.width=r.frac==null?"30%":`${Math.round(Math.max(.02,Math.min(1,r.frac))*100)}%`,i.querySelector("span").textContent=r.label+(r.frac!=null?` ${Math.round(r.frac*100)}%`:""))}async function K0(e,n){let{S:t}=X,a;try{a=await X.api("/api/explore/cost",e)}catch{return!0}if(t.scale.lastCost=a,document.body.dataset.lastCost=`${a.op}:${a.level}`,!(a.level==="high"||a.op==="neighborhood"&&a.estNodes>5e3)||t.scale.skipConfirm)return!0;let r=ge("#cost-dialog");if(!r)return!0;let o=a.estMs<1e3?`${Math.round(a.estMs)} ms`:`${(a.estMs/1e3).toFixed(1)} s`;return ge("#cost-text").innerHTML=a.op==="neighborhood"?`${ja(n)} would load about <b>${we(a.estNodes)}</b> nodes and <b>${we(a.estLinks)}</b> links${a.truncated?" (capped)":""}.`:`${ja(n)} on <b>${we(a.nodes)}</b> nodes / <b>${we(a.links)}</b> links takes about <b>${o}</b>${a.approximate?" (sampled)":""}.`,ge("#cost-basis").textContent=a.basis?`Estimate from ${a.basis}.`:"",r.showModal(),document.body.dataset.costDialog="open",new Promise(s=>r.addEventListener("close",()=>{delete document.body.dataset.costDialog,s(r.returnValue==="run")},{once:!0}))}function bf(e,n,t){return lf(e,n,t)}function xf(e,n){if(!e||!e.property||e.type&&e.type!==n.type)return!0;let t=n.properties?.[e.property],a=e.value;switch(e.op||"eq"){case"eq":return String(t)===String(a);case"neq":return String(t)!==String(a);case"gt":return t!=null&&Number(t)>Number(a);case"gte":return t!=null&&Number(t)>=Number(a);case"lt":return t!=null&&Number(t)<Number(a);case"lte":return t!=null&&Number(t)<=Number(a);case"contains":return typeof t=="string"&&t.toLowerCase().includes(String(a).toLowerCase());case"exists":return t!=null&&t!=="";case"in":return Array.isArray(a)&&a.map(String).includes(String(t))}return!0}var P=e=>document.querySelector(e),me=async(e,n)=>{let t=await fetch(e,n===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!t.ok)throw new Error((await t.json().catch(()=>({}))).error||t.statusText);return t.json()},ve=new URLSearchParams(location.search),h={sizeScale:1,theme:localStorage.getItem("explore.theme")||ve.get("theme")||"dark",styleConfig:null,style:null,layout:{...bs,...JSON.parse(localStorage.getItem("explore.layout")||"{}")},pinned:new Set,selected:new Set,hovered:null,hiddenTypes:new Set,collapsed:new Map,timeCut:null,live:!0,sessionId:null,queue:[],newNodes:new Set,pathIds:null,metrics:{fps:0,frameMs:[],deltaApplyMs:[],lastLayoutMs:0,layoutRuns:0,layoutSkipped:0,layoutDeferred:!1,layoutDone:!1,worker:!0,degraded:!1},undo:[],lag:{},pm:{enabled:!1,size:!0,alerts:!0,metrics:{},alertIds:new Set,polls:0},hiddenEdgeTypes:new Set,where:[],neighborhood:null,hideIsolated:!1,nbSet:null,styleUrl:null,currentView:null,presenting:!1,present:null,map:{mode:["map","split"].includes(ve.get("mode"))?ve.get("mode"):"graph",view:null,loading:null,config:null,grid:{kind:"none",resolution:3},heat:!1,links:!0,points:!0,cluster:ve.get("mapcluster")==="1",projection:"flat",ports:!1,webgl:!0,urlPending:!1,dirty:!0,hlDirty:!0,geo:new Map,heatData:null,timer:null,osintStatus:{},externalEnabled:!0,convergence:null,convergenceCell:null,convergenceDrawn:!1},osintPick:new Set,er:{enabled:!1,view:ve.get("er")||"all",possible:!0,recEntity:new Map,proj:new Set,dirty:!0,token:0}},B=new he({type:"directed",multi:!0,allowSelfLoops:!0}),ia=new mr(B,{onNodeAdded:e=>{h.newNodes.add(e.id)},onItemChanged:e=>{h.dirtyStyle.add(e.id)}});h.dirtyStyle=new Set;async function If(){let e=ve.get("style"),n=e?null:localStorage.getItem("explore.style");h.styleConfig=n?JSON.parse(n):await me(e||"/explore/style-config.v1.json"),h.styleUrl=n?null:e||"/explore/style-config.v1.json",_n(h.styleConfig,!1)}function _n(e,n=!0){h.style=Wd(e,{theme:h.theme}),h.style.symbols&&ri.configure({size:h.style.symbols.size,defaultSet:h.style.symbols.defaultSet}),j&&!!h.style.symbols!==Nf&&(j.kill(),j=null,fl(),h.fieldLevel=0,Re(),mt()),h.styleConfig=e,n&&(localStorage.setItem("explore.style",JSON.stringify(e)),h.styleUrl=null),P("#style-warnings").textContent=h.style.warnings.length?h.style.warnings.join(`
`):"",P("#style-version").textContent=`style v${e?.version??"?"}`,document.documentElement.dataset.theme=h.theme;let t=h.style.colors;for(let[a,i]of Object.entries(t))document.documentElement.style.setProperty(`--${a}`,i);en(),j?.setSetting?.("labelDensity",h.style.settings?.labelDensity??.85)}var Mf=(e,n)=>e.length>n?e.slice(0,n-1)+"\u2026":e;function Je(e){if(!B.hasNode(e))return;let n=B.getNodeAttribute(e,"item"),t=h.style.nodeStyle(n),a=h.pinned.has(e),i=h.pm.enabled?h.pm.metrics[e]:null,r=i?.alert&&h.pm.alerts,o=i&&h.pm.size?t.size*Math.min(3,1+.35*Math.log2(1+i.degree)):t.size,s=[...t.badges||[],...r?["\u26A0"]:[]];n.type==="Entity"&&!t.symbol&&n.properties?.recordCount>1&&s.push(`\xD7${n.properties.recordCount}`);let l=t.symbol?ri.get(t.symbol):null,c=Mf(Kn(n),t.labelMaxLength||28);B.mergeNodeAttributes(e,{size:l?o*1.45:o,color:t.color,shape:l?"square":t.renderShape,image:l?l.image:null,imageDim:l?l.imageDim:null,symbol:!!l,symKey:t.symbol&&!l?t.symbol.key:null,symId:t.symbol?t.symbol.key:null,label:(h.style.symbols?Md(n,c,h.style.symbols,h.fieldLevel||0):c)+(s.length?" "+s.join(""):""),labelSize:t.fontSize||14,borderColor:a?h.style.colors.hover:r?i.alert.severity==="high"?"#e5484d":"#f5a524":t.borderWidth>0&&t.borderColor?t.borderColor:t.color,opacity:t.opacity,labelShow:t.labelVisible,streamDegree:i?i.degree:null,streamAlert:r?i.alert.alertId:null}),h.enc&&(h.enc.size||h.enc.color)&&$s(e)}function Y0(){let e=h.layout.routing||"auto",n=e==="orthogonal"||e==="auto"&&h.layout.kind==="hierarchy",t=e==="rounded";if(!n&&!t)return null;let a=h.layout.orientation!=="left"&&h.layout.orientation!=="right";return(t?"stepCurved":"step")+(a?"Down":"Side")}function Z0(e,n){let t=n.label||e.label||String(e.type||"link").replace(/_/g," ").toLowerCase(),a=Number(e.properties?.qty??e.properties?.quantity??e.properties?.count);return Mf(Number.isFinite(a)&&a>1?`${t} \xD7${a}`:t,22)}function ii(e){if(!B.hasEdge(e))return;let n=B.getEdgeAttribute(e,"item"),t=h.style.linkStyle(n);B.mergeEdgeAttributes(e,{size:t.width,color:t.color,head:t.arrow==="to"||t.arrow==="both"?"arrow":"none",tail:t.arrow==="both"?"arrow":"none",dashed:t.dash==="dashed"||t.dash==="dotted",label:Z0(n,t),path:Y0(),labelColor:h.style.colors.text,labelSize:11,labelPosition:"over",labelBackgroundColor:h.style.colors.labelBg,labelBackgroundPadding:3}),h.enc?.edge&&Hs(e)}function en(){h.style&&(B.forEachNode(Je),B.forEachEdge(ii),j?.refresh(),jr(),h.map.dirty=!0)}function $r(e,n){let t=e.name,a=n[0].toUpperCase()+n.slice(1),i=t==="step"?[["path_step_",`path_${n}_`],["STEP_",n==="stepDown"?"STEPD_":"STEPU_"],["getStepSegmentPoints",`get${a}SegmentPoints`],["step_",`${n}_`]]:[["path_stepCurved_",`path_${n}_`],["STEPC_",n==="stepCurvedDown"?"STEPCD_":"STEPCU_"],["getStepCSegmentPoints",`get${a}SegmentPoints`],["stepC_",`${n}_`]],r=o=>i.reduce((s,[l,c])=>s.split(l).join(c),o||"");return{...e,name:n,glsl:r(e.glsl),analyticalTangentGlsl:r(e.analyticalTangentGlsl),cornerSkipGlsl:r(e.cornerSkipGlsl)}}var J0=$r(ir({orientation:"vertical"}),"stepDown"),Q0=$r(ir({orientation:"horizontal"}),"stepSide"),ex=$r(Ko({orientation:"vertical"}),"stepCurvedDown"),tx=$r(Ko({orientation:"horizontal"}),"stepCurvedSide"),j=null,Nf=!1,Sf="rgba(0,0,0,0)",tl=null,nl=new Set,ri=new pr({onReady:e=>{nl.add(e),!tl&&(tl=requestAnimationFrame(()=>{tl=null;let n=new Set(nl);nl.clear(),B.forEachNode((t,a)=>{a.symKey&&n.has(a.symKey)&&Je(t)}),j?.refresh(),jr(),h.presenting&&xl(),h.map.dirty=!0,h.map.view?.refreshSymbols()}))}}),Ff=e=>Math.max(.35,Math.min(1,Math.sqrt(1500/Math.max(1,e))));function fl(){let e=()=>h.style.colors,n=Nf=!!h.style?.symbols,t=(i,r,o)=>r.isPath?e().hover:o.hasHighlighted&&!r.isHighlighted?e().dim:i.color;j=new ed(B,P("#canvas"),{primitives:{nodes:{shapes:[Ot(),id({cornerRadius:.15}),od(),rd()],layers:[gd({borders:[{size:2,color:{attribute:"borderColor",default:"#000"},mode:"pixels"},{size:0,color:{attribute:"color"},fill:!0}]}),...n?[kd({drawingMode:"image",imageAttribute:"image",padding:0,textureManagerOptions:{size:{mode:"force",value:h.style.symbols.size},objectFit:"contain"}})]:[]]},edges:{paths:[va(),ya(),ld(),ir(),J0,Q0,ex,tx],extremities:[cd()],layers:[sd({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},gapColor:{attribute:"gapColor"}})],label:{fontSizeMode:"fixed",margin:4,keepUpright:!0,minVisibilityThreshold:.35,fullVisibilityThreshold:.55}}},customNodeState:{isSelected:!1,isPath:!1},customEdgeState:{isPath:!1},styles:{nodes:{x:{attribute:"x"},y:{attribute:"y"},shape:{attribute:"shape",defaultValue:"circle"},size:(i,r)=>(i.size||6)*h.sizeScale*(r.isHovered?1.35:r.isSelected?1.2:1),color:(i,r,o)=>i.symbol?Sf:o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.color,borderColor:(i,r,o)=>r.isSelected?e().select:i.symbol?Sf:o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?e().dim:i.borderColor||i.color,...n?{image:(i,r,o)=>i.symbol?o.hasHighlighted&&!r.isHighlighted&&h.style.settings.highlight.dimOthers?i.imageDim:i.image:null}:{},label:{attribute:"label"},labelSize:i=>h.presenting?20:i.labelSize||14,labelColor:(i,r,o)=>o.hasHighlighted&&!r.isHighlighted?e().muted:e().text,labelVisibility:(i,r,o)=>r.isHidden?"hidden":r.isHovered||r.isSelected||o.hasHighlighted&&r.isHighlighted?"visible":i.labelShow==="never"?"hidden":i.labelShow==="always"?"visible":"auto",visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,r)=>r.isHovered||r.isSelected||r.isHighlighted?"topNodes":"nodes",backdropVisibility:(i,r)=>r.isHovered?"visible":"hidden",backdropColor:()=>e().panel,backdropShadowColor:()=>e().hover,backdropShadowBlur:14,backdropPadding:5,opacity:{attribute:"opacity",defaultValue:1}},edges:{size:(i,r)=>(i.size||1)*(r.isHighlighted||r.isPath?2:1),color:t,gapColor:(i,r,o)=>i.dashed&&!r.isPath?"rgba(0,0,0,0)":t(i,r,o),head:{attribute:"head",defaultValue:"none"},tail:{attribute:"tail",defaultValue:"none"},parallelPath:"curved",label:{attribute:"label"},labelColor:{attribute:"labelColor",defaultValue:"#E6EBF5"},labelSize:{attribute:"labelSize",defaultValue:11},labelPosition:{attribute:"labelPosition",defaultValue:"over"},labelBackgroundColor:{attribute:"labelBackgroundColor",defaultValue:"transparent"},labelBackgroundPadding:{attribute:"labelBackgroundPadding",defaultValue:3},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},depth:(i,r)=>r.isHighlighted||r.isPath?"topEdges":"edges"},stage:{background:()=>e().background}},settings:{enableNodeDrag:!0,enableEdgeEvents:B.size<=5e4,hideEdgesOnMove:!1,labelRenderedSizeThreshold:h.style?.settings?.labelRenderedSizeThreshold??6,labelDensity:h.style?.settings?.labelDensity??.85,labelPixelSnapping:!0,renderEdgeLabels:!0,edgeLabelAnchors:B.size<=400?"allNodes":"nodeLabels",antialiasEdges:!0,antiAliasingFeather:1,minEdgeThickness:1.6,zoomToSizeRatioFunction:i=>Math.sqrt(i),itemSizesReference:"screen",autoRescale:!0}}),n&&j.getCamera().on("updated",i=>{let r=Id(h.style.symbols,i.ratio);r!==(h.fieldLevel||0)&&(h.fieldLevel=r,B.forEachNode(Je))});{let i=null;j.getCamera().on("updated",()=>{B.size<=5e3||B.size>5e4||(j.getSetting("enableEdgeEvents")&&j.setSetting("enableEdgeEvents",!1),clearTimeout(i),i=setTimeout(()=>j.setSetting("enableEdgeEvents",!0),250))})}j.on("enterNode",({node:i})=>{h.hovered=i}),j.on("leaveNode",()=>{h.hovered=null}),j.on("clickNode",({node:i,event:r})=>ta(i,r?.original?.shiftKey||r?.original?.metaKey||r?.original?.ctrlKey)),j.on("doubleClickNode",({node:i,event:r})=>{r?.preventSigmaDefault?.(),Gr([i])}),j.on("clickStage",({event:i})=>{h.scale&&Zs(i)||na()});let a=i=>{i?.original?.preventDefault?.(),i?.preventSigmaDefault?.();let r=P("main").getBoundingClientRect();return[i.original.clientX-r.left,i.original.clientY-r.top]};j.on("rightClickNode",({node:i,event:r})=>{let[o,s]=a(r);qs(i,o,s)}),j.on("rightClickEdge",({edge:i,event:r})=>{let[o,s]=a(r);Ks(i,o,s)}),j.on("rightClickStage",({event:i})=>{let[r,o]=a(i);Xs(r,o)}),j.on("nodeDragStart",({node:i})=>{sx(i)}),j.on("nodeDragEnd",({allDraggedNodes:i})=>{if(P("#pin-on-drag").checked)for(let r of i)Za(r,!0);h.scale&&Nr()}),h.scale&&Lr.rendererChanged()}function mt(){j.setNodesState(B.nodes(),{isHighlighted:!1,isSelected:!1,isPath:!1}),j.setEdgesState(B.edges(),{isHighlighted:!1,isPath:!1});let e=new Set,n=new Set;if(h.pathIds){for(let a of h.pathIds.nodeIds)B.hasNode(a)&&e.add(a);for(let a of h.pathIds.linkIds)B.hasEdge(a)&&(n.add(a),j.setEdgeState(a,{isPath:!0}))}for(let a of h.selected){if(!B.hasNode(a))continue;let i=cs(B,a);i.nodes.forEach(r=>e.add(r)),i.links.forEach(r=>n.add(r))}e.size&&j.setNodesState([...e],{isHighlighted:!0}),n.size&&j.setEdgesState([...n],{isHighlighted:!0});let t=[...h.selected].filter(a=>B.hasNode(a));t.length&&j.setNodesState(t,{isSelected:!0}),h.hlSets={nodes:e,edges:n},h.map.hlDirty=!0,dx(),h.core&&Jn()}function ta(e,n=!1){n||h.selected.clear(),h.selected.has(e)&&n?h.selected.delete(e):h.selected.add(e),h.pathIds=null,mt()}function na(){h.selected.clear(),h.pathIds=null,mt()}function zf(){if(B.order>2e4)return oe("Select all is capped at 20,000 visible nodes");h.selected=new Set(B.filterNodes(e=>!j.getNodeState(e).isHidden)),mt()}function Hr(e){let n=Date.parse(e.eventTime||e.updatedAt);return Number.isNaN(n)?null:n}function nx(e){let n=B.getNodeAttribute(e,"item");if(h.scale?.hidden.has(e)||h.hiddenTypes.has(n.type)||h.manualHidden?.has(e)||h.core?.isolate&&!h.core.isolate.has(e))return!0;if(h.er.view!=="all"){let t=n.type==="Entity"&&String(e).startsWith("er:");if(h.er.view==="records"?t:!t&&h.er.recEntity.has(e))return!0}if(h.where.length&&!h.where.every(t=>ax(t,n))||h.nbSet&&!h.nbSet.has(e))return!0;for(let t of h.collapsed.values())if(t.has(e))return!0;if(h.timeCut!=null){let t=Hr(n);if(t!=null&&t>h.timeCut)return!0}return!1}var ax=xf;function ix(){let e=h.neighborhood;if(!e){h.nbSet=null;return}let n=new Set(e.ids.filter(a=>B.hasNode(a))),t=[...n];for(let a=0;a<(e.depth??1);a++){let i=[];for(let r of t)B.forEachEdge(r,(o,s,l,c)=>{let u=s.item.type;if(h.hiddenEdgeTypes.has(u)||e.linkTypes&&!e.linkTypes.includes(u))return;let d=l===r?c:l;n.has(d)||(n.add(d),i.push(d))});t=i}h.nbSet=n}function Re(){ix();let e=[],n=[];B.forEachNode(i=>(nx(i)?e:n).push(i)),e.length&&j.setNodesState(e,{isHidden:!0}),n.length&&j.setNodesState(n,{isHidden:!1});let t=[],a=[];if(B.forEachEdge((i,r,o,s)=>{let l=r.item;(h.timeCut!=null&&(Hr(l)??0)>h.timeCut||j.getNodeState(o).isHidden||j.getNodeState(s).isHidden||h.hiddenEdgeTypes?.has(l.type)||h.core?.isolateLinks&&!h.core.isolateLinks.has(i)||!h.er.possible&&l.type==="POSSIBLY_SAME"?t:a).push(i)}),t.length&&j.setEdgesState(t,{isHidden:!0}),a.length&&j.setEdgesState(a,{isHidden:!1}),h.hideIsolated){let i=new Map;for(let o of a){let[s,l]=B.extremities(o);i.set(s,1),i.set(l,1)}let r=B.filterNodes(o=>!j.getNodeState(o).isHidden&&!i.has(o)&&!h.selected.has(o));r.length&&j.setNodesState(r,{isHidden:!0})}for(let i of h.selected)j.getNodeState(i)?.isHidden&&!h.scale?.hidden.has(i)&&h.selected.delete(i);h.scale&&(h.scale.visCount=n.length-(h.hideIsolated,0),el(a)&&j.setEdgesState(a,{isHidden:!0})),jr(),ml(),h.map.dirty=!0,h.core&&(js(),Ua())}function Gf(e){h.undo.push({kind:"filter",hiddenTypes:new Set(h.hiddenTypes)}),h.hiddenTypes.has(e)?h.hiddenTypes.delete(e):h.hiddenTypes.add(e),Re()}var al=null;function jr(){al||(al=requestAnimationFrame(()=>{al=null;let e=new Map,n=new Set;B.forEachNode((a,i)=>{n.add(i.type),(!j?.getNodeState(a).isHidden||h.hiddenTypes.has(i.type))&&e.set(i.type,(e.get(i.type)||0)+(j?.getNodeState(a).isHidden?0:1))});for(let a of h.hiddenTypes)n.has(a)&&e.set(a,e.get(a)||0);let t=h.style.legend(new Map([...e].map(([a,i])=>[a,h.hiddenTypes.has(a)?1:i])));P("#legend-title").textContent=h.styleConfig?.legend?.title||"Types",P("#legend").innerHTML=t.map(a=>`<label class="legend-item ${h.hiddenTypes.has(a.type)?"off":""}" data-type="${ne(a.type)}"><input type="checkbox" ${h.hiddenTypes.has(a.type)?"":"checked"}>${a.symbol&&h.symbols.img(a.symbol)?`<img class="lg-sym" src="${h.symbols.img(a.symbol)}" alt="">`:`<span class="glyph ${a.shape}" style="--c:${a.color}"></span>`}<span class="lt">${ne(a.type)}</span><span class="lc">${h.hiddenTypes.has(a.type)?"hidden":e.get(a.type)}</span></label>`).join("")}))}var ne=e=>String(e).replace(/[&<>"']/g,n=>`&#${n.charCodeAt(0)};`),Of=new Worker("/explore/layout.worker.js",{type:"module"}),ll=0,ea=null,rx=0,Bf=[];Of.onmessage=({data:e})=>{if(e.type==="error")return oe("Layout error: "+e.message);if(e.runId!==ll||!ea)return;if(!e.done&&ea.length>3e3){let t=performance.now();if(t-(h.lastStreamApply||0)<750)return;h.lastStreamApply=t}let n=new Map;ea.forEach((t,a)=>{let i=e.positions[2*a],r=e.positions[2*a+1];Number.isFinite(i)&&Number.isFinite(r)&&B.hasNode(t)&&!h.pinned.has(t)&&n.set(t,{x:i,y:r})}),Uf(n,e.done?h.layout.durationMs:Math.min(h.layout.durationMs,180)),aa("layout",e.done?`${h.layout.kind} ${Math.round(e.ms)} ms${e.watchdog?" (watchdog stop)":""}`:`${h.layout.kind} ${Math.round(e.progress*100)}%`),h.scale&&(ot("layout",e.done?!1:e.progress,`Layout (${h.layout.kind})`),e.done&&(h.scale.lastLayout={kind:h.layout.kind,ms:e.ms,nodes:ea.length},setTimeout(()=>Nr(),(h.layout.animate?h.layout.durationMs:0)+30))),e.done&&(h.metrics.lastLayoutMs=e.ms,h.metrics.layoutRuns++,h.metrics.layoutDone=!0,ea=null,Bf.splice(0).forEach(a=>a()))};function Be({full:e=!1}={}){if(!Ba(h.map.mode).run){h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0;return}h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!1;let n=B.filterNodes(d=>!j.getNodeState(d).isHidden);if(!n.length)return;let t=new Set(n),a=!e&&h.layout.incremental,i=a?"force":h.layout.kind,r=h.layout.levelProperty||h.layout.orderBy&&!["type","insertion"].includes(h.layout.orderBy)||i==="community"&&h.layout.groupBy&&h.layout.groupBy!=="louvain"&&h.layout.groupBy!=="encoding",o=i==="community"&&(h.layout.groupBy==="encoding"||!h.layout.groupBy)&&h.enc?.color?.kind==="categorical"?h.enc.color.values:null,s=n.map(d=>{let f=B.getNodeAttributes(d),g=f.item,p={id:d,type:f.type,...r?{properties:g.properties}:{}};if(i==="timeline"){let y=h.layout.timeProperty?g.properties?.[h.layout.timeProperty]:g.eventTime??g.properties?.date??g.properties?.time??g.updatedAt,v=typeof y=="number"?y<1e11?y*1e3:y:Date.parse(y);Number.isFinite(v)&&(p.time=v)}else if(i==="geo"){let y=Ts(g);y&&(p.geo={lat:y.lat,lon:y.lon})}else if(o){let y=o.get(d);y!=null&&(p.group=y)}return p});if(!a&&n.length>5e3){let d=bf(i,n.length,0);aa("layout",`${i} on ${n.length.toLocaleString()} nodes, est. ${d.estMs<1e3?Math.round(d.estMs)+" ms":(d.estMs/1e3).toFixed(1)+" s"}`)}let l=[];B.forEachEdge((d,f,g,p)=>{t.has(g)&&t.has(p)&&l.push([g,p])});let c={};for(let d of n){let f=B.getNodeAttributes(d);Number.isFinite(f.x)&&f.placed!==!1&&(c[d]=[f.x,f.y])}let u=a?"force":h.layout.kind;ea=n,ll++,rx=performance.now(),Of.postMessage({type:"run",runId:ll,nodes:s,links:l,options:{...h.layout,kind:u,incremental:a,groupBy:h.layout.groupBy==="encoding"?o?null:"louvain":h.layout.groupBy||(o?null:"louvain"),wrong:!!h.core?.config?.scaleUiWrong},prev:a||h.pinned.size?c:Object.fromEntries([...h.pinned].filter(d=>c[d]).map(d=>[d,c[d]])),pinned:[...h.pinned],newIds:[...h.newNodes]}),h.newNodes.clear()}var il=null;function Wf(){if(!Ba(h.map.mode).run){h.metrics.layoutDeferred=!0;return}il||(il=setTimeout(()=>{il=null,Be({full:!1})},120))}var wt=null;function Uf(e,n){if(!h.layout.animate||h.metrics.degraded||n<=0){for(let[a,i]of e)B.hasNode(a)&&B.mergeNodeAttributes(a,{x:i.x,y:i.y,placed:!0});return}let t=new Map;for(let a of e.keys()){let i=B.getNodeAttributes(a);t.set(a,{x:Number.isFinite(i.x)?i.x:e.get(a).x,y:Number.isFinite(i.y)?i.y:e.get(a).y})}wt={from:t,target:e,t0:performance.now(),d:n}}function ox(e){if(!wt)return;let n=Math.min(1,(e-wt.t0)/wt.d),t=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(let[a,i]of wt.target){if(!B.hasNode(a)||h.pinned.has(a))continue;let r=wt.from.get(a);B.mergeNodeAttributes(a,{x:r.x+(i.x-r.x)*t,y:r.y+(i.y-r.y)*t,placed:!0})}n>=1&&(wt=null),h.scale?.active&&(h.scale.geomDirty=!0)}function sx(e){wt&&wt.target.delete(e)}function $f(e){let n=[],t=[];B.forEachNode((g,p)=>{Number.isFinite(p.x)&&p.placed!==!1&&(n.push(p.x),t.push(p.y))});let a=n.length;n.sort((g,p)=>g-p),t.sort((g,p)=>g-p);let i=(g,p)=>g[Math.min(g.length-1,Math.floor(p*g.length))],r=i(n,.02),o=i(n,.98),s=i(t,.02),l=i(t,.98),c=a?(r+o)/2:0,u=a?(s+l)/2:0,d=a?Math.hypot(o-r,l-s)/2:50,f=a?Math.max(1,d/Math.sqrt(a+1)):10;for(let g of e){if(!B.hasNode(g))continue;let p=0,y=0,v=0;B.forEachNeighbor(g,(x,b)=>{Number.isFinite(b.x)&&b.placed!==!1&&(p+=b.x,y+=b.y,v++)});let m=Math.random()*Math.PI*2;v?B.mergeNodeAttributes(g,{x:p/v+Math.cos(m)*f,y:y/v+Math.sin(m)*f,placed:!0}):B.mergeNodeAttributes(g,{x:c+Math.cos(m)*(d+f*3),y:u+Math.sin(m)*(d+f*3),placed:!0})}}function Za(e,n){n?h.pinned.add(e):h.pinned.delete(e),Je(e),localStorage.setItem("explore.pins",JSON.stringify(Object.fromEntries([...h.pinned].filter(t=>B.hasNode(t)).map(t=>[t,[B.getNodeAttribute(t,"x"),B.getNodeAttribute(t,"y")]]))))}var Ka=null;async function lx({focus:e=h.core?.scope==="focus"}={}){h.scale&&ot("snapshot",null,e?"Opening focus session\u2026":"Loading graph snapshot\u2026");let n=performance.now(),{sessionId:t,snapshot:a}=await me("/api/explore/session",e?{follow:!1,grow:!0}:{follow:!0}).finally(()=>h.scale&&ot("snapshot",!1));h.metrics.fetchMs=performance.now()-n,h.sessionId=t,gl(a),Ka?.close(),Ka=new EventSource(`/api/explore/session/${t}/events`),Ka.addEventListener("delta",i=>h.queue.push(JSON.parse(i.data))),Ka.onopen=()=>aa("live","live"),Ka.onerror=()=>aa("live","reconnecting\u2026")}function gl(e){let n=JSON.parse(localStorage.getItem("explore.pins")||"{}"),t=new Map(Object.entries(n).map(([l,c])=>[l,{x:c[0],y:c[1]}])),a=e.items.length>2e3&&j,i=h.metrics.phases={t0:performance.now()};a&&(j.kill(),j=null),ia.loadSnapshot(e,t),i.store=performance.now()-i.t0,h.sizeScale=Ff(B.order),a&&fl(),i.renderer=performance.now()-i.t0;for(let l of Object.keys(n))B.hasNode(l)&&h.pinned.add(l);let r=B.filterNodes((l,c)=>!c.placed);h.newNodes=new Set(r);let o=Math.ceil(Math.sqrt(r.length||1));r.forEach((l,c)=>B.mergeNodeAttributes(l,{x:c%o*10,y:Math.floor(c/o)*10,placed:!1})),h.dirtyStyle.clear(),en(),i.style=performance.now()-i.t0,Re(),i.visibility=performance.now()-i.t0,Ba(h.map.mode,{view:ve.get("view"),present:ve.get("present")==="1"}).run?Be({full:!0}):(h.metrics.layoutSkipped++,h.metrics.layoutDeferred=!0),i.layoutPosted=performance.now()-i.t0,qf()}async function cx(){let e=await me(`/api/explore/session/${h.sessionId}/resync`,{});gl(e),oe("Resynced after a delta gap")}function ux(){if(!h.queue.length)return;let e=h.queue.splice(0),n=performance.now();for(let i of e){if(ia.applyDelta(i).resync){h.queue.length=0,cx();return}h.lag=i.lag||h.lag}let t=[...h.newNodes].filter(i=>B.hasNode(i)&&!B.getNodeAttribute(i,"placed"));$f(t);for(let i of h.dirtyStyle)B.hasNode(i)?Je(i):B.hasEdge(i)&&ii(i);for(let i of t)Je(i);h.dirtyStyle.clear(),h.er.enabled&&xx(e),t.length?(Re(),Wf()):ml(),h.selected.size&&mt();let a=performance.now()-n;h.metrics.deltaApplyMs.push(a),h.metrics.deltaApplyMs.length>200&&h.metrics.deltaApplyMs.shift(),qf()}function pl(e){let n=e.trim().toLowerCase();if(!n)return[];let t=B.filterNodes((a,i)=>!j.getNodeState(a).isHidden&&[a,Kn(i.item),...Object.values(i.item.properties).filter(r=>typeof r!="object").map(String)].some(r=>r.toLowerCase().includes(n)));return h.selected=new Set(t),h.pathIds=null,mt(),t.length&&zr(t[0]),P("#search-info").textContent=t.length?`${t.length} in view`:'no match in view \u2014 try "graph"',t}function zr(e){let n=j.getNodeDisplayData(e);n&&j.getCamera().animate({x:n.x,y:n.y,ratio:Math.min(j.getCamera().ratio,.35)},{duration:500})}async function cl(e){let n=await me(`/api/explore/session/${h.sessionId}/search`,{text:e,limit:200});Ja(n.items),P("#search-info").textContent=`${n.items.length} from graph${n.truncated?" (more\u2026)":""}`,setTimeout(()=>pl(e),50)}function Ja(e){ia.addItems(e);let n=[...h.newNodes].filter(t=>B.hasNode(t)&&!B.getNodeAttribute(t,"placed"));$f(n),n.forEach(Je),B.forEachEdge((t,a)=>{a.size==null&&ii(t)}),Re(),n.length&&Wf()}var Xa=null;async function Gr(e,n=0){if(!n)return Ze(e,{hops:1});for(let t of e)h.collapsed.has(t)&&h.collapsed.delete(t);Re();try{let t=await me(`/api/explore/session/${h.sessionId}/expand`,{ids:e,limit:Number(P("#expand-limit").value)||50,cursor:n});Ja(t.items),Xa=t.truncated?{ids:e,cursor:t.nextCursor}:null,P("#more").hidden=!Xa,oe(`Expanded: ${t.items.filter(a=>a.kind==="node").length-e.length} neighbours${t.truncated?" (more available)":""}${t.warnings?.length?" \u2014 "+t.warnings.map(a=>a.message).join("; "):""}`)}catch(t){oe("Expand failed: "+t.message)}}function Hf(e){h.undo.push({kind:"collapse",collapsed:new Map([...h.collapsed].map(([n,t])=>[n,new Set(t)]))});for(let n of e){let t=new Set;B.forEachNeighbor(n,a=>{if(h.pinned.has(a)||h.selected.has(a)||e.includes(a))return;let i=!0;B.forEachNeighbor(a,r=>{r!==n&&!j.getNodeState(r).isHidden&&!t.has(r)&&(i=!1)}),i&&t.add(a)}),h.collapsed.set(n,t)}Re()}async function jf(){if(h.core)return Sn();let e=[...h.selected];if(e.length!==2)return oe("Select exactly two nodes (shift-click) for a path");let n=await me(`/api/explore/session/${h.sessionId}/path`,{fromId:e[0],toId:e[1],directed:P("#path-directed").checked});if(!n.found){h.pathIds=null,oe(n.message||"No path");return}Ja(n.items),h.pathIds={nodeIds:n.nodeIds,linkIds:n.linkIds},h.selected.clear(),mt(),oe(`Path: ${n.linkIds.length} hops${n.incomplete?" (in-memory graph only; may be incomplete)":""}`)}var Ya=null,Vf=null;function qf(){let e=1/0,n=-1/0;for(let t of ia.items.values()){let a=Hr(t);a!=null&&(a<e&&(e=a),a>n&&(n=a))}e!==1/0&&(Ya=e,Vf=n,h.live&&(P("#time").value=1e3,P("#time-label").textContent="live",h.timeCut!=null&&(h.timeCut=null,Re())))}function ul(){let e=Number(P("#time").value);h.live=e>=1e3,P("#live").checked=h.live,h.timeCut=h.live||Ya==null?null:Ya+(Vf-Ya)*(e/1e3),P("#time-label").textContent=h.timeCut==null?"live":new Date(h.timeCut).toLocaleTimeString(),Re(),hg()}function dx(){queueMicrotask(sg);let e=[...h.selected][0];if(!e||!B.hasNode(e)){P("#details").innerHTML='<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>';return}let n=B.getNodeAttribute(e,"item");P("#details").innerHTML=`<h3>${ne(Kn(n))}</h3><p class="muted">${ne(n.type)} \xB7 v${n.version}${h.pinned.has(e)?" \xB7 pinned":""}</p>
    <table>${Object.entries(n.properties).map(([t,a])=>`<tr><th>${ne(t)}</th><td>${ne(typeof a=="object"?JSON.stringify(a):a)}</td></tr>`).join("")}</table>
    <p class="muted small">id ${ne(e)}<br>sources: ${n.sources.map(t=>ne(t.sourceId)).join(", ")}<br>degree ${B.degree(e)}</p>${h.core?Vs(e):""}`}var Tf={};function aa(e,n){Tf[e]=n,P("#status").textContent=Object.entries(Tf).map(([t,a])=>`${t}: ${a}`).join("  \xB7  ")}function ml(){let e=B.filterNodes(t=>!j.getNodeState(t).isHidden).length;P("#counts").textContent=`${e.toLocaleString()} / ${B.order.toLocaleString()} nodes \xB7 ${B.size.toLocaleString()} links`;let n=e>(h.style?.settings.autoClusterAbove||15e3);P("#banner").hidden=!n,n&&(P("#banner").textContent=`${e.toLocaleString()} visible nodes is over the ${h.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale \u2192 Clusters) or filter types in the legend to stay interactive.`)}var _f;function oe(e){let n=P("#toast");n.textContent=e,n.hidden=!1,clearTimeout(_f),_f=setTimeout(()=>n.hidden=!0,3500)}var kf=performance.now(),rl=0,ol=0,Ef=performance.now(),wf=0;function Kf(e){let n=e-kf;if(kf=e,h.metrics.frameMs.push(n),h.metrics.frameMs.length>600&&h.metrics.frameMs.shift(),n>200?(h.metrics.degraded=!0,wf=e+2e3):e>wf&&(h.metrics.degraded=!1),rl+=n,ol++,e-Ef>500){h.metrics.fps=Math.round(1e3/(rl/ol)),rl=0,ol=0,Ef=e;let t=Object.entries(h.lag).map(([a,i])=>`${a} ${i.status}${i.lagMs>1500?` ${Math.round(i.lagMs/1e3)}s`:""}`).join(", ");P("#perf").textContent=`${h.metrics.fps} fps${h.metrics.degraded?" (degraded)":""} \xB7 delta ${(h.metrics.deltaApplyMs.at(-1)??0).toFixed(1)} ms${t?" \xB7 "+t:""}`}ux(),ox(e),h.map.view&&h.map.mode!=="graph"&&(h.map.dirty?nn():h.map.hlDirty&&lg()),requestAnimationFrame(Kf)}function Xf(e){h.map.view&&(h.map.view.colors=Br[e]||Br.dark,h.map.view.basemap==="offline"?h.map.view.setBasemap("offline").then(()=>{h.map.dirty=!0,pt=0}):h.map.view.recomputeGrid()),h.theme=e,localStorage.setItem("explore.theme",e),_n(h.styleConfig,!1),P("#theme").textContent=e==="dark"?"\u2600 Light":"\u263E Dark"}function hx(){P("#layout-kind").innerHTML=Eh.map(e=>`<option ${e===h.layout.kind?"selected":""}>${e}</option>`).join(""),P("#layout-kind").onchange=e=>{h.undo.push({kind:"layout",layout:{...h.layout}}),h.layout.kind=e.target.value,Et(),Be({full:!0})},P("#relayout").onclick=()=>Be({full:!0});for(let e of["incremental","animate"])P("#"+e).checked=!!h.layout[e],P("#"+e).onchange=n=>{h.layout[e]=n.target.checked,Et()};P("#layout-seed").value=h.layout.seed??1234,P("#layout-seed").onchange=e=>{h.layout.seed=Number(e.target.value)||1,Et(),Be({full:!0})},P("#layout-time").value=h.layout.timeProperty||"",P("#layout-time").onchange=e=>{h.layout.timeProperty=e.target.value.trim()||null,Et(),h.layout.kind==="timeline"&&Be({full:!0})},P("#layout-group").value=h.layout.groupBy||"",P("#layout-group").onchange=e=>{h.layout.groupBy=e.target.value.trim()||null,Et(),h.layout.kind==="community"&&Be({full:!0})},P("#spacing").value=h.layout.spacing,P("#spacing").oninput=e=>{h.layout.spacing=Number(e.target.value),Et()},P("#orientation").value=h.layout.orientation,P("#orientation").onchange=e=>{h.layout.orientation=e.target.value,Et(),en(),h.layout.kind==="hierarchy"&&Be({full:!0})},P("#edge-routing").value=h.layout.routing||"auto",P("#edge-routing").onchange=e=>{h.layout.routing=e.target.value,Et(),en()},P("#roots-from-selection").onclick=()=>{h.layout.roots=[...h.selected],Et(),oe(`Roots: ${h.layout.roots.length?h.layout.roots.join(", "):"auto"}`),["hierarchy","radial"].includes(h.layout.kind)&&Be({full:!0})},P("#theme").onclick=()=>Xf(h.theme==="dark"?"light":"dark"),P("#search").onkeydown=e=>{e.key==="Enter"&&(e.shiftKey?cl:pl)(e.target.value),e.key==="Escape"&&(e.target.value="",na())},P("#search-graph").onclick=()=>cl(P("#search").value),P("#pin").onclick=()=>{for(let e of h.selected)Za(e,!0);oe(`Pinned ${h.selected.size}`)},P("#unpin").onclick=()=>{for(let e of h.selected)Za(e,!1)},P("#expand").onclick=()=>h.selected.size&&Gr([...h.selected]),P("#more").onclick=()=>Xa&&Gr(Xa.ids,Xa.cursor),P("#collapse").onclick=()=>h.selected.size&&Hf([...h.selected]),P("#path").onclick=jf,P("#undo").onclick=Af,P("#legend").onclick=e=>{let n=e.target.closest(".legend-item");n&&(e.preventDefault(),Gf(n.dataset.type))},P("#time").oninput=ul,P("#live").onchange=e=>{h.live=e.target.checked,h.live&&(P("#time").value=1e3,ul()),st()},P("#style-edit").onclick=()=>{P("#style-dialog").showModal(),P("#style-json").value=JSON.stringify(h.styleConfig,null,2)},P("#style-apply").onclick=e=>{e.preventDefault();let n;try{n=JSON.parse(P("#style-json").value)}catch(t){P("#style-warnings").textContent="Not valid JSON: "+t.message;return}_n(n)},P("#style-reset").onclick=async e=>{e.preventDefault(),localStorage.removeItem("explore.style"),await If(),P("#style-json").value=JSON.stringify(h.styleConfig,null,2)},P("#style-download").onclick=e=>{e.preventDefault();let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(h.styleConfig,null,2)],{type:"application/json"})),n.download=`style-config.v${h.styleConfig.version}.json`,n.click()},document.addEventListener("keydown",e=>{e.target.matches("input, textarea")||(e.key==="Escape"&&na(),(e.ctrlKey||e.metaKey)&&e.key==="a"&&(e.preventDefault(),zf()),(e.ctrlKey||e.metaKey)&&e.key==="z"&&(e.preventDefault(),Af()),e.key==="/"&&(e.preventDefault(),P("#search").focus()))})}function Et(){localStorage.setItem("explore.layout",JSON.stringify(h.layout))}function Af(){let e=h.undo.pop();if(!e)return oe("Nothing to undo");e.kind==="layout"&&(h.layout=e.layout,Jf(),Et(),en(),Be({full:!0})),e.kind==="filter"&&(h.hiddenTypes=e.hiddenTypes,Re()),e.kind==="collapse"&&(h.collapsed=e.collapsed,Re()),e.kind==="hidden"&&(h.manualHidden=e.hidden,Re()),e.kind==="neighborhood"&&(h.neighborhood=e.neighborhood,Re())}function Vr({positions:e=!1}={}){let n=j.getCamera().getState(),t={version:1,layout:{...h.layout},positions:e?Object.fromEntries(B.filterNodes((a,i)=>Number.isFinite(i.x)).map(a=>[a,[+B.getNodeAttribute(a,"x").toFixed(3),+B.getNodeAttribute(a,"y").toFixed(3)]])):null,filters:{hiddenTypes:[...h.hiddenTypes],hiddenLinkTypes:[...h.hiddenEdgeTypes],where:h.where,neighborhood:h.neighborhood,hideIsolated:h.hideIsolated,hiddenIds:[...h.manualHidden||[]]},analysis:h.enc?Object.fromEntries(Object.entries(h.enc).filter(([,a])=>a).map(([a,i])=>[a,{algo:i.request.algo,params:i.request.params,scope:i.request.scopeKind}])):null,style:h.styleUrl?{url:h.styleUrl}:{inline:h.styleConfig},theme:h.theme,camera:{x:n.x,y:n.y,ratio:n.ratio,angle:n.angle||0},selection:[...h.selected],pinned:[...h.pinned],time:{live:h.live,cut:h.live?null:Number(P("#time").value)},processor:{size:h.pm.size,alerts:h.pm.alerts},map:Bh(Xr(),{mode:h.map.mode,camera:h.map.view?h.map.view.getCamera():h.map.camera||null})};return h.currentView?.state?.presenter&&(t.presenter=h.currentView.state.presenter),t}function fx(e=15e3){return new Promise(n=>{let t=setTimeout(n,e);Bf.push(()=>{clearTimeout(t),n()})})}var Yf=e=>new Promise(n=>setTimeout(n,e));function vl(e,n=!0){j.refresh();let t=e.map(l=>j.getNodeDisplayData(l)).filter(l=>l&&Number.isFinite(l.x));if(!t.length)return n?j.getCamera().reset({duration:400}):j.getCamera().setState({x:.5,y:.5,ratio:1,angle:0});let a=1/0,i=-1/0,r=1/0,o=-1/0;for(let l of t)a=Math.min(a,l.x),i=Math.max(i,l.x),r=Math.min(r,l.y),o=Math.max(o,l.y);let s={x:(a+i)/2,y:(r+o)/2,ratio:Math.max(.08,Math.min(1.2,Math.max(i-a,o-r)*1.25)),angle:0};return n?j.getCamera().animate(s,{duration:450}):j.getCamera().setState(s)}async function Zf(e,{animate:n=!0}={}){e=e||{};let t=e.theme&&e.theme!==h.theme;if(t&&(h.theme=e.theme,P("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark"),e.style?.url){let r=await me(e.style.url);_n(r,!1),h.styleUrl=e.style.url}else e.style?.inline?(_n(e.style.inline,!1),h.styleUrl=null):t&&_n(h.styleConfig,!1);let a=e.filters||{};h.hiddenTypes=new Set(a.hiddenTypes||[]),h.hiddenEdgeTypes=new Set(a.hiddenLinkTypes||[]),h.where=a.where||[],h.neighborhood=a.neighborhood||null,h.hideIsolated=!!a.hideIsolated,h.collapsed.clear(),h.pathIds=null,h.manualHidden&&(h.manualHidden=new Set(a.hiddenIds||[])),h.core&&(h.core.isolate=null,h.core.isolateLinks=null),e.processor&&(h.pm.size=e.processor.size!==!1,h.pm.alerts=e.processor.alerts!==!1,P("#pm-size").checked=h.pm.size,P("#pm-alerts").checked=h.pm.alerts,h.pm.enabled&&B.forEachNode(Je));for(let r of[...h.pinned])B.hasNode(r)&&(h.pinned.delete(r),Je(r));for(let r of e.pinned||[])B.hasNode(r)&&(h.pinned.add(r),Je(r));e.time&&(P("#time").value=e.time.live!==!1||e.time.cut==null?1e3:Math.min(999,e.time.cut),ul()),e.layout&&(h.layout={...bs,...e.layout},Jf()),h.selected=new Set((e.selection||[]).filter(r=>B.hasNode(r))),Re(),mt(),await Tx(e.map,{animate:n});let i=e.positions&&Object.keys(e.positions).length?e.positions:null;if(i){for(let[r,o]of Object.entries(i))B.hasNode(r)&&B.mergeNodeAttributes(r,{x:o[0],y:o[1],placed:!0});wt=null,h.metrics.layoutDeferred=!1,h.metrics.layoutDone=!0}else{let r=fx();Be({full:!0}),await r,h.layout.animate&&await Yf((h.layout.durationMs||400)+60)}j.refresh(),e.camera?n?await j.getCamera().animate(e.camera,{duration:450}):j.getCamera().setState(e.camera):await vl(e.fit==="selection"&&h.selected.size?[...h.selected]:B.filterNodes(r=>!j.getNodeState(r).isHidden),n),en(),jr(),ml(),h.core&&await gx(e.analysis)}async function gx(e){let n=h.enc.size||h.enc.color||h.enc.edge;h.enc={size:null,color:null,edge:null};let t=new Map;for(let[a,i]of Object.entries(e||{})){if(!i?.algo)continue;let r=JSON.stringify([i.algo,i.params||{},i.scope||"all"]);t.has(r)||t.set(r,{x:i,chs:[]}),t.get(r).chs.push(a)}for(let{x:a,chs:i}of t.values())await kt(a.algo,{params:a.params||{},scopeKind:a.scope||"all",channels:i});n&&!t.size&&(en(),Ha())}function Jf(){P("#layout-kind").value=h.layout.kind,P("#spacing").value=h.layout.spacing,P("#orientation").value=h.layout.orientation,P("#edge-routing").value=h.layout.routing||"auto",P("#incremental").checked=!!h.layout.incremental,P("#animate").checked=!!h.layout.animate,P("#layout-seed").value=h.layout.seed??1234,P("#layout-time").value=h.layout.timeProperty||"",P("#layout-group").value=h.layout.groupBy||""}var Qa={list:[],presentations:[]};async function tn(){let e=await me("/api/explore/views");Qa.list=e.views,Qa.presentations=e.presentations;let n=P("#view-list"),t=h.currentView?.id;return n.innerHTML=e.views.map(a=>`<option value="${ne(a.id)}" ${a.id===t?"selected":""} title="${ne(a.description||"")}">${ne(a.name)}</option>`).join(""),P("#views-empty").hidden=e.views.length>0,e}async function ei(e,{animate:n=!0,updateUrl:t=!0}={}){let a=await me(`/api/explore/views/${encodeURIComponent(e)}`);if(await Zf(a.state,{animate:n}),h.currentView=a,t&&!h.presenting){let i=new URL(location.href);i.searchParams.set("view",a.id),history.replaceState(null,"",i)}return P("#view-list").value=a.id,P("#view-current").textContent=a.name,document.body.dataset.view=a.id,a}async function Qf(e,{description:n="",positions:t=P("#view-positions").checked,id:a}={}){let i=await me("/api/explore/views",{id:a,name:e,description:n,state:Vr({positions:t})});return h.currentView=i.view,await tn(),P("#view-current").textContent=i.view.name,oe(`Saved view "${i.view.name}"`),i.view}async function eg(e=h.currentView?.id){if(!e)return oe("Load or save a view first");let n=await yl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{state:Vr({positions:P("#view-positions").checked})});return h.currentView=n.view,oe(`Updated "${n.view.name}"`),n.view}async function tg(e,n){let t=await yl("PUT",`/api/explore/views/${encodeURIComponent(e)}`,{name:n});return await tn(),h.currentView?.id===e&&(h.currentView=t.view,P("#view-current").textContent=n),t.view}async function ng(e){await yl("DELETE",`/api/explore/views/${encodeURIComponent(e)}`),h.currentView?.id===e&&(h.currentView=null,P("#view-current").textContent=""),await tn()}var ag=e=>`${location.origin}/explore?view=${encodeURIComponent(e)}`;async function yl(e,n,t){let a=await fetch(n,{method:e,headers:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),i=await a.json().catch(()=>({}));if(!a.ok)throw new Error(i.error||a.statusText);return i}function px(){let e=()=>P("#view-list").value||null;P("#view-list").ondblclick=()=>e()&&ei(e()).catch(n=>oe(n.message)),P("#view-load").onclick=()=>e()?ei(e()).catch(n=>oe(n.message)):oe("Pick a view"),P("#view-save").onclick=async()=>{let n=prompt("Name for this view",h.currentView?`${h.currentView.name} (copy)`:"");n&&await Qf(n).catch(t=>oe(t.message))},P("#view-update").onclick=()=>eg().catch(n=>oe(n.message)),P("#view-rename").onclick=async()=>{let n=e();if(!n)return;let t=prompt("New name",Qa.list.find(a=>a.id===n)?.name||"");t&&await tg(n,t).catch(a=>oe(a.message))},P("#view-delete").onclick=async()=>{let n=e();n&&confirm(`Delete view "${Qa.list.find(t=>t.id===n)?.name}"?`)&&await ng(n).catch(t=>oe(t.message))},P("#view-link").onclick=async()=>{let n=e()||h.currentView?.id;if(!n)return oe("Pick a view");let t=ag(n);try{await navigator.clipboard.writeText(t),oe("Link copied: "+t)}catch{prompt("Link to this view",t)}},P("#view-export").onclick=async()=>{let n=await me("/api/explore/views-export"),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),t.download="explore-views.json",t.click()},P("#view-import").onclick=()=>P("#view-import-file").click(),P("#view-import-file").onchange=async n=>{let t=n.target.files[0];if(t){try{let a=await me("/api/explore/views-import",{bundle:JSON.parse(await t.text()),mode:"merge"});await tn(),oe(`Imported ${a.added.length} new, ${a.updated.length} updated`)}catch(a){oe("Import failed: "+a.message)}n.target.value=""}},P("#present").onclick=()=>h.presenting?dl():bl(),document.addEventListener("keydown",n=>{if(!h.presenting||n.target.matches("input, textarea, select"))return;let t=n.key,a=!0;t==="ArrowRight"||t==="PageDown"||t===" "?hl(1):t==="ArrowLeft"||t==="PageUp"?hl(-1):t==="Home"?ti(0):t==="End"?ti((h.present?.viewIds.length||1)-1):t==="Escape"?dl():a=!1,a&&(n.preventDefault(),n.stopImmediatePropagation())},!0)}async function bl(e=ve.get("deck")){let n=await tn(),t=e&&n.presentations.find(i=>i.id===e)||n.presentations[0]||{id:"all",name:"All views",viewIds:n.views.map(i=>i.id)};h.presenting=!0,document.body.classList.add("presenting"),P("#present").textContent="Exit presenter",h.present={deck:t,viewIds:t.viewIds,i:-1},j.setSetting?.("labelDensity",.35),j.resize?.(),j.refresh();let a=h.currentView?t.viewIds.indexOf(h.currentView.id):-1;t.viewIds.length?await ti(a>=0?a:0):xl(),document.body.dataset.presenting="1"}function dl(){if(h.presenting=!1,document.body.classList.remove("presenting"),delete document.body.dataset.presenting,P("#present").textContent="Present",h.present=null,j.setSetting?.("labelDensity",.85),j.resize?.(),j.refresh(),h.currentView){let e=new URL(location.href);e.searchParams.delete("present"),e.searchParams.set("view",h.currentView.id),history.replaceState(null,"",e)}}var Cf=Promise.resolve();function hl(e){if(!h.present)return;let n=h.present.viewIds.length;return ti(Math.max(0,Math.min(n-1,h.present.i+e)))}function ti(e){return Cf=Cf.then(async()=>{!h.present||e===h.present.i||!h.present.viewIds[e]||(h.present.i=e,await ei(h.present.viewIds[e],{updateUrl:!1}).catch(n=>oe(n.message)),xl(),document.body.dataset.slide=String(e))})}function xl(){let e=h.currentView,n=e?.state?.presenter||{};P("#present-title").textContent=n.title||e?.name||h.styleConfig?.legend?.title||"Explore",P("#present-caption").textContent=n.caption||e?.description||"",P("#present-count").textContent=h.present?`${h.present.i+1} / ${h.present.viewIds.length}  \xB7  \u2190 \u2192 to step \xB7 Esc to exit`:"",P("#present-legend").innerHTML=mx()}function mx(){let e=new Map;B.forEachNode((c,u)=>{j.getNodeState(c).isHidden||e.set(u.type,(e.get(u.type)||0)+1)});let n=h.style.legend(e),t=h.symbols?.legend?.(e)||null,a=(t?.types||n).map(c=>`<div class="pl-item">${c.img?`<img class="pl-sym" src="${c.img}" alt="">`:`<span class="glyph ${c.shape}" style="--c:${c.color}"></span>`}<span>${ne(c.type)}</span><span class="pl-c">${e.get(c.type)??""}</span></div>`).join(""),i=new Map;B.forEachEdge((c,u)=>{j.getEdgeState(c).isHidden||i.set(u.item.type,(i.get(u.item.type)||0)+1)});let o=vx().filter(c=>i.has(c.type)).map(c=>`<div class="pl-item"><span class="pl-line${c.dash?" dashed":""}" style="--c:${c.color}"></span><span>${ne(c.label)}</span><span class="pl-c">${i.get(c.type).toLocaleString()}</span></div>`).join(""),s=(t?.modifiers||[]).map(c=>`<div class="pl-item"><img class="pl-sym" src="${c.img}" alt=""><span>${ne(c.label)}</span></div>`).join(""),l=h.symbols?.credits?.()||"";return`${a?`<h3>${ne(h.styleConfig?.legend?.title||"Types")}</h3>${a}`:""}${o?`<h3>${ne(h.styleConfig?.legend?.linksTitle||"Links")}</h3>${o}`:""}${s?`<h3>Modifiers</h3>${s}`:""}${l?`<p class="pl-credit">${ne(l)}</p>`:""}`}function vx(){let e=h.styleConfig||{},n=e.legend?.linkLabels||{};if(Array.isArray(e.legend?.links))return e.legend.links.map(i=>({type:i.type,label:i.label||i.type,color:h.style.linkStyle({kind:"link",type:i.type,properties:{}}).color,dash:!1}));let t=[],a=new Set;for(let i of e.rules||[]){let r=i.when?.type;if(i.when?.kind!=="link"||typeof r!="string"||a.has(r)||!i.apply?.color)continue;a.add(r);let o=h.style.linkStyle({kind:"link",type:r,properties:{}});t.push({type:r,label:n[r]||r,color:o.color,dash:o.dash!=="solid"})}return t}h.symbols={img:e=>ri.get(e)?.dataUrl||null,legend(e){let n=h.style.symbols;if(!n)return null;let t=h.style.legend(e).map(i=>({...i,img:i.symbol?h.symbols.img(i.symbol):null})),a=(h.styleConfig.symbols?.legend?.modifiers||[]).map(i=>({label:i.label,img:h.symbols.img(Ma({id:"",properties:{}},i.apply||{},n,i.fill||"#7A8599"))})).filter(i=>i.label);return{types:t,modifiers:a}},credits(){let e=h.style.symbols;if(!e)return"";let n=new Set([e.defaultSet]);for(let t of h.styleConfig.rules||[]){let a=t.apply?.glyph;typeof a=="string"&&a.includes("/")&&n.add(a.slice(0,a.lastIndexOf("/")))}return"Icons: "+[...n].filter(t=>e.sets[t]).map(t=>`${e.sets[t].name} (${e.sets[t].license})${e.sets[t].attribution?" \u2014 "+e.sets[t].attribution:""}`).join(", ")}};async function yx(){px(),await tn().catch(n=>console.warn("views",n));let e=ve.get("view");e&&await ei(e,{animate:!1}).catch(n=>{oe(`View "${e}": ${n.message}`),h.metrics.layoutDeferred&&Ba(h.map.mode).run&&Be({full:!0})}),await vg(),ve.get("present")==="1"&&await bl()}window.__explore={graph:B,store:ia,S:h,get renderer(){return j},core:Rr,applyVisibility:Re,applyHighlight:mt,searchView:pl,searchGraph:cl,expand:Gr,collapse:Hf,toggleType:Gf,setTheme:Xf,runLayout:Be,applyStyleConfig:_n,select:ta,clearSelection:na,neighborhood:cs,findPath:jf,pin:Za,captureState:Vr,applyViewState:Zf,loadView:ei,saveView:Qf,updateView:eg,renameView:tg,deleteView:ng,refreshViews:tn,enterPresenter:bl,exitPresenter:dl,stepSlide:hl,goSlide:ti,viewUrl:ag,views:Qa,fitCamera:vl,get atlas(){return ri}};async function Rf(){try{let e=[];B.forEachNode(r=>{e.length<2e4&&e.push(r)});let n=await me("/api/explore/processor/metrics",{ids:e}),t=h.pm.metrics;h.pm.metrics=n.metrics,h.pm.polls++;let a=new Set([...Object.keys(t),...Object.keys(n.metrics)].filter(r=>JSON.stringify(t[r])!==JSON.stringify(n.metrics[r])));a.forEach(Je),a.size&&j?.refresh();let i=n.stats?.job||{};P("#pm-status").textContent=`Flink ${i.flinkVersion||""} \xB7 ${i.status||"?"} \xB7 ${i.delivery||""} \xB7 ${Object.keys(n.metrics).length} nodes \xB7 ${n.alerts.length} alerts`}catch(e){P("#pm-status").textContent="processor: "+e.message}}async function bx(){if((await me("/api/explore/processor").catch(()=>({enabled:!1}))).enabled){h.pm.enabled=!0,P("#stream-metrics").hidden=!1;for(let n of["size","alerts"])P("#pm-"+n).onchange=t=>{h.pm[n]=t.target.checked,B.forEachNode(Je),j?.refresh()};await Rf(),setInterval(Rf,Number(ve.get("pmEvery"))||2e3)}}window.__explore.pm=h.pm;var ig=new Set(["RESOLVES_TO","POSSIBLY_SAME"]);function Sl(){let e=new Map;B.forEachEdge((n,t,a,i)=>{t.item?.type==="RESOLVES_TO"&&e.set(a,i)}),h.er.recEntity=e,h.er.dirty=!1}function rg(){for(let n of h.er.proj)B.hasEdge(n)&&B.dropEdge(n);if(h.er.proj.clear(),h.er.view!=="entities")return;let e=new Map;B.forEachEdge((n,t,a,i)=>{let r=t.item;if(!r||ig.has(r.type)||t.projected)return;let o=h.er.recEntity.get(a)||(B.getNodeAttribute(a,"item")?.type==="Entity"?a:null),s=h.er.recEntity.get(i)||(B.getNodeAttribute(i,"item")?.type==="Entity"?i:null);if(!o||!s||o===s||o===a&&s===i)return;let l=`proj:${r.type}:${o}>${s}`,c=e.get(l);c?c.n++:e.set(l,{ea:o,eb:s,type:r.type,n:1})});for(let[n,t]of e){if(!B.hasNode(t.ea)||!B.hasNode(t.eb))continue;let a={id:n,kind:"link",type:t.type,fromId:t.ea,toId:t.eb,label:t.n>1?`${t.type} \xD7${t.n}`:t.type,properties:{projected:!0,records:t.n},sources:[],version:1};B.addEdgeWithKey(n,t.ea,t.eb,{item:a,projected:!0}),h.er.proj.add(n),ii(n)}}function Or(e){h.er.view=e,h.er.dirty&&Sl(),rg(),Re(),j?.refresh();let n=new URL(location.href);e==="all"?n.searchParams.delete("er"):n.searchParams.set("er",e),history.replaceState(null,"",n);for(let t of document.querySelectorAll("#er-view button"))t.classList.toggle("active",t.dataset.v===e);og()}var sl=null;function xx(e){e.some(n=>n.upserts?.some(t=>ig.has(t.type)||t.type==="Entity")||n.removes?.length)&&(h.er.dirty=!0,!sl&&(sl=setTimeout(()=>{sl=null,Sl(),h.er.view==="entities"&&rg(),h.er.view!=="all"&&Re(),og()},300)))}function og(){let e=0,n=0,t=0;B.forEachNode((a,i)=>{i.item?.type==="Entity"&&(e++,i.item.properties?.recordCount>1&&n++)}),B.forEachEdge((a,i)=>{i.item?.type==="POSSIBLY_SAME"&&t++}),P("#er-status").textContent=`${h.er.recEntity.size} records \u2192 ${e} entities (${n} with 2+ records) \xB7 ${t} possible matches${h.er.engine?" \xB7 "+h.er.engine:""}`}var Fr=e=>e==null?"\u2013":`${(e*100).toFixed(e>=.9995?0:1)}%`;function Df(e,{values:n=!0}={}){if(!e?.length)return'<p class="muted small">No comparable features.</p>';let t=Math.max(1,...e.map(a=>Math.abs(a.weight)));return`<table class="er-why">${e.map(a=>`<tr title="${ne(a.level||"")}"><th>${ne(a.property)}</th><td class="er-bar"><span class="${a.weight>=0?"pos":"neg"}" style="width:${Math.round(Math.abs(a.weight)/t*100)}%"></span></td><td class="num">${a.weight>=0?"+":""}${Number(a.weight).toFixed(1)}</td></tr>
    ${n&&(a.a!=null||a.b!=null)?`<tr class="er-vals"><td></td><td colspan="2">${ne(a.a??"\u2205")} <span class="muted">vs</span> ${ne(a.b??"\u2205")}<br><span class="muted">${ne(a.level||"")}</span></td></tr>`:""}`).join("")}</table>`}async function sg(){if(!h.er.enabled)return;let e=++h.er.token,n=[...h.selected].filter(i=>B.hasNode(i)),t=document.createElement("div");t.id="er-panel",t.className="er-panel";let a=i=>{e===h.er.token&&(document.querySelector("#er-panel")?.remove(),t.innerHTML=i,P("#details").append(t))};try{if(n.length===2){let c=await me(`/api/explore/er/why?a=${encodeURIComponent(n[0])}&b=${encodeURIComponent(n[1])}`);return a(`<h3>Why: ${ne(c.decision)}</h3><p class="small">score <b>${Fr(c.score)}</b> \xB7 match \u2265 ${c.threshold} \xB7 possible \u2265 ${c.maybeThreshold}<br>${ne(c.matchKey||"")} \xB7 ${c.sameEntity?"same entity"+(c.viaChain?" (through other records)":""):"different entities"} \xB7 ${ne(c.engine||"")}</p>
        ${Df(c.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(c.prior||0).toFixed(1)} + \u03A3 weights = ${Number(c.matchWeight).toFixed(1)}.</p>`)}if(n.length!==1)return;let i=B.getNodeAttribute(n[0],"item");if(i.type!=="Entity"&&!h.er.recEntity.has(n[0]))return;let r=await me(`/api/explore/er/entity?id=${encodeURIComponent(n[0])}`),o=r.records.map(c=>`<tr class="er-rec" data-id="${ne(c.id)}"><td>${ne(c.dataSource)}</td><td>${ne(c.recordId)}</td><td>${ne(c.label)}</td><td class="num">${c.matchedWith?Fr(c.score):"\u2013"}</td><td class="small">${ne(c.matchKey||"")}</td></tr>`).join(""),s=r.possible.map(c=>`<li><a href="#" data-goto="${ne(c.entityId)}">${ne(c.label||c.entityId)}</a> ${Fr(c.score)} <span class="muted small">${ne(c.matchKey||"")}</span></li>`).join(""),l="";if(i.type!=="Entity"){let c=await me(`/api/explore/er/why?a=${encodeURIComponent(n[0])}`).catch(()=>null);c&&c.features&&(l=`<h4>Why this record is in the entity</h4><p class="small">matched with ${ne(c.b||"\u2013")} at <b>${Fr(c.score)}</b> ${ne(c.matchKey||"")}</p>${Df(c.features)}`)}a(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${ne(r.entity.id)}">${ne(r.entity.label)}</a> \xB7 ${ne(r.entity.entityType)} \xB7 <b>${r.entity.recordCount}</b> record${r.entity.recordCount===1?"":"s"} from ${r.entity.dataSources.map(ne).join(", ")}</p>
      ${l}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${o}</table>
      ${s?`<h4>Possible matches</h4><ul class="er-ps">${s}</ul>`:""}
      ${r.history?.length?`<h4>History</h4><ul class="small">${r.history.map(c=>`<li>${ne(c.at.slice(11,19))} ${ne(c.kind)}${c.absorbed?" \u2190 "+c.absorbed.length:""}${c.splitOff?" \u2192 "+c.splitOff.length+" split off":""}</li>`).join("")}</ul>`:""}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);for(let c of t.querySelectorAll("[data-goto]"))c.onclick=u=>{u.preventDefault();let d=c.dataset.goto;B.hasNode(d)&&(ta(d),zr(d))};for(let c of t.querySelectorAll(".er-rec"))c.onclick=()=>{let u=c.dataset.id;B.hasNode(u)&&(h.er.view==="entities"&&Or("all"),ta(u),zr(u))}}catch(i){a(`<p class="muted small">entity resolution: ${ne(i.message)}</p>`)}}async function Sx(){let e=await me("/api/explore/er/stats").catch(()=>null);if(e?.enabled){h.er.enabled=!0,h.er.engine=e.engine,P("#er-section").hidden=!1;for(let n of document.querySelectorAll("#er-view button"))n.onclick=()=>Or(n.dataset.v);P("#er-possible").onchange=n=>{h.er.possible=n.target.checked,Re(),j?.refresh()},Sl(),Or(h.er.view)}}window.__explore.setErView=Or;window.__explore.erDetails=sg;var Br={dark:{ocean:"#0f1722",land:"#1f2a37",border:"#3a4a5e",grid0:"#3b82f6",grid1:"#22d3ee",grid2:"#fde047",heat0:"#7c2d12",heat1:"#f97316",heat2:"#fef08a",gridLine:"rgba(255,255,255,0.35)",select:"#ff3ea5"},light:{ocean:"#dbe7f3",land:"#f6f4ef",border:"#a9b4c2",grid0:"#93c5fd",grid1:"#2563eb",grid2:"#1e1b4b",heat0:"#fed7aa",heat1:"#f97316",heat2:"#7f1d1d",gridLine:"rgba(0,0,0,0.35)",select:"#d6007a"}};function oi(e,n){let t=h.map.geo.get(e);if(t&&t.v===n.version&&t.it===n)return t.g;let a=Ts(n);return h.map.geo.set(e,{v:n.version,it:n,g:a}),a}function qr(){let e=[];return B.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let a=oi(n,t.item);a&&e.push({id:n,lat:a.lat,lon:a.lon})}),e}var pt=0;function nn(){let e=performance.now();if(e-pt<200)return;pt=e,h.map.dirty=!1;let n=[],t=new Map,a=Math.max(.45,Ff(B.order));B.forEachNode((r,o)=>{if(j.getNodeState(r).isHidden)return;let s=oi(r,o.item);s&&(t.set(r,s),n.push({id:r,lat:s.lat,lon:s.lon,color:o.color,border:o.borderColor,size:Math.max(2.5,Math.min(16,(o.size||6)*.75*a)),sym:o.symbol?o.symId:null,label:o.label||r}))});let i=[];h.map.links&&B.forEachEdge((r,o,s,l)=>{if(i.length>=3e4||j.getEdgeState(r).isHidden)return;let c=t.get(s),u=t.get(l);c&&u&&s!==l&&i.push({id:r,a:c,b:u,color:o.color,width:Math.max(.6,Math.min(4,o.size||1)),dashed:!!o.dashed})}),h.map.view.showLinks=h.map.links,h.map.view.setData(n,i),lg(),Tl(),ai()}function lg(){if(h.map.hlDirty=!1,!h.map.view)return;let e=h.hlSets||{nodes:new Set,edges:new Set};h.map.view.setHighlight({selected:new Set(h.selected),nodes:e.nodes,links:e.edges,any:e.nodes.size>0||h.selected.size>0});let n=[...h.selected].join(`
`);if(n!==h.map.lastSel&&(h.map.lastSel=n,h.selected.size===1&&performance.now()>(h.map.noRevealUntil||0))){let t=[...h.selected][0],a=B.hasNode(t)&&oi(t,B.getNodeAttribute(t,"item")),i=h.map.view.map;a&&i&&!i.getBounds().contains([a.lon,a.lat])&&i.easeTo({center:[a.lon,a.lat],duration:600})}}function Tl(){let e=h.map.view?.stats();e&&(P("#map-status").textContent=`${e.points.toLocaleString()} on map \xB7 ${e.links.toLocaleString()} links${e.grid.kind!=="none"?` \xB7 ${e.cells.toLocaleString()} ${e.grid.kind.toUpperCase()} cells`:""} \xB7 basemap ${e.basemap}${e.fellBack?" (online style unreachable)":""}`,st())}async function Kr(){return h.map.view?h.map.view:h.map.loading||=(async()=>{h.map.config||=await me("/api/explore/geo/config");let e="/explore/map.js",{createMap:n}=await import(e),t=await n({container:P("#map"),config:h.map.config,basemap:ve.get("basemap")||h.map.basemap||h.map.config.basemap,projection:h.map.projection,webgl:h.map.webgl!==!1,colors:Br[h.theme]||Br.dark,symbolUrl:a=>{let i=ri.cache.get(a);return i?.ready?i.dataUrl:null},onSelect:(a,i)=>a?ta(a,i):na(),onCellSelect:(a,i,r)=>{i||h.selected.clear();for(let o of a)B.hasNode(o)&&h.selected.add(o);h.pathIds=null,mt(),P("#map-cell").textContent=`${r.kind.toUpperCase()} ${r.cell}: ${r.count} node${r.count===1?"":"s"} selected`},onNotice:a=>{h.map.projection="flat",_l();let i=P("#layers-notice");i&&(P("#layers-notice-text").textContent=a,i.hidden=!1,gt())},onOsint:a=>mg(a),onConvergence:a=>Dx(a)});return t.onMove=()=>{document.body.dataset.mapMoved=String(Date.now())},t.uiWrong=!!h.core?.config?.scaleUiWrong,t.setClustering(h.map.cluster),h.map.view=t,t.setPoints(h.map.points),h.map.basemap=t.basemap,P("#map-basemap").value=ve.get("basemap")||h.map.config.basemap,t.setGrid(h.map.grid),h.map.dirty=!0,pt=0,nn(),h.map.camera?t.setCamera(h.map.camera):t.fitTo(qr()),document.body.dataset.mapReady="1",hg(),t})().catch(e=>{throw h.map.loading=null,oe("Map failed to load: "+e.message),e})}async function Tx(e,{animate:n=!1}={}){e=e||{mode:"graph"},h.map.noRevealUntil=performance.now()+2e3;let t=[],a=Ds({saved:e,url:{},webgl:h.map.webgl!==!1,warnings:t});h.map.layerWarnings=t;let i=P("#map-basemap")?.value;cg(a),h.map.camera=e.camera||null,kn(a.grid.kind,a.grid.resolution),e.mode&&e.mode!=="graph"?(await ni(e.mode),a.basemap&&a.basemap!==i&&(await h.map.view.setBasemap(a.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(h.map.projection),pt=0,nn(),e.camera?h.map.view.setCamera(e.camera,n):h.map.view.fitTo(qr(),n),n&&await Yf(500),h.map.heat&&await Wr()):await ni("graph"),st()}async function ni(e,{fit:n=!1}={}){["graph","map","split"].includes(e)||(e="graph"),h.map.mode=e,document.body.dataset.mode=e,e!=="map"&&h.metrics.layoutDeferred&&!h.metrics.layoutDone&&Be({full:!0}),h.scale&&rt();for(let t of document.querySelectorAll("#view-mode button"))t.classList.toggle("on",t.dataset.m===e);if(P("#map").hidden=e==="graph",P("#map-section").hidden=e==="graph",j?.resize?.(),j?.refresh(),e!=="graph"){let t=await Kr();t.resize(),h.map.dirty=!0,pt=0,nn(),n&&t.fitTo(qr())}}function kn(e,n){h.map.grid={kind:e,resolution:n??h.map.grid.resolution};let t={h3:[0,10],mgrs:[0,4]}[e];t&&(h.map.grid.resolution=Math.max(t[0],Math.min(t[1],h.map.grid.resolution)),P("#map-res").min=t[0],P("#map-res").max=t[1]),P("#map-grid").value=e,P("#map-res").value=h.map.grid.resolution,P("#map-res").disabled=e==="none",P("#map-res-label").textContent=e==="h3"?`res ${h.map.grid.resolution}`:e==="mgrs"?["100 km","10 km","1 km","100 m","10 m"][h.map.grid.resolution]:"",P("#map-cell").textContent="",h.map.view?.setGrid(h.map.grid),h.map.heat&&Wr(),Tl()}async function Wr(){if(!h.map.heat||!h.map.view||h.map.grid.kind!=="h3"){h.map.view?.setHeat(null,!1);return}try{let n=(await me(`/api/explore/geo/grid?kind=h3&res=${h.map.config.streamGeoResolution??h.map.grid.resolution}&stream=1&limit=1`)).stream||{};if(!n.available){P("#map-heat-status").textContent=n.reason||"no stream heat",h.map.view.setHeat(null,!1);return}h.map.heatData=n,h.map.view.setHeat({kind:"h3",resolution:n.resolution,counts:n.counts},!0),P("#map-heat-status").textContent=`Flink: ${Object.keys(n.counts).length} cells \xB7 ${n.events} events in the last ${n.windows} \xD7 ${Math.round(n.windowMs/1e3)} s windows (res ${n.resolution})`}catch(e){P("#map-heat-status").textContent="heat: "+e.message}}function _x(){for(let n of document.querySelectorAll("#view-mode button"))n.onclick=()=>ni(n.dataset.m,{fit:!h.map.view}).catch(()=>{});P("#map-grid").onchange=n=>{kn(n.target.value,n.target.value==="h3"?3:n.target.value==="mgrs"?0:void 0),gt()},P("#map-res").oninput=n=>{kn(h.map.grid.kind,Number(n.target.value)),gt()},P("#map-points").onchange=n=>{h.map.points=n.target.checked,h.map.view?.setPoints(h.map.points),gt(),st()},P("#map-cluster").checked=!!h.map.cluster,P("#map-cluster").onchange=n=>{h.map.cluster=n.target.checked,h.map.view?.setClustering(h.map.cluster),gt(),st()},P("#map-links").onchange=n=>{h.map.links=n.target.checked,h.map.dirty=!0,pt=0,gt(),st()},P("#map-fit").onclick=()=>h.map.view?.fitTo(h.selected.size?[...h.selected].map(n=>B.hasNode(n)&&oi(n,B.getNodeAttribute(n,"item"))).filter(Boolean):qr(),!0),P("#map-basemap").onchange=async n=>{await Kr(),await h.map.view.setBasemap(n.target.value),h.map.basemap=n.target.value,h.map.dirty=!0,pt=0,nn(),Tl(),gt()},P("#map-heat").onchange=n=>{h.map.heat=n.target.checked,h.map.heat&&h.map.grid.kind!=="h3"&&kn("h3",h.map.config?.streamGeoResolution??4),Wr(),gt(),st()};let e=P("#map-ports");e&&(e.onchange=n=>{h.map.ports=n.target.checked,gt(),st()}),setInterval(()=>{h.map.heat&&Wr()},Number(ve.get("heatEvery"))||2e3)}function si(){let e={};for(let n of Zt)n.origin==="external"&&n.kind==="toggle"&&(e[n.id]=!!document.getElementById(n.control)?.checked);return e}function Xr(){return{points:h.map.points!==!1,links:h.map.links!==!1,cluster:!!h.map.cluster,heat:!!h.map.heat,ports:!!h.map.ports,grid:{...h.map.grid},basemap:P("#map-basemap")?.value||h.map.basemap||"auto",projection:h.map.projection==="globe"?"globe":"flat",live:!!h.live,externalEnabled:h.map.externalEnabled!==!1,osint:si(),osintStatus:h.map.osintStatus}}function kx(){return{streamGeo:!!h.map.config?.streamGeo,portsLoaded:!!h.map.config?.portsDataset}}function cg(e){if(h.map.links=e.links!==!1,P("#map-links").checked=h.map.links,h.map.points=e.points!==!1,P("#map-points").checked=h.map.points,h.map.view?.setPoints(h.map.points),h.map.heat=!!e.heat,P("#map-heat").checked=h.map.heat,h.map.cluster=!!e.cluster,P("#map-cluster").checked=h.map.cluster,h.map.view?.setClustering(h.map.cluster),h.map.ports=!!e.ports,P("#map-ports")&&(P("#map-ports").checked=h.map.ports),e.osint)for(let[n,t]of Object.entries(e.osint)){let a=ws.get(n),i=a&&document.getElementById(a.control);i&&(i.checked=!!t)}e.basemap&&P("#map-basemap")&&(P("#map-basemap").value=e.basemap,h.map.basemap=e.basemap),h.map.projection=e.projection==="globe"?"globe":"flat",_l(),dg()}function _l(){let e=h.map.projection==="globe",n=P("#proj-flat"),t=P("#proj-globe");!n||!t||(n.setAttribute("aria-pressed",e?"false":"true"),t.setAttribute("aria-pressed",e?"true":"false"),n.classList.toggle("on",!e),t.classList.toggle("on",e))}function gt(){if(h.presenting||!location?.href)return;let e=Wh(location.href,Xr());e.pathname+e.search!==location.pathname+location.search&&history.replaceState(null,"",e.pathname+e.search+e.hash)}function st(){let e=h.map.view?.stats(),n=Xr(),t=kx();for(let a of Zt){let i=document.querySelector(`#layers-panel .layer-row[data-layer="${a.id}"]`);if(i&&i.dataset.available!=="0"){let u=Nh(a);i.dataset.search=u.search,i.title=u.title}let r=document.querySelector(`[data-fresh="${a.id}"]`),o=document.querySelector(`[data-count="${a.id}"]`),s=a.origin==="external"?h.map.osintStatus?.[a.id]:null,l=As(a,n),c=zh(a,{live:n.live,on:l,enabled:h.map.externalEnabled!==!1,fetchedAt:s?.fetchedAt??null,ttlMs:a.refreshMs,stale:!!s?.stale,error:s?.error||null});if(r&&(r.textContent=c||"",r.hidden=!c),i&&s){let u=[];s.upstream&&u.push(`Upstream: ${s.upstream}`),s.fetchedAt&&u.push(`Last fetch: ${s.fetchedAt}`),s.error&&u.push(`Last error: ${s.error}`),u.length&&(i.title=`${i.title.replace(/\.$/,"")}. ${u.join(". ")}.`)}if(o){let u=a.origin==="external"?Cs({entry:a,on:l,count:s?.count,truncated:!!s?.truncated}):Cs({entry:a,on:l,count:Gh(a,e)});o.textContent=u||"",o.hidden=!u}}for(let a of["streamgraph","public-osint","reference"]){let i=document.querySelector(`[data-oncount="${a}"]`);i&&(i.textContent=`${Fh(a,n,t)} on`)}}function ug(e){let n=String(e||"").trim().toLowerCase();for(let t of document.querySelectorAll("#layers-panel .layer-row")){if(t.dataset.available==="0"){t.hidden=!0;continue}t.hidden=n?!(t.dataset.search||t.textContent||"").toLowerCase().includes(n):!1}for(let t of document.querySelectorAll("#layers-panel [data-layer-extra]")){let a=document.querySelector(`#layers-panel .layer-row[data-layer="${t.dataset.layerExtra}"]`);t.hidden=!a||a.hidden||a.dataset.available==="0"}for(let t of document.querySelectorAll("#layers-panel .layer-group")){let a=[...t.querySelectorAll(".layer-row")].filter(i=>i.dataset.available!=="0");t.hidden=n?!a.some(i=>!i.hidden):!1}}function Ex(){st();let e=P("#layers-search");e&&(e.oninput=()=>ug(e.value));for(let l of document.querySelectorAll("#layers-panel .layer-group-h"))l.onclick=()=>{let c=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",c?"false":"true");let u=document.getElementById(l.getAttribute("aria-controls"));u&&(u.hidden=c)};let n=P("#proj-flat"),t=P("#proj-globe");n&&(n.onclick=()=>Pf("flat")),t&&(t.onclick=()=>Pf("globe"));let a=P("#layers-notice-dismiss");if(a&&(a.onclick=()=>{P("#layers-notice").hidden=!0}),t){let l=Uh({webgl:h.map.webgl!==!1,projection:h.map.projection});t.disabled=l.disabled,l.disabled&&(t.title=l.title)}for(let l of Zt){if(l.origin!=="external"||l.kind!=="toggle")continue;let c=document.getElementById(l.control);c&&(c.onchange=()=>{gt(),dg()})}let i=P("#convergence-toggle"),r=P("#convergence-res"),o=P("#convergence-graph"),s=()=>{Rx().catch(()=>{})};i&&(i.onchange=s),r&&(r.onchange=s),o&&(o.onchange=s)}var Lf=0;async function dg(){let e=++Lf,n=P("#osint-disabled");if(h.map.externalEnabled===!1){n&&(n.hidden=!1),ai();return}let t=si();for(let a of Zt)if(!(a.origin!=="external"||a.kind!=="toggle")){if(!t[a.id]){h.map.view?.setOsint(a.id,[]);continue}try{let r=await(await fetch(`/api/explore/osint/${a.id}`)).json();if(e!==Lf)return;if(r.freshness==="disabled"||r.error==="disabled"){h.map.externalEnabled=!1,n&&(n.hidden=!1,n.textContent=r.message||Ch);return}h.map.osintStatus[a.id]=r,h.map.view&&h.map.view.setOsint(a.id,_r(r.items||[],h.timeCut))}catch(i){h.map.osintStatus[a.id]={freshness:"error",error:i.message,count:0,items:[],stale:!1}}}kl(),st(),ai()}function hg(){let e=si();for(let n of Zt){if(n.origin!=="external"||!e[n.id])continue;let t=h.map.osintStatus?.[n.id];t&&h.map.view&&h.map.view.setOsint(n.id,_r(t.items||[],h.timeCut))}kl(),ai()}function wx(e,n){return(h.map.osintStatus?.[e]?.items||[]).find(t=>t.itemId===n)||null}function kl(){let e=P("#osint-list");if(!e)return;let n=Lh(h.map.osintStatus,{toggled:si(),timeCut:h.timeCut});if(!n.sections.length){e.hidden=!0,e.replaceChildren();return}e.hidden=!1,jh(e,{sections:n.sections.map(t=>({...t,items:t.items.map(a=>({...a,full:wx(t.id,a.itemId)||{...a,layerId:t.id}}))})),picked:h.osintPick,onToggle:(t,a)=>{a?h.osintPick.add(t):h.osintPick.delete(t),kl()},onOpen:t=>mg(t),onExtract:t=>fg(t)})}async function fg(e){let n=e?.length?e:Ms(h.osintPick);if(!n.length||n.length>10){oe("Select 1 to 10 OSINT items");return}try{await me("/api/explore/osint/extract",{items:n}),await gg(),oe(`Staged ${n.length} OSINT item${n.length===1?"":"s"} for review`)}catch(t){oe(t.message)}}async function gg(){let e=P("#osint-extract-drawer");if(!e)return;let n=await me("/api/explore/osint/extracts");e.hidden=!1,Vh(e,n,async t=>{try{let a=await me("/api/explore/osint/extracts/review",t);t.decision==="accept"&&await Ax(a),await gg()}catch(a){oe(a.message)}})}async function Ax(e){if(h.sessionId)try{gl(await me(`/api/explore/session/${h.sessionId}/resync`,{}))}catch{}h.map.view&&(pt=0,nn());let n=e?.entities?.length||0;oe(n?`Accepted ${n} ${n===1?"entity":"entities"} into the graph`:"Accepted into the graph")}function El(){return!!P("#convergence-toggle")?.checked}function Cx(){if(!P("#convergence-graph")?.checked||!j?.getNodeState)return[];let e=[];return B.forEachNode((n,t)=>{if(j.getNodeState(n).isHidden)return;let a=oi(n,t.item);if(!a)return;let i=Hr(t.item);e.push({itemId:n,title:Kn(t.item),time:i==null?null:new Date(i).toISOString(),lat:a.lat,lon:a.lon,origin:"own"})}),e}async function Rx(){El()&&!h.map.view&&await Kr(),ai()}function ai(){if(!El()){if(!h.map.convergenceDrawn&&!h.map.convergenceCell)return;h.map.convergence={flags:[],ran:!1},h.map.convergenceCell=null,h.map.convergenceSig=null,h.map.convergenceDrawn&&(h.map.view?.setConvergence([]),h.map.convergenceDrawn=!1),Ur();return}let n=h.map.view;if(!n?.evaluateConvergence)return;let t=si(),a=h.map.externalEnabled!==!1,i={},r={};for(let[l,c]of Object.entries(h.map.osintStatus||{}))r[l]=c?.items||[];for(let[l,c]of Object.entries(t))i[l]=a&&c===!0;let o=n.evaluateConvergence({on:!0,byLayer:r,enabled:i,graphNodes:Cx(),includeGraph:!!P("#convergence-graph")?.checked,resolution:Number(P("#convergence-res")?.value),now:Date.now(),timeCut:h.timeCut,sliderStart:h.timeCut==null?null:Ya}),s=(o.flags||[]).map(l=>`${l.cell}:${l.priority}:${l.score}:${l.eventCount}:${(l.groups||[]).map(c=>c.items.map(u=>`${u.itemId}:${u.time}:${u.title}`).join(",")).join(";")}`).join("|");h.map.convergence=o,h.map.convergenceDrawn=!0,s!==h.map.convergenceSig&&(h.map.convergenceSig=s,n.setConvergence(o.flags),h.map.convergenceCell&&!o.flags.some(l=>l.cell===h.map.convergenceCell)&&(h.map.convergenceCell=null),Ur(),wl())}function Ur(){let e=P("#convergence-list"),n=document.querySelector('[data-oncount="convergence"]'),t=El(),a=t?h.map.convergence?.flags||[]:[];if(n&&(n.textContent=t?`${a.length} flagged`:"off"),!e)return;if(e.replaceChildren(),!t){e.hidden=!0,pg();return}if(e.hidden=!1,!a.length){let r=document.createElement("p");r.className="muted",r.textContent="No flagged cells",e.append(r);return}let i=document.createElement("ul");for(let r of a){let o=document.createElement("li"),s=document.createElement("button");s.type="button",s.className="convergence-row",s.textContent=`${r.priority} \xB7 score ${r.score} \xB7 ${r.cell}`,h.map.convergenceCell===r.cell&&s.setAttribute("aria-current","true"),s.onclick=()=>{h.map.convergenceCell=r.cell,Ur(),wl()},o.append(s),i.append(o)}e.append(i)}function pg(){let e=P("#convergence-card");e&&(e.hidden=!0,e.replaceChildren())}function Dx(e){h.map.convergenceCell=e,Ur(),wl()}function wl(){let e=P("#convergence-card"),n=(h.map.convergence?.flags||[]).find(r=>r.cell===h.map.convergenceCell);if(!e||!n||!h.map.view?.describeConvergence){n||pg();return}let t=h.map.view.describeConvergence(n);e.hidden=!1,e.replaceChildren();let a=document.createElement("strong");a.textContent=`H3 ${t.cell}`;let i=document.createElement("p");if(i.textContent=`${t.priority} \xB7 score ${t.score}`,e.append(a,i),t.externalLabel){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.externalLabel,e.append(r)}if(t.trust){let r=document.createElement("p");r.className="osint-untrusted",r.textContent=t.trust,e.append(r)}for(let r of t.groups||[]){let o=document.createElement("p");o.textContent=r.label,e.append(o);let s=document.createElement("ul");for(let l of r.items||[]){let c=document.createElement("li");if(c.textContent=[l.title,l.time].filter(Boolean).join(" \xB7 "),l.locationLabel){let u=document.createElement("div");u.className="osint-approximate",u.textContent=l.locationLabel,c.append(u)}s.append(c)}e.append(s)}}function mg(e){let n=Dh(e,h.selected).card,t=P("#osint-card");if(!t)return;t.hidden=!1,t.replaceChildren();let a=document.createElement("strong");a.textContent=n.title;let i=document.createElement("p");i.textContent=[n.provider,n.time,n.license,n.attribution].filter(Boolean).join(" \xB7 ");let r=document.createElement("p");if(r.className="osint-untrusted",r.textContent=n.label,t.append(a,i,r),n.locationLabel){let s=document.createElement("p");s.className="osint-approximate",s.textContent=n.locationLabel,t.append(s)}if(n.link){let s=document.createElement("a");s.href=n.link,s.target="_blank",s.rel="noreferrer noopener",s.textContent=n.link,t.append(s)}let o=P("#osint-extract-beside");o&&e?.layerId&&e?.itemId&&(o.hidden=!1,o.onclick=()=>fg([{layerId:e.layerId,itemId:e.itemId}]))}async function Pf(e){e==="globe"&&h.map.webgl===!1||(h.map.projection=e==="globe"?"globe":"flat",_l(),h.map.view&&h.map.view.setProjectionMode(h.map.projection),gt())}async function vg(){if(!h.map.urlPending)return;h.map.urlPending=!1;let e=Rs(ve);if(!e.hasLayers&&e.proj==null)return;let n=[],t=Ds({saved:Xr(),url:e,webgl:h.map.webgl!==!1,warnings:n});ve.get("res")!=null&&t.grid.kind!=="none"&&Number.isFinite(Number(ve.get("res")))&&(t.grid.resolution=Number(ve.get("res"))),h.map.layerWarnings=n;let a=P("#map-basemap")?.value;cg(t),kn(t.grid.kind,t.grid.resolution),h.map.view&&(t.basemap&&t.basemap!==a&&(await h.map.view.setBasemap(t.basemap),h.map.basemap=h.map.view.basemap),h.map.view.setProjectionMode(t.projection),h.map.dirty=!0,pt=0,nn()),st()}async function Lx(){if(h.map.webgl=$h(),_x(),Ex(),Hh().catch(()=>{}),h.map.config=await me("/api/explore/geo/config").catch(()=>null),h.map.config?.streamGeo&&(P("#map-heat-row").hidden=!1,P("#map-heat-row").dataset.available="1"),h.map.config?.portsDataset){let n=P("#map-ports-row");n&&(n.hidden=!1,n.dataset.available="1")}let e=Rs(ve);if(h.map.urlPending=e.hasLayers||e.proj!=null,!e.hasLayers){let n=ve.get("grid");n&&["h3","mgrs","none"].includes(n)?h.map.grid={kind:n,resolution:Number(ve.get("res")??(n==="mgrs"?0:3))}:h.map.config?.defaultGrid&&h.map.mode!=="graph"&&(h.map.grid={...h.map.config.defaultGrid})}kn(h.map.grid.kind,h.map.grid.resolution),ve.get("view")||await vg(),h.map.mode!=="graph"?await ni(h.map.mode,{fit:!0}):document.body.dataset.mode="graph",st(),ug(P("#layers-search")?.value||"")}window.__explore.setMapMode=ni;window.__explore.setGrid=kn;window.__explore.ensureMap=Kr;window.__explore.mapSync=()=>{pt=0,nn()};Object.defineProperty(window.__explore,"mapView",{get:()=>h.map.view});(async function(){await If(),P("#theme").textContent=h.theme==="dark"?"\u2600 Light":"\u263E Dark",fl(),hx();let n=await me("/api/explore/core/config").catch(()=>null);Os({config:n,S:h,graph:B,store:ia,api:me,toast:oe,setStatus:aa,addItems:Ja,applyVisibility:Re,applyHighlight:mt,restyleNode:Je,restyleEdge:ii,restyleAll:en,select:ta,clearSelection:na,selectAllVisible:zf,pin:Za,fitCamera:vl,focusNode:zr,runLayout:Be,captureState:Vr,refreshViews:()=>tn(),renderer:()=>j,label:a=>Kn(B.getNodeAttribute(a,"item"))}),hf({config:n,S:h,graph:B,api:me,toast:oe,setStatus:aa,applyVisibility:Re,addItems:Ja,animateTo:Uf,renderer:()=>j,core:Rr}),window.__explore.scale=Lr;let t=ve.get("scope")||n?.scope||"auto";if(h.core.scope=t==="focus"||t==="auto"&&n&&n.counts.nodes>n.fullSnapshotMax?"focus":"full",document.body.dataset.scope=h.core.scope,await lx(),h.core.scope==="focus"){let a=ve.get("seeds")?.split(",").filter(Boolean)||[];a.length?await Ze(a,{hops:Number(ve.get("hops")||1),maxNodes:Number(ve.get("max")||P("#expand-limit").value||500),quiet:!0}):oe(`Large graph (${n?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`),Ua()}(h.scale.mode==="on"||h.scale.mode==="auto"&&(h.core.scope==="focus"||B.order>h.scale.autoAbove))&&await qa(),Qn(),h.scale.bundle.on&&Mr(!0),bx().catch(a=>console.warn("processor overlay",a)),await Sx().catch(a=>console.warn("entity resolution",a)),requestAnimationFrame(Kf),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.metrics.firstFrameAt=performance.now()})),h.metrics.readyAt=performance.now(),document.body.dataset.ready="1",await Lx().catch(a=>console.warn("map",a)),document.body.dataset.mapInit="1",await yx(),document.body.dataset.viewsReady="1"})().catch(e=>{console.error(e),oe("Failed to start: "+e.message)});
/*! For license information please see explore.js.LEGAL.txt */
//# sourceMappingURL=explore.js.map
