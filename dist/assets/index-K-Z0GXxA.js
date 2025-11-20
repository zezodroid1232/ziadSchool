(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&a(h)}).observe(document,{childList:!0,subtree:!0});function i(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=i(o);fetch(o.href,c)}})();function Uv(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Lh={exports:{}},tl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $y;function ew(){if($y)return tl;$y=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(a,o,c){var h=null;if(c!==void 0&&(h=""+c),o.key!==void 0&&(h=""+o.key),"key"in o){c={};for(var f in o)f!=="key"&&(c[f]=o[f])}else c=o;return o=c.ref,{$$typeof:s,type:a,key:h,ref:o!==void 0?o:null,props:c}}return tl.Fragment=e,tl.jsx=i,tl.jsxs=i,tl}var Zy;function tw(){return Zy||(Zy=1,Lh.exports=ew()),Lh.exports}var g=tw(),zh={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jy;function nw(){if(Jy)return oe;Jy=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),E=Symbol.iterator;function M(w){return w===null||typeof w!="object"?null:(w=E&&w[E]||w["@@iterator"],typeof w=="function"?w:null)}var j={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,Y={};function ae(w,L,q){this.props=w,this.context=L,this.refs=Y,this.updater=q||j}ae.prototype.isReactComponent={},ae.prototype.setState=function(w,L){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,L,"setState")},ae.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function le(){}le.prototype=ae.prototype;function re(w,L,q){this.props=w,this.context=L,this.refs=Y,this.updater=q||j}var ue=re.prototype=new le;ue.constructor=re,G(ue,ae.prototype),ue.isPureReactComponent=!0;var Ze=Array.isArray;function H(){}var P={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function Ce(w,L,q){var Q=q.ref;return{$$typeof:s,type:w,key:L,ref:Q!==void 0?Q:null,props:q}}function Ne(w,L){return Ce(w.type,L,w.props)}function qe(w){return typeof w=="object"&&w!==null&&w.$$typeof===s}function Ue(w){var L={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(q){return L[q]})}var It=/\/+/g;function Je(w,L){return typeof w=="object"&&w!==null&&w.key!=null?Ue(""+w.key):L.toString(36)}function Et(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(H,H):(w.status="pending",w.then(function(L){w.status==="pending"&&(w.status="fulfilled",w.value=L)},function(L){w.status==="pending"&&(w.status="rejected",w.reason=L)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function I(w,L,q,Q,O){var F=typeof w;(F==="undefined"||F==="boolean")&&(w=null);var Z=!1;if(w===null)Z=!0;else switch(F){case"bigint":case"string":case"number":Z=!0;break;case"object":switch(w.$$typeof){case s:case e:Z=!0;break;case v:return Z=w._init,I(Z(w._payload),L,q,Q,O)}}if(Z)return O=O(w),Z=Q===""?"."+Je(w,0):Q,Ze(O)?(q="",Z!=null&&(q=Z.replace(It,"$&/")+"/"),I(O,L,q,"",function(Lt){return Lt})):O!=null&&(qe(O)&&(O=Ne(O,q+(O.key==null||w&&w.key===O.key?"":(""+O.key).replace(It,"$&/")+"/")+Z)),L.push(O)),1;Z=0;var ce=Q===""?".":Q+":";if(Ze(w))for(var Te=0;Te<w.length;Te++)Q=w[Te],F=ce+Je(Q,Te),Z+=I(Q,L,q,F,O);else if(Te=M(w),typeof Te=="function")for(w=Te.call(w),Te=0;!(Q=w.next()).done;)Q=Q.value,F=ce+Je(Q,Te++),Z+=I(Q,L,q,F,O);else if(F==="object"){if(typeof w.then=="function")return I(Et(w),L,q,Q,O);throw L=String(w),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.")}return Z}function V(w,L,q){if(w==null)return w;var Q=[],O=0;return I(w,Q,"","",function(F){return L.call(q,F,O++)}),Q}function J(w){if(w._status===-1){var L=w._result;L=L(),L.then(function(q){(w._status===0||w._status===-1)&&(w._status=1,w._result=q)},function(q){(w._status===0||w._status===-1)&&(w._status=2,w._result=q)}),w._status===-1&&(w._status=0,w._result=L)}if(w._status===1)return w._result.default;throw w._result}var we=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var L=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(L))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},Ie={map:V,forEach:function(w,L,q){V(w,function(){L.apply(this,arguments)},q)},count:function(w){var L=0;return V(w,function(){L++}),L},toArray:function(w){return V(w,function(L){return L})||[]},only:function(w){if(!qe(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return oe.Activity=b,oe.Children=Ie,oe.Component=ae,oe.Fragment=i,oe.Profiler=o,oe.PureComponent=re,oe.StrictMode=a,oe.Suspense=m,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,oe.__COMPILER_RUNTIME={__proto__:null,c:function(w){return P.H.useMemoCache(w)}},oe.cache=function(w){return function(){return w.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(w,L,q){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Q=G({},w.props),O=w.key;if(L!=null)for(F in L.key!==void 0&&(O=""+L.key),L)!$.call(L,F)||F==="key"||F==="__self"||F==="__source"||F==="ref"&&L.ref===void 0||(Q[F]=L[F]);var F=arguments.length-2;if(F===1)Q.children=q;else if(1<F){for(var Z=Array(F),ce=0;ce<F;ce++)Z[ce]=arguments[ce+2];Q.children=Z}return Ce(w.type,O,Q)},oe.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:c,_context:w},w},oe.createElement=function(w,L,q){var Q,O={},F=null;if(L!=null)for(Q in L.key!==void 0&&(F=""+L.key),L)$.call(L,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(O[Q]=L[Q]);var Z=arguments.length-2;if(Z===1)O.children=q;else if(1<Z){for(var ce=Array(Z),Te=0;Te<Z;Te++)ce[Te]=arguments[Te+2];O.children=ce}if(w&&w.defaultProps)for(Q in Z=w.defaultProps,Z)O[Q]===void 0&&(O[Q]=Z[Q]);return Ce(w,F,O)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(w){return{$$typeof:f,render:w}},oe.isValidElement=qe,oe.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:J}},oe.memo=function(w,L){return{$$typeof:_,type:w,compare:L===void 0?null:L}},oe.startTransition=function(w){var L=P.T,q={};P.T=q;try{var Q=w(),O=P.S;O!==null&&O(q,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(H,we)}catch(F){we(F)}finally{L!==null&&q.types!==null&&(L.types=q.types),P.T=L}},oe.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},oe.use=function(w){return P.H.use(w)},oe.useActionState=function(w,L,q){return P.H.useActionState(w,L,q)},oe.useCallback=function(w,L){return P.H.useCallback(w,L)},oe.useContext=function(w){return P.H.useContext(w)},oe.useDebugValue=function(){},oe.useDeferredValue=function(w,L){return P.H.useDeferredValue(w,L)},oe.useEffect=function(w,L){return P.H.useEffect(w,L)},oe.useEffectEvent=function(w){return P.H.useEffectEvent(w)},oe.useId=function(){return P.H.useId()},oe.useImperativeHandle=function(w,L,q){return P.H.useImperativeHandle(w,L,q)},oe.useInsertionEffect=function(w,L){return P.H.useInsertionEffect(w,L)},oe.useLayoutEffect=function(w,L){return P.H.useLayoutEffect(w,L)},oe.useMemo=function(w,L){return P.H.useMemo(w,L)},oe.useOptimistic=function(w,L){return P.H.useOptimistic(w,L)},oe.useReducer=function(w,L,q){return P.H.useReducer(w,L,q)},oe.useRef=function(w){return P.H.useRef(w)},oe.useState=function(w){return P.H.useState(w)},oe.useSyncExternalStore=function(w,L,q){return P.H.useSyncExternalStore(w,L,q)},oe.useTransition=function(){return P.H.useTransition()},oe.version="19.2.0",oe}var e0;function qf(){return e0||(e0=1,zh.exports=nw()),zh.exports}var W=qf();const iw=Uv(W);var Hh={exports:{}},nl={},Bh={exports:{}},Ph={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function sw(){return t0||(t0=1,(function(s){function e(I,V){var J=I.length;I.push(V);e:for(;0<J;){var we=J-1>>>1,Ie=I[we];if(0<o(Ie,V))I[we]=V,I[J]=Ie,J=we;else break e}}function i(I){return I.length===0?null:I[0]}function a(I){if(I.length===0)return null;var V=I[0],J=I.pop();if(J!==V){I[0]=J;e:for(var we=0,Ie=I.length,w=Ie>>>1;we<w;){var L=2*(we+1)-1,q=I[L],Q=L+1,O=I[Q];if(0>o(q,J))Q<Ie&&0>o(O,q)?(I[we]=O,I[Q]=J,we=Q):(I[we]=q,I[L]=J,we=L);else if(Q<Ie&&0>o(O,J))I[we]=O,I[Q]=J,we=Q;else break e}}return V}function o(I,V){var J=I.sortIndex-V.sortIndex;return J!==0?J:I.id-V.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var h=Date,f=h.now();s.unstable_now=function(){return h.now()-f}}var m=[],_=[],v=1,b=null,E=3,M=!1,j=!1,G=!1,Y=!1,ae=typeof setTimeout=="function"?setTimeout:null,le=typeof clearTimeout=="function"?clearTimeout:null,re=typeof setImmediate<"u"?setImmediate:null;function ue(I){for(var V=i(_);V!==null;){if(V.callback===null)a(_);else if(V.startTime<=I)a(_),V.sortIndex=V.expirationTime,e(m,V);else break;V=i(_)}}function Ze(I){if(G=!1,ue(I),!j)if(i(m)!==null)j=!0,H||(H=!0,Ue());else{var V=i(_);V!==null&&Et(Ze,V.startTime-I)}}var H=!1,P=-1,$=5,Ce=-1;function Ne(){return Y?!0:!(s.unstable_now()-Ce<$)}function qe(){if(Y=!1,H){var I=s.unstable_now();Ce=I;var V=!0;try{e:{j=!1,G&&(G=!1,le(P),P=-1),M=!0;var J=E;try{t:{for(ue(I),b=i(m);b!==null&&!(b.expirationTime>I&&Ne());){var we=b.callback;if(typeof we=="function"){b.callback=null,E=b.priorityLevel;var Ie=we(b.expirationTime<=I);if(I=s.unstable_now(),typeof Ie=="function"){b.callback=Ie,ue(I),V=!0;break t}b===i(m)&&a(m),ue(I)}else a(m);b=i(m)}if(b!==null)V=!0;else{var w=i(_);w!==null&&Et(Ze,w.startTime-I),V=!1}}break e}finally{b=null,E=J,M=!1}V=void 0}}finally{V?Ue():H=!1}}}var Ue;if(typeof re=="function")Ue=function(){re(qe)};else if(typeof MessageChannel<"u"){var It=new MessageChannel,Je=It.port2;It.port1.onmessage=qe,Ue=function(){Je.postMessage(null)}}else Ue=function(){ae(qe,0)};function Et(I,V){P=ae(function(){I(s.unstable_now())},V)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return E},s.unstable_next=function(I){switch(E){case 1:case 2:case 3:var V=3;break;default:V=E}var J=E;E=V;try{return I()}finally{E=J}},s.unstable_requestPaint=function(){Y=!0},s.unstable_runWithPriority=function(I,V){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var J=E;E=I;try{return V()}finally{E=J}},s.unstable_scheduleCallback=function(I,V,J){var we=s.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?we+J:we):J=we,I){case 1:var Ie=-1;break;case 2:Ie=250;break;case 5:Ie=1073741823;break;case 4:Ie=1e4;break;default:Ie=5e3}return Ie=J+Ie,I={id:v++,callback:V,priorityLevel:I,startTime:J,expirationTime:Ie,sortIndex:-1},J>we?(I.sortIndex=J,e(_,I),i(m)===null&&I===i(_)&&(G?(le(P),P=-1):G=!0,Et(Ze,J-we))):(I.sortIndex=Ie,e(m,I),j||M||(j=!0,H||(H=!0,Ue()))),I},s.unstable_shouldYield=Ne,s.unstable_wrapCallback=function(I){var V=E;return function(){var J=E;E=V;try{return I.apply(this,arguments)}finally{E=J}}}})(Ph)),Ph}var n0;function aw(){return n0||(n0=1,Bh.exports=sw()),Bh.exports}var qh={exports:{}},At={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i0;function rw(){if(i0)return At;i0=1;var s=qf();function e(m){var _="https://react.dev/errors/"+m;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,_,v){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:b==null?null:""+b,children:m,containerInfo:_,implementation:v}}var h=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(m,_){if(m==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,At.createPortal=function(m,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return c(m,_,null,v)},At.flushSync=function(m){var _=h.T,v=a.p;try{if(h.T=null,a.p=2,m)return m()}finally{h.T=_,a.p=v,a.d.f()}},At.preconnect=function(m,_){typeof m=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,a.d.C(m,_))},At.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},At.preinit=function(m,_){if(typeof m=="string"&&_&&typeof _.as=="string"){var v=_.as,b=f(v,_.crossOrigin),E=typeof _.integrity=="string"?_.integrity:void 0,M=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?a.d.S(m,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:b,integrity:E,fetchPriority:M}):v==="script"&&a.d.X(m,{crossOrigin:b,integrity:E,fetchPriority:M,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},At.preinitModule=function(m,_){if(typeof m=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=f(_.as,_.crossOrigin);a.d.M(m,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0})}}else _==null&&a.d.M(m)},At.preload=function(m,_){if(typeof m=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,b=f(v,_.crossOrigin);a.d.L(m,v,{crossOrigin:b,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},At.preloadModule=function(m,_){if(typeof m=="string")if(_){var v=f(_.as,_.crossOrigin);a.d.m(m,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0})}else a.d.m(m)},At.requestFormReset=function(m){a.d.r(m)},At.unstable_batchedUpdates=function(m,_){return m(_)},At.useFormState=function(m,_,v){return h.H.useFormState(m,_,v)},At.useFormStatus=function(){return h.H.useHostTransitionStatus()},At.version="19.2.0",At}var s0;function lw(){if(s0)return qh.exports;s0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),qh.exports=rw(),qh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a0;function ow(){if(a0)return nl;a0=1;var s=aw(),e=qf(),i=lw();function a(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,r=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(r=n.return),t=n.return;while(t)}return n.tag===3?r:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function f(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(a(188))}function _(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(a(188));return n!==t?null:t}for(var r=t,l=n;;){var u=r.return;if(u===null)break;var d=u.alternate;if(d===null){if(l=u.return,l!==null){r=l;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===r)return m(u),t;if(d===l)return m(u),n;d=d.sibling}throw Error(a(188))}if(r.return!==l.return)r=u,l=d;else{for(var p=!1,y=u.child;y;){if(y===r){p=!0,r=u,l=d;break}if(y===l){p=!0,l=u,r=d;break}y=y.sibling}if(!p){for(y=d.child;y;){if(y===r){p=!0,r=d,l=u;break}if(y===l){p=!0,l=d,r=u;break}y=y.sibling}if(!p)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var b=Object.assign,E=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),ae=Symbol.for("react.profiler"),le=Symbol.for("react.consumer"),re=Symbol.for("react.context"),ue=Symbol.for("react.forward_ref"),Ze=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),Ce=Symbol.for("react.activity"),Ne=Symbol.for("react.memo_cache_sentinel"),qe=Symbol.iterator;function Ue(t){return t===null||typeof t!="object"?null:(t=qe&&t[qe]||t["@@iterator"],typeof t=="function"?t:null)}var It=Symbol.for("react.client.reference");function Je(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===It?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ae:return"Profiler";case Y:return"StrictMode";case Ze:return"Suspense";case H:return"SuspenseList";case Ce:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case j:return"Portal";case re:return t.displayName||"Context";case le:return(t._context.displayName||"Context")+".Consumer";case ue:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return n=t.displayName||null,n!==null?n:Je(t.type)||"Memo";case $:n=t._payload,t=t._init;try{return Je(t(n))}catch{}}return null}var Et=Array.isArray,I=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},we=[],Ie=-1;function w(t){return{current:t}}function L(t){0>Ie||(t.current=we[Ie],we[Ie]=null,Ie--)}function q(t,n){Ie++,we[Ie]=t.current,t.current=n}var Q=w(null),O=w(null),F=w(null),Z=w(null);function ce(t,n){switch(q(F,n),q(O,t),q(Q,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?by(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=by(n),t=Ey(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}L(Q),q(Q,t)}function Te(){L(Q),L(O),L(F)}function Lt(t){t.memoizedState!==null&&q(Z,t);var n=Q.current,r=Ey(n,t.type);n!==r&&(q(O,t),q(Q,r))}function Js(t){O.current===t&&(L(Q),L(O)),Z.current===t&&(L(Z),$r._currentValue=J)}var ea,k;function ee(t){if(ea===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);ea=n&&n[1]||"",k=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ea+t+k}var De=!1;function it(t,n){if(!t||De)return"";De=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(n){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(R){var A=R}Reflect.construct(t,[],z)}else{try{z.call()}catch(R){A=R}t.call(z.prototype)}}else{try{throw Error()}catch(R){A=R}(z=t())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(R){if(R&&A&&typeof R.stack=="string")return[R.stack,A.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),p=d[0],y=d[1];if(p&&y){var S=p.split(`
`),N=y.split(`
`);for(u=l=0;l<S.length&&!S[l].includes("DetermineComponentFrameRoot");)l++;for(;u<N.length&&!N[u].includes("DetermineComponentFrameRoot");)u++;if(l===S.length||u===N.length)for(l=S.length-1,u=N.length-1;1<=l&&0<=u&&S[l]!==N[u];)u--;for(;1<=l&&0<=u;l--,u--)if(S[l]!==N[u]){if(l!==1||u!==1)do if(l--,u--,0>u||S[l]!==N[u]){var D=`
`+S[l].replace(" at new "," at ");return t.displayName&&D.includes("<anonymous>")&&(D=D.replace("<anonymous>",t.displayName)),D}while(1<=l&&0<=u);break}}}finally{De=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?ee(r):""}function St(t,n){switch(t.tag){case 26:case 27:case 5:return ee(t.type);case 16:return ee("Lazy");case 13:return t.child!==n&&n!==null?ee("Suspense Fallback"):ee("Suspense");case 19:return ee("SuspenseList");case 0:case 15:return it(t.type,!1);case 11:return it(t.type.render,!1);case 1:return it(t.type,!0);case 31:return ee("Activity");default:return""}}function $m(t){try{var n="",r=null;do n+=St(t,r),r=t,t=t.return;while(t);return n}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Su=Object.prototype.hasOwnProperty,xu=s.unstable_scheduleCallback,wu=s.unstable_cancelCallback,DE=s.unstable_shouldYield,kE=s.unstable_requestPaint,Qt=s.unstable_now,ME=s.unstable_getCurrentPriorityLevel,Zm=s.unstable_ImmediatePriority,Jm=s.unstable_UserBlockingPriority,Ql=s.unstable_NormalPriority,UE=s.unstable_LowPriority,ep=s.unstable_IdlePriority,jE=s.log,LE=s.unstable_setDisableYieldValue,cr=null,Kt=null;function Ei(t){if(typeof jE=="function"&&LE(t),Kt&&typeof Kt.setStrictMode=="function")try{Kt.setStrictMode(cr,t)}catch{}}var Xt=Math.clz32?Math.clz32:BE,zE=Math.log,HE=Math.LN2;function BE(t){return t>>>=0,t===0?32:31-(zE(t)/HE|0)|0}var Kl=256,Xl=262144,Wl=4194304;function fs(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $l(t,n,r){var l=t.pendingLanes;if(l===0)return 0;var u=0,d=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var y=l&134217727;return y!==0?(l=y&~d,l!==0?u=fs(l):(p&=y,p!==0?u=fs(p):r||(r=y&~t,r!==0&&(u=fs(r))))):(y=l&~d,y!==0?u=fs(y):p!==0?u=fs(p):r||(r=l&~t,r!==0&&(u=fs(r)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:u}function ur(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function PE(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tp(){var t=Wl;return Wl<<=1,(Wl&62914560)===0&&(Wl=4194304),t}function Tu(t){for(var n=[],r=0;31>r;r++)n.push(t);return n}function dr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function qE(t,n,r,l,u,d){var p=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var y=t.entanglements,S=t.expirationTimes,N=t.hiddenUpdates;for(r=p&~r;0<r;){var D=31-Xt(r),z=1<<D;y[D]=0,S[D]=-1;var A=N[D];if(A!==null)for(N[D]=null,D=0;D<A.length;D++){var R=A[D];R!==null&&(R.lane&=-536870913)}r&=~z}l!==0&&np(t,l,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(p&~n))}function np(t,n,r){t.pendingLanes|=n,t.suspendedLanes&=~n;var l=31-Xt(n);t.entangledLanes|=n,t.entanglements[l]=t.entanglements[l]|1073741824|r&261930}function ip(t,n){var r=t.entangledLanes|=n;for(t=t.entanglements;r;){var l=31-Xt(r),u=1<<l;u&n|t[l]&n&&(t[l]|=n),r&=~u}}function sp(t,n){var r=n&-n;return r=(r&42)!==0?1:Cu(r),(r&(t.suspendedLanes|n))!==0?0:r}function Cu(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Nu(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ap(){var t=V.p;return t!==0?t:(t=window.event,t===void 0?32:Gy(t.type))}function rp(t,n){var r=V.p;try{return V.p=t,n()}finally{V.p=r}}var Si=Math.random().toString(36).slice(2),xt="__reactFiber$"+Si,zt="__reactProps$"+Si,ta="__reactContainer$"+Si,Au="__reactEvents$"+Si,VE="__reactListeners$"+Si,GE="__reactHandles$"+Si,lp="__reactResources$"+Si,hr="__reactMarker$"+Si;function Ru(t){delete t[xt],delete t[zt],delete t[Au],delete t[VE],delete t[GE]}function na(t){var n=t[xt];if(n)return n;for(var r=t.parentNode;r;){if(n=r[ta]||r[xt]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(t=Ay(t);t!==null;){if(r=t[xt])return r;t=Ay(t)}return n}t=r,r=t.parentNode}return null}function ia(t){if(t=t[xt]||t[ta]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fr(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(a(33))}function sa(t){var n=t[lp];return n||(n=t[lp]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function pt(t){t[hr]=!0}var op=new Set,cp={};function ms(t,n){aa(t,n),aa(t+"Capture",n)}function aa(t,n){for(cp[t]=n,t=0;t<n.length;t++)op.add(n[t])}var FE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),up={},dp={};function YE(t){return Su.call(dp,t)?!0:Su.call(up,t)?!1:FE.test(t)?dp[t]=!0:(up[t]=!0,!1)}function Zl(t,n,r){if(YE(n))if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var l=n.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+r)}}function Jl(t,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+r)}}function Qn(t,n,r,l){if(l===null)t.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(n,r,""+l)}}function ln(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function QE(t,n,r){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,d=l.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(p){r=""+p,d.call(this,p)}}),Object.defineProperty(t,n,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(p){r=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ou(t){if(!t._valueTracker){var n=hp(t)?"checked":"value";t._valueTracker=QE(t,n,""+t[n])}}function fp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var r=n.getValue(),l="";return t&&(l=hp(t)?t.checked?"true":"false":t.value),t=l,t!==r?(n.setValue(t),!0):!1}function eo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var KE=/[\n"\\]/g;function on(t){return t.replace(KE,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Iu(t,n,r,l,u,d,p,y){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ln(n)):t.value!==""+ln(n)&&(t.value=""+ln(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?Du(t,p,ln(n)):r!=null?Du(t,p,ln(r)):l!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.name=""+ln(y):t.removeAttribute("name")}function mp(t,n,r,l,u,d,p,y){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Ou(t);return}r=r!=null?""+ln(r):"",n=n!=null?""+ln(n):r,y||n===t.value||(t.value=n),t.defaultValue=n}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=y?t.checked:!!l,t.defaultChecked=!!l,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),Ou(t)}function Du(t,n,r){n==="number"&&eo(t.ownerDocument)===t||t.defaultValue===""+r||(t.defaultValue=""+r)}function ra(t,n,r,l){if(t=t.options,n){n={};for(var u=0;u<r.length;u++)n["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=n.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&l&&(t[r].defaultSelected=!0)}else{for(r=""+ln(r),n=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,l&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function pp(t,n,r){if(n!=null&&(n=""+ln(n),n!==t.value&&(t.value=n),r==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=r!=null?""+ln(r):""}function gp(t,n,r,l){if(n==null){if(l!=null){if(r!=null)throw Error(a(92));if(Et(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),n=r}r=ln(n),t.defaultValue=r,l=t.textContent,l===r&&l!==""&&l!==null&&(t.value=l),Ou(t)}function la(t,n){if(n){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=n;return}}t.textContent=n}var XE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _p(t,n,r){var l=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":l?t.setProperty(n,r):typeof r!="number"||r===0||XE.has(n)?n==="float"?t.cssFloat=r:t[n]=(""+r).trim():t[n]=r+"px"}function yp(t,n,r){if(n!=null&&typeof n!="object")throw Error(a(62));if(t=t.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||n!=null&&n.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var u in n)l=n[u],n.hasOwnProperty(u)&&r[u]!==l&&_p(t,u,l)}else for(var d in n)n.hasOwnProperty(d)&&_p(t,d,n[d])}function ku(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var WE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$E=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function to(t){return $E.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Kn(){}var Mu=null;function Uu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var oa=null,ca=null;function vp(t){var n=ia(t);if(n&&(t=n.stateNode)){var r=t[zt]||null;e:switch(t=n.stateNode,n.type){case"input":if(Iu(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+on(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var l=r[n];if(l!==t&&l.form===t.form){var u=l[zt]||null;if(!u)throw Error(a(90));Iu(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<r.length;n++)l=r[n],l.form===t.form&&fp(l)}break e;case"textarea":pp(t,r.value,r.defaultValue);break e;case"select":n=r.value,n!=null&&ra(t,!!r.multiple,n,!1)}}}var ju=!1;function bp(t,n,r){if(ju)return t(n,r);ju=!0;try{var l=t(n);return l}finally{if(ju=!1,(oa!==null||ca!==null)&&(Vo(),oa&&(n=oa,t=ca,ca=oa=null,vp(n),t)))for(n=0;n<t.length;n++)vp(t[n])}}function mr(t,n){var r=t.stateNode;if(r===null)return null;var l=r[zt]||null;if(l===null)return null;r=l[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var Xn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lu=!1;if(Xn)try{var pr={};Object.defineProperty(pr,"passive",{get:function(){Lu=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{Lu=!1}var xi=null,zu=null,no=null;function Ep(){if(no)return no;var t,n=zu,r=n.length,l,u="value"in xi?xi.value:xi.textContent,d=u.length;for(t=0;t<r&&n[t]===u[t];t++);var p=r-t;for(l=1;l<=p&&n[r-l]===u[d-l];l++);return no=u.slice(t,1<l?1-l:void 0)}function io(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function so(){return!0}function Sp(){return!1}function Ht(t){function n(r,l,u,d,p){this._reactName=r,this._targetInst=u,this.type=l,this.nativeEvent=d,this.target=p,this.currentTarget=null;for(var y in t)t.hasOwnProperty(y)&&(r=t[y],this[y]=r?r(d):d[y]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?so:Sp,this.isPropagationStopped=Sp,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=so)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=so)},persist:function(){},isPersistent:so}),n}var ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ao=Ht(ps),gr=b({},ps,{view:0,detail:0}),ZE=Ht(gr),Hu,Bu,_r,ro=b({},gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_r&&(_r&&t.type==="mousemove"?(Hu=t.screenX-_r.screenX,Bu=t.screenY-_r.screenY):Bu=Hu=0,_r=t),Hu)},movementY:function(t){return"movementY"in t?t.movementY:Bu}}),xp=Ht(ro),JE=b({},ro,{dataTransfer:0}),eS=Ht(JE),tS=b({},gr,{relatedTarget:0}),Pu=Ht(tS),nS=b({},ps,{animationName:0,elapsedTime:0,pseudoElement:0}),iS=Ht(nS),sS=b({},ps,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),aS=Ht(sS),rS=b({},ps,{data:0}),wp=Ht(rS),lS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=cS[t])?!!n[t]:!1}function qu(){return uS}var dS=b({},gr,{key:function(t){if(t.key){var n=lS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=io(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?oS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qu,charCode:function(t){return t.type==="keypress"?io(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?io(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hS=Ht(dS),fS=b({},ro,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tp=Ht(fS),mS=b({},gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qu}),pS=Ht(mS),gS=b({},ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),_S=Ht(gS),yS=b({},ro,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vS=Ht(yS),bS=b({},ps,{newState:0,oldState:0}),ES=Ht(bS),SS=[9,13,27,32],Vu=Xn&&"CompositionEvent"in window,yr=null;Xn&&"documentMode"in document&&(yr=document.documentMode);var xS=Xn&&"TextEvent"in window&&!yr,Cp=Xn&&(!Vu||yr&&8<yr&&11>=yr),Np=" ",Ap=!1;function Rp(t,n){switch(t){case"keyup":return SS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Op(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ua=!1;function wS(t,n){switch(t){case"compositionend":return Op(n);case"keypress":return n.which!==32?null:(Ap=!0,Np);case"textInput":return t=n.data,t===Np&&Ap?null:t;default:return null}}function TS(t,n){if(ua)return t==="compositionend"||!Vu&&Rp(t,n)?(t=Ep(),no=zu=xi=null,ua=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Cp&&n.locale!=="ko"?null:n.data;default:return null}}var CS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ip(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!CS[t.type]:n==="textarea"}function Dp(t,n,r,l){oa?ca?ca.push(l):ca=[l]:oa=l,n=Wo(n,"onChange"),0<n.length&&(r=new ao("onChange","change",null,r,l),t.push({event:r,listeners:n}))}var vr=null,br=null;function NS(t){my(t,0)}function lo(t){var n=fr(t);if(fp(n))return t}function kp(t,n){if(t==="change")return n}var Mp=!1;if(Xn){var Gu;if(Xn){var Fu="oninput"in document;if(!Fu){var Up=document.createElement("div");Up.setAttribute("oninput","return;"),Fu=typeof Up.oninput=="function"}Gu=Fu}else Gu=!1;Mp=Gu&&(!document.documentMode||9<document.documentMode)}function jp(){vr&&(vr.detachEvent("onpropertychange",Lp),br=vr=null)}function Lp(t){if(t.propertyName==="value"&&lo(br)){var n=[];Dp(n,br,t,Uu(t)),bp(NS,n)}}function AS(t,n,r){t==="focusin"?(jp(),vr=n,br=r,vr.attachEvent("onpropertychange",Lp)):t==="focusout"&&jp()}function RS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lo(br)}function OS(t,n){if(t==="click")return lo(n)}function IS(t,n){if(t==="input"||t==="change")return lo(n)}function DS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Wt=typeof Object.is=="function"?Object.is:DS;function Er(t,n){if(Wt(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var r=Object.keys(t),l=Object.keys(n);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var u=r[l];if(!Su.call(n,u)||!Wt(t[u],n[u]))return!1}return!0}function zp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hp(t,n){var r=zp(t);t=0;for(var l;r;){if(r.nodeType===3){if(l=t+r.textContent.length,t<=n&&l>=n)return{node:r,offset:n-t};t=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=zp(r)}}function Bp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Bp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Pp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=eo(t.document);n instanceof t.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)t=n.contentWindow;else break;n=eo(t.document)}return n}function Yu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var kS=Xn&&"documentMode"in document&&11>=document.documentMode,da=null,Qu=null,Sr=null,Ku=!1;function qp(t,n,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Ku||da==null||da!==eo(l)||(l=da,"selectionStart"in l&&Yu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Sr&&Er(Sr,l)||(Sr=l,l=Wo(Qu,"onSelect"),0<l.length&&(n=new ao("onSelect","select",null,n,r),t.push({event:n,listeners:l}),n.target=da)))}function gs(t,n){var r={};return r[t.toLowerCase()]=n.toLowerCase(),r["Webkit"+t]="webkit"+n,r["Moz"+t]="moz"+n,r}var ha={animationend:gs("Animation","AnimationEnd"),animationiteration:gs("Animation","AnimationIteration"),animationstart:gs("Animation","AnimationStart"),transitionrun:gs("Transition","TransitionRun"),transitionstart:gs("Transition","TransitionStart"),transitioncancel:gs("Transition","TransitionCancel"),transitionend:gs("Transition","TransitionEnd")},Xu={},Vp={};Xn&&(Vp=document.createElement("div").style,"AnimationEvent"in window||(delete ha.animationend.animation,delete ha.animationiteration.animation,delete ha.animationstart.animation),"TransitionEvent"in window||delete ha.transitionend.transition);function _s(t){if(Xu[t])return Xu[t];if(!ha[t])return t;var n=ha[t],r;for(r in n)if(n.hasOwnProperty(r)&&r in Vp)return Xu[t]=n[r];return t}var Gp=_s("animationend"),Fp=_s("animationiteration"),Yp=_s("animationstart"),MS=_s("transitionrun"),US=_s("transitionstart"),jS=_s("transitioncancel"),Qp=_s("transitionend"),Kp=new Map,Wu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wu.push("scrollEnd");function xn(t,n){Kp.set(t,n),ms(n,[t])}var oo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},cn=[],fa=0,$u=0;function co(){for(var t=fa,n=$u=fa=0;n<t;){var r=cn[n];cn[n++]=null;var l=cn[n];cn[n++]=null;var u=cn[n];cn[n++]=null;var d=cn[n];if(cn[n++]=null,l!==null&&u!==null){var p=l.pending;p===null?u.next=u:(u.next=p.next,p.next=u),l.pending=u}d!==0&&Xp(r,u,d)}}function uo(t,n,r,l){cn[fa++]=t,cn[fa++]=n,cn[fa++]=r,cn[fa++]=l,$u|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Zu(t,n,r,l){return uo(t,n,r,l),ho(t)}function ys(t,n){return uo(t,null,null,n),ho(t)}function Xp(t,n,r){t.lanes|=r;var l=t.alternate;l!==null&&(l.lanes|=r);for(var u=!1,d=t.return;d!==null;)d.childLanes|=r,l=d.alternate,l!==null&&(l.childLanes|=r),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Xt(r),t=d.hiddenUpdates,l=t[u],l===null?t[u]=[n]:l.push(n),n.lane=r|536870912),d):null}function ho(t){if(50<Gr)throw Gr=0,lh=null,Error(a(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ma={};function LS(t,n,r,l){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $t(t,n,r,l){return new LS(t,n,r,l)}function Ju(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Wn(t,n){var r=t.alternate;return r===null?(r=$t(t.tag,n,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=n,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&65011712,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,n=t.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function Wp(t,n){t.flags&=65011714;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,n=r.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function fo(t,n,r,l,u,d){var p=0;if(l=t,typeof t=="function")Ju(t)&&(p=1);else if(typeof t=="string")p=qx(t,r,Q.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Ce:return t=$t(31,r,n,u),t.elementType=Ce,t.lanes=d,t;case G:return vs(r.children,u,d,n);case Y:p=8,u|=24;break;case ae:return t=$t(12,r,n,u|2),t.elementType=ae,t.lanes=d,t;case Ze:return t=$t(13,r,n,u),t.elementType=Ze,t.lanes=d,t;case H:return t=$t(19,r,n,u),t.elementType=H,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case re:p=10;break e;case le:p=9;break e;case ue:p=11;break e;case P:p=14;break e;case $:p=16,l=null;break e}p=29,r=Error(a(130,t===null?"null":typeof t,"")),l=null}return n=$t(p,r,n,u),n.elementType=t,n.type=l,n.lanes=d,n}function vs(t,n,r,l){return t=$t(7,t,l,n),t.lanes=r,t}function ed(t,n,r){return t=$t(6,t,null,n),t.lanes=r,t}function $p(t){var n=$t(18,null,null,0);return n.stateNode=t,n}function td(t,n,r){return n=$t(4,t.children!==null?t.children:[],t.key,n),n.lanes=r,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Zp=new WeakMap;function un(t,n){if(typeof t=="object"&&t!==null){var r=Zp.get(t);return r!==void 0?r:(n={value:t,source:n,stack:$m(n)},Zp.set(t,n),n)}return{value:t,source:n,stack:$m(n)}}var pa=[],ga=0,mo=null,xr=0,dn=[],hn=0,wi=null,kn=1,Mn="";function $n(t,n){pa[ga++]=xr,pa[ga++]=mo,mo=t,xr=n}function Jp(t,n,r){dn[hn++]=kn,dn[hn++]=Mn,dn[hn++]=wi,wi=t;var l=kn;t=Mn;var u=32-Xt(l)-1;l&=~(1<<u),r+=1;var d=32-Xt(n)+u;if(30<d){var p=u-u%5;d=(l&(1<<p)-1).toString(32),l>>=p,u-=p,kn=1<<32-Xt(n)+u|r<<u|l,Mn=d+t}else kn=1<<d|r<<u|l,Mn=t}function nd(t){t.return!==null&&($n(t,1),Jp(t,1,0))}function id(t){for(;t===mo;)mo=pa[--ga],pa[ga]=null,xr=pa[--ga],pa[ga]=null;for(;t===wi;)wi=dn[--hn],dn[hn]=null,Mn=dn[--hn],dn[hn]=null,kn=dn[--hn],dn[hn]=null}function eg(t,n){dn[hn++]=kn,dn[hn++]=Mn,dn[hn++]=wi,kn=n.id,Mn=n.overflow,wi=t}var wt=null,We=null,xe=!1,Ti=null,fn=!1,sd=Error(a(519));function Ci(t){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wr(un(n,t)),sd}function tg(t){var n=t.stateNode,r=t.type,l=t.memoizedProps;switch(n[xt]=t,n[zt]=l,r){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(r=0;r<Yr.length;r++)ye(Yr[r],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),mp(n,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),gp(n,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||l.suppressHydrationWarning===!0||yy(n.textContent,r)?(l.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),l.onScroll!=null&&ye("scroll",n),l.onScrollEnd!=null&&ye("scrollend",n),l.onClick!=null&&(n.onclick=Kn),n=!0):n=!1,n||Ci(t,!0)}function ng(t){for(wt=t.return;wt;)switch(wt.tag){case 5:case 31:case 13:fn=!1;return;case 27:case 3:fn=!0;return;default:wt=wt.return}}function _a(t){if(t!==wt)return!1;if(!xe)return ng(t),xe=!0,!1;var n=t.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||Sh(t.type,t.memoizedProps)),r=!r),r&&We&&Ci(t),ng(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));We=Ny(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));We=Ny(t)}else n===27?(n=We,Bi(t.type)?(t=Nh,Nh=null,We=t):We=n):We=wt?pn(t.stateNode.nextSibling):null;return!0}function bs(){We=wt=null,xe=!1}function ad(){var t=Ti;return t!==null&&(Vt===null?Vt=t:Vt.push.apply(Vt,t),Ti=null),t}function wr(t){Ti===null?Ti=[t]:Ti.push(t)}var rd=w(null),Es=null,Zn=null;function Ni(t,n,r){q(rd,n._currentValue),n._currentValue=r}function Jn(t){t._currentValue=rd.current,L(rd)}function ld(t,n,r){for(;t!==null;){var l=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,l!==null&&(l.childLanes|=n)):l!==null&&(l.childLanes&n)!==n&&(l.childLanes|=n),t===r)break;t=t.return}}function od(t,n,r,l){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var p=u.child;d=d.firstContext;e:for(;d!==null;){var y=d;d=u;for(var S=0;S<n.length;S++)if(y.context===n[S]){d.lanes|=r,y=d.alternate,y!==null&&(y.lanes|=r),ld(d.return,r,t),l||(p=null);break e}d=y.next}}else if(u.tag===18){if(p=u.return,p===null)throw Error(a(341));p.lanes|=r,d=p.alternate,d!==null&&(d.lanes|=r),ld(p,r,t),p=null}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===t){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}}function ya(t,n,r,l){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var p=u.alternate;if(p===null)throw Error(a(387));if(p=p.memoizedProps,p!==null){var y=u.type;Wt(u.pendingProps.value,p.value)||(t!==null?t.push(y):t=[y])}}else if(u===Z.current){if(p=u.alternate,p===null)throw Error(a(387));p.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push($r):t=[$r])}u=u.return}t!==null&&od(n,t,r,l),n.flags|=262144}function po(t){for(t=t.firstContext;t!==null;){if(!Wt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ss(t){Es=t,Zn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tt(t){return ig(Es,t)}function go(t,n){return Es===null&&Ss(t),ig(t,n)}function ig(t,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},Zn===null){if(t===null)throw Error(a(308));Zn=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Zn=Zn.next=n;return r}var zS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(r,l){t.push(l)}};this.abort=function(){n.aborted=!0,t.forEach(function(r){return r()})}},HS=s.unstable_scheduleCallback,BS=s.unstable_NormalPriority,ct={$$typeof:re,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cd(){return{controller:new zS,data:new Map,refCount:0}}function Tr(t){t.refCount--,t.refCount===0&&HS(BS,function(){t.controller.abort()})}var Cr=null,ud=0,va=0,ba=null;function PS(t,n){if(Cr===null){var r=Cr=[];ud=0,va=fh(),ba={status:"pending",value:void 0,then:function(l){r.push(l)}}}return ud++,n.then(sg,sg),n}function sg(){if(--ud===0&&Cr!==null){ba!==null&&(ba.status="fulfilled");var t=Cr;Cr=null,va=0,ba=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function qS(t,n){var r=[],l={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){l.status="fulfilled",l.value=n;for(var u=0;u<r.length;u++)(0,r[u])(n)},function(u){for(l.status="rejected",l.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),l}var ag=I.S;I.S=function(t,n){q_=Qt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&PS(t,n),ag!==null&&ag(t,n)};var xs=w(null);function dd(){var t=xs.current;return t!==null?t:Ve.pooledCache}function _o(t,n){n===null?q(xs,xs.current):q(xs,n.pool)}function rg(){var t=dd();return t===null?null:{parent:ct._currentValue,pool:t}}var Ea=Error(a(460)),hd=Error(a(474)),yo=Error(a(542)),vo={then:function(){}};function lg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function og(t,n,r){switch(r=t[r],r===void 0?t.push(n):r!==n&&(n.then(Kn,Kn),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t;default:if(typeof n.status=="string")n.then(Kn,Kn);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=n,t.status="pending",t.then(function(l){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=l}},function(l){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=l}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t}throw Ts=n,Ea}}function ws(t){try{var n=t._init;return n(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Ts=r,Ea):r}}var Ts=null;function cg(){if(Ts===null)throw Error(a(459));var t=Ts;return Ts=null,t}function ug(t){if(t===Ea||t===yo)throw Error(a(483))}var Sa=null,Nr=0;function bo(t){var n=Nr;return Nr+=1,Sa===null&&(Sa=[]),og(Sa,t,n)}function Ar(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Eo(t,n){throw n.$$typeof===E?Error(a(525)):(t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function dg(t){function n(T,x){if(t){var C=T.deletions;C===null?(T.deletions=[x],T.flags|=16):C.push(x)}}function r(T,x){if(!t)return null;for(;x!==null;)n(T,x),x=x.sibling;return null}function l(T){for(var x=new Map;T!==null;)T.key!==null?x.set(T.key,T):x.set(T.index,T),T=T.sibling;return x}function u(T,x){return T=Wn(T,x),T.index=0,T.sibling=null,T}function d(T,x,C){return T.index=C,t?(C=T.alternate,C!==null?(C=C.index,C<x?(T.flags|=67108866,x):C):(T.flags|=67108866,x)):(T.flags|=1048576,x)}function p(T){return t&&T.alternate===null&&(T.flags|=67108866),T}function y(T,x,C,U){return x===null||x.tag!==6?(x=ed(C,T.mode,U),x.return=T,x):(x=u(x,C),x.return=T,x)}function S(T,x,C,U){var te=C.type;return te===G?D(T,x,C.props.children,U,C.key):x!==null&&(x.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===$&&ws(te)===x.type)?(x=u(x,C.props),Ar(x,C),x.return=T,x):(x=fo(C.type,C.key,C.props,null,T.mode,U),Ar(x,C),x.return=T,x)}function N(T,x,C,U){return x===null||x.tag!==4||x.stateNode.containerInfo!==C.containerInfo||x.stateNode.implementation!==C.implementation?(x=td(C,T.mode,U),x.return=T,x):(x=u(x,C.children||[]),x.return=T,x)}function D(T,x,C,U,te){return x===null||x.tag!==7?(x=vs(C,T.mode,U,te),x.return=T,x):(x=u(x,C),x.return=T,x)}function z(T,x,C){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=ed(""+x,T.mode,C),x.return=T,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case M:return C=fo(x.type,x.key,x.props,null,T.mode,C),Ar(C,x),C.return=T,C;case j:return x=td(x,T.mode,C),x.return=T,x;case $:return x=ws(x),z(T,x,C)}if(Et(x)||Ue(x))return x=vs(x,T.mode,C,null),x.return=T,x;if(typeof x.then=="function")return z(T,bo(x),C);if(x.$$typeof===re)return z(T,go(T,x),C);Eo(T,x)}return null}function A(T,x,C,U){var te=x!==null?x.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return te!==null?null:y(T,x,""+C,U);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case M:return C.key===te?S(T,x,C,U):null;case j:return C.key===te?N(T,x,C,U):null;case $:return C=ws(C),A(T,x,C,U)}if(Et(C)||Ue(C))return te!==null?null:D(T,x,C,U,null);if(typeof C.then=="function")return A(T,x,bo(C),U);if(C.$$typeof===re)return A(T,x,go(T,C),U);Eo(T,C)}return null}function R(T,x,C,U,te){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return T=T.get(C)||null,y(x,T,""+U,te);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case M:return T=T.get(U.key===null?C:U.key)||null,S(x,T,U,te);case j:return T=T.get(U.key===null?C:U.key)||null,N(x,T,U,te);case $:return U=ws(U),R(T,x,C,U,te)}if(Et(U)||Ue(U))return T=T.get(C)||null,D(x,T,U,te,null);if(typeof U.then=="function")return R(T,x,C,bo(U),te);if(U.$$typeof===re)return R(T,x,C,go(x,U),te);Eo(x,U)}return null}function K(T,x,C,U){for(var te=null,Ae=null,X=x,he=x=0,Ee=null;X!==null&&he<C.length;he++){X.index>he?(Ee=X,X=null):Ee=X.sibling;var Re=A(T,X,C[he],U);if(Re===null){X===null&&(X=Ee);break}t&&X&&Re.alternate===null&&n(T,X),x=d(Re,x,he),Ae===null?te=Re:Ae.sibling=Re,Ae=Re,X=Ee}if(he===C.length)return r(T,X),xe&&$n(T,he),te;if(X===null){for(;he<C.length;he++)X=z(T,C[he],U),X!==null&&(x=d(X,x,he),Ae===null?te=X:Ae.sibling=X,Ae=X);return xe&&$n(T,he),te}for(X=l(X);he<C.length;he++)Ee=R(X,T,he,C[he],U),Ee!==null&&(t&&Ee.alternate!==null&&X.delete(Ee.key===null?he:Ee.key),x=d(Ee,x,he),Ae===null?te=Ee:Ae.sibling=Ee,Ae=Ee);return t&&X.forEach(function(Fi){return n(T,Fi)}),xe&&$n(T,he),te}function ne(T,x,C,U){if(C==null)throw Error(a(151));for(var te=null,Ae=null,X=x,he=x=0,Ee=null,Re=C.next();X!==null&&!Re.done;he++,Re=C.next()){X.index>he?(Ee=X,X=null):Ee=X.sibling;var Fi=A(T,X,Re.value,U);if(Fi===null){X===null&&(X=Ee);break}t&&X&&Fi.alternate===null&&n(T,X),x=d(Fi,x,he),Ae===null?te=Fi:Ae.sibling=Fi,Ae=Fi,X=Ee}if(Re.done)return r(T,X),xe&&$n(T,he),te;if(X===null){for(;!Re.done;he++,Re=C.next())Re=z(T,Re.value,U),Re!==null&&(x=d(Re,x,he),Ae===null?te=Re:Ae.sibling=Re,Ae=Re);return xe&&$n(T,he),te}for(X=l(X);!Re.done;he++,Re=C.next())Re=R(X,T,he,Re.value,U),Re!==null&&(t&&Re.alternate!==null&&X.delete(Re.key===null?he:Re.key),x=d(Re,x,he),Ae===null?te=Re:Ae.sibling=Re,Ae=Re);return t&&X.forEach(function(Jx){return n(T,Jx)}),xe&&$n(T,he),te}function Be(T,x,C,U){if(typeof C=="object"&&C!==null&&C.type===G&&C.key===null&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case M:e:{for(var te=C.key;x!==null;){if(x.key===te){if(te=C.type,te===G){if(x.tag===7){r(T,x.sibling),U=u(x,C.props.children),U.return=T,T=U;break e}}else if(x.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===$&&ws(te)===x.type){r(T,x.sibling),U=u(x,C.props),Ar(U,C),U.return=T,T=U;break e}r(T,x);break}else n(T,x);x=x.sibling}C.type===G?(U=vs(C.props.children,T.mode,U,C.key),U.return=T,T=U):(U=fo(C.type,C.key,C.props,null,T.mode,U),Ar(U,C),U.return=T,T=U)}return p(T);case j:e:{for(te=C.key;x!==null;){if(x.key===te)if(x.tag===4&&x.stateNode.containerInfo===C.containerInfo&&x.stateNode.implementation===C.implementation){r(T,x.sibling),U=u(x,C.children||[]),U.return=T,T=U;break e}else{r(T,x);break}else n(T,x);x=x.sibling}U=td(C,T.mode,U),U.return=T,T=U}return p(T);case $:return C=ws(C),Be(T,x,C,U)}if(Et(C))return K(T,x,C,U);if(Ue(C)){if(te=Ue(C),typeof te!="function")throw Error(a(150));return C=te.call(C),ne(T,x,C,U)}if(typeof C.then=="function")return Be(T,x,bo(C),U);if(C.$$typeof===re)return Be(T,x,go(T,C),U);Eo(T,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,x!==null&&x.tag===6?(r(T,x.sibling),U=u(x,C),U.return=T,T=U):(r(T,x),U=ed(C,T.mode,U),U.return=T,T=U),p(T)):r(T,x)}return function(T,x,C,U){try{Nr=0;var te=Be(T,x,C,U);return Sa=null,te}catch(X){if(X===Ea||X===yo)throw X;var Ae=$t(29,X,null,T.mode);return Ae.lanes=U,Ae.return=T,Ae}finally{}}}var Cs=dg(!0),hg=dg(!1),Ai=!1;function fd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function md(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ri(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Oi(t,n,r){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(ke&2)!==0){var u=l.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n,n=ho(t),Xp(t,null,r),n}return uo(t,l,n,r),ho(t)}function Rr(t,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var l=n.lanes;l&=t.pendingLanes,r|=l,n.lanes=r,ip(t,r)}}function pd(t,n){var r=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var u=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var p={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?u=d=p:d=d.next=p,r=r.next}while(r!==null);d===null?u=d=n:d=d.next=n}else u=d=n;r={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=n:t.next=n,r.lastBaseUpdate=n}var gd=!1;function Or(){if(gd){var t=ba;if(t!==null)throw t}}function Ir(t,n,r,l){gd=!1;var u=t.updateQueue;Ai=!1;var d=u.firstBaseUpdate,p=u.lastBaseUpdate,y=u.shared.pending;if(y!==null){u.shared.pending=null;var S=y,N=S.next;S.next=null,p===null?d=N:p.next=N,p=S;var D=t.alternate;D!==null&&(D=D.updateQueue,y=D.lastBaseUpdate,y!==p&&(y===null?D.firstBaseUpdate=N:y.next=N,D.lastBaseUpdate=S))}if(d!==null){var z=u.baseState;p=0,D=N=S=null,y=d;do{var A=y.lane&-536870913,R=A!==y.lane;if(R?(be&A)===A:(l&A)===A){A!==0&&A===va&&(gd=!0),D!==null&&(D=D.next={lane:0,tag:y.tag,payload:y.payload,callback:null,next:null});e:{var K=t,ne=y;A=n;var Be=r;switch(ne.tag){case 1:if(K=ne.payload,typeof K=="function"){z=K.call(Be,z,A);break e}z=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=ne.payload,A=typeof K=="function"?K.call(Be,z,A):K,A==null)break e;z=b({},z,A);break e;case 2:Ai=!0}}A=y.callback,A!==null&&(t.flags|=64,R&&(t.flags|=8192),R=u.callbacks,R===null?u.callbacks=[A]:R.push(A))}else R={lane:A,tag:y.tag,payload:y.payload,callback:y.callback,next:null},D===null?(N=D=R,S=z):D=D.next=R,p|=A;if(y=y.next,y===null){if(y=u.shared.pending,y===null)break;R=y,y=R.next,R.next=null,u.lastBaseUpdate=R,u.shared.pending=null}}while(!0);D===null&&(S=z),u.baseState=S,u.firstBaseUpdate=N,u.lastBaseUpdate=D,d===null&&(u.shared.lanes=0),Ui|=p,t.lanes=p,t.memoizedState=z}}function fg(t,n){if(typeof t!="function")throw Error(a(191,t));t.call(n)}function mg(t,n){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)fg(r[t],n)}var xa=w(null),So=w(0);function pg(t,n){t=oi,q(So,t),q(xa,n),oi=t|n.baseLanes}function _d(){q(So,oi),q(xa,xa.current)}function yd(){oi=So.current,L(xa),L(So)}var Zt=w(null),mn=null;function Ii(t){var n=t.alternate;q(lt,lt.current&1),q(Zt,t),mn===null&&(n===null||xa.current!==null||n.memoizedState!==null)&&(mn=t)}function vd(t){q(lt,lt.current),q(Zt,t),mn===null&&(mn=t)}function gg(t){t.tag===22?(q(lt,lt.current),q(Zt,t),mn===null&&(mn=t)):Di()}function Di(){q(lt,lt.current),q(Zt,Zt.current)}function Jt(t){L(Zt),mn===t&&(mn=null),L(lt)}var lt=w(0);function xo(t){for(var n=t;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Th(r)||Ch(r)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ei=0,de=null,ze=null,ut=null,wo=!1,wa=!1,Ns=!1,To=0,Dr=0,Ta=null,VS=0;function at(){throw Error(a(321))}function bd(t,n){if(n===null)return!1;for(var r=0;r<n.length&&r<t.length;r++)if(!Wt(t[r],n[r]))return!1;return!0}function Ed(t,n,r,l,u,d){return ei=d,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=t===null||t.memoizedState===null?Jg:jd,Ns=!1,d=r(l,u),Ns=!1,wa&&(d=yg(n,r,l,u)),_g(t),d}function _g(t){I.H=Ur;var n=ze!==null&&ze.next!==null;if(ei=0,ut=ze=de=null,wo=!1,Dr=0,Ta=null,n)throw Error(a(300));t===null||dt||(t=t.dependencies,t!==null&&po(t)&&(dt=!0))}function yg(t,n,r,l){de=t;var u=0;do{if(wa&&(Ta=null),Dr=0,wa=!1,25<=u)throw Error(a(301));if(u+=1,ut=ze=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}I.H=e_,d=n(r,l)}while(wa);return d}function GS(){var t=I.H,n=t.useState()[0];return n=typeof n.then=="function"?kr(n):n,t=t.useState()[0],(ze!==null?ze.memoizedState:null)!==t&&(de.flags|=1024),n}function Sd(){var t=To!==0;return To=0,t}function xd(t,n,r){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~r}function wd(t){if(wo){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}wo=!1}ei=0,ut=ze=de=null,wa=!1,Dr=To=0,Ta=null}function Dt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?de.memoizedState=ut=t:ut=ut.next=t,ut}function ot(){if(ze===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=ze.next;var n=ut===null?de.memoizedState:ut.next;if(n!==null)ut=n,ze=t;else{if(t===null)throw de.alternate===null?Error(a(467)):Error(a(310));ze=t,t={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},ut===null?de.memoizedState=ut=t:ut=ut.next=t}return ut}function Co(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kr(t){var n=Dr;return Dr+=1,Ta===null&&(Ta=[]),t=og(Ta,t,n),n=de,(ut===null?n.memoizedState:ut.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Jg:jd),t}function No(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return kr(t);if(t.$$typeof===re)return Tt(t)}throw Error(a(438,String(t)))}function Td(t){var n=null,r=de.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var l=de.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(n={data:l.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=Co(),de.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(t),l=0;l<t;l++)r[l]=Ne;return n.index++,r}function ti(t,n){return typeof n=="function"?n(t):n}function Ao(t){var n=ot();return Cd(n,ze,t)}function Cd(t,n,r){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var u=t.baseQueue,d=l.pending;if(d!==null){if(u!==null){var p=u.next;u.next=d.next,d.next=p}n.baseQueue=u=d,l.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var y=p=null,S=null,N=n,D=!1;do{var z=N.lane&-536870913;if(z!==N.lane?(be&z)===z:(ei&z)===z){var A=N.revertLane;if(A===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),z===va&&(D=!0);else if((ei&A)===A){N=N.next,A===va&&(D=!0);continue}else z={lane:0,revertLane:N.revertLane,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},S===null?(y=S=z,p=d):S=S.next=z,de.lanes|=A,Ui|=A;z=N.action,Ns&&r(d,z),d=N.hasEagerState?N.eagerState:r(d,z)}else A={lane:z,revertLane:N.revertLane,gesture:N.gesture,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},S===null?(y=S=A,p=d):S=S.next=A,de.lanes|=z,Ui|=z;N=N.next}while(N!==null&&N!==n);if(S===null?p=d:S.next=y,!Wt(d,t.memoizedState)&&(dt=!0,D&&(r=ba,r!==null)))throw r;t.memoizedState=d,t.baseState=p,t.baseQueue=S,l.lastRenderedState=d}return u===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Nd(t){var n=ot(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var l=r.dispatch,u=r.pending,d=n.memoizedState;if(u!==null){r.pending=null;var p=u=u.next;do d=t(d,p.action),p=p.next;while(p!==u);Wt(d,n.memoizedState)||(dt=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,l]}function vg(t,n,r){var l=de,u=ot(),d=xe;if(d){if(r===void 0)throw Error(a(407));r=r()}else r=n();var p=!Wt((ze||u).memoizedState,r);if(p&&(u.memoizedState=r,dt=!0),u=u.queue,Od(Sg.bind(null,l,u,t),[t]),u.getSnapshot!==n||p||ut!==null&&ut.memoizedState.tag&1){if(l.flags|=2048,Ca(9,{destroy:void 0},Eg.bind(null,l,u,r,n),null),Ve===null)throw Error(a(349));d||(ei&127)!==0||bg(l,n,r)}return r}function bg(t,n,r){t.flags|=16384,t={getSnapshot:n,value:r},n=de.updateQueue,n===null?(n=Co(),de.updateQueue=n,n.stores=[t]):(r=n.stores,r===null?n.stores=[t]:r.push(t))}function Eg(t,n,r,l){n.value=r,n.getSnapshot=l,xg(n)&&wg(t)}function Sg(t,n,r){return r(function(){xg(n)&&wg(t)})}function xg(t){var n=t.getSnapshot;t=t.value;try{var r=n();return!Wt(t,r)}catch{return!0}}function wg(t){var n=ys(t,2);n!==null&&Gt(n,t,2)}function Ad(t){var n=Dt();if(typeof t=="function"){var r=t;if(t=r(),Ns){Ei(!0);try{r()}finally{Ei(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ti,lastRenderedState:t},n}function Tg(t,n,r,l){return t.baseState=r,Cd(t,ze,typeof l=="function"?l:ti)}function FS(t,n,r,l,u){if(Io(t))throw Error(a(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){d.listeners.push(p)}};I.T!==null?r(!0):d.isTransition=!1,l(d),r=n.pending,r===null?(d.next=n.pending=d,Cg(n,d)):(d.next=r.next,n.pending=r.next=d)}}function Cg(t,n){var r=n.action,l=n.payload,u=t.state;if(n.isTransition){var d=I.T,p={};I.T=p;try{var y=r(u,l),S=I.S;S!==null&&S(p,y),Ng(t,n,y)}catch(N){Rd(t,n,N)}finally{d!==null&&p.types!==null&&(d.types=p.types),I.T=d}}else try{d=r(u,l),Ng(t,n,d)}catch(N){Rd(t,n,N)}}function Ng(t,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){Ag(t,n,l)},function(l){return Rd(t,n,l)}):Ag(t,n,r)}function Ag(t,n,r){n.status="fulfilled",n.value=r,Rg(n),t.state=r,n=t.pending,n!==null&&(r=n.next,r===n?t.pending=null:(r=r.next,n.next=r,Cg(t,r)))}function Rd(t,n,r){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do n.status="rejected",n.reason=r,Rg(n),n=n.next;while(n!==l)}t.action=null}function Rg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Og(t,n){return n}function Ig(t,n){if(xe){var r=Ve.formState;if(r!==null){e:{var l=de;if(xe){if(We){t:{for(var u=We,d=fn;u.nodeType!==8;){if(!d){u=null;break t}if(u=pn(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){We=pn(u.nextSibling),l=u.data==="F!";break e}}Ci(l)}l=!1}l&&(n=r[0])}}return r=Dt(),r.memoizedState=r.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Og,lastRenderedState:n},r.queue=l,r=Wg.bind(null,de,l),l.dispatch=r,l=Ad(!1),d=Ud.bind(null,de,!1,l.queue),l=Dt(),u={state:n,dispatch:null,action:t,pending:null},l.queue=u,r=FS.bind(null,de,u,d,r),u.dispatch=r,l.memoizedState=t,[n,r,!1]}function Dg(t){var n=ot();return kg(n,ze,t)}function kg(t,n,r){if(n=Cd(t,n,Og)[0],t=Ao(ti)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var l=kr(n)}catch(p){throw p===Ea?yo:p}else l=n;n=ot();var u=n.queue,d=u.dispatch;return r!==n.memoizedState&&(de.flags|=2048,Ca(9,{destroy:void 0},YS.bind(null,u,r),null)),[l,d,t]}function YS(t,n){t.action=n}function Mg(t){var n=ot(),r=ze;if(r!==null)return kg(n,r,t);ot(),n=n.memoizedState,r=ot();var l=r.queue.dispatch;return r.memoizedState=t,[n,l,!1]}function Ca(t,n,r,l){return t={tag:t,create:r,deps:l,inst:n,next:null},n=de.updateQueue,n===null&&(n=Co(),de.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=t.next=t:(l=r.next,r.next=t,t.next=l,n.lastEffect=t),t}function Ug(){return ot().memoizedState}function Ro(t,n,r,l){var u=Dt();de.flags|=t,u.memoizedState=Ca(1|n,{destroy:void 0},r,l===void 0?null:l)}function Oo(t,n,r,l){var u=ot();l=l===void 0?null:l;var d=u.memoizedState.inst;ze!==null&&l!==null&&bd(l,ze.memoizedState.deps)?u.memoizedState=Ca(n,d,r,l):(de.flags|=t,u.memoizedState=Ca(1|n,d,r,l))}function jg(t,n){Ro(8390656,8,t,n)}function Od(t,n){Oo(2048,8,t,n)}function QS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=Co(),de.updateQueue=n,n.events=[t];else{var r=n.events;r===null?n.events=[t]:r.push(t)}}function Lg(t){var n=ot().memoizedState;return QS({ref:n,nextImpl:t}),function(){if((ke&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function zg(t,n){return Oo(4,2,t,n)}function Hg(t,n){return Oo(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var r=n(t);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Pg(t,n,r){r=r!=null?r.concat([t]):null,Oo(4,4,Bg.bind(null,n,t),r)}function Id(){}function qg(t,n){var r=ot();n=n===void 0?null:n;var l=r.memoizedState;return n!==null&&bd(n,l[1])?l[0]:(r.memoizedState=[t,n],t)}function Vg(t,n){var r=ot();n=n===void 0?null:n;var l=r.memoizedState;if(n!==null&&bd(n,l[1]))return l[0];if(l=t(),Ns){Ei(!0);try{t()}finally{Ei(!1)}}return r.memoizedState=[l,n],l}function Dd(t,n,r){return r===void 0||(ei&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=r,t=G_(),de.lanes|=t,Ui|=t,r)}function Gg(t,n,r,l){return Wt(r,n)?r:xa.current!==null?(t=Dd(t,r,l),Wt(t,n)||(dt=!0),t):(ei&42)===0||(ei&1073741824)!==0&&(be&261930)===0?(dt=!0,t.memoizedState=r):(t=G_(),de.lanes|=t,Ui|=t,n)}function Fg(t,n,r,l,u){var d=V.p;V.p=d!==0&&8>d?d:8;var p=I.T,y={};I.T=y,Ud(t,!1,n,r);try{var S=u(),N=I.S;if(N!==null&&N(y,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var D=qS(S,l);Mr(t,n,D,nn(t))}else Mr(t,n,l,nn(t))}catch(z){Mr(t,n,{then:function(){},status:"rejected",reason:z},nn())}finally{V.p=d,p!==null&&y.types!==null&&(p.types=y.types),I.T=p}}function KS(){}function kd(t,n,r,l){if(t.tag!==5)throw Error(a(476));var u=Yg(t).queue;Fg(t,u,n,J,r===null?KS:function(){return Qg(t),r(l)})}function Yg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ti,lastRenderedState:J},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ti,lastRenderedState:r},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Qg(t){var n=Yg(t);n.next===null&&(n=t.alternate.memoizedState),Mr(t,n.next.queue,{},nn())}function Md(){return Tt($r)}function Kg(){return ot().memoizedState}function Xg(){return ot().memoizedState}function XS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var r=nn();t=Ri(r);var l=Oi(n,t,r);l!==null&&(Gt(l,n,r),Rr(l,n,r)),n={cache:cd()},t.payload=n;return}n=n.return}}function WS(t,n,r){var l=nn();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Io(t)?$g(n,r):(r=Zu(t,n,r,l),r!==null&&(Gt(r,t,l),Zg(r,n,l)))}function Wg(t,n,r){var l=nn();Mr(t,n,r,l)}function Mr(t,n,r,l){var u={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(Io(t))$g(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var p=n.lastRenderedState,y=d(p,r);if(u.hasEagerState=!0,u.eagerState=y,Wt(y,p))return uo(t,n,u,0),Ve===null&&co(),!1}catch{}finally{}if(r=Zu(t,n,u,l),r!==null)return Gt(r,t,l),Zg(r,n,l),!0}return!1}function Ud(t,n,r,l){if(l={lane:2,revertLane:fh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Io(t)){if(n)throw Error(a(479))}else n=Zu(t,r,l,2),n!==null&&Gt(n,t,2)}function Io(t){var n=t.alternate;return t===de||n!==null&&n===de}function $g(t,n){wa=wo=!0;var r=t.pending;r===null?n.next=n:(n.next=r.next,r.next=n),t.pending=n}function Zg(t,n,r){if((r&4194048)!==0){var l=n.lanes;l&=t.pendingLanes,r|=l,n.lanes=r,ip(t,r)}}var Ur={readContext:Tt,use:No,useCallback:at,useContext:at,useEffect:at,useImperativeHandle:at,useLayoutEffect:at,useInsertionEffect:at,useMemo:at,useReducer:at,useRef:at,useState:at,useDebugValue:at,useDeferredValue:at,useTransition:at,useSyncExternalStore:at,useId:at,useHostTransitionStatus:at,useFormState:at,useActionState:at,useOptimistic:at,useMemoCache:at,useCacheRefresh:at};Ur.useEffectEvent=at;var Jg={readContext:Tt,use:No,useCallback:function(t,n){return Dt().memoizedState=[t,n===void 0?null:n],t},useContext:Tt,useEffect:jg,useImperativeHandle:function(t,n,r){r=r!=null?r.concat([t]):null,Ro(4194308,4,Bg.bind(null,n,t),r)},useLayoutEffect:function(t,n){return Ro(4194308,4,t,n)},useInsertionEffect:function(t,n){Ro(4,2,t,n)},useMemo:function(t,n){var r=Dt();n=n===void 0?null:n;var l=t();if(Ns){Ei(!0);try{t()}finally{Ei(!1)}}return r.memoizedState=[l,n],l},useReducer:function(t,n,r){var l=Dt();if(r!==void 0){var u=r(n);if(Ns){Ei(!0);try{r(n)}finally{Ei(!1)}}}else u=n;return l.memoizedState=l.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},l.queue=t,t=t.dispatch=WS.bind(null,de,t),[l.memoizedState,t]},useRef:function(t){var n=Dt();return t={current:t},n.memoizedState=t},useState:function(t){t=Ad(t);var n=t.queue,r=Wg.bind(null,de,n);return n.dispatch=r,[t.memoizedState,r]},useDebugValue:Id,useDeferredValue:function(t,n){var r=Dt();return Dd(r,t,n)},useTransition:function(){var t=Ad(!1);return t=Fg.bind(null,de,t.queue,!0,!1),Dt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,r){var l=de,u=Dt();if(xe){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Ve===null)throw Error(a(349));(be&127)!==0||bg(l,n,r)}u.memoizedState=r;var d={value:r,getSnapshot:n};return u.queue=d,jg(Sg.bind(null,l,d,t),[t]),l.flags|=2048,Ca(9,{destroy:void 0},Eg.bind(null,l,d,r,n),null),r},useId:function(){var t=Dt(),n=Ve.identifierPrefix;if(xe){var r=Mn,l=kn;r=(l&~(1<<32-Xt(l)-1)).toString(32)+r,n="_"+n+"R_"+r,r=To++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=VS++,n="_"+n+"r_"+r.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Md,useFormState:Ig,useActionState:Ig,useOptimistic:function(t){var n=Dt();n.memoizedState=n.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=Ud.bind(null,de,!0,r),r.dispatch=n,[t,n]},useMemoCache:Td,useCacheRefresh:function(){return Dt().memoizedState=XS.bind(null,de)},useEffectEvent:function(t){var n=Dt(),r={impl:t};return n.memoizedState=r,function(){if((ke&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},jd={readContext:Tt,use:No,useCallback:qg,useContext:Tt,useEffect:Od,useImperativeHandle:Pg,useInsertionEffect:zg,useLayoutEffect:Hg,useMemo:Vg,useReducer:Ao,useRef:Ug,useState:function(){return Ao(ti)},useDebugValue:Id,useDeferredValue:function(t,n){var r=ot();return Gg(r,ze.memoizedState,t,n)},useTransition:function(){var t=Ao(ti)[0],n=ot().memoizedState;return[typeof t=="boolean"?t:kr(t),n]},useSyncExternalStore:vg,useId:Kg,useHostTransitionStatus:Md,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var r=ot();return Tg(r,ze,t,n)},useMemoCache:Td,useCacheRefresh:Xg};jd.useEffectEvent=Lg;var e_={readContext:Tt,use:No,useCallback:qg,useContext:Tt,useEffect:Od,useImperativeHandle:Pg,useInsertionEffect:zg,useLayoutEffect:Hg,useMemo:Vg,useReducer:Nd,useRef:Ug,useState:function(){return Nd(ti)},useDebugValue:Id,useDeferredValue:function(t,n){var r=ot();return ze===null?Dd(r,t,n):Gg(r,ze.memoizedState,t,n)},useTransition:function(){var t=Nd(ti)[0],n=ot().memoizedState;return[typeof t=="boolean"?t:kr(t),n]},useSyncExternalStore:vg,useId:Kg,useHostTransitionStatus:Md,useFormState:Mg,useActionState:Mg,useOptimistic:function(t,n){var r=ot();return ze!==null?Tg(r,ze,t,n):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:Td,useCacheRefresh:Xg};e_.useEffectEvent=Lg;function Ld(t,n,r,l){n=t.memoizedState,r=r(l,n),r=r==null?n:b({},n,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var zd={enqueueSetState:function(t,n,r){t=t._reactInternals;var l=nn(),u=Ri(l);u.payload=n,r!=null&&(u.callback=r),n=Oi(t,u,l),n!==null&&(Gt(n,t,l),Rr(n,t,l))},enqueueReplaceState:function(t,n,r){t=t._reactInternals;var l=nn(),u=Ri(l);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Oi(t,u,l),n!==null&&(Gt(n,t,l),Rr(n,t,l))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var r=nn(),l=Ri(r);l.tag=2,n!=null&&(l.callback=n),n=Oi(t,l,r),n!==null&&(Gt(n,t,r),Rr(n,t,r))}};function t_(t,n,r,l,u,d,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,d,p):n.prototype&&n.prototype.isPureReactComponent?!Er(r,l)||!Er(u,d):!0}function n_(t,n,r,l){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,l),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,l),n.state!==t&&zd.enqueueReplaceState(n,n.state,null)}function As(t,n){var r=n;if("ref"in n){r={};for(var l in n)l!=="ref"&&(r[l]=n[l])}if(t=t.defaultProps){r===n&&(r=b({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function i_(t){oo(t)}function s_(t){console.error(t)}function a_(t){oo(t)}function Do(t,n){try{var r=t.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(l){setTimeout(function(){throw l})}}function r_(t,n,r){try{var l=t.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Hd(t,n,r){return r=Ri(r),r.tag=3,r.payload={element:null},r.callback=function(){Do(t,n)},r}function l_(t){return t=Ri(t),t.tag=3,t}function o_(t,n,r,l){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var d=l.value;t.payload=function(){return u(d)},t.callback=function(){r_(n,r,l)}}var p=r.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){r_(n,r,l),typeof u!="function"&&(ji===null?ji=new Set([this]):ji.add(this));var y=l.stack;this.componentDidCatch(l.value,{componentStack:y!==null?y:""})})}function $S(t,n,r,l,u){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(n=r.alternate,n!==null&&ya(n,r,u,!0),r=Zt.current,r!==null){switch(r.tag){case 31:case 13:return mn===null?Go():r.alternate===null&&rt===0&&(rt=3),r.flags&=-257,r.flags|=65536,r.lanes=u,l===vo?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([l]):n.add(l),uh(t,l,u)),!1;case 22:return r.flags|=65536,l===vo?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([l]):r.add(l)),uh(t,l,u)),!1}throw Error(a(435,r.tag))}return uh(t,l,u),Go(),!1}if(xe)return n=Zt.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,l!==sd&&(t=Error(a(422),{cause:l}),wr(un(t,r)))):(l!==sd&&(n=Error(a(423),{cause:l}),wr(un(n,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,l=un(l,r),u=Hd(t.stateNode,l,u),pd(t,u),rt!==4&&(rt=2)),!1;var d=Error(a(520),{cause:l});if(d=un(d,r),Vr===null?Vr=[d]:Vr.push(d),rt!==4&&(rt=2),n===null)return!0;l=un(l,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=Hd(r.stateNode,l,t),pd(r,t),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(ji===null||!ji.has(d))))return r.flags|=65536,u&=-u,r.lanes|=u,u=l_(u),o_(u,t,r,l),pd(r,u),!1}r=r.return}while(r!==null);return!1}var Bd=Error(a(461)),dt=!1;function Ct(t,n,r,l){n.child=t===null?hg(n,null,r,l):Cs(n,t.child,r,l)}function c_(t,n,r,l,u){r=r.render;var d=n.ref;if("ref"in l){var p={};for(var y in l)y!=="ref"&&(p[y]=l[y])}else p=l;return Ss(n),l=Ed(t,n,r,p,d,u),y=Sd(),t!==null&&!dt?(xd(t,n,u),ni(t,n,u)):(xe&&y&&nd(n),n.flags|=1,Ct(t,n,l,u),n.child)}function u_(t,n,r,l,u){if(t===null){var d=r.type;return typeof d=="function"&&!Ju(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,d_(t,n,d,l,u)):(t=fo(r.type,null,l,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Kd(t,u)){var p=d.memoizedProps;if(r=r.compare,r=r!==null?r:Er,r(p,l)&&t.ref===n.ref)return ni(t,n,u)}return n.flags|=1,t=Wn(d,l),t.ref=n.ref,t.return=n,n.child=t}function d_(t,n,r,l,u){if(t!==null){var d=t.memoizedProps;if(Er(d,l)&&t.ref===n.ref)if(dt=!1,n.pendingProps=l=d,Kd(t,u))(t.flags&131072)!==0&&(dt=!0);else return n.lanes=t.lanes,ni(t,n,u)}return Pd(t,n,r,l,u)}function h_(t,n,r,l){var u=l.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,t!==null){for(l=n.child=t.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~d}else l=0,n.child=null;return f_(t,n,d,r,l)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&_o(n,d!==null?d.cachePool:null),d!==null?pg(n,d):_d(),gg(n);else return l=n.lanes=536870912,f_(t,n,d!==null?d.baseLanes|r:r,r,l)}else d!==null?(_o(n,d.cachePool),pg(n,d),Di(),n.memoizedState=null):(t!==null&&_o(n,null),_d(),Di());return Ct(t,n,u,r),n.child}function jr(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function f_(t,n,r,l,u){var d=dd();return d=d===null?null:{parent:ct._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},t!==null&&_o(n,null),_d(),gg(n),t!==null&&ya(t,n,l,!0),n.childLanes=u,null}function ko(t,n){return n=Uo({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function m_(t,n,r){return Cs(n,t.child,null,r),t=ko(n,n.pendingProps),t.flags|=2,Jt(n),n.memoizedState=null,t}function ZS(t,n,r){var l=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(l.mode==="hidden")return t=ko(n,l),n.lanes=536870912,jr(null,t);if(vd(n),(t=We)?(t=Cy(t,fn),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wi!==null?{id:kn,overflow:Mn}:null,retryLane:536870912,hydrationErrors:null},r=$p(t),r.return=n,n.child=r,wt=n,We=null)):t=null,t===null)throw Ci(n);return n.lanes=536870912,null}return ko(n,l)}var d=t.memoizedState;if(d!==null){var p=d.dehydrated;if(vd(n),u)if(n.flags&256)n.flags&=-257,n=m_(t,n,r);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(a(558));else if(dt||ya(t,n,r,!1),u=(r&t.childLanes)!==0,dt||u){if(l=Ve,l!==null&&(p=sp(l,r),p!==0&&p!==d.retryLane))throw d.retryLane=p,ys(t,p),Gt(l,t,p),Bd;Go(),n=m_(t,n,r)}else t=d.treeContext,We=pn(p.nextSibling),wt=n,xe=!0,Ti=null,fn=!1,t!==null&&eg(n,t),n=ko(n,l),n.flags|=4096;return n}return t=Wn(t.child,{mode:l.mode,children:l.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mo(t,n){var r=n.ref;if(r===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(n.flags|=4194816)}}function Pd(t,n,r,l,u){return Ss(n),r=Ed(t,n,r,l,void 0,u),l=Sd(),t!==null&&!dt?(xd(t,n,u),ni(t,n,u)):(xe&&l&&nd(n),n.flags|=1,Ct(t,n,r,u),n.child)}function p_(t,n,r,l,u,d){return Ss(n),n.updateQueue=null,r=yg(n,l,r,u),_g(t),l=Sd(),t!==null&&!dt?(xd(t,n,d),ni(t,n,d)):(xe&&l&&nd(n),n.flags|=1,Ct(t,n,r,d),n.child)}function g_(t,n,r,l,u){if(Ss(n),n.stateNode===null){var d=ma,p=r.contextType;typeof p=="object"&&p!==null&&(d=Tt(p)),d=new r(l,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=zd,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=l,d.state=n.memoizedState,d.refs={},fd(n),p=r.contextType,d.context=typeof p=="object"&&p!==null?Tt(p):ma,d.state=n.memoizedState,p=r.getDerivedStateFromProps,typeof p=="function"&&(Ld(n,r,p,l),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(p=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),p!==d.state&&zd.enqueueReplaceState(d,d.state,null),Ir(n,l,d,u),Or(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),l=!0}else if(t===null){d=n.stateNode;var y=n.memoizedProps,S=As(r,y);d.props=S;var N=d.context,D=r.contextType;p=ma,typeof D=="object"&&D!==null&&(p=Tt(D));var z=r.getDerivedStateFromProps;D=typeof z=="function"||typeof d.getSnapshotBeforeUpdate=="function",y=n.pendingProps!==y,D||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y||N!==p)&&n_(n,d,l,p),Ai=!1;var A=n.memoizedState;d.state=A,Ir(n,l,d,u),Or(),N=n.memoizedState,y||A!==N||Ai?(typeof z=="function"&&(Ld(n,r,z,l),N=n.memoizedState),(S=Ai||t_(n,r,S,l,A,N,p))?(D||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=l,n.memoizedState=N),d.props=l,d.state=N,d.context=p,l=S):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),l=!1)}else{d=n.stateNode,md(t,n),p=n.memoizedProps,D=As(r,p),d.props=D,z=n.pendingProps,A=d.context,N=r.contextType,S=ma,typeof N=="object"&&N!==null&&(S=Tt(N)),y=r.getDerivedStateFromProps,(N=typeof y=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(p!==z||A!==S)&&n_(n,d,l,S),Ai=!1,A=n.memoizedState,d.state=A,Ir(n,l,d,u),Or();var R=n.memoizedState;p!==z||A!==R||Ai||t!==null&&t.dependencies!==null&&po(t.dependencies)?(typeof y=="function"&&(Ld(n,r,y,l),R=n.memoizedState),(D=Ai||t_(n,r,D,l,A,R,S)||t!==null&&t.dependencies!==null&&po(t.dependencies))?(N||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,R,S),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,R,S)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||p===t.memoizedProps&&A===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&A===t.memoizedState||(n.flags|=1024),n.memoizedProps=l,n.memoizedState=R),d.props=l,d.state=R,d.context=S,l=D):(typeof d.componentDidUpdate!="function"||p===t.memoizedProps&&A===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&A===t.memoizedState||(n.flags|=1024),l=!1)}return d=l,Mo(t,n),l=(n.flags&128)!==0,d||l?(d=n.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&l?(n.child=Cs(n,t.child,null,u),n.child=Cs(n,null,r,u)):Ct(t,n,r,u),n.memoizedState=d.state,t=n.child):t=ni(t,n,u),t}function __(t,n,r,l){return bs(),n.flags|=256,Ct(t,n,r,l),n.child}var qd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vd(t){return{baseLanes:t,cachePool:rg()}}function Gd(t,n,r){return t=t!==null?t.childLanes&~r:0,n&&(t|=tn),t}function y_(t,n,r){var l=n.pendingProps,u=!1,d=(n.flags&128)!==0,p;if((p=d)||(p=t!==null&&t.memoizedState===null?!1:(lt.current&2)!==0),p&&(u=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Ii(n):Di(),(t=We)?(t=Cy(t,fn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wi!==null?{id:kn,overflow:Mn}:null,retryLane:536870912,hydrationErrors:null},r=$p(t),r.return=n,n.child=r,wt=n,We=null)):t=null,t===null)throw Ci(n);return Ch(t)?n.lanes=32:n.lanes=536870912,null}var y=l.children;return l=l.fallback,u?(Di(),u=n.mode,y=Uo({mode:"hidden",children:y},u),l=vs(l,u,r,null),y.return=n,l.return=n,y.sibling=l,n.child=y,l=n.child,l.memoizedState=Vd(r),l.childLanes=Gd(t,p,r),n.memoizedState=qd,jr(null,l)):(Ii(n),Fd(n,y))}var S=t.memoizedState;if(S!==null&&(y=S.dehydrated,y!==null)){if(d)n.flags&256?(Ii(n),n.flags&=-257,n=Yd(t,n,r)):n.memoizedState!==null?(Di(),n.child=t.child,n.flags|=128,n=null):(Di(),y=l.fallback,u=n.mode,l=Uo({mode:"visible",children:l.children},u),y=vs(y,u,r,null),y.flags|=2,l.return=n,y.return=n,l.sibling=y,n.child=l,Cs(n,t.child,null,r),l=n.child,l.memoizedState=Vd(r),l.childLanes=Gd(t,p,r),n.memoizedState=qd,n=jr(null,l));else if(Ii(n),Ch(y)){if(p=y.nextSibling&&y.nextSibling.dataset,p)var N=p.dgst;p=N,l=Error(a(419)),l.stack="",l.digest=p,wr({value:l,source:null,stack:null}),n=Yd(t,n,r)}else if(dt||ya(t,n,r,!1),p=(r&t.childLanes)!==0,dt||p){if(p=Ve,p!==null&&(l=sp(p,r),l!==0&&l!==S.retryLane))throw S.retryLane=l,ys(t,l),Gt(p,t,l),Bd;Th(y)||Go(),n=Yd(t,n,r)}else Th(y)?(n.flags|=192,n.child=t.child,n=null):(t=S.treeContext,We=pn(y.nextSibling),wt=n,xe=!0,Ti=null,fn=!1,t!==null&&eg(n,t),n=Fd(n,l.children),n.flags|=4096);return n}return u?(Di(),y=l.fallback,u=n.mode,S=t.child,N=S.sibling,l=Wn(S,{mode:"hidden",children:l.children}),l.subtreeFlags=S.subtreeFlags&65011712,N!==null?y=Wn(N,y):(y=vs(y,u,r,null),y.flags|=2),y.return=n,l.return=n,l.sibling=y,n.child=l,jr(null,l),l=n.child,y=t.child.memoizedState,y===null?y=Vd(r):(u=y.cachePool,u!==null?(S=ct._currentValue,u=u.parent!==S?{parent:S,pool:S}:u):u=rg(),y={baseLanes:y.baseLanes|r,cachePool:u}),l.memoizedState=y,l.childLanes=Gd(t,p,r),n.memoizedState=qd,jr(t.child,l)):(Ii(n),r=t.child,t=r.sibling,r=Wn(r,{mode:"visible",children:l.children}),r.return=n,r.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=r,n.memoizedState=null,r)}function Fd(t,n){return n=Uo({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uo(t,n){return t=$t(22,t,null,n),t.lanes=0,t}function Yd(t,n,r){return Cs(n,t.child,null,r),t=Fd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function v_(t,n,r){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n),ld(t.return,n,r)}function Qd(t,n,r,l,u,d){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:u,treeForkCount:d}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=r,p.tailMode=u,p.treeForkCount=d)}function b_(t,n,r){var l=n.pendingProps,u=l.revealOrder,d=l.tail;l=l.children;var p=lt.current,y=(p&2)!==0;if(y?(p=p&1|2,n.flags|=128):p&=1,q(lt,p),Ct(t,n,l,r),l=xe?xr:0,!y&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v_(t,r,n);else if(t.tag===19)v_(t,r,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(r=n.child,u=null;r!==null;)t=r.alternate,t!==null&&xo(t)===null&&(u=r),r=r.sibling;r=u,r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null),Qd(n,!1,u,r,d,l);break;case"backwards":case"unstable_legacy-backwards":for(r=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&xo(t)===null){n.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}Qd(n,!0,r,null,d,l);break;case"together":Qd(n,!1,null,null,void 0,l);break;default:n.memoizedState=null}return n.child}function ni(t,n,r){if(t!==null&&(n.dependencies=t.dependencies),Ui|=n.lanes,(r&n.childLanes)===0)if(t!==null){if(ya(t,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,r=Wn(t,t.pendingProps),n.child=r,r.return=n;t.sibling!==null;)t=t.sibling,r=r.sibling=Wn(t,t.pendingProps),r.return=n;r.sibling=null}return n.child}function Kd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&po(t)))}function JS(t,n,r){switch(n.tag){case 3:ce(n,n.stateNode.containerInfo),Ni(n,ct,t.memoizedState.cache),bs();break;case 27:case 5:Lt(n);break;case 4:ce(n,n.stateNode.containerInfo);break;case 10:Ni(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,vd(n),null;break;case 13:var l=n.memoizedState;if(l!==null)return l.dehydrated!==null?(Ii(n),n.flags|=128,null):(r&n.child.childLanes)!==0?y_(t,n,r):(Ii(n),t=ni(t,n,r),t!==null?t.sibling:null);Ii(n);break;case 19:var u=(t.flags&128)!==0;if(l=(r&n.childLanes)!==0,l||(ya(t,n,r,!1),l=(r&n.childLanes)!==0),u){if(l)return b_(t,n,r);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),q(lt,lt.current),l)break;return null;case 22:return n.lanes=0,h_(t,n,r,n.pendingProps);case 24:Ni(n,ct,t.memoizedState.cache)}return ni(t,n,r)}function E_(t,n,r){if(t!==null)if(t.memoizedProps!==n.pendingProps)dt=!0;else{if(!Kd(t,r)&&(n.flags&128)===0)return dt=!1,JS(t,n,r);dt=(t.flags&131072)!==0}else dt=!1,xe&&(n.flags&1048576)!==0&&Jp(n,xr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var l=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")Ju(t)?(l=As(t,l),n.tag=1,n=g_(null,n,t,l,r)):(n.tag=0,n=Pd(null,n,t,l,r));else{if(t!=null){var u=t.$$typeof;if(u===ue){n.tag=11,n=c_(null,n,t,l,r);break e}else if(u===P){n.tag=14,n=u_(null,n,t,l,r);break e}}throw n=Je(t)||t,Error(a(306,n,""))}}return n;case 0:return Pd(t,n,n.type,n.pendingProps,r);case 1:return l=n.type,u=As(l,n.pendingProps),g_(t,n,l,u,r);case 3:e:{if(ce(n,n.stateNode.containerInfo),t===null)throw Error(a(387));l=n.pendingProps;var d=n.memoizedState;u=d.element,md(t,n),Ir(n,l,null,r);var p=n.memoizedState;if(l=p.cache,Ni(n,ct,l),l!==d.cache&&od(n,[ct],r,!0),Or(),l=p.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=__(t,n,l,r);break e}else if(l!==u){u=un(Error(a(424)),n),wr(u),n=__(t,n,l,r);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=pn(t.firstChild),wt=n,xe=!0,Ti=null,fn=!0,r=hg(n,null,l,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling}else{if(bs(),l===u){n=ni(t,n,r);break e}Ct(t,n,l,r)}n=n.child}return n;case 26:return Mo(t,n),t===null?(r=Dy(n.type,null,n.pendingProps,null))?n.memoizedState=r:xe||(r=n.type,t=n.pendingProps,l=$o(F.current).createElement(r),l[xt]=n,l[zt]=t,Nt(l,r,t),pt(l),n.stateNode=l):n.memoizedState=Dy(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Lt(n),t===null&&xe&&(l=n.stateNode=Ry(n.type,n.pendingProps,F.current),wt=n,fn=!0,u=We,Bi(n.type)?(Nh=u,We=pn(l.firstChild)):We=u),Ct(t,n,n.pendingProps.children,r),Mo(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=l=We)&&(l=Rx(l,n.type,n.pendingProps,fn),l!==null?(n.stateNode=l,wt=n,We=pn(l.firstChild),fn=!1,u=!0):u=!1),u||Ci(n)),Lt(n),u=n.type,d=n.pendingProps,p=t!==null?t.memoizedProps:null,l=d.children,Sh(u,d)?l=null:p!==null&&Sh(u,p)&&(n.flags|=32),n.memoizedState!==null&&(u=Ed(t,n,GS,null,null,r),$r._currentValue=u),Mo(t,n),Ct(t,n,l,r),n.child;case 6:return t===null&&xe&&((t=r=We)&&(r=Ox(r,n.pendingProps,fn),r!==null?(n.stateNode=r,wt=n,We=null,t=!0):t=!1),t||Ci(n)),null;case 13:return y_(t,n,r);case 4:return ce(n,n.stateNode.containerInfo),l=n.pendingProps,t===null?n.child=Cs(n,null,l,r):Ct(t,n,l,r),n.child;case 11:return c_(t,n,n.type,n.pendingProps,r);case 7:return Ct(t,n,n.pendingProps,r),n.child;case 8:return Ct(t,n,n.pendingProps.children,r),n.child;case 12:return Ct(t,n,n.pendingProps.children,r),n.child;case 10:return l=n.pendingProps,Ni(n,n.type,l.value),Ct(t,n,l.children,r),n.child;case 9:return u=n.type._context,l=n.pendingProps.children,Ss(n),u=Tt(u),l=l(u),n.flags|=1,Ct(t,n,l,r),n.child;case 14:return u_(t,n,n.type,n.pendingProps,r);case 15:return d_(t,n,n.type,n.pendingProps,r);case 19:return b_(t,n,r);case 31:return ZS(t,n,r);case 22:return h_(t,n,r,n.pendingProps);case 24:return Ss(n),l=Tt(ct),t===null?(u=dd(),u===null&&(u=Ve,d=cd(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=r),u=d),n.memoizedState={parent:l,cache:u},fd(n),Ni(n,ct,u)):((t.lanes&r)!==0&&(md(t,n),Ir(n,null,null,r),Or()),u=t.memoizedState,d=n.memoizedState,u.parent!==l?(u={parent:l,cache:l},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ni(n,ct,l)):(l=d.cache,Ni(n,ct,l),l!==u.cache&&od(n,[ct],r,!0))),Ct(t,n,n.pendingProps.children,r),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function ii(t){t.flags|=4}function Xd(t,n,r,l,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(K_())t.flags|=8192;else throw Ts=vo,hd}else t.flags&=-16777217}function S_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ly(n))if(K_())t.flags|=8192;else throw Ts=vo,hd}function jo(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?tp():536870912,t.lanes|=n,Oa|=n)}function Lr(t,n){if(!xe)switch(t.tailMode){case"hidden":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t.tail=null:r.sibling=null;break;case"collapsed":r=t.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,r=0,l=0;if(n)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=l,t.childLanes=r,n}function ex(t,n,r){var l=n.pendingProps;switch(id(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return r=n.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),n.memoizedState.cache!==l&&(n.flags|=2048),Jn(ct),Te(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(_a(n)?ii(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ad())),$e(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(ii(n),d!==null?($e(n),S_(n,d)):($e(n),Xd(n,u,null,l,r))):d?d!==t.memoizedState?(ii(n),$e(n),S_(n,d)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==l&&ii(n),$e(n),Xd(n,u,t,l,r)),null;case 27:if(Js(n),r=F.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&ii(n);else{if(!l){if(n.stateNode===null)throw Error(a(166));return $e(n),null}t=Q.current,_a(n)?tg(n):(t=Ry(u,l,r),n.stateNode=t,ii(n))}return $e(n),null;case 5:if(Js(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==l&&ii(n);else{if(!l){if(n.stateNode===null)throw Error(a(166));return $e(n),null}if(d=Q.current,_a(n))tg(n);else{var p=$o(F.current);switch(d){case 1:d=p.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=p.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=p.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=p.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=p.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?p.createElement("select",{is:l.is}):p.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?p.createElement(u,{is:l.is}):p.createElement(u)}}d[xt]=n,d[zt]=l;e:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)d.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break e;for(;p.sibling===null;){if(p.return===null||p.return===n)break e;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=d;e:switch(Nt(d,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ii(n)}}return $e(n),Xd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,r),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==l&&ii(n);else{if(typeof l!="string"&&n.stateNode===null)throw Error(a(166));if(t=F.current,_a(n)){if(t=n.stateNode,r=n.memoizedProps,l=null,u=wt,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}t[xt]=n,t=!!(t.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||yy(t.nodeValue,r)),t||Ci(n,!0)}else t=$o(t).createTextNode(l),t[xt]=n,n.stateNode=t}return $e(n),null;case 31:if(r=n.memoizedState,t===null||t.memoizedState!==null){if(l=_a(n),r!==null){if(t===null){if(!l)throw Error(a(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[xt]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else r=ad(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return n.flags&256?(Jt(n),n):(Jt(n),null);if((n.flags&128)!==0)throw Error(a(558))}return $e(n),null;case 13:if(l=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=_a(n),l!==null&&l.dehydrated!==null){if(t===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[xt]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),u=!1}else u=ad(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jt(n),n):(Jt(n),null)}return Jt(n),(n.flags&128)!==0?(n.lanes=r,n):(r=l!==null,t=t!==null&&t.memoizedState!==null,r&&(l=n.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==u&&(l.flags|=2048)),r!==t&&r&&(n.child.flags|=8192),jo(n,n.updateQueue),$e(n),null);case 4:return Te(),t===null&&_h(n.stateNode.containerInfo),$e(n),null;case 10:return Jn(n.type),$e(n),null;case 19:if(L(lt),l=n.memoizedState,l===null)return $e(n),null;if(u=(n.flags&128)!==0,d=l.rendering,d===null)if(u)Lr(l,!1);else{if(rt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=xo(t),d!==null){for(n.flags|=128,Lr(l,!1),t=d.updateQueue,n.updateQueue=t,jo(n,t),n.subtreeFlags=0,t=r,r=n.child;r!==null;)Wp(r,t),r=r.sibling;return q(lt,lt.current&1|2),xe&&$n(n,l.treeForkCount),n.child}t=t.sibling}l.tail!==null&&Qt()>Po&&(n.flags|=128,u=!0,Lr(l,!1),n.lanes=4194304)}else{if(!u)if(t=xo(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,jo(n,t),Lr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!xe)return $e(n),null}else 2*Qt()-l.renderingStartTime>Po&&r!==536870912&&(n.flags|=128,u=!0,Lr(l,!1),n.lanes=4194304);l.isBackwards?(d.sibling=n.child,n.child=d):(t=l.last,t!==null?t.sibling=d:n.child=d,l.last=d)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Qt(),t.sibling=null,r=lt.current,q(lt,u?r&1|2:r&1),xe&&$n(n,l.treeForkCount),t):($e(n),null);case 22:case 23:return Jt(n),yd(),l=n.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(n.flags|=8192):l&&(n.flags|=8192),l?(r&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),r=n.updateQueue,r!==null&&jo(n,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==r&&(n.flags|=2048),t!==null&&L(xs),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Jn(ct),$e(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function tx(t,n){switch(id(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Jn(ct),Te(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Js(n),null;case 31:if(n.memoizedState!==null){if(Jt(n),n.alternate===null)throw Error(a(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jt(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return L(lt),null;case 4:return Te(),null;case 10:return Jn(n.type),null;case 22:case 23:return Jt(n),yd(),t!==null&&L(xs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Jn(ct),null;case 25:return null;default:return null}}function x_(t,n){switch(id(n),n.tag){case 3:Jn(ct),Te();break;case 26:case 27:case 5:Js(n);break;case 4:Te();break;case 31:n.memoizedState!==null&&Jt(n);break;case 13:Jt(n);break;case 19:L(lt);break;case 10:Jn(n.type);break;case 22:case 23:Jt(n),yd(),t!==null&&L(xs);break;case 24:Jn(ct)}}function zr(t,n){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){l=void 0;var d=r.create,p=r.inst;l=d(),p.destroy=l}r=r.next}while(r!==u)}}catch(y){Le(n,n.return,y)}}function ki(t,n,r){try{var l=n.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var d=u.next;l=d;do{if((l.tag&t)===t){var p=l.inst,y=p.destroy;if(y!==void 0){p.destroy=void 0,u=n;var S=r,N=y;try{N()}catch(D){Le(u,S,D)}}}l=l.next}while(l!==d)}}catch(D){Le(n,n.return,D)}}function w_(t){var n=t.updateQueue;if(n!==null){var r=t.stateNode;try{mg(n,r)}catch(l){Le(t,t.return,l)}}}function T_(t,n,r){r.props=As(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(l){Le(t,n,l)}}function Hr(t,n){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof r=="function"?t.refCleanup=r(l):r.current=l}}catch(u){Le(t,n,u)}}function Un(t,n){var r=t.ref,l=t.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(u){Le(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){Le(t,n,u)}else r.current=null}function C_(t){var n=t.type,r=t.memoizedProps,l=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break e;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(u){Le(t,t.return,u)}}function Wd(t,n,r){try{var l=t.stateNode;xx(l,t.type,r,n),l[zt]=n}catch(u){Le(t,t.return,u)}}function N_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Bi(t.type)||t.tag===4}function $d(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||N_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Bi(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zd(t,n,r){var l=t.tag;if(l===5||l===6)t=t.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(t,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(t),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Kn));else if(l!==4&&(l===27&&Bi(t.type)&&(r=t.stateNode,n=null),t=t.child,t!==null))for(Zd(t,n,r),t=t.sibling;t!==null;)Zd(t,n,r),t=t.sibling}function Lo(t,n,r){var l=t.tag;if(l===5||l===6)t=t.stateNode,n?r.insertBefore(t,n):r.appendChild(t);else if(l!==4&&(l===27&&Bi(t.type)&&(r=t.stateNode),t=t.child,t!==null))for(Lo(t,n,r),t=t.sibling;t!==null;)Lo(t,n,r),t=t.sibling}function A_(t){var n=t.stateNode,r=t.memoizedProps;try{for(var l=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nt(n,l,r),n[xt]=t,n[zt]=r}catch(d){Le(t,t.return,d)}}var si=!1,ht=!1,Jd=!1,R_=typeof WeakSet=="function"?WeakSet:Set,gt=null;function nx(t,n){if(t=t.containerInfo,bh=sc,t=Pp(t),Yu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{r.nodeType,d.nodeType}catch{r=null;break e}var p=0,y=-1,S=-1,N=0,D=0,z=t,A=null;t:for(;;){for(var R;z!==r||u!==0&&z.nodeType!==3||(y=p+u),z!==d||l!==0&&z.nodeType!==3||(S=p+l),z.nodeType===3&&(p+=z.nodeValue.length),(R=z.firstChild)!==null;)A=z,z=R;for(;;){if(z===t)break t;if(A===r&&++N===u&&(y=p),A===d&&++D===l&&(S=p),(R=z.nextSibling)!==null)break;z=A,A=z.parentNode}z=R}r=y===-1||S===-1?null:{start:y,end:S}}else r=null}r=r||{start:0,end:0}}else r=null;for(Eh={focusedElem:t,selectionRange:r},sc=!1,gt=n;gt!==null;)if(n=gt,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,gt=t;else for(;gt!==null;){switch(n=gt,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(r=0;r<t.length;r++)u=t[r],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,r=n,u=d.memoizedProps,d=d.memoizedState,l=r.stateNode;try{var K=As(r.type,u);t=l.getSnapshotBeforeUpdate(K,d),l.__reactInternalSnapshotBeforeUpdate=t}catch(ne){Le(r,r.return,ne)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,r=t.nodeType,r===9)wh(t);else if(r===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":wh(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=n.sibling,t!==null){t.return=n.return,gt=t;break}gt=n.return}}function O_(t,n,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:ri(t,r),l&4&&zr(5,r);break;case 1:if(ri(t,r),l&4)if(t=r.stateNode,n===null)try{t.componentDidMount()}catch(p){Le(r,r.return,p)}else{var u=As(r.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Le(r,r.return,p)}}l&64&&w_(r),l&512&&Hr(r,r.return);break;case 3:if(ri(t,r),l&64&&(t=r.updateQueue,t!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{mg(t,n)}catch(p){Le(r,r.return,p)}}break;case 27:n===null&&l&4&&A_(r);case 26:case 5:ri(t,r),n===null&&l&4&&C_(r),l&512&&Hr(r,r.return);break;case 12:ri(t,r);break;case 31:ri(t,r),l&4&&k_(t,r);break;case 13:ri(t,r),l&4&&M_(t,r),l&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=dx.bind(null,r),Ix(t,r))));break;case 22:if(l=r.memoizedState!==null||si,!l){n=n!==null&&n.memoizedState!==null||ht,u=si;var d=ht;si=l,(ht=n)&&!d?li(t,r,(r.subtreeFlags&8772)!==0):ri(t,r),si=u,ht=d}break;case 30:break;default:ri(t,r)}}function I_(t){var n=t.alternate;n!==null&&(t.alternate=null,I_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ru(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var et=null,Bt=!1;function ai(t,n,r){for(r=r.child;r!==null;)D_(t,n,r),r=r.sibling}function D_(t,n,r){if(Kt&&typeof Kt.onCommitFiberUnmount=="function")try{Kt.onCommitFiberUnmount(cr,r)}catch{}switch(r.tag){case 26:ht||Un(r,n),ai(t,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:ht||Un(r,n);var l=et,u=Bt;Bi(r.type)&&(et=r.stateNode,Bt=!1),ai(t,n,r),Kr(r.stateNode),et=l,Bt=u;break;case 5:ht||Un(r,n);case 6:if(l=et,u=Bt,et=null,ai(t,n,r),et=l,Bt=u,et!==null)if(Bt)try{(et.nodeType===9?et.body:et.nodeName==="HTML"?et.ownerDocument.body:et).removeChild(r.stateNode)}catch(d){Le(r,n,d)}else try{et.removeChild(r.stateNode)}catch(d){Le(r,n,d)}break;case 18:et!==null&&(Bt?(t=et,wy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),za(t)):wy(et,r.stateNode));break;case 4:l=et,u=Bt,et=r.stateNode.containerInfo,Bt=!0,ai(t,n,r),et=l,Bt=u;break;case 0:case 11:case 14:case 15:ki(2,r,n),ht||ki(4,r,n),ai(t,n,r);break;case 1:ht||(Un(r,n),l=r.stateNode,typeof l.componentWillUnmount=="function"&&T_(r,n,l)),ai(t,n,r);break;case 21:ai(t,n,r);break;case 22:ht=(l=ht)||r.memoizedState!==null,ai(t,n,r),ht=l;break;default:ai(t,n,r)}}function k_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{za(t)}catch(r){Le(n,n.return,r)}}}function M_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{za(t)}catch(r){Le(n,n.return,r)}}function ix(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new R_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new R_),n;default:throw Error(a(435,t.tag))}}function zo(t,n){var r=ix(t);n.forEach(function(l){if(!r.has(l)){r.add(l);var u=hx.bind(null,t,l);l.then(u,u)}})}function Pt(t,n){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],d=t,p=n,y=p;e:for(;y!==null;){switch(y.tag){case 27:if(Bi(y.type)){et=y.stateNode,Bt=!1;break e}break;case 5:et=y.stateNode,Bt=!1;break e;case 3:case 4:et=y.stateNode.containerInfo,Bt=!0;break e}y=y.return}if(et===null)throw Error(a(160));D_(d,p,u),et=null,Bt=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)U_(n,t),n=n.sibling}var wn=null;function U_(t,n){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Pt(n,t),qt(t),l&4&&(ki(3,t,t.return),zr(3,t),ki(5,t,t.return));break;case 1:Pt(n,t),qt(t),l&512&&(ht||r===null||Un(r,r.return)),l&64&&si&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var u=wn;if(Pt(n,t),qt(t),l&512&&(ht||r===null||Un(r,r.return)),l&4){var d=r!==null?r.memoizedState:null;if(l=t.memoizedState,r===null)if(l===null)if(t.stateNode===null){e:{l=t.type,r=t.memoizedProps,u=u.ownerDocument||u;t:switch(l){case"title":d=u.getElementsByTagName("title")[0],(!d||d[hr]||d[xt]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(l),u.head.insertBefore(d,u.querySelector("head > title"))),Nt(d,l,r),d[xt]=t,pt(d),l=d;break e;case"link":var p=Uy("link","href",u).get(l+(r.href||""));if(p){for(var y=0;y<p.length;y++)if(d=p[y],d.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&d.getAttribute("rel")===(r.rel==null?null:r.rel)&&d.getAttribute("title")===(r.title==null?null:r.title)&&d.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){p.splice(y,1);break t}}d=u.createElement(l),Nt(d,l,r),u.head.appendChild(d);break;case"meta":if(p=Uy("meta","content",u).get(l+(r.content||""))){for(y=0;y<p.length;y++)if(d=p[y],d.getAttribute("content")===(r.content==null?null:""+r.content)&&d.getAttribute("name")===(r.name==null?null:r.name)&&d.getAttribute("property")===(r.property==null?null:r.property)&&d.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&d.getAttribute("charset")===(r.charSet==null?null:r.charSet)){p.splice(y,1);break t}}d=u.createElement(l),Nt(d,l,r),u.head.appendChild(d);break;default:throw Error(a(468,l))}d[xt]=t,pt(d),l=d}t.stateNode=l}else jy(u,t.type,t.stateNode);else t.stateNode=My(u,l,t.memoizedProps);else d!==l?(d===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):d.count--,l===null?jy(u,t.type,t.stateNode):My(u,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Wd(t,t.memoizedProps,r.memoizedProps)}break;case 27:Pt(n,t),qt(t),l&512&&(ht||r===null||Un(r,r.return)),r!==null&&l&4&&Wd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(Pt(n,t),qt(t),l&512&&(ht||r===null||Un(r,r.return)),t.flags&32){u=t.stateNode;try{la(u,"")}catch(K){Le(t,t.return,K)}}l&4&&t.stateNode!=null&&(u=t.memoizedProps,Wd(t,u,r!==null?r.memoizedProps:u)),l&1024&&(Jd=!0);break;case 6:if(Pt(n,t),qt(t),l&4){if(t.stateNode===null)throw Error(a(162));l=t.memoizedProps,r=t.stateNode;try{r.nodeValue=l}catch(K){Le(t,t.return,K)}}break;case 3:if(ec=null,u=wn,wn=Zo(n.containerInfo),Pt(n,t),wn=u,qt(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{za(n.containerInfo)}catch(K){Le(t,t.return,K)}Jd&&(Jd=!1,j_(t));break;case 4:l=wn,wn=Zo(t.stateNode.containerInfo),Pt(n,t),qt(t),wn=l;break;case 12:Pt(n,t),qt(t);break;case 31:Pt(n,t),qt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,zo(t,l)));break;case 13:Pt(n,t),qt(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Bo=Qt()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,zo(t,l)));break;case 22:u=t.memoizedState!==null;var S=r!==null&&r.memoizedState!==null,N=si,D=ht;if(si=N||u,ht=D||S,Pt(n,t),ht=D,si=N,qt(t),l&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(r===null||S||si||ht||Rs(t)),r=null,n=t;;){if(n.tag===5||n.tag===26){if(r===null){S=r=n;try{if(d=S.stateNode,u)p=d.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none";else{y=S.stateNode;var z=S.memoizedProps.style,A=z!=null&&z.hasOwnProperty("display")?z.display:null;y.style.display=A==null||typeof A=="boolean"?"":(""+A).trim()}}catch(K){Le(S,S.return,K)}}}else if(n.tag===6){if(r===null){S=n;try{S.stateNode.nodeValue=u?"":S.memoizedProps}catch(K){Le(S,S.return,K)}}}else if(n.tag===18){if(r===null){S=n;try{var R=S.stateNode;u?Ty(R,!0):Ty(S.stateNode,!1)}catch(K){Le(S,S.return,K)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;r===n&&(r=null),n=n.return}r===n&&(r=null),n.sibling.return=n.return,n=n.sibling}l&4&&(l=t.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,zo(t,r))));break;case 19:Pt(n,t),qt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,zo(t,l)));break;case 30:break;case 21:break;default:Pt(n,t),qt(t)}}function qt(t){var n=t.flags;if(n&2){try{for(var r,l=t.return;l!==null;){if(N_(l)){r=l;break}l=l.return}if(r==null)throw Error(a(160));switch(r.tag){case 27:var u=r.stateNode,d=$d(t);Lo(t,d,u);break;case 5:var p=r.stateNode;r.flags&32&&(la(p,""),r.flags&=-33);var y=$d(t);Lo(t,y,p);break;case 3:case 4:var S=r.stateNode.containerInfo,N=$d(t);Zd(t,N,S);break;default:throw Error(a(161))}}catch(D){Le(t,t.return,D)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function j_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;j_(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ri(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)O_(t,n.alternate,n),n=n.sibling}function Rs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:ki(4,n,n.return),Rs(n);break;case 1:Un(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&T_(n,n.return,r),Rs(n);break;case 27:Kr(n.stateNode);case 26:case 5:Un(n,n.return),Rs(n);break;case 22:n.memoizedState===null&&Rs(n);break;case 30:Rs(n);break;default:Rs(n)}t=t.sibling}}function li(t,n,r){for(r=r&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var l=n.alternate,u=t,d=n,p=d.flags;switch(d.tag){case 0:case 11:case 15:li(u,d,r),zr(4,d);break;case 1:if(li(u,d,r),l=d,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(N){Le(l,l.return,N)}if(l=d,u=l.updateQueue,u!==null){var y=l.stateNode;try{var S=u.shared.hiddenCallbacks;if(S!==null)for(u.shared.hiddenCallbacks=null,u=0;u<S.length;u++)fg(S[u],y)}catch(N){Le(l,l.return,N)}}r&&p&64&&w_(d),Hr(d,d.return);break;case 27:A_(d);case 26:case 5:li(u,d,r),r&&l===null&&p&4&&C_(d),Hr(d,d.return);break;case 12:li(u,d,r);break;case 31:li(u,d,r),r&&p&4&&k_(u,d);break;case 13:li(u,d,r),r&&p&4&&M_(u,d);break;case 22:d.memoizedState===null&&li(u,d,r),Hr(d,d.return);break;case 30:break;default:li(u,d,r)}n=n.sibling}}function eh(t,n){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Tr(r))}function th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Tr(t))}function Tn(t,n,r,l){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)L_(t,n,r,l),n=n.sibling}function L_(t,n,r,l){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Tn(t,n,r,l),u&2048&&zr(9,n);break;case 1:Tn(t,n,r,l);break;case 3:Tn(t,n,r,l),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Tr(t)));break;case 12:if(u&2048){Tn(t,n,r,l),t=n.stateNode;try{var d=n.memoizedProps,p=d.id,y=d.onPostCommit;typeof y=="function"&&y(p,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(S){Le(n,n.return,S)}}else Tn(t,n,r,l);break;case 31:Tn(t,n,r,l);break;case 13:Tn(t,n,r,l);break;case 23:break;case 22:d=n.stateNode,p=n.alternate,n.memoizedState!==null?d._visibility&2?Tn(t,n,r,l):Br(t,n):d._visibility&2?Tn(t,n,r,l):(d._visibility|=2,Na(t,n,r,l,(n.subtreeFlags&10256)!==0||!1)),u&2048&&eh(p,n);break;case 24:Tn(t,n,r,l),u&2048&&th(n.alternate,n);break;default:Tn(t,n,r,l)}}function Na(t,n,r,l,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,p=n,y=r,S=l,N=p.flags;switch(p.tag){case 0:case 11:case 15:Na(d,p,y,S,u),zr(8,p);break;case 23:break;case 22:var D=p.stateNode;p.memoizedState!==null?D._visibility&2?Na(d,p,y,S,u):Br(d,p):(D._visibility|=2,Na(d,p,y,S,u)),u&&N&2048&&eh(p.alternate,p);break;case 24:Na(d,p,y,S,u),u&&N&2048&&th(p.alternate,p);break;default:Na(d,p,y,S,u)}n=n.sibling}}function Br(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=t,l=n,u=l.flags;switch(l.tag){case 22:Br(r,l),u&2048&&eh(l.alternate,l);break;case 24:Br(r,l),u&2048&&th(l.alternate,l);break;default:Br(r,l)}n=n.sibling}}var Pr=8192;function Aa(t,n,r){if(t.subtreeFlags&Pr)for(t=t.child;t!==null;)z_(t,n,r),t=t.sibling}function z_(t,n,r){switch(t.tag){case 26:Aa(t,n,r),t.flags&Pr&&t.memoizedState!==null&&Vx(r,wn,t.memoizedState,t.memoizedProps);break;case 5:Aa(t,n,r);break;case 3:case 4:var l=wn;wn=Zo(t.stateNode.containerInfo),Aa(t,n,r),wn=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Pr,Pr=16777216,Aa(t,n,r),Pr=l):Aa(t,n,r));break;default:Aa(t,n,r)}}function H_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function qr(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];gt=l,P_(l,t)}H_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)B_(t),t=t.sibling}function B_(t){switch(t.tag){case 0:case 11:case 15:qr(t),t.flags&2048&&ki(9,t,t.return);break;case 3:qr(t);break;case 12:qr(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ho(t)):qr(t);break;default:qr(t)}}function Ho(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];gt=l,P_(l,t)}H_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ki(8,n,n.return),Ho(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Ho(n));break;default:Ho(n)}t=t.sibling}}function P_(t,n){for(;gt!==null;){var r=gt;switch(r.tag){case 0:case 11:case 15:ki(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Tr(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,gt=l;else e:for(r=t;gt!==null;){l=gt;var u=l.sibling,d=l.return;if(I_(l),l===r){gt=null;break e}if(u!==null){u.return=d,gt=u;break e}gt=d}}}var sx={getCacheForType:function(t){var n=Tt(ct),r=n.data.get(t);return r===void 0&&(r=t(),n.data.set(t,r)),r},cacheSignal:function(){return Tt(ct).controller.signal}},ax=typeof WeakMap=="function"?WeakMap:Map,ke=0,Ve=null,_e=null,be=0,je=0,en=null,Mi=!1,Ra=!1,nh=!1,oi=0,rt=0,Ui=0,Os=0,ih=0,tn=0,Oa=0,Vr=null,Vt=null,sh=!1,Bo=0,q_=0,Po=1/0,qo=null,ji=null,ft=0,Li=null,Ia=null,ci=0,ah=0,rh=null,V_=null,Gr=0,lh=null;function nn(){return(ke&2)!==0&&be!==0?be&-be:I.T!==null?fh():ap()}function G_(){if(tn===0)if((be&536870912)===0||xe){var t=Xl;Xl<<=1,(Xl&3932160)===0&&(Xl=262144),tn=t}else tn=536870912;return t=Zt.current,t!==null&&(t.flags|=32),tn}function Gt(t,n,r){(t===Ve&&(je===2||je===9)||t.cancelPendingCommit!==null)&&(Da(t,0),zi(t,be,tn,!1)),dr(t,r),((ke&2)===0||t!==Ve)&&(t===Ve&&((ke&2)===0&&(Os|=r),rt===4&&zi(t,be,tn,!1)),jn(t))}function F_(t,n,r){if((ke&6)!==0)throw Error(a(327));var l=!r&&(n&127)===0&&(n&t.expiredLanes)===0||ur(t,n),u=l?ox(t,n):ch(t,n,!0),d=l;do{if(u===0){Ra&&!l&&zi(t,n,0,!1);break}else{if(r=t.current.alternate,d&&!rx(r)){u=ch(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;e:{var y=t;u=Vr;var S=y.current.memoizedState.isDehydrated;if(S&&(Da(y,p).flags|=256),p=ch(y,p,!1),p!==2){if(nh&&!S){y.errorRecoveryDisabledLanes|=d,Os|=d,u=4;break e}d=Vt,Vt=u,d!==null&&(Vt===null?Vt=d:Vt.push.apply(Vt,d))}u=p}if(d=!1,u!==2)continue}}if(u===1){Da(t,0),zi(t,n,0,!0);break}e:{switch(l=t,d=u,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:zi(l,n,tn,!Mi);break e;case 2:Vt=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(u=Bo+300-Qt(),10<u)){if(zi(l,n,tn,!Mi),$l(l,0,!0)!==0)break e;ci=n,l.timeoutHandle=Sy(Y_.bind(null,l,r,Vt,qo,sh,n,tn,Os,Oa,Mi,d,"Throttled",-0,0),u);break e}Y_(l,r,Vt,qo,sh,n,tn,Os,Oa,Mi,d,null,-0,0)}}break}while(!0);jn(t)}function Y_(t,n,r,l,u,d,p,y,S,N,D,z,A,R){if(t.timeoutHandle=-1,z=n.subtreeFlags,z&8192||(z&16785408)===16785408){z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kn},z_(n,d,z);var K=(d&62914560)===d?Bo-Qt():(d&4194048)===d?q_-Qt():0;if(K=Gx(z,K),K!==null){ci=d,t.cancelPendingCommit=K(ey.bind(null,t,n,d,r,l,u,p,y,S,D,z,null,A,R)),zi(t,d,p,!N);return}}ey(t,n,d,r,l,u,p,y,S)}function rx(t){for(var n=t;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var u=r[l],d=u.getSnapshot;u=u.value;try{if(!Wt(d(),u))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function zi(t,n,r,l){n&=~ih,n&=~Os,t.suspendedLanes|=n,t.pingedLanes&=~n,l&&(t.warmLanes|=n),l=t.expirationTimes;for(var u=n;0<u;){var d=31-Xt(u),p=1<<d;l[d]=-1,u&=~p}r!==0&&np(t,r,n)}function Vo(){return(ke&6)===0?(Fr(0),!1):!0}function oh(){if(_e!==null){if(je===0)var t=_e.return;else t=_e,Zn=Es=null,wd(t),Sa=null,Nr=0,t=_e;for(;t!==null;)x_(t.alternate,t),t=t.return;_e=null}}function Da(t,n){var r=t.timeoutHandle;r!==-1&&(t.timeoutHandle=-1,Cx(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),ci=0,oh(),Ve=t,_e=r=Wn(t.current,null),be=n,je=0,en=null,Mi=!1,Ra=ur(t,n),nh=!1,Oa=tn=ih=Os=Ui=rt=0,Vt=Vr=null,sh=!1,(n&8)!==0&&(n|=n&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=n;0<l;){var u=31-Xt(l),d=1<<u;n|=t[u],l&=~d}return oi=n,co(),r}function Q_(t,n){de=null,I.H=Ur,n===Ea||n===yo?(n=cg(),je=3):n===hd?(n=cg(),je=4):je=n===Bd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,en=n,_e===null&&(rt=1,Do(t,un(n,t.current)))}function K_(){var t=Zt.current;return t===null?!0:(be&4194048)===be?mn===null:(be&62914560)===be||(be&536870912)!==0?t===mn:!1}function X_(){var t=I.H;return I.H=Ur,t===null?Ur:t}function W_(){var t=I.A;return I.A=sx,t}function Go(){rt=4,Mi||(be&4194048)!==be&&Zt.current!==null||(Ra=!0),(Ui&134217727)===0&&(Os&134217727)===0||Ve===null||zi(Ve,be,tn,!1)}function ch(t,n,r){var l=ke;ke|=2;var u=X_(),d=W_();(Ve!==t||be!==n)&&(qo=null,Da(t,n)),n=!1;var p=rt;e:do try{if(je!==0&&_e!==null){var y=_e,S=en;switch(je){case 8:oh(),p=6;break e;case 3:case 2:case 9:case 6:Zt.current===null&&(n=!0);var N=je;if(je=0,en=null,ka(t,y,S,N),r&&Ra){p=0;break e}break;default:N=je,je=0,en=null,ka(t,y,S,N)}}lx(),p=rt;break}catch(D){Q_(t,D)}while(!0);return n&&t.shellSuspendCounter++,Zn=Es=null,ke=l,I.H=u,I.A=d,_e===null&&(Ve=null,be=0,co()),p}function lx(){for(;_e!==null;)$_(_e)}function ox(t,n){var r=ke;ke|=2;var l=X_(),u=W_();Ve!==t||be!==n?(qo=null,Po=Qt()+500,Da(t,n)):Ra=ur(t,n);e:do try{if(je!==0&&_e!==null){n=_e;var d=en;t:switch(je){case 1:je=0,en=null,ka(t,n,d,1);break;case 2:case 9:if(lg(d)){je=0,en=null,Z_(n);break}n=function(){je!==2&&je!==9||Ve!==t||(je=7),jn(t)},d.then(n,n);break e;case 3:je=7;break e;case 4:je=5;break e;case 7:lg(d)?(je=0,en=null,Z_(n)):(je=0,en=null,ka(t,n,d,7));break;case 5:var p=null;switch(_e.tag){case 26:p=_e.memoizedState;case 5:case 27:var y=_e;if(p?Ly(p):y.stateNode.complete){je=0,en=null;var S=y.sibling;if(S!==null)_e=S;else{var N=y.return;N!==null?(_e=N,Fo(N)):_e=null}break t}}je=0,en=null,ka(t,n,d,5);break;case 6:je=0,en=null,ka(t,n,d,6);break;case 8:oh(),rt=6;break e;default:throw Error(a(462))}}cx();break}catch(D){Q_(t,D)}while(!0);return Zn=Es=null,I.H=l,I.A=u,ke=r,_e!==null?0:(Ve=null,be=0,co(),rt)}function cx(){for(;_e!==null&&!DE();)$_(_e)}function $_(t){var n=E_(t.alternate,t,oi);t.memoizedProps=t.pendingProps,n===null?Fo(t):_e=n}function Z_(t){var n=t,r=n.alternate;switch(n.tag){case 15:case 0:n=p_(r,n,n.pendingProps,n.type,void 0,be);break;case 11:n=p_(r,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:wd(n);default:x_(r,n),n=_e=Wp(n,oi),n=E_(r,n,oi)}t.memoizedProps=t.pendingProps,n===null?Fo(t):_e=n}function ka(t,n,r,l){Zn=Es=null,wd(n),Sa=null,Nr=0;var u=n.return;try{if($S(t,u,n,r,be)){rt=1,Do(t,un(r,t.current)),_e=null;return}}catch(d){if(u!==null)throw _e=u,d;rt=1,Do(t,un(r,t.current)),_e=null;return}n.flags&32768?(xe||l===1?t=!0:Ra||(be&536870912)!==0?t=!1:(Mi=t=!0,(l===2||l===9||l===3||l===6)&&(l=Zt.current,l!==null&&l.tag===13&&(l.flags|=16384))),J_(n,t)):Fo(n)}function Fo(t){var n=t;do{if((n.flags&32768)!==0){J_(n,Mi);return}t=n.return;var r=ex(n.alternate,n,oi);if(r!==null){_e=r;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);rt===0&&(rt=5)}function J_(t,n){do{var r=tx(t.alternate,t);if(r!==null){r.flags&=32767,_e=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=r}while(t!==null);rt=6,_e=null}function ey(t,n,r,l,u,d,p,y,S){t.cancelPendingCommit=null;do Yo();while(ft!==0);if((ke&6)!==0)throw Error(a(327));if(n!==null){if(n===t.current)throw Error(a(177));if(d=n.lanes|n.childLanes,d|=$u,qE(t,r,d,p,y,S),t===Ve&&(_e=Ve=null,be=0),Ia=n,Li=t,ci=r,ah=d,rh=u,V_=l,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,fx(Ql,function(){return ay(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||l){l=I.T,I.T=null,u=V.p,V.p=2,p=ke,ke|=4;try{nx(t,n,r)}finally{ke=p,V.p=u,I.T=l}}ft=1,ty(),ny(),iy()}}function ty(){if(ft===1){ft=0;var t=Li,n=Ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=I.T,I.T=null;var l=V.p;V.p=2;var u=ke;ke|=4;try{U_(n,t);var d=Eh,p=Pp(t.containerInfo),y=d.focusedElem,S=d.selectionRange;if(p!==y&&y&&y.ownerDocument&&Bp(y.ownerDocument.documentElement,y)){if(S!==null&&Yu(y)){var N=S.start,D=S.end;if(D===void 0&&(D=N),"selectionStart"in y)y.selectionStart=N,y.selectionEnd=Math.min(D,y.value.length);else{var z=y.ownerDocument||document,A=z&&z.defaultView||window;if(A.getSelection){var R=A.getSelection(),K=y.textContent.length,ne=Math.min(S.start,K),Be=S.end===void 0?ne:Math.min(S.end,K);!R.extend&&ne>Be&&(p=Be,Be=ne,ne=p);var T=Hp(y,ne),x=Hp(y,Be);if(T&&x&&(R.rangeCount!==1||R.anchorNode!==T.node||R.anchorOffset!==T.offset||R.focusNode!==x.node||R.focusOffset!==x.offset)){var C=z.createRange();C.setStart(T.node,T.offset),R.removeAllRanges(),ne>Be?(R.addRange(C),R.extend(x.node,x.offset)):(C.setEnd(x.node,x.offset),R.addRange(C))}}}}for(z=[],R=y;R=R.parentNode;)R.nodeType===1&&z.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof y.focus=="function"&&y.focus(),y=0;y<z.length;y++){var U=z[y];U.element.scrollLeft=U.left,U.element.scrollTop=U.top}}sc=!!bh,Eh=bh=null}finally{ke=u,V.p=l,I.T=r}}t.current=n,ft=2}}function ny(){if(ft===2){ft=0;var t=Li,n=Ia,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=I.T,I.T=null;var l=V.p;V.p=2;var u=ke;ke|=4;try{O_(t,n.alternate,n)}finally{ke=u,V.p=l,I.T=r}}ft=3}}function iy(){if(ft===4||ft===3){ft=0,kE();var t=Li,n=Ia,r=ci,l=V_;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ft=5:(ft=0,Ia=Li=null,sy(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(ji=null),Nu(r),n=n.stateNode,Kt&&typeof Kt.onCommitFiberRoot=="function")try{Kt.onCommitFiberRoot(cr,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=I.T,u=V.p,V.p=2,I.T=null;try{for(var d=t.onRecoverableError,p=0;p<l.length;p++){var y=l[p];d(y.value,{componentStack:y.stack})}}finally{I.T=n,V.p=u}}(ci&3)!==0&&Yo(),jn(t),u=t.pendingLanes,(r&261930)!==0&&(u&42)!==0?t===lh?Gr++:(Gr=0,lh=t):Gr=0,Fr(0)}}function sy(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Tr(n)))}function Yo(){return ty(),ny(),iy(),ay()}function ay(){if(ft!==5)return!1;var t=Li,n=ah;ah=0;var r=Nu(ci),l=I.T,u=V.p;try{V.p=32>r?32:r,I.T=null,r=rh,rh=null;var d=Li,p=ci;if(ft=0,Ia=Li=null,ci=0,(ke&6)!==0)throw Error(a(331));var y=ke;if(ke|=4,B_(d.current),L_(d,d.current,p,r),ke=y,Fr(0,!1),Kt&&typeof Kt.onPostCommitFiberRoot=="function")try{Kt.onPostCommitFiberRoot(cr,d)}catch{}return!0}finally{V.p=u,I.T=l,sy(t,n)}}function ry(t,n,r){n=un(r,n),n=Hd(t.stateNode,n,2),t=Oi(t,n,2),t!==null&&(dr(t,2),jn(t))}function Le(t,n,r){if(t.tag===3)ry(t,t,r);else for(;n!==null;){if(n.tag===3){ry(n,t,r);break}else if(n.tag===1){var l=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ji===null||!ji.has(l))){t=un(r,t),r=l_(2),l=Oi(n,r,2),l!==null&&(o_(r,l,n,t),dr(l,2),jn(l));break}}n=n.return}}function uh(t,n,r){var l=t.pingCache;if(l===null){l=t.pingCache=new ax;var u=new Set;l.set(n,u)}else u=l.get(n),u===void 0&&(u=new Set,l.set(n,u));u.has(r)||(nh=!0,u.add(r),t=ux.bind(null,t,n,r),n.then(t,t))}function ux(t,n,r){var l=t.pingCache;l!==null&&l.delete(n),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,Ve===t&&(be&r)===r&&(rt===4||rt===3&&(be&62914560)===be&&300>Qt()-Bo?(ke&2)===0&&Da(t,0):ih|=r,Oa===be&&(Oa=0)),jn(t)}function ly(t,n){n===0&&(n=tp()),t=ys(t,n),t!==null&&(dr(t,n),jn(t))}function dx(t){var n=t.memoizedState,r=0;n!==null&&(r=n.retryLane),ly(t,r)}function hx(t,n){var r=0;switch(t.tag){case 31:case 13:var l=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(n),ly(t,r)}function fx(t,n){return xu(t,n)}var Qo=null,Ma=null,dh=!1,Ko=!1,hh=!1,Hi=0;function jn(t){t!==Ma&&t.next===null&&(Ma===null?Qo=Ma=t:Ma=Ma.next=t),Ko=!0,dh||(dh=!0,px())}function Fr(t,n){if(!hh&&Ko){hh=!0;do for(var r=!1,l=Qo;l!==null;){if(t!==0){var u=l.pendingLanes;if(u===0)var d=0;else{var p=l.suspendedLanes,y=l.pingedLanes;d=(1<<31-Xt(42|t)+1)-1,d&=u&~(p&~y),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,dy(l,d))}else d=be,d=$l(l,l===Ve?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||ur(l,d)||(r=!0,dy(l,d));l=l.next}while(r);hh=!1}}function mx(){oy()}function oy(){Ko=dh=!1;var t=0;Hi!==0&&Tx()&&(t=Hi);for(var n=Qt(),r=null,l=Qo;l!==null;){var u=l.next,d=cy(l,n);d===0?(l.next=null,r===null?Qo=u:r.next=u,u===null&&(Ma=r)):(r=l,(t!==0||(d&3)!==0)&&(Ko=!0)),l=u}ft!==0&&ft!==5||Fr(t),Hi!==0&&(Hi=0)}function cy(t,n){for(var r=t.suspendedLanes,l=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var p=31-Xt(d),y=1<<p,S=u[p];S===-1?((y&r)===0||(y&l)!==0)&&(u[p]=PE(y,n)):S<=n&&(t.expiredLanes|=y),d&=~y}if(n=Ve,r=be,r=$l(t,t===n?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,r===0||t===n&&(je===2||je===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&wu(l),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||ur(t,r)){if(n=r&-r,n===t.callbackPriority)return n;switch(l!==null&&wu(l),Nu(r)){case 2:case 8:r=Jm;break;case 32:r=Ql;break;case 268435456:r=ep;break;default:r=Ql}return l=uy.bind(null,t),r=xu(r,l),t.callbackPriority=n,t.callbackNode=r,n}return l!==null&&l!==null&&wu(l),t.callbackPriority=2,t.callbackNode=null,2}function uy(t,n){if(ft!==0&&ft!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Yo()&&t.callbackNode!==r)return null;var l=be;return l=$l(t,t===Ve?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(F_(t,l,n),cy(t,Qt()),t.callbackNode!=null&&t.callbackNode===r?uy.bind(null,t):null)}function dy(t,n){if(Yo())return null;F_(t,n,!0)}function px(){Nx(function(){(ke&6)!==0?xu(Zm,mx):oy()})}function fh(){if(Hi===0){var t=va;t===0&&(t=Kl,Kl<<=1,(Kl&261888)===0&&(Kl=256)),Hi=t}return Hi}function hy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:to(""+t)}function fy(t,n){var r=n.ownerDocument.createElement("input");return r.name=n.name,r.value=n.value,t.id&&r.setAttribute("form",t.id),n.parentNode.insertBefore(r,n),t=new FormData(t),r.parentNode.removeChild(r),t}function gx(t,n,r,l,u){if(n==="submit"&&r&&r.stateNode===u){var d=hy((u[zt]||null).action),p=l.submitter;p&&(n=(n=p[zt]||null)?hy(n.formAction):p.getAttribute("formAction"),n!==null&&(d=n,p=null));var y=new ao("action","action",null,l,u);t.push({event:y,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Hi!==0){var S=p?fy(u,p):new FormData(u);kd(r,{pending:!0,data:S,method:u.method,action:d},null,S)}}else typeof d=="function"&&(y.preventDefault(),S=p?fy(u,p):new FormData(u),kd(r,{pending:!0,data:S,method:u.method,action:d},d,S))},currentTarget:u}]})}}for(var mh=0;mh<Wu.length;mh++){var ph=Wu[mh],_x=ph.toLowerCase(),yx=ph[0].toUpperCase()+ph.slice(1);xn(_x,"on"+yx)}xn(Gp,"onAnimationEnd"),xn(Fp,"onAnimationIteration"),xn(Yp,"onAnimationStart"),xn("dblclick","onDoubleClick"),xn("focusin","onFocus"),xn("focusout","onBlur"),xn(MS,"onTransitionRun"),xn(US,"onTransitionStart"),xn(jS,"onTransitionCancel"),xn(Qp,"onTransitionEnd"),aa("onMouseEnter",["mouseout","mouseover"]),aa("onMouseLeave",["mouseout","mouseover"]),aa("onPointerEnter",["pointerout","pointerover"]),aa("onPointerLeave",["pointerout","pointerover"]),ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ms("onBeforeInput",["compositionend","keypress","textInput","paste"]),ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yr));function my(t,n){n=(n&4)!==0;for(var r=0;r<t.length;r++){var l=t[r],u=l.event;l=l.listeners;e:{var d=void 0;if(n)for(var p=l.length-1;0<=p;p--){var y=l[p],S=y.instance,N=y.currentTarget;if(y=y.listener,S!==d&&u.isPropagationStopped())break e;d=y,u.currentTarget=N;try{d(u)}catch(D){oo(D)}u.currentTarget=null,d=S}else for(p=0;p<l.length;p++){if(y=l[p],S=y.instance,N=y.currentTarget,y=y.listener,S!==d&&u.isPropagationStopped())break e;d=y,u.currentTarget=N;try{d(u)}catch(D){oo(D)}u.currentTarget=null,d=S}}}}function ye(t,n){var r=n[Au];r===void 0&&(r=n[Au]=new Set);var l=t+"__bubble";r.has(l)||(py(n,t,2,!1),r.add(l))}function gh(t,n,r){var l=0;n&&(l|=4),py(r,t,l,n)}var Xo="_reactListening"+Math.random().toString(36).slice(2);function _h(t){if(!t[Xo]){t[Xo]=!0,op.forEach(function(r){r!=="selectionchange"&&(vx.has(r)||gh(r,!1,t),gh(r,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Xo]||(n[Xo]=!0,gh("selectionchange",!1,n))}}function py(t,n,r,l){switch(Gy(n)){case 2:var u=Qx;break;case 8:u=Kx;break;default:u=Dh}r=u.bind(null,n,r,t),u=void 0,!Lu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),l?u!==void 0?t.addEventListener(n,r,{capture:!0,passive:u}):t.addEventListener(n,r,!0):u!==void 0?t.addEventListener(n,r,{passive:u}):t.addEventListener(n,r,!1)}function yh(t,n,r,l,u){var d=l;if((n&1)===0&&(n&2)===0&&l!==null)e:for(;;){if(l===null)return;var p=l.tag;if(p===3||p===4){var y=l.stateNode.containerInfo;if(y===u)break;if(p===4)for(p=l.return;p!==null;){var S=p.tag;if((S===3||S===4)&&p.stateNode.containerInfo===u)return;p=p.return}for(;y!==null;){if(p=na(y),p===null)return;if(S=p.tag,S===5||S===6||S===26||S===27){l=d=p;continue e}y=y.parentNode}}l=l.return}bp(function(){var N=d,D=Uu(r),z=[];e:{var A=Kp.get(t);if(A!==void 0){var R=ao,K=t;switch(t){case"keypress":if(io(r)===0)break e;case"keydown":case"keyup":R=hS;break;case"focusin":K="focus",R=Pu;break;case"focusout":K="blur",R=Pu;break;case"beforeblur":case"afterblur":R=Pu;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=eS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=pS;break;case Gp:case Fp:case Yp:R=iS;break;case Qp:R=_S;break;case"scroll":case"scrollend":R=ZE;break;case"wheel":R=vS;break;case"copy":case"cut":case"paste":R=aS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=Tp;break;case"toggle":case"beforetoggle":R=ES}var ne=(n&4)!==0,Be=!ne&&(t==="scroll"||t==="scrollend"),T=ne?A!==null?A+"Capture":null:A;ne=[];for(var x=N,C;x!==null;){var U=x;if(C=U.stateNode,U=U.tag,U!==5&&U!==26&&U!==27||C===null||T===null||(U=mr(x,T),U!=null&&ne.push(Qr(x,U,C))),Be)break;x=x.return}0<ne.length&&(A=new R(A,K,null,r,D),z.push({event:A,listeners:ne}))}}if((n&7)===0){e:{if(A=t==="mouseover"||t==="pointerover",R=t==="mouseout"||t==="pointerout",A&&r!==Mu&&(K=r.relatedTarget||r.fromElement)&&(na(K)||K[ta]))break e;if((R||A)&&(A=D.window===D?D:(A=D.ownerDocument)?A.defaultView||A.parentWindow:window,R?(K=r.relatedTarget||r.toElement,R=N,K=K?na(K):null,K!==null&&(Be=c(K),ne=K.tag,K!==Be||ne!==5&&ne!==27&&ne!==6)&&(K=null)):(R=null,K=N),R!==K)){if(ne=xp,U="onMouseLeave",T="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(ne=Tp,U="onPointerLeave",T="onPointerEnter",x="pointer"),Be=R==null?A:fr(R),C=K==null?A:fr(K),A=new ne(U,x+"leave",R,r,D),A.target=Be,A.relatedTarget=C,U=null,na(D)===N&&(ne=new ne(T,x+"enter",K,r,D),ne.target=C,ne.relatedTarget=Be,U=ne),Be=U,R&&K)t:{for(ne=bx,T=R,x=K,C=0,U=T;U;U=ne(U))C++;U=0;for(var te=x;te;te=ne(te))U++;for(;0<C-U;)T=ne(T),C--;for(;0<U-C;)x=ne(x),U--;for(;C--;){if(T===x||x!==null&&T===x.alternate){ne=T;break t}T=ne(T),x=ne(x)}ne=null}else ne=null;R!==null&&gy(z,A,R,ne,!1),K!==null&&Be!==null&&gy(z,Be,K,ne,!0)}}e:{if(A=N?fr(N):window,R=A.nodeName&&A.nodeName.toLowerCase(),R==="select"||R==="input"&&A.type==="file")var Ae=kp;else if(Ip(A))if(Mp)Ae=IS;else{Ae=RS;var X=AS}else R=A.nodeName,!R||R.toLowerCase()!=="input"||A.type!=="checkbox"&&A.type!=="radio"?N&&ku(N.elementType)&&(Ae=kp):Ae=OS;if(Ae&&(Ae=Ae(t,N))){Dp(z,Ae,r,D);break e}X&&X(t,A,N),t==="focusout"&&N&&A.type==="number"&&N.memoizedProps.value!=null&&Du(A,"number",A.value)}switch(X=N?fr(N):window,t){case"focusin":(Ip(X)||X.contentEditable==="true")&&(da=X,Qu=N,Sr=null);break;case"focusout":Sr=Qu=da=null;break;case"mousedown":Ku=!0;break;case"contextmenu":case"mouseup":case"dragend":Ku=!1,qp(z,r,D);break;case"selectionchange":if(kS)break;case"keydown":case"keyup":qp(z,r,D)}var he;if(Vu)e:{switch(t){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else ua?Rp(t,r)&&(Ee="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(Ee="onCompositionStart");Ee&&(Cp&&r.locale!=="ko"&&(ua||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&ua&&(he=Ep()):(xi=D,zu="value"in xi?xi.value:xi.textContent,ua=!0)),X=Wo(N,Ee),0<X.length&&(Ee=new wp(Ee,t,null,r,D),z.push({event:Ee,listeners:X}),he?Ee.data=he:(he=Op(r),he!==null&&(Ee.data=he)))),(he=xS?wS(t,r):TS(t,r))&&(Ee=Wo(N,"onBeforeInput"),0<Ee.length&&(X=new wp("onBeforeInput","beforeinput",null,r,D),z.push({event:X,listeners:Ee}),X.data=he)),gx(z,t,N,r,D)}my(z,n)})}function Qr(t,n,r){return{instance:t,listener:n,currentTarget:r}}function Wo(t,n){for(var r=n+"Capture",l=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=mr(t,r),u!=null&&l.unshift(Qr(t,u,d)),u=mr(t,n),u!=null&&l.push(Qr(t,u,d))),t.tag===3)return l;t=t.return}return[]}function bx(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function gy(t,n,r,l,u){for(var d=n._reactName,p=[];r!==null&&r!==l;){var y=r,S=y.alternate,N=y.stateNode;if(y=y.tag,S!==null&&S===l)break;y!==5&&y!==26&&y!==27||N===null||(S=N,u?(N=mr(r,d),N!=null&&p.unshift(Qr(r,N,S))):u||(N=mr(r,d),N!=null&&p.push(Qr(r,N,S)))),r=r.return}p.length!==0&&t.push({event:n,listeners:p})}var Ex=/\r\n?/g,Sx=/\u0000|\uFFFD/g;function _y(t){return(typeof t=="string"?t:""+t).replace(Ex,`
`).replace(Sx,"")}function yy(t,n){return n=_y(n),_y(t)===n}function He(t,n,r,l,u,d){switch(r){case"children":typeof l=="string"?n==="body"||n==="textarea"&&l===""||la(t,l):(typeof l=="number"||typeof l=="bigint")&&n!=="body"&&la(t,""+l);break;case"className":Jl(t,"class",l);break;case"tabIndex":Jl(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Jl(t,r,l);break;case"style":yp(t,l,d);break;case"data":if(n!=="object"){Jl(t,"data",l);break}case"src":case"href":if(l===""&&(n!=="a"||r!=="href")){t.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=to(""+l),t.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=to(""+l),t.setAttribute(r,l);break;case"onClick":l!=null&&(t.onclick=Kn);break;case"onScroll":l!=null&&ye("scroll",t);break;case"onScrollEnd":l!=null&&ye("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=r}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}r=to(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""+l):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":l===!0?t.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(r,l):t.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(r):t.setAttribute(r,l);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Zl(t,"popover",l);break;case"xlinkActuate":Qn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Qn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Qn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Qn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Qn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Qn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Qn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Qn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Qn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Zl(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=WE.get(r)||r,Zl(t,r,l))}}function vh(t,n,r,l,u,d){switch(r){case"style":yp(t,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(u.children!=null)throw Error(a(60));t.innerHTML=r}}break;case"children":typeof l=="string"?la(t,l):(typeof l=="number"||typeof l=="bigint")&&la(t,""+l);break;case"onScroll":l!=null&&ye("scroll",t);break;case"onScrollEnd":l!=null&&ye("scrollend",t);break;case"onClick":l!=null&&(t.onclick=Kn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!cp.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),n=r.slice(2,u?r.length-7:void 0),d=t[zt]||null,d=d!=null?d[r]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof l=="function")){typeof d!="function"&&d!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(n,l,u);break e}r in t?t[r]=l:l===!0?t.setAttribute(r,""):Zl(t,r,l)}}}function Nt(t,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var l=!1,u=!1,d;for(d in r)if(r.hasOwnProperty(d)){var p=r[d];if(p!=null)switch(d){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:He(t,n,d,p,r,null)}}u&&He(t,n,"srcSet",r.srcSet,r,null),l&&He(t,n,"src",r.src,r,null);return;case"input":ye("invalid",t);var y=d=p=u=null,S=null,N=null;for(l in r)if(r.hasOwnProperty(l)){var D=r[l];if(D!=null)switch(l){case"name":u=D;break;case"type":p=D;break;case"checked":S=D;break;case"defaultChecked":N=D;break;case"value":d=D;break;case"defaultValue":y=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(a(137,n));break;default:He(t,n,l,D,r,null)}}mp(t,d,y,S,N,p,u,!1);return;case"select":ye("invalid",t),l=p=d=null;for(u in r)if(r.hasOwnProperty(u)&&(y=r[u],y!=null))switch(u){case"value":d=y;break;case"defaultValue":p=y;break;case"multiple":l=y;default:He(t,n,u,y,r,null)}n=d,r=p,t.multiple=!!l,n!=null?ra(t,!!l,n,!1):r!=null&&ra(t,!!l,r,!0);return;case"textarea":ye("invalid",t),d=u=l=null;for(p in r)if(r.hasOwnProperty(p)&&(y=r[p],y!=null))switch(p){case"value":l=y;break;case"defaultValue":u=y;break;case"children":d=y;break;case"dangerouslySetInnerHTML":if(y!=null)throw Error(a(91));break;default:He(t,n,p,y,r,null)}gp(t,l,u,d);return;case"option":for(S in r)if(r.hasOwnProperty(S)&&(l=r[S],l!=null))switch(S){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:He(t,n,S,l,r,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(l=0;l<Yr.length;l++)ye(Yr[l],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(N in r)if(r.hasOwnProperty(N)&&(l=r[N],l!=null))switch(N){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:He(t,n,N,l,r,null)}return;default:if(ku(n)){for(D in r)r.hasOwnProperty(D)&&(l=r[D],l!==void 0&&vh(t,n,D,l,r,void 0));return}}for(y in r)r.hasOwnProperty(y)&&(l=r[y],l!=null&&He(t,n,y,l,r,null))}function xx(t,n,r,l){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,p=null,y=null,S=null,N=null,D=null;for(R in r){var z=r[R];if(r.hasOwnProperty(R)&&z!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":S=z;default:l.hasOwnProperty(R)||He(t,n,R,null,l,z)}}for(var A in l){var R=l[A];if(z=r[A],l.hasOwnProperty(A)&&(R!=null||z!=null))switch(A){case"type":d=R;break;case"name":u=R;break;case"checked":N=R;break;case"defaultChecked":D=R;break;case"value":p=R;break;case"defaultValue":y=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(a(137,n));break;default:R!==z&&He(t,n,A,R,l,z)}}Iu(t,p,y,S,N,D,d,u);return;case"select":R=p=y=A=null;for(d in r)if(S=r[d],r.hasOwnProperty(d)&&S!=null)switch(d){case"value":break;case"multiple":R=S;default:l.hasOwnProperty(d)||He(t,n,d,null,l,S)}for(u in l)if(d=l[u],S=r[u],l.hasOwnProperty(u)&&(d!=null||S!=null))switch(u){case"value":A=d;break;case"defaultValue":y=d;break;case"multiple":p=d;default:d!==S&&He(t,n,u,d,l,S)}n=y,r=p,l=R,A!=null?ra(t,!!r,A,!1):!!l!=!!r&&(n!=null?ra(t,!!r,n,!0):ra(t,!!r,r?[]:"",!1));return;case"textarea":R=A=null;for(y in r)if(u=r[y],r.hasOwnProperty(y)&&u!=null&&!l.hasOwnProperty(y))switch(y){case"value":break;case"children":break;default:He(t,n,y,null,l,u)}for(p in l)if(u=l[p],d=r[p],l.hasOwnProperty(p)&&(u!=null||d!=null))switch(p){case"value":A=u;break;case"defaultValue":R=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==d&&He(t,n,p,u,l,d)}pp(t,A,R);return;case"option":for(var K in r)if(A=r[K],r.hasOwnProperty(K)&&A!=null&&!l.hasOwnProperty(K))switch(K){case"selected":t.selected=!1;break;default:He(t,n,K,null,l,A)}for(S in l)if(A=l[S],R=r[S],l.hasOwnProperty(S)&&A!==R&&(A!=null||R!=null))switch(S){case"selected":t.selected=A&&typeof A!="function"&&typeof A!="symbol";break;default:He(t,n,S,A,l,R)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in r)A=r[ne],r.hasOwnProperty(ne)&&A!=null&&!l.hasOwnProperty(ne)&&He(t,n,ne,null,l,A);for(N in l)if(A=l[N],R=r[N],l.hasOwnProperty(N)&&A!==R&&(A!=null||R!=null))switch(N){case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(a(137,n));break;default:He(t,n,N,A,l,R)}return;default:if(ku(n)){for(var Be in r)A=r[Be],r.hasOwnProperty(Be)&&A!==void 0&&!l.hasOwnProperty(Be)&&vh(t,n,Be,void 0,l,A);for(D in l)A=l[D],R=r[D],!l.hasOwnProperty(D)||A===R||A===void 0&&R===void 0||vh(t,n,D,A,l,R);return}}for(var T in r)A=r[T],r.hasOwnProperty(T)&&A!=null&&!l.hasOwnProperty(T)&&He(t,n,T,null,l,A);for(z in l)A=l[z],R=r[z],!l.hasOwnProperty(z)||A===R||A==null&&R==null||He(t,n,z,A,l,R)}function vy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function wx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var u=r[l],d=u.transferSize,p=u.initiatorType,y=u.duration;if(d&&y&&vy(p)){for(p=0,y=u.responseEnd,l+=1;l<r.length;l++){var S=r[l],N=S.startTime;if(N>y)break;var D=S.transferSize,z=S.initiatorType;D&&vy(z)&&(S=S.responseEnd,p+=D*(S<y?1:(y-N)/(S-N)))}if(--l,n+=8*(d+p)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var bh=null,Eh=null;function $o(t){return t.nodeType===9?t:t.ownerDocument}function by(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ey(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Sh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xh=null;function Tx(){var t=window.event;return t&&t.type==="popstate"?t===xh?!1:(xh=t,!0):(xh=null,!1)}var Sy=typeof setTimeout=="function"?setTimeout:void 0,Cx=typeof clearTimeout=="function"?clearTimeout:void 0,xy=typeof Promise=="function"?Promise:void 0,Nx=typeof queueMicrotask=="function"?queueMicrotask:typeof xy<"u"?function(t){return xy.resolve(null).then(t).catch(Ax)}:Sy;function Ax(t){setTimeout(function(){throw t})}function Bi(t){return t==="head"}function wy(t,n){var r=n,l=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(l===0){t.removeChild(u),za(n);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")Kr(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Kr(r);for(var d=r.firstChild;d;){var p=d.nextSibling,y=d.nodeName;d[hr]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=p}}else r==="body"&&Kr(t.ownerDocument.body);r=u}while(r);za(n)}function Ty(t,n){var r=t;t=0;do{var l=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=l}while(r)}function wh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":wh(r),Ru(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function Rx(t,n,r,l){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[hr])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=pn(t.nextSibling),t===null)break}return null}function Ox(t,n,r){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=pn(t.nextSibling),t===null))return null;return t}function Cy(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=pn(t.nextSibling),t===null))return null;return t}function Th(t){return t.data==="$?"||t.data==="$~"}function Ch(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ix(t,n){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||r.readyState!=="loading")n();else{var l=function(){n(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function pn(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Nh=null;function Ny(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(n===0)return pn(t.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}t=t.nextSibling}return null}function Ay(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return t;n--}else r!=="/$"&&r!=="/&"||n++}t=t.previousSibling}return null}function Ry(t,n,r){switch(n=$o(r),t){case"html":if(t=n.documentElement,!t)throw Error(a(452));return t;case"head":if(t=n.head,!t)throw Error(a(453));return t;case"body":if(t=n.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function Kr(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ru(t)}var gn=new Map,Oy=new Set;function Zo(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ui=V.d;V.d={f:Dx,r:kx,D:Mx,C:Ux,L:jx,m:Lx,X:Hx,S:zx,M:Bx};function Dx(){var t=ui.f(),n=Vo();return t||n}function kx(t){var n=ia(t);n!==null&&n.tag===5&&n.type==="form"?Qg(n):ui.r(t)}var Ua=typeof document>"u"?null:document;function Iy(t,n,r){var l=Ua;if(l&&typeof n=="string"&&n){var u=on(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),Oy.has(u)||(Oy.add(u),t={rel:t,crossOrigin:r,href:n},l.querySelector(u)===null&&(n=l.createElement("link"),Nt(n,"link",t),pt(n),l.head.appendChild(n)))}}function Mx(t){ui.D(t),Iy("dns-prefetch",t,null)}function Ux(t,n){ui.C(t,n),Iy("preconnect",t,n)}function jx(t,n,r){ui.L(t,n,r);var l=Ua;if(l&&t&&n){var u='link[rel="preload"][as="'+on(n)+'"]';n==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+on(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+on(r.imageSizes)+'"]')):u+='[href="'+on(t)+'"]';var d=u;switch(n){case"style":d=ja(t);break;case"script":d=La(t)}gn.has(d)||(t=b({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:t,as:n},r),gn.set(d,t),l.querySelector(u)!==null||n==="style"&&l.querySelector(Xr(d))||n==="script"&&l.querySelector(Wr(d))||(n=l.createElement("link"),Nt(n,"link",t),pt(n),l.head.appendChild(n)))}}function Lx(t,n){ui.m(t,n);var r=Ua;if(r&&t){var l=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+on(l)+'"][href="'+on(t)+'"]',d=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=La(t)}if(!gn.has(d)&&(t=b({rel:"modulepreload",href:t},n),gn.set(d,t),r.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Wr(d)))return}l=r.createElement("link"),Nt(l,"link",t),pt(l),r.head.appendChild(l)}}}function zx(t,n,r){ui.S(t,n,r);var l=Ua;if(l&&t){var u=sa(l).hoistableStyles,d=ja(t);n=n||"default";var p=u.get(d);if(!p){var y={loading:0,preload:null};if(p=l.querySelector(Xr(d)))y.loading=5;else{t=b({rel:"stylesheet",href:t,"data-precedence":n},r),(r=gn.get(d))&&Ah(t,r);var S=p=l.createElement("link");pt(S),Nt(S,"link",t),S._p=new Promise(function(N,D){S.onload=N,S.onerror=D}),S.addEventListener("load",function(){y.loading|=1}),S.addEventListener("error",function(){y.loading|=2}),y.loading|=4,Jo(p,n,l)}p={type:"stylesheet",instance:p,count:1,state:y},u.set(d,p)}}}function Hx(t,n){ui.X(t,n);var r=Ua;if(r&&t){var l=sa(r).hoistableScripts,u=La(t),d=l.get(u);d||(d=r.querySelector(Wr(u)),d||(t=b({src:t,async:!0},n),(n=gn.get(u))&&Rh(t,n),d=r.createElement("script"),pt(d),Nt(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function Bx(t,n){ui.M(t,n);var r=Ua;if(r&&t){var l=sa(r).hoistableScripts,u=La(t),d=l.get(u);d||(d=r.querySelector(Wr(u)),d||(t=b({src:t,async:!0,type:"module"},n),(n=gn.get(u))&&Rh(t,n),d=r.createElement("script"),pt(d),Nt(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function Dy(t,n,r,l){var u=(u=F.current)?Zo(u):null;if(!u)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(n=ja(r.href),r=sa(u).hoistableStyles,l=r.get(n),l||(l={type:"style",instance:null,count:0,state:null},r.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=ja(r.href);var d=sa(u).hoistableStyles,p=d.get(t);if(p||(u=u.ownerDocument||u,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,p),(d=u.querySelector(Xr(t)))&&!d._p&&(p.instance=d,p.state.loading=5),gn.has(t)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},gn.set(t,r),d||Px(u,t,r,p.state))),n&&l===null)throw Error(a(528,""));return p}if(n&&l!==null)throw Error(a(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=La(r),r=sa(u).hoistableScripts,l=r.get(n),l||(l={type:"script",instance:null,count:0,state:null},r.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function ja(t){return'href="'+on(t)+'"'}function Xr(t){return'link[rel="stylesheet"]['+t+"]"}function ky(t){return b({},t,{"data-precedence":t.precedence,precedence:null})}function Px(t,n,r,l){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?l.loading=1:(n=t.createElement("link"),l.preload=n,n.addEventListener("load",function(){return l.loading|=1}),n.addEventListener("error",function(){return l.loading|=2}),Nt(n,"link",r),pt(n),t.head.appendChild(n))}function La(t){return'[src="'+on(t)+'"]'}function Wr(t){return"script[async]"+t}function My(t,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var l=t.querySelector('style[data-href~="'+on(r.href)+'"]');if(l)return n.instance=l,pt(l),l;var u=b({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),pt(l),Nt(l,"style",u),Jo(l,r.precedence,t),n.instance=l;case"stylesheet":u=ja(r.href);var d=t.querySelector(Xr(u));if(d)return n.state.loading|=4,n.instance=d,pt(d),d;l=ky(r),(u=gn.get(u))&&Ah(l,u),d=(t.ownerDocument||t).createElement("link"),pt(d);var p=d;return p._p=new Promise(function(y,S){p.onload=y,p.onerror=S}),Nt(d,"link",l),n.state.loading|=4,Jo(d,r.precedence,t),n.instance=d;case"script":return d=La(r.src),(u=t.querySelector(Wr(d)))?(n.instance=u,pt(u),u):(l=r,(u=gn.get(d))&&(l=b({},r),Rh(l,u)),t=t.ownerDocument||t,u=t.createElement("script"),pt(u),Nt(u,"link",l),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(l=n.instance,n.state.loading|=4,Jo(l,r.precedence,t));return n.instance}function Jo(t,n,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,d=u,p=0;p<l.length;p++){var y=l[p];if(y.dataset.precedence===n)d=y;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(t,n.firstChild))}function Ah(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Rh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ec=null;function Uy(t,n,r){if(ec===null){var l=new Map,u=ec=new Map;u.set(r,l)}else u=ec,l=u.get(r),l||(l=new Map,u.set(r,l));if(l.has(t))return l;for(l.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var d=r[u];if(!(d[hr]||d[xt]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var p=d.getAttribute(n)||"";p=t+p;var y=l.get(p);y?y.push(d):l.set(p,[d])}}return l}function jy(t,n,r){t=t.ownerDocument||t,t.head.insertBefore(r,n==="title"?t.querySelector("head > title"):null)}function qx(t,n,r){if(r===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ly(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Vx(t,n,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=ja(l.href),d=n.querySelector(Xr(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tc.bind(t),n.then(t,t)),r.state.loading|=4,r.instance=d,pt(d);return}d=n.ownerDocument||n,l=ky(l),(u=gn.get(u))&&Ah(l,u),d=d.createElement("link"),pt(d);var p=d;p._p=new Promise(function(y,S){p.onload=y,p.onerror=S}),Nt(d,"link",l),r.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=tc.bind(t),n.addEventListener("load",r),n.addEventListener("error",r))}}var Oh=0;function Gx(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var l=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&Oh===0&&(Oh=62500*wx());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>Oh?50:800)+n);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function tc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ic(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(Fx,t),nc=null,tc.call(t))}function Fx(t,n){if(!(n.state.loading&4)){var r=nc.get(t);if(r)var l=r.get(null);else{r=new Map,nc.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var p=u[d];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(r.set(p.dataset.precedence,p),l=p)}l&&r.set(null,l)}u=n.instance,p=u.getAttribute("data-precedence"),d=r.get(p)||l,d===l&&r.set(null,u),r.set(p,u),this.count++,l=tc.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var $r={$$typeof:re,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function Yx(t,n,r,l,u,d,p,y,S){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tu(0),this.hiddenUpdates=Tu(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function zy(t,n,r,l,u,d,p,y,S,N,D,z){return t=new Yx(t,n,r,p,S,N,D,z,y),n=1,d===!0&&(n|=24),d=$t(3,null,null,n),t.current=d,d.stateNode=t,n=cd(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:l,isDehydrated:r,cache:n},fd(d),t}function Hy(t){return t?(t=ma,t):ma}function By(t,n,r,l,u,d){u=Hy(u),l.context===null?l.context=u:l.pendingContext=u,l=Ri(n),l.payload={element:r},d=d===void 0?null:d,d!==null&&(l.callback=d),r=Oi(t,l,n),r!==null&&(Gt(r,t,n),Rr(r,t,n))}function Py(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<n?r:n}}function Ih(t,n){Py(t,n),(t=t.alternate)&&Py(t,n)}function qy(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&Gt(n,t,67108864),Ih(t,67108864)}}function Vy(t){if(t.tag===13||t.tag===31){var n=nn();n=Cu(n);var r=ys(t,n);r!==null&&Gt(r,t,n),Ih(t,n)}}var sc=!0;function Qx(t,n,r,l){var u=I.T;I.T=null;var d=V.p;try{V.p=2,Dh(t,n,r,l)}finally{V.p=d,I.T=u}}function Kx(t,n,r,l){var u=I.T;I.T=null;var d=V.p;try{V.p=8,Dh(t,n,r,l)}finally{V.p=d,I.T=u}}function Dh(t,n,r,l){if(sc){var u=kh(l);if(u===null)yh(t,n,l,ac,r),Fy(t,l);else if(Wx(u,t,n,r,l))l.stopPropagation();else if(Fy(t,l),n&4&&-1<Xx.indexOf(t)){for(;u!==null;){var d=ia(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var p=fs(d.pendingLanes);if(p!==0){var y=d;for(y.pendingLanes|=2,y.entangledLanes|=2;p;){var S=1<<31-Xt(p);y.entanglements[1]|=S,p&=~S}jn(d),(ke&6)===0&&(Po=Qt()+500,Fr(0))}}break;case 31:case 13:y=ys(d,2),y!==null&&Gt(y,d,2),Vo(),Ih(d,2)}if(d=kh(l),d===null&&yh(t,n,l,ac,r),d===u)break;u=d}u!==null&&l.stopPropagation()}else yh(t,n,l,null,r)}}function kh(t){return t=Uu(t),Mh(t)}var ac=null;function Mh(t){if(ac=null,t=na(t),t!==null){var n=c(t);if(n===null)t=null;else{var r=n.tag;if(r===13){if(t=h(n),t!==null)return t;t=null}else if(r===31){if(t=f(n),t!==null)return t;t=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ac=t,null}function Gy(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ME()){case Zm:return 2;case Jm:return 8;case Ql:case UE:return 32;case ep:return 268435456;default:return 32}default:return 32}}var Uh=!1,Pi=null,qi=null,Vi=null,Zr=new Map,Jr=new Map,Gi=[],Xx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fy(t,n){switch(t){case"focusin":case"focusout":Pi=null;break;case"dragenter":case"dragleave":qi=null;break;case"mouseover":case"mouseout":Vi=null;break;case"pointerover":case"pointerout":Zr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jr.delete(n.pointerId)}}function el(t,n,r,l,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:r,eventSystemFlags:l,nativeEvent:d,targetContainers:[u]},n!==null&&(n=ia(n),n!==null&&qy(n)),t):(t.eventSystemFlags|=l,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Wx(t,n,r,l,u){switch(n){case"focusin":return Pi=el(Pi,t,n,r,l,u),!0;case"dragenter":return qi=el(qi,t,n,r,l,u),!0;case"mouseover":return Vi=el(Vi,t,n,r,l,u),!0;case"pointerover":var d=u.pointerId;return Zr.set(d,el(Zr.get(d)||null,t,n,r,l,u)),!0;case"gotpointercapture":return d=u.pointerId,Jr.set(d,el(Jr.get(d)||null,t,n,r,l,u)),!0}return!1}function Yy(t){var n=na(t.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=h(r),n!==null){t.blockedOn=n,rp(t.priority,function(){Vy(r)});return}}else if(n===31){if(n=f(r),n!==null){t.blockedOn=n,rp(t.priority,function(){Vy(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var r=kh(t.nativeEvent);if(r===null){r=t.nativeEvent;var l=new r.constructor(r.type,r);Mu=l,r.target.dispatchEvent(l),Mu=null}else return n=ia(r),n!==null&&qy(n),t.blockedOn=r,!1;n.shift()}return!0}function Qy(t,n,r){rc(t)&&r.delete(n)}function $x(){Uh=!1,Pi!==null&&rc(Pi)&&(Pi=null),qi!==null&&rc(qi)&&(qi=null),Vi!==null&&rc(Vi)&&(Vi=null),Zr.forEach(Qy),Jr.forEach(Qy)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,Uh||(Uh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,$x)))}var oc=null;function Ky(t){oc!==t&&(oc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){oc===t&&(oc=null);for(var n=0;n<t.length;n+=3){var r=t[n],l=t[n+1],u=t[n+2];if(typeof l!="function"){if(Mh(l||r)===null)continue;break}var d=ia(r);d!==null&&(t.splice(n,3),n-=3,kd(d,{pending:!0,data:u,method:r.method,action:l},l,u))}}))}function za(t){function n(S){return lc(S,t)}Pi!==null&&lc(Pi,t),qi!==null&&lc(qi,t),Vi!==null&&lc(Vi,t),Zr.forEach(n),Jr.forEach(n);for(var r=0;r<Gi.length;r++){var l=Gi[r];l.blockedOn===t&&(l.blockedOn=null)}for(;0<Gi.length&&(r=Gi[0],r.blockedOn===null);)Yy(r),r.blockedOn===null&&Gi.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var u=r[l],d=r[l+1],p=u[zt]||null;if(typeof d=="function")p||Ky(r);else if(p){var y=null;if(d&&d.hasAttribute("formAction")){if(u=d,p=d[zt]||null)y=p.formAction;else if(Mh(u)!==null)continue}else y=p.action;typeof y=="function"?r[l+1]=y:(r.splice(l,3),l-=3),Ky(r)}}}function Xy(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(p){return u=p})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function jh(t){this._internalRoot=t}cc.prototype.render=jh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));var r=n.current,l=nn();By(r,l,t,n,null,null)},cc.prototype.unmount=jh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;By(t.current,2,null,t,null,null),Vo(),n[ta]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=ap();t={blockedOn:null,target:t,priority:n};for(var r=0;r<Gi.length&&n!==0&&n<Gi[r].priority;r++);Gi.splice(r,0,t),r===0&&Yy(t)}};var Wy=e.version;if(Wy!=="19.2.0")throw Error(a(527,Wy,"19.2.0"));V.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Zx={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{cr=uc.inject(Zx),Kt=uc}catch{}}return nl.createRoot=function(t,n){if(!o(t))throw Error(a(299));var r=!1,l="",u=i_,d=s_,p=a_;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=zy(t,1,!1,null,null,r,l,null,u,d,p,Xy),t[ta]=n.current,_h(t),new jh(n)},nl.hydrateRoot=function(t,n,r){if(!o(t))throw Error(a(299));var l=!1,u="",d=i_,p=s_,y=a_,S=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(p=r.onCaughtError),r.onRecoverableError!==void 0&&(y=r.onRecoverableError),r.formState!==void 0&&(S=r.formState)),n=zy(t,1,!0,n,r??null,l,u,S,d,p,y,Xy),n.context=Hy(null),r=n.current,l=nn(),l=Cu(l),u=Ri(l),u.callback=null,Oi(r,u,l),r=l,n.current.lanes=r,dr(n,r),jn(n),t[ta]=n.current,_h(t),new cc(n)},nl.version="19.2.0",nl}var r0;function cw(){if(r0)return Hh.exports;r0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Hh.exports=ow(),Hh.exports}var uw=cw();const dw=Uv(uw),hw=()=>{};var l0={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jv={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B=function(s,e){if(!s)throw tr(e)},tr=function(s){return new Error("Firebase Database ("+jv.SDK_VERSION+") INTERNAL ASSERT FAILED: "+s)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lv=function(s){const e=[];let i=0;for(let a=0;a<s.length;a++){let o=s.charCodeAt(a);o<128?e[i++]=o:o<2048?(e[i++]=o>>6|192,e[i++]=o&63|128):(o&64512)===55296&&a+1<s.length&&(s.charCodeAt(a+1)&64512)===56320?(o=65536+((o&1023)<<10)+(s.charCodeAt(++a)&1023),e[i++]=o>>18|240,e[i++]=o>>12&63|128,e[i++]=o>>6&63|128,e[i++]=o&63|128):(e[i++]=o>>12|224,e[i++]=o>>6&63|128,e[i++]=o&63|128)}return e},fw=function(s){const e=[];let i=0,a=0;for(;i<s.length;){const o=s[i++];if(o<128)e[a++]=String.fromCharCode(o);else if(o>191&&o<224){const c=s[i++];e[a++]=String.fromCharCode((o&31)<<6|c&63)}else if(o>239&&o<365){const c=s[i++],h=s[i++],f=s[i++],m=((o&7)<<18|(c&63)<<12|(h&63)<<6|f&63)-65536;e[a++]=String.fromCharCode(55296+(m>>10)),e[a++]=String.fromCharCode(56320+(m&1023))}else{const c=s[i++],h=s[i++];e[a++]=String.fromCharCode((o&15)<<12|(c&63)<<6|h&63)}}return e.join("")},Vf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,e){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();const i=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,a=[];for(let o=0;o<s.length;o+=3){const c=s[o],h=o+1<s.length,f=h?s[o+1]:0,m=o+2<s.length,_=m?s[o+2]:0,v=c>>2,b=(c&3)<<4|f>>4;let E=(f&15)<<2|_>>6,M=_&63;m||(M=64,h||(E=64)),a.push(i[v],i[b],i[E],i[M])}return a.join("")},encodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(s):this.encodeByteArray(Lv(s),e)},decodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(s):fw(this.decodeStringToByteArray(s,e))},decodeStringToByteArray(s,e){this.init_();const i=e?this.charToByteMapWebSafe_:this.charToByteMap_,a=[];for(let o=0;o<s.length;){const c=i[s.charAt(o++)],f=o<s.length?i[s.charAt(o)]:0;++o;const _=o<s.length?i[s.charAt(o)]:64;++o;const b=o<s.length?i[s.charAt(o)]:64;if(++o,c==null||f==null||_==null||b==null)throw new mw;const E=c<<2|f>>4;if(a.push(E),_!==64){const M=f<<4&240|_>>2;if(a.push(M),b!==64){const j=_<<6&192|b;a.push(j)}}}return a},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}};class mw extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const zv=function(s){const e=Lv(s);return Vf.encodeByteArray(e,!0)},Ec=function(s){return zv(s).replace(/\./g,"")},Sc=function(s){try{return Vf.decodeString(s,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pw(s){return Hv(void 0,s)}function Hv(s,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const i=e;return new Date(i.getTime());case Object:s===void 0&&(s={});break;case Array:s=[];break;default:return e}for(const i in e)!e.hasOwnProperty(i)||!gw(i)||(s[i]=Hv(s[i],e[i]));return s}function gw(s){return s!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _w(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yw=()=>_w().__FIREBASE_DEFAULTS__,vw=()=>{if(typeof process>"u"||typeof l0>"u")return;const s=l0.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},bw=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=s&&Sc(s[1]);return e&&JSON.parse(e)},Gf=()=>{try{return hw()||yw()||vw()||bw()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},Bv=s=>{var e,i;return(i=(e=Gf())==null?void 0:e.emulatorHosts)==null?void 0:i[s]},Pv=s=>{const e=Bv(s);if(!e)return;const i=e.lastIndexOf(":");if(i<=0||i+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const a=parseInt(e.substring(i+1),10);return e[0]==="["?[e.substring(1,i-1),a]:[e.substring(0,i),a]},qv=()=>{var s;return(s=Gf())==null?void 0:s.config},Vv=s=>{var e;return(e=Gf())==null?void 0:e[`_${s}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,i)=>{this.resolve=e,this.reject=i})}wrapCallback(e){return(i,a)=>{i?this.reject(i):this.resolve(a),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(i):e(i,a))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function us(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ff(s){return(await fetch(s,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gv(s,e){if(s.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const i={alg:"none",type:"JWT"},a=e||"demo-project",o=s.iat||0,c=s.sub||s.user_id;if(!c)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const h={iss:`https://securetoken.google.com/${a}`,aud:a,iat:o,exp:o+3600,auth_time:o,sub:c,user_id:c,firebase:{sign_in_provider:"custom",identities:{}},...s};return[Ec(JSON.stringify(i)),Ec(JSON.stringify(h)),""].join(".")}const dl={};function Ew(){const s={prod:[],emulator:[]};for(const e of Object.keys(dl))dl[e]?s.emulator.push(e):s.prod.push(e);return s}function Sw(s){let e=document.getElementById(s),i=!1;return e||(e=document.createElement("div"),e.setAttribute("id",s),i=!0),{created:i,element:e}}let o0=!1;function Yf(s,e){if(typeof window>"u"||typeof document>"u"||!us(window.location.host)||dl[s]===e||dl[s]||o0)return;dl[s]=e;function i(E){return`__firebase__banner__${E}`}const a="__firebase__banner",c=Ew().prod.length>0;function h(){const E=document.getElementById(a);E&&E.remove()}function f(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function m(E,M){E.setAttribute("width","24"),E.setAttribute("id",M),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function _(){const E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{o0=!0,h()},E}function v(E,M){E.setAttribute("id",M),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function b(){const E=Sw(a),M=i("text"),j=document.getElementById(M)||document.createElement("span"),G=i("learnmore"),Y=document.getElementById(G)||document.createElement("a"),ae=i("preprendIcon"),le=document.getElementById(ae)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){const re=E.element;f(re),v(Y,G);const ue=_();m(le,ae),re.append(le,j,Y,ue),document.body.appendChild(re)}c?(j.innerText="Preview backend disconnected.",le.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(le.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,j.innerText="Preview backend running in this workspace."),j.setAttribute("id",M)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",b):b()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Qf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(jt())}function xw(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function ww(){const s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function Fv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Tw(){const s=jt();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function Cw(){return jv.NODE_ADMIN===!0}function Nw(){try{return typeof indexedDB=="object"}catch{return!1}}function Aw(){return new Promise((s,e)=>{try{let i=!0;const a="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(a);o.onsuccess=()=>{o.result.close(),i||self.indexedDB.deleteDatabase(a),s(!0)},o.onupgradeneeded=()=>{i=!1},o.onerror=()=>{var c;e(((c=o.error)==null?void 0:c.message)||"")}}catch(i){e(i)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rw="FirebaseError";class yi extends Error{constructor(e,i,a){super(i),this.code=e,this.customData=a,this.name=Rw,Object.setPrototypeOf(this,yi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ol.prototype.create)}}class Ol{constructor(e,i,a){this.service=e,this.serviceName=i,this.errors=a}create(e,...i){const a=i[0]||{},o=`${this.service}/${e}`,c=this.errors[e],h=c?Ow(c,a):"Error",f=`${this.serviceName}: ${h} (${o}).`;return new yi(o,f,a)}}function Ow(s,e){return s.replace(Iw,(i,a)=>{const o=e[a];return o!=null?String(o):`<${a}?>`})}const Iw=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vl(s){return JSON.parse(s)}function mt(s){return JSON.stringify(s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yv=function(s){let e={},i={},a={},o="";try{const c=s.split(".");e=vl(Sc(c[0])||""),i=vl(Sc(c[1])||""),o=c[2],a=i.d||{},delete i.d}catch{}return{header:e,claims:i,data:a,signature:o}},Dw=function(s){const e=Yv(s),i=e.claims;return!!i&&typeof i=="object"&&i.hasOwnProperty("iat")},kw=function(s){const e=Yv(s).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dn(s,e){return Object.prototype.hasOwnProperty.call(s,e)}function Ls(s,e){if(Object.prototype.hasOwnProperty.call(s,e))return s[e]}function xc(s){for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}function wc(s,e,i){const a={};for(const o in s)Object.prototype.hasOwnProperty.call(s,o)&&(a[o]=e.call(i,s[o],o,s));return a}function zs(s,e){if(s===e)return!0;const i=Object.keys(s),a=Object.keys(e);for(const o of i){if(!a.includes(o))return!1;const c=s[o],h=e[o];if(c0(c)&&c0(h)){if(!zs(c,h))return!1}else if(c!==h)return!1}for(const o of a)if(!i.includes(o))return!1;return!0}function c0(s){return s!==null&&typeof s=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nr(s){const e=[];for(const[i,a]of Object.entries(s))Array.isArray(a)?a.forEach(o=>{e.push(encodeURIComponent(i)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(i)+"="+encodeURIComponent(a));return e.length?"&"+e.join("&"):""}function cl(s){const e={};return s.replace(/^\?/,"").split("&").forEach(a=>{if(a){const[o,c]=a.split("=");e[decodeURIComponent(o)]=decodeURIComponent(c)}}),e}function ul(s){const e=s.indexOf("?");if(!e)return"";const i=s.indexOf("#",e);return s.substring(e,i>0?i:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mw{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,i){i||(i=0);const a=this.W_;if(typeof e=="string")for(let b=0;b<16;b++)a[b]=e.charCodeAt(i)<<24|e.charCodeAt(i+1)<<16|e.charCodeAt(i+2)<<8|e.charCodeAt(i+3),i+=4;else for(let b=0;b<16;b++)a[b]=e[i]<<24|e[i+1]<<16|e[i+2]<<8|e[i+3],i+=4;for(let b=16;b<80;b++){const E=a[b-3]^a[b-8]^a[b-14]^a[b-16];a[b]=(E<<1|E>>>31)&4294967295}let o=this.chain_[0],c=this.chain_[1],h=this.chain_[2],f=this.chain_[3],m=this.chain_[4],_,v;for(let b=0;b<80;b++){b<40?b<20?(_=f^c&(h^f),v=1518500249):(_=c^h^f,v=1859775393):b<60?(_=c&h|f&(c|h),v=2400959708):(_=c^h^f,v=3395469782);const E=(o<<5|o>>>27)+_+m+v+a[b]&4294967295;m=f,f=h,h=(c<<30|c>>>2)&4294967295,c=o,o=E}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+c&4294967295,this.chain_[2]=this.chain_[2]+h&4294967295,this.chain_[3]=this.chain_[3]+f&4294967295,this.chain_[4]=this.chain_[4]+m&4294967295}update(e,i){if(e==null)return;i===void 0&&(i=e.length);const a=i-this.blockSize;let o=0;const c=this.buf_;let h=this.inbuf_;for(;o<i;){if(h===0)for(;o<=a;)this.compress_(e,o),o+=this.blockSize;if(typeof e=="string"){for(;o<i;)if(c[h]=e.charCodeAt(o),++h,++o,h===this.blockSize){this.compress_(c),h=0;break}}else for(;o<i;)if(c[h]=e[o],++h,++o,h===this.blockSize){this.compress_(c),h=0;break}}this.inbuf_=h,this.total_+=i}digest(){const e=[];let i=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let o=this.blockSize-1;o>=56;o--)this.buf_[o]=i&255,i/=256;this.compress_(this.buf_);let a=0;for(let o=0;o<5;o++)for(let c=24;c>=0;c-=8)e[a]=this.chain_[o]>>c&255,++a;return e}}function Uw(s,e){const i=new jw(s,e);return i.subscribe.bind(i)}class jw{constructor(e,i){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=i,this.task.then(()=>{e(this)}).catch(a=>{this.error(a)})}next(e){this.forEachObserver(i=>{i.next(e)})}error(e){this.forEachObserver(i=>{i.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,i,a){let o;if(e===void 0&&i===void 0&&a===void 0)throw new Error("Missing Observer.");Lw(e,["next","error","complete"])?o=e:o={next:e,error:i,complete:a},o.next===void 0&&(o.next=Vh),o.error===void 0&&(o.error=Vh),o.complete===void 0&&(o.complete=Vh);const c=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),c}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let i=0;i<this.observers.length;i++)this.sendOne(i,e)}sendOne(e,i){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{i(this.observers[e])}catch(a){typeof console<"u"&&console.error&&console.error(a)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Lw(s,e){if(typeof s!="object"||s===null)return!1;for(const i of e)if(i in s&&typeof s[i]=="function")return!0;return!1}function Vh(){}function Hs(s,e){return`${s} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zw=function(s){const e=[];let i=0;for(let a=0;a<s.length;a++){let o=s.charCodeAt(a);if(o>=55296&&o<=56319){const c=o-55296;a++,B(a<s.length,"Surrogate pair missing trail surrogate.");const h=s.charCodeAt(a)-56320;o=65536+(c<<10)+h}o<128?e[i++]=o:o<2048?(e[i++]=o>>6|192,e[i++]=o&63|128):o<65536?(e[i++]=o>>12|224,e[i++]=o>>6&63|128,e[i++]=o&63|128):(e[i++]=o>>18|240,e[i++]=o>>12&63|128,e[i++]=o>>6&63|128,e[i++]=o&63|128)}return e},Kc=function(s){let e=0;for(let i=0;i<s.length;i++){const a=s.charCodeAt(i);a<128?e++:a<2048?e+=2:a>=55296&&a<=56319?(e+=4,i++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(s){return s&&s._delegate?s._delegate:s}class Vn{constructor(e,i,a){this.name=e,this.instanceFactory=i,this.type=a,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Is="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hf{constructor(e,i){this.name=e,this.container=i,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const i=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(i)){const a=new sn;if(this.instancesDeferred.set(i,a),this.isInitialized(i)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:i});o&&a.resolve(o)}catch{}}return this.instancesDeferred.get(i).promise}getImmediate(e){const i=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),a=(e==null?void 0:e.optional)??!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(o){if(a)return null;throw o}else{if(a)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Bw(e))try{this.getOrInitializeService({instanceIdentifier:Is})}catch{}for(const[i,a]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(i);try{const c=this.getOrInitializeService({instanceIdentifier:o});a.resolve(c)}catch{}}}}clearInstance(e=Is){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(i=>"INTERNAL"in i).map(i=>i.INTERNAL.delete()),...e.filter(i=>"_delete"in i).map(i=>i._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Is){return this.instances.has(e)}getOptions(e=Is){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:i={}}=e,a=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(a))throw Error(`${this.name}(${a}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:a,options:i});for(const[c,h]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(c);a===f&&h.resolve(o)}return o}onInit(e,i){const a=this.normalizeInstanceIdentifier(i),o=this.onInitCallbacks.get(a)??new Set;o.add(e),this.onInitCallbacks.set(a,o);const c=this.instances.get(a);return c&&e(c,a),()=>{o.delete(e)}}invokeOnInitCallbacks(e,i){const a=this.onInitCallbacks.get(i);if(a)for(const o of a)try{o(e,i)}catch{}}getOrInitializeService({instanceIdentifier:e,options:i={}}){let a=this.instances.get(e);if(!a&&this.component&&(a=this.component.instanceFactory(this.container,{instanceIdentifier:Hw(e),options:i}),this.instances.set(e,a),this.instancesOptions.set(e,i),this.invokeOnInitCallbacks(a,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,a)}catch{}return a||null}normalizeInstanceIdentifier(e=Is){return this.component?this.component.multipleInstances?e:Is:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Hw(s){return s===Is?void 0:s}function Bw(s){return s.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const i=this.getProvider(e.name);if(i.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);i.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const i=new hf(e,this);return this.providers.set(e,i),i}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pe;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(Pe||(Pe={}));const Pw={debug:Pe.DEBUG,verbose:Pe.VERBOSE,info:Pe.INFO,warn:Pe.WARN,error:Pe.ERROR,silent:Pe.SILENT},qw=Pe.INFO,Vw={[Pe.DEBUG]:"log",[Pe.VERBOSE]:"log",[Pe.INFO]:"info",[Pe.WARN]:"warn",[Pe.ERROR]:"error"},Gw=(s,e,...i)=>{if(e<s.logLevel)return;const a=new Date().toISOString(),o=Vw[e];if(o)console[o](`[${a}]  ${s.name}:`,...i);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Kf{constructor(e){this.name=e,this._logLevel=qw,this._logHandler=Gw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Pw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Pe.DEBUG,...e),this._logHandler(this,Pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Pe.VERBOSE,...e),this._logHandler(this,Pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Pe.INFO,...e),this._logHandler(this,Pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Pe.WARN,...e),this._logHandler(this,Pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Pe.ERROR,...e),this._logHandler(this,Pe.ERROR,...e)}}const Fw=(s,e)=>e.some(i=>s instanceof i);let u0,d0;function Yw(){return u0||(u0=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Qw(){return d0||(d0=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Kv=new WeakMap,ff=new WeakMap,Xv=new WeakMap,Gh=new WeakMap,Xf=new WeakMap;function Kw(s){const e=new Promise((i,a)=>{const o=()=>{s.removeEventListener("success",c),s.removeEventListener("error",h)},c=()=>{i(es(s.result)),o()},h=()=>{a(s.error),o()};s.addEventListener("success",c),s.addEventListener("error",h)});return e.then(i=>{i instanceof IDBCursor&&Kv.set(i,s)}).catch(()=>{}),Xf.set(e,s),e}function Xw(s){if(ff.has(s))return;const e=new Promise((i,a)=>{const o=()=>{s.removeEventListener("complete",c),s.removeEventListener("error",h),s.removeEventListener("abort",h)},c=()=>{i(),o()},h=()=>{a(s.error||new DOMException("AbortError","AbortError")),o()};s.addEventListener("complete",c),s.addEventListener("error",h),s.addEventListener("abort",h)});ff.set(s,e)}let mf={get(s,e,i){if(s instanceof IDBTransaction){if(e==="done")return ff.get(s);if(e==="objectStoreNames")return s.objectStoreNames||Xv.get(s);if(e==="store")return i.objectStoreNames[1]?void 0:i.objectStore(i.objectStoreNames[0])}return es(s[e])},set(s,e,i){return s[e]=i,!0},has(s,e){return s instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in s}};function Ww(s){mf=s(mf)}function $w(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...i){const a=s.call(Fh(this),e,...i);return Xv.set(a,e.sort?e.sort():[e]),es(a)}:Qw().includes(s)?function(...e){return s.apply(Fh(this),e),es(Kv.get(this))}:function(...e){return es(s.apply(Fh(this),e))}}function Zw(s){return typeof s=="function"?$w(s):(s instanceof IDBTransaction&&Xw(s),Fw(s,Yw())?new Proxy(s,mf):s)}function es(s){if(s instanceof IDBRequest)return Kw(s);if(Gh.has(s))return Gh.get(s);const e=Zw(s);return e!==s&&(Gh.set(s,e),Xf.set(e,s)),e}const Fh=s=>Xf.get(s);function Jw(s,e,{blocked:i,upgrade:a,blocking:o,terminated:c}={}){const h=indexedDB.open(s,e),f=es(h);return a&&h.addEventListener("upgradeneeded",m=>{a(es(h.result),m.oldVersion,m.newVersion,es(h.transaction),m)}),i&&h.addEventListener("blocked",m=>i(m.oldVersion,m.newVersion,m)),f.then(m=>{c&&m.addEventListener("close",()=>c()),o&&m.addEventListener("versionchange",_=>o(_.oldVersion,_.newVersion,_))}).catch(()=>{}),f}const eT=["get","getKey","getAll","getAllKeys","count"],tT=["put","add","delete","clear"],Yh=new Map;function h0(s,e){if(!(s instanceof IDBDatabase&&!(e in s)&&typeof e=="string"))return;if(Yh.get(e))return Yh.get(e);const i=e.replace(/FromIndex$/,""),a=e!==i,o=tT.includes(i);if(!(i in(a?IDBIndex:IDBObjectStore).prototype)||!(o||eT.includes(i)))return;const c=async function(h,...f){const m=this.transaction(h,o?"readwrite":"readonly");let _=m.store;return a&&(_=_.index(f.shift())),(await Promise.all([_[i](...f),o&&m.done]))[0]};return Yh.set(e,c),c}Ww(s=>({...s,get:(e,i,a)=>h0(e,i)||s.get(e,i,a),has:(e,i)=>!!h0(e,i)||s.has(e,i)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nT{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(i=>{if(iT(i)){const a=i.getImmediate();return`${a.library}/${a.version}`}else return null}).filter(i=>i).join(" ")}}function iT(s){const e=s.getComponent();return(e==null?void 0:e.type)==="VERSION"}const pf="@firebase/app",f0="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pi=new Kf("@firebase/app"),sT="@firebase/app-compat",aT="@firebase/analytics-compat",rT="@firebase/analytics",lT="@firebase/app-check-compat",oT="@firebase/app-check",cT="@firebase/auth",uT="@firebase/auth-compat",dT="@firebase/database",hT="@firebase/data-connect",fT="@firebase/database-compat",mT="@firebase/functions",pT="@firebase/functions-compat",gT="@firebase/installations",_T="@firebase/installations-compat",yT="@firebase/messaging",vT="@firebase/messaging-compat",bT="@firebase/performance",ET="@firebase/performance-compat",ST="@firebase/remote-config",xT="@firebase/remote-config-compat",wT="@firebase/storage",TT="@firebase/storage-compat",CT="@firebase/firestore",NT="@firebase/ai",AT="@firebase/firestore-compat",RT="firebase",OT="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gf="[DEFAULT]",IT={[pf]:"fire-core",[sT]:"fire-core-compat",[rT]:"fire-analytics",[aT]:"fire-analytics-compat",[oT]:"fire-app-check",[lT]:"fire-app-check-compat",[cT]:"fire-auth",[uT]:"fire-auth-compat",[dT]:"fire-rtdb",[hT]:"fire-data-connect",[fT]:"fire-rtdb-compat",[mT]:"fire-fn",[pT]:"fire-fn-compat",[gT]:"fire-iid",[_T]:"fire-iid-compat",[yT]:"fire-fcm",[vT]:"fire-fcm-compat",[bT]:"fire-perf",[ET]:"fire-perf-compat",[ST]:"fire-rc",[xT]:"fire-rc-compat",[wT]:"fire-gcs",[TT]:"fire-gcs-compat",[CT]:"fire-fst",[AT]:"fire-fst-compat",[NT]:"fire-vertex","fire-js":"fire-js",[RT]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tc=new Map,DT=new Map,_f=new Map;function m0(s,e){try{s.container.addComponent(e)}catch(i){pi.debug(`Component ${e.name} failed to register with FirebaseApp ${s.name}`,i)}}function Bs(s){const e=s.name;if(_f.has(e))return pi.debug(`There were multiple attempts to register component ${e}.`),!1;_f.set(e,s);for(const i of Tc.values())m0(i,s);for(const i of DT.values())m0(i,s);return!0}function Xc(s,e){const i=s.container.getProvider("heartbeat").getImmediate({optional:!0});return i&&i.triggerHeartbeat(),s.container.getProvider(e)}function an(s){return s==null?!1:s.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ts=new Ol("app","Firebase",kT);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MT{constructor(e,i,a){this._isDeleted=!1,this._options={...e},this._config={...i},this._name=i.name,this._automaticDataCollectionEnabled=i.automaticDataCollectionEnabled,this._container=a,this.container.addComponent(new Vn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ts.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qs=OT;function Wv(s,e={}){let i=s;typeof e!="object"&&(e={name:e});const a={name:gf,automaticDataCollectionEnabled:!0,...e},o=a.name;if(typeof o!="string"||!o)throw ts.create("bad-app-name",{appName:String(o)});if(i||(i=qv()),!i)throw ts.create("no-options");const c=Tc.get(o);if(c){if(zs(i,c.options)&&zs(a,c.config))return c;throw ts.create("duplicate-app",{appName:o})}const h=new Qv(o);for(const m of _f.values())h.addComponent(m);const f=new MT(i,a,h);return Tc.set(o,f),f}function Wf(s=gf){const e=Tc.get(s);if(!e&&s===gf&&qv())return Wv();if(!e)throw ts.create("no-app",{appName:s});return e}function zn(s,e,i){let a=IT[s]??s;i&&(a+=`-${i}`);const o=a.match(/\s|\//),c=e.match(/\s|\//);if(o||c){const h=[`Unable to register library "${a}" with version "${e}":`];o&&h.push(`library name "${a}" contains illegal characters (whitespace or "/")`),o&&c&&h.push("and"),c&&h.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pi.warn(h.join(" "));return}Bs(new Vn(`${a}-version`,()=>({library:a,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UT="firebase-heartbeat-database",jT=1,bl="firebase-heartbeat-store";let Qh=null;function $v(){return Qh||(Qh=Jw(UT,jT,{upgrade:(s,e)=>{switch(e){case 0:try{s.createObjectStore(bl)}catch(i){console.warn(i)}}}}).catch(s=>{throw ts.create("idb-open",{originalErrorMessage:s.message})})),Qh}async function LT(s){try{const i=(await $v()).transaction(bl),a=await i.objectStore(bl).get(Zv(s));return await i.done,a}catch(e){if(e instanceof yi)pi.warn(e.message);else{const i=ts.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});pi.warn(i.message)}}}async function p0(s,e){try{const a=(await $v()).transaction(bl,"readwrite");await a.objectStore(bl).put(e,Zv(s)),await a.done}catch(i){if(i instanceof yi)pi.warn(i.message);else{const a=ts.create("idb-set",{originalErrorMessage:i==null?void 0:i.message});pi.warn(a.message)}}}function Zv(s){return`${s.name}!${s.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zT=1024,HT=30;class BT{constructor(e){this.container=e,this._heartbeatsCache=null;const i=this.container.getProvider("app").getImmediate();this._storage=new qT(i),this._heartbeatsCachePromise=this._storage.read().then(a=>(this._heartbeatsCache=a,a))}async triggerHeartbeat(){var e,i;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),c=g0();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((i=this._heartbeatsCache)==null?void 0:i.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===c||this._heartbeatsCache.heartbeats.some(h=>h.date===c))return;if(this._heartbeatsCache.heartbeats.push({date:c,agent:o}),this._heartbeatsCache.heartbeats.length>HT){const h=VT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(h,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(a){pi.warn(a)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const i=g0(),{heartbeatsToSend:a,unsentEntries:o}=PT(this._heartbeatsCache.heartbeats),c=Ec(JSON.stringify({version:2,heartbeats:a}));return this._heartbeatsCache.lastSentHeartbeatDate=i,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),c}catch(i){return pi.warn(i),""}}}function g0(){return new Date().toISOString().substring(0,10)}function PT(s,e=zT){const i=[];let a=s.slice();for(const o of s){const c=i.find(h=>h.agent===o.agent);if(c){if(c.dates.push(o.date),_0(i)>e){c.dates.pop();break}}else if(i.push({agent:o.agent,dates:[o.date]}),_0(i)>e){i.pop();break}a=a.slice(1)}return{heartbeatsToSend:i,unsentEntries:a}}class qT{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Nw()?Aw().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const i=await LT(this.app);return i!=null&&i.heartbeats?i:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const a=await this.read();return p0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??a.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const a=await this.read();return p0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??a.lastSentHeartbeatDate,heartbeats:[...a.heartbeats,...e.heartbeats]})}else return}}function _0(s){return Ec(JSON.stringify({version:2,heartbeats:s})).length}function VT(s){if(s.length===0)return-1;let e=0,i=s[0].date;for(let a=1;a<s.length;a++)s[a].date<i&&(i=s[a].date,e=a);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GT(s){Bs(new Vn("platform-logger",e=>new nT(e),"PRIVATE")),Bs(new Vn("heartbeat",e=>new BT(e),"PRIVATE")),zn(pf,f0,s),zn(pf,f0,"esm2020"),zn("fire-js","")}GT("");var FT="firebase",YT="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zn(FT,YT,"app");function Jv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const QT=Jv,eb=new Ol("auth","Firebase",Jv());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cc=new Kf("@firebase/auth");function KT(s,...e){Cc.logLevel<=Pe.WARN&&Cc.warn(`Auth (${Qs}): ${s}`,...e)}function gc(s,...e){Cc.logLevel<=Pe.ERROR&&Cc.error(`Auth (${Qs}): ${s}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function In(s,...e){throw $f(s,...e)}function Hn(s,...e){return $f(s,...e)}function tb(s,e,i){const a={...QT(),[e]:i};return new Ol("auth","Firebase",a).create(e,{appName:s.name})}function mi(s){return tb(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function $f(s,...e){if(typeof s!="string"){const i=e[0],a=[...e.slice(1)];return a[0]&&(a[0].appName=s.name),s._errorFactory.create(i,...a)}return eb.create(s,...e)}function se(s,e,...i){if(!s)throw $f(e,...i)}function di(s){const e="INTERNAL ASSERTION FAILED: "+s;throw gc(e),new Error(e)}function gi(s,e){s||di(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yf(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.href)||""}function XT(){return y0()==="http:"||y0()==="https:"}function y0(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WT(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(XT()||ww()||"connection"in navigator)?navigator.onLine:!0}function $T(){if(typeof navigator>"u")return null;const s=navigator;return s.languages&&s.languages[0]||s.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{constructor(e,i){this.shortDelay=e,this.longDelay=i,gi(i>e,"Short delay should be less than long delay!"),this.isMobile=Qf()||Fv()}get(){return WT()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zf(s,e){gi(s.emulator,"Emulator should always be set here");const{url:i}=s.emulator;return e?`${i}${e.startsWith("/")?e.slice(1):e}`:i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nb{static initialize(e,i,a){this.fetchImpl=e,i&&(this.headersImpl=i),a&&(this.responseImpl=a)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;di("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;di("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;di("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZT={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JT=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],eC=new Il(3e4,6e4);function ds(s,e){return s.tenantId&&!e.tenantId?{...e,tenantId:s.tenantId}:e}async function vi(s,e,i,a,o={}){return ib(s,o,async()=>{let c={},h={};a&&(e==="GET"?h=a:c={body:JSON.stringify(a)});const f=nr({key:s.config.apiKey,...h}).slice(1),m=await s._getAdditionalHeaders();m["Content-Type"]="application/json",s.languageCode&&(m["X-Firebase-Locale"]=s.languageCode);const _={method:e,headers:m,...c};return xw()||(_.referrerPolicy="no-referrer"),s.emulatorConfig&&us(s.emulatorConfig.host)&&(_.credentials="include"),nb.fetch()(await sb(s,s.config.apiHost,i,f),_)})}async function ib(s,e,i){s._canInitEmulator=!1;const a={...ZT,...e};try{const o=new nC(s),c=await Promise.race([i(),o.promise]);o.clearNetworkTimeout();const h=await c.json();if("needConfirmation"in h)throw dc(s,"account-exists-with-different-credential",h);if(c.ok&&!("errorMessage"in h))return h;{const f=c.ok?h.errorMessage:h.error.message,[m,_]=f.split(" : ");if(m==="FEDERATED_USER_ID_ALREADY_LINKED")throw dc(s,"credential-already-in-use",h);if(m==="EMAIL_EXISTS")throw dc(s,"email-already-in-use",h);if(m==="USER_DISABLED")throw dc(s,"user-disabled",h);const v=a[m]||m.toLowerCase().replace(/[_\s]+/g,"-");if(_)throw tb(s,v,_);In(s,v)}}catch(o){if(o instanceof yi)throw o;In(s,"network-request-failed",{message:String(o)})}}async function Dl(s,e,i,a,o={}){const c=await vi(s,e,i,a,o);return"mfaPendingCredential"in c&&In(s,"multi-factor-auth-required",{_serverResponse:c}),c}async function sb(s,e,i,a){const o=`${e}${i}?${a}`,c=s,h=c.config.emulator?Zf(s.config,o):`${s.config.apiScheme}://${o}`;return JT.includes(i)&&(await c._persistenceManagerAvailable,c._getPersistenceType()==="COOKIE")?c._getPersistence()._getFinalTarget(h).toString():h}function tC(s){switch(s){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class nC{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((i,a)=>{this.timer=setTimeout(()=>a(Hn(this.auth,"network-request-failed")),eC.get())})}}function dc(s,e,i){const a={appName:s.name};i.email&&(a.email=i.email),i.phoneNumber&&(a.phoneNumber=i.phoneNumber);const o=Hn(s,e,a);return o.customData._tokenResponse=i,o}function v0(s){return s!==void 0&&s.enterprise!==void 0}class iC{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const i of this.recaptchaEnforcementState)if(i.provider&&i.provider===e)return tC(i.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function sC(s,e){return vi(s,"GET","/v2/recaptchaConfig",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aC(s,e){return vi(s,"POST","/v1/accounts:delete",e)}async function Nc(s,e){return vi(s,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hl(s){if(s)try{const e=new Date(Number(s));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function rC(s,e=!1){const i=Se(s),a=await i.getIdToken(e),o=Jf(a);se(o&&o.exp&&o.auth_time&&o.iat,i.auth,"internal-error");const c=typeof o.firebase=="object"?o.firebase:void 0,h=c==null?void 0:c.sign_in_provider;return{claims:o,token:a,authTime:hl(Kh(o.auth_time)),issuedAtTime:hl(Kh(o.iat)),expirationTime:hl(Kh(o.exp)),signInProvider:h||null,signInSecondFactor:(c==null?void 0:c.sign_in_second_factor)||null}}function Kh(s){return Number(s)*1e3}function Jf(s){const[e,i,a]=s.split(".");if(e===void 0||i===void 0||a===void 0)return gc("JWT malformed, contained fewer than 3 sections"),null;try{const o=Sc(i);return o?JSON.parse(o):(gc("Failed to decode base64 JWT payload"),null)}catch(o){return gc("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function b0(s){const e=Jf(s);return se(e,"internal-error"),se(typeof e.exp<"u","internal-error"),se(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ka(s,e,i=!1){if(i)return e;try{return await e}catch(a){throw a instanceof yi&&lC(a)&&s.auth.currentUser===s&&await s.auth.signOut(),a}}function lC({code:s}){return s==="auth/user-disabled"||s==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;const a=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,a)}}schedule(e=!1){if(!this.isRunning)return;const i=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},i)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vf{constructor(e,i){this.createdAt=e,this.lastLoginAt=i,this._initializeTime()}_initializeTime(){this.lastSignInTime=hl(this.lastLoginAt),this.creationTime=hl(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ac(s){var b;const e=s.auth,i=await s.getIdToken(),a=await Ka(s,Nc(e,{idToken:i}));se(a==null?void 0:a.users.length,e,"internal-error");const o=a.users[0];s._notifyReloadListener(o);const c=(b=o.providerUserInfo)!=null&&b.length?ab(o.providerUserInfo):[],h=uC(s.providerData,c),f=s.isAnonymous,m=!(s.email&&o.passwordHash)&&!(h!=null&&h.length),_=f?m:!1,v={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:h,metadata:new vf(o.createdAt,o.lastLoginAt),isAnonymous:_};Object.assign(s,v)}async function cC(s){const e=Se(s);await Ac(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function uC(s,e){return[...s.filter(a=>!e.some(o=>o.providerId===a.providerId)),...e]}function ab(s){return s.map(({providerId:e,...i})=>({providerId:e,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dC(s,e){const i=await ib(s,{},async()=>{const a=nr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:c}=s.config,h=await sb(s,o,"/v1/token",`key=${c}`),f=await s._getAdditionalHeaders();f["Content-Type"]="application/x-www-form-urlencoded";const m={method:"POST",headers:f,body:a};return s.emulatorConfig&&us(s.emulatorConfig.host)&&(m.credentials="include"),nb.fetch()(h,m)});return{accessToken:i.access_token,expiresIn:i.expires_in,refreshToken:i.refresh_token}}async function hC(s,e){return vi(s,"POST","/v2/accounts:revokeToken",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Va{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){se(e.idToken,"internal-error"),se(typeof e.idToken<"u","internal-error"),se(typeof e.refreshToken<"u","internal-error");const i="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):b0(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,i)}updateFromIdToken(e){se(e.length!==0,"internal-error");const i=b0(e);this.updateTokensAndExpiration(e,null,i)}async getToken(e,i=!1){return!i&&this.accessToken&&!this.isExpired?this.accessToken:(se(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,i){const{accessToken:a,refreshToken:o,expiresIn:c}=await dC(e,i);this.updateTokensAndExpiration(a,o,Number(c))}updateTokensAndExpiration(e,i,a){this.refreshToken=i||null,this.accessToken=e||null,this.expirationTime=Date.now()+a*1e3}static fromJSON(e,i){const{refreshToken:a,accessToken:o,expirationTime:c}=i,h=new Va;return a&&(se(typeof a=="string","internal-error",{appName:e}),h.refreshToken=a),o&&(se(typeof o=="string","internal-error",{appName:e}),h.accessToken=o),c&&(se(typeof c=="number","internal-error",{appName:e}),h.expirationTime=c),h}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Va,this.toJSON())}_performRefresh(){return di("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yi(s,e){se(typeof s=="string"||typeof s>"u","internal-error",{appName:e})}class Nn{constructor({uid:e,auth:i,stsTokenManager:a,...o}){this.providerId="firebase",this.proactiveRefresh=new oC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=i,this.stsTokenManager=a,this.accessToken=a.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new vf(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){const i=await Ka(this,this.stsTokenManager.getToken(this.auth,e));return se(i,this.auth,"internal-error"),this.accessToken!==i&&(this.accessToken=i,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),i}getIdTokenResult(e){return rC(this,e)}reload(){return cC(this)}_assign(e){this!==e&&(se(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(i=>({...i})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const i=new Nn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return i.metadata._copy(this.metadata),i}_onReload(e){se(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,i=!1){let a=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),a=!0),i&&await Ac(this),await this.auth._persistUserIfCurrent(this),a&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(an(this.auth.app))return Promise.reject(mi(this.auth));const e=await this.getIdToken();return await Ka(this,aC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,i){const a=i.displayName??void 0,o=i.email??void 0,c=i.phoneNumber??void 0,h=i.photoURL??void 0,f=i.tenantId??void 0,m=i._redirectEventId??void 0,_=i.createdAt??void 0,v=i.lastLoginAt??void 0,{uid:b,emailVerified:E,isAnonymous:M,providerData:j,stsTokenManager:G}=i;se(b&&G,e,"internal-error");const Y=Va.fromJSON(this.name,G);se(typeof b=="string",e,"internal-error"),Yi(a,e.name),Yi(o,e.name),se(typeof E=="boolean",e,"internal-error"),se(typeof M=="boolean",e,"internal-error"),Yi(c,e.name),Yi(h,e.name),Yi(f,e.name),Yi(m,e.name),Yi(_,e.name),Yi(v,e.name);const ae=new Nn({uid:b,auth:e,email:o,emailVerified:E,displayName:a,isAnonymous:M,photoURL:h,phoneNumber:c,tenantId:f,stsTokenManager:Y,createdAt:_,lastLoginAt:v});return j&&Array.isArray(j)&&(ae.providerData=j.map(le=>({...le}))),m&&(ae._redirectEventId=m),ae}static async _fromIdTokenResponse(e,i,a=!1){const o=new Va;o.updateFromServerResponse(i);const c=new Nn({uid:i.localId,auth:e,stsTokenManager:o,isAnonymous:a});return await Ac(c),c}static async _fromGetAccountInfoResponse(e,i,a){const o=i.users[0];se(o.localId!==void 0,"internal-error");const c=o.providerUserInfo!==void 0?ab(o.providerUserInfo):[],h=!(o.email&&o.passwordHash)&&!(c!=null&&c.length),f=new Va;f.updateFromIdToken(a);const m=new Nn({uid:o.localId,auth:e,stsTokenManager:f,isAnonymous:h}),_={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:c,metadata:new vf(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(c!=null&&c.length)};return Object.assign(m,_),m}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E0=new Map;function hi(s){gi(s instanceof Function,"Expected a class definition");let e=E0.get(s);return e?(gi(e instanceof s,"Instance stored in cache mismatched with class"),e):(e=new s,E0.set(s,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rb{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,i){this.storage[e]=i}async _get(e){const i=this.storage[e];return i===void 0?null:i}async _remove(e){delete this.storage[e]}_addListener(e,i){}_removeListener(e,i){}}rb.type="NONE";const S0=rb;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _c(s,e,i){return`firebase:${s}:${e}:${i}`}class Ga{constructor(e,i,a){this.persistence=e,this.auth=i,this.userKey=a;const{config:o,name:c}=this.auth;this.fullUserKey=_c(this.userKey,o.apiKey,c),this.fullPersistenceKey=_c("persistence",o.apiKey,c),this.boundEventHandler=i._onStorageEvent.bind(i),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const i=await Nc(this.auth,{idToken:e}).catch(()=>{});return i?Nn._fromGetAccountInfoResponse(this.auth,i,e):null}return Nn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const i=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,i)return this.setCurrentUser(i)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,i,a="authUser"){if(!i.length)return new Ga(hi(S0),e,a);const o=(await Promise.all(i.map(async _=>{if(await _._isAvailable())return _}))).filter(_=>_);let c=o[0]||hi(S0);const h=_c(a,e.config.apiKey,e.name);let f=null;for(const _ of i)try{const v=await _._get(h);if(v){let b;if(typeof v=="string"){const E=await Nc(e,{idToken:v}).catch(()=>{});if(!E)break;b=await Nn._fromGetAccountInfoResponse(e,E,v)}else b=Nn._fromJSON(e,v);_!==c&&(f=b),c=_;break}}catch{}const m=o.filter(_=>_._shouldAllowMigration);return!c._shouldAllowMigration||!m.length?new Ga(c,e,a):(c=m[0],f&&await c._set(h,f.toJSON()),await Promise.all(i.map(async _=>{if(_!==c)try{await _._remove(h)}catch{}})),new Ga(c,e,a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x0(s){const e=s.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ub(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(lb(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(hb(e))return"Blackberry";if(fb(e))return"Webos";if(ob(e))return"Safari";if((e.includes("chrome/")||cb(e))&&!e.includes("edge/"))return"Chrome";if(db(e))return"Android";{const i=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,a=s.match(i);if((a==null?void 0:a.length)===2)return a[1]}return"Other"}function lb(s=jt()){return/firefox\//i.test(s)}function ob(s=jt()){const e=s.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function cb(s=jt()){return/crios\//i.test(s)}function ub(s=jt()){return/iemobile/i.test(s)}function db(s=jt()){return/android/i.test(s)}function hb(s=jt()){return/blackberry/i.test(s)}function fb(s=jt()){return/webos/i.test(s)}function em(s=jt()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function fC(s=jt()){var e;return em(s)&&!!((e=window.navigator)!=null&&e.standalone)}function mC(){return Tw()&&document.documentMode===10}function mb(s=jt()){return em(s)||db(s)||fb(s)||hb(s)||/windows phone/i.test(s)||ub(s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pb(s,e=[]){let i;switch(s){case"Browser":i=x0(jt());break;case"Worker":i=`${x0(jt())}-${s}`;break;default:i=s}const a=e.length?e.join(","):"FirebaseCore-web";return`${i}/JsCore/${Qs}/${a}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,i){const a=c=>new Promise((h,f)=>{try{const m=e(c);h(m)}catch(m){f(m)}});a.onAbort=i,this.queue.push(a);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const i=[];try{for(const a of this.queue)await a(e),a.onAbort&&i.push(a.onAbort)}catch(a){i.reverse();for(const o of i)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:a==null?void 0:a.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gC(s,e={}){return vi(s,"GET","/v2/passwordPolicy",ds(s,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _C=6;class yC{constructor(e){var a;const i=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=i.minPasswordLength??_C,i.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=i.maxPasswordLength),i.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=i.containsLowercaseCharacter),i.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=i.containsUppercaseCharacter),i.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=i.containsNumericCharacter),i.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=i.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((a=e.allowedNonAlphanumericCharacters)==null?void 0:a.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const i={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,i),this.validatePasswordCharacterOptions(e,i),i.isValid&&(i.isValid=i.meetsMinPasswordLength??!0),i.isValid&&(i.isValid=i.meetsMaxPasswordLength??!0),i.isValid&&(i.isValid=i.containsLowercaseLetter??!0),i.isValid&&(i.isValid=i.containsUppercaseLetter??!0),i.isValid&&(i.isValid=i.containsNumericCharacter??!0),i.isValid&&(i.isValid=i.containsNonAlphanumericCharacter??!0),i}validatePasswordLengthOptions(e,i){const a=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;a&&(i.meetsMinPasswordLength=e.length>=a),o&&(i.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,i){this.updatePasswordCharacterOptionsStatuses(i,!1,!1,!1,!1);let a;for(let o=0;o<e.length;o++)a=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(i,a>="a"&&a<="z",a>="A"&&a<="Z",a>="0"&&a<="9",this.allowedNonAlphanumericCharacters.includes(a))}updatePasswordCharacterOptionsStatuses(e,i,a,o,c){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=i)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=a)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=c))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vC{constructor(e,i,a,o){this.app=e,this.heartbeatServiceProvider=i,this.appCheckServiceProvider=a,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new w0(this),this.idTokenSubscription=new w0(this),this.beforeStateQueue=new pC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=eb,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(c=>this._resolvePersistenceManagerAvailable=c)}_initializeWithPersistence(e,i){return i&&(this._popupRedirectResolver=hi(i)),this._initializationPromise=this.queue(async()=>{var a,o,c;if(!this._deleted&&(this.persistenceManager=await Ga.create(this,e),(a=this._resolvePersistenceManagerAvailable)==null||a.call(this),!this._deleted)){if((o=this._popupRedirectResolver)!=null&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(i),this.lastNotifiedUid=((c=this.currentUser)==null?void 0:c.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const i=await Nc(this,{idToken:e}),a=await Nn._fromGetAccountInfoResponse(this,i,e);await this.directlySetCurrentUser(a)}catch(i){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",i),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var c;if(an(this.app)){const h=this.app.settings.authIdToken;return h?new Promise(f=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(h).then(f,f))}):this.directlySetCurrentUser(null)}const i=await this.assertedPersistence.getCurrentUser();let a=i,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const h=(c=this.redirectUser)==null?void 0:c._redirectEventId,f=a==null?void 0:a._redirectEventId,m=await this.tryRedirectSignIn(e);(!h||h===f)&&(m!=null&&m.user)&&(a=m.user,o=!0)}if(!a)return this.directlySetCurrentUser(null);if(!a._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(a)}catch(h){a=i,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(h))}return a?this.reloadAndSetCurrentUserOrClear(a):this.directlySetCurrentUser(null)}return se(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===a._redirectEventId?this.directlySetCurrentUser(a):this.reloadAndSetCurrentUserOrClear(a)}async tryRedirectSignIn(e){let i=null;try{i=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return i}async reloadAndSetCurrentUserOrClear(e){try{await Ac(e)}catch(i){if((i==null?void 0:i.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=$T()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(an(this.app))return Promise.reject(mi(this));const i=e?Se(e):null;return i&&se(i.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(i&&i._clone(this))}async _updateCurrentUser(e,i=!1){if(!this._deleted)return e&&se(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),i||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return an(this.app)?Promise.reject(mi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return an(this.app)?Promise.reject(mi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(hi(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const i=this._getPasswordPolicyInternal();return i.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):i.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await gC(this),i=new yC(e);this.tenantId===null?this._projectPasswordPolicy=i:this._tenantPasswordPolicies[this.tenantId]=i}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ol("auth","Firebase",e())}onAuthStateChanged(e,i,a){return this.registerStateListener(this.authStateSubscription,e,i,a)}beforeAuthStateChanged(e,i){return this.beforeStateQueue.pushCallback(e,i)}onIdTokenChanged(e,i,a){return this.registerStateListener(this.idTokenSubscription,e,i,a)}authStateReady(){return new Promise((e,i)=>{if(this.currentUser)e();else{const a=this.onAuthStateChanged(()=>{a(),e()},i)}})}async revokeAccessToken(e){if(this.currentUser){const i=await this.currentUser.getIdToken(),a={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:i};this.tenantId!=null&&(a.tenantId=this.tenantId),await hC(this,a)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,i){const a=await this.getOrInitRedirectPersistenceManager(i);return e===null?a.removeCurrentUser():a.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const i=e&&hi(e)||this._popupRedirectResolver;se(i,this,"argument-error"),this.redirectPersistenceManager=await Ga.create(this,[hi(i._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var i,a;return this._isInitialized&&await this.queue(async()=>{}),((i=this._currentUser)==null?void 0:i._redirectEventId)===e?this._currentUser:((a=this.redirectUser)==null?void 0:a._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var i;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((i=this.currentUser)==null?void 0:i.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,i,a,o){if(this._deleted)return()=>{};const c=typeof i=="function"?i:i.next.bind(i);let h=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(se(f,this,"internal-error"),f.then(()=>{h||c(this.currentUser)}),typeof i=="function"){const m=e.addObserver(i,a,o);return()=>{h=!0,m()}}else{const m=e.addObserver(i);return()=>{h=!0,m()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return se(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=pb(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var o;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const i=await((o=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:o.getHeartbeatsHeader());i&&(e["X-Firebase-Client"]=i);const a=await this._getAppCheckToken();return a&&(e["X-Firebase-AppCheck"]=a),e}async _getAppCheckToken(){var i;if(an(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((i=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getToken());return e!=null&&e.error&&KT(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Ks(s){return Se(s)}class w0{constructor(e){this.auth=e,this.observer=null,this.addObserver=Uw(i=>this.observer=i)}get next(){return se(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Wc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function bC(s){Wc=s}function gb(s){return Wc.loadJS(s)}function EC(){return Wc.recaptchaEnterpriseScript}function SC(){return Wc.gapiScript}function xC(s){return`__${s}${Math.floor(Math.random()*1e6)}`}class wC{constructor(){this.enterprise=new TC}ready(e){e()}execute(e,i){return Promise.resolve("token")}render(e,i){return""}}class TC{ready(e){e()}execute(e,i){return Promise.resolve("token")}render(e,i){return""}}const CC="recaptcha-enterprise",_b="NO_RECAPTCHA";class NC{constructor(e){this.type=CC,this.auth=Ks(e)}async verify(e="verify",i=!1){async function a(c){if(!i){if(c.tenantId==null&&c._agentRecaptchaConfig!=null)return c._agentRecaptchaConfig.siteKey;if(c.tenantId!=null&&c._tenantRecaptchaConfigs[c.tenantId]!==void 0)return c._tenantRecaptchaConfigs[c.tenantId].siteKey}return new Promise(async(h,f)=>{sC(c,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(m=>{if(m.recaptchaKey===void 0)f(new Error("recaptcha Enterprise site key undefined"));else{const _=new iC(m);return c.tenantId==null?c._agentRecaptchaConfig=_:c._tenantRecaptchaConfigs[c.tenantId]=_,h(_.siteKey)}}).catch(m=>{f(m)})})}function o(c,h,f){const m=window.grecaptcha;v0(m)?m.enterprise.ready(()=>{m.enterprise.execute(c,{action:e}).then(_=>{h(_)}).catch(()=>{h(_b)})}):f(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new wC().execute("siteKey",{action:"verify"}):new Promise((c,h)=>{a(this.auth).then(f=>{if(!i&&v0(window.grecaptcha))o(f,c,h);else{if(typeof window>"u"){h(new Error("RecaptchaVerifier is only supported in browser"));return}let m=EC();m.length!==0&&(m+=f),gb(m).then(()=>{o(f,c,h)}).catch(_=>{h(_)})}}).catch(f=>{h(f)})})}}async function T0(s,e,i,a=!1,o=!1){const c=new NC(s);let h;if(o)h=_b;else try{h=await c.verify(i)}catch{h=await c.verify(i,!0)}const f={...e};if(i==="mfaSmsEnrollment"||i==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in f){const m=f.phoneEnrollmentInfo.phoneNumber,_=f.phoneEnrollmentInfo.recaptchaToken;Object.assign(f,{phoneEnrollmentInfo:{phoneNumber:m,recaptchaToken:_,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in f){const m=f.phoneSignInInfo.recaptchaToken;Object.assign(f,{phoneSignInInfo:{recaptchaToken:m,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return f}return a?Object.assign(f,{captchaResp:h}):Object.assign(f,{captchaResponse:h}),Object.assign(f,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(f,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),f}async function bf(s,e,i,a,o){var c;if((c=s._getRecaptchaConfig())!=null&&c.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const h=await T0(s,e,i,i==="getOobCode");return a(s,h)}else return a(s,e).catch(async h=>{if(h.code==="auth/missing-recaptcha-token"){console.log(`${i} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const f=await T0(s,e,i,i==="getOobCode");return a(s,f)}else return Promise.reject(h)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AC(s,e){const i=Xc(s,"auth");if(i.isInitialized()){const o=i.getImmediate(),c=i.getOptions();if(zs(c,e??{}))return o;In(o,"already-initialized")}return i.initialize({options:e})}function RC(s,e){const i=(e==null?void 0:e.persistence)||[],a=(Array.isArray(i)?i:[i]).map(hi);e!=null&&e.errorMap&&s._updateErrorMap(e.errorMap),s._initializeWithPersistence(a,e==null?void 0:e.popupRedirectResolver)}function OC(s,e,i){const a=Ks(s);se(/^https?:\/\//.test(e),a,"invalid-emulator-scheme");const o=!1,c=yb(e),{host:h,port:f}=IC(e),m=f===null?"":`:${f}`,_={url:`${c}//${h}${m}/`},v=Object.freeze({host:h,port:f,protocol:c.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!a._canInitEmulator){se(a.config.emulator&&a.emulatorConfig,a,"emulator-config-failed"),se(zs(_,a.config.emulator)&&zs(v,a.emulatorConfig),a,"emulator-config-failed");return}a.config.emulator=_,a.emulatorConfig=v,a.settings.appVerificationDisabledForTesting=!0,us(h)?(Ff(`${c}//${h}${m}`),Yf("Auth",!0)):DC()}function yb(s){const e=s.indexOf(":");return e<0?"":s.substr(0,e+1)}function IC(s){const e=yb(s),i=/(\/\/)?([^?#/]+)/.exec(s.substr(e.length));if(!i)return{host:"",port:null};const a=i[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(a);if(o){const c=o[1];return{host:c,port:C0(a.substr(c.length+1))}}else{const[c,h]=a.split(":");return{host:c,port:C0(h)}}}function C0(s){if(!s)return null;const e=Number(s);return isNaN(e)?null:e}function DC(){function s(){const e=document.createElement("p"),i=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",i.position="fixed",i.width="100%",i.backgroundColor="#ffffff",i.border=".1em solid #000000",i.color="#b50000",i.bottom="0px",i.left="0px",i.margin="0px",i.zIndex="10000",i.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tm{constructor(e,i){this.providerId=e,this.signInMethod=i}toJSON(){return di("not implemented")}_getIdTokenResponse(e){return di("not implemented")}_linkToIdToken(e,i){return di("not implemented")}_getReauthenticationResolver(e){return di("not implemented")}}async function kC(s,e){return vi(s,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function MC(s,e){return Dl(s,"POST","/v1/accounts:signInWithPassword",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UC(s,e){return Dl(s,"POST","/v1/accounts:signInWithEmailLink",ds(s,e))}async function jC(s,e){return Dl(s,"POST","/v1/accounts:signInWithEmailLink",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class El extends tm{constructor(e,i,a,o=null){super("password",a),this._email=e,this._password=i,this._tenantId=o}static _fromEmailAndPassword(e,i){return new El(e,i,"password")}static _fromEmailAndCode(e,i,a=null){return new El(e,i,"emailLink",a)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const i=typeof e=="string"?JSON.parse(e):e;if(i!=null&&i.email&&(i!=null&&i.password)){if(i.signInMethod==="password")return this._fromEmailAndPassword(i.email,i.password);if(i.signInMethod==="emailLink")return this._fromEmailAndCode(i.email,i.password,i.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const i={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bf(e,i,"signInWithPassword",MC);case"emailLink":return UC(e,{email:this._email,oobCode:this._password});default:In(e,"internal-error")}}async _linkToIdToken(e,i){switch(this.signInMethod){case"password":const a={idToken:i,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return bf(e,a,"signUpPassword",kC);case"emailLink":return jC(e,{idToken:i,email:this._email,oobCode:this._password});default:In(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fa(s,e){return Dl(s,"POST","/v1/accounts:signInWithIdp",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LC="http://localhost";class Ps extends tm{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const i=new Ps(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(i.idToken=e.idToken),e.accessToken&&(i.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(i.nonce=e.nonce),e.pendingToken&&(i.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(i.accessToken=e.oauthToken,i.secret=e.oauthTokenSecret):In("argument-error"),i}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const i=typeof e=="string"?JSON.parse(e):e,{providerId:a,signInMethod:o,...c}=i;if(!a||!o)return null;const h=new Ps(a,o);return h.idToken=c.idToken||void 0,h.accessToken=c.accessToken||void 0,h.secret=c.secret,h.nonce=c.nonce,h.pendingToken=c.pendingToken||null,h}_getIdTokenResponse(e){const i=this.buildRequest();return Fa(e,i)}_linkToIdToken(e,i){const a=this.buildRequest();return a.idToken=i,Fa(e,a)}_getReauthenticationResolver(e){const i=this.buildRequest();return i.autoCreate=!1,Fa(e,i)}buildRequest(){const e={requestUri:LC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const i={};this.idToken&&(i.id_token=this.idToken),this.accessToken&&(i.access_token=this.accessToken),this.secret&&(i.oauth_token_secret=this.secret),i.providerId=this.providerId,this.nonce&&!this.pendingToken&&(i.nonce=this.nonce),e.postBody=nr(i)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zC(s){switch(s){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function HC(s){const e=cl(ul(s)).link,i=e?cl(ul(e)).deep_link_id:null,a=cl(ul(s)).deep_link_id;return(a?cl(ul(a)).link:null)||a||i||e||s}class nm{constructor(e){const i=cl(ul(e)),a=i.apiKey??null,o=i.oobCode??null,c=zC(i.mode??null);se(a&&o&&c,"argument-error"),this.apiKey=a,this.operation=c,this.code=o,this.continueUrl=i.continueUrl??null,this.languageCode=i.lang??null,this.tenantId=i.tenantId??null}static parseLink(e){const i=HC(e);try{return new nm(i)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ir{constructor(){this.providerId=ir.PROVIDER_ID}static credential(e,i){return El._fromEmailAndPassword(e,i)}static credentialWithLink(e,i){const a=nm.parseLink(i);return se(a,"argument-error"),El._fromEmailAndCode(e,a.code,a.tenantId)}}ir.PROVIDER_ID="password";ir.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ir.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vb{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl extends vb{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qi extends kl{constructor(){super("facebook.com")}static credential(e){return Ps._fromParams({providerId:Qi.PROVIDER_ID,signInMethod:Qi.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qi.credentialFromTaggedObject(e)}static credentialFromError(e){return Qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qi.credential(e.oauthAccessToken)}catch{return null}}}Qi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Qi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ki extends kl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,i){return Ps._fromParams({providerId:Ki.PROVIDER_ID,signInMethod:Ki.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:i})}static credentialFromResult(e){return Ki.credentialFromTaggedObject(e)}static credentialFromError(e){return Ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:i,oauthAccessToken:a}=e;if(!i&&!a)return null;try{return Ki.credential(i,a)}catch{return null}}}Ki.GOOGLE_SIGN_IN_METHOD="google.com";Ki.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xi extends kl{constructor(){super("github.com")}static credential(e){return Ps._fromParams({providerId:Xi.PROVIDER_ID,signInMethod:Xi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Xi.credentialFromTaggedObject(e)}static credentialFromError(e){return Xi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Xi.credential(e.oauthAccessToken)}catch{return null}}}Xi.GITHUB_SIGN_IN_METHOD="github.com";Xi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wi extends kl{constructor(){super("twitter.com")}static credential(e,i){return Ps._fromParams({providerId:Wi.PROVIDER_ID,signInMethod:Wi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:i})}static credentialFromResult(e){return Wi.credentialFromTaggedObject(e)}static credentialFromError(e){return Wi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:i,oauthTokenSecret:a}=e;if(!i||!a)return null;try{return Wi.credential(i,a)}catch{return null}}}Wi.TWITTER_SIGN_IN_METHOD="twitter.com";Wi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BC(s,e){return Dl(s,"POST","/v1/accounts:signUp",ds(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,i,a,o=!1){const c=await Nn._fromIdTokenResponse(e,a,o),h=N0(a);return new qs({user:c,providerId:h,_tokenResponse:a,operationType:i})}static async _forOperation(e,i,a){await e._updateTokensIfNecessary(a,!0);const o=N0(a);return new qs({user:e,providerId:o,_tokenResponse:a,operationType:i})}}function N0(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rc extends yi{constructor(e,i,a,o){super(i.code,i.message),this.operationType=a,this.user=o,Object.setPrototypeOf(this,Rc.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:i.customData._serverResponse,operationType:a}}static _fromErrorAndOperation(e,i,a,o){return new Rc(e,i,a,o)}}function bb(s,e,i,a){return(e==="reauthenticate"?i._getReauthenticationResolver(s):i._getIdTokenResponse(s)).catch(c=>{throw c.code==="auth/multi-factor-auth-required"?Rc._fromErrorAndOperation(s,c,e,a):c})}async function PC(s,e,i=!1){const a=await Ka(s,e._linkToIdToken(s.auth,await s.getIdToken()),i);return qs._forOperation(s,"link",a)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qC(s,e,i=!1){const{auth:a}=s;if(an(a.app))return Promise.reject(mi(a));const o="reauthenticate";try{const c=await Ka(s,bb(a,o,e,s),i);se(c.idToken,a,"internal-error");const h=Jf(c.idToken);se(h,a,"internal-error");const{sub:f}=h;return se(s.uid===f,a,"user-mismatch"),qs._forOperation(s,o,c)}catch(c){throw(c==null?void 0:c.code)==="auth/user-not-found"&&In(a,"user-mismatch"),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Eb(s,e,i=!1){if(an(s.app))return Promise.reject(mi(s));const a="signIn",o=await bb(s,a,e),c=await qs._fromIdTokenResponse(s,a,o);return i||await s._updateCurrentUser(c.user),c}async function VC(s,e){return Eb(Ks(s),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sb(s){const e=Ks(s);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function GC(s,e,i){if(an(s.app))return Promise.reject(mi(s));const a=Ks(s),h=await bf(a,{returnSecureToken:!0,email:e,password:i,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",BC).catch(m=>{throw m.code==="auth/password-does-not-meet-requirements"&&Sb(s),m}),f=await qs._fromIdTokenResponse(a,"signIn",h);return await a._updateCurrentUser(f.user),f}function FC(s,e,i){return an(s.app)?Promise.reject(mi(s)):VC(Se(s),ir.credential(e,i)).catch(async a=>{throw a.code==="auth/password-does-not-meet-requirements"&&Sb(s),a})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YC(s,e){return vi(s,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QC(s,{displayName:e,photoURL:i}){if(e===void 0&&i===void 0)return;const a=Se(s),c={idToken:await a.getIdToken(),displayName:e,photoUrl:i,returnSecureToken:!0},h=await Ka(a,YC(a.auth,c));a.displayName=h.displayName||null,a.photoURL=h.photoUrl||null;const f=a.providerData.find(({providerId:m})=>m==="password");f&&(f.displayName=a.displayName,f.photoURL=a.photoURL),await a._updateTokensIfNecessary(h)}function KC(s,e,i,a){return Se(s).onIdTokenChanged(e,i,a)}function XC(s,e,i){return Se(s).beforeAuthStateChanged(e,i)}function WC(s){return Se(s).signOut()}const Oc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xb{constructor(e,i){this.storageRetriever=e,this.type=i}_isAvailable(){try{return this.storage?(this.storage.setItem(Oc,"1"),this.storage.removeItem(Oc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,i){return this.storage.setItem(e,JSON.stringify(i)),Promise.resolve()}_get(e){const i=this.storage.getItem(e);return Promise.resolve(i?JSON.parse(i):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $C=1e3,ZC=10;class wb extends xb{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,i)=>this.onStorageEvent(e,i),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=mb(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const i of Object.keys(this.listeners)){const a=this.storage.getItem(i),o=this.localCache[i];a!==o&&e(i,o,a)}}onStorageEvent(e,i=!1){if(!e.key){this.forAllChangedKeys((h,f,m)=>{this.notifyListeners(h,m)});return}const a=e.key;i?this.detachListener():this.stopPolling();const o=()=>{const h=this.storage.getItem(a);!i&&this.localCache[a]===h||this.notifyListeners(a,h)},c=this.storage.getItem(a);mC()&&c!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,ZC):o()}notifyListeners(e,i){this.localCache[e]=i;const a=this.listeners[e];if(a)for(const o of Array.from(a))o(i&&JSON.parse(i))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,i,a)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:i,newValue:a}),!0)})},$C)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,i){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(i)}_removeListener(e,i){this.listeners[e]&&(this.listeners[e].delete(i),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,i){await super._set(e,i),this.localCache[e]=JSON.stringify(i)}async _get(e){const i=await super._get(e);return this.localCache[e]=JSON.stringify(i),i}async _remove(e){await super._remove(e),delete this.localCache[e]}}wb.type="LOCAL";const JC=wb;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tb extends xb{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,i){}_removeListener(e,i){}}Tb.type="SESSION";const Cb=Tb;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eN(s){return Promise.all(s.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(i){return{fulfilled:!1,reason:i}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $c{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const i=this.receivers.find(o=>o.isListeningto(e));if(i)return i;const a=new $c(e);return this.receivers.push(a),a}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const i=e,{eventId:a,eventType:o,data:c}=i.data,h=this.handlersMap[o];if(!(h!=null&&h.size))return;i.ports[0].postMessage({status:"ack",eventId:a,eventType:o});const f=Array.from(h).map(async _=>_(i.origin,c)),m=await eN(f);i.ports[0].postMessage({status:"done",eventId:a,eventType:o,response:m})}_subscribe(e,i){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(i)}_unsubscribe(e,i){this.handlersMap[e]&&i&&this.handlersMap[e].delete(i),(!i||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}$c.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function im(s="",e=10){let i="";for(let a=0;a<e;a++)i+=Math.floor(Math.random()*10);return s+i}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tN{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,i,a=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let c,h;return new Promise((f,m)=>{const _=im("",20);o.port1.start();const v=setTimeout(()=>{m(new Error("unsupported_event"))},a);h={messageChannel:o,onMessage(b){const E=b;if(E.data.eventId===_)switch(E.data.status){case"ack":clearTimeout(v),c=setTimeout(()=>{m(new Error("timeout"))},3e3);break;case"done":clearTimeout(c),f(E.data.response);break;default:clearTimeout(v),clearTimeout(c),m(new Error("invalid_response"));break}}},this.handlers.add(h),o.port1.addEventListener("message",h.onMessage),this.target.postMessage({eventType:e,eventId:_,data:i},[o.port2])}).finally(()=>{h&&this.removeMessageHandler(h)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bn(){return window}function nN(s){Bn().location.href=s}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nb(){return typeof Bn().WorkerGlobalScope<"u"&&typeof Bn().importScripts=="function"}async function iN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function sN(){var s;return((s=navigator==null?void 0:navigator.serviceWorker)==null?void 0:s.controller)||null}function aN(){return Nb()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ab="firebaseLocalStorageDb",rN=1,Ic="firebaseLocalStorage",Rb="fbase_key";class Ml{constructor(e){this.request=e}toPromise(){return new Promise((e,i)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{i(this.request.error)})})}}function Zc(s,e){return s.transaction([Ic],e?"readwrite":"readonly").objectStore(Ic)}function lN(){const s=indexedDB.deleteDatabase(Ab);return new Ml(s).toPromise()}function Ef(){const s=indexedDB.open(Ab,rN);return new Promise((e,i)=>{s.addEventListener("error",()=>{i(s.error)}),s.addEventListener("upgradeneeded",()=>{const a=s.result;try{a.createObjectStore(Ic,{keyPath:Rb})}catch(o){i(o)}}),s.addEventListener("success",async()=>{const a=s.result;a.objectStoreNames.contains(Ic)?e(a):(a.close(),await lN(),e(await Ef()))})})}async function A0(s,e,i){const a=Zc(s,!0).put({[Rb]:e,value:i});return new Ml(a).toPromise()}async function oN(s,e){const i=Zc(s,!1).get(e),a=await new Ml(i).toPromise();return a===void 0?null:a.value}function R0(s,e){const i=Zc(s,!0).delete(e);return new Ml(i).toPromise()}const cN=800,uN=3;class Ob{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ef(),this.db)}async _withRetries(e){let i=0;for(;;)try{const a=await this._openDb();return await e(a)}catch(a){if(i++>uN)throw a;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Nb()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=$c._getInstance(aN()),this.receiver._subscribe("keyChanged",async(e,i)=>({keyProcessed:(await this._poll()).includes(i.key)})),this.receiver._subscribe("ping",async(e,i)=>["keyChanged"])}async initializeSender(){var i,a;if(this.activeServiceWorker=await iN(),!this.activeServiceWorker)return;this.sender=new tN(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(i=e[0])!=null&&i.fulfilled&&(a=e[0])!=null&&a.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||sN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ef();return await A0(e,Oc,"1"),await R0(e,Oc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,i){return this._withPendingWrite(async()=>(await this._withRetries(a=>A0(a,e,i)),this.localCache[e]=i,this.notifyServiceWorker(e)))}async _get(e){const i=await this._withRetries(a=>oN(a,e));return this.localCache[e]=i,i}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(i=>R0(i,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(o=>{const c=Zc(o,!1).getAll();return new Ml(c).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const i=[],a=new Set;if(e.length!==0)for(const{fbase_key:o,value:c}of e)a.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(c)&&(this.notifyListeners(o,c),i.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!a.has(o)&&(this.notifyListeners(o,null),i.push(o));return i}notifyListeners(e,i){this.localCache[e]=i;const a=this.listeners[e];if(a)for(const o of Array.from(a))o(i)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),cN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,i){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(i)}_removeListener(e,i){this.listeners[e]&&(this.listeners[e].delete(i),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Ob.type="LOCAL";const dN=Ob;new Il(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hN(s,e){return e?hi(e):(se(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sm extends tm{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Fa(e,this._buildIdpRequest())}_linkToIdToken(e,i){return Fa(e,this._buildIdpRequest(i))}_getReauthenticationResolver(e){return Fa(e,this._buildIdpRequest())}_buildIdpRequest(e){const i={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(i.idToken=e),i}}function fN(s){return Eb(s.auth,new sm(s),s.bypassAuthState)}function mN(s){const{auth:e,user:i}=s;return se(i,e,"internal-error"),qC(i,new sm(s),s.bypassAuthState)}async function pN(s){const{auth:e,user:i}=s;return se(i,e,"internal-error"),PC(i,new sm(s),s.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ib{constructor(e,i,a,o,c=!1){this.auth=e,this.resolver=a,this.user=o,this.bypassAuthState=c,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(i)?i:[i]}execute(){return new Promise(async(e,i)=>{this.pendingPromise={resolve:e,reject:i};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(a){this.reject(a)}})}async onAuthEvent(e){const{urlResponse:i,sessionId:a,postBody:o,tenantId:c,error:h,type:f}=e;if(h){this.reject(h);return}const m={auth:this.auth,requestUri:i,sessionId:a,tenantId:c||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(f)(m))}catch(_){this.reject(_)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return fN;case"linkViaPopup":case"linkViaRedirect":return pN;case"reauthViaPopup":case"reauthViaRedirect":return mN;default:In(this.auth,"internal-error")}}resolve(e){gi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){gi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gN=new Il(2e3,1e4);class qa extends Ib{constructor(e,i,a,o,c){super(e,i,o,c),this.provider=a,this.authWindow=null,this.pollId=null,qa.currentPopupAction&&qa.currentPopupAction.cancel(),qa.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return se(e,this.auth,"internal-error"),e}async onExecution(){gi(this.filter.length===1,"Popup operations only handle one event");const e=im();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(i=>{this.reject(i)}),this.resolver._isIframeWebStorageSupported(this.auth,i=>{i||this.reject(Hn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Hn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,qa.currentPopupAction=null}pollUserCancellation(){const e=()=>{var i,a;if((a=(i=this.authWindow)==null?void 0:i.window)!=null&&a.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Hn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,gN.get())};e()}}qa.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _N="pendingRedirect",yc=new Map;class yN extends Ib{constructor(e,i,a=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],i,void 0,a),this.eventId=null}async execute(){let e=yc.get(this.auth._key());if(!e){try{const a=await vN(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(a)}catch(i){e=()=>Promise.reject(i)}yc.set(this.auth._key(),e)}return this.bypassAuthState||yc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const i=await this.auth._redirectUserForId(e.eventId);if(i)return this.user=i,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function vN(s,e){const i=SN(e),a=EN(s);if(!await a._isAvailable())return!1;const o=await a._get(i)==="true";return await a._remove(i),o}function bN(s,e){yc.set(s._key(),e)}function EN(s){return hi(s._redirectPersistence)}function SN(s){return _c(_N,s.config.apiKey,s.name)}async function xN(s,e,i=!1){if(an(s.app))return Promise.reject(mi(s));const a=Ks(s),o=hN(a,e),h=await new yN(a,o,i).execute();return h&&!i&&(delete h.user._redirectEventId,await a._persistUserIfCurrent(h.user),await a._setRedirectUser(null,e)),h}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wN=600*1e3;class TN{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let i=!1;return this.consumers.forEach(a=>{this.isEventForConsumer(e,a)&&(i=!0,this.sendToConsumer(e,a),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!CN(e)||(this.hasHandledPotentialRedirect=!0,i||(this.queuedRedirectEvent=e,i=!0)),i}sendToConsumer(e,i){var a;if(e.error&&!Db(e)){const o=((a=e.error.code)==null?void 0:a.split("auth/")[1])||"internal-error";i.onError(Hn(this.auth,o))}else i.onAuthEvent(e)}isEventForConsumer(e,i){const a=i.eventId===null||!!e.eventId&&e.eventId===i.eventId;return i.filter.includes(e.type)&&a}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=wN&&this.cachedEventUids.clear(),this.cachedEventUids.has(O0(e))}saveEventToCache(e){this.cachedEventUids.add(O0(e)),this.lastProcessedEventTime=Date.now()}}function O0(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(e=>e).join("-")}function Db({type:s,error:e}){return s==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function CN(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Db(s);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NN(s,e={}){return vi(s,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AN=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,RN=/^https?/;async function ON(s){if(s.config.emulator)return;const{authorizedDomains:e}=await NN(s);for(const i of e)try{if(IN(i))return}catch{}In(s,"unauthorized-domain")}function IN(s){const e=yf(),{protocol:i,hostname:a}=new URL(e);if(s.startsWith("chrome-extension://")){const h=new URL(s);return h.hostname===""&&a===""?i==="chrome-extension:"&&s.replace("chrome-extension://","")===e.replace("chrome-extension://",""):i==="chrome-extension:"&&h.hostname===a}if(!RN.test(i))return!1;if(AN.test(s))return a===s;const o=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(a)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DN=new Il(3e4,6e4);function I0(){const s=Bn().___jsl;if(s!=null&&s.H){for(const e of Object.keys(s.H))if(s.H[e].r=s.H[e].r||[],s.H[e].L=s.H[e].L||[],s.H[e].r=[...s.H[e].L],s.CP)for(let i=0;i<s.CP.length;i++)s.CP[i]=null}}function kN(s){return new Promise((e,i)=>{var o,c,h;function a(){I0(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{I0(),i(Hn(s,"network-request-failed"))},timeout:DN.get()})}if((c=(o=Bn().gapi)==null?void 0:o.iframes)!=null&&c.Iframe)e(gapi.iframes.getContext());else if((h=Bn().gapi)!=null&&h.load)a();else{const f=xC("iframefcb");return Bn()[f]=()=>{gapi.load?a():i(Hn(s,"network-request-failed"))},gb(`${SC()}?onload=${f}`).catch(m=>i(m))}}).catch(e=>{throw vc=null,e})}let vc=null;function MN(s){return vc=vc||kN(s),vc}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UN=new Il(5e3,15e3),jN="__/auth/iframe",LN="emulator/auth/iframe",zN={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},HN=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function BN(s){const e=s.config;se(e.authDomain,s,"auth-domain-config-required");const i=e.emulator?Zf(e,LN):`https://${s.config.authDomain}/${jN}`,a={apiKey:e.apiKey,appName:s.name,v:Qs},o=HN.get(s.config.apiHost);o&&(a.eid=o);const c=s._getFrameworks();return c.length&&(a.fw=c.join(",")),`${i}?${nr(a).slice(1)}`}async function PN(s){const e=await MN(s),i=Bn().gapi;return se(i,s,"internal-error"),e.open({where:document.body,url:BN(s),messageHandlersFilter:i.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:zN,dontclear:!0},a=>new Promise(async(o,c)=>{await a.restyle({setHideOnLeave:!1});const h=Hn(s,"network-request-failed"),f=Bn().setTimeout(()=>{c(h)},UN.get());function m(){Bn().clearTimeout(f),o(a)}a.ping(m).then(m,()=>{c(h)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qN={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},VN=500,GN=600,FN="_blank",YN="http://localhost";class D0{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function QN(s,e,i,a=VN,o=GN){const c=Math.max((window.screen.availHeight-o)/2,0).toString(),h=Math.max((window.screen.availWidth-a)/2,0).toString();let f="";const m={...qN,width:a.toString(),height:o.toString(),top:c,left:h},_=jt().toLowerCase();i&&(f=cb(_)?FN:i),lb(_)&&(e=e||YN,m.scrollbars="yes");const v=Object.entries(m).reduce((E,[M,j])=>`${E}${M}=${j},`,"");if(fC(_)&&f!=="_self")return KN(e||"",f),new D0(null);const b=window.open(e||"",f,v);se(b,s,"popup-blocked");try{b.focus()}catch{}return new D0(b)}function KN(s,e){const i=document.createElement("a");i.href=s,i.target=e;const a=document.createEvent("MouseEvent");a.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),i.dispatchEvent(a)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XN="__/auth/handler",WN="emulator/auth/handler",$N=encodeURIComponent("fac");async function k0(s,e,i,a,o,c){se(s.config.authDomain,s,"auth-domain-config-required"),se(s.config.apiKey,s,"invalid-api-key");const h={apiKey:s.config.apiKey,appName:s.name,authType:i,redirectUrl:a,v:Qs,eventId:o};if(e instanceof vb){e.setDefaultLanguage(s.languageCode),h.providerId=e.providerId||"",xc(e.getCustomParameters())||(h.customParameters=JSON.stringify(e.getCustomParameters()));for(const[v,b]of Object.entries({}))h[v]=b}if(e instanceof kl){const v=e.getScopes().filter(b=>b!=="");v.length>0&&(h.scopes=v.join(","))}s.tenantId&&(h.tid=s.tenantId);const f=h;for(const v of Object.keys(f))f[v]===void 0&&delete f[v];const m=await s._getAppCheckToken(),_=m?`#${$N}=${encodeURIComponent(m)}`:"";return`${ZN(s)}?${nr(f).slice(1)}${_}`}function ZN({config:s}){return s.emulator?Zf(s,WN):`https://${s.authDomain}/${XN}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xh="webStorageSupport";class JN{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Cb,this._completeRedirectFn=xN,this._overrideRedirectResult=bN}async _openPopup(e,i,a,o){var h;gi((h=this.eventManagers[e._key()])==null?void 0:h.manager,"_initialize() not called before _openPopup()");const c=await k0(e,i,a,yf(),o);return QN(e,c,im())}async _openRedirect(e,i,a,o){await this._originValidation(e);const c=await k0(e,i,a,yf(),o);return nN(c),new Promise(()=>{})}_initialize(e){const i=e._key();if(this.eventManagers[i]){const{manager:o,promise:c}=this.eventManagers[i];return o?Promise.resolve(o):(gi(c,"If manager is not set, promise should be"),c)}const a=this.initAndGetManager(e);return this.eventManagers[i]={promise:a},a.catch(()=>{delete this.eventManagers[i]}),a}async initAndGetManager(e){const i=await PN(e),a=new TN(e);return i.register("authEvent",o=>(se(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:a.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:a},this.iframes[e._key()]=i,a}_isIframeWebStorageSupported(e,i){this.iframes[e._key()].send(Xh,{type:Xh},o=>{var h;const c=(h=o==null?void 0:o[0])==null?void 0:h[Xh];c!==void 0&&i(!!c),In(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const i=e._key();return this.originValidationPromises[i]||(this.originValidationPromises[i]=ON(e)),this.originValidationPromises[i]}get _shouldInitProactively(){return mb()||ob()||em()}}const eA=JN;var M0="@firebase/auth",U0="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tA{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const i=this.auth.onIdTokenChanged(a=>{e((a==null?void 0:a.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,i),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const i=this.internalListeners.get(e);i&&(this.internalListeners.delete(e),i(),this.updateProactiveRefresh())}assertAuthConfigured(){se(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nA(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function iA(s){Bs(new Vn("auth",(e,{options:i})=>{const a=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),c=e.getProvider("app-check-internal"),{apiKey:h,authDomain:f}=a.options;se(h&&!h.includes(":"),"invalid-api-key",{appName:a.name});const m={apiKey:h,authDomain:f,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:pb(s)},_=new vC(a,o,c,m);return RC(_,i),_},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,i,a)=>{e.getProvider("auth-internal").initialize()})),Bs(new Vn("auth-internal",e=>{const i=Ks(e.getProvider("auth").getImmediate());return(a=>new tA(a))(i)},"PRIVATE").setInstantiationMode("EXPLICIT")),zn(M0,U0,nA(s)),zn(M0,U0,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sA=300,aA=Vv("authIdTokenMaxAge")||sA;let j0=null;const rA=s=>async e=>{const i=e&&await e.getIdTokenResult(),a=i&&(new Date().getTime()-Date.parse(i.issuedAtTime))/1e3;if(a&&a>aA)return;const o=i==null?void 0:i.token;j0!==o&&(j0=o,await fetch(s,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function lA(s=Wf()){const e=Xc(s,"auth");if(e.isInitialized())return e.getImmediate();const i=AC(s,{popupRedirectResolver:eA,persistence:[dN,JC,Cb]}),a=Vv("authTokenSyncURL");if(a&&typeof isSecureContext=="boolean"&&isSecureContext){const c=new URL(a,location.origin);if(location.origin===c.origin){const h=rA(c.toString());XC(i,h,()=>h(i.currentUser)),KC(i,f=>h(f))}}const o=Bv("auth");return o&&OC(i,`http://${o}`),i}function oA(){var s;return((s=document.getElementsByTagName("head"))==null?void 0:s[0])??document}bC({loadJS(s){return new Promise((e,i)=>{const a=document.createElement("script");a.setAttribute("src",s),a.onload=e,a.onerror=o=>{const c=Hn("internal-error");c.customData=o,i(c)},a.type="text/javascript",a.charset="UTF-8",oA().appendChild(a)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});iA("Browser");var L0={};const z0="@firebase/database",H0="1.1.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let kb="";function am(s){kb=s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cA{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,i){i==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),mt(i))}get(e){const i=this.domStorage_.getItem(this.prefixedName_(e));return i==null?null:vl(i)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uA{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,i){i==null?delete this.cache_[e]:this.cache_[e]=i}get(e){return Dn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mb=function(s){try{if(typeof window<"u"&&typeof window[s]<"u"){const e=window[s];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new cA(e)}}catch{}return new uA},Ms=Mb("localStorage"),Sf=Mb("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ya=new Kf("@firebase/database"),Ub=(function(){let s=1;return function(){return s++}})(),jb=function(s){const e=zw(s),i=new Mw;i.update(e);const a=i.digest();return Vf.encodeByteArray(a)},Ul=function(...s){let e="";for(let i=0;i<s.length;i++){const a=s[i];Array.isArray(a)||a&&typeof a=="object"&&typeof a.length=="number"?e+=Ul.apply(null,a):typeof a=="object"?e+=mt(a):e+=a,e+=" "}return e};let Us=null,B0=!0;const Lb=function(s,e){B(!e||s===!0||s===!1,"Can't turn on custom loggers persistently."),s===!0?(Ya.logLevel=Pe.VERBOSE,Us=Ya.log.bind(Ya),e&&Sf.set("logging_enabled",!0)):typeof s=="function"?Us=s:(Us=null,Sf.remove("logging_enabled"))},vt=function(...s){if(B0===!0&&(B0=!1,Us===null&&Sf.get("logging_enabled")===!0&&Lb(!0)),Us){const e=Ul.apply(null,s);Us(e)}},jl=function(s){return function(...e){vt(s,...e)}},xf=function(...s){const e="FIREBASE INTERNAL ERROR: "+Ul(...s);Ya.error(e)},Gn=function(...s){const e=`FIREBASE FATAL ERROR: ${Ul(...s)}`;throw Ya.error(e),new Error(e)},Ot=function(...s){const e="FIREBASE WARNING: "+Ul(...s);Ya.warn(e)},dA=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Ot("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Jc=function(s){return typeof s=="number"&&(s!==s||s===Number.POSITIVE_INFINITY||s===Number.NEGATIVE_INFINITY)},hA=function(s){if(document.readyState==="complete")s();else{let e=!1;const i=function(){if(!document.body){setTimeout(i,Math.floor(10));return}e||(e=!0,s())};document.addEventListener?(document.addEventListener("DOMContentLoaded",i,!1),window.addEventListener("load",i,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&i()}),window.attachEvent("onload",i))}},ss="[MIN_NAME]",_i="[MAX_NAME]",Xs=function(s,e){if(s===e)return 0;if(s===ss||e===_i)return-1;if(e===ss||s===_i)return 1;{const i=P0(s),a=P0(e);return i!==null?a!==null?i-a===0?s.length-e.length:i-a:-1:a!==null?1:s<e?-1:1}},fA=function(s,e){return s===e?0:s<e?-1:1},il=function(s,e){if(e&&s in e)return e[s];throw new Error("Missing required key ("+s+") in object: "+mt(e))},rm=function(s){if(typeof s!="object"||s===null)return mt(s);const e=[];for(const a in s)e.push(a);e.sort();let i="{";for(let a=0;a<e.length;a++)a!==0&&(i+=","),i+=mt(e[a]),i+=":",i+=rm(s[e[a]]);return i+="}",i},zb=function(s,e){const i=s.length;if(i<=e)return[s];const a=[];for(let o=0;o<i;o+=e)o+e>i?a.push(s.substring(o,i)):a.push(s.substring(o,o+e));return a};function bt(s,e){for(const i in s)s.hasOwnProperty(i)&&e(i,s[i])}const Hb=function(s){B(!Jc(s),"Invalid JSON number");const e=11,i=52,a=(1<<e-1)-1;let o,c,h,f,m;s===0?(c=0,h=0,o=1/s===-1/0?1:0):(o=s<0,s=Math.abs(s),s>=Math.pow(2,1-a)?(f=Math.min(Math.floor(Math.log(s)/Math.LN2),a),c=f+a,h=Math.round(s*Math.pow(2,i-f)-Math.pow(2,i))):(c=0,h=Math.round(s/Math.pow(2,1-a-i))));const _=[];for(m=i;m;m-=1)_.push(h%2?1:0),h=Math.floor(h/2);for(m=e;m;m-=1)_.push(c%2?1:0),c=Math.floor(c/2);_.push(o?1:0),_.reverse();const v=_.join("");let b="";for(m=0;m<64;m+=8){let E=parseInt(v.substr(m,8),2).toString(16);E.length===1&&(E="0"+E),b=b+E}return b.toLowerCase()},mA=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},pA=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function gA(s,e){let i="Unknown Error";s==="too_big"?i="The data requested exceeds the maximum size that can be accessed with a single request.":s==="permission_denied"?i="Client doesn't have permission to access the desired data.":s==="unavailable"&&(i="The service is unavailable");const a=new Error(s+" at "+e._path.toString()+": "+i);return a.code=s.toUpperCase(),a}const _A=new RegExp("^-?(0*)\\d{1,10}$"),yA=-2147483648,vA=2147483647,P0=function(s){if(_A.test(s)){const e=Number(s);if(e>=yA&&e<=vA)return e}return null},sr=function(s){try{s()}catch(e){setTimeout(()=>{const i=e.stack||"";throw Ot("Exception was thrown by user callback.",i),e},Math.floor(0))}},bA=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},fl=function(s,e){const i=setTimeout(s,e);return typeof i=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(i):typeof i=="object"&&i.unref&&i.unref(),i};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EA{constructor(e,i){this.appCheckProvider=i,this.appName=e.name,an(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=i==null?void 0:i.getImmediate({optional:!0}),this.appCheck||i==null||i.get().then(a=>this.appCheck=a)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((i,a)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(i,a):i(null)},0)})}addTokenChangeListener(e){var i;(i=this.appCheckProvider)==null||i.get().then(a=>a.addTokenListener(e))}notifyForInvalidToken(){Ot(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SA{constructor(e,i,a){this.appName_=e,this.firebaseOptions_=i,this.authProvider_=a,this.auth_=null,this.auth_=a.getImmediate({optional:!0}),this.auth_||a.onInit(o=>this.auth_=o)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(i=>i&&i.code==="auth/token-not-initialized"?(vt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(i)):new Promise((i,a)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(i,a):i(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(i=>i.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(i=>i.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Ot(e)}}class Qa{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Qa.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lm="5",Bb="v",Pb="s",qb="r",Vb="f",Gb=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Fb="ls",Yb="p",wf="ac",Qb="websocket",Kb="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xb{constructor(e,i,a,o,c=!1,h="",f=!1,m=!1,_=null){this.secure=i,this.namespace=a,this.webSocketOnly=o,this.nodeAdmin=c,this.persistenceKey=h,this.includeNamespaceInQueryParams=f,this.isUsingEmulator=m,this.emulatorOptions=_,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=Ms.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&Ms.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",i=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${i}`}}function xA(s){return s.host!==s.internalHost||s.isCustomHost()||s.includeNamespaceInQueryParams}function Wb(s,e,i){B(typeof e=="string","typeof type must == string"),B(typeof i=="object","typeof params must == object");let a;if(e===Qb)a=(s.secure?"wss://":"ws://")+s.internalHost+"/.ws?";else if(e===Kb)a=(s.secure?"https://":"http://")+s.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);xA(s)&&(i.ns=s.namespace);const o=[];return bt(i,(c,h)=>{o.push(c+"="+h)}),a+o.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wA{constructor(){this.counters_={}}incrementCounter(e,i=1){Dn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=i}get(){return pw(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wh={},$h={};function om(s){const e=s.toString();return Wh[e]||(Wh[e]=new wA),Wh[e]}function TA(s,e){const i=s.toString();return $h[i]||($h[i]=e()),$h[i]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CA{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,i){this.closeAfterResponse=e,this.onClose=i,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,i){for(this.pendingResponses[e]=i;this.pendingResponses[this.currentResponseNum];){const a=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let o=0;o<a.length;++o)a[o]&&sr(()=>{this.onMessage_(a[o])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q0="start",NA="close",AA="pLPCommand",RA="pRTLPCB",$b="id",Zb="pw",Jb="ser",OA="cb",IA="seg",DA="ts",kA="d",MA="dframe",e1=1870,t1=30,UA=e1-t1,jA=25e3,LA=3e4;class $i{constructor(e,i,a,o,c,h,f){this.connId=e,this.repoInfo=i,this.applicationId=a,this.appCheckToken=o,this.authToken=c,this.transportSessionId=h,this.lastSessionId=f,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=jl(e),this.stats_=om(i),this.urlFn=m=>(this.appCheckToken&&(m[wf]=this.appCheckToken),Wb(i,Kb,m))}open(e,i){this.curSegmentNum=0,this.onDisconnect_=i,this.myPacketOrderer=new CA(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(LA)),hA(()=>{if(this.isClosed_)return;this.scriptTagHolder=new cm((...c)=>{const[h,f,m,_,v]=c;if(this.incrementIncomingBytes_(c),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,h===q0)this.id=f,this.password=m;else if(h===NA)f?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(f,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+h)},(...c)=>{const[h,f]=c;this.incrementIncomingBytes_(c),this.myPacketOrderer.handleResponse(h,f)},()=>{this.onClosed_()},this.urlFn);const a={};a[q0]="t",a[Jb]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(a[OA]=this.scriptTagHolder.uniqueCallbackIdentifier),a[Bb]=lm,this.transportSessionId&&(a[Pb]=this.transportSessionId),this.lastSessionId&&(a[Fb]=this.lastSessionId),this.applicationId&&(a[Yb]=this.applicationId),this.appCheckToken&&(a[wf]=this.appCheckToken),typeof location<"u"&&location.hostname&&Gb.test(location.hostname)&&(a[qb]=Vb);const o=this.urlFn(a);this.log_("Connecting via long-poll to "+o),this.scriptTagHolder.addTag(o,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){$i.forceAllow_=!0}static forceDisallow(){$i.forceDisallow_=!0}static isAvailable(){return $i.forceAllow_?!0:!$i.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!mA()&&!pA()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const i=mt(e);this.bytesSent+=i.length,this.stats_.incrementCounter("bytes_sent",i.length);const a=zv(i),o=zb(a,UA);for(let c=0;c<o.length;c++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,o.length,o[c]),this.curSegmentNum++}addDisconnectPingFrame(e,i){this.myDisconnFrame=document.createElement("iframe");const a={};a[MA]="t",a[$b]=e,a[Zb]=i,this.myDisconnFrame.src=this.urlFn(a),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const i=mt(e).length;this.bytesReceived+=i,this.stats_.incrementCounter("bytes_received",i)}}class cm{constructor(e,i,a,o){this.onDisconnect=a,this.urlFn=o,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Ub(),window[AA+this.uniqueCallbackIdentifier]=e,window[RA+this.uniqueCallbackIdentifier]=i,this.myIFrame=cm.createIFrame_();let c="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(c='<script>document.domain="'+document.domain+'";<\/script>');const h="<html><body>"+c+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(h),this.myIFrame.doc.close()}catch(f){vt("frame writing exception"),f.stack&&vt(f.stack),vt(f)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||vt("No IE domain setting required")}catch{const a=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+a+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,i){for(this.myID=e,this.myPW=i,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[$b]=this.myID,e[Zb]=this.myPW,e[Jb]=this.currentSerial;let i=this.urlFn(e),a="",o=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+t1+a.length<=e1;){const h=this.pendingSegs.shift();a=a+"&"+IA+o+"="+h.seg+"&"+DA+o+"="+h.ts+"&"+kA+o+"="+h.d,o++}return i=i+a,this.addLongPollTag_(i,this.currentSerial),!0}else return!1}enqueueSegment(e,i,a){this.pendingSegs.push({seg:e,ts:i,d:a}),this.alive&&this.newRequest_()}addLongPollTag_(e,i){this.outstandingRequests.add(i);const a=()=>{this.outstandingRequests.delete(i),this.newRequest_()},o=setTimeout(a,Math.floor(jA)),c=()=>{clearTimeout(o),a()};this.addTag(e,c)}addTag(e,i){setTimeout(()=>{try{if(!this.sendNewPolls)return;const a=this.myIFrame.doc.createElement("script");a.type="text/javascript",a.async=!0,a.src=e,a.onload=a.onreadystatechange=function(){const o=a.readyState;(!o||o==="loaded"||o==="complete")&&(a.onload=a.onreadystatechange=null,a.parentNode&&a.parentNode.removeChild(a),i())},a.onerror=()=>{vt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(a)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zA=16384,HA=45e3;let Dc=null;typeof MozWebSocket<"u"?Dc=MozWebSocket:typeof WebSocket<"u"&&(Dc=WebSocket);class _n{constructor(e,i,a,o,c,h,f){this.connId=e,this.applicationId=a,this.appCheckToken=o,this.authToken=c,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=jl(this.connId),this.stats_=om(i),this.connURL=_n.connectionURL_(i,h,f,o,a),this.nodeAdmin=i.nodeAdmin}static connectionURL_(e,i,a,o,c){const h={};return h[Bb]=lm,typeof location<"u"&&location.hostname&&Gb.test(location.hostname)&&(h[qb]=Vb),i&&(h[Pb]=i),a&&(h[Fb]=a),o&&(h[wf]=o),c&&(h[Yb]=c),Wb(e,Qb,h)}open(e,i){this.onDisconnect=i,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,Ms.set("previous_websocket_failure",!0);try{let a;Cw(),this.mySock=new Dc(this.connURL,[],a)}catch(a){this.log_("Error instantiating WebSocket.");const o=a.message||a.data;o&&this.log_(o),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=a=>{this.handleIncomingFrame(a)},this.mySock.onerror=a=>{this.log_("WebSocket error.  Closing connection.");const o=a.message||a.data;o&&this.log_(o),this.onClosed_()}}start(){}static forceDisallow(){_n.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const i=/Android ([0-9]{0,}\.[0-9]{0,})/,a=navigator.userAgent.match(i);a&&a.length>1&&parseFloat(a[1])<4.4&&(e=!0)}return!e&&Dc!==null&&!_n.forceDisallow_}static previouslyFailed(){return Ms.isInMemoryStorage||Ms.get("previous_websocket_failure")===!0}markConnectionHealthy(){Ms.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const i=this.frames.join("");this.frames=null;const a=vl(i);this.onMessage(a)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(B(this.frames===null,"We already have a frame buffer"),e.length<=6){const i=Number(e);if(!isNaN(i))return this.handleNewFrameCount_(i),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const i=e.data;if(this.bytesReceived+=i.length,this.stats_.incrementCounter("bytes_received",i.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(i);else{const a=this.extractFrameCount_(i);a!==null&&this.appendFrame_(a)}}send(e){this.resetKeepAlive();const i=mt(e);this.bytesSent+=i.length,this.stats_.incrementCounter("bytes_sent",i.length);const a=zb(i,zA);a.length>1&&this.sendString_(String(a.length));for(let o=0;o<a.length;o++)this.sendString_(a[o])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(HA))}sendString_(e){try{this.mySock.send(e)}catch(i){this.log_("Exception thrown from WebSocket.send():",i.message||i.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}_n.responsesRequiredToBeHealthy=2;_n.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xa{static get ALL_TRANSPORTS(){return[$i,_n]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const i=_n&&_n.isAvailable();let a=i&&!_n.previouslyFailed();if(e.webSocketOnly&&(i||Ot("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),a=!0),a)this.transports_=[_n];else{const o=this.transports_=[];for(const c of Xa.ALL_TRANSPORTS)c&&c.isAvailable()&&o.push(c);Xa.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Xa.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BA=6e4,PA=5e3,qA=10*1024,VA=100*1024,Zh="t",V0="d",GA="s",G0="r",FA="e",F0="o",Y0="a",Q0="n",K0="p",YA="h";class QA{constructor(e,i,a,o,c,h,f,m,_,v){this.id=e,this.repoInfo_=i,this.applicationId_=a,this.appCheckToken_=o,this.authToken_=c,this.onMessage_=h,this.onReady_=f,this.onDisconnect_=m,this.onKill_=_,this.lastSessionId=v,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=jl("c:"+this.id+":"),this.transportManager_=new Xa(i),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const i=this.connReceiver_(this.conn_),a=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(i,a)},Math.floor(0));const o=e.healthyTimeout||0;o>0&&(this.healthyTimeout_=fl(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>VA?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>qA?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(o)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return i=>{e===this.conn_?this.onConnectionLost_(i):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return i=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(i):e===this.secondaryConn_?this.onSecondaryMessageReceived_(i):this.log_("message on old connection"))}}sendRequest(e){const i={t:"d",d:e};this.sendData_(i)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Zh in e){const i=e[Zh];i===Y0?this.upgradeIfSecondaryHealthy_():i===G0?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):i===F0&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const i=il("t",e),a=il("d",e);if(i==="c")this.onSecondaryControl_(a);else if(i==="d")this.pendingDataMessages.push(a);else throw new Error("Unknown protocol layer: "+i)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:K0,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Y0,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Q0,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const i=il("t",e),a=il("d",e);i==="c"?this.onControl_(a):i==="d"&&this.onDataMessage_(a)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const i=il(Zh,e);if(V0 in e){const a=e[V0];if(i===YA){const o={...a};this.repoInfo_.isUsingEmulator&&(o.h=this.repoInfo_.host),this.onHandshake_(o)}else if(i===Q0){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let o=0;o<this.pendingDataMessages.length;++o)this.onDataMessage_(this.pendingDataMessages[o]);this.pendingDataMessages=[],this.tryCleanupConnection()}else i===GA?this.onConnectionShutdown_(a):i===G0?this.onReset_(a):i===FA?xf("Server Error: "+a):i===F0?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):xf("Unknown control packet command: "+i)}}onHandshake_(e){const i=e.ts,a=e.v,o=e.h;this.sessionId=e.s,this.repoInfo_.host=o,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,i),lm!==a&&Ot("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const i=this.connReceiver_(this.secondaryConn_),a=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(i,a),fl(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(BA))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,i){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(i,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):fl(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(PA))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:K0,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(Ms.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n1{put(e,i,a,o){}merge(e,i,a,o){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,i,a){}onDisconnectMerge(e,i,a){}onDisconnectCancel(e,i){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i1{constructor(e){this.allowedEvents_=e,this.listeners_={},B(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...i){if(Array.isArray(this.listeners_[e])){const a=[...this.listeners_[e]];for(let o=0;o<a.length;o++)a[o].callback.apply(a[o].context,i)}}on(e,i,a){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:i,context:a});const o=this.getInitialEvent(e);o&&i.apply(a,o)}off(e,i,a){this.validateEventType_(e);const o=this.listeners_[e]||[];for(let c=0;c<o.length;c++)if(o[c].callback===i&&(!a||a===o[c].context)){o.splice(c,1);return}}validateEventType_(e){B(this.allowedEvents_.find(i=>i===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kc extends i1{static getInstance(){return new kc}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Qf()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return B(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X0=32,W0=768;class Me{constructor(e,i){if(i===void 0){this.pieces_=e.split("/");let a=0;for(let o=0;o<this.pieces_.length;o++)this.pieces_[o].length>0&&(this.pieces_[a]=this.pieces_[o],a++);this.pieces_.length=a,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=i}toString(){let e="";for(let i=this.pieceNum_;i<this.pieces_.length;i++)this.pieces_[i]!==""&&(e+="/"+this.pieces_[i]);return e||"/"}}function Oe(){return new Me("")}function fe(s){return s.pieceNum_>=s.pieces_.length?null:s.pieces_[s.pieceNum_]}function as(s){return s.pieces_.length-s.pieceNum_}function Ye(s){let e=s.pieceNum_;return e<s.pieces_.length&&e++,new Me(s.pieces_,e)}function um(s){return s.pieceNum_<s.pieces_.length?s.pieces_[s.pieces_.length-1]:null}function KA(s){let e="";for(let i=s.pieceNum_;i<s.pieces_.length;i++)s.pieces_[i]!==""&&(e+="/"+encodeURIComponent(String(s.pieces_[i])));return e||"/"}function Sl(s,e=0){return s.pieces_.slice(s.pieceNum_+e)}function s1(s){if(s.pieceNum_>=s.pieces_.length)return null;const e=[];for(let i=s.pieceNum_;i<s.pieces_.length-1;i++)e.push(s.pieces_[i]);return new Me(e,0)}function tt(s,e){const i=[];for(let a=s.pieceNum_;a<s.pieces_.length;a++)i.push(s.pieces_[a]);if(e instanceof Me)for(let a=e.pieceNum_;a<e.pieces_.length;a++)i.push(e.pieces_[a]);else{const a=e.split("/");for(let o=0;o<a.length;o++)a[o].length>0&&i.push(a[o])}return new Me(i,0)}function me(s){return s.pieceNum_>=s.pieces_.length}function Ut(s,e){const i=fe(s),a=fe(e);if(i===null)return e;if(i===a)return Ut(Ye(s),Ye(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+s+")")}function XA(s,e){const i=Sl(s,0),a=Sl(e,0);for(let o=0;o<i.length&&o<a.length;o++){const c=Xs(i[o],a[o]);if(c!==0)return c}return i.length===a.length?0:i.length<a.length?-1:1}function dm(s,e){if(as(s)!==as(e))return!1;for(let i=s.pieceNum_,a=e.pieceNum_;i<=s.pieces_.length;i++,a++)if(s.pieces_[i]!==e.pieces_[a])return!1;return!0}function yn(s,e){let i=s.pieceNum_,a=e.pieceNum_;if(as(s)>as(e))return!1;for(;i<s.pieces_.length;){if(s.pieces_[i]!==e.pieces_[a])return!1;++i,++a}return!0}class WA{constructor(e,i){this.errorPrefix_=i,this.parts_=Sl(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let a=0;a<this.parts_.length;a++)this.byteLength_+=Kc(this.parts_[a]);a1(this)}}function $A(s,e){s.parts_.length>0&&(s.byteLength_+=1),s.parts_.push(e),s.byteLength_+=Kc(e),a1(s)}function ZA(s){const e=s.parts_.pop();s.byteLength_-=Kc(e),s.parts_.length>0&&(s.byteLength_-=1)}function a1(s){if(s.byteLength_>W0)throw new Error(s.errorPrefix_+"has a key path longer than "+W0+" bytes ("+s.byteLength_+").");if(s.parts_.length>X0)throw new Error(s.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+X0+") or object contains a cycle "+Ds(s))}function Ds(s){return s.parts_.length===0?"":"in property '"+s.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hm extends i1{static getInstance(){return new hm}constructor(){super(["visible"]);let e,i;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(i="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(i="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(i="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(i="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,i&&document.addEventListener(i,()=>{const a=!document[e];a!==this.visible_&&(this.visible_=a,this.trigger("visible",a))},!1)}getInitialEvent(e){return B(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sl=1e3,JA=300*1e3,$0=30*1e3,eR=1.3,tR=3e4,nR="server_kill",Z0=3;class bn extends n1{constructor(e,i,a,o,c,h,f,m){if(super(),this.repoInfo_=e,this.applicationId_=i,this.onDataUpdate_=a,this.onConnectStatus_=o,this.onServerInfoUpdate_=c,this.authTokenProvider_=h,this.appCheckTokenProvider_=f,this.authOverride_=m,this.id=bn.nextPersistentConnectionId_++,this.log_=jl("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=sl,this.maxReconnectDelay_=JA,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,m)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");hm.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&kc.getInstance().on("online",this.onOnline_,this)}sendRequest(e,i,a){const o=++this.requestNumber_,c={r:o,a:e,b:i};this.log_(mt(c)),B(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(c),a&&(this.requestCBHash_[o]=a)}get(e){this.initConnection_();const i=new sn,o={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:h=>{const f=h.d;h.s==="ok"?i.resolve(f):i.reject(f)}};this.outstandingGets_.push(o),this.outstandingGetCount_++;const c=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(c),i.promise}listen(e,i,a,o){this.initConnection_();const c=e._queryIdentifier,h=e._path.toString();this.log_("Listen called for "+h+" "+c),this.listens.has(h)||this.listens.set(h,new Map),B(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),B(!this.listens.get(h).has(c),"listen() called twice for same path/queryId.");const f={onComplete:o,hashFn:i,query:e,tag:a};this.listens.get(h).set(c,f),this.connected_&&this.sendListen_(f)}sendGet_(e){const i=this.outstandingGets_[e];this.sendRequest("g",i.request,a=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),i.onComplete&&i.onComplete(a)})}sendListen_(e){const i=e.query,a=i._path.toString(),o=i._queryIdentifier;this.log_("Listen on "+a+" for "+o);const c={p:a},h="q";e.tag&&(c.q=i._queryObject,c.t=e.tag),c.h=e.hashFn(),this.sendRequest(h,c,f=>{const m=f.d,_=f.s;bn.warnOnListenWarnings_(m,i),(this.listens.get(a)&&this.listens.get(a).get(o))===e&&(this.log_("listen response",f),_!=="ok"&&this.removeListen_(a,o),e.onComplete&&e.onComplete(_,m))})}static warnOnListenWarnings_(e,i){if(e&&typeof e=="object"&&Dn(e,"w")){const a=Ls(e,"w");if(Array.isArray(a)&&~a.indexOf("no_index")){const o='".indexOn": "'+i._queryParams.getIndex().toString()+'"',c=i._path.toString();Ot(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${o} at ${c} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||kw(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=$0)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,i=Dw(e)?"auth":"gauth",a={cred:e};this.authOverride_===null?a.noauth=!0:typeof this.authOverride_=="object"&&(a.authvar=this.authOverride_),this.sendRequest(i,a,o=>{const c=o.s,h=o.d||"error";this.authToken_===e&&(c==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(c,h))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const i=e.s,a=e.d||"error";i==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(i,a)})}unlisten(e,i){const a=e._path.toString(),o=e._queryIdentifier;this.log_("Unlisten called for "+a+" "+o),B(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(a,o)&&this.connected_&&this.sendUnlisten_(a,o,e._queryObject,i)}sendUnlisten_(e,i,a,o){this.log_("Unlisten on "+e+" for "+i);const c={p:e},h="n";o&&(c.q=a,c.t=o),this.sendRequest(h,c)}onDisconnectPut(e,i,a){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,i,a):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:i,onComplete:a})}onDisconnectMerge(e,i,a){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,i,a):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:i,onComplete:a})}onDisconnectCancel(e,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:i})}sendOnDisconnect_(e,i,a,o){const c={p:i,d:a};this.log_("onDisconnect "+e,c),this.sendRequest(e,c,h=>{o&&setTimeout(()=>{o(h.s,h.d)},Math.floor(0))})}put(e,i,a,o){this.putInternal("p",e,i,a,o)}merge(e,i,a,o){this.putInternal("m",e,i,a,o)}putInternal(e,i,a,o,c){this.initConnection_();const h={p:i,d:a};c!==void 0&&(h.h=c),this.outstandingPuts_.push({action:e,request:h,onComplete:o}),this.outstandingPutCount_++;const f=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(f):this.log_("Buffering put: "+i)}sendPut_(e){const i=this.outstandingPuts_[e].action,a=this.outstandingPuts_[e].request,o=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(i,a,c=>{this.log_(i+" response",c),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),o&&o(c.s,c.d)})}reportStats(e){if(this.connected_){const i={c:e};this.log_("reportStats",i),this.sendRequest("s",i,a=>{if(a.s!=="ok"){const c=a.d;this.log_("reportStats","Error sending stats: "+c)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+mt(e));const i=e.r,a=this.requestCBHash_[i];a&&(delete this.requestCBHash_[i],a(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,i){this.log_("handleServerMessage",e,i),e==="d"?this.onDataUpdate_(i.p,i.d,!1,i.t):e==="m"?this.onDataUpdate_(i.p,i.d,!0,i.t):e==="c"?this.onListenRevoked_(i.p,i.q):e==="ac"?this.onAuthRevoked_(i.s,i.d):e==="apc"?this.onAppCheckRevoked_(i.s,i.d):e==="sd"?this.onSecurityDebugPacket_(i):xf("Unrecognized action received from server: "+mt(e)+`
Are you using the latest client?`)}onReady_(e,i){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=i,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){B(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>tR&&(this.reconnectDelay_=sl),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let i=Math.max(0,this.reconnectDelay_-e);i=Math.random()*i,this.log_("Trying to reconnect in "+i+"ms"),this.scheduleConnect_(i),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*eR)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),i=this.onReady_.bind(this),a=this.onRealtimeDisconnect_.bind(this),o=this.id+":"+bn.nextConnectionId_++,c=this.lastSessionId;let h=!1,f=null;const m=function(){f?f.close():(h=!0,a())},_=function(b){B(f,"sendRequest call when we're not connected not allowed."),f.sendRequest(b)};this.realtime_={close:m,sendRequest:_};const v=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[b,E]=await Promise.all([this.authTokenProvider_.getToken(v),this.appCheckTokenProvider_.getToken(v)]);h?vt("getToken() completed but was canceled"):(vt("getToken() completed. Creating connection."),this.authToken_=b&&b.accessToken,this.appCheckToken_=E&&E.token,f=new QA(o,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,i,a,M=>{Ot(M+" ("+this.repoInfo_.toString()+")"),this.interrupt(nR)},c))}catch(b){this.log_("Failed to get token: "+b),h||(this.repoInfo_.nodeAdmin&&Ot(b),m())}}}interrupt(e){vt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){vt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],xc(this.interruptReasons_)&&(this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const i=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:i})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const i=this.outstandingPuts_[e];i&&"h"in i.request&&i.queued&&(i.onComplete&&i.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,i){let a;i?a=i.map(c=>rm(c)).join("$"):a="default";const o=this.removeListen_(e,a);o&&o.onComplete&&o.onComplete("permission_denied")}removeListen_(e,i){const a=new Me(e).toString();let o;if(this.listens.has(a)){const c=this.listens.get(a);o=c.get(i),c.delete(i),c.size===0&&this.listens.delete(a)}else o=void 0;return o}onAuthRevoked_(e,i){vt("Auth token revoked: "+e+"/"+i),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Z0&&(this.reconnectDelay_=$0,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,i){vt("App check token revoked: "+e+"/"+i),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Z0&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const i of e.values())this.sendListen_(i);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let i="js";e["sdk."+i+"."+kb.replace(/\./g,"-")]=1,Qf()?e["framework.cordova"]=1:Fv()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=kc.getInstance().currentlyOnline();return xc(this.interruptReasons_)&&e}}bn.nextPersistentConnectionId_=0;bn.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pe{constructor(e,i){this.name=e,this.node=i}static Wrap(e,i){return new pe(e,i)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,i){const a=new pe(ss,e),o=new pe(ss,i);return this.compare(a,o)!==0}minPost(){return pe.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let hc;class r1 extends eu{static get __EMPTY_NODE(){return hc}static set __EMPTY_NODE(e){hc=e}compare(e,i){return Xs(e.name,i.name)}isDefinedOn(e){throw tr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,i){return!1}minPost(){return pe.MIN}maxPost(){return new pe(_i,hc)}makePost(e,i){return B(typeof e=="string","KeyIndex indexValue must always be a string."),new pe(e,hc)}toString(){return".key"}}const Pn=new r1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fc{constructor(e,i,a,o,c=null){this.isReverse_=o,this.resultGenerator_=c,this.nodeStack_=[];let h=1;for(;!e.isEmpty();)if(e=e,h=i?a(e.key,i):1,o&&(h*=-1),h<0)this.isReverse_?e=e.left:e=e.right;else if(h===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),i;if(this.resultGenerator_?i=this.resultGenerator_(e.key,e.value):i={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return i}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class yt{constructor(e,i,a,o,c){this.key=e,this.value=i,this.color=a??yt.RED,this.left=o??Ft.EMPTY_NODE,this.right=c??Ft.EMPTY_NODE}copy(e,i,a,o,c){return new yt(e??this.key,i??this.value,a??this.color,o??this.left,c??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,i,a){let o=this;const c=a(e,o.key);return c<0?o=o.copy(null,null,null,o.left.insert(e,i,a),null):c===0?o=o.copy(null,i,null,null,null):o=o.copy(null,null,null,null,o.right.insert(e,i,a)),o.fixUp_()}removeMin_(){if(this.left.isEmpty())return Ft.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,i){let a,o;if(a=this,i(e,a.key)<0)!a.left.isEmpty()&&!a.left.isRed_()&&!a.left.left.isRed_()&&(a=a.moveRedLeft_()),a=a.copy(null,null,null,a.left.remove(e,i),null);else{if(a.left.isRed_()&&(a=a.rotateRight_()),!a.right.isEmpty()&&!a.right.isRed_()&&!a.right.left.isRed_()&&(a=a.moveRedRight_()),i(e,a.key)===0){if(a.right.isEmpty())return Ft.EMPTY_NODE;o=a.right.min_(),a=a.copy(o.key,o.value,null,null,a.right.removeMin_())}a=a.copy(null,null,null,null,a.right.remove(e,i))}return a.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,yt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,yt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),i=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,i)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}yt.RED=!0;yt.BLACK=!1;class iR{copy(e,i,a,o,c){return this}insert(e,i,a){return new yt(e,i,null)}remove(e,i){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class Ft{constructor(e,i=Ft.EMPTY_NODE){this.comparator_=e,this.root_=i}insert(e,i){return new Ft(this.comparator_,this.root_.insert(e,i,this.comparator_).copy(null,null,yt.BLACK,null,null))}remove(e){return new Ft(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,yt.BLACK,null,null))}get(e){let i,a=this.root_;for(;!a.isEmpty();){if(i=this.comparator_(e,a.key),i===0)return a.value;i<0?a=a.left:i>0&&(a=a.right)}return null}getPredecessorKey(e){let i,a=this.root_,o=null;for(;!a.isEmpty();)if(i=this.comparator_(e,a.key),i===0){if(a.left.isEmpty())return o?o.key:null;for(a=a.left;!a.right.isEmpty();)a=a.right;return a.key}else i<0?a=a.left:i>0&&(o=a,a=a.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new fc(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,i){return new fc(this.root_,e,this.comparator_,!1,i)}getReverseIteratorFrom(e,i){return new fc(this.root_,e,this.comparator_,!0,i)}getReverseIterator(e){return new fc(this.root_,null,this.comparator_,!0,e)}}Ft.EMPTY_NODE=new iR;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sR(s,e){return Xs(s.name,e.name)}function fm(s,e){return Xs(s,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Tf;function aR(s){Tf=s}const l1=function(s){return typeof s=="number"?"number:"+Hb(s):"string:"+s},o1=function(s){if(s.isLeafNode()){const e=s.val();B(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Dn(e,".sv"),"Priority must be a string or number.")}else B(s===Tf||s.isEmpty(),"priority of unexpected type.");B(s===Tf||s.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let J0;class _t{static set __childrenNodeConstructor(e){J0=e}static get __childrenNodeConstructor(){return J0}constructor(e,i=_t.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=i,this.lazyHash_=null,B(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),o1(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new _t(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:_t.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return me(e)?this:fe(e)===".priority"?this.priorityNode_:_t.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,i){return null}updateImmediateChild(e,i){return e===".priority"?this.updatePriority(i):i.isEmpty()&&e!==".priority"?this:_t.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,i).updatePriority(this.priorityNode_)}updateChild(e,i){const a=fe(e);return a===null?i:i.isEmpty()&&a!==".priority"?this:(B(a!==".priority"||as(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(a,_t.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ye(e),i)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,i){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+l1(this.priorityNode_.val())+":");const i=typeof this.value_;e+=i+":",i==="number"?e+=Hb(this.value_):e+=this.value_,this.lazyHash_=jb(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===_t.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof _t.__childrenNodeConstructor?-1:(B(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const i=typeof e.value_,a=typeof this.value_,o=_t.VALUE_TYPE_ORDER.indexOf(i),c=_t.VALUE_TYPE_ORDER.indexOf(a);return B(o>=0,"Unknown leaf type: "+i),B(c>=0,"Unknown leaf type: "+a),o===c?a==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:c-o}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const i=e;return this.value_===i.value_&&this.priorityNode_.equals(i.priorityNode_)}else return!1}}_t.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let c1,u1;function rR(s){c1=s}function lR(s){u1=s}class oR extends eu{compare(e,i){const a=e.node.getPriority(),o=i.node.getPriority(),c=a.compareTo(o);return c===0?Xs(e.name,i.name):c}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,i){return!e.getPriority().equals(i.getPriority())}minPost(){return pe.MIN}maxPost(){return new pe(_i,new _t("[PRIORITY-POST]",u1))}makePost(e,i){const a=c1(e);return new pe(i,new _t("[PRIORITY-POST]",a))}toString(){return".priority"}}const Ke=new oR;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cR=Math.log(2);class uR{constructor(e){const i=c=>parseInt(Math.log(c)/cR,10),a=c=>parseInt(Array(c+1).join("1"),2);this.count=i(e+1),this.current_=this.count-1;const o=a(this.count);this.bits_=e+1&o}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Mc=function(s,e,i,a){s.sort(e);const o=function(m,_){const v=_-m;let b,E;if(v===0)return null;if(v===1)return b=s[m],E=i?i(b):b,new yt(E,b.node,yt.BLACK,null,null);{const M=parseInt(v/2,10)+m,j=o(m,M),G=o(M+1,_);return b=s[M],E=i?i(b):b,new yt(E,b.node,yt.BLACK,j,G)}},c=function(m){let _=null,v=null,b=s.length;const E=function(j,G){const Y=b-j,ae=b;b-=j;const le=o(Y+1,ae),re=s[Y],ue=i?i(re):re;M(new yt(ue,re.node,G,null,le))},M=function(j){_?(_.left=j,_=j):(v=j,_=j)};for(let j=0;j<m.count;++j){const G=m.nextBitIsOne(),Y=Math.pow(2,m.count-(j+1));G?E(Y,yt.BLACK):(E(Y,yt.BLACK),E(Y,yt.RED))}return v},h=new uR(s.length),f=c(h);return new Ft(a||e,f)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Jh;const Ha={};class fi{static get Default(){return B(Ha&&Ke,"ChildrenNode.ts has not been loaded"),Jh=Jh||new fi({".priority":Ha},{".priority":Ke}),Jh}constructor(e,i){this.indexes_=e,this.indexSet_=i}get(e){const i=Ls(this.indexes_,e);if(!i)throw new Error("No index defined for "+e);return i instanceof Ft?i:null}hasIndex(e){return Dn(this.indexSet_,e.toString())}addIndex(e,i){B(e!==Pn,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const a=[];let o=!1;const c=i.getIterator(pe.Wrap);let h=c.getNext();for(;h;)o=o||e.isDefinedOn(h.node),a.push(h),h=c.getNext();let f;o?f=Mc(a,e.getCompare()):f=Ha;const m=e.toString(),_={...this.indexSet_};_[m]=e;const v={...this.indexes_};return v[m]=f,new fi(v,_)}addToIndexes(e,i){const a=wc(this.indexes_,(o,c)=>{const h=Ls(this.indexSet_,c);if(B(h,"Missing index implementation for "+c),o===Ha)if(h.isDefinedOn(e.node)){const f=[],m=i.getIterator(pe.Wrap);let _=m.getNext();for(;_;)_.name!==e.name&&f.push(_),_=m.getNext();return f.push(e),Mc(f,h.getCompare())}else return Ha;else{const f=i.get(e.name);let m=o;return f&&(m=m.remove(new pe(e.name,f))),m.insert(e,e.node)}});return new fi(a,this.indexSet_)}removeFromIndexes(e,i){const a=wc(this.indexes_,o=>{if(o===Ha)return o;{const c=i.get(e.name);return c?o.remove(new pe(e.name,c)):o}});return new fi(a,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let al;class ie{static get EMPTY_NODE(){return al||(al=new ie(new Ft(fm),null,fi.Default))}constructor(e,i,a){this.children_=e,this.priorityNode_=i,this.indexMap_=a,this.lazyHash_=null,this.priorityNode_&&o1(this.priorityNode_),this.children_.isEmpty()&&B(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||al}updatePriority(e){return this.children_.isEmpty()?this:new ie(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const i=this.children_.get(e);return i===null?al:i}}getChild(e){const i=fe(e);return i===null?this:this.getImmediateChild(i).getChild(Ye(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,i){if(B(i,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(i);{const a=new pe(e,i);let o,c;i.isEmpty()?(o=this.children_.remove(e),c=this.indexMap_.removeFromIndexes(a,this.children_)):(o=this.children_.insert(e,i),c=this.indexMap_.addToIndexes(a,this.children_));const h=o.isEmpty()?al:this.priorityNode_;return new ie(o,h,c)}}updateChild(e,i){const a=fe(e);if(a===null)return i;{B(fe(e)!==".priority"||as(e)===1,".priority must be the last token in a path");const o=this.getImmediateChild(a).updateChild(Ye(e),i);return this.updateImmediateChild(a,o)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const i={};let a=0,o=0,c=!0;if(this.forEachChild(Ke,(h,f)=>{i[h]=f.val(e),a++,c&&ie.INTEGER_REGEXP_.test(h)?o=Math.max(o,Number(h)):c=!1}),!e&&c&&o<2*a){const h=[];for(const f in i)h[f]=i[f];return h}else return e&&!this.getPriority().isEmpty()&&(i[".priority"]=this.getPriority().val()),i}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+l1(this.getPriority().val())+":"),this.forEachChild(Ke,(i,a)=>{const o=a.hash();o!==""&&(e+=":"+i+":"+o)}),this.lazyHash_=e===""?"":jb(e)}return this.lazyHash_}getPredecessorChildName(e,i,a){const o=this.resolveIndex_(a);if(o){const c=o.getPredecessorKey(new pe(e,i));return c?c.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const i=this.resolveIndex_(e);if(i){const a=i.minKey();return a&&a.name}else return this.children_.minKey()}getFirstChild(e){const i=this.getFirstChildName(e);return i?new pe(i,this.children_.get(i)):null}getLastChildName(e){const i=this.resolveIndex_(e);if(i){const a=i.maxKey();return a&&a.name}else return this.children_.maxKey()}getLastChild(e){const i=this.getLastChildName(e);return i?new pe(i,this.children_.get(i)):null}forEachChild(e,i){const a=this.resolveIndex_(e);return a?a.inorderTraversal(o=>i(o.name,o.node)):this.children_.inorderTraversal(i)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,i){const a=this.resolveIndex_(i);if(a)return a.getIteratorFrom(e,o=>o);{const o=this.children_.getIteratorFrom(e.name,pe.Wrap);let c=o.peek();for(;c!=null&&i.compare(c,e)<0;)o.getNext(),c=o.peek();return o}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,i){const a=this.resolveIndex_(i);if(a)return a.getReverseIteratorFrom(e,o=>o);{const o=this.children_.getReverseIteratorFrom(e.name,pe.Wrap);let c=o.peek();for(;c!=null&&i.compare(c,e)>0;)o.getNext(),c=o.peek();return o}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Ll?-1:0}withIndex(e){if(e===Pn||this.indexMap_.hasIndex(e))return this;{const i=this.indexMap_.addIndex(e,this.children_);return new ie(this.children_,this.priorityNode_,i)}}isIndexed(e){return e===Pn||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const i=e;if(this.getPriority().equals(i.getPriority()))if(this.children_.count()===i.children_.count()){const a=this.getIterator(Ke),o=i.getIterator(Ke);let c=a.getNext(),h=o.getNext();for(;c&&h;){if(c.name!==h.name||!c.node.equals(h.node))return!1;c=a.getNext(),h=o.getNext()}return c===null&&h===null}else return!1;else return!1}}resolveIndex_(e){return e===Pn?null:this.indexMap_.get(e.toString())}}ie.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class dR extends ie{constructor(){super(new Ft(fm),ie.EMPTY_NODE,fi.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ie.EMPTY_NODE}isEmpty(){return!1}}const Ll=new dR;Object.defineProperties(pe,{MIN:{value:new pe(ss,ie.EMPTY_NODE)},MAX:{value:new pe(_i,Ll)}});r1.__EMPTY_NODE=ie.EMPTY_NODE;_t.__childrenNodeConstructor=ie;aR(Ll);lR(Ll);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hR=!0;function st(s,e=null){if(s===null)return ie.EMPTY_NODE;if(typeof s=="object"&&".priority"in s&&(e=s[".priority"]),B(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof s=="object"&&".value"in s&&s[".value"]!==null&&(s=s[".value"]),typeof s!="object"||".sv"in s){const i=s;return new _t(i,st(e))}if(!(s instanceof Array)&&hR){const i=[];let a=!1;if(bt(s,(h,f)=>{if(h.substring(0,1)!=="."){const m=st(f);m.isEmpty()||(a=a||!m.getPriority().isEmpty(),i.push(new pe(h,m)))}}),i.length===0)return ie.EMPTY_NODE;const c=Mc(i,sR,h=>h.name,fm);if(a){const h=Mc(i,Ke.getCompare());return new ie(c,st(e),new fi({".priority":h},{".priority":Ke}))}else return new ie(c,st(e),fi.Default)}else{let i=ie.EMPTY_NODE;return bt(s,(a,o)=>{if(Dn(s,a)&&a.substring(0,1)!=="."){const c=st(o);(c.isLeafNode()||!c.isEmpty())&&(i=i.updateImmediateChild(a,c))}}),i.updatePriority(st(e))}}rR(st);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mm extends eu{constructor(e){super(),this.indexPath_=e,B(!me(e)&&fe(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,i){const a=this.extractChild(e.node),o=this.extractChild(i.node),c=a.compareTo(o);return c===0?Xs(e.name,i.name):c}makePost(e,i){const a=st(e),o=ie.EMPTY_NODE.updateChild(this.indexPath_,a);return new pe(i,o)}maxPost(){const e=ie.EMPTY_NODE.updateChild(this.indexPath_,Ll);return new pe(_i,e)}toString(){return Sl(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fR extends eu{compare(e,i){const a=e.node.compareTo(i.node);return a===0?Xs(e.name,i.name):a}isDefinedOn(e){return!0}indexedValueChanged(e,i){return!e.equals(i)}minPost(){return pe.MIN}maxPost(){return pe.MAX}makePost(e,i){const a=st(e);return new pe(i,a)}toString(){return".value"}}const pm=new fR;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function d1(s){return{type:"value",snapshotNode:s}}function Wa(s,e){return{type:"child_added",snapshotNode:e,childName:s}}function xl(s,e){return{type:"child_removed",snapshotNode:e,childName:s}}function wl(s,e,i){return{type:"child_changed",snapshotNode:e,childName:s,oldSnap:i}}function mR(s,e){return{type:"child_moved",snapshotNode:e,childName:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gm{constructor(e){this.index_=e}updateChild(e,i,a,o,c,h){B(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const f=e.getImmediateChild(i);return f.getChild(o).equals(a.getChild(o))&&f.isEmpty()===a.isEmpty()||(h!=null&&(a.isEmpty()?e.hasChild(i)?h.trackChildChange(xl(i,f)):B(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):f.isEmpty()?h.trackChildChange(Wa(i,a)):h.trackChildChange(wl(i,a,f))),e.isLeafNode()&&a.isEmpty())?e:e.updateImmediateChild(i,a).withIndex(this.index_)}updateFullNode(e,i,a){return a!=null&&(e.isLeafNode()||e.forEachChild(Ke,(o,c)=>{i.hasChild(o)||a.trackChildChange(xl(o,c))}),i.isLeafNode()||i.forEachChild(Ke,(o,c)=>{if(e.hasChild(o)){const h=e.getImmediateChild(o);h.equals(c)||a.trackChildChange(wl(o,c,h))}else a.trackChildChange(Wa(o,c))})),i.withIndex(this.index_)}updatePriority(e,i){return e.isEmpty()?ie.EMPTY_NODE:e.updatePriority(i)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(e){this.indexedFilter_=new gm(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Tl.getStartPost_(e),this.endPost_=Tl.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const i=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,a=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return i&&a}updateChild(e,i,a,o,c,h){return this.matches(new pe(i,a))||(a=ie.EMPTY_NODE),this.indexedFilter_.updateChild(e,i,a,o,c,h)}updateFullNode(e,i,a){i.isLeafNode()&&(i=ie.EMPTY_NODE);let o=i.withIndex(this.index_);o=o.updatePriority(ie.EMPTY_NODE);const c=this;return i.forEachChild(Ke,(h,f)=>{c.matches(new pe(h,f))||(o=o.updateImmediateChild(h,ie.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,o,a)}updatePriority(e,i){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const i=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),i)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const i=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),i)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pR{constructor(e){this.withinDirectionalStart=i=>this.reverse_?this.withinEndPost(i):this.withinStartPost(i),this.withinDirectionalEnd=i=>this.reverse_?this.withinStartPost(i):this.withinEndPost(i),this.withinStartPost=i=>{const a=this.index_.compare(this.rangedFilter_.getStartPost(),i);return this.startIsInclusive_?a<=0:a<0},this.withinEndPost=i=>{const a=this.index_.compare(i,this.rangedFilter_.getEndPost());return this.endIsInclusive_?a<=0:a<0},this.rangedFilter_=new Tl(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,i,a,o,c,h){return this.rangedFilter_.matches(new pe(i,a))||(a=ie.EMPTY_NODE),e.getImmediateChild(i).equals(a)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,i,a,o,c,h):this.fullLimitUpdateChild_(e,i,a,c,h)}updateFullNode(e,i,a){let o;if(i.isLeafNode()||i.isEmpty())o=ie.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<i.numChildren()&&i.isIndexed(this.index_)){o=ie.EMPTY_NODE.withIndex(this.index_);let c;this.reverse_?c=i.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):c=i.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let h=0;for(;c.hasNext()&&h<this.limit_;){const f=c.getNext();if(this.withinDirectionalStart(f))if(this.withinDirectionalEnd(f))o=o.updateImmediateChild(f.name,f.node),h++;else break;else continue}}else{o=i.withIndex(this.index_),o=o.updatePriority(ie.EMPTY_NODE);let c;this.reverse_?c=o.getReverseIterator(this.index_):c=o.getIterator(this.index_);let h=0;for(;c.hasNext();){const f=c.getNext();h<this.limit_&&this.withinDirectionalStart(f)&&this.withinDirectionalEnd(f)?h++:o=o.updateImmediateChild(f.name,ie.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,o,a)}updatePriority(e,i){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,i,a,o,c){let h;if(this.reverse_){const b=this.index_.getCompare();h=(E,M)=>b(M,E)}else h=this.index_.getCompare();const f=e;B(f.numChildren()===this.limit_,"");const m=new pe(i,a),_=this.reverse_?f.getFirstChild(this.index_):f.getLastChild(this.index_),v=this.rangedFilter_.matches(m);if(f.hasChild(i)){const b=f.getImmediateChild(i);let E=o.getChildAfterChild(this.index_,_,this.reverse_);for(;E!=null&&(E.name===i||f.hasChild(E.name));)E=o.getChildAfterChild(this.index_,E,this.reverse_);const M=E==null?1:h(E,m);if(v&&!a.isEmpty()&&M>=0)return c!=null&&c.trackChildChange(wl(i,a,b)),f.updateImmediateChild(i,a);{c!=null&&c.trackChildChange(xl(i,b));const G=f.updateImmediateChild(i,ie.EMPTY_NODE);return E!=null&&this.rangedFilter_.matches(E)?(c!=null&&c.trackChildChange(Wa(E.name,E.node)),G.updateImmediateChild(E.name,E.node)):G}}else return a.isEmpty()?e:v&&h(_,m)>=0?(c!=null&&(c.trackChildChange(xl(_.name,_.node)),c.trackChildChange(Wa(i,a))),f.updateImmediateChild(i,a).updateImmediateChild(_.name,ie.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tu{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ke}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return B(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return B(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:ss}hasEnd(){return this.endSet_}getIndexEndValue(){return B(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return B(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:_i}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return B(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ke}copy(){const e=new tu;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function gR(s){return s.loadsAllData()?new gm(s.getIndex()):s.hasLimit()?new pR(s):new Tl(s)}function _R(s,e){const i=s.copy();return i.limitSet_=!0,i.limit_=e,i.viewFrom_="l",i}function yR(s,e){const i=s.copy();return i.limitSet_=!0,i.limit_=e,i.viewFrom_="r",i}function Cf(s,e,i){const a=s.copy();return a.startSet_=!0,e===void 0&&(e=null),a.indexStartValue_=e,i!=null?(a.startNameSet_=!0,a.indexStartName_=i):(a.startNameSet_=!1,a.indexStartName_=""),a}function vR(s,e,i){let a;return s.index_===Pn||i?a=Cf(s,e,i):a=Cf(s,e,_i),a.startAfterSet_=!0,a}function Nf(s,e,i){const a=s.copy();return a.endSet_=!0,e===void 0&&(e=null),a.indexEndValue_=e,i!==void 0?(a.endNameSet_=!0,a.indexEndName_=i):(a.endNameSet_=!1,a.indexEndName_=""),a}function bR(s,e,i){let a;return s.index_===Pn||i?a=Nf(s,e,i):a=Nf(s,e,ss),a.endBeforeSet_=!0,a}function nu(s,e){const i=s.copy();return i.index_=e,i}function ev(s){const e={};if(s.isDefault())return e;let i;if(s.index_===Ke?i="$priority":s.index_===pm?i="$value":s.index_===Pn?i="$key":(B(s.index_ instanceof mm,"Unrecognized index type!"),i=s.index_.toString()),e.orderBy=mt(i),s.startSet_){const a=s.startAfterSet_?"startAfter":"startAt";e[a]=mt(s.indexStartValue_),s.startNameSet_&&(e[a]+=","+mt(s.indexStartName_))}if(s.endSet_){const a=s.endBeforeSet_?"endBefore":"endAt";e[a]=mt(s.indexEndValue_),s.endNameSet_&&(e[a]+=","+mt(s.indexEndName_))}return s.limitSet_&&(s.isViewFromLeft()?e.limitToFirst=s.limit_:e.limitToLast=s.limit_),e}function tv(s){const e={};if(s.startSet_&&(e.sp=s.indexStartValue_,s.startNameSet_&&(e.sn=s.indexStartName_),e.sin=!s.startAfterSet_),s.endSet_&&(e.ep=s.indexEndValue_,s.endNameSet_&&(e.en=s.indexEndName_),e.ein=!s.endBeforeSet_),s.limitSet_){e.l=s.limit_;let i=s.viewFrom_;i===""&&(s.isViewFromLeft()?i="l":i="r"),e.vf=i}return s.index_!==Ke&&(e.i=s.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uc extends n1{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,i){return i!==void 0?"tag$"+i:(B(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,i,a,o){super(),this.repoInfo_=e,this.onDataUpdate_=i,this.authTokenProvider_=a,this.appCheckTokenProvider_=o,this.log_=jl("p:rest:"),this.listens_={}}listen(e,i,a,o){const c=e._path.toString();this.log_("Listen called for "+c+" "+e._queryIdentifier);const h=Uc.getListenId_(e,a),f={};this.listens_[h]=f;const m=ev(e._queryParams);this.restRequest_(c+".json",m,(_,v)=>{let b=v;if(_===404&&(b=null,_=null),_===null&&this.onDataUpdate_(c,b,!1,a),Ls(this.listens_,h)===f){let E;_?_===401?E="permission_denied":E="rest_error:"+_:E="ok",o(E,null)}})}unlisten(e,i){const a=Uc.getListenId_(e,i);delete this.listens_[a]}get(e){const i=ev(e._queryParams),a=e._path.toString(),o=new sn;return this.restRequest_(a+".json",i,(c,h)=>{let f=h;c===404&&(f=null,c=null),c===null?(this.onDataUpdate_(a,f,!1,null),o.resolve(f)):o.reject(new Error(f))}),o.promise}refreshAuthToken(e){}restRequest_(e,i={},a){return i.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([o,c])=>{o&&o.accessToken&&(i.auth=o.accessToken),c&&c.token&&(i.ac=c.token);const h=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+nr(i);this.log_("Sending REST request for "+h);const f=new XMLHttpRequest;f.onreadystatechange=()=>{if(a&&f.readyState===4){this.log_("REST Response for "+h+" received. status:",f.status,"response:",f.responseText);let m=null;if(f.status>=200&&f.status<300){try{m=vl(f.responseText)}catch{Ot("Failed to parse JSON response for "+h+": "+f.responseText)}a(null,m)}else f.status!==401&&f.status!==404&&Ot("Got unsuccessful REST response for "+h+" Status: "+f.status),a(f.status);a=null}},f.open("GET",h,!0),f.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ER{constructor(){this.rootNode_=ie.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,i){this.rootNode_=this.rootNode_.updateChild(e,i)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jc(){return{value:null,children:new Map}}function ar(s,e,i){if(me(e))s.value=i,s.children.clear();else if(s.value!==null)s.value=s.value.updateChild(e,i);else{const a=fe(e);s.children.has(a)||s.children.set(a,jc());const o=s.children.get(a);e=Ye(e),ar(o,e,i)}}function Af(s,e){if(me(e))return s.value=null,s.children.clear(),!0;if(s.value!==null){if(s.value.isLeafNode())return!1;{const i=s.value;return s.value=null,i.forEachChild(Ke,(a,o)=>{ar(s,new Me(a),o)}),Af(s,e)}}else if(s.children.size>0){const i=fe(e);return e=Ye(e),s.children.has(i)&&Af(s.children.get(i),e)&&s.children.delete(i),s.children.size===0}else return!0}function Rf(s,e,i){s.value!==null?i(e,s.value):SR(s,(a,o)=>{const c=new Me(e.toString()+"/"+a);Rf(o,c,i)})}function SR(s,e){s.children.forEach((i,a)=>{e(a,i)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xR{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),i={...e};return this.last_&&bt(this.last_,(a,o)=>{i[a]=i[a]-o}),this.last_=e,i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nv=10*1e3,wR=30*1e3,TR=300*1e3;class CR{constructor(e,i){this.server_=i,this.statsToReport_={},this.statsListener_=new xR(e);const a=nv+(wR-nv)*Math.random();fl(this.reportStats_.bind(this),Math.floor(a))}reportStats_(){const e=this.statsListener_.get(),i={};let a=!1;bt(e,(o,c)=>{c>0&&Dn(this.statsToReport_,o)&&(i[o]=c,a=!0)}),a&&this.server_.reportStats(i),fl(this.reportStats_.bind(this),Math.floor(Math.random()*2*TR))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var An;(function(s){s[s.OVERWRITE=0]="OVERWRITE",s[s.MERGE=1]="MERGE",s[s.ACK_USER_WRITE=2]="ACK_USER_WRITE",s[s.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(An||(An={}));function _m(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function ym(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function vm(s){return{fromUser:!1,fromServer:!0,queryId:s,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lc{constructor(e,i,a){this.path=e,this.affectedTree=i,this.revert=a,this.type=An.ACK_USER_WRITE,this.source=_m()}operationForChild(e){if(me(this.path)){if(this.affectedTree.value!=null)return B(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const i=this.affectedTree.subtree(new Me(e));return new Lc(Oe(),i,this.revert)}}else return B(fe(this.path)===e,"operationForChild called for unrelated child."),new Lc(Ye(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cl{constructor(e,i){this.source=e,this.path=i,this.type=An.LISTEN_COMPLETE}operationForChild(e){return me(this.path)?new Cl(this.source,Oe()):new Cl(this.source,Ye(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs{constructor(e,i,a){this.source=e,this.path=i,this.snap=a,this.type=An.OVERWRITE}operationForChild(e){return me(this.path)?new Vs(this.source,Oe(),this.snap.getImmediateChild(e)):new Vs(this.source,Ye(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $a{constructor(e,i,a){this.source=e,this.path=i,this.children=a,this.type=An.MERGE}operationForChild(e){if(me(this.path)){const i=this.children.subtree(new Me(e));return i.isEmpty()?null:i.value?new Vs(this.source,Oe(),i.value):new $a(this.source,Oe(),i)}else return B(fe(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new $a(this.source,Ye(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rs{constructor(e,i,a){this.node_=e,this.fullyInitialized_=i,this.filtered_=a}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(me(e))return this.isFullyInitialized()&&!this.filtered_;const i=fe(e);return this.isCompleteForChild(i)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NR{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function AR(s,e,i,a){const o=[],c=[];return e.forEach(h=>{h.type==="child_changed"&&s.index_.indexedValueChanged(h.oldSnap,h.snapshotNode)&&c.push(mR(h.childName,h.snapshotNode))}),rl(s,o,"child_removed",e,a,i),rl(s,o,"child_added",e,a,i),rl(s,o,"child_moved",c,a,i),rl(s,o,"child_changed",e,a,i),rl(s,o,"value",e,a,i),o}function rl(s,e,i,a,o,c){const h=a.filter(f=>f.type===i);h.sort((f,m)=>OR(s,f,m)),h.forEach(f=>{const m=RR(s,f,c);o.forEach(_=>{_.respondsTo(f.type)&&e.push(_.createEvent(m,s.query_))})})}function RR(s,e,i){return e.type==="value"||e.type==="child_removed"||(e.prevName=i.getPredecessorChildName(e.childName,e.snapshotNode,s.index_)),e}function OR(s,e,i){if(e.childName==null||i.childName==null)throw tr("Should only compare child_ events.");const a=new pe(e.childName,e.snapshotNode),o=new pe(i.childName,i.snapshotNode);return s.index_.compare(a,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iu(s,e){return{eventCache:s,serverCache:e}}function ml(s,e,i,a){return iu(new rs(e,i,a),s.serverCache)}function h1(s,e,i,a){return iu(s.eventCache,new rs(e,i,a))}function zc(s){return s.eventCache.isFullyInitialized()?s.eventCache.getNode():null}function Gs(s){return s.serverCache.isFullyInitialized()?s.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ef;const IR=()=>(ef||(ef=new Ft(fA)),ef);class Qe{static fromObject(e){let i=new Qe(null);return bt(e,(a,o)=>{i=i.set(new Me(a),o)}),i}constructor(e,i=IR()){this.value=e,this.children=i}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,i){if(this.value!=null&&i(this.value))return{path:Oe(),value:this.value};if(me(e))return null;{const a=fe(e),o=this.children.get(a);if(o!==null){const c=o.findRootMostMatchingPathAndValue(Ye(e),i);return c!=null?{path:tt(new Me(a),c.path),value:c.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(me(e))return this;{const i=fe(e),a=this.children.get(i);return a!==null?a.subtree(Ye(e)):new Qe(null)}}set(e,i){if(me(e))return new Qe(i,this.children);{const a=fe(e),c=(this.children.get(a)||new Qe(null)).set(Ye(e),i),h=this.children.insert(a,c);return new Qe(this.value,h)}}remove(e){if(me(e))return this.children.isEmpty()?new Qe(null):new Qe(null,this.children);{const i=fe(e),a=this.children.get(i);if(a){const o=a.remove(Ye(e));let c;return o.isEmpty()?c=this.children.remove(i):c=this.children.insert(i,o),this.value===null&&c.isEmpty()?new Qe(null):new Qe(this.value,c)}else return this}}get(e){if(me(e))return this.value;{const i=fe(e),a=this.children.get(i);return a?a.get(Ye(e)):null}}setTree(e,i){if(me(e))return i;{const a=fe(e),c=(this.children.get(a)||new Qe(null)).setTree(Ye(e),i);let h;return c.isEmpty()?h=this.children.remove(a):h=this.children.insert(a,c),new Qe(this.value,h)}}fold(e){return this.fold_(Oe(),e)}fold_(e,i){const a={};return this.children.inorderTraversal((o,c)=>{a[o]=c.fold_(tt(e,o),i)}),i(e,this.value,a)}findOnPath(e,i){return this.findOnPath_(e,Oe(),i)}findOnPath_(e,i,a){const o=this.value?a(i,this.value):!1;if(o)return o;if(me(e))return null;{const c=fe(e),h=this.children.get(c);return h?h.findOnPath_(Ye(e),tt(i,c),a):null}}foreachOnPath(e,i){return this.foreachOnPath_(e,Oe(),i)}foreachOnPath_(e,i,a){if(me(e))return this;{this.value&&a(i,this.value);const o=fe(e),c=this.children.get(o);return c?c.foreachOnPath_(Ye(e),tt(i,o),a):new Qe(null)}}foreach(e){this.foreach_(Oe(),e)}foreach_(e,i){this.children.inorderTraversal((a,o)=>{o.foreach_(tt(e,a),i)}),this.value&&i(e,this.value)}foreachChild(e){this.children.inorderTraversal((i,a)=>{a.value&&e(i,a.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(e){this.writeTree_=e}static empty(){return new On(new Qe(null))}}function pl(s,e,i){if(me(e))return new On(new Qe(i));{const a=s.writeTree_.findRootMostValueAndPath(e);if(a!=null){const o=a.path;let c=a.value;const h=Ut(o,e);return c=c.updateChild(h,i),new On(s.writeTree_.set(o,c))}else{const o=new Qe(i),c=s.writeTree_.setTree(e,o);return new On(c)}}}function Of(s,e,i){let a=s;return bt(i,(o,c)=>{a=pl(a,tt(e,o),c)}),a}function iv(s,e){if(me(e))return On.empty();{const i=s.writeTree_.setTree(e,new Qe(null));return new On(i)}}function If(s,e){return Ws(s,e)!=null}function Ws(s,e){const i=s.writeTree_.findRootMostValueAndPath(e);return i!=null?s.writeTree_.get(i.path).getChild(Ut(i.path,e)):null}function sv(s){const e=[],i=s.writeTree_.value;return i!=null?i.isLeafNode()||i.forEachChild(Ke,(a,o)=>{e.push(new pe(a,o))}):s.writeTree_.children.inorderTraversal((a,o)=>{o.value!=null&&e.push(new pe(a,o.value))}),e}function ns(s,e){if(me(e))return s;{const i=Ws(s,e);return i!=null?new On(new Qe(i)):new On(s.writeTree_.subtree(e))}}function Df(s){return s.writeTree_.isEmpty()}function Za(s,e){return f1(Oe(),s.writeTree_,e)}function f1(s,e,i){if(e.value!=null)return i.updateChild(s,e.value);{let a=null;return e.children.inorderTraversal((o,c)=>{o===".priority"?(B(c.value!==null,"Priority writes must always be leaf nodes"),a=c.value):i=f1(tt(s,o),c,i)}),!i.getChild(s).isEmpty()&&a!==null&&(i=i.updateChild(tt(s,".priority"),a)),i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function su(s,e){return _1(e,s)}function DR(s,e,i,a,o){B(a>s.lastWriteId,"Stacking an older write on top of newer ones"),o===void 0&&(o=!0),s.allWrites.push({path:e,snap:i,writeId:a,visible:o}),o&&(s.visibleWrites=pl(s.visibleWrites,e,i)),s.lastWriteId=a}function kR(s,e,i,a){B(a>s.lastWriteId,"Stacking an older merge on top of newer ones"),s.allWrites.push({path:e,children:i,writeId:a,visible:!0}),s.visibleWrites=Of(s.visibleWrites,e,i),s.lastWriteId=a}function MR(s,e){for(let i=0;i<s.allWrites.length;i++){const a=s.allWrites[i];if(a.writeId===e)return a}return null}function UR(s,e){const i=s.allWrites.findIndex(f=>f.writeId===e);B(i>=0,"removeWrite called with nonexistent writeId.");const a=s.allWrites[i];s.allWrites.splice(i,1);let o=a.visible,c=!1,h=s.allWrites.length-1;for(;o&&h>=0;){const f=s.allWrites[h];f.visible&&(h>=i&&jR(f,a.path)?o=!1:yn(a.path,f.path)&&(c=!0)),h--}if(o){if(c)return LR(s),!0;if(a.snap)s.visibleWrites=iv(s.visibleWrites,a.path);else{const f=a.children;bt(f,m=>{s.visibleWrites=iv(s.visibleWrites,tt(a.path,m))})}return!0}else return!1}function jR(s,e){if(s.snap)return yn(s.path,e);for(const i in s.children)if(s.children.hasOwnProperty(i)&&yn(tt(s.path,i),e))return!0;return!1}function LR(s){s.visibleWrites=m1(s.allWrites,zR,Oe()),s.allWrites.length>0?s.lastWriteId=s.allWrites[s.allWrites.length-1].writeId:s.lastWriteId=-1}function zR(s){return s.visible}function m1(s,e,i){let a=On.empty();for(let o=0;o<s.length;++o){const c=s[o];if(e(c)){const h=c.path;let f;if(c.snap)yn(i,h)?(f=Ut(i,h),a=pl(a,f,c.snap)):yn(h,i)&&(f=Ut(h,i),a=pl(a,Oe(),c.snap.getChild(f)));else if(c.children){if(yn(i,h))f=Ut(i,h),a=Of(a,f,c.children);else if(yn(h,i))if(f=Ut(h,i),me(f))a=Of(a,Oe(),c.children);else{const m=Ls(c.children,fe(f));if(m){const _=m.getChild(Ye(f));a=pl(a,Oe(),_)}}}else throw tr("WriteRecord should have .snap or .children")}}return a}function p1(s,e,i,a,o){if(!a&&!o){const c=Ws(s.visibleWrites,e);if(c!=null)return c;{const h=ns(s.visibleWrites,e);if(Df(h))return i;if(i==null&&!If(h,Oe()))return null;{const f=i||ie.EMPTY_NODE;return Za(h,f)}}}else{const c=ns(s.visibleWrites,e);if(!o&&Df(c))return i;if(!o&&i==null&&!If(c,Oe()))return null;{const h=function(_){return(_.visible||o)&&(!a||!~a.indexOf(_.writeId))&&(yn(_.path,e)||yn(e,_.path))},f=m1(s.allWrites,h,e),m=i||ie.EMPTY_NODE;return Za(f,m)}}}function HR(s,e,i){let a=ie.EMPTY_NODE;const o=Ws(s.visibleWrites,e);if(o)return o.isLeafNode()||o.forEachChild(Ke,(c,h)=>{a=a.updateImmediateChild(c,h)}),a;if(i){const c=ns(s.visibleWrites,e);return i.forEachChild(Ke,(h,f)=>{const m=Za(ns(c,new Me(h)),f);a=a.updateImmediateChild(h,m)}),sv(c).forEach(h=>{a=a.updateImmediateChild(h.name,h.node)}),a}else{const c=ns(s.visibleWrites,e);return sv(c).forEach(h=>{a=a.updateImmediateChild(h.name,h.node)}),a}}function BR(s,e,i,a,o){B(a||o,"Either existingEventSnap or existingServerSnap must exist");const c=tt(e,i);if(If(s.visibleWrites,c))return null;{const h=ns(s.visibleWrites,c);return Df(h)?o.getChild(i):Za(h,o.getChild(i))}}function PR(s,e,i,a){const o=tt(e,i),c=Ws(s.visibleWrites,o);if(c!=null)return c;if(a.isCompleteForChild(i)){const h=ns(s.visibleWrites,o);return Za(h,a.getNode().getImmediateChild(i))}else return null}function qR(s,e){return Ws(s.visibleWrites,e)}function VR(s,e,i,a,o,c,h){let f;const m=ns(s.visibleWrites,e),_=Ws(m,Oe());if(_!=null)f=_;else if(i!=null)f=Za(m,i);else return[];if(f=f.withIndex(h),!f.isEmpty()&&!f.isLeafNode()){const v=[],b=h.getCompare(),E=c?f.getReverseIteratorFrom(a,h):f.getIteratorFrom(a,h);let M=E.getNext();for(;M&&v.length<o;)b(M,a)!==0&&v.push(M),M=E.getNext();return v}else return[]}function GR(){return{visibleWrites:On.empty(),allWrites:[],lastWriteId:-1}}function Hc(s,e,i,a){return p1(s.writeTree,s.treePath,e,i,a)}function bm(s,e){return HR(s.writeTree,s.treePath,e)}function av(s,e,i,a){return BR(s.writeTree,s.treePath,e,i,a)}function Bc(s,e){return qR(s.writeTree,tt(s.treePath,e))}function FR(s,e,i,a,o,c){return VR(s.writeTree,s.treePath,e,i,a,o,c)}function Em(s,e,i){return PR(s.writeTree,s.treePath,e,i)}function g1(s,e){return _1(tt(s.treePath,e),s.writeTree)}function _1(s,e){return{treePath:s,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YR{constructor(){this.changeMap=new Map}trackChildChange(e){const i=e.type,a=e.childName;B(i==="child_added"||i==="child_changed"||i==="child_removed","Only child changes supported for tracking"),B(a!==".priority","Only non-priority child changes can be tracked.");const o=this.changeMap.get(a);if(o){const c=o.type;if(i==="child_added"&&c==="child_removed")this.changeMap.set(a,wl(a,e.snapshotNode,o.snapshotNode));else if(i==="child_removed"&&c==="child_added")this.changeMap.delete(a);else if(i==="child_removed"&&c==="child_changed")this.changeMap.set(a,xl(a,o.oldSnap));else if(i==="child_changed"&&c==="child_added")this.changeMap.set(a,Wa(a,e.snapshotNode));else if(i==="child_changed"&&c==="child_changed")this.changeMap.set(a,wl(a,e.snapshotNode,o.oldSnap));else throw tr("Illegal combination of changes: "+e+" occurred after "+o)}else this.changeMap.set(a,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QR{getCompleteChild(e){return null}getChildAfterChild(e,i,a){return null}}const y1=new QR;class Sm{constructor(e,i,a=null){this.writes_=e,this.viewCache_=i,this.optCompleteServerCache_=a}getCompleteChild(e){const i=this.viewCache_.eventCache;if(i.isCompleteForChild(e))return i.getNode().getImmediateChild(e);{const a=this.optCompleteServerCache_!=null?new rs(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Em(this.writes_,e,a)}}getChildAfterChild(e,i,a){const o=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Gs(this.viewCache_),c=FR(this.writes_,o,i,1,a,e);return c.length===0?null:c[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KR(s){return{filter:s}}function XR(s,e){B(e.eventCache.getNode().isIndexed(s.filter.getIndex()),"Event snap not indexed"),B(e.serverCache.getNode().isIndexed(s.filter.getIndex()),"Server snap not indexed")}function WR(s,e,i,a,o){const c=new YR;let h,f;if(i.type===An.OVERWRITE){const _=i;_.source.fromUser?h=kf(s,e,_.path,_.snap,a,o,c):(B(_.source.fromServer,"Unknown source."),f=_.source.tagged||e.serverCache.isFiltered()&&!me(_.path),h=Pc(s,e,_.path,_.snap,a,o,f,c))}else if(i.type===An.MERGE){const _=i;_.source.fromUser?h=ZR(s,e,_.path,_.children,a,o,c):(B(_.source.fromServer,"Unknown source."),f=_.source.tagged||e.serverCache.isFiltered(),h=Mf(s,e,_.path,_.children,a,o,f,c))}else if(i.type===An.ACK_USER_WRITE){const _=i;_.revert?h=t2(s,e,_.path,a,o,c):h=JR(s,e,_.path,_.affectedTree,a,o,c)}else if(i.type===An.LISTEN_COMPLETE)h=e2(s,e,i.path,a,c);else throw tr("Unknown operation type: "+i.type);const m=c.getChanges();return $R(e,h,m),{viewCache:h,changes:m}}function $R(s,e,i){const a=e.eventCache;if(a.isFullyInitialized()){const o=a.getNode().isLeafNode()||a.getNode().isEmpty(),c=zc(s);(i.length>0||!s.eventCache.isFullyInitialized()||o&&!a.getNode().equals(c)||!a.getNode().getPriority().equals(c.getPriority()))&&i.push(d1(zc(e)))}}function v1(s,e,i,a,o,c){const h=e.eventCache;if(Bc(a,i)!=null)return e;{let f,m;if(me(i))if(B(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const _=Gs(e),v=_ instanceof ie?_:ie.EMPTY_NODE,b=bm(a,v);f=s.filter.updateFullNode(e.eventCache.getNode(),b,c)}else{const _=Hc(a,Gs(e));f=s.filter.updateFullNode(e.eventCache.getNode(),_,c)}else{const _=fe(i);if(_===".priority"){B(as(i)===1,"Can't have a priority with additional path components");const v=h.getNode();m=e.serverCache.getNode();const b=av(a,i,v,m);b!=null?f=s.filter.updatePriority(v,b):f=h.getNode()}else{const v=Ye(i);let b;if(h.isCompleteForChild(_)){m=e.serverCache.getNode();const E=av(a,i,h.getNode(),m);E!=null?b=h.getNode().getImmediateChild(_).updateChild(v,E):b=h.getNode().getImmediateChild(_)}else b=Em(a,_,e.serverCache);b!=null?f=s.filter.updateChild(h.getNode(),_,b,v,o,c):f=h.getNode()}}return ml(e,f,h.isFullyInitialized()||me(i),s.filter.filtersNodes())}}function Pc(s,e,i,a,o,c,h,f){const m=e.serverCache;let _;const v=h?s.filter:s.filter.getIndexedFilter();if(me(i))_=v.updateFullNode(m.getNode(),a,null);else if(v.filtersNodes()&&!m.isFiltered()){const M=m.getNode().updateChild(i,a);_=v.updateFullNode(m.getNode(),M,null)}else{const M=fe(i);if(!m.isCompleteForPath(i)&&as(i)>1)return e;const j=Ye(i),Y=m.getNode().getImmediateChild(M).updateChild(j,a);M===".priority"?_=v.updatePriority(m.getNode(),Y):_=v.updateChild(m.getNode(),M,Y,j,y1,null)}const b=h1(e,_,m.isFullyInitialized()||me(i),v.filtersNodes()),E=new Sm(o,b,c);return v1(s,b,i,o,E,f)}function kf(s,e,i,a,o,c,h){const f=e.eventCache;let m,_;const v=new Sm(o,e,c);if(me(i))_=s.filter.updateFullNode(e.eventCache.getNode(),a,h),m=ml(e,_,!0,s.filter.filtersNodes());else{const b=fe(i);if(b===".priority")_=s.filter.updatePriority(e.eventCache.getNode(),a),m=ml(e,_,f.isFullyInitialized(),f.isFiltered());else{const E=Ye(i),M=f.getNode().getImmediateChild(b);let j;if(me(E))j=a;else{const G=v.getCompleteChild(b);G!=null?um(E)===".priority"&&G.getChild(s1(E)).isEmpty()?j=G:j=G.updateChild(E,a):j=ie.EMPTY_NODE}if(M.equals(j))m=e;else{const G=s.filter.updateChild(f.getNode(),b,j,E,v,h);m=ml(e,G,f.isFullyInitialized(),s.filter.filtersNodes())}}}return m}function rv(s,e){return s.eventCache.isCompleteForChild(e)}function ZR(s,e,i,a,o,c,h){let f=e;return a.foreach((m,_)=>{const v=tt(i,m);rv(e,fe(v))&&(f=kf(s,f,v,_,o,c,h))}),a.foreach((m,_)=>{const v=tt(i,m);rv(e,fe(v))||(f=kf(s,f,v,_,o,c,h))}),f}function lv(s,e,i){return i.foreach((a,o)=>{e=e.updateChild(a,o)}),e}function Mf(s,e,i,a,o,c,h,f){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let m=e,_;me(i)?_=a:_=new Qe(null).setTree(i,a);const v=e.serverCache.getNode();return _.children.inorderTraversal((b,E)=>{if(v.hasChild(b)){const M=e.serverCache.getNode().getImmediateChild(b),j=lv(s,M,E);m=Pc(s,m,new Me(b),j,o,c,h,f)}}),_.children.inorderTraversal((b,E)=>{const M=!e.serverCache.isCompleteForChild(b)&&E.value===null;if(!v.hasChild(b)&&!M){const j=e.serverCache.getNode().getImmediateChild(b),G=lv(s,j,E);m=Pc(s,m,new Me(b),G,o,c,h,f)}}),m}function JR(s,e,i,a,o,c,h){if(Bc(o,i)!=null)return e;const f=e.serverCache.isFiltered(),m=e.serverCache;if(a.value!=null){if(me(i)&&m.isFullyInitialized()||m.isCompleteForPath(i))return Pc(s,e,i,m.getNode().getChild(i),o,c,f,h);if(me(i)){let _=new Qe(null);return m.getNode().forEachChild(Pn,(v,b)=>{_=_.set(new Me(v),b)}),Mf(s,e,i,_,o,c,f,h)}else return e}else{let _=new Qe(null);return a.foreach((v,b)=>{const E=tt(i,v);m.isCompleteForPath(E)&&(_=_.set(v,m.getNode().getChild(E)))}),Mf(s,e,i,_,o,c,f,h)}}function e2(s,e,i,a,o){const c=e.serverCache,h=h1(e,c.getNode(),c.isFullyInitialized()||me(i),c.isFiltered());return v1(s,h,i,a,y1,o)}function t2(s,e,i,a,o,c){let h;if(Bc(a,i)!=null)return e;{const f=new Sm(a,e,o),m=e.eventCache.getNode();let _;if(me(i)||fe(i)===".priority"){let v;if(e.serverCache.isFullyInitialized())v=Hc(a,Gs(e));else{const b=e.serverCache.getNode();B(b instanceof ie,"serverChildren would be complete if leaf node"),v=bm(a,b)}v=v,_=s.filter.updateFullNode(m,v,c)}else{const v=fe(i);let b=Em(a,v,e.serverCache);b==null&&e.serverCache.isCompleteForChild(v)&&(b=m.getImmediateChild(v)),b!=null?_=s.filter.updateChild(m,v,b,Ye(i),f,c):e.eventCache.getNode().hasChild(v)?_=s.filter.updateChild(m,v,ie.EMPTY_NODE,Ye(i),f,c):_=m,_.isEmpty()&&e.serverCache.isFullyInitialized()&&(h=Hc(a,Gs(e)),h.isLeafNode()&&(_=s.filter.updateFullNode(_,h,c)))}return h=e.serverCache.isFullyInitialized()||Bc(a,Oe())!=null,ml(e,_,h,s.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n2{constructor(e,i){this.query_=e,this.eventRegistrations_=[];const a=this.query_._queryParams,o=new gm(a.getIndex()),c=gR(a);this.processor_=KR(c);const h=i.serverCache,f=i.eventCache,m=o.updateFullNode(ie.EMPTY_NODE,h.getNode(),null),_=c.updateFullNode(ie.EMPTY_NODE,f.getNode(),null),v=new rs(m,h.isFullyInitialized(),o.filtersNodes()),b=new rs(_,f.isFullyInitialized(),c.filtersNodes());this.viewCache_=iu(b,v),this.eventGenerator_=new NR(this.query_)}get query(){return this.query_}}function i2(s){return s.viewCache_.serverCache.getNode()}function s2(s){return zc(s.viewCache_)}function a2(s,e){const i=Gs(s.viewCache_);return i&&(s.query._queryParams.loadsAllData()||!me(e)&&!i.getImmediateChild(fe(e)).isEmpty())?i.getChild(e):null}function ov(s){return s.eventRegistrations_.length===0}function r2(s,e){s.eventRegistrations_.push(e)}function cv(s,e,i){const a=[];if(i){B(e==null,"A cancel should cancel all event registrations.");const o=s.query._path;s.eventRegistrations_.forEach(c=>{const h=c.createCancelEvent(i,o);h&&a.push(h)})}if(e){let o=[];for(let c=0;c<s.eventRegistrations_.length;++c){const h=s.eventRegistrations_[c];if(!h.matches(e))o.push(h);else if(e.hasAnyCallback()){o=o.concat(s.eventRegistrations_.slice(c+1));break}}s.eventRegistrations_=o}else s.eventRegistrations_=[];return a}function uv(s,e,i,a){e.type===An.MERGE&&e.source.queryId!==null&&(B(Gs(s.viewCache_),"We should always have a full cache before handling merges"),B(zc(s.viewCache_),"Missing event cache, even though we have a server cache"));const o=s.viewCache_,c=WR(s.processor_,o,e,i,a);return XR(s.processor_,c.viewCache),B(c.viewCache.serverCache.isFullyInitialized()||!o.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),s.viewCache_=c.viewCache,b1(s,c.changes,c.viewCache.eventCache.getNode(),null)}function l2(s,e){const i=s.viewCache_.eventCache,a=[];return i.getNode().isLeafNode()||i.getNode().forEachChild(Ke,(c,h)=>{a.push(Wa(c,h))}),i.isFullyInitialized()&&a.push(d1(i.getNode())),b1(s,a,i.getNode(),e)}function b1(s,e,i,a){const o=a?[a]:s.eventRegistrations_;return AR(s.eventGenerator_,e,i,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let qc;class E1{constructor(){this.views=new Map}}function o2(s){B(!qc,"__referenceConstructor has already been defined"),qc=s}function c2(){return B(qc,"Reference.ts has not been loaded"),qc}function u2(s){return s.views.size===0}function xm(s,e,i,a){const o=e.source.queryId;if(o!==null){const c=s.views.get(o);return B(c!=null,"SyncTree gave us an op for an invalid query."),uv(c,e,i,a)}else{let c=[];for(const h of s.views.values())c=c.concat(uv(h,e,i,a));return c}}function S1(s,e,i,a,o){const c=e._queryIdentifier,h=s.views.get(c);if(!h){let f=Hc(i,o?a:null),m=!1;f?m=!0:a instanceof ie?(f=bm(i,a),m=!1):(f=ie.EMPTY_NODE,m=!1);const _=iu(new rs(f,m,!1),new rs(a,o,!1));return new n2(e,_)}return h}function d2(s,e,i,a,o,c){const h=S1(s,e,a,o,c);return s.views.has(e._queryIdentifier)||s.views.set(e._queryIdentifier,h),r2(h,i),l2(h,i)}function h2(s,e,i,a){const o=e._queryIdentifier,c=[];let h=[];const f=ls(s);if(o==="default")for(const[m,_]of s.views.entries())h=h.concat(cv(_,i,a)),ov(_)&&(s.views.delete(m),_.query._queryParams.loadsAllData()||c.push(_.query));else{const m=s.views.get(o);m&&(h=h.concat(cv(m,i,a)),ov(m)&&(s.views.delete(o),m.query._queryParams.loadsAllData()||c.push(m.query)))}return f&&!ls(s)&&c.push(new(c2())(e._repo,e._path)),{removed:c,events:h}}function x1(s){const e=[];for(const i of s.views.values())i.query._queryParams.loadsAllData()||e.push(i);return e}function is(s,e){let i=null;for(const a of s.views.values())i=i||a2(a,e);return i}function w1(s,e){if(e._queryParams.loadsAllData())return au(s);{const a=e._queryIdentifier;return s.views.get(a)}}function T1(s,e){return w1(s,e)!=null}function ls(s){return au(s)!=null}function au(s){for(const e of s.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vc;function f2(s){B(!Vc,"__referenceConstructor has already been defined"),Vc=s}function m2(){return B(Vc,"Reference.ts has not been loaded"),Vc}let p2=1;class dv{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Qe(null),this.pendingWriteTree_=GR(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function wm(s,e,i,a,o){return DR(s.pendingWriteTree_,e,i,a,o),o?rr(s,new Vs(_m(),e,i)):[]}function g2(s,e,i,a){kR(s.pendingWriteTree_,e,i,a);const o=Qe.fromObject(i);return rr(s,new $a(_m(),e,o))}function Zi(s,e,i=!1){const a=MR(s.pendingWriteTree_,e);if(UR(s.pendingWriteTree_,e)){let c=new Qe(null);return a.snap!=null?c=c.set(Oe(),!0):bt(a.children,h=>{c=c.set(new Me(h),!0)}),rr(s,new Lc(a.path,c,i))}else return[]}function zl(s,e,i){return rr(s,new Vs(ym(),e,i))}function _2(s,e,i){const a=Qe.fromObject(i);return rr(s,new $a(ym(),e,a))}function y2(s,e){return rr(s,new Cl(ym(),e))}function v2(s,e,i){const a=Tm(s,i);if(a){const o=Cm(a),c=o.path,h=o.queryId,f=Ut(c,e),m=new Cl(vm(h),f);return Nm(s,c,m)}else return[]}function Gc(s,e,i,a,o=!1){const c=e._path,h=s.syncPointTree_.get(c);let f=[];if(h&&(e._queryIdentifier==="default"||T1(h,e))){const m=h2(h,e,i,a);u2(h)&&(s.syncPointTree_=s.syncPointTree_.remove(c));const _=m.removed;if(f=m.events,!o){const v=_.findIndex(E=>E._queryParams.loadsAllData())!==-1,b=s.syncPointTree_.findOnPath(c,(E,M)=>ls(M));if(v&&!b){const E=s.syncPointTree_.subtree(c);if(!E.isEmpty()){const M=S2(E);for(let j=0;j<M.length;++j){const G=M[j],Y=G.query,ae=R1(s,G);s.listenProvider_.startListening(gl(Y),Nl(s,Y),ae.hashFn,ae.onComplete)}}}!b&&_.length>0&&!a&&(v?s.listenProvider_.stopListening(gl(e),null):_.forEach(E=>{const M=s.queryToTagMap.get(lu(E));s.listenProvider_.stopListening(gl(E),M)}))}x2(s,_)}return f}function C1(s,e,i,a){const o=Tm(s,a);if(o!=null){const c=Cm(o),h=c.path,f=c.queryId,m=Ut(h,e),_=new Vs(vm(f),m,i);return Nm(s,h,_)}else return[]}function b2(s,e,i,a){const o=Tm(s,a);if(o){const c=Cm(o),h=c.path,f=c.queryId,m=Ut(h,e),_=Qe.fromObject(i),v=new $a(vm(f),m,_);return Nm(s,h,v)}else return[]}function Uf(s,e,i,a=!1){const o=e._path;let c=null,h=!1;s.syncPointTree_.foreachOnPath(o,(E,M)=>{const j=Ut(E,o);c=c||is(M,j),h=h||ls(M)});let f=s.syncPointTree_.get(o);f?(h=h||ls(f),c=c||is(f,Oe())):(f=new E1,s.syncPointTree_=s.syncPointTree_.set(o,f));let m;c!=null?m=!0:(m=!1,c=ie.EMPTY_NODE,s.syncPointTree_.subtree(o).foreachChild((M,j)=>{const G=is(j,Oe());G&&(c=c.updateImmediateChild(M,G))}));const _=T1(f,e);if(!_&&!e._queryParams.loadsAllData()){const E=lu(e);B(!s.queryToTagMap.has(E),"View does not exist, but we have a tag");const M=w2();s.queryToTagMap.set(E,M),s.tagToQueryMap.set(M,E)}const v=su(s.pendingWriteTree_,o);let b=d2(f,e,i,v,c,m);if(!_&&!h&&!a){const E=w1(f,e);b=b.concat(T2(s,e,E))}return b}function ru(s,e,i){const o=s.pendingWriteTree_,c=s.syncPointTree_.findOnPath(e,(h,f)=>{const m=Ut(h,e),_=is(f,m);if(_)return _});return p1(o,e,c,i,!0)}function E2(s,e){const i=e._path;let a=null;s.syncPointTree_.foreachOnPath(i,(_,v)=>{const b=Ut(_,i);a=a||is(v,b)});let o=s.syncPointTree_.get(i);o?a=a||is(o,Oe()):(o=new E1,s.syncPointTree_=s.syncPointTree_.set(i,o));const c=a!=null,h=c?new rs(a,!0,!1):null,f=su(s.pendingWriteTree_,e._path),m=S1(o,e,f,c?h.getNode():ie.EMPTY_NODE,c);return s2(m)}function rr(s,e){return N1(e,s.syncPointTree_,null,su(s.pendingWriteTree_,Oe()))}function N1(s,e,i,a){if(me(s.path))return A1(s,e,i,a);{const o=e.get(Oe());i==null&&o!=null&&(i=is(o,Oe()));let c=[];const h=fe(s.path),f=s.operationForChild(h),m=e.children.get(h);if(m&&f){const _=i?i.getImmediateChild(h):null,v=g1(a,h);c=c.concat(N1(f,m,_,v))}return o&&(c=c.concat(xm(o,s,a,i))),c}}function A1(s,e,i,a){const o=e.get(Oe());i==null&&o!=null&&(i=is(o,Oe()));let c=[];return e.children.inorderTraversal((h,f)=>{const m=i?i.getImmediateChild(h):null,_=g1(a,h),v=s.operationForChild(h);v&&(c=c.concat(A1(v,f,m,_)))}),o&&(c=c.concat(xm(o,s,a,i))),c}function R1(s,e){const i=e.query,a=Nl(s,i);return{hashFn:()=>(i2(e)||ie.EMPTY_NODE).hash(),onComplete:o=>{if(o==="ok")return a?v2(s,i._path,a):y2(s,i._path);{const c=gA(o,i);return Gc(s,i,null,c)}}}}function Nl(s,e){const i=lu(e);return s.queryToTagMap.get(i)}function lu(s){return s._path.toString()+"$"+s._queryIdentifier}function Tm(s,e){return s.tagToQueryMap.get(e)}function Cm(s){const e=s.indexOf("$");return B(e!==-1&&e<s.length-1,"Bad queryKey."),{queryId:s.substr(e+1),path:new Me(s.substr(0,e))}}function Nm(s,e,i){const a=s.syncPointTree_.get(e);B(a,"Missing sync point for query tag that we're tracking");const o=su(s.pendingWriteTree_,e);return xm(a,i,o,null)}function S2(s){return s.fold((e,i,a)=>{if(i&&ls(i))return[au(i)];{let o=[];return i&&(o=x1(i)),bt(a,(c,h)=>{o=o.concat(h)}),o}})}function gl(s){return s._queryParams.loadsAllData()&&!s._queryParams.isDefault()?new(m2())(s._repo,s._path):s}function x2(s,e){for(let i=0;i<e.length;++i){const a=e[i];if(!a._queryParams.loadsAllData()){const o=lu(a),c=s.queryToTagMap.get(o);s.queryToTagMap.delete(o),s.tagToQueryMap.delete(c)}}}function w2(){return p2++}function T2(s,e,i){const a=e._path,o=Nl(s,e),c=R1(s,i),h=s.listenProvider_.startListening(gl(e),o,c.hashFn,c.onComplete),f=s.syncPointTree_.subtree(a);if(o)B(!ls(f.value),"If we're adding a query, it shouldn't be shadowed");else{const m=f.fold((_,v,b)=>{if(!me(_)&&v&&ls(v))return[au(v).query];{let E=[];return v&&(E=E.concat(x1(v).map(M=>M.query))),bt(b,(M,j)=>{E=E.concat(j)}),E}});for(let _=0;_<m.length;++_){const v=m[_];s.listenProvider_.stopListening(gl(v),Nl(s,v))}}return h}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Am{constructor(e){this.node_=e}getImmediateChild(e){const i=this.node_.getImmediateChild(e);return new Am(i)}node(){return this.node_}}class Rm{constructor(e,i){this.syncTree_=e,this.path_=i}getImmediateChild(e){const i=tt(this.path_,e);return new Rm(this.syncTree_,i)}node(){return ru(this.syncTree_,this.path_)}}const C2=function(s){return s=s||{},s.timestamp=s.timestamp||new Date().getTime(),s},hv=function(s,e,i){if(!s||typeof s!="object")return s;if(B(".sv"in s,"Unexpected leaf node or priority contents"),typeof s[".sv"]=="string")return N2(s[".sv"],e,i);if(typeof s[".sv"]=="object")return A2(s[".sv"],e);B(!1,"Unexpected server value: "+JSON.stringify(s,null,2))},N2=function(s,e,i){switch(s){case"timestamp":return i.timestamp;default:B(!1,"Unexpected server value: "+s)}},A2=function(s,e,i){s.hasOwnProperty("increment")||B(!1,"Unexpected server value: "+JSON.stringify(s,null,2));const a=s.increment;typeof a!="number"&&B(!1,"Unexpected increment value: "+a);const o=e.node();if(B(o!==null&&typeof o<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!o.isLeafNode())return a;const h=o.getValue();return typeof h!="number"?a:h+a},O1=function(s,e,i,a){return Im(e,new Rm(i,s),a)},Om=function(s,e,i){return Im(s,new Am(e),i)};function Im(s,e,i){const a=s.getPriority().val(),o=hv(a,e.getImmediateChild(".priority"),i);let c;if(s.isLeafNode()){const h=s,f=hv(h.getValue(),e,i);return f!==h.getValue()||o!==h.getPriority().val()?new _t(f,st(o)):s}else{const h=s;return c=h,o!==h.getPriority().val()&&(c=c.updatePriority(new _t(o))),h.forEachChild(Ke,(f,m)=>{const _=Im(m,e.getImmediateChild(f),i);_!==m&&(c=c.updateImmediateChild(f,_))}),c}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dm{constructor(e="",i=null,a={children:{},childCount:0}){this.name=e,this.parent=i,this.node=a}}function ou(s,e){let i=e instanceof Me?e:new Me(e),a=s,o=fe(i);for(;o!==null;){const c=Ls(a.node.children,o)||{children:{},childCount:0};a=new Dm(o,a,c),i=Ye(i),o=fe(i)}return a}function $s(s){return s.node.value}function km(s,e){s.node.value=e,jf(s)}function I1(s){return s.node.childCount>0}function R2(s){return $s(s)===void 0&&!I1(s)}function cu(s,e){bt(s.node.children,(i,a)=>{e(new Dm(i,s,a))})}function D1(s,e,i,a){i&&e(s),cu(s,o=>{D1(o,e,!0)})}function O2(s,e,i){let a=s.parent;for(;a!==null;){if(e(a))return!0;a=a.parent}return!1}function Hl(s){return new Me(s.parent===null?s.name:Hl(s.parent)+"/"+s.name)}function jf(s){s.parent!==null&&I2(s.parent,s.name,s)}function I2(s,e,i){const a=R2(i),o=Dn(s.node.children,e);a&&o?(delete s.node.children[e],s.node.childCount--,jf(s)):!a&&!o&&(s.node.children[e]=i.node,s.node.childCount++,jf(s))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D2=/[\[\].#$\/\u0000-\u001F\u007F]/,k2=/[\[\].#$\u0000-\u001F\u007F]/,tf=10*1024*1024,uu=function(s){return typeof s=="string"&&s.length!==0&&!D2.test(s)},k1=function(s){return typeof s=="string"&&s.length!==0&&!k2.test(s)},M2=function(s){return s&&(s=s.replace(/^\/*\.info(\/|$)/,"/")),k1(s)},Al=function(s){return s===null||typeof s=="string"||typeof s=="number"&&!Jc(s)||s&&typeof s=="object"&&Dn(s,".sv")},Fn=function(s,e,i,a){a&&e===void 0||Bl(Hs(s,"value"),e,i)},Bl=function(s,e,i){const a=i instanceof Me?new WA(i,s):i;if(e===void 0)throw new Error(s+"contains undefined "+Ds(a));if(typeof e=="function")throw new Error(s+"contains a function "+Ds(a)+" with contents = "+e.toString());if(Jc(e))throw new Error(s+"contains "+e.toString()+" "+Ds(a));if(typeof e=="string"&&e.length>tf/3&&Kc(e)>tf)throw new Error(s+"contains a string greater than "+tf+" utf8 bytes "+Ds(a)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let o=!1,c=!1;if(bt(e,(h,f)=>{if(h===".value")o=!0;else if(h!==".priority"&&h!==".sv"&&(c=!0,!uu(h)))throw new Error(s+" contains an invalid key ("+h+") "+Ds(a)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);$A(a,h),Bl(s,f,a),ZA(a)}),o&&c)throw new Error(s+' contains ".value" child '+Ds(a)+" in addition to actual children.")}},U2=function(s,e){let i,a;for(i=0;i<e.length;i++){a=e[i];const c=Sl(a);for(let h=0;h<c.length;h++)if(!(c[h]===".priority"&&h===c.length-1)){if(!uu(c[h]))throw new Error(s+"contains an invalid key ("+c[h]+") in path "+a.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(XA);let o=null;for(i=0;i<e.length;i++){if(a=e[i],o!==null&&yn(o,a))throw new Error(s+"contains a path "+o.toString()+" that is ancestor of another path "+a.toString());o=a}},M1=function(s,e,i,a){const o=Hs(s,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(o+" must be an object containing the children to replace.");const c=[];bt(e,(h,f)=>{const m=new Me(h);if(Bl(o,f,tt(i,m)),um(m)===".priority"&&!Al(f))throw new Error(o+"contains an invalid value for '"+m.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");c.push(m)}),U2(o,c)},Mm=function(s,e,i){if(Jc(e))throw new Error(Hs(s,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Al(e))throw new Error(Hs(s,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Pl=function(s,e,i,a){if(i!==void 0&&!uu(i))throw new Error(Hs(s,e)+'was an invalid key = "'+i+`".  Firebase keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]").`)},du=function(s,e,i,a){if(!(a&&i===void 0)&&!k1(i))throw new Error(Hs(s,e)+'was an invalid path = "'+i+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},j2=function(s,e,i,a){i&&(i=i.replace(/^\/*\.info(\/|$)/,"/")),du(s,e,i,a)},Rn=function(s,e){if(fe(e)===".info")throw new Error(s+" failed = Can't modify data under /.info/")},U1=function(s,e){const i=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!uu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||i.length!==0&&!M2(i))throw new Error(Hs(s,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L2{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function hu(s,e){let i=null;for(let a=0;a<e.length;a++){const o=e[a],c=o.getPath();i!==null&&!dm(c,i.path)&&(s.eventLists_.push(i),i=null),i===null&&(i={events:[],path:c}),i.events.push(o)}i&&s.eventLists_.push(i)}function j1(s,e,i){hu(s,i),L1(s,a=>dm(a,e))}function rn(s,e,i){hu(s,i),L1(s,a=>yn(a,e)||yn(e,a))}function L1(s,e){s.recursionDepth_++;let i=!0;for(let a=0;a<s.eventLists_.length;a++){const o=s.eventLists_[a];if(o){const c=o.path;e(c)?(z2(s.eventLists_[a]),s.eventLists_[a]=null):i=!1}}i&&(s.eventLists_=[]),s.recursionDepth_--}function z2(s){for(let e=0;e<s.events.length;e++){const i=s.events[e];if(i!==null){s.events[e]=null;const a=i.getEventRunner();Us&&vt("event: "+i.toString()),sr(a)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z1="repo_interrupt",H2=25;class B2{constructor(e,i,a,o){this.repoInfo_=e,this.forceRestClient_=i,this.authTokenProvider_=a,this.appCheckProvider_=o,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new L2,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=jc(),this.transactionQueueTree_=new Dm,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function P2(s,e,i){if(s.stats_=om(s.repoInfo_),s.forceRestClient_||bA())s.server_=new Uc(s.repoInfo_,(a,o,c,h)=>{fv(s,a,o,c,h)},s.authTokenProvider_,s.appCheckProvider_),setTimeout(()=>mv(s,!0),0);else{if(typeof i<"u"&&i!==null){if(typeof i!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{mt(i)}catch(a){throw new Error("Invalid authOverride provided: "+a)}}s.persistentConnection_=new bn(s.repoInfo_,e,(a,o,c,h)=>{fv(s,a,o,c,h)},a=>{mv(s,a)},a=>{q2(s,a)},s.authTokenProvider_,s.appCheckProvider_,i),s.server_=s.persistentConnection_}s.authTokenProvider_.addTokenChangeListener(a=>{s.server_.refreshAuthToken(a)}),s.appCheckProvider_.addTokenChangeListener(a=>{s.server_.refreshAppCheckToken(a.token)}),s.statsReporter_=TA(s.repoInfo_,()=>new CR(s.stats_,s.server_)),s.infoData_=new ER,s.infoSyncTree_=new dv({startListening:(a,o,c,h)=>{let f=[];const m=s.infoData_.getNode(a._path);return m.isEmpty()||(f=zl(s.infoSyncTree_,a._path,m),setTimeout(()=>{h("ok")},0)),f},stopListening:()=>{}}),Um(s,"connected",!1),s.serverSyncTree_=new dv({startListening:(a,o,c,h)=>(s.server_.listen(a,c,o,(f,m)=>{const _=h(f,m);rn(s.eventQueue_,a._path,_)}),[]),stopListening:(a,o)=>{s.server_.unlisten(a,o)}})}function H1(s){const i=s.infoData_.getNode(new Me(".info/serverTimeOffset")).val()||0;return new Date().getTime()+i}function ql(s){return C2({timestamp:H1(s)})}function fv(s,e,i,a,o){s.dataUpdateCount++;const c=new Me(e);i=s.interceptServerDataCallback_?s.interceptServerDataCallback_(e,i):i;let h=[];if(o)if(a){const m=wc(i,_=>st(_));h=b2(s.serverSyncTree_,c,m,o)}else{const m=st(i);h=C1(s.serverSyncTree_,c,m,o)}else if(a){const m=wc(i,_=>st(_));h=_2(s.serverSyncTree_,c,m)}else{const m=st(i);h=zl(s.serverSyncTree_,c,m)}let f=c;h.length>0&&(f=Ja(s,c)),rn(s.eventQueue_,f,h)}function mv(s,e){Um(s,"connected",e),e===!1&&F2(s)}function q2(s,e){bt(e,(i,a)=>{Um(s,i,a)})}function Um(s,e,i){const a=new Me("/.info/"+e),o=st(i);s.infoData_.updateSnapshot(a,o);const c=zl(s.infoSyncTree_,a,o);rn(s.eventQueue_,a,c)}function fu(s){return s.nextWriteId_++}function V2(s,e,i){const a=E2(s.serverSyncTree_,e);return a!=null?Promise.resolve(a):s.server_.get(e).then(o=>{const c=st(o).withIndex(e._queryParams.getIndex());Uf(s.serverSyncTree_,e,i,!0);let h;if(e._queryParams.loadsAllData())h=zl(s.serverSyncTree_,e._path,c);else{const f=Nl(s.serverSyncTree_,e);h=C1(s.serverSyncTree_,e._path,c,f)}return rn(s.eventQueue_,e._path,h),Gc(s.serverSyncTree_,e,i,null,!0),c},o=>(lr(s,"get for query "+mt(e)+" failed: "+o),Promise.reject(new Error(o))))}function jm(s,e,i,a,o){lr(s,"set",{path:e.toString(),value:i,priority:a});const c=ql(s),h=st(i,a),f=ru(s.serverSyncTree_,e),m=Om(h,f,c),_=fu(s),v=wm(s.serverSyncTree_,e,m,_,!0);hu(s.eventQueue_,v),s.server_.put(e.toString(),h.val(!0),(E,M)=>{const j=E==="ok";j||Ot("set at "+e+" failed: "+E);const G=Zi(s.serverSyncTree_,_,!j);rn(s.eventQueue_,e,G),os(s,o,E,M)});const b=zm(s,e);Ja(s,b),rn(s.eventQueue_,b,[])}function G2(s,e,i,a){lr(s,"update",{path:e.toString(),value:i});let o=!0;const c=ql(s),h={};if(bt(i,(f,m)=>{o=!1,h[f]=O1(tt(e,f),st(m),s.serverSyncTree_,c)}),o)vt("update() called with empty data.  Don't do anything."),os(s,a,"ok",void 0);else{const f=fu(s),m=g2(s.serverSyncTree_,e,h,f);hu(s.eventQueue_,m),s.server_.merge(e.toString(),i,(_,v)=>{const b=_==="ok";b||Ot("update at "+e+" failed: "+_);const E=Zi(s.serverSyncTree_,f,!b),M=E.length>0?Ja(s,e):e;rn(s.eventQueue_,M,E),os(s,a,_,v)}),bt(i,_=>{const v=zm(s,tt(e,_));Ja(s,v)}),rn(s.eventQueue_,e,[])}}function F2(s){lr(s,"onDisconnectEvents");const e=ql(s),i=jc();Rf(s.onDisconnect_,Oe(),(o,c)=>{const h=O1(o,c,s.serverSyncTree_,e);ar(i,o,h)});let a=[];Rf(i,Oe(),(o,c)=>{a=a.concat(zl(s.serverSyncTree_,o,c));const h=zm(s,o);Ja(s,h)}),s.onDisconnect_=jc(),rn(s.eventQueue_,Oe(),a)}function Y2(s,e,i){s.server_.onDisconnectCancel(e.toString(),(a,o)=>{a==="ok"&&Af(s.onDisconnect_,e),os(s,i,a,o)})}function pv(s,e,i,a){const o=st(i);s.server_.onDisconnectPut(e.toString(),o.val(!0),(c,h)=>{c==="ok"&&ar(s.onDisconnect_,e,o),os(s,a,c,h)})}function Q2(s,e,i,a,o){const c=st(i,a);s.server_.onDisconnectPut(e.toString(),c.val(!0),(h,f)=>{h==="ok"&&ar(s.onDisconnect_,e,c),os(s,o,h,f)})}function K2(s,e,i,a){if(xc(i)){vt("onDisconnect().update() called with empty data.  Don't do anything."),os(s,a,"ok",void 0);return}s.server_.onDisconnectMerge(e.toString(),i,(o,c)=>{o==="ok"&&bt(i,(h,f)=>{const m=st(f);ar(s.onDisconnect_,tt(e,h),m)}),os(s,a,o,c)})}function X2(s,e,i){let a;fe(e._path)===".info"?a=Uf(s.infoSyncTree_,e,i):a=Uf(s.serverSyncTree_,e,i),j1(s.eventQueue_,e._path,a)}function Lf(s,e,i){let a;fe(e._path)===".info"?a=Gc(s.infoSyncTree_,e,i):a=Gc(s.serverSyncTree_,e,i),j1(s.eventQueue_,e._path,a)}function B1(s){s.persistentConnection_&&s.persistentConnection_.interrupt(z1)}function W2(s){s.persistentConnection_&&s.persistentConnection_.resume(z1)}function lr(s,...e){let i="";s.persistentConnection_&&(i=s.persistentConnection_.id+":"),vt(i,...e)}function os(s,e,i,a){e&&sr(()=>{if(i==="ok")e(null);else{const o=(i||"error").toUpperCase();let c=o;a&&(c+=": "+a);const h=new Error(c);h.code=o,e(h)}})}function $2(s,e,i,a,o,c){lr(s,"transaction on "+e);const h={path:e,update:i,onComplete:a,status:null,order:Ub(),applyLocally:c,retryCount:0,unwatcher:o,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},f=Lm(s,e,void 0);h.currentInputSnapshot=f;const m=h.update(f.val());if(m===void 0)h.unwatcher(),h.currentOutputSnapshotRaw=null,h.currentOutputSnapshotResolved=null,h.onComplete&&h.onComplete(null,!1,h.currentInputSnapshot);else{Bl("transaction failed: Data returned ",m,h.path),h.status=0;const _=ou(s.transactionQueueTree_,e),v=$s(_)||[];v.push(h),km(_,v);let b;typeof m=="object"&&m!==null&&Dn(m,".priority")?(b=Ls(m,".priority"),B(Al(b),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):b=(ru(s.serverSyncTree_,e)||ie.EMPTY_NODE).getPriority().val();const E=ql(s),M=st(m,b),j=Om(M,f,E);h.currentOutputSnapshotRaw=M,h.currentOutputSnapshotResolved=j,h.currentWriteId=fu(s);const G=wm(s.serverSyncTree_,e,j,h.currentWriteId,h.applyLocally);rn(s.eventQueue_,e,G),mu(s,s.transactionQueueTree_)}}function Lm(s,e,i){return ru(s.serverSyncTree_,e,i)||ie.EMPTY_NODE}function mu(s,e=s.transactionQueueTree_){if(e||pu(s,e),$s(e)){const i=q1(s,e);B(i.length>0,"Sending zero length transaction queue"),i.every(o=>o.status===0)&&Z2(s,Hl(e),i)}else I1(e)&&cu(e,i=>{mu(s,i)})}function Z2(s,e,i){const a=i.map(_=>_.currentWriteId),o=Lm(s,e,a);let c=o;const h=o.hash();for(let _=0;_<i.length;_++){const v=i[_];B(v.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),v.status=1,v.retryCount++;const b=Ut(e,v.path);c=c.updateChild(b,v.currentOutputSnapshotRaw)}const f=c.val(!0),m=e;s.server_.put(m.toString(),f,_=>{lr(s,"transaction put response",{path:m.toString(),status:_});let v=[];if(_==="ok"){const b=[];for(let E=0;E<i.length;E++)i[E].status=2,v=v.concat(Zi(s.serverSyncTree_,i[E].currentWriteId)),i[E].onComplete&&b.push(()=>i[E].onComplete(null,!0,i[E].currentOutputSnapshotResolved)),i[E].unwatcher();pu(s,ou(s.transactionQueueTree_,e)),mu(s,s.transactionQueueTree_),rn(s.eventQueue_,e,v);for(let E=0;E<b.length;E++)sr(b[E])}else{if(_==="datastale")for(let b=0;b<i.length;b++)i[b].status===3?i[b].status=4:i[b].status=0;else{Ot("transaction at "+m.toString()+" failed: "+_);for(let b=0;b<i.length;b++)i[b].status=4,i[b].abortReason=_}Ja(s,e)}},h)}function Ja(s,e){const i=P1(s,e),a=Hl(i),o=q1(s,i);return J2(s,o,a),a}function J2(s,e,i){if(e.length===0)return;const a=[];let o=[];const h=e.filter(f=>f.status===0).map(f=>f.currentWriteId);for(let f=0;f<e.length;f++){const m=e[f],_=Ut(i,m.path);let v=!1,b;if(B(_!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),m.status===4)v=!0,b=m.abortReason,o=o.concat(Zi(s.serverSyncTree_,m.currentWriteId,!0));else if(m.status===0)if(m.retryCount>=H2)v=!0,b="maxretry",o=o.concat(Zi(s.serverSyncTree_,m.currentWriteId,!0));else{const E=Lm(s,m.path,h);m.currentInputSnapshot=E;const M=e[f].update(E.val());if(M!==void 0){Bl("transaction failed: Data returned ",M,m.path);let j=st(M);typeof M=="object"&&M!=null&&Dn(M,".priority")||(j=j.updatePriority(E.getPriority()));const Y=m.currentWriteId,ae=ql(s),le=Om(j,E,ae);m.currentOutputSnapshotRaw=j,m.currentOutputSnapshotResolved=le,m.currentWriteId=fu(s),h.splice(h.indexOf(Y),1),o=o.concat(wm(s.serverSyncTree_,m.path,le,m.currentWriteId,m.applyLocally)),o=o.concat(Zi(s.serverSyncTree_,Y,!0))}else v=!0,b="nodata",o=o.concat(Zi(s.serverSyncTree_,m.currentWriteId,!0))}rn(s.eventQueue_,i,o),o=[],v&&(e[f].status=2,(function(E){setTimeout(E,Math.floor(0))})(e[f].unwatcher),e[f].onComplete&&(b==="nodata"?a.push(()=>e[f].onComplete(null,!1,e[f].currentInputSnapshot)):a.push(()=>e[f].onComplete(new Error(b),!1,null))))}pu(s,s.transactionQueueTree_);for(let f=0;f<a.length;f++)sr(a[f]);mu(s,s.transactionQueueTree_)}function P1(s,e){let i,a=s.transactionQueueTree_;for(i=fe(e);i!==null&&$s(a)===void 0;)a=ou(a,i),e=Ye(e),i=fe(e);return a}function q1(s,e){const i=[];return V1(s,e,i),i.sort((a,o)=>a.order-o.order),i}function V1(s,e,i){const a=$s(e);if(a)for(let o=0;o<a.length;o++)i.push(a[o]);cu(e,o=>{V1(s,o,i)})}function pu(s,e){const i=$s(e);if(i){let a=0;for(let o=0;o<i.length;o++)i[o].status!==2&&(i[a]=i[o],a++);i.length=a,km(e,i.length>0?i:void 0)}cu(e,a=>{pu(s,a)})}function zm(s,e){const i=Hl(P1(s,e)),a=ou(s.transactionQueueTree_,e);return O2(a,o=>{nf(s,o)}),nf(s,a),D1(a,o=>{nf(s,o)}),i}function nf(s,e){const i=$s(e);if(i){const a=[];let o=[],c=-1;for(let h=0;h<i.length;h++)i[h].status===3||(i[h].status===1?(B(c===h-1,"All SENT items should be at beginning of queue."),c=h,i[h].status=3,i[h].abortReason="set"):(B(i[h].status===0,"Unexpected transaction status in abort"),i[h].unwatcher(),o=o.concat(Zi(s.serverSyncTree_,i[h].currentWriteId,!0)),i[h].onComplete&&a.push(i[h].onComplete.bind(null,new Error("set"),!1,null))));c===-1?km(e,void 0):i.length=c+1,rn(s.eventQueue_,Hl(e),o);for(let h=0;h<a.length;h++)sr(a[h])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eO(s){let e="";const i=s.split("/");for(let a=0;a<i.length;a++)if(i[a].length>0){let o=i[a];try{o=decodeURIComponent(o.replace(/\+/g," "))}catch{}e+="/"+o}return e}function tO(s){const e={};s.charAt(0)==="?"&&(s=s.substring(1));for(const i of s.split("&")){if(i.length===0)continue;const a=i.split("=");a.length===2?e[decodeURIComponent(a[0])]=decodeURIComponent(a[1]):Ot(`Invalid query segment '${i}' in query '${s}'`)}return e}const zf=function(s,e){const i=nO(s),a=i.namespace;i.domain==="firebase.com"&&Gn(i.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!a||a==="undefined")&&i.domain!=="localhost"&&Gn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),i.secure||dA();const o=i.scheme==="ws"||i.scheme==="wss";return{repoInfo:new Xb(i.host,i.secure,a,o,e,"",a!==i.subdomain),path:new Me(i.pathString)}},nO=function(s){let e="",i="",a="",o="",c="",h=!0,f="https",m=443;if(typeof s=="string"){let _=s.indexOf("//");_>=0&&(f=s.substring(0,_-1),s=s.substring(_+2));let v=s.indexOf("/");v===-1&&(v=s.length);let b=s.indexOf("?");b===-1&&(b=s.length),e=s.substring(0,Math.min(v,b)),v<b&&(o=eO(s.substring(v,b)));const E=tO(s.substring(Math.min(s.length,b)));_=e.indexOf(":"),_>=0?(h=f==="https"||f==="wss",m=parseInt(e.substring(_+1),10)):_=e.length;const M=e.slice(0,_);if(M.toLowerCase()==="localhost")i="localhost";else if(M.split(".").length<=2)i=M;else{const j=e.indexOf(".");a=e.substring(0,j).toLowerCase(),i=e.substring(j+1),c=a}"ns"in E&&(c=E.ns)}return{host:e,port:m,domain:i,subdomain:a,secure:h,scheme:f,pathString:o,namespace:c}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gv="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",iO=(function(){let s=0;const e=[];return function(i){const a=i===s;s=i;let o;const c=new Array(8);for(o=7;o>=0;o--)c[o]=gv.charAt(i%64),i=Math.floor(i/64);B(i===0,"Cannot push at time == 0");let h=c.join("");if(a){for(o=11;o>=0&&e[o]===63;o--)e[o]=0;e[o]++}else for(o=0;o<12;o++)e[o]=Math.floor(Math.random()*64);for(o=0;o<12;o++)h+=gv.charAt(e[o]);return B(h.length===20,"nextPushId: Length should be 20."),h}})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G1{constructor(e,i,a,o){this.eventType=e,this.eventRegistration=i,this.snapshot=a,this.prevName=o}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+mt(this.snapshot.exportVal())}}class F1{constructor(e,i,a){this.eventRegistration=e,this.error=i,this.path=a}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hm{constructor(e,i){this.snapshotCallback=e,this.cancelCallback=i}onValue(e,i){this.snapshotCallback.call(null,e,i)}onCancel(e){return B(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y1{constructor(e,i){this._repo=e,this._path=i}cancel(){const e=new sn;return Y2(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Rn("OnDisconnect.remove",this._path);const e=new sn;return pv(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Rn("OnDisconnect.set",this._path),Fn("OnDisconnect.set",e,this._path,!1);const i=new sn;return pv(this._repo,this._path,e,i.wrapCallback(()=>{})),i.promise}setWithPriority(e,i){Rn("OnDisconnect.setWithPriority",this._path),Fn("OnDisconnect.setWithPriority",e,this._path,!1),Mm("OnDisconnect.setWithPriority",i);const a=new sn;return Q2(this._repo,this._path,e,i,a.wrapCallback(()=>{})),a.promise}update(e){Rn("OnDisconnect.update",this._path),M1("OnDisconnect.update",e,this._path);const i=new sn;return K2(this._repo,this._path,e,i.wrapCallback(()=>{})),i.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e,i,a,o){this._repo=e,this._path=i,this._queryParams=a,this._orderByCalled=o}get key(){return me(this._path)?null:um(this._path)}get ref(){return new En(this._repo,this._path)}get _queryIdentifier(){const e=tv(this._queryParams),i=rm(e);return i==="{}"?"default":i}get _queryObject(){return tv(this._queryParams)}isEqual(e){if(e=Se(e),!(e instanceof Yt))return!1;const i=this._repo===e._repo,a=dm(this._path,e._path),o=this._queryIdentifier===e._queryIdentifier;return i&&a&&o}toJSON(){return this.toString()}toString(){return this._repo.toString()+KA(this._path)}}function gu(s,e){if(s._orderByCalled===!0)throw new Error(e+": You can't combine multiple orderBy calls.")}function hs(s){let e=null,i=null;if(s.hasStart()&&(e=s.getIndexStartValue()),s.hasEnd()&&(i=s.getIndexEndValue()),s.getIndex()===Pn){const a="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",o="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(s.hasStart()){if(s.getIndexStartName()!==ss)throw new Error(a);if(typeof e!="string")throw new Error(o)}if(s.hasEnd()){if(s.getIndexEndName()!==_i)throw new Error(a);if(typeof i!="string")throw new Error(o)}}else if(s.getIndex()===Ke){if(e!=null&&!Al(e)||i!=null&&!Al(i))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(B(s.getIndex()instanceof mm||s.getIndex()===pm,"unknown index type."),e!=null&&typeof e=="object"||i!=null&&typeof i=="object")throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}function _u(s){if(s.hasStart()&&s.hasEnd()&&s.hasLimit()&&!s.hasAnchoredLimit())throw new Error("Query: Can't combine startAt(), startAfter(), endAt(), endBefore(), and limit(). Use limitToFirst() or limitToLast() instead.")}class En extends Yt{constructor(e,i){super(e,i,new tu,!1)}get parent(){const e=s1(this._path);return e===null?null:new En(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class cs{constructor(e,i,a){this._node=e,this.ref=i,this._index=a}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const i=new Me(e),a=Fs(this.ref,e);return new cs(this._node.getChild(i),a,Ke)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(a,o)=>e(new cs(o,Fs(this.ref,a),Ke)))}hasChild(e){const i=new Me(e);return!this._node.getChild(i).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Q1(s,e){return s=Se(s),s._checkNotDeleted("ref"),e!==void 0?Fs(s._root,e):s._root}function sO(s,e){s=Se(s),s._checkNotDeleted("refFromURL");const i=zf(e,s._repo.repoInfo_.nodeAdmin);U1("refFromURL",i);const a=i.repoInfo;return!s._repo.repoInfo_.isCustomHost()&&a.host!==s._repo.repoInfo_.host&&Gn("refFromURL: Host name does not match the current database: (found "+a.host+" but expected "+s._repo.repoInfo_.host+")"),Q1(s,i.path.toString())}function Fs(s,e){return s=Se(s),fe(s._path)===null?j2("child","path",e,!1):du("child","path",e,!1),new En(s._repo,tt(s._path,e))}function aO(s){return s=Se(s),new Y1(s._repo,s._path)}function rO(s,e){s=Se(s),Rn("push",s._path),Fn("push",e,s._path,!0);const i=H1(s._repo),a=iO(i),o=Fs(s,a),c=Fs(s,a);let h;return e!=null?h=Bm(c,e).then(()=>c):h=Promise.resolve(c),o.then=h.then.bind(h),o.catch=h.then.bind(h,void 0),o}function lO(s){return Rn("remove",s._path),Bm(s,null)}function Bm(s,e){s=Se(s),Rn("set",s._path),Fn("set",e,s._path,!1);const i=new sn;return jm(s._repo,s._path,e,null,i.wrapCallback(()=>{})),i.promise}function oO(s,e){s=Se(s),Rn("setPriority",s._path),Mm("setPriority",e);const i=new sn;return jm(s._repo,tt(s._path,".priority"),e,null,i.wrapCallback(()=>{})),i.promise}function cO(s,e,i){if(Rn("setWithPriority",s._path),Fn("setWithPriority",e,s._path,!1),Mm("setWithPriority",i),s.key===".length"||s.key===".keys")throw"setWithPriority failed: "+s.key+" is a read-only object.";const a=new sn;return jm(s._repo,s._path,e,i,a.wrapCallback(()=>{})),a.promise}function uO(s,e){M1("update",e,s._path);const i=new sn;return G2(s._repo,s._path,e,i.wrapCallback(()=>{})),i.promise}function dO(s){s=Se(s);const e=new Hm(()=>{}),i=new Vl(e);return V2(s._repo,s,i).then(a=>new cs(a,new En(s._repo,s._path),s._queryParams.getIndex()))}class Vl{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,i){const a=i._queryParams.getIndex();return new G1("value",this,new cs(e.snapshotNode,new En(i._repo,i._path),a))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,i){return this.callbackContext.hasCancelCallback?new F1(this,e,i):null}matches(e){return e instanceof Vl?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}class yu{constructor(e,i){this.eventType=e,this.callbackContext=i}respondsTo(e){let i=e==="children_added"?"child_added":e;return i=i==="children_removed"?"child_removed":i,this.eventType===i}createCancelEvent(e,i){return this.callbackContext.hasCancelCallback?new F1(this,e,i):null}createEvent(e,i){B(e.childName!=null,"Child events should have a childName.");const a=Fs(new En(i._repo,i._path),e.childName),o=i._queryParams.getIndex();return new G1(e.type,this,new cs(e.snapshotNode,a,o),e.prevName)}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof yu?this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)):!1}hasAnyCallback(){return!!this.callbackContext}}function Gl(s,e,i,a,o){let c;if(typeof a=="object"&&(c=void 0,o=a),typeof a=="function"&&(c=a),o&&o.onlyOnce){const m=i,_=(v,b)=>{Lf(s._repo,s,f),m(v,b)};_.userCallback=i.userCallback,_.context=i.context,i=_}const h=new Hm(i,c||void 0),f=e==="value"?new Vl(h):new yu(e,h);return X2(s._repo,s,f),()=>Lf(s._repo,s,f)}function K1(s,e,i,a){return Gl(s,"value",e,i,a)}function hO(s,e,i,a){return Gl(s,"child_added",e,i,a)}function fO(s,e,i,a){return Gl(s,"child_changed",e,i,a)}function mO(s,e,i,a){return Gl(s,"child_moved",e,i,a)}function pO(s,e,i,a){return Gl(s,"child_removed",e,i,a)}function gO(s,e,i){let a=null;const o=i?new Hm(i):null;e==="value"?a=new Vl(o):e&&(a=new yu(e,o)),Lf(s._repo,s,a)}class Sn{}class X1 extends Sn{constructor(e,i){super(),this._value=e,this._key=i,this.type="endAt"}_apply(e){Fn("endAt",this._value,e._path,!0);const i=Nf(e._queryParams,this._value,this._key);if(_u(i),hs(i),e._queryParams.hasEnd())throw new Error("endAt: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new Yt(e._repo,e._path,i,e._orderByCalled)}}function _O(s,e){return Pl("endAt","key",e),new X1(s,e)}class yO extends Sn{constructor(e,i){super(),this._value=e,this._key=i,this.type="endBefore"}_apply(e){Fn("endBefore",this._value,e._path,!1);const i=bR(e._queryParams,this._value,this._key);if(_u(i),hs(i),e._queryParams.hasEnd())throw new Error("endBefore: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new Yt(e._repo,e._path,i,e._orderByCalled)}}function vO(s,e){return Pl("endBefore","key",e),new yO(s,e)}class W1 extends Sn{constructor(e,i){super(),this._value=e,this._key=i,this.type="startAt"}_apply(e){Fn("startAt",this._value,e._path,!0);const i=Cf(e._queryParams,this._value,this._key);if(_u(i),hs(i),e._queryParams.hasStart())throw new Error("startAt: Starting point was already set (by another call to startAt, startBefore or equalTo).");return new Yt(e._repo,e._path,i,e._orderByCalled)}}function bO(s=null,e){return Pl("startAt","key",e),new W1(s,e)}class EO extends Sn{constructor(e,i){super(),this._value=e,this._key=i,this.type="startAfter"}_apply(e){Fn("startAfter",this._value,e._path,!1);const i=vR(e._queryParams,this._value,this._key);if(_u(i),hs(i),e._queryParams.hasStart())throw new Error("startAfter: Starting point was already set (by another call to startAt, startAfter, or equalTo).");return new Yt(e._repo,e._path,i,e._orderByCalled)}}function SO(s,e){return Pl("startAfter","key",e),new EO(s,e)}class xO extends Sn{constructor(e){super(),this._limit=e,this.type="limitToFirst"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToFirst: Limit was already set (by another call to limitToFirst or limitToLast).");return new Yt(e._repo,e._path,_R(e._queryParams,this._limit),e._orderByCalled)}}function wO(s){if(typeof s!="number"||Math.floor(s)!==s||s<=0)throw new Error("limitToFirst: First argument must be a positive integer.");return new xO(s)}class TO extends Sn{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new Yt(e._repo,e._path,yR(e._queryParams,this._limit),e._orderByCalled)}}function CO(s){if(typeof s!="number"||Math.floor(s)!==s||s<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new TO(s)}class NO extends Sn{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){gu(e,"orderByChild");const i=new Me(this._path);if(me(i))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const a=new mm(i),o=nu(e._queryParams,a);return hs(o),new Yt(e._repo,e._path,o,!0)}}function AO(s){if(s==="$key")throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if(s==="$priority")throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if(s==="$value")throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return du("orderByChild","path",s,!1),new NO(s)}class RO extends Sn{constructor(){super(...arguments),this.type="orderByKey"}_apply(e){gu(e,"orderByKey");const i=nu(e._queryParams,Pn);return hs(i),new Yt(e._repo,e._path,i,!0)}}function OO(){return new RO}class IO extends Sn{constructor(){super(...arguments),this.type="orderByPriority"}_apply(e){gu(e,"orderByPriority");const i=nu(e._queryParams,Ke);return hs(i),new Yt(e._repo,e._path,i,!0)}}function DO(){return new IO}class kO extends Sn{constructor(){super(...arguments),this.type="orderByValue"}_apply(e){gu(e,"orderByValue");const i=nu(e._queryParams,pm);return hs(i),new Yt(e._repo,e._path,i,!0)}}function MO(){return new kO}class UO extends Sn{constructor(e,i){super(),this._value=e,this._key=i,this.type="equalTo"}_apply(e){if(Fn("equalTo",this._value,e._path,!1),e._queryParams.hasStart())throw new Error("equalTo: Starting point was already set (by another call to startAt/startAfter or equalTo).");if(e._queryParams.hasEnd())throw new Error("equalTo: Ending point was already set (by another call to endAt/endBefore or equalTo).");return new X1(this._value,this._key)._apply(new W1(this._value,this._key)._apply(e))}}function jO(s,e){return Pl("equalTo","key",e),new UO(s,e)}function LO(s,...e){let i=Se(s);for(const a of e)i=a._apply(i);return i}o2(En);f2(En);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zO="FIREBASE_DATABASE_EMULATOR_HOST",Hf={};let $1=!1;function HO(s,e,i,a){const o=e.lastIndexOf(":"),c=e.substring(0,o),h=us(c);s.repoInfo_=new Xb(e,h,s.repoInfo_.namespace,s.repoInfo_.webSocketOnly,s.repoInfo_.nodeAdmin,s.repoInfo_.persistenceKey,s.repoInfo_.includeNamespaceInQueryParams,!0,i),a&&(s.authTokenProvider_=a)}function Pm(s,e,i,a,o){let c=a||s.options.databaseURL;c===void 0&&(s.options.projectId||Gn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),vt("Using default host for project ",s.options.projectId),c=`${s.options.projectId}-default-rtdb.firebaseio.com`);let h=zf(c,o),f=h.repoInfo,m,_;typeof process<"u"&&L0&&(_=L0[zO]),_?(m=!0,c=`http://${_}?ns=${f.namespace}`,h=zf(c,o),f=h.repoInfo):m=!h.repoInfo.secure;const v=o&&m?new Qa(Qa.OWNER):new SA(s.name,s.options,e);U1("Invalid Firebase Database URL",h),me(h.path)||Gn("Database URL must point to the root of a Firebase Database (not including a child path).");const b=PO(f,s,v,new EA(s,i));return new Z1(b,s)}function BO(s,e){const i=Hf[e];(!i||i[s.key]!==s)&&Gn(`Database ${e}(${s.repoInfo_}) has already been deleted.`),B1(s),delete i[s.key]}function PO(s,e,i,a){let o=Hf[e.name];o||(o={},Hf[e.name]=o);let c=o[s.toURLString()];return c&&Gn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),c=new B2(s,$1,i,a),o[s.toURLString()]=c,c}function qO(s){$1=s}class Z1{constructor(e,i){this._repoInternal=e,this.app=i,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(P2(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new En(this._repo,Oe())),this._rootInternal}_delete(){return this._rootInternal!==null&&(BO(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Gn("Cannot call "+e+" on a deleted database.")}}function J1(){Xa.IS_TRANSPORT_INITIALIZED&&Ot("Transport has already been initialized. Please call this function before calling ref or setting up a listener")}function VO(){J1(),$i.forceDisallow()}function GO(){J1(),_n.forceDisallow(),$i.forceAllow()}function FO(s=Wf(),e){const i=Xc(s,"database").getImmediate({identifier:e});if(!i._instanceStarted){const a=Pv("database");a&&eE(i,...a)}return i}function eE(s,e,i,a={}){s=Se(s),s._checkNotDeleted("useEmulator");const o=`${e}:${i}`,c=s._repoInternal;if(s._instanceStarted){if(o===s._repoInternal.repoInfo_.host&&zs(a,c.repoInfo_.emulatorOptions))return;Gn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let h;if(c.repoInfo_.nodeAdmin)a.mockUserToken&&Gn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),h=new Qa(Qa.OWNER);else if(a.mockUserToken){const f=typeof a.mockUserToken=="string"?a.mockUserToken:Gv(a.mockUserToken,s.app.options.projectId);h=new Qa(f)}us(e)&&(Ff(e),Yf("Database",!0)),HO(c,o,a,h)}function YO(s){s=Se(s),s._checkNotDeleted("goOffline"),B1(s._repo)}function QO(s){s=Se(s),s._checkNotDeleted("goOnline"),W2(s._repo)}function KO(s,e){Lb(s,e)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XO(s){am(Qs),Bs(new Vn("database",(e,{instanceIdentifier:i})=>{const a=e.getProvider("app").getImmediate(),o=e.getProvider("auth-internal"),c=e.getProvider("app-check-internal");return Pm(a,o,c,i)},"PUBLIC").setMultipleInstances(!0)),zn(z0,H0,s),zn(z0,H0,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WO={".sv":"timestamp"};function $O(){return WO}function ZO(s){return{".sv":{increment:s}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tE{constructor(e,i){this.committed=e,this.snapshot=i}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function JO(s,e,i){if(s=Se(s),Rn("Reference.transaction",s._path),s.key===".length"||s.key===".keys")throw"Reference.transaction failed: "+s.key+" is a read-only object.";const a=(i==null?void 0:i.applyLocally)??!0,o=new sn,c=(f,m,_)=>{let v=null;f?o.reject(f):(v=new cs(_,new En(s._repo,s._path),Ke),o.resolve(new tE(m,v)))},h=K1(s,()=>{});return $2(s._repo,s._path,e,c,h,a),o.promise}bn.prototype.simpleListen=function(s,e){this.sendRequest("q",{p:s},e)};bn.prototype.echo=function(s,e){this.sendRequest("echo",{d:s},e)};const eI=function(s){const e=bn.prototype.put;return bn.prototype.put=function(i,a,o,c){c!==void 0&&(c=s()),e.call(this,i,a,o,c)},function(){bn.prototype.put=e}},tI=function(s){qO(s)};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nI({app:s,url:e,version:i,customAuthImpl:a,customAppCheckImpl:o,nodeAdmin:c=!1}){am(i);const h=new Qv("database-standalone"),f=new hf("auth-internal",h);let m;return o&&(m=new hf("app-check-internal",h),m.setComponent(new Vn("app-check-internal",()=>o,"PRIVATE"))),f.setComponent(new Vn("auth-internal",()=>a,"PRIVATE")),Pm(s,f,m,e,c)}XO();const iI=Object.freeze(Object.defineProperty({__proto__:null,DataSnapshot:cs,Database:Z1,OnDisconnect:Y1,QueryConstraint:Sn,TransactionResult:tE,_QueryImpl:Yt,_QueryParams:tu,_ReferenceImpl:En,_TEST_ACCESS_forceRestClient:tI,_TEST_ACCESS_hijackHash:eI,_initStandalone:nI,_repoManagerDatabaseFromApp:Pm,_setSDKVersion:am,_validatePathString:du,_validateWritablePath:Rn,child:Fs,connectDatabaseEmulator:eE,enableLogging:KO,endAt:_O,endBefore:vO,equalTo:jO,forceLongPolling:GO,forceWebSockets:VO,get:dO,getDatabase:FO,goOffline:YO,goOnline:QO,increment:ZO,limitToFirst:wO,limitToLast:CO,off:gO,onChildAdded:hO,onChildChanged:fO,onChildMoved:mO,onChildRemoved:pO,onDisconnect:aO,onValue:K1,orderByChild:AO,orderByKey:OO,orderByPriority:DO,orderByValue:MO,push:rO,query:LO,ref:Q1,refFromURL:sO,remove:lO,runTransaction:JO,serverTimestamp:$O,set:Bm,setPriority:oO,setWithPriority:cO,startAfter:SO,startAt:bO,update:uO},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nE="firebasestorage.googleapis.com",iE="storageBucket",sI=120*1e3,aI=600*1e3,rI=1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt extends yi{constructor(e,i,a=0){super(sf(e),`Firebase Storage: ${i} (${sf(e)})`),this.status_=a,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,nt.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return sf(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Xe;(function(s){s.UNKNOWN="unknown",s.OBJECT_NOT_FOUND="object-not-found",s.BUCKET_NOT_FOUND="bucket-not-found",s.PROJECT_NOT_FOUND="project-not-found",s.QUOTA_EXCEEDED="quota-exceeded",s.UNAUTHENTICATED="unauthenticated",s.UNAUTHORIZED="unauthorized",s.UNAUTHORIZED_APP="unauthorized-app",s.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",s.INVALID_CHECKSUM="invalid-checksum",s.CANCELED="canceled",s.INVALID_EVENT_NAME="invalid-event-name",s.INVALID_URL="invalid-url",s.INVALID_DEFAULT_BUCKET="invalid-default-bucket",s.NO_DEFAULT_BUCKET="no-default-bucket",s.CANNOT_SLICE_BLOB="cannot-slice-blob",s.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",s.NO_DOWNLOAD_URL="no-download-url",s.INVALID_ARGUMENT="invalid-argument",s.INVALID_ARGUMENT_COUNT="invalid-argument-count",s.APP_DELETED="app-deleted",s.INVALID_ROOT_OPERATION="invalid-root-operation",s.INVALID_FORMAT="invalid-format",s.INTERNAL_ERROR="internal-error",s.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Xe||(Xe={}));function sf(s){return"storage/"+s}function qm(){const s="An unknown error occurred, please check the error payload for server response.";return new nt(Xe.UNKNOWN,s)}function lI(s){return new nt(Xe.OBJECT_NOT_FOUND,"Object '"+s+"' does not exist.")}function oI(s){return new nt(Xe.QUOTA_EXCEEDED,"Quota for bucket '"+s+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function cI(){const s="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new nt(Xe.UNAUTHENTICATED,s)}function uI(){return new nt(Xe.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function dI(s){return new nt(Xe.UNAUTHORIZED,"User does not have permission to access '"+s+"'.")}function sE(){return new nt(Xe.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function aE(){return new nt(Xe.CANCELED,"User canceled the upload/download.")}function hI(s){return new nt(Xe.INVALID_URL,"Invalid URL '"+s+"'.")}function fI(s){return new nt(Xe.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+s+"'.")}function mI(){return new nt(Xe.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+iE+"' property when initializing the app?")}function rE(){return new nt(Xe.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function pI(){return new nt(Xe.SERVER_FILE_WRONG_SIZE,"Server recorded incorrect upload file size, please retry the upload.")}function gI(){return new nt(Xe.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function _I(s){return new nt(Xe.UNSUPPORTED_ENVIRONMENT,`${s} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function Fc(s){return new nt(Xe.INVALID_ARGUMENT,s)}function lE(){return new nt(Xe.APP_DELETED,"The Firebase app was deleted.")}function oE(s){return new nt(Xe.INVALID_ROOT_OPERATION,"The operation '"+s+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function _l(s,e){return new nt(Xe.INVALID_FORMAT,"String does not match format '"+s+"': "+e)}function ll(s){throw new nt(Xe.INTERNAL_ERROR,"Internal error: "+s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(e,i){this.bucket=e,this.path_=i}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,i){let a;try{a=Rt.makeFromUrl(e,i)}catch{return new Rt(e,"")}if(a.path==="")return a;throw fI(e)}static makeFromUrl(e,i){let a=null;const o="([A-Za-z0-9.\\-_]+)";function c(ue){ue.path.charAt(ue.path.length-1)==="/"&&(ue.path_=ue.path_.slice(0,-1))}const h="(/(.*))?$",f=new RegExp("^gs://"+o+h,"i"),m={bucket:1,path:3};function _(ue){ue.path_=decodeURIComponent(ue.path)}const v="v[A-Za-z0-9_]+",b=i.replace(/[.]/g,"\\."),E="(/([^?#]*).*)?$",M=new RegExp(`^https?://${b}/${v}/b/${o}/o${E}`,"i"),j={bucket:1,path:3},G=i===nE?"(?:storage.googleapis.com|storage.cloud.google.com)":i,Y="([^?#]*)",ae=new RegExp(`^https?://${G}/${o}/${Y}`,"i"),re=[{regex:f,indices:m,postModify:c},{regex:M,indices:j,postModify:_},{regex:ae,indices:{bucket:1,path:2},postModify:_}];for(let ue=0;ue<re.length;ue++){const Ze=re[ue],H=Ze.regex.exec(e);if(H){const P=H[Ze.indices.bucket];let $=H[Ze.indices.path];$||($=""),a=new Rt(P,$),Ze.postModify(a);break}}if(a==null)throw hI(e);return a}}class yI{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vI(s,e,i){let a=1,o=null,c=null,h=!1,f=0;function m(){return f===2}let _=!1;function v(...Y){_||(_=!0,e.apply(null,Y))}function b(Y){o=setTimeout(()=>{o=null,s(M,m())},Y)}function E(){c&&clearTimeout(c)}function M(Y,...ae){if(_){E();return}if(Y){E(),v.call(null,Y,...ae);return}if(m()||h){E(),v.call(null,Y,...ae);return}a<64&&(a*=2);let re;f===1?(f=2,re=0):re=(a+Math.random())*1e3,b(re)}let j=!1;function G(Y){j||(j=!0,E(),!_&&(o!==null?(Y||(f=2),clearTimeout(o),b(0)):Y||(f=1)))}return b(0),c=setTimeout(()=>{h=!0,G(!0)},i),G}function bI(s){s(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EI(s){return s!==void 0}function SI(s){return typeof s=="function"}function xI(s){return typeof s=="object"&&!Array.isArray(s)}function vu(s){return typeof s=="string"||s instanceof String}function _v(s){return Vm()&&s instanceof Blob}function Vm(){return typeof Blob<"u"}function Bf(s,e,i,a){if(a<e)throw Fc(`Invalid value for '${s}'. Expected ${e} or greater.`);if(a>i)throw Fc(`Invalid value for '${s}'. Expected ${i} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bi(s,e,i){let a=e;return i==null&&(a=`https://${e}`),`${i}://${a}/v0${s}`}function cE(s){const e=encodeURIComponent;let i="?";for(const a in s)if(s.hasOwnProperty(a)){const o=e(a)+"="+e(s[a]);i=i+o+"&"}return i=i.slice(0,-1),i}var js;(function(s){s[s.NO_ERROR=0]="NO_ERROR",s[s.NETWORK_ERROR=1]="NETWORK_ERROR",s[s.ABORT=2]="ABORT"})(js||(js={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uE(s,e){const i=s>=500&&s<600,o=[408,429].indexOf(s)!==-1,c=e.indexOf(s)!==-1;return i||o||c}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wI{constructor(e,i,a,o,c,h,f,m,_,v,b,E=!0,M=!1){this.url_=e,this.method_=i,this.headers_=a,this.body_=o,this.successCodes_=c,this.additionalRetryCodes_=h,this.callback_=f,this.errorCallback_=m,this.timeout_=_,this.progressCallback_=v,this.connectionFactory_=b,this.retry=E,this.isUsingEmulator=M,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((j,G)=>{this.resolve_=j,this.reject_=G,this.start_()})}start_(){const e=(a,o)=>{if(o){a(!1,new mc(!1,null,!0));return}const c=this.connectionFactory_();this.pendingConnection_=c;const h=f=>{const m=f.loaded,_=f.lengthComputable?f.total:-1;this.progressCallback_!==null&&this.progressCallback_(m,_)};this.progressCallback_!==null&&c.addUploadProgressListener(h),c.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&c.removeUploadProgressListener(h),this.pendingConnection_=null;const f=c.getErrorCode()===js.NO_ERROR,m=c.getStatus();if(!f||uE(m,this.additionalRetryCodes_)&&this.retry){const v=c.getErrorCode()===js.ABORT;a(!1,new mc(!1,null,v));return}const _=this.successCodes_.indexOf(m)!==-1;a(!0,new mc(_,c))})},i=(a,o)=>{const c=this.resolve_,h=this.reject_,f=o.connection;if(o.wasSuccessCode)try{const m=this.callback_(f,f.getResponse());EI(m)?c(m):c()}catch(m){h(m)}else if(f!==null){const m=qm();m.serverResponse=f.getErrorText(),this.errorCallback_?h(this.errorCallback_(f,m)):h(m)}else if(o.canceled){const m=this.appDelete_?lE():aE();h(m)}else{const m=sE();h(m)}};this.canceled_?i(!1,new mc(!1,null,!0)):this.backoffId_=vI(e,i,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&bI(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class mc{constructor(e,i,a){this.wasSuccessCode=e,this.connection=i,this.canceled=!!a}}function TI(s,e){e!==null&&e.length>0&&(s.Authorization="Firebase "+e)}function CI(s,e){s["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function NI(s,e){e&&(s["X-Firebase-GMPID"]=e)}function AI(s,e){e!==null&&(s["X-Firebase-AppCheck"]=e)}function RI(s,e,i,a,o,c,h=!0,f=!1){const m=cE(s.urlParams),_=s.url+m,v=Object.assign({},s.headers);return NI(v,e),TI(v,i),CI(v,c),AI(v,a),new wI(_,s.method,v,s.body,s.successCodes,s.additionalRetryCodes,s.handler,s.errorHandler,s.timeout,s.progressCallback,o,h,f)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function II(...s){const e=OI();if(e!==void 0){const i=new e;for(let a=0;a<s.length;a++)i.append(s[a]);return i.getBlob()}else{if(Vm())return new Blob(s);throw new nt(Xe.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function DI(s,e,i){return s.webkitSlice?s.webkitSlice(e,i):s.mozSlice?s.mozSlice(e,i):s.slice?s.slice(e,i):null}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kI(s){if(typeof atob>"u")throw _I("base-64");return atob(s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vn={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class af{constructor(e,i){this.data=e,this.contentType=i||null}}function Gm(s,e){switch(s){case vn.RAW:return new af(dE(e));case vn.BASE64:case vn.BASE64URL:return new af(hE(s,e));case vn.DATA_URL:return new af(UI(e),jI(e))}throw qm()}function dE(s){const e=[];for(let i=0;i<s.length;i++){let a=s.charCodeAt(i);if(a<=127)e.push(a);else if(a<=2047)e.push(192|a>>6,128|a&63);else if((a&64512)===55296)if(!(i<s.length-1&&(s.charCodeAt(i+1)&64512)===56320))e.push(239,191,189);else{const c=a,h=s.charCodeAt(++i);a=65536|(c&1023)<<10|h&1023,e.push(240|a>>18,128|a>>12&63,128|a>>6&63,128|a&63)}else(a&64512)===56320?e.push(239,191,189):e.push(224|a>>12,128|a>>6&63,128|a&63)}return new Uint8Array(e)}function MI(s){let e;try{e=decodeURIComponent(s)}catch{throw _l(vn.DATA_URL,"Malformed data URL.")}return dE(e)}function hE(s,e){switch(s){case vn.BASE64:{const o=e.indexOf("-")!==-1,c=e.indexOf("_")!==-1;if(o||c)throw _l(s,"Invalid character '"+(o?"-":"_")+"' found: is it base64url encoded?");break}case vn.BASE64URL:{const o=e.indexOf("+")!==-1,c=e.indexOf("/")!==-1;if(o||c)throw _l(s,"Invalid character '"+(o?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let i;try{i=kI(e)}catch(o){throw o.message.includes("polyfill")?o:_l(s,"Invalid character found")}const a=new Uint8Array(i.length);for(let o=0;o<i.length;o++)a[o]=i.charCodeAt(o);return a}class fE{constructor(e){this.base64=!1,this.contentType=null;const i=e.match(/^data:([^,]+)?,/);if(i===null)throw _l(vn.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const a=i[1]||null;a!=null&&(this.base64=LI(a,";base64"),this.contentType=this.base64?a.substring(0,a.length-7):a),this.rest=e.substring(e.indexOf(",")+1)}}function UI(s){const e=new fE(s);return e.base64?hE(vn.BASE64,e.rest):MI(e.rest)}function jI(s){return new fE(s).contentType}function LI(s,e){return s.length>=e.length?s.substring(s.length-e.length)===e:!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ln{constructor(e,i){let a=0,o="";_v(e)?(this.data_=e,a=e.size,o=e.type):e instanceof ArrayBuffer?(i?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),a=this.data_.length):e instanceof Uint8Array&&(i?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),a=e.length),this.size_=a,this.type_=o}size(){return this.size_}type(){return this.type_}slice(e,i){if(_v(this.data_)){const a=this.data_,o=DI(a,e,i);return o===null?null:new Ln(o)}else{const a=new Uint8Array(this.data_.buffer,e,i-e);return new Ln(a,!0)}}static getBlob(...e){if(Vm()){const i=e.map(a=>a instanceof Ln?a.data_:a);return new Ln(II.apply(null,i))}else{const i=e.map(h=>vu(h)?Gm(vn.RAW,h).data:h.data_);let a=0;i.forEach(h=>{a+=h.byteLength});const o=new Uint8Array(a);let c=0;return i.forEach(h=>{for(let f=0;f<h.length;f++)o[c++]=h[f]}),new Ln(o,!0)}}uploadData(){return this.data_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fm(s){let e;try{e=JSON.parse(s)}catch{return null}return xI(e)?e:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zI(s){if(s.length===0)return null;const e=s.lastIndexOf("/");return e===-1?"":s.slice(0,e)}function HI(s,e){const i=e.split("/").filter(a=>a.length>0).join("/");return s.length===0?i:s+"/"+i}function mE(s){const e=s.lastIndexOf("/",s.length-2);return e===-1?s:s.slice(e+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BI(s,e){return e}class kt{constructor(e,i,a,o){this.server=e,this.local=i||e,this.writable=!!a,this.xform=o||BI}}let pc=null;function PI(s){return!vu(s)||s.length<2?s:mE(s)}function Fl(){if(pc)return pc;const s=[];s.push(new kt("bucket")),s.push(new kt("generation")),s.push(new kt("metageneration")),s.push(new kt("name","fullPath",!0));function e(c,h){return PI(h)}const i=new kt("name");i.xform=e,s.push(i);function a(c,h){return h!==void 0?Number(h):h}const o=new kt("size");return o.xform=a,s.push(o),s.push(new kt("timeCreated")),s.push(new kt("updated")),s.push(new kt("md5Hash",null,!0)),s.push(new kt("cacheControl",null,!0)),s.push(new kt("contentDisposition",null,!0)),s.push(new kt("contentEncoding",null,!0)),s.push(new kt("contentLanguage",null,!0)),s.push(new kt("contentType",null,!0)),s.push(new kt("metadata","customMetadata",!0)),pc=s,pc}function qI(s,e){function i(){const a=s.bucket,o=s.fullPath,c=new Rt(a,o);return e._makeStorageReference(c)}Object.defineProperty(s,"ref",{get:i})}function VI(s,e,i){const a={};a.type="file";const o=i.length;for(let c=0;c<o;c++){const h=i[c];a[h.local]=h.xform(a,e[h.server])}return qI(a,s),a}function pE(s,e,i){const a=Fm(e);return a===null?null:VI(s,a,i)}function GI(s,e,i,a){const o=Fm(e);if(o===null||!vu(o.downloadTokens))return null;const c=o.downloadTokens;if(c.length===0)return null;const h=encodeURIComponent;return c.split(",").map(_=>{const v=s.bucket,b=s.fullPath,E="/b/"+h(v)+"/o/"+h(b),M=bi(E,i,a),j=cE({alt:"media",token:_});return M+j})[0]}function Ym(s,e){const i={},a=e.length;for(let o=0;o<a;o++){const c=e[o];c.writable&&(i[c.server]=s[c.local])}return JSON.stringify(i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yv="prefixes",vv="items";function FI(s,e,i){const a={prefixes:[],items:[],nextPageToken:i.nextPageToken};if(i[yv])for(const o of i[yv]){const c=o.replace(/\/$/,""),h=s._makeStorageReference(new Rt(e,c));a.prefixes.push(h)}if(i[vv])for(const o of i[vv]){const c=s._makeStorageReference(new Rt(e,o.name));a.items.push(c)}return a}function YI(s,e,i){const a=Fm(i);return a===null?null:FI(s,e,a)}class Yn{constructor(e,i,a,o){this.url=e,this.method=i,this.handler=a,this.timeout=o,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qn(s){if(!s)throw qm()}function bu(s,e){function i(a,o){const c=pE(s,o,e);return qn(c!==null),c}return i}function QI(s,e){function i(a,o){const c=YI(s,e,o);return qn(c!==null),c}return i}function KI(s,e){function i(a,o){const c=pE(s,o,e);return qn(c!==null),GI(c,o,s.host,s._protocol)}return i}function or(s){function e(i,a){let o;return i.getStatus()===401?i.getErrorText().includes("Firebase App Check token is invalid")?o=uI():o=cI():i.getStatus()===402?o=oI(s.bucket):i.getStatus()===403?o=dI(s.path):o=a,o.status=i.getStatus(),o.serverResponse=a.serverResponse,o}return e}function Yl(s){const e=or(s);function i(a,o){let c=e(a,o);return a.getStatus()===404&&(c=lI(s.path)),c.serverResponse=o.serverResponse,c}return i}function gE(s,e,i){const a=e.fullServerUrl(),o=bi(a,s.host,s._protocol),c="GET",h=s.maxOperationRetryTime,f=new Yn(o,c,bu(s,i),h);return f.errorHandler=Yl(e),f}function XI(s,e,i,a,o){const c={};e.isRoot?c.prefix="":c.prefix=e.path+"/",i.length>0&&(c.delimiter=i),a&&(c.pageToken=a),o&&(c.maxResults=o);const h=e.bucketOnlyServerUrl(),f=bi(h,s.host,s._protocol),m="GET",_=s.maxOperationRetryTime,v=new Yn(f,m,QI(s,e.bucket),_);return v.urlParams=c,v.errorHandler=or(e),v}function _E(s,e,i){const a=e.fullServerUrl(),o=bi(a,s.host,s._protocol)+"?alt=media",c="GET",h=s.maxOperationRetryTime,f=new Yn(o,c,(m,_)=>_,h);return f.errorHandler=Yl(e),i!==void 0&&(f.headers.Range=`bytes=0-${i}`,f.successCodes=[200,206]),f}function WI(s,e,i){const a=e.fullServerUrl(),o=bi(a,s.host,s._protocol),c="GET",h=s.maxOperationRetryTime,f=new Yn(o,c,KI(s,i),h);return f.errorHandler=Yl(e),f}function $I(s,e,i,a){const o=e.fullServerUrl(),c=bi(o,s.host,s._protocol),h="PATCH",f=Ym(i,a),m={"Content-Type":"application/json; charset=utf-8"},_=s.maxOperationRetryTime,v=new Yn(c,h,bu(s,a),_);return v.headers=m,v.body=f,v.errorHandler=Yl(e),v}function ZI(s,e){const i=e.fullServerUrl(),a=bi(i,s.host,s._protocol),o="DELETE",c=s.maxOperationRetryTime;function h(m,_){}const f=new Yn(a,o,h,c);return f.successCodes=[200,204],f.errorHandler=Yl(e),f}function JI(s,e){return s&&s.contentType||e&&e.type()||"application/octet-stream"}function yE(s,e,i){const a=Object.assign({},i);return a.fullPath=s.path,a.size=e.size(),a.contentType||(a.contentType=JI(null,e)),a}function vE(s,e,i,a,o){const c=e.bucketOnlyServerUrl(),h={"X-Goog-Upload-Protocol":"multipart"};function f(){let re="";for(let ue=0;ue<2;ue++)re=re+Math.random().toString().slice(2);return re}const m=f();h["Content-Type"]="multipart/related; boundary="+m;const _=yE(e,a,o),v=Ym(_,i),b="--"+m+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+v+`\r
--`+m+`\r
Content-Type: `+_.contentType+`\r
\r
`,E=`\r
--`+m+"--",M=Ln.getBlob(b,a,E);if(M===null)throw rE();const j={name:_.fullPath},G=bi(c,s.host,s._protocol),Y="POST",ae=s.maxUploadRetryTime,le=new Yn(G,Y,bu(s,i),ae);return le.urlParams=j,le.headers=h,le.body=M.uploadData(),le.errorHandler=or(e),le}class Yc{constructor(e,i,a,o){this.current=e,this.total=i,this.finalized=!!a,this.metadata=o||null}}function Qm(s,e){let i=null;try{i=s.getResponseHeader("X-Goog-Upload-Status")}catch{qn(!1)}return qn(!!i&&(e||["active"]).indexOf(i)!==-1),i}function eD(s,e,i,a,o){const c=e.bucketOnlyServerUrl(),h=yE(e,a,o),f={name:h.fullPath},m=bi(c,s.host,s._protocol),_="POST",v={"X-Goog-Upload-Protocol":"resumable","X-Goog-Upload-Command":"start","X-Goog-Upload-Header-Content-Length":`${a.size()}`,"X-Goog-Upload-Header-Content-Type":h.contentType,"Content-Type":"application/json; charset=utf-8"},b=Ym(h,i),E=s.maxUploadRetryTime;function M(G){Qm(G);let Y;try{Y=G.getResponseHeader("X-Goog-Upload-URL")}catch{qn(!1)}return qn(vu(Y)),Y}const j=new Yn(m,_,M,E);return j.urlParams=f,j.headers=v,j.body=b,j.errorHandler=or(e),j}function tD(s,e,i,a){const o={"X-Goog-Upload-Command":"query"};function c(_){const v=Qm(_,["active","final"]);let b=null;try{b=_.getResponseHeader("X-Goog-Upload-Size-Received")}catch{qn(!1)}b||qn(!1);const E=Number(b);return qn(!isNaN(E)),new Yc(E,a.size(),v==="final")}const h="POST",f=s.maxUploadRetryTime,m=new Yn(i,h,c,f);return m.headers=o,m.errorHandler=or(e),m}const bv=256*1024;function nD(s,e,i,a,o,c,h,f){const m=new Yc(0,0);if(h?(m.current=h.current,m.total=h.total):(m.current=0,m.total=a.size()),a.size()!==m.total)throw pI();const _=m.total-m.current;let v=_;o>0&&(v=Math.min(v,o));const b=m.current,E=b+v;let M="";v===0?M="finalize":_===v?M="upload, finalize":M="upload";const j={"X-Goog-Upload-Command":M,"X-Goog-Upload-Offset":`${m.current}`},G=a.slice(b,E);if(G===null)throw rE();function Y(ue,Ze){const H=Qm(ue,["active","final"]),P=m.current+v,$=a.size();let Ce;return H==="final"?Ce=bu(e,c)(ue,Ze):Ce=null,new Yc(P,$,H==="final",Ce)}const ae="POST",le=e.maxUploadRetryTime,re=new Yn(i,ae,Y,le);return re.headers=j,re.body=G.uploadData(),re.progressCallback=f||null,re.errorHandler=or(s),re}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iD={STATE_CHANGED:"state_changed"},Mt={RUNNING:"running",PAUSED:"paused",SUCCESS:"success",CANCELED:"canceled",ERROR:"error"};function rf(s){switch(s){case"running":case"pausing":case"canceling":return Mt.RUNNING;case"paused":return Mt.PAUSED;case"success":return Mt.SUCCESS;case"canceled":return Mt.CANCELED;case"error":return Mt.ERROR;default:return Mt.ERROR}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sD{constructor(e,i,a){if(SI(e)||i!=null||a!=null)this.next=e,this.error=i??void 0,this.complete=a??void 0;else{const c=e;this.next=c.next,this.error=c.error,this.complete=c.complete}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ba(s){return(...e)=>{Promise.resolve().then(()=>s(...e))}}class Km{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=js.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=js.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=js.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,i,a,o,c){if(this.sent_)throw ll("cannot .send() more than once");if(us(e)&&a&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(i,e,!0),c!==void 0)for(const h in c)c.hasOwnProperty(h)&&this.xhr_.setRequestHeader(h,c[h].toString());return o!==void 0?this.xhr_.send(o):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw ll("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw ll("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw ll("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw ll("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class aD extends Km{initXhr(){this.xhr_.responseType="text"}}function Cn(){return new aD}class rD extends Km{initXhr(){this.xhr_.responseType="arraybuffer"}}function lD(){return new rD}class oD extends Km{initXhr(){this.xhr_.responseType="blob"}}function cD(){return new oD}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bE{isExponentialBackoffExpired(){return this.sleepTime>this.maxSleepTime}constructor(e,i,a=null){this._transferred=0,this._needToFetchStatus=!1,this._needToFetchMetadata=!1,this._observers=[],this._error=void 0,this._uploadUrl=void 0,this._request=void 0,this._chunkMultiplier=1,this._resolve=void 0,this._reject=void 0,this._ref=e,this._blob=i,this._metadata=a,this._mappings=Fl(),this._resumable=this._shouldDoResumable(this._blob),this._state="running",this._errorHandler=o=>{if(this._request=void 0,this._chunkMultiplier=1,o._codeEquals(Xe.CANCELED))this._needToFetchStatus=!0,this.completeTransitions_();else{const c=this.isExponentialBackoffExpired();if(uE(o.status,[]))if(c)o=sE();else{this.sleepTime=Math.max(this.sleepTime*2,rI),this._needToFetchStatus=!0,this.completeTransitions_();return}this._error=o,this._transition("error")}},this._metadataErrorHandler=o=>{this._request=void 0,o._codeEquals(Xe.CANCELED)?this.completeTransitions_():(this._error=o,this._transition("error"))},this.sleepTime=0,this.maxSleepTime=this._ref.storage.maxUploadRetryTime,this._promise=new Promise((o,c)=>{this._resolve=o,this._reject=c,this._start()}),this._promise.then(null,()=>{})}_makeProgressCallback(){const e=this._transferred;return i=>this._updateProgress(e+i)}_shouldDoResumable(e){return e.size()>256*1024}_start(){this._state==="running"&&this._request===void 0&&(this._resumable?this._uploadUrl===void 0?this._createResumable():this._needToFetchStatus?this._fetchStatus():this._needToFetchMetadata?this._fetchMetadata():this.pendingTimeout=setTimeout(()=>{this.pendingTimeout=void 0,this._continueUpload()},this.sleepTime):this._oneShotUpload())}_resolveToken(e){Promise.all([this._ref.storage._getAuthToken(),this._ref.storage._getAppCheckToken()]).then(([i,a])=>{switch(this._state){case"running":e(i,a);break;case"canceling":this._transition("canceled");break;case"pausing":this._transition("paused");break}})}_createResumable(){this._resolveToken((e,i)=>{const a=eD(this._ref.storage,this._ref._location,this._mappings,this._blob,this._metadata),o=this._ref.storage._makeRequest(a,Cn,e,i);this._request=o,o.getPromise().then(c=>{this._request=void 0,this._uploadUrl=c,this._needToFetchStatus=!1,this.completeTransitions_()},this._errorHandler)})}_fetchStatus(){const e=this._uploadUrl;this._resolveToken((i,a)=>{const o=tD(this._ref.storage,this._ref._location,e,this._blob),c=this._ref.storage._makeRequest(o,Cn,i,a);this._request=c,c.getPromise().then(h=>{h=h,this._request=void 0,this._updateProgress(h.current),this._needToFetchStatus=!1,h.finalized&&(this._needToFetchMetadata=!0),this.completeTransitions_()},this._errorHandler)})}_continueUpload(){const e=bv*this._chunkMultiplier,i=new Yc(this._transferred,this._blob.size()),a=this._uploadUrl;this._resolveToken((o,c)=>{let h;try{h=nD(this._ref._location,this._ref.storage,a,this._blob,e,this._mappings,i,this._makeProgressCallback())}catch(m){this._error=m,this._transition("error");return}const f=this._ref.storage._makeRequest(h,Cn,o,c,!1);this._request=f,f.getPromise().then(m=>{this._increaseMultiplier(),this._request=void 0,this._updateProgress(m.current),m.finalized?(this._metadata=m.metadata,this._transition("success")):this.completeTransitions_()},this._errorHandler)})}_increaseMultiplier(){bv*this._chunkMultiplier*2<32*1024*1024&&(this._chunkMultiplier*=2)}_fetchMetadata(){this._resolveToken((e,i)=>{const a=gE(this._ref.storage,this._ref._location,this._mappings),o=this._ref.storage._makeRequest(a,Cn,e,i);this._request=o,o.getPromise().then(c=>{this._request=void 0,this._metadata=c,this._transition("success")},this._metadataErrorHandler)})}_oneShotUpload(){this._resolveToken((e,i)=>{const a=vE(this._ref.storage,this._ref._location,this._mappings,this._blob,this._metadata),o=this._ref.storage._makeRequest(a,Cn,e,i);this._request=o,o.getPromise().then(c=>{this._request=void 0,this._metadata=c,this._updateProgress(this._blob.size()),this._transition("success")},this._errorHandler)})}_updateProgress(e){const i=this._transferred;this._transferred=e,this._transferred!==i&&this._notifyObservers()}_transition(e){if(this._state!==e)switch(e){case"canceling":case"pausing":this._state=e,this._request!==void 0?this._request.cancel():this.pendingTimeout&&(clearTimeout(this.pendingTimeout),this.pendingTimeout=void 0,this.completeTransitions_());break;case"running":const i=this._state==="paused";this._state=e,i&&(this._notifyObservers(),this._start());break;case"paused":this._state=e,this._notifyObservers();break;case"canceled":this._error=aE(),this._state=e,this._notifyObservers();break;case"error":this._state=e,this._notifyObservers();break;case"success":this._state=e,this._notifyObservers();break}}completeTransitions_(){switch(this._state){case"pausing":this._transition("paused");break;case"canceling":this._transition("canceled");break;case"running":this._start();break}}get snapshot(){const e=rf(this._state);return{bytesTransferred:this._transferred,totalBytes:this._blob.size(),state:e,metadata:this._metadata,task:this,ref:this._ref}}on(e,i,a,o){const c=new sD(i||void 0,a||void 0,o||void 0);return this._addObserver(c),()=>{this._removeObserver(c)}}then(e,i){return this._promise.then(e,i)}catch(e){return this.then(null,e)}_addObserver(e){this._observers.push(e),this._notifyObserver(e)}_removeObserver(e){const i=this._observers.indexOf(e);i!==-1&&this._observers.splice(i,1)}_notifyObservers(){this._finishPromise(),this._observers.slice().forEach(i=>{this._notifyObserver(i)})}_finishPromise(){if(this._resolve!==void 0){let e=!0;switch(rf(this._state)){case Mt.SUCCESS:Ba(this._resolve.bind(null,this.snapshot))();break;case Mt.CANCELED:case Mt.ERROR:const i=this._reject;Ba(i.bind(null,this._error))();break;default:e=!1;break}e&&(this._resolve=void 0,this._reject=void 0)}}_notifyObserver(e){switch(rf(this._state)){case Mt.RUNNING:case Mt.PAUSED:e.next&&Ba(e.next.bind(e,this.snapshot))();break;case Mt.SUCCESS:e.complete&&Ba(e.complete.bind(e))();break;case Mt.CANCELED:case Mt.ERROR:e.error&&Ba(e.error.bind(e,this._error))();break;default:e.error&&Ba(e.error.bind(e,this._error))()}}resume(){const e=this._state==="paused"||this._state==="pausing";return e&&this._transition("running"),e}pause(){const e=this._state==="running";return e&&this._transition("pausing"),e}cancel(){const e=this._state==="running"||this._state==="pausing";return e&&this._transition("canceling"),e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys{constructor(e,i){this._service=e,i instanceof Rt?this._location=i:this._location=Rt.makeFromUrl(i,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,i){return new Ys(e,i)}get root(){const e=new Rt(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return mE(this._location.path)}get storage(){return this._service}get parent(){const e=zI(this._location.path);if(e===null)return null;const i=new Rt(this._location.bucket,e);return new Ys(this._service,i)}_throwIfRoot(e){if(this._location.path==="")throw oE(e)}}function uD(s,e){s._throwIfRoot("getBytes");const i=_E(s.storage,s._location,e);return s.storage.makeRequestWithTokens(i,lD).then(a=>e!==void 0?a.slice(0,e):a)}function dD(s,e){s._throwIfRoot("getBlob");const i=_E(s.storage,s._location,e);return s.storage.makeRequestWithTokens(i,cD).then(a=>e!==void 0?a.slice(0,e):a)}function EE(s,e,i){s._throwIfRoot("uploadBytes");const a=vE(s.storage,s._location,Fl(),new Ln(e,!0),i);return s.storage.makeRequestWithTokens(a,Cn).then(o=>({metadata:o,ref:s}))}function hD(s,e,i){return s._throwIfRoot("uploadBytesResumable"),new bE(s,new Ln(e),i)}function fD(s,e,i=vn.RAW,a){s._throwIfRoot("uploadString");const o=Gm(i,e),c={...a};return c.contentType==null&&o.contentType!=null&&(c.contentType=o.contentType),EE(s,o.data,c)}function mD(s){const e={prefixes:[],items:[]};return SE(s,e).then(()=>e)}async function SE(s,e,i){const o=await xE(s,{pageToken:i});e.prefixes.push(...o.prefixes),e.items.push(...o.items),o.nextPageToken!=null&&await SE(s,e,o.nextPageToken)}function xE(s,e){e!=null&&typeof e.maxResults=="number"&&Bf("options.maxResults",1,1e3,e.maxResults);const i=e||{},a=XI(s.storage,s._location,"/",i.pageToken,i.maxResults);return s.storage.makeRequestWithTokens(a,Cn)}function pD(s){s._throwIfRoot("getMetadata");const e=gE(s.storage,s._location,Fl());return s.storage.makeRequestWithTokens(e,Cn)}function gD(s,e){s._throwIfRoot("updateMetadata");const i=$I(s.storage,s._location,e,Fl());return s.storage.makeRequestWithTokens(i,Cn)}function _D(s){s._throwIfRoot("getDownloadURL");const e=WI(s.storage,s._location,Fl());return s.storage.makeRequestWithTokens(e,Cn).then(i=>{if(i===null)throw gI();return i})}function yD(s){s._throwIfRoot("deleteObject");const e=ZI(s.storage,s._location);return s.storage.makeRequestWithTokens(e,Cn)}function wE(s,e){const i=HI(s._location.path,e),a=new Rt(s._location.bucket,i);return new Ys(s.storage,a)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vD(s){return/^[A-Za-z]+:\/\//.test(s)}function bD(s,e){return new Ys(s,e)}function TE(s,e){if(s instanceof Xm){const i=s;if(i._bucket==null)throw mI();const a=new Ys(i,i._bucket);return e!=null?TE(a,e):a}else return e!==void 0?wE(s,e):s}function ED(s,e){if(e&&vD(e)){if(s instanceof Xm)return bD(s,e);throw Fc("To use ref(service, url), the first argument must be a Storage instance.")}else return TE(s,e)}function Ev(s,e){const i=e==null?void 0:e[iE];return i==null?null:Rt.makeFromBucketSpec(i,s)}function SD(s,e,i,a={}){s.host=`${e}:${i}`;const o=us(e);o&&(Ff(`https://${s.host}/b`),Yf("Storage",!0)),s._isUsingEmulator=!0,s._protocol=o?"https":"http";const{mockUserToken:c}=a;c&&(s._overrideAuthToken=typeof c=="string"?c:Gv(c,s.app.options.projectId))}class Xm{constructor(e,i,a,o,c,h=!1){this.app=e,this._authProvider=i,this._appCheckProvider=a,this._url=o,this._firebaseVersion=c,this._isUsingEmulator=h,this._bucket=null,this._host=nE,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=sI,this._maxUploadRetryTime=aI,this._requests=new Set,o!=null?this._bucket=Rt.makeFromBucketSpec(o,this._host):this._bucket=Ev(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=Rt.makeFromBucketSpec(this._url,e):this._bucket=Ev(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Bf("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Bf("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const i=await e.getToken();if(i!==null)return i.accessToken}return null}async _getAppCheckToken(){if(an(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Ys(this,e)}_makeRequest(e,i,a,o,c=!0){if(this._deleted)return new yI(lE());{const h=RI(e,this._appId,a,o,i,this._firebaseVersion,c,this._isUsingEmulator);return this._requests.add(h),h.getPromise().then(()=>this._requests.delete(h),()=>this._requests.delete(h)),h}}async makeRequestWithTokens(e,i){const[a,o]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,i,a,o).getPromise()}}const Sv="@firebase/storage",xv="0.14.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CE="storage";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xD(s,e){return s=Se(s),uD(s,e)}function wD(s,e,i){return s=Se(s),EE(s,e,i)}function TD(s,e,i,a){return s=Se(s),fD(s,e,i,a)}function CD(s,e,i){return s=Se(s),hD(s,e,i)}function ND(s){return s=Se(s),pD(s)}function AD(s,e){return s=Se(s),gD(s,e)}function RD(s,e){return s=Se(s),xE(s,e)}function OD(s){return s=Se(s),mD(s)}function ID(s){return s=Se(s),_D(s)}function DD(s){return s=Se(s),yD(s)}function kD(s,e){return s=Se(s),ED(s,e)}function MD(s,e){return wE(s,e)}function UD(s=Wf(),e){s=Se(s);const a=Xc(s,CE).getImmediate({identifier:e}),o=Pv("storage");return o&&NE(a,...o),a}function NE(s,e,i,a={}){SD(s,e,i,a)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jD(s,e){return s=Se(s),dD(s,e)}function LD(s,e){throw new Error("getStream() is only supported by NodeJS builds")}function zD(s,{instanceIdentifier:e}){const i=s.getProvider("app").getImmediate(),a=s.getProvider("auth-internal"),o=s.getProvider("app-check-internal");return new Xm(i,a,o,e,Qs)}function HD(){Bs(new Vn(CE,zD,"PUBLIC").setMultipleInstances(!0)),zn(Sv,xv,""),zn(Sv,xv,"esm2020")}HD();const BD=Object.freeze(Object.defineProperty({__proto__:null,StorageError:nt,get StorageErrorCode(){return Xe},StringFormat:vn,_FbsBlob:Ln,_Location:Rt,_TaskEvent:iD,_TaskState:Mt,_UploadTask:bE,_dataFromString:Gm,_getChild:MD,_invalidArgument:Fc,_invalidRootOperation:oE,connectStorageEmulator:NE,deleteObject:DD,getBlob:jD,getBytes:xD,getDownloadURL:ID,getMetadata:ND,getStorage:UD,getStream:LD,list:RD,listAll:OD,ref:kD,updateMetadata:AD,uploadBytes:wD,uploadBytesResumable:CD,uploadString:TD},Symbol.toStringTag,{value:"Module"})),Zs=iI,bc=BD,PD={apiKey:"AIzaSyAkIdohq9muISla_pUvWZzJnk8Dq03R7QQ",authDomain:"fir-ide-7d022.firebaseapp.com",databaseURL:"https://fir-ide-7d022-default-rtdb.firebaseio.com",projectId:"fir-ide-7d022",storageBucket:"fir-ide-7d022.appspot.com",messagingSenderId:"884464757996",appId:"1:884464757996:web:937fbeb1d3c1a3df5d09c9",measurementId:"G-ZNM7K8J8KC"},Wm=Wv(PD),Eu=lA(Wm),Ge=Zs.getDatabase(Wm),qD=bc.getStorage(Wm),Fe=Zs.ref,er=Zs.set,AE=Zs.get,Rl=Zs.push,Ji=Zs.onValue,ks=Zs.update,VD=async(s,e)=>{try{const i=bc.ref(qD,e);return await bc.uploadBytes(i,s),await bc.getDownloadURL(i)}catch(i){return console.error("Upload failed",i),"https://via.placeholder.com/300?text=Upload+Failed"}},RE=async(s,e)=>{console.warn("Auth environment restricted. Using Mock Teacher for demo.");const i={uid:"teacher_demo_"+s.split("@")[0],displayName:e||"أستاذ تجريبي",email:s,photoURL:"https://api.dicebear.com/9.x/avataaars/svg?seed="+s,isAnonymous:!0};try{const a=Fe(Ge,`teachers/${i.uid}`);await er(a,{uid:i.uid,displayName:i.displayName,email:i.email,photoURL:i.photoURL,chatLocked:!1})}catch(a){console.warn("Could not sync mock user to DB. Continuing locally.",a)}return i},GD=async(s,e,i)=>{try{const a=await GC(Eu,s,e);await QC(a.user,{displayName:i,photoURL:`https://api.dicebear.com/9.x/avataaars/svg?seed=${i}`});const o=Fe(Ge,`teachers/${a.user.uid}`);return await er(o,{uid:a.user.uid,displayName:i,email:s,photoURL:a.user.photoURL,chatLocked:!1}),a.user}catch(a){if(a.code==="auth/unauthorized-domain"||a.code==="auth/operation-not-allowed")return RE(s,i);throw a}},FD=async(s,e)=>{try{return(await FC(Eu,s,e)).user}catch(i){if((i.code==="auth/unauthorized-domain"||i.code==="auth/operation-not-allowed"||i.code==="auth/user-not-found")&&i.code==="auth/unauthorized-domain")return RE(s,"أستاذ عائد");throw i}},YD=async()=>{await WC(Eu)};var ve=(s=>(s.TEACHER="TEACHER",s.STUDENT="STUDENT",s))(ve||{});/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QD=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),KD=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,a)=>a?a.toUpperCase():i.toLowerCase()),wv=s=>{const e=KD(s);return e.charAt(0).toUpperCase()+e.slice(1)},OE=(...s)=>s.filter((e,i,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===i).join(" ").trim(),XD=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WD={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $D=W.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:a,className:o="",children:c,iconNode:h,...f},m)=>W.createElement("svg",{ref:m,...WD,width:e,height:e,stroke:s,strokeWidth:a?Number(i)*24/Number(e):i,className:OE("lucide",o),...!c&&!XD(f)&&{"aria-hidden":"true"},...f},[...h.map(([_,v])=>W.createElement(_,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=(s,e)=>{const i=W.forwardRef(({className:a,...o},c)=>W.createElement($D,{ref:c,iconNode:e,className:OE(`lucide-${QD(wv(s))}`,`lucide-${s}`,a),...o}));return i.displayName=wv(s),i};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZD=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],lf=ge("arrow-right",ZD);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JD=[["path",{d:"M4.929 4.929 19.07 19.071",key:"196cmz"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Tv=ge("ban",JD);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ek=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],tk=ge("bell",ek);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nk=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Pa=ge("check",nk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ik=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],sk=ge("chevron-down",ik);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ak=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],of=ge("chevron-left",ak);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rk=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Cv=ge("circle-check-big",rk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lk=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1",key:"1ssd4o"}]],ok=ge("circle-stop",lk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ck=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],cf=ge("clipboard-list",ck);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uk=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Nv=ge("clock",uk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],hk=ge("dollar-sign",dk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],mk=ge("file-text",fk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pk=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],gk=ge("graduation-cap",pk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Av=ge("history",_k);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yk=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],vk=ge("layout-dashboard",yk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bk=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],Ek=ge("list",bk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],xk=ge("lock-open",Sk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Qc=ge("lock",wk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tk=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Ck=ge("log-out",Tk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nk=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],Rv=ge("message-square",Nk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ak=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]],Ov=ge("mic",Ak);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rk=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",key:"1miecu"}]],Iv=ge("paperclip",Rk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ok=[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],Ik=ge("pen-line",Ok);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dk=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],yl=ge("plus",Dk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kk=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Dv=ge("refresh-cw",kk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mk=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Uk=ge("save",Mk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jk=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Lk=ge("search",jk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zk=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Hk=ge("send",zk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bk=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Pk=ge("shield-alert",Bk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qk=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],uf=ge("star",qk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vk=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Gk=ge("trash-2",Vk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fk=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Yk=ge("trending-up",Fk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qk=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],kv=ge("triangle-alert",Qk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kk=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Mv=ge("user-check",Kk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xk=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Wk=ge("user",Xk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $k=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],df=ge("users",$k);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zk=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],ol=ge("wallet",Zk);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jk=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Pf=ge("x",Jk),eM=({teacherId:s,currentUserId:e,currentUserName:i,role:a})=>{const[o,c]=W.useState([]),[h,f]=W.useState(""),[m,_]=W.useState(!1),[v,b]=W.useState(!1),[E,M]=W.useState(!1),j=W.useRef(null),G=W.useRef(null),Y=W.useRef(null),ae=W.useRef([]);W.useEffect(()=>{const P=Fe(Ge,`chats/${s}/messages`),$=Ji(P,qe=>{const Ue=qe.val();if(Ue){const It=Object.keys(Ue).map(Je=>({id:Je,...Ue[Je]})).sort((Je,Et)=>Je.timestamp-Et.timestamp);c(It)}else c([])}),Ce=Fe(Ge,`teachers/${s}/chatLocked`),Ne=Ji(Ce,qe=>{_(!!qe.val())});return()=>{$(),Ne()}},[s]),W.useEffect(()=>{var P;(P=j.current)==null||P.scrollIntoView({behavior:"smooth"})},[o]);const le=async(P="text",$="",Ce)=>{if(m&&a===ve.STUDENT)return;let Ne="";if(Ce){b(!0);try{Ne=await VD(Ce,`chat/${s}/${Date.now()}_${Ce.name}`)}catch(Ue){console.error(Ue),b(!1);return}b(!1)}const qe={senderId:e,senderName:i,type:P,timestamp:Date.now(),isAdmin:a===ve.TEACHER};P==="text"&&$&&(qe.text=$),Ne&&(qe.mediaUrl=Ne);try{await Rl(Fe(Ge,`chats/${s}/messages`),qe),f("")}catch(Ue){console.error("Error sending message:",Ue)}},re=P=>{if(P.target.files&&P.target.files[0]){const $=P.target.files[0],Ce=$.type.startsWith("image/")?"image":$.type.startsWith("video/")?"video":"file";le(Ce,"",$)}},ue=async()=>{if(!(m&&a===ve.STUDENT))try{const P=await navigator.mediaDevices.getUserMedia({audio:!0}),$=new MediaRecorder(P);Y.current=$,ae.current=[],$.ondataavailable=Ce=>{Ce.data.size>0&&ae.current.push(Ce.data)},$.onstop=async()=>{const Ce=new Blob(ae.current,{type:"audio/webm"}),Ne=new File([Ce],"voice_message.webm",{type:"audio/webm"});await le("audio","",Ne),P.getTracks().forEach(qe=>qe.stop())},$.start(),M(!0)}catch(P){console.error("Error accessing microphone:",P),alert("لا يمكن الوصول للميكروفون")}},Ze=()=>{Y.current&&E&&(Y.current.stop(),M(!1))},H=async()=>{a===ve.TEACHER&&await ks(Fe(Ge,`teachers/${s}`),{chatLocked:!m})};return g.jsxs("div",{className:"flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative",children:[g.jsxs("div",{className:"bg-white p-4 border-b flex justify-between items-center shadow-sm z-10",children:[g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsx("div",{className:"w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600",children:m?g.jsx(Qc,{size:20}):g.jsx(xk,{size:20})}),g.jsxs("div",{children:[g.jsx("h2",{className:"font-bold text-gray-800",children:"غرفة المناقشة"}),g.jsx("p",{className:"text-xs text-gray-500 flex items-center gap-1",children:m?g.jsx("span",{className:"text-red-500",children:"المحادثة مغلقة مؤقتاً"}):g.jsx("span",{className:"text-green-500",children:"متاح للكتابة الآن"})})]})]}),a===ve.TEACHER&&g.jsx("button",{onClick:H,className:`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${m?"bg-red-50 text-red-600 hover:bg-red-100":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:m?"فتح المحادثة":"إغلاق المحادثة"})]}),g.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 bg-[#f0f2f5]",children:[o.map(P=>{const $=P.senderId===e;return g.jsx("div",{className:`flex ${$?"justify-end":"justify-start"}`,children:g.jsxs("div",{className:`max-w-[85%] md:max-w-[65%] relative group ${$?"items-end":"items-start"} flex flex-col`,children:[!$&&g.jsxs("span",{className:"text-[10px] font-bold text-gray-500 mb-1 mr-2 flex items-center gap-1",children:[P.senderName," ",P.isAdmin&&g.jsx("span",{className:"bg-indigo-100 text-indigo-700 px-1 rounded text-[9px]",children:"معلم"})]}),g.jsxs("div",{className:`p-3 md:p-4 shadow-sm ${$?"bg-indigo-600 text-white rounded-2xl rounded-tl-none":"bg-white text-gray-800 rounded-2xl rounded-tr-none"}`,children:[P.type==="text"&&g.jsx("p",{className:"text-sm md:text-base leading-relaxed break-words",children:P.text}),P.type==="image"&&g.jsx("div",{className:"rounded-xl overflow-hidden mb-1",children:g.jsx("img",{src:P.mediaUrl,alt:"img",className:"max-h-60 w-full object-cover cursor-pointer",onClick:()=>window.open(P.mediaUrl)})}),P.type==="audio"&&g.jsxs("div",{className:"flex items-center gap-2 min-w-[200px]",children:[g.jsx("div",{className:`p-2 rounded-full ${$?"bg-white/20":"bg-gray-100"}`,children:g.jsx(Ov,{size:16})}),g.jsx("audio",{controls:!0,src:P.mediaUrl,className:"h-8 w-full max-w-[200px]"})]}),P.type==="file"&&g.jsxs("a",{href:P.mediaUrl,target:"_blank",className:`flex items-center gap-3 p-3 rounded-xl ${$?"bg-white/10 hover:bg-white/20":"bg-gray-50 hover:bg-gray-100"} transition`,children:[g.jsx(Iv,{size:20}),g.jsx("span",{className:"underline decoration-dotted text-sm",children:"تحميل المرفق"})]}),g.jsx("span",{className:`text-[10px] block text-right mt-1 ${$?"text-indigo-200":"text-gray-400"}`,children:new Date(P.timestamp).toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})})]})]})},P.id)}),g.jsx("div",{ref:j})]}),g.jsx("div",{className:"p-4 bg-white border-t",children:m&&a===ve.STUDENT?g.jsxs("div",{className:"flex flex-col items-center justify-center py-4 text-gray-400 gap-2 bg-gray-50 rounded-2xl border border-dashed border-gray-200",children:[g.jsx(Qc,{size:24}),g.jsx("span",{className:"font-bold text-sm",children:"قام المعلم بإيقاف المحادثة مؤقتاً"})]}):g.jsxs("div",{className:"flex items-end gap-2",children:[g.jsx("input",{type:"file",ref:G,className:"hidden",onChange:re}),g.jsxs("div",{className:"flex gap-1 bg-gray-50 p-1 rounded-full border border-gray-200",children:[g.jsx("button",{onClick:()=>{var P;return(P=G.current)==null?void 0:P.click()},className:"p-2 text-gray-500 hover:bg-white hover:text-indigo-600 rounded-full transition hover:shadow-sm",disabled:v,children:g.jsx(Iv,{size:20})}),g.jsx("button",{onMouseDown:ue,onMouseUp:Ze,onTouchStart:ue,onTouchEnd:Ze,className:`p-2 rounded-full transition-all duration-300 ${E?"bg-red-500 text-white scale-110 shadow-lg shadow-red-200":"text-gray-500 hover:bg-white hover:text-red-500 hover:shadow-sm"}`,disabled:v,children:E?g.jsx(ok,{size:20}):g.jsx(Ov,{size:20})})]}),g.jsx("div",{className:"flex-1 relative",children:g.jsx("textarea",{value:h,onChange:P=>f(P.target.value),onKeyDown:P=>{P.key==="Enter"&&!P.shiftKey&&(P.preventDefault(),le("text",h))},placeholder:"اكتب رسالتك هنا...",className:"w-full bg-gray-50 border-gray-200 rounded-[1.5rem] px-5 py-3 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition resize-none max-h-32 min-h-[50px] outline-none",rows:1})}),g.jsx("button",{onClick:()=>h.trim()&&le("text",h),className:"p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none transform active:scale-90",disabled:!h.trim()&&!v,children:v?g.jsx("div",{className:"w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"}):g.jsx(Hk,{size:20,className:"ml-0.5 mt-0.5"})})]})})]})},tM=({teacherId:s,role:e,studentId:i,studentName:a})=>{const[o,c]=W.useState([]),[h,f]=W.useState("list"),[m,_]=W.useState(null),[v,b]=W.useState({}),[E,M]=W.useState(""),[j,G]=W.useState([]),[Y,ae]=W.useState(""),[le,re]=W.useState("multiple_choice"),[ue,Ze]=W.useState(5),[H,P]=W.useState(["","","",""]),[$,Ce]=W.useState(0),[Ne,qe]=W.useState({}),[Ue,It]=W.useState([]),[Je,Et]=W.useState(null),[I,V]=W.useState(0);W.useEffect(()=>{const O=Fe(Ge,`exams/${s}`);Ji(O,F=>{const Z=F.val();c(Z?Object.values(Z):[])})},[s]),W.useEffect(()=>{e===ve.STUDENT&&i&&o.length>0&&o.forEach(O=>{const F=Fe(Ge,`submissions/${O.id}/${i}`);Ji(F,Z=>{Z.exists()&&b(ce=>({...ce,[O.id]:Z.val()}))})})},[e,i,o]);const J=()=>{if(!Y)return alert("الرجاء كتابة نص السؤال");if(le==="multiple_choice"&&H.some(F=>!F.trim()))return alert("الرجاء ملء جميع الاختيارات");const O={id:Math.random().toString(36).substr(2,9),text:Y,type:le,points:ue,options:le==="multiple_choice"?H:void 0,correctAnswer:le==="multiple_choice"?H[$]:void 0};G([...j,O]),ae(""),P(["","","",""]),Ce(0)},we=O=>{const F=[...j];F.splice(O,1),G(F)},Ie=async()=>{if(!E||j.length===0)return alert("الرجاء إضافة عنوان وأسئلة للامتحان");const F=Rl(Fe(Ge,`exams/${s}`)).key,Z={id:F,title:E,teacherId:s,createdAt:Date.now(),questions:j,isActive:!0};await er(Fe(Ge,`exams/${s}/${F}`),Z),f("list"),M(""),G([])},w=async()=>{if(!m||!i)return;let O=0;m.questions.forEach(Te=>{Te.type==="multiple_choice"&&Ne[Te.id]===Te.correctAnswer&&(O+=Te.points)});const ce={id:Rl(Fe(Ge,`submissions/${m.id}`)).key,examId:m.id,studentId:i,studentName:a||"Unknown",answers:Ne,score:O,graded:!1,submittedAt:Date.now()};await er(Fe(Ge,`submissions/${m.id}/${i}`),ce),f("list"),alert("تم إرسال الإجابات بنجاح!")},L=async O=>{_(O);const F=Fe(Ge,`submissions/${O.id}`),Z=await AE(F);Z.exists()?It(Object.values(Z.val())):It([]),f("results")},q=O=>{Et(O),V(O.score||0),f("grading")},Q=async()=>{!Je||!m||(await ks(Fe(Ge,`submissions/${m.id}/${Je.studentId}`),{score:I,graded:!0}),alert("تم رصد الدرجة بنجاح"),f("results"),L(m))};return h==="create"&&e===ve.TEACHER?g.jsxs("div",{className:"bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-4xl mx-auto",children:[g.jsxs("div",{className:"flex justify-between items-center mb-6",children:[g.jsxs("h2",{className:"text-2xl font-bold text-gray-900 flex items-center gap-3",children:[g.jsx("div",{className:"bg-indigo-100 p-2 rounded-xl text-indigo-600",children:g.jsx(Ik,{size:24})}),"إنشاء امتحان جديد"]}),g.jsx("button",{onClick:()=>f("list"),className:"text-gray-400 hover:text-gray-600 px-4",children:"إلغاء"})]}),g.jsxs("div",{className:"mb-8",children:[g.jsx("input",{className:"w-full text-3xl font-bold border-b-2 border-gray-100 py-3 mb-2 focus:border-indigo-500 outline-none transition-colors placeholder-gray-300",placeholder:"عنوان الامتحان هنا",value:E,onChange:O=>M(O.target.value)}),g.jsx("p",{className:"text-sm text-gray-400",children:"قم بإضافة الأسئلة أدناه. يمكنك المزج بين الأسئلة المقالية والاختيارات."})]}),g.jsxs("div",{className:"bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden mb-8 shadow-inner",children:[g.jsxs("div",{className:"bg-gray-100/50 p-4 border-b border-gray-200 flex justify-between items-center",children:[g.jsxs("span",{className:"font-bold text-gray-600 flex items-center gap-2",children:[g.jsx(yl,{size:16})," إضافة سؤال"]}),g.jsxs("div",{className:"flex gap-2",children:[g.jsxs("select",{value:le,onChange:O=>re(O.target.value),className:"p-2 border-none rounded-lg bg-white shadow-sm text-sm font-bold text-gray-700 focus:ring-0",children:[g.jsx("option",{value:"multiple_choice",children:"اختيارات متعددة"}),g.jsx("option",{value:"essay",children:"سؤال مقالي"})]}),g.jsxs("div",{className:"flex items-center gap-2 bg-white px-2 rounded-lg shadow-sm",children:[g.jsx("span",{className:"text-xs text-gray-400 font-bold",children:"درجات:"}),g.jsx("input",{type:"number",value:ue,onChange:O=>Ze(Number(O.target.value)),className:"w-12 p-1 text-center font-bold outline-none"})]})]})]}),g.jsxs("div",{className:"p-6",children:[g.jsx("input",{value:Y,onChange:O=>ae(O.target.value),className:"w-full p-4 border border-gray-200 rounded-xl mb-6 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-white",placeholder:"اكتب نص السؤال هنا..."}),le==="multiple_choice"&&g.jsxs("div",{className:"space-y-3 bg-white p-4 rounded-xl border border-gray-200",children:[g.jsx("p",{className:"text-xs font-bold text-gray-400 mb-2",children:"خيارات الإجابة (حدد الصحيحة)"}),H.map((O,F)=>g.jsxs("div",{className:`flex items-center gap-3 p-2 rounded-lg border ${$===F?"border-green-500 bg-green-50":"border-gray-100"}`,children:[g.jsx("input",{type:"radio",name:"correct_opt",checked:$===F,onChange:()=>Ce(F),className:"w-5 h-5 text-green-600 accent-green-600 cursor-pointer"}),g.jsx("input",{value:O,onChange:Z=>{const ce=[...H];ce[F]=Z.target.value,P(ce)},placeholder:`الاختيار ${F+1}`,className:"flex-1 bg-transparent outline-none text-sm font-medium"})]},F))]}),g.jsxs("button",{onClick:J,className:"w-full mt-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition font-bold flex items-center justify-center gap-2",children:[g.jsx(yl,{size:18})," إدراج السؤال في الامتحان"]})]})]}),g.jsxs("div",{className:"space-y-4 mb-8",children:[j.length>0&&g.jsxs("h3",{className:"font-bold text-gray-700",children:["معاينة الأسئلة (",j.length,")"]}),j.map((O,F)=>{var Z;return g.jsxs("div",{className:"p-5 border border-gray-100 rounded-2xl bg-white shadow-sm relative group hover:border-indigo-100 transition",children:[g.jsx("button",{onClick:()=>we(F),className:"absolute left-4 top-4 text-gray-300 hover:text-red-500 transition",children:g.jsx(Gk,{size:18})}),g.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[g.jsx("span",{className:"bg-indigo-600 text-white w-6 h-6 rounded flex items-center justify-center text-xs font-bold mt-1",children:F+1}),g.jsxs("div",{children:[g.jsx("p",{className:"font-bold text-lg text-gray-800",children:O.text}),g.jsxs("span",{className:"text-xs text-gray-400 font-mono",children:["(",O.points," درجات) • ",O.type==="multiple_choice"?"اختياري":"مقالي"]})]})]}),O.type==="multiple_choice"&&g.jsx("div",{className:"grid grid-cols-2 gap-2 pr-9",children:(Z=O.options)==null?void 0:Z.map((ce,Te)=>g.jsx("div",{className:`px-3 py-2 rounded-lg text-sm border ${ce===O.correctAnswer?"bg-green-50 border-green-100 text-green-700 font-bold":"bg-gray-50 border-gray-50 text-gray-500"}`,children:ce},Te))})]},O.id)})]}),g.jsx("div",{className:"flex justify-end border-t pt-6",children:g.jsxs("button",{onClick:Ie,className:"px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 transition font-bold flex items-center gap-2",children:[g.jsx(Uk,{size:20})," حفظ ونشر الامتحان"]})})]}):h==="take"&&m?g.jsxs("div",{className:"bg-white min-h-[600px] rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col",children:[g.jsxs("div",{className:"bg-slate-900 text-white p-6 flex justify-between items-center",children:[g.jsxs("div",{children:[g.jsx("h2",{className:"text-2xl font-bold",children:m.title}),g.jsx("p",{className:"text-slate-400 text-sm",children:"يرجى الإجابة بدقة، لا يمكنك التعديل بعد التسليم."})]}),g.jsx("div",{className:"flex gap-4",children:g.jsxs("div",{className:"text-center",children:[g.jsx("span",{className:"block text-xs text-slate-500 uppercase",children:"عدد الأسئلة"}),g.jsx("span",{className:"font-mono text-xl font-bold",children:m.questions.length})]})})]}),g.jsx("div",{className:"flex-1 overflow-y-auto p-8 bg-gray-50",children:g.jsx("div",{className:"max-w-3xl mx-auto space-y-12",children:m.questions.map((O,F)=>{var Z;return g.jsxs("div",{className:"bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative",children:[g.jsxs("span",{className:"absolute -right-4 top-8 bg-indigo-600 text-white px-4 py-1 rounded-l-full font-bold shadow-md",children:["سؤال ",F+1]}),g.jsx("h3",{className:"font-bold text-xl text-gray-800 mt-6 mb-6 leading-relaxed",children:O.text}),O.type==="multiple_choice"?g.jsx("div",{className:"space-y-3",children:(Z=O.options)==null?void 0:Z.map(ce=>g.jsxs("label",{className:`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200 border-2 ${Ne[O.id]===ce?"border-indigo-500 bg-indigo-50/50":"border-gray-100 hover:border-gray-200 hover:bg-gray-50"}`,children:[g.jsx("div",{className:`w-6 h-6 rounded-full border-2 flex items-center justify-center ${Ne[O.id]===ce?"border-indigo-600":"border-gray-300"}`,children:Ne[O.id]===ce&&g.jsx("div",{className:"w-3 h-3 bg-indigo-600 rounded-full"})}),g.jsx("input",{type:"radio",name:O.id,value:ce,onChange:Te=>qe({...Ne,[O.id]:Te.target.value}),className:"hidden"}),g.jsx("span",{className:`font-medium text-lg ${Ne[O.id]===ce?"text-indigo-900":"text-gray-600"}`,children:ce})]},ce))}):g.jsx("textarea",{className:"w-full p-5 border-2 border-gray-100 rounded-2xl focus:border-indigo-500 focus:ring-0 outline-none h-40 transition bg-gray-50 focus:bg-white resize-none text-lg",placeholder:"اكتب إجابتك هنا بالتفصيل...",onChange:ce=>qe({...Ne,[O.id]:ce.target.value})})]},O.id)})})}),g.jsx("div",{className:"p-6 bg-white border-t border-gray-100 flex justify-center",children:g.jsx("button",{onClick:w,className:"px-12 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl text-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition transform w-full md:w-auto",children:"تسليم الامتحان وإنهاء"})})]}):h==="grading"&&m&&Je?g.jsxs("div",{className:"bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100",children:[g.jsxs("div",{className:"bg-gray-900 text-white p-8 flex justify-between items-center",children:[g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center gap-3 mb-1",children:[g.jsx("button",{onClick:()=>f("results"),className:"p-1 hover:bg-white/20 rounded-lg transition",children:g.jsx(lf,{size:20})}),g.jsx("h2",{className:"text-2xl font-bold",children:"تصحيح ورقة إجابة"})]}),g.jsxs("p",{className:"text-gray-400 mr-10",children:[Je.studentName," - ",m.title]})]}),g.jsxs("div",{className:"flex items-center gap-4 bg-white/10 p-2 rounded-2xl",children:[g.jsxs("div",{className:"px-4",children:[g.jsx("span",{className:"block text-[10px] uppercase tracking-wider text-gray-400 font-bold",children:"الدرجة النهائية"}),g.jsx("input",{type:"number",value:I,onChange:O=>V(Number(O.target.value)),className:"bg-transparent text-3xl font-bold text-green-400 w-24 outline-none text-center font-mono"})]}),g.jsx("button",{onClick:Q,className:"bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-green-900/20",children:"اعتماد الدرجة"})]})]}),g.jsx("div",{className:"p-8 space-y-8 bg-gray-50/50 max-h-[70vh] overflow-y-auto",children:m.questions.map((O,F)=>{const Z=Je.answers[O.id],ce=O.type==="multiple_choice"&&Z===O.correctAnswer;return g.jsxs("div",{className:"bg-white p-8 rounded-3xl shadow-sm border border-gray-100",children:[g.jsxs("div",{className:"flex justify-between mb-6 pb-4 border-b border-gray-50",children:[g.jsxs("h3",{className:"font-bold text-xl text-gray-800",children:["س",F+1,": ",O.text]}),g.jsxs("span",{className:"bg-gray-100 px-3 py-1 rounded-lg text-sm font-bold text-gray-600 h-fit",children:[O.points," درجات"]})]}),g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8",children:[g.jsxs("div",{className:`p-6 rounded-2xl border-2 relative overflow-hidden ${ce?"bg-green-50/50 border-green-200":O.type==="multiple_choice"?"bg-red-50/50 border-red-200":"bg-blue-50/50 border-blue-200"}`,children:[g.jsx("div",{className:"absolute top-0 left-0 px-3 py-1 rounded-br-xl text-xs font-bold uppercase tracking-wider bg-white/50 backdrop-blur",children:"إجابة الطالب"}),g.jsx("p",{className:"font-bold text-lg text-gray-800 mt-4 leading-relaxed",children:Z||g.jsx("span",{className:"text-gray-400 italic font-normal",children:"لم يجب الطالب"})}),O.type==="multiple_choice"&&g.jsx("div",{className:`absolute bottom-4 left-4 ${ce?"text-green-600":"text-red-500"}`,children:ce?g.jsx(Cv,{size:24}):g.jsx(Pf,{size:24})})]}),g.jsxs("div",{className:"p-6 rounded-2xl border border-gray-200 bg-gray-50 relative",children:[g.jsx("div",{className:"absolute top-0 left-0 px-3 py-1 rounded-br-xl text-xs font-bold uppercase tracking-wider bg-gray-200 text-gray-600",children:"النموذج"}),O.type==="multiple_choice"?g.jsx("p",{className:"font-bold text-lg text-green-700 mt-4",children:O.correctAnswer}):g.jsxs("div",{className:"mt-4",children:[g.jsx("p",{className:"text-gray-500 text-sm italic mb-2",children:"سؤال مقالي - تقدير المعلم:"}),g.jsx("p",{className:"text-gray-800",children:"يرجى مراجعة الإجابة وتقدير الدرجة المناسبة."})]})]})]})]},O.id)})})]}):h==="results"&&m&&e===ve.TEACHER?g.jsxs("div",{className:"bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 min-h-[600px]",children:[g.jsxs("div",{className:"flex justify-between items-center mb-8",children:[g.jsxs("div",{children:[g.jsx("h2",{className:"text-2xl font-bold text-gray-900",children:"نتائج الطلاب"}),g.jsx("p",{className:"text-gray-400 font-medium mt-1",children:m.title})]}),g.jsxs("button",{onClick:()=>f("list"),className:"bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold transition flex items-center gap-2",children:[g.jsx(lf,{size:18})," عودة"]})]}),g.jsxs("div",{className:"grid gap-4",children:[Ue.length===0&&g.jsxs("div",{className:"text-center py-24 text-gray-300 flex flex-col items-center",children:[g.jsx("div",{className:"w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4",children:g.jsx(Ek,{size:32})}),g.jsx("p",{className:"text-lg font-medium",children:"لا توجد تسليمات حتى الآن"})]}),Ue.map(O=>g.jsxs("div",{className:"group border border-gray-100 p-5 rounded-2xl flex justify-between items-center hover:border-indigo-200 hover:shadow-lg transition-all duration-300 bg-white",children:[g.jsxs("div",{className:"flex items-center gap-5",children:[g.jsx("div",{className:`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-sm ${O.graded?"bg-emerald-100 text-emerald-700":"bg-amber-100 text-amber-700"}`,children:O.score}),g.jsxs("div",{children:[g.jsx("p",{className:"font-bold text-lg text-gray-800 group-hover:text-indigo-600 transition",children:O.studentName}),g.jsxs("p",{className:"text-xs text-gray-400 flex items-center gap-1 font-mono mt-1",children:[g.jsx(Nv,{size:12})," ",new Date(O.submittedAt).toLocaleDateString("ar-EG")," ",new Date(O.submittedAt).toLocaleTimeString("ar-EG")]})]})]}),O.graded?g.jsxs("button",{onClick:()=>q(O),className:"text-emerald-600 px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition flex items-center gap-2 font-bold text-sm border border-transparent hover:border-emerald-100",children:[g.jsx(Cv,{size:18})," تم التصحيح"]}):g.jsx("button",{onClick:()=>q(O),className:"bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg shadow-slate-200 hover:bg-black transition font-bold text-sm transform active:scale-95",children:"تصحيح الآن"})]},O.id))]})]}):g.jsxs("div",{className:"space-y-8",children:[e===ve.TEACHER&&g.jsx("div",{className:"flex justify-end",children:g.jsxs("button",{onClick:()=>f("create"),className:"bg-slate-900 text-white px-6 py-3 rounded-2xl hover:bg-black transition flex items-center gap-3 shadow-lg shadow-slate-500/20 font-bold transform active:scale-95",children:[g.jsx(yl,{size:20})," إضافة امتحان جديد"]})}),g.jsx("div",{className:"grid gap-6 md:grid-cols-2 lg:grid-cols-3",children:o.map(O=>g.jsxs("div",{className:"group bg-white rounded-[2rem] shadow-sm hover:shadow-2xl border border-gray-100 hover:border-indigo-100 overflow-hidden transition-all duration-300 relative",children:[g.jsxs("div",{className:"h-32 bg-gradient-to-br from-indigo-600 to-purple-700 p-6 flex flex-col justify-between text-white relative overflow-hidden",children:[g.jsx("div",{className:"absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"}),g.jsx("div",{className:"relative z-10",children:g.jsxs("span",{className:"bg-white/20 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full border border-white/10",children:[O.questions.length," أسئلة"]})}),g.jsxs("div",{className:"relative z-10 flex justify-between items-end",children:[g.jsx("div",{className:"bg-white/20 p-2 rounded-xl backdrop-blur-md",children:g.jsx(mk,{size:24})}),g.jsx("span",{className:"text-indigo-200 text-xs font-mono opacity-80",children:new Date(O.createdAt).toLocaleDateString("ar-EG")})]})]}),g.jsxs("div",{className:"p-6",children:[g.jsx("h3",{className:"font-bold text-xl mb-2 text-gray-900 leading-tight group-hover:text-indigo-600 transition",children:O.title}),g.jsx("div",{className:"mt-6",children:e===ve.TEACHER?g.jsxs("button",{onClick:()=>L(O),className:"w-full py-3 rounded-xl font-bold text-sm border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 transition flex items-center justify-center gap-2",children:["النتائج والدرجات ",g.jsx(sk,{size:16})]}):v[O.id]?g.jsx("div",{className:`p-4 rounded-2xl text-center border ${v[O.id].graded?"bg-emerald-50 border-emerald-100":"bg-amber-50 border-amber-100"}`,children:v[O.id].graded?g.jsxs("div",{className:"text-emerald-700 font-bold flex flex-col items-center",children:[g.jsx("span",{className:"text-4xl mb-1",children:v[O.id].score}),g.jsx("span",{className:"text-[10px] uppercase tracking-widest opacity-75",children:"الدرجة النهائية"})]}):g.jsxs("div",{className:"text-amber-700 font-medium flex flex-col items-center gap-2 py-2",children:[g.jsx(Nv,{size:24,className:"opacity-50 animate-pulse"}),g.jsx("span",{className:"text-sm",children:"جاري التصحيح..."})]})}):g.jsxs("button",{onClick:()=>{_(O),f("take")},className:"w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-black transition flex items-center justify-center gap-2 transform active:scale-95",children:["ابدأ الامتحان ",g.jsx(lf,{size:18})]})})]})]},O.id))})]})},nM=()=>{var ea;const[s,e]=W.useState(null),[i,a]=W.useState(null),[o,c]=W.useState("dashboard"),[h,f]=W.useState(!1),[m,_]=W.useState(""),[v,b]=W.useState(""),[E,M]=W.useState(""),[j,G]=W.useState(""),[Y,ae]=W.useState(""),[le,re]=W.useState(""),[ue,Ze]=W.useState([]),[H,P]=W.useState(null),[$,Ce]=W.useState([]),[Ne,qe]=W.useState(new Date().toISOString().split("T")[0]),[Ue,It]=W.useState({}),[Je,Et]=W.useState(""),[I,V]=W.useState(!1),[J,we]=W.useState(null);W.useEffect(()=>{const k=Eu.onAuthStateChanged(async ee=>{if(ee)e(ee),a(ve.TEACHER),localStorage.removeItem("nizam_teacher_mock");else{const De=localStorage.getItem("nizam_teacher_mock");if(De){e(JSON.parse(De)),a(ve.TEACHER);return}const it=localStorage.getItem("nizam_student");if(it){const St=JSON.parse(it);P(St),a(ve.STUDENT),ae(St.teacherId)}else e(null),a(null)}});return()=>k()},[]),W.useEffect(()=>{if(!s&&!i){const k=Fe(Ge,"teachers");Ji(k,ee=>{const De=ee.val();De&&Ze(Object.values(De))})}},[s,i]),W.useEffect(()=>{if(s&&i===ve.TEACHER){const k=Fe(Ge,`students/${s.uid}`);Ji(k,De=>{const it=De.val();Ce(it?Object.values(it):[])});const ee=Fe(Ge,`attendance/${s.uid}`);Ji(ee,De=>{const it=De.val();It(it||{})})}},[s,i]),W.useEffect(()=>{if(i===ve.STUDENT&&H){const k=Fe(Ge,`students/${H.teacherId}/${H.id}`);Ji(k,ee=>{if(ee.exists()){const De=ee.val();P(De);const it=JSON.parse(localStorage.getItem("nizam_student")||"{}");localStorage.setItem("nizam_student",JSON.stringify({...it,...De}))}})}},[i,H==null?void 0:H.teacherId,H==null?void 0:H.id]);const Ie=async()=>{if(!m||!v)return alert("يرجى إدخال البيانات");try{let k;h?k=await GD(m,v,E):k=await FD(m,v),k&&(e(k),a(ve.TEACHER),k.isAnonymous&&localStorage.setItem("nizam_teacher_mock",JSON.stringify(k)),c("dashboard"))}catch(k){console.error(k),alert("فشل تسجيل الدخول")}},w=async()=>{if(!j||!Y||!le)return alert("يرجى ملء جميع البيانات");try{const k=Fe(Ge,`students/${Y}`),ee=await AE(k);let De=!1;ee.exists()&&ee.forEach(it=>{const St=it.val();St.code===le&&(De=!0,St.name!==j&&ks(Fe(Ge,`students/${Y}/${St.id}`),{name:j}),P({...St,name:j}),a(ve.STUDENT),localStorage.setItem("nizam_student",JSON.stringify({...St,name:j})),c("exams"))}),De||alert("كود التفعيل غير صحيح")}catch(k){console.error(k),alert("حدث خطأ")}},L=async()=>{if(!s)return;const k=Math.floor(1e5+Math.random()*9e5).toString(),ee=Rl(Fe(Ge,`students/${s.uid}`)),De={id:ee.key,name:"طالب جديد",teacherId:s.uid,code:k,hasPaid:!1,paymentStatus:"unpaid",rating:0};await er(ee,De)},q=async(k,ee)=>{if(!s)return;if(ee==="paid"&&k.paymentStatus!=="paid"){const it={id:Math.random().toString(36).substr(2,9),date:new Date().toISOString(),timestamp:Date.now(),adminName:s.displayName,status:"paid"};await Rl(Fe(Ge,`students/${s.uid}/${k.id}/paymentHistory`),it)}const De={paymentStatus:ee,hasPaid:ee==="paid"};ee==="paid"&&(De.reviewRequested=!1),await ks(Fe(Ge,`students/${s.uid}/${k.id}`),De)},Q=async(k,ee)=>{s&&await ks(Fe(Ge,`students/${s.uid}/${k.id}`),{rating:ee})},O=async(k,ee)=>{s&&await er(Fe(Ge,`attendance/${s.uid}/${Ne}/${k}`),{status:ee})},F=async()=>{if(H){V(!0);try{await ks(Fe(Ge,`students/${H.teacherId}/${H.id}`),{reviewRequested:!0}),alert("تم إرسال الطلب للأستاذ للمراجعة")}catch{alert("حدث خطأ")}V(!1)}},Z=()=>{YD(),localStorage.removeItem("nizam_teacher_mock"),localStorage.removeItem("nizam_student"),e(null),a(null),P(null),window.location.reload()},ce=W.useMemo(()=>$.filter(k=>k.name.toLowerCase().includes(Je.toLowerCase())),[$,Je]),Te=W.useMemo(()=>$.filter(k=>k.reviewRequested).length,[$]),Lt=W.useMemo(()=>{const k=$.length,ee=$.filter(St=>St.paymentStatus==="paid"||St.hasPaid).length,De=$.filter(St=>St.paymentStatus==="locked").length,it=Object.values(Ue[Ne]||{}).filter(St=>St.status==="present").length;return{total:k,paid:ee,locked:De,presentToday:it}},[$,Ue,Ne]),Js=()=>{if(!J)return null;const k=J.paymentHistory?Object.values(J.paymentHistory).sort((ee,De)=>De.timestamp-ee.timestamp):[];return g.jsx("div",{className:"fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4",onClick:()=>we(null),children:g.jsxs("div",{className:"bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-white/20 transform transition-all scale-100",onClick:ee=>ee.stopPropagation(),children:[g.jsxs("div",{className:"bg-slate-900 text-white p-6 flex justify-between items-center",children:[g.jsxs("h3",{className:"font-bold text-lg flex items-center gap-3",children:[g.jsx(Av,{size:20})," سجل مدفوعات: ",J.name]}),g.jsx("button",{onClick:()=>we(null),className:"hover:bg-white/10 p-1 rounded-full transition",children:g.jsx(Pf,{size:24})})]}),g.jsx("div",{className:"p-0 max-h-96 overflow-y-auto bg-gray-50",children:k.length===0?g.jsxs("div",{className:"p-12 text-center text-gray-400",children:[g.jsx(ol,{size:48,className:"mx-auto mb-4 opacity-20"}),g.jsx("p",{className:"font-medium",children:"لا يوجد سجل مدفوعات سابق"})]}):g.jsxs("table",{className:"w-full text-sm text-right",children:[g.jsx("thead",{className:"bg-gray-100 text-gray-500 sticky top-0 border-b border-gray-200",children:g.jsxs("tr",{children:[g.jsx("th",{className:"p-4 font-bold",children:"التاريخ"}),g.jsx("th",{className:"p-4 font-bold",children:"الحالة"}),g.jsx("th",{className:"p-4 font-bold",children:"المسؤول"})]})}),g.jsx("tbody",{className:"divide-y divide-gray-100",children:k.map(ee=>g.jsxs("tr",{className:"hover:bg-white transition",children:[g.jsx("td",{className:"p-4 text-gray-800 font-mono dir-ltr text-right",children:new Date(ee.timestamp).toLocaleDateString("ar-EG")}),g.jsx("td",{className:"p-4",children:g.jsx("span",{className:"text-emerald-700 font-bold text-xs bg-emerald-100 px-3 py-1 rounded-full shadow-sm",children:"تم الدفع"})}),g.jsx("td",{className:"p-4 text-gray-600 font-medium",children:ee.adminName})]},ee.id))})]})})]})})};return i?i===ve.STUDENT&&(H==null?void 0:H.paymentStatus)==="locked"?g.jsxs("div",{className:"min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden",children:[g.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/40 to-slate-900 z-0"}),g.jsxs("div",{className:"z-10 bg-white/10 backdrop-blur-xl rounded-[2rem] p-12 shadow-2xl max-w-lg w-full border border-white/10 relative",children:[g.jsx("div",{className:"absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-red-500 rounded-3xl rotate-45 flex items-center justify-center shadow-2xl shadow-red-500/50 border-4 border-slate-900",children:g.jsx(Qc,{className:"text-white -rotate-45",size:40})}),g.jsx("h1",{className:"text-4xl font-bold text-white mb-4 mt-8",children:"الحساب مغلق"}),g.jsx("div",{className:"bg-red-500/10 rounded-xl p-4 mb-8 border border-red-500/20",children:g.jsxs("p",{className:"text-red-200 text-lg font-medium",children:["أهلاً ",H.name,"، نعتذر منك ولكن تم إيقاف الحساب مؤقتاً لعدم سداد المصروفات."]})}),g.jsx("button",{onClick:F,disabled:H.reviewRequested||I,className:`w-full py-4 rounded-2xl font-bold text-lg transition flex items-center justify-center gap-3 mb-6
                    ${H.reviewRequested?"bg-yellow-500/20 text-yellow-200 border border-yellow-500/30 cursor-not-allowed":"bg-gradient-to-r from-primary to-indigo-600 text-white shadow-lg hover:shadow-indigo-500/50 hover:scale-[1.02] transform"}`,children:H.reviewRequested?g.jsxs(g.Fragment,{children:[g.jsx(Dv,{className:"animate-spin",size:24})," تم إرسال الطلب للمراجعة"]}):g.jsxs(g.Fragment,{children:[g.jsx(Pa,{size:24})," لقد قمت بالدفع، أعد التفعيل"]})}),g.jsx("button",{onClick:Z,className:"text-slate-400 hover:text-white transition text-sm font-medium",children:"تسجيل خروج آمن"})]})]}):g.jsxs("div",{className:"min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans overflow-hidden",dir:"rtl",children:[g.jsx(Js,{}),g.jsxs("aside",{className:"bg-slate-900 w-full md:w-72 flex flex-col shrink-0 z-30 shadow-2xl",children:[g.jsxs("div",{className:"p-6 flex flex-col items-center bg-slate-950/50 border-b border-slate-800",children:[g.jsxs("div",{className:"relative group cursor-pointer",children:[g.jsx("div",{className:"absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"}),g.jsx("div",{className:"relative w-20 h-20 rounded-full bg-slate-900 p-1",children:g.jsx("img",{src:i===ve.TEACHER?s.photoURL:`https://api.dicebear.com/9.x/avataaars/svg?seed=${H==null?void 0:H.name}`,alt:"profile",className:"w-full h-full object-cover rounded-full"})})]}),g.jsx("h2",{className:"font-bold text-lg text-white mt-4 text-center",children:i===ve.TEACHER?s.displayName:H==null?void 0:H.name}),g.jsx("span",{className:"text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase mt-1",children:i===ve.TEACHER?"Admin / Teacher":"Student Portal"})]}),g.jsx("nav",{className:"flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar",children:i===ve.TEACHER?g.jsx(g.Fragment,{children:[{id:"dashboard",label:"الرئيسية",icon:vk},{id:"students",label:"إدارة الطلاب",icon:df},{id:"attendance",label:"سجل الحضور",icon:Mv},{id:"payments",label:"المالية",icon:ol,alert:Te>0},{id:"exams",label:"الامتحانات",icon:cf},{id:"chat",label:"غرفة التواصل",icon:Rv}].map(k=>g.jsxs("button",{onClick:()=>c(k.id),className:`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden
                  ${o===k.id?"bg-primary text-white shadow-lg shadow-primary/20 font-bold":"text-slate-400 hover:bg-slate-800 hover:text-white"}`,children:[g.jsx(k.icon,{size:22,className:`transition-transform duration-300 ${o===k.id?"scale-110":"group-hover:scale-110"}`}),g.jsx("span",{className:"relative z-10",children:k.label}),k.alert&&g.jsxs("span",{className:"absolute left-4 flex h-3 w-3",children:[g.jsx("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"}),g.jsx("span",{className:"relative inline-flex rounded-full h-3 w-3 bg-red-500"})]})]},k.id))}):g.jsxs(g.Fragment,{children:[g.jsxs("button",{onClick:()=>c("exams"),className:`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${o==="exams"?"bg-primary text-white shadow-lg shadow-primary/20":"text-slate-400 hover:bg-slate-800 hover:text-white"}`,children:[g.jsx(cf,{size:22})," ",g.jsx("span",{children:"الامتحانات والواجبات"})]}),g.jsxs("button",{onClick:()=>c("chat"),className:`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${o==="chat"?"bg-primary text-white shadow-lg shadow-primary/20":"text-slate-400 hover:bg-slate-800 hover:text-white"}`,children:[g.jsx(Rv,{size:22})," ",g.jsx("span",{children:"تواصل مع المعلم"})]})]})}),g.jsx("div",{className:"p-4 border-t border-slate-800 bg-slate-950",children:g.jsxs("button",{onClick:Z,className:"w-full flex items-center gap-3 px-5 py-3 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white rounded-xl transition-all duration-300 font-bold group",children:[g.jsx(Ck,{size:20,className:"group-hover:-translate-x-1 transition-transform"})," ",g.jsx("span",{children:"تسجيل خروج"})]})})]}),g.jsxs("main",{className:"flex-1 overflow-y-auto h-screen bg-gray-50 relative",children:[g.jsx("div",{className:"h-48 bg-gradient-to-r from-slate-900 to-indigo-900 absolute top-0 left-0 right-0 z-0"}),g.jsxs("div",{className:"relative z-10 p-6 md:p-10 max-w-7xl mx-auto",children:[g.jsxs("div",{className:"mb-8 text-white flex justify-between items-end",children:[g.jsxs("div",{children:[g.jsxs("h1",{className:"text-3xl font-bold mb-1",children:["مرحباً، ",i===ve.TEACHER?(ea=s==null?void 0:s.displayName)==null?void 0:ea.split(" ")[0]:H==null?void 0:H.name.split(" ")[0]," 👋"]}),g.jsx("p",{className:"text-indigo-200 text-sm opacity-80",children:new Date().toLocaleDateString("ar-EG",{weekday:"long",year:"numeric",month:"long",day:"numeric"})})]}),i===ve.STUDENT&&g.jsxs("div",{className:`px-4 py-2 rounded-full font-bold text-sm backdrop-blur-md bg-white/20 border border-white/20 flex items-center gap-2 ${(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"text-emerald-300":"text-red-300"}`,children:[g.jsx(ol,{size:16})," ",(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"حساب مفعل":"اشتراك غير مدفوع"]})]}),i===ve.TEACHER&&o==="dashboard"&&g.jsxs("div",{className:"space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500",children:[g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[g.jsxs("div",{className:"bg-white p-6 rounded-3xl shadow-lg shadow-indigo-100 border border-white relative overflow-hidden",children:[g.jsx("div",{className:"absolute right-0 top-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-8 -mt-8"}),g.jsxs("div",{className:"relative",children:[g.jsx("p",{className:"text-gray-500 text-sm font-bold mb-2",children:"إجمالي الطلاب"}),g.jsx("h3",{className:"text-4xl font-bold text-gray-800 mb-2",children:Lt.total}),g.jsxs("div",{className:"flex items-center gap-1 text-green-500 text-xs font-bold bg-green-50 w-fit px-2 py-1 rounded-full",children:[g.jsx(Yk,{size:12})," نشطين"]})]}),g.jsx("div",{className:"absolute left-6 top-6 p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-300",children:g.jsx(df,{size:24})})]}),g.jsxs("div",{className:"bg-white p-6 rounded-3xl shadow-lg shadow-emerald-100 border border-white relative overflow-hidden",children:[g.jsx("div",{className:"absolute right-0 top-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-8 -mt-8"}),g.jsxs("div",{className:"relative",children:[g.jsx("p",{className:"text-gray-500 text-sm font-bold mb-2",children:"المدفوعات هذا الشهر"}),g.jsxs("h3",{className:"text-4xl font-bold text-gray-800 mb-2",children:[Lt.paid," ",g.jsxs("span",{className:"text-lg text-gray-400",children:["/ ",Lt.total]})]}),g.jsx("div",{className:"w-full bg-gray-100 h-2 rounded-full mt-2 overflow-hidden",children:g.jsx("div",{className:"bg-emerald-500 h-full rounded-full transition-all duration-1000",style:{width:`${Lt.paid/(Lt.total||1)*100}%`}})})]}),g.jsx("div",{className:"absolute left-6 top-6 p-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-300",children:g.jsx(hk,{size:24})})]}),g.jsxs("div",{className:"bg-white p-6 rounded-3xl shadow-lg shadow-blue-100 border border-white relative overflow-hidden",children:[g.jsx("div",{className:"absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8"}),g.jsxs("div",{className:"relative",children:[g.jsx("p",{className:"text-gray-500 text-sm font-bold mb-2",children:"الحضور اليوم"}),g.jsx("h3",{className:"text-4xl font-bold text-gray-800 mb-2",children:Lt.presentToday}),g.jsxs("p",{className:"text-xs text-gray-400",children:["بتاريخ ",Ne]})]}),g.jsx("div",{className:"absolute left-6 top-6 p-3 bg-blue-500 text-white rounded-2xl shadow-lg shadow-blue-300",children:g.jsx(Mv,{size:24})})]})]}),g.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[g.jsxs("div",{className:"bg-white p-8 rounded-3xl shadow-sm border border-gray-100",children:[g.jsxs("h3",{className:"font-bold text-xl mb-4 flex items-center gap-2",children:[g.jsx(tk,{className:"text-primary",size:20})," تنبيهات سريعة"]}),Lt.locked>0?g.jsxs("div",{className:"p-4 bg-red-50 rounded-xl border border-red-100 flex items-center gap-3 text-red-700 font-medium mb-3",children:[g.jsx(Tv,{size:20}),g.jsxs("span",{children:["هناك ",Lt.locked," طلاب تم إغلاق حساباتهم مؤقتاً."]})]}):g.jsxs("div",{className:"p-4 bg-green-50 rounded-xl border border-green-100 flex items-center gap-3 text-green-700 font-medium mb-3",children:[g.jsx(Pa,{size:20}),g.jsx("span",{children:"لا توجد حسابات مغلقة حالياً."})]}),Te>0&&g.jsxs("button",{onClick:()=>c("payments"),className:"w-full p-4 bg-yellow-50 rounded-xl border border-yellow-100 flex items-center justify-between text-yellow-700 font-medium hover:bg-yellow-100 transition",children:[g.jsxs("span",{className:"flex items-center gap-3",children:[g.jsx(kv,{size:20})," ",Te," طلبات مراجعة دفع معلقة"]}),g.jsx(of,{size:18})]})]}),g.jsx("div",{className:"bg-gradient-to-br from-slate-900 to-indigo-900 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden",children:g.jsxs("div",{className:"relative z-10",children:[g.jsx("h3",{className:"font-bold text-xl mb-4",children:"روابط سريعة"}),g.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[g.jsxs("button",{onClick:()=>c("students"),className:"p-4 bg-white/10 hover:bg-white/20 backdrop-blur rounded-xl text-sm font-bold transition flex flex-col items-center gap-2",children:[g.jsx(yl,{size:24,className:"text-emerald-400"})," إضافة طالب"]}),g.jsxs("button",{onClick:()=>c("exams"),className:"p-4 bg-white/10 hover:bg-white/20 backdrop-blur rounded-xl text-sm font-bold transition flex flex-col items-center gap-2",children:[g.jsx(cf,{size:24,className:"text-blue-400"})," امتحان جديد"]})]})]})})]})]}),i===ve.TEACHER&&o==="students"&&g.jsx("div",{className:"animate-in fade-in slide-in-from-bottom-4 duration-500",children:g.jsxs("div",{className:"bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden p-6 md:p-8",children:[g.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-center gap-6 mb-8",children:[g.jsxs("div",{className:"relative flex-1 w-full",children:[g.jsx(Lk,{className:"absolute right-5 top-4 text-gray-400",size:20}),g.jsx("input",{type:"text",placeholder:"ابحث عن طالب بالاسم...",value:Je,onChange:k=>Et(k.target.value),className:"w-full pr-14 pl-6 py-4 bg-gray-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition font-medium text-gray-700"})]}),g.jsxs("button",{onClick:L,className:"bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-black transition flex items-center gap-3 shadow-lg shadow-slate-500/20 font-bold whitespace-nowrap transform active:scale-95",children:[g.jsx(yl,{size:20})," طالب جديد"]})]}),g.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",children:ce.map(k=>g.jsxs("div",{className:"group bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl border border-gray-100 hover:border-indigo-100 transition-all duration-300 relative overflow-hidden",children:[g.jsx("div",{className:"absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-50 to-white z-0"}),g.jsxs("div",{className:"relative z-10 flex flex-col items-center",children:[g.jsxs("div",{className:"w-24 h-24 rounded-full p-1.5 bg-white shadow-lg mb-4 relative group-hover:scale-105 transition-transform",children:[g.jsx("img",{src:`https://api.dicebear.com/9.x/avataaars/svg?seed=${k.name}`,alt:"avatar",className:"w-full h-full rounded-full bg-gray-100"}),g.jsx("div",{className:`absolute bottom-1 right-1 w-5 h-5 rounded-full border-4 border-white ${k.paymentStatus==="paid"||k.hasPaid?"bg-emerald-500":"bg-red-500"}`})]}),g.jsx("input",{className:"text-center font-bold text-xl text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary outline-none w-full mb-1 transition",defaultValue:k.name,onBlur:ee=>ks(Fe(Ge,`students/${s.uid}/${k.id}`),{name:ee.target.value})}),g.jsx("div",{className:"flex items-center gap-2 mb-6",children:g.jsxs("span",{className:"text-xs font-mono bg-gray-100 text-gray-500 px-3 py-1 rounded-full tracking-wider",children:["#",k.code]})}),g.jsxs("div",{className:"w-full flex justify-between items-center bg-gray-50/50 p-4 rounded-2xl mb-4 border border-gray-50",children:[g.jsx("span",{className:"text-xs font-bold text-gray-400 uppercase tracking-wider",children:"التقييم"}),g.jsx("div",{className:"flex gap-1",children:[1,2,3,4,5].map(ee=>g.jsx("button",{onClick:()=>Q(k,ee),className:"hover:scale-110 transition",children:g.jsx(uf,{size:18,className:ee<=k.rating?"fill-yellow-400 text-yellow-400":"text-gray-200 hover:text-yellow-300"})},ee))})]}),g.jsxs("div",{className:"w-full flex gap-2",children:[g.jsxs("div",{className:`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold ${k.paymentStatus==="paid"||k.hasPaid?"bg-emerald-50 text-emerald-600":k.paymentStatus==="locked"?"bg-red-50 text-red-600":"bg-gray-100 text-gray-500"}`,children:[k.paymentStatus==="paid"||k.hasPaid?g.jsx(Pa,{size:16}):k.paymentStatus==="locked"?g.jsx(Qc,{size:16}):g.jsx(kv,{size:16}),k.paymentStatus==="paid"||k.hasPaid?"مدفوع":"غير مدفوع"]}),g.jsx("button",{onClick:()=>c("payments"),className:"p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition",children:g.jsx(ol,{size:18})})]})]})]},k.id))})]})}),i===ve.TEACHER&&o==="payments"&&g.jsxs("div",{className:"bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500",children:[g.jsxs("div",{className:"p-8 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-gray-50 to-white",children:[g.jsxs("div",{children:[g.jsx("h2",{className:"text-2xl font-bold text-gray-900",children:"الرقابة المالية"}),g.jsx("p",{className:"text-gray-500 text-sm mt-1",children:"متابعة الاشتراكات الشهرية وتجديد الحسابات"})]}),g.jsx("div",{className:"flex items-center gap-3",children:g.jsxs("div",{className:"bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold text-gray-600 shadow-sm",children:[ce.length," طلاب"]})})]}),g.jsx("div",{className:"overflow-x-auto",children:g.jsxs("table",{className:"w-full text-right",children:[g.jsx("thead",{className:"bg-gray-50/50 text-gray-400 text-xs uppercase tracking-wider font-bold",children:g.jsxs("tr",{children:[g.jsx("th",{className:"p-6",children:"معلومات الطالب"}),g.jsx("th",{className:"p-6",children:"حالة الاشتراك"}),g.jsx("th",{className:"p-6",children:"الإجراء السريع"}),g.jsx("th",{className:"p-6",children:"التحكم بالحساب"}),g.jsx("th",{className:"p-6",children:"السجل"})]})}),g.jsx("tbody",{className:"divide-y divide-gray-50",children:ce.map(k=>g.jsxs("tr",{className:`group hover:bg-blue-50/30 transition-colors ${k.reviewRequested?"bg-yellow-50/40":""}`,children:[g.jsx("td",{className:"p-6",children:g.jsxs("div",{className:"flex items-center gap-4",children:[g.jsx("div",{className:"w-10 h-10 rounded-full bg-gray-100",children:g.jsx("img",{src:`https://api.dicebear.com/9.x/avataaars/svg?seed=${k.name}`,alt:"",className:"w-full h-full rounded-full"})}),g.jsxs("div",{children:[g.jsx("div",{className:"font-bold text-gray-900",children:k.name}),k.reviewRequested&&g.jsxs("div",{className:"flex items-center gap-1 text-yellow-600 text-[10px] font-bold mt-1 animate-pulse",children:[g.jsx(Dv,{size:10,className:"animate-spin"})," يطلب المراجعة"]})]})]})}),g.jsx("td",{className:"p-6",children:k.paymentStatus==="locked"?g.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold border border-red-100",children:[g.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-red-600"})," مغلق"]}):k.paymentStatus==="warned"?g.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-600 text-xs font-bold border border-yellow-100",children:[g.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-yellow-600"})," منذر"]}):k.paymentStatus==="paid"||k.hasPaid?g.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100",children:[g.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-emerald-600"})," نشط"]}):g.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-500 text-xs font-bold",children:[g.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-gray-400"})," غير مدفوع"]})}),g.jsx("td",{className:"p-6",children:k.paymentStatus!=="paid"&&!k.hasPaid?g.jsxs("button",{onClick:()=>q(k,"paid"),className:"bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-black transition flex items-center gap-2 text-xs font-bold shadow-lg shadow-slate-200 transform active:scale-95",children:[g.jsx(Pa,{size:14})," تأكيد السداد"]}):g.jsx("button",{onClick:()=>q(k,"unpaid"),className:"text-gray-400 hover:text-red-500 text-xs font-bold px-2 transition-colors",children:"إلغاء الاشتراك"})}),g.jsx("td",{className:"p-6",children:g.jsxs("div",{className:"flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity",children:[g.jsx("button",{onClick:()=>q(k,"warned"),className:"p-2.5 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded-xl transition",title:"إرسال إنذار",children:g.jsx(Pk,{size:18})}),g.jsx("button",{onClick:()=>q(k,"locked"),className:"p-2.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition",title:"قفل الحساب",children:g.jsx(Tv,{size:18})})]})}),g.jsx("td",{className:"p-6",children:g.jsx("button",{onClick:()=>we(k),className:"text-indigo-600 hover:bg-indigo-50 p-2.5 rounded-xl transition",children:g.jsx(Av,{size:20})})})]},k.id))})]})})]}),i===ve.TEACHER&&o==="attendance"&&g.jsxs("div",{className:"bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500",children:[g.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-center mb-10 gap-6",children:[g.jsxs("div",{children:[g.jsx("h2",{className:"text-2xl font-bold text-gray-900",children:"دفتر الحضور"}),g.jsx("p",{className:"text-gray-500 mt-1",children:"إدارة الحضور والغياب اليومي"})]}),g.jsxs("div",{className:"flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100",children:[g.jsx("button",{onClick:()=>{const k=new Date(Ne);k.setDate(k.getDate()-1),qe(k.toISOString().split("T")[0])},className:"p-2 hover:bg-white rounded-xl transition shadow-sm",children:g.jsx(of,{className:"rotate-180",size:20})}),g.jsx("input",{type:"date",value:Ne,onChange:k=>qe(k.target.value),className:"bg-transparent border-none focus:ring-0 outline-none font-bold text-gray-700"}),g.jsx("button",{onClick:()=>{const k=new Date(Ne);k.setDate(k.getDate()+1),qe(k.toISOString().split("T")[0])},className:"p-2 hover:bg-white rounded-xl transition shadow-sm",children:g.jsx(of,{size:20})})]})]}),g.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:$.map(k=>{var De,it;const ee=(it=(De=Ue[Ne])==null?void 0:De[k.id])==null?void 0:it.status;return g.jsxs("div",{className:`flex items-center justify-between p-5 rounded-2xl border transition-all duration-200 ${ee==="present"?"bg-emerald-50/50 border-emerald-100":ee==="absent"?"bg-red-50/50 border-red-100":"bg-white border-gray-100"}`,children:[g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsx("div",{className:`w-2 h-2 rounded-full ${ee==="present"?"bg-emerald-500":ee==="absent"?"bg-red-500":"bg-gray-300"}`}),g.jsx("div",{className:"font-bold text-gray-700",children:k.name})]}),g.jsxs("div",{className:"flex gap-2",children:[g.jsx("button",{onClick:()=>O(k.id,"present"),className:`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${ee==="present"?"bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-110":"bg-white text-gray-300 hover:text-emerald-500 border border-gray-100"}`,children:g.jsx(Pa,{size:20})}),g.jsx("button",{onClick:()=>O(k.id,"absent"),className:`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${ee==="absent"?"bg-red-500 text-white shadow-lg shadow-red-200 scale-110":"bg-white text-gray-300 hover:text-red-500 border border-gray-100"}`,children:g.jsx(Pf,{size:20})})]})]},k.id)})})]}),i===ve.STUDENT&&o==="exams"&&g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4",children:[g.jsx("div",{className:"bg-gradient-to-br from-amber-400 to-orange-500 p-1 rounded-3xl shadow-lg shadow-orange-200",children:g.jsxs("div",{className:"bg-white h-full rounded-[20px] p-6 flex items-center justify-between relative overflow-hidden",children:[g.jsxs("div",{className:"relative z-10",children:[g.jsx("p",{className:"text-orange-900/50 text-xs font-bold uppercase tracking-wider mb-2",children:"التقييم العام"}),g.jsx("div",{className:"flex gap-1.5",children:[1,2,3,4,5].map(k=>g.jsx(uf,{size:26,className:`drop-shadow-sm ${k<=((H==null?void 0:H.rating)||0)?"fill-orange-400 text-orange-400":"text-gray-200"}`},k))}),g.jsx("p",{className:"mt-3 text-sm font-bold text-gray-500",children:"ممتاز، استمر في التقدم!"})]}),g.jsx("div",{className:"w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 rotate-3",children:g.jsx(uf,{size:36,className:"fill-current"})})]})}),g.jsx("div",{className:`p-1 rounded-3xl shadow-lg ${(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-200":"bg-gradient-to-br from-red-400 to-pink-500 shadow-red-200"}`,children:g.jsxs("div",{className:"bg-white h-full rounded-[20px] p-6 flex items-center justify-between relative overflow-hidden",children:[g.jsxs("div",{children:[g.jsx("p",{className:"text-gray-400 text-xs font-bold uppercase tracking-wider mb-2",children:"حالة الاشتراك"}),g.jsx("p",{className:`font-bold text-2xl ${(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"text-emerald-600":"text-red-500"}`,children:(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"الاشتراك مفعل":"يرجى السداد"})]}),g.jsx("div",{className:`w-20 h-20 rounded-2xl flex items-center justify-center -rotate-3 ${(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?"bg-emerald-50 text-emerald-500":"bg-red-50 text-red-500"}`,children:(H==null?void 0:H.paymentStatus)==="paid"||H!=null&&H.hasPaid?g.jsx(Pa,{size:36}):g.jsx(ol,{size:36})})]})})]}),o==="chat"&&g.jsx("div",{className:"h-[calc(100vh-200px)] animate-in fade-in zoom-in-95 duration-300",children:g.jsx(eM,{teacherId:i===ve.TEACHER?s.uid:H.teacherId,currentUserId:i===ve.TEACHER?s.uid:H.id,currentUserName:i===ve.TEACHER?s.displayName:H.name,role:i})}),o==="exams"&&g.jsx("div",{className:"animate-in fade-in slide-in-from-bottom-8 duration-500",children:g.jsx(tM,{teacherId:i===ve.TEACHER?s.uid:H.teacherId,role:i,studentId:i===ve.STUDENT?H.id:void 0,studentName:i===ve.STUDENT?H.name:void 0})})]})]})]}):g.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4 font-sans relative overflow-hidden",children:[g.jsxs("div",{className:"absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20",children:[g.jsx("div",{className:"absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary rounded-full blur-[128px]"}),g.jsx("div",{className:"absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary rounded-full blur-[128px]"})]}),g.jsxs("div",{className:"bg-white/5 backdrop-blur-xl rounded-[2rem] shadow-2xl p-8 w-full max-w-md border border-white/10 z-10",children:[g.jsxs("div",{className:"text-center mb-10",children:[g.jsx("div",{className:"w-20 h-20 bg-gradient-to-br from-primary to-indigo-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-primary/40 ring-4 ring-white/5",children:g.jsx(gk,{className:"text-white",size:40})}),g.jsx("h1",{className:"text-5xl font-extrabold text-white mb-2 tracking-tight font-sans",children:"نِظَام"}),g.jsx("p",{className:"text-indigo-200 text-base font-medium tracking-wide",children:"إدارة تعليمية متكاملة"})]}),g.jsxs("div",{className:"space-y-8",children:[g.jsxs("div",{className:"bg-white/5 rounded-3xl p-2 border border-white/5",children:[g.jsxs("div",{className:"flex p-1 bg-black/20 rounded-2xl mb-6 backdrop-blur-sm",children:[g.jsx("button",{onClick:()=>f(!1),className:`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${h?"text-slate-400 hover:text-white":"bg-white text-slate-900 shadow-lg scale-105"}`,children:"تسجيل دخول"}),g.jsx("button",{onClick:()=>f(!0),className:`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${h?"bg-white text-slate-900 shadow-lg scale-105":"text-slate-400 hover:text-white"}`,children:"حساب جديد"})]}),g.jsxs("div",{className:"px-4 pb-4 space-y-4",children:[g.jsx("div",{className:"text-center mb-6",children:g.jsxs("h2",{className:"font-bold text-white text-lg flex items-center justify-center gap-2",children:[g.jsx(Wk,{size:20,className:"text-primary"}),h?"بيانات المعلم الجديد":"بوابة المعلمين"]})}),h&&g.jsx("input",{type:"text",placeholder:"الاسم الكامل",value:E,onChange:k=>M(k.target.value),className:"w-full p-4 border border-white/10 rounded-2xl bg-white/5 focus:bg-white/10 focus:border-primary/50 outline-none text-right text-white placeholder-gray-500 transition"}),g.jsx("input",{type:"email",placeholder:"البريد الإلكتروني",value:m,onChange:k=>_(k.target.value),className:"w-full p-4 border border-white/10 rounded-2xl bg-white/5 focus:bg-white/10 focus:border-primary/50 outline-none text-right text-white placeholder-gray-500 transition"}),g.jsx("input",{type:"password",placeholder:"كلمة المرور",value:v,onChange:k=>b(k.target.value),className:"w-full p-4 border border-white/10 rounded-2xl bg-white/5 focus:bg-white/10 focus:border-primary/50 outline-none text-right text-white placeholder-gray-500 transition"}),g.jsx("button",{onClick:Ie,className:"w-full bg-gradient-to-r from-primary to-indigo-600 text-white py-4 rounded-2xl hover:shadow-lg hover:shadow-primary/40 transition font-bold text-lg active:scale-95 transform",children:h?"إنشاء الحساب وبدء العمل":"الدخول للوحة التحكم"})]})]}),g.jsxs("div",{className:"bg-indigo-500/10 rounded-3xl p-6 border border-indigo-500/20 hover:bg-indigo-500/20 transition",children:[g.jsxs("h2",{className:"text-center font-bold text-indigo-200 mb-6 flex items-center justify-center gap-2 text-lg",children:[g.jsx(df,{size:20,className:"text-indigo-300"})," تسجيل دخول الطلاب"]}),g.jsxs("div",{className:"space-y-4",children:[g.jsxs("select",{className:"w-full p-4 border border-white/10 rounded-2xl bg-black/20 focus:bg-black/40 focus:border-indigo-400/50 outline-none text-right text-white appearance-none cursor-pointer",value:Y,onChange:k=>ae(k.target.value),children:[g.jsx("option",{value:"",className:"text-gray-900",children:"اختر المعلم من القائمة..."}),ue.map(k=>g.jsx("option",{value:k.uid,className:"text-gray-900",children:k.displayName},k.uid))]}),g.jsx("input",{type:"text",placeholder:"اسم الطالب الثلاثي",value:j,onChange:k=>G(k.target.value),className:"w-full p-4 border border-white/10 rounded-2xl bg-black/20 focus:bg-black/40 focus:border-indigo-400/50 outline-none text-right text-white placeholder-gray-500 transition"}),g.jsx("input",{type:"text",placeholder:"كود التفعيل الخاص بك",value:le,onChange:k=>re(k.target.value),className:"w-full p-4 border border-white/10 rounded-2xl bg-black/20 focus:bg-black/40 focus:border-indigo-400/50 outline-none text-right text-white placeholder-gray-500 transition font-mono tracking-widest text-center"}),g.jsx("button",{onClick:w,className:"w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-2xl hover:shadow-lg hover:shadow-emerald-500/30 transition font-bold text-lg active:scale-95 transform",children:"تسجيل الدخول"})]})]})]})]})]})},IE=document.getElementById("root");if(!IE)throw new Error("Could not find root element to mount to");const iM=dw.createRoot(IE);iM.render(g.jsx(iw.StrictMode,{children:g.jsx(nM,{})}));
