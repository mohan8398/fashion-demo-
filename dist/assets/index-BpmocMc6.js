function vp(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const o=Object.getOwnPropertyDescriptor(r,i);o&&Object.defineProperty(e,i,o.get?o:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function yp(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var mc={exports:{}},vo={},gc={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xr=Symbol.for("react.element"),wp=Symbol.for("react.portal"),kp=Symbol.for("react.fragment"),Sp=Symbol.for("react.strict_mode"),jp=Symbol.for("react.profiler"),Cp=Symbol.for("react.provider"),bp=Symbol.for("react.context"),Ep=Symbol.for("react.forward_ref"),Np=Symbol.for("react.suspense"),Fp=Symbol.for("react.memo"),Pp=Symbol.for("react.lazy"),_s=Symbol.iterator;function zp(e){return e===null||typeof e!="object"?null:(e=_s&&e[_s]||e["@@iterator"],typeof e=="function"?e:null)}var xc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vc=Object.assign,yc={};function Kn(e,t,n){this.props=e,this.context=t,this.refs=yc,this.updater=n||xc}Kn.prototype.isReactComponent={};Kn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Kn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function wc(){}wc.prototype=Kn.prototype;function Pa(e,t,n){this.props=e,this.context=t,this.refs=yc,this.updater=n||xc}var za=Pa.prototype=new wc;za.constructor=Pa;vc(za,Kn.prototype);za.isPureReactComponent=!0;var Ts=Array.isArray,kc=Object.prototype.hasOwnProperty,_a={current:null},Sc={key:!0,ref:!0,__self:!0,__source:!0};function jc(e,t,n){var r,i={},o=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(o=""+t.key),t)kc.call(t,r)&&!Sc.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var u=Array(s),c=0;c<s;c++)u[c]=arguments[c+2];i.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:Xr,type:e,key:o,ref:l,props:i,_owner:_a.current}}function _p(e,t){return{$$typeof:Xr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ta(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xr}function Tp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Is=/\/+/g;function Wo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Tp(""+e.key):t.toString(36)}function Ei(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(o){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Xr:case wp:l=!0}}if(l)return l=e,i=i(l),e=r===""?"."+Wo(l,0):r,Ts(i)?(n="",e!=null&&(n=e.replace(Is,"$&/")+"/"),Ei(i,t,n,"",function(c){return c})):i!=null&&(Ta(i)&&(i=_p(i,n+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(Is,"$&/")+"/")+e)),t.push(i)),1;if(l=0,r=r===""?".":r+":",Ts(e))for(var s=0;s<e.length;s++){o=e[s];var u=r+Wo(o,s);l+=Ei(o,t,n,u,i)}else if(u=zp(e),typeof u=="function")for(e=u.call(e),s=0;!(o=e.next()).done;)o=o.value,u=r+Wo(o,s++),l+=Ei(o,t,n,u,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function oi(e,t,n){if(e==null)return e;var r=[],i=0;return Ei(e,r,"","",function(o){return t.call(n,o,i++)}),r}function Ip(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ye={current:null},Ni={transition:null},Rp={ReactCurrentDispatcher:ye,ReactCurrentBatchConfig:Ni,ReactCurrentOwner:_a};function Cc(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:oi,forEach:function(e,t,n){oi(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return oi(e,function(){t++}),t},toArray:function(e){return oi(e,function(t){return t})||[]},only:function(e){if(!Ta(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=Kn;L.Fragment=kp;L.Profiler=jp;L.PureComponent=Pa;L.StrictMode=Sp;L.Suspense=Np;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rp;L.act=Cc;L.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=vc({},e.props),i=e.key,o=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,l=_a.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in t)kc.call(t,u)&&!Sc.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&s!==void 0?s[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){s=Array(u);for(var c=0;c<u;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:Xr,type:e.type,key:i,ref:o,props:r,_owner:l}};L.createContext=function(e){return e={$$typeof:bp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Cp,_context:e},e.Consumer=e};L.createElement=jc;L.createFactory=function(e){var t=jc.bind(null,e);return t.type=e,t};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:Ep,render:e}};L.isValidElement=Ta;L.lazy=function(e){return{$$typeof:Pp,_payload:{_status:-1,_result:e},_init:Ip}};L.memo=function(e,t){return{$$typeof:Fp,type:e,compare:t===void 0?null:t}};L.startTransition=function(e){var t=Ni.transition;Ni.transition={};try{e()}finally{Ni.transition=t}};L.unstable_act=Cc;L.useCallback=function(e,t){return ye.current.useCallback(e,t)};L.useContext=function(e){return ye.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return ye.current.useDeferredValue(e)};L.useEffect=function(e,t){return ye.current.useEffect(e,t)};L.useId=function(){return ye.current.useId()};L.useImperativeHandle=function(e,t,n){return ye.current.useImperativeHandle(e,t,n)};L.useInsertionEffect=function(e,t){return ye.current.useInsertionEffect(e,t)};L.useLayoutEffect=function(e,t){return ye.current.useLayoutEffect(e,t)};L.useMemo=function(e,t){return ye.current.useMemo(e,t)};L.useReducer=function(e,t,n){return ye.current.useReducer(e,t,n)};L.useRef=function(e){return ye.current.useRef(e)};L.useState=function(e){return ye.current.useState(e)};L.useSyncExternalStore=function(e,t,n){return ye.current.useSyncExternalStore(e,t,n)};L.useTransition=function(){return ye.current.useTransition()};L.version="18.3.1";gc.exports=L;var k=gc.exports;const Dt=yp(k),Lp=vp({__proto__:null,default:Dt},[k]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p=k,Op=Symbol.for("react.element"),Mp=Symbol.for("react.fragment"),Bp=Object.prototype.hasOwnProperty,Up=$p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Dp={key:!0,ref:!0,__self:!0,__source:!0};function bc(e,t,n){var r,i={},o=null,l=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)Bp.call(t,r)&&!Dp.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Op,type:e,key:o,ref:l,props:i,_owner:Up.current}}vo.Fragment=Mp;vo.jsx=bc;vo.jsxs=bc;mc.exports=vo;var a=mc.exports,Ec={exports:{}},_e={},Nc={exports:{}},Fc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(P,_){var I=P.length;P.push(_);e:for(;0<I;){var O=I-1>>>1,A=P[O];if(0<i(A,_))P[O]=_,P[I]=A,I=O;else break e}}function n(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var _=P[0],I=P.pop();if(I!==_){P[0]=I;e:for(var O=0,A=P.length,kt=A>>>1;O<kt;){var D=2*(O+1)-1,ot=P[D],Ie=D+1,Ee=P[Ie];if(0>i(ot,I))Ie<A&&0>i(Ee,ot)?(P[O]=Ee,P[Ie]=I,O=Ie):(P[O]=ot,P[D]=I,O=D);else if(Ie<A&&0>i(Ee,I))P[O]=Ee,P[Ie]=I,O=Ie;else break e}}return _}function i(P,_){var I=P.sortIndex-_.sortIndex;return I!==0?I:P.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var u=[],c=[],h=1,p=null,g=3,x=!1,v=!1,y=!1,E=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(P){for(var _=n(c);_!==null;){if(_.callback===null)r(c);else if(_.startTime<=P)r(c),_.sortIndex=_.expirationTime,t(u,_);else break;_=n(c)}}function w(P){if(y=!1,m(P),!v)if(n(u)!==null)v=!0,gn(b);else{var _=n(c);_!==null&&wt(w,_.startTime-P)}}function b(P,_){v=!1,y&&(y=!1,f(N),N=-1),x=!0;var I=g;try{for(m(_),p=n(u);p!==null&&(!(p.expirationTime>_)||P&&!Z());){var O=p.callback;if(typeof O=="function"){p.callback=null,g=p.priorityLevel;var A=O(p.expirationTime<=_);_=e.unstable_now(),typeof A=="function"?p.callback=A:p===n(u)&&r(u),m(_)}else r(u);p=n(u)}if(p!==null)var kt=!0;else{var D=n(c);D!==null&&wt(w,D.startTime-_),kt=!1}return kt}finally{p=null,g=I,x=!1}}var F=!1,j=null,N=-1,B=5,T=-1;function Z(){return!(e.unstable_now()-T<B)}function Ae(){if(j!==null){var P=e.unstable_now();T=P;var _=!0;try{_=j(!0,P)}finally{_?ee():(F=!1,j=null)}}else F=!1}var ee;if(typeof d=="function")ee=function(){d(Ae)};else if(typeof MessageChannel<"u"){var yt=new MessageChannel,Ao=yt.port2;yt.port1.onmessage=Ae,ee=function(){Ao.postMessage(null)}}else ee=function(){E(Ae,0)};function gn(P){j=P,F||(F=!0,ee())}function wt(P,_){N=E(function(){P(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_continueExecution=function(){v||x||(v=!0,gn(b))},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(P){switch(g){case 1:case 2:case 3:var _=3;break;default:_=g}var I=g;g=_;try{return P()}finally{g=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(P,_){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var I=g;g=P;try{return _()}finally{g=I}},e.unstable_scheduleCallback=function(P,_,I){var O=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?O+I:O):I=O,P){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=I+A,P={id:h++,callback:_,priorityLevel:P,startTime:I,expirationTime:A,sortIndex:-1},I>O?(P.sortIndex=I,t(c,P),n(u)===null&&P===n(c)&&(y?(f(N),N=-1):y=!0,wt(w,I-O))):(P.sortIndex=A,t(u,P),v||x||(v=!0,gn(b))),P},e.unstable_shouldYield=Z,e.unstable_wrapCallback=function(P){var _=g;return function(){var I=g;g=_;try{return P.apply(this,arguments)}finally{g=I}}}})(Fc);Nc.exports=Fc;var Ap=Nc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wp=k,ze=Ap;function C(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Pc=new Set,Pr={};function fn(e,t){Mn(e,t),Mn(e+"Capture",t)}function Mn(e,t){for(Pr[e]=t,e=0;e<t.length;e++)Pc.add(t[e])}var pt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jl=Object.prototype.hasOwnProperty,Vp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Rs={},Ls={};function Hp(e){return jl.call(Ls,e)?!0:jl.call(Rs,e)?!1:Vp.test(e)?Ls[e]=!0:(Rs[e]=!0,!1)}function Qp(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gp(e,t,n,r){if(t===null||typeof t>"u"||Qp(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function we(e,t,n,r,i,o,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=l}var de={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){de[e]=new we(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];de[t]=new we(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){de[e]=new we(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){de[e]=new we(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){de[e]=new we(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){de[e]=new we(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){de[e]=new we(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){de[e]=new we(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){de[e]=new we(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ia=/[\-:]([a-z])/g;function Ra(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ia,Ra);de[t]=new we(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ia,Ra);de[t]=new we(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ia,Ra);de[t]=new we(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){de[e]=new we(e,1,!1,e.toLowerCase(),null,!1,!1)});de.xlinkHref=new we("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){de[e]=new we(e,1,!1,e.toLowerCase(),null,!0,!0)});function La(e,t,n,r){var i=de.hasOwnProperty(t)?de[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gp(t,n,i,r)&&(n=null),r||i===null?Hp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var xt=Wp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,li=Symbol.for("react.element"),yn=Symbol.for("react.portal"),wn=Symbol.for("react.fragment"),$a=Symbol.for("react.strict_mode"),Cl=Symbol.for("react.profiler"),zc=Symbol.for("react.provider"),_c=Symbol.for("react.context"),Oa=Symbol.for("react.forward_ref"),bl=Symbol.for("react.suspense"),El=Symbol.for("react.suspense_list"),Ma=Symbol.for("react.memo"),Ct=Symbol.for("react.lazy"),Tc=Symbol.for("react.offscreen"),$s=Symbol.iterator;function nr(e){return e===null||typeof e!="object"?null:(e=$s&&e[$s]||e["@@iterator"],typeof e=="function"?e:null)}var q=Object.assign,Vo;function fr(e){if(Vo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Vo=t&&t[1]||""}return`
`+Vo+e}var Ho=!1;function Qo(e,t){if(!e||Ho)return"";Ho=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),o=r.stack.split(`
`),l=i.length-1,s=o.length-1;1<=l&&0<=s&&i[l]!==o[s];)s--;for(;1<=l&&0<=s;l--,s--)if(i[l]!==o[s]){if(l!==1||s!==1)do if(l--,s--,0>s||i[l]!==o[s]){var u=`
`+i[l].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=l&&0<=s);break}}}finally{Ho=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?fr(e):""}function Kp(e){switch(e.tag){case 5:return fr(e.type);case 16:return fr("Lazy");case 13:return fr("Suspense");case 19:return fr("SuspenseList");case 0:case 2:case 15:return e=Qo(e.type,!1),e;case 11:return e=Qo(e.type.render,!1),e;case 1:return e=Qo(e.type,!0),e;default:return""}}function Nl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case wn:return"Fragment";case yn:return"Portal";case Cl:return"Profiler";case $a:return"StrictMode";case bl:return"Suspense";case El:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _c:return(e.displayName||"Context")+".Consumer";case zc:return(e._context.displayName||"Context")+".Provider";case Oa:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ma:return t=e.displayName||null,t!==null?t:Nl(e.type)||"Memo";case Ct:t=e._payload,e=e._init;try{return Nl(e(t))}catch{}}return null}function Yp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Nl(t);case 8:return t===$a?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function At(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ic(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qp(e){var t=Ic(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ai(e){e._valueTracker||(e._valueTracker=qp(e))}function Rc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Ic(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Wi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fl(e,t){var n=t.checked;return q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Os(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=At(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Lc(e,t){t=t.checked,t!=null&&La(e,"checked",t,!1)}function Pl(e,t){Lc(e,t);var n=At(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?zl(e,t.type,n):t.hasOwnProperty("defaultValue")&&zl(e,t.type,At(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ms(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function zl(e,t,n){(t!=="number"||Wi(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var pr=Array.isArray;function _n(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+At(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _l(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(C(91));return q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Bs(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(C(92));if(pr(n)){if(1<n.length)throw Error(C(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:At(n)}}function $c(e,t){var n=At(t.value),r=At(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Us(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Oc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Tl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Oc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var si,Mc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(si=si||document.createElement("div"),si.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=si.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function zr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xp=["Webkit","ms","Moz","O"];Object.keys(vr).forEach(function(e){Xp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),vr[t]=vr[e]})});function Bc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||vr.hasOwnProperty(e)&&vr[e]?(""+t).trim():t+"px"}function Uc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Bc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Jp=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Il(e,t){if(t){if(Jp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(C(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(C(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(C(61))}if(t.style!=null&&typeof t.style!="object")throw Error(C(62))}}function Rl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ll=null;function Ba(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $l=null,Tn=null,In=null;function Ds(e){if(e=ei(e)){if(typeof $l!="function")throw Error(C(280));var t=e.stateNode;t&&(t=jo(t),$l(e.stateNode,e.type,t))}}function Dc(e){Tn?In?In.push(e):In=[e]:Tn=e}function Ac(){if(Tn){var e=Tn,t=In;if(In=Tn=null,Ds(e),t)for(e=0;e<t.length;e++)Ds(t[e])}}function Wc(e,t){return e(t)}function Vc(){}var Go=!1;function Hc(e,t,n){if(Go)return e(t,n);Go=!0;try{return Wc(e,t,n)}finally{Go=!1,(Tn!==null||In!==null)&&(Vc(),Ac())}}function _r(e,t){var n=e.stateNode;if(n===null)return null;var r=jo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(C(231,t,typeof n));return n}var Ol=!1;if(pt)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){Ol=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{Ol=!1}function Zp(e,t,n,r,i,o,l,s,u){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(h){this.onError(h)}}var yr=!1,Vi=null,Hi=!1,Ml=null,eh={onError:function(e){yr=!0,Vi=e}};function th(e,t,n,r,i,o,l,s,u){yr=!1,Vi=null,Zp.apply(eh,arguments)}function nh(e,t,n,r,i,o,l,s,u){if(th.apply(this,arguments),yr){if(yr){var c=Vi;yr=!1,Vi=null}else throw Error(C(198));Hi||(Hi=!0,Ml=c)}}function pn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Qc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function As(e){if(pn(e)!==e)throw Error(C(188))}function rh(e){var t=e.alternate;if(!t){if(t=pn(e),t===null)throw Error(C(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return As(i),e;if(o===r)return As(i),t;o=o.sibling}throw Error(C(188))}if(n.return!==r.return)n=i,r=o;else{for(var l=!1,s=i.child;s;){if(s===n){l=!0,n=i,r=o;break}if(s===r){l=!0,r=i,n=o;break}s=s.sibling}if(!l){for(s=o.child;s;){if(s===n){l=!0,n=o,r=i;break}if(s===r){l=!0,r=o,n=i;break}s=s.sibling}if(!l)throw Error(C(189))}}if(n.alternate!==r)throw Error(C(190))}if(n.tag!==3)throw Error(C(188));return n.stateNode.current===n?e:t}function Gc(e){return e=rh(e),e!==null?Kc(e):null}function Kc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Kc(e);if(t!==null)return t;e=e.sibling}return null}var Yc=ze.unstable_scheduleCallback,Ws=ze.unstable_cancelCallback,ih=ze.unstable_shouldYield,oh=ze.unstable_requestPaint,J=ze.unstable_now,lh=ze.unstable_getCurrentPriorityLevel,Ua=ze.unstable_ImmediatePriority,qc=ze.unstable_UserBlockingPriority,Qi=ze.unstable_NormalPriority,ah=ze.unstable_LowPriority,Xc=ze.unstable_IdlePriority,yo=null,nt=null;function sh(e){if(nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(yo,e,void 0,(e.current.flags&128)===128)}catch{}}var Ye=Math.clz32?Math.clz32:dh,uh=Math.log,ch=Math.LN2;function dh(e){return e>>>=0,e===0?32:31-(uh(e)/ch|0)|0}var ui=64,ci=4194304;function hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,l=n&268435455;if(l!==0){var s=l&~i;s!==0?r=hr(s):(o&=l,o!==0&&(r=hr(o)))}else l=n&~i,l!==0?r=hr(l):o!==0&&(r=hr(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ye(t),i=1<<n,r|=e[n],t&=~i;return r}function fh(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ph(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-Ye(o),s=1<<l,u=i[l];u===-1?(!(s&n)||s&r)&&(i[l]=fh(s,t)):u<=t&&(e.expiredLanes|=s),o&=~s}}function Bl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Jc(){var e=ui;return ui<<=1,!(ui&4194240)&&(ui=64),e}function Ko(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ye(t),e[t]=n}function hh(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Ye(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function Da(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ye(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var U=0;function Zc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ed,Aa,td,nd,rd,Ul=!1,di=[],Tt=null,It=null,Rt=null,Tr=new Map,Ir=new Map,Et=[],mh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vs(e,t){switch(e){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":Rt=null;break;case"pointerover":case"pointerout":Tr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ir.delete(t.pointerId)}}function ir(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=ei(t),t!==null&&Aa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function gh(e,t,n,r,i){switch(t){case"focusin":return Tt=ir(Tt,e,t,n,r,i),!0;case"dragenter":return It=ir(It,e,t,n,r,i),!0;case"mouseover":return Rt=ir(Rt,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return Tr.set(o,ir(Tr.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,Ir.set(o,ir(Ir.get(o)||null,e,t,n,r,i)),!0}return!1}function id(e){var t=qt(e.target);if(t!==null){var n=pn(t);if(n!==null){if(t=n.tag,t===13){if(t=Qc(n),t!==null){e.blockedOn=t,rd(e.priority,function(){td(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ll=r,n.target.dispatchEvent(r),Ll=null}else return t=ei(n),t!==null&&Aa(t),e.blockedOn=n,!1;t.shift()}return!0}function Hs(e,t,n){Fi(e)&&n.delete(t)}function xh(){Ul=!1,Tt!==null&&Fi(Tt)&&(Tt=null),It!==null&&Fi(It)&&(It=null),Rt!==null&&Fi(Rt)&&(Rt=null),Tr.forEach(Hs),Ir.forEach(Hs)}function or(e,t){e.blockedOn===t&&(e.blockedOn=null,Ul||(Ul=!0,ze.unstable_scheduleCallback(ze.unstable_NormalPriority,xh)))}function Rr(e){function t(i){return or(i,e)}if(0<di.length){or(di[0],e);for(var n=1;n<di.length;n++){var r=di[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Tt!==null&&or(Tt,e),It!==null&&or(It,e),Rt!==null&&or(Rt,e),Tr.forEach(t),Ir.forEach(t),n=0;n<Et.length;n++)r=Et[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Et.length&&(n=Et[0],n.blockedOn===null);)id(n),n.blockedOn===null&&Et.shift()}var Rn=xt.ReactCurrentBatchConfig,Ki=!0;function vh(e,t,n,r){var i=U,o=Rn.transition;Rn.transition=null;try{U=1,Wa(e,t,n,r)}finally{U=i,Rn.transition=o}}function yh(e,t,n,r){var i=U,o=Rn.transition;Rn.transition=null;try{U=4,Wa(e,t,n,r)}finally{U=i,Rn.transition=o}}function Wa(e,t,n,r){if(Ki){var i=Dl(e,t,n,r);if(i===null)il(e,t,r,Yi,n),Vs(e,r);else if(gh(i,e,t,n,r))r.stopPropagation();else if(Vs(e,r),t&4&&-1<mh.indexOf(e)){for(;i!==null;){var o=ei(i);if(o!==null&&ed(o),o=Dl(e,t,n,r),o===null&&il(e,t,r,Yi,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else il(e,t,r,null,n)}}var Yi=null;function Dl(e,t,n,r){if(Yi=null,e=Ba(r),e=qt(e),e!==null)if(t=pn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Qc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Yi=e,null}function od(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lh()){case Ua:return 1;case qc:return 4;case Qi:case ah:return 16;case Xc:return 536870912;default:return 16}default:return 16}}var Ft=null,Va=null,Pi=null;function ld(){if(Pi)return Pi;var e,t=Va,n=t.length,r,i="value"in Ft?Ft.value:Ft.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===i[o-r];r++);return Pi=i.slice(e,1<r?1-r:void 0)}function zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fi(){return!0}function Qs(){return!1}function Te(e){function t(n,r,i,o,l){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?fi:Qs,this.isPropagationStopped=Qs,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fi)},persist:function(){},isPersistent:fi}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ha=Te(Yn),Zr=q({},Yn,{view:0,detail:0}),wh=Te(Zr),Yo,qo,lr,wo=q({},Zr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lr&&(lr&&e.type==="mousemove"?(Yo=e.screenX-lr.screenX,qo=e.screenY-lr.screenY):qo=Yo=0,lr=e),Yo)},movementY:function(e){return"movementY"in e?e.movementY:qo}}),Gs=Te(wo),kh=q({},wo,{dataTransfer:0}),Sh=Te(kh),jh=q({},Zr,{relatedTarget:0}),Xo=Te(jh),Ch=q({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0}),bh=Te(Ch),Eh=q({},Yn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nh=Te(Eh),Fh=q({},Yn,{data:0}),Ks=Te(Fh),Ph={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_h={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Th(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_h[e])?!!t[e]:!1}function Qa(){return Th}var Ih=q({},Zr,{key:function(e){if(e.key){var t=Ph[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qa,charCode:function(e){return e.type==="keypress"?zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rh=Te(Ih),Lh=q({},wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ys=Te(Lh),$h=q({},Zr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qa}),Oh=Te($h),Mh=q({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bh=Te(Mh),Uh=q({},wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dh=Te(Uh),Ah=[9,13,27,32],Ga=pt&&"CompositionEvent"in window,wr=null;pt&&"documentMode"in document&&(wr=document.documentMode);var Wh=pt&&"TextEvent"in window&&!wr,ad=pt&&(!Ga||wr&&8<wr&&11>=wr),qs=" ",Xs=!1;function sd(e,t){switch(e){case"keyup":return Ah.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ud(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kn=!1;function Vh(e,t){switch(e){case"compositionend":return ud(t);case"keypress":return t.which!==32?null:(Xs=!0,qs);case"textInput":return e=t.data,e===qs&&Xs?null:e;default:return null}}function Hh(e,t){if(kn)return e==="compositionend"||!Ga&&sd(e,t)?(e=ld(),Pi=Va=Ft=null,kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ad&&t.locale!=="ko"?null:t.data;default:return null}}var Qh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Js(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Qh[e.type]:t==="textarea"}function cd(e,t,n,r){Dc(r),t=qi(t,"onChange"),0<t.length&&(n=new Ha("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var kr=null,Lr=null;function Gh(e){kd(e,0)}function ko(e){var t=Cn(e);if(Rc(t))return e}function Kh(e,t){if(e==="change")return t}var dd=!1;if(pt){var Jo;if(pt){var Zo="oninput"in document;if(!Zo){var Zs=document.createElement("div");Zs.setAttribute("oninput","return;"),Zo=typeof Zs.oninput=="function"}Jo=Zo}else Jo=!1;dd=Jo&&(!document.documentMode||9<document.documentMode)}function eu(){kr&&(kr.detachEvent("onpropertychange",fd),Lr=kr=null)}function fd(e){if(e.propertyName==="value"&&ko(Lr)){var t=[];cd(t,Lr,e,Ba(e)),Hc(Gh,t)}}function Yh(e,t,n){e==="focusin"?(eu(),kr=t,Lr=n,kr.attachEvent("onpropertychange",fd)):e==="focusout"&&eu()}function qh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ko(Lr)}function Xh(e,t){if(e==="click")return ko(t)}function Jh(e,t){if(e==="input"||e==="change")return ko(t)}function Zh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Je=typeof Object.is=="function"?Object.is:Zh;function $r(e,t){if(Je(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!jl.call(t,i)||!Je(e[i],t[i]))return!1}return!0}function tu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function nu(e,t){var n=tu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=tu(n)}}function pd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hd(){for(var e=window,t=Wi();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wi(e.document)}return t}function Ka(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function em(e){var t=hd(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&pd(n.ownerDocument.documentElement,n)){if(r!==null&&Ka(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=nu(n,o);var l=nu(n,r);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tm=pt&&"documentMode"in document&&11>=document.documentMode,Sn=null,Al=null,Sr=null,Wl=!1;function ru(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wl||Sn==null||Sn!==Wi(r)||(r=Sn,"selectionStart"in r&&Ka(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Sr&&$r(Sr,r)||(Sr=r,r=qi(Al,"onSelect"),0<r.length&&(t=new Ha("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Sn)))}function pi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var jn={animationend:pi("Animation","AnimationEnd"),animationiteration:pi("Animation","AnimationIteration"),animationstart:pi("Animation","AnimationStart"),transitionend:pi("Transition","TransitionEnd")},el={},md={};pt&&(md=document.createElement("div").style,"AnimationEvent"in window||(delete jn.animationend.animation,delete jn.animationiteration.animation,delete jn.animationstart.animation),"TransitionEvent"in window||delete jn.transitionend.transition);function So(e){if(el[e])return el[e];if(!jn[e])return e;var t=jn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in md)return el[e]=t[n];return e}var gd=So("animationend"),xd=So("animationiteration"),vd=So("animationstart"),yd=So("transitionend"),wd=new Map,iu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){wd.set(e,t),fn(t,[e])}for(var tl=0;tl<iu.length;tl++){var nl=iu[tl],nm=nl.toLowerCase(),rm=nl[0].toUpperCase()+nl.slice(1);Vt(nm,"on"+rm)}Vt(gd,"onAnimationEnd");Vt(xd,"onAnimationIteration");Vt(vd,"onAnimationStart");Vt("dblclick","onDoubleClick");Vt("focusin","onFocus");Vt("focusout","onBlur");Vt(yd,"onTransitionEnd");Mn("onMouseEnter",["mouseout","mouseover"]);Mn("onMouseLeave",["mouseout","mouseover"]);Mn("onPointerEnter",["pointerout","pointerover"]);Mn("onPointerLeave",["pointerout","pointerover"]);fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),im=new Set("cancel close invalid load scroll toggle".split(" ").concat(mr));function ou(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,nh(r,t,void 0,e),e.currentTarget=null}function kd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var l=r.length-1;0<=l;l--){var s=r[l],u=s.instance,c=s.currentTarget;if(s=s.listener,u!==o&&i.isPropagationStopped())break e;ou(i,s,c),o=u}else for(l=0;l<r.length;l++){if(s=r[l],u=s.instance,c=s.currentTarget,s=s.listener,u!==o&&i.isPropagationStopped())break e;ou(i,s,c),o=u}}}if(Hi)throw e=Ml,Hi=!1,Ml=null,e}function V(e,t){var n=t[Kl];n===void 0&&(n=t[Kl]=new Set);var r=e+"__bubble";n.has(r)||(Sd(t,e,2,!1),n.add(r))}function rl(e,t,n){var r=0;t&&(r|=4),Sd(n,e,r,t)}var hi="_reactListening"+Math.random().toString(36).slice(2);function Or(e){if(!e[hi]){e[hi]=!0,Pc.forEach(function(n){n!=="selectionchange"&&(im.has(n)||rl(n,!1,e),rl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hi]||(t[hi]=!0,rl("selectionchange",!1,t))}}function Sd(e,t,n,r){switch(od(t)){case 1:var i=vh;break;case 4:i=yh;break;default:i=Wa}n=i.bind(null,t,n,e),i=void 0,!Ol||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function il(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(l===4)for(l=r.return;l!==null;){var u=l.tag;if((u===3||u===4)&&(u=l.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;l=l.return}for(;s!==null;){if(l=qt(s),l===null)return;if(u=l.tag,u===5||u===6){r=o=l;continue e}s=s.parentNode}}r=r.return}Hc(function(){var c=o,h=Ba(n),p=[];e:{var g=wd.get(e);if(g!==void 0){var x=Ha,v=e;switch(e){case"keypress":if(zi(n)===0)break e;case"keydown":case"keyup":x=Rh;break;case"focusin":v="focus",x=Xo;break;case"focusout":v="blur",x=Xo;break;case"beforeblur":case"afterblur":x=Xo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Gs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Sh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Oh;break;case gd:case xd:case vd:x=bh;break;case yd:x=Bh;break;case"scroll":x=wh;break;case"wheel":x=Dh;break;case"copy":case"cut":case"paste":x=Nh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Ys}var y=(t&4)!==0,E=!y&&e==="scroll",f=y?g!==null?g+"Capture":null:g;y=[];for(var d=c,m;d!==null;){m=d;var w=m.stateNode;if(m.tag===5&&w!==null&&(m=w,f!==null&&(w=_r(d,f),w!=null&&y.push(Mr(d,w,m)))),E)break;d=d.return}0<y.length&&(g=new x(g,v,null,n,h),p.push({event:g,listeners:y}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",g&&n!==Ll&&(v=n.relatedTarget||n.fromElement)&&(qt(v)||v[ht]))break e;if((x||g)&&(g=h.window===h?h:(g=h.ownerDocument)?g.defaultView||g.parentWindow:window,x?(v=n.relatedTarget||n.toElement,x=c,v=v?qt(v):null,v!==null&&(E=pn(v),v!==E||v.tag!==5&&v.tag!==6)&&(v=null)):(x=null,v=c),x!==v)){if(y=Gs,w="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(y=Ys,w="onPointerLeave",f="onPointerEnter",d="pointer"),E=x==null?g:Cn(x),m=v==null?g:Cn(v),g=new y(w,d+"leave",x,n,h),g.target=E,g.relatedTarget=m,w=null,qt(h)===c&&(y=new y(f,d+"enter",v,n,h),y.target=m,y.relatedTarget=E,w=y),E=w,x&&v)t:{for(y=x,f=v,d=0,m=y;m;m=xn(m))d++;for(m=0,w=f;w;w=xn(w))m++;for(;0<d-m;)y=xn(y),d--;for(;0<m-d;)f=xn(f),m--;for(;d--;){if(y===f||f!==null&&y===f.alternate)break t;y=xn(y),f=xn(f)}y=null}else y=null;x!==null&&lu(p,g,x,y,!1),v!==null&&E!==null&&lu(p,E,v,y,!0)}}e:{if(g=c?Cn(c):window,x=g.nodeName&&g.nodeName.toLowerCase(),x==="select"||x==="input"&&g.type==="file")var b=Kh;else if(Js(g))if(dd)b=Jh;else{b=qh;var F=Yh}else(x=g.nodeName)&&x.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(b=Xh);if(b&&(b=b(e,c))){cd(p,b,n,h);break e}F&&F(e,g,c),e==="focusout"&&(F=g._wrapperState)&&F.controlled&&g.type==="number"&&zl(g,"number",g.value)}switch(F=c?Cn(c):window,e){case"focusin":(Js(F)||F.contentEditable==="true")&&(Sn=F,Al=c,Sr=null);break;case"focusout":Sr=Al=Sn=null;break;case"mousedown":Wl=!0;break;case"contextmenu":case"mouseup":case"dragend":Wl=!1,ru(p,n,h);break;case"selectionchange":if(tm)break;case"keydown":case"keyup":ru(p,n,h)}var j;if(Ga)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else kn?sd(e,n)&&(N="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(ad&&n.locale!=="ko"&&(kn||N!=="onCompositionStart"?N==="onCompositionEnd"&&kn&&(j=ld()):(Ft=h,Va="value"in Ft?Ft.value:Ft.textContent,kn=!0)),F=qi(c,N),0<F.length&&(N=new Ks(N,e,null,n,h),p.push({event:N,listeners:F}),j?N.data=j:(j=ud(n),j!==null&&(N.data=j)))),(j=Wh?Vh(e,n):Hh(e,n))&&(c=qi(c,"onBeforeInput"),0<c.length&&(h=new Ks("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:c}),h.data=j))}kd(p,t)})}function Mr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qi(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=_r(e,n),o!=null&&r.unshift(Mr(e,o,i)),o=_r(e,t),o!=null&&r.push(Mr(e,o,i))),e=e.return}return r}function xn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function lu(e,t,n,r,i){for(var o=t._reactName,l=[];n!==null&&n!==r;){var s=n,u=s.alternate,c=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&c!==null&&(s=c,i?(u=_r(n,o),u!=null&&l.unshift(Mr(n,u,s))):i||(u=_r(n,o),u!=null&&l.push(Mr(n,u,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var om=/\r\n?/g,lm=/\u0000|\uFFFD/g;function au(e){return(typeof e=="string"?e:""+e).replace(om,`
`).replace(lm,"")}function mi(e,t,n){if(t=au(t),au(e)!==t&&n)throw Error(C(425))}function Xi(){}var Vl=null,Hl=null;function Ql(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Gl=typeof setTimeout=="function"?setTimeout:void 0,am=typeof clearTimeout=="function"?clearTimeout:void 0,su=typeof Promise=="function"?Promise:void 0,sm=typeof queueMicrotask=="function"?queueMicrotask:typeof su<"u"?function(e){return su.resolve(null).then(e).catch(um)}:Gl;function um(e){setTimeout(function(){throw e})}function ol(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Rr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Rr(t)}function Lt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function uu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var qn=Math.random().toString(36).slice(2),tt="__reactFiber$"+qn,Br="__reactProps$"+qn,ht="__reactContainer$"+qn,Kl="__reactEvents$"+qn,cm="__reactListeners$"+qn,dm="__reactHandles$"+qn;function qt(e){var t=e[tt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ht]||n[tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=uu(e);e!==null;){if(n=e[tt])return n;e=uu(e)}return t}e=n,n=e.parentNode}return null}function ei(e){return e=e[tt]||e[ht],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Cn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(C(33))}function jo(e){return e[Br]||null}var Yl=[],bn=-1;function Ht(e){return{current:e}}function Q(e){0>bn||(e.current=Yl[bn],Yl[bn]=null,bn--)}function W(e,t){bn++,Yl[bn]=e.current,e.current=t}var Wt={},ge=Ht(Wt),je=Ht(!1),ln=Wt;function Bn(e,t){var n=e.type.contextTypes;if(!n)return Wt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Ce(e){return e=e.childContextTypes,e!=null}function Ji(){Q(je),Q(ge)}function cu(e,t,n){if(ge.current!==Wt)throw Error(C(168));W(ge,t),W(je,n)}function jd(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(C(108,Yp(e)||"Unknown",i));return q({},n,r)}function Zi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wt,ln=ge.current,W(ge,e),W(je,je.current),!0}function du(e,t,n){var r=e.stateNode;if(!r)throw Error(C(169));n?(e=jd(e,t,ln),r.__reactInternalMemoizedMergedChildContext=e,Q(je),Q(ge),W(ge,e)):Q(je),W(je,n)}var st=null,Co=!1,ll=!1;function Cd(e){st===null?st=[e]:st.push(e)}function fm(e){Co=!0,Cd(e)}function Qt(){if(!ll&&st!==null){ll=!0;var e=0,t=U;try{var n=st;for(U=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}st=null,Co=!1}catch(i){throw st!==null&&(st=st.slice(e+1)),Yc(Ua,Qt),i}finally{U=t,ll=!1}}return null}var En=[],Nn=0,eo=null,to=0,Le=[],$e=0,an=null,ct=1,dt="";function Gt(e,t){En[Nn++]=to,En[Nn++]=eo,eo=e,to=t}function bd(e,t,n){Le[$e++]=ct,Le[$e++]=dt,Le[$e++]=an,an=e;var r=ct;e=dt;var i=32-Ye(r)-1;r&=~(1<<i),n+=1;var o=32-Ye(t)+i;if(30<o){var l=i-i%5;o=(r&(1<<l)-1).toString(32),r>>=l,i-=l,ct=1<<32-Ye(t)+i|n<<i|r,dt=o+e}else ct=1<<o|n<<i|r,dt=e}function Ya(e){e.return!==null&&(Gt(e,1),bd(e,1,0))}function qa(e){for(;e===eo;)eo=En[--Nn],En[Nn]=null,to=En[--Nn],En[Nn]=null;for(;e===an;)an=Le[--$e],Le[$e]=null,dt=Le[--$e],Le[$e]=null,ct=Le[--$e],Le[$e]=null}var Pe=null,Fe=null,G=!1,Ke=null;function Ed(e,t){var n=Oe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function fu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Pe=e,Fe=Lt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Pe=e,Fe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=an!==null?{id:ct,overflow:dt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Oe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Pe=e,Fe=null,!0):!1;default:return!1}}function ql(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Xl(e){if(G){var t=Fe;if(t){var n=t;if(!fu(e,t)){if(ql(e))throw Error(C(418));t=Lt(n.nextSibling);var r=Pe;t&&fu(e,t)?Ed(r,n):(e.flags=e.flags&-4097|2,G=!1,Pe=e)}}else{if(ql(e))throw Error(C(418));e.flags=e.flags&-4097|2,G=!1,Pe=e}}}function pu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Pe=e}function gi(e){if(e!==Pe)return!1;if(!G)return pu(e),G=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ql(e.type,e.memoizedProps)),t&&(t=Fe)){if(ql(e))throw Nd(),Error(C(418));for(;t;)Ed(e,t),t=Lt(t.nextSibling)}if(pu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Fe=Lt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Fe=null}}else Fe=Pe?Lt(e.stateNode.nextSibling):null;return!0}function Nd(){for(var e=Fe;e;)e=Lt(e.nextSibling)}function Un(){Fe=Pe=null,G=!1}function Xa(e){Ke===null?Ke=[e]:Ke.push(e)}var pm=xt.ReactCurrentBatchConfig;function ar(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(C(309));var r=n.stateNode}if(!r)throw Error(C(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(l){var s=i.refs;l===null?delete s[o]:s[o]=l},t._stringRef=o,t)}if(typeof e!="string")throw Error(C(284));if(!n._owner)throw Error(C(290,e))}return e}function xi(e,t){throw e=Object.prototype.toString.call(t),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function hu(e){var t=e._init;return t(e._payload)}function Fd(e){function t(f,d){if(e){var m=f.deletions;m===null?(f.deletions=[d],f.flags|=16):m.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function i(f,d){return f=Bt(f,d),f.index=0,f.sibling=null,f}function o(f,d,m){return f.index=m,e?(m=f.alternate,m!==null?(m=m.index,m<d?(f.flags|=2,d):m):(f.flags|=2,d)):(f.flags|=1048576,d)}function l(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,d,m,w){return d===null||d.tag!==6?(d=pl(m,f.mode,w),d.return=f,d):(d=i(d,m),d.return=f,d)}function u(f,d,m,w){var b=m.type;return b===wn?h(f,d,m.props.children,w,m.key):d!==null&&(d.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ct&&hu(b)===d.type)?(w=i(d,m.props),w.ref=ar(f,d,m),w.return=f,w):(w=Oi(m.type,m.key,m.props,null,f.mode,w),w.ref=ar(f,d,m),w.return=f,w)}function c(f,d,m,w){return d===null||d.tag!==4||d.stateNode.containerInfo!==m.containerInfo||d.stateNode.implementation!==m.implementation?(d=hl(m,f.mode,w),d.return=f,d):(d=i(d,m.children||[]),d.return=f,d)}function h(f,d,m,w,b){return d===null||d.tag!==7?(d=nn(m,f.mode,w,b),d.return=f,d):(d=i(d,m),d.return=f,d)}function p(f,d,m){if(typeof d=="string"&&d!==""||typeof d=="number")return d=pl(""+d,f.mode,m),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case li:return m=Oi(d.type,d.key,d.props,null,f.mode,m),m.ref=ar(f,null,d),m.return=f,m;case yn:return d=hl(d,f.mode,m),d.return=f,d;case Ct:var w=d._init;return p(f,w(d._payload),m)}if(pr(d)||nr(d))return d=nn(d,f.mode,m,null),d.return=f,d;xi(f,d)}return null}function g(f,d,m,w){var b=d!==null?d.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return b!==null?null:s(f,d,""+m,w);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case li:return m.key===b?u(f,d,m,w):null;case yn:return m.key===b?c(f,d,m,w):null;case Ct:return b=m._init,g(f,d,b(m._payload),w)}if(pr(m)||nr(m))return b!==null?null:h(f,d,m,w,null);xi(f,m)}return null}function x(f,d,m,w,b){if(typeof w=="string"&&w!==""||typeof w=="number")return f=f.get(m)||null,s(d,f,""+w,b);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case li:return f=f.get(w.key===null?m:w.key)||null,u(d,f,w,b);case yn:return f=f.get(w.key===null?m:w.key)||null,c(d,f,w,b);case Ct:var F=w._init;return x(f,d,m,F(w._payload),b)}if(pr(w)||nr(w))return f=f.get(m)||null,h(d,f,w,b,null);xi(d,w)}return null}function v(f,d,m,w){for(var b=null,F=null,j=d,N=d=0,B=null;j!==null&&N<m.length;N++){j.index>N?(B=j,j=null):B=j.sibling;var T=g(f,j,m[N],w);if(T===null){j===null&&(j=B);break}e&&j&&T.alternate===null&&t(f,j),d=o(T,d,N),F===null?b=T:F.sibling=T,F=T,j=B}if(N===m.length)return n(f,j),G&&Gt(f,N),b;if(j===null){for(;N<m.length;N++)j=p(f,m[N],w),j!==null&&(d=o(j,d,N),F===null?b=j:F.sibling=j,F=j);return G&&Gt(f,N),b}for(j=r(f,j);N<m.length;N++)B=x(j,f,N,m[N],w),B!==null&&(e&&B.alternate!==null&&j.delete(B.key===null?N:B.key),d=o(B,d,N),F===null?b=B:F.sibling=B,F=B);return e&&j.forEach(function(Z){return t(f,Z)}),G&&Gt(f,N),b}function y(f,d,m,w){var b=nr(m);if(typeof b!="function")throw Error(C(150));if(m=b.call(m),m==null)throw Error(C(151));for(var F=b=null,j=d,N=d=0,B=null,T=m.next();j!==null&&!T.done;N++,T=m.next()){j.index>N?(B=j,j=null):B=j.sibling;var Z=g(f,j,T.value,w);if(Z===null){j===null&&(j=B);break}e&&j&&Z.alternate===null&&t(f,j),d=o(Z,d,N),F===null?b=Z:F.sibling=Z,F=Z,j=B}if(T.done)return n(f,j),G&&Gt(f,N),b;if(j===null){for(;!T.done;N++,T=m.next())T=p(f,T.value,w),T!==null&&(d=o(T,d,N),F===null?b=T:F.sibling=T,F=T);return G&&Gt(f,N),b}for(j=r(f,j);!T.done;N++,T=m.next())T=x(j,f,N,T.value,w),T!==null&&(e&&T.alternate!==null&&j.delete(T.key===null?N:T.key),d=o(T,d,N),F===null?b=T:F.sibling=T,F=T);return e&&j.forEach(function(Ae){return t(f,Ae)}),G&&Gt(f,N),b}function E(f,d,m,w){if(typeof m=="object"&&m!==null&&m.type===wn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case li:e:{for(var b=m.key,F=d;F!==null;){if(F.key===b){if(b=m.type,b===wn){if(F.tag===7){n(f,F.sibling),d=i(F,m.props.children),d.return=f,f=d;break e}}else if(F.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ct&&hu(b)===F.type){n(f,F.sibling),d=i(F,m.props),d.ref=ar(f,F,m),d.return=f,f=d;break e}n(f,F);break}else t(f,F);F=F.sibling}m.type===wn?(d=nn(m.props.children,f.mode,w,m.key),d.return=f,f=d):(w=Oi(m.type,m.key,m.props,null,f.mode,w),w.ref=ar(f,d,m),w.return=f,f=w)}return l(f);case yn:e:{for(F=m.key;d!==null;){if(d.key===F)if(d.tag===4&&d.stateNode.containerInfo===m.containerInfo&&d.stateNode.implementation===m.implementation){n(f,d.sibling),d=i(d,m.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=hl(m,f.mode,w),d.return=f,f=d}return l(f);case Ct:return F=m._init,E(f,d,F(m._payload),w)}if(pr(m))return v(f,d,m,w);if(nr(m))return y(f,d,m,w);xi(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,d!==null&&d.tag===6?(n(f,d.sibling),d=i(d,m),d.return=f,f=d):(n(f,d),d=pl(m,f.mode,w),d.return=f,f=d),l(f)):n(f,d)}return E}var Dn=Fd(!0),Pd=Fd(!1),no=Ht(null),ro=null,Fn=null,Ja=null;function Za(){Ja=Fn=ro=null}function es(e){var t=no.current;Q(no),e._currentValue=t}function Jl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ln(e,t){ro=e,Ja=Fn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Se=!0),e.firstContext=null)}function Be(e){var t=e._currentValue;if(Ja!==e)if(e={context:e,memoizedValue:t,next:null},Fn===null){if(ro===null)throw Error(C(308));Fn=e,ro.dependencies={lanes:0,firstContext:e}}else Fn=Fn.next=e;return t}var Xt=null;function ts(e){Xt===null?Xt=[e]:Xt.push(e)}function zd(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,ts(t)):(n.next=i.next,i.next=n),t.interleaved=n,mt(e,r)}function mt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var bt=!1;function ns(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _d(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ft(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function $t(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,$&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,mt(e,n)}return i=r.interleaved,i===null?(t.next=t,ts(r)):(t.next=i.next,i.next=t),r.interleaved=t,mt(e,n)}function _i(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Da(e,n)}}function mu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function io(e,t,n,r){var i=e.updateQueue;bt=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var u=s,c=u.next;u.next=null,l===null?o=c:l.next=c,l=u;var h=e.alternate;h!==null&&(h=h.updateQueue,s=h.lastBaseUpdate,s!==l&&(s===null?h.firstBaseUpdate=c:s.next=c,h.lastBaseUpdate=u))}if(o!==null){var p=i.baseState;l=0,h=c=u=null,s=o;do{var g=s.lane,x=s.eventTime;if((r&g)===g){h!==null&&(h=h.next={eventTime:x,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var v=e,y=s;switch(g=t,x=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){p=v.call(x,p,g);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,g=typeof v=="function"?v.call(x,p,g):v,g==null)break e;p=q({},p,g);break e;case 2:bt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[s]:g.push(s))}else x={eventTime:x,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},h===null?(c=h=x,u=p):h=h.next=x,l|=g;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;g=s,s=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(h===null&&(u=p),i.baseState=u,i.firstBaseUpdate=c,i.lastBaseUpdate=h,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);un|=l,e.lanes=l,e.memoizedState=p}}function gu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(C(191,i));i.call(r)}}}var ti={},rt=Ht(ti),Ur=Ht(ti),Dr=Ht(ti);function Jt(e){if(e===ti)throw Error(C(174));return e}function rs(e,t){switch(W(Dr,t),W(Ur,e),W(rt,ti),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Tl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Tl(t,e)}Q(rt),W(rt,t)}function An(){Q(rt),Q(Ur),Q(Dr)}function Td(e){Jt(Dr.current);var t=Jt(rt.current),n=Tl(t,e.type);t!==n&&(W(Ur,e),W(rt,n))}function is(e){Ur.current===e&&(Q(rt),Q(Ur))}var K=Ht(0);function oo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var al=[];function os(){for(var e=0;e<al.length;e++)al[e]._workInProgressVersionPrimary=null;al.length=0}var Ti=xt.ReactCurrentDispatcher,sl=xt.ReactCurrentBatchConfig,sn=0,Y=null,ie=null,ae=null,lo=!1,jr=!1,Ar=0,hm=0;function pe(){throw Error(C(321))}function ls(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Je(e[n],t[n]))return!1;return!0}function as(e,t,n,r,i,o){if(sn=o,Y=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ti.current=e===null||e.memoizedState===null?vm:ym,e=n(r,i),jr){o=0;do{if(jr=!1,Ar=0,25<=o)throw Error(C(301));o+=1,ae=ie=null,t.updateQueue=null,Ti.current=wm,e=n(r,i)}while(jr)}if(Ti.current=ao,t=ie!==null&&ie.next!==null,sn=0,ae=ie=Y=null,lo=!1,t)throw Error(C(300));return e}function ss(){var e=Ar!==0;return Ar=0,e}function et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ae===null?Y.memoizedState=ae=e:ae=ae.next=e,ae}function Ue(){if(ie===null){var e=Y.alternate;e=e!==null?e.memoizedState:null}else e=ie.next;var t=ae===null?Y.memoizedState:ae.next;if(t!==null)ae=t,ie=e;else{if(e===null)throw Error(C(310));ie=e,e={memoizedState:ie.memoizedState,baseState:ie.baseState,baseQueue:ie.baseQueue,queue:ie.queue,next:null},ae===null?Y.memoizedState=ae=e:ae=ae.next=e}return ae}function Wr(e,t){return typeof t=="function"?t(e):t}function ul(e){var t=Ue(),n=t.queue;if(n===null)throw Error(C(311));n.lastRenderedReducer=e;var r=ie,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var s=l=null,u=null,c=o;do{var h=c.lane;if((sn&h)===h)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(s=u=p,l=r):u=u.next=p,Y.lanes|=h,un|=h}c=c.next}while(c!==null&&c!==o);u===null?l=r:u.next=s,Je(r,t.memoizedState)||(Se=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,Y.lanes|=o,un|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function cl(e){var t=Ue(),n=t.queue;if(n===null)throw Error(C(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do o=e(o,l.action),l=l.next;while(l!==i);Je(o,t.memoizedState)||(Se=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Id(){}function Rd(e,t){var n=Y,r=Ue(),i=t(),o=!Je(r.memoizedState,i);if(o&&(r.memoizedState=i,Se=!0),r=r.queue,us(Od.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||ae!==null&&ae.memoizedState.tag&1){if(n.flags|=2048,Vr(9,$d.bind(null,n,r,i,t),void 0,null),se===null)throw Error(C(349));sn&30||Ld(n,t,i)}return i}function Ld(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Y.updateQueue,t===null?(t={lastEffect:null,stores:null},Y.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function $d(e,t,n,r){t.value=n,t.getSnapshot=r,Md(t)&&Bd(e)}function Od(e,t,n){return n(function(){Md(t)&&Bd(e)})}function Md(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Je(e,n)}catch{return!0}}function Bd(e){var t=mt(e,1);t!==null&&qe(t,e,1,-1)}function xu(e){var t=et();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wr,lastRenderedState:e},t.queue=e,e=e.dispatch=xm.bind(null,Y,e),[t.memoizedState,e]}function Vr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Y.updateQueue,t===null?(t={lastEffect:null,stores:null},Y.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ud(){return Ue().memoizedState}function Ii(e,t,n,r){var i=et();Y.flags|=e,i.memoizedState=Vr(1|t,n,void 0,r===void 0?null:r)}function bo(e,t,n,r){var i=Ue();r=r===void 0?null:r;var o=void 0;if(ie!==null){var l=ie.memoizedState;if(o=l.destroy,r!==null&&ls(r,l.deps)){i.memoizedState=Vr(t,n,o,r);return}}Y.flags|=e,i.memoizedState=Vr(1|t,n,o,r)}function vu(e,t){return Ii(8390656,8,e,t)}function us(e,t){return bo(2048,8,e,t)}function Dd(e,t){return bo(4,2,e,t)}function Ad(e,t){return bo(4,4,e,t)}function Wd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Vd(e,t,n){return n=n!=null?n.concat([e]):null,bo(4,4,Wd.bind(null,t,e),n)}function cs(){}function Hd(e,t){var n=Ue();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ls(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qd(e,t){var n=Ue();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ls(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Gd(e,t,n){return sn&21?(Je(n,t)||(n=Jc(),Y.lanes|=n,un|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Se=!0),e.memoizedState=n)}function mm(e,t){var n=U;U=n!==0&&4>n?n:4,e(!0);var r=sl.transition;sl.transition={};try{e(!1),t()}finally{U=n,sl.transition=r}}function Kd(){return Ue().memoizedState}function gm(e,t,n){var r=Mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Yd(e))qd(t,n);else if(n=zd(e,t,n,r),n!==null){var i=ve();qe(n,e,r,i),Xd(n,t,r)}}function xm(e,t,n){var r=Mt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yd(e))qd(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var l=t.lastRenderedState,s=o(l,n);if(i.hasEagerState=!0,i.eagerState=s,Je(s,l)){var u=t.interleaved;u===null?(i.next=i,ts(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=zd(e,t,i,r),n!==null&&(i=ve(),qe(n,e,r,i),Xd(n,t,r))}}function Yd(e){var t=e.alternate;return e===Y||t!==null&&t===Y}function qd(e,t){jr=lo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xd(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Da(e,n)}}var ao={readContext:Be,useCallback:pe,useContext:pe,useEffect:pe,useImperativeHandle:pe,useInsertionEffect:pe,useLayoutEffect:pe,useMemo:pe,useReducer:pe,useRef:pe,useState:pe,useDebugValue:pe,useDeferredValue:pe,useTransition:pe,useMutableSource:pe,useSyncExternalStore:pe,useId:pe,unstable_isNewReconciler:!1},vm={readContext:Be,useCallback:function(e,t){return et().memoizedState=[e,t===void 0?null:t],e},useContext:Be,useEffect:vu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ii(4194308,4,Wd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ii(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ii(4,2,e,t)},useMemo:function(e,t){var n=et();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=et();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=gm.bind(null,Y,e),[r.memoizedState,e]},useRef:function(e){var t=et();return e={current:e},t.memoizedState=e},useState:xu,useDebugValue:cs,useDeferredValue:function(e){return et().memoizedState=e},useTransition:function(){var e=xu(!1),t=e[0];return e=mm.bind(null,e[1]),et().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Y,i=et();if(G){if(n===void 0)throw Error(C(407));n=n()}else{if(n=t(),se===null)throw Error(C(349));sn&30||Ld(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,vu(Od.bind(null,r,o,e),[e]),r.flags|=2048,Vr(9,$d.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=et(),t=se.identifierPrefix;if(G){var n=dt,r=ct;n=(r&~(1<<32-Ye(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ar++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=hm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ym={readContext:Be,useCallback:Hd,useContext:Be,useEffect:us,useImperativeHandle:Vd,useInsertionEffect:Dd,useLayoutEffect:Ad,useMemo:Qd,useReducer:ul,useRef:Ud,useState:function(){return ul(Wr)},useDebugValue:cs,useDeferredValue:function(e){var t=Ue();return Gd(t,ie.memoizedState,e)},useTransition:function(){var e=ul(Wr)[0],t=Ue().memoizedState;return[e,t]},useMutableSource:Id,useSyncExternalStore:Rd,useId:Kd,unstable_isNewReconciler:!1},wm={readContext:Be,useCallback:Hd,useContext:Be,useEffect:us,useImperativeHandle:Vd,useInsertionEffect:Dd,useLayoutEffect:Ad,useMemo:Qd,useReducer:cl,useRef:Ud,useState:function(){return cl(Wr)},useDebugValue:cs,useDeferredValue:function(e){var t=Ue();return ie===null?t.memoizedState=e:Gd(t,ie.memoizedState,e)},useTransition:function(){var e=cl(Wr)[0],t=Ue().memoizedState;return[e,t]},useMutableSource:Id,useSyncExternalStore:Rd,useId:Kd,unstable_isNewReconciler:!1};function He(e,t){if(e&&e.defaultProps){t=q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Zl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Eo={isMounted:function(e){return(e=e._reactInternals)?pn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ve(),i=Mt(e),o=ft(r,i);o.payload=t,n!=null&&(o.callback=n),t=$t(e,o,i),t!==null&&(qe(t,e,i,r),_i(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ve(),i=Mt(e),o=ft(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=$t(e,o,i),t!==null&&(qe(t,e,i,r),_i(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ve(),r=Mt(e),i=ft(n,r);i.tag=2,t!=null&&(i.callback=t),t=$t(e,i,r),t!==null&&(qe(t,e,r,n),_i(t,e,r))}};function yu(e,t,n,r,i,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):t.prototype&&t.prototype.isPureReactComponent?!$r(n,r)||!$r(i,o):!0}function Jd(e,t,n){var r=!1,i=Wt,o=t.contextType;return typeof o=="object"&&o!==null?o=Be(o):(i=Ce(t)?ln:ge.current,r=t.contextTypes,o=(r=r!=null)?Bn(e,i):Wt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Eo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function wu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Eo.enqueueReplaceState(t,t.state,null)}function ea(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ns(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Be(o):(o=Ce(t)?ln:ge.current,i.context=Bn(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Zl(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Eo.enqueueReplaceState(i,i.state,null),io(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Wn(e,t){try{var n="",r=t;do n+=Kp(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function dl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ta(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var km=typeof WeakMap=="function"?WeakMap:Map;function Zd(e,t,n){n=ft(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){uo||(uo=!0,da=r),ta(e,t)},n}function ef(e,t,n){n=ft(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){ta(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){ta(e,t),typeof r!="function"&&(Ot===null?Ot=new Set([this]):Ot.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function ku(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new km;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Lm.bind(null,e,t,n),t.then(e,e))}function Su(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ju(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=ft(-1,1),t.tag=2,$t(n,t,1))),n.lanes|=1),e)}var Sm=xt.ReactCurrentOwner,Se=!1;function xe(e,t,n,r){t.child=e===null?Pd(t,null,n,r):Dn(t,e.child,n,r)}function Cu(e,t,n,r,i){n=n.render;var o=t.ref;return Ln(t,i),r=as(e,t,n,r,o,i),n=ss(),e!==null&&!Se?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,gt(e,t,i)):(G&&n&&Ya(t),t.flags|=1,xe(e,t,r,i),t.child)}function bu(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!vs(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,tf(e,t,o,r,i)):(e=Oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:$r,n(l,r)&&e.ref===t.ref)return gt(e,t,i)}return t.flags|=1,e=Bt(o,r),e.ref=t.ref,e.return=t,t.child=e}function tf(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if($r(o,r)&&e.ref===t.ref)if(Se=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(Se=!0);else return t.lanes=e.lanes,gt(e,t,i)}return na(e,t,n,r,i)}function nf(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},W(zn,Ne),Ne|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,W(zn,Ne),Ne|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,W(zn,Ne),Ne|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,W(zn,Ne),Ne|=r;return xe(e,t,i,n),t.child}function rf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function na(e,t,n,r,i){var o=Ce(n)?ln:ge.current;return o=Bn(t,o),Ln(t,i),n=as(e,t,n,r,o,i),r=ss(),e!==null&&!Se?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,gt(e,t,i)):(G&&r&&Ya(t),t.flags|=1,xe(e,t,n,i),t.child)}function Eu(e,t,n,r,i){if(Ce(n)){var o=!0;Zi(t)}else o=!1;if(Ln(t,i),t.stateNode===null)Ri(e,t),Jd(t,n,r),ea(t,n,r,i),r=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var u=l.context,c=n.contextType;typeof c=="object"&&c!==null?c=Be(c):(c=Ce(n)?ln:ge.current,c=Bn(t,c));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function";p||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==r||u!==c)&&wu(t,l,r,c),bt=!1;var g=t.memoizedState;l.state=g,io(t,r,l,i),u=t.memoizedState,s!==r||g!==u||je.current||bt?(typeof h=="function"&&(Zl(t,n,h,r),u=t.memoizedState),(s=bt||yu(t,n,s,r,g,u,c))?(p||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),l.props=r,l.state=u,l.context=c,r=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,_d(e,t),s=t.memoizedProps,c=t.type===t.elementType?s:He(t.type,s),l.props=c,p=t.pendingProps,g=l.context,u=n.contextType,typeof u=="object"&&u!==null?u=Be(u):(u=Ce(n)?ln:ge.current,u=Bn(t,u));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==p||g!==u)&&wu(t,l,r,u),bt=!1,g=t.memoizedState,l.state=g,io(t,r,l,i);var v=t.memoizedState;s!==p||g!==v||je.current||bt?(typeof x=="function"&&(Zl(t,n,x,r),v=t.memoizedState),(c=bt||yu(t,n,c,r,g,v,u)||!1)?(h||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,v,u),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,v,u)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),l.props=r,l.state=v,l.context=u,r=c):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return ra(e,t,n,r,o,i)}function ra(e,t,n,r,i,o){rf(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return i&&du(t,n,!1),gt(e,t,o);r=t.stateNode,Sm.current=t;var s=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=Dn(t,e.child,null,o),t.child=Dn(t,null,s,o)):xe(e,t,s,o),t.memoizedState=r.state,i&&du(t,n,!0),t.child}function of(e){var t=e.stateNode;t.pendingContext?cu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&cu(e,t.context,!1),rs(e,t.containerInfo)}function Nu(e,t,n,r,i){return Un(),Xa(i),t.flags|=256,xe(e,t,n,r),t.child}var ia={dehydrated:null,treeContext:null,retryLane:0};function oa(e){return{baseLanes:e,cachePool:null,transitions:null}}function lf(e,t,n){var r=t.pendingProps,i=K.current,o=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),W(K,i&1),e===null)return Xl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,o?(r=t.mode,o=t.child,l={mode:"hidden",children:l},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=l):o=Po(l,r,0,null),e=nn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=oa(n),t.memoizedState=ia,e):ds(t,l));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return jm(e,t,l,r,s,i,n);if(o){o=r.fallback,l=t.mode,i=e.child,s=i.sibling;var u={mode:"hidden",children:r.children};return!(l&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Bt(i,u),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?o=Bt(s,o):(o=nn(o,l,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,l=e.child.memoizedState,l=l===null?oa(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~n,t.memoizedState=ia,r}return o=e.child,e=o.sibling,r=Bt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ds(e,t){return t=Po({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function vi(e,t,n,r){return r!==null&&Xa(r),Dn(t,e.child,null,n),e=ds(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function jm(e,t,n,r,i,o,l){if(n)return t.flags&256?(t.flags&=-257,r=dl(Error(C(422))),vi(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=Po({mode:"visible",children:r.children},i,0,null),o=nn(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Dn(t,e.child,null,l),t.child.memoizedState=oa(l),t.memoizedState=ia,o);if(!(t.mode&1))return vi(e,t,l,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(C(419)),r=dl(o,r,void 0),vi(e,t,l,r)}if(s=(l&e.childLanes)!==0,Se||s){if(r=se,r!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|l)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,mt(e,i),qe(r,e,i,-1))}return xs(),r=dl(Error(C(421))),vi(e,t,l,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=$m.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,Fe=Lt(i.nextSibling),Pe=t,G=!0,Ke=null,e!==null&&(Le[$e++]=ct,Le[$e++]=dt,Le[$e++]=an,ct=e.id,dt=e.overflow,an=t),t=ds(t,r.children),t.flags|=4096,t)}function Fu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Jl(e.return,t,n)}function fl(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function af(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(xe(e,t,r.children,n),r=K.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Fu(e,n,t);else if(e.tag===19)Fu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(W(K,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&oo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),fl(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&oo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}fl(t,!0,n,null,o);break;case"together":fl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ri(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function gt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),un|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(C(153));if(t.child!==null){for(e=t.child,n=Bt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Cm(e,t,n){switch(t.tag){case 3:of(t),Un();break;case 5:Td(t);break;case 1:Ce(t.type)&&Zi(t);break;case 4:rs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;W(no,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(W(K,K.current&1),t.flags|=128,null):n&t.child.childLanes?lf(e,t,n):(W(K,K.current&1),e=gt(e,t,n),e!==null?e.sibling:null);W(K,K.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return af(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),W(K,K.current),r)break;return null;case 22:case 23:return t.lanes=0,nf(e,t,n)}return gt(e,t,n)}var sf,la,uf,cf;sf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};la=function(){};uf=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Jt(rt.current);var o=null;switch(n){case"input":i=Fl(e,i),r=Fl(e,r),o=[];break;case"select":i=q({},i,{value:void 0}),r=q({},r,{value:void 0}),o=[];break;case"textarea":i=_l(e,i),r=_l(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Xi)}Il(n,r);var l;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var s=i[c];for(l in s)s.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Pr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var u=r[c];if(s=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&u!==s&&(u!=null||s!=null))if(c==="style")if(s){for(l in s)!s.hasOwnProperty(l)||u&&u.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in u)u.hasOwnProperty(l)&&s[l]!==u[l]&&(n||(n={}),n[l]=u[l])}else n||(o||(o=[]),o.push(c,n)),n=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(o=o||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Pr.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&V("scroll",e),o||s===u||(o=[])):(o=o||[]).push(c,u))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};cf=function(e,t,n,r){n!==r&&(t.flags|=4)};function sr(e,t){if(!G)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function he(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bm(e,t,n){var r=t.pendingProps;switch(qa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return he(t),null;case 1:return Ce(t.type)&&Ji(),he(t),null;case 3:return r=t.stateNode,An(),Q(je),Q(ge),os(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(gi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ke!==null&&(ha(Ke),Ke=null))),la(e,t),he(t),null;case 5:is(t);var i=Jt(Dr.current);if(n=t.type,e!==null&&t.stateNode!=null)uf(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(C(166));return he(t),null}if(e=Jt(rt.current),gi(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[tt]=t,r[Br]=o,e=(t.mode&1)!==0,n){case"dialog":V("cancel",r),V("close",r);break;case"iframe":case"object":case"embed":V("load",r);break;case"video":case"audio":for(i=0;i<mr.length;i++)V(mr[i],r);break;case"source":V("error",r);break;case"img":case"image":case"link":V("error",r),V("load",r);break;case"details":V("toggle",r);break;case"input":Os(r,o),V("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},V("invalid",r);break;case"textarea":Bs(r,o),V("invalid",r)}Il(n,o),i=null;for(var l in o)if(o.hasOwnProperty(l)){var s=o[l];l==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&mi(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&mi(r.textContent,s,e),i=["children",""+s]):Pr.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&V("scroll",r)}switch(n){case"input":ai(r),Ms(r,o,!0);break;case"textarea":ai(r),Us(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Xi)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Oc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[tt]=t,e[Br]=r,sf(e,t,!1,!1),t.stateNode=e;e:{switch(l=Rl(n,r),n){case"dialog":V("cancel",e),V("close",e),i=r;break;case"iframe":case"object":case"embed":V("load",e),i=r;break;case"video":case"audio":for(i=0;i<mr.length;i++)V(mr[i],e);i=r;break;case"source":V("error",e),i=r;break;case"img":case"image":case"link":V("error",e),V("load",e),i=r;break;case"details":V("toggle",e),i=r;break;case"input":Os(e,r),i=Fl(e,r),V("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=q({},r,{value:void 0}),V("invalid",e);break;case"textarea":Bs(e,r),i=_l(e,r),V("invalid",e);break;default:i=r}Il(n,i),s=i;for(o in s)if(s.hasOwnProperty(o)){var u=s[o];o==="style"?Uc(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Mc(e,u)):o==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&zr(e,u):typeof u=="number"&&zr(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Pr.hasOwnProperty(o)?u!=null&&o==="onScroll"&&V("scroll",e):u!=null&&La(e,o,u,l))}switch(n){case"input":ai(e),Ms(e,r,!1);break;case"textarea":ai(e),Us(e);break;case"option":r.value!=null&&e.setAttribute("value",""+At(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?_n(e,!!r.multiple,o,!1):r.defaultValue!=null&&_n(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Xi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return he(t),null;case 6:if(e&&t.stateNode!=null)cf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(C(166));if(n=Jt(Dr.current),Jt(rt.current),gi(t)){if(r=t.stateNode,n=t.memoizedProps,r[tt]=t,(o=r.nodeValue!==n)&&(e=Pe,e!==null))switch(e.tag){case 3:mi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&mi(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[tt]=t,t.stateNode=r}return he(t),null;case 13:if(Q(K),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(G&&Fe!==null&&t.mode&1&&!(t.flags&128))Nd(),Un(),t.flags|=98560,o=!1;else if(o=gi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(C(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(C(317));o[tt]=t}else Un(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;he(t),o=!1}else Ke!==null&&(ha(Ke),Ke=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||K.current&1?le===0&&(le=3):xs())),t.updateQueue!==null&&(t.flags|=4),he(t),null);case 4:return An(),la(e,t),e===null&&Or(t.stateNode.containerInfo),he(t),null;case 10:return es(t.type._context),he(t),null;case 17:return Ce(t.type)&&Ji(),he(t),null;case 19:if(Q(K),o=t.memoizedState,o===null)return he(t),null;if(r=(t.flags&128)!==0,l=o.rendering,l===null)if(r)sr(o,!1);else{if(le!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=oo(e),l!==null){for(t.flags|=128,sr(o,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return W(K,K.current&1|2),t.child}e=e.sibling}o.tail!==null&&J()>Vn&&(t.flags|=128,r=!0,sr(o,!1),t.lanes=4194304)}else{if(!r)if(e=oo(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),sr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!G)return he(t),null}else 2*J()-o.renderingStartTime>Vn&&n!==1073741824&&(t.flags|=128,r=!0,sr(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(n=o.last,n!==null?n.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=J(),t.sibling=null,n=K.current,W(K,r?n&1|2:n&1),t):(he(t),null);case 22:case 23:return gs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ne&1073741824&&(he(t),t.subtreeFlags&6&&(t.flags|=8192)):he(t),null;case 24:return null;case 25:return null}throw Error(C(156,t.tag))}function Em(e,t){switch(qa(t),t.tag){case 1:return Ce(t.type)&&Ji(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return An(),Q(je),Q(ge),os(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return is(t),null;case 13:if(Q(K),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(C(340));Un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(K),null;case 4:return An(),null;case 10:return es(t.type._context),null;case 22:case 23:return gs(),null;case 24:return null;default:return null}}var yi=!1,me=!1,Nm=typeof WeakSet=="function"?WeakSet:Set,z=null;function Pn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function aa(e,t,n){try{n()}catch(r){X(e,t,r)}}var Pu=!1;function Fm(e,t){if(Vl=Ki,e=hd(),Ka(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var l=0,s=-1,u=-1,c=0,h=0,p=e,g=null;t:for(;;){for(var x;p!==n||i!==0&&p.nodeType!==3||(s=l+i),p!==o||r!==0&&p.nodeType!==3||(u=l+r),p.nodeType===3&&(l+=p.nodeValue.length),(x=p.firstChild)!==null;)g=p,p=x;for(;;){if(p===e)break t;if(g===n&&++c===i&&(s=l),g===o&&++h===r&&(u=l),(x=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=x}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Hl={focusedElem:e,selectionRange:n},Ki=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,E=v.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?y:He(t.type,y),E);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(w){X(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return v=Pu,Pu=!1,v}function Cr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&aa(t,n,o)}i=i.next}while(i!==r)}}function No(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function sa(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function df(e){var t=e.alternate;t!==null&&(e.alternate=null,df(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[tt],delete t[Br],delete t[Kl],delete t[cm],delete t[dm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ff(e){return e.tag===5||e.tag===3||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ff(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ua(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Xi));else if(r!==4&&(e=e.child,e!==null))for(ua(e,t,n),e=e.sibling;e!==null;)ua(e,t,n),e=e.sibling}function ca(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ca(e,t,n),e=e.sibling;e!==null;)ca(e,t,n),e=e.sibling}var ue=null,Qe=!1;function St(e,t,n){for(n=n.child;n!==null;)pf(e,t,n),n=n.sibling}function pf(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(yo,n)}catch{}switch(n.tag){case 5:me||Pn(n,t);case 6:var r=ue,i=Qe;ue=null,St(e,t,n),ue=r,Qe=i,ue!==null&&(Qe?(e=ue,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ue.removeChild(n.stateNode));break;case 18:ue!==null&&(Qe?(e=ue,n=n.stateNode,e.nodeType===8?ol(e.parentNode,n):e.nodeType===1&&ol(e,n),Rr(e)):ol(ue,n.stateNode));break;case 4:r=ue,i=Qe,ue=n.stateNode.containerInfo,Qe=!0,St(e,t,n),ue=r,Qe=i;break;case 0:case 11:case 14:case 15:if(!me&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,l=o.destroy;o=o.tag,l!==void 0&&(o&2||o&4)&&aa(n,t,l),i=i.next}while(i!==r)}St(e,t,n);break;case 1:if(!me&&(Pn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){X(n,t,s)}St(e,t,n);break;case 21:St(e,t,n);break;case 22:n.mode&1?(me=(r=me)||n.memoizedState!==null,St(e,t,n),me=r):St(e,t,n);break;default:St(e,t,n)}}function _u(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Nm),t.forEach(function(r){var i=Om.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ve(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:ue=s.stateNode,Qe=!1;break e;case 3:ue=s.stateNode.containerInfo,Qe=!0;break e;case 4:ue=s.stateNode.containerInfo,Qe=!0;break e}s=s.return}if(ue===null)throw Error(C(160));pf(o,l,i),ue=null,Qe=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(c){X(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)hf(t,e),t=t.sibling}function hf(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ve(t,e),Ze(e),r&4){try{Cr(3,e,e.return),No(3,e)}catch(y){X(e,e.return,y)}try{Cr(5,e,e.return)}catch(y){X(e,e.return,y)}}break;case 1:Ve(t,e),Ze(e),r&512&&n!==null&&Pn(n,n.return);break;case 5:if(Ve(t,e),Ze(e),r&512&&n!==null&&Pn(n,n.return),e.flags&32){var i=e.stateNode;try{zr(i,"")}catch(y){X(e,e.return,y)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,l=n!==null?n.memoizedProps:o,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&Lc(i,o),Rl(s,l);var c=Rl(s,o);for(l=0;l<u.length;l+=2){var h=u[l],p=u[l+1];h==="style"?Uc(i,p):h==="dangerouslySetInnerHTML"?Mc(i,p):h==="children"?zr(i,p):La(i,h,p,c)}switch(s){case"input":Pl(i,o);break;case"textarea":$c(i,o);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var x=o.value;x!=null?_n(i,!!o.multiple,x,!1):g!==!!o.multiple&&(o.defaultValue!=null?_n(i,!!o.multiple,o.defaultValue,!0):_n(i,!!o.multiple,o.multiple?[]:"",!1))}i[Br]=o}catch(y){X(e,e.return,y)}}break;case 6:if(Ve(t,e),Ze(e),r&4){if(e.stateNode===null)throw Error(C(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(y){X(e,e.return,y)}}break;case 3:if(Ve(t,e),Ze(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Rr(t.containerInfo)}catch(y){X(e,e.return,y)}break;case 4:Ve(t,e),Ze(e);break;case 13:Ve(t,e),Ze(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(hs=J())),r&4&&_u(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(me=(c=me)||h,Ve(t,e),me=c):Ve(t,e),Ze(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!h&&e.mode&1)for(z=e,h=e.child;h!==null;){for(p=z=h;z!==null;){switch(g=z,x=g.child,g.tag){case 0:case 11:case 14:case 15:Cr(4,g,g.return);break;case 1:Pn(g,g.return);var v=g.stateNode;if(typeof v.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(y){X(r,n,y)}}break;case 5:Pn(g,g.return);break;case 22:if(g.memoizedState!==null){Iu(p);continue}}x!==null?(x.return=g,z=x):Iu(p)}h=h.sibling}e:for(h=null,p=e;;){if(p.tag===5){if(h===null){h=p;try{i=p.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=p.stateNode,u=p.memoizedProps.style,l=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=Bc("display",l))}catch(y){X(e,e.return,y)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(y){X(e,e.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Ve(t,e),Ze(e),r&4&&_u(e);break;case 21:break;default:Ve(t,e),Ze(e)}}function Ze(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ff(n)){var r=n;break e}n=n.return}throw Error(C(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(zr(i,""),r.flags&=-33);var o=zu(e);ca(e,o,i);break;case 3:case 4:var l=r.stateNode.containerInfo,s=zu(e);ua(e,s,l);break;default:throw Error(C(161))}}catch(u){X(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pm(e,t,n){z=e,mf(e)}function mf(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var i=z,o=i.child;if(i.tag===22&&r){var l=i.memoizedState!==null||yi;if(!l){var s=i.alternate,u=s!==null&&s.memoizedState!==null||me;s=yi;var c=me;if(yi=l,(me=u)&&!c)for(z=i;z!==null;)l=z,u=l.child,l.tag===22&&l.memoizedState!==null?Ru(i):u!==null?(u.return=l,z=u):Ru(i);for(;o!==null;)z=o,mf(o),o=o.sibling;z=i,yi=s,me=c}Tu(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,z=o):Tu(e)}}function Tu(e){for(;z!==null;){var t=z;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:me||No(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!me)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:He(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&gu(t,o,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}gu(t,l,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&Rr(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}me||t.flags&512&&sa(t)}catch(g){X(t,t.return,g)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function Iu(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function Ru(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{No(4,t)}catch(u){X(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){X(t,i,u)}}var o=t.return;try{sa(t)}catch(u){X(t,o,u)}break;case 5:var l=t.return;try{sa(t)}catch(u){X(t,l,u)}}}catch(u){X(t,t.return,u)}if(t===e){z=null;break}var s=t.sibling;if(s!==null){s.return=t.return,z=s;break}z=t.return}}var zm=Math.ceil,so=xt.ReactCurrentDispatcher,fs=xt.ReactCurrentOwner,Me=xt.ReactCurrentBatchConfig,$=0,se=null,ne=null,ce=0,Ne=0,zn=Ht(0),le=0,Hr=null,un=0,Fo=0,ps=0,br=null,ke=null,hs=0,Vn=1/0,lt=null,uo=!1,da=null,Ot=null,wi=!1,Pt=null,co=0,Er=0,fa=null,Li=-1,$i=0;function ve(){return $&6?J():Li!==-1?Li:Li=J()}function Mt(e){return e.mode&1?$&2&&ce!==0?ce&-ce:pm.transition!==null?($i===0&&($i=Jc()),$i):(e=U,e!==0||(e=window.event,e=e===void 0?16:od(e.type)),e):1}function qe(e,t,n,r){if(50<Er)throw Er=0,fa=null,Error(C(185));Jr(e,n,r),(!($&2)||e!==se)&&(e===se&&(!($&2)&&(Fo|=n),le===4&&Nt(e,ce)),be(e,r),n===1&&$===0&&!(t.mode&1)&&(Vn=J()+500,Co&&Qt()))}function be(e,t){var n=e.callbackNode;ph(e,t);var r=Gi(e,e===se?ce:0);if(r===0)n!==null&&Ws(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ws(n),t===1)e.tag===0?fm(Lu.bind(null,e)):Cd(Lu.bind(null,e)),sm(function(){!($&6)&&Qt()}),n=null;else{switch(Zc(r)){case 1:n=Ua;break;case 4:n=qc;break;case 16:n=Qi;break;case 536870912:n=Xc;break;default:n=Qi}n=jf(n,gf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function gf(e,t){if(Li=-1,$i=0,$&6)throw Error(C(327));var n=e.callbackNode;if($n()&&e.callbackNode!==n)return null;var r=Gi(e,e===se?ce:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=fo(e,r);else{t=r;var i=$;$|=2;var o=vf();(se!==e||ce!==t)&&(lt=null,Vn=J()+500,tn(e,t));do try{Im();break}catch(s){xf(e,s)}while(!0);Za(),so.current=o,$=i,ne!==null?t=0:(se=null,ce=0,t=le)}if(t!==0){if(t===2&&(i=Bl(e),i!==0&&(r=i,t=pa(e,i))),t===1)throw n=Hr,tn(e,0),Nt(e,r),be(e,J()),n;if(t===6)Nt(e,r);else{if(i=e.current.alternate,!(r&30)&&!_m(i)&&(t=fo(e,r),t===2&&(o=Bl(e),o!==0&&(r=o,t=pa(e,o))),t===1))throw n=Hr,tn(e,0),Nt(e,r),be(e,J()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(C(345));case 2:Kt(e,ke,lt);break;case 3:if(Nt(e,r),(r&130023424)===r&&(t=hs+500-J(),10<t)){if(Gi(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ve(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Gl(Kt.bind(null,e,ke,lt),t);break}Kt(e,ke,lt);break;case 4:if(Nt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var l=31-Ye(r);o=1<<l,l=t[l],l>i&&(i=l),r&=~o}if(r=i,r=J()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zm(r/1960))-r,10<r){e.timeoutHandle=Gl(Kt.bind(null,e,ke,lt),r);break}Kt(e,ke,lt);break;case 5:Kt(e,ke,lt);break;default:throw Error(C(329))}}}return be(e,J()),e.callbackNode===n?gf.bind(null,e):null}function pa(e,t){var n=br;return e.current.memoizedState.isDehydrated&&(tn(e,t).flags|=256),e=fo(e,t),e!==2&&(t=ke,ke=n,t!==null&&ha(t)),e}function ha(e){ke===null?ke=e:ke.push.apply(ke,e)}function _m(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!Je(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Nt(e,t){for(t&=~ps,t&=~Fo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ye(t),r=1<<n;e[n]=-1,t&=~r}}function Lu(e){if($&6)throw Error(C(327));$n();var t=Gi(e,0);if(!(t&1))return be(e,J()),null;var n=fo(e,t);if(e.tag!==0&&n===2){var r=Bl(e);r!==0&&(t=r,n=pa(e,r))}if(n===1)throw n=Hr,tn(e,0),Nt(e,t),be(e,J()),n;if(n===6)throw Error(C(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Kt(e,ke,lt),be(e,J()),null}function ms(e,t){var n=$;$|=1;try{return e(t)}finally{$=n,$===0&&(Vn=J()+500,Co&&Qt())}}function cn(e){Pt!==null&&Pt.tag===0&&!($&6)&&$n();var t=$;$|=1;var n=Me.transition,r=U;try{if(Me.transition=null,U=1,e)return e()}finally{U=r,Me.transition=n,$=t,!($&6)&&Qt()}}function gs(){Ne=zn.current,Q(zn)}function tn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,am(n)),ne!==null)for(n=ne.return;n!==null;){var r=n;switch(qa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ji();break;case 3:An(),Q(je),Q(ge),os();break;case 5:is(r);break;case 4:An();break;case 13:Q(K);break;case 19:Q(K);break;case 10:es(r.type._context);break;case 22:case 23:gs()}n=n.return}if(se=e,ne=e=Bt(e.current,null),ce=Ne=t,le=0,Hr=null,ps=Fo=un=0,ke=br=null,Xt!==null){for(t=0;t<Xt.length;t++)if(n=Xt[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var l=o.next;o.next=i,r.next=l}n.pending=r}Xt=null}return e}function xf(e,t){do{var n=ne;try{if(Za(),Ti.current=ao,lo){for(var r=Y.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}lo=!1}if(sn=0,ae=ie=Y=null,jr=!1,Ar=0,fs.current=null,n===null||n.return===null){le=1,Hr=t,ne=null;break}e:{var o=e,l=n.return,s=n,u=t;if(t=ce,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,h=s,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var g=h.alternate;g?(h.updateQueue=g.updateQueue,h.memoizedState=g.memoizedState,h.lanes=g.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=Su(l);if(x!==null){x.flags&=-257,ju(x,l,s,o,t),x.mode&1&&ku(o,c,t),t=x,u=c;var v=t.updateQueue;if(v===null){var y=new Set;y.add(u),t.updateQueue=y}else v.add(u);break e}else{if(!(t&1)){ku(o,c,t),xs();break e}u=Error(C(426))}}else if(G&&s.mode&1){var E=Su(l);if(E!==null){!(E.flags&65536)&&(E.flags|=256),ju(E,l,s,o,t),Xa(Wn(u,s));break e}}o=u=Wn(u,s),le!==4&&(le=2),br===null?br=[o]:br.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var f=Zd(o,u,t);mu(o,f);break e;case 1:s=u;var d=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof d.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Ot===null||!Ot.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var w=ef(o,s,t);mu(o,w);break e}}o=o.return}while(o!==null)}wf(n)}catch(b){t=b,ne===n&&n!==null&&(ne=n=n.return);continue}break}while(!0)}function vf(){var e=so.current;return so.current=ao,e===null?ao:e}function xs(){(le===0||le===3||le===2)&&(le=4),se===null||!(un&268435455)&&!(Fo&268435455)||Nt(se,ce)}function fo(e,t){var n=$;$|=2;var r=vf();(se!==e||ce!==t)&&(lt=null,tn(e,t));do try{Tm();break}catch(i){xf(e,i)}while(!0);if(Za(),$=n,so.current=r,ne!==null)throw Error(C(261));return se=null,ce=0,le}function Tm(){for(;ne!==null;)yf(ne)}function Im(){for(;ne!==null&&!ih();)yf(ne)}function yf(e){var t=Sf(e.alternate,e,Ne);e.memoizedProps=e.pendingProps,t===null?wf(e):ne=t,fs.current=null}function wf(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Em(n,t),n!==null){n.flags&=32767,ne=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{le=6,ne=null;return}}else if(n=bm(n,t,Ne),n!==null){ne=n;return}if(t=t.sibling,t!==null){ne=t;return}ne=t=e}while(t!==null);le===0&&(le=5)}function Kt(e,t,n){var r=U,i=Me.transition;try{Me.transition=null,U=1,Rm(e,t,n,r)}finally{Me.transition=i,U=r}return null}function Rm(e,t,n,r){do $n();while(Pt!==null);if($&6)throw Error(C(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(C(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(hh(e,o),e===se&&(ne=se=null,ce=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||wi||(wi=!0,jf(Qi,function(){return $n(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Me.transition,Me.transition=null;var l=U;U=1;var s=$;$|=4,fs.current=null,Fm(e,n),hf(n,e),em(Hl),Ki=!!Vl,Hl=Vl=null,e.current=n,Pm(n),oh(),$=s,U=l,Me.transition=o}else e.current=n;if(wi&&(wi=!1,Pt=e,co=i),o=e.pendingLanes,o===0&&(Ot=null),sh(n.stateNode),be(e,J()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(uo)throw uo=!1,e=da,da=null,e;return co&1&&e.tag!==0&&$n(),o=e.pendingLanes,o&1?e===fa?Er++:(Er=0,fa=e):Er=0,Qt(),null}function $n(){if(Pt!==null){var e=Zc(co),t=Me.transition,n=U;try{if(Me.transition=null,U=16>e?16:e,Pt===null)var r=!1;else{if(e=Pt,Pt=null,co=0,$&6)throw Error(C(331));var i=$;for($|=4,z=e.current;z!==null;){var o=z,l=o.child;if(z.flags&16){var s=o.deletions;if(s!==null){for(var u=0;u<s.length;u++){var c=s[u];for(z=c;z!==null;){var h=z;switch(h.tag){case 0:case 11:case 15:Cr(8,h,o)}var p=h.child;if(p!==null)p.return=h,z=p;else for(;z!==null;){h=z;var g=h.sibling,x=h.return;if(df(h),h===c){z=null;break}if(g!==null){g.return=x,z=g;break}z=x}}}var v=o.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var E=y.sibling;y.sibling=null,y=E}while(y!==null)}}z=o}}if(o.subtreeFlags&2064&&l!==null)l.return=o,z=l;else e:for(;z!==null;){if(o=z,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Cr(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,z=f;break e}z=o.return}}var d=e.current;for(z=d;z!==null;){l=z;var m=l.child;if(l.subtreeFlags&2064&&m!==null)m.return=l,z=m;else e:for(l=d;z!==null;){if(s=z,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:No(9,s)}}catch(b){X(s,s.return,b)}if(s===l){z=null;break e}var w=s.sibling;if(w!==null){w.return=s.return,z=w;break e}z=s.return}}if($=i,Qt(),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(yo,e)}catch{}r=!0}return r}finally{U=n,Me.transition=t}}return!1}function $u(e,t,n){t=Wn(n,t),t=Zd(e,t,1),e=$t(e,t,1),t=ve(),e!==null&&(Jr(e,1,t),be(e,t))}function X(e,t,n){if(e.tag===3)$u(e,e,n);else for(;t!==null;){if(t.tag===3){$u(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ot===null||!Ot.has(r))){e=Wn(n,e),e=ef(t,e,1),t=$t(t,e,1),e=ve(),t!==null&&(Jr(t,1,e),be(t,e));break}}t=t.return}}function Lm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ve(),e.pingedLanes|=e.suspendedLanes&n,se===e&&(ce&n)===n&&(le===4||le===3&&(ce&130023424)===ce&&500>J()-hs?tn(e,0):ps|=n),be(e,t)}function kf(e,t){t===0&&(e.mode&1?(t=ci,ci<<=1,!(ci&130023424)&&(ci=4194304)):t=1);var n=ve();e=mt(e,t),e!==null&&(Jr(e,t,n),be(e,n))}function $m(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),kf(e,n)}function Om(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(C(314))}r!==null&&r.delete(t),kf(e,n)}var Sf;Sf=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||je.current)Se=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Se=!1,Cm(e,t,n);Se=!!(e.flags&131072)}else Se=!1,G&&t.flags&1048576&&bd(t,to,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ri(e,t),e=t.pendingProps;var i=Bn(t,ge.current);Ln(t,n),i=as(null,t,r,e,i,n);var o=ss();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ce(r)?(o=!0,Zi(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ns(t),i.updater=Eo,t.stateNode=i,i._reactInternals=t,ea(t,r,e,n),t=ra(null,t,r,!0,o,n)):(t.tag=0,G&&o&&Ya(t),xe(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ri(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Bm(r),e=He(r,e),i){case 0:t=na(null,t,r,e,n);break e;case 1:t=Eu(null,t,r,e,n);break e;case 11:t=Cu(null,t,r,e,n);break e;case 14:t=bu(null,t,r,He(r.type,e),n);break e}throw Error(C(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),na(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),Eu(e,t,r,i,n);case 3:e:{if(of(t),e===null)throw Error(C(387));r=t.pendingProps,o=t.memoizedState,i=o.element,_d(e,t),io(t,r,null,n);var l=t.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=Wn(Error(C(423)),t),t=Nu(e,t,r,n,i);break e}else if(r!==i){i=Wn(Error(C(424)),t),t=Nu(e,t,r,n,i);break e}else for(Fe=Lt(t.stateNode.containerInfo.firstChild),Pe=t,G=!0,Ke=null,n=Pd(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Un(),r===i){t=gt(e,t,n);break e}xe(e,t,r,n)}t=t.child}return t;case 5:return Td(t),e===null&&Xl(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,l=i.children,Ql(r,i)?l=null:o!==null&&Ql(r,o)&&(t.flags|=32),rf(e,t),xe(e,t,l,n),t.child;case 6:return e===null&&Xl(t),null;case 13:return lf(e,t,n);case 4:return rs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Dn(t,null,r,n):xe(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),Cu(e,t,r,i,n);case 7:return xe(e,t,t.pendingProps,n),t.child;case 8:return xe(e,t,t.pendingProps.children,n),t.child;case 12:return xe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,l=i.value,W(no,r._currentValue),r._currentValue=l,o!==null)if(Je(o.value,l)){if(o.children===i.children&&!je.current){t=gt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){l=o.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(o.tag===1){u=ft(-1,n&-n),u.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?u.next=u:(u.next=h.next,h.next=u),c.pending=u}}o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),Jl(o.return,n,t),s.lanes|=n;break}u=u.next}}else if(o.tag===10)l=o.type===t.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(C(341));l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),Jl(l,n,t),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===t){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}xe(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Ln(t,n),i=Be(i),r=r(i),t.flags|=1,xe(e,t,r,n),t.child;case 14:return r=t.type,i=He(r,t.pendingProps),i=He(r.type,i),bu(e,t,r,i,n);case 15:return tf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),Ri(e,t),t.tag=1,Ce(r)?(e=!0,Zi(t)):e=!1,Ln(t,n),Jd(t,r,i),ea(t,r,i,n),ra(null,t,r,!0,e,n);case 19:return af(e,t,n);case 22:return nf(e,t,n)}throw Error(C(156,t.tag))};function jf(e,t){return Yc(e,t)}function Mm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(e,t,n,r){return new Mm(e,t,n,r)}function vs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bm(e){if(typeof e=="function")return vs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Oa)return 11;if(e===Ma)return 14}return 2}function Bt(e,t){var n=e.alternate;return n===null?(n=Oe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Oi(e,t,n,r,i,o){var l=2;if(r=e,typeof e=="function")vs(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case wn:return nn(n.children,i,o,t);case $a:l=8,i|=8;break;case Cl:return e=Oe(12,n,t,i|2),e.elementType=Cl,e.lanes=o,e;case bl:return e=Oe(13,n,t,i),e.elementType=bl,e.lanes=o,e;case El:return e=Oe(19,n,t,i),e.elementType=El,e.lanes=o,e;case Tc:return Po(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case zc:l=10;break e;case _c:l=9;break e;case Oa:l=11;break e;case Ma:l=14;break e;case Ct:l=16,r=null;break e}throw Error(C(130,e==null?e:typeof e,""))}return t=Oe(l,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function nn(e,t,n,r){return e=Oe(7,e,r,t),e.lanes=n,e}function Po(e,t,n,r){return e=Oe(22,e,r,t),e.elementType=Tc,e.lanes=n,e.stateNode={isHidden:!1},e}function pl(e,t,n){return e=Oe(6,e,null,t),e.lanes=n,e}function hl(e,t,n){return t=Oe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Um(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ko(0),this.expirationTimes=Ko(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ko(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ys(e,t,n,r,i,o,l,s,u){return e=new Um(e,t,n,s,u),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Oe(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ns(o),e}function Dm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:yn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Cf(e){if(!e)return Wt;e=e._reactInternals;e:{if(pn(e)!==e||e.tag!==1)throw Error(C(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ce(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(C(171))}if(e.tag===1){var n=e.type;if(Ce(n))return jd(e,n,t)}return t}function bf(e,t,n,r,i,o,l,s,u){return e=ys(n,r,!0,e,i,o,l,s,u),e.context=Cf(null),n=e.current,r=ve(),i=Mt(n),o=ft(r,i),o.callback=t??null,$t(n,o,i),e.current.lanes=i,Jr(e,i,r),be(e,r),e}function zo(e,t,n,r){var i=t.current,o=ve(),l=Mt(i);return n=Cf(n),t.context===null?t.context=n:t.pendingContext=n,t=ft(o,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=$t(i,t,l),e!==null&&(qe(e,i,l,o),_i(e,i,l)),l}function po(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ou(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ws(e,t){Ou(e,t),(e=e.alternate)&&Ou(e,t)}function Am(){return null}var Ef=typeof reportError=="function"?reportError:function(e){console.error(e)};function ks(e){this._internalRoot=e}_o.prototype.render=ks.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(C(409));zo(e,t,null,null)};_o.prototype.unmount=ks.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cn(function(){zo(null,e,null,null)}),t[ht]=null}};function _o(e){this._internalRoot=e}_o.prototype.unstable_scheduleHydration=function(e){if(e){var t=nd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Et.length&&t!==0&&t<Et[n].priority;n++);Et.splice(n,0,e),n===0&&id(e)}};function Ss(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function To(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Mu(){}function Wm(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var c=po(l);o.call(c)}}var l=bf(t,r,e,0,null,!1,!1,"",Mu);return e._reactRootContainer=l,e[ht]=l.current,Or(e.nodeType===8?e.parentNode:e),cn(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var c=po(u);s.call(c)}}var u=ys(e,0,!1,null,null,!1,!1,"",Mu);return e._reactRootContainer=u,e[ht]=u.current,Or(e.nodeType===8?e.parentNode:e),cn(function(){zo(t,u,n,r)}),u}function Io(e,t,n,r,i){var o=n._reactRootContainer;if(o){var l=o;if(typeof i=="function"){var s=i;i=function(){var u=po(l);s.call(u)}}zo(t,l,e,i)}else l=Wm(n,t,e,i,r);return po(l)}ed=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=hr(t.pendingLanes);n!==0&&(Da(t,n|1),be(t,J()),!($&6)&&(Vn=J()+500,Qt()))}break;case 13:cn(function(){var r=mt(e,1);if(r!==null){var i=ve();qe(r,e,1,i)}}),ws(e,1)}};Aa=function(e){if(e.tag===13){var t=mt(e,134217728);if(t!==null){var n=ve();qe(t,e,134217728,n)}ws(e,134217728)}};td=function(e){if(e.tag===13){var t=Mt(e),n=mt(e,t);if(n!==null){var r=ve();qe(n,e,t,r)}ws(e,t)}};nd=function(){return U};rd=function(e,t){var n=U;try{return U=e,t()}finally{U=n}};$l=function(e,t,n){switch(t){case"input":if(Pl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=jo(r);if(!i)throw Error(C(90));Rc(r),Pl(r,i)}}}break;case"textarea":$c(e,n);break;case"select":t=n.value,t!=null&&_n(e,!!n.multiple,t,!1)}};Wc=ms;Vc=cn;var Vm={usingClientEntryPoint:!1,Events:[ei,Cn,jo,Dc,Ac,ms]},ur={findFiberByHostInstance:qt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Hm={bundleType:ur.bundleType,version:ur.version,rendererPackageName:ur.rendererPackageName,rendererConfig:ur.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Gc(e),e===null?null:e.stateNode},findFiberByHostInstance:ur.findFiberByHostInstance||Am,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ki=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ki.isDisabled&&ki.supportsFiber)try{yo=ki.inject(Hm),nt=ki}catch{}}_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vm;_e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ss(t))throw Error(C(200));return Dm(e,t,null,n)};_e.createRoot=function(e,t){if(!Ss(e))throw Error(C(299));var n=!1,r="",i=Ef;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=ys(e,1,!1,null,null,n,!1,r,i),e[ht]=t.current,Or(e.nodeType===8?e.parentNode:e),new ks(t)};_e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=Gc(t),e=e===null?null:e.stateNode,e};_e.flushSync=function(e){return cn(e)};_e.hydrate=function(e,t,n){if(!To(t))throw Error(C(200));return Io(null,e,t,!0,n)};_e.hydrateRoot=function(e,t,n){if(!Ss(e))throw Error(C(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",l=Ef;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=bf(t,null,e,1,n??null,i,!1,o,l),e[ht]=t.current,Or(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new _o(t)};_e.render=function(e,t,n){if(!To(t))throw Error(C(200));return Io(null,e,t,!1,n)};_e.unmountComponentAtNode=function(e){if(!To(e))throw Error(C(40));return e._reactRootContainer?(cn(function(){Io(null,null,e,!1,function(){e._reactRootContainer=null,e[ht]=null})}),!0):!1};_e.unstable_batchedUpdates=ms;_e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!To(n))throw Error(C(200));if(e==null||e._reactInternals===void 0)throw Error(C(38));return Io(e,t,n,!1,r)};_e.version="18.3.1-next-f1338f8080-20240426";function Nf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nf)}catch(e){console.error(e)}}Nf(),Ec.exports=_e;var Qm=Ec.exports,Ff,Bu=Qm;Ff=Bu.createRoot,Bu.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qr(){return Qr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Qr.apply(null,arguments)}var zt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(zt||(zt={}));const Uu="popstate";function Gm(e){e===void 0&&(e={});function t(r,i){let{pathname:o,search:l,hash:s}=r.location;return ma("",{pathname:o,search:l,hash:s},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function n(r,i){return typeof i=="string"?i:ho(i)}return Ym(t,n,null,e)}function re(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Pf(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Km(){return Math.random().toString(36).substr(2,8)}function Du(e,t){return{usr:e.state,key:e.key,idx:t}}function ma(e,t,n,r){return n===void 0&&(n=null),Qr({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Xn(t):t,{state:n,key:t&&t.key||r||Km()})}function ho(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Xn(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Ym(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:o=!1}=r,l=i.history,s=zt.Pop,u=null,c=h();c==null&&(c=0,l.replaceState(Qr({},l.state,{idx:c}),""));function h(){return(l.state||{idx:null}).idx}function p(){s=zt.Pop;let E=h(),f=E==null?null:E-c;c=E,u&&u({action:s,location:y.location,delta:f})}function g(E,f){s=zt.Push;let d=ma(y.location,E,f);c=h()+1;let m=Du(d,c),w=y.createHref(d);try{l.pushState(m,"",w)}catch(b){if(b instanceof DOMException&&b.name==="DataCloneError")throw b;i.location.assign(w)}o&&u&&u({action:s,location:y.location,delta:1})}function x(E,f){s=zt.Replace;let d=ma(y.location,E,f);c=h();let m=Du(d,c),w=y.createHref(d);l.replaceState(m,"",w),o&&u&&u({action:s,location:y.location,delta:0})}function v(E){let f=i.location.origin!=="null"?i.location.origin:i.location.href,d=typeof E=="string"?E:ho(E);return d=d.replace(/ $/,"%20"),re(f,"No window.location.(origin|href) available to create URL for href: "+d),new URL(d,f)}let y={get action(){return s},get location(){return e(i,l)},listen(E){if(u)throw new Error("A history only accepts one active listener");return i.addEventListener(Uu,p),u=E,()=>{i.removeEventListener(Uu,p),u=null}},createHref(E){return t(i,E)},createURL:v,encodeLocation(E){let f=v(E);return{pathname:f.pathname,search:f.search,hash:f.hash}},push:g,replace:x,go(E){return l.go(E)}};return y}var Au;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Au||(Au={}));function qm(e,t,n){return n===void 0&&(n="/"),Xm(e,t,n)}function Xm(e,t,n,r){let i=typeof t=="string"?Xn(t):t,o=js(i.pathname||"/",n);if(o==null)return null;let l=zf(e);Jm(l);let s=null,u=cg(o);for(let c=0;s==null&&c<l.length;++c)s=ag(l[c],u);return s}function zf(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let i=(o,l,s)=>{let u={relativePath:s===void 0?o.path||"":s,caseSensitive:o.caseSensitive===!0,childrenIndex:l,route:o};u.relativePath.startsWith("/")&&(re(u.relativePath.startsWith(r),'Absolute route path "'+u.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),u.relativePath=u.relativePath.slice(r.length));let c=Ut([r,u.relativePath]),h=n.concat(u);o.children&&o.children.length>0&&(re(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),zf(o.children,t,h,c)),!(o.path==null&&!o.index)&&t.push({path:c,score:og(c,o.index),routesMeta:h})};return e.forEach((o,l)=>{var s;if(o.path===""||!((s=o.path)!=null&&s.includes("?")))i(o,l);else for(let u of _f(o.path))i(o,l,u)}),t}function _f(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,i=n.endsWith("?"),o=n.replace(/\?$/,"");if(r.length===0)return i?[o,""]:[o];let l=_f(r.join("/")),s=[];return s.push(...l.map(u=>u===""?o:[o,u].join("/"))),i&&s.push(...l),s.map(u=>e.startsWith("/")&&u===""?"/":u)}function Jm(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:lg(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Zm=/^:[\w-]+$/,eg=3,tg=2,ng=1,rg=10,ig=-2,Wu=e=>e==="*";function og(e,t){let n=e.split("/"),r=n.length;return n.some(Wu)&&(r+=ig),t&&(r+=tg),n.filter(i=>!Wu(i)).reduce((i,o)=>i+(Zm.test(o)?eg:o===""?ng:rg),r)}function lg(e,t){return e.length===t.length&&e.slice(0,-1).every((r,i)=>r===t[i])?e[e.length-1]-t[t.length-1]:0}function ag(e,t,n){let{routesMeta:r}=e,i={},o="/",l=[];for(let s=0;s<r.length;++s){let u=r[s],c=s===r.length-1,h=o==="/"?t:t.slice(o.length)||"/",p=sg({path:u.relativePath,caseSensitive:u.caseSensitive,end:c},h),g=u.route;if(!p)return null;Object.assign(i,p.params),l.push({params:i,pathname:Ut([o,p.pathname]),pathnameBase:pg(Ut([o,p.pathnameBase])),route:g}),p.pathnameBase!=="/"&&(o=Ut([o,p.pathnameBase]))}return l}function sg(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ug(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let o=i[0],l=o.replace(/(.)\/+$/,"$1"),s=i.slice(1);return{params:r.reduce((c,h,p)=>{let{paramName:g,isOptional:x}=h;if(g==="*"){let y=s[p]||"";l=o.slice(0,o.length-y.length).replace(/(.)\/+$/,"$1")}const v=s[p];return x&&!v?c[g]=void 0:c[g]=(v||"").replace(/%2F/g,"/"),c},{}),pathname:o,pathnameBase:l,pattern:e}}function ug(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Pf(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(l,s,u)=>(r.push({paramName:s,isOptional:u!=null}),u?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),r]}function cg(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Pf(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function js(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function dg(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:i=""}=typeof e=="string"?Xn(e):e,o;return n?(n=Rf(n),n.startsWith("/")?o=Vu(n.substring(1),"/"):o=Vu(n,t)):o=t,{pathname:o,search:hg(r),hash:mg(i)}}function Vu(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?n.length>1&&n.pop():i!=="."&&n.push(i)}),n.length>1?n.join("/"):"/"}function ml(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function fg(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Tf(e,t){let n=fg(e);return t?n.map((r,i)=>i===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function If(e,t,n,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=Xn(e):(i=Qr({},e),re(!i.pathname||!i.pathname.includes("?"),ml("?","pathname","search",i)),re(!i.pathname||!i.pathname.includes("#"),ml("#","pathname","hash",i)),re(!i.search||!i.search.includes("#"),ml("#","search","hash",i)));let o=e===""||i.pathname==="",l=o?"/":i.pathname,s;if(l==null)s=n;else{let p=t.length-1;if(!r&&l.startsWith("..")){let g=l.split("/");for(;g[0]==="..";)g.shift(),p-=1;i.pathname=g.join("/")}s=p>=0?t[p]:"/"}let u=dg(i,s),c=l&&l!=="/"&&l.endsWith("/"),h=(o||l===".")&&n.endsWith("/");return!u.pathname.endsWith("/")&&(c||h)&&(u.pathname+="/"),u}const Rf=e=>e.replace(/\/\/+/g,"/"),Ut=e=>Rf(e.join("/")),pg=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),hg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,mg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function gg(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Lf=["post","put","patch","delete"];new Set(Lf);const xg=["get",...Lf];new Set(xg);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Gr(){return Gr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Gr.apply(null,arguments)}const Cs=k.createContext(null),vg=k.createContext(null),hn=k.createContext(null),Ro=k.createContext(null),vt=k.createContext({outlet:null,matches:[],isDataRoute:!1}),$f=k.createContext(null);function yg(e,t){let{relative:n}=t===void 0?{}:t;ni()||re(!1);let{basename:r,navigator:i}=k.useContext(hn),{hash:o,pathname:l,search:s}=Mf(e,{relative:n}),u=l;return r!=="/"&&(u=l==="/"?r:Ut([r,l])),i.createHref({pathname:u,search:s,hash:o})}function ni(){return k.useContext(Ro)!=null}function ri(){return ni()||re(!1),k.useContext(Ro).location}function Of(e){k.useContext(hn).static||k.useLayoutEffect(e)}function mn(){let{isDataRoute:e}=k.useContext(vt);return e?Lg():wg()}function wg(){ni()||re(!1);let e=k.useContext(Cs),{basename:t,future:n,navigator:r}=k.useContext(hn),{matches:i}=k.useContext(vt),{pathname:o}=ri(),l=JSON.stringify(Tf(i,n.v7_relativeSplatPath)),s=k.useRef(!1);return Of(()=>{s.current=!0}),k.useCallback(function(c,h){if(h===void 0&&(h={}),!s.current)return;if(typeof c=="number"){r.go(c);return}let p=If(c,JSON.parse(l),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Ut([t,p.pathname])),(h.replace?r.replace:r.push)(p,h.state,h)},[t,r,l,o,e])}const kg=k.createContext(null);function Sg(e){let t=k.useContext(vt).outlet;return t&&k.createElement(kg.Provider,{value:e},t)}function jg(){let{matches:e}=k.useContext(vt),t=e[e.length-1];return t?t.params:{}}function Mf(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=k.useContext(hn),{matches:i}=k.useContext(vt),{pathname:o}=ri(),l=JSON.stringify(Tf(i,r.v7_relativeSplatPath));return k.useMemo(()=>If(e,JSON.parse(l),o,n==="path"),[e,l,o,n])}function Cg(e,t){return bg(e,t)}function bg(e,t,n,r){ni()||re(!1);let{navigator:i}=k.useContext(hn),{matches:o}=k.useContext(vt),l=o[o.length-1],s=l?l.params:{};l&&l.pathname;let u=l?l.pathnameBase:"/";l&&l.route;let c=ri(),h;if(t){var p;let E=typeof t=="string"?Xn(t):t;u==="/"||(p=E.pathname)!=null&&p.startsWith(u)||re(!1),h=E}else h=c;let g=h.pathname||"/",x=g;if(u!=="/"){let E=u.replace(/^\//,"").split("/");x="/"+g.replace(/^\//,"").split("/").slice(E.length).join("/")}let v=qm(e,{pathname:x}),y=zg(v&&v.map(E=>Object.assign({},E,{params:Object.assign({},s,E.params),pathname:Ut([u,i.encodeLocation?i.encodeLocation(E.pathname).pathname:E.pathname]),pathnameBase:E.pathnameBase==="/"?u:Ut([u,i.encodeLocation?i.encodeLocation(E.pathnameBase).pathname:E.pathnameBase])})),o,n,r);return t&&y?k.createElement(Ro.Provider,{value:{location:Gr({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:zt.Pop}},y):y}function Eg(){let e=Rg(),t=gg(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return k.createElement(k.Fragment,null,k.createElement("h2",null,"Unexpected Application Error!"),k.createElement("h3",{style:{fontStyle:"italic"}},t),n?k.createElement("pre",{style:i},n):null,null)}const Ng=k.createElement(Eg,null);class Fg extends k.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?k.createElement(vt.Provider,{value:this.props.routeContext},k.createElement($f.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Pg(e){let{routeContext:t,match:n,children:r}=e,i=k.useContext(Cs);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),k.createElement(vt.Provider,{value:t},r)}function zg(e,t,n,r){var i;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var o;if(!n)return null;if(n.errors)e=n.matches;else if((o=r)!=null&&o.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let l=e,s=(i=n)==null?void 0:i.errors;if(s!=null){let h=l.findIndex(p=>p.route.id&&(s==null?void 0:s[p.route.id])!==void 0);h>=0||re(!1),l=l.slice(0,Math.min(l.length,h+1))}let u=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<l.length;h++){let p=l[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(c=h),p.route.id){let{loaderData:g,errors:x}=n,v=p.route.loader&&g[p.route.id]===void 0&&(!x||x[p.route.id]===void 0);if(p.route.lazy||v){u=!0,c>=0?l=l.slice(0,c+1):l=[l[0]];break}}}return l.reduceRight((h,p,g)=>{let x,v=!1,y=null,E=null;n&&(x=s&&p.route.id?s[p.route.id]:void 0,y=p.route.errorElement||Ng,u&&(c<0&&g===0?($g("route-fallback"),v=!0,E=null):c===g&&(v=!0,E=p.route.hydrateFallbackElement||null)));let f=t.concat(l.slice(0,g+1)),d=()=>{let m;return x?m=y:v?m=E:p.route.Component?m=k.createElement(p.route.Component,null):p.route.element?m=p.route.element:m=h,k.createElement(Pg,{match:p,routeContext:{outlet:h,matches:f,isDataRoute:n!=null},children:m})};return n&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?k.createElement(Fg,{location:n.location,revalidation:n.revalidation,component:y,error:x,children:d(),routeContext:{outlet:null,matches:f,isDataRoute:!0}}):d()},null)}var Bf=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Bf||{}),Uf=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Uf||{});function _g(e){let t=k.useContext(Cs);return t||re(!1),t}function Tg(e){let t=k.useContext(vg);return t||re(!1),t}function Ig(e){let t=k.useContext(vt);return t||re(!1),t}function Df(e){let t=Ig(),n=t.matches[t.matches.length-1];return n.route.id||re(!1),n.route.id}function Rg(){var e;let t=k.useContext($f),n=Tg(),r=Df();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function Lg(){let{router:e}=_g(Bf.UseNavigateStable),t=Df(Uf.UseNavigateStable),n=k.useRef(!1);return Of(()=>{n.current=!0}),k.useCallback(function(i,o){o===void 0&&(o={}),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,Gr({fromRouteId:t},o)))},[e,t])}const Hu={};function $g(e,t,n){Hu[e]||(Hu[e]=!0)}function Og(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Af(e){return Sg(e.context)}function ut(e){re(!1)}function Mg(e){let{basename:t="/",children:n=null,location:r,navigationType:i=zt.Pop,navigator:o,static:l=!1,future:s}=e;ni()&&re(!1);let u=t.replace(/^\/*/,"/"),c=k.useMemo(()=>({basename:u,navigator:o,static:l,future:Gr({v7_relativeSplatPath:!1},s)}),[u,s,o,l]);typeof r=="string"&&(r=Xn(r));let{pathname:h="/",search:p="",hash:g="",state:x=null,key:v="default"}=r,y=k.useMemo(()=>{let E=js(h,u);return E==null?null:{location:{pathname:E,search:p,hash:g,state:x,key:v},navigationType:i}},[u,h,p,g,x,v,i]);return y==null?null:k.createElement(hn.Provider,{value:c},k.createElement(Ro.Provider,{children:n,value:y}))}function Wf(e){let{children:t,location:n}=e;return Cg(ga(t),n)}new Promise(()=>{});function ga(e,t){t===void 0&&(t=[]);let n=[];return k.Children.forEach(e,(r,i)=>{if(!k.isValidElement(r))return;let o=[...t,i];if(r.type===k.Fragment){n.push.apply(n,ga(r.props.children,o));return}r.type!==ut&&re(!1),!r.props.index||!r.props.children||re(!1);let l={id:r.props.id||o.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(l.children=ga(r.props.children,o)),n.push(l)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function xa(){return xa=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},xa.apply(null,arguments)}function Bg(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Ug(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Dg(e,t){return e.button===0&&(!t||t==="_self")&&!Ug(e)}const Ag=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Wg="6";try{window.__reactRouterVersion=Wg}catch{}const Vg="startTransition",Qu=Lp[Vg];function Hg(e){let{basename:t,children:n,future:r,window:i}=e,o=k.useRef();o.current==null&&(o.current=Gm({window:i,v5Compat:!0}));let l=o.current,[s,u]=k.useState({action:l.action,location:l.location}),{v7_startTransition:c}=r||{},h=k.useCallback(p=>{c&&Qu?Qu(()=>u(p)):u(p)},[u,c]);return k.useLayoutEffect(()=>l.listen(h),[l,h]),k.useEffect(()=>Og(r),[r]),k.createElement(Mg,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:l,future:r})}const Qg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Gg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,bs=k.forwardRef(function(t,n){let{onClick:r,relative:i,reloadDocument:o,replace:l,state:s,target:u,to:c,preventScrollReset:h,viewTransition:p}=t,g=Bg(t,Ag),{basename:x}=k.useContext(hn),v,y=!1;if(typeof c=="string"&&Gg.test(c)&&(v=c,Qg))try{let m=new URL(window.location.href),w=c.startsWith("//")?new URL(m.protocol+c):new URL(c),b=js(w.pathname,x);w.origin===m.origin&&b!=null?c=b+w.search+w.hash:y=!0}catch{}let E=yg(c,{relative:i}),f=Kg(c,{replace:l,state:s,target:u,preventScrollReset:h,relative:i,viewTransition:p});function d(m){r&&r(m),m.defaultPrevented||f(m)}return k.createElement("a",xa({},g,{href:v||E,onClick:y||o?r:d,ref:n,target:u}))});var Gu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Gu||(Gu={}));var Ku;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Ku||(Ku={}));function Kg(e,t){let{target:n,replace:r,state:i,preventScrollReset:o,relative:l,viewTransition:s}=t===void 0?{}:t,u=mn(),c=ri(),h=Mf(e,{relative:l});return k.useCallback(p=>{if(Dg(p,n)){p.preventDefault();let g=r!==void 0?r:ho(c)===ho(h);u(e,{replace:g,state:i,preventScrollReset:o,relative:l,viewTransition:s})}},[c,u,h,r,i,n,e,o,l,s])}const Yg=(e,t)=>e.find(r=>r.id===t.id)?e.map(r=>r.id===t.id?{...r,quantity:r.quantity+1}:r):[...e,{...t,quantity:1}],qg=(e,t)=>{const n=e.find(r=>r.id===t.id);return n&&n.quantity===1?e.filter(r=>r.id!==t.id):e.map(r=>r.id===t.id?{...r,quantity:r.quantity-1}:r)},Xg=(e,t)=>e.filter(n=>n.id!==t.id),mo={SET_CART_ITEMS:"SET_CART_ITEMS",CLEAR_CART:"CLEAR_CART"},Jg={cartItems:[],cartCount:0,cartTotal:0},Zg=(e,t)=>{const{type:n,payload:r}=t;switch(n){case mo.SET_CART_ITEMS:return{...e,...r};case mo.CLEAR_CART:return{...e,cartItems:[],cartCount:0,cartTotal:0};default:throw new Error(`Unhandled type ${n} in cartReducer`)}},it=k.createContext({isCartOpen:!1,setIsCartOpen:()=>{},cartItems:[],addItemToCart:()=>{},removeItemToCart:()=>{},clearItemFromCart:()=>{},clearCart:()=>{},cartCount:0,cartTotal:0}),e0=({children:e})=>{const[t,n]=k.useState(!1),[{cartCount:r,cartTotal:i,cartItems:o},l]=k.useReducer(Zg,Jg),s=x=>{const v=x.reduce((E,f)=>E+f.quantity,0),y=x.reduce((E,f)=>E+f.quantity*f.price,0);l({type:mo.SET_CART_ITEMS,payload:{cartItems:x,cartCount:v,cartTotal:y}})},g={isCartOpen:t,setIsCartOpen:n,addItemToCart:x=>{const v=Yg(o,x);s(v)},removeItemToCart:x=>{const v=qg(o,x);s(v)},clearItemFromCart:x=>{const v=Xg(o,x);s(v)},clearCart:()=>{l({type:mo.CLEAR_CART})},cartItems:o,cartCount:r,cartTotal:i};return a.jsx(it.Provider,{value:g,children:e})};var H="-ms-",Nr="-moz-",M="-webkit-",Vf="comm",Lo="rule",Es="decl",t0="@import",n0="@namespace",Hf="@keyframes",r0="@layer",Qf=Math.abs,Ns=String.fromCharCode,va=Object.assign;function i0(e,t){return oe(e,0)^45?(((t<<2^oe(e,0))<<2^oe(e,1))<<2^oe(e,2))<<2^oe(e,3):0}function Gf(e){return e.trim()}function at(e,t){return(e=t.exec(e))?e[0]:e}function R(e,t,n){return e.replace(t,n)}function Mi(e,t,n){return e.indexOf(t,n)}function oe(e,t){return e.charCodeAt(t)|0}function dn(e,t,n){return e.slice(t,n)}function Ge(e){return e.length}function Kf(e){return e.length}function gr(e,t){return t.push(e),e}function o0(e,t){return e.map(t).join("")}function Yu(e,t){return e.filter(function(n){return!at(n,t)})}var $o=1,Hn=1,Yf=0,De=0,te=0,Jn="";function Oo(e,t,n,r,i,o,l,s){return{value:e,root:t,parent:n,type:r,props:i,children:o,line:$o,column:Hn,length:l,return:"",siblings:s}}function jt(e,t){return va(Oo("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function vn(e){for(;e.root;)e=jt(e.root,{children:[e]});gr(e,e.siblings)}function l0(){return te}function a0(){return te=De>0?oe(Jn,--De):0,Hn--,te===10&&(Hn=1,$o--),te}function Xe(){return te=De<Yf?oe(Jn,De++):0,Hn++,te===10&&(Hn=1,$o++),te}function _t(){return oe(Jn,De)}function Bi(){return De}function Mo(e,t){return dn(Jn,e,t)}function Kr(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function s0(e){return $o=Hn=1,Yf=Ge(Jn=e),De=0,[]}function u0(e){return Jn="",e}function gl(e){return Gf(Mo(De-1,ya(e===91?e+2:e===40?e+1:e)))}function c0(e){for(;(te=_t())&&te<33;)Xe();return Kr(e)>2||Kr(te)>3?"":" "}function d0(e,t){for(;--t&&Xe()&&!(te<48||te>102||te>57&&te<65||te>70&&te<97););return Mo(e,Bi()+(t<6&&_t()==32&&Xe()==32))}function ya(e){for(;Xe();)switch(te){case e:return De;case 34:case 39:e!==34&&e!==39&&ya(te);break;case 40:e===41&&ya(e);break;case 92:Xe();break}return De}function f0(e,t){for(;Xe()&&e+te!==57;)if(e+te===84&&_t()===47)break;return"/*"+Mo(t,De-1)+"*"+Ns(e===47?e:Xe())}function p0(e){for(;!Kr(_t());)Xe();return Mo(e,De)}function h0(e){return u0(Ui("",null,null,null,[""],e=s0(e),0,[0],e))}function Ui(e,t,n,r,i,o,l,s,u){for(var c=0,h=0,p=l,g=0,x=0,v=0,y=1,E=1,f=1,d=0,m="",w=i,b=o,F=r,j=m;E;)switch(v=d,d=Xe()){case 40:if(v!=108&&oe(j,p-1)==58){Mi(j+=R(gl(d),"&","&\f"),"&\f",Qf(c?s[c-1]:0))!=-1&&(f=-1);break}case 34:case 39:case 91:j+=gl(d);break;case 9:case 10:case 13:case 32:j+=c0(v);break;case 92:j+=d0(Bi()-1,7);continue;case 47:switch(_t()){case 42:case 47:gr(m0(f0(Xe(),Bi()),t,n,u),u),(Kr(v||1)==5||Kr(_t()||1)==5)&&Ge(j)&&dn(j,-1,void 0)!==" "&&(j+=" ");break;default:j+="/"}break;case 123*y:s[c++]=Ge(j)*f;case 125*y:case 59:case 0:switch(d){case 0:case 125:E=0;case 59+h:f==-1&&(j=R(j,/\f/g,"")),x>0&&(Ge(j)-p||y===0&&v===47)&&gr(x>32?Xu(j+";",r,n,p-1,u):Xu(R(j," ","")+";",r,n,p-2,u),u);break;case 59:j+=";";default:if(gr(F=qu(j,t,n,c,h,i,s,m,w=[],b=[],p,o),o),d===123)if(h===0)Ui(j,t,F,F,w,o,p,s,b);else{switch(g){case 99:if(oe(j,3)===110)break;case 108:if(oe(j,2)===97)break;default:h=0;case 100:case 109:case 115:}h?Ui(e,F,F,r&&gr(qu(e,F,F,0,0,i,s,m,i,w=[],p,b),b),i,b,p,s,r?w:b):Ui(j,F,F,F,[""],b,0,s,b)}}c=h=x=0,y=f=1,m=j="",p=l;break;case 58:p=1+Ge(j),x=v;default:if(y<1){if(d==123)--y;else if(d==125&&y++==0&&a0()==125)continue}switch(j+=Ns(d),d*y){case 38:f=h>0?1:(j+="\f",-1);break;case 44:s[c++]=(Ge(j)-1)*f,f=1;break;case 64:_t()===45&&(j+=gl(Xe())),g=_t(),h=p=Ge(m=j+=p0(Bi())),d++;break;case 45:v===45&&Ge(j)==2&&(y=0)}}return o}function qu(e,t,n,r,i,o,l,s,u,c,h,p){for(var g=i-1,x=i===0?o:[""],v=Kf(x),y=0,E=0,f=0;y<r;++y)for(var d=0,m=dn(e,g+1,g=Qf(E=l[y])),w=e;d<v;++d)(w=Gf(E>0?x[d]+" "+m:R(m,/&\f/g,x[d])))&&(u[f++]=w);return Oo(e,t,n,i===0?Lo:s,u,c,h,p)}function m0(e,t,n,r){return Oo(e,t,n,Vf,Ns(l0()),dn(e,2,-2),0,r)}function Xu(e,t,n,r,i){return Oo(e,t,n,Es,dn(e,0,r),dn(e,r+1,-1),r,i)}function qf(e,t,n){switch(i0(e,t)){case 5103:return M+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return M+e+e;case 4855:return M+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Nr+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return M+e+Nr+e+H+e+e;case 5936:switch(oe(e,t+11)){case 114:return M+e+H+R(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return M+e+H+R(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return M+e+H+R(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return M+e+H+e+e;case 6165:return M+e+H+"flex-"+e+e;case 5187:return M+e+R(e,/(\w+).+(:[^]+)/,M+"box-$1$2"+H+"flex-$1$2")+e;case 5443:return M+e+H+"flex-item-"+R(e,/flex-|-self/g,"")+(at(e,/flex-|baseline/)?"":H+"grid-row-"+R(e,/flex-|-self/g,""))+e;case 4675:return M+e+H+"flex-line-pack"+R(e,/align-content|flex-|-self/g,"")+e;case 5548:return M+e+H+R(e,"shrink","negative")+e;case 5292:return M+e+H+R(e,"basis","preferred-size")+e;case 6060:return M+"box-"+R(e,"-grow","")+M+e+H+R(e,"grow","positive")+e;case 4554:return M+R(e,/([^-])(transform)/g,"$1"+M+"$2")+e;case 6187:return R(R(R(e,/(zoom-|grab)/,M+"$1"),/(image-set)/,M+"$1"),e,"")+e;case 5495:case 3959:return R(e,/(image-set\([^]*)/,M+"$1$`$1");case 4968:return R(R(e,/(.+:)(flex-)?(.*)/,M+"box-pack:$3"+H+"flex-pack:$3"),/space-between/,"justify")+M+e+e;case 4200:if(!at(e,/flex-|baseline/))return H+"grid-column-align"+dn(e,t)+e;break;case 2592:case 3360:return H+R(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,i){return t=i,at(r.props,/grid-\w+-end/)})?~Mi(e+(n=n[t].value),"span",0)?e:H+R(e,"-start","")+e+H+"grid-row-span:"+(~Mi(n,"span",0)?at(n,/\d+/):+at(n,/\d+/)-+at(e,/\d+/))+";":H+R(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return at(r.props,/grid-\w+-start/)})?e:H+R(R(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return R(e,/(.+)-inline(.+)/,M+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ge(e)-1-t>6)switch(oe(e,t+1)){case 109:if(oe(e,t+4)!==45)break;case 102:return R(e,/(.+:)(.+)-([^]+)/,"$1"+M+"$2-$3$1"+Nr+(oe(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Mi(e,"stretch",0)?qf(R(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return R(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,o,l,s,u,c){return H+i+":"+o+c+(l?H+i+"-span:"+(s?u:+u-+o)+c:"")+e});case 4949:if(oe(e,t+6)===121)return R(e,":",":"+M)+e;break;case 6444:switch(oe(e,oe(e,14)===45?18:11)){case 120:return R(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+M+(oe(e,14)===45?"inline-":"")+"box$3$1"+M+"$2$3$1"+H+"$2box$3")+e;case 100:return R(e,":",":"+H)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return R(e,"scroll-","scroll-snap-")+e}return e}function go(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function g0(e,t,n,r){switch(e.type){case r0:if(e.children.length)break;case t0:case n0:case Es:return e.return=e.return||e.value;case Vf:return"";case Hf:return e.return=e.value+"{"+go(e.children,r)+"}";case Lo:if(!Ge(e.value=e.props.join(",")))return""}return Ge(n=go(e.children,r))?e.return=e.value+"{"+n+"}":""}function x0(e){var t=Kf(e);return function(n,r,i,o){for(var l="",s=0;s<t;s++)l+=e[s](n,r,i,o)||"";return l}}function v0(e){return function(t){t.root||(t=t.return)&&e(t)}}function y0(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Es:e.return=qf(e.value,e.length,n);return;case Hf:return go([jt(e,{value:R(e.value,"@","@"+M)})],r);case Lo:if(e.length)return o0(n=e.props,function(i){switch(at(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":vn(jt(e,{props:[R(i,/:(read-\w+)/,":"+Nr+"$1")]})),vn(jt(e,{props:[i]})),va(e,{props:Yu(n,r)});break;case"::placeholder":vn(jt(e,{props:[R(i,/:(plac\w+)/,":"+M+"input-$1")]})),vn(jt(e,{props:[R(i,/:(plac\w+)/,":"+Nr+"$1")]})),vn(jt(e,{props:[R(i,/:(plac\w+)/,H+"input-$1")]})),vn(jt(e,{props:[i]})),va(e,{props:Yu(n,r)});break}return""})}}var On={};function Zn(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var xl,vl;const Qn=typeof process<"u"&&On!==void 0&&(On.REACT_APP_SC_ATTR||On.SC_ATTR)||"data-styled",Xf="active",Jf="data-styled-version",Bo="6.6.0",Fs=`/*!sc*/
`,Fr=typeof window<"u"&&typeof document<"u";if(!Dt.createContext)throw Zn(19);function Ju(e){if(typeof process<"u"&&On!==void 0){const t=On[e];if(t!==void 0&&t!=="")return t!=="false"}}const w0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(vl=(xl=Ju("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&xl!==void 0?xl:Ju("SC_DISABLE_SPEEDY"))!==null&&vl!==void 0?vl:typeof process<"u"&&On!==void 0&&!1),k0="sc-keyframes-";let Di=new Map,xo=new Map,Ai=1;const Si=e=>{if(Di.has(e))return Di.get(e);for(;xo.has(Ai);)Ai++;const t=Ai++;return Di.set(e,t),xo.set(t,e),t},S0=e=>xo.get(e),j0=(e,t)=>{Ai=t+1,Di.set(e,t),xo.set(t,e)},Ps=Object.freeze([]),Gn=Object.freeze({});function C0(e,t,n=Gn){return e.theme!==n.theme&&e.theme||t||n.theme}const b0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,E0=/(^-|-$)/g;function Zf(e){return e.replace(b0,"-").replace(E0,"")}const N0=/(a)(d)/gi,Zu=e=>String.fromCharCode(e+(e>25?39:97));function ep(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=Zu(t%52)+n;return(Zu(t%52)+n).replace(N0,"$1-$2")}const wa=5381,rn=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},tp=e=>rn(wa,e);function F0(e){return ep(tp(e)>>>0)}function P0(e){return e.displayName||e.name||"Component"}function ka(e){return typeof e=="string"&&!0}function z0(e){return ka(e)?`styled.${e}`:`Styled(${P0(e)})`}const np=Symbol.for("react.memo"),_0=Symbol.for("react.forward_ref"),T0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},I0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},rp={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},R0={[_0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[np]:rp};function ec(e){return("type"in(t=e)&&t.type.$$typeof)===np?rp:"$$typeof"in e?R0[e.$$typeof]:T0;var t}const L0=Object.defineProperty,$0=Object.getOwnPropertyNames,O0=Object.getOwnPropertySymbols,M0=Object.getOwnPropertyDescriptor,B0=Object.getPrototypeOf,U0=Object.prototype;function ip(e,t,n){if(typeof t!="string"){const r=B0(t);r&&r!==U0&&ip(e,r,n);const i=$0(t).concat(O0(t)),o=ec(e),l=ec(t);for(let s=0;s<i.length;++s){const u=i[s];if(!(u in I0||n&&n[u]||l&&u in l||o&&u in o)){const c=M0(t,u);try{L0(e,u,c)}catch{}}}}return e}function Uo(e){return typeof e=="function"}const D0=Symbol.for("react.forward_ref");function op(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===D0&&"styledComponentId"in e}function xr(e,t){return e&&t?e+" "+t:e||t||""}function tc(e,t){return e.join("")}function Yr(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Sa(e,t,n=!1){if(!n&&!Yr(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Sa(e[r],t[r]);else if(Yr(t))for(const r in t)e[r]=Sa(e[r],t[r]);return e}function lp(e,t){Object.defineProperty(e,"toString",{value:t})}const A0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const i=this.groupSizes,o=i.length;let l=o;for(;e>=l;)if(l<<=1,l<0)throw Zn(16,`${e}`);this.groupSizes=new Uint32Array(l),this.groupSizes.set(i),this.length=l;for(let s=o;s<l;s++)this.groupSizes[s]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,o=t.length;i<o;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let i=n;i<r;i++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let o=r;o<i;o++)t+=this.tag.getRule(o)+Fs;return t}},W0=`style[${Qn}][${Jf}="${Bo}"]`,V0=new RegExp(`^${Qn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),nc=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,ja=e=>{if(!e)return document;if(nc(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(nc(t))return t}return document},H0=(e,t,n)=>{const r=n.split(",");let i;for(let o=0,l=r.length;o<l;o++)(i=r[o])&&e.registerName(t,i)},Q0=(e,t)=>{var n;const r=((n=t.textContent)!==null&&n!==void 0?n:"").split(Fs),i=[];for(let o=0,l=r.length;o<l;o++){const s=r[o].trim();if(!s)continue;const u=s.match(V0);if(u){const c=0|parseInt(u[1],10),h=u[2];c!==0&&(j0(h,c),H0(e,h,u[3]),e.getTag().insertRules(c,i)),i.length=0}else i.push(s)}},yl=e=>{const n=ja(e.options.target).querySelectorAll(W0);for(let r=0,i=n.length;r<i;r++){const o=n[r];o&&o.getAttribute(Qn)!==Xf&&(Q0(e,o),o.parentNode&&o.parentNode.removeChild(o))}};let cr=!1;function G0(){if(cr!==!1)return cr;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return cr=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return cr=t.getAttribute("content")||void 0}return cr=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const ap=(e,t)=>{if(typeof document>"u")throw Zn(20);const n=document.head,r=e||n,i=document.createElement("style"),o=(u=>{const c=Array.from(u.querySelectorAll(`style[${Qn}]`));return c[c.length-1]})(r),l=o!==void 0?o.nextSibling:null;i.setAttribute(Qn,Xf),i.setAttribute(Jf,Bo);const s=t||G0();return s&&i.setAttribute("nonce",s),r.insertBefore(i,l),i},K0=class{constructor(e,t){this.element=ap(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var r;if(n.sheet)return n.sheet;const i=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let o=0,l=i.length;o<l;o++){const s=i[o];if(s.ownerNode===n)return s}throw Zn(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},Y0=class{constructor(e,t){this.element=ap(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let rc=Fr;const q0={isServer:!Fr,useCSSOMInjection:!w0};class Do{static registerId(t){return Si(t)}constructor(t=Gn,n={},r){this.options=Object.assign(Object.assign({},q0),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Fr&&rc&&(rc=!1,yl(this)),lp(this,()=>(i=>{const o=i.getTag(),{length:l}=o;let s="";for(let u=0;u<l;u++){const c=S0(u);if(c===void 0)continue;const h=i.names.get(c);if(h===void 0||!h.size)continue;const p=o.getGroup(u);if(p.length===0)continue;const g=Qn+".g"+u+'[id="'+c+'"]';let x="";for(const v of h)v.length>0&&(x+=v+",");s+=p+g+'{content:"'+x+'"}'+Fs}return s})(this))}rehydrate(){!this.server&&Fr&&yl(this)}reconstructWithOptions(t,n=!0){const r=new Do(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Fr&&t.target!==this.options.target&&ja(this.options.target)!==ja(t.target)&&yl(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:i})=>n?new K0(r,i):new Y0(r,i))(this.options),new A0(t)));var t}hasNameForId(t,n){var r,i;return(i=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&i!==void 0&&i}registerName(t,n){Si(t),t.startsWith(k0)&&this.keyframeIds.add(t);const r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(Si(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Si(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const sp=new WeakSet,X0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function J0(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in X0||e.startsWith("--")?String(t).trim():t+"px"}const Yt=47;function ic(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const Z0=Symbol.for("sc-keyframes");function ex(e){return typeof e=="object"&&e!==null&&Z0 in e}function up(e){return Uo(e)&&!(e.prototype&&e.prototype.isReactComponent)}const cp=e=>e==null||e===!1||e==="",tx=Symbol.for("react.client.reference");function oc(e){return e.$$typeof===tx}function dp(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!cp(r)&&(Array.isArray(r)&&sp.has(r)||Uo(r)?t.push(ic(n)+":",r,";"):Yr(r)?(t.push(n+" {"),dp(r,t),t.push("}")):t.push(ic(n)+": "+J0(n,r)+";"))}}function on(e,t,n,r,i=[]){if(cp(e))return i;const o=typeof e;if(o==="string")return i.push(e),i;if(o==="function"){if(oc(e))return i;if(up(e)&&t){const l=e(t);return on(l,t,n,r,i)}return i.push(e),i}if(Array.isArray(e)){for(let l=0;l<e.length;l++)on(e[l],t,n,r,i);return i}return op(e)?(i.push(`.${e.styledComponentId}`),i):ex(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):oc(e)?i:Yr(e)?e.toString!==Object.prototype.toString?(i.push(e.toString()),i):(dp(e,i),i):(i.push(e.toString()),i)}const nx=tp(Bo);class rx{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=rn(nx,n),this.baseStyle=r,Do.registerId(n)}generateAndInjectStyles(t,n,r){let i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let o="";for(let l=0;l<this.rules.length;l++){const s=this.rules[l];if(typeof s=="string")o+=s;else if(s)if(up(s)){const u=s(t);typeof u=="string"?o+=u:u!=null&&u!==!1&&(o+=tc(on(u,t,n,r)))}else o+=tc(on(s,t,n,r))}if(o){this.dynamicNameCache||(this.dynamicNameCache=new Map);const l=r.hash?r.hash+o:o;let s=this.dynamicNameCache.get(l);if(!s){if(s=ep(rn(rn(this.baseHash,r.hash),o)>>>0),this.dynamicNameCache.size>=200){const u=this.dynamicNameCache.keys().next().value;u!==void 0&&this.dynamicNameCache.delete(u)}this.dynamicNameCache.set(l,s)}if(!n.hasNameForId(this.componentId,s)){const u=r(o,"."+s,void 0,this.componentId);n.insertRules(this.componentId,s,u)}i=xr(i,s)}}return i}}const ix=/&/g;function fp(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function wl(e){const t=e.length;let n="",r=0,i=0,o=0,l=!1,s=!1;for(let u=0;u<t;u++){const c=e.charCodeAt(u);if(o!==0||l||c!==Yt||e.charCodeAt(u+1)!==42)if(l)c===42&&e.charCodeAt(u+1)===Yt&&(l=!1,u++);else if(c!==34&&c!==39||fp(e,u)){if(o===0)if(c===123)i++;else if(c===125){if(i--,i<0){s=!0;let h=u+1;for(;h<t;){const p=e.charCodeAt(h);if(p===59||p===10)break;h++}h<t&&e.charCodeAt(h)===59&&h++,i=0,u=h-1,r=h;continue}i===0&&(n+=e.substring(r,u+1),r=u+1)}else c===59&&i===0&&(n+=e.substring(r,u+1),r=u+1)}else o===0?o=c:o===c&&(o=0);else l=!0,u++}return s||i!==0||o!==0?(r<t&&i===0&&o===0&&(n+=e.substring(r)),n):e}function pp(e,t){const n=t+" ",r=","+n;for(let i=0;i<e.length;i++){const o=e[i];if(o.type==="rule"){o.value=(n+o.value).replaceAll(",",r);const l=o.props,s=[];for(let u=0;u<l.length;u++)s[u]=n+l[u];o.props=s}Array.isArray(o.children)&&o.type!=="@keyframes"&&pp(o.children,t)}return e}function ox({options:e=Gn,plugins:t=Ps}=Gn){let n,r,i;const o=(g,x,v)=>v.startsWith(r)&&v.endsWith(r)&&v.replaceAll(r,"").length>0?`.${n}`:g,l=t.slice();l.push(g=>{g.type===Lo&&g.value.includes("&")&&(i||(i=new RegExp(`\\${r}\\b`,"g")),g.props[0]=g.props[0].replace(ix,r).replace(i,o))}),e.prefix&&l.push(y0),l.push(g0);let s=[];const u=x0(l.concat(v0(g=>s.push(g)))),c=(g,x="",v="",y="&")=>{n=y,r=x,i=void 0;const E=function(d){const m=d.indexOf("//")!==-1,w=d.indexOf("}")!==-1;if(!m&&!w)return d;if(!m)return wl(d);const b=d.length;let F="",j=0,N=0,B=0,T=0,Z=0,Ae=!1;for(;N<b;){const ee=d.charCodeAt(N);if(ee!==34&&ee!==39||fp(d,N))if(B===0)if(ee===Yt&&N+1<b&&d.charCodeAt(N+1)===42){for(N+=2;N+1<b&&(d.charCodeAt(N)!==42||d.charCodeAt(N+1)!==Yt);)N++;N+=2}else if(ee!==40)if(ee!==41)if(T>0)N++;else if(ee===42&&N+1<b&&d.charCodeAt(N+1)===Yt)F+=d.substring(j,N),N+=2,j=N,Ae=!0;else if(ee===Yt&&N+1<b&&d.charCodeAt(N+1)===Yt){for(F+=d.substring(j,N);N<b&&d.charCodeAt(N)!==10;)N++;j=N,Ae=!0}else ee===123?Z++:ee===125&&Z--,N++;else T>0&&T--,N++;else T++,N++;else N++;else B===0?B=ee:B===ee&&(B=0),N++}return Ae?(j<b&&(F+=d.substring(j)),Z===0?F:wl(F)):Z===0?d:wl(d)}(g);let f=h0(v||x?v+" "+x+" { "+E+" }":E);return e.namespace&&(f=pp(f,e.namespace)),s=[],go(f,u),s},h=e;let p=wa;for(let g=0;g<t.length;g++)t[g].name||Zn(15),p=rn(p,t[g].name);return h!=null&&h.namespace&&(p=rn(p,h.namespace)),h!=null&&h.prefix&&(p=rn(p,"p")),c.hash=p!==wa?p.toString():"",c}const lx=new Do,ax=ox(),hp=Dt.createContext({shouldForwardProp:void 0,styleSheet:lx,stylis:ax,stylisPlugins:void 0});hp.Consumer;function sx(){return Dt.useContext(hp)}const mp=Dt.createContext(void 0);mp.Consumer;const kl={};function ux(e,t){const n=typeof e!="string"?"sc":Zf(e);kl[n]=(kl[n]||0)+1;const r=n+"-"+F0(Bo+n+kl[n]);return t?t+"-"+r:r}function cx(e,t,n){const r=op(e),i=e,o=!ka(e),{attrs:l=Ps,componentId:s=ux(t.displayName,t.parentComponentId),displayName:u=z0(e)}=t,c=t.displayName&&t.componentId?Zf(t.displayName)+"-"+t.componentId:t.componentId||s,h=r&&i.attrs?i.attrs.concat(l).filter(Boolean):l;let{shouldForwardProp:p}=t;if(r&&i.shouldForwardProp){const y=i.shouldForwardProp;if(t.shouldForwardProp){const E=t.shouldForwardProp;p=(f,d)=>y(f,d)&&E(f,d)}else p=y}const g=new rx(n,c,r?i.componentStyle:void 0);function x(y,E){return function(f,d,m){const{attrs:w,componentStyle:b,defaultProps:F,foldedComponentIds:j,styledComponentId:N,target:B}=f,T=Dt.useContext(mp),Z=sx(),Ae=f.shouldForwardProp||Z.shouldForwardProp,ee=C0(d,T,F)||Gn,[yt,Ao]=function(O,A,kt){const D=Object.assign(Object.assign({},A),{className:void 0,theme:kt});let ot=null;const Ie=O.length>1;for(let Ee=0;Ee<O.length;Ee++){const fe=O[Ee],tr=Uo(fe)?fe(Ie?Object.assign({},D):D):fe;for(const We in tr)We==="className"?D.className=xr(D.className,tr[We]):We==="style"?D.style=Object.assign(Object.assign({},D.style),tr[We]):tr[We]===void 0?We in D&&(D[We]!==void 0&&(ot||(ot=[])).push(We),D[We]=void 0):D[We]=tr[We]}return"className"in A&&typeof A.className=="string"&&(D.className=xr(D.className,A.className)),[D,ot]}(w,d,ee),gn=b.generateAndInjectStyles(yt,Z.styleSheet,Z.stylis),wt=yt.as||B,P=ka(wt),_=function(O,A,kt,D,ot,Ie){const Ee={};for(const fe in O)fe[0]==="$"||fe==="as"||fe==="theme"&&O.theme===kt||(fe==="forwardedAs"?O.forwardedAs!==void 0&&(Ee.as=O.forwardedAs):O[fe]===void 0?fe==="className"||ot||Ie!==null&&Ie.indexOf(fe)!==-1||D&&!D(fe,A)||(Ee[fe]=void 0):D&&!D(fe,A)||(Ee[fe]=O[fe]));return Ee}(yt,wt,ee,Ae,P,Ao);let I=xr(j,N);return gn&&(I+=" "+gn),yt.className&&(I+=" "+yt.className),_[P&&wt.includes("-")?"class":"className"]=I,m&&(_.ref=m),k.createElement(wt,_)}(v,y,E)}x.displayName=u;let v=Dt.forwardRef(x);return v.attrs=h,v.componentStyle=g,v.displayName=u,v.shouldForwardProp=p,v.foldedComponentIds=r?xr(i.foldedComponentIds,i.styledComponentId):"",v.styledComponentId=c,v.target=r?i.target:e,Object.defineProperty(v,"defaultProps",{get(){return this._foldedDefaultProps},set(y){this._foldedDefaultProps=r?function(E,...f){for(const d of f)Sa(E,d,!0);return E}({},i.defaultProps,y):y}}),lp(v,()=>`.${v.styledComponentId}`),o&&ip(v,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),v}var dx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function lc(e,t){const n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}const ac=e=>(sp.add(e),e);function fx(e,...t){if(Uo(e)||Yr(e))return ac(on(lc(Ps,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?on(n):ac(on(lc(n,t)))}function Ca(e,t,n=Gn){if(!t)throw Zn(1,t);const r=(i,...o)=>e(t,n,fx(i,...o));return r.attrs=i=>Ca(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,i).filter(Boolean)})),r.withConfig=i=>Ca(e,t,Object.assign(Object.assign({},n),i)),r}const gp=e=>Ca(cx,e),S=gp;dx.forEach(e=>{S[e]=gp(e)});const sc=S.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--gradient-lotus);
  color: #FFFFFF;
  border: none;
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 28px;
  border-radius: var(--radius-full);
  min-height: 46px;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(224, 18, 125, 0.28);
  transition: all var(--trans-fast);
  white-space: nowrap;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(224, 18, 125, 0.38);
    filter: brightness(1.06);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 13px 20px;
    font-size: 12px;
    min-height: 44px;
  }
`,uc=S.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #FFFFFF;
  color: var(--clr-lotus-pink);
  border: 1.5px solid var(--clr-lotus-pink);
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 28px;
  border-radius: var(--radius-full);
  min-height: 46px;
  cursor: pointer;
  transition: all var(--trans-fast);
  white-space: nowrap;

  &:hover {
    background: var(--clr-lotus-soft);
    transform: translateY(-2px);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 13px 20px;
    font-size: 12px;
    min-height: 44px;
  }
`,px=S.section`
  position: relative;
  background: linear-gradient(135deg, #FFF9FB 0%, #FFF2F7 50%, #FAF4E8 100%);
  overflow: hidden;
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
`,hx=S.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  .glow-lotus {
    position: absolute;
    top: -10%;
    right: 10%;
    width: 480px;
    height: 480px;
    background: radial-gradient(circle, rgba(248, 69, 158, 0.16) 0%, transparent 68%);
    filter: blur(40px);
  }

  .glow-gold {
    position: absolute;
    bottom: -10%;
    left: 5%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(223, 181, 90, 0.18) 0%, transparent 65%);
    filter: blur(40px);
  }
`,mx=S.div`
  max-width: 1360px;
  margin: 0 auto;
  padding: 60px 36px 70px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 30px 16px 40px;
    gap: 28px;
  }
`,gx=S.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 900px) {
    text-align: center;
    align-items: center;
  }

  .lotus-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #FFFFFF;
    border: 1px solid rgba(224, 18, 125, 0.25);
    padding: 5px 14px 5px 6px;
    border-radius: var(--radius-full);
    width: fit-content;
    margin-bottom: 16px;
    box-shadow: 0 3px 10px rgba(224, 18, 125, 0.06);

    img.mini-lotus {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      object-fit: cover;
    }

    span.pill-text {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-lotus-deep);
    }
  }

  .headline {
    font-family: var(--font-serif);
    font-size: clamp(30px, 4.8vw, 68px);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.01em;
    color: var(--clr-text-primary);
    margin-bottom: 14px;

    em {
      font-style: italic;
      background: var(--gradient-lotus);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: inline-block;
    }
  }

  .promise {
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 400;
    line-height: 1.6;
    color: var(--clr-text-secondary);
    max-width: 500px;
    margin-bottom: 24px;

    @media (max-width: 600px) {
      font-size: 13px;
      margin-bottom: 20px;
    }
  }

  .cta-group {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 30px;

    @media (max-width: 600px) {
      flex-direction: column;
      width: 100%;
      gap: 10px;
      margin-bottom: 24px;
    }
  }
`,xx=S.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding-top: 18px;
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  width: 100%;

  .trust-item {
    font-family: var(--font-sans);
    font-size: 11.5px;
    color: var(--clr-text-secondary);
    line-height: 1.4;

    strong {
      display: block;
      color: var(--clr-lotus-deep);
      font-weight: 700;
      font-size: 12px;
      margin-bottom: 2px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    text-align: left;
    gap: 8px;
    padding-top: 14px;
  }
`,vx=S.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;

  .arch-frame-box {
    position: relative;
    width: 100%;
    max-width: 420px;
    height: 480px;
    border-radius: 180px 180px 20px 20px;
    overflow: hidden;
    background: #FFFFFF;
    box-shadow: 0 14px 40px rgba(224, 18, 125, 0.12), 0 0 0 5px #FFFFFF;
    border: 1.5px solid rgba(224, 18, 125, 0.2);

    @media (max-width: 900px) {
      height: 340px;
      max-width: 280px;
      border-radius: 140px 140px 18px 18px;
    }

    @media (max-width: 480px) {
      height: 270px;
      max-width: 230px;
      border-radius: 120px 120px 16px 16px;
    }

    img.silk-drape {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      transition: transform var(--trans-slow);
    }

    &:hover img.silk-drape {
      transform: scale(1.04);
    }
  }

  .badge-floating {
    position: absolute;
    bottom: 16px;
    right: 16px;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
    padding: 8px 14px;
    border-radius: var(--radius-md);
    box-shadow: 0 6px 18px rgba(224, 18, 125, 0.14);
    border: 1px solid rgba(224, 18, 125, 0.2);
    display: flex;
    align-items: center;
    gap: 8px;

    @media (max-width: 480px) {
      bottom: 8px;
      right: 8px;
      padding: 6px 10px;
    }

    img {
      width: 32px;
      height: 32px;
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      object-fit: contain;
      display: block;
    }

    .badge-info {
      display: flex;
      flex-direction: column;
      strong {
        font-size: 11.5px;
        color: var(--clr-text-primary);
        font-family: var(--font-serif);
      }
      span {
        font-size: 8.5px;
        color: var(--clr-lotus-pink);
        font-weight: 700;
        letter-spacing: 0.05em;
      }
    }
  }
`,yx=S.section`
  background: #FFFFFF;
  padding: 50px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);
  position: relative;

  @media (max-width: 768px) {
    padding: 36px 16px;
  }
`,wx=S.div`
  max-width: 1160px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 36px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 24px;
  }
`,kx=S.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  .halo-ring {
    position: absolute;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    border: 2px dashed rgba(224, 18, 125, 0.3);
    animation: spinSlow 35s linear infinite;

    @media (max-width: 480px) {
      width: 180px;
      height: 180px;
    }
  }

  @keyframes spinSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .lotus-card {
    width: 170px;
    height: 170px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    filter: drop-shadow(0 10px 28px rgba(224, 18, 125, 0.22));

    @media (max-width: 480px) {
      width: 140px;
      height: 140px;
    }

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }
`,Sx=S.div`
  .eyebrow {
    font-family: var(--font-sans);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    margin-bottom: 8px;
    display: block;
  }

  h3 {
    font-family: var(--font-serif);
    font-size: clamp(24px, 3.4vw, 38px);
    font-weight: 600;
    color: var(--clr-text-primary);
    line-height: 1.2;
    margin-bottom: 12px;
  }

  p {
    font-family: var(--font-sans);
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .story-points {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    text-align: left;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .point {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      background: var(--clr-lotus-soft);
      padding: 12px 14px;
      border-radius: var(--radius-md);
      border: 1px solid rgba(224, 18, 125, 0.12);

      .icon {
        font-size: 20px;
        flex-shrink: 0;
      }

      .text {
        font-size: 11.5px;
        color: var(--clr-text-secondary);
        line-height: 1.45;
        strong {
          display: block;
          color: var(--clr-lotus-deep);
          font-family: var(--font-serif);
          font-size: 14.5px;
          margin-bottom: 2px;
        }
      }
    }
  }
`,jx=S.section`
  background: var(--clr-bg-warm);
  padding: 60px 36px;
  position: relative;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);

  @media (max-width: 768px) {
    padding: 40px 16px;
  }
`,cc=S.div`
  text-align: center;
  max-width: 680px;
  margin: 0 auto 36px;
  width: 100%;
  box-sizing: border-box;
  padding: 0 12px;

  @media (max-width: 600px) {
    margin-bottom: 22px;
    padding: 0 8px;
  }

  .eyebrow {
    font-family: var(--font-sans);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    margin-bottom: 6px;
    display: block;
  }

  .title {
    font-family: var(--font-serif);
    font-size: clamp(24px, 6vw, 42px);
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 8px;
    line-height: 1.2;
    word-break: break-word;

    em {
      font-style: italic;
      color: var(--clr-lotus-pink);
    }
  }

  .sub {
    font-family: var(--font-sans);
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    line-height: 1.5;

    @media (max-width: 600px) {
      font-size: 12.5px;
    }
  }
`,Cx=S.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`,ji=S.div`
  position: relative;
  height: 380px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #FFFFFF;
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(224, 18, 125, 0.12);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px 16px;
  transition: all var(--trans-fast);

  .tile-bg-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--trans-slow);
  }

  .tile-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(43, 24, 34, 0.05) 0%,
      rgba(43, 24, 34, 0.3) 55%,
      rgba(43, 24, 34, 0.88) 100%
    );
    z-index: 1;
  }

  .tile-content {
    position: relative;
    z-index: 3;
    color: #FFFFFF;

    .num-label {
      font-family: var(--font-sans);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #FFB3D9;
      margin-bottom: 4px;
      display: block;
    }

    .weave-title {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 600;
      color: #FFFFFF;
      margin-bottom: 6px;
    }

    .shop-cta-line {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #FFFFFF;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(224, 18, 125, 0.9);
      padding: 5px 12px;
      border-radius: var(--radius-full);
      backdrop-filter: blur(8px);
      transition: all var(--trans-fast);
    }
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
    border-color: var(--clr-lotus-pink);

    .tile-bg-image {
      transform: scale(1.05);
    }
  }

  @media (max-width: 600px) {
    height: 290px;
  }
`,bx=S.section`
  background: #FFFFFF;
  padding: 60px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);
  width: 100%;
  max-width: 100vw;
  box-sizing: border-box;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 36px 14px;
  }
`,Ex=S.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 12px;
    padding: 6px 12px 16px;
    -webkit-overflow-scrolling: touch;
    width: 100%;
    margin: 0;

    &::-webkit-scrollbar {
      height: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: #F8459E;
      border-radius: 4px;
    }
  }
`,Nx=S.div`
  background: #FFFFFF;
  border: 1px solid rgba(224, 18, 125, 0.15);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(224, 18, 125, 0.05);
  transition: all var(--trans-fast);
  box-sizing: border-box;

  @media (max-width: 600px) {
    width: 76vw;
    min-width: 250px;
    max-width: 300px;
    scroll-snap-align: center;
    flex-shrink: 0;
  }

  .image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: #FDF4F8;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--trans-slow);
    }

    .limited-tag {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(255, 255, 255, 0.95);
      color: var(--clr-lotus-deep);
      font-family: var(--font-sans);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 4px 8px;
      border-radius: var(--radius-full);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      z-index: 2;
    }

    .wishlist-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: #FFFFFF;
      border: 1px solid rgba(224, 18, 125, 0.2);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);

      svg {
        width: 15px;
        height: 15px;
        fill: ${({isWishlisted:e})=>e?"#E0127D":"none"};
        stroke: ${({isWishlisted:e})=>e?"#E0127D":"#634C58"};
        stroke-width: 1.8;
      }
    }
  }

  .card-info {
    padding: 14px 14px 10px;
    display: flex;
    flex-direction: column;
    flex: 1;

    .weave-badge {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-lotus-pink);
      margin-bottom: 3px;
    }

    .name {
      font-family: var(--font-serif);
      font-size: 16.5px;
      font-weight: 600;
      color: var(--clr-text-primary);
      line-height: 1.25;
      margin-bottom: 4px;
    }

    .fabric-note {
      font-family: var(--font-sans);
      font-size: 11.5px;
      color: var(--clr-text-secondary);
      line-height: 1.4;
      margin-bottom: 8px;
    }

    .price {
      font-family: var(--font-sans);
      font-size: 14.5px;
      font-weight: 700;
      color: var(--clr-lotus-deep);
      margin-top: auto;
    }
  }

  .add-to-bag-btn {
    width: 100%;
    background: var(--clr-lotus-soft);
    color: var(--clr-lotus-deep);
    border: none;
    border-top: 1px solid rgba(224, 18, 125, 0.15);
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 12px 14px;
    min-height: 42px;
    cursor: pointer;
    transition: all var(--trans-fast);

    &:hover, &:active {
      background: var(--clr-lotus-pink);
      color: #FFFFFF;
    }
  }
`,Fx=S.section`
  background: linear-gradient(135deg, #FFF0F6 0%, #FEE5F0 50%, #FAF0E4 100%);
  padding: 60px 36px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);

  @media (max-width: 768px) {
    padding: 40px 16px;
  }
`,Px=S.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 40px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 26px;
    text-align: center;
  }
`,zx=S.section`
  background: #FFFFFF;
  padding: 50px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);

  @media (max-width: 768px) {
    padding: 36px 16px;
  }
`,_x=S.div`
  max-width: 1360px;
  margin: 0 auto 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Ci=S.div`
  border: 1px solid rgba(224, 18, 125, 0.15);
  border-radius: var(--radius-md);
  padding: 22px 18px;
  background: var(--clr-bg-main);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;

  .icon {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .service-title {
    font-family: var(--font-serif);
    font-size: 18.5px;
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 6px;
  }

  .service-desc {
    font-family: var(--font-sans);
    font-size: 12.5px;
    color: var(--clr-text-secondary);
    line-height: 1.5;
  }
`,Tx=S.div`
  background: linear-gradient(135deg, #E0127D 0%, #BA0C65 100%);
  color: #FFFFFF;
  padding: 32px 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-shadow: 0 10px 28px rgba(224, 18, 125, 0.2);
  max-width: 1360px;
  margin: 0 auto;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    padding: 26px 18px;
    gap: 18px;
  }

  .banner-text {
    h4 {
      font-family: var(--font-serif);
      font-size: clamp(22px, 3vw, 30px);
      font-weight: 600;
      margin-bottom: 4px;
    }
    p {
      font-family: var(--font-sans);
      font-size: 13.5px;
      opacity: 0.95;
    }
  }

  .banner-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;

    @media (max-width: 600px) {
      width: 100%;
      flex-direction: column;
      gap: 10px;
    }

    .btn-white {
      background: #FFFFFF;
      color: var(--clr-lotus-deep);
      border: none;
      padding: 12px 24px;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      min-height: 44px;

      @media (max-width: 600px) {
        width: 100%;
      }
    }

    .btn-outline-white {
      background: transparent;
      color: #FFFFFF;
      border: 1.5px solid #FFFFFF;
      padding: 12px 24px;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      min-height: 44px;

      @media (max-width: 600px) {
        width: 100%;
      }
    }
  }
`,Ix=S.footer`
  background: #FFFDF9;
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  padding: 50px 36px 30px;
  color: var(--clr-text-primary);

  @media (max-width: 768px) {
    padding: 36px 16px 76px; /* Bottom padding so mobile bar doesn't obscure content */
  }
`,Rx=S.div`
  max-width: 1360px;
  margin: 0 auto 36px;
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .headline-group {
    h3 {
      font-family: var(--font-serif);
      font-size: clamp(22px, 3vw, 32px);
      font-weight: 600;
      color: var(--clr-text-primary);
      margin-bottom: 4px;

      em {
        font-style: italic;
        color: var(--clr-lotus-pink);
      }
    }
    p {
      font-family: var(--font-sans);
      font-size: 13px;
      color: var(--clr-text-secondary);
    }
  }

  form.newsletter-form {
    display: flex;
    gap: 8px;
    width: 100%;
    max-width: 440px;

    @media (max-width: 500px) {
      flex-direction: column;
    }

    input {
      flex: 1;
      background: #FFFFFF;
      border: 1.5px solid rgba(224, 18, 125, 0.25);
      border-radius: var(--radius-full);
      color: var(--clr-text-primary);
      font-family: var(--font-sans);
      font-size: 13px;
      padding: 10px 16px;

      &::placeholder {
        color: var(--clr-text-muted);
      }
    }

    button {
      background: var(--gradient-lotus);
      color: #FFFFFF;
      border: none;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 10px 20px;
      cursor: pointer;
      min-height: 42px;
      white-space: nowrap;
    }
  }
`,Lx=S.div`
  max-width: 1360px;
  margin: 0 auto 36px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .col {
    h5 {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--clr-lotus-pink);
      margin-bottom: 10px;
    }

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;

      li a {
        font-family: var(--font-sans);
        font-size: 12.5px;
        color: var(--clr-text-secondary);
        transition: color var(--trans-fast);

        &:hover {
          color: var(--clr-lotus-pink);
        }
      }
    }
  }
`,$x=S.div`
  max-width: 1360px;
  margin: 0 auto;
  padding-top: 20px;
  border-top: 1px solid rgba(224, 18, 125, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .footer-emblem {
    width: 48px;
    height: 48px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    filter: drop-shadow(0 4px 14px rgba(224, 18, 125, 0.22));
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }

  .big-word {
    font-family: var(--font-serif);
    font-size: clamp(24px, 4vw, 36px);
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--clr-text-primary);
  }

  .copyright {
    margin-top: 8px;
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--clr-text-muted);
  }
`,Ox=S.div`
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100vw;
  max-width: 100vw;
  box-sizing: border-box;
  height: 56px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  box-shadow: 0 -3px 16px rgba(224, 18, 125, 0.08);
  z-index: 400;
  padding: 0 12px;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;

  @media (max-width: 640px) {
    display: flex;
  }

  .sticky-bag-btn {
    flex: 1;
    min-width: 0;
    background: var(--gradient-lotus);
    color: #FFFFFF;
    border: none;
    height: 40px;
    border-radius: var(--radius-full);
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-right: 8px;
    box-shadow: 0 4px 12px rgba(224, 18, 125, 0.25);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sticky-wa-btn {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #FFF0F6;
    border: 1.5px solid var(--clr-lotus-pink);
    color: var(--clr-lotus-pink);
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,bi="/lotus-logo.svg",Mx=[{id:101,name:"Maharani Pink Kashi Brocade",weave:"Banarasi Katan Silk",price:"₹ 48,500",rawPrice:48500,limitedCount:"8 Pieces",fabricNote:"Pure mulberry silk warp with hand-spun pink and gold electroplated zari.",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85"},{id:102,name:"Lotus Bloom Korvai Temple",weave:"Kanjeevaram Silk",price:"₹ 56,000",rawPrice:56e3,limitedCount:"6 Pieces",fabricNote:"Heavy 3-ply silk, interlocking body and genuine gold petni temple border.",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&q=85"},{id:103,name:"Royal Magenta Crepe Heritage",weave:"Mysore Pure Silk",price:"₹ 24,000",rawPrice:24e3,limitedCount:"12 Pieces",fabricNote:"Featherlight 100% natural silk with delicate Kasuti gold embroidery.",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85"},{id:104,name:"Auspicious Vivaha Red & Gold",weave:"Bridal Katan Brocade",price:"₹ 92,000",rawPrice:92e3,limitedCount:"3 Pieces",fabricNote:"Heirloom bridal brocade with Kadwa floral jaal & ceremonial pallu.",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85"}],Bx=()=>{const{addItemToCart:e,cartCount:t,setIsCartOpen:n}=k.useContext(it),[r,i]=k.useState({}),[o,l]=k.useState(""),[s,u]=k.useState(!1),c=mn(),h=x=>{i(v=>({...v,[x]:!v[x]}))},p=x=>{e({id:x.id,name:x.name,price:x.rawPrice,imageUrl:x.imageUrl})},g=x=>{x.preventDefault(),o.trim()&&(u(!0),l(""))};return a.jsxs(a.Fragment,{children:[a.jsxs(px,{children:[a.jsxs(hx,{children:[a.jsx("div",{className:"glow-lotus"}),a.jsx("div",{className:"glow-gold"})]}),a.jsxs(mx,{children:[a.jsxs(gx,{children:[a.jsxs("div",{className:"lotus-pill",children:[a.jsx("img",{src:bi,alt:"Lotus Insignia",className:"mini-lotus"}),a.jsx("span",{className:"pill-text",children:"Shri Mahalakshmi Silks • Season 2026"})]}),a.jsxs("h1",{className:"headline",children:["Tradition Woven ",a.jsx("br",{}),a.jsx("em",{children:"With Pure Elegance."})]}),a.jsx("p",{className:"promise",children:"Inspired by the sacred lotus of Goddess Mahalakshmi — every saree is handwoven by master generational artisans using pure mulberry silk and authentic zari for life’s most auspicious ceremonies."}),a.jsxs("div",{className:"cta-group",children:[a.jsx(sc,{onClick:()=>c("/shop"),children:"Explore Collections →"}),a.jsx(uc,{onClick:()=>c("/auth"),children:"Book Video Styling"})]}),a.jsxs(xx,{children:[a.jsxs("div",{className:"trust-item",children:[a.jsx("strong",{children:"🌸 100% Pure Silk"}),"Silk Mark certified authenticity"]}),a.jsxs("div",{className:"trust-item",children:[a.jsx("strong",{children:"🚚 Insured Delivery"}),"Free complimentary shipping in India"]}),a.jsxs("div",{className:"trust-item",children:[a.jsx("strong",{children:"✨ Private Concierge"}),"Live video styling consultations"]})]})]}),a.jsxs(vx,{children:[a.jsx("div",{className:"arch-frame-box",children:a.jsx("img",{src:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=85",alt:"Shri Mahalakshmi Silks Ceremonial Bridal Saree",className:"silk-drape"})}),a.jsxs("div",{className:"badge-floating",children:[a.jsx("img",{src:bi,alt:"Mahalakshmi Lotus Logo"}),a.jsxs("div",{className:"badge-info",children:[a.jsx("strong",{children:"Shri Mahalakshmi"}),a.jsx("span",{children:"The Sacred Lotus Seal"})]})]})]})]})]}),a.jsx(yx,{children:a.jsxs(wx,{children:[a.jsxs(kx,{children:[a.jsx("div",{className:"halo-ring"}),a.jsx("div",{className:"lotus-card",children:a.jsx("img",{src:bi,alt:"The Sacred Lotus Logo of Shri Mahalakshmi Silks"})})]}),a.jsxs(Sx,{children:[a.jsx("span",{className:"eyebrow",children:"The Sacred Lotus Emblem"}),a.jsx("h3",{children:"Rooted in Divinity, Blossoming in Handwoven Luxury"}),a.jsxs("p",{children:["In our emblem, the blossoming lotus rests within an auspicious ring of purity, symbolising ",a.jsx("strong",{children:"Goddess Mahalakshmi"})," — the divine patron of prosperity, grace, and timeless radiance. When you drape a saree from Shri Mahalakshmi Silks, you wear a sacred blessing crafted across months of dedicated loom work."]}),a.jsxs("div",{className:"story-points",children:[a.jsxs("div",{className:"point",children:[a.jsx("span",{className:"icon",children:"🪷"}),a.jsxs("div",{className:"text",children:[a.jsx("strong",{children:"Sacred Lotus Identity"}),a.jsx("span",{children:"Inspired by the pink lotus seat of Mahalakshmi, representing auspicious beginnings."})]})]}),a.jsxs("div",{className:"point",children:[a.jsx("span",{className:"icon",children:"👑"}),a.jsxs("div",{className:"text",children:[a.jsx("strong",{children:"Pure Zari & Mulberry Silk"}),a.jsx("span",{children:"Tested and verified for real silver, gold electroplating, and virgin natural silk fibers."})]})]})]})]})]})}),a.jsxs(jx,{children:[a.jsxs(cc,{children:[a.jsx("span",{className:"eyebrow",children:"Curated Heritage"}),a.jsxs("h2",{className:"title",children:["Discover Our ",a.jsx("em",{children:"Celebrated Weaves"})]}),a.jsx("p",{className:"sub",children:"From the ghats of Kashi to the sacred temple looms of Kanchipuram, explore regional textile treasures."})]}),a.jsxs(Cx,{children:[a.jsxs(ji,{onClick:()=>c("/shop/kanjivaram"),children:[a.jsx("img",{src:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85",alt:"Kanjeevaram Silks",className:"tile-bg-image"}),a.jsx("div",{className:"tile-gradient"}),a.jsxs("div",{className:"tile-content",children:[a.jsx("span",{className:"num-label",children:"I · Tamil Nadu"}),a.jsx("h3",{className:"weave-title",children:"Kanjeevaram"}),a.jsx("span",{className:"shop-cta-line",children:"Explore Weave →"})]})]}),a.jsxs(ji,{onClick:()=>c("/shop/banarasi"),children:[a.jsx("img",{src:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&q=85",alt:"Banarasi Brocades",className:"tile-bg-image"}),a.jsx("div",{className:"tile-gradient"}),a.jsxs("div",{className:"tile-content",children:[a.jsx("span",{className:"num-label",children:"II · Varanasi"}),a.jsx("h3",{className:"weave-title",children:"Banarasi"}),a.jsx("span",{className:"shop-cta-line",children:"Explore Weave →"})]})]}),a.jsxs(ji,{onClick:()=>c("/shop/mysore silk"),children:[a.jsx("img",{src:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85",alt:"Mysore Pure Silks",className:"tile-bg-image"}),a.jsx("div",{className:"tile-gradient"}),a.jsxs("div",{className:"tile-content",children:[a.jsx("span",{className:"num-label",children:"III · Karnataka"}),a.jsx("h3",{className:"weave-title",children:"Mysore Silk"}),a.jsx("span",{className:"shop-cta-line",children:"Explore Weave →"})]})]}),a.jsxs(ji,{onClick:()=>c("/shop/bridal"),children:[a.jsx("img",{src:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85",alt:"Bridal Saree Collection",className:"tile-bg-image"}),a.jsx("div",{className:"tile-gradient"}),a.jsxs("div",{className:"tile-content",children:[a.jsx("span",{className:"num-label",children:"IV · Ceremonial"}),a.jsx("h3",{className:"weave-title",children:"Bridal Edit"}),a.jsx("span",{className:"shop-cta-line",children:"Explore Weave →"})]})]})]})]}),a.jsxs(bx,{children:[a.jsxs(cc,{children:[a.jsx("span",{className:"eyebrow",children:"Fresh Loom Releases"}),a.jsxs("h2",{className:"title",children:["Featured ",a.jsx("em",{children:"Masterpieces"})]}),a.jsx("p",{className:"sub",children:"Individually woven drapes with distinct temple borders, floral jaal, and exquisite zari motifs."})]}),a.jsx(Ex,{children:Mx.map(x=>{const v=!!r[x.id];return a.jsxs(Nx,{isWishlisted:v,children:[a.jsxs("div",{className:"image-wrapper",children:[a.jsx("span",{className:"limited-tag",children:x.limitedCount}),a.jsx("button",{className:"wishlist-btn",onClick:()=>h(x.id),"aria-label":"Toggle Wishlist",children:a.jsx("svg",{viewBox:"0 0 24 24",children:a.jsx("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})})}),a.jsx("img",{src:x.imageUrl,alt:x.name,loading:"lazy"})]}),a.jsxs("div",{className:"card-info",children:[a.jsx("span",{className:"weave-badge",children:x.weave}),a.jsx("h4",{className:"name",children:x.name}),a.jsx("p",{className:"fabric-note",children:x.fabricNote}),a.jsx("span",{className:"price",children:x.price})]}),a.jsxs("button",{className:"add-to-bag-btn",onClick:()=>p(x),children:["Add To Bag • ",x.price]})]},x.id)})})]}),a.jsx(Fx,{children:a.jsxs(Px,{children:[a.jsx("div",{style:{position:"relative",width:"100%",maxWidth:"460px",height:"520px",margin:"0 auto",borderRadius:"200px 200px 20px 20px",overflow:"hidden",boxShadow:"0 20px 50px rgba(224, 18, 125, 0.15)",border:"4px solid #FFFFFF"},children:a.jsx("img",{src:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&q=85",alt:"Bridal Saree in Ceremonial Splendor",style:{width:"100%",height:"100%",objectFit:"cover"}})}),a.jsxs("div",{children:[a.jsx("span",{style:{fontFamily:"var(--font-sans)",fontSize:"11.5px",fontWeight:"700",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--clr-lotus-pink)",display:"block",marginBottom:"14px"},children:"Ceremonial • Wedding Couture"}),a.jsxs("h2",{style:{fontFamily:"var(--font-serif)",fontSize:"clamp(38px, 5vw, 64px)",fontWeight:"600",lineHeight:"1.1",color:"var(--clr-text-primary)",marginBottom:"20px"},children:["The Bridal Edit • ",a.jsx("br",{}),a.jsx("em",{className:"lotus-gradient-text",style:{fontStyle:"italic"},children:"Woven For Eternity."})]}),a.jsx("p",{style:{fontFamily:"var(--font-sans)",fontSize:"15.5px",color:"var(--clr-text-secondary)",lineHeight:"1.75",maxWidth:"520px",marginBottom:"36px"},children:"For the bride and her wedding celebrations: explore handcrafted pure katan silks, heavy zari pallus, and rich bridal pinks, auspicious crimsons, and temple golds designed to become your family’s most treasured heirloom."}),a.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[a.jsx(sc,{onClick:()=>c("/shop/bridal"),children:"Shop Bridal Sarees"}),a.jsx(uc,{onClick:()=>c("/auth"),children:"Private Bridal Salon"})]})]})]})}),a.jsxs(zx,{children:[a.jsxs(_x,{children:[a.jsxs(Ci,{children:[a.jsx("span",{className:"icon",children:"🪡"}),a.jsx("h4",{className:"service-title",children:"Bespoke Blouse Tailoring"}),a.jsx("p",{className:"service-desc",children:"Customized necklines, maggam work, and zari piping stitched to your personal measurements."})]}),a.jsxs(Ci,{children:[a.jsx("span",{className:"icon",children:"📹"}),a.jsx("h4",{className:"service-title",children:"Virtual Video Shopping"}),a.jsx("p",{className:"service-desc",children:"Connect via one-on-one live video call with our curators in Chennai & Varanasi to see true drape colours."})]}),a.jsxs(Ci,{children:[a.jsx("span",{className:"icon",children:"🛡️"}),a.jsx("h4",{className:"service-title",children:"100% Silk Mark Certified"}),a.jsx("p",{className:"service-desc",children:"Every saree arrives with genuine government-approved Silk Mark tags guaranteeing natural silk purity."})]}),a.jsxs(Ci,{children:[a.jsx("span",{className:"icon",children:"🎁"}),a.jsx("h4",{className:"service-title",children:"Heirloom Gift Packaging"}),a.jsx("p",{className:"service-desc",children:"Delivered in ceremonial satin-lined boxes with breathable cotton storage pouches for lifetime preservation."})]})]}),a.jsxs(Tx,{children:[a.jsxs("div",{className:"banner-text",children:[a.jsx("h4",{children:"Need Help Choosing The Perfect Saree?"}),a.jsx("p",{children:"Our expert silk advisors are available on WhatsApp to assist with colours, fabric, and occasions."})]}),a.jsxs("div",{className:"banner-actions",children:[a.jsx("button",{className:"btn-white",onClick:()=>c("/auth"),children:"Book A Free Video Call"}),a.jsx("button",{className:"btn-outline-white",onClick:()=>window.open("https://wa.me/","_blank"),children:"WhatsApp Concierge"})]})]})]}),a.jsxs(Ix,{children:[a.jsxs(Rx,{children:[a.jsxs("div",{className:"headline-group",children:[a.jsxs("h3",{children:["Join the ",a.jsx("em",{children:"Mahalakshmi Circle."})]}),a.jsx("p",{children:"Receive exclusive invitations to new loom drops, festival edits, and private bridal showings."})]}),a.jsxs("form",{className:"newsletter-form",onSubmit:g,children:[a.jsx("input",{type:"email",required:!0,value:o,onChange:x=>l(x.target.value),placeholder:"Enter your email address","aria-label":"Email address for private access"}),a.jsx("button",{type:"submit",children:s?"Subscribed":"Join Circle"})]})]}),a.jsxs(Lx,{children:[a.jsxs("div",{className:"col",children:[a.jsx("h5",{children:"Collections"}),a.jsxs("ul",{children:[a.jsx("li",{children:a.jsx("a",{href:"/shop/kanjivaram",children:"Kanjeevaram Silk Sarees"})}),a.jsx("li",{children:a.jsx("a",{href:"/shop/banarasi",children:"Banarasi Brocades"})}),a.jsx("li",{children:a.jsx("a",{href:"/shop/mysore silk",children:"Mysore Pure Silk"})}),a.jsx("li",{children:a.jsx("a",{href:"/shop/bridal",children:"Bridal Vivaha Collection"})}),a.jsx("li",{children:a.jsx("a",{href:"/shop/patola",children:"Patan Patola Silks"})})]})]}),a.jsxs("div",{className:"col",children:[a.jsx("h5",{children:"Our Maison"}),a.jsxs("ul",{children:[a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"The Sacred Lotus Story"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Generational Master Weavers"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Silk Mark Verification"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Sustainable Weaving Practices"})})]})]}),a.jsxs("div",{className:"col",children:[a.jsx("h5",{children:"Concierge"}),a.jsxs("ul",{children:[a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Book Live Video Shopping"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Bespoke Tailoring Request"})}),a.jsx("li",{children:a.jsx("a",{href:"/checkout",children:"Insured Shipping & Delivery"})}),a.jsx("li",{children:a.jsx("a",{href:"/checkout",children:"Returns & Exchanges"})})]})]}),a.jsxs("div",{className:"col",children:[a.jsx("h5",{children:"Care & Guidance"}),a.jsxs("ul",{children:[a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Pure Silk Saree Care Guide"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Zari Preservation Tips"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Terms & Conditions"})}),a.jsx("li",{children:a.jsx("a",{href:"/auth",children:"Privacy Policy"})})]})]})]}),a.jsxs($x,{children:[a.jsx("div",{className:"footer-emblem",children:a.jsx("img",{src:bi,alt:"Lotus Logo"})}),a.jsx("div",{className:"big-word",children:"Shri Mahalakshmi Silks"}),a.jsx("div",{className:"copyright",children:"© 2026 Shri Mahalakshmi Silks. Tradition Woven with Elegance. All rights reserved."})]})]}),a.jsxs(Ox,{children:[a.jsxs("button",{className:"sticky-bag-btn",onClick:()=>n(!0),children:["Shopping Bag (",t,")"]}),a.jsx("button",{className:"sticky-wa-btn",onClick:()=>window.open("https://wa.me/","_blank"),"aria-label":"WhatsApp Concierge",children:a.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.07 16.31C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z"})})})]})]})},Ux=()=>a.jsxs("div",{children:[a.jsx(Bx,{}),a.jsx(Af,{})]}),Dx=S.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: var(--radius-md);
  background: #FFFDF9;
  border: 1px solid rgba(224, 18, 125, 0.12);
  position: relative;
  transition: all var(--trans-fast);

  &:hover {
    border-color: var(--clr-lotus-pink);
    box-shadow: 0 4px 14px rgba(224, 18, 125, 0.08);
  }

  img {
    width: 68px;
    height: 82px;
    object-fit: cover;
    border-radius: 8px;
    flex-shrink: 0;
    border: 1px solid rgba(224, 18, 125, 0.1);
  }
`,Ax=S.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;

  .name {
    font-family: var(--font-serif);
    font-size: 16px;
    font-weight: 600;
    color: var(--clr-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .price {
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 700;
    color: var(--clr-lotus-deep);
  }

  .qty-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;

    .stepper-btn {
      width: 22px;
      height: 22px;
      border-radius: 4px;
      border: 1px solid rgba(224, 18, 125, 0.25);
      background: #FFFFFF;
      color: var(--clr-lotus-pink);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 12px;
      line-height: 1;
      transition: all var(--trans-fast);

      &:hover {
        background: var(--clr-lotus-pink);
        color: #FFFFFF;
      }
    }

    .qty-num {
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 600;
      color: var(--clr-text-secondary);
      min-width: 16px;
      text-align: center;
    }
  }
`,Wx=({cartItem:e})=>{const{name:t,imageUrl:n,price:r,quantity:i}=e,{addItemToCart:o,removeItemToCart:l}=k.useContext(it);return a.jsxs(Dx,{children:[a.jsx("img",{src:n,alt:t}),a.jsxs(Ax,{children:[a.jsx("span",{className:"name",children:t}),a.jsxs("span",{className:"price",children:["₹",(r*i).toLocaleString("en-IN")]}),a.jsxs("div",{className:"qty-row",children:[a.jsx("button",{className:"stepper-btn",onClick:()=>l(e),"aria-label":"Decrease quantity",children:"-"}),a.jsx("span",{className:"qty-num",children:i}),a.jsx("button",{className:"stepper-btn",onClick:()=>o(e),"aria-label":"Increase quantity",children:"+"})]})]})]})},Vx=S.div`
  position: fixed;
  inset: 0;
  background: rgba(43, 24, 34, 0.45);
  backdrop-filter: blur(4px);
  z-index: 999;
  animation: fadeIn 0.25s ease;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`,Hx=S.aside`
  position: fixed;
  top: 0;
  right: 0;
  width: 420px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #FFFFFF;
  box-shadow: -10px 0 50px rgba(224, 18, 125, 0.15);
  border-left: 1px solid rgba(224, 18, 125, 0.15);
  z-index: 1000;
  animation: slideInRight 0.32s cubic-bezier(0.16, 1, 0.3, 1);

  @keyframes slideInRight {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @media (max-width: 480px) {
    width: 100vw;
  }
`,Qx=S.div`
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
  background: linear-gradient(180deg, #FFFFFF 0%, #FFF9FB 100%);

  .title-wrap {
    display: flex;
    align-items: center;
    gap: 10px;

    h3 {
      font-family: var(--font-serif);
      font-size: 26px;
      font-weight: 700;
      color: var(--clr-text-primary);
      margin: 0;
    }

    span.badge {
      background: var(--clr-lotus-soft);
      color: var(--clr-lotus-pink);
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: var(--radius-full);
      border: 1px solid rgba(224, 18, 125, 0.2);
    }
  }

  .close-btn {
    background: #FFF0F6;
    border: 1px solid rgba(224, 18, 125, 0.2);
    color: var(--clr-lotus-pink);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    transition: all var(--trans-fast);

    &:hover {
      background: var(--clr-lotus-pink);
      color: #FFFFFF;
      transform: rotate(90deg);
    }
  }
`,Gx=S.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
  padding: 20px 24px;

  &::-webkit-scrollbar {
    width: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: #F8459E;
    border-radius: 4px;
  }
`,Kx=S.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: auto 0;
  text-align: center;
  padding: 40px 20px;

  .lotus-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }

  h4 {
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 6px;
  }

  p {
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    max-width: 260px;
    line-height: 1.5;
  }
`,Yx=S.div`
  padding: 24px 28px;
  border-top: 1px solid rgba(224, 18, 125, 0.12);
  background: linear-gradient(180deg, #FFF9FB 0%, #FFFFFF 100%);
  display: flex;
  flex-direction: column;
  gap: 14px;

  .total-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;

    span.label {
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-text-secondary);
    }

    span.amount {
      font-family: var(--font-sans);
      font-size: 24px;
      font-weight: 800;
      color: var(--clr-lotus-deep);
    }
  }

  .shipping-hint {
    font-size: 12px;
    color: #059669;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }

  .checkout-btn {
    width: 100%;
    background: var(--gradient-lotus);
    color: #FFFFFF;
    border: none;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 16px;
    border-radius: var(--radius-full);
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(224, 18, 125, 0.3);
    transition: all var(--trans-fast);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 26px rgba(224, 18, 125, 0.45);
      filter: brightness(1.08);
    }
  }
`,qx=()=>{const{cartItems:e,cartTotal:t,cartCount:n,setIsCartOpen:r}=k.useContext(it),i=mn(),o=()=>{r(!1),i("/checkout")};return a.jsxs(a.Fragment,{children:[a.jsx(Vx,{onClick:()=>r(!1),"aria-hidden":"true"}),a.jsxs(Hx,{role:"dialog","aria-modal":"true","aria-label":"Shopping Bag",children:[a.jsxs(Qx,{children:[a.jsxs("div",{className:"title-wrap",children:[a.jsx("h3",{children:"Shopping Bag"}),a.jsxs("span",{className:"badge",children:[n," items"]})]}),a.jsx("button",{className:"close-btn",onClick:()=>r(!1),"aria-label":"Close Shopping Bag",children:"×"})]}),a.jsx(Gx,{children:e.length?e.map(l=>a.jsx(Wx,{cartItem:l},l.id)):a.jsxs(Kx,{children:[a.jsx("span",{className:"lotus-icon",role:"img","aria-label":"Lotus",children:"🪷"}),a.jsx("h4",{children:"Your Bag is Empty"}),a.jsx("p",{children:"Discover our royal collection of Kanjeevaram and Banarasi handwoven heirlooms."})]})}),e.length>0&&a.jsxs(Yx,{children:[a.jsx("div",{className:"shipping-hint",children:a.jsx("span",{children:"✓ Complimentary Insured Delivery Included"})}),a.jsxs("div",{className:"total-row",children:[a.jsx("span",{className:"label",children:"Estimated Total:"}),a.jsxs("span",{className:"amount",children:["₹",t.toLocaleString("en-IN")]})]}),a.jsx("button",{className:"checkout-btn",onClick:o,children:"Proceed to Checkout →"})]})]})]})},Xx=S.header`
  position: sticky;
  top: 0;
  z-index: 500;
  width: 100%;
  max-width: 100vw;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
  box-shadow: 0 2px 14px rgba(224, 18, 125, 0.05);
  box-sizing: border-box;
  overflow-x: clip;
`,Jx=S.div`
  width: 100%;
  background: linear-gradient(90deg, #BA0C65 0%, #E0127D 50%, #F8459E 100%);
  color: #FFFFFF;
  padding: 6px 12px;
  display: ${({isVisible:e})=>e?"flex":"none"};
  align-items: center;
  justify-content: center;
  position: relative;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-sizing: border-box;

  .text {
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: calc(100% - 28px);
  }

  .close-btn {
    position: absolute;
    right: 8px;
    background: none;
    border: none;
    color: #FFFFFF;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.9;
  }

  @media (max-width: 600px) {
    font-size: 9.5px;
    padding: 5px 24px 5px 8px;
  }
`,Zx=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36px;
  height: 76px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  gap: 12px;
  overflow: hidden;

  @media (max-width: 1024px) {
    padding: 0 16px;
    height: 66px;
  }

  @media (max-width: 600px) {
    padding: 0 8px;
    height: 58px;
    gap: 4px;
  }
`,e1=S.nav`
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1 1 0;

  @media (max-width: 900px) {
    display: none;
  }
`,Re=S(bs)`
  position: relative;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--clr-text-primary);
  padding: 6px 0;
  transition: color var(--trans-fast);
  white-space: nowrap;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0%;
    height: 2px;
    background: var(--clr-lotus-pink);
    border-radius: 2px;
    transition: width var(--trans-fast);
  }

  &:hover {
    color: var(--clr-lotus-pink);
    &::after {
      width: 100%;
    }
  }
`,t1=S(bs)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;

  .logo-box {
    width: 44px;
    height: 44px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
    filter: drop-shadow(0 2px 8px rgba(224, 18, 125, 0.22));

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }

  .brand-text-col {
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.1;
    min-width: 0;
    flex: 1 1 auto;
    overflow: hidden;
  }

  .brand-wordmark {
    font-family: var(--font-serif);
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--clr-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .brand-subtitle {
    font-family: var(--font-sans);
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (max-width: 600px) {
    gap: 8px;
    .logo-box {
      width: 36px;
      height: 36px;
    }
    .brand-wordmark {
      font-size: 14px;
      letter-spacing: 0.2px;
    }
    .brand-subtitle {
      font-size: 7.5px;
      letter-spacing: 0.6px;
    }
  }

  @media (max-width: 360px) {
    .logo-box {
      width: 32px;
      height: 32px;
    }
    .brand-wordmark {
      font-size: 12.5px;
    }
    .brand-subtitle {
      display: none;
    }
  }
`,n1=S.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: 1 1 0;

  @media (max-width: 900px) {
    flex: 0 0 auto;
    gap: 0px;
    margin-left: auto;
  }
`,Sl=S.button`
  background: none;
  border: none;
  color: var(--clr-text-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 6px 8px;
  min-height: 40px;
  min-width: 36px;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: all var(--trans-fast);
  position: relative;
  flex-shrink: 0;

  svg {
    width: 19px;
    height: 19px;
    stroke: currentColor;
    fill: none;
    flex-shrink: 0;
  }

  &:hover {
    color: var(--clr-lotus-pink);
    background: var(--clr-lotus-soft);
  }

  span.label-text {
    @media (max-width: 900px) {
      display: none; /* Hide labels on mobile/tablet to never overflow */
    }
  }

  span.count-badge {
    background: var(--clr-lotus-pink);
    color: #FFFFFF;
    font-size: 9.5px;
    font-weight: 700;
    min-width: 17px;
    height: 17px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 3px;
    margin-left: 2px;

    @media (max-width: 900px) {
      position: absolute;
      top: 2px;
      right: 0px;
      margin-left: 0;
      border: 1.5px solid #FFFFFF;
    }
  }

  @media (max-width: 600px) {
    padding: 4px;
    min-height: 36px;
    min-width: 30px;

    svg {
      width: 17px;
      height: 17px;
    }
  }
`,r1=S.button`
  display: none;
  background: none;
  border: none;
  color: var(--clr-lotus-pink);
  cursor: pointer;
  padding: 6px;
  min-height: 38px;
  min-width: 38px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: flex;
  }
`,i1=S.div`
  display: ${({isOpen:e})=>e?"flex":"none"};
  flex-direction: column;
  background: #FFFFFF;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);
  padding: 14px 18px;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(224, 18, 125, 0.08);

  ${Re} {
    font-size: 13.5px;
    padding: 8px 0;
    border-bottom: 1px solid rgba(224, 18, 125, 0.08);

    &:last-child {
      border-bottom: none;
    }
  }

  @media (min-width: 901px) {
    display: none;
  }
`,o1="/lotus-logo.svg",l1=()=>{const{cartCount:e,isCartOpen:t,setIsCartOpen:n}=k.useContext(it),[r,i]=k.useState(!0),[o,l]=k.useState(!1),s=ri(),u=mn();k.useEffect(()=>{n(!1),l(!1)},[s.pathname,n]);const c=()=>{n(!t)};return a.jsxs(a.Fragment,{children:[a.jsx("a",{href:"#main-content",className:"skip-to-content",children:"Skip to main content"}),a.jsxs(Xx,{children:[a.jsxs(Jx,{isVisible:r,children:[a.jsx("span",{className:"text",children:"🌸 Free Insured Shipping Across India · Free Video Styling"}),a.jsx("button",{className:"close-btn",onClick:()=>i(!1),"aria-label":"Dismiss announcement",children:"×"})]}),a.jsxs(Zx,{children:[a.jsx(r1,{onClick:()=>l(!o),"aria-label":o?"Close menu":"Open menu",children:a.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:o?a.jsx("path",{d:"M6 18L18 6M6 6l12 12"}):a.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}),a.jsxs(e1,{children:[a.jsx(Re,{to:"/shop",children:"Sarees"}),a.jsx(Re,{to:"/shop/kanjivaram",children:"Kanjeevaram"}),a.jsx(Re,{to:"/shop/banarasi",children:"Banarasi"}),a.jsx(Re,{to:"/shop/bridal",children:"Bridal"}),a.jsx(Re,{to:"/auth",children:"Atelier"})]}),a.jsxs(t1,{to:"/",children:[a.jsx("div",{className:"logo-box",children:a.jsx("img",{src:o1,alt:"Shri Mahalakshmi Silks Lotus Logo"})}),a.jsxs("div",{className:"brand-text-col",children:[a.jsx("span",{className:"brand-wordmark",children:"Shri Mahalakshmi"}),a.jsx("span",{className:"brand-subtitle",children:"Silks • Since Tradition"})]})]}),a.jsxs(n1,{children:[a.jsxs(Sl,{onClick:()=>u("/shop"),"aria-label":"Search collection",children:[a.jsxs("svg",{viewBox:"0 0 24 24",children:[a.jsx("circle",{cx:"11",cy:"11",r:"8",strokeWidth:"1.8"}),a.jsx("path",{d:"M21 21l-4.35-4.35",strokeWidth:"1.8",strokeLinecap:"round"})]}),a.jsx("span",{className:"label-text",children:"Search"})]}),a.jsxs(Sl,{onClick:()=>u("/auth"),"aria-label":"User Account",children:[a.jsxs("svg",{viewBox:"0 0 24 24",children:[a.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2",strokeWidth:"1.8"}),a.jsx("circle",{cx:"12",cy:"7",r:"4",strokeWidth:"1.8"})]}),a.jsx("span",{className:"label-text",children:"Account"})]}),a.jsxs(Sl,{onClick:c,"aria-label":`Bag containing ${e} sarees`,children:[a.jsxs("svg",{viewBox:"0 0 24 24",children:[a.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z",strokeWidth:"1.8"}),a.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6",strokeWidth:"1.8"}),a.jsx("path",{d:"M16 10a4 4 0 0 1-8 0",strokeWidth:"1.8"})]}),a.jsx("span",{className:"label-text",children:"Bag"}),e>0&&a.jsx("span",{className:"count-badge",children:e})]})]})]}),a.jsxs(i1,{isOpen:o,children:[a.jsx(Re,{to:"/shop",children:"All Sarees"}),a.jsx(Re,{to:"/shop/kanjivaram",children:"Kanjeevaram Silks"}),a.jsx(Re,{to:"/shop/banarasi",children:"Banarasi Collection"}),a.jsx(Re,{to:"/shop/bridal",children:"Bridal Sarees"}),a.jsx(Re,{to:"/shop/mysore silk",children:"Mysore Silks"}),a.jsx(Re,{to:"/auth",children:"Atelier & Story"})]})]}),t&&a.jsx(qx,{}),a.jsx("main",{id:"main-content",children:a.jsx(Af,{})})]})},a1=S.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
  width: 100%;
`,s1=S.label`
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--clr-text-mid);
`,u1=S.input`
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-sans);
  font-size: 15px;
  color: var(--clr-text);
  background: var(--clr-ivory);
  border: 1.5px solid var(--clr-border);
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
  box-sizing: border-box;

  &::placeholder {
    color: var(--clr-text-light);
    font-size: 13px;
  }

  &:hover {
    border-color: var(--clr-gold);
    background: #fff;
  }

  &:focus {
    outline: none;
    border-color: var(--clr-maroon);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(107, 27, 27, 0.08);
  }

  &[type='password'] {
    letter-spacing: 0.15em;
  }
`,Zt=({label:e,...t})=>a.jsxs(a1,{children:[e&&a.jsx(s1,{children:e}),a.jsx(u1,{...t})]}),er=S.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 140px;
  height: 48px;
  padding: 0 28px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  border-radius: var(--radius-full);
  border: none;
  cursor: pointer;
  background: var(--clr-maroon);
  color: var(--clr-gold-pale);
  box-shadow: 0 4px 16px rgba(107, 27, 27, 0.25);
  transition: var(--transition);

  &:hover {
    background: var(--clr-maroon-dark);
    color: var(--clr-gold-light);
    box-shadow: 0 8px 28px rgba(107, 27, 27, 0.4);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`,c1=S(er)`
  background: #fff;
  color: var(--clr-maroon);
  border: 1.5px solid var(--clr-border);
  box-shadow: var(--shadow-xs);

  &:hover {
    background: var(--clr-ivory-dark);
    color: var(--clr-maroon-dark);
    border-color: var(--clr-gold);
    box-shadow: var(--shadow-sm);
  }
`,d1=S(er)`
  background: var(--clr-ivory);
  color: var(--clr-maroon);
  border: 1.5px solid var(--clr-gold);

  &:hover {
    background: var(--clr-gold);
    color: var(--clr-maroon-dark);
    border-color: var(--clr-gold);
    box-shadow: var(--shadow-gold);
  }
`,en={base:"base",google:"google-sign-in",inverted:"inverted"},f1=(e=en.base)=>({[en.base]:er,[en.google]:c1,[en.inverted]:d1})[e],qr=({children:e,buttonType:t,...n})=>{const r=f1(t);return a.jsx(r,{...n,children:e})},ba="crwn_demo_current_user",Ea="crwn_demo_users",Na=new Set,p1=e=>{Na.forEach(t=>{try{t(e)}catch(n){console.error(n)}})},h1=()=>{try{const e=localStorage.getItem(ba);return e?JSON.parse(e):null}catch{return null}},ii=e=>(e?localStorage.setItem(ba,JSON.stringify(e)):localStorage.removeItem(ba),p1(e),e),m1=async()=>ii({id:"demo-google-user",displayName:"Demo Google User",email:"client.demo@gmail.com"}),g1=async(e,t)=>{if(!e||!t)throw new Error("Email and password required");const i=JSON.parse(localStorage.getItem(Ea)||"[]").find(o=>o.email.toLowerCase()===e.toLowerCase())||{id:"demo-user-"+Date.now(),displayName:e.split("@")[0],email:e};return ii(i)},x1=async(e,t)=>{if(!e||!t)throw new Error("Email and password required");const n=JSON.parse(localStorage.getItem(Ea)||"[]");if(n.find(o=>o.email.toLowerCase()===e.toLowerCase())){const o=new Error("Cannot create user, email already in use");throw o.code="auth/email-already-in-use",o}const i={id:"demo-user-"+Date.now(),displayName:e.split("@")[0],email:e};return n.push(i),localStorage.setItem(Ea,JSON.stringify(n)),ii(i),{user:i}},v1=async(e,t={})=>{if(!e)return null;const n={...e,...t};return ii(n)},y1=async()=>ii(null),w1=e=>(Na.add(e),e(h1()),()=>{Na.delete(e)}),k1=S.div`
  flex: 1;
  min-width: 300px;
  max-width: 420px;
  background: var(--clr-ivory);
  border-radius: 18px;
  padding: 36px 32px;
  border: 1px solid var(--clr-border);
  box-shadow: var(--shadow-sm);

  h2 {
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 700;
    color: var(--clr-maroon);
    margin-bottom: 6px;
    letter-spacing: -0.2px;
  }

  .sub {
    font-family: var(--font-sans);
    font-size: 13px;
    color: var(--clr-text-light);
    margin-bottom: 28px;
  }

  ${er} {
    width: 100%;
    margin-top: 10px;
  }

  @media (max-width: 860px) {
    width: 100%;
    max-width: 420px;
  }
`,dc={displayName:"",email:"",password:"",confirmPassword:""},S1=()=>{const[e,t]=k.useState(dc),{displayName:n,email:r,password:i,confirmPassword:o}=e,l=()=>{t(dc)},s=async c=>{if(c.preventDefault(),i!==o){alert("Passwords do not match");return}try{const{user:h}=await x1(r,i);await v1(h,{displayName:n}),l()}catch(h){h.code==="auth/email-already-in-use"?alert("Cannot create user, email already in use"):console.log("user creation encountered an error",h)}},u=c=>{const{name:h,value:p}=c.target;t({...e,[h]:p})};return a.jsxs(k1,{children:[a.jsx("h2",{children:"New Customer?"}),a.jsx("p",{className:"sub",children:"Create your account & explore our collection"}),a.jsxs("form",{onSubmit:s,children:[a.jsx(Zt,{label:"Display Name",type:"text",required:!0,onChange:u,name:"displayName",value:n}),a.jsx(Zt,{label:"Email",type:"email",required:!0,onChange:u,name:"email",value:r}),a.jsx(Zt,{label:"Password",type:"password",required:!0,onChange:u,name:"password",value:i}),a.jsx(Zt,{label:"Confirm Password",type:"password",required:!0,onChange:u,name:"confirmPassword",value:o}),a.jsx(qr,{type:"submit",children:"Sign Up"})]})]})},j1=`
  flex: 1;
  min-width: 300px;
  max-width: 420px;
  background: #fff;
  border-radius: 18px;
  padding: 36px 32px;
  border: 1px solid var(--clr-border);
  box-shadow: var(--shadow-sm);

  h2 {
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 700;
    color: var(--clr-maroon);
    margin-bottom: 6px;
    letter-spacing: -0.2px;
  }

  .sub {
    font-family: var(--font-sans);
    font-size: 13px;
    color: var(--clr-text-light);
    margin-bottom: 28px;
  }

  @media (max-width: 860px) {
    width: 100%;
    max-width: 420px;
  }
`,C1=S.div`
  ${j1}
`,b1=S.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;

  button {
    width: 100%;
    min-width: unset;
  }
`,fc={email:"",password:""},E1=()=>{const[e,t]=k.useState(fc),{email:n,password:r}=e,i=()=>{t(fc)},o=async()=>{await m1()},l=async u=>{u.preventDefault();try{await g1(n,r),i()}catch(c){console.log("user sign in failed",c),alert("Sign in failed. Please check your credentials.")}},s=u=>{const{name:c,value:h}=u.target;t({...e,[c]:h})};return a.jsxs(C1,{children:[a.jsx("h2",{children:"Welcome Back"}),a.jsx("p",{className:"sub",children:"Sign in to your Shri Mahalakshmi Silks account"}),a.jsxs("form",{onSubmit:l,children:[a.jsx(Zt,{label:"Email",type:"email",required:!0,onChange:s,name:"email",value:n}),a.jsx(Zt,{label:"Password",type:"password",required:!0,onChange:s,name:"password",value:r}),a.jsxs(b1,{children:[a.jsx(qr,{type:"submit",children:"Sign In"}),a.jsx(qr,{buttonType:en.google,type:"button",onClick:o,children:"Sign In With Google"})]})]})]})},N1=S.div`
  min-height: calc(100vh - 120px);
  background: var(--clr-cream);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 60px 24px 80px;
`,F1=S.div`
  text-align: center;
  margin-bottom: 48px;

  h2 {
    font-family: var(--font-serif);
    font-size: 36px;
    font-weight: 700;
    color: var(--clr-maroon);
    margin-bottom: 8px;
  }

  p {
    font-family: var(--font-sans);
    font-size: 14px;
    color: var(--clr-text-light);
  }
`,P1=S.div`
  display: flex;
  gap: 40px;
  width: 100%;
  max-width: 920px;
  align-items: flex-start;

  @media (max-width: 860px) {
    flex-direction: column;
    align-items: center;
  }
`,z1="/lotus-logo.svg",_1=()=>a.jsxs(N1,{children:[a.jsxs(F1,{children:[a.jsx("div",{style:{width:"64px",height:"64px",borderRadius:"50%",background:"#ffffff",padding:"3px",margin:"0 auto 16px",boxShadow:"0 6px 20px rgba(224, 18, 125, 0.25), 0 0 0 2px #C5922A",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:a.jsx("img",{src:z1,alt:"Lotus Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}})}),a.jsx("div",{className:"gold-divider",style:{marginBottom:"14px"},children:a.jsx("span",{children:"✦"})}),a.jsx("h2",{children:"Welcome to Shri Mahalakshmi Silks"}),a.jsx("p",{children:"Sign in or create your account to unlock exclusive heritage saree collections"})]}),a.jsxs(P1,{children:[a.jsx(E1,{}),a.jsx(S1,{})]})]}),T1=[{title:"Kanjivaram",items:[{id:1,name:"Royal Crimson Kanjivaram",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:24500},{id:2,name:"Deep Maroon Zari Silk",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:32e3},{id:3,name:"Peacock Blue Pure Silk",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:28500},{id:4,name:"Emerald Green Temple Border",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:19800}]},{title:"Banarasi",items:[{id:5,name:"Pure Silk Brocade Bridal",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:35e3},{id:6,name:"Gold Zari Weave Classic",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:22e3},{id:7,name:"Tussar Silk Meenakari",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:18500},{id:8,name:"Organza Jangla Weave",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:27e3}]},{title:"Mysore Silk",items:[{id:9,name:"Mysore Crepe Pure Silk",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:15e3},{id:10,name:"Royal Blue Kasuti Embroidery",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:17500},{id:11,name:"Pastel Pink Mysore Silk",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:13800},{id:12,name:"Sandal Gold Border Classic",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:16200}]},{title:"Bridal",items:[{id:13,name:"Bridal Red Kanjivaram with Zari",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:65e3},{id:14,name:"Wedding Gold Banarasi Brocade",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:55e3},{id:15,name:"Bridal Pink Tissue Silk",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:48e3},{id:16,name:"Royal Deep Violet Bridal",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:72e3}]},{title:"Patola",items:[{id:17,name:"Double Ikat Patola Classic",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:85e3},{id:18,name:"Patan Patola Heritage Weave",imageUrl:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80",price:95e3},{id:19,name:"Single Ikat Rajkot Patola",imageUrl:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",price:42e3},{id:20,name:"Geometric Patola Silk",imageUrl:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",price:56e3}]}],zs=k.createContext({categoriesMap:{}}),I1=({children:e})=>{const[t,n]=k.useState({});k.useEffect(()=>{const i=T1.reduce((o,l)=>{const{title:s,items:u}=l;return o[s.toLowerCase()]=u,o},{});n(i)},[]);const r={categoriesMap:t};return a.jsx(zs.Provider,{value:r,children:e})},R1=S.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--clr-border-light);
  box-shadow: var(--shadow-xs);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    border: 1.5px solid transparent;
    transition: border-color 0.3s;
    z-index: 1;
    pointer-events: none;
  }

  .image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: var(--clr-ivory-dark);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hover-overlay {
      position: absolute;
      inset: 0;
      background: rgba(107, 27, 27, 0.08);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
  }

  button {
    position: absolute;
    bottom: 100px;
    left: 50%;
    transform: translate(-50%, 12px);
    width: 80%;
    opacity: 0;
    pointer-events: none;
    z-index: 5;
    transition: all 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);

    &::before { border-color: var(--clr-gold); }

    .image-wrapper img { transform: scale(1.06); }
    .image-wrapper .hover-overlay { opacity: 1; }

    button {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0);
    }
  }
`,L1=S.div`
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px solid var(--clr-border-light);
`,$1=S.span`
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: var(--clr-text);
  letter-spacing: 0.2px;
  line-height: 1.3;
`,O1=S.span`
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 700;
  color: var(--clr-maroon);

  &::before {
    content: '₹';
    font-size: 12px;
    margin-right: 1px;
    color: var(--clr-text-light);
  }
`,xp=({product:e})=>{const{name:t,price:n,imageUrl:r}=e,{addItemToCart:i}=k.useContext(it),o=()=>i(e);return a.jsxs(R1,{children:[a.jsxs("div",{className:"image-wrapper",children:[a.jsx("img",{src:r,alt:t,loading:"lazy"}),a.jsx("div",{className:"hover-overlay"})]}),a.jsxs(L1,{children:[a.jsx($1,{children:t}),a.jsx(O1,{children:n.toLocaleString("en-IN")})]}),a.jsx(qr,{buttonType:en.inverted,onClick:o,children:"Add to Cart"})]})},M1=S.section`
  padding: 60px 48px;
  background: ${({alt:e})=>e?"var(--clr-ivory)":"var(--clr-cream)"};
  border-bottom: 1px solid var(--clr-border-light);

  @media (max-width: 768px) {
    padding: 40px 20px;
  }
`,B1=S.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  max-width: 1300px;
  margin: 0 auto 32px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`,U1=S.h2`
  font-family: var(--font-serif);
  font-size: clamp(24px, 3.5vw, 36px);
  font-weight: 700;
  color: var(--clr-maroon);
  text-transform: capitalize;
  letter-spacing: -0.3px;
`,D1=S(bs)`
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--clr-gold);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: gap 0.2s ease, color 0.2s ease;
  white-space: nowrap;

  &::after { content: '→'; }

  &:hover {
    color: var(--clr-maroon);
    gap: 14px;
  }
`,A1=S.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1300px;
  margin: 0 auto;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`,W1=({title:e,products:t,altBg:n})=>a.jsxs(M1,{alt:n,children:[a.jsxs(B1,{children:[a.jsx(U1,{children:e}),a.jsx(D1,{to:e,children:"View Full Collection"})]}),a.jsx(A1,{children:t.filter((r,i)=>i<4).map(r=>a.jsx(xp,{product:r},r.id))})]}),V1=()=>{const{categoriesMap:e}=k.useContext(zs);return a.jsx(a.Fragment,{children:Object.keys(e).map((t,n)=>{const r=e[t];return a.jsx(W1,{title:t,products:r,altBg:n%2===1},t)})})},H1=S.div`
  background: var(--clr-cream);
  min-height: 100vh;
  padding-bottom: 80px;
`,Q1=S.div`
  width: 100%;
  background: var(--clr-maroon);
  padding: 56px 48px 48px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 60% 50%, rgba(197, 146, 42, 0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 640px) {
    padding: 40px 20px 36px;
  }
`,G1=S.h1`
  font-family: var(--font-serif);
  font-size: clamp(32px, 5vw, 54px);
  font-weight: 700;
  color: var(--clr-gold-pale);
  text-transform: capitalize;
  letter-spacing: -0.5px;
  margin-bottom: 10px;
`,K1=S.p`
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 400;
  color: rgba(245, 230, 192, 0.65);
  letter-spacing: 1px;
  max-width: 500px;
  margin: 0 auto;
`,Y1=S.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  max-width: 1300px;
  margin: 48px auto 0;
  padding: 0 48px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    padding: 0 20px;
    gap: 20px;
    margin-top: 32px;
  }
`,q1={kanjivaram:"Handwoven pure silk with traditional zari borders from Kanchipuram weavers",banarasi:"Heritage silk brocades from the ghats of Varanasi — adorned with Meenakari & Jangla","mysore silk":"Royal crepe silks with Kasuti embroidery — the pride of Karnataka's weavers",bridal:"Exquisitely crafted sarees for the most sacred celebrations of your life",patola:"Double-ikat silk masterpieces from Patan — UNESCO-recognised intangible heritage"},X1=()=>{const{category:e}=jg(),{categoriesMap:t}=k.useContext(zs),[n,r]=k.useState(t[e]);return k.useEffect(()=>{r(t[e])},[e,t]),a.jsxs(H1,{children:[a.jsxs(Q1,{children:[a.jsx("div",{className:"gold-divider",style:{marginBottom:"14px"},children:a.jsx("span",{children:"✦"})}),a.jsx(G1,{children:e}),a.jsx(K1,{children:q1[e]||`Handcrafted ${e} sarees — woven with tradition and pride`})]}),a.jsx(Y1,{children:n&&n.map(i=>a.jsx(xp,{product:i},i.id))})]})},J1=()=>a.jsxs(Wf,{children:[a.jsx(ut,{index:!0,element:a.jsx(V1,{})}),a.jsx(ut,{path:":category",element:a.jsx(X1,{})})]}),Z1=S.div`
  width: 100%;
  display: flex;
  min-height: 90px;
  border-bottom: 1px solid #f1f5f9;
  padding: 16px 0;
  font-size: 15px;
  align-items: center;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #fafafa;
  }

  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: 70px 1fr auto;
    grid-template-rows: auto auto;
    column-gap: 12px;
    row-gap: 6px;
    padding: 14px 0;
  }
`,ev=S.div`
  width: 23%;
  padding-right: 16px;

  img {
    width: 75px;
    height: 90px;
    object-fit: cover;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  }

  @media (max-width: 640px) {
    width: 70px;
    padding-right: 0;
    grid-row: span 2;

    img {
      width: 70px;
      height: 84px;
    }
  }
`,Fa=S.span`
  width: 23%;
  font-weight: 500;
  color: #1e293b;

  @media (max-width: 640px) {
    width: auto;
  }
`,tv=S(Fa)`
  display: flex;
  align-items: center;

  @media (max-width: 640px) {
    grid-column: 2;
    grid-row: 2;
  }
`,pc=S.div`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #f1f5f9;
  color: #334155;
  font-weight: bold;
  user-select: none;
  transition: all 0.2s ease;

  &:hover {
    background: #e2e8f0;
    color: #0f172a;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`,nv=S.span`
  margin: 0 12px;
  font-weight: 600;
  font-size: 14px;
`,rv=S.div`
  width: 8%;
  display: flex;
  justify-content: flex-end;
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    transform: scale(1.2);
  }

  @media (max-width: 640px) {
    width: auto;
    grid-column: 3;
    grid-row: 1;
    font-size: 20px;
  }
`,iv=({cartItem:e})=>{const{name:t,imageUrl:n,price:r,quantity:i}=e,{clearItemFromCart:o,addItemToCart:l,removeItemToCart:s}=k.useContext(it),u=()=>o(e),c=()=>l(e),h=()=>s(e);return a.jsxs(Z1,{children:[a.jsx(ev,{children:a.jsx("img",{src:n,alt:`${t}`})}),a.jsxs(Fa,{children:[" ",t," "]}),a.jsxs(tv,{children:[a.jsx(pc,{onClick:h,children:"❮"}),a.jsx(nv,{children:i}),a.jsx(pc,{onClick:c,children:"❯"})]}),a.jsxs(Fa,{children:[" ",r]}),a.jsx(rv,{onClick:u,children:"✕"})]})},ov=S.div`
  width: 100%;
  max-width: 960px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  margin: 30px auto;
  background: #ffffff;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px 16px;
    margin: 15px auto;
    border-radius: 16px;
  }
`,lv=S.h1`
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 30px;
  color: #0f172a;

  @media (max-width: 640px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`,av=S.div`
  width: 100%;
  padding-bottom: 16px;
  display: flex;
  justify-content: space-between;
  border-bottom: 2px solid #f1f5f9;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #64748b;

  @media (max-width: 640px) {
    display: none;
  }
`,dr=S.div`
  width: 23%;

  &:last-child {
    width: 8%;
    text-align: right;
  }
`,sv=S.div`
  margin-top: 30px;
  margin-left: auto;
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 24px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;

  span.label {
    font-size: 15px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
  }

  span.value {
    font-size: 32px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.5px;
  }

  @media (max-width: 640px) {
    width: 100%;
    box-sizing: border-box;
    justify-content: space-between;
    padding: 14px 18px;
    margin-top: 20px;

    span.value {
      font-size: 26px;
    }
  }
`,uv=S.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;

  @media (max-width: 640px) {
    width: 100%;
  }
`,cv=S(er)`
  min-width: 240px;
  height: 52px;
  font-size: 15px;
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  border: none;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);

  &:hover {
    background: linear-gradient(135deg, #047857 0%, #059669 100%);
    box-shadow: 0 12px 28px rgba(16, 185, 129, 0.4);
    transform: translateY(-2px);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }

  @media (max-width: 640px) {
    width: 100%;
    min-width: unset;
  }
`,dv=S.div`
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
  font-size: 16px;

  h3 {
    font-family: var(--font-serif);
    font-size: 24px;
    color: #0f172a;
    margin-bottom: 8px;
  }
`,fv=()=>{const{cartItems:e,cartTotal:t}=k.useContext(it),n=mn(),r=()=>{n("/payment")};return a.jsxs(ov,{children:[a.jsx(lv,{children:"Shopping Bag & Checkout"}),e.length===0?a.jsxs(dv,{children:[a.jsx("h3",{children:"Your bag is currently empty"}),a.jsx("p",{children:"Explore our latest arrivals and add your favorite apparel to your bag."})]}):a.jsxs(a.Fragment,{children:[a.jsxs(av,{children:[a.jsx(dr,{children:a.jsx("span",{children:"Product"})}),a.jsx(dr,{children:a.jsx("span",{children:"Description"})}),a.jsx(dr,{children:a.jsx("span",{children:"Quantity"})}),a.jsx(dr,{children:a.jsx("span",{children:"Price"})}),a.jsx(dr,{children:a.jsx("span",{children:"Remove"})})]}),e.map(i=>a.jsx(iv,{cartItem:i},i.id)),a.jsxs(sv,{children:[a.jsx("span",{className:"label",children:"Total Amount:"}),a.jsxs("span",{className:"value",children:["$",t]})]}),a.jsx(uv,{children:a.jsx(cv,{onClick:r,children:"Proceed to Pay →"})})]})]})},hc=S.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.04);
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #10b981, #3b82f6, #6366f1);
  }

  @media (max-width: 640px) {
    padding: 20px 16px;
    border-radius: 16px;
  }
`,pv=S.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;

  .title-group {
    h3 {
      font-family: var(--font-serif);
      font-size: 22px;
      margin: 0;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    p {
      margin: 4px 0 0;
      color: #64748b;
      font-size: 13px;
    }
  }

  .badge-demo {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    background: #ecfdf5;
    color: #059669;
    border: 1px solid #a7f3d0;
    padding: 6px 12px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    gap: 6px;

    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10b981;
      display: inline-block;
      animation: pulse 2s infinite;
    }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }
`;S.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 28px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;S.button`
  background: ${({active:e})=>e?"#0f172a":"#f8fafc"};
  color: ${({active:e})=>e?"#ffffff":"#334155"};
  border: 1.5px solid ${({active:e})=>e?"#0f172a":"#e2e8f0"};
  border-radius: 12px;
  padding: 12px 14px;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  span.icon {
    font-size: 16px;
  }

  &:hover {
    border-color: #0f172a;
    ${({active:e})=>!e&&"background: #f1f5f9;"}
  }
`;S.div`
  width: 100%;
  max-width: 340px;
  min-height: 190px;
  margin: 0 auto 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%);
  color: #ffffff;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.2);
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .chip {
      width: 40px;
      height: 28px;
      background: linear-gradient(135deg, #fef08a 0%, #ca8a04 100%);
      border-radius: 6px;
      border: 1px solid rgba(0, 0, 0, 0.15);
    }

    .brand {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 2px;
      font-style: italic;
    }
  }

  .card-number {
    font-family: 'Fira Code', monospace;
    font-size: 16px;
    letter-spacing: 2.5px;
    word-spacing: 4px;
    margin: 14px 0 0;

    @media (max-width: 380px) {
      font-size: 14px;
      letter-spacing: 1.5px;
    }
  }

  .card-bottom {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;

    .holder-info, .expiry-info {
      span.label {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: #94a3b8;
        display: block;
        margin-bottom: 2px;
      }
      span.val {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
      }
    }
  }
`;S.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 100%;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;const hv=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 12px;
  color: #64748b;
  text-align: center;

  svg, span.lock {
    color: #10b981;
    font-weight: bold;
  }
`,mv=S(er)`
  width: 100%;
  height: 52px;
  font-size: 15px;
  margin-top: 10px;
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  border: none;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);

  &:hover {
    background: linear-gradient(135deg, #047857 0%, #059669 100%);
    box-shadow: 0 12px 28px rgba(16, 185, 129, 0.4);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`,gv=S.div`
  text-align: center;
  padding: 40px 16px;
  animation: fadeIn 0.4s ease;

  .checkmark {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: #ecfdf5;
    color: #059669;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 34px;
    margin: 0 auto 20px;
    border: 2px solid #a7f3d0;
  }

  h4 {
    font-family: var(--font-serif);
    font-size: 26px;
    margin: 0 0 10px;
    color: #0f172a;
  }

  p {
    color: #64748b;
    font-size: 14px;
    max-width: 440px;
    margin: 0 auto 20px;
    line-height: 1.5;
  }

  .redirect-notice {
    font-size: 13px;
    color: #059669;
    font-weight: 600;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .order-id {
    display: inline-block;
    padding: 6px 16px;
    background: #f1f5f9;
    border-radius: 999px;
    font-family: monospace;
    font-size: 13px;
    color: #334155;
    margin-bottom: 24px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }
`,xv=()=>{const{cartTotal:e,clearCart:t}=k.useContext(it),n=mn(),[r,i]=k.useState(""),[o,l]=k.useState(!1),[s,u]=k.useState(!1),[c,h]=k.useState(""),[p,g]=k.useState(4);k.useEffect(()=>{let v;return s&&(p>0?v=setTimeout(()=>g(p-1),1e3):n("/shop")),()=>clearTimeout(v)},[s,p,n]);const x=v=>{v.preventDefault(),e!==0&&(l(!0),setTimeout(()=>{l(!1),u(!0),h("UPI-"+Math.floor(1e5+Math.random()*9e5)),t()},1800))};return s?a.jsx(hc,{children:a.jsxs(gv,{children:[a.jsx("div",{className:"checkmark",children:"✓"}),a.jsx("h4",{children:"UPI Payment Successful!"}),a.jsxs("p",{children:["Your payment of ",a.jsxs("strong",{children:["$",e]})," has been confirmed via UPI."]}),a.jsxs("div",{className:"order-id",children:["UPI Ref No: ",c]}),a.jsx("div",{className:"redirect-notice",children:a.jsxs("span",{children:["Redirecting to collection page in ",p,"s..."]})}),a.jsx("div",{children:a.jsx(qr,{onClick:()=>n("/shop"),buttonType:en.inverted,children:"Go to Collection Now →"})})]})}):a.jsxs(hc,{children:[a.jsxs(pv,{children:[a.jsxs("div",{className:"title-group",children:[a.jsxs("h3",{children:[a.jsx("span",{children:"📱"})," UPI Payment Gateway"]}),a.jsx("p",{children:"Instant zero-fee transfer via Google Pay, PhonePe, Paytm or BHIM UPI"})]}),a.jsx("div",{className:"badge-demo",children:"UPI Instant Active"})]}),a.jsxs("form",{onSubmit:x,children:[a.jsxs("div",{style:{textAlign:"center",padding:"16px 0 20px"},children:[a.jsxs("div",{style:{width:"180px",height:"180px",margin:"0 auto 16px",background:"#ffffff",border:"2px solid #e2e8f0",borderRadius:"20px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"8px",color:"#0f172a",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.06)"},children:[a.jsx("span",{style:{fontSize:"48px"},children:"📲"}),a.jsx("span",{style:{fontSize:"13px",fontWeight:"700",letterSpacing:"0.5px"},children:"SCAN TO PAY"}),a.jsx("span",{style:{fontSize:"11px",color:"#64748b"},children:"All UPI Apps Supported"})]}),a.jsx("p",{style:{color:"#64748b",fontSize:"13px",margin:"0 auto",maxWidth:"320px",lineHeight:1.4},children:"Scan the QR code with any UPI app on your phone, or enter your UPI ID below."})]}),a.jsx(Zt,{label:"UPI ID / Virtual Payment Address (VPA)",type:"text",required:!0,name:"upiId",value:r,onChange:v=>i(v.target.value),placeholder:"e.g. yourname@okhdfcbank or 9876543210@paytm"}),a.jsx(mv,{type:"submit",disabled:o||e===0,children:o?"Verifying with UPI Network...":`Pay $${e} via UPI`})]}),a.jsxs(hv,{children:[a.jsx("span",{className:"lock",children:"🔒"})," Real-Time NPCI UPI Encrypted • Instant Authorization"]})]})},vv=S.div`
  width: 100%;
  max-width: 1100px;
  margin: 20px auto 40px;
  display: grid;
  grid-template-columns: 0.95fr 1.25fr;
  gap: 32px;
  align-items: flex-start;

  @media (max-width: 960px) {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin: 10px auto 30px;
  }
`,yv=S.div`
  width: 100%;

  @media (max-width: 960px) {
    order: 2; /* payment gateway comes second on mobile/tablet */
  }
`,wv=S.div`
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid rgba(226, 232, 240, 0.9);
  padding: 28px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 960px) {
    order: 1; /* order summary comes first on mobile/tablet */
  }

  @media (max-width: 640px) {
    padding: 20px 16px;
    border-radius: 16px;
  }

  h3 {
    font-family: var(--font-serif);
    font-size: 20px;
    margin: 0 0 16px;
    color: #0f172a;
    display: flex;
    justify-content: space-between;
    align-items: center;

    span.badge {
      font-size: 12px;
      font-family: var(--font-sans);
      font-weight: 600;
      color: #64748b;
      background: #f1f5f9;
      padding: 4px 12px;
      border-radius: 999px;
    }
  }

  .item-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 320px;
    overflow-y: auto;
    padding-right: 4px;
    margin-bottom: 20px;
  }

  .order-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f1f5f9;

    img {
      width: 52px;
      height: 62px;
      object-fit: cover;
      border-radius: 8px;
    }

    .info {
      flex: 1;
      min-width: 0;

      .name {
        font-size: 13px;
        font-weight: 600;
        color: #1e293b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qty {
        font-size: 12px;
        color: #64748b;
        margin-top: 2px;
      }
    }

    .price {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
  }

  .pricing-breakdown {
    border-top: 1.5px dashed #e2e8f0;
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: #64748b;

      &.highlight {
        color: #10b981;
        font-weight: 600;
      }
    }

    .total-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-top: 8px;
      padding-top: 14px;
      border-top: 1px solid #e2e8f0;

      span.label {
        font-size: 15px;
        font-weight: 700;
        color: #0f172a;
      }

      span.amount {
        font-size: 24px;
        font-weight: 800;
        color: #0f172a;
      }
    }
  }
`,kv=S.button`
  background: none;
  border: none;
  padding: 8px 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  margin-bottom: 16px;
  transition: all 0.2s ease;

  &:hover {
    color: #0f172a;
    transform: translateX(-4px);
  }
`,Sv=()=>{const{cartItems:e,cartTotal:t,cartCount:n}=k.useContext(it),r=mn();return a.jsxs("div",{children:[a.jsx(kv,{onClick:()=>r("/checkout"),children:"← Back to Order Details"}),a.jsxs(vv,{children:[a.jsxs(wv,{children:[a.jsxs("h3",{children:[a.jsx("span",{children:"Order Summary"}),a.jsxs("span",{className:"badge",children:[n," items"]})]}),a.jsx("div",{className:"item-list",children:e.map(i=>a.jsxs("div",{className:"order-row",children:[a.jsx("img",{src:i.imageUrl,alt:i.name}),a.jsxs("div",{className:"info",children:[a.jsx("div",{className:"name",children:i.name}),a.jsxs("div",{className:"qty",children:["Qty: ",i.quantity," • $",i.price," each"]})]}),a.jsxs("div",{className:"price",children:["$",i.quantity*i.price]})]},i.id))}),a.jsxs("div",{className:"pricing-breakdown",children:[a.jsxs("div",{className:"row",children:[a.jsx("span",{children:"Subtotal"}),a.jsxs("span",{children:["$",t]})]}),a.jsxs("div",{className:"row highlight",children:[a.jsx("span",{children:"Shipping & Handling"}),a.jsx("span",{children:"Complimentary"})]}),a.jsxs("div",{className:"row",children:[a.jsx("span",{children:"Estimated Tax"}),a.jsx("span",{children:"$0.00"})]}),a.jsxs("div",{className:"total-row",children:[a.jsx("span",{className:"label",children:"Total Due:"}),a.jsxs("span",{className:"amount",children:["$",t]})]})]})]}),a.jsx(yv,{children:a.jsx(xv,{})})]})]})},jv=()=>a.jsx(Wf,{children:a.jsxs(ut,{path:"/",element:a.jsx(l1,{}),children:[a.jsx(ut,{index:!0,element:a.jsx(Ux,{})}),a.jsx(ut,{path:"shop/*",element:a.jsx(J1,{})}),a.jsx(ut,{path:"auth",element:a.jsx(_1,{})}),a.jsx(ut,{path:"checkout",element:a.jsx(fv,{})}),a.jsx(ut,{path:"payment",element:a.jsx(Sv,{})})]})}),Cv=k.createContext({currentUser:null,setCurrentUser:()=>null,signOutUser:()=>null}),bv=({children:e})=>{const[t,n]=k.useState(null);k.useEffect(()=>w1(o=>{n(o)}),[]);const r={currentUser:t,setCurrentUser:n,signOutUser:y1};return a.jsx(Cv.Provider,{value:r,children:e})},Ev=Ff(document.getElementById("root"));Ev.render(a.jsx(Dt.StrictMode,{children:a.jsx(Hg,{children:a.jsx(bv,{children:a.jsx(I1,{children:a.jsx(e0,{children:a.jsx(jv,{})})})})})}));
