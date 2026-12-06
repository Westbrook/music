(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e=>e,n=e.trustedTypes,r=n?n.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,i=`$lit$`,a=`lit$${Math.random().toFixed(9).slice(2)}$`,o=`?`+a,s=`<${o}>`,c=document,l=()=>c.createComment(``),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=`[ 	
\f\r]`,m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,h=/-->/g,g=/>/g,_=RegExp(`>|${p}(?:([^\\s"'>=/]+)(${p}*=${p}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ee=/'/g,te=/"/g,ne=/^(?:script|style|textarea|title)$/i,re=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),v=re(1),y=re(2),b=Symbol.for(`lit-noChange`),x=Symbol.for(`lit-nothing`),ie=new WeakMap,S=c.createTreeWalker(c,129);function ae(e,t){if(!d(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return r===void 0?t:r.createHTML(t)}var oe=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:t===3?`<math>`:``,l=m;for(let t=0;t<n;t++){let n=e[t],u,d,f=-1,p=0;for(;p<n.length&&(l.lastIndex=p,d=l.exec(n),d!==null);)p=l.lastIndex,l===m?d[1]===`!--`?l=h:d[1]===void 0?d[2]===void 0?d[3]!==void 0&&(l=_):(ne.test(d[2])&&(o=RegExp(`</`+d[2],`g`)),l=_):l=g:l===_?d[0]===`>`?(l=o??m,f=-1):d[1]===void 0?f=-2:(f=l.lastIndex-d[2].length,u=d[1],l=d[3]===void 0?_:d[3]===`"`?te:ee):l===te||l===ee?l=_:l===h||l===g?l=m:(l=_,o=void 0);let re=l===_&&e[t+1].startsWith(`/>`)?` `:``;c+=l===m?n+s:f>=0?(r.push(u),n.slice(0,f)+i+n.slice(f)+a+re):n+a+(f===-2?t:re)}return[ae(e,c+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},se=class e{constructor({strings:t,_$litType$:r},s){let c;this.parts=[];let u=0,d=0,f=t.length-1,p=this.parts,[m,h]=oe(t,r);if(this.el=e.createElement(m,s),S.currentNode=this.el.content,r===2||r===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(c=S.nextNode())!==null&&p.length<f;){if(c.nodeType===1){if(c.hasAttributes())for(let e of c.getAttributeNames())if(e.endsWith(i)){let t=h[d++],n=c.getAttribute(e).split(a),r=/([.?@])?(.*)/.exec(t);p.push({type:1,index:u,name:r[2],strings:n,ctor:r[1]===`.`?de:r[1]===`?`?fe:r[1]===`@`?pe:ue}),c.removeAttribute(e)}else e.startsWith(a)&&(p.push({type:6,index:u}),c.removeAttribute(e));if(ne.test(c.tagName)){let e=c.textContent.split(a),t=e.length-1;if(t>0){c.textContent=n?n.emptyScript:``;for(let n=0;n<t;n++)c.append(e[n],l()),S.nextNode(),p.push({type:2,index:++u});c.append(e[t],l())}}}else if(c.nodeType===8){if(c.data===o)p.push({type:2,index:u});else{let e=-1;for(;(e=c.data.indexOf(a,e+1))!==-1;)p.push({type:7,index:u}),e+=a.length-1}}u++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function C(e,t,n=e,r){if(t===b)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=u(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=C(e,i._$AS(e,t.values),i,r)),t}var ce=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??c).importNode(t,!0);S.currentNode=r;let i=S.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new le(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new me(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=S.nextNode(),a++)}return S.currentNode=c,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},le=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=C(this,e,t),u(e)?e===x||e==null||e===``?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==b&&this._(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&u(this._$AH)?this._$AA.nextSibling.data=e:this.T(c.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=se.createElement(ae(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ce(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ie.get(e.strings);return t===void 0&&ie.set(e.strings,t=new se(e)),t}k(t){d(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(l()),this.O(l()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let n=t(e).nextSibling;t(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ue=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=C(this,e,t,0),a=!u(e)||e!==this._$AH&&e!==b,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=C(this,r[n+o],t,o),s===b&&(s=this._$AH[o]),a||=!u(s)||s!==this._$AH[o],s===x?e=x:e!==x&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},de=class extends ue{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},fe=class extends ue{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},pe=class extends ue{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=C(this,e,t,0)??x)===b)return;let n=this._$AH,r=e===x&&n!==x||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==x&&(n===x||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},me=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){C(this,e)}},w={M:i,P:a,A:o,C:1,L:oe,R:ce,D:f,V:C,I:le,H:ue,N:fe,U:pe,B:de,F:me};(0,e.litHtmlPolyfillSupport)?.(se,le),(e.litHtmlVersions??=[]).push(`3.3.3`);var he=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new le(t.insertBefore(l(),e),e,void 0,n??{})}return i._$AI(e),i},ge=null,_e={boundAttributeSuffix:w.M,marker:w.P,markerMatch:w.A,HTML_RESULT:w.C,getTemplateHtml:w.L,overrideDirectiveResolve:(e,t)=>class extends e{_$AS(e,n){return t(this,n)}},patchDirectiveResolve:(e,t)=>{if(e.prototype._$AS.name!==t.name){ge??=e.prototype._$AS.name;for(let n=e.prototype;n!==Object.prototype;n=Object.getPrototypeOf(n))if(n.hasOwnProperty(ge))return void(n[ge]=t);throw Error(`Internal error: It is possible that both dev mode and production mode Lit was mixed together during SSR. Please comment on the issue: https://github.com/lit/lit/issues/4527`)}},setDirectiveClass(e,t){e._$litDirective$=t},getAttributePartCommittedValue:(e,t,n)=>{let r=b;return e.j=e=>r=e,e._$AI(t,e,n),r},connectedDisconnectable:e=>({...e,_$AU:!0}),resolveDirective:w.V,AttributePart:w.H,PropertyPart:w.B,BooleanAttributePart:w.N,EventPart:w.U,ElementPart:w.F,TemplateInstance:w.R,isIterable:w.D,ChildPart:w.I},T={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ve=e=>(...t)=>({_$litDirective$:e,values:t}),ye=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:be}=w,xe=e=>e,Se=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ce=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,we=e=>e?._$litType$?.h!=null,Te=e=>e.strings===void 0,Ee=()=>document.createComment(``),De=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new be(r.insertBefore(Ee(),i),r.insertBefore(Ee(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=xe(e).nextSibling;xe(r).insertBefore(e,i),e=t}}}return n},E=(e,t,n=e)=>(e._$AI(t,n),e),Oe={},ke=(e,t=Oe)=>e._$AH=t,Ae=e=>e._$AH,je=e=>{e._$AR(),e._$AA.remove()},{TemplateInstance:Me,isIterable:Ne,resolveDirective:Pe,ChildPart:Fe,ElementPart:Ie}=_e,Le=(e,t,n={})=>{if(t._$litPart$!==void 0)throw Error(`container already contains a live render`);let r,i,a,o=[],s=document.createTreeWalker(t,NodeFilter.SHOW_COMMENT),c;for(;(c=s.nextNode())!==null;){let t=c.data;if(t.startsWith(`lit-part`)){if(o.length===0&&r!==void 0)throw Error(`There must be only one root part per container. Found a part marker (${c}) when we already have a root part marker (${i})`);a=Re(e,c,o,n),r===void 0&&(r=a),i??=c}else if(t.startsWith(`lit-node`))Be(c,o,n);else if(t.startsWith(`/lit-part`)){if(o.length===1&&a!==r)throw Error(`internal error`);a=ze(c,a,o)}}if(r===void 0){let e=t instanceof ShadowRoot?`{container.host.localName}'s shadow root`:t instanceof DocumentFragment?`DocumentFragment`:t.localName;console.error(`There should be exactly one root part in a render container, but we didn't find any in ${e}.`)}t._$litPart$=r},Re=(e,t,n,r)=>{let i,a;if(n.length===0)a=new Fe(t,null,void 0,r),i=e;else{let e=n[n.length-1];if(e.type===`template-instance`)a=new Fe(t,null,e.instance,r),e.instance._$AV.push(a),i=e.result.values[e.instancePartIndex++],e.templatePartIndex++;else if(e.type===`iterable`){a=new Fe(t,null,e.part,r);let n=e.iterator.next();if(n.done)throw i=void 0,e.done=!0,Error(`Unhandled shorter than expected iterable`);i=n.value,e.part._$AH.push(a)}else a=new Fe(t,null,e.part,r)}if(i=Pe(a,i),i===b)n.push({part:a,type:`leaf`});else if(Se(i))n.push({part:a,type:`leaf`}),a._$AH=i;else if(Ce(i)){if(we(i))throw Error(`compiled templates are not supported`);let e=`lit-part `+He(i);if(t.data!==e)throw Error(`Hydration value mismatch: Unexpected TemplateResult rendered to part`);{let e=new Me(Fe.prototype._$AC(i),a);n.push({type:`template-instance`,instance:e,part:a,templatePartIndex:0,instancePartIndex:0,result:i}),a._$AH=e}}else Ne(i)?(n.push({part:a,type:`iterable`,value:i,iterator:i[Symbol.iterator](),done:!1}),a._$AH=[]):(n.push({part:a,type:`leaf`}),a._$AH=i??``);return a},ze=(e,t,n)=>{if(t===void 0)throw Error(`unbalanced part marker`);t._$AB=e;let r=n.pop();if(r.type===`iterable`&&!r.iterator.next().done)throw Error(`unexpected longer than expected iterable`);if(n.length>0)return n[n.length-1].part},Be=(e,t,n)=>{let r=/lit-node (\d+)/.exec(e.data),i=parseInt(r[1]),a=e.nextElementSibling;if(a===null)throw Error(`could not find node for attribute parts`);a.removeAttribute(`defer-hydration`);let o=t[t.length-1];if(o.type!==`template-instance`)throw Error(`Hydration value mismatch: Primitive found where TemplateResult expected. This usually occurs due to conditional rendering that resulted in a different value or template being rendered between the server and client.`);{let e=o.instance;for(;;){let t=e._$AD.parts[o.templatePartIndex];if(t===void 0||t.type!==T.ATTRIBUTE&&t.type!==T.ELEMENT||t.index!==i)break;if(t.type===T.ATTRIBUTE){let r=new t.ctor(a,t.name,t.strings,o.instance,n),i=Te(r)?o.result.values[o.instancePartIndex]:o.result.values,s=r.type!==T.EVENT&&r.type!==T.PROPERTY;r._$AI(i,r,o.instancePartIndex,s),o.instancePartIndex+=t.strings.length-1,e._$AV.push(r)}else{let t=new Ie(a,o.instance,n);Pe(t,o.result.values[o.instancePartIndex++]),e._$AV.push(t)}o.templatePartIndex++}}},Ve=new WeakMap,He=e=>{let t=Ve.get(e.strings);if(t!==void 0)return t;let n=new Uint32Array(2).fill(5381);for(let t of e.strings)for(let e=0;e<t.length;e++)n[e%2]=33*n[e%2]^t.charCodeAt(e);let r=String.fromCharCode(...new Uint8Array(n.buffer));return t=btoa(r),Ve.set(e.strings,t),t};globalThis.litElementHydrateSupport=({LitElement:e})=>{let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),`observedAttributes`).get;Object.defineProperty(e,"observedAttributes",{get(){return[...t.call(this),`defer-hydration`]}});let n=e.prototype.attributeChangedCallback;e.prototype.attributeChangedCallback=function(e,t,i){e===`defer-hydration`&&i===null&&r.call(this),n.call(this,e,t,i)};let r=e.prototype.connectedCallback;e.prototype.connectedCallback=function(){this.hasAttribute(`defer-hydration`)||r.call(this)};let i=e.prototype.createRenderRoot;e.prototype.createRenderRoot=function(){return this.shadowRoot?(this._$AG=!0,this.shadowRoot):i.call(this)};let a=Object.getPrototypeOf(e.prototype).update;e.prototype.update=function(e){let t=this.render();if(a.call(this,e),this._$AG){this._$AG=!1;for(let e of this.getAttributeNames())if(e.startsWith(`hydrate-internals-`)){let t=e.slice(18);this.removeAttribute(t),this.removeAttribute(e)}Le(t,this.renderRoot,this.renderOptions)}else he(t,this.renderRoot,this.renderOptions)}};function Ue(e){let t=new Map,n=new Map,r=[],i=new Set,a=e=>{let r=t.get(e.tagName);if(r&&r.elementClass!==e.elementClass)throw Error(`Conflicting constructors for ${e.tagName}.`);if(t.set(e.tagName,e),i.has(e))return;i.add(e);let o=n.get(e.tagName)??new Set;n.set(e.tagName,o);for(let t of e.dependencies??[])o.add(t.tagName),a(t)};for(let t of e)a(t);let o=new Set,s=new Set,c=e=>{if(!(o.has(e)||s.has(e))){s.add(e);for(let t of n.get(e)??[])c(t);s.delete(e),o.add(e),r.push(t.get(e))}};for(let e of t.keys())c(e);return Object.freeze(r)}function We(e,t){let n=Ue(t),r=new Map;for(let t of n){let n=r.get(t.elementClass);if(n&&n!==t.tagName)throw Error(`One constructor cannot define both ${n} and ${t.tagName}.`);r.set(t.elementClass,t.tagName);let i=e.get(t.tagName);if(i&&i!==t.elementClass)throw Error(`A different version of ${t.tagName} is already registered.`)}for(let t of n)e.get(t.tagName)||e.define(t.tagName,t.elementClass)}function D(e,t){We(e,[t])}function Ge(e){let t=e,n=e.getRootNode();return`customElementRegistry`in t?t.customElementRegistry:`customElementRegistry`in n?n.customElementRegistry:e.ownerDocument.defaultView?.customElements}var Ke=new WeakMap,qe=e=>{Ke.set(e,e.ownerDocument)},Je=e=>{Ke.delete(e)},Ye=`en-internal-registry-initialized`,Xe=new WeakMap;function Ze(e,t){let n=Xe.get(e);n||Xe.set(e,n=new Map);let r=n.get(t);return r||(r=new Set,n.set(t,r),Qe(e.whenDefined(t),n,t,r)),r}function Qe(e,t,n,r){e.then(()=>{t.delete(n);for(let e of r)e.target.deref()?.definitionReady(e.epoch);r.clear()})}var $e=class{host;changed;subscriptions=new Map;epoch=0;documents=new Set;queued=!1;attempted=new WeakSet;constructor(e,t){this.host=e,this.changed=t,e.addController(this)}watch(e){let t=new Set,n=new Set;for(let r of e){if(!r.localName.includes(`-`)||r.matches(`:defined`))continue;let e=Ge(r);if(!e){e===null&&this.host.isConnected&&n.add(r.ownerDocument);continue}if(e.get(r.localName)){this.attempted.has(r)||(this.attempted.add(r),e.upgrade(r));continue}let i=Ze(e,r.localName);if(t.add(i),!this.subscriptions.has(i)){let e={target:new WeakRef(this),epoch:this.epoch};i.add(e),this.subscriptions.set(i,e)}}for(let[e,n]of this.subscriptions)t.has(e)||(e.delete(n),this.subscriptions.delete(e));for(let e of this.documents)n.has(e)||e.removeEventListener(Ye,this.initialized,!0);for(let e of n)this.documents.has(e)||e.addEventListener(Ye,this.initialized,!0);this.documents=n}initialized=()=>{this.definitionReady(this.epoch)};definitionReady(e){e===this.epoch&&this.host.isConnected&&!this.queued&&(this.queued=!0,queueMicrotask(()=>{this.queued=!1,e===this.epoch&&this.host.isConnected&&this.changed()}))}hostConnected(){this.definitionReady(this.epoch)}hostDisconnected(){++this.epoch;for(let e of this.documents)e.removeEventListener(Ye,this.initialized,!0);this.documents.clear();for(let[e,t]of this.subscriptions)e.delete(t);this.subscriptions.clear(),this.queued=!1}},et=globalThis,tt=et.ShadowRoot&&(et.ShadyCSS===void 0||et.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,nt=Symbol(),rt=new WeakMap,it=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==nt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(tt&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=rt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&rt.set(t,e))}return e}toString(){return this.cssText}},at=e=>new it(typeof e==`string`?e:e+``,void 0,nt),O=(e,...t)=>new it(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,nt),ot=(e,t)=>{if(tt)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=et.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},st=tt?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return at(t)})(e):e,{is:ct,defineProperty:lt,getOwnPropertyDescriptor:ut,getOwnPropertyNames:dt,getOwnPropertySymbols:ft,getPrototypeOf:pt}=Object,mt=globalThis,ht=mt.trustedTypes,gt=ht?ht.emptyScript:``,_t=mt.reactiveElementPolyfillSupport,vt=(e,t)=>e,yt={toAttribute(e,t){switch(t){case Boolean:e=e?gt:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},bt=(e,t)=>!ct(e,t),xt={attribute:!0,type:String,converter:yt,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??=Symbol(`metadata`),mt.litPropertyMetadata??=new WeakMap;var k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&lt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ut(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xt}static _$Ei(){if(this.hasOwnProperty(vt(`elementProperties`)))return;let e=pt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(vt(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(vt(`properties`))){let e=this.properties,t=[...dt(e),...ft(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(st(e))}else e!==void 0&&t.push(st(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ot(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?yt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?yt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??bt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:`open`},k[vt(`elementProperties`)]=new Map,k[vt(`finalized`)]=new Map,_t?.({ReactiveElement:k}),(mt.reactiveElementVersions??=[]).push(`2.1.2`);var St=globalThis,A=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=he(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return b}};A._$litElement$=!0,A.finalized=!0,St.litElementHydrateSupport?.({LitElement:A}),(0,St.litElementPolyfillSupport)?.({LitElement:A}),(St.litElementVersions??=[]).push(`4.2.2`);function Ct(e){return v`<div class="en-accordion" part="base"><slot @slotchange=${e}></slot></div>`}var wt=new WeakMap,Tt=new WeakMap,Et=new WeakMap;function Dt(e){let t=e.defaultView;if(!t?.customElements)throw Error(`Element scopes require a document with a browser window. Supply the owning browser document explicitly.`);return t}function Ot(e,t){if(t.nodeType!==11)throw Error(`Dormant creation accepts only inert template fragments.`);let n=e.createElement(`template`);n.content.append(t.cloneNode(!0));let r=e.createElement(`div`,{customElementRegistry:null});r.innerHTML=n.innerHTML;let i=e.createDocumentFragment();return i.append(...r.childNodes),i}function kt(e){let t=Dt(e),n=wt.get(t);if(n)return n;let r={native:!1,importMode:`global`,dormant:!1};try{let n=new t.CustomElementRegistry,i=e.createElement(`div`,{customElementRegistry:n}),a=i.attachShadow({mode:`open`,customElementRegistry:n}),o=`en-registry-capability`,s=t.HTMLElement;class c extends s{}if(i.customElementRegistry!==n||a.customElementRegistry!==n)throw Error(`Registry association unavailable`);if(i.innerHTML=`<${o}></${o}>`,n.define(o,c),n.upgrade(i),!(i.firstElementChild instanceof c))throw Error(`Scoped upgrade unavailable`);let l=e.createElement(`template`);l.innerHTML=`<${o}></${o}>`;let u=`options`;try{let t=e.importNode(l.content,{customElementRegistry:n,selfOnly:!1}),r=e.importNode(l.content,{customElementRegistry:n,selfOnly:!0});if(!(t.firstElementChild instanceof c)||r.childNodes.length)throw Error(`Import options ignored`)}catch{let t=e.implementation.createHTMLDocument();if(n.initialize(t),!(t.importNode(l.content,!0).firstElementChild instanceof c))throw Error(`Scoped import unavailable`);u=`document`}let d=!1;try{let t=Ot(e,l.content),r=t.firstElementChild,i=e.createElement(`div`,{customElementRegistry:null});i.append(t),d=i.customElementRegistry===null&&r.customElementRegistry===null&&!(r instanceof c),n.initialize(i),n.upgrade(i),d&&=i.customElementRegistry===n&&r instanceof c}catch{}r={native:!0,importMode:u,dormant:d}}catch{}return r=Object.freeze(r),wt.set(t,r),r}function At(e,t){if(t===Dt(e).customElements)return e;let n=kt(e);if(!n.native)throw Error(`Scoped element construction is unavailable in this document.`);if(t===null){if(!n.dormant)throw Error(`Dormant template construction is unavailable; initialize the root before rendering.`);let t=Et.get(e);return t||(t=e.implementation.createHTMLDocument(),t.importNode=((t,n=!1)=>{if(!n)throw Error(`Dormant template imports must be deep.`);return Ot(e,t)}),Et.set(e,t)),t}let r=Tt.get(e);r||(r=new WeakMap,Tt.set(e,r));let i=r.get(t);return i||(i=e.implementation.createHTMLDocument(),n.importMode===`options`?i.importNode=((n,r=!1)=>e.importNode(n,{customElementRegistry:t,selfOnly:!r})):t.initialize(i),r.set(t,i)),i}var jt=`data-en-static-styles`,Mt=new WeakMap,Nt=new WeakMap;function Pt(e){let t=e.constructor;if(Mt.has(t))return Mt.get(t);let n=t.elementStyles,r=n.length>0&&n.every(e=>`cssText`in e&&typeof e.cssText==`string`&&!/@(?:import|namespace)\b/i.test(e.cssText))?n:null;return Mt.set(t,r),r}var Ft=class{#e;#t=!1;#n;#r;#i;#a;#o=[];#s=``;constructor(e){this.#e=e,e.addController(this)}hostConnected(){if(this.#i&&this.#i!==this.#e.ownerDocument){this.#l();return}if(this.#t)return;let e=this.#e.shadowRoot,t=e?.firstElementChild;e&&t?.localName===`style`&&t.getAttribute(`data-en-static-styles`)===`v1`&&(this.#r=e,this.#n=t)}hostUpdated(){if(this.#t)return;this.#t=!0;let e=this.#e.renderRoot;if(!this.#n&&e&&`adoptedStyleSheets`in e&&e.adoptedStyleSheets.length){let t=Pt(this.#e);t&&(this.#r=e,this.#i=this.#e.ownerDocument,this.#a=t,this.#o=t.map(e=>e.styleSheet).filter(e=>!!e))}this.#e.updateComplete.then(()=>this.#c(),()=>{this.#n=void 0})}#c(){let e=this.#r,t=this.#n;if(this.#n=void 0,!tt||!e||e!==this.#e.shadowRoot||!t||t.parentNode!==e||t.getAttribute(`data-en-static-styles`)!==`v1`||!(`adoptedStyleSheets`in e)||[...e.querySelectorAll(`style, link[rel~="stylesheet" i]`)].some(e=>e!==t)||t.getAttributeNames().some(e=>e!==`data-en-static-styles`&&e!==`nonce`)||!t.sheet||t.sheet.disabled)return;let n=Pt(this.#e);if(!n)return;let r=[...e.adoptedStyleSheets];try{let t=n.map(e=>e.styleSheet);if(t.some(e=>e===void 0))return;let i=t.filter(e=>!r.includes(e));e.adoptedStyleSheets=[...i,...r],this.#o=i}catch{try{e.adoptedStyleSheets=r}catch{}return}this.#i=this.#e.ownerDocument,this.#a=n,this.#s=t.nonce,t.remove()}#l(){let e=this.#r,t=this.#a;if(!e||e!==this.#e.renderRoot||!t)return;let n=Nt.get(t);n===void 0&&(n=t.map(e=>e.cssText).join(``),Nt.set(t,n));let r=this.#e.ownerDocument.createElement(`style`);r.setAttribute(jt,`v1`),this.#s&&(r.nonce=this.#s),r.textContent=n,e.insertBefore(r,e.firstChild);try{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(e=>!this.#o.includes(e))}catch{}this.#i=void 0,this.#a=void 0,this.#o=[]}},It=Symbol.for(`@en-reve/elements/render-creation-context/v1`);function Lt(e){return e===`inherit`||e===`small`||e===`large`?e:`medium`}var j=class extends A{#e;#t;#n;static{Object.defineProperty(this.prototype,It,{enumerable:!1,configurable:!1,writable:!1,value:function(e,t,n){if(!(#n in this))return;let r=this.#n;if(r&&r.root===e&&r.registry===n&&Object.getOwnPropertyDescriptor(this,`renderRoot`)?.value===e&&e.host===this&&this.ownerDocument===t&&e.ownerDocument===t&&e.customElementRegistry===n)return t.defaultView?.customElements}})}#r(){let e=this.ownerDocument,t=e?.defaultView?.customElements,n=this.customElementRegistry;if(!t||n==null||n===t)return;let r=this.getRootNode(),i=r.host;if(i&&r.ownerDocument===e&&i.ownerDocument===e&&r.customElementRegistry===n&&Object.getOwnPropertyDescriptor(i,`renderRoot`)?.value===r)for(let a=i;a;a=Object.getPrototypeOf(a)){let o=Object.getOwnPropertyDescriptor(a,It);if(!o)continue;if(!(`value`in o)||typeof o.value!=`function`)return;let s=Reflect.apply(o.value,i,[r,e,n]),c=this.getRenderRegistry(),l=e.defaultView?.customElements;if(c!==void 0||this.constructor.shadowRootOptions.customElementRegistry!==void 0||this.shadowRoot||this.#t||this.renderRoot||this.ownerDocument!==e||this.getRootNode()!==r||this.customElementRegistry!==n||r.host!==i||r.ownerDocument!==e||i.ownerDocument!==e||r.customElementRegistry!==n||Object.getOwnPropertyDescriptor(i,`renderRoot`)?.value!==r||l!==t)throw Error(`The render context changed while resolving its containing root registry.`);return s===l?l:void 0}}#i(e,t,n){let r=this.ownerDocument.defaultView?.customElements,i=this.#n;return t!==null&&(t===r||t===n?.defaultView?.customElements||i?.root===e&&i.registry===t)?(this.#n={root:e,registry:t},r??t):(this.#n=void 0,t)}getRenderCreationRegistry(){let e=this.renderRoot;if(!e)return;let t=`customElementRegistry`in e?e.customElementRegistry:Ge(this);return t===void 0?void 0:this.#i(e,t)}getRenderRegistry(){return this.constructor.shadowRootOptions.customElementRegistry}attachShadow(e){if(this.#e!==void 0&&`customElementRegistry`in e&&e.customElementRegistry!==this.#e)throw Error(`Conflicting explicit shadow registry options.`);return this.#t=super.attachShadow(this.#e===void 0?e:{...e,customElementRegistry:this.#e})}createRenderRoot(){let e=this.getRenderRegistry(),t=this.shadowRoot,n=t&&`customElementRegistry`in t?t.customElementRegistry:void 0;if(t&&e!==void 0&&e!==(n===void 0?this.ownerDocument?.defaultView?.customElements:n))throw Error(`The explicitly requested render registry conflicts with the existing shadow root.`);let r=t&&n!==void 0?n:e===void 0?Ge(this):e;e!==void 0||t||this.#t||this.renderRoot||this.constructor.shadowRootOptions.customElementRegistry!==void 0||(r=this.#r()??r),r!==void 0&&this.ownerDocument?.defaultView&&(this.renderOptions.creationScope=At(this.ownerDocument,t?this.#i(t,r):r),this.#e=r);try{return super.createRenderRoot()}catch(e){let t=this.shadowRoot??this.#t,n=this.ownerDocument.defaultView,r=this.constructor.elementStyles;if(e.name!==`NotAllowedError`||!t||!n||n.HTMLElement.prototype.isPrototypeOf(this)||!r.every(e=>`cssText`in e))throw e;let i=this.ownerDocument.createElement(`style`);i.textContent=r.map(e=>`cssText`in e?e.cssText:``).join(``);let a=globalThis.litNonce;return a&&(i.nonce=a),t.append(i),this.renderOptions.renderBefore??=t.firstChild,t}}update(e){this.#e===null&&this.renderRoot?.customElementRegistry&&(this.#e=this.renderRoot.customElementRegistry,this.renderOptions.creationScope=At(this.ownerDocument,this.#i(this.renderRoot,this.#e))),super.update(e)}connectedCallback(){qe(this),super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),Je(this)}adoptedCallback(e,t){let n=this.renderRoot??this.shadowRoot??this.#t;if(n){let t=`customElementRegistry`in n?n.customElementRegistry:Ge(this);if(t!==void 0){let r=this.#i(n,t,e);this.#e=t,this.ownerDocument.defaultView&&(this.renderOptions.creationScope=At(this.ownerDocument,r))}}}staticStyles=new Ft(this);static properties={size:{reflect:!0,useDefault:!0,noAccessor:!0,converter:{fromAttribute:Lt,toAttribute:Lt}}};#a=`medium`;get size(){return this.#a}set size(e){let t=this.#a,n=Lt(e);this.#a=n;let r=this.getAttribute(`size`)===n?void 0:Object.assign(Object.create(this.constructor.getPropertyOptions(`size`)),{hasChanged:()=>!0});this.requestUpdate(`size`,t,r)}};function Rt(e,t){return Object.is(e,t)}var M=null,zt=!1,Bt=1,Vt=Symbol(`SIGNAL`);function N(e){let t=M;return M=e,t}function Ht(){return M}function Ut(){return zt}var Wt={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Gt(e){if(zt)throw Error(typeof ngDevMode<`u`&&ngDevMode?`Assertion error: signal read during notification phase`:``);if(M===null)return;M.consumerOnSignalRead(e);let t=M.nextProducerIndex++;P(M),t<M.producerNode.length&&M.producerNode[t]!==e&&nn(M)&&tn(M.producerNode[t],M.producerIndexOfThis[t]),M.producerNode[t]!==e&&(M.producerNode[t]=e,M.producerIndexOfThis[t]=nn(M)?en(e,M,t):0),M.producerLastReadVersion[t]=e.version}function Kt(){Bt++}function qt(e){(e.dirty||e.lastCleanEpoch!==Bt)&&(!e.producerMustRecompute(e)&&!$t(e)?(e.dirty=!1,e.lastCleanEpoch=Bt):(e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Bt))}function Jt(e){if(e.liveConsumerNode===void 0)return;let t=zt;zt=!0;try{for(let t of e.liveConsumerNode)t.dirty||Xt(t)}finally{zt=t}}function Yt(){return M?.consumerAllowSignalWrites!==!1}function Xt(e){e.dirty=!0,Jt(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function Zt(e){return e&&(e.nextProducerIndex=0),N(e)}function Qt(e,t){if(N(t),e&&e.producerNode!==void 0&&e.producerIndexOfThis!==void 0&&e.producerLastReadVersion!==void 0){if(nn(e))for(let t=e.nextProducerIndex;t<e.producerNode.length;t++)tn(e.producerNode[t],e.producerIndexOfThis[t]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function $t(e){P(e);for(let t=0;t<e.producerNode.length;t++){let n=e.producerNode[t],r=e.producerLastReadVersion[t];if(r!==n.version||(qt(n),r!==n.version))return!0}return!1}function en(e,t,n){if(rn(e),P(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)e.producerIndexOfThis[t]=en(e.producerNode[t],e,t)}return e.liveConsumerIndexOfThis.push(n),e.liveConsumerNode.push(t)-1}function tn(e,t){if(rn(e),P(e),typeof ngDevMode<`u`&&ngDevMode&&t>=e.liveConsumerNode.length)throw Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)tn(e.producerNode[t],e.producerIndexOfThis[t])}let n=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[n],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[n],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){let n=e.liveConsumerIndexOfThis[t],r=e.liveConsumerNode[t];P(r),r.producerIndexOfThis[n]=t}}function nn(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function P(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function rn(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function an(e){if(qt(e),Gt(e),e.value===ln)throw e.error;return e.value}function on(e){let t=Object.create(un);t.computation=e;let n=()=>an(t);return n[Vt]=t,n}var sn=Symbol(`UNSET`),cn=Symbol(`COMPUTING`),ln=Symbol(`ERRORED`),un={...Wt,value:sn,dirty:!0,error:null,equal:Rt,producerMustRecompute(e){return e.value===sn||e.value===cn},producerRecomputeValue(e){if(e.value===cn)throw Error(`Detected cycle in computations.`);let t=e.value;e.value=cn;let n=Zt(e),r,i=!1;try{r=e.computation.call(e.wrapper),i=t!==sn&&t!==ln&&e.equal.call(e.wrapper,t,r)}catch(t){r=ln,e.error=t}finally{Qt(e,n)}i?e.value=t:(e.value=r,e.version++)}};function dn(){throw Error()}var fn=dn;function pn(){fn()}function mn(e){let t=Object.create(_n);t.value=e;let n=()=>(Gt(t),t.value);return n[Vt]=t,n}function hn(){return Gt(this),this.value}function gn(e,t){Yt()||pn(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,vn(e))}var _n={...Wt,equal:Rt,value:void 0};function vn(e){e.version++,Kt(),Jt(e)}var F=Symbol(`node`),I;(e=>{class t{[F];#e(){}static{e.isState=e=>typeof e==`object`&&#e in e}constructor(t,n={}){let r=mn(t)[Vt];if(this[F]=r,r.wrapper=this,n){let t=n.equals;t&&(r.equal=t),r.watched=n[e.subtle.watched],r.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.get`);return hn.call(this[F])}set(t){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.set`);if(Ut())throw Error(`Writes to signals not permitted during Watcher callback`);gn(this[F],t)}}e.State=t;class n{[F];#e(){}static{e.isComputed=e=>typeof e==`object`&&#e in e}constructor(t,n){let r=on(t)[Vt];if(r.consumerAllowSignalWrites=!0,this[F]=r,r.wrapper=this,n){let t=n.equals;t&&(r.equal=t),r.watched=n[e.subtle.watched],r.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw TypeError(`Wrong receiver type for Signal.Computed.prototype.get`);return an(this[F])}}e.Computed=n,(t=>{t.untrack=function(e){let t,n=null;try{n=N(null),t=e()}finally{N(n)}return t},t.introspectSources=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called introspectSources without a Computed or Watcher argument`);return t[F].producerNode?.map(e=>e.wrapper)??[]},t.introspectSinks=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called introspectSinks without a Signal argument`);return t[F].liveConsumerNode?.map(e=>e.wrapper)??[]},t.hasSinks=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called hasSinks without a Signal argument`);let n=t[F].liveConsumerNode;return n?n.length>0:!1},t.hasSources=function(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called hasSources without a Computed or Watcher argument`);let n=t[F].producerNode;return n?n.length>0:!1};class n{[F];#e(){}static{e.isWatcher=e=>#e in e}constructor(e){let t=Object.create(Wt);t.wrapper=this,t.consumerMarkedDirty=e,t.consumerIsAlwaysLive=!0,t.consumerAllowSignalWrites=!1,t.producerNode=[],this[F]=t}#t(t){for(let n of t)if(!(0,e.isComputed)(n)&&!(0,e.isState)(n))throw TypeError(`Called watch/unwatch without a Computed or State argument`)}watch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);this.#t(t);let n=this[F];n.dirty=!1;let r=N(n);for(let e of t)Gt(e[F]);N(r)}unwatch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);this.#t(t);let n=this[F];P(n);for(let e=n.producerNode.length-1;e>=0;e--)if(t.includes(n.producerNode[e].wrapper)){tn(n.producerNode[e],n.producerIndexOfThis[e]);let t=n.producerNode.length-1;if(n.producerNode[e]=n.producerNode[t],n.producerIndexOfThis[e]=n.producerIndexOfThis[t],n.producerNode.length--,n.producerIndexOfThis.length--,n.nextProducerIndex--,e<n.producerNode.length){let t=n.producerIndexOfThis[e],r=n.producerNode[e];rn(r),r.liveConsumerIndexOfThis[t]=e}}}getPending(){if(!(0,e.isWatcher)(this))throw TypeError(`Called getPending without Watcher receiver`);return this[F].producerNode.filter(e=>e.dirty).map(e=>e.wrapper)}}t.Watcher=n,t.currentComputed=function(){return Ht()?.wrapper},t.watched=Symbol(`watched`),t.unwatched=Symbol(`unwatched`)})(e.subtle||={})})(I||={});function yn(e,t={}){let n=t.normalize??(e=>e),r=t.equals??Object.is,i=n(e),a=new I.State(Object.freeze({value:i,revision:0})),o=e=>{let t=n(e),i=a.get();return!r(i.value,t)&&(a.set(Object.freeze({value:t,revision:i.revision+1})),!0)};return{value:new I.Computed(()=>a.get().value),view:new I.Computed(()=>a.get()),set:o,reset:()=>o(i)}}function bn(e=[],{multiple:t=!1}={}){let n=(e,t)=>e===t||Object.is(e,t),r=yn(e,{normalize:e=>{let n=[...new Set(e)];if(!t&&n.length>1)throw RangeError(`Single selection accepts at most one key.`);return Object.freeze(n)},equals:(e,t)=>e.length===t.length&&e.every((e,r)=>n(e,t[r]))});return{selected:r.value,view:new I.Computed(()=>{let{value:e,revision:t}=r.view.get();return Object.freeze({selected:e,revision:t})}),setSelected:r.set,toggle:e=>{let i=r.value.get();return r.set(i.includes(e)?i.filter(t=>!n(t,e)):t?[...i,e]:[e])},selectOnly:e=>r.set([e]),clear:()=>r.set([]),has:e=>r.value.get().includes(e),reset:r.reset}}var xn=new WeakMap;function Sn(e,t,n,r){return new((e.ownerDocument?.defaultView?.CustomEvent)??globalThis.CustomEvent)(t,{detail:n,bubbles:!0,composed:!0,cancelable:r})}function L(e,t,n={}){if(Object.is(t.previous,t.proposed))return`unchanged`;let r=Object.freeze({...n.extraDetail,previous:t.previous,proposed:t.proposed,reason:t.reason}),i=Sn(e,n.eventName??`en-change`,r,!0),a={authorRevision:t.getRevision(),acceptedEpoch:xn.get(e)?.acceptedEpoch??0},o=xn.get(e);o||(o={acceptedEpoch:0,frames:[]},xn.set(e,o));let s=o;s.frames.push(a);let c=!1,l=()=>s.frames[s.frames.length-1]===a&&t.getRevision()===a.authorRevision&&s.acceptedEpoch===a.acceptedEpoch,u=()=>{c=!0,t.rollback(t.previous)};try{if(t.stage(t.proposed),!l())return c=!0,`superseded`;let n=e.dispatchEvent(i);if(!l())return c=!0,`superseded`;if(!n)return u(),`canceled`;let r=t.canCommit?.(t.proposed)??!0;if(r||i.preventDefault(),!l())return c=!0,`superseded`;if(!r)return u(),`canceled`;s.acceptedEpoch+=1;let o=s.acceptedEpoch;return c=!0,t.commit?.(t.proposed),t.getRevision()!==a.authorRevision||s.acceptedEpoch!==o?`superseded`:`committed`}catch(e){if(!c&&l())try{u()}catch(t){throw AggregateError([e,t],`Change transaction and its rollback both failed.`)}throw e}finally{s.frames.pop(),s.frames.length===0&&xn.delete(e)}}function Cn(e,t){e.dispatchEvent(Sn(e,`en-input`,Object.freeze({...t}),!1))}var wn={active:!1,lastError:null},Tn=class{original;name=`ReactionError`;constructor(e){this.original=e}},En=(e,t,n=Object.is)=>{let r=new I.Computed(e,{equals:n}),i=r.get(),a=async()=>{if(await 0,a===void 0)return;let e=r.get();if(!n(e,i))try{t(e,i)}catch(e){if(wn)console.error(e),wn.lastError=e;else throw new Tn(e)}finally{i=e}o.watch()},o=new I.subtle.Watcher(()=>a?.());return o.watch(r),()=>{o.unwatch(r),a=void 0}},Dn=class{#e;#t;#n;#r=0;#i=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get snapshot(){return this.#t()}hostConnected(){if(this.#i)return;this.#n?.();let e=++this.#r;this.#n=En(this.#t,()=>{!this.#i&&e===this.#r&&this.#e.requestUpdate()}),this.#e.requestUpdate()}hostDisconnected(){++this.#r,this.#n?.(),this.#n=void 0}dispose(){this.#i=!0,this.hostDisconnected(),this.#e.removeController(this)}},On=Object.freeze({"--en-border-invalid-width":`2px`,"--en-border-width":`1px`,"--en-calendar-hover-opacity":`0.1`,"--en-calendar-pressed-opacity":`0.16`,"--en-palette-accent":`rgb(36 87 214 / 1)`,"--en-palette-action":`rgb(36 87 214 / 1)`,"--en-color-action":`rgb(36 87 214 / 1)`,"--en-palette-surface":`rgb(255 255 255 / 1)`,"--en-color-surface":`rgb(255 255 255 / 1)`,"--en-color-accent-border":`rgb(181.65277272 203.4391786 246.40882708 / 1)`,"--en-color-accent-subtle":`rgb(227.10943415 235.68356672 252.33563096 / 1)`,"--en-palette-emphasis":`rgb(0 0 0 / 1)`,"--en-color-action-hover":`rgb(31.04856826 77.00062118 191.430243 / 1)`,"--en-color-action-pressed":`rgb(26.20372458 67.21650774 169.34637937 / 1)`,"--en-color-action-text":`rgb(36 87 214 / 1)`,"--en-palette-boundary":`rgb(123 135 152 / 1)`,"--en-color-boundary":`rgb(123 135 152 / 1)`,"--en-color-brand":`rgb(36 87 214 / 1)`,"--en-palette-canvas":`rgb(247 248 250 / 1)`,"--en-color-canvas":`rgb(247 248 250 / 1)`,"--en-palette-danger-text":`rgb(180 35 24 / 1)`,"--en-color-danger-text":`rgb(180 35 24 / 1)`,"--en-palette-focus":`rgb(36 87 214 / 1)`,"--en-color-focus":`rgb(36 87 214 / 1)`,"--en-color-focus-halo":`rgb(36 87 214 / 1)`,"--en-palette-line":`rgb(214 220 228 / 1)`,"--en-color-line":`rgb(214 220 228 / 1)`,"--en-color-link":`rgb(36 87 214 / 1)`,"--en-palette-foreground-dark":`rgb(16 27 57 / 1)`,"--en-palette-foreground-light":`rgb(255 255 255 / 1)`,"--en-color-on-action":`rgb(255 255 255 / 1)`,"--en-color-on-brand":`rgb(255 255 255 / 1)`,"--en-color-scrim":`rgb(0 0 0 / 0.45)`,"--en-palette-selected":`rgb(231 238 255 / 1)`,"--en-color-selected":`rgb(231 238 255 / 1)`,"--en-palette-success-text":`rgb(20 108 67 / 1)`,"--en-color-success-text":`rgb(20 108 67 / 1)`,"--en-palette-surface-raised":`rgb(255 255 255 / 1)`,"--en-color-surface-raised":`rgb(255 255 255 / 1)`,"--en-palette-surface-subtle":`rgb(238 241 245 / 1)`,"--en-color-surface-subtle":`rgb(238 241 245 / 1)`,"--en-palette-text":`rgb(27 31 36 / 1)`,"--en-color-text":`rgb(27 31 36 / 1)`,"--en-palette-text-muted":`rgb(86 97 113 / 1)`,"--en-color-text-muted":`rgb(86 97 113 / 1)`,"--en-palette-warning-text":`rgb(138 75 5 / 1)`,"--en-color-warning-text":`rgb(138 75 5 / 1)`,"--en-duration-press":`80ms`,"--en-motion-press-offset":`0px`,"--en-motion-press-scale":`1`,"--en-shadow-none":`0px 0px 0px 0px rgb(0 0 0 / 0)`,"--en-duration-release":`80ms`,"--en-rhythm-base":`0.25rem`,"--en-space-3":`0.75rem`,"--en-space-4":`1rem`,"--en-radius-container":`1rem`,"--en-focus-halo-width":`0px`,"--en-focus-offset":`2px`,"--en-focus-width":`2px`,"--en-space-control-inline":`0.75rem`,"--en-radius-control":`0.5rem`,"--en-size-icon":`1.125rem`,"--en-space-12":`3rem`,"--en-space-2":`0.5rem`,"--en-space-6":`1.5rem`,"--en-size-control-min":`2.5rem`,"--en-duration-immediate":`0ms`,"--en-duration-enter":`0ms`,"--en-ease-standard":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-duration-exit":`0ms`,"--en-ease-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-space-0-5":`0.125rem`,"--en-space-1":`0.25rem`,"--en-space-1-5":`0.375rem`,"--en-space-8":`2rem`,"--en-focus-accent-width":`0px`,"--en-layout-form-max":`28rem`,"--en-layout-panel-preferred":`20rem`,"--en-size-navigation-indicator":`0px`,"--en-space-0":`0rem`,"--en-shadow-overlay":`0px 4px 16px 0px rgb(0 0 0 / 0.18)`,"--en-space-control-block":`0.375rem`,"--en-focus-inset-offset":`-2px`,"--en-font-ui-weight":`400`,"--en-font-label-strong-weight":`600`,"--en-space-actions":`0.375rem`,"--en-space-panel":`1.5rem`,"--en-size-switch-block":`1.5rem`,"--en-size-switch-inline":`2.5rem`,"--en-size-switch-thumb":`1rem`,"--en-duration-fast":`120ms`,"--en-duration-focus-enter":`0ms`,"--en-duration-focus-exit":`0ms`,"--en-duration-regular":`180ms`,"--en-duration-slow":`240ms`,"--en-duration-spin":`800ms`,"--en-ease-focus-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-focus-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-focus-scroll-margin-block":`1rem`,"--en-focus-scroll-margin-inline":`1rem`,"--en-font-body-family":`system-ui, sans-serif`,"--en-font-body-line-height":`1.5`,"--en-font-body-size":`1rem`,"--en-size-type-scale-large":`1.125`,"--en-font-body-size-large":`1.125rem`,"--en-size-type-scale-medium":`1`,"--en-font-body-size-medium":`1rem`,"--en-size-type-scale-small":`0.9375`,"--en-font-body-size-small":`0.9375rem`,"--en-font-body-style":`normal`,"--en-font-body-tracking":`0px`,"--en-font-body-weight":`400`,"--en-font-code-family":`ui-monospace, monospace`,"--en-font-data-family":`system-ui, sans-serif`,"--en-font-data-line-height":`1.5`,"--en-font-data-size":`0.875rem`,"--en-font-data-size-large":`0.984375rem`,"--en-font-data-size-medium":`0.875rem`,"--en-font-data-size-small":`0.8203125rem`,"--en-font-data-style":`normal`,"--en-font-data-tracking":`0px`,"--en-font-data-weight":`400`,"--en-font-heading-large-family":`system-ui, sans-serif`,"--en-font-heading-large-line-height":`1.2`,"--en-font-heading-large-size":`2rem`,"--en-font-heading-large-size-large":`2.25rem`,"--en-font-heading-large-size-medium":`2rem`,"--en-font-heading-large-size-small":`1.875rem`,"--en-font-heading-large-style":`normal`,"--en-font-heading-large-tracking":`0px`,"--en-font-heading-large-weight":`600`,"--en-font-heading-medium-family":`system-ui, sans-serif`,"--en-font-heading-medium-line-height":`1.3`,"--en-font-heading-medium-size":`1.5rem`,"--en-font-heading-medium-size-large":`1.6875rem`,"--en-font-heading-medium-size-medium":`1.5rem`,"--en-font-heading-medium-size-small":`1.40625rem`,"--en-font-heading-medium-style":`normal`,"--en-font-heading-medium-tracking":`0px`,"--en-font-heading-medium-weight":`600`,"--en-font-heading-small-family":`system-ui, sans-serif`,"--en-font-heading-small-line-height":`1.4`,"--en-font-heading-small-size":`1.125rem`,"--en-font-heading-small-size-large":`1.265625rem`,"--en-font-heading-small-size-medium":`1.125rem`,"--en-font-heading-small-size-small":`1.0546875rem`,"--en-font-heading-small-style":`normal`,"--en-font-heading-small-tracking":`0px`,"--en-font-heading-small-weight":`600`,"--en-font-ui-family":`system-ui, sans-serif`,"--en-font-input-family":`system-ui, sans-serif`,"--en-font-ui-line-height":`1.5`,"--en-font-input-line-height":`1.5`,"--en-font-ui-size":`1rem`,"--en-font-input-size":`1rem`,"--en-font-input-size-large":`1.125rem`,"--en-font-input-size-medium":`1rem`,"--en-font-input-size-small":`1rem`,"--en-font-ui-style":`normal`,"--en-font-input-style":`normal`,"--en-font-ui-tracking":`0px`,"--en-font-input-tracking":`0px`,"--en-font-input-weight":`400`,"--en-font-label-strong-family":`system-ui, sans-serif`,"--en-font-label-strong-line-height":`1.5`,"--en-font-label-strong-size":`1rem`,"--en-font-label-strong-style":`normal`,"--en-font-label-strong-tracking":`0px`,"--en-font-metadata-family":`system-ui, sans-serif`,"--en-font-metadata-line-height":`1.5`,"--en-font-metadata-size":`0.8125rem`,"--en-font-metadata-size-large":`0.9140625rem`,"--en-font-metadata-size-medium":`0.8125rem`,"--en-font-metadata-size-small":`0.8125rem`,"--en-font-metadata-style":`normal`,"--en-font-metadata-tracking":`0px`,"--en-font-metadata-weight":`400`,"--en-font-ui-size-large":`1.125rem`,"--en-font-ui-size-medium":`1rem`,"--en-font-ui-size-small":`1rem`,"--en-layout-article-max":`48rem`,"--en-layout-dialog-collapse":`48rem`,"--en-size-scale-large":`1.25`,"--en-layout-form-max-large":`35rem`,"--en-size-scale-medium":`1`,"--en-layout-form-max-medium":`28rem`,"--en-size-scale-small":`0.875`,"--en-layout-form-max-small":`24.5rem`,"--en-layout-panel-preferred-large":`25rem`,"--en-layout-panel-preferred-medium":`20rem`,"--en-layout-panel-preferred-small":`17.5rem`,"--en-layout-prose-max":`66ch`,"--en-motion-surface-offset":`0px`,"--en-motion-surface-scale":`1`,"--en-palette-on-action":`rgb(255 255 255 / 1)`,"--en-radius-choice":`2px`,"--en-radius-choice-large":`2.5px`,"--en-radius-choice-medium":`2px`,"--en-radius-choice-small":`1.75px`,"--en-radius-container-large":`1.25rem`,"--en-radius-container-medium":`1rem`,"--en-radius-container-small":`0.875rem`,"--en-radius-control-large":`0.625rem`,"--en-radius-control-medium":`0.5rem`,"--en-radius-control-small":`0.4375rem`,"--en-radius-dialog":`1.25rem`,"--en-radius-dialog-large":`1.5625rem`,"--en-radius-dialog-medium":`1.25rem`,"--en-radius-dialog-small":`1.09375rem`,"--en-radius-pill":`9999px`,"--en-shadow-dialog":`0px 12px 40px 0px rgb(0 0 0 / 0.18)`,"--en-size-avatar":`2.5rem`,"--en-size-avatar-large":`3.125rem`,"--en-size-avatar-medium":`2.5rem`,"--en-size-avatar-small":`2.1875rem`,"--en-size-choice-dot":`8px`,"--en-size-choice-dot-large":`10px`,"--en-size-choice-dot-medium":`8px`,"--en-size-choice-dot-small":`7px`,"--en-size-choice-mark-block":`10px`,"--en-size-choice-mark-block-large":`12.5px`,"--en-size-choice-mark-block-medium":`10px`,"--en-size-choice-mark-block-small":`8.75px`,"--en-size-choice-mark-inline":`6px`,"--en-size-choice-mark-inline-large":`7.5px`,"--en-size-choice-mark-inline-medium":`6px`,"--en-size-choice-mark-inline-small":`5.25px`,"--en-size-choice-mark-stroke":`2px`,"--en-size-control-large":`3.125rem`,"--en-size-control-medium":`2.5rem`,"--en-size-control-small":`2.1875rem`,"--en-size-icon-large":`1.40625rem`,"--en-size-icon-medium":`1.125rem`,"--en-size-icon-small":`0.984375rem`,"--en-size-icon-stroke":`1.5px`,"--en-size-progress":`0.5rem`,"--en-size-progress-large":`0.625rem`,"--en-size-progress-medium":`0.5rem`,"--en-size-progress-small":`0.4375rem`,"--en-size-quote-border":`2px`,"--en-size-range-length":`12rem`,"--en-size-range-track":`4px`,"--en-size-range-track-large":`5px`,"--en-size-range-track-medium":`4px`,"--en-size-range-track-small":`3.5px`,"--en-size-skeleton-line":`1rem`,"--en-size-skeleton-line-large":`1.25rem`,"--en-size-skeleton-line-medium":`1rem`,"--en-size-skeleton-line-small":`0.875rem`,"--en-size-spinner":`1.25rem`,"--en-size-spinner-large":`1.5625rem`,"--en-size-spinner-medium":`1.25rem`,"--en-size-spinner-small":`1.09375rem`,"--en-size-spinner-stroke":`2px`,"--en-size-target-min":`24px`,"--en-size-splitter":`24px`,"--en-size-splitter-large":`30px`,"--en-size-splitter-medium":`24px`,"--en-size-splitter-small":`21px`,"--en-size-swatch":`4rem`,"--en-size-swatch-large":`5rem`,"--en-size-swatch-medium":`4rem`,"--en-size-swatch-small":`3.5rem`,"--en-size-switch-block-large":`1.875rem`,"--en-size-switch-block-medium":`1.5rem`,"--en-size-switch-block-small":`1.3125rem`,"--en-size-switch-inline-large":`3.125rem`,"--en-size-switch-inline-medium":`2.5rem`,"--en-size-switch-inline-small":`2.1875rem`,"--en-size-switch-thumb-large":`1.25rem`,"--en-size-switch-thumb-medium":`1rem`,"--en-size-switch-thumb-small":`0.875rem`,"--en-size-tab-indicator":`2px`,"--en-size-target-touch":`2.75rem`,"--en-space-16":`4rem`,"--en-space-2-5":`0.625rem`,"--en-space-5":`1.25rem`,"--en-space-actions-large":`0.46875rem`,"--en-space-actions-medium":`0.375rem`,"--en-space-actions-small":`0.328125rem`,"--en-space-badge-block":`0.125rem`,"--en-space-badge-block-large":`0.15625rem`,"--en-space-badge-block-medium":`0.125rem`,"--en-space-badge-block-small":`0.109375rem`,"--en-space-badge-inline":`0.5rem`,"--en-space-badge-inline-large":`0.625rem`,"--en-space-badge-inline-medium":`0.5rem`,"--en-space-badge-inline-small":`0.4375rem`,"--en-space-control-block-large":`0.46875rem`,"--en-space-control-block-medium":`0.375rem`,"--en-space-control-block-small":`0.328125rem`,"--en-space-control-description":`0.375rem`,"--en-space-control-description-large":`0.46875rem`,"--en-space-control-description-medium":`0.375rem`,"--en-space-control-description-small":`0.328125rem`,"--en-space-control-inline-large":`0.9375rem`,"--en-space-control-inline-medium":`0.75rem`,"--en-space-control-inline-small":`0.65625rem`,"--en-space-fields":`1.5rem`,"--en-space-fields-large":`1.875rem`,"--en-space-fields-medium":`1.5rem`,"--en-space-fields-small":`1.3125rem`,"--en-space-icon-label":`0.5rem`,"--en-space-icon-label-large":`0.625rem`,"--en-space-icon-label-medium":`0.5rem`,"--en-space-icon-label-small":`0.4375rem`,"--en-space-label-control":`0.5rem`,"--en-space-label-control-large":`0.625rem`,"--en-space-label-control-medium":`0.5rem`,"--en-space-label-control-small":`0.4375rem`,"--en-space-panel-large":`1.875rem`,"--en-space-panel-medium":`1.5rem`,"--en-space-panel-small":`1.3125rem`,"--en-space-rows":`0.75rem`,"--en-space-rows-large":`0.9375rem`,"--en-space-rows-medium":`0.75rem`,"--en-space-rows-small":`0.65625rem`,"--en-space-sections":`2rem`,"--en-space-sections-large":`2.5rem`,"--en-space-sections-medium":`2rem`,"--en-space-sections-small":`1.75rem`,"--en-space-switch-inset":`0.1875rem`,"--en-space-switch-inset-large":`0.234375rem`,"--en-space-switch-inset-medium":`0.1875rem`,"--en-space-switch-inset-small":`0.1640625rem`});function kn(e){if(!Object.hasOwn(On,e))throw RangeError(`Unknown token `+e);return On[e]}var An=Object.freeze([`small`,`medium`,`large`]);Object.freeze({small:.875,medium:1,large:1.25}),Object.freeze({small:.9375,medium:1,large:1.125});var jn=Object.freeze({"size.control":`size.control-min`,"size.icon":`size.icon`,"size.avatar":`size.avatar`,"size.swatch":`size.swatch`,"size.spinner":`size.spinner`,"size.progress":`size.progress`,"size.skeleton-line":`size.skeleton-line`,"size.splitter":`size.splitter`,"size.switch-inline":`size.switch-inline`,"size.switch-block":`size.switch-block`,"size.switch-thumb":`size.switch-thumb`,"size.choice-mark-inline":`size.choice-mark-inline`,"size.choice-mark-block":`size.choice-mark-block`,"size.choice-dot":`size.choice-dot`,"size.range-track":`size.range-track`,"space.switch-inset":`space.switch-inset`,"space.control-inline":`space.control-inline`,"space.control-block":`space.control-block`,"space.panel":`space.panel`,"space.rows":`space.rows`,"space.actions":`space.actions`,"space.fields":`space.fields`,"space.sections":`space.sections`,"space.icon-label":`space.icon-label`,"space.label-control":`space.label-control`,"space.control-description":`space.control-description`,"space.badge-inline":`space.badge-inline`,"space.badge-block":`space.badge-block`,"radius.control":`radius.control`,"radius.container":`radius.container`,"radius.dialog":`radius.dialog`,"radius.choice":`radius.choice`,"layout.form-max":`layout.form-max`,"layout.panel-preferred":`layout.panel-preferred`,"font.ui.size":`font.ui.size`,"font.input.size":`font.input.size`,"font.data.size":`font.data.size`,"font.metadata.size":`font.metadata.size`,"font.body.size":`font.body.size`,"font.heading-small.size":`font.heading-small.size`,"font.heading-medium.size":`font.heading-medium.size`,"font.heading-large.size":`font.heading-large.size`}),Mn=Object.freeze(Object.entries(jn).map(([e,t])=>Object.freeze({role:`--en-${e.replaceAll(`.`,`-`)}`,base:`--en-${t.replaceAll(`.`,`-`)}`,variants:Object.freeze(Object.fromEntries(An.map(t=>[t,`--en-${e.replaceAll(`.`,`-`)}-${t}`])))})));function Nn(e){let t=kn(e);if(!t)throw Error(`Missing stylesheet token default: ${e}`);return`var(${e}, ${t})`}var Pn=new Map(Mn.map(({base:e,role:t})=>[e,`--_en-sized-${t.slice(5)}`]));function Fn(e){let t=Nn(e),n=Pn.get(e);return n?`var(${n}, ${t})`:t}function In(e){return at(Nn(e))}function R(e){return at(Fn(e))}function z(e,t){return O`var(${at(e)}, ${t})`}var Ln=O`scale var(--_en-press-duration, 0ms) ${R(`--en-ease-standard`)}, translate var(--_en-press-duration, 0ms) ${R(`--en-ease-standard`)}`;function Rn(e,t,n){return O`
    ${e} { --_en-press-duration: clamp(0ms, ${n.release}, 200ms); }
    ${t} { scale: clamp(.9, ${n.scale}, 1); translate: 0 clamp(-2px, ${n.offset}, 2px); --_en-press-duration: clamp(0ms, ${n.press}, 200ms); }
    :host([data-press='none']) ${e} { scale: none !important; translate: none !important; }
    @media (prefers-reduced-motion: reduce) { ${e} { scale: none !important; translate: none !important; transition: none !important; } }
  `}function B(e,t,n){return O`
    ${e} { --_en-press-shadow: 0 0 0 0 transparent; box-shadow: var(--_en-press-shadow); transition: ${Ln}; }
    ${t} { ${n.paint} --_en-press-shadow: ${n.shadow}; }
    ${Rn(e,t,n)}
    @media (forced-colors: active) { ${t} { background-color: Highlight; color: HighlightText; box-shadow: none; } }
  `}function zn(e,t,n){return e?z(`--en-${e}-focus-${t}`,n):n}function Bn(e){let t=zn(e.family,`width`,R(`--en-focus-width`));return{width:t,offset:zn(e.family,`offset`,e.inset?O`calc(0px - ${t})`:R(`--en-focus-offset`)),color:zn(e.family,`color`,R(`--en-color-focus`)),haloWidth:e.halo===!1?O`0px`:zn(e.family,`halo-width`,R(`--en-focus-halo-width`)),haloColor:zn(e.family,`halo-color`,R(`--en-color-focus-halo`))}}function V(e={}){let t=Bn(e);return O`max(0px, calc(${t.width} + ${t.offset}), ${t.haloWidth})`}var Vn=O`max(${V()}, ${V({family:`button`})}, ${V({family:`input`})}, ${V({family:`option`,inset:!0})}, ${V({family:`overlay`})})`;function Hn(e,t={}){return O`${e} {
    scroll-margin-block: max(${R(`--en-focus-scroll-margin-block`)}, ${V(t)});
    scroll-margin-inline: max(${R(`--en-focus-scroll-margin-inline`)}, ${V(t)});
  }`}function H(e,t={}){return Un(O`${e}:focus-visible`,{...t,restSelector:t.restSelector??e})}function Un(e,t={}){let n=Bn(t),r=t.restSelector,i=r&&t.halo!==!1,a=t.baseShadow??O`var(--_en-press-shadow, 0 0 0 0 transparent)`,o=O`${t.baseTransitions??Ln},`;return O`
    ${r?Hn(r,t):O``}
    ${i?O`${r} {
      box-shadow: 0 0 0 0 ${n.haloColor}, ${a};
      transition: ${o} box-shadow ${R(`--en-duration-focus-exit`)} ${R(`--en-ease-focus-exit`)};
    }`:O``}
    ${e} {
      outline: ${n.width} solid ${n.color};
      outline-offset: ${n.offset};
      box-shadow: 0 0 0 ${n.haloWidth} ${n.haloColor}, ${a};
      ${i?O`transition: ${o} box-shadow ${R(`--en-duration-focus-enter`)} ${R(`--en-ease-focus-enter`)};`:O``}
    }
    ${i?O`@media (prefers-reduced-motion: reduce) {
      ${r}, ${e} { transition: none; }
    }`:O``}
    @media (forced-colors: active) {
      ${e} { outline-color: Highlight; box-shadow: none; }
      ${i?O`${r}, ${e} { box-shadow: none; transition: none; }`:O``}
    }
  `}function U(e){let t=Mn.filter(({role:t})=>e.cssText.includes(`var(--_en-sized-${t.slice(5)},`)).map(({role:e,variants:t})=>`--_en-sized-${e.slice(5)}: calc(${In(t.small).cssText} * var(--_en-size-small, 0) + ${In(t.medium).cssText} * var(--_en-size-medium, 1) + ${In(t.large).cssText} * var(--_en-size-large, 0));`).join(`
`);return t?O`:host, .en-foundation { ${at(t)} } ${e}`:e}var Wn=U(O`.en-body, .en-prose, .en-heading-small, .en-heading-medium, .en-heading-large, .en-metadata, .en-data {
  margin: 0;
  overflow-wrap: break-word;
}
.en-body, .en-prose {
  color: var(--en-color-text, rgb(27 31 36 / 1));
    font: var(--en-font-body-weight, 400) var(--_en-sized-font-body-size, var(--en-font-body-size, 1rem)) / var(--en-font-body-line-height, 1.5) var(--en-font-body-family, system-ui, sans-serif);
  font-style: var(--en-font-body-style, normal);
  letter-spacing: var(--en-font-body-tracking, 0px);
}
.en-prose {
  max-inline-size: var(--en-prose-max-inline-size, var(--en-layout-prose-max, 66ch));
}
.en-prose :where(p, ul, ol, dl, blockquote) { margin-block: 0 var(--en-space-4, 1rem); }
.en-prose :where(ul, ol) { padding-inline-start: var(--en-space-6, 1.5rem); }
.en-heading-small {
    font: var(--en-font-heading-small-weight, 600) var(--_en-sized-font-heading-small-size, var(--en-font-heading-small-size, 1.125rem)) / var(--en-font-heading-small-line-height, 1.4) var(--en-font-heading-small-family, system-ui, sans-serif);
  font-style: var(--en-font-heading-small-style, normal);
  letter-spacing: var(--en-font-heading-small-tracking, 0px);
}
.en-heading-medium {
    font: var(--en-font-heading-medium-weight, 600) var(--_en-sized-font-heading-medium-size, var(--en-font-heading-medium-size, 1.5rem)) / var(--en-font-heading-medium-line-height, 1.3) var(--en-font-heading-medium-family, system-ui, sans-serif);
  font-style: var(--en-font-heading-medium-style, normal);
  letter-spacing: var(--en-font-heading-medium-tracking, 0px);
}
.en-heading-large {
    font: var(--en-font-heading-large-weight, 600) var(--_en-sized-font-heading-large-size, var(--en-font-heading-large-size, 2rem)) / var(--en-font-heading-large-line-height, 1.2) var(--en-font-heading-large-family, system-ui, sans-serif);
  font-style: var(--en-font-heading-large-style, normal);
  letter-spacing: var(--en-font-heading-large-tracking, 0px);
}
.en-metadata {
  color: var(--en-color-text-muted, rgb(86 97 113 / 1));
    font: var(--en-font-metadata-weight, 400) var(--_en-sized-font-metadata-size, var(--en-font-metadata-size, 0.8125rem)) / var(--en-font-metadata-line-height, 1.5) var(--en-font-metadata-family, system-ui, sans-serif);
  font-style: var(--en-font-metadata-style, normal);
  letter-spacing: var(--en-font-metadata-tracking, 0px);
}
.en-data {
    font: var(--en-font-data-weight, 400) var(--_en-sized-font-data-size, var(--en-font-data-size, 0.875rem)) / var(--en-font-data-line-height, 1.5) var(--en-font-data-family, system-ui, sans-serif);
  font-style: var(--en-font-data-style, normal);
  letter-spacing: var(--en-font-data-tracking, 0px);
  font-variant-numeric: tabular-nums;
}
`),Gn=O`:host { display: block; min-inline-size: 0; }`,Kn=O`:host { display: inline-block; vertical-align: middle; max-inline-size: 100%; }`,qn=O`:host { display: inline-flex; align-items: center; justify-content: center; color: inherit; line-height: 0; vertical-align: middle; }`,W=U(O`
  ${O`
  :host, .en-foundation { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='inherit']), .en-foundation[data-size='inherit'] { --_en-size-small: inherit; --_en-size-medium: inherit; --_en-size-large: inherit; }
  :host([size='small']), .en-foundation[data-size='small'] { --_en-size-small: 1; --_en-size-medium: 0; --_en-size-large: 0; }
  :host([size='medium']), .en-foundation[data-size='medium'] { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='large']), .en-foundation[data-size='large'] { --_en-size-small: 0; --_en-size-medium: 0; --_en-size-large: 1; }
`}
  :host, .en-foundation {
    box-sizing: border-box;
    color: ${R(`--en-color-text`)};
    font-family: ${R(`--en-font-ui-family`)};
    font-style: ${R(`--en-font-ui-style`)};
    letter-spacing: ${R(`--en-font-ui-tracking`)};
    font-size: ${R(`--en-font-ui-size`)};
    font-weight: ${R(`--en-font-ui-weight`)};
    line-height: ${R(`--en-font-ui-line-height`)};
    text-align: start;
  }
  :host *, :host *::before, :host *::after,
  .en-foundation *, .en-foundation *::before, .en-foundation *::after { box-sizing: border-box; }
  :host([hidden]), :host [hidden], .en-foundation [hidden] { display: none !important; }
  :host :where(button, input, textarea, select), .en-foundation :where(button, input, textarea, select) {
    font: inherit;
    letter-spacing: inherit;
    word-spacing: inherit;
  }
  ${Hn(O`:where(:host([tabindex]), .en-foundation[tabindex]),
    :where(:host, .en-foundation) :where(button, input, textarea, select, a[href], [tabindex])`)}
  :host(:focus-visible), .en-foundation:focus-visible {
    outline: ${R(`--en-focus-width`)} solid ${R(`--en-color-focus`)};
    outline-offset: ${R(`--en-focus-offset`)};
  }
  .en-sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .en-break { overflow-wrap: anywhere; }
  .en-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (forced-colors: active) {
    :host, .en-foundation { color: CanvasText; }
    :host(:focus-visible), .en-foundation:focus-visible { outline-color: Highlight; }
  }
`),G={segmented:{scale:O`var(--en-segmented-pressed-scale, 1)`,offset:O`var(--en-segmented-pressed-offset, 0px)`,press:O`var(--en-segmented-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-segmented-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-segmented-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-segmented-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-segmented-pressed-color, ${R(`--en-color-text`)}); border-color: var(--en-segmented-pressed-border-color, ${R(`--en-color-boundary`)});`},accordion:{scale:O`var(--en-accordion-pressed-scale, 1)`,offset:O`var(--en-accordion-pressed-offset, 0px)`,press:O`var(--en-accordion-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-accordion-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-accordion-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-accordion-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-accordion-pressed-color, ${R(`--en-color-text`)});`},tab:{scale:O`var(--en-tab-pressed-scale, 1)`,offset:O`var(--en-tab-pressed-offset, 0px)`,press:O`var(--en-tab-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-tab-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-tab-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-tab-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-tab-pressed-color, var(--en-tab-color, ${R(`--en-color-action-text`)}));`},rating:{scale:O`var(--en-rating-pressed-scale, var(--_en-source-rating-pressed-scale, 1))`,offset:O`var(--en-rating-pressed-offset, var(--_en-source-rating-pressed-offset, 0px))`,press:O`var(--en-rating-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-rating-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-rating-pressed-shadow, var(--_en-source-rating-pressed-shadow, 0 0 0 0 transparent))`,paint:O`background: var(--en-rating-pressed-background, var(--_en-source-rating-pressed-background, ${R(`--en-color-accent-subtle`)})); color: var(--en-rating-pressed-color, ${R(`--en-color-text`)});`},"combobox-trigger":{scale:O`var(--en-combobox-trigger-pressed-scale, 1)`,offset:O`var(--en-combobox-trigger-pressed-offset, 0px)`,press:O`var(--en-combobox-trigger-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-combobox-trigger-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-combobox-trigger-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-combobox-trigger-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-combobox-trigger-pressed-color, ${R(`--en-color-text`)});`},navigation:{scale:O`var(--en-navigation-pressed-scale, 1)`,offset:O`var(--en-navigation-pressed-offset, 0px)`,press:O`var(--en-navigation-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-navigation-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-navigation-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-navigation-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-navigation-pressed-color, ${R(`--en-color-action-text`)});`},"editor-token":{scale:O`var(--en-editor-token-pressed-scale, 1)`,offset:O`var(--en-editor-token-pressed-offset, 0px)`,press:O`var(--en-editor-token-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-editor-token-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-editor-token-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-editor-token-pressed-background, ${R(`--en-color-accent-subtle`)}); color: var(--en-editor-token-pressed-color, var(--en-editor-token-color, ${R(`--en-color-text`)})); border-color: var(--en-editor-token-pressed-border-color, var(--en-editor-token-border-color, ${R(`--en-color-line`)}));`},option:{scale:O`var(--en-option-pressed-scale, 1)`,offset:O`var(--en-option-pressed-offset, 0px)`,press:O`var(--en-option-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-option-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-option-pressed-shadow, 0 0 0 0 transparent)`,paint:O``},calendar:{scale:O`var(--en-calendar-pressed-scale, 1)`,offset:O`var(--en-calendar-pressed-offset, 0px)`,press:O`var(--en-calendar-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-calendar-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-calendar-pressed-shadow, 0 0 0 0 transparent)`,paint:O``},checkbox:{scale:O`var(--en-checkbox-pressed-scale, 1)`,offset:O`var(--en-checkbox-pressed-offset, 0px)`,press:O`var(--en-checkbox-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-checkbox-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-checkbox-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:O`border-color: var(--en-checkbox-pressed-border-color, ${R(`--en-color-action-pressed`)});`},radio:{scale:O`var(--en-radio-pressed-scale, 1)`,offset:O`var(--en-radio-pressed-offset, 0px)`,press:O`var(--en-radio-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-radio-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-radio-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:O`border-color: var(--en-radio-pressed-border-color, ${R(`--en-color-action-pressed`)});`},switch:{scale:O`var(--en-switch-pressed-scale, 1)`,offset:O`var(--en-switch-pressed-offset, 0px)`,press:O`var(--en-switch-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-switch-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-switch-pressed-shadow, inset 0 0 0 1px currentColor)`,paint:O`border-color: var(--en-switch-pressed-border-color, ${R(`--en-color-action-pressed`)});`},select:{scale:O`var(--en-select-pressed-scale, 1)`,offset:O`var(--en-select-pressed-offset, 0px)`,press:O`var(--en-select-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-select-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-select-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-select-pressed-background, var(--en-input-background, ${R(`--en-color-accent-subtle`)})); color: var(--en-select-pressed-color, var(--en-input-color, ${R(`--en-color-text`)}));`},"number-step":{scale:O`var(--en-number-step-pressed-scale, var(--en-button-pressed-scale, 1))`,offset:O`var(--en-number-step-pressed-offset, var(--en-button-pressed-offset, 0px))`,press:O`var(--en-number-step-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-number-step-release-duration, ${R(`--en-duration-release`)})`,shadow:O`var(--en-number-step-pressed-shadow, 0 0 0 0 transparent)`,paint:O`background: var(--en-number-step-pressed-background, var(--en-button-pressed-background, ${R(`--en-color-accent-subtle`)}));`}};function Jn(e){return O`
    ${e.motion===!1?O``:B(e.base,O`${e.pressed}:not([aria-disabled='true']):not(:disabled):not([data-press='none']):not([data-reorderable])`,G.option)}
    ${e.base} {
      /* Reset each row's state slots: a nested option must not inherit its parent's state. */
      --_en-option-selected-background: initial;
      --_en-option-selected-color: initial;
      --_en-option-active-background: initial;
      --_en-option-active-color: initial;
      --_en-option-hover-background: initial;
      --_en-option-hover-color: initial;
      --_en-option-pressed-background: initial;
      --_en-option-pressed-color: initial;
      --_en-option-disabled-background: initial;
      --_en-option-disabled-color: initial;
      --_en-option-rest-background: var(--en-option-rest-background, var(--en-option-background));
      --_en-option-rest-color: var(--en-option-rest-color, var(--en-option-color));
      background: var(--_en-option-disabled-background, var(--_en-option-pressed-background, var(--_en-option-hover-background, var(--_en-option-active-background, var(--_en-option-selected-background, var(--_en-option-rest-background, ${e.restBackground}))))));
      color: var(--_en-option-disabled-color, var(--_en-option-pressed-color, var(--_en-option-hover-color, var(--_en-option-active-color, var(--_en-option-selected-color, var(--_en-option-rest-color, ${e.restColor}))))));
      font-weight: ${z(`--en-option-font-weight`,O`inherit`)};
    }
    ${e.selected?O`${e.selected} {
      --_en-option-selected-background: ${z(`--en-option-selected-background`,z(`--en-option-background`,R(`--en-color-selected`)))};
      --_en-option-selected-color: ${z(`--en-option-selected-color`,z(`--en-option-color`,e.selectedColor??e.restColor))};
      font-weight: ${z(`--en-option-selected-font-weight`,z(`--en-option-font-weight`,R(`--en-font-label-strong-weight`)))};
    }`:O``}
    @media (hover: hover) { ${e.hover} {
      --_en-option-hover-background: ${z(`--en-option-hover-background`,z(`--en-option-background`,e.hoverBackground))};
      /* With neither override set, the state slot is invalid and falls through
         to active/selected/rest paint, rather than resetting it. */
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    } }
    ${e.focus?O`${e.focus} {
      --_en-option-hover-background: ${z(`--en-option-hover-background`,z(`--en-option-background`,e.hoverBackground))};
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    }`:O``}
    ${e.active?O`${e.active} {
      --_en-option-active-background: var(--en-option-active-background, var(--en-option-background));
      --_en-option-active-color: var(--en-option-active-color, var(--en-option-color));
    }`:O``}
    ${e.pressed} {
      --_en-option-pressed-background: var(--en-option-pressed-background, var(--en-option-background, color-mix(in srgb, ${e.hoverBackground} 82%, currentColor)));
      --_en-option-pressed-color: var(--en-option-pressed-color, var(--en-option-color));
    }
    ${e.disabled} {
      --_en-option-disabled-background: var(--en-option-disabled-background, var(--en-option-background));
      --_en-option-disabled-color: ${z(`--en-option-disabled-color`,z(`--en-option-color`,R(`--en-color-text-muted`)))};
    }
  `}function K(e=!1){return e?O`max(${R(`--en-size-target-min`)}, ${R(`--en-size-target-touch`)})`:R(`--en-size-target-min`)}function q(e=!1,t=R(`--en-size-control-min`)){return O`max(${z(`--en-control-min-size`,t)}, ${K(e)})`}var Yn=Ln,Xn=O`
  .en-button {
    --_en-button-shadow: var(--en-button-shadow, 0 0 0 0 transparent);
    --_en-button-state-background: var(--en-button-rest-background);
    --_en-button-state-color: var(--en-button-rest-color);
    padding-inline: ${z(`--en-button-inline-padding`,z(`--en-control-inline-padding`,R(`--en-space-control-inline`)))};
    display: inline-flex;
    min-inline-size: ${R(`--en-size-target-min`)};
    align-items: center;
    justify-content: center;
    gap: ${R(`--en-space-icon-label`)};
    border-color: ${z(`--en-button-border-color`,R(`--en-color-action`))};
    border-radius: ${z(`--en-button-radius`,z(`--en-control-radius`,R(`--en-radius-control`)))};
    background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-action`))});
    color: var(--_en-button-state-color, ${z(`--en-button-color`,R(`--en-color-on-action`))});
    font-weight: ${R(`--en-font-label-strong-weight`)};
    text-align: center;
    text-decoration: none;
    white-space: normal;
    overflow-wrap: break-word;
    cursor: pointer;
    transition: background-color ${R(`--en-duration-fast`)} ${R(`--en-ease-standard`)},
      border-color ${R(`--en-duration-fast`)} ${R(`--en-ease-standard`)}, ${Yn};
  }
  @media (hover: hover) { .en-button:where(:not(:disabled):not([aria-disabled='true']):hover) { background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-action-hover`))}); } }
  .en-button:where(:not(:disabled):not([aria-disabled='true']):active) { background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-action-pressed`))}); }
  .en-button--secondary, .en-button[data-variant='secondary'] {
    background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-surface-subtle`))});
    color: var(--_en-button-state-color, ${z(`--en-button-color`,R(`--en-color-text`))});
    border-color: ${z(`--en-button-border-color`,R(`--en-color-boundary`))};
  }
  .en-button--quiet, .en-button[data-variant='ghost'] {
    background: var(--_en-button-state-background, none);
    color: var(--_en-button-state-color, ${z(`--en-button-color`,R(`--en-color-action-text`))});
    border-color: ${z(`--en-button-border-color`,R(`--en-color-line`))};
  }
  @media (hover: hover) { :is(.en-button--secondary, .en-button--quiet, .en-button[data-variant='secondary'], .en-button[data-variant='ghost']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-selected`))});
  } }
  .en-button--danger, .en-button[data-variant='danger'] {
    background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-surface`))});
    color: var(--_en-button-state-color, ${z(`--en-button-color`,R(`--en-color-danger-text`))});
    border-color: ${z(`--en-button-border-color`,R(`--en-color-danger-text`))};
  }
  @media (hover: hover) { :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${z(`--en-button-background`,R(`--en-color-surface-subtle`))});
  } }
  /* Explicit state refinements have a shared order across variants. Clearing an
     absent state slot preserves each variant's existing broad/semantic fallback. */
  @media (hover: hover) {
    .en-button:where(:not(:disabled):not([aria-disabled='true']):hover) {
      --_en-button-state-background: var(--en-button-hover-background);
      --_en-button-state-color: var(--en-button-hover-color);
    }
  }
  .en-button:where(:not(:disabled):not([aria-disabled='true']):active) {
    --_en-button-state-background: var(--en-button-pressed-background);
    --_en-button-state-color: var(--en-button-pressed-color);
  }
  /* Held feedback is distinct on neutral variants, including no-hover pointers. */
  :is(.en-button--secondary, .en-button--quiet, .en-button--danger, .en-button[data-variant='secondary'], .en-button[data-variant='ghost'], .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):active {
    background: var(--en-button-pressed-background, var(--en-button-background, color-mix(in srgb, ${R(`--en-color-surface`)} 82%, currentColor)));
  }
  :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):active {
    background: var(--en-button-pressed-background, var(--en-button-background, ${R(`--en-color-danger-text`)}));
    color: var(--en-button-pressed-color, var(--en-button-color, ${R(`--en-color-surface`)}));
  }
  .en-button:not(:disabled):not([aria-disabled='true']):active {
    --_en-button-shadow: var(--en-button-pressed-shadow, var(--en-button-shadow, 0 0 0 0 transparent));
  }
  /* Transform the complete control, including its surface, border and glyphs.
     Popup semantics do not imply a universal motion policy: a theme may refine
     their held geometry independently. Layout allocation remains unchanged. */
  ${Rn(O`.en-button`,O`.en-button:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,{scale:O`var(--en-button-pressed-scale, ${R(`--en-motion-press-scale`)})`,offset:O`var(--en-button-pressed-offset, ${R(`--en-motion-press-offset`)})`,press:O`var(--en-button-press-duration, ${R(`--en-duration-press`)})`,release:O`var(--en-button-release-duration, ${R(`--en-duration-release`)})`})}
  .en-button[aria-haspopup]:not([aria-haspopup='false']):not(:disabled):not([aria-disabled='true']):not([data-press='none']):active {
    scale: clamp(.9, var(--en-button-popup-pressed-scale, var(--en-button-pressed-scale, ${R(`--en-motion-press-scale`)})), 1);
    translate: 0 clamp(-2px, var(--en-button-popup-pressed-offset, var(--en-button-pressed-offset, ${R(`--en-motion-press-offset`)})), 2px);
  }
  :host([data-press='none']) .en-button { scale: none !important; translate: none !important; }
  @media (prefers-reduced-motion: reduce) {
    .en-button { scale: none !important; translate: none !important; transition: none !important; }
  }
  @media (forced-colors: active) {
    .en-button:not(:disabled):not([aria-disabled='true']):active { background: Highlight !important; color: HighlightText !important; }
  }
  .en-button__prefix, .en-button__suffix { display: contents; }
  .en-button__label { min-inline-size: 0; }
  /* Give raw slotted label text an inline box for native touch hit testing. */
  .en-button__label slot { display: inline; }
  .en-icon-button { padding-inline: ${R(`--en-space-2`)}; min-inline-size: max(${z(`--en-control-min-size`,R(`--en-size-control-min`))}, ${R(`--en-size-target-min`)}); }
  /* Explicit button mode; existing stepper/overlay icon recipes retain their layout. */
  .en-button[data-icon-only] {
    --_en-icon-button-side: max(var(--_en-text-control-block-size), calc(max(${z(`--en-icon-size`,R(`--en-size-icon`))}, ${R(`--en-size-spinner`)}) + 2 * ${R(`--en-space-control-block`)} + 2 * ${R(`--en-border-width`)}));
    min-inline-size: var(--_en-icon-button-side);
    min-block-size: var(--_en-icon-button-side);
    inline-size: max-content;
    aspect-ratio: 1;
    padding: ${R(`--en-space-control-block`)};
    gap: 0;
    flex-shrink: 0;
  }
  .en-button[data-icon-only] > .en-button__label {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    margin: -1px;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* Keep one visual glyph while busy. The label and slotted nodes remain intact. */
  .en-button[data-icon-only][aria-busy='true'] > :is(.en-button__prefix, .en-button__suffix) { display: none; }

`,Zn=O`background-color ${R(`--en-duration-fast`)} ${R(`--en-ease-standard`)}, border-color ${R(`--en-duration-fast`)} ${R(`--en-ease-standard`)}, ${Yn}`,Qn=H(O`.en-button`,{family:`button`,baseTransitions:Zn,baseShadow:O`var(--_en-button-shadow, 0 0 0 0 transparent)`}),$n=O`@media (hover: hover) { .en-button:not(:disabled):not([aria-disabled='true']):hover { background: Highlight !important; color: HighlightText !important; } }`,er=O`
  ${Qn}
  ${H(O`.en-accordion-trigger`,{family:`button`})}
  ${H(O`:where(.en-input, .en-textarea, .en-select, .en-color-control)`,{family:`input`})}
  ${H(O`.en-option`,{family:`option`})}
  ${H(O`:where(.en-link, .en-control:not(.en-color-control), .en-checkbox, .en-radio, .en-switch,
    .en-range, .en-tab, .en-split-separator, .en-rating-item)`)}
`,tr=Bn({family:`input`}),nr=O`
  .en-field-focus-frame {
    position: relative;
    min-inline-size: 0;
    --_en-field-focus-accent-width: ${z(`--en-input-focus-accent-width`,R(`--en-focus-accent-width`))};
  }
  .en-field-focus-frame:not(.en-number-group) { display: grid; }
  .en-field-focus-frame > :is(input, textarea) { display: block; }
  .en-field-focus-frame::after {
    content: '';
    position: absolute;
    pointer-events: none;
    inset-inline: 0;
    inset-block-end: 0;
    box-sizing: border-box;
    block-size: max(var(--_en-field-focus-accent-width), ${z(`--en-control-radius`,R(`--en-radius-control`))});
    border-end-start-radius: ${z(`--en-control-radius`,R(`--en-radius-control`))};
    border-end-end-radius: ${z(`--en-control-radius`,R(`--en-radius-control`))};
    border-block-end: var(--_en-field-focus-accent-width) solid ${z(`--en-input-focus-accent-color`,R(`--en-color-focus`))};
    clip-path: inset(calc(100% - var(--_en-field-focus-accent-width)) 0 0 0);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform ${R(`--en-duration-focus-exit`)} ${R(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame {
    box-shadow: 0 0 0 0 ${tr.haloColor};
    transition: box-shadow ${R(`--en-duration-focus-exit`)} ${R(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame:focus-within {
    box-shadow: 0 0 0 ${tr.haloWidth} ${tr.haloColor};
    transition-duration: ${R(`--en-duration-focus-enter`)};
    transition-timing-function: ${R(`--en-ease-focus-enter`)};
  }
  .en-field-focus-frame:focus-within::after {
    transform: scaleX(1);
    transition-duration: ${R(`--en-duration-focus-enter`)};
    transition-timing-function: ${R(`--en-ease-focus-enter`)};
  }
  @media (prefers-reduced-motion: reduce) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after,
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { transition: none; }
  }
  @media (forced-colors: active) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after { border-block-end-color: Highlight; transition: none; }
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { box-shadow: none; transition: none; }
  }
`,rr=O`max(0px, ${z(`--en-segmented-control-frame-inset`,R(`--en-space-1`))})`,ir=O`calc(${rr} + ${R(`--en-border-width`)})`;function ar(e=!1,t=!1){let n=K(e),r=R(`--en-space-control-block`),i=R(`--en-border-width`),a=O`calc(${R(`--en-space-1`)} + ${i})`,o=t?O`max(${a}, ${ir})`:a;return O`max(
    ${z(`--en-control-min-size`,R(`--en-size-control-min`))},
    calc(${n} + 2 * ${o}),
    calc(${R(`--en-font-input-size`)} * ${R(`--en-font-input-line-height`)} + 2 * ${r} + 2 * ${i}),
    calc(${R(`--en-font-ui-size`)} * ${R(`--en-font-ui-line-height`)} + 2 * max(${r}, ${o}) + 2 * ${i})
  )`}var or=U(O`
  /* Recompute for both frame and item; descendant overrides stay effective. */
  .en-segmented-control, .en-segmented-item {
    --_en-text-control-block-size: ${ar(!1,!0)};
  }
  .en-option, .en-tab, .en-accordion-trigger {
    min-inline-size: ${R(`--en-size-target-min`)};
    min-block-size: ${q()};
    padding-block: ${R(`--en-space-control-block`)};
    padding-inline: ${R(`--en-space-control-inline`)};
    color: ${z(`--en-option-color`,R(`--en-color-text`))};
    font: inherit;
    text-align: start;
    overflow-wrap: break-word;
    cursor: pointer;
  }
  .en-option {
    display: flex;
    align-items: center;
    gap: ${R(`--en-space-icon-label`)};
    border-radius: ${z(`--en-option-radius`,R(`--en-radius-control`))};
    background: ${z(`--en-option-background`,R(`--en-color-surface`))};
  }
  ${Jn({base:O`.en-option`,selected:O`.en-option[aria-selected='true'], .en-option[aria-checked='true'], .en-option[data-selected]`,hover:O`.en-option:not([aria-disabled='true']):hover`,active:O`.en-option[data-active]`,pressed:O`.en-option:not([aria-disabled='true']):active`,disabled:O`.en-option[aria-disabled='true']`,restBackground:R(`--en-color-surface`),restColor:R(`--en-color-text`),hoverBackground:R(`--en-color-surface-subtle`)})}
  /* Keep the native recipe's visible keyboard candidate fallback. */
  .en-option[data-active] { --_en-option-active-background: var(--en-option-active-background, var(--en-option-background, ${R(`--en-color-surface-subtle`)})); }
  .en-option[aria-disabled='true'] { cursor: default; }
  .en-listbox, .en-tree { display: flex; flex-direction: column; gap: ${R(`--en-space-1`)}; min-inline-size: 0; }
  .en-tree-group { padding-inline-start: ${R(`--en-space-4`)}; }
  .en-choice-group, .en-rating, .en-toolbar, .en-segmented { display: flex; align-items: center; flex-wrap: wrap; gap: ${R(`--en-space-actions`)}; min-inline-size: 0; }
  .en-choice-group[data-orientation='vertical'], .en-choice-group[aria-orientation='vertical'] { flex-direction: column; align-items: stretch; }
  .en-choice-group > slot, .en-rating > slot, .en-toolbar > slot, .en-segmented > slot { display: contents; }
  .en-rating-item, .en-rating-clear, .en-segmented-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: ${R(`--en-size-target-min`)};
    min-block-size: ${q()};
    border: ${R(`--en-border-width`)} solid transparent;
    border-radius: ${R(`--en-radius-control`)};
    color: ${R(`--en-color-text`)};
    cursor: pointer;
    overflow-wrap: break-word;
  }
  .en-rating-values {
    display: flex;
    flex-wrap: wrap;
    gap: ${R(`--en-space-0-5`)};
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  /* Preserve each target instead of squeezing stars to keep a row on one line. */
  .en-rating-item {
    --_en-rating-target-min: ${R(`--en-size-target-min`)};
    --_en-rating-target-size: max(${q()}, var(--_en-rating-target-min), calc(${R(`--en-size-icon`)} + 2 * ${R(`--en-space-control-block`)} + 2 * ${R(`--en-border-width`)}));
    flex: 0 0 auto;
    inline-size: var(--_en-rating-target-size);
    block-size: var(--_en-rating-target-size);
    padding: ${R(`--en-space-control-block`)};
    border-radius: ${z(`--en-rating-star-radius`,R(`--en-radius-control`))};
  }
  .en-rating-clear { max-inline-size: 100%; }
  .en-rating-clear, .en-segmented-item { padding: ${R(`--en-space-control-block`)} ${R(`--en-space-control-inline`)}; }
  .en-rating-clear { color: ${R(`--en-color-text-muted`)}; }
  .en-rating-clear:has(:checked) { background: ${R(`--en-color-selected`)}; color: ${R(`--en-color-action-text`)}; border-color: ${R(`--en-color-accent-border`)}; }
  .en-rating-star { font-size: ${R(`--en-size-icon`)}; line-height: 1; color: ${R(`--en-color-text-muted`)}; }
  .en-rating-star[data-filled] { color: ${R(`--en-color-action-text`)}; }
  .en-rating-item:has(:disabled), .en-rating-clear:has(:disabled), .en-segmented-item[data-disabled] { cursor: default; color: ${R(`--en-color-text-muted`)}; }
  .en-rating-item:has(:disabled) .en-rating-star { color: ${R(`--en-color-text-muted`)}; }
  ${Un(O`.en-rating-item:has(:focus-visible), .en-rating-clear:has(:focus-visible), .en-segmented-item:has(:focus-visible)`)}
  .en-segmented-control { display: flex; align-items: stretch; flex-wrap: wrap; gap: ${R(`--en-space-0-5`)}; min-inline-size: 0; min-block-size: var(--_en-text-control-block-size); padding: ${rr}; border: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; border-radius: ${z(`--en-control-radius`,R(`--en-radius-control`))}; background: ${R(`--en-color-surface-subtle`)}; }
  .en-segmented-item {
    flex: 1 1 auto;
    /* The shared control height includes the frame; each label keeps its target floor. */
    min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${ir}), ${R(`--en-size-target-min`)});
    padding-block: max(0px, calc(${R(`--en-space-control-block`)} - ${ir}));
    border-radius: max(0px, ${z(`--en-control-radius`,R(`--en-radius-control`))} - ${ir});
    text-align: center;
  }
  .en-segmented-item[data-selected] { background: ${R(`--en-color-surface`)}; border-color: ${R(`--en-color-boundary`)}; color: ${R(`--en-color-action-text`)}; font-weight: ${R(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-segmented-item:not([data-disabled]):hover { background: ${R(`--en-color-selected`)}; } }
  .en-segmented-item:not([data-disabled]):active, .en-rating-item:not(:has(:disabled)):active, .en-rating-clear:not(:has(:disabled)):active, .en-accordion-trigger:not(:disabled):not([aria-disabled='true']):active { background: ${R(`--en-color-accent-subtle`)}; }
  .en-segmented-item[data-disabled] { color: ${R(`--en-color-text-muted`)}; }
  .en-segmented-label { min-inline-size: 0; }
  .en-tabs { min-inline-size: 0; isolation: isolate; }
  .en-tab-list { position: relative; display: flex; flex-wrap: wrap; gap: ${R(`--en-space-1`)}; min-inline-size: 0; border-block-end: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; }
  .en-tab-list > slot { display: contents; }
  /* Raise focus paint within the tabs, including over following rows and panels.
     Slotted hosts and native tabs are flex items; their z-index needs no positioning. */
  .en-tab-list:focus-within { z-index: 1; }
  .en-tab-list > slot::slotted(:focus-within), .en-tab-list > .en-tab:focus-within { z-index: 1; }
  .en-tab-list[aria-orientation='vertical'], .en-tab-list[data-orientation='vertical'] { flex-direction: column; border-block-end: 0; border-inline-end: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; }
  .en-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${R(`--en-space-icon-label`)};
    border: 0;
    border-block-end: ${R(`--en-size-tab-indicator`)} solid ${R(`--en-color-line`)};
    background: ${z(`--en-tab-background`,R(`--en-color-surface`))};
    color: ${z(`--en-tab-color`,R(`--en-color-text`))};
  }
  @media (hover: hover) { .en-tab:not([aria-disabled='true']):hover { background: ${z(`--en-tab-hover-background`,z(`--en-tab-background`,R(`--en-color-surface-subtle`)))}; color: ${z(`--en-tab-hover-color`,z(`--en-tab-color`,R(`--en-color-text`)))}; } }
  .en-tab[aria-selected='true'], :host([role='tab'][aria-selected='true']) .en-tab {
    color: ${z(`--en-tab-selected-color`,z(`--en-tab-color`,R(`--en-color-action-text`)))};
    border-block-end-color: ${z(`--en-tab-indicator-color`,R(`--en-color-action`))};
    background: ${z(`--en-tab-selected-background`,z(`--en-tab-background`,R(`--en-color-selected`)))};
    font-weight: ${R(`--en-font-label-strong-weight`)};
  }
  .en-tab:not([aria-disabled='true']):not(:host([aria-disabled='true']) *):active { background: ${z(`--en-tab-pressed-background`,R(`--en-color-accent-subtle`))}; }
  .en-tab[aria-disabled='true'], :host([role='tab'][aria-disabled='true']) .en-tab { color: ${R(`--en-color-text-muted`)}; cursor: default; }
  .en-tab-panel { min-inline-size: 0; padding-block: ${R(`--en-space-4`)}; }
  .en-accordion { display: flex; flex-direction: column; min-inline-size: 0; isolation: isolate; }
  .en-accordion > slot { display: contents; }
  /* Keep the focused item's outline above adjacent surfaces within this group.
     Slotted hosts are flex items, so no positioned containing block is needed. */
  .en-accordion > slot::slotted(:focus-within) { z-index: 1; }
  .en-accordion-item { border-block-end: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; min-inline-size: 0; }
  .en-accordion-trigger { display: flex; align-items: center; justify-content: space-between; gap: ${R(`--en-space-icon-label`)}; inline-size: 100%; border: 0; background: ${R(`--en-color-surface`)}; font-weight: ${R(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-accordion-trigger:hover { background: ${R(`--en-color-surface-subtle`)}; } }
  .en-accordion-trigger[aria-disabled='true'], .en-accordion-trigger:disabled { color: ${R(`--en-color-text-muted`)}; cursor: default; }
  .en-accordion-panel { padding-block: ${R(`--en-space-3`)} ${R(`--en-space-4`)}; padding-inline: ${R(`--en-space-control-inline`)}; }
  ${er}
  @media (any-pointer: coarse) {
    .en-option, .en-tab, .en-accordion-trigger, .en-rating-item, .en-rating-clear { min-inline-size: ${K(!0)}; min-block-size: ${q(!0)}; }
    .en-segmented-control, .en-segmented-item { --_en-text-control-block-size: ${ar(!0,!0)}; }
    .en-segmented-item { min-inline-size: ${K(!0)}; min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${ir}), ${K(!0)}); }
    .en-rating-item { --_en-rating-target-min: ${K(!0)}; min-inline-size: ${K(!0)}; }
  }
  ${B(O`:is(.en-segmented-item)`,O`.en-segmented-item:not([data-disabled]):not([data-press='none']):active`,G.segmented)}
  ${B(O`:is(.en-rating-item, .en-rating-clear)`,O`:is(.en-rating-item, .en-rating-clear):not(:has(:disabled)):not([data-press='none']):active`,G.rating)}
  ${B(O`.en-accordion-trigger`,O`.en-accordion-trigger:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,G.accordion)}
  ${B(O`.en-tab`,O`.en-tab:not([aria-disabled='true']):not(:host([aria-disabled='true']) *):not([data-press='none']):active`,G.tab)}
  @media (forced-colors: active) {
    .en-option, .en-tab, .en-accordion-trigger { background: Canvas; color: CanvasText; }
    .en-option[aria-selected='true'], .en-option[aria-checked='true'], .en-option[data-selected], .en-tab[aria-selected='true'], :host([role='tab'][aria-selected='true']) .en-tab { background: Highlight; color: HighlightText; border-color: Highlight; }
    .en-option[aria-disabled='true'], .en-tab[aria-disabled='true'], :host([role='tab'][aria-disabled='true']) .en-tab { color: GrayText; }
    .en-segmented-control { background: Canvas; border-color: CanvasText; }
    .en-segmented-item { color: CanvasText; }
    .en-segmented-item[data-selected], .en-rating-clear:has(:checked) { background: Highlight; color: HighlightText; border-color: Highlight; }
    @media (hover: hover) { .en-segmented-item:not([data-disabled]):hover { background: Highlight; color: HighlightText; } }
    /* Chromium can draw an opaque text backplate even for explicit system colors.
       Only this text span avoids that second adjustment; its inherited foreground
       and the parent surface still come entirely from the user's system palette. */
    .en-segmented-label { forced-color-adjust: none; color: inherit; background: none; }
    .en-segmented-label[data-rich] { forced-color-adjust: auto; }
    .en-rating-star { color: CanvasText; }
    .en-rating-star[data-filled] { color: Highlight; }
    .en-segmented-item[data-disabled] { background: Canvas; color: GrayText; border-color: GrayText; }
    .en-rating-item:has(:disabled) .en-rating-star, .en-rating-clear:has(:disabled) { color: GrayText; }
    .en-rating-item:has(:focus-visible), .en-rating-clear:has(:focus-visible), .en-segmented-item:has(:focus-visible) { outline-color: Highlight; }
  }
`);D(customElements,{tagName:`en-accordion`,elementClass:class extends j{static properties={value:{attribute:!1,noAccessor:!0},multiple:{type:Boolean,reflect:!0}};static styles=[W,Gn,or];model=bn([],{multiple:!0});authorRevision=0;presentedValue=[];items=[];observer;upgrades=new $e(this,()=>this.readItems());constructor(){super(),this.multiple=!1,new Dn(this,()=>this.model.view.get())}get value(){return this.model.selected.get()}set value(e){this.authorRevision+=1;let t=this.presentedValue,n=Array.isArray(e)?e.filter(e=>typeof e==`string`):[];this.model.setSelected(n),this.presentedValue=this.value,this.requestUpdate(`value`,t)}disconnectedCallback(){this.observer?.disconnect();for(let e of this.items)e.setOwner(void 0);super.disconnectedCallback()}connectedCallback(){super.connectedCallback();for(let e of this.items)e.setOwner(this);this.observer=new MutationObserver(()=>this.readItems()),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`value`,`slot`]})}toggleItem(e){this.requestItemOpen(e,!this.value.includes(e.value),`toggle`)}requestItemOpen(e,t,n=`api`){if(!this.items.includes(e)||e.disabled||!e.value)return`canceled`;let r=e.value,i=this.multiple,a=this.value;if(a.includes(r)===t)return`unchanged`;let o=Object.freeze(t?this.multiple?[...a,r]:[r]:a.filter(e=>e!==r));return L(this,{previous:a,proposed:o,reason:n,getRevision:()=>this.authorRevision,canCommit:()=>this.isConnected&&!e.disabled&&e.value===r&&this.multiple===i&&!!this.renderRoot.querySelector(`slot`)?.assignedElements({flatten:!0}).includes(e),stage:e=>{this.model.setSelected(e)},rollback:e=>{this.model.setSelected(e)},commit:()=>{let e=this.presentedValue;this.presentedValue=this.value,this.requestUpdate(`value`,e),this.syncItems()}})}readItems(){for(let e of this.items)e.setOwner(void 0);let e=this.renderRoot.querySelector(`slot`)?.assignedElements({flatten:!0})??[];this.upgrades.watch(e),this.items=e.filter(e=>e.localName===`en-accordion-item`&&e.matches(`:defined`)&&typeof e.setOwner==`function`&&`open`in e);for(let e of this.items)e.setOwner(this);this.syncItems()}syncItems(){for(let e of this.items)e.open=this.presentedValue.includes(e.value)}updated(e){(e.has(`value`)||e.has(`multiple`))&&this.syncItems()}render(){return Ct(()=>this.readItems())}}});function sr(e,t){return v`
    <section class="en-accordion-item" part="base">
      <div part="heading" role="heading" aria-level=${e.headingLevel}>
        <button id="trigger" class="en-accordion-trigger" part="control" type="button"
          aria-expanded=${String(e.open)} aria-controls="panel" ?disabled=${e.disabled}
          @click=${t}>
          <slot name="label"><slot name="heading">${e.label}</slot></slot>
          <span part="indicator" aria-hidden="true">${e.open?`−`:`+`}</span>
        </button>
      </div>
      <div id="panel" class="en-accordion-panel" part="panel" ?hidden=${!e.open}>
        <slot></slot>
      </div>
    </section>`}function cr(e=!1){let t=yn(e);return{open:t.value,view:new I.Computed(()=>{let{value:e,revision:n}=t.view.get();return Object.freeze({open:e,revision:n})}),setOpen:t.set,toggle:()=>t.set(!t.value.get()),reset:t.reset}}D(customElements,{tagName:`en-accordion-item`,elementClass:class extends j{static properties={value:{type:String,reflect:!0},label:{type:String},open:{type:Boolean,reflect:!0,noAccessor:!0},disabled:{type:Boolean,reflect:!0},headingLevel:{type:Number,attribute:`heading-level`}};static styles=[W,Gn,or];model=cr(!1);authorRevision=0;presentedOpen=!1;owner;constructor(){super(),this.value=``,this.label=``,this.disabled=!1,this.headingLevel=3,new Dn(this,()=>this.model.view.get())}get open(){return this.model.open.get()}set open(e){this.authorRevision+=1;let t=this.presentedOpen;this.model.setOpen(!!e),this.presentedOpen=this.open,this.requestUpdate(`open`,t)}setOwner(e){this.owner=e}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}requestOpen(e){return this.changeOpen(!!e,`api`)}toggle(){this.disabled||(this.owner?this.owner.toggleItem(this):this.changeOpen(!this.open,`toggle`))}changeOpen(e,t){if(this.disabled)return`canceled`;if(this.owner)return this.owner.requestItemOpen(this,e,t);let n=this.parentNode;return L(this,{previous:this.open,proposed:e,reason:t,getRevision:()=>this.authorRevision,canCommit:()=>this.isConnected&&this.parentNode===n&&!this.disabled&&!this.owner,stage:e=>{this.model.setOpen(e)},rollback:e=>{this.model.setOpen(e)},commit:()=>{let e=this.presentedOpen;this.presentedOpen=this.open,this.requestUpdate(`open`,e)}})}updated(e){if(e.has(`open`)&&!this.presentedOpen){let e=this.renderRoot.querySelector(`#panel`),t=this.ownerDocument.activeElement;(t&&e?.contains(t)||t&&this.contains(t)&&t.slot!==`heading`&&t.slot!==`label`)&&this.focus()}}render(){let e=Math.max(1,Math.min(6,Math.trunc(this.headingLevel)||3));return sr({open:this.presentedOpen,disabled:this.disabled,label:this.label,headingLevel:e},()=>this.toggle())}}});var lr=U(O`
  .en-spinner {
    display: inline-block;
    flex: none;
    inline-size: ${R(`--en-size-spinner`)};
    block-size: ${R(`--en-size-spinner`)};
    border: ${R(`--en-size-spinner-stroke`)} solid currentColor;
    border-inline-end-color: ${R(`--en-color-line`)};
    border-radius: ${R(`--en-radius-pill`)};
    animation: en-style-spin ${R(`--en-duration-spin`)} linear infinite;
  }
  @keyframes en-style-spin { to { transform: rotate(1turn); } }
  .en-skeleton { display: block; inline-size: 100%; block-size: ${z(`--en-skeleton-size`,R(`--en-size-skeleton-line`))}; background: ${z(`--en-skeleton-color`,R(`--en-color-surface-subtle`))}; border-radius: ${R(`--en-radius-control`)}; }
  .en-skeleton[data-shape='circle'] { inline-size: ${z(`--en-skeleton-size`,R(`--en-size-avatar`))}; block-size: ${z(`--en-skeleton-size`,R(`--en-size-avatar`))}; border-radius: ${R(`--en-radius-pill`)}; }
  .en-skeleton[data-shape='rectangle'] { block-size: ${z(`--en-skeleton-size`,R(`--en-space-16`))}; }
  @media (prefers-reduced-motion: reduce) { .en-spinner { animation: none; } }
  @media (forced-colors: active) { .en-spinner { border-color: CanvasText; border-inline-end-color: GrayText; } .en-skeleton { background: Canvas; border: ${R(`--en-border-width`)} solid GrayText; } }
`),ur=U(O`
  .en-alert { display: flex; align-items: flex-start; gap: ${R(`--en-space-3`)}; min-inline-size: 0; padding: ${R(`--en-space-4`)}; border: ${R(`--en-border-width`)} solid ${z(`--en-alert-border-color`,R(`--en-color-accent-border`))}; border-radius: ${R(`--en-radius-container`)}; background: ${z(`--en-alert-background`,R(`--en-color-surface`))}; color: ${z(`--en-alert-color`,R(`--en-color-text`))}; }
  .en-alert__icon { flex: none; color: ${R(`--en-color-action`)}; }
  .en-alert__content { min-inline-size: 0; flex: 1 1 auto; overflow-wrap: break-word; }
  .en-alert__close { flex: none; margin-inline-start: auto; }
  .en-alert[data-variant='success'] { border-color: ${z(`--en-alert-border-color`,R(`--en-color-success-text`))}; }
  .en-alert[data-variant='warning'] { border-color: ${z(`--en-alert-border-color`,R(`--en-color-warning-text`))}; }
  .en-alert[data-variant='danger'] { border-color: ${z(`--en-alert-border-color`,R(`--en-color-danger-text`))}; }
  .en-alert[data-variant='success'] .en-alert__icon { color: ${R(`--en-color-success-text`)}; }
  .en-alert[data-variant='warning'] .en-alert__icon { color: ${R(`--en-color-warning-text`)}; }
  .en-alert[data-variant='danger'] .en-alert__icon { color: ${R(`--en-color-danger-text`)}; }
  .en-badge { display: inline-flex; align-items: center; gap: ${R(`--en-space-icon-label`)}; max-inline-size: 100%; padding-block: ${R(`--en-space-badge-block`)}; padding-inline: ${R(`--en-space-badge-inline`)}; border: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; border-radius: ${z(`--en-badge-radius`,R(`--en-radius-control`))}; background: ${z(`--en-badge-background`,R(`--en-color-surface-subtle`))}; color: ${z(`--en-badge-color`,R(`--en-color-text`))}; font-size: ${R(`--en-font-metadata-size`)}; line-height: ${R(`--en-font-metadata-line-height`)}; overflow-wrap: break-word; }
  .en-badge__prefix { display: contents; }
  .en-badge__label { min-inline-size: 0; }
  .en-badge[data-variant='accent'] { background: ${z(`--en-badge-background`,R(`--en-color-accent-subtle`))}; color: ${z(`--en-badge-color`,R(`--en-color-action-text`))}; }
  .en-badge:is([data-variant='success'], [data-variant='warning'], [data-variant='danger']) { background: ${z(`--en-badge-background`,R(`--en-color-surface`))}; }
  .en-badge[data-variant='success'] { color: ${z(`--en-badge-color`,R(`--en-color-success-text`))}; }
  .en-badge[data-variant='warning'] { color: ${z(`--en-badge-color`,R(`--en-color-warning-text`))}; }
  .en-badge[data-variant='danger'] { color: ${z(`--en-badge-color`,R(`--en-color-danger-text`))}; }
  .en-progress, .en-progress-track { display: block; inline-size: 100%; block-size: ${z(`--en-progress-size`,R(`--en-size-progress`))}; overflow: hidden; border: 0; border-radius: ${R(`--en-radius-pill`)}; background: ${z(`--en-progress-track-color`,O`var(--_en-source-progress-track-color, ${R(`--en-color-surface-subtle`)})`)}; }
  .en-progress { appearance: none; accent-color: ${z(`--en-progress-color`,R(`--en-color-action`))}; }
  .en-progress-fill { display: block; inline-size: clamp(0%, var(--en-progress-value, 0%), 100%); block-size: 100%; border-radius: inherit; background: ${z(`--en-progress-color`,R(`--en-color-action`))}; }
  .en-progress::-webkit-progress-bar { background: ${z(`--en-progress-track-color`,O`var(--_en-source-progress-track-color, ${R(`--en-color-surface-subtle`)})`)}; border-radius: inherit; }
  .en-progress::-webkit-progress-value { background: ${z(`--en-progress-color`,R(`--en-color-action`))}; border-radius: inherit; }
  .en-progress::-moz-progress-bar { background: ${z(`--en-progress-color`,R(`--en-color-action`))}; border-radius: inherit; }
  ${lr}
  @media (forced-colors: active) {
    .en-alert, .en-alert[data-variant], .en-badge, .en-badge[data-variant] { color: CanvasText; background: Canvas; border-color: CanvasText; }
    .en-alert__icon, .en-alert[data-variant] .en-alert__icon { color: CanvasText; }
    .en-progress, .en-progress-track { background: Canvas; border: ${R(`--en-border-width`)} solid CanvasText; }
    .en-progress-fill { background: Highlight; }
    .en-progress::-webkit-progress-bar { background: Canvas; }
    .en-progress::-webkit-progress-value { background: Highlight; }
    .en-progress::-moz-progress-bar { background: Highlight; }
  }
`),dr=U(O`
  .en-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; inline-size: ${z(`--en-icon-size`,R(`--en-size-icon`))}; block-size: ${z(`--en-icon-size`,R(`--en-size-icon`))}; vertical-align: middle; color: inherit; }
  svg.en-icon[data-logical]:dir(rtl) { scale:-1 1; }
  .en-icon > :where(svg, img), .en-icon ::slotted(svg), .en-icon ::slotted(img) { display: block; inline-size: 100%; block-size: 100%; }
  svg.en-icon, .en-icon > svg, .en-icon ::slotted(svg) { display: block; stroke-width: ${R(`--en-size-icon-stroke`)}; }
  .en-avatar { display: inline-grid; place-items: center; vertical-align: middle; flex: none; inline-size: ${z(`--en-avatar-size`,R(`--en-size-avatar`))}; block-size: ${z(`--en-avatar-size`,R(`--en-size-avatar`))}; overflow: hidden; border-radius: ${z(`--en-avatar-radius`,R(`--en-radius-pill`))}; background: ${R(`--en-color-surface-subtle`)}; color: ${R(`--en-color-text`)}; }
  .en-avatar__image { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
  .en-avatar__fallback { font-weight: ${R(`--en-font-label-strong-weight`)}; }
  .en-media { display: block; max-inline-size: 100%; block-size: auto; border-radius: ${z(`--en-media-radius`,R(`--en-radius-container`))}; aspect-ratio: ${z(`--en-media-aspect-ratio`,O`auto`)}; }
  @media (forced-colors: active) { .en-avatar { color: CanvasText; background: Canvas; border: ${R(`--en-border-width`)} solid CanvasText; } }
`);O`
  ${U(O`
  .en-swatch { display: inline-block; vertical-align: middle; inline-size: max(${z(`--en-swatch-size`,R(`--en-size-swatch`))}, ${q(!1,R(`--en-size-target-min`))}); min-inline-size: ${q(!1,R(`--en-size-target-min`))}; }
  .en-swatch__sample { position: relative; display: block; appearance: none; inline-size: 100%; block-size: max(${z(`--en-swatch-size`,R(`--en-size-swatch`))}, ${q(!1,R(`--en-size-target-min`))}); min-inline-size: ${q(!1,R(`--en-size-target-min`))}; padding: 0; margin: 0; overflow: hidden; border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)}; border-radius: ${R(`--en-radius-control`)}; background: transparent; color: inherit; cursor: pointer; }
  @media (any-pointer: coarse) {
    .en-swatch { display: inline-block; vertical-align: middle; inline-size:max(${z(`--en-swatch-size`,R(`--en-size-swatch`))},${q(!0,R(`--en-size-target-min`))}); min-inline-size:${q(!0,R(`--en-size-target-min`))}; }
    .en-swatch__sample { min-inline-size:${q(!0,R(`--en-size-target-min`))}; min-block-size:${q(!0,R(`--en-size-target-min`))}; }
  }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ${R(`--en-color-action`)}; } }
  .en-swatch__sample:not(:disabled):active { border-width: max(2px, ${R(`--en-border-width`)}); }
  .en-swatch__sample:disabled { cursor: default; }
  .en-swatch__color { display: block; inline-size: 100%; block-size: 100%; }
  ${er}
  @media (forced-colors: active) {
    .en-swatch__sample { border-color: ButtonText; background: Canvas; }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ButtonText; background: Canvas; } }
    .en-swatch__sample:disabled { border-color: GrayText; }
    .en-swatch__color { forced-color-adjust: none; }
  }
`)}
  :host { inline-size: max(${z(`--en-swatch-size`,R(`--en-size-swatch`))}, ${q(!1,R(`--en-size-target-min`))}); min-inline-size: ${q(!1,R(`--en-size-target-min`))}; }
  @media (any-pointer: coarse) {
    :host { inline-size: max(${z(`--en-swatch-size`,R(`--en-size-swatch`))}, ${q(!0,R(`--en-size-target-min`))}); min-inline-size: ${q(!0,R(`--en-size-target-min`))}; }
  }
`;var fr=e=>v`
  <span class="en-badge" part="base" data-variant=${e}>
    <slot class="en-badge__prefix" name="prefix"></slot><span class="en-badge__label" part="label"><slot name="label"><slot></slot></slot></span>
  </span>
`;D(customElements,{tagName:`en-badge`,elementClass:class extends j{static properties={variant:{reflect:!0}};static styles=[W,Kn,ur];constructor(){super(),this.variant=`neutral`}render(){return fr(this.variant)}}});function pr(e,t,n,r){return O`
    ${e} {
      --_en-inset-gap: max(${R(`--en-space-1`)}, ${V({family:`button`})});
      --_en-inset-radius: max(0px, calc(${n} - ${r} - var(--_en-inset-gap)));
      --_en-inset-size: max(${K()}, calc(${ar()} - 2 * var(--_en-inset-gap)));
      --_en-inset-padding: max(0px, calc(${R(`--en-space-control-block`)} - var(--_en-inset-gap)));
    }
    ${t} {
      --_en-inset-action-radius: var(--_en-inset-radius);
      --_en-inset-action-size: var(--_en-inset-size);
      --_en-inset-action-padding: var(--_en-inset-padding);
      margin: var(--_en-inset-gap);
      flex-shrink: 0;
    }
    @media (any-pointer: coarse) {
      ${e} { --_en-inset-size: max(${K(!0)}, calc(${ar(!0)} - 2 * var(--_en-inset-gap))); }
    }
  `}var mr=O`
  .en-button {
    padding-block: var(--_en-inset-action-padding, ${R(`--en-space-control-block`)});
    border-radius: var(--_en-inset-action-radius, ${z(`--en-button-radius`,z(`--en-control-radius`,R(`--en-radius-control`)))});
  }
  .en-button:not(.en-icon-button) { min-block-size: var(--_en-inset-action-size, var(--_en-text-control-block-size)); }
  .en-button.en-icon-button:not([data-icon-only]) {
    min-block-size: var(--_en-inset-action-size, ${q()});
    min-inline-size: var(--_en-inset-action-size, ${q()});
  }
  .en-button[data-icon-only] {
    min-block-size: var(--_en-inset-action-size, var(--_en-icon-button-side));
    min-inline-size: var(--_en-inset-action-size, var(--_en-icon-button-side));
  }
  @media (any-pointer: coarse) {
    .en-button.en-icon-button:not([data-icon-only]) {
      min-block-size: var(--_en-inset-action-size, ${q(!0)});
      min-inline-size: var(--_en-inset-action-size, ${q(!0)});
    }
  }
`;function hr(e,t=!1){return O`${e} { --_en-text-control-block-size: ${ar(t)}; }`}function gr(e){return O`${e} {
    box-sizing: border-box;
    min-inline-size: 0;
    min-block-size: ${q()};
    max-inline-size: 100%;
    padding-block: ${R(`--en-space-control-block`)};
    padding-inline: ${z(`--en-control-inline-padding`,R(`--en-space-control-inline`))};
    border: ${R(`--en-border-width`)} solid ${z(`--en-control-border-color`,R(`--en-color-boundary`))};
    border-radius: ${z(`--en-control-radius`,R(`--en-radius-control`))};
    background: ${z(`--en-control-background`,R(`--en-color-surface`))};
    color: ${z(`--en-control-color`,R(`--en-color-text`))};
    font: inherit;
    text-align: start;
  }`}function _r(e){return O`${e} { min-block-size: var(--_en-text-control-block-size); }`}function vr(e){return O`${e} {
    color: ${R(`--en-color-text-muted`)};
    background: ${R(`--en-color-surface-subtle`)};
    border-color: ${R(`--en-color-boundary`)};
    cursor: default;
  }`}function yr(e){return O`${e} { min-block-size: ${q(!0)}; }`}function br(e){return O`${e} { min-inline-size: ${q(!0)}; }`}function xr(e){return O`${e} { transition: none; }`}function Sr(e){return O`${e} { color: CanvasText !important; background: Canvas !important; border-color: ButtonText !important; }`}function Cr(e){return O`${e} { color: GrayText !important; border-color: GrayText !important; }`}var wr=U(O`
  ${hr(O`.en-button:not(.en-icon-button), .en-button[data-icon-only]`)}
  ${gr(O`.en-button`)}
  ${_r(O`.en-button:not(.en-icon-button)`)}
  ${Xn}
  ${vr(O`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
  ${Qn}
  @media (any-pointer: coarse) {
    ${hr(O`.en-button:not(.en-icon-button), .en-button[data-icon-only]`,!0)}
    ${yr(O`.en-button`)}
    ${_r(O`.en-button:not(.en-icon-button)`)}
    ${br(O`.en-icon-button`)}
  }
  @media (prefers-reduced-motion: reduce) { ${xr(O`.en-button`)} }
  @media (forced-colors: active) {
    ${Sr(O`.en-button`)}
    ${Cr(O`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
    ${$n}
  }
  ${mr}
`),J=e=>e??x,Tr=e=>v`
  <button
    class=${e.iconOnly?`en-button en-icon-button`:`en-button`}
    ?data-icon-only=${e.iconOnly}
    part="control"
    type="button"
    tabindex=${e.tabIndex??0}
    data-variant=${e.variant}
    data-size=${e.size}
    ?disabled=${e.disabled||e.loading}
    aria-pressed=${J(e.pressed??void 0)}
    aria-busy=${e.loading?`true`:`false`}
    aria-haspopup=${J(e.popupRole??void 0)}
    aria-expanded=${J(e.popupExpanded??void 0)}
    aria-disabled=${J(e.ariaDisabled??void 0)}
    aria-invalid=${J(e.ariaInvalid??void 0)}
  >
    ${e.loading?v`<span class="en-spinner" part="indicator" aria-hidden="true"></span>`:null}
    <slot class="en-button__prefix" name="prefix"></slot>
    <span class="en-button__label" part="label"><slot name="label"><slot></slot></slot></span>
    <slot class="en-button__suffix" name="suffix"></slot>
  </button>
`,Er=new WeakMap;function Dr(e,t){Er.set(e,{write:t})}function Or(e){let t=e.getRootNode();return(t.nodeType===9||t.nodeType===11&&`host`in t)&&`getElementById`in t?t:null}var kr=new WeakMap,Ar=class{root;subscribers=new Map;resolved=new Map;observer;constructor(e){this.root=e;let t=(e.nodeType===9?e:e.ownerDocument)?.defaultView?.MutationObserver;this.observer=t?new t(e=>{let t=new Set;for(let n of e){if(n.type===`childList`){if(![...n.addedNodes,...n.removedNodes].some(e=>e.nodeType===1))continue;for(let e of this.subscribers.keys())t.add(e);break}n.oldValue&&t.add(n.oldValue);let e=n.target.id;e&&t.add(e)}for(let e of t)this.notify(e)}):void 0,this.observer?.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`],attributeOldValue:!0})}notify(e){let t=this.subscribers.get(e);if(!t)return;let n=this.root.getElementById(e);if(!(this.resolved.has(e)&&this.resolved.get(e)===n)){this.resolved.set(e,n);for(let r of[...t])this.subscribers.get(e)===t&&t.has(r)&&r(n)}}subscribe(e,t){let n=this.subscribers.get(e);n||this.subscribers.set(e,n=new Set),n.add(t);let r=this.root.getElementById(e);if(!this.resolved.has(e)||this.resolved.get(e)!==r){this.resolved.set(e,r);for(let t of[...n])this.subscribers.get(e)===n&&n.has(t)&&t(r)}else t(r);let i=!1;return()=>{i||(i=!0,n.delete(t),!n.size&&this.subscribers.get(e)===n&&(this.subscribers.delete(e),this.resolved.delete(e)),this.subscribers.size||(this.observer?.disconnect(),kr.get(this.root)===this&&kr.delete(this.root)))}}};function jr(e,t,n){if(!e||!t)return n(null),()=>{};if(!(e.nodeType===9?e:e.ownerDocument)?.defaultView?.MutationObserver)return n(e.getElementById(t)),()=>{};let r=kr.get(e);return r||kr.set(e,r=new Ar(e)),r.subscribe(t,n)}var Mr=class{host;getControl;root=null;ids=``;subscriptions=[];control=null;constructor(e,t){this.host=e,this.getControl=t,e.addController(this)}hostConnected(){this.host.requestUpdate()}hostUpdated(){if(!this.host.isConnected)return;let e=this.getControl();e!==this.control&&(this.clearControl(),this.control=e);let t=Or(this.host),n=this.host.getAttribute(`aria-describedby`)??``;(t!==this.root||n!==this.ids)&&(this.unsubscribe(),this.root=t,this.ids=n,this.subscriptions=[...new Set(n.split(/\s+/).filter(Boolean))].map(e=>jr(t,e,()=>this.forward()))),this.forward()}hostDisconnected(){this.unsubscribe(),this.clearControl()}forward(){if(!this.host.isConnected||!this.control||!(`ariaDescribedByElements`in this.control))return;let e=this.host.ariaDescribedByElements,t=this.control.ariaDescribedByElements;(t?.length!==e?.length||t?.some((t,n)=>t!==e?.[n]))&&(this.control.ariaDescribedByElements=e)}clearControl(){this.control&&`ariaDescribedByElements`in this.control&&(this.control.ariaDescribedByElements=null),this.control=null}unsubscribe(){for(let e of this.subscriptions)e();this.subscriptions=[],this.root=null,this.ids=``}},Nr={tagName:`en-button`,elementClass:class extends j{static properties={variant:{reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},iconOnly:{type:Boolean,attribute:`icon-only`,reflect:!0},popupRole:{attribute:`aria-haspopup`},pressedSemantics:{attribute:`aria-pressed`},popupExpanded:{attribute:`aria-expanded`},disabledSemantics:{attribute:`aria-disabled`},invalidSemantics:{attribute:`aria-invalid`},descriptionIds:{attribute:`aria-describedby`,hasChanged:()=>!0}};static styles=[W,Kn,wr,lr];tabStop=0;descriptions=new Mr(this,()=>this.renderRoot?.querySelector(`button`)??null);constructor(){super(),this.variant=`primary`,this.disabled=!1,this.loading=!1,this.iconOnly=!1,this.popupRole=null,this.pressedSemantics=null,this.popupExpanded=null,this.disabledSemantics=null,this.invalidSemantics=null,this.addEventListener(`click`,e=>{this.getAttribute(`aria-disabled`)===`true`&&(e.preventDefault(),e.stopImmediatePropagation())},{capture:!0}),this.descriptionIds=null,Dr(this,e=>{if(this.tabStop===e)return;this.tabStop=e;let t=this.renderRoot?.querySelector(`button`);t&&(t.tabIndex=e),this.requestUpdate()})}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}get buttonPressed(){return[`true`,`false`,`mixed`].includes(this.pressedSemantics??``)?this.pressedSemantics:null}render(){return Tr({variant:this.variant,size:this.size,disabled:this.disabled,loading:this.loading,iconOnly:this.iconOnly,popupRole:this.popupRole,popupExpanded:this.popupExpanded,ariaDisabled:this.disabledSemantics,ariaInvalid:this.invalidSemantics,tabIndex:this.tabStop,pressed:this.buttonPressed})}updated(){let e=this.renderRoot.querySelector(`button`);if(!e)return;let t=this.disabled||this.loading;e.disabled!==t&&(e.disabled=t),e.tabIndex!==this.tabStop&&(e.tabIndex=this.tabStop);for(let[t,n]of[[`aria-pressed`,this.buttonPressed],[`aria-haspopup`,this.popupRole],[`aria-expanded`,this.popupExpanded],[`aria-disabled`,this.disabledSemantics],[`aria-invalid`,this.invalidSemantics]])n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}}};D(customElements,Nr);var Pr=U(O`.en-panel, .en-card {
  min-inline-size: 0;
  padding: var(--en-surface-padding, var(--_en-sized-space-panel, var(--en-space-panel, 1.5rem)));
  border: var(--en-border-width, 1px) solid var(--en-surface-border-color, var(--en-color-line, rgb(214 220 228 / 1)));
  border-radius: var(--en-surface-radius, var(--_en-sized-radius-container, var(--en-radius-container, 1rem)));
  background: var(--en-surface-background, var(--en-color-surface, rgb(255 255 255 / 1)));
  color: var(--en-surface-color, var(--en-color-text, rgb(27 31 36 / 1)));
  box-shadow: var(--en-surface-shadow, none);
}
.en-card {
  box-shadow: var(--en-card-shadow, var(--en-surface-shadow, none));
  display: flex;
  flex-direction: column;
  gap: var(--en-space-4, 1rem);
  background: var(--en-card-background, var(--en-surface-background, var(--en-color-surface, rgb(255 255 255 / 1))));
}
.en-card__header, .en-card__body, .en-card__footer { min-inline-size: 0; }
.en-card__header { font-weight: var(--en-font-label-strong-weight, 600); }
.en-card__footer { display: flex; align-items: center; flex-wrap: wrap; gap: var(--_en-sized-space-actions, var(--en-space-actions, 0.375rem)); }
.en-card__footer > slot { display: contents; }
.en-inset-surface {
  border-radius: var(--en-inset-child-radius, max(0px, var(--en-inset-outer-radius, var(--_en-sized-radius-container, var(--en-radius-container, 1rem))) - var(--en-inset-distance, var(--en-space-2, 0.5rem))));
}
.en-divider { margin: 0; border: 0; border-block-start: var(--en-border-width, 1px) solid var(--en-divider-color, var(--en-color-line, rgb(214 220 228 / 1))); }
.en-divider[aria-orientation='vertical'] { align-self: stretch; border-block-start: 0; border-inline-start: var(--en-border-width, 1px) solid var(--en-divider-color, var(--en-color-line, rgb(214 220 228 / 1))); }
@media (forced-colors: active) {
  .en-panel, .en-card { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
  .en-divider { border-color: CanvasText; box-shadow: none; }
}
`),Fr=`data-en-optional-slots`;function Ir(e,t){let n=e.getAttribute(Fr);if(n===null)return;let r;try{r=JSON.parse(n)}catch{throw TypeError(`Invalid optional-slot SSR metadata.`)}if(!r||typeof r!=`object`)throw TypeError(`Invalid optional-slot SSR metadata.`);let i=r;if(i.version!==1||!i.slots||typeof i.slots!=`object`||Array.isArray(i.slots)||Object.keys(i.slots).length!==t.length||t.some(e=>typeof i.slots?.[e]!=`boolean`))throw TypeError(`Invalid optional-slot SSR metadata.`);return Object.freeze(Object.fromEntries(t.map(e=>[e,i.slots[e]])))}var Lr=e=>v`
  <div class="en-card" part="base">
    <div class="en-card__header" part="header" ?hidden=${!e.hasHeader}>
      <slot name="header" @slotchange=${e.onSlotChange}></slot>
    </div>
    <div class="en-card__body" part="content"><slot></slot></div>
    <div class="en-card__footer" part="footer" ?hidden=${!e.hasFooter}>
      <slot name="footer" @slotchange=${e.onSlotChange}></slot>
    </div>
  </div>
`;D(customElements,{tagName:`en-card`,elementClass:class extends j{static properties={hasHeader:{state:!0},hasFooter:{state:!0}};static styles=[W,Gn,Pr];constructor(){super(),this.hasHeader=!0,this.hasFooter=!0}willUpdate(){if(this.hasUpdated)return;let e=Ir(this,[`header`,`footer`]);e&&(this.hasHeader=e.header,this.hasFooter=e.footer)}firstUpdated(){this.removeAttribute(Fr);for(let e of this.renderRoot.querySelectorAll(`slot[name]`))this.syncSlotPresence(e)}syncSlotPresence(e){let t=e.assignedNodes({flatten:!0}).some(e=>e.nodeType===1||!!e.textContent?.trim());e.name===`header`&&(this.hasHeader=t),e.name===`footer`&&(this.hasFooter=t)}onSlotChange=e=>{this.syncSlotPresence(e.currentTarget)};render(){return Lr({hasHeader:this.hasHeader,hasFooter:this.hasFooter,onSlotChange:this.onSlotChange})}}});function Rr(e,t){e.inert===t&&(e.inert=!t)}function zr(e){let t=e.currentTarget;e.target===t&&(e.newState===`open`&&Rr(t,!0),queueMicrotask(()=>{if(!t.isConnected)return;let e=t.localName===`dialog`?t.open:t.matches(`:popover-open`);Rr(t,e)}))}var Y=z(`--en-input-border-width`,R(`--en-border-width`)),Br=z(`--en-input-invalid-border-width`,R(`--en-border-invalid-width`)),Vr=z(`--en-input-radius`,z(`--en-control-radius`,R(`--en-radius-control`))),Hr=z(`--en-input-border-color`,z(`--en-control-border-color`,R(`--en-color-boundary`))),Ur=z(`--en-input-hover-border-color`,Hr);function Wr(e,t){return O`
    ${e} { border-radius: ${Vr}; border-width: ${Y}; border-color: ${Hr}; --_en-field-bottom-fallback: ${Hr}; }
    @media (hover: hover) {
      ${e}:hover:where(:not(:disabled):not([aria-disabled='true']):not(:has(:disabled))) { border-color: ${Ur}; --_en-field-bottom-fallback: ${Ur}; }
    }
    ${t} { border-color: ${z(`--en-input-invalid-border-color`,R(`--en-color-danger-text`))}; }
  `}function Gr(e){return O`
    @media (forced-colors: none) {
      ${e} { border-block-end-color: var(--en-input-bottom-border-color, var(--_en-field-bottom-fallback)); }
      @media (hover: hover) {
        :is(${e}):hover { border-block-end-color: var(--en-input-hover-bottom-border-color, var(--en-input-bottom-border-color, var(--_en-field-bottom-fallback))); }
      }
    }
  `}var Kr=O`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,qr=O`
  .en-description { margin: 0; font-size: ${R(`--en-font-ui-size`)}; line-height: ${R(`--en-font-body-line-height`)}; overflow-wrap: break-word; display: flow-root; color: ${R(`--en-color-text-muted`)}; }
  .en-description-fallback,
  .en-description > slot::slotted(:not([hidden])) { display: block; margin-block-start: var(--_en-field-gap, ${z(`--en-field-gap`,R(`--en-space-label-control`))}); }
  .en-description-fallback:empty { display: none; }
  @media (forced-colors: active) { .en-description { color: CanvasText; } }
`,Jr=O`input:is(.en-checkbox, .en-radio, .en-switch)`,Yr=O`${Jr}:enabled:not([aria-disabled='true'])`,Xr=O`.en-choice:has(> ${Jr})`,Zr=O`.en-choice:has(> ${Yr})`,Qr=O`.en-choice:has(> ${Jr}:is(:disabled, [aria-disabled='true']))`;function X(e,t=O``){return O`${t}:where(${e}) > .en-label,
    ${t}:where(${e}) > :where(.en-choice-content) > .en-label`}var $r=z(`--en-choice-label-color`,R(`--en-color-text`)),ei=O`
  @media (forced-colors: none) {
    ${X(Xr)} { color: ${$r}; }
    @media (hover: hover) {
      ${X(O`${Zr}:hover`)} { color: ${z(`--en-choice-label-hover-color`,$r)}; }
    }
    ${X(O`.en-choice:has(> ${Yr}:focus-visible)`)} { color: ${z(`--en-choice-label-focus-color`,$r)}; }
    ${X(O`${Zr}:is(:active, :has(> ${Yr}:active))`)} { color: ${z(`--en-choice-label-pressed-color`,$r)}; }
    /* Equal selector weight makes disabled > pressed > focus-visible > hover > rest.
       Native :disabled also observes fieldsets and the radio group's owned input. */
    ${X(Qr)},
    ${X(Xr,O`:host([aria-disabled='true']) `)} { color: ${z(`--en-choice-label-disabled-color`,$r)}; }
  }
`,ti=O`clamp(0ms, var(--en-dialog-enter-duration, ${R(`--en-duration-enter`)}), 500ms)`,ni=O`clamp(0ms, var(--en-dialog-exit-duration, ${R(`--en-duration-exit`)}), 500ms)`,Z=O`clamp(0px, ${R(`--en-motion-surface-offset`)}, 8px)`,ri=O`clamp(.95, ${R(`--en-motion-surface-scale`)}, 1)`,ii=O`var(--_en-surface-duration, 0ms) var(--_en-surface-ease, linear)`,ai=O`opacity var(--_en-surface-opacity-duration, 0ms) var(--_en-surface-ease, linear), translate ${ii}, scale ${ii}, display ${ii} allow-discrete, overlay ${ii} allow-discrete`;function oi(e,t,n,r,i=O``,a=`popup`){let o=a===`dialog`?O`clamp(0ms, var(--en-dialog-enter-duration, ${R(`--en-duration-enter`)}), 500ms)`:O`clamp(0ms, var(--en-popup-enter-duration, ${R(`--en-duration-enter`)}), 500ms)`,s=a===`dialog`?O`clamp(0ms, var(--en-dialog-exit-duration, ${R(`--en-duration-exit`)}), 500ms)`:O`clamp(0ms, var(--en-popup-exit-duration, ${R(`--en-duration-exit`)}), 500ms)`,c=a===`dialog`?O`var(--en-dialog-enter-ease, ${R(`--en-ease-enter`)})`:O`var(--en-popup-enter-ease, ${R(`--en-ease-enter`)})`,l=a===`dialog`?O`var(--en-dialog-exit-ease, ${R(`--en-ease-exit`)})`:O`var(--en-popup-exit-ease, ${R(`--en-ease-exit`)})`,u=O`:where(${e})${i}`,d=O`${t}${i}`,f=O`${n}${i}`;return O`
    @supports (transition-behavior: allow-discrete) and (overlay: auto) {
      ${u} {
        --_en-surface-duration: ${s};
        --_en-surface-opacity-duration: ${s};
        --_en-surface-ease: ${l};
        opacity: 0;
        transition: ${ai};
      }
      ${d} {
        --_en-surface-duration: ${o};
        /* Modal and menu entry keep content opaque. Fade surfaces reverse
           from their current opacity when reopened during exit. */
        --_en-surface-opacity-duration: ${r===`fade`?o:O`0ms`};
        --_en-surface-ease: ${c};
        opacity: 1;
      }
      ${f} { pointer-events: none; }
      ${r===`elevation`?O`
        /* Opaque command content and its primary focus contour are immediate.
           Elevation adds entry paint without corrupting measured iPhone geometry. */
        @keyframes en-surface-elevation { from { box-shadow: none; } }
        ${d} { animation: en-surface-elevation ${o} ${c}; }
      `:O``}
      @starting-style { ${d} { opacity: ${r===`fade`?0:1}; } }
    }
    @media (prefers-reduced-motion: reduce) {
      ${u} { transition: none !important; animation: none !important; }
    }
    @media (forced-colors: active) {
      ${u} { animation: none; }
    }
  `}var si=O`
  ${oi(O`dialog:is(.en-dialog, .en-drawer)`,O`dialog:is(.en-dialog, .en-drawer)[open]`,O`dialog:is(.en-dialog, .en-drawer):not([open])`,`move`,O``,`dialog`)}
  @supports (transition-behavior: allow-discrete) and (overlay: auto) {
    dialog:is(.en-dialog, .en-drawer) {
      --_en-surface-x: 0px;
      --_en-surface-y: ${Z};
      translate: var(--_en-surface-x) var(--_en-surface-y);
      scale: ${ri};
    }
    /* Share modal travel distance; attachment selects its axis and sign.
       Keep the drawer unscaled so its attached edge stays flush. */
    dialog.en-drawer { --_en-surface-x: ${Z}; --_en-surface-y: 0px; scale: 1; }
    dialog.en-drawer:is([data-placement='start'], [data-placement='left']) { --_en-surface-x: calc(-1 * ${Z}); }
    dialog.en-drawer[data-placement='end']:dir(rtl) { --_en-surface-x: calc(-1 * ${Z}); }
    dialog.en-drawer[data-placement='start']:dir(rtl) { --_en-surface-x: ${Z}; }
    dialog.en-drawer:is([data-placement='top'], [data-placement='bottom']) { --_en-surface-x: 0px; --_en-surface-y: ${Z}; }
    dialog.en-drawer[data-placement='top'] { --_en-surface-y: calc(-1 * ${Z}); }
    dialog:is(.en-dialog, .en-drawer)[open] { translate: 0px 0px; scale: 1; }
    @starting-style {
      dialog:is(.en-dialog, .en-drawer)[open] {
        translate: var(--_en-surface-x) var(--_en-surface-y);
        scale: ${ri};
      }
      dialog.en-drawer[open] { scale: 1; }
    }
    dialog:is(.en-dialog, .en-drawer)::backdrop {
      opacity: 0;
      transition: opacity ${ni} var(--en-dialog-exit-ease, ${R(`--en-ease-exit`)}), display ${ni} allow-discrete, overlay ${ni} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer)[open]::backdrop {
      opacity: 1;
      transition: opacity ${ti} var(--en-dialog-enter-ease, ${R(`--en-ease-enter`)}), display ${ti} allow-discrete, overlay ${ti} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer):not([open])::backdrop { pointer-events: none; }
    @starting-style { dialog:is(.en-dialog, .en-drawer)[open]::backdrop { opacity: 0; } }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog:is(.en-dialog, .en-drawer) { translate: none !important; scale: none !important; }
    dialog:is(.en-dialog, .en-drawer)::backdrop { transition: none !important; }
  }
`,ci=O`
  .en-radio {
    flex: none;
    inline-size: ${z(`--en-choice-size`,R(`--en-size-icon`))};
    block-size: ${z(`--en-choice-size`,R(`--en-size-icon`))};
    margin: 0;
    accent-color: ${R(`--en-color-action`)};
    appearance: none;
    display: inline-grid;
    /* Keep the inline baseline independent of the checked-state grid dot. */
    vertical-align: middle;
    place-items: center;
    box-sizing: border-box;
    border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)};
    border-radius: ${R(`--en-radius-pill`)};
    background: ${R(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-radio:checked { border-color: ${z(`--en-radio-selected-color`,R(`--en-color-action`))}; }
  .en-radio:checked::before { content: ''; inline-size: ${R(`--en-size-choice-dot`)}; block-size: ${R(`--en-size-choice-dot`)}; border-radius: ${R(`--en-radius-pill`)}; background: ${z(`--en-radio-selected-color`,R(`--en-color-action`))}; }
  .en-radio:not(:disabled):active { border-color: ${R(`--en-color-action-pressed`)}; }
  .en-radio:disabled { cursor: default; background: ${R(`--en-color-surface-subtle`)}; border-color: ${R(`--en-color-boundary`)}; }
  .en-radio:disabled::before { background: ${R(`--en-color-text-muted`)}; }
  ${B(O`.en-radio`,O`.en-radio:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-radio)`,G.radio)}
  @media (forced-colors: active) {
    .en-radio { accent-color: auto; background: Canvas; border-color: CanvasText; }
    .en-radio:checked { background: Canvas; border-color: CanvasText; }
    .en-radio:checked::before { background: CanvasText; }
    .en-radio:not(:disabled):active { border-color: Highlight; box-shadow: none; }
    .en-radio:disabled { background: Canvas; border-color: GrayText; }
    .en-radio:disabled::before { background: GrayText; }
    .en-radio:focus-visible { outline-color: CanvasText; }
  }
`,li=O`var(--en-slider-track-size, var(--_en-source-slider-track-size, ${R(`--en-size-range-track`)}))`,ui=O`var(--en-slider-thumb-size, var(--_en-source-slider-thumb-size, ${R(`--en-size-icon`)}))`,di=O`
  block-size: ${li};
  border: 0;
  border-radius: var(--en-slider-track-radius, var(--_en-source-slider-track-radius, ${R(`--en-radius-pill`)}));
  background: linear-gradient(var(--_en-slider-fill-direction, to right), var(--_en-slider-fill-paint) 0%, var(--_en-slider-fill-paint) clamp(0%, var(--en-slider-value-percent, 0%), 100%), var(--_en-slider-track-paint) clamp(0%, var(--en-slider-value-percent, 0%), 100%), var(--_en-slider-track-paint) 100%);
  box-shadow: var(--_en-slider-track-shadow);
`,fi=O`
  box-sizing: border-box;
  inline-size: ${ui};
  block-size: ${ui};
  border: var(--en-slider-thumb-border-width, var(--_en-source-slider-thumb-border-width, ${R(`--en-border-width`)})) solid var(--_en-slider-thumb-border);
  border-radius: var(--en-slider-thumb-radius, var(--_en-source-slider-thumb-radius, ${R(`--en-radius-pill`)}));
  background: var(--_en-slider-thumb-paint);
  box-shadow: var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none));
`,pi=O`
  opacity: var(--en-slider-disabled-thumb-opacity, var(--_en-source-slider-disabled-thumb-opacity, 1));
  background: var(--en-slider-disabled-thumb-background, var(--_en-source-slider-disabled-thumb-background, ${R(`--en-color-text-muted`)}));
  border-color: var(--en-slider-disabled-thumb-border-color, var(--_en-source-slider-disabled-thumb-border-color, ${R(`--en-color-text-muted`)}));
  box-shadow: var(--en-slider-disabled-thumb-shadow, var(--_en-source-slider-disabled-thumb-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none))));
`,mi=O`outline: ${R(`--en-focus-width`)} solid ${R(`--en-color-focus`)}; outline-offset: ${R(`--en-focus-offset`)};`,hi=O`
  .en-range {
    --_en-slider-track-paint: var(--en-slider-track-background, var(--_en-source-slider-track-background, ${R(`--en-color-boundary`)}));
    /* Unpinned native sliders retain the original unfilled track. */
    --_en-slider-fill-paint: var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)));
    --_en-slider-thumb-paint: var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${R(`--en-color-action`)}));
    --_en-slider-track-shadow: var(--en-slider-track-shadow, var(--_en-source-slider-track-shadow, none));
    --_en-slider-thumb-border: var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${R(`--en-color-action`)}));
    --_en-slider-fill-direction: to right;
  }
  .en-range:dir(rtl) { --_en-slider-fill-direction: to left; }
  .en-range-row[data-orientation='vertical'] > .en-range { --_en-slider-fill-direction: to top; }
  @media (hover: hover) {
    .en-range:enabled:not([aria-disabled='true']):hover {
      --_en-slider-thumb-border: var(--en-slider-hover-thumb-border-color, var(--_en-source-slider-hover-thumb-border-color, var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${R(`--en-color-action`)}))));
      --_en-slider-thumb-paint: var(--en-slider-hover-thumb-background, var(--_en-source-slider-hover-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${R(`--en-color-action`)}))));
      --_en-slider-fill-paint: var(--en-slider-hover-fill-background, var(--_en-source-slider-hover-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
    }
  }
  .en-range:enabled:not([aria-disabled='true']):active {
    --_en-slider-thumb-border: var(--en-slider-pressed-thumb-border-color, var(--_en-source-slider-pressed-thumb-border-color, var(--en-slider-thumb-border-color, var(--_en-source-slider-thumb-border-color, ${R(`--en-color-action`)}))));
    --_en-slider-thumb-paint: var(--en-slider-pressed-thumb-background, var(--_en-source-slider-pressed-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${R(`--en-color-action`)}))));
    --_en-slider-fill-paint: var(--en-slider-pressed-fill-background, var(--_en-source-slider-pressed-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
  }
  @media (hover: hover) {
    .en-range:enabled:not([aria-disabled='true']):hover:active {
      --_en-slider-thumb-paint: var(--en-slider-hover-pressed-thumb-background, var(--_en-source-slider-hover-pressed-thumb-background, var(--en-slider-pressed-thumb-background, var(--_en-source-slider-pressed-thumb-background, var(--en-slider-thumb-background, var(--_en-source-slider-thumb-background, ${R(`--en-color-action`)}))))));
      --_en-slider-fill-paint: var(--en-slider-hover-pressed-fill-background, var(--_en-source-slider-hover-pressed-fill-background, var(--en-slider-pressed-fill-background, var(--_en-source-slider-pressed-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))))));
    }
  }
  .en-range:disabled {
    opacity: var(--en-slider-disabled-opacity, var(--_en-source-slider-disabled-opacity, 1));
    --_en-slider-track-shadow: var(--en-slider-disabled-track-shadow, var(--_en-source-slider-disabled-track-shadow, var(--en-slider-track-shadow, var(--_en-source-slider-track-shadow, none))));
    --_en-slider-track-paint: var(--en-slider-disabled-track-background, var(--_en-source-slider-disabled-track-background, var(--en-slider-track-background, var(--_en-source-slider-track-background, ${R(`--en-color-boundary`)}))));
    --_en-slider-disabled-fill-paint: var(--en-slider-disabled-fill-background, var(--_en-source-slider-disabled-fill-background, var(--en-slider-fill-background, var(--_en-source-slider-fill-background, var(--_en-slider-track-paint)))));
    --_en-slider-fill-paint: color-mix(in srgb, var(--_en-slider-disabled-fill-paint) calc(100% * clamp(0, var(--en-slider-disabled-fill-opacity, var(--_en-source-slider-disabled-fill-opacity, 1)), 1)), var(--_en-slider-track-paint));
  }
  @supports selector(input::-webkit-slider-thumb) {
    .en-range { appearance: none; background: none; cursor: pointer; }
    .en-range::-webkit-slider-runnable-track { ${di} }
    .en-range::-webkit-slider-thumb { appearance: none; ${fi} margin-block-start: calc((${li} - ${ui}) / 2); }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-webkit-slider-thumb { ${mi} }
    @media (hover: hover) { .en-range:enabled:not([aria-disabled='true']):hover::-webkit-slider-thumb { box-shadow: var(--en-slider-thumb-hover-shadow, var(--_en-source-slider-thumb-hover-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); } }
    .en-range:enabled:not([aria-disabled='true']):focus-visible::-webkit-slider-thumb { box-shadow: var(--en-slider-thumb-focus-shadow, var(--_en-source-slider-thumb-focus-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); }
    .en-range:disabled::-webkit-slider-thumb { ${pi} }
    @media (forced-colors: active) {
      .en-range::-webkit-slider-runnable-track { background: ButtonText; box-shadow: none; }
      .en-range::-webkit-slider-thumb { background: Highlight; border-color: Highlight; box-shadow: none; }
      .en-range:disabled::-webkit-slider-thumb { background: GrayText; border-color: GrayText; box-shadow: none; }
      .en-range:focus-visible::-webkit-slider-thumb { outline-color: CanvasText; }
      .en-range:enabled:not([aria-disabled='true']):is(:hover, :focus-visible)::-webkit-slider-thumb { box-shadow: none; }
    }
  }
  @supports selector(input::-moz-range-thumb) {
    .en-range { appearance: none; background: none; cursor: pointer; }
    .en-range::-moz-range-track { ${di} }
    .en-range::-moz-range-progress { background: transparent; border: 0; }
    .en-range::-moz-range-thumb { ${fi} }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-moz-range-thumb { ${mi} }
    @media (hover: hover) { .en-range:enabled:not([aria-disabled='true']):hover::-moz-range-thumb { box-shadow: var(--en-slider-thumb-hover-shadow, var(--_en-source-slider-thumb-hover-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); } }
    .en-range:enabled:not([aria-disabled='true']):focus-visible::-moz-range-thumb { box-shadow: var(--en-slider-thumb-focus-shadow, var(--_en-source-slider-thumb-focus-shadow, var(--en-slider-thumb-shadow, var(--_en-source-slider-thumb-shadow, none)))); }
    .en-range:disabled::-moz-range-thumb { ${pi} }
    @media (forced-colors: active) {
      .en-range::-moz-range-track { background: ButtonText; box-shadow: none; }
      .en-range::-moz-range-thumb { background: Highlight; border-color: Highlight; box-shadow: none; }
      .en-range:disabled::-moz-range-thumb { background: GrayText; border-color: GrayText; box-shadow: none; }
      .en-range:focus-visible::-moz-range-thumb { outline-color: CanvasText; }
      .en-range:enabled:not([aria-disabled='true']):is(:hover, :focus-visible)::-moz-range-thumb { box-shadow: none; }
    }
  }
  .en-range:disabled { cursor: default; }
   .en-range::-webkit-slider-thumb { transition: background-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, border-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, box-shadow var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, scale clamp(0ms, var(--en-slider-thumb-release-duration, 80ms), 200ms) ${R(`--en-ease-standard`)}; }
   .en-range:not(:disabled):active::-webkit-slider-thumb { scale: clamp(.9, var(--en-slider-thumb-pressed-scale, 1), 1.25); transition-duration: var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), clamp(0ms, var(--en-slider-thumb-press-duration, 80ms), 200ms); }
  @media (prefers-reduced-motion: reduce) {  .en-range::-webkit-slider-thumb { scale: none !important; transition: none !important; } }
  :host([data-press=none])  .en-range::-webkit-slider-thumb { scale: none !important; }

   .en-range::-moz-range-thumb { transition: background-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, border-color var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, box-shadow var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)) ${R(`--en-ease-standard`)}, scale clamp(0ms, var(--en-slider-thumb-release-duration, 80ms), 200ms) ${R(`--en-ease-standard`)}; }
   .en-range:not(:disabled):active::-moz-range-thumb { scale: clamp(.9, var(--en-slider-thumb-pressed-scale, 1), 1.25); transition-duration: var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), var(--en-slider-paint-duration, var(--_en-source-slider-paint-duration, 0ms)), clamp(0ms, var(--en-slider-thumb-press-duration, 80ms), 200ms); }
  @media (prefers-reduced-motion: reduce) {  .en-range::-moz-range-thumb { scale: none !important; transition: none !important; } }
  :host([data-press=none])  .en-range::-moz-range-thumb { scale: none !important; }

`,gi=O`
  .en-link {
    color: ${R(`--en-color-link`)};
    text-decoration: underline;
    text-underline-offset: ${R(`--en-space-0-5`)};
    overflow-wrap: break-word;
  }
  .en-link:not([aria-disabled='true']):active { text-decoration-thickness: .2em; }
  .en-link:visited { color: ${R(`--en-color-link`)}; }
`,_i=O`.en-link[aria-disabled='true'] { color: ${R(`--en-color-text-muted`)}; cursor: default; }`,vi=O`.en-link, .en-link:visited { color: LinkText; }`,yi=z(`--en-input-inline-padding`,z(`--en-control-inline-padding`,R(`--en-space-control-inline`))),bi=Vr,xi=O`max(0px, ${bi} - ${Y})`,Si=O`max(
  ${R(`--en-space-control-block`)},
  calc((var(--_en-text-control-block-size) - ${R(`--en-font-input-size`)} * ${R(`--en-font-input-line-height`)}) / 2 - ${Y})
)`,Ci=U(O`
  /* Compute on each consumer so local token/part overrides retain their scope. */
  ${hr(O`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`)}
  ${gr(O`.en-control, .en-button, .en-input, .en-textarea, .en-select`)}
  ${_r(O`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
  /* Field tokens customize inputs without changing action and choice surfaces.
     Family refinements take precedence over shared control defaults. */
  .en-input, .en-textarea, .en-select {
    padding-inline: ${yi};
    background: ${z(`--en-input-background`,z(`--en-control-background`,R(`--en-color-surface`)))};
    color: ${z(`--en-input-color`,z(`--en-control-color`,R(`--en-color-text`)))};
  }
  ${Xn}
  ${gi}
  ${vr(O`:is(.en-button, .en-input, .en-textarea, .en-select, .en-control):is(:disabled, [aria-disabled='true'])`)}
  ${_i}
  .en-input, .en-textarea, .en-select {
    inline-size: 100%;
    font: ${R(`--en-font-input-weight`)} ${R(`--en-font-input-size`)} / ${R(`--en-font-input-line-height`)} ${R(`--en-font-input-family`)}; font-style: ${R(`--en-font-input-style`)}; letter-spacing: ${R(`--en-font-input-tracking`)};
  }
  /* Apply after the font shorthand so editable numeric content retains equal
     digit widths. Input modes also cover text-based numeric editors. */
  .en-input:is(.en-time-input, [type='number'], [type='date'], [type='time'], [type='datetime-local'], [type='month'], [type='week'], [type='tel']),
  :is(.en-input, .en-textarea):is([inputmode='numeric'], [inputmode='decimal'], [inputmode='tel']) {
    font-variant-numeric: tabular-nums;
  }
  /* Use the shared text-field surface and target envelope around the native
     date editor. Keep its fields, separators and calendar-picker activation. */
  .en-input[type='date'] {
    -webkit-appearance: none;
    appearance: none;
    padding-block: ${Si};
  }
  .en-input[type='date']::-webkit-datetime-edit { padding: 0; }
  .en-input[type='date']::-webkit-datetime-edit-fields-wrapper { padding-block: 0; }
  .en-input[type='date']::-webkit-datetime-edit-year-field,
  .en-input[type='date']::-webkit-datetime-edit-month-field,
  .en-input[type='date']::-webkit-datetime-edit-day-field { padding-block: 0; }
  .en-input[type='date']::-webkit-date-and-time-value {
    margin-block: 0;
    text-align: inherit;
  }
  .en-input::placeholder, .en-textarea::placeholder { color: ${R(`--en-color-text-muted`)}; opacity: 1; }
  .en-text-input, .en-textarea { padding-block: ${Si}; }
  .en-textarea { resize: block; }
  .en-input[aria-invalid='true'], .en-textarea[aria-invalid='true'], .en-select[aria-invalid='true'], .en-control[data-invalid] {
    border-color: ${R(`--en-color-danger-text`)};
  }
  .en-input:user-invalid, .en-textarea:user-invalid, .en-select:user-invalid { border-color: ${R(`--en-color-danger-text`)}; }
  /* The text-field marker keeps stronger invalid geometry out of other native controls.
     Preserve border + padding on each edge, including scoped padding/base-border tokens. */
  .en-text-input:is([aria-invalid='true'], :user-invalid) {
    border-width: ${Br};
    padding-block: max(0px, calc(${Si} + ${Y} - ${Br}));
    padding-inline: max(0px, calc(${yi} + ${Y} - ${Br}));
  }
  ${Wr(O`:is(.en-input, .en-textarea, .en-select, .en-number-group)`,O`:is(.en-input, .en-textarea, .en-select)[aria-invalid='true'], :is(.en-input, .en-textarea, .en-select):user-invalid, .en-number-group[data-invalid]`)}
  .en-input-group { display: flex; align-items: stretch; gap: ${R(`--en-space-1`)}; min-inline-size: 0; }
  .en-input-group > .en-input { flex: 1 1 auto; inline-size: 0; min-inline-size: 0; }
  .en-number-group {
    gap: 0;
    padding: 0;
    border: ${Y} solid ${z(`--en-input-border-color`,z(`--en-control-border-color`,R(`--en-color-boundary`)))};
    border-radius: ${bi};
    background: ${z(`--en-input-background`,z(`--en-control-background`,R(`--en-color-surface`)))};
  }
  .en-number-group[data-invalid] { border-color: ${z(`--en-input-invalid-border-color`,R(`--en-color-danger-text`))}; }
  ${Gr(O`
    :is(.en-input, .en-textarea, .en-select):where(:not(:disabled):not([aria-disabled='true']):not([data-invalid]):not([aria-invalid='true']):not(:user-invalid)),
    .en-number-group:where(:not([data-invalid]):not([aria-invalid='true']):not([aria-disabled='true']):has(> .en-number-input:enabled:not([aria-disabled='true']):not([aria-invalid='true']):not(:user-invalid)))
  `)}
  .en-number-group > :is(.en-number-input, .en-number-step, button.en-button.en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${Y}), ${R(`--en-size-target-min`)}); }
  .en-number-group > .en-number-input { border: 0; border-radius: 0; background: none; appearance: textfield; }
  .en-number-input::-webkit-inner-spin-button, .en-number-input::-webkit-outer-spin-button { appearance: none; margin: 0; }
  .en-number-step {
    flex: none;
    min-inline-size: ${q()};
    padding-inline: ${R(`--en-space-control-block`)};
    border: 0;
    border-inline-start: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)};
    border-radius: 0;
    background: ${R(`--en-color-surface-subtle`)};
    color: ${R(`--en-color-text`)};
  }
  /* Match the frame's override as well as its token. Keep overflow visible so
     consumer-defined outward focus contours remain intact. */
  .en-number-step:not(:disabled):not([aria-disabled='true']):active { background: var(--en-button-pressed-background, ${R(`--en-color-accent-subtle`)}); }
  .en-number-step:last-child { border-start-end-radius: ${xi}; border-end-end-radius: ${xi}; }
  .en-number-step:first-child { border-inline-start: 0; border-inline-end: ${R(`--en-border-width`)} solid ${R(`--en-color-line`)}; border-start-start-radius: ${xi}; border-end-start-radius: ${xi}; }

  .en-color-control { cursor: pointer; padding: ${R(`--en-space-control-block`)}; block-size: var(--_en-text-control-block-size); }
  .en-color-control::-webkit-color-swatch-wrapper { padding: 0; }
  .en-color-control::-webkit-color-swatch { border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)}; border-radius: max(0px, ${R(`--en-radius-control`)} - ${R(`--en-space-control-block`)}); }
  .en-color-control::-moz-color-swatch { border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)}; border-radius: max(0px, ${R(`--en-radius-control`)} - ${R(`--en-space-control-block`)}); }
  ${ci}
  .en-checkbox, .en-switch {
    flex: none;
    inline-size: ${z(`--en-choice-size`,R(`--en-size-icon`))};
    block-size: ${z(`--en-choice-size`,R(`--en-size-icon`))};
    margin: 0;
    accent-color: ${R(`--en-color-action`)};
  }
  .en-checkbox {
    appearance: none;
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)};
    background: ${R(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-checkbox { border-radius: ${R(`--en-radius-choice`)}; }
  .en-checkbox:checked, .en-checkbox:indeterminate { background: ${R(`--en-color-action`)}; border-color: ${R(`--en-color-action`)}; }
  .en-checkbox:checked::before {
    content: '';
    box-sizing: border-box;
    inline-size: ${R(`--en-size-choice-mark-inline`)};
    block-size: ${R(`--en-size-choice-mark-block`)};
    /* The check is directional artwork, not an inline-layout edge; never mirror it in RTL. */
    border-right: ${R(`--en-size-choice-mark-stroke`)} solid ${R(`--en-color-on-action`)};
    border-bottom: ${R(`--en-size-choice-mark-stroke`)} solid ${R(`--en-color-on-action`)};
    transform: rotate(45deg);
  }
  .en-checkbox:indeterminate::before { content: ''; inline-size: ${R(`--en-size-choice-mark-block`)}; block-size: 0; border: 0; border-block-end: ${R(`--en-size-choice-mark-stroke`)} solid ${R(`--en-color-on-action`)}; transform: none; }
  .en-checkbox:disabled { cursor: default; background: ${R(`--en-color-surface-subtle`)}; border-color: ${R(`--en-color-boundary`)}; }
  .en-checkbox:disabled::before { border-color: ${R(`--en-color-text-muted`)}; }
  .en-switch {
    position: relative;
    appearance: none;
    box-sizing: border-box;
    inline-size: ${z(`--en-switch-inline-size`,R(`--en-size-switch-inline`))};
    block-size: ${z(`--en-switch-block-size`,R(`--en-size-switch-block`))};
    border: ${R(`--en-border-width`)} solid ${R(`--en-color-boundary`)};
    border-radius: ${R(`--en-radius-pill`)};
    background: ${R(`--en-color-surface-subtle`)};
    cursor: pointer;
  }
  .en-switch::before {
    content: '';
    pointer-events: none;
    position: absolute;
    inset-block-start: ${R(`--en-space-switch-inset`)};
    inset-inline-start: ${R(`--en-space-switch-inset`)};
    --_en-switch-thumb-inline: ${z(`--en-switch-thumb-size`,R(`--en-size-switch-thumb`))};
    inline-size: var(--_en-switch-thumb-inline);
    block-size: ${z(`--en-switch-thumb-size`,R(`--en-size-switch-thumb`))};
    border-radius: ${R(`--en-radius-pill`)};
    background: ${R(`--en-color-text-muted`)};
    transition: inset-inline-start var(--_en-press-duration, ${R(`--en-duration-fast`)}) ${R(`--en-ease-standard`)}, inline-size var(--_en-press-duration, ${R(`--en-duration-fast`)}) ${R(`--en-ease-standard`)};
  }
  .en-switch:checked { background: ${R(`--en-color-action`)}; border-color: ${R(`--en-color-action`)}; }
  .en-switch:checked::before { inset-inline-start: calc(100% - var(--_en-switch-thumb-inline) - ${R(`--en-space-switch-inset`)}); background: ${R(`--en-color-on-action`)}; }
  .en-switch:not(:disabled):is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: clamp(0px, var(--en-switch-thumb-pressed-size, var(--en-switch-thumb-size, ${R(`--en-size-switch-thumb`)})), calc(100% - 2 * ${R(`--en-space-switch-inset`)})); }
  @media (prefers-reduced-motion: reduce) { .en-switch:is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: var(--en-switch-thumb-size, ${R(`--en-size-switch-thumb`)}); transition: none; } }
  :host([data-press=none]) .en-switch:is(:active, .en-choice:active > .en-switch)::before { --_en-switch-thumb-inline: var(--en-switch-thumb-size, ${R(`--en-size-switch-thumb`)}); }
  .en-switch:disabled { cursor: default; border-color: ${R(`--en-color-boundary`)}; background: ${R(`--en-color-surface-subtle`)}; }
  :is(.en-checkbox, .en-switch):not(:disabled):active { border-color: ${R(`--en-color-action-pressed`)}; }
  .en-switch:disabled::before { background: ${R(`--en-color-text-muted`)}; }
  .en-range { inline-size: 100%; min-inline-size: ${R(`--en-size-target-min`)}; min-block-size: ${q()}; margin: 0; accent-color: ${R(`--en-color-action`)}; }
  .en-range-row { display: flex; align-items: center; gap: ${R(`--en-space-3`)}; min-inline-size: 0; }
  .en-range-row > .en-range { flex: 1 1 auto; inline-size: 0; }
  .en-range-row[data-editable] { flex-wrap: wrap; }
  .en-range-row > .en-range-editor {
    flex: 0 1 calc(3 * ${R(`--en-size-control-min`)});
    inline-size: calc(3 * ${R(`--en-size-control-min`)});
    min-inline-size: min(100%, ${R(`--en-size-target-min`)});
    font-variant-numeric: tabular-nums;
  }
  /* The value axis alone becomes vertical. Labels, output and number editing
     retain the surrounding writing direction and normal text layout. */
  .en-range-row[data-orientation='vertical'] { flex-direction: column; flex-wrap: nowrap; }
  .en-range-row[data-orientation='vertical'] > .en-range {
    writing-mode: vertical-lr;
    direction: rtl;
    flex: none;
    inline-size: ${z(`--en-slider-length`,R(`--en-size-range-length`))};
    min-inline-size: ${q()};
    block-size: ${q()};
  }
  .en-range-row[data-orientation='vertical'] > .en-range-editor {
    flex: none;
    inline-size: min(100%, calc(3 * ${R(`--en-size-control-min`)}));
  }
  .en-range-error[data-pending] { visibility: hidden; }
  .en-range-row > output { flex: none; font-variant-numeric: tabular-nums; color: ${R(`--en-color-text`)}; }
  ${B(O`.en-checkbox`,O`.en-checkbox:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-checkbox)`,G.checkbox)}
  ${B(O`.en-switch`,O`.en-switch:not(:disabled):not([data-press='none']):is(:active, .en-choice:active > .en-switch)`,G.switch)}
  ${B(O`.en-select`,O`.en-select:not(:disabled):not([data-press='none']):active`,G.select)}
  ${B(O`.en-number-step`,O`.en-number-step:not(:disabled):not([aria-disabled='true']):not([data-press='none']):active`,G[`number-step`])}
  ${er}
  ${nr}
  ${H(O`.en-number-group > .en-number-input`,{family:`input`,inset:!0,halo:!1})}
  ${H(O`.en-number-group > .en-number-step`,{family:`button`,inset:!0,halo:!1})}
  ${hi}
  @media (any-pointer: coarse) {
    ${hr(O`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`,!0)}
    ${yr(O`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-range`)}
    .en-range-row[data-orientation='vertical'] > .en-range { min-inline-size: ${q(!0)}; }
    ${_r(O`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
    .en-color-control { block-size: var(--_en-text-control-block-size); }
    ${br(O`.en-icon-button, .en-number-step`)}
    .en-number-group > :is(.en-number-input, .en-number-step, button.en-button.en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${Y}), ${K(!0)}); }
  }
  @media (prefers-reduced-motion: reduce) { ${xr(O`.en-button, .en-switch::before`)} }
  @media (forced-colors: active) {
    ${Sr(O`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-number-group`)}
    ${vi}
    ${Cr(O`:is(.en-button, .en-control, .en-input, .en-textarea, .en-select):is(:disabled, [aria-disabled='true']), .en-link[aria-disabled='true']`)}
    ${$n}
    .en-checkbox, .en-switch, .en-range { accent-color: auto; }
    .en-checkbox { background: Canvas; border-color: CanvasText; }
    .en-checkbox:checked, .en-checkbox:indeterminate { background: Canvas; border-color: CanvasText; }
    .en-checkbox::before { border-color: CanvasText; }
    .en-checkbox:disabled { background: Canvas; border-color: GrayText; }
    .en-checkbox:disabled::before { border-color: GrayText; }
    .en-checkbox:focus-visible, .en-switch:focus-visible { outline-color: CanvasText; }
    .en-switch { background: Canvas; border-color: ButtonText; }
    .en-switch::before { background: ButtonText; }
    .en-switch:checked { background: Highlight; border-color: Highlight; }
    .en-switch:checked::before { background: HighlightText; }
  .en-switch:disabled { background: Canvas; border-color: GrayText; }
    :is(.en-checkbox, .en-switch):not(:disabled):active { border-color: Highlight; box-shadow: none; }
  .en-switch:disabled::before { background: GrayText; }
  }
  ${mr}
`),wi=z(`--en-option-list-radius`,z(`--en-overlay-radius`,R(`--en-radius-container`))),Ti=O`max(${z(`--en-option-list-padding`,z(`--en-overlay-padding`,R(`--en-space-1`)))}, ${V({family:`option`,inset:!0})})`;U(O`
  .en-select { min-inline-size: 0; max-inline-size: 100%; white-space: nowrap; text-overflow: ellipsis; }
  .en-select > button { display: none; }
  /* Styling the closed control does not replace its OS picker. Keep this
     fallback outside base-select; ordinary select pseudos are not portable. */
  @supports selector(:has(> .en-select)) {
    @supports not ((appearance: base-select) and selector(::picker(select))) {
      .en-select {
        -webkit-appearance: none;
        appearance: none;
        padding-inline-end: calc(${yi} + ${R(`--en-size-icon`)} + ${R(`--en-space-icon-label`)});
        min-block-size: max(var(--_en-text-control-block-size), calc(${R(`--en-size-icon`)} + 2 * ${R(`--en-space-control-block`)} + 2 * ${R(`--en-border-width`)}));
      }
      .en-field-focus-frame:has(> .en-select)::before {
        content: '';
        position: absolute;
        z-index: 1;
        inset-inline-end: calc(${yi} + ${R(`--en-border-width`)});
        inset-block-start: 50%;
        translate: 0 -50%;
        inline-size: ${R(`--en-size-icon`)};
        block-size: ${R(`--en-size-icon`)};
        color: ${R(`--en-color-text-muted`)};
        background-color: currentColor;
        mask: ${Kr} center / contain no-repeat;
        pointer-events: none;
      }
      @media (forced-colors: active) {
        .en-field-focus-frame:has(> .en-select)::before { forced-color-adjust: none; color: ButtonText; }
        .en-field-focus-frame:has(> .en-select:disabled)::before { color: GrayText; }
      }
    }
  }
  @supports (appearance: base-select) and selector(::picker(select)) {
    .en-select, .en-select::picker(select) { appearance: ${z(`--en-select-appearance`,O`base-select`)}; }
    .en-select { align-items: center; gap: ${R(`--en-space-icon-label`)}; }
    /* Give the browser-owned label a shrinkable box separate from the caret.
       The implicit select button's anonymous text cannot be truncated reliably. */
    .en-select > button { all: unset; display: block; flex: 1; min-inline-size: 0; }
    .en-select selectedcontent { display: block; min-inline-size: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .en-select::picker(select) {
      padding: ${Ti};
      border: ${R(`--en-border-width`)} solid ${z(`--en-option-list-border-color`,z(`--en-overlay-border-color`,R(`--en-color-boundary`)))};
      border-radius: ${wi};
      background: ${z(`--en-option-list-background`,z(`--en-overlay-background`,R(`--en-color-surface-raised`)))};
      color: ${z(`--en-option-list-color`,z(`--en-overlay-color`,R(`--en-color-text`)))};
      box-shadow: ${z(`--en-option-list-shadow`,R(`--en-shadow-overlay`))};
      max-block-size: min(${z(`--en-option-list-max-block-size`,z(`--en-overlay-max-block-size`,R(`--en-layout-panel-preferred`)))}, calc(100dvh - ${R(`--en-space-8`)}));
      overflow: auto;
    }
    ${oi(O`.en-select`,O`.en-select:open`,O`.en-select:not(:open)`,`fade`,O`::picker(select)`)}
    .en-select option {
      white-space: normal; overflow-wrap: anywhere;
      position: relative;
      min-block-size: ${q()};
      padding: ${z(`--en-option-block-padding`,R(`--en-space-control-block`))} ${z(`--en-option-inline-padding`,R(`--en-space-control-inline`))};
      border-radius: ${z(`--en-option-radius`,O`max(0px, ${wi} - ${Ti} - ${R(`--en-border-width`)})`)};
    }
    .en-select option + option { margin-block-start: ${z(`--en-option-list-gap`,O`0px`)}; }
    ${Jn({base:O`.en-select option`,selected:O`.en-select option:checked`,hover:O`.en-select option:not(:disabled):hover`,focus:O`.en-select option:not(:disabled):focus-visible`,pressed:O`.en-select option:not(:disabled):active`,disabled:O`.en-select option:disabled`,restBackground:O`transparent`,restColor:z(`--en-option-list-color`,z(`--en-overlay-color`,O`inherit`)),selectedColor:z(`--en-option-list-color`,z(`--en-overlay-color`,R(`--en-color-action-text`))),hoverBackground:R(`--en-color-selected`)})}
    .en-select option:not(:disabled):focus-visible { z-index: 1; }
    @media (hover: hover) { .en-select option:not(:disabled):hover { z-index: 1; } }
    /* Native :active is pressed activation, not the combobox's keyboard candidate. */
    ${Un(O`.en-select option:not(:disabled):focus-visible`,{family:`option`,inset:!0,restSelector:O`.en-select option`})}
    @media (hover: hover) { ${Un(O`.en-select option:not(:disabled):hover`,{family:`option`,inset:!0,restSelector:O`.en-select option`})} }
    .en-select::picker-icon {
      content: '';
      inline-size: ${R(`--en-size-icon`)};
      block-size: ${R(`--en-size-icon`)};
      flex: none;
      color: ${R(`--en-color-text-muted`)};
      background-color: currentColor;
      mask: ${Kr} center / contain no-repeat;
    }
    @media (any-pointer: coarse) { .en-select option { min-block-size: ${q(!0)}; } }
    @media (forced-colors: active) {
      .en-select::picker(select) { background: Canvas; color: CanvasText; border-color: ButtonText; box-shadow: none; }
      .en-select option { background: Canvas; color: CanvasText; }
      .en-select option:checked, .en-select option:not(:disabled):focus-visible { background: Highlight; color: HighlightText; outline-color: HighlightText; }
      @media (hover: hover) { .en-select option:not(:disabled):hover { background: Highlight; color: HighlightText; outline-color: HighlightText; } }
      .en-select option:disabled { color: GrayText; }
      /* Keep the decorative mask visible while using the user's system colors. */
      .en-select::picker-icon { forced-color-adjust: none; color: ButtonText; }
      .en-select:disabled::picker-icon { color: GrayText; }
    }
  }
`);var Ei=U(O`
  .en-field, .en-rating-field { --_en-field-gap: ${z(`--en-field-gap`,R(`--en-space-label-control`))}; }
  .en-field { display: flex; flex-direction: column; min-inline-size: 0; gap: 0; }
  .en-field > :not(:first-child):not(.en-description),
  .en-choice-content > :not(:first-child):not(.en-description) { margin-block-start: var(--_en-field-gap); }
  /* A fieldset legend already separates its first content through its margin. */
  .en-field > .en-legend + :not(.en-description) { margin-block-start: 0; }
  .en-label { display: block; color: ${R(`--en-color-text`)}; font-weight: ${R(`--en-font-label-strong-weight`)}; overflow-wrap: break-word; }
  ${qr}
  ${ei}
  .en-error { margin: 0; font-size: ${R(`--en-font-ui-size`)}; line-height: ${R(`--en-font-body-line-height`)}; overflow-wrap: break-word; }
  .en-error { color: ${R(`--en-color-danger-text`)}; }
  .en-choice { display: flex; align-items: center; gap: ${R(`--en-space-icon-label`)}; min-block-size: ${q()}; min-inline-size: ${R(`--en-size-target-min`)}; cursor: pointer; }
  .en-choice > :where(.en-label, .en-choice-content) { min-inline-size: 0; }
  .en-choice-content { --_en-field-gap: ${z(`--en-field-gap`,R(`--en-space-control-description`))}; display: flex; flex-direction: column; gap: 0; }
  .en-fieldset { margin: 0; padding: 0; min-inline-size: 0; border: 0; }
  .en-legend { padding: 0; margin-block-end: ${R(`--en-space-label-control`)}; font-weight: ${R(`--en-font-label-strong-weight`)}; }
  .en-form-stack { display: flex; flex-direction: column; gap: ${R(`--en-space-fields`)}; }
  .en-validation-summary { padding: ${R(`--en-space-panel`)}; border: ${R(`--en-border-width`)} solid ${R(`--en-color-danger-text`)}; border-radius: ${R(`--en-radius-container`)}; }
  .en-validation-summary :where(ul, ol) { padding-inline-start: ${R(`--en-space-6`)}; }
  @media (any-pointer: coarse) { .en-choice { min-block-size: ${q(!0)}; min-inline-size: ${K(!0)}; } }
  @media (forced-colors: active) { .en-label, .en-error { color: CanvasText; } .en-validation-summary { border-color: CanvasText; } }
`),Di=U(O`
  .en-adorned { display:flex !important; align-items:center; border:${Y} solid ${z(`--en-input-border-color`,R(`--en-color-boundary`))}; border-radius:${Vr}; background:${z(`--en-input-background`,R(`--en-color-surface`))}; --_en-field-bottom-fallback:${z(`--en-input-border-color`,R(`--en-color-boundary`))}; }
  .en-adorned > input { flex:1; min-inline-size:0; border:0; background:transparent; }
  .en-adorned:has(:focus-visible) { outline:var(--en-input-focus-width, ${R(`--en-focus-width`)}) solid var(--en-input-focus-color, ${R(`--en-color-focus`)}); outline-offset:var(--en-input-focus-offset, ${R(`--en-focus-offset`)}); }
  .en-adorned > input:focus-visible { outline:none; box-shadow:none; }
  .en-adorned[data-invalid] { border-color:var(--en-input-invalid-border-color, ${R(`--en-color-danger-text`)}); }
  ${Gr(O`.en-adorned:where(:not([data-invalid]):not([aria-invalid='true']):not([aria-disabled='true']):has(> input:enabled:not([aria-disabled='true']):not([aria-invalid='true']):not(:user-invalid)))`)}
  .en-adorned slot::slotted(*) { margin-inline:${R(`--en-space-2`)}; }
  ${pr(O`.en-adorned`,O`.en-adorned slot[name='help-action']::slotted(*)`,Vr,Y)}
`),Oi=`(width < ${kn(`--en-layout-dialog-collapse`)})`,ki=U(O`
  .en-dialog, .en-drawer, .en-popover, .en-tooltip {
    /* A companion may supply this library-owned source default on the surface.
       Reset it here so nested overlays cannot inherit another surface's width. */
    --_en-source-overlay-max-inline-size: initial;
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: min(${z(`--en-overlay-max-inline-size`,O`var(--_en-source-overlay-max-inline-size, ${R(`--en-layout-form-max`)})`)}, calc(100% - ${R(`--en-space-8`)}));
    max-block-size: ${z(`--en-overlay-max-block-size`,O`calc(100dvh - ${R(`--en-space-8`)})`)};
    padding: ${z(`--en-overlay-padding`,R(`--en-space-panel`))};
    border: ${R(`--en-border-width`)} solid ${z(`--en-overlay-border-color`,R(`--en-color-boundary`))};
    border-radius: ${z(`--en-overlay-radius`,R(`--en-radius-dialog`))};
    background: ${z(`--en-overlay-background`,R(`--en-color-surface-raised`))};
    color: ${z(`--en-overlay-color`,R(`--en-color-text`))};
    font: inherit;
    text-align: start;
    overflow: auto;
    box-shadow: ${R(`--en-shadow-overlay`)};
  }
  ${oi(O`.en-popover[popover]`,O`.en-popover:popover-open`,O`.en-popover[popover]:not(:popover-open)`,`fade`)}
  ${oi(O`.en-tooltip[popover]`,O`.en-tooltip:popover-open`,O`.en-tooltip[popover]:not(:popover-open)`,`fade`)}
  ${si}
  .en-dialog { position: fixed; inset: 0; margin: auto; box-shadow: ${R(`--en-shadow-dialog`)}; }
  dialog.en-dialog, dialog.en-drawer { flex-direction: column; gap: ${R(`--en-space-4`)}; }
  dialog.en-dialog[open], dialog.en-drawer[open] { display: flex; }
  dialog.en-dialog:not([open]), dialog.en-drawer:not([open]) { display: none; }
  .en-dialog::backdrop, .en-drawer::backdrop { background: ${R(`--en-color-scrim`)}; }
  /* Optional guidance contributes flex items only when native slot content exists.
     The stable description target adds no flex gap of its own. */
  .en-overlay-description, .en-overlay-description > slot { display: contents; }
  .en-overlay-description-fallback,
  .en-overlay-description > slot::slotted(:not([hidden])) { display: block; margin: 0; overflow-wrap: break-word; }
  .en-overlay-description-fallback:empty { display: none; }
  .en-overlay-header, .en-overlay-footer { display: flex; align-items: center; flex-wrap: wrap; gap: ${R(`--en-space-3`)}; min-inline-size: 0; }
  .en-overlay-header { justify-content: space-between; }
  .en-overlay-footer { justify-content: flex-end; gap: ${R(`--en-space-actions`)}; }
  .en-overlay-header > slot, .en-overlay-footer > slot { display: contents; }
  .en-overlay-body {
    --_en-overlay-focus-clearance: ${Vn};
    min-inline-size: 0;
    min-block-size: 0;
    /* Expand the scrollport without moving content or changing the surrounding gaps. */
    margin: calc(0px - var(--_en-overlay-focus-clearance));
    padding: var(--_en-overlay-focus-clearance);
    scroll-padding: var(--_en-overlay-focus-clearance);
    overflow: auto;
  }
  .en-overlay-close { margin-inline-start: auto; }
  .en-popover { position: fixed; display: flex; flex-direction: column; margin: 0; row-gap: ${R(`--en-space-4`)}; border-radius: ${z(`--en-overlay-radius`,R(`--en-radius-container`))}; }
  [popover].en-popover:not(:popover-open), [popover].en-tooltip:not(:popover-open) { display: none; }
  .en-tooltip { position: fixed; inline-size: max-content; margin: 0; row-gap: ${R(`--en-space-2`)}; padding: ${z(`--en-overlay-padding`,R(`--en-space-2`))}; border-radius: ${z(`--en-overlay-radius`,R(`--en-radius-control`))}; overflow-wrap: break-word; }
  .en-overlay-content { display:contents; }
  [data-arrow].en-popover, [data-arrow].en-tooltip { overflow:visible; padding:0; }
  [data-arrow] > .en-overlay-content {
    display:flex; flex-direction:column; gap:inherit; min-block-size:0; min-inline-size:0;
    max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${z(`--en-overlay-padding`,R(`--en-space-panel`))};
  }
  .en-tooltip[data-arrow] > .en-overlay-content { display:block; padding:${z(`--en-overlay-padding`,R(`--en-space-2`))}; }
  .en-overlay-arrow {
    position:absolute; width:calc(2 * ${z(`--en-overlay-arrow-size`,R(`--en-space-2`))});
    height:${z(`--en-overlay-arrow-size`,R(`--en-space-2`))};
    overflow:visible; pointer-events:none; visibility:hidden; transform-origin:50% 0;
    fill:${z(`--en-overlay-background`,R(`--en-color-surface-raised`))};
    stroke:${z(`--en-overlay-border-color`,R(`--en-color-boundary`))}; stroke-width:${R(`--en-border-width`)};
  }
  @media (forced-colors:active) { .en-overlay-arrow { fill:Canvas; stroke:CanvasText; } }
  /* An outside separator is clipped at viewport-flush edges, even for a drawer
     that fills the whole viewport. Keep it separate from the immediate focus cue. */
  :where(.en-drawer) { outline: ${R(`--en-border-width`)} solid ${z(`--en-overlay-border-color`,R(`--en-color-boundary`))}; outline-offset: 0; }
  ${H(O`:where(.en-dialog, .en-drawer)`,{family:`overlay`,baseShadow:R(`--en-shadow-dialog`),baseTransitions:ai})}
  ${H(O`.en-popover`,{family:`overlay`,baseShadow:R(`--en-shadow-overlay`),baseTransitions:ai})}
  .en-drawer {
    position: fixed;
    margin: 0;
    inset: auto;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: min(${z(`--en-overlay-max-inline-size`,R(`--en-layout-form-max`))}, 100%);
    max-inline-size: 100%;
    block-size: 100%;
    max-block-size: 100%;
    border-radius: 0;
    border-width: 0;
    box-shadow: ${R(`--en-shadow-dialog`)};
  }
  .en-drawer[data-placement='start'] { inset-inline-end: auto; inset-inline-start: 0; }
  .en-drawer[data-placement='left'] { inset-inline: auto; left: 0; right: auto; }
  .en-drawer[data-placement='right'] { inset-inline: auto; left: auto; right: 0; }
  .en-drawer[data-placement='top'], .en-drawer[data-placement='bottom'] { inset-inline: 0; inline-size: 100%; block-size: auto; max-block-size: ${z(`--en-overlay-max-block-size`,O`calc(100dvh - ${R(`--en-space-8`)})`)}; }
  .en-drawer[data-placement='top'] { inset-block-start: 0; inset-block-end: auto; }
  .en-drawer[data-placement='bottom'] { inset-block-start: auto; inset-block-end: 0; }
  @media (forced-colors: active) {
    .en-dialog, .en-drawer, .en-popover, .en-tooltip { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-drawer) { outline-color: CanvasText; }
    :where(.en-dialog, .en-drawer, .en-popover):focus-visible { outline-color: Highlight; }
  }
`);function Ai(e){return v`
    <dialog class=${e.surfaceClass} part=${e.surfacePart??`surface`} data-placement=${e.placement}
      role=${e.kind??`dialog`} aria-describedby="en-overlay-description"
      aria-labelledby="en-overlay-heading" closedby=${e.closedBy}
      inert @beforetoggle=${zr} @cancel=${e.cancel} @close=${e.close}
      @pointerdown=${e.pointerDown} @pointerup=${e.pointerUp}
      @pointercancel=${e.pointerCancel} @keydown=${e.keyDown}>
      <div class="en-overlay-header" part="header">
        <h2 class="en-heading-small" id="en-overlay-heading" part="heading"><slot name="label">${e.label}</slot></h2>
        ${e.dismissible?v`
          <en-button class="en-overlay-close" variant="ghost" icon-only size="inherit"
            exportparts="control:close" @click=${e.dismiss}>
            <en-icon slot="prefix" name="close" size="inherit"></en-icon>
            <span slot="label">${e.closeLabel}</span>
          </en-button>
        `:null}
      </div>
      <div id="en-overlay-description" class="en-overlay-description" part="description"><slot name="description"><span class="en-overlay-description-fallback">${e.description||x}</span></slot></div>
      <div class="en-overlay-body" part="body">${e.body??v`<slot></slot>`}</div>
      ${e.footer===x?x:v`<div class="en-overlay-footer" part="footer">${e.footer??v`<slot name="footer"></slot>`}</div>`}
    </dialog>`}function ji(e,t,n){return!(!e.isConnected||!n?.isConnected||Or(e)?.getElementById(t)!==n||n.disabled||n.loading||n.matches(`:disabled,[aria-disabled="true"]`))}function Mi(e,t){return e?.defaultPrevented||!t?!1:(e?.preventDefault(),!0)}var Ni=class{host;options;#e=null;#t=``;#n;#r=null;#i={};#a={};constructor(e,t){this.host=e,this.options=t,e.addController(this)}hostConnected(){this.hostUpdated()}hostUpdated(){if(!this.host.isConnected)return;let e=Or(this.host),t=typeof this.options.id()==`string`?this.options.id():``;this.#n&&e===this.#e&&t===this.#t||(this.#n?.(),this.#n=void 0,this.#e=e,this.#t=t,this.#n=jr(e,t,this.accept)),this.sync()}hostDisconnected(){this.#n?.(),this.#n=void 0,this.#e=null,this.#t=``,this.detach()}accept=e=>{let t=this.host.isConnected&&e?.namespaceURI===`http://www.w3.org/1999/xhtml`&&(e.localName===`button`||e.localName===`en-button`)?e:null;t!==this.#r&&(this.detach(),this.#r=t,t&&(this.#i=Object.fromEntries([`aria-haspopup`,`aria-expanded`].map(e=>[e,t.getAttribute(e)])),t.addEventListener(`click`,this.click),this.sync()))};click=e=>{let t=this.#r,n=()=>!!(this.host.isConnected&&t?.isConnected&&t===this.#r&&this.options.id()===this.#t&&Or(this.host)===this.#e&&this.#e?.getElementById(this.#t)===t&&ji(this.host,this.#t,t));t&&Mi(e,n())&&this.options.activate(t,n)};sync(){if(this.#r)for(let[e,t]of Object.entries({"aria-haspopup":`dialog`,"aria-expanded":String(this.options.open())}))this.#r.getAttribute(e)!==t&&this.#r.setAttribute(e,t),this.#a[e]=t}detach(){let e=this.#r;if(e){e.removeEventListener(`click`,this.click);for(let[t,n]of Object.entries(this.#i))e.getAttribute(t)===this.#a[t]&&(n===null?e.removeAttribute(t):e.setAttribute(t,n))}this.#r=null,this.#i={},this.#a={}}};function Pi(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function Fi(e){if(!e?.isConnected||e.matches(`:disabled, [hidden], [aria-disabled="true"]`))return;let t=e;for(;t;){if(`inert`in t&&(t.inert||t.hidden))return;t=t.parentNode??(`host`in t?t.host:null)}e.getClientRects().length&&e.focus({preventScroll:!0})}function Ii(e,t){for(;t;){if(t===e)return!0;t=`assignedSlot`in t&&t.assignedSlot||t.parentNode||(`host`in t?t.host:null)}return!1}var Li=class extends j{static properties={for:{type:String,reflect:!0},kind:{reflect:!0},description:{},initialFocus:{attribute:`initial-focus`},open:{type:Boolean,reflect:!0,noAccessor:!0},label:{type:String,useDefault:!0},closeLabel:{type:String,attribute:`close-label`,useDefault:!0},closedBy:{type:String,attribute:`closedby`,reflect:!0,noAccessor:!0},dismissible:{type:Boolean},backdropDismiss:{type:Boolean,attribute:`backdrop-dismiss`,noAccessor:!0},presentation:{type:String,reflect:!0},responsiveQuery:{type:String,attribute:`responsive-query`}};static styles=[W,Wn,Ci,ki];#e=!1;#t=0;#n=0;#r=0;#i=!1;#a=null;#o=null;#s=null;#c=new Ni(this,{id:()=>this.for,open:()=>this.#r?this.#i:this.open,activate:(e,t)=>{let n=!this.triggerToggles||!this.open;this.requestOpen(n,`trigger`,t)===`committed`&&n&&this.open&&t()&&(this.#s={element:e,revision:this.#n})}});#l=null;#u=`close-request`;#d=`closerequest`;#f=null;#p=``;#m=!1;get open(){return this.#e}set open(e){let t=this.#e;this.#s=null,this.#e=!!e,this.#t++,this.#n++,this.#e&&!this.dialog?.open&&(this.#i=!1),this.requestUpdate(`open`,t)}get closedBy(){return this.#d}set closedBy(e){let t=this.#d;this.#d=e===`any`||e===`none`?e:`closerequest`,this.requestUpdate(`closedBy`,t),this.requestUpdate(`backdropDismiss`,t===`any`)}get backdropDismiss(){return this.closedBy===`any`}set backdropDismiss(e){this.closedBy=e?`any`:`closerequest`}constructor(){super(),this.for=``,this.kind=`dialog`,this.description=``,this.initialFocus=``,this.label=``,this.closeLabel=`Close`,this.dismissible=!0,this.presentation=`dialog`,this.responsiveQuery=Oi}show(e=`programmatic`){return this.requestOpen(!0,e)}hide(e=`programmatic`){return this.requestOpen(!1,e)}requestOpen(e,t,n){if(e===this.open)return`unchanged`;let r=this.open,i=this.#i;this.#r++;try{return L(this,{previous:r,proposed:e,reason:t,canCommit:n,getRevision:()=>this.#t,stage:e=>{this.#e=e,e&&!this.dialog?.open&&(this.#i=!1)},rollback:t=>{this.#e=t,this.#i=i,this.requestUpdate(`open`,e)},commit:()=>{this.#s=null,this.#n++,this.requestUpdate(`open`,r)}})}finally{this.#r--,this.#r||this.requestUpdate(`open`,r)}}get triggerToggles(){return!1}get openRevision(){return this.#n}get surfaceClass(){return this.#m?`en-drawer`:`en-dialog`}get placement(){return this.#m?`bottom`:``}get dialog(){return this.renderRoot?.querySelector(`dialog`)??null}get effectiveClosedBy(){return this.dismissible?this.closedBy:`none`}get supportsNativeClosedBy(){let e=this.ownerDocument?.defaultView?.HTMLDialogElement?.prototype;return e!==void 0&&`closedBy`in e}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observePresentation(),this.updateComplete.then(()=>{this.isConnected&&this.syncDialog()})}disconnectedCallback(){this.#i=!1,this.dialog?.close(),this.#a=null,this.#o=null,this.#s=null,this.#l=null,this.stopObservingPresentation(),super.disconnectedCallback()}updated(e){this.observePresentation(),this.syncDialog()}observePresentation(){let e=this.ownerDocument?.defaultView;if(!this.isConnected||!e?.matchMedia)return;if(this.presentation!==`responsive`){this.stopObservingPresentation(),this.setCompactPresentation(!1);return}let t=this.responsiveQuery.trim()||Oi;this.#f&&this.#p===t||(this.stopObservingPresentation(),this.#p=t,this.#f=e.matchMedia(t),this.#f.addEventListener(`change`,this.#h),this.setCompactPresentation(this.#f.matches))}stopObservingPresentation(){this.#f?.removeEventListener(`change`,this.#h),this.#f=null,this.#p=``}setCompactPresentation(e){let t=this.#m;t!==e&&(this.#m=e,this.requestUpdate(`compactPresentation`,t))}#h=e=>{this.setCompactPresentation(e.matches)};syncDialog(){let e=this.dialog;if(!(!e||!this.isConnected||this.#r)){if(this.#i&&!e.open)this.reconcileNativeClose();else if(this.open&&!e.open){let t=Pi(this.ownerDocument);this.#o=t&&`focus`in t?t:null;let n=this.#s;this.#s=null,this.#a=n?.revision===this.#n&&n.element.isConnected?n.element:this.#o,Rr(e,!0),e.showModal();let r=this.initialFocus?[...this.querySelectorAll(`[id]`)].find(e=>e.id===this.initialFocus):null;r&&!r.matches(`[disabled], [hidden], [inert]`)&&!r.closest(`[hidden], [inert]`)&&r.focus({preventScroll:!0}),this.#i=!0}else if(!this.open&&e.open){let t=Pi(this.ownerDocument),n=t===this||Ii(e,t);this.#i=!1,e.close(),Rr(e,!1),n&&Fi(this.#a),this.#a=null,this.#o=null}}}#g=e=>{e.preventDefault();let t=this.#u;this.#u=`close-request`,this.effectiveClosedBy!==`none`&&(t!==`backdrop`||this.effectiveClosedBy===`any`)&&this.hide(t)};#_=()=>{this.isConnected&&this.#i&&!this.dialog?.open&&this.reconcileNativeClose()};reconcileNativeClose(){this.#i=!1,this.dialog&&Rr(this.dialog,!1),this.open=!1;let e=Pi(this.ownerDocument);(e===this.#o||e===this.ownerDocument.body||e===this.dialog)&&Fi(this.#a),this.#a=null,this.#o=null}#v(e){let t=this.dialog;if(!t||e.target!==t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}#y=e=>{let t=this.#v(e);this.#l=t&&e.isPrimary&&e.button===0?e.pointerId:null,this.#u=t?`backdrop`:`close-request`};#b=e=>{let t=this.#l===e.pointerId&&this.#v(e);this.#l=null,this.#u=t?`backdrop`:`close-request`,t&&this.effectiveClosedBy===`any`&&!this.supportsNativeClosedBy&&this.hide(`backdrop`),queueMicrotask(()=>{this.#u=`close-request`})};#x=()=>{this.#l=null,this.#u=`close-request`};#S=e=>{e.key===`Escape`&&!e.defaultPrevented&&(this.#u=`escape`)};get dialogView(){return{kind:this.kind===`alertdialog`?`alertdialog`:`dialog`,description:this.description,surfaceClass:this.surfaceClass,placement:this.#m?`bottom`:this.placement,label:this.label,closeLabel:this.closeLabel,dismissible:this.dismissible,closedBy:this.supportsNativeClosedBy?this.effectiveClosedBy:`closerequest`,cancel:this.#g,close:this.#_,dismiss:()=>this.hide(`close-button`),pointerDown:this.#y,pointerUp:this.#b,pointerCancel:this.#x,keyDown:this.#S}}render(){return Ai(this.dialogView)}},Ri=class extends Li{static properties={...Li.properties,placement:{type:String,reflect:!0,noAccessor:!0}};#e=`end`;get placement(){return this.#e}set placement(e){let t=this.#e;this.#e=[`start`,`end`,`left`,`right`,`top`,`bottom`].includes(e)?e:`end`,this.requestUpdate(`placement`,t)}get surfaceClass(){return`en-drawer`}},zi={bold:y`<path d="M7 4h6a4 4 0 0 1 0 8H7V4Zm0 8h7a4 4 0 0 1 0 8H7v-8Z" />`,italic:y`<path d="M10 4h9M5 20h9M15 4 9 20" />`,underline:y`<path d="M6 3v8a6 6 0 0 0 12 0V3M4 21h16" />`,"align-start":y`<path d="M4 5h16M4 10h10M4 15h16M4 20h10" />`,"align-center":y`<path d="M4 5h16M7 10h10M4 15h16M7 20h10" />`,"align-end":y`<path d="M4 5h16M10 10h10M4 15h16M10 20h10" />`,heading:y`<path d="M5 4v16M19 4v16M5 12h14" />`,paragraph:y`<path d="M13 4H9a5 5 0 0 0 0 10h4M13 4v16M18 4v16M9 4h12" />`,"bullet-list":y`<circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /><path d="M9 6h12M9 12h12M9 18h12" />`,"ordered-list":y`<path d="m3 4 1-1v6M3 9h3M3 15a1.5 1.5 0 0 1 3 0c0 1-3 3-3 4h3M10 6h11M10 12h11M10 18h11" />`,link:y`<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2" />`,unlink:y`<path d="m12 5 2-2a4 4 0 0 1 6 6l-2 2M6 13l-2 2a4 4 0 0 0 6 6l2-2M3 3l18 18" />`,undo:y`<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12" transform="translate(0 -2)" />`,redo:y`<path d="m15 4 6 6-6 6M21 10H10a6 6 0 0 0 0 12" transform="translate(0 -2)" />`,file:y`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" />`,calendar:y`<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M7 3v4m10-4v4M3 11h18"></path>`,check:y`<path d="m5 12 4 4L19 6" />`,plus:y`<path d="M12 5v14M5 12h14" />`,close:y`<path d="m6 6 12 12M18 6 6 18" />`,"chevron-left":y`<path d="m15 6-6 6 6 6" />`,"chevron-right":y`<path d="m9 6 6 6-6 6" />`,"chevron-down":y`<path d="m6 9 6 6 6-6" />`,"arrow-right":y`<path d="M4 12h16m-6-6 6 6-6 6" />`,search:y`<circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" />`,info:y`<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v1" />`,warning:y`<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3v1" />`,sparkles:y`<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3ZM20 2v4m-2-2h4" />`},Bi=(e,t)=>v`
  <svg
    class="en-icon"
    ?data-logical=${e===`align-start`||e===`align-end`}
    part="base"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    focusable="false"
    role=${t?`img`:x}
    aria-label=${t||x}
    aria-hidden=${t?x:`true`}
  >${zi[e]??x}</svg>
`;D(customElements,{tagName:`en-drawer`,elementClass:Ri,dependencies:[Nr,{tagName:`en-icon`,elementClass:class extends j{static properties={name:{type:String},label:{type:String}};static styles=[W,qn,dr];constructor(){super(),this.name=`info`,this.label=``}render(){return Bi(this.name,this.label)}}}]});var Vi=U(O`
  ${gi}
  ${_i}
  ${H(O`:where(.en-link)`)}
  @media (forced-colors: active) {
    ${vi}
    ${Cr(O`.en-link[aria-disabled='true']`)}
  }
`),Hi=e=>v`
  <a
    class="en-link"
    part="control"
    href=${J(e.href)}
    target=${J(e.target)}
    rel=${J(e.rel||(e.target===`_blank`?`noopener`:void 0))}
    download=${J(e.download)}
  ><slot name="prefix"></slot><slot></slot><slot name="suffix"></slot></a>
`;D(customElements,{tagName:`en-link`,elementClass:class extends j{static properties={href:{type:String},target:{type:String},rel:{type:String},download:{type:String}};static styles=[W,Kn,Vi];constructor(){super(),this.href=void 0,this.target=void 0,this.rel=``,this.download=void 0}focus(e){this.renderRoot.querySelector(`a`)?.focus(e)}render(){return Hi(this)}}});function Ui(e,t){return t?{...e,flags:{...e.flags,customError:!0},message:t}:e}var Wi=class{host;sync;constraintMessage;message=``;shown=!1;constructor(e,t,n){this.host=e,this.sync=t,this.constraintMessage=n,e.addEventListener(`invalid`,t=>{t.target===e&&(this.shown=!0,e.requestUpdate())})}get error(){return this.message}set error(e){let t=this.message;this.message=String(e??``),this.sync(),this.host.requestUpdate(`error`,t)}get visible(){return this.message||(this.shown?this.constraintMessage():``)}reset(){this.shown=!1,this.host.requestUpdate()}},Gi=class{host;attribute;read;serialize;write;dirty=!1;applying=!1;reflecting=!1;constructor(e,t,n,r,i){this.host=e,this.attribute=t,this.read=n,this.serialize=r,this.write=i}get value(){return this.read(this.host.getAttribute(this.attribute))}set value(e){let t=this.serialize(e);this.reflecting=!0;try{t===null?this.host.removeAttribute(this.attribute):this.host.setAttribute(this.attribute,t)}finally{this.reflecting=!1}this.attributeChanged()}get isDirty(){return this.dirty}markDirty(){this.applying||(this.dirty=!0)}attributeChanged(){this.reflecting||(this.dirty||this.apply(),this.host.requestUpdate())}reset(){this.dirty=!1,this.apply()}apply(e=this.value){let t=this.applying;this.applying=!0;try{this.write(e)}finally{this.applying=t}}},Ki=`data-en-selection-children`,qi=`en-selection-`,Ji={select:`en-select-option`,segmented:`en-segmented-item`,choice:`en-choice-option`,checkbox:`en-choice-option`},Yi=e=>e.replace(/[\t\n\f\r ]+/g,` `).replace(/^ | $/g,``);function Xi(e){return/^en-selection-(?:ssr|client)-(?:0|[1-9]\d*)$/.test(e)}function Zi(e,t){let n=e===`segmented`||e===`checkbox`,r=new Set,i=new Set;return Object.freeze(t.map(t=>{let a=t.attributes,o=e=>Object.prototype.hasOwnProperty.call(a,e);if(t.tagName!==Ji[e])throw TypeError(`Expected direct ${Ji[e]} children.`);if(!t.key||i.has(t.key))throw TypeError(`Repeated or missing selection child key.`);if(i.add(t.key),!o(`value`)||n&&a.value===``)throw TypeError(`${Ji[e]} requires an explicit ${n?`nonempty `:``}value.`);if(r.has(a.value))throw TypeError(`Selection child values must be unique.`);if(r.add(a.value),o(`selected`)||o(`checked`))throw TypeError(`Selection children do not own selected or checked state; set the parent value instead.`);if(o(`slot`)&&!(n&&Xi(a.slot)))throw TypeError(`Selection child slot attributes are reserved for internal label projection.`);if(a.hidden?.toLowerCase()===`until-found`)throw TypeError(`Selection children do not support hidden=until-found.`);if(n&&(t.interactive||Qi(t.tagName,a)))throw TypeError(`Projected choice labels must contain noninteractive content only.`);if(n&&(o(`inert`)||a[`aria-hidden`]?.toLowerCase()===`true`))throw TypeError(`Projected choice roots must not be inert or aria-hidden; use hidden to make a choice unavailable.`);return Object.freeze({key:t.key,value:a.value,label:e===`segmented`?``:Yi(t.text)||Yi(a.label??``),...e===`checkbox`?{description:t.descriptionAssigned?Yi(t.description??``):Yi(t.description??``)||Yi(a.description??``)}:{},disabled:o(`disabled`),hidden:o(`hidden`)})}))}function Qi(e,t){let n=e=>Object.prototype.hasOwnProperty.call(t,e);return[`button`,`input`,`select`,`textarea`,`summary`,`iframe`,`embed`,`object`,`en-button`,`en-checkbox`,`en-switch`,`en-select`,`en-text-field`,`en-toggle-button`].includes(e)||[`button`,`link`,`checkbox`,`radio`,`switch`,`textbox`,`combobox`,`slider`,`spinbutton`].includes(t.role??``)||(e===`a`||e===`area`)&&n(`href`)||(e===`audio`||e===`video`)&&n(`controls`)||n(`tabindex`)||n(`contenteditable`)&&t.contenteditable!==`false`}var $i=new WeakMap,ea=new WeakMap,ta=class{#e;#t;get projectsContent(){return this.#t===`segmented`||this.#t===`checkbox`}#n=new WeakMap;#r=new Map;#i=0;#a;#o={active:!1,items:[],error:``};#s=!1;#c=!1;#l;constructor(e,t){if(this.#e=e,this.#t=t,$i.has(e))throw TypeError(`Only one selection child controller can own a host.`);$i.set(e,this),e.addController(this)}get view(){return this.#o}get initialValue(){return this.#l}prepare(e){if(e.version!==1||e.kind!==this.#t||typeof e.value!=`string`||!Array.isArray(e.items))throw TypeError(`Invalid selection child SSR snapshot.`);let t=new Set,n=new Set;for(let r of e.items){if(!r||typeof r.key!=`string`||!r.key||t.has(r.key)||typeof r.value!=`string`||n.has(r.value)||this.projectsContent&&!r.value||typeof r.label!=`string`||r.description!==void 0&&typeof r.description!=`string`||typeof r.disabled!=`boolean`||typeof r.hidden!=`boolean`)throw TypeError(`Invalid selection child SSR record.`);t.add(r.key),n.add(r.value)}this.#o={active:e.items.length>0,items:e.items.map(e=>Object.freeze({...e})),error:``},this.#s=!0,this.#c=!0,this.#l=e.value,this.#e.requestUpdate()}hostConnected(){let e=this.#e.getAttribute(Ki);if(e!==null&&!this.#s){this.prepare(JSON.parse(e)),this.#c=!1;let t=this.#f();this.#o.items.forEach(e=>{let n=t.find(t=>this.projectsContent?t.getAttribute(`slot`)===`en-selection-${e.key}`&&t.getAttribute(`value`)===e.value:t.getAttribute(`value`)===e.value);if(!n)return;this.#n.set(n,e.key);let r=n.getAttribute(`slot`);this.projectsContent&&r===`en-selection-${e.key}`&&this.#u(n,r)})}this.#s||this.refresh();let t=this.#e.ownerDocument.defaultView?.MutationObserver;t&&(this.#a??=new t(()=>this.refresh()),this.#a.observe(this.#e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[`value`,`label`,`description`,`role`,`alt`,`aria-label`,`disabled`,`hidden`,`selected`,`checked`,`slot`,`tabindex`,`contenteditable`,`href`,`controls`,`inert`,`aria-hidden`]}))}hostUpdated(){this.#s&&(this.#s=!1,this.#e.removeAttribute(Ki)),this.refresh()}hostDisconnected(){this.#a?.disconnect();for(let[e,t]of this.#r)this.#d(e,t)}#u(e,t){ea.set(e,this),this.#r.set(e,t),e.getAttribute(`slot`)!==t&&e.setAttribute(`slot`,t)}#d(e,t){ea.get(e)===this&&(e.getAttribute(`slot`)===t&&e.removeAttribute(`slot`),ea.delete(e)),this.#r.delete(e)}#f(){return[...this.#e.children??[]].filter(e=>e.localName===Ji[this.#t])}current(){if(this.#c)return this.#o;let e=this.#f();if(!e.length)return{active:!1,items:[],error:``};try{let t=e.map(e=>{let t=this.#n.get(e);t||(t=`client-${++this.#i}`,this.#n.set(e,t));let n=Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])),r=this.#r.get(e);if(r!==void 0&&ea.get(e)===this){if(n.slot!==r)throw TypeError(`Do not replace or remove an internally owned selection child slot.`);delete n.slot}let i=this.projectsContent&&[...e.querySelectorAll(`*`)].some(e=>Qi(e.localName,Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])))),a=this.#t===`checkbox`?na([...e.childNodes].map(ra)):void 0;return{key:t,tagName:e.localName,attributes:n,text:a?.label??e.textContent??``,description:a?.description,descriptionAssigned:a?.descriptionAssigned,interactive:i}});return{active:!0,items:Zi(this.#t,t),error:``}}catch(e){return{active:!0,items:[],error:e instanceof Error?e.message:String(e)}}}refresh(){if(this.#s)return;let e=this.current(),t=this.#f();for(let[e,n]of this.#r)t.includes(e)||this.#d(e,n);!e.error&&this.projectsContent&&t.forEach((t,n)=>{let r=`${qi}${e.items[n].key}`;this.#u(t,r)}),JSON.stringify(e)!==JSON.stringify(this.#o)&&(this.#o=e,this.#e.requestUpdate())}};function na(e){let t=e=>{let n=e.attributes??{};return`hidden`in n||`inert`in n||n[`aria-hidden`]===`true`?``:n[`aria-label`]??n.alt??e.text??(e.children??[]).map(t).join(``)};for(let t of e){if(t.attributes?.slot&&t.attributes.slot!==`description`)throw TypeError(`Checkbox content supports the default label and description slot only.`);let e=t=>!!t.attributes?.slot||(t.children??[]).some(e);if((t.children??[]).some(e))throw TypeError(`Place checkbox description slots directly inside en-choice-option.`)}return{descriptionAssigned:e.some(e=>e.attributes?.slot===`description`),label:e.filter(e=>e.attributes?.slot!==`description`).map(t).join(``),description:e.filter(e=>e.attributes?.slot===`description`).map(t).join(` `)}}function ra(e){return e.nodeType===3?{text:e.textContent??``}:e.nodeType===1?{attributes:Object.fromEntries([...e.attributes].map(e=>[e.name,e.value])),children:[...e.childNodes].map(ra)}:{}}var ia=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`],aa=class{#e;#t;#n=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get disabled(){return this.#n||(this.#t.disabled?.()??!1)}hostUpdated(){this.sync()}sync(){let{internals:e}=this.#t;if(typeof e.setFormValue!=`function`)return;let t=this.disabled?null:this.#t.value();e.setFormValue(t,this.#t.state?this.#t.state():t);let n=this.#t.control?.()??null;if(n&&(n.disabled=this.disabled),typeof e.setValidity!=`function`)return;if(this.disabled){e.setValidity({});return}let r=this.#t.validate?.();if(r){let t=Object.values(r.flags).some(Boolean);if(t&&!r.message)throw TypeError(`Invalid form state requires a localized validation message.`);e.setValidity(r.flags,t?r.message:``,r.anchor)}else if(n){let t={};for(let e of ia)n.validity[e]&&(t[e]=!0);e.setValidity(t,n.validationMessage,n)}else e.setValidity({})}formDisabled(e){this.#n=e,this.sync(),this.#e.requestUpdate()}formReset(){this.#t.onReset(),this.sync(),this.#e.requestUpdate()}formStateRestore(e,t){this.#t.onRestore?.(e,t),this.sync(),this.#e.requestUpdate()}};function oa(e,t,n,r){if(n===0||t<0)return;let i;switch(e){case`ArrowDown`:i=t+1;break;case`ArrowUp`:i=t-1;break;case`ArrowRight`:i=t+(r?-1:1);break;case`ArrowLeft`:i=t+(r?1:-1);break;case`Home`:i=0;break;case`End`:i=n-1;break;default:return}return(i+n)%n}function sa(e,t=`description`){return v`<div id="description" part=${t} class="en-description"><slot name="description"><span class="en-description-fallback">${e||x}</span></slot></div>`}var ca=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},la=ve(class extends ye{constructor(e){if(super(e),e.type!==T.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Ae(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=E(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=E(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=E(i[d],a[m]),De(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=E(i[f],a[p]),De(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=ca(o,p,m),u=ca(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=De(e,i[d]);E(t,a[p]),c[p]=t}else c[p]=E(n,a[p]),De(e,i[d],n),i[t]=null;p++}else je(i[f]),f--}else je(i[d]),d++;for(;p<=m;){let t=De(e,c[m+1]);E(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&je(e)}return this.ut=o,ke(e,c),b}});function ua(e,t,n,r,i,a){let o=e.items.filter(e=>!e.hidden);return v`<fieldset class="en-fieldset en-field" part="field" ?disabled=${e.disabled}
      aria-describedby=${e.error?`description child-error`:`description`} aria-invalid=${e.error?`true`:x}>
    <legend class="en-legend en-label" part="label"><slot name="label">${e.label}</slot></legend>
    <div class="en-segmented-control" part="options" @click=${a} @keydown=${n} @focusin=${r} @focusout=${i}>
      ${la(e.items,e=>e.key??e.value,n=>v`
        <label class="en-segmented-item" part=${[`option`,n===o[0]?`option-start`:`option-joined`,n===o.at(-1)?`option-end`:``,n.value===e.value?`option-selected`:``,e.disabled||n.disabled?`option-disabled`:`option-enabled`].filter(Boolean).join(` `)} data-selected=${n.value===e.value?``:x}
          data-disabled=${e.disabled||n.disabled?``:x} ?hidden=${n.hidden}>
          <input class="en-segmented-input en-sr-only" part="control" type="radio" name=${n.disabled||n.hidden?x:`choice`}
            value=${n.value} ?checked=${n.value===e.value} ?disabled=${e.disabled||n.disabled||n.hidden}
            ?required=${e.required} tabindex=${!e.disabled&&!n.disabled&&!n.hidden&&n.value===e.tabValue?0:-1}
            aria-describedby=${e.error?`description child-error`:`description`} aria-invalid=${e.error?`true`:x} @change=${t}>
          <span class="en-segmented-label" part="option-label" ?data-rich=${n.projected}>${n.projected?v`<slot name=${`${qi}${n.key}`}></slot>`:n.label||x}</span>
        </label>`)}
    </div>
    ${sa(e.description)}
    ${e.error?v`<p id="child-error" class="en-error" part="error" role="status">${e.error}</p>`:x}
  </fieldset>`}function da(e,t,n){let r,i=1/0;for(let a=0;a<n.length;a++){let o=n[a],s=Math.max(o.left-e,0,e-o.right),c=Math.max(o.top-t,0,t-o.bottom),l=s*s+c*c;l<i&&(i=l,r=a)}return r}var fa=class extends j{static properties={error:{noAccessor:!0},value:{noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},items:{attribute:!1},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},name:{reflect:!0},label:{},description:{},validationText:{attribute:`validation-text`}};static styles=[W,Gn,Ei,or];static formAssociated=!0;valueDefaults=new Gi(this,`value`,e=>e??``,e=>String(e),e=>{this.value=e});feedback=new Wi(this,()=>{this.formController?.sync()},()=>this.validationMessage);get error(){return this.feedback.error}set error(e){this.feedback.error=e}get visibleError(){return this.feedback.visible}get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=String(e??``)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}model=yn(``);childOptions=new ta(this,`segmented`);hydrationChoice=this.captureHydrationChoice();hydrationRevision=0;removedFocus;signals=new Dn(this,()=>this.model.view.get());internals=typeof this.attachInternals==`function`?this.attachInternals():void 0;revision=0;fieldsetDisabled=!1;focusedValue;formController=this.internals?new aa(this,{internals:this.internals,value:()=>this.selectedItem&&!this.selectedItem.disabled&&!this.selectedItem.hidden?this.value:null,state:()=>this.value,disabled:()=>this.effectiveDisabled,onReset:()=>{this.feedback.reset(),this.valueDefaults.reset(),this.focusedValue=void 0,this.syncControls()},onRestore:e=>{typeof e==`string`&&(this.value=e),this.syncControls()},validate:()=>Ui({flags:this.childOptions.current().error?{customError:!0}:this.required&&(!this.selectedItem||this.selectedItem.disabled||this.selectedItem.hidden)?{valueMissing:!0}:{},message:this.childOptions.current().error||this.validationText||`Please select an option.`,anchor:this.controls.find(e=>!e.disabled)},this.error)}):void 0;constructor(){super(),this.items=[],this.disabled=!1,this.required=!1,this.name=``,this.label=``,this.description=``,this.validationText=`Please select an option.`}connectedCallback(){this.hydrationRevision=this.revision,super.connectedCallback()}captureHydrationChoice(){if(!this.hasAttribute(`data-en-selection-children`)||!this.shadowRoot)return;let e=[...this.shadowRoot.querySelectorAll(`input[type="radio"]`)];return{value:e.find(e=>e.checked)?.value??``,baseline:e.find(e=>e.defaultChecked)?.value??``}}get effectiveItems(){return this.childOptions.view.active?this.childOptions.view.items.map(e=>({...e,projected:!0})):this.items}currentItems(){let e=this.childOptions.current();return e.active?e.items:this.items}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty(),++this.revision,this.setValue(String(e??``))}setValue(e){let t=this.value;this.model.set(e),this.requestUpdate(`value`,t),this.syncControls(),this.formController?.sync()}get selectedItem(){return this.currentItems()?.find(e=>e.value===this.value)}get effectiveDisabled(){return this.disabled||this.fieldsetDisabled}get controls(){return[...this.renderRoot?.querySelectorAll(`input[type="radio"]`)??[]]}get tabValue(){let e=this.effectiveItems?.filter(e=>!e.disabled&&!e.hidden)??[];return e.find(e=>e.value===this.focusedValue)?.value??e.find(e=>e.value===this.value)?.value??e[0]?.value}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get willValidate(){return this.internals?.willValidate??!1}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.formController?.sync(),this.internals?.checkValidity?.()??!0}reportValidity(){return this.formController?.sync(),this.internals?.reportValidity?.()??!0}focus(e){this.controls.find(e=>e.value===this.tabValue&&!e.disabled)?.focus(e)}formDisabledCallback(e){this.fieldsetDisabled=e,this.formController?.formDisabled(e),this.requestUpdate()}formResetCallback(){this.formController?.formReset()}formStateRestoreCallback(e,t=`restore`){this.formController?.formStateRestore(e,t)}syncControls(){if(this.hydrationChoice&&!this.hasUpdated)return;let e=this.tabValue;for(let t of this.controls)t.checked=t.value===this.value,t.tabIndex=!this.effectiveDisabled&&!t.disabled&&t.value===e?0:-1}propose(e,t){let n=this.currentItems().find(t=>t.value===e);this.effectiveDisabled||!n||n.disabled||n.hidden||(this.valueDefaults.markDirty(),!this.effectiveDisabled&&n&&!n.disabled&&!n.hidden&&L(this,{previous:this.value,proposed:e,reason:t,getRevision:()=>this.revision,stage:e=>this.setValue(e),rollback:e=>this.setValue(e),canCommit:e=>!this.effectiveDisabled&&this.currentItems().some(t=>t.value===e&&!t.disabled&&!t.hidden)}),this.syncControls(),this.requestUpdate())}handleClick=e=>{if(e.defaultPrevented||e.button!==0||e.detail<=0||e.target!==e.currentTarget||this.effectiveDisabled)return;let t=this.controls.flatMap(e=>{let t=e.closest(`label`);if(!t)return[];let n=t.getBoundingClientRect();return n.width>0&&n.height>0?[{control:e,rect:n}]:[]}),n=da(e.clientX,e.clientY,t.map(({rect:e})=>e)),r=n===void 0?void 0:t[n]?.control;r&&!r.disabled&&(r.focus(),r.click())};handleChange=e=>{let t=e.target;this.focusedValue=t.value,this.propose(t.value,`select`)};handleFocusIn=e=>{let t=e.target;t.type===`radio`&&(this.focusedValue=t.value,this.syncControls())};handleFocusOut=e=>{let t=e.relatedTarget;t&&this.renderRoot.contains(t)||(this.focusedValue=void 0,this.syncControls())};handleKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||this.effectiveDisabled)return;let t=this.controls.filter(e=>!e.disabled),n=t.indexOf(e.target),r=this.ownerDocument.defaultView?.getComputedStyle(this).direction===`rtl`,i=oa(e.key,n,t.length,r);if(i===void 0)return;e.preventDefault();let a=t[i];a&&(this.focusedValue=a.value,this.propose(a.value,`keyboard`),a.focus())};willUpdate(e){super.willUpdate(e);let t=this.hydrationChoice;t&&(this.hydrationChoice=void 0,this.revision===this.hydrationRevision&&this.value===this.childOptions.initialValue&&t.value!==t.baseline&&this.propose(t.value,`hydrate`));let n=this.shadowRoot?.activeElement;n&&this.controls.includes(n)&&(this.removedFocus={control:n,index:this.controls.indexOf(n),root:this.getRootNode()})}updated(e){this.syncControls(),this.formController?.sync();let t=this.removedFocus;if(this.removedFocus=void 0,t&&(!t.control.isConnected||t.control.disabled)&&this.canRecoverFocus(t)){let e=this.controls.filter(e=>!e.disabled&&e.closest(`label`)?.getClientRects().length);e[Math.min(t.index,e.length-1)]?.focus()}}canRecoverFocus(e){let t=this.ownerDocument;if(!this.isConnected||this.effectiveDisabled||this.getRootNode()!==e.root||!t.hasFocus())return!1;let n=this.shadowRoot?.activeElement;if(n&&n!==e.control)return!1;let r=this,i=this.getRootNode();for(;;){let e=i.activeElement,n=e===null||i===t&&(e===t.body||e===t.documentElement);if(e!==r&&!n)return!1;if(i===t)return!0;r=i.host,i=r.getRootNode()}}render(){return ua({items:this.effectiveItems,value:this.value,tabValue:this.tabValue,label:this.label,description:this.description,disabled:this.effectiveDisabled,required:this.required,error:this.visibleError||this.childOptions.view.error},this.handleChange,this.handleKeyDown,this.handleFocusIn,this.handleFocusOut,this.handleClick)}},pa=class extends A{staticStyles=new Ft(this);static properties={value:{noAccessor:!0,reflect:!0,useDefault:!0},disabled:{type:Boolean,noAccessor:!0,reflect:!0,useDefault:!0},label:{type:String,noAccessor:!0,reflect:!0,useDefault:!0}};#e=``;get value(){return this.#e}set value(e){let t=this.#e;this.#e=String(e??``),this.getAttribute(`value`)!==this.#e&&this.setAttribute(`value`,this.#e);let n=this.getAttribute(`value`)===this.#e?void 0:Object.assign(Object.create(this.constructor.getPropertyOptions(`value`)),{hasChanged:()=>!0});this.requestUpdate(`value`,t,n)}#t=!1;get disabled(){return this.#t}set disabled(e){let t=this.#t;this.#t=!!e,this.hasAttribute(`disabled`)!==this.#t&&this.toggleAttribute(`disabled`,this.#t),this.requestUpdate(`disabled`,t)}#n=``;get label(){return this.#n}set label(e){let t=this.#n;this.#n=String(e??``),this.getAttribute(`label`)!==this.#n&&this.setAttribute(`label`,this.#n),this.requestUpdate(`label`,t)}},ma={tagName:`en-segmented-item`,elementClass:class extends pa{static styles=O`:host { display: contents; } :host([hidden]) { display: none !important; }`;render(){return v`<slot>${this.label||x}</slot>`}}};D(customElements,{tagName:`en-segmented-control`,elementClass:fa,dependencies:[ma]}),D(customElements,ma);function ha(e=``){let t=new I.State(Object.freeze({value:e,draft:e,isComposing:!1,dirty:!1,revision:0,deferredAuthorWrite:!1})),n=e=>{let n=t.get(),r={...n,...e};return r.value===n.value&&r.draft===n.draft&&r.isComposing===n.isComposing&&r.deferredAuthorWrite===n.deferredAuthorWrite?!1:(t.set(Object.freeze({...r,dirty:r.value!==r.draft,revision:n.revision+1})),!0)},r=e=>t.get().isComposing?n({value:e,deferredAuthorWrite:!0}):n({value:e,draft:e,deferredAuthorWrite:!1});return{value:new I.Computed(()=>t.get().value),draft:new I.Computed(()=>t.get().draft),isComposing:new I.Computed(()=>t.get().isComposing),hasDeferredValue:new I.Computed(()=>t.get().deferredAuthorWrite),view:new I.Computed(()=>{let{deferredAuthorWrite:e,...n}=t.get();return Object.freeze(n)}),setValue:r,stageValue:e=>n({value:e}),setDraft:e=>n({draft:e}),startComposition:()=>n({isComposing:!0}),endComposition:e=>{let r=t.get();return n({draft:r.deferredAuthorWrite?r.value:e??r.draft,isComposing:!1,deferredAuthorWrite:!1})},acceptDraft:()=>!t.get().isComposing&&r(t.get().draft),reset:()=>r(e)}}var ga=class{#e;#t;#n=null;#r;#i=!1;#a;#o=new WeakSet;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}hostConnected(){this.#i=!0}hostUpdated(){this.#c(),this.sync()}hostDisconnected(){this.#i=!1,this.#l(),this.#r?.abort(),this.#r=void 0,this.#n=null}sync(){let e=this.#n;if(!e||this.#t.model.isComposing.get())return;let t=this.#t.model.draft.get();e.value!==t&&(this.#a=void 0,e.value=t)}#s(e,t,n){let r=this.#t.model.view.get().revision,i=Object.freeze({value:e,isComposing:t,inputType:n});return this.#t.dispatchInput!==!1&&Cn(this.#e,i),this.#t.onInput?.(i),this.#t.model.view.get().revision===r}#c(){if(!this.#i)return;let e=this.#t.control();if(e===this.#n||(this.#l(),this.#r?.abort(),this.#n=e,!e))return;let t=e.ownerDocument.defaultView?.AbortController??globalThis.AbortController;this.#r=new t;let n={signal:this.#r.signal},r=this.#t.model;if(e.addEventListener(`compositionstart`,()=>{this.#a=void 0,r.startComposition(),r.setDraft(e.value),this.#e.requestUpdate()},n),e.addEventListener(`compositionend`,()=>{let t=e.value,n=r.hasDeferredValue.get();r.endComposition(t),this.#a=t,this.#s(t,!1,`insertCompositionText`)&&!n&&t!==r.value.get()&&this.#t.onCommit?.(t,`compositionend`),this.sync(),this.#e.requestUpdate()},n),e.addEventListener(`input`,t=>{let n=t;n.isComposing&&!r.isComposing.get()&&r.startComposition();let i=e.value;r.setDraft(i);let a=r.isComposing.get(),o=this.#s(i,a,n.inputType??``),s=!a&&i===this.#a;a||(this.#a=void 0),o&&!a&&!s&&i!==r.value.get()&&this.#t.onCommit?.(i,`input`),this.sync(),this.#e.requestUpdate()},n),e.addEventListener(`change`,()=>{r.isComposing.get()||(r.setDraft(e.value),e.value!==r.value.get()&&this.#t.onCommit?.(e.value,`change`),this.sync(),this.#e.requestUpdate())},n),!this.#o.has(e)&&(this.#o.add(e),(this.#t.adoptInitialValue?.(e)??e.value!==e.defaultValue)&&e.value!==r.draft.get())){let t=e.value;r.setDraft(t),this.#s(t,!1,`hydrate`)&&t!==r.value.get()&&this.#t.onCommit?.(t,`hydrate`)}}#l(){this.#t.model.isComposing.get()&&this.#t.model.endComposition(this.#n?.value),this.#a=void 0}},_a=class extends j{static properties={error:{noAccessor:!0},value:{type:Number,noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},disabled:{type:Boolean,reflect:!0},name:{reflect:!0},label:{},description:{}};static styles=[W,Gn,Ci,Ei,or];static formAssociated=!0;valueDefaults=new Gi(this,`value`,e=>Number(e??0),e=>String(e),e=>{this.value=e});feedback=new Wi(this,()=>{this.formController?.sync()},()=>this.validationMessage);get error(){return this.feedback.error}set error(e){this.feedback.error=e}get visibleError(){return this.feedback.visible}get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=Number(e)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}model=yn(0);signals=new Dn(this,()=>this.model.view.get());internals=typeof this.attachInternals==`function`?this.attachInternals():void 0;authorRevision=0;formDisabled=!1;formController=this.internals?new aa(this,{internals:this.internals,value:()=>String(this.value),disabled:()=>this.effectiveDisabled,control:()=>this.validationControl,validate:()=>Ui({anchor:this.validationAnchor??void 0,...this.validateForm()},this.error),onReset:()=>{this.feedback.reset(),this.valueDefaults.reset(),this.syncControl()},onRestore:e=>{typeof e==`string`&&(this.value=Number(e)),this.syncControl()}}):void 0;constructor(){super(),this.disabled=!1,this.name=``,this.label=``,this.description=``,this.addEventListener(`en-input`,()=>this.valueDefaults.markDirty(),{capture:!0})}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty(),++this.authorRevision,this.setValue(this.normalizeValue(Number(e))),this.onValueWrite(),this.formController?.sync()}setValue(e){let t=this.value;this.model.set(e),this.requestUpdate(`value`,t),this.formController?.sync()}get effectiveDisabled(){return this.disabled||this.formDisabled}onValueWrite(){}validateForm(){return{flags:{}}}get validationControl(){return null}get validationAnchor(){return this.validationControl}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get willValidate(){return this.internals?.willValidate??!1}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.formController?.sync(),this.internals?.checkValidity?.()??!0}reportValidity(){return this.formController?.sync(),this.internals?.reportValidity?.()??!0}formDisabledCallback(e){this.formDisabled=e,this.formController?.formDisabled(e),this.requestUpdate(),queueMicrotask(()=>this.requestUpdate())}formResetCallback(){this.formController?.formReset()}formStateRestoreCallback(e,t=`restore`){this.formController?.formStateRestore(e,t)}propose(e,t){let n=this.normalizeValue(e);if(this.effectiveDisabled)return;this.valueDefaults.markDirty();let r=this.isConnected;L(this,{previous:this.value,proposed:n,reason:t,getRevision:()=>this.authorRevision,stage:e=>{this.setValue(e),this.syncControl()},rollback:e=>{this.setValue(e),this.syncControl()},canCommit:e=>!this.effectiveDisabled&&(!r||this.isConnected)&&this.normalizeValue(e)===e,commit:()=>{this.onValueWrite(),this.formController?.sync()}}),this.syncControl()}updated(e){this.syncControl(),this.formController?.sync()}};function va(e,t,n){let r=Number.isFinite(e)?e:0;return{min:r,max:Math.max(r,Number.isFinite(t)?t:100),step:Number.isFinite(n)&&n>0?n:1}}function ya(e){let[t=``,n=`0`]=Math.abs(e).toString().split(`e`);return Math.max(0,(t.split(`.`)[1]?.length??0)-Number(n))}function ba(e,t){let n=Number.isFinite(e)?e:t.min,r=Math.min(t.max,Math.max(t.min,n)),i=Math.round((r-t.min)/t.step),a=Math.floor(Number(((t.max-t.min)/t.step).toFixed(12))),o=t.min+Math.min(i,a)*t.step,s=Math.max(ya(t.min),ya(t.step));return s<=100?Number(o.toFixed(s)):o}function xa(e,t,n){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)||n<=t||e<=t)return 0;if(e>=n)return 100;let r=n-t,i=Number.isFinite(r)?(e-t)/r:(e/2-t/2)/(n/2-t/2);return Math.max(0,Math.min(100,i*100))}function Sa(e){let t=(e,t)=>e.trim()&&Number.isFinite(Number(e))?Number(e):t,n=xa(e.valueAsNumber,t(e.min,0),t(e.max,100));e.style.setProperty(`--en-slider-value-percent`,`${n}%`)}function Ca(e,t,n){let r=e.editorError&&e.showEditorError?`description editor-error`:`description`;return v`<div part="field" class="en-field">
    <label id="label" part="label" class="en-label" for="control"><slot name="label"><slot>${e.label}</slot></slot></label>
    <div part="row" class="en-range-row" data-orientation=${e.orientation} data-editable=${e.editable?``:x}>
      <input id="control" part="control" class="en-range" type="range"
        style=${`--en-slider-value-percent: ${xa(e.value,e.min,e.max)}%;`}
        value=${String(e.value)} min=${e.min} max=${e.max} step=${e.step}
        ?disabled=${e.disabled} aria-orientation=${e.orientation} aria-valuetext=${e.valueText||x}
        aria-describedby=${e.applicationError?`description editor-error`:`description`}
        aria-invalid=${e.applicationError?`true`:x} @input=${t.rangeInput}>
      ${e.editable?n??v`
        <span id="editor-label" part="editor-label" class="en-sr-only"><slot name="editor-label">${e.editorLabel}</slot></span>
        <input id="editor" part="editor" class="en-input en-range-editor" type="number"
          value=${e.defaultEditorValue} min=${e.min} max=${e.max} step=${e.step} required
          ?disabled=${e.disabled} aria-labelledby="label editor-label"
          aria-describedby=${r} aria-invalid=${e.editorError&&e.showEditorError?`true`:x}
          @input=${t.editorInput} @change=${t.editorChange} @blur=${t.editorBlur}
          @keydown=${t.editorKeyDown} @compositionend=${t.editorCompositionEnd}>`:x}
      ${e.showValue?v`<output part="output" for="control">${e.valueText||e.value}</output>`:x}
    </div>
    ${sa(e.description)}
    ${e.editorError?v`<p id="editor-error" part="error" class="en-error en-range-error"
      data-pending=${e.showEditorError?x:``} aria-hidden=${e.showEditorError?x:`true`}>${e.editorError}</p>`:x}
  </div>`}var wa={tagName:`en-slider`,elementClass:class extends _a{static properties={..._a.properties,min:{type:Number},max:{type:Number},step:{type:Number},orientation:{type:String,reflect:!0},showValue:{type:Boolean,attribute:`show-value`},valueText:{attribute:`value-text`},editable:{type:Boolean},editorLabel:{attribute:`editor-label`},validationText:{attribute:`validation-text`}};editorDraft=ha(`0`);editing=new ga(this,{model:this.editorDraft,control:()=>this.editorControl,onInput:()=>{++this.editGeneration,this.lastCompletion=void 0,this.syncEditorValidation()}});initialEditorValue;showEditorError=!1;editorError=``;editGeneration=0;pendingBlur=!1;lastCompletion;constructor(){super(),this.min=0,this.max=100,this.step=1,this.orientation=`horizontal`,this.showValue=!1,this.valueText=``,this.editable=!1,this.editorLabel=`Exact value`,this.validationText=``,this.addEventListener(`invalid`,()=>{this.showEditorError=!0,this.syncEditorValidation(),this.requestUpdate()})}get bounds(){return va(this.min,this.max,this.step)}get editorControl(){return this.editable?this.renderRoot?.querySelector(`#editor`)??null:null}get validationControl(){return this.editorControl??this.renderRoot?.querySelector(`#control`)??null}normalizeValue(e){return ba(e,this.bounds)}onValueWrite(){this.reconcileEditor()}reconcileEditor(){this.editorDraft?.setValue(String(this.value));let e=this.showEditorError;this.showEditorError=!1,e&&this.requestUpdate(),this.pendingBlur=!1,this.lastCompletion=void 0,this.editing?.sync(),this.syncEditorValidation()}willUpdate(e){if(e.has(`min`)||e.has(`max`)||e.has(`step`)){let e=this.normalizeValue(this.value);e!==this.value&&this.valueDefaults.apply(e)}e.has(`editable`)&&!this.editable&&this.reconcileEditor(),this.initialEditorValue??=String(this.value)}syncControl(){let e=this.renderRoot?.querySelector(`#control`);e&&e.value!==String(this.value)&&(e.value=String(this.value)),e&&Sa(e),this.editing?.sync()}validateForm(){let e=this.editorControl;if(!e)return{flags:{}};let t=this.bounds,n=e.min===String(t.min)&&e.max===String(t.max)&&e.step===String(t.step)&&e.required?e:e.cloneNode(!1);n!==e&&(n.min=String(t.min),n.max=String(t.max),n.step=String(t.step),n.required=!0,n.disabled=!1,n.value=e.value);let r=n.validity,i=e.validity.badInput,a={badInput:i,valueMissing:r.valueMissing,rangeUnderflow:r.rangeUnderflow,rangeOverflow:r.rangeOverflow,stepMismatch:r.stepMismatch};return{flags:a,message:Object.values(a).some(Boolean)?this.validationText||(i?e.validationMessage:n.validationMessage):``,anchor:e}}syncEditorValidation(){if(this.formController?.sync(),!this.hasUpdated)return;let e=!this.effectiveDisabled&&this.editable?this.validationMessage:``;e!==this.editorError&&(this.editorError=e,this.requestUpdate())}checkValidity(){return this.syncEditorValidation(),super.checkValidity()}reportValidity(){return this.syncEditorValidation(),super.reportValidity()}formResetCallback(){super.formResetCallback(),this.reconcileEditor(),this.syncControl()}formStateRestoreCallback(e,t=`restore`){super.formStateRestoreCallback(e,t),this.syncEditorValidation()}disconnectedCallback(){this.pendingBlur=!1,this.lastCompletion=void 0,super.disconnectedCallback()}focus(e){this.renderRoot?.querySelector(`#control`)?.focus(e)}finishEditor(e){let t=this.editorControl;if(!t||this.effectiveDisabled||this.editorDraft.isComposing.get())return;let n=this.lastCompletion;if(e!==`enter`&&n?.control===t&&n.generation===this.editGeneration&&n.authorRevision===this.authorRevision&&n.value===t.value&&n.badInput===t.validity.badInput)return;this.editorDraft.setDraft(t.value),this.showEditorError=!0,this.requestUpdate();let r=this.validateForm();!Object.values(r.flags).some(Boolean)&&Number.isFinite(t.valueAsNumber)&&(t.valueAsNumber===this.value?this.reconcileEditor():this.propose(t.valueAsNumber,`change`)),this.syncEditorValidation(),this.lastCompletion={control:t,generation:this.editGeneration,authorRevision:this.authorRevision,value:t.value,badInput:t.validity.badInput}}handleRangeInput=e=>{this.propose(Number(e.target.value),`input`),this.syncEditorValidation()};handleEditorInput=e=>{e.isComposing&&!this.editorDraft.isComposing.get()&&this.editorDraft.startComposition(),this.editorDraft.setDraft(e.currentTarget.value),this.syncEditorValidation()};handleEditorChange=()=>{this.finishEditor(`change`)};handleEditorBlur=()=>{this.editorDraft.isComposing.get()?this.pendingBlur=!0:this.finishEditor(`blur`)};handleEditorKeyDown=e=>{e.defaultPrevented||e.isComposing||this.editorDraft.isComposing.get()||e.altKey||e.ctrlKey||e.metaKey||this.effectiveDisabled||(e.key===`Enter`?(e.preventDefault(),this.finishEditor(`enter`)):e.key===`Escape`&&(e.preventDefault(),this.reconcileEditor()))};handleEditorCompositionEnd=e=>{let t=e.currentTarget;queueMicrotask(()=>{this.pendingBlur&&(this.pendingBlur=!1,this.isConnected&&this.editable&&!this.effectiveDisabled&&this.editorControl===t&&this.finishEditor(`blur`))})};updated(e){super.updated(e),this.syncEditorValidation()}renderExactEditor(){}render(){let e=this.editable?this.renderExactEditor():void 0;return Ca({value:this.value,...this.bounds,disabled:this.effectiveDisabled,orientation:this.orientation===`vertical`?`vertical`:`horizontal`,label:this.label,description:this.description,showValue:this.showValue,valueText:this.valueText,editable:this.editable,editorLabel:this.editorLabel,defaultEditorValue:this.initialEditorValue??String(this.value),applicationError:this.error,editorError:this.error||(e?``:this.editorError),showEditorError:!!this.error||this.showEditorError},{rangeInput:this.handleRangeInput,editorInput:this.handleEditorInput,editorChange:this.handleEditorChange,editorBlur:this.handleEditorBlur,editorKeyDown:this.handleEditorKeyDown,editorCompositionEnd:this.handleEditorCompositionEnd},e)}}};D(customElements,wa);var Ta=new WeakMap;function Ea(e,t){let n=(e?.nodeType===9?e:e?.ownerDocument)?.defaultView?.MutationObserver;if(!e||!n)return()=>{};let r=Ta.get(e);if(!r){let t=new Set,i=new n(e=>{if(e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e.nodeType===1)))for(let e of[...t])t.has(e)&&e()});i.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`id`,`for`]}),r={listeners:t,observer:i},Ta.set(e,r)}return r.listeners.add(t),()=>{r.listeners.delete(t),r.listeners.size||(r.observer.disconnect(),Ta.get(e)===r&&Ta.delete(e))}}var Da=class{host;control;options;connected=!1;stop;binding;listeners=new Map;timers=new Map;constructor(e,t,n={}){this.host=e,this.control=t,this.options=n,e.addController(this)}hostConnected(){this.connected=!0,this.stop?.(),this.stop=Ea(Or(this.host),()=>this.sync()),this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.connected=!1,this.stop?.(),this.stop=void 0;for(let[e,t]of this.listeners)e.removeEventListener(`click`,t);this.listeners.clear();for(let[e,t]of this.timers)t.clearTimeout(e);this.timers.clear(),this.release()}owns(){if(!this.binding)return!1;let{input:e,labels:t}=this.binding,n=new Set;for(let t=e.getRootNode();t;t=`host`in t?t.host.getRootNode():void 0)n.add(t);let r=t.filter(e=>n.has(e.getRootNode())),i=e.ariaLabelledByElements??[];return e.getAttribute(`aria-labelledby`)===``&&i.length===r.length&&i.every((e,t)=>e===r[t])}release(){this.owns()&&(this.binding.input.ariaLabelledByElements=null,this.options.labelledBy?this.binding.input.setAttribute(`aria-labelledby`,this.options.labelledBy):this.binding.input.removeAttribute(`aria-labelledby`)),this.binding=void 0}sync(){if(!this.connected||!this.host.isConnected)return;let e=this.control(),t=Array.from(this.host.labels??[]).filter(e=>e.nodeType===1&&e.control===this.host),n=Array.from(e?.labels??[]),r=[...new Set([...t,...n.filter(t=>t.getRootNode()!==e?.getRootNode())])],i=this.host.shadowRoot?.referenceTarget===e?.id&&r.every(e=>n.includes(e))?[]:r;for(let[e,t]of this.listeners)i.includes(e)||(e.removeEventListener(`click`,t),this.listeners.delete(e));for(let e of i)if(!this.listeners.has(e)){let t=t=>{let n=t.composedPath();if(n.includes(this.host)||n.slice(0,n.indexOf(e)).some(e=>e instanceof this.host.ownerDocument.defaultView.Element&&e.matches(`a[href],button,input,select,textarea,summary,[contenteditable]:not([contenteditable="false"])`)))return;let r=this.host.ownerDocument.defaultView,i=this.control();if(!r)return;let a=r.setTimeout(()=>{this.timers.delete(a),!t.defaultPrevented&&this.connected&&this.host.isConnected&&e.control===this.host&&i===this.control()&&i&&!i.disabled&&(i.focus(),this.options.activation===`click`&&i.click())});this.timers.set(a,r)};this.listeners.set(e,t),e.addEventListener(`click`,t)}this.binding&&(this.binding.input!==e||!this.owns())&&this.release();let a=this.options.labelledBy?r:i;if(!e||!a.length||e.hasAttribute(`aria-label`)){this.release();return}if(!this.binding&&e.hasAttribute(`aria-labelledby`)&&e.getAttribute(`aria-labelledby`)!==this.options.labelledBy||!(`ariaLabelledByElements`in e))return;let o=this.options.labelledBy?this.options.labelledBy.split(/\s+/).map(t=>e.getRootNode().getElementById(t)).filter(e=>e!==null):Array.from(e.labels??[]),s=[...new Set([...a,...o])],c=e.ariaLabelledByElements??[];(s.length!==c.length||s.some((e,t)=>e!==c[t]))&&(e.ariaLabelledByElements=s),this.binding={input:e,labels:s}}},Oa=class extends j{static formAssociated=!0;static shadowRootOptions={...j.shadowRootOptions,referenceTarget:`control`};fieldLabels=new Da(this,()=>this.controlNode);valueDefaults=new Gi(this,`value`,e=>e??``,e=>String(e),e=>{this.value=e});get defaultValue(){return this.valueDefaults.value}set defaultValue(e){this.valueDefaults.value=String(e??``)}attributeChangedCallback(e,t,n){e===`value`?this.valueDefaults.attributeChanged():super.attributeChangedCallback(e,t,n)}static styles=[W,Ei,Ci,O`:host { display: block; }`];static properties={label:{type:String},description:{type:String},validationText:{attribute:`validation-text`},error:{type:String,noAccessor:!0},value:{type:String,noAccessor:!0,attribute:!1},defaultValue:{attribute:`value`,noAccessor:!0},name:{type:String,reflect:!0},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},placeholder:{type:String}};applicationError=``;get error(){return this.applicationError}set error(e){let t=this.applicationError;this.applicationError=String(e??``),this.syncForm(),this.requestUpdate(`error`,t)}model=ha();signal=new Dn(this,()=>this.model.view.get());internals;formAdapter;authorRevision=0;showNativeError=!1;nativeErrorMessage=``;constructor(){super(),this.label=``,this.description=``,this.error=``,this.validationText=``,this.name=``,this.disabled=!1,this.required=!1,this.placeholder=``,this.internals=typeof this.attachInternals==`function`?this.attachInternals():void 0,this.internals&&(this.formAdapter=new aa(this,{internals:this.internals,control:()=>this.controlNode,value:()=>this.submissionValue,state:()=>this.submissionState,disabled:()=>this.disabled,validate:()=>this.validateAcceptedValue(),onReset:()=>{this.showNativeError=!1,this.valueDefaults.reset()},onRestore:e=>{typeof e==`string`&&(this.value=e)}})),this.addEventListener(`en-input`,()=>this.valueDefaults.markDirty(),{capture:!0}),this.addEventListener(`invalid`,()=>{this.showNativeError=!0,this.requestUpdate()})}get value(){return this.model.value.get()}set value(e){this.valueDefaults.markDirty();let t=this.value;this.authorRevision++,this.model.setValue(String(e??``)),this.reconcile(),this.syncForm(),this.requestUpdate(`value`,t)}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get validity(){return this.internals?.validity??this.controlNode?.validity}get validationMessage(){return this.internals?.validationMessage??``}get willValidate(){return this.internals?.willValidate??!1}focus(e){this.controlNode?.focus(e)}blur(){this.controlNode?.blur()}checkValidity(){return this.syncForm(),this.internals?.checkValidity?.()??this.controlNode?.checkValidity()??!0}reportValidity(){return this.syncForm(),this.internals?.reportValidity?.()??this.controlNode?.reportValidity()??!0}formResetCallback(){this.formAdapter?.formReset()}formDisabledCallback(e){this.formAdapter?.formDisabled(e)}formStateRestoreCallback(e,t){this.formAdapter?.formStateRestore(e,t)}get submissionValue(){return this.value}get submissionState(){return this.value}get isDisabled(){return this.formAdapter?.disabled??this.disabled}get defaultControlValue(){return this.hasUpdated?this.defaultValue:this.value}get controlNode(){return this.shadowRoot?.querySelector(`#control`)??null}get describedBy(){return this.visibleError?`description error`:`description`}get visibleError(){return this.error||(this.showNativeError?this.nativeErrorMessage:``)}get controlAriaInvalid(){return this.visibleError?`true`:x}renderControlFrame(){return v`<div class="en-field-focus-frame" part="focus-frame">${this.renderControl()}</div>`}get valueRevision(){return this.authorRevision}canCommitValue(e){return!0}stageValue(e){let t=this.value;this.model.stageValue(e),this.syncForm(),this.requestUpdate(`value`,t)}requestValue(e,t){if(this.isDisabled)return;this.valueDefaults.markDirty();let n=this.isConnected;L(this,{previous:this.value,proposed:e,reason:t,getRevision:()=>this.authorRevision,canCommit:e=>!this.isDisabled&&(!n||this.isConnected)&&this.canCommitValue(e),stage:e=>this.stageValue(e),rollback:e=>this.stageValue(e),commit:e=>{this.model.setValue(e),this.reconcile(),this.syncForm(),this.requestUpdate()}})}updated(e){super.updated(e);let t=this.controlNode;t&&`defaultValue`in t&&t.defaultValue!==this.defaultValue&&(t.value=t.value,t.defaultValue=this.defaultValue),this.reconcile(),this.syncForm()}syncForm(){let e=this.nativeErrorMessage;this.formAdapter?.sync(),this.nativeErrorMessage=this.validationMessage,this.showNativeError&&e!==this.nativeErrorMessage&&this.requestUpdate()}validateAcceptedValue(){let e=this.controlNode;if(!e)return{flags:this.error?{customError:!0}:{},message:this.error};let t=e.value===this.value?e:e.cloneNode(!0);t!==e&&(t.value=this.value),t.setCustomValidity(this.error);let n=t.validity;return{flags:{badInput:n.badInput,customError:n.customError,patternMismatch:n.patternMismatch,rangeOverflow:n.rangeOverflow,rangeUnderflow:n.rangeUnderflow,stepMismatch:n.stepMismatch,tooLong:n.tooLong,tooShort:n.tooShort,typeMismatch:n.typeMismatch,valueMissing:n.valueMissing},message:n.valid?``:this.error||this.validationText||t.validationMessage,anchor:e}}descriptionPart=`description`;errorPart=`error`;render(){return v`<div class="en-field" part="field" data-invalid=${this.visibleError?``:x}>
      <label class="en-label" part="label" for="control"><slot name="label">${this.label}</slot></label>
      ${this.renderControlFrame()}
      ${sa(this.description,this.descriptionPart)}
      ${this.visibleError?v`<div class="en-error" part=${this.errorPart} id="error">${this.visibleError}</div>`:x}
    </div>`}},ka=class extends Oa{static properties={...Oa.properties,readOnly:{type:Boolean,attribute:`readonly`,reflect:!0},autocomplete:{type:String},inputMode:{type:String,attribute:`inputmode`}};editing=new ga(this,{model:this.model,control:()=>this.controlNode,onCommit:(e,t)=>{this.readOnly||this.requestValue(e,t)}});constructor(){super(),this.readOnly=!1,this.autocomplete=``,this.inputMode=``}canCommitValue(e){return!this.readOnly&&super.canCommitValue(e)}reconcile(){this.editing?.sync()}select(){this.controlNode?.select()}},Aa={tagName:`en-text-field`,elementClass:class extends ka{static properties={...ka.properties,adorned:{type:Boolean,reflect:!0},type:{type:String},minLength:{type:Number,attribute:`minlength`},maxLength:{type:Number,attribute:`maxlength`},pattern:{type:String}};static styles=[...ka.styles,Di];constructor(){super(),this.type=`text`,this.adorned=!1,this.minLength=void 0,this.maxLength=void 0,this.pattern=``}renderControlFrame(){return this.adorned?v`<div class="en-field-focus-frame en-adorned" part=${this.visibleError?`focus-frame focus-frame-invalid`:`focus-frame`} ?data-invalid=${!!this.visibleError}><slot name="prefix"></slot>${this.renderControl()}<slot name="suffix"></slot><slot name="help-action"></slot></div>`:super.renderControlFrame()}renderControl(){let e=[`text`,`email`,`password`,`url`,`tel`].includes(this.type)?this.type:`text`;return v`<input id="control" class="en-input en-text-input" part=${this.visibleError?`control control-invalid`:`control`}
      type=${e} name=${this.name} value=${this.defaultControlValue}
      placeholder=${this.placeholder||x} autocomplete=${this.autocomplete||x}
      inputmode=${this.inputMode||x} minlength=${this.minLength??x}
      maxlength=${this.maxLength??x} pattern=${this.pattern||x}
      ?disabled=${this.isDisabled} ?readonly=${this.readOnly} ?required=${this.required}
      aria-describedby=${this.describedBy} aria-invalid=${this.controlAriaInvalid}>`}}};D(customElements,Aa);var ja={tagName:`en-textarea`,elementClass:class extends ka{static properties={...ka.properties,rows:{type:Number},minLength:{type:Number,attribute:`minlength`},maxLength:{type:Number,attribute:`maxlength`}};constructor(){super(),this.rows=3,this.minLength=void 0,this.maxLength=void 0}renderControl(){return v`<textarea id="control" class="en-textarea" part=${this.visibleError?`control control-invalid`:`control`} name=${this.name}
      rows=${this.rows} placeholder=${this.placeholder||x} autocomplete=${this.autocomplete||x}
      inputmode=${this.inputMode||x} minlength=${this.minLength??x} maxlength=${this.maxLength??x}
      ?disabled=${this.isDisabled} ?readonly=${this.readOnly} ?required=${this.required}
      aria-describedby=${this.describedBy} aria-invalid=${this.controlAriaInvalid}></textarea>`}}};D(customElements,ja);var Ma=class extends A{constructor(...e){super(...e),this.clip=null,this.active=!1,this.playing=!1}static{this.properties={clip:{attribute:!1},active:{type:Boolean,reflect:!0},playing:{type:Boolean,reflect:!0}}}static{this.styles=O`
    :host {
      display: block;
    }

    .clip {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--en-space-3, 0.75rem);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      border-radius: var(--en-radius-control, 0.25rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      transition: border-color 150ms ease, background-color 150ms ease;
    }

    :host([active]) .clip {
      border-color: var(--en-color-action);
      background: var(--en-color-selected);
    }

    @media (max-width: 560px) {
      .clip {
        grid-template-columns: auto minmax(0, 1fr);
      }
      .ext {
        grid-column: 1 / -1;
      }
    }

    .meta {
      min-width: 0;
    }

    .title {
      margin: 0;
      font-weight: 700;
      font-size: 0.9375rem;
      color: var(--en-color-text);
    }

    .sub {
      margin: 0.125rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `}handleToggle(){this.clip&&this.dispatchEvent(new CustomEvent(`wj-play-clip`,{detail:{clip:this.clip},bubbles:!0,composed:!0}))}render(){let e=this.clip;return e?v`
      <div class="clip">
        <en-button
          size="small"
          variant=${this.playing?`primary`:`secondary`}
          @click=${this.handleToggle}
        >
          ${this.playing?`Pause`:`Play`}
        </en-button>
        <div class="meta">
          <p class="title">${e.title}</p>
          <p class="sub">${e.date} · ${e.venue}</p>
        </div>
        <div class="ext">
          <en-link href=${e.src} target="_blank" rel="noopener noreferrer" size="small">
            MP3 ↗
          </en-link>
        </div>
      </div>
    `:v``}};customElements.get(`wj-audio-clip`)||customElements.define(`wj-audio-clip`,Ma);var Na=class extends A{constructor(...e){super(...e),this.works=[],this.selectedWork=null,this.audioSnap={activeTrack:null,isPlaying:!1,synthSustained:!1,currentTime:0,duration:0,error:``},this.colorScheme=`light`,this.activeBandcampAlbumId=``}static{this.properties={works:{attribute:!1},selectedWork:{attribute:!1},audioSnap:{attribute:!1},colorScheme:{type:String},activeBandcampAlbumId:{type:String,state:!0}}}static{this.styles=O`
    :host {
      display: block;
    }

    .sheet {
      display: grid;
      grid-template-columns: minmax(16.5rem, 0.37fr) minmax(0, 0.63fr);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
    }

    @media (max-width: 860px) {
      .sheet {
        grid-template-columns: 1fr;
      }
    }

    /* Left Column: Ruled Catalog Index */
    .index-col {
      display: flex;
      flex-direction: column;
      border-inline-end: 1px solid var(--en-color-line);
      padding: 1.25rem;
      gap: 1rem;
    }

    @media (max-width: 860px) {
      .index-col {
        border-inline-end: none;
        border-bottom: 2px solid var(--en-color-text);
      }
    }

    .accent-bar {
      height: 0.75rem;
      background: var(--en-color-action);
      width: 100%;
    }

    .index-list {
      margin: 0;
      padding: 0;
      list-style: none;
      border-top: 1px solid var(--en-color-line);
    }

    .index-item {
      border-bottom: 1px solid var(--en-color-line);
    }

    .index-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--en-color-text);
      width: 100%;
      padding: 0;
      text-align: start;
      display: grid;
      grid-template-columns: 2.75rem minmax(0, 1fr);
      align-items: stretch;
      cursor: pointer;
      font: inherit;
    }

    @media (hover: hover) {
      .index-btn:hover {
        background: var(--en-color-surface-subtle);
      }
    }

    .index-btn:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: -2px;
    }

    .index-num {
      display: grid;
      place-items: center;
      padding: 0.65rem 0.25rem;
      border-inline-end: 1px solid var(--en-color-line);
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: 1.25rem;
      font-variant-numeric: tabular-nums;
      color: var(--en-color-text);
      transition:
        background-color 140ms ease,
        color 140ms ease;
    }

    @media (prefers-reduced-motion: no-preference) {
      .index-num {
        transition:
          background-color 140ms ease,
          color 140ms ease,
          rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
          scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .index-btn[aria-pressed='true'] .index-num {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-inline-end-color: var(--en-color-action);
      position: relative;
      z-index: 1;
      rotate: -3deg;
      scale: 1.06;
      box-shadow: 3px 3px 0 var(--en-color-text);
    }

    .index-text {
      padding: 0.65rem 0.875rem;
      display: grid;
      gap: 0.15rem;
      min-width: 0;
    }

    .index-title {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.125rem;
      line-height: 1.08;
      text-transform: uppercase;
      letter-spacing: 0.01em;
      color: var(--en-color-text);
    }

    .index-sub {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    /* Right Column: Live Blue Note Liner Notes Reading Sheet */
    .reading-col {
      padding: clamp(1.25rem, 3vw, 2rem);
      display: grid;
      align-content: start;
      gap: 1.5rem;
      scroll-margin-top: 7.5rem;
    }

    .index-col {
      scroll-margin-top: 7.5rem;
    }

    .back-to-list-row {
      display: none;
    }

    @media (max-width: 860px) {
      .back-to-list-row {
        display: flex;
        align-items: center;
        justify-content: flex-start;
      }
    }

    .reading-title:focus {
      outline: none;
    }

    .reading-title:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 4px;
    }

    .reading-top {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    @media (max-width: 600px) {
      .reading-top {
        grid-template-columns: 1fr;
      }
    }

    .art-frame {
      width: 11rem;
      aspect-ratio: 1;
      border: 1px solid var(--en-color-line);
      background: var(--en-color-surface-subtle);
      overflow: hidden;
      position: relative;
      flex: none;
    }

    @media (max-width: 600px) {
      .art-frame {
        width: min(14rem, 100%);
      }
    }

    .art-frame img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: filter 220ms ease;
    }

    .art-frame[data-tone='mono'] img {
      filter: grayscale(100%) contrast(1.12);
    }

    .art-frame[data-tone='cyan'] {
      background: #006b9f;
    }

    .art-frame[data-tone='cyan'] img {
      filter: grayscale(100%) contrast(1.15);
      mix-blend-mode: luminosity;
      opacity: 0.9;
    }

    @media (hover: hover) {
      .art-frame[data-tone='mono']:hover img,
      .art-frame[data-tone='cyan']:hover img {
        filter: none;
        mix-blend-mode: normal;
        opacity: 1;
      }
    }

    /* Typographic catalog plate */
    .typo-plate {
      width: 100%;
      height: 100%;
      background: var(--en-color-surface-subtle);
      color: var(--en-color-text);
      border-top: 6px solid var(--en-color-action);
      padding: 0.875rem;
      display: grid;
      align-content: space-between;
      position: relative;
      box-sizing: border-box;
    }

    .typo-plate-num {
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: 4.5rem;
      line-height: 0.82;
      color: var(--en-color-action-text);
    }

    .typo-plate-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.6875rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      line-height: 1.35;
    }

    .reading-head {
      display: grid;
      gap: 0.35rem;
      min-width: 0;
    }

    .reading-title {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(1.85rem, 3.6vw, 2.75rem);
      line-height: 0.94;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .reading-ensemble {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.375rem;
      line-height: 1.05;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .reading-role {
      margin: 0.15rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .personnel-bar {
      margin-top: 0.5rem;
      padding-block: 0.45rem;
      border-top: 1px solid var(--en-color-line);
      border-bottom: 1px solid var(--en-color-line);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 0.9375rem;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: var(--en-color-text);
      line-height: 1.35;
    }

    .liner-columns {
      columns: 2;
      column-gap: 1.75rem;
      column-rule: 1px solid color-mix(in srgb, var(--en-color-line) 45%, transparent);
    }

    @media (max-width: 680px) {
      .liner-columns {
        columns: 1;
      }
    }

    .liner-columns p {
      margin: 0 0 0.875rem;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
      break-inside: avoid;
    }

    .liner-columns p:last-child {
      margin-bottom: 0;
    }

    .tracklist-block,
    .clips-block,
    .bandcamp-block {
      border-top: 1px solid var(--en-color-line);
      padding-top: 1rem;
      display: grid;
      gap: 0.75rem;
    }

    .block-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .sub-heading {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.125rem;
      text-transform: uppercase;
      letter-spacing: 0.02em;
      color: var(--en-color-text);
    }

    .track-grid {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
      gap: 0.35rem 1.25rem;
      font-size: 0.875rem;
      font-variant-numeric: tabular-nums;
    }

    .track-row {
      display: flex;
      gap: 0.5rem;
      align-items: baseline;
    }

    .track-no {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--en-color-action-text);
      min-width: 1.35rem;
    }

    .bandcamp-frame {
      border: 1px solid var(--en-color-line);
      width: 100%;
      height: 120px;
      background: var(--en-color-surface-subtle);
    }

    .clips-list {
      display: grid;
      gap: 0.5rem;
    }

    .links-bar {
      border-top: 1px solid var(--en-color-line);
      padding-top: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem 1.25rem;
    }
  `}isCompactLayout(){return typeof window<`u`&&window.matchMedia(`(max-width: 860px)`).matches}getScrollBehavior(){return typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}handleSelect(e){this.dispatchEvent(new CustomEvent(`wj-select-work`,{detail:{workId:e},bubbles:!0,composed:!0})),this.isCompactLayout()&&this.updateComplete.then(()=>{requestAnimationFrame(()=>{let e=this.renderRoot.querySelector(`.reading-col`),t=this.renderRoot.querySelector(`.reading-title`);e?.scrollIntoView({behavior:this.getScrollBehavior(),block:`start`}),t?.focus({preventScroll:!0})})})}handleBackToList(){let e=this.renderRoot.querySelector(`.index-col`),t=this.renderRoot.querySelector(`.index-btn[aria-pressed='true']`);e?.scrollIntoView({behavior:this.getScrollBehavior(),block:`start`}),t?.focus({preventScroll:!0})}handleActivateBandcamp(e){let t=this.activeBandcampAlbumId===e?``:e;this.activeBandcampAlbumId=t,t&&this.dispatchEvent(new CustomEvent(`wj-bandcamp-activate`,{detail:{albumId:t},bubbles:!0,composed:!0}))}render(){let e=this.selectedWork??this.works[0]??null,t=!!(e?.bandcamp&&this.activeBandcampAlbumId===e.bandcamp.albumId);return v`
      <div class="sheet">
        <div class="index-col">
          <div class="accent-bar" aria-hidden="true"></div>
          <ul class="index-list" aria-label="Catalog index">
            ${this.works.map(t=>v`
                <li class="index-item">
                  <button
                    type="button"
                    class="index-btn"
                    aria-pressed=${e?.id===t.id?`true`:`false`}
                    @click=${()=>this.handleSelect(t.id)}
                  >
                    <span class="index-num">${t.catalogNo}</span>
                    <span class="index-text">
                      <span class="index-title">${t.title}</span>
                      <span class="index-sub">${t.ensemble} — ${t.year}</span>
                    </span>
                  </button>
                </li>
              `)}
          </ul>
        </div>

        ${e?v`
              <article class="reading-col" aria-live="polite" aria-label="Liner notes for ${e.title}">
                <div class="back-to-list-row">
                  <en-button size="small" variant="secondary" @click=${this.handleBackToList}>
                    ↑ Back to List
                  </en-button>
                </div>

                <div class="reading-top">
                  <div class="art-frame" data-tone=${e.artwork?.tone??`plate`}>
                    ${e.artwork?v`
                          <img
                            src=${e.artwork.src}
                            alt=${e.artwork.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        `:v`
                          <div class="typo-plate" aria-hidden="true">
                            <span class="typo-plate-num">${e.catalogNo}</span>
                            <span class="typo-plate-label">
                              ${e.formatLabel}<br />${e.year}
                            </span>
                          </div>
                        `}
                  </div>

                  <div class="reading-head">
                    <h3 class="reading-title" tabindex="-1">${e.title}</h3>
                    <p class="reading-ensemble">${e.ensemble}</p>
                    <p class="reading-role">
                      ${e.formatLabel} · ${e.year} · ${e.role}
                    </p>
                    ${e.personnel?v`<div class="personnel-bar">${e.personnel.replaceAll(` · `,` | `)}</div>`:``}
                  </div>
                </div>

                <div class="liner-columns">
                  <p>${e.summary}</p>
                  <p>${e.linerNotes}</p>
                </div>

                ${e.bandcamp?v`
                      <div class="bandcamp-block">
                        <div class="block-head">
                          <h4 class="sub-heading">Bandcamp Player</h4>
                          <en-button
                            size="small"
                            variant=${t?`secondary`:`primary`}
                            @click=${()=>this.handleActivateBandcamp(e.bandcamp.albumId)}
                          >
                            ${t?`Hide Player`:`Load Bandcamp Player`}
                          </en-button>
                        </div>
                        ${t?v`
                              <iframe
                                class="bandcamp-frame"
                                title=${e.bandcamp.title}
                                src="https://bandcamp.com/EmbeddedPlayer/album=${e.bandcamp.albumId}/size=large/bgcol=${this.colorScheme===`dark`?`15171c`:`fcf9f3`}/linkcol=${this.colorScheme===`dark`?`ff6347`:`bc2209`}/tracklist=false/artwork=small/transparent=true/"
                                seamless
                                loading="lazy"
                              >
                                <a href=${e.bandcamp.href}>${e.bandcamp.title}</a>
                              </iframe>
                            `:``}
                      </div>
                    `:``}
                ${e.audioClips?.length?v`
                      <div class="clips-block">
                        <h4 class="sub-heading">Playable Tracks (${e.audioClips.length})</h4>
                        <div class="clips-list">
                          ${e.audioClips.map(e=>v`
                              <wj-audio-clip
                                .clip=${e}
                                ?active=${this.audioSnap.activeTrack?.id===e.id}
                                ?playing=${this.audioSnap.activeTrack?.id===e.id&&this.audioSnap.isPlaying}
                              ></wj-audio-clip>
                            `)}
                        </div>
                      </div>
                    `:``}
                ${e.tracks?.length?v`
                      <div class="tracklist-block">
                        <h4 class="sub-heading">Tracklist</h4>
                        <ol class="track-grid">
                          ${e.tracks.map((e,t)=>v`
                              <li class="track-row">
                                <span class="track-no">${String(t+1).padStart(2,`0`)}</span>
                                <span>${e}</span>
                              </li>
                            `)}
                        </ol>
                      </div>
                    `:``}

                <div class="links-bar">
                  ${e.links.map(e=>v`
                      <en-link href=${e.href} target="_blank" rel="noopener noreferrer">
                        ${e.label} ↗
                      </en-link>
                    `)}
                </div>
              </article>
            `:``}
      </div>
    `}};customElements.get(`wj-liner-sheet`)||customElements.define(`wj-liner-sheet`,Na);function Pa(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/60),r=t%60;return`${n}:${r<10?`0`:``}${r}`}var Fa=class extends A{constructor(...e){super(...e),this.snapshot={activeTrack:null,isPlaying:!1,synthSustained:!1,currentTime:0,duration:0,error:``},this.expanded=!1}static{this.properties={snapshot:{attribute:!1},expanded:{type:Boolean,state:!0}}}static{this.styles=O`
    :host {
      display: block;
      position: sticky;
      bottom: 0;
      z-index: 30;
    }

    .bar {
      box-sizing: border-box;
      background: var(--en-color-surface);
      border-top: 2px solid var(--en-color-action);
      box-shadow: 0 -8px 24px color-mix(in srgb, #000000 12%, transparent);
    }

    .inner {
      max-width: 74rem;
      margin-inline: auto;
      padding: 0.65rem clamp(1rem, 3vw, 2.25rem);
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto auto;
      align-items: center;
      gap: 0.75rem;
    }

    .disc {
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 9999px;
      background: radial-gradient(
        circle at center,
        var(--en-color-action) 0 26%,
        var(--en-color-canvas) 26% 32%,
        #111318 32% 100%
      );
      border: 2px solid var(--en-color-line);
      flex: none;
      position: relative;
    }

    .disc::after {
      content: '';
      position: absolute;
      inset: 42%;
      border-radius: 9999px;
      background: var(--en-color-canvas);
    }

    .disc[data-spinning='true'] {
      @media (prefers-reduced-motion: no-preference) {
        animation: spin-wax 3.2s linear infinite;
      }
    }

    @keyframes spin-wax {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .info {
      min-width: 0;
      display: grid;
      gap: 0.125rem;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 0;
    }

    .title {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1rem;
      line-height: 1.15;
      color: var(--en-color-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sub {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .error {
      margin: 0;
      font-size: 0.75rem;
      color: var(--en-color-danger-text);
    }

    .primary-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: none;
    }

    .primary-play-btn {
      min-inline-size: 4.75rem;
    }

    .primary-play-btn::part(control) {
      width: 100%;
      justify-content: center;
    }

    .secondary-controls {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      flex-wrap: nowrap;
    }

    .expand-toggle {
      display: none;
    }

    .scrub {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 11rem;
    }

    .scrub en-slider {
      flex: 1;
      min-width: 6.5rem;
    }

    .time {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Compact 70px mobile bar with expandable drawer controls */
    @media (max-width: 720px) {
      .bar[data-expanded='false'] {
        height: 70px;
        overflow: hidden;
      }

      .bar[data-expanded='false'] .inner {
        height: 70px;
        padding-block: 0;
        padding-inline: 0.875rem;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 0.625rem;
      }

      .bar[data-expanded='false'] .sub,
      .bar[data-expanded='false'] .status-badge,
      .bar[data-expanded='false'] .secondary-controls {
        display: none;
      }

      .bar[data-expanded='true'] .inner {
        padding: 0.75rem 0.875rem;
        grid-template-columns: auto minmax(0, 1fr) auto;
      }

      .bar[data-expanded='true'] .secondary-controls {
        order: 4;
        grid-column: 1 / -1;
        padding-top: 0.5rem;
        border-top: 1px solid var(--en-color-line);
      }

      .expand-toggle {
        display: inline-flex;
      }
    }
  `}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}handleSeek(e){let t=e,n=e.target,r=Number(t.detail?.proposed??t.detail?.value??n.value??0);Number.isNaN(r)||this.emit(`wj-audio-seek`,{seconds:r})}toggleExpanded(){this.expanded=!this.expanded}render(){let{activeTrack:e,isPlaying:t,currentTime:n,duration:r,error:i}=this.snapshot;if(!e)return v`
        <aside class="bar" data-expanded=${this.expanded?`true`:`false`} aria-label="Now playing audio deck">
          <div class="inner">
            <div class="disc" data-spinning="false" aria-hidden="true"></div>
            <div class="info">
              <p class="title">Turntable Ready · King 2B &amp; Live Recordings</p>
              <p class="sub">
                Pick any live recording or test a mute &amp; pedal — one stream plays at a time.
              </p>
            </div>
            <div class="primary-actions">
              <en-button
                size="small"
                variant="primary"
                @click=${()=>this.emit(`wj-audio-spin-default`)}
              >
                Spin Track
              </en-button>
            </div>
          </div>
        </aside>
      `;let a=t||n>0;return v`
      <aside class="bar" data-expanded=${this.expanded?`true`:`false`} aria-label="Now playing audio deck">
        <div class="inner">
          <div class="disc" data-spinning=${t?`true`:`false`} aria-hidden="true"></div>
          <div class="info">
            <div class="title-row">
              <en-badge class="status-badge" variant=${t?`accent`:`neutral`}>
                ${t?`Now Playing`:`Paused`}
              </en-badge>
              <p class="title">${e.title}</p>
            </div>
            <p class="sub">${e.subtitle}</p>
            ${i?v`<p class="error">${i}</p>`:``}
          </div>

          <div class="secondary-controls">
            ${e.kind===`clip`&&r>0?v`
                  <div class="scrub">
                    <en-slider
                      size="small"
                      label="Playback position"
                      min="0"
                      max=${Math.floor(r)}
                      step="1"
                      .value=${Math.floor(n)}
                      value-text="${Pa(n)} of ${Pa(r)}"
                      @en-change=${this.handleSeek}
                    >
                      <span slot="label" class="sr-only">Playback position</span>
                    </en-slider>
                    <span class="time">${Pa(n)} / ${Pa(r)}</span>
                  </div>
                `:``}

            ${e.src?v`
                  <en-link
                    href=${e.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                  >
                    MP3 ↗
                  </en-link>
                `:``}

            ${a?v`
                  <en-button
                    size="small"
                    variant="secondary"
                    @click=${()=>this.emit(`wj-audio-stop`)}
                  >
                    Stop
                  </en-button>
                `:``}
          </div>

          <div class="primary-actions">
            <en-button
              class="primary-play-btn"
              size="small"
              variant="primary"
              @click=${()=>this.emit(`wj-audio-toggle`)}
            >
              ${t?`Pause`:`Play`}
            </en-button>
            <en-button
              class="expand-toggle"
              size="small"
              variant="secondary"
              aria-expanded=${this.expanded?`true`:`false`}
              @click=${this.toggleExpanded}
            >
              ${this.expanded?`Less`:`More`}
            </en-button>
          </div>
        </div>
      </aside>
    `}};customElements.get(`wj-now-playing`)||customElements.define(`wj-now-playing`,Fa);var Ia=`Westbrook Johnson deconstructs the sound of the trombone using an array of traditional and improvised mutes or guitar effects pedals. He takes the sound apart, tone by tone, revealing its rawest elements before piecing it back together, whether through his own compositions, which sit at the intersection of written and improvised music, or as a member of improvising ensembles led by artists such as Patrick Brennan and the late Karl Berger. Originally from Texas, Westbrook made his way to Brooklyn in 2006, by way of Vermont and Bennington College. Since then, he has continued to explore the boundaries of sonic creation through the trombone and the role of technology in shaping unique, unrepeatable musical experiences.`,La=[{label:`Route`,value:`San Antonio, TX → Bennington College, VT (’06) → Brooklyn, NY (2006–present)`},{label:`Horn & Mouthpiece`,value:`King 2B Trombone · Giddings Chubasco Small Bore with Dragon’s Breath`},{label:`Lineage & Studies`,value:`Trombone with Brian Drye & Josh Roseman · Composition with Kitty Brazelton & Allen Shawn · Performance theory with Milford Graves & Bruce Williamson`},{label:`Ensembles`,value:`The Karl Walters Jr Trio · The Three Roads Band · Patrick Brennan’s transparency kestra & SOUNDWRDS · Karl Berger’s CMS Improvisers Orchestra · The Big Fatt`}],Ra=[{id:`horn-mouthpiece`,category:`Horn & Mouthpiece`,code:`IN · 01`,items:[{name:`King 2B`,note:`Classic small-bore jazz tenor — agile, quick-speaking, built to slice or whisper.`},{name:`Giddings Chubasco Small Bore with Dragon’s Breath`,note:`Stainless steel precision with extra bite and crisp articulation at the rim.`}]},{id:`mutes`,category:`Traditional & Improvised Mutes`,code:`BELL · 02`,items:[{name:`Harmon`,note:`Metallic, close-mic’d buzz that exposes every upper partial.`},{name:`Plunger`,note:`Vocal wah inflection and “firmament separation.”`},{name:`CD-R`,note:`Improvised optical disc mute — glassy, fluttering reflections off the bell.`},{name:`Chicago Stinger`,note:`Tight, punchy focus with a sharp, cutting edge.`}]},{id:`pedals`,category:`Guitar Effects Pedals`,code:`FX · 03`,items:[{name:`Boss ME-50`,note:`Multi-effects workhorse for overdrive, modulation, and tactile on-the-fly shaping.`},{name:`Red Panda Particle 1`,note:`Granular delay & pitch-shifting micro-chopper for unrepeatable sonic fractures.`}]}],za=[{id:`open-bell`,label:`Open Bell`,shortLabel:`Open Bell`,badge:`KING 2B · RAW`,tagline:`Unfiltered King 2B brass — warm, direct, straight off the slide.`,eqHint:`Full harmonic spectrum · 82 Hz – 6 kHz`},{id:`harmon`,label:`Harmon`,shortLabel:`Harmon`,badge:`HARMON MUTE`,tagline:`Metallic, intimate whisper — every breath and overtone laid bare.`,eqHint:`Nasal bandpass · 1.45 kHz + 2.8 kHz shimmer`},{id:`plunger`,label:`Plunger`,shortLabel:`Plunger`,badge:`PLUNGER WAH`,tagline:`Talking brass & firmament separation — speech-like sweep in motion.`,eqHint:`Vocal formant sweep · 380 Hz ↔ 1.6 kHz`},{id:`cd-r`,label:`CD-R`,shortLabel:`CD-R`,badge:`IMPROVISED DISC`,tagline:`Optical disc at the bell — glassy comb-filter flutter and metallic halo.`,eqHint:`Short reflection comb · 2.2 kHz – 4.4 kHz`},{id:`chicago-stinger`,label:`Chicago Stinger`,shortLabel:`Chicago Stinger`,badge:`STINGER`,tagline:`Focused, biting brass core — tight projection with crisp snap.`,eqHint:`Punchy presence peak · 1.95 kHz`}],Ba=[{id:`bypass`,label:`Dry (No Pedal)`,shortLabel:`Dry`,badge:`ACOUSTIC`,tagline:`Pure acoustic horn and mute — straight to the room.`,overdrive:!1},{id:`boss-me-50`,label:`Boss ME-50`,shortLabel:`Boss ME-50`,badge:`ME-50 OVERDRIVE`,tagline:`Saturated brass grit folded into warm slapback echo.`,overdrive:!0},{id:`particle-1`,label:`Red Panda Particle 1`,shortLabel:`Particle 1`,badge:`GRANULAR DELAY`,tagline:`Sliced into micro-grains, pitch-nudged, and scattered back in time.`,overdrive:!0}],Q=`https://kwjtrio.com/music/Live%20at%20Super%20Happy%20Fun%20Land`,Va=[{id:`soundwrds-2026`,catalogNo:`12`,title:`SOUNDWRDS`,ensemble:`Patrick Brennan & Arteidolia Press`,role:`Trombone`,year:`2026`,categories:[`ensembles`,`live`],formatLabel:`Ensemble Performance`,summary:`Ensemble interfacing voice, musical sound, political essay, and poetry — performing “The Thing They Cannot Imagine is Us” and Randee Silv’s wordslab “Disarray.”`,linerNotes:`Presented by Arteidolia Press at DADA in Ridgewood, Queens (June 2 & November 10, 2026), weaving trombone with voice, electronics, bassoon, guitar, and percussion.`,personnel:`Westbrook Johnson (trombone) · Patrick Brennan (composition, conducting, sax, voice) · On Ka’a Davis (guitar) · Claire de Brunner (bassoon, voice) · Susan Hwang (voice) · Dafna Naphtali (voice, electronics) · Michael T.A. Thompson (percussion)`,links:[{label:`SOUNDWRDS at Arteidolia`,href:`https://www.arteidolia.com/soundwrds/`}]},{id:`transparency-kestra`,catalogNo:`11`,title:`transparency kestra`,ensemble:`Patrick Brennan’s transparency kestra`,role:`Trombone`,year:`2017–2026`,categories:[`ensembles`,`live`],formatLabel:`Live Excerpts & Ensemble`,summary:`Modular, decentralized community improvisers orchestra exploring “consensual self-organization” through overlaid rhythmelodic patterns, improvisation, and conducted signals across NYC.`,linerNotes:`Performed regularly with Patrick Brennan’s transparency kestra at Downtown Music Gallery, Nublu, El Taller Latino Americano, Soup & Sound, Loove Annex, Intercomm, Continuum Culture & Arts, and Ibeam Brooklyn.`,personnel:`Conducted & composed by Patrick Brennan with rotating NYC improvisers including Eli Asher, Claire de Brunner, On Ka’a Davis, Andrew Drury, Haruna Fukazawa, Hilliard Greene, Thomas Heberer, Jason Kao Hwang, Josh Sinton, Michael T.A. Thompson, and poet Bob Holman.`,artwork:{src:`https://www.transparencykestra.org/wp-content/uploads/2025/08/ketsrawebhome3on8-7-25.jpg`,alt:`Patrick Brennan’s transparency kestra performing live in New York City`,tone:`cyan`},links:[{label:`Performances & Audio Archive`,href:`https://www.transparencykestra.org/performances/`},{label:`transparency kestra Home`,href:`https://www.transparencykestra.org/`}],audioClips:[{id:`kestra-pyramid-2026`,title:`pyramid (live excerpt)`,ensemble:`transparency kestra`,date:`Mar 2, 2026`,venue:`Downtown Music Gallery, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2026/03/pyramidkestra3-2-26-excerpt.mp3`},{id:`kestra-permeations-2025`,title:`permeations gumvindaboloo (intro, w/ Bob Holman)`,ensemble:`transparency kestra`,date:`Nov 18, 2025`,venue:`Transparency Series at Intercomm, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2025/12/Kestra11-18-25-no1-short-clip.mp3`},{id:`kestra-refraccion-2023`,title:`refracción 1 (Porteño Refractions w/ Ariel Pirotti)`,ensemble:`transparency kestra`,date:`Apr 28, 2023`,venue:`El Taller Latino Americano, NYC`,src:`https://www.transparencykestra.org/wp-content/uploads/2023/10/refraction%201.mp3`}]},{id:`cms-improvisers-orchestra`,catalogNo:`10`,title:`Improvisers Orchestra`,ensemble:`Karl Berger’s Creative Music Studio`,role:`Trombone`,year:`2013–2022`,categories:[`ensembles`,`live`],formatLabel:`Conducted Improvisation`,summary:`Member of the late Karl Berger’s Improvisers Orchestra, performing conducted orchestral improvisations rooted in CMS’s “Music Mind” deep-listening practice.`,linerNotes:`Includes Music Without Borders series performances at El Taller Latino Americano (such as Patrick Brennan’s “rough hue” with the Karl Berger Improvisers Orchestra) and open public rehearsals.`,artwork:{src:`https://i0.wp.com/creativemusic.org/wp-content/uploads/2016/02/kbconduct.jpg?fit=500%2C333&ssl=1`,alt:`Karl Berger conducting the Creative Music Studio Improvisers Orchestra`,tone:`mono`},links:[{label:`Creative Music Studio Improvisers Orchestra`,href:`https://creativemusic.org/programs/improvisers-orchestra/`}]},{id:`three-roads-nyswu-ibeam-2010`,catalogNo:`09`,title:`NYSWU Ibeam Trombone Festival 2010`,ensemble:`The Three Roads Band`,role:`Trombone · Composition`,year:`2010`,categories:[`live`,`ensembles`],formatLabel:`Live Festival Recording`,summary:`Live quartet performance by The Three Roads Band at the 2010 NYSWU Ibeam Trombone Festival in Brooklyn, presenting Westbrook’s compositions at the intersection of written structure and group improvisation.`,linerNotes:`Recorded live at Ibeam Brooklyn for the 2010 NYSWU Trombone Festival, bringing together Westbrook Johnson’s trombone and compositions with John Welsh, Alex Vallejo, and Jesse Bartlett-Webber.`,personnel:`Westbrook Johnson (trombone, composition) · John Welsh (guitar) · Alex Vallejo (bass) · Jesse Bartlett-Webber (drums)`,links:[{label:`Listen on Bandcamp`,href:`https://thekarlwaltersjrtrio.bandcamp.com/album/nyswu-ibeam-trombone-festival-2010`}]},{id:`kwj-can-we-go-back`,catalogNo:`08`,title:`Can We Go Back Where We Began?`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone, Melodica, Electronics`,year:`Oct 2009`,categories:[`albums`,`ensembles`],formatLabel:`Studio Album`,summary:`Debut studio album of original compositions balancing indie-jazz honesty with wide-open improvisation. Featured on NPR affiliate WGLT’s Jazz Next Podcast and The Independent Music Awards Spotlight.`,linerNotes:`Recorded at The Buddy Project Studio with engineer Zach McNees and mastered by Ricardo Gutierrez. WGLT’s Jon Norton called the trio an artist “you need to know about” who have “crafted a sound all [their] own.”`,personnel:`Westbrook Johnson (trombone, melodica, electronics) · Keegan Schelling (bass) · Matthew Ferry (drums, percussion, laptop)`,artwork:{src:`https://kwjtrio.com/canwegobackwherewebegan.jpg`,alt:`Album cover for The Karl Walters Jr Trio — Can We Go Back Where We Began?`,tone:`color`},bandcamp:{albumId:`2497348196`,title:`Can We Go Back Where We Began? by The Karl Walters Jr Trio`,href:`https://music.kwjtrio.com/album/can-we-go-back-where-we-began`},tracks:[`Fluxura`,`Believe`,`Cait’s Park - Urisaglo`,`Precipice of a Moment`,`Eternal Wait for What’s Next`,`Forget About`,`Wait Till You See`,`Thoughts On the End of Winter`,`Someday I’ll Travel`],links:[{label:`Stream / Download (music.kwjtrio.com)`,href:`https://music.kwjtrio.com`},{label:`KWJ Trio Archive (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`big-fatt-belly-full-of-brains`,catalogNo:`07`,title:`Belly Full of Brains`,ensemble:`The Big Fatt`,role:`Trombone`,year:`Sep 2009`,categories:[`albums`,`ensembles`],formatLabel:`Album`,summary:`Horn-driven collaborative release with Jesse Alejandro and The Big Fatt — raw groove, brass grit, and Brooklyn ensemble interplay.`,linerNotes:`Westbrook’s trombone work alongside Jesse Alejandro and The Big Fatt, bringing muted textures and bold brass voicings to the band’s eclectic Brooklyn sound.`,artwork:{src:`https://f4.bcbits.com/img/a3860718405_10.jpg`,alt:`Album cover for The Big Fatt — Belly Full of Brains`,tone:`color`},bandcamp:{albumId:`2312099851`,title:`Belly Full of Brains by The Big Fatt`,href:`https://thebigfatt.bandcamp.com/album/belly-full-of-brains`},tracks:[`Subway Man`,`Birthday Wishes and Goodbye Kisses`,`Ivy’s Lullaby`,`Pretty Promises (#74-104)`,`Got Nothin`,`Baby Bird`,`11 Non Believers`,`One Plus One`,`Chicken Crazy`,`Wiretap That Ass`,`Baby Goodbye`,`To Love a Killer`],links:[{label:`Listen on Bandcamp`,href:`https://thebigfatt.bandcamp.com/album/belly-full-of-brains`}]},{id:`solo-trombone-2009`,catalogNo:`06`,title:`Solo Trombone — July 21, 2009`,ensemble:`Westbrook Johnson (Solo)`,role:`Solo Trombone · Melodica · Composer`,year:`Jul 2009`,categories:[`solo`,`live`],formatLabel:`Solo Live Recording`,summary:`Debut solo trombone performance at Freddy’s Backroom in Brooklyn, featuring free improvisation, Trio standards, and the premiere preview of “Three Roads Diverged.”`,linerNotes:`Recorded live at Freddy’s Backroom, Brooklyn, NY. Highlights the premiere of “Three Roads Diverged,” conceptualized using Westbrook’s custom notation system that places equal weight on composition and improvisation in every note.`,artwork:{src:`https://kwjtrio.com/wj_400.jpg`,alt:`Portrait of trombonist Westbrook Johnson`,tone:`mono`},tracks:[`They Were a Strange People`,`Three Roads`,`Melodica in Cm`,`No Tuplets into Free`,`Tantrumplets`,`Urisaglo`,`Them Notes`,`In Search of Something New`],links:[{label:`Full Show ZIP (kwjtrio.com)`,href:`https://kwjtrio.com/SoloTrombone.zip`},{label:`Archive & Notes (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`kwj-live-freddys-backroom`,catalogNo:`05`,title:`Live at Freddy’s Backroom`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone`,year:`2009`,categories:[`live`,`ensembles`],formatLabel:`Bandcamp Live Release`,summary:`Brooklyn club set captured live at Freddy’s Backroom, featured on music.kwjtrio.com — stretching the Trio’s compositions into freewheeling room interplay.`,linerNotes:`Recorded live at Freddy’s Backroom in Brooklyn, NY and released via The Karl Walters Jr Trio’s Bandcamp catalog (music.kwjtrio.com).`,bandcamp:{albumId:`1331161635`,title:`Live at Freddy’s Backroom by The Karl Walters Jr Trio`,href:`https://music.kwjtrio.com/album/live-at-freddys-backroom`},links:[{label:`Stream on music.kwjtrio.com`,href:`https://music.kwjtrio.com/album/live-at-freddys-backroom`}]},{id:`kwj-live-trash-bar`,catalogNo:`04`,title:`Live at the Trash Bar (7-11-08)`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone`,year:`Jul 2008`,categories:[`live`,`ensembles`],formatLabel:`Bandcamp Live Release`,summary:`High-energy Williamsburg live set from July 11, 2008 at the Trash Bar, featured on music.kwjtrio.com.`,linerNotes:`Recorded live at the Trash Bar in Williamsburg, Brooklyn on July 11, 2008 — part of The Karl Walters Jr Trio’s Bandcamp live series.`,bandcamp:{albumId:`1857676475`,title:`Live at the Trash Bar (7-11-08) by The Karl Walters Jr Trio`,href:`https://music.kwjtrio.com/album/live-at-the-trash-bar-7-11-08`},links:[{label:`Stream on music.kwjtrio.com`,href:`https://music.kwjtrio.com/album/live-at-the-trash-bar-7-11-08`}]},{id:`kwj-live-parkside-lounge`,catalogNo:`03`,title:`Live at the Parkside Lounge`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone`,year:`2008`,categories:[`live`,`ensembles`],formatLabel:`Bandcamp Live Release`,summary:`Lower East Side live recording from the Parkside Lounge, featured on music.kwjtrio.com.`,linerNotes:`Captured live at the Parkside Lounge in Manhattan, showcasing the Trio’s tight compositional twists and spontaneous ensemble detours.`,bandcamp:{albumId:`804011742`,title:`Live at the Parkside Lounge by The Karl Walters Jr Trio`,href:`https://music.kwjtrio.com/album/live-at-the-parkside-lounge`},links:[{label:`Stream on music.kwjtrio.com`,href:`https://music.kwjtrio.com/album/live-at-the-parkside-lounge`}]},{id:`kwj-super-happy-fun-land`,catalogNo:`02`,title:`Live at Super Happy Fun Land (2-16-07)`,ensemble:`The Karl Walters Jr Trio`,role:`Leader · Composer · Trombone`,year:`Feb 2007`,categories:[`live`,`ensembles`],formatLabel:`Live Archive`,summary:`Early 11-track live set capturing the Trio’s raw energy and evolving original repertoire shortly after Westbrook’s move to Brooklyn — playable directly track by track.`,linerNotes:`An archival February 16, 2007 live recording featuring early versions of Can We Go Back Where We Began? pieces alongside unreleased originals, streamed directly from the kwjtrio.com archive.`,audioClips:[{id:`shfl-01`,title:`01 · Fluxura`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/01%20Fluxura.mp3`},{id:`shfl-02`,title:`02 · Believe`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/02%20Believe.mp3`},{id:`shfl-03`,title:`03 · Thoughts on the End of Winter`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/03%20Thoughts%20on%20the%20End%20of%20Winter.mp3`},{id:`shfl-04`,title:`04 · Man in the Raindrop`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/04%20Man%20in%20the%20Raindrop.mp3`},{id:`shfl-05`,title:`05 · Precipice of a Moment`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/05%20Precipice%20of%20a%20Moment.mp3`},{id:`shfl-06`,title:`06 · Forget About`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/06%20Forget%20About.mp3`},{id:`shfl-07`,title:`07 · Cait’s Park`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/07%20Cait's%20Park.mp3`},{id:`shfl-08`,title:`08 · Physical Science / Off Balance`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/08%20Physical%20Science_Off%20Balance.mp3`},{id:`shfl-09`,title:`09 · In Search of Something New`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/09%20In%20Search%20of%20Something%20New.mp3`},{id:`shfl-10`,title:`10 · Someday I’ll Travel`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/10%20Someday%20I'll%20Travel.mp3`},{id:`shfl-11`,title:`11 · Late at Night I Lay Awake`,ensemble:`The Karl Walters Jr Trio`,date:`Feb 16, 2007`,venue:`Super Happy Fun Land`,src:`${Q}/11%20Late%20at%20Night%20I%20Lay%20Awake.mp3`}],links:[{label:`Live Archive (kwjtrio.com)`,href:`https://kwjtrio.com/`}]},{id:`dance-and-bennington`,catalogNo:`01`,title:`Dance Improvisation & Bennington Archives`,ensemble:`Ava Heller & Matthew Ferry · Bennington Ensembles`,role:`Trombone · Compositional Improvisation`,year:`2005–2016`,categories:[`solo`,`ensembles`],formatLabel:`Interdisciplinary & Archival`,summary:`Compositional improvisation for dance and percussion with choreographer Ava Heller and Matthew Ferry, alongside Bennington College archival ensemble recordings including “Cartoon Music.”`,linerNotes:`At Bennington College (class of 2006), Westbrook served as Music SEPC co-organizer and performed trombone on multi-section chamber/jazz works like the 11-section “Cartoon Music” suite before bringing his collaborative practice to Brooklyn’s improvised music and dance communities.`,links:[{label:`KWJ Trio Background`,href:`https://kwjtrio.com/`}]}],Ha=Va.flatMap(e=>e.audioClips??[]),Ua=[{label:`music.kwjtrio.com`,href:`https://music.kwjtrio.com`},{label:`kwjtrio.com`,href:`https://kwjtrio.com/`},{label:`The Big Fatt — Belly Full of Brains`,href:`https://thebigfatt.bandcamp.com/album/belly-full-of-brains`},{label:`transparency kestra`,href:`https://www.transparencykestra.org/performances/`},{label:`SOUNDWRDS (Arteidolia)`,href:`https://www.arteidolia.com/soundwrds/`},{label:`Creative Music Studio`,href:`https://creativemusic.org/programs/improvisers-orchestra/`}],Wa=class extends A{constructor(...e){super(...e),this.mute=`open-bell`,this.pedal=`bypass`,this.slidePosition=1,this.slideNoteLabel=`1st · B♭3 (233.1 Hz)`,this.synthPlaying=!1,this.synthHeld=!1,this.pageTheme=`blue-note-sleeve`,this.slideFocused=!1}static{this.properties={mute:{type:String,reflect:!0},pedal:{type:String,reflect:!0},slidePosition:{type:Number,attribute:`slide-position`},slideNoteLabel:{type:String,attribute:`slide-note-label`},synthPlaying:{type:Boolean,attribute:`synth-playing`},synthHeld:{type:Boolean,attribute:`synth-held`},pageTheme:{type:String,attribute:`page-theme`},slideFocused:{type:Boolean,state:!0}}}static{this.styles=O`
    :host {
      display: block;
    }

    .chassis {
      background: var(--en-color-surface);
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.375rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-4, 1rem);
      transition:
        background-color 180ms ease,
        border-color 180ms ease;
    }

    .chassis[data-overdrive='true'] {
      border-color: var(--en-color-action);
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
    }

    .route-chain {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      color: var(--en-color-text);
    }

    .route-arrow {
      color: var(--en-color-action-text);
      font-weight: 700;
    }

    .selectors {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }

    .selectors en-segmented-control::part(options) {
      background: transparent;
      border: none;
      padding: 0.35rem 0.15rem;
      gap: 0.5rem;
      overflow: visible;
    }

    .selectors en-segmented-control::part(option) {
      background: transparent;
      border: none;
      border-bottom: 2px solid var(--en-color-line);
      color: var(--en-color-text);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      transition:
        background-color 150ms ease,
        color 150ms ease,
        border-color 150ms ease;
    }

    @media (prefers-reduced-motion: no-preference) {
      .selectors en-segmented-control::part(option) {
        transition:
          background-color 150ms ease,
          color 150ms ease,
          border-color 150ms ease,
          rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
          scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .selectors en-segmented-control::part(option-selected) {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-bottom-color: var(--en-color-action);
      rotate: -3deg;
      scale: 1.05;
      z-index: 1;
      box-shadow: 3px 3px 0 var(--en-color-text);
    }

    .scope {
      position: relative;
      border-radius: var(--en-radius-control, 0.25rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      overflow: hidden;
    }

    .scope svg {
      display: block;
      width: 100%;
      height: 3.25rem;
    }

    .wave-main {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .wave-echo {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 1.5;
      opacity: 0.34;
      stroke-dasharray: 4 4;
    }

    .scope[data-playing='true'] .wave-main {
      @media (prefers-reduced-motion: no-preference) {
        animation: brass-pulse 0.7s ease-in-out infinite alternate;
      }
    }

    @keyframes brass-pulse {
      from {
        opacity: 0.72;
        transform: scaleY(0.92);
        transform-origin: center;
      }
      to {
        opacity: 1;
        transform: scaleY(1.06);
        transform-origin: center;
      }
    }

    .readout {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--en-space-2, 0.5rem);
      margin-top: var(--en-space-2, 0.5rem);
    }

    .tagline {
      margin: 0;
      font-size: 0.9375rem;
      color: var(--en-color-text);
    }

    .eq-hint {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .controls-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 10.5rem;
      gap: var(--en-space-4, 1rem);
      align-items: center;
    }

    .tone-actions {
      display: grid;
      gap: 0.5rem;
      width: 100%;
    }

    .tone-actions en-button {
      width: 100%;
    }

    .tone-actions en-button::part(control) {
      width: 100%;
      justify-content: center;
    }

    @media (max-width: 640px) {
      .controls-row {
        grid-template-columns: 1fr;
        align-items: stretch;
      }

      .tone-actions {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .trombone-control {
      display: grid;
      gap: 0.45rem;
    }

    .slide-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .slide-heading {
      font-family: var(--en-font-heading-small-family);
      font-size: 0.875rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .slide-meta {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--en-color-action-text);
      font-variant-numeric: tabular-nums;
    }

    .trombone-stage {
      position: relative;
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: 0.4rem 0.5rem 0.35rem;
      overflow: hidden;
    }

    .trombone-svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }

    .tb-tube {
      fill: none;
      stroke: var(--en-color-text);
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .tb-inner-stocking {
      fill: none;
      stroke: var(--en-color-text-muted);
      stroke-width: 2.5;
      stroke-linecap: round;
      opacity: 0.65;
    }

    .tb-bell {
      fill: var(--en-color-text);
      stroke: var(--en-color-text);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }

    .tb-bell-rim {
      stroke: var(--en-color-action);
      stroke-width: 3;
      stroke-linecap: round;
    }

    .tb-counterweight {
      fill: var(--en-color-surface);
      stroke: var(--en-color-text);
      stroke-width: 2;
    }

    .tb-counterweight-dot {
      fill: var(--en-color-action);
    }

    .tb-mute {
      fill: var(--en-color-action);
      stroke: var(--en-color-text);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }

    .tb-mute-accent {
      fill: var(--en-color-surface);
    }

    .tb-sound-arc {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2;
      stroke-linecap: round;
      opacity: 0.85;
    }

    .tb-outer-slide {
      will-change: transform;
    }

    @media (prefers-reduced-motion: no-preference) {
      .tb-outer-slide {
        transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .tb-brace-handle {
      fill: var(--en-color-action);
      stroke: var(--en-color-text);
      stroke-width: 1.75;
    }

    .tb-brace-grip {
      stroke: var(--en-color-on-action);
      stroke-width: 1.5;
      stroke-linecap: round;
    }

    .tb-brace-focus {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2.25;
      stroke-dasharray: 4 3;
    }

    .tb-water-key {
      fill: none;
      stroke: var(--en-color-text);
      stroke-width: 1.75;
      stroke-linecap: round;
    }

    .tb-tick {
      stroke: var(--en-color-line);
      stroke-width: 1.5;
    }

    .tb-tick[data-active='true'] {
      stroke: var(--en-color-action);
      stroke-width: 2.5;
    }

    .tb-pos-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 10px;
      font-weight: 700;
      fill: var(--en-color-text-muted);
      text-anchor: middle;
    }

    .tb-pos-label[data-active='true'] {
      fill: var(--en-color-action-text);
      font-size: 11px;
    }

    .trombone-slider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 20%;
      width: 45%;
      z-index: 2;
    }

    .trombone-slider::part(field) {
      display: block;
      height: 100%;
      width: 100%;
      gap: 0;
      margin: 0;
      padding: 0;
    }

    .trombone-slider::part(label),
    .trombone-slider .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .trombone-slider::part(row) {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
    }

    .trombone-slider::part(control) {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      opacity: 0;
      cursor: ew-resize;
    }

    .trombone-slider::part(control):active {
      cursor: grabbing;
    }
  `}get activeMute(){return za.find(e=>e.id===this.mute)??za[0]}get activePedal(){return Ba.find(e=>e.id===this.pedal)??Ba[0]}handleMuteChange(e){let t=e,n=t.detail?.proposed??t.detail?.value??e.target.value;n&&n!==this.mute&&(this.mute=n,this.dispatchEvent(new CustomEvent(`wj-mute-change`,{detail:{mute:n},bubbles:!0,composed:!0})))}handlePedalChange(e){let t=e,n=t.detail?.proposed??t.detail?.value??e.target.value;n&&n!==this.pedal&&(this.pedal=n,this.dispatchEvent(new CustomEvent(`wj-pedal-change`,{detail:{pedal:n},bubbles:!0,composed:!0})))}handleSlideInput(e){let t=e.target,n=e,r=Number(n.detail?.proposed??n.detail?.value??t.value??this.slidePosition);Number.isNaN(r)||(this.slidePosition=r,this.dispatchEvent(new CustomEvent(`wj-slide-change`,{detail:{position:r},bubbles:!0,composed:!0})))}handleTestTone(){this.dispatchEvent(new CustomEvent(`wj-play-synth`,{detail:{mute:this.mute,pedal:this.pedal,slidePosition:this.slidePosition},bubbles:!0,composed:!0}))}handleHoldTone(){this.dispatchEvent(new CustomEvent(`wj-hold-synth`,{detail:{mute:this.mute,pedal:this.pedal,slidePosition:this.slidePosition},bubbles:!0,composed:!0}))}renderWavePath(e,t){if(t===`particle-1`)return{main:`M 4 28 L 22 10 L 30 46 L 44 28 L 66 12 L 74 44 L 96 28 L 122 10 L 130 46 L 154 28 L 180 12 L 194 44 L 222 28 L 248 10 L 260 46 L 288 28 L 316 12 L 332 44 L 364 28 L 396 28`,echo:`M 16 28 L 34 15 L 42 41 L 56 28 L 78 16 L 86 40 L 108 28 L 134 15 L 142 41 L 166 28 L 192 16 L 206 40 L 234 28 L 260 15 L 272 41 L 300 28 L 328 16 L 344 40 L 376 28 L 396 28`};if(t===`boss-me-50`)return{main:`M 4 28 L 20 10 L 54 10 L 62 46 L 96 46 L 104 10 L 142 10 L 150 46 L 188 46 L 196 10 L 234 10 L 242 46 L 280 46 L 288 10 L 326 10 L 334 46 L 372 46 L 382 28 L 396 28`,echo:`M 18 28 L 34 14 L 68 14 L 76 42 L 110 42 L 118 14 L 156 14 L 164 42 L 202 42 L 210 14 L 248 14 L 256 42 L 294 42 L 302 14 L 340 14 L 348 42 L 386 42 L 396 28`};switch(e){case`harmon`:return{main:`M 4 28 L 28 24 L 44 33 L 64 14 L 82 40 L 102 18 L 122 36 L 144 12 L 166 42 L 188 20 L 210 35 L 232 15 L 254 39 L 276 22 L 298 32 L 320 19 L 344 34 L 368 24 L 396 28`};case`plunger`:return{main:`M 4 28 C 28 6, 48 6, 72 28 C 96 50, 118 48, 144 28 C 170 8, 196 10, 224 28 C 252 46, 278 46, 308 28 C 336 12, 364 14, 396 28`,echo:`M 4 28 C 34 14, 54 14, 78 28 C 102 42, 124 42, 150 28 C 176 14, 202 16, 230 28 C 258 40, 284 40, 314 28 C 342 18, 368 20, 396 28`};case`cd-r`:return{main:`M 4 28 Q 20 12, 36 28 T 68 28 Q 84 44, 100 28 T 132 28 Q 148 10, 164 28 T 196 28 Q 212 46, 228 28 T 260 28 Q 276 12, 292 28 T 324 28 Q 340 44, 356 28 T 396 28`,echo:`M 10 28 Q 26 18, 42 28 T 74 28 Q 90 38, 106 28 T 138 28 Q 154 18, 170 28 T 202 28 Q 218 38, 234 28 T 266 28 Q 282 18, 298 28 T 330 28 Q 346 38, 362 28 T 396 28`};case`chicago-stinger`:return{main:`M 4 28 L 34 12 L 50 44 L 84 12 L 100 44 L 134 12 L 150 44 L 184 12 L 200 44 L 234 12 L 250 44 L 284 12 L 300 44 L 334 12 L 350 44 L 384 18 L 396 28`};default:return{main:`M 4 28 Q 36 8, 68 28 T 132 28 T 196 28 T 260 28 T 324 28 T 396 28`}}}renderBellMute(e){switch(e){case`harmon`:return y`
          <g class="tb-bell-mute" data-mute="harmon">
            <path class="tb-mute" d="M 196 24 C 210 18, 226 20, 232 28 L 232 36 C 226 44, 210 46, 196 40 Z"></path>
            <rect class="tb-mute" x="232" y="29" width="12" height="6"></rect>
          </g>
        `;case`plunger`:return y`
          <g class="tb-bell-mute" data-mute="plunger">
            <path class="tb-mute" d="M 213 12 C 228 12, 235 20, 235 32 C 235 44, 228 52, 213 52 Z"></path>
            <line class="tb-tube" x1="213" y1="12" x2="213" y2="52" stroke-width="2.5"></line>
          </g>
        `;case`cd-r`:return y`
          <g class="tb-bell-mute" data-mute="cd-r" transform="rotate(-11 218 32)">
            <ellipse class="tb-mute" cx="218" cy="32" rx="6.5" ry="22"></ellipse>
            <ellipse class="tb-mute-accent" cx="218" cy="32" rx="2.2" ry="6"></ellipse>
          </g>
        `;case`chicago-stinger`:return y`
          <g class="tb-bell-mute" data-mute="chicago-stinger">
            <path class="tb-mute" d="M 192 21 L 244 27 L 244 37 L 192 43 Z"></path>
            <line class="tb-tube" x1="204" y1="22.5" x2="204" y2="41.5" stroke-width="2"></line>
          </g>
        `;default:return this.synthPlaying?y`
              <g class="tb-bell-mute" data-mute="open-bell">
                <path class="tb-sound-arc" d="M 216 20 A 16 16 0 0 1 216 44"></path>
                <path class="tb-sound-arc" d="M 224 14 A 24 24 0 0 1 224 50"></path>
              </g>
            `:y``}}render(){let e=this.activeMute,t=this.activePedal,n=this.renderWavePath(e.id,t.id),r=Math.min(7,Math.max(1,Math.round(this.slidePosition))),i=(r-1)*45,a=[1,2,3,4,5,6,7],o=this.pageTheme===`blue-note-cyan`?`blue-note-sleeve`:`blue-note-cyan`;return v`
      <section
        class="chassis"
        aria-label="Interactive King 2B mute and pedal signal chain"
        data-en-theme=${t.overdrive?o:this.pageTheme}
        data-overdrive=${t.overdrive?`true`:`false`}
      >
        <div class="top-bar">
          <div class="route-chain">
            <strong>King 2B</strong>
            <span class="route-arrow" aria-hidden="true">→</span>
            <span>${e.label}</span>
            <span class="route-arrow" aria-hidden="true">→</span>
            <span>${t.label}</span>
          </div>
          <en-badge variant=${t.overdrive?`danger`:`accent`}>
            ${t.overdrive?t.badge:e.badge}
          </en-badge>
        </div>

        <div class="selectors">
          <en-segmented-control
            label="Mute at the bell"
            .value=${this.mute}
            @en-change=${this.handleMuteChange}
          >
            ${za.map(e=>v`
                <en-segmented-item value=${e.id} label=${e.shortLabel}>
                  ${e.shortLabel}
                </en-segmented-item>
              `)}
          </en-segmented-control>

          <en-segmented-control
            label="Guitar pedal stage"
            .value=${this.pedal}
            @en-change=${this.handlePedalChange}
          >
            ${Ba.map(e=>v`
                <en-segmented-item value=${e.id} label=${e.shortLabel}>
                  ${e.shortLabel}
                </en-segmented-item>
              `)}
          </en-segmented-control>
        </div>

        <div class="scope" data-playing=${this.synthPlaying?`true`:`false`}>
          <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
            ${n.echo?y`<path class="wave-echo" d=${n.echo}></path>`:``}
            <path class="wave-main" d=${n.main}></path>
          </svg>
          <div class="readout">
            <p class="tagline">${t.overdrive?t.tagline:e.tagline}</p>
            <span class="eq-hint">${e.eqHint}</span>
          </div>
        </div>

        <div class="controls-row">
          <div class="trombone-control">
            <div class="slide-header" aria-hidden="true">
              <span class="slide-heading">Slide Position</span>
              <span class="slide-meta">${this.slideNoteLabel}</span>
            </div>

            <div class="trombone-stage" data-position=${r}>
              <svg class="trombone-svg" viewBox="0 0 600 116" aria-hidden="true">
                <!-- Tuning slide U-bow & King 2B counterweight -->
                <path
                  class="tb-tube"
                  stroke-width="4.5"
                  d="M 136 32 L 32 32 A 11 11 0 0 0 32 54 L 115 54 L 115 68"
                ></path>
                <circle class="tb-counterweight" cx="46" cy="43" r="9.5"></circle>
                <circle class="tb-counterweight-dot" cx="46" cy="43" r="3"></circle>
                <!-- Bell section brace -->
                <line class="tb-tube" stroke-width="3" x1="102" y1="32" x2="102" y2="54"></line>

                <!-- Flared King 2B Bell -->
                <path
                  class="tb-bell"
                  d="M 134 28 C 166 28, 188 18, 205 8 L 208 8 L 208 56 L 205 56 C 188 46, 166 36, 134 36 Z"
                ></path>
                <line class="tb-bell-rim" x1="208" y1="7" x2="208" y2="57"></line>

                <!-- Active Bell Mute -->
                ${this.renderBellMute(e.id)}

                <!-- Mouthpiece (Giddings Chubasco) -->
                <path
                  class="tb-tube"
                  stroke-width="3.5"
                  d="M 115 84 L 78 84"
                ></path>
                <path
                  class="tb-bell"
                  d="M 78 80 L 68 76 L 68 92 L 78 88 Z"
                ></path>

                <!-- Stationary inner slide stockings -->
                <line class="tb-inner-stocking" x1="115" y1="68" x2="398" y2="68"></line>
                <line class="tb-inner-stocking" x1="115" y1="84" x2="398" y2="84"></line>
                <line class="tb-tube" stroke-width="3.5" x1="115" y1="64" x2="115" y2="88"></line>

                <!-- Telescoping outer handslide -->
                <g
                  class="tb-outer-slide"
                  data-offset=${i}
                  style=${`transform: translateX(${i}px);`}
                >
                  <path
                    class="tb-tube"
                    stroke-width="5.5"
                    d="M 120 68 L 306 68 A 8 8 0 0 1 306 84 L 120 84"
                  ></path>
                  <!-- Water key (spit valve) -->
                  <path class="tb-water-key" d="M 302 87 L 316 92"></path>
                  <!-- Interactive outer slide hand-brace -->
                  ${this.slideFocused?y`<rect class="tb-brace-focus" x="108" y="55" width="24" height="42"></rect>`:``}
                  <rect class="tb-brace-handle" x="113" y="60" width="14" height="32"></rect>
                  <line class="tb-brace-grip" x1="117.5" y1="66" x2="117.5" y2="86"></line>
                  <line class="tb-brace-grip" x1="122.5" y1="66" x2="122.5" y2="86"></line>
                </g>

                <!-- 1-7 Slide Position Ticks (3rd position aligns directly with the bell rim) -->
                <g class="tb-ticks">
                  ${a.map(e=>{let t=120+(e-1)*45,n=e===r;return y`
                      <line
                        class="tb-tick"
                        data-active=${n?`true`:`false`}
                        x1=${t}
                        y1="95"
                        x2=${t}
                        y2="100"
                      ></line>
                      <text
                        class="tb-pos-label"
                        data-active=${n?`true`:`false`}
                        x=${t}
                        y="112"
                      >
                        ${e}
                      </text>
                    `})}
                </g>
              </svg>

              <en-slider
                class="trombone-slider"
                label="Slide Position"
                min="1"
                max="7"
                step="1"
                .value=${this.slidePosition}
                value-text=${this.slideNoteLabel}
                @en-input=${this.handleSlideInput}
                @en-change=${this.handleSlideInput}
                @focusin=${()=>{this.slideFocused=!0}}
                @focusout=${()=>{this.slideFocused=!1}}
              >
                <span slot="label">Slide Position</span>
                <span slot="description" class="sr-only">${this.slideNoteLabel}</span>
              </en-slider>
            </div>
          </div>
          <div class="tone-actions">
            <en-button
              variant=${t.overdrive?`danger`:`primary`}
              @click=${this.handleTestTone}
            >
              ${this.synthPlaying&&!this.synthHeld?`Stop Tone`:`Play Test Tone`}
            </en-button>
            <en-button
              variant=${this.synthHeld?`primary`:`secondary`}
              aria-pressed=${this.synthHeld?`true`:`false`}
              @click=${this.handleHoldTone}
            >
              ${this.synthHeld?`Release Tone`:`Hold Tone`}
            </en-button>
          </div>
        </div>
      </section>
    `}};customElements.get(`wj-signal-chain`)||customElements.define(`wj-signal-chain`,Wa);var Ga=class extends A{constructor(...e){super(...e),this.work=null}static{this.properties={work:{attribute:!1}}}static{this.styles=O`
    :host {
      display: block;
      height: 100%;
    }

    en-card {
      height: 100%;
      display: block;
    }

    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--en-space-2, 0.5rem);
      flex-wrap: wrap;
    }

    .cat-no {
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: 2rem;
      line-height: 0.9;
      color: var(--en-color-action-text);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em;
    }

    .meta-right {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .year {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .title {
      margin: var(--en-space-2, 0.5rem) 0 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.5rem;
      line-height: 1.05;
      letter-spacing: -0.01em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .ensemble {
      margin: 0.25rem 0 0;
      font-size: 0.9375rem;
      font-weight: 600;
      color: var(--en-color-action-text);
    }

    .role {
      margin: 0.25rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .summary {
      margin: var(--en-space-3, 0.75rem) 0 0;
      font-size: 0.9375rem;
      line-height: 1.55;
      color: var(--en-color-text);
    }

    .footer-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-2, 0.5rem);
      width: 100%;
    }
  `}handleOpenNotes(){this.work&&this.dispatchEvent(new CustomEvent(`wj-open-liner-notes`,{detail:{workId:this.work.id},bubbles:!0,composed:!0}))}render(){let e=this.work;if(!e)return v``;let t=e.links[0],n=+!!e.tracks?.length+ +!!e.audioClips?.length;return v`
      <en-card>
        <div slot="header">
          <div class="card-head">
            <span class="cat-no">${e.catalogNo}</span>
            <div class="meta-right">
              <en-badge variant="neutral">${e.formatLabel}</en-badge>
              <span class="year">${e.year}</span>
            </div>
          </div>
          <h3 class="title">${e.title}</h3>
          <p class="ensemble">${e.ensemble}</p>
          <p class="role">${e.role}</p>
        </div>

        <p class="summary">${e.summary}</p>

        <div slot="footer" class="footer-actions">
          <en-button size="small" variant="secondary" @click=${this.handleOpenNotes}>
            ${n>0?`Liner Notes & Tracks`:`Liner Notes`}
          </en-button>
          ${t?v`
                <en-link
                  href=${t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                >
                  Listen ↗
                </en-link>
              `:``}
        </div>
      </en-card>
    `}};customElements.get(`wj-work-card`)||customElements.define(`wj-work-card`,Ga);var Ka=[233.08,220,207.65,196,185,174.61,164.81];function qa(e){let t=new Float32Array(new ArrayBuffer(2048)),n=Math.PI/180;for(let r=0;r<512;r+=1){let i=r*2/512-1;t[r]=(3+e)*i*20*n/(Math.PI+e*Math.abs(i))}return t}var Ja=class{constructor(){this.ctx=null,this.activeStopTimer=null,this.activeNodes=[],this.activeOsc1=null,this.activeOsc2=null,this.sustaining=!1}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}stop(){this.activeStopTimer!==null&&typeof window<`u`&&(window.clearTimeout(this.activeStopTimer),this.activeStopTimer=null);for(let e of this.activeNodes)try{`stop`in e&&typeof e.stop==`function`&&e.stop(),e.disconnect()}catch{}this.activeNodes=[],this.activeOsc1=null,this.activeOsc2=null,this.sustaining=!1}setSlidePosition(e){if(!this.sustaining||!this.ctx||!this.activeOsc1||!this.activeOsc2)return;let t=Ka[Math.min(7,Math.max(1,Math.round(e)))-1],n=this.ctx.currentTime;try{this.activeOsc1.frequency.cancelScheduledValues(n),this.activeOsc1.frequency.setValueAtTime(this.activeOsc1.frequency.value,n),this.activeOsc1.frequency.exponentialRampToValueAtTime(t,n+.065),this.activeOsc2.frequency.cancelScheduledValues(n),this.activeOsc2.frequency.setValueAtTime(this.activeOsc2.frequency.value,n),this.activeOsc2.frequency.exponentialRampToValueAtTime(t*2,n+.065)}catch{}}playTestTone(e,t,n,r){return this.startTone(e,t,n,!1,r)}startSustainedTone(e,t,n){return this.startTone(e,t,n,!0)}startTone(e,t,n,r,i){let a=this.ensureContext();if(!a)return!1;this.stop();let o=a.currentTime,s=t===`bypass`?.95:1.45,c=Ka[Math.min(7,Math.max(1,Math.round(n)))-1],l=a.createOscillator();l.type=`sawtooth`,l.frequency.setValueAtTime(c*.96,o),l.frequency.exponentialRampToValueAtTime(c,o+.08),r||(l.frequency.setValueAtTime(c,o+.55),l.frequency.exponentialRampToValueAtTime(c*1.122,o+.78));let u=a.createOscillator();u.type=`triangle`,u.frequency.setValueAtTime(c*2,o),r||(u.frequency.setValueAtTime(c*2,o+.55),u.frequency.exponentialRampToValueAtTime(c*2*1.122,o+.78));let d=a.createGain();d.gain.setValueAtTime(.35,o);let f=a.createBiquadFilter();f.type=`lowpass`,f.frequency.setValueAtTime(340,o),f.frequency.exponentialRampToValueAtTime(1500,o+.14),r?f.frequency.exponentialRampToValueAtTime(1150,o+.35):f.frequency.exponentialRampToValueAtTime(980,o+s),f.Q.setValueAtTime(2.2,o);let p=a.createGain();p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(.24,o+.06),r||(p.gain.setValueAtTime(.22,o+.65),p.gain.exponentialRampToValueAtTime(1e-4,o+s)),l.connect(f),u.connect(d),d.connect(f),f.connect(p);let m=[l,u,d,f,p],h=p;if(e===`harmon`){let e=a.createBiquadFilter();e.type=`bandpass`,e.frequency.setValueAtTime(1450,o),e.Q.setValueAtTime(4.2,o);let t=a.createBiquadFilter();t.type=`peaking`,t.frequency.setValueAtTime(2800,o),t.gain.setValueAtTime(9,o),h.connect(e),e.connect(t),h=t,m.push(e,t)}else if(e===`plunger`){let e=a.createBiquadFilter();if(e.type=`bandpass`,e.Q.setValueAtTime(3.2,o),r){e.frequency.setValueAtTime(900,o);let t=a.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(1.4,o);let n=a.createGain();n.gain.setValueAtTime(480,o),t.connect(n),n.connect(e.frequency),t.start(o),m.push(t,n)}else e.frequency.setValueAtTime(380,o),e.frequency.exponentialRampToValueAtTime(1550,o+.24),e.frequency.exponentialRampToValueAtTime(420,o+.52),e.frequency.exponentialRampToValueAtTime(1400,o+.78);h.connect(e),h=e,m.push(e)}else if(e===`cd-r`){let e=a.createDelay(.05);e.delayTime.setValueAtTime(.0045,o);let t=a.createGain();t.gain.setValueAtTime(.65,o);let n=a.createBiquadFilter();n.type=`highpass`,n.frequency.setValueAtTime(750,o);let r=a.createGain();r.gain.setValueAtTime(.85,o),h.connect(n),n.connect(r),n.connect(e),e.connect(t),t.connect(r),h=r,m.push(e,t,n,r)}else if(e===`chicago-stinger`){let e=a.createBiquadFilter();e.type=`peaking`,e.frequency.setValueAtTime(1950,o),e.Q.setValueAtTime(3,o),e.gain.setValueAtTime(10,o);let t=a.createBiquadFilter();t.type=`highpass`,t.frequency.setValueAtTime(240,o),h.connect(t),t.connect(e),h=e,m.push(t,e)}if(t===`boss-me-50`){let e=a.createWaveShaper();e.curve=qa(70),e.oversample=`2x`;let t=a.createBiquadFilter();t.type=`lowpass`,t.frequency.setValueAtTime(2400,o);let n=a.createDelay(.6);n.delayTime.setValueAtTime(.24,o);let r=a.createGain();r.gain.setValueAtTime(.32,o);let i=a.createGain();i.gain.setValueAtTime(.45,o);let s=a.createGain();s.gain.setValueAtTime(.75,o),h.connect(e),e.connect(t),t.connect(s),t.connect(n),n.connect(r),r.connect(n),n.connect(i),i.connect(s),h=s,m.push(e,t,n,r,i,s)}else if(t===`particle-1`){let e=a.createGain(),t=a.createOscillator();t.type=`square`,t.frequency.setValueAtTime(11.5,o);let n=a.createGain();n.gain.setValueAtTime(.45,o),e.gain.setValueAtTime(.55,o),t.connect(n),n.connect(e.gain);let i=a.createDelay(.8);i.delayTime.setValueAtTime(.145,o);let c=a.createGain();c.gain.setValueAtTime(.52,o);let l=a.createGain();l.gain.setValueAtTime(.6,o);let u=a.createGain();u.gain.setValueAtTime(.8,o),h.connect(e),e.connect(u),e.connect(i),i.connect(c),c.connect(i),i.connect(l),l.connect(u),t.start(o),r||t.stop(o+s+.05),h=u,m.push(e,t,n,i,c,l,u)}let g=a.createGain();return g.gain.setValueAtTime(.85,o),h.connect(g),g.connect(a.destination),m.push(g),l.start(o),u.start(o),r||(l.stop(o+s+.05),u.stop(o+s+.05)),this.activeNodes=m,this.activeOsc1=l,this.activeOsc2=u,this.sustaining=r,!r&&typeof window<`u`&&(this.activeStopTimer=window.setTimeout(()=>{this.stop(),i?.()},(s+.15)*1e3)),!0}dispose(){this.stop(),this.ctx&&=(this.ctx.close(),null)}},Ya=class{constructor(){this.activeTrack=new I.State(null),this.isPlaying=new I.State(!1),this.synthSustained=new I.State(!1),this.currentTime=new I.State(0),this.duration=new I.State(0),this.error=new I.State(``),this.snapshot=new I.Computed(()=>({activeTrack:this.activeTrack.get(),isPlaying:this.isPlaying.get(),synthSustained:this.synthSustained.get(),currentTime:this.currentTime.get(),duration:this.duration.get(),error:this.error.get()})),this.audioEl=null,this.synth=null,this.lastSynthParams=null,this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}notify(){for(let e of this.listeners)e()}ensureAudioEl(){if(typeof window>`u`||typeof Audio>`u`)return null;if(!this.audioEl){let e=new Audio;e.preload=`metadata`,e.addEventListener(`timeupdate`,()=>{this.currentTime.set(e.currentTime||0),this.notify()}),e.addEventListener(`loadedmetadata`,()=>{this.duration.set(Number.isFinite(e.duration)?e.duration:0),this.notify()}),e.addEventListener(`ended`,()=>{this.isPlaying.set(!1),this.currentTime.set(0),this.notify()}),e.addEventListener(`pause`,()=>{this.activeTrack.get()?.kind===`clip`&&(this.isPlaying.set(!1),this.notify())}),e.addEventListener(`play`,()=>{this.activeTrack.get()?.kind===`clip`&&(this.isPlaying.set(!0),this.error.set(``),this.notify())}),e.addEventListener(`error`,()=>{this.activeTrack.get()?.kind===`clip`&&(this.isPlaying.set(!1),this.error.set(`Audio stream unavailable in this browser — use the MP3 link.`),this.notify())}),this.audioEl=e}return this.audioEl}pauseClipOnly(){this.audioEl&&!this.audioEl.paused&&this.audioEl.pause()}stopSynthOnly(){this.synth?.stop()}async playClip(e){this.error.set(``);let t=this.activeTrack.get();if(t?.id===e.id&&t.kind===`clip`){let e=this.ensureAudioEl();if(!e)return;if(this.isPlaying.get())e.pause(),this.isPlaying.set(!1),this.notify();else{this.stopSynthOnly();try{await e.play(),this.isPlaying.set(!0)}catch{this.isPlaying.set(!1),this.error.set(`Playback blocked — use the direct MP3 link.`)}this.notify()}return}this.stopSynthOnly(),this.pauseClipOnly(),this.activeTrack.set({id:e.id,title:e.title,subtitle:`${e.ensemble} · ${e.date} · ${e.venue}`,kind:`clip`,src:e.src}),this.currentTime.set(0),this.duration.set(0),this.notify();let n=this.ensureAudioEl();if(n){n.src=e.src,n.currentTime=0;try{await n.play(),this.isPlaying.set(!0)}catch{this.isPlaying.set(!1),this.error.set(`Playback blocked or unavailable — use the direct MP3 link.`)}this.notify()}}playSynth(e,t,n,r){if(this.activeTrack.get()?.kind===`synth`&&this.isPlaying.get()&&!this.synthSustained.get())return this.stop(),!1;this.pauseClipOnly(),this.error.set(``),this.synth||=new Ja,this.lastSynthParams={mute:e,pedal:t,slidePosition:n,subtitle:r,sustained:!1},this.synthSustained.set(!1),this.activeTrack.set({id:`synth-${e}-${t}-${n}`,title:`King 2B Test Tone`,subtitle:r,kind:`synth`}),this.currentTime.set(0),this.duration.set(0);let i=this.synth.playTestTone(e,t,n,()=>{this.activeTrack.get()?.kind===`synth`&&!this.synthSustained.get()&&(this.isPlaying.set(!1),this.notify())});return this.isPlaying.set(i),this.notify(),i}toggleHoldSynth(e,t,n,r){if(this.activeTrack.get()?.kind===`synth`&&this.isPlaying.get()&&this.synthSustained.get())return this.stop(),!1;this.pauseClipOnly(),this.error.set(``),this.synth||=new Ja,this.lastSynthParams={mute:e,pedal:t,slidePosition:n,subtitle:r,sustained:!0},this.activeTrack.set({id:`synth-hold-${e}-${t}-${n}`,title:`King 2B Held Tone`,subtitle:r,kind:`synth`}),this.currentTime.set(0),this.duration.set(0);let i=this.synth.startSustainedTone(e,t,n);return this.synthSustained.set(i),this.isPlaying.set(i),this.notify(),i}updateSynthSlide(e,t){if(!this.synthSustained.get()||!this.isPlaying.get())return;this.synth?.setSlidePosition(e),this.lastSynthParams&&={...this.lastSynthParams,slidePosition:e,subtitle:t};let n=this.activeTrack.get();n?.kind===`synth`&&(this.activeTrack.set({...n,subtitle:t}),this.notify())}refreshHeldSynth(e,t,n,r){if(!this.synthSustained.get()||!this.isPlaying.get())return;this.synth||=new Ja,this.lastSynthParams={mute:e,pedal:t,slidePosition:n,subtitle:r,sustained:!0},this.activeTrack.set({id:`synth-hold-${e}-${t}-${n}`,title:`King 2B Held Tone`,subtitle:r,kind:`synth`});let i=this.synth.startSustainedTone(e,t,n);this.synthSustained.set(i),this.isPlaying.set(i),this.notify()}async togglePlayPause(){let e=this.activeTrack.get();if(!e)return;if(e.kind===`synth`){if(this.isPlaying.get())this.stop();else if(this.lastSynthParams){let{mute:e,pedal:t,slidePosition:n,subtitle:r,sustained:i}=this.lastSynthParams;i?this.toggleHoldSynth(e,t,n,r):this.playSynth(e,t,n,r)}return}let t=this.ensureAudioEl();if(t){if(this.isPlaying.get())t.pause(),this.isPlaying.set(!1);else{this.stopSynthOnly();try{await t.play(),this.isPlaying.set(!0)}catch{this.isPlaying.set(!1),this.error.set(`Playback blocked — use the direct MP3 link.`)}}this.notify()}}seek(e){let t=this.activeTrack.get();if(!t||t.kind!==`clip`||!this.audioEl)return;let n=this.duration.get(),r=Math.max(0,n>0?Math.min(n,e):e);this.audioEl.currentTime=r,this.currentTime.set(r),this.notify()}stop(){this.stopSynthOnly(),this.audioEl&&(this.audioEl.pause(),this.audioEl.currentTime=0),this.synthSustained.set(!1),this.isPlaying.set(!1),this.currentTime.set(0),this.notify()}dispose(){this.stop(),this.synth?.dispose(),this.synth=null}};function Xa(){return new Ya}var $=[{id:`vermilion`,themeName:`blue-note-sleeve`,label:`Vermilion`,swatchHex:`#BC2209`},{id:`cyan`,themeName:`blue-note-cyan`,label:`Cyan`,swatchHex:`#006B9F`},{id:`cobalt`,themeName:`blue-note-cobalt`,label:`Cobalt`,swatchHex:`#1E4DB7`},{id:`ochre`,themeName:`blue-note-ochre`,label:`Ochre`,swatchHex:`#9A5200`},{id:`emerald`,themeName:`blue-note-emerald`,label:`Emerald`,swatchHex:`#0F6B4E`},{id:`plum`,themeName:`blue-note-plum`,label:`Plum`,swatchHex:`#7B24B5`}],Za=[`1st · B♭3 (233.1 Hz)`,`2nd · A3 (220.0 Hz)`,`3rd · A♭3 (207.7 Hz)`,`4th · G3 (196.0 Hz)`,`5th · G♭3 (185.0 Hz)`,`6th · F3 (174.6 Hz)`,`7th · E3 (164.8 Hz)`];function Qa(){let e=new I.State(`open-bell`),t=new I.State(`bypass`),n=new I.State(1),r=new I.State(`all`),i=new I.State(`full`),a=new I.State(`auto`),o=new I.State(`vermilion`),s=new I.State(Va[0]?.id??null),c=new I.State(!1),l=new I.Computed(()=>{let t=e.get();return za.find(e=>e.id===t)??za[0]}),u=new I.Computed(()=>{let e=t.get();return Ba.find(t=>t.id===e)??Ba[0]}),d=new I.Computed(()=>{let e=o.get();return $.find(t=>t.id===e)?.themeName??`blue-note-sleeve`}),f=new I.Computed(()=>u.get().overdrive?`blue-note-cyan`:`blue-note-sleeve`),p=new I.Computed(()=>{let e=r.get();return e===`all`?Va:Va.filter(t=>t.categories.includes(e))});return{muteId:e,pedalId:t,slidePosition:n,activeCategory:r,bioView:i,appearance:a,mood:o,selectedWorkId:s,contactOpen:c,currentMute:l,currentPedal:u,moodThemeName:d,themeName:f,filteredWorks:p,selectedWork:new I.Computed(()=>{let e=p.get();if(e.length===0)return null;let t=s.get();return e.find(e=>e.id===t)??e[0]}),slideNoteLabel:new I.Computed(()=>Za[Math.min(7,Math.max(1,Math.round(n.get())))-1])}}function $a(e,t){let n=Math.max(t.left,Math.min(e.x,t.right)),r=Math.max(t.top,Math.min(e.y,t.bottom)),i=e.x-n,a=e.y-r,o=i*i+a*a;if(o>=e.r*e.r)return!1;if(o>1e-4){let t=Math.sqrt(o),n=i/t,r=a/t,s=e.r-t;e.x+=n*s,e.y+=r*s;let c=e.vx*n+e.vy*r;return c<0&&(e.vx-=2*c*n,e.vy-=2*c*r),!0}let s=Math.abs(e.x-t.left),c=Math.abs(t.right-e.x),l=Math.abs(e.y-t.top),u=Math.abs(t.bottom-e.y),d=Math.min(s,c,l,u);return d===s?(e.x=t.left-e.r,e.vx=-Math.abs(e.vx)):d===c?(e.x=t.right+e.r,e.vx=Math.abs(e.vx)):d===l?(e.y=t.top-e.r,e.vy=-Math.abs(e.vy)):(e.y=t.bottom+e.r,e.vy=Math.abs(e.vy)),!0}function eo(e,t,n,r){let i=Math.max(r.left,Math.min(e,r.right)),a=Math.max(r.top,Math.min(t,r.bottom)),o=e-i,s=t-a;return o*o+s*s<n*n}function to(e,t,n,r,i,a){let o=n+4,s=Math.max(1,e-o*2),c=Math.max(1,t-o*2),l=[];for(let e=0;e<6;e+=1)for(let t=9;t>=0;--t){let u=o+s*(t+.5)/10,d=o+c*(e+.5)/6;if(r.some(e=>eo(u,d,n+2,e))||i.some(e=>{let t=u-e.x,r=d-e.y,i=n+e.r+4;return t*t+r*r<i*i}))continue;let f=a*1.4%6,p=t*2-Math.abs(e-f);l.push({x:u,y:d,score:p})}if(l.length>0){l.sort((e,t)=>t.score-e.score);let e=l[Math.min(a,l.length-1)];return{x:e.x,y:e.y}}return{x:Math.max(o,e-o-n*.6*a),y:Math.min(t-o,o+n*.5*a)}}var no=[[44,31],[-38,42],[35,-39],[-46,-28]],ro=class{constructor(){this.container=null,this.dots=[],this.obstacles=[],this.bodies=[],this.obstacleRects=[],this.width=0,this.height=0,this.rafId=null,this.lastTimestamp=0,this.resizeObserver=null,this.motionQuery=null,this.motionListener=null,this.visibilityListener=null,this.paused=!1,this.playingBoost=!1,this.reducedMotion=!1}attach(e,t,n){if(typeof window<`u`){if(this.detach(),this.container=e,this.dots=t,this.obstacles=n,this.motionQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.reducedMotion=this.motionQuery.matches,this.motionListener=()=>{this.reducedMotion=!!this.motionQuery?.matches,this.reducedMotion?this.stopLoop():this.paused||this.startLoop()},this.motionQuery.addEventListener(`change`,this.motionListener),this.visibilityListener=()=>{document.visibilityState===`hidden`?this.stopLoop():!this.paused&&!this.reducedMotion&&(this.lastTimestamp=0,this.startLoop())},document.addEventListener(`visibilitychange`,this.visibilityListener),typeof ResizeObserver<`u`){this.resizeObserver=new ResizeObserver(()=>{this.measure(!1)}),this.resizeObserver.observe(e);for(let e of n)this.resizeObserver.observe(e)}this.measure(!0),!this.reducedMotion&&!this.paused&&this.startLoop()}}setPlaying(e){this.playingBoost=e}setPaused(e){this.paused=e,e?this.stopLoop():this.reducedMotion||(this.lastTimestamp=0,this.startLoop())}measure(e){if(!this.container||this.dots.length===0)return;let t=this.container.getBoundingClientRect();if(t.width<=0||t.height<=0)return;this.width=t.width,this.height=t.height,this.obstacleRects=this.obstacles.map(e=>e.getBoundingClientRect()).filter(e=>e.width>0&&e.height>0).map(e=>({left:e.left-t.left-0,top:e.top-t.top-0,right:e.right-t.left+0,bottom:e.bottom-t.top+0}));let n=Math.max(8,(this.dots[0].getBoundingClientRect().width||24)/2);if(e||this.bodies.length!==this.dots.length){let e=[];for(let t=0;t<this.dots.length;t+=1){let r=to(this.width,this.height,n,this.obstacleRects,e,t),[i,a]=no[t%no.length];e.push({x:r.x,y:r.y,vx:i,vy:a,r:n})}this.bodies=e}else for(let e=0;e<this.bodies.length;e+=1){let t=this.bodies[e];t.r=n,t.x=Math.max(t.r,Math.min(this.width-t.r,t.x)),t.y=Math.max(t.r,Math.min(this.height-t.r,t.y));for(let e of this.obstacleRects)$a(t,e)}this.paint()}startLoop(){if(this.rafId!==null||typeof window>`u`)return;this.lastTimestamp=0;let e=t=>{if(this.paused||this.reducedMotion){this.rafId=null;return}this.lastTimestamp===0&&(this.lastTimestamp=t);let n=Math.min(.04,Math.max(.001,(t-this.lastTimestamp)/1e3));this.lastTimestamp=t,this.step(n),this.paint(),this.rafId=window.requestAnimationFrame(e)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&typeof window<`u`&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}step(e){let t=this.playingBoost?1.55:1;for(let n of this.bodies){n.x+=n.vx*e*t,n.y+=n.vy*e*t,n.x-n.r<0?(n.x=n.r,n.vx=Math.abs(n.vx)):n.x+n.r>this.width&&(n.x=this.width-n.r,n.vx=-Math.abs(n.vx)),n.y-n.r<0?(n.y=n.r,n.vy=Math.abs(n.vy)):n.y+n.r>this.height&&(n.y=this.height-n.r,n.vy=-Math.abs(n.vy));for(let e of this.obstacleRects)$a(n,e)}for(let e=0;e<this.bodies.length;e+=1)for(let t=e+1;t<this.bodies.length;t+=1){let n=this.bodies[e],r=this.bodies[t],i=r.x-n.x,a=r.y-n.y,o=i*i+a*a,s=n.r+r.r;if(o>1e-4&&o<s*s){let e=Math.sqrt(o),t=i/e,c=a/e,l=(s-e)/2;n.x-=t*l,n.y-=c*l,r.x+=t*l,r.y+=c*l;let u=r.vx-n.vx,d=r.vy-n.vy,f=u*t+d*c;f<0&&(n.vx+=f*t,n.vy+=f*c,r.vx-=f*t,r.vy-=f*c)}}}paint(){for(let e=0;e<this.dots.length;e+=1){let t=this.bodies[e];if(!t)continue;let n=t.x-t.r,r=t.y-t.r;this.dots[e].style.transform=`translate3d(${n.toFixed(1)}px, ${r.toFixed(1)}px, 0)`}}detach(){this.stopLoop(),this.resizeObserver&&=(this.resizeObserver.disconnect(),null),this.motionQuery&&this.motionListener&&(this.motionQuery.removeEventListener(`change`,this.motionListener),this.motionListener=null,this.motionQuery=null),this.visibilityListener&&typeof document<`u`&&(document.removeEventListener(`visibilitychange`,this.visibilityListener),this.visibilityListener=null),this.container=null,this.dots=[],this.obstacles=[]}},io=`color-scheme`,ao=`wj-mood`,oo=`kwjtrio@gmail.com`,so=class extends A{constructor(...e){super(...e),this.store=Qa(),this.audio=Xa(),this.unityDots=new ro,this.unsubscribeAudio=null,this.storageListener=null,this.contactSubmitted=!1,this.contactMailtoHref=``,this.appearanceMenuOpen=!1,this.dotsPaused=!1}static{this.properties={contactSubmitted:{type:Boolean,state:!0},contactMailtoHref:{type:String,state:!0},appearanceMenuOpen:{type:Boolean,state:!0},dotsPaused:{type:Boolean,state:!0}}}static{this.styles=O`
    :host {
      display: block;
      color: var(--en-color-text);
      background: var(--en-color-canvas);
      min-height: 100dvh;
    }

    .skip-link {
      position: absolute;
      inset-block-start: -999px;
      inset-inline-start: 1rem;
      z-index: 100;
      padding: 0.5rem 0.875rem;
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      text-decoration: none;
      font-weight: 700;
    }

    .skip-link:focus {
      inset-block-start: 1rem;
    }

    .shell {
      max-width: 74rem;
      margin-inline: auto;
      padding-inline: clamp(1rem, 3vw, 2.25rem);
    }

    header.site-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--en-color-canvas) 94%, transparent);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--en-color-line);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      padding-block: 0.65rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-name {
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: 1.1875rem;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--en-space-4, 1rem);
      margin-inline-start: auto;
    }

    @media (max-width: 720px) {
      .header-inner {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        column-gap: 0.75rem;
        row-gap: 0.45rem;
        padding-block: 0.5rem 0.45rem;
      }

      .nav-links {
        grid-column: 1 / -1;
        order: 3;
        margin-inline-start: calc(-1 * clamp(1rem, 3vw, 2.25rem));
        margin-inline-end: calc(-1 * clamp(1rem, 3vw, 2.25rem));
        padding-inline: clamp(1rem, 3vw, 2.25rem);
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        white-space: nowrap;
        gap: 1rem;
        padding-top: 0.45rem;
        border-top: 1px solid var(--en-color-line);
      }

      .nav-links::-webkit-scrollbar {
        display: none;
      }
    }

    .appearance-control {
      position: relative;
    }

    .appearance-trigger {
      anchor-name: --appearance-trigger;
    }

    .appearance-popover {
      position-anchor: --appearance-trigger;
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      color: var(--en-color-text);
      padding: 0.85rem;
      max-width: calc(100vw - 1.5rem);
      box-sizing: border-box;
      box-shadow: 0 12px 28px color-mix(in srgb, #000000 18%, transparent);
    }

    .appearance-popover:popover-open {
      display: grid;
      gap: 0.85rem;
    }

    @supports (position-area: block-end) {
      .appearance-popover {
        inset: auto;
        margin: 0.5rem 0 0 0;
        position-area: block-end span-inline-start;
        position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
      }
    }

    .mood-picker {
      display: grid;
      gap: 0.55rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .mood-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .mood-label {
      font-family: var(--en-font-heading-small-family);
      font-size: 0.8125rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .mood-swatches {
      display: grid;
      grid-template-columns: repeat(6, 2rem);
      justify-content: space-between;
      gap: 0.45rem;
    }

    .mood-swatch {
      appearance: none;
      width: 2rem;
      height: 2rem;
      padding: 0;
      border: 2px solid var(--en-color-line);
      cursor: pointer;
      position: relative;
      transition:
        border-color 140ms ease,
        box-shadow 140ms ease;
    }

    @media (prefers-reduced-motion: no-preference) {
      .mood-swatch {
        transition:
          border-color 140ms ease,
          box-shadow 140ms ease,
          rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
          scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .mood-swatch:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 2px;
    }

    .mood-swatch[aria-pressed='true'] {
      border-color: var(--en-color-text);
      rotate: -5deg;
      scale: 1.12;
      z-index: 1;
      box-shadow: 2px 2px 0 var(--en-color-text);
    }

    .mood-swatch[aria-pressed='true']::after {
      content: '';
      position: absolute;
      inset: 5px;
      border: 2px solid #ffffff;
    }

    #about en-segmented-control::part(options) {
      background: transparent;
      border: none;
      padding: 0.3rem 0.15rem;
      gap: 0.5rem;
      overflow: visible;
    }

    #about en-segmented-control::part(option) {
      background: transparent;
      border: none;
      border-bottom: 2px solid var(--en-color-line);
      color: var(--en-color-text);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      transition:
        background-color 150ms ease,
        color 150ms ease,
        border-color 150ms ease;
    }

    @media (prefers-reduced-motion: no-preference) {
      #about en-segmented-control::part(option) {
        transition:
          background-color 150ms ease,
          color 150ms ease,
          border-color 150ms ease,
          rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
          scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    #about en-segmented-control::part(option-selected) {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-bottom-color: var(--en-color-action);
      rotate: -3deg;
      scale: 1.05;
      z-index: 1;
      box-shadow: 3px 3px 0 var(--en-color-text);
    }

    main {
      display: grid;
      gap: clamp(3.5rem, 7vw, 5.5rem);
      padding-block: 0 clamp(4rem, 7vw, 6rem);
    }

    main > section {
      scroll-margin-top: 5rem;
    }

    .poster-hero {
      position: relative;
      display: grid;
      gap: 0;
      border-bottom: 2px solid var(--en-color-text);
      padding-bottom: clamp(1.75rem, 3.5vw, 2.75rem);
    }

    .poster-upper {
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      gap: 1.5rem;
      padding-top: clamp(2rem, 5vw, 4.25rem);
      padding-bottom: clamp(1.25rem, 2.5vw, 2rem);
    }

    @media (max-width: 720px) {
      .poster-upper {
        grid-template-columns: 1fr;
        row-gap: clamp(2.5rem, 7vw, 3.5rem);
      }
    }

    .poster-stamps {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      align-self: end;
      justify-self: end;
      gap: 0.55rem;
    }

    /* Delicate Out to Lunch! / Unity catalog badge */
    .bn-emblem {
      display: grid;
      justify-items: end;
      gap: 0.2rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.6875rem;
      letter-spacing: 0.08em;
      color: var(--en-color-text-muted);
    }

    .bn-stereo-box {
      border: 1px solid var(--en-color-text-muted);
      padding: 0.1rem 0.4rem;
      font-weight: 600;
    }

    .bn-oval-row {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .bn-oval {
      border: 1px solid var(--en-color-text-muted);
      border-radius: 9999px;
      padding: 0.1rem 0.5rem;
      font-weight: 600;
    }

    .dots-motion-btn {
      appearance: none;
      background: var(--en-color-canvas);
      border: 1px solid var(--en-color-boundary);
      color: var(--en-color-text-muted);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.65rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 0.2rem 0.5rem;
      cursor: pointer;
    }

    .dots-motion-btn:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 2px;
    }

    @media (hover: hover) {
      .dots-motion-btn:hover {
        color: var(--en-color-text);
        border-color: var(--en-color-text);
      }
    }

    /* Unity + Cafe Bohemia + Destination... Out! monumental stacked typography */
    .monumental-lockup {
      position: relative;
      z-index: 1;
      display: grid;
      gap: 0.15rem;
      pointer-events: none;
    }

    .poster-hero h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(4.25rem, 12.5vw, 9.75rem);
      line-height: 0.82;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      color: var(--en-color-text);
      pointer-events: auto;
    }

    .poster-first,
    .poster-surname {
      display: block;
      width: fit-content;
      text-box: trim-both cap alphabetic;
    }

    .poster-surname {
      color: var(--en-color-action);
      margin-top: 0.08em;
    }

    /* Unity's 4 kinetic circles bouncing within .poster-upper whitespace */
    .unity-dots {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }

    .unity-dot {
      position: absolute;
      top: 0;
      left: 0;
      width: clamp(1.15rem, 2.6vw, 2.25rem);
      height: clamp(1.15rem, 2.6vw, 2.25rem);
      border-radius: 9999px;
      background: var(--en-color-action);
      will-change: transform;
    }

    /* Out to Lunch! pipe-separated condensed credit strip */
    .credit-strip {
      padding-block: 0.6rem;
      border-top: 1px solid var(--en-color-text);
      border-bottom: 1px solid var(--en-color-text);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: clamp(0.9375rem, 1.8vw, 1.25rem);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1rem;
    }

    .credit-sep {
      color: var(--en-color-action);
      font-weight: 400;
    }

    /* Wide heavy 'OUT TO LUNCH!' contrast bar + cyan editorial strip */
    .hero-bottom-band {
      margin-top: 1.25rem;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
      gap: 1.5rem;
      align-items: center;
    }

    @media (max-width: 780px) {
      .hero-bottom-band {
        grid-template-columns: 1fr;
      }
    }

    .wide-motto {
      width: min-content;
      transform: rotate(-11deg);
      transform-origin: center;
      text-align: center;
      margin: 0 auto;
      font-family: 'Syne', var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(1.75rem, 4vw, 3rem);
      line-height: 0.96;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .hero-cta-col {
      display: grid;
      gap: 0.875rem;
      justify-items: start;
    }

    .hero-lead {
      margin: 0;
      font-size: 1rem;
      line-height: 1.55;
      color: var(--en-color-text-muted);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    /* Section Headers — Zero Eyebrows, Bold Condensed Poster Rules */
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      margin-bottom: var(--en-space-5, 1.25rem);
      padding-bottom: 0.65rem;
      border-bottom: 2px solid var(--en-color-text);
    }

    .heading-lockup {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
    }

    .side-index {
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: clamp(1.5rem, 3vw, 2.25rem);
      line-height: 1;
      color: var(--en-color-action);
      font-variant-numeric: tabular-nums;
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      line-height: 0.92;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    /* Hardware Modernist 3-Column Print Sheet with CSS subgrid aligned headers */
    .hardware-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-template-rows: auto 1fr;
      border: 1px solid var(--en-color-line);
      background: var(--en-color-line);
      column-gap: 1px;
      row-gap: 0;
    }

    .hardware-card {
      background: var(--en-color-surface);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      grid-row: span 2;
      grid-template-rows: subgrid;
      row-gap: var(--en-space-4, 1rem);
    }

    @media (max-width: 820px) {
      .hardware-grid {
        grid-template-columns: 1fr;
        grid-template-rows: none;
        row-gap: 1px;
      }

      .hardware-card {
        grid-row: auto;
        grid-template-rows: auto 1fr;
      }
    }

    .hardware-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 0.75rem;
      padding-bottom: 0.625rem;
      border-bottom: 2px solid var(--en-color-text);
    }

    .hardware-head h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.5rem;
      text-transform: uppercase;
      line-height: 1;
    }

    .hardware-code {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--en-color-action-text);
    }

    .hardware-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 1rem;
    }

    .hardware-item-name {
      margin: 0;
      font-weight: 700;
      font-size: 1.0625rem;
      color: var(--en-color-text);
    }

    .hardware-item-note {
      margin: 0.2rem 0 0;
      font-size: 0.875rem;
      line-height: 1.5;
      color: var(--en-color-text-muted);
    }

    /* Asymmetric Editorial Bio & Practice Spread */
    .bio-prose {
      margin: 0;
      max-width: 66ch;
      font-size: 1.0625rem;
      line-height: 1.72;
      color: var(--en-color-text);
    }

    .signal-blocks {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      gap: var(--en-space-3, 0.75rem);
    }

    .signal-block {
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-4, 1rem);
    }

    .signal-block-label {
      margin: 0 0 0.375rem;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.125rem;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .signal-block-value {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.5;
      color: var(--en-color-text);
    }

    .practice-grid {
      margin-top: var(--en-space-6, 1.5rem);
      display: grid;
      grid-template-columns: minmax(0, 0.58fr) minmax(16.5rem, 0.42fr);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      align-items: stretch;
    }

    @media (max-width: 860px) {
      .practice-grid {
        grid-template-columns: 1fr;
      }
    }

    .notation-col {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: clamp(1.25rem, 3vw, 2rem);
    }

    .practice-accent-bar {
      height: 0.75rem;
      background: var(--en-color-action);
      width: 100%;
    }

    .notation-head {
      display: grid;
      gap: 0.45rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .notation-kicker {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .notation-col h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: clamp(1.65rem, 2.8vw, 2.15rem);
      text-transform: uppercase;
      line-height: 0.96;
      letter-spacing: -0.01em;
      color: var(--en-color-text);
    }

    .notation-col p {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
    }

    .notation-diagram {
      margin-top: auto;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.7rem;
      font-weight: 600;
      line-height: 1.35;
      text-align: center;
      color: var(--en-color-text);
    }

    .notation-diagram span {
      padding: 0.6rem 0.4rem;
      display: grid;
      place-items: center;
    }

    .notation-diagram span + span {
      border-inline-start: 1px solid var(--en-color-line);
    }

    .notation-diagram .diagram-pivot {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      font-weight: 700;
    }

    .practice-notes-col {
      padding: clamp(1.25rem, 3vw, 1.75rem);
      display: grid;
      align-content: start;
      gap: 1.15rem;
      border-inline-end: 1px solid var(--en-color-line);
    }

    @media (max-width: 860px) {
      .practice-notes-col {
        border-inline-end: none;
        border-bottom: 2px solid var(--en-color-text);
      }
    }

    .practice-notes-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .practice-notes-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--en-color-text-muted);
    }

    .practice-notes-col en-accordion-item p {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
    }

    footer.site-footer {
      border-top: 2px solid var(--en-color-text);
      background: var(--en-color-surface);
      padding-block: clamp(2rem, 4vw, 3rem);
    }

    .footer-inner {
      display: grid;
      gap: var(--en-space-5, 1.25rem);
    }

    .footer-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-4, 1rem);
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-4, 1rem);
    }

    .footer-meta {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .drawer-stack {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }

    .drawer-meta {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      color: var(--en-color-text-muted);
    }

    .drawer-heading {
      margin: 0 0 0.35rem;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.0625rem;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .drawer-prose {
      margin: 0;
      line-height: 1.6;
    }

    .track-list {
      margin: 0;
      padding-inline-start: 1.35rem;
      display: grid;
      gap: 0.35rem;
      font-variant-numeric: tabular-nums;
    }

    .drawer-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-3, 0.75rem);
    }

    form.contact-form {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }
  `}connectedCallback(){super.connectedCallback(),this.unsubscribeAudio=this.audio.subscribe(()=>{this.unityDots.setPlaying(this.audio.snapshot.get().isPlaying),this.requestUpdate()}),typeof window<`u`&&(this.syncInitialAppearance(),this.storageListener=e=>{e.key===io&&this.syncInitialAppearance()},window.addEventListener(`storage`,this.storageListener))}firstUpdated(){if(typeof window>`u`)return;let e=this.renderRoot.querySelector(`.poster-upper`),t=Array.from(this.renderRoot.querySelectorAll(`.unity-dot`)),n=Array.from(this.renderRoot.querySelectorAll(`.poster-first, .poster-surname, .dots-motion-btn, .bn-stereo-box, .bn-oval-row`));e&&t.length>0&&(this.unityDots.attach(e,t,n),typeof document<`u`&&document.fonts?.ready&&document.fonts.ready.then(()=>{this.unityDots.measure(!1)}))}disconnectedCallback(){super.disconnectedCallback(),this.unityDots.detach(),this.unsubscribeAudio?.(),this.unsubscribeAudio=null,this.audio.dispose(),typeof window<`u`&&this.storageListener&&(window.removeEventListener(`storage`,this.storageListener),this.storageListener=null)}toggleDotsMotion(){this.dotsPaused=!this.dotsPaused,this.unityDots.setPaused(this.dotsPaused)}syncInitialAppearance(){let e=null,t=null;try{e=window.localStorage.getItem(io),t=window.localStorage.getItem(ao)}catch{e=null,t=null}let n=e===`light`||e===`dark`?e:`auto`;this.store.appearance.set(n),this.applyDocumentAppearance(n);let r=$.find(e=>e.id===t),i=r?r.id:$[Math.floor(Math.random()*$.length)].id;this.store.mood.set(i),this.applyDocumentMood(i),this.requestUpdate()}applyDocumentAppearance(e){if(typeof document>`u`)return;document.documentElement.setAttribute(`data-en-appearance`,e);let t=document.querySelector(`meta[name="color-scheme"]`);t&&(t.content=e===`auto`?`light dark`:e)}applyDocumentMood(e){if(typeof document>`u`)return;let t=$.find(t=>t.id===e)??$[0];document.documentElement.setAttribute(`data-en-theme`,t.themeName)}handleSelectMood(e){this.store.mood.set(e),this.applyDocumentMood(e);try{window.localStorage.setItem(ao,e)}catch{}this.requestUpdate()}handleRandomMood(){let e=this.store.mood.get(),t=$.filter(t=>t.id!==e),n=t[Math.floor(Math.random()*t.length)]??$[0];this.store.mood.set(n.id),this.applyDocumentMood(n.id);try{window.localStorage.removeItem(ao)}catch{}this.requestUpdate()}readChangeValue(e){let t=e;return t.detail?.proposed??t.detail?.value??e.target.value}handleAppearanceChange(e){let t=this.readChangeValue(e);if(t===`auto`||t===`light`||t===`dark`){this.store.appearance.set(t),this.applyDocumentAppearance(t);try{t===`auto`?window.localStorage.removeItem(io):window.localStorage.setItem(io,t)}catch{}this.requestUpdate()}}buildSynthSubtitle(){let e=this.store.currentMute.get(),t=this.store.currentPedal.get();return`${e.label} → ${t.label} · ${this.store.slideNoteLabel.get()}`}handleMuteChange(e){this.store.muteId.set(e.detail.mute),this.audio.refreshHeldSynth(e.detail.mute,this.store.pedalId.get(),this.store.slidePosition.get(),this.buildSynthSubtitle()),this.requestUpdate()}handlePedalChange(e){this.store.pedalId.set(e.detail.pedal),this.audio.refreshHeldSynth(this.store.muteId.get(),e.detail.pedal,this.store.slidePosition.get(),this.buildSynthSubtitle()),this.requestUpdate()}handleSlideChange(e){this.store.slidePosition.set(e.detail.position),this.audio.updateSynthSlide(e.detail.position,this.buildSynthSubtitle()),this.requestUpdate()}handlePlaySynth(e){this.audio.playSynth(e.detail.mute,e.detail.pedal,e.detail.slidePosition,this.buildSynthSubtitle())}handleHoldSynth(e){this.audio.toggleHoldSynth(e.detail.mute,e.detail.pedal,e.detail.slidePosition,this.buildSynthSubtitle())}handlePlayClip(e){this.audio.playClip(e.detail.clip)}handleSpinDefault(){let e=Ha[0];e&&this.audio.playClip(e)}handleBioViewChange(e){let t=this.readChangeValue(e);(t===`full`||t===`deconstructed`)&&(this.store.bioView.set(t),this.requestUpdate())}handleSelectWork(e){this.store.selectedWorkId.set(e.detail.workId),this.requestUpdate()}openContactDrawer(){this.contactSubmitted=!1,this.contactMailtoHref=``,this.store.contactOpen.set(!0),this.requestUpdate()}closeContactDrawer(){this.store.contactOpen.set(!1),this.requestUpdate()}triggerContactSubmit(){let e=this.renderRoot.querySelector(`#booking-form`);e&&(typeof e.requestSubmit==`function`?e.requestSubmit():e.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0})))}handleContactDrawerChange(e){let t=e;(t.detail?.proposed??t.detail?.open)===!1&&(this.store.contactOpen.set(!1),this.requestUpdate())}handleContactSubmit(e){e.preventDefault();let t=e.currentTarget,n=Array.from(t.querySelectorAll(`en-text-field, en-textarea`));for(let e of n){let t=e.shadowRoot?.querySelector(`input, textarea`);if(t&&!t.reportValidity())return}let r=new Map;for(let e of n){let t=e.getAttribute(`name`)??e.name;t&&r.set(t,String(e.value??``).trim())}let i=r.get(`name`)??``,a=r.get(`subject`)||`Booking / Music Inquiry`,o=r.get(`message`)??``,s=i?`${o}\n\n— ${i}`:o,c=`mailto:${oo}?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(s)}`;if(this.contactMailtoHref=c,this.contactSubmitted=!0,typeof document<`u`){let e=document.createElement(`a`);e.href=c,e.style.display=`none`,document.body.appendChild(e),e.click(),e.remove()}t.reset(),this.requestUpdate()}scrollToSection(e){let t=this.renderRoot.querySelector(`#${e}`);if(!t)return;let n=typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView({behavior:n?`auto`:`smooth`,block:`start`})}handleAnchorClick(e,t){if(e.preventDefault(),this.scrollToSection(t),typeof window<`u`)try{window.history.replaceState(null,``,`#${t}`)}catch{}}toggleAppearanceMenu(){let e=this.renderRoot.querySelector(`#appearance-panel`);e&&typeof e.togglePopover==`function`?e.togglePopover():this.appearanceMenuOpen=!this.appearanceMenuOpen}handleAppearanceToggle(e){let t=e;this.appearanceMenuOpen=t.newState===`open`}render(){let e=this.store.filteredWorks.get(),t=this.store.selectedWork.get(),n=this.store.bioView.get(),r=this.store.appearance.get(),i=this.store.mood.get(),a=this.store.moodThemeName.get(),o=this.audio.snapshot.get(),s=o.activeTrack?.kind===`synth`&&o.isPlaying,c=s&&o.synthSustained;return v`
      <header class="site-header">
        <a
          class="skip-link"
          href="#main-content"
          @click=${e=>this.handleAnchorClick(e,`main-content`)}
        >
          Skip to content
        </a>
        <div class="shell header-inner">
          <a
            class="brand"
            href="#top"
            @click=${e=>this.handleAnchorClick(e,`top`)}
          >
            <span class="brand-name">Westbrook Johnson</span>
          </a>

          <nav class="nav-links" aria-label="Primary">
            <en-link
              href="#bench"
              size="small"
              @click=${e=>this.handleAnchorClick(e,`bench`)}
            >
              Soundcheck
            </en-link>
            <en-link
              href="#listen"
              size="small"
              @click=${e=>this.handleAnchorClick(e,`listen`)}
            >
              Works
            </en-link>
            <en-link
              href="#rig"
              size="small"
              @click=${e=>this.handleAnchorClick(e,`rig`)}
            >
              Hardware
            </en-link>
            <en-link
              href="#about"
              size="small"
              @click=${e=>this.handleAnchorClick(e,`about`)}
            >
              Bio &amp; Scores
            </en-link>
            <en-link
              href="#connect"
              size="small"
              @click=${e=>this.handleAnchorClick(e,`connect`)}
            >
              Connect
            </en-link>
          </nav>

          <div class="appearance-control">
            <en-button
              class="appearance-trigger"
              size="small"
              variant="secondary"
              aria-expanded=${this.appearanceMenuOpen?`true`:`false`}
              aria-controls="appearance-panel"
              @click=${this.toggleAppearanceMenu}
            >
              Appearance
            </en-button>

            <div
              id="appearance-panel"
              popover="auto"
              class="appearance-popover"
              @toggle=${this.handleAppearanceToggle}
            >
              <en-segmented-control
                size="small"
                label="Color appearance"
                .value=${r}
                @en-change=${e=>{this.handleAppearanceChange(e)}}
              >
                <en-segmented-item value="auto" label="Auto">Auto</en-segmented-item>
                <en-segmented-item value="light" label="Daylight">Daylight</en-segmented-item>
                <en-segmented-item value="dark" label="Midnight">Midnight</en-segmented-item>
              </en-segmented-control>

              <div class="mood-picker" role="group" aria-label="Mood picker">
                <div class="mood-header">
                  <span class="mood-label">Mood</span>
                  <en-button
                    size="small"
                    variant="secondary"
                    @click=${this.handleRandomMood}
                  >
                    Random
                  </en-button>
                </div>
                <div class="mood-swatches">
                  ${$.map(e=>v`
                      <button
                        type="button"
                        class="mood-swatch"
                        style=${`background: ${e.swatchHex};`}
                        aria-label=${e.label}
                        title=${e.label}
                        aria-pressed=${i===e.id?`true`:`false`}
                        @click=${()=>this.handleSelectMood(e.id)}
                      ></button>
                    `)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" class="shell">
        <section id="top" class="poster-hero" aria-labelledby="hero-heading">
          <div class="poster-upper">
            <div
              class="unity-dots"
              data-playing=${o.isPlaying?`true`:`false`}
              data-paused=${this.dotsPaused?`true`:`false`}
              aria-hidden="true"
            >
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
            </div>

            <div class="monumental-lockup">
              <h1 id="hero-heading">
                <span class="poster-first">WESTBROOK</span>
                <span class="poster-surname">JOHNSON</span>
              </h1>
            </div>

            <div class="poster-stamps">
              <button
                type="button"
                class="dots-motion-btn"
                @click=${this.toggleDotsMotion}
              >
                ${this.dotsPaused?`Play Dots`:`Pause Dots`}
              </button>
              <div class="bn-emblem" aria-hidden="true">
                <div class="bn-oval-row">
                  <span class="bn-oval">2006</span>
                  <span>TROMBONE</span>
                </div>
                <span class="bn-stereo-box">STEREO · BROOKLYN</span>
              </div>
            </div>
          </div>

          <div class="credit-strip" aria-label="Instrument and rig credits">
            <span>KING 2B TROMBONE</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>GIDDINGS CHUBASCO</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>HARMON · PLUNGER · CD-R · CHICAGO STINGER</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>BOSS ME-50</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>RED PANDA PARTICLE 1</span>
          </div>

          <div class="hero-bottom-band">
            <p class="wide-motto">TONE BY TONE!</p>
            <div class="hero-cta-col">
              <p class="hero-lead">
                Deconstructing the trombone with traditional &amp; improvised mutes, guitar
                effects pedals, written scores, and unrepeatable Brooklyn ensemble improvisation.
              </p>
              <div class="hero-actions">
                <en-button variant="primary" @click=${()=>this.scrollToSection(`listen`)}>
                  Spin Recordings
                </en-button>
                <en-button variant="secondary" @click=${()=>this.scrollToSection(`bench`)}>
                  Try the Mute Bench
                </en-button>
              </div>
            </div>
          </div>
        </section>

        <section id="bench" aria-labelledby="bench-heading">
          <div class="section-head">
            <h2 id="bench-heading">Soundcheck Bench</h2>
            <en-badge variant="accent">King 2B · Live DSP</en-badge>
          </div>

          <wj-signal-chain
            .mute=${this.store.muteId.get()}
            .pedal=${this.store.pedalId.get()}
            .slidePosition=${this.store.slidePosition.get()}
            .slideNoteLabel=${this.store.slideNoteLabel.get()}
            .synthPlaying=${s}
            .synthHeld=${c}
            .pageTheme=${a}
            @wj-mute-change=${this.handleMuteChange}
            @wj-pedal-change=${this.handlePedalChange}
            @wj-slide-change=${this.handleSlideChange}
            @wj-play-synth=${this.handlePlaySynth}
            @wj-hold-synth=${this.handleHoldSynth}
          ></wj-signal-chain>
        </section>

        <section id="listen" aria-labelledby="listen-heading">
          <div class="section-head">
            <h2 id="listen-heading">Recorded &amp; Live Works</h2>
          </div>

          <wj-liner-sheet
            .works=${e}
            .selectedWork=${t}
            .audioSnap=${o}
            .colorScheme=${r===`dark`||r===`auto`&&typeof window<`u`&&window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}
            @wj-select-work=${this.handleSelectWork}
            @wj-play-clip=${this.handlePlayClip}
            @wj-bandcamp-activate=${()=>this.audio.stop()}
          ></wj-liner-sheet>
        </section>

        <section id="rig" aria-labelledby="rig-heading">
          <div class="section-head">
            <h2 id="rig-heading">The Hardware</h2>
            <en-button size="small" variant="secondary" @click=${()=>this.scrollToSection(`bench`)}>
              Audition on Bench ↑
            </en-button>
          </div>

          <div class="hardware-grid">
            ${Ra.map(e=>v`
                <article class="hardware-card">
                  <div class="hardware-head">
                    <h3>${e.category}</h3>
                    <span class="hardware-code">${e.code}</span>
                  </div>
                  <ul class="hardware-list">
                    ${e.items.map(e=>v`
                        <li>
                          <p class="hardware-item-name">${e.name}</p>
                          <p class="hardware-item-note">${e.note}</p>
                        </li>
                      `)}
                  </ul>
                </article>
              `)}
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <div class="section-head">
            <h2 id="about-heading">Tone by Tone</h2>

            <en-segmented-control
              size="small"
              label="Biography view"
              .value=${n}
              @en-change=${this.handleBioViewChange}
            >
              <en-segmented-item value="full" label="Full Bio">Full Bio</en-segmented-item>
              <en-segmented-item value="deconstructed" label="Deconstructed">
                Deconstructed
              </en-segmented-item>
            </en-segmented-control>
          </div>

          ${n===`full`?v`<p class="bio-prose">${Ia}</p>`:v`
                <div class="signal-blocks">
                  ${La.map(e=>v`
                      <article class="signal-block">
                        <h3 class="signal-block-label">${e.label}</h3>
                        <p class="signal-block-value">${e.value}</p>
                      </article>
                    `)}
                </div>
              `}

          <div class="practice-grid">
            <div class="practice-notes-col">
              <div class="practice-accent-bar" aria-hidden="true"></div>
              <div class="practice-notes-head">
                <span class="practice-notes-label">Practice &amp; Lineage · Liner Notes</span>
                <en-badge variant="accent">Scores &amp; Method</en-badge>
              </div>

              <en-accordion multiple>
                <en-accordion-item
                  open
                  value="deconstructed-trombone"
                  label="The Deconstructed Trombone"
                  heading-level="3"
                >
                  <p>
                    From a King 2B and Giddings Chubasco mouthpiece through Harmon, Plunger,
                    CD-R, and Chicago Stinger mutes into a Boss ME-50 and Red Panda Particle 1,
                    Westbrook strips brass tone down to breath, overtones, and attack — then
                    reassembles it into live, unrepeatable textures.
                  </p>
                </en-accordion-item>
                <en-accordion-item
                  value="ensemble-lineage"
                  label="Improvising Ensembles &amp; Lineage"
                  heading-level="3"
                >
                  <p>
                    Active in Brooklyn’s creative music community since 2006, performing in
                    ensembles led by Patrick Brennan (<em>transparency kestra</em>,
                    <em>SOUNDWRDS</em>) and the late Karl Berger (<em>CMS Improvisers Orchestra</em>),
                    and leading The Karl Walters Jr Trio. Studied with Brian Drye, Josh Roseman,
                    Kitty Brazelton, Allen Shawn, Milford Graves, and Bruce Williamson.
                  </p>
                </en-accordion-item>
                <en-accordion-item
                  value="interdisciplinary"
                  label="Movement &amp; Collaborative Forms"
                  heading-level="3"
                >
                  <p>
                    Beyond jazz and experimental brass stages, Westbrook has developed
                    compositional improvisation for dance and percussion with choreographer Ava
                    Heller and percussionist Matthew Ferry, continuing Bennington’s tradition of
                    cross-disciplinary experimentation.
                  </p>
                </en-accordion-item>
              </en-accordion>
            </div>

            <article class="notation-col">
              <div class="notation-head">
                <span class="notation-kicker">Custom Notation · 2009 · Brooklyn</span>
                <h3>Three Roads Diverged</h3>
              </div>
              <p>
                Premiered during Westbrook’s 2009 solo trombone debut at Freddy’s Backroom in
                Brooklyn, <em>Three Roads Diverged</em> was conceptualized using a custom
                notation system that gives equal weight to written composition and in-the-moment
                improvisation on every single note.
              </p>
              <div class="notation-diagram" aria-hidden="true">
                <span>WRITTEN PITCH<br />&amp; STRUCTURE</span>
                <span class="diagram-pivot">⇄<br />EQUAL WEIGHT</span>
                <span>LIVE TIMBRE<br />&amp; CHOICE</span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="connect" class="site-footer">
        <div class="shell footer-inner">
          <div class="footer-top">
            <h2>Booking, Ensembles &amp; Collaborations</h2>
            <en-button variant="primary" @click=${this.openContactDrawer}>
              Send an Inquiry
            </en-button>
          </div>

          <div class="footer-links" aria-label="External music links">
            ${Ua.map(e=>v`
                <en-link
                  href=${e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                >
                  ${e.label} ↗
                </en-link>
              `)}
          </div>

          <p class="footer-meta">
            Westbrook Johnson · King 2B Trombone, Mutes &amp; Pedals · Brooklyn, NY
          </p>
        </div>
      </footer>

      <wj-now-playing
        .snapshot=${o}
        @wj-audio-toggle=${()=>void this.audio.togglePlayPause()}
        @wj-audio-stop=${()=>this.audio.stop()}
        @wj-audio-seek=${e=>this.audio.seek(e.detail.seconds)}
        @wj-audio-spin-default=${this.handleSpinDefault}
      ></wj-now-playing>

      <en-drawer
        placement="end"
        dismissible
        backdrop-dismiss
        .open=${this.store.contactOpen.get()}
        label="Booking &amp; Inquiries"
        description="Gigs, ensemble sessions, commissions, or saying hi in Brooklyn."
        @en-change=${this.handleContactDrawerChange}
      >
        ${this.contactSubmitted?v`
              <div class="drawer-stack">
                <en-badge variant="success">Email Ready</en-badge>
                <p class="drawer-prose">
                  Your mail app should open a pre-filled draft to
                  <strong>${oo}</strong>. If it didn’t open automatically, use the
                  link below.
                </p>
                <en-link href=${this.contactMailtoHref}>Open Draft in Mail App ↗</en-link>
              </div>
              <en-button slot="footer" variant="secondary" @click=${this.closeContactDrawer}>
                Close
              </en-button>
            `:v`
              <form
                id="booking-form"
                class="contact-form"
                @submit=${this.handleContactSubmit}
              >
                <en-text-field
                  label="Your name"
                  name="name"
                  required
                  placeholder="Alex Rivera"
                ></en-text-field>
                <en-text-field
                  label="Subject"
                  name="subject"
                  placeholder="Booking / Music Inquiry"
                ></en-text-field>
                <en-textarea
                  label="Message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about the gig, recording session, or project..."
                ></en-textarea>
              </form>
              <en-button slot="footer" variant="secondary" @click=${this.closeContactDrawer}>
                Cancel
              </en-button>
              <en-button slot="footer" variant="primary" @click=${this.triggerContactSubmit}>
                Send Inquiry
              </en-button>
            `}
      </en-drawer>
    `}};customElements.get(`wj-portfolio-app`)||customElements.define(`wj-portfolio-app`,so);